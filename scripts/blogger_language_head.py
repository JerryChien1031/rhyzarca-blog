"""Print the replaceable Blogger theme <head> fragment for published translations.

Run after the sync has saved Blogger identities:
    python scripts/blogger_language_head.py FULL_COMMIT_SHA
The revision must contain assets/js/blog-language-index.js. Blogger already
emits the current page's canonical through its native all-head-content include.
"""
import argparse
import json
from pathlib import Path
import re
from xml.sax.saxutils import quoteattr

try:
    from .blog_language import LANG, load_catalog
except ImportError:
    from blog_language import LANG, load_catalog


CDN = 'https://cdn.jsdelivr.net/gh/jerrychien1031/rhyzarca-blog@'
ASSET = '/assets/js/blog-language-index.js'
SHA = r'[a-fA-F0-9]{40}'


def asset_url(value):
    if re.fullmatch(SHA, value):
        return CDN + value.lower() + ASSET
    match = re.fullmatch(re.escape(CDN) + '(' + SHA + ')' + re.escape(ASSET), value, re.I)
    if not match:
        raise ValueError('Pass a full Git commit SHA or the matching commit-pinned jsDelivr index script URL.')
    return CDN + match.group(1).lower() + ASSET


def render_head(root, script):
    if not all((root / directory).is_dir() for directory in ('_posts', '_pages')):
        raise ValueError('Repository root must contain _posts and _pages.')
    lines = [
        '<!-- BEGIN Rhyzarca bilingual head -->',
        f'<script defer="defer" src={quoteattr(asset_url(script))}></script>',
    ]
    for row in load_catalog(root):
        if not row['en']:
            continue
        urls = [row[language]['url'] for language in ('zh', 'en')]
        # Quote for the Blogger expression first, then for its XML attribute.
        cond = ' or '.join(f'data:blog.canonicalUrl == {json.dumps(url)}' for url in urls)
        lines.append(f'<b:if cond={quoteattr(cond)}>')
        for lang, url in zip((LANG['zh'], LANG['en']), urls):
            lines.append(f'  <link rel="alternate" hreflang={quoteattr(lang)} href={quoteattr(url)}/>')
        lines.append('</b:if>')
    lines.append('<!-- END Rhyzarca bilingual head -->')
    return '\n'.join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('script', help='Full Git commit SHA or immutable jsDelivr URL of the list script')
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1],
                        help='Checkout containing the synchronized Blogger identities')
    args = parser.parse_args()
    try:
        print(render_head(args.root, args.script))
    except ValueError as error:
        parser.exit(2, f'{error}\n')


if __name__ == '__main__':
    main()
