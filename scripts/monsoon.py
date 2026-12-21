#!/usr/bin/env python3
"""Build assets/site/monsoon.css: the Monsoon tokens, reset and only the utilities used in the layouts.

    npm pack monsooncss@0.2.1 && tar xzf monsooncss-0.2.1.tgz
    python3 scripts/monsoon.py package

The site has no Monsoon components, so they are removed before the official purge command runs.
"""
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'site', 'monsoon.css')
package = os.path.abspath(sys.argv[1])
css = open(os.path.join(package, 'dist', 'monsoon.css'), encoding='utf-8').read()
marker = '/* monsoon:utilities */'
css = css.split('/* Keyframes */', 1)[0] + marker + css.split(marker, 1)[1]
with tempfile.TemporaryDirectory() as tmp:
    src, dst = os.path.join(tmp, 'src.css'), os.path.join(tmp, 'out.css')
    with open(src, 'w', encoding='utf-8') as f:
        f.write(css)
    subprocess.run(['node', os.path.join(package, 'bin', 'monsoon.mjs'), 'purge', os.path.join(ROOT, '_layouts', '*.html'),
                    os.path.join(ROOT, '_includes', '*.html'), '--css', src, '-o', dst], check=True)
    css = open(dst, encoding='utf-8').read()
css = re.sub(r'--color-[a-z]+-\d+:[^;}]+;?', '', css)
with open(OUT, 'w', encoding='utf-8', newline='\n') as f:
    f.write(css.strip() + '\n')
print('wrote assets/site/monsoon.css, %d bytes' % os.path.getsize(OUT))
