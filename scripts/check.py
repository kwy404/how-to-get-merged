#!/usr/bin/env python3
"""Check links, images, headings, languages and style. Standard library only. Exit code 1 on any problem."""
import json
import os
import re
import subprocess
import sys
import xml.dom.minidom

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
bad = []
DASH = re.compile('[\u2010-\u2015\u2212\u2e3a\u2e3b\ufe58\ufe63\uff0d]')
EMOJI = re.compile('[\U0001f000-\U0001faff\u2600-\u27bf\u2b00-\u2bff\ufe0f\u200d]')
TEXT = ('.md', '.json', '.yml', '.yaml', '.html', '.css', '.js', '.mjs', '.py', '.svg', '.txt', '.webmanifest')

files = subprocess.run(['git', 'ls-files', '-co', '--exclude-standard'], capture_output=True, text=True).stdout.split('\n')
files = [f for f in files if f and os.path.exists(f)]


def read(f):
    with open(f, encoding='utf-8') as h:
        return h.read()


def no_code(s):
    s = re.sub(r'```.*?```', '', s, flags=re.S)
    return re.sub(r'`[^`\n]*`', '', s)


def slug(h):
    h = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', h).strip().lower().replace('`', '')
    return re.sub(r'[^\w\- ]', '', h).replace(' ', '-')


for f in files:
    if f.endswith(TEXT) and f != 'LICENSE':
        s = read(f)
        for i, line in enumerate(s.split('\n'), 1):
            if DASH.search(line):
                bad.append('%s:%d long dash' % (f, i))
            if EMOJI.search(line):
                bad.append('%s:%d emoji' % (f, i))

md = [f for f in files if f.endswith('.md') and not f.startswith('.github/')]
anchors, linked = {}, {}
for f in md:
    s = no_code(read(f))
    raw = re.sub(r'```.*?```', '', read(f), flags=re.S)
    h1 = re.findall(r'^# .+', raw, flags=re.M)
    if len(h1) != 1:
        bad.append('%s has %d h1' % (f, len(h1)))
    anchors[f] = {slug(h) for h in re.findall(r'^#+ (.+)', raw, flags=re.M)} | set(re.findall(r'<a id="([^"]+)"', s))
for f in md:
    s = no_code(read(f))
    for t in re.findall(r'\]\(([^)\s]+)\)', s) + re.findall(r'(?:src|srcset|href)="([^"]+)"', s):
        if re.match(r'https?:|mailto:', t):
            continue
        p, _, a = t.partition('#')
        dst = os.path.normpath(os.path.join(os.path.dirname(f), p)) if p else f
        if not os.path.exists(dst):
            bad.append('%s: broken link %s' % (f, t))
            continue
        linked.setdefault(dst, set()).add(f)
        if a and dst in anchors and a not in anchors[dst]:
            bad.append('%s: missing anchor %s' % (f, t))
    for alt in re.findall(r'<img[^>]*>', s):
        if 'alt="' not in alt:
            bad.append('%s: image without alt' % f)

for f in md:
    s = no_code(read(f))
    loose = re.sub(r'<picture>.*?</picture>', '', s, flags=re.S)
    if re.search(r'<img[^>]*\.svg', loose) or re.search(r'!\[[^\]]*\]\([^)]*\.svg', loose):
        bad.append(f + ': drawing outside of a themed picture')
    for pic in re.findall(r'<picture>.*?</picture>', s, flags=re.S):
        if '(prefers-color-scheme: dark)" srcset' not in pic or '(prefers-color-scheme: light)" srcset' not in pic or '-dark.svg' not in pic or '-light.svg' not in pic:
            bad.append(f + ': picture without both themes')

langs = [l['code'] for l in json.load(open('_data/langs.json', encoding='utf-8'))]
pages = json.load(open('_data/pages.json'))
for l in langs:
    base = '' if l == 'en' else 'translations/%s/' % l
    d = json.load(open('_data/i18n/%s.json' % l, encoding='utf-8'))
    en = json.load(open('_data/i18n/en.json'))

    def same(a, b, w):
        if type(a) is not type(b):
            bad.append('%s: %s differs in type' % (l, w))
        elif isinstance(a, dict):
            if set(a) != set(b):
                bad.append('%s: %s keys differ %s' % (l, w, sorted(set(a) ^ set(b))))
            for k in set(a) & set(b):
                same(a[k], b[k], w + '.' + k)
        elif isinstance(a, list):
            if len(a) != len(b):
                bad.append('%s: %s length differs' % (l, w))
            for i, (x, y) in enumerate(zip(a, b)):
                same(x, y, '%s[%d]' % (w, i))
    same(en, d, 'data')
    seen = {}
    for p in pages:
        f = base + p['file']
        if not os.path.exists(f):
            bad.append('missing ' + f)
            continue
        m = d['pages'][p['key']]
        if len(m['title']) >= 60:
            bad.append('%s title has %d characters' % (f, len(m['title'])))
        if len(m['desc']) >= 155:
            bad.append('%s description has %d characters' % (f, len(m['desc'])))
        for k in ('title', 'desc'):
            if m[k] in seen:
                bad.append('%s repeats the %s of %s' % (f, k, seen[m[k]]))
            seen[m[k]] = f
        if p['group'] == 'guide':
            others = {x for x in linked.get(f, ()) if x.startswith(base) and x != f and not x.endswith('README.md') and (l != 'en' or not x.startswith('translations'))}
            if len(others) < 2 or base + 'README.md' not in linked.get(f, ()):
                bad.append('%s needs links from the README and two more pages, has %s' % (f, sorted(others)))
        if l != 'en':
            a, b = read(p['file']), read(f)
            for name, rx in (('h2', r'^## '), ('code blocks', r'^```'), ('table rows', r'^\|')):
                x, y = len(re.findall(rx, a, flags=re.M)), len(re.findall(rx, b, flags=re.M))
                if x != y and not (p['key'] == 'first' and name == 'table rows'):
                    bad.append('%s has %d %s, English has %d' % (f, y, name, x))

for f in files:
    if f.endswith('.svg'):
        s = read(f)
        try:
            xml.dom.minidom.parseString(s.encode())
        except Exception as ex:
            bad.append('%s invalid xml %s' % (f, ex))
        ids = re.findall(r'\bid="([^"]+)"', s)
        if len(ids) != len(set(ids)):
            bad.append(f + ' repeated ids')
        if os.path.getsize(f) > 80000:
            bad.append(f + ' is over 80 kB')
        if re.search(r'(?:href|src)="(?!#)', s) or re.search(r'url\((?!#)', s):
            bad.append(f + ' external reference')

if bad:
    print('\n'.join(bad))
    sys.exit(1)
print('ok: %d markdown files, %d languages' % (len(md), len(langs)))
