"""Check the tracked layout, draft lifecycle and article image references without publishing."""
import argparse
import os
from pathlib import Path, PurePosixPath
import posixpath
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit

from bs4 import BeautifulSoup
import frontmatter
import markdown
import yaml


ROOT = Path(__file__).resolve().parents[1]
ARTICLE_DIRS = {"_posts", "_pages", "_drafts"}
IMAGE_DIR = "assets/images/posts/"
PUBLISHED_FIELDS = (
    "blogger_post_id", "blogger_post_url", "blogger_page_id", "blogger_page_url",
    "blogger_published_at",
)


def run_git(root, *args):
    return subprocess.run(
        ["git", "--no-optional-locks", "-C", str(root), *args],
        capture_output=True, check=True,
    ).stdout


def tracked_paths(root, *options):
    data = run_git(root, "ls-files", "--cached", "-z", *options)
    return {os.fsdecode(name) for name in data.split(b"\0") if name}


def check_repository(root):
    tracked = tracked_paths(root)
    # Use this repository's .gitignore files, without personal or .git/info exclusions.
    # Check index entries too: git add -f can otherwise publish ignored files.
    excluded = tracked_paths(root, "--ignored", "--exclude-per-directory=.gitignore")
    errors = [f"Tracked path excluded by repository .gitignore: {name}" for name in sorted(excluded)]
    return errors + check_layout(root, tracked - excluded)


def document(text):
    html = markdown.markdown(text, extensions=["extra", "sane_lists", "nl2br"])
    return BeautifulSoup(html, "html.parser")


def documented_roots(readme):
    entries = set()
    for row in document(readme).select("table tr"):
        cells = row.find_all("td", recursive=False)
        if len(cells) < 2 or not cells[1].get_text(strip=True):
            continue
        code = cells[0].find("code")
        if code and code.get_text() == cells[0].get_text(strip=True):
            entries.add(code.get_text())
    return entries


def local_image_path(value, article):
    url = urlsplit(value)
    path = unquote(url.path)
    if url.netloc:
        if url.hostname == "cdn.jsdelivr.net":
            prefix = re.match(r"^/gh/jerrychien1031/rhyzarca-blog(?:@[^/]+)?/", path, re.I)
            if not prefix:
                return None
            path = "/" + path[prefix.end():]
        elif url.hostname != "blog.rhyzarca.com":
            return None
    elif url.scheme or not path:
        return None
    if path.startswith("/"):
        return posixpath.normpath(path).lstrip("/")
    return posixpath.normpath(posixpath.join(posixpath.dirname(article), path))


def article_images(post):
    cover = post.get("image")
    if isinstance(cover, str) and cover.strip():
        yield cover.strip()
    soup = document(post.content)
    for element in soup.select("img[src], img[srcset], picture source[srcset], a[href]"):
        if element.find_parent(["pre", "code", "template"]):
            continue
        if element.name == "a":
            href = element["href"]
            if urlsplit(href).path.lower().endswith((".svg", ".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif")):
                yield href
            continue
        if element.get("src"):
            yield element["src"]
        srcset = element.get("srcset", "")
        if srcset and "data:" not in srcset.lower():
            for candidate in srcset.split(","):
                if candidate.strip():
                    yield candidate.split()[0]


def draft_name(path):
    return re.sub(r"^\d{4}-\d{2}-\d{2}-", "", PurePosixPath(path).stem).casefold()


def check_layout(root, paths):
    errors = []
    readme = root / "README.md"
    if not readme.is_file():
        return ["Missing README.md"]
    listed = documented_roots(readme.read_text(encoding="utf-8-sig"))
    top = {path.split("/", 1)[0] + ("/" if "/" in path else "") for path in paths}
    errors.extend(f"README.md is missing a purpose for {name}" for name in sorted(top - listed))

    articles = sorted(path for path in paths if path.split("/", 1)[0] in ARTICLE_DIRS
                      and PurePosixPath(path).suffix.lower() in {".md", ".markdown"}
                      and PurePosixPath(path).name.lower() != "readme.md")
    published_names = {draft_name(path) for path in articles if not path.startswith("_drafts/")}
    referenced = set()
    for path in articles:
        try:
            post = frontmatter.loads((root / path).read_text(encoding="utf-8-sig"))
        except (OSError, UnicodeError, ValueError, yaml.YAMLError) as error:
            errors.append(f"{path}: cannot read article ({type(error).__name__})")
            continue
        if path.startswith("_drafts/"):
            if draft_name(path) in published_names:
                errors.append(f"{path}: draft duplicates a published filename")
            for field in PUBLISHED_FIELDS:
                if post.get(field):
                    errors.append(f"{path}: draft has published identity {field}")
        for value in sorted(set(article_images(post))):
            target = local_image_path(value, path)
            if target is None:
                continue
            referenced.add(target)
            if target not in paths or not (root / target).is_file():
                errors.append(f"{path}: image is missing or untracked: {target}")
    for path in sorted(p for p in paths if p.startswith(IMAGE_DIR) and p not in referenced):
        errors.append(f"{path}: no article references this image")
    return errors


def check_local(root):
    errors = []
    changed = run_git(root, "status", "--porcelain=v1", "--untracked-files=all")
    if changed:
        errors.append("Uncommitted working-tree changes:\n" + os.fsdecode(changed).rstrip())
    try:
        counts = run_git(root, "rev-list", "--left-right", "--count", "HEAD...@{upstream}").split()
    except subprocess.CalledProcessError:
        errors.append("The current branch has no available upstream tracking ref")
    else:
        if counts != [b"0", b"0"]:
            errors.append(f"HEAD versus local upstream ref: ahead {int(counts[0])}, behind {int(counts[1])}")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--local", action="store_true",
                        help="also check uncommitted changes and the local upstream ref (no fetch)")
    args = parser.parse_args()
    errors = check_repository(ROOT)
    if args.local:
        errors.extend(check_local(ROOT))
    for error in errors:
        print(error, file=sys.stderr)
    if not errors:
        print("Repository layout, drafts and article image references verified.")
    return int(bool(errors))


if __name__ == "__main__":
    raise SystemExit(main())
