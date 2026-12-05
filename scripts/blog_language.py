"""Pair live Blogger Posts and Pages by identity, then render article navigation."""
from datetime import datetime
import json
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit

import frontmatter


LANG = {'zh': 'zh-TW', 'en': 'en'}
NAMES = {'zh': '繁體中文', 'en': 'English'}
NAV_STYLE = ('position:sticky;top:0;z-index:3;background:#fff;padding:.45rem .7rem;'
             'border:1px solid #d7e0df;border-radius:.4rem;width:fit-content;max-width:100%')


def identity(value):
    value = str(value or '')
    if not re.fullmatch(r'[0-9]+', value):
        raise ValueError(f'Invalid Blogger identity: {value!r}')
    return value


def verified_url(value, page_key=None):
    parts = urlsplit(str(value))
    expected = (rf'/p/{re.escape(page_key)}\.html' if page_key is not None
                else r'/[0-9]{4}/(?:0[1-9]|1[0-2])/[^/]+\.html')
    if (parts.scheme != 'https' or parts.netloc != 'blog.rhyzarca.com'
            or parts.query or parts.fragment or not re.fullmatch(expected, parts.path)):
        raise ValueError(f'Unexpected published Blogger URL: {value!r}')
    return parts.geturl()


def edition(meta, url):
    return {'title': str(meta['title']), 'description': str(meta.get('description') or ''), 'url': url}


def timestamp(value):
    date = datetime.fromisoformat(str(value).replace('Z', '+00:00'))
    if date.tzinfo is None:
        raise ValueError(f'Blogger published timestamp must include a timezone: {value}')
    return date


def blogger_post_enabled(metadata):
    """Posts are eligible unless their YAML explicitly sets blogger_sync to false."""
    return metadata.get('blogger_sync') is not False


def load_catalog(root):
    """Only API-backed URLs are eligible. A source date is not a publication date."""
    root = Path(root)
    rows = {}
    sources = set()
    for path in sorted((root / '_posts').glob('*.md')):
        meta = frontmatter.load(path).metadata
        if not meta.get('blogger_post_id'):
            continue
        post_id = identity(meta['blogger_post_id'])
        if post_id in sources:
            raise ValueError(f'Duplicate Blogger Post ID: {post_id}')
        sources.add(post_id)
        if not blogger_post_enabled(meta) or not meta.get('blogger_post_url') or not meta.get('blogger_published_at'):
            continue
        published = meta['blogger_published_at']
        if not isinstance(published, str):
            published = timestamp(published).isoformat()
        categories = list(meta.get('categories') or [])
        labels = list(dict.fromkeys(categories + list(meta.get('tags') or [])))
        rows[post_id] = {
            'id': post_id, 'published': published, 'categories': categories,
            'labels': labels, 'zh': edition(meta, verified_url(meta['blogger_post_url'])), 'en': None,
        }

    pairs, page_ids, page_urls = set(), set(), set()
    for path in sorted((root / '_pages').glob('*.md')):
        meta = frontmatter.load(path).metadata
        if 'translation_of' not in meta:
            continue
        post_id = identity(meta['translation_of'])
        if post_id not in sources or post_id in pairs or meta.get('lang') != 'en':
            raise ValueError(f'Invalid or duplicate English translation_of in {path.name}: {post_id}')
        pairs.add(post_id)
        if not meta.get('blogger_page_id') or not meta.get('blogger_page_url'):
            continue
        page_id = identity(meta['blogger_page_id'])
        url = verified_url(meta['blogger_page_url'], meta['page_key'])
        if page_id in page_ids or url in page_urls:
            raise ValueError(f'Conflicting Blogger Page identity in {path.name}')
        page_ids.add(page_id)
        page_urls.add(url)
        if post_id in rows:
            rows[post_id]['en'] = edition(meta, url)

    return sorted(rows.values(), key=lambda row: (timestamp(row['published']), row['id']), reverse=True)


def localize_article_links(soup, source_url, lang, catalog):
    """Use the reading language for editorial links to known Blogger articles."""
    by_path = {
        urlsplit(edition['url']).path: row[lang]
        for row in catalog for edition in (row['zh'], row['en']) if edition
    }
    site = urlsplit(source_url).netloc
    for link in soup.select('a[href]:not([download]):not([hreflang]):not([rel~="alternate"])'):
        href = link['href'].strip()
        if not href or href.startswith(('#', '?')):
            continue
        try:
            url = urlsplit(urljoin(source_url, href))
        except ValueError:
            continue
        if url.scheme not in ('http', 'https'):
            continue
        default_port = '443' if url.scheme == 'https' else '80'
        if url.netloc.lower() not in (site, f'{site}:{default_port}') or url.path not in by_path:
            continue
        destination = by_path[url.path]
        if destination:
            permalink = urlsplit(destination['url'])
            link['href'] = permalink._replace(query=url.query, fragment=url.fragment).geturl()
        else:
            # Keep the citation text until Blogger has published the matching edition.
            del link['href']


def add_navigation(soup, meta, catalog):
    lang = 'en' if 'translation_of' in meta else 'zh'
    post_id = str(meta.get('translation_of') or meta.get('blogger_post_id') or '')
    position = next((i for i, row in enumerate(catalog) if row['id'] == post_id), None)
    previous = soup.select_one('nav[data-rz-article][data-rz-lang]')
    if position is not None:
        row = catalog[position]
        localize_article_links(soup, (row[lang] or row['zh'])['url'], lang, catalog)
    if position is None or not catalog[position]['en']:
        if previous:
            previous.decompose()
        return False
    current = row[lang]
    other_lang = 'zh' if lang == 'en' else 'en'
    other = row[other_lang]
    nav = soup.new_tag('nav', attrs={
        'data-rz-article': post_id, 'data-rz-lang': LANG[lang], 'data-rz-self': current['url'],
        'data-rz-title': current['title'], 'data-rz-description': current['description'],
        'aria-label': 'Article language' if lang == 'en' else '文章語言', 'style': NAV_STYLE,
    })
    for item in ('zh', 'en'):
        if item == 'en':
            nav.append(' · ')
        if item == lang:
            option = soup.new_tag('strong', attrs={'aria-current': 'true', 'lang': LANG[item]})
        else:
            option = soup.new_tag('a', attrs={
                'href': other['url'], 'hreflang': LANG[item], 'lang': LANG[item], 'rel': 'alternate',
            })
        option.string = NAMES[item]
        nav.append(option)
    if previous:
        previous.replace_with(nav)
    else:
        lead = soup.find('blockquote')
        if lead and lead.find_parent('blockquote') is None and 'TL;DR' in lead.get_text().upper():
            lead.insert_after(nav)
        else:
            soup.insert(0, nav)

    pager = soup.new_tag('nav', attrs={
        'data-rz-pager': '', 'aria-label': 'More articles' if lang == 'en' else '相鄰文章',
        'style': 'display:flex;flex-wrap:wrap;justify-content:space-between;gap:.75rem;margin:1.5rem 0',
    })
    for label, rel, candidates in [
        ('Newer article' if lang == 'en' else '較新的文章', 'prev', reversed(catalog[:position])),
        ('Older article' if lang == 'en' else '較舊的文章', 'next', catalog[position + 1:]),
    ]:
        neighbor = next((r[lang] for r in candidates if r[lang]), None)
        if neighbor:
            link = soup.new_tag('a', href=neighbor['url'], rel=rel)
            link.string = f'{label} · {neighbor["title"]}'
            pager.append(link)
    if pager.contents:
        soup.append(pager)
    localized = soup.new_tag('div', attrs={'lang': LANG[lang], 'data-rz-edition-body': ''})
    for element in list(soup.contents):
        localized.append(element.extract())
    soup.append(localized)
    return True


def catalog_script(soup, catalog):
    script = soup.new_tag('script', attrs={'type': 'application/json', 'data-rz-catalog': ''})
    # Blogger converts non-ASCII punctuation to HTML entities even in raw script text.
    data = json.dumps(catalog, ensure_ascii=True, separators=(',', ':'))
    script.string = data.replace('&', r'\u0026').replace('<', r'\u003c').replace('>', r'\u003e')
    return script
