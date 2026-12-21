#!/usr/bin/env python3
"""Write the generated parts of the guide: READMEs, case studies, navigation blocks, search index and _config.yml.

Source of truth: _data/*.json and the Markdown bodies. Standard library only.
"""
import hashlib
import json
import os
import re
import urllib.parse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://kwy404.github.io/how-to-get-merged/'
REPO = 'https://github.com/kwy404/how-to-get-merged'
ORDER = ['en', 'pt-BR', 'es', 'ja', 'zh-CN']


def path(*p):
    return os.path.join(ROOT, *p)


def read(p):
    with open(path(p), encoding='utf-8') as f:
        return f.read()


def load(p):
    return json.loads(read(p))


def write(p, text):
    os.makedirs(os.path.dirname(path(p)), exist_ok=True)
    text = text.rstrip('\n') + '\n'
    if os.path.exists(path(p)) and read(p) == text:
        return
    with open(path(p), 'w', encoding='utf-8', newline='\n') as f:
        f.write(text)
    print('wrote', p)


LANGS = [l for l in ORDER if os.path.exists(path('_data', 'i18n', l + '.json'))]
I18N = {l: load('_data/i18n/%s.json' % l) for l in LANGS}
PAGES = load('_data/pages.json')
CASES = load('_data/cases.json')
STATS = load('_data/stats.json')
RANK = load('_data/ranking.json')
ICON_OF = {p['key']: p['icon'] for p in PAGES}


def folder(lang):
    return '' if lang == 'en' else 'translations/%s/' % lang


def url_prefix(lang):
    return '' if lang == 'en' else lang.lower() + '/'


def rel(src, dst):
    return os.path.relpath(dst, os.path.dirname(src) or '.').replace(os.sep, '/')


def page_file(lang, key):
    return folder(lang) + next(p['file'] for p in PAGES if p['key'] == key)


def fill(text, **extra):
    v = {'merged': STATS['merged'], 'repos': STATS['repos'], 'date': STATS['counted_on'], 'query': STATS['query']}
    v.update(extra)
    return re.sub(r'\{(\w+)\}', lambda m: str(v.get(m[1], m[0])), text)


def block(name, body):
    return '<!-- %s:start -->\n\n%s\n\n<!-- %s:end -->' % (name, body, name)


def nav(lang, page):
    here = folder(lang) + page['file']
    links = []
    for l in LANGS:
        name = I18N[l]['name']
        links.append('**%s**' % name if l == lang else '[%s](%s)' % (name, rel(here, folder(l) + page['file'])))
    return block('nav', ' · '.join(links))


def picture(src, alt, size='width="100%"', inline=False):
    """One drawing in two themes. GitHub picks the file from the color scheme of the reader."""
    tags = ['<picture>',
            '  <source media="(prefers-color-scheme: dark)" srcset="%s-dark.svg">' % src,
            '  <source media="(prefers-color-scheme: light)" srcset="%s-light.svg">' % src,
            '  <img src="%s-light.svg" alt="%s" %s>' % (src, alt, size), '</picture>']
    return ''.join(t.strip() for t in tags) if inline else '\n'.join(tags)


def art(lang, page):
    here = folder(lang) + page['file']
    n = page['file'].split('/')[-1][:2]
    alt = I18N[lang]['pages'][page['key']]['alt']
    return block('art', picture(rel(here, 'assets/art/chapter-' + n), alt))


def pager(lang, page):
    here = folder(lang) + page['file']
    seq = [p for p in PAGES if p['group'] in ('start', 'guide', 'tools')]
    if page not in seq:
        return None
    i = seq.index(page)
    T = I18N[lang]
    parts = []
    if i:
        p = seq[i - 1]
        parts.append('%s: [%s](%s)' % (T['ui']['prev'], T['pages'][p['key']]['label'], rel(here, folder(lang) + p['file'])))
    if i + 1 < len(seq):
        p = seq[i + 1]
        parts.append('%s: [%s](%s)' % (T['ui']['next'], T['pages'][p['key']]['label'], rel(here, folder(lang) + p['file'])))
    return block('next', ' · '.join(parts))


def strip_blocks(text):
    return re.sub(r'<!-- (nav|art|next):start -->.*?<!-- \1:end -->\n*', '', text, flags=re.S).strip('\n')


def assemble(lang, page, body):
    head, rest = body.split('\n', 1)
    assert head.startswith('# '), page['file']
    out = [nav(lang, page), head]
    if page['group'] == 'guide':
        out.append(art(lang, page))
    out.append(rest.strip('\n'))
    foot = pager(lang, page)
    if foot:
        out.append(foot)
    return '\n\n'.join(out)


def table(head, rows):
    return '\n'.join(['| ' + ' | '.join(head) + ' |', '|' + ' --- |' * len(head)] + ['| ' + ' | '.join(r) + ' |' for r in rows])


def case_link(lang, src, cid):
    return rel(src, page_file(lang, 'cases')) + '#' + cid


def readme(lang):
    T = I18N[lang]
    H, P = T['home'], T['pages']
    here = page_file(lang, 'home')
    up = rel(here, 'assets')
    link = lambda key: rel(here, page_file(lang, key))
    local = lambda s: s  # links in the data are already relative to the language folder
    o = ['# ' + H['h1']]
    o.append(picture(up + '/art/banner', H['banner_alt']))
    o.append('**%s**' % fill(H['promise']))
    o.append(fill(H['counted']))
    if RANK['enabled']:
        o.append('[%s](%s) (%s)' % (RANK['line'][lang], RANK['url'], RANK['date']))
    o.append('## ' + H['steps_h'])
    o.append('\n'.join('%d. **[%s](%s).** %s' % (i + 1, t, link(k), d) for i, (t, d, k) in enumerate(T['steps'])))
    o.append(local(H['star']))
    o.append('## ' + H['map_h'])
    o.append(picture(up + '/art/map', H['map_alt']))
    o.append('## ' + H['toc_h'])
    rows = []
    for p in PAGES:
        if p['group'] == 'guide':
            n = p['file'].split('/')[1][:2]
            icon = picture('%s/art/icon-%s' % (up, n), '', 'width="28" height="28"', True)
            rows.append([icon, '[%s](%s)' % (P[p['key']]['label'], link(p['key'])), P[p['key']]['title']])
    o.append(table(['', H['toc_ch'], H['toc_answers']], rows))
    o.append('### ' + H['tools_h'])
    o.append('\n'.join('- [%s](%s): %s' % (P[p['key']]['label'], link(p['key']), P[p['key']]['desc'])
                       for p in PAGES if p['group'] in ('tools', 'community')))
    o.append('## ' + H['type_h'])
    first = {'fix': 'tailwind-decimals', 'feat': 'vue-script-setup', 'docs': 'papers-links', 'types': 'stdexec-deduction', 'test': 'fossilize-tests'}
    o.append(table([H['type_c'], H['count_c'], H['example_c']],
                   [['`%s`' % k, str(n), '[%s](%s)' % (T['cases'][first[k]][0], case_link(lang, here, first[k]))]
                    for k, n in STATS['types'].items()]))
    o.append(H['type_p'])
    o.append('## ' + H['proj_h'])
    o.append(table([H['proj_c'], H['count_c'], H['repos_c']],
                   [['[%s](https://github.com/%s)' % (t['owner'], t['owner']), str(t['n']),
                     ', '.join('[%s](https://github.com/%s/%s/pulls?q=%s)' % (r, t['owner'], r, urllib.parse.quote_plus('is:pr is:merged author:kwy404'))
                               for r in t['repos'])] for t in STATS['top']]))
    o.append(fill(H['proj_p'], n=STATS['owners'] - len(STATS['top'])))
    o.append('## ' + H['faq_h'])
    for q, a in T['faq']:
        o.append('### %s\n\n%s' % (q, fill(a)))
    o.append('## %s\n\n%s' % (H['contrib_h'], H['contrib_p']))
    o.append('## %s\n\n%s' % (H['license_h'], H['license_p']))
    return '\n\n'.join(o)


def cases_md(lang):
    T = I18N[lang]
    C = T['cases_page']
    o = ['# ' + C['h1'], C['intro'], C['note'], '## ' + C['index']]
    o.append(table([C['case'], T['home']['type_c'], T['ui']['project'], C['size']],
                   [['[%s](#%s)' % (T['cases'][c['id']][0], c['id']), '`%s`' % c['type'], c['repo'].split('/')[1],
                     '+%d / -%d' % (c['add'], c['del'])] for c in CASES]))
    for c in CASES:
        t = T['cases'][c['id']]
        o.append('<a id="%s"></a>\n\n## %s' % (c['id'], t[0]))
        o.append('[%s #%d](https://github.com/%s/pull/%d) · `%s` · +%d / -%d' % (c['repo'], c['n'], c['repo'], c['n'], c['type'], c['add'], c['del']))
        names = ['problem', 'change', 'proof', 'review', 'lesson']
        o.append('\n'.join('- **%s:** %s' % (C[k], t[i + 1]) for i, k in enumerate(names)))
    o.append(C['outro'])
    o.append('> ' + C['quote'])
    return '\n\n'.join(o)


def plain(md):
    md = strip_blocks(md)
    md = re.sub(r'```.*?```', ' ', md, flags=re.S)
    md = re.sub(r'<[^>]+>', ' ', md)
    md = re.sub(r'!?\[([^\]]*)\]\([^)]*\)', r'\1', md)
    md = re.sub(r'^\s*[-|: ]+$', ' ', md, flags=re.M)
    return re.sub(r'\s+', ' ', re.sub(r'[*`#>|]|\[[ x]\]', ' ', md)).strip()


def search_index(lang):
    T = I18N[lang]
    base = '/how-to-get-merged/' + url_prefix(lang)
    out = []
    for p in PAGES:
        if p['key'] == 'home':
            continue
        body = strip_blocks(read(folder(lang) + p['file']))
        if p['key'] == 'cases':
            out.append({'t': T['pages']['cases']['title'], 'p': T['pages']['cases']['label'], 'u': base + p['slug'], 'x': plain(T['cases_page']['intro'])})
            for c in CASES:
                t = T['cases'][c['id']]
                out.append({'t': plain(t[0]), 'p': T['pages']['cases']['label'], 'u': base + p['slug'] + '#' + c['id'], 'x': plain(c['repo'] + ' ' + c['type'] + ' ' + ' '.join(t[1:]))[:420]})
            continue
        parts = re.split(r'^## ', re.sub(r'```.*?```', '', body, flags=re.S), flags=re.M)
        out.append({'t': T['pages'][p['key']]['title'], 'p': T['pages'][p['key']]['label'], 'u': base + p['slug'], 'x': plain(parts[0].split('\n', 1)[1])[:420]})
        for i, part in enumerate(parts[1:]):
            h, _, x = part.partition('\n')
            out.append({'t': plain(h), 'p': T['pages'][p['key']]['label'], 'u': base + p['slug'] + '#s%d' % (i + 1), 'x': plain(x)[:420]})
    return json.dumps(out, ensure_ascii=False, separators=(',', ':'))


def yaml(s):
    return json.dumps(s, ensure_ascii=False)


def config(version):
    out = ['# Generated by scripts/sync.py from _data. Edit the data, not this file.',
           'title: How to get merged', 'url: https://kwy404.github.io', 'baseurl: /how-to-get-merged', 'repository: kwy404/how-to-get-merged',
           'author: kwy404', 'asset_version: "%s"' % version, 'markdown: kramdown',
           'kramdown:', '  input: GFM', '  smart_quotes: ["apos", "apos", "quot", "quot"]',
           'plugins:', '  - jekyll-seo-tag', '  - jekyll-sitemap', '  - jekyll-relative-links', '  - jekyll-optional-front-matter', '  - jekyll-titles-from-headings',
           'optional_front_matter:', '  remove_originals: true',
           'readme_index:', '  enabled: false',
           'relative_links:', '  enabled: true', '  collections: false',
           'titles_from_headings:', '  enabled: true', '  strip_title: false',
           'twitter:', '  card: summary_large_image',
           'include:']
    for l in LANGS:
        for n in ('README.md', 'CONTRIBUTING.md'):
            out.append('  - ' + folder(l) + n)
    out += ['exclude:', '  - scripts', '  - LICENSE', '  - _site', '  - node_modules', '  - .github', 'defaults:']
    for l in LANGS:
        T = I18N[l]
        for p in PAGES:
            m = T['pages'][p['key']]
            out += ['  - scope:', '      path: ' + yaml(folder(l) + p['file']), '    values:',
                    '      layout: ' + ('home' if p['key'] == 'home' else 'doc'),
                    '      title: ' + yaml(m['title']), '      description: ' + yaml(fill(m['desc'])),
                    '      lang: ' + l, '      key: ' + p['key'], '      group: ' + p['group'],
                    '      permalink: ' + yaml('/' + url_prefix(l) + p['slug']),
                    '      image:', '        path: /assets/social/social.png', '        width: 1280', '        height: 640',
                    '        alt: ' + yaml(T['home']['banner_alt'])]
    return '\n'.join(out)


def main():
    write('_data/langs.json', json.dumps([{'code': l, 'name': I18N[l]['name'], 'path': url_prefix(l)} for l in LANGS], indent=1, ensure_ascii=False))
    for lang in LANGS:
        for page in PAGES:
            f = folder(lang) + page['file']
            if page['key'] == 'home':
                body = readme(lang)
            elif page['key'] == 'cases':
                body = cases_md(lang)
            elif os.path.exists(path(f)):
                body = strip_blocks(read(f))
            else:
                print('missing', f)
                continue
            write(f, assemble(lang, page, body))
        write('assets/search/%s.json' % lang, search_index(lang))
    h = hashlib.sha256()
    for f in ('assets/site/monsoon.css', 'assets/site/site.css', 'assets/site/app.js') + tuple('assets/search/%s.json' % l for l in LANGS):
        if os.path.exists(path(f)):
            h.update(read(f).encode())
    write('_config.yml', config(h.hexdigest()[:10]))


if __name__ == '__main__':
    main()
