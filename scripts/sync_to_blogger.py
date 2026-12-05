import os
import glob
import json
from http import HTTPStatus
import time
import tempfile
import sys
import frontmatter
import re
from markdown_parser import parse_and_convert
from blog_language import blogger_post_enabled, load_catalog, verified_url
from blogger_api import (
    get_blogger_service,
    BloggerAuthorizationError,
    PageInsertUnconfirmed,
    publish_post,
    upsert_page
)
from blogger_post_permalink import fetch_post, upsert_with_permalink, require_slug
from dotenv import load_dotenv
from googleapiclient.errors import HttpError

# 1. 載入位於 scripts 底下的 .env 檔案
load_dotenv(dotenv_path=os.path.join(os.path.dirname(__file__), '.env'))
BLOG_ID = os.getenv('BLOGGER_BLOG_ID')

# 2. 定義路徑：根目錄下的 _posts 資料夾
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.dirname(CURRENT_DIR)
POSTS_DIR = os.path.join(PROJECT_ROOT, '_posts')
PAGES_DIR = os.path.join(PROJECT_ROOT, '_pages')

def update_markdown_frontmatter(filepath, post_id, post_url=None, legacy_post_id=None, published_at=None):
    """Persist actual Blogger identity immediately, including partial migration progress.

    Do not invent ID/URL. This checkpoint is repeated safely on retries; GitHub's
    existing Workflow commits the resulting true metadata back to the repository.
    """
    with open(filepath, 'r', encoding='utf-8') as f:
        post = frontmatter.load(f)

    updates = {'blogger_post_id': str(post_id)}
    if post_url:
        updates['blogger_post_url'] = str(post_url)
    if published_at:
        updates['blogger_published_at'] = str(published_at)
    if legacy_post_id:
        updates['blogger_migrate_from_id'] = str(legacy_post_id)

    if all(post.metadata.get(key) == value for key, value in updates.items()):
        return
    post.metadata.update(updates)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(frontmatter.dumps(post))

def update_page_frontmatter(filepath, page_id, page_url):
    """Atomically persist real API identity, using the existing frontmatter serializer."""
    with open(filepath, 'r', encoding='utf-8') as f:
        page = frontmatter.load(f)
    if (page.metadata.get('blogger_page_id') == page_id and
            page.metadata.get('blogger_page_url') == page_url):
        return
    page.metadata['blogger_page_id'] = page_id
    page.metadata['blogger_page_url'] = page_url
    temporary = None
    try:
        with tempfile.NamedTemporaryFile(mode='w', encoding='utf-8',
                                         dir=os.path.dirname(filepath), delete=False) as f:
            temporary = f.name
            f.write(frontmatter.dumps(page))
        os.replace(temporary, filepath)
    finally:
        if temporary and os.path.exists(temporary):
            os.unlink(temporary)


class PageSyncFailures(RuntimeError):
    def __init__(self, failures):
        self.failures = failures
        super().__init__(f'{len(failures)} Blogger Page sync failures')


def http_details(exc):
    """Expose structured provider reasons and known messages, never URLs or raw error content."""
    status = int(exc.resp.status)
    try:
        detail = json.loads(exc.content).get('error', {})
    except (ValueError, TypeError, AttributeError):
        detail = {}
    if not isinstance(detail, dict):
        detail = {}
    entries = (detail.get('errors') or []) + (detail.get('details') or [])
    reasons = {entry['reason'] for entry in entries if isinstance(entry, dict)
               and isinstance(entry.get('reason'), str)
               and re.fullmatch(r'[A-Za-z][A-Za-z_]{1,60}', entry['reason'])}
    # Google error messages can include request URLs, identifiers and quota consumers.
    message = str(detail.get('message', '')).lower()
    hints = (
        (r'(?:daily|per day|perday)', 'Daily usage limit'),
        (r'(?:number of pages|too many pages|page limit)', 'Blog Page count limit'),
        (r'(?:too large|too long|content length|payload size|size limit)', 'Content size limit'),
        (r'(?:rate limit|too many requests|too quickly)', 'Request rate limit'),
        (r'(?:quota|resource has been exhausted)', 'Quota exhausted'),
        (r'(?:permission|not authorized|not permitted)', 'Permission denied'),
        (r'(?:invalid value|invalid argument|invalid request)', 'Invalid request'),
    )
    hint = next((label for pattern, label in hints if re.search(pattern, message)), None)
    phrase = HTTPStatus(status).phrase if status in HTTPStatus._value2member_map_ else 'Blogger API error'
    summary = 'HTTP ' + str(status) + ' ' + (', '.join(sorted(reasons)) or phrase)
    if hint and hint.lower() not in summary.lower():
        summary += ' (' + hint + ')'
    return status, reasons, summary


def error_summary(exc):
    return http_details(exc)[2] if isinstance(exc, HttpError) else type(exc).__name__


def sync_page(service, path, metadata, html):
    def checkpoint(response):
        if not response.get('id') or not response.get('url'):
            raise ValueError('Blogger response missing real Page ID / URL.')
        update_page_frontmatter(path, str(response['id']), response['url'])

    last_error = None
    allow_insert = True
    for delay in (3, 9, 24, None):
        try:
            response = upsert_page(service, BLOG_ID, metadata, html, checkpoint, allow_insert=allow_insert)
            print(f"Page synced: {response['id']} {response['url']}")
            return
        except HttpError as exc:
            status, reasons, summary = http_details(exc)
            if not (status == 429 or 500 <= status < 600 or
                    (status == 403 and reasons & {'rateLimitExceeded', 'userRateLimitExceeded'})):
                raise
            last_error = exc
            if getattr(exc, 'page_insert_uncertain', False):
                allow_insert = False
            if delay is not None:
                retry_after = str(exc.resp.get('retry-after', ''))
                if retry_after.isdigit():
                    delay = min(60, max(delay, int(retry_after)))
        except PageInsertUnconfirmed:
            summary = error_summary(last_error) + ' (insert unconfirmed; lookup only)'
        if delay is None:
            raise last_error
        print(f"Page {metadata['page_key']}: {summary}; checking identity again in {delay}s", flush=True)
        time.sleep(delay)
        metadata = frontmatter.load(path).metadata


def page_sources():
    pages = [(p, frontmatter.load(p).metadata) for p in sorted(glob.glob(os.path.join(PAGES_DIR, '*.md')))]
    keys = [meta.get('page_key') for _, meta in pages]
    if len(keys) != len(set(keys)):
        raise ValueError('Duplicate page_key in _pages.')
    return pages


def sync_pages(service, *, skip_unresolved=False):
    catalog = load_catalog(PROJECT_ROOT)
    errors = []
    for path, meta in page_sources():
        if (skip_unresolved and 'translation_of' in meta
                and not (meta.get('blogger_page_id') and meta.get('blogger_page_url'))):
            # The first pass has reported this Page. Never repeat an uncertain insert here.
            continue
        try:
            _, html = parse_and_convert(path, catalog)
            sync_page(service, path, meta, html)
        except Exception as exc:
            errors.append((os.path.basename(path), error_summary(exc)))
            print(f"Page {meta['page_key']} failed: {error_summary(exc)}", file=sys.stderr, flush=True)
    if errors:
        raise PageSyncFailures(errors)


def prepare_editions(service, files):
    """Resolve real destinations before rendering permanent reciprocal links."""
    errors = []
    pages = page_sources()
    paired = {str(meta['translation_of']) for _, meta in pages if 'translation_of' in meta}
    for path in files:
        meta = frontmatter.load(path).metadata
        pid = str(meta.get('blogger_post_id') or '')
        if pid and pid in paired and not (meta.get('blogger_post_url') and meta.get('blogger_published_at')):
            try:
                post = fetch_post(service.posts(), BLOG_ID, pid)
                if str(post['id']) != pid or post.get('status') != 'LIVE' or not post.get('published'):
                    raise ValueError('Translation source must be a published Blogger Post.')
                update_markdown_frontmatter(path, pid, verified_url(post['url']), published_at=post['published'])
            except Exception as exc:
                errors.append((os.path.basename(path), type(exc).__name__))

    catalog = load_catalog(PROJECT_ROOT)
    live = {row['id'] for row in catalog}
    for path, meta in pages:
        if 'translation_of' not in meta or (meta.get('blogger_page_id') and meta.get('blogger_page_url')):
            continue
        try:
            if str(meta['translation_of']) not in live:
                raise ValueError('Missing live source for English Page.')
            _, html = parse_and_convert(path, catalog)
            sync_page(service, path, meta, html)
        except Exception as exc:
            errors.append((os.path.basename(path), error_summary(exc)))
            print(f"Page {meta['page_key']} failed: {error_summary(exc)}", file=sys.stderr, flush=True)
        # Spread new Page writes across the run, including provider rejections.
        time.sleep(3)
    return errors


def sync_posts(service, *, prepare=False):
    if not os.path.exists(POSTS_DIR):
        print(f"❌ 錯誤找不到 _posts 資料夾: {POSTS_DIR}")
        return [('_posts', 'FileNotFoundError')]
    md_files = glob.glob(os.path.join(POSTS_DIR, '*.md'))
    print(f"📁 找到共 {len(md_files)} 篇 Markdown 文章。")
    if not prepare:
        return publish_files(service, md_files)

    # New Posts receive their API identity before the catalog is distributed.
    eligible = []
    new = []
    for path in md_files:
        post = frontmatter.load(path)
        if not blogger_post_enabled(post):
            print(f"略過 Blogger 同步：{os.path.basename(path)} (blogger_sync: false)")
            continue
        eligible.append(path)
        if not post.get('blogger_post_id'):
            new.append(path)
    failures = publish_files(service, new, load_catalog(PROJECT_ROOT)) if new else []
    failures.extend(prepare_editions(service, eligible))
    blocked = {name for name, _ in failures}
    ready = [p for p in eligible if os.path.basename(p) not in blocked]
    return failures + publish_files(service, ready, load_catalog(PROJECT_ROOT))


def publish_files(service, md_files, catalog=None):
    failures = []
    for filepath in md_files:
        filename = os.path.basename(filepath)
        print(f"\n----------------------------------------")
        print(f"正在處理檔案: {filename}")

        try:
            # 先讀取原始 Frontmatter 以取得 blogger_post_id
            with open(filepath, 'r', encoding='utf-8') as f:
                raw_post = frontmatter.load(f)
            if not blogger_post_enabled(raw_post):
                continue
            blogger_post_id = raw_post.metadata.get('blogger_post_id')

            # 轉譯 HTML 與取得 Metadata
            metadata, html_content = parse_and_convert(filepath, catalog)
            title = metadata.get('title', '無標題')
            tags = metadata.get('tags', [])
            categories = metadata.get('categories', [])
            labels = list(set(tags + categories))

            # New contract: verified ASCII permalink survives the Chinese title update.
            # Existing articles without the field retain the historical publishing path.
            permalink_slug = metadata.get('blogger_permalink_slug')
            if permalink_slug:
                permalink_slug = require_slug(permalink_slug)
                published_date = metadata.get('date')
                if hasattr(published_date, 'strftime'):
                    yyyy_mm = published_date.strftime('%Y/%m')
                else:
                    match = re.match(r'^(\d{4})-(\d{2})', str(published_date or ''))
                    if not match:
                        raise ValueError('Cannot determine Blogger permalink year/month from date')
                    yyyy_mm = match.group(1) + '/' + match.group(2)
                expected_path = f'/{yyyy_mm}/{permalink_slug}.html'
                migration_id = metadata.get('blogger_migrate_from_id')
                expected_old_path = metadata.get('blogger_migrate_expected_old_path')
                # A migration is explicit and constrained to the exact original ID/path.
                def checkpoint(post_id, real_url, original_id):
                    update_markdown_frontmatter(
                        filepath, post_id, real_url, original_id)
                verified = upsert_with_permalink(
                    service, BLOG_ID, title=title, html_content=html_content,
                    labels=labels, slug=permalink_slug, expected_path=expected_path,
                    current_post_id=blogger_post_id,
                    migration_from_id=migration_id,
                    expected_old_path=expected_old_path, checkpoint=checkpoint)
                if verified.get('published'):
                    update_markdown_frontmatter(filepath, verified['id'], verified['url'],
                                                published_at=verified['published'])
                print(f"✅ Blogger permalink verified: {verified['url']}")
                print(f"✅ Blogger Post ID: {verified['id']}")
                time.sleep(5)
                continue

            if not blogger_post_id:
                print(f"👉 狀態：尚未發布，正在發布新文章「{title}」...")
                def save_published(response):
                    try:
                        url, published = verified_url(response['url']), response['published']
                    except (KeyError, ValueError):
                        # The insert already succeeded. Preserve its ID even if the URL is unusable.
                        update_markdown_frontmatter(filepath, response['id'])
                        raise
                    update_markdown_frontmatter(filepath, response['id'], url, published_at=published)
                new_post_id = publish_post(service, BLOG_ID, title, html_content, labels,
                                           checkpoint=save_published)
                print(f"✅ 發布成功！Blogger 文章 ID: {new_post_id}")

                # 自動將 ID 回寫 Markdown，避免重複新增
                update_markdown_frontmatter(filepath, new_post_id)
                print(f"📝 已自動將 blogger_post_id 寫回 Markdown 檔案。")

                time.sleep(10)
            else:
                print(f"👉 狀態：已發布過 (ID: {blogger_post_id})，正在更新內容...")
                publish_post(service, BLOG_ID, title, html_content, labels, existing_post_id=blogger_post_id)
                print(f"✅ 更新成功！")
                time.sleep(5)

        except Exception as e:
            failures.append((filename, type(e).__name__))
            print(f"❌ 同步檔案 {filename} 失敗 ({type(e).__name__})")
            time.sleep(10)

    return failures


def main():
    if not BLOG_ID:
        raise RuntimeError('BLOGGER_BLOG_ID is missing.')
    try:
        service = get_blogger_service()
    except BloggerAuthorizationError as exc:
        print(f"❌ {exc}", file=sys.stderr)
        return 1

    try:
        failures = sync_posts(service, prepare=True)
    except Exception as exc:
        print(f"❌ Blogger publication preparation failed ({type(exc).__name__})", file=sys.stderr)
        return 1
    try:
        sync_pages(service, skip_unresolved=True)
    except PageSyncFailures as exc:
        failures.extend(exc.failures)
    except Exception as exc:
        failures.append(('_pages', error_summary(exc)))

    if failures:
        print(f"❌ 同步未全部成功，共 {len(failures)} 項失敗：", file=sys.stderr)
        for path, error_type in failures:
            print(f"- {path}: {error_type}", file=sys.stderr)
        return 1
    print('✅ Posts 與 Pages 同步全部成功。')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
