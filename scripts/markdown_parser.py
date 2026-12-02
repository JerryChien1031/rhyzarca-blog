import os
from pathlib import Path
from urllib.parse import urlsplit
import frontmatter
import markdown
from bs4 import BeautifulSoup
try:
    from .blog_language import add_navigation, catalog_script, load_catalog
    from .blogger_taxonomy import render_category_runtime
except ImportError:
    from blog_language import add_navigation, catalog_script, load_catalog
    from blogger_taxonomy import render_category_runtime

# 將此處替換為您的 GitHub 使用者名稱與倉庫名稱
# 格式為：https://cdn.jsdelivr.net/gh/使用者名稱/倉庫名稱@main
CDN_BASE_URL = "https://cdn.jsdelivr.net/gh/jerrychien1031/rhyzarca-blog@main"

ROOT = Path(__file__).resolve().parents[1]
BLOG_HOST = 'blog.rhyzarca.com'


def mark_external_links(soup):
    """Publish link behavior with the body so it survives in-place language changes."""
    for link in soup.select('a[href]:not([download])'):
        try:
            url = urlsplit(link['href'])
            host = url.hostname
        except ValueError:
            continue
        if url.scheme not in ('', 'http', 'https') or not host or host.rstrip('.') == BLOG_HOST:
            continue
        link['target'] = '_blank'
        rel = [token for token in link.get('rel', []) if token.lower() != 'opener']
        existing = {token.lower() for token in rel}
        link['rel'] = rel + [token for token in ('noopener', 'noreferrer') if token not in existing]


def add_post_toc(soup, stem, label):
    """Publish the outline in the article body so it survives language switches."""
    headings = [h for h in soup.select('h2, h3, h4')
                if h.get_text(strip=True) and not h.find_parent(['nav', 'pre', 'template'])]
    if not headings or soup.select_one('[data-rz-post-toc]'):
        return
    levels = sorted({h.name for h in headings})
    main = [h for h in headings if h.name == levels[0]]
    if len(main) == 1 and len(levels) > 1:
        main = [h for h in headings if h.name in levels[:2]]

    toc = soup.new_tag('nav', attrs={'data-rz-post-toc': '', 'aria-label': label})
    title = soup.new_tag('strong', attrs={'class': 'toc-title'})
    title.string = f'📑 {label}'
    toc.append(title)
    items = soup.new_tag('ul')
    toc.append(items)
    used_ids = {node['id'] for node in soup.select('[id]')}
    for index, heading in enumerate(main, start=1):
        if not heading.get('id'):
            anchor = f'rz-{stem}-{index}'
            while anchor in used_ids:
                anchor += '-section'
            heading['id'] = anchor
            used_ids.add(anchor)
        heading['data-rz-toc-target'] = ''
        link = soup.new_tag('a', href='#' + heading['id'])
        link.string = heading.get_text().strip()
        item = soup.new_tag('li')
        item.append(link)
        items.append(item)
    main[0].insert_before(toc)


def parse_and_convert(filepath, catalog=None):
    """
    讀取 Markdown 檔案，解析 Frontmatter，
    將內文轉為 HTML，並替換圖片為 CDN 絕對路徑。
    """
    if not os.path.exists(filepath):
        raise FileNotFoundError(f"找不到檔案: {filepath}")

    # 1. 讀取並解析 Frontmatter
    with open(filepath, 'r', encoding='utf-8') as f:
        post = frontmatter.load(f)

    metadata = post.metadata
    content = post.content

    # 2. Markdown 轉 HTML
    # 使用 'extra' 擴充以支援表格 (tables)、定義清單、縮寫等語法
    # 使用 'sane_lists' 讓清單行為更符合預期
    # 加入 'nl2br' 確保一般換行能轉為 <br>
    html_content = markdown.markdown(content, extensions=['extra', 'sane_lists', 'nl2br'])

    # 3. 替換圖片路徑為 CDN 網址
    soup = BeautifulSoup(html_content, 'html.parser')
    mark_external_links(soup)
    for img in soup.find_all('img'):
        src = img.get('src')
        if src and src.startswith('/assets/images/'):
            # 將本地相對路徑替換為 jsDelivr CDN 絕對路徑
            img['src'] = f"{CDN_BASE_URL}{src}"

    source = Path(filepath).resolve()
    if source.parent.name == '_posts':
        add_post_toc(soup, source.stem, '本文目錄')
    elif source.parent.name == '_pages' and metadata.get('lang') == 'en' and metadata.get('translation_of'):
        add_post_toc(soup, source.stem, 'Table of Contents')
    if source.parent.name in ('_posts', '_pages'):
        if catalog is None:
            catalog = load_catalog(source.parent.parent)
        if add_navigation(soup, metadata, catalog):
            reader = soup.new_tag('script', attrs={'data-rz-edition-reader': ''})
            reader.string = (ROOT / 'assets/js/article-language.js').read_text(encoding='utf-8')
            soup.append(reader)
        if catalog:
            soup.append(catalog_script(soup, catalog))
            index = soup.new_tag('script', attrs={'data-rz-index-reader': ''})
            index.string = (ROOT / 'assets/js/blog-language-index.js').read_text(encoding='utf-8')
            soup.append(index)

    # 分類隨正式 HTML 發布，避免讀者仍使用快取七天的舊版 theme JS。
    # 同一首頁可能顯示多篇文章；runtime 有版本鎖與冪等更新，不重複導覽。
    final_html = str(soup) + render_category_runtime()
    return metadata, final_html

if __name__ == "__main__":
    # 簡單的本地測試
    # 指定一篇確實存在的文章來測試
    test_file = "../_posts/2026-08-17-why-rhyzarca-origin-and-value.md"
    try:
        if os.path.exists(test_file):
            print(f"正在測試解析檔案: {test_file}")
            meta, html = parse_and_convert(test_file)
            print("\n--- 取得的 Metadata ---")
            print(meta)
            print("\n--- 轉換後的 HTML (前 500 字元) ---")
            print(html[:500] + "...")
        else:
            print(f"測試檔案 {test_file} 不存在，請確認路徑。")
    except Exception as e:
        print(f"測試發生錯誤: {e}")
