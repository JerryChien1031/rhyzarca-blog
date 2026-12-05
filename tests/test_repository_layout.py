import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from scripts.check_repository import check_layout, check_local, check_repository, run_git


class RepositoryLayoutTests(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.paths = set()
        self.add("README.md", "| Path | Purpose |\n| --- | --- |\n"
                 "| `README.md` | Project information |\n"
                 "| `_drafts/` | Unpublished articles |\n"
                 "| `_posts/` | Published articles |\n"
                 "| `_pages/` | Pages and translations |\n"
                 "| `assets/` | Article pictures |\n")

    def add(self, path, text=""):
        file = self.root / path
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(text, encoding="utf-8")
        self.paths.add(path)

    def test_tracked_files_and_directories_need_actual_table_rows(self):
        self.add("tools/task.py")
        self.add("NOTICE")
        with (self.root / "README.md").open("a", encoding="utf-8") as file:
            file.write("\n\n~~~markdown\n| Path | Use |\n| --- | --- |\n| `tools/` | Examples |\n~~~\n")
        self.assertEqual(check_layout(self.root, self.paths), [
            "README.md is missing a purpose for NOTICE", "README.md is missing a purpose for tools/",
        ])

    def test_draft_identity_and_duplicate_published_article_or_page(self):
        self.add("_posts/2026-08-01-example.md", "# Example")
        self.add("_pages/about.md", "# About")
        self.add("_drafts/example.md", "---\nblogger_post_id: '12'\n---\nArticle")
        self.add("_drafts/about.md", "---\nblogger_page_url: https://blog.rhyzarca.com/p/about.html\n---")
        self.add("_drafts/new-en.md", "---\ntranslation_of: '42'\n---\nPending")
        issues = check_layout(self.root, self.paths)
        self.assertEqual(len(issues), 4)
        self.assertIn("_drafts/example.md: draft duplicates a published filename", issues)
        self.assertIn("_drafts/example.md: draft has published identity blogger_post_id", issues)
        self.assertIn("_drafts/about.md: draft duplicates a published filename", issues)
        self.assertIn("_drafts/about.md: draft has published identity blogger_page_url", issues)

    def test_images_match_front_matter_body_and_original_links(self):
        self.add("_posts/article.md",
                 "---\nimage: /assets/images/posts/cover.jpg\n---\n"
                 "![body][body]\n\n[body]: ../assets/images/posts/chart%20A.webp?v=1\n\n"
                 '<picture><source srcset="/assets/images/posts/mobile.jpg 1x"></picture>\n\n'
                 "[Original](https://cdn.jsdelivr.net/gh/JerryChien1031/rhyzarca-blog@main/assets/images/posts/source.svg)\n\n"
                 "![External](https://example.com/assets/images/posts/foreign.jpg)\n\n"
                 "~~~markdown\n![Example](/assets/images/posts/example.svg)\n~~~\n")
        for name in ("cover.jpg", "chart A.webp", "mobile.jpg", "source.svg"):
            self.add("assets/images/posts/" + name)
        self.assertEqual(check_layout(self.root, self.paths), [])

    def test_unreferenced_or_missing_or_untracked_images(self):
        self.add("_pages/a-en.md", "![Missing](/assets/images/posts/missing.jpg)\n\n"
                 "![Local](/assets/images/posts/untracked.png)")
        self.add("assets/images/posts/unused.jpg")
        self.add("assets/images/posts/untracked.png")
        self.paths.remove("assets/images/posts/untracked.png")
        self.assertEqual(check_layout(self.root, self.paths), [
            "_pages/a-en.md: image is missing or untracked: assets/images/posts/missing.jpg",
            "_pages/a-en.md: image is missing or untracked: assets/images/posts/untracked.png",
            "assets/images/posts/unused.jpg: no article references this image",
        ])

    def test_local_check_reports_changes_and_divergence(self):
        with patch("scripts.check_repository.run_git", side_effect=[b"?? notes.txt\n", b"2\t3\n"]):
            errors = check_local(self.root)
            self.assertIn("?? notes.txt", errors[0])
            self.assertIn("ahead 2, behind 3", errors[1])
        with patch("scripts.check_repository.run_git", side_effect=[b"", b"0\t0\n"]):
            self.assertEqual(check_local(self.root), [])
        with patch("scripts.check_repository.run_git", side_effect=[b"", subprocess.CalledProcessError(1, "git")]):
            self.assertIn("no available upstream", check_local(self.root)[0])

    def test_force_added_files_use_only_project_ignore_rules(self):
        run_git(self.root, "init", "-q")
        self.add(".gitignore", "token.json\n.local-preview/\n")
        self.add("scripts/token.json")
        self.add(".local-preview/note.md")
        self.add("_posts/personal.md")
        self.add("_posts/local.md")
        self.add("_posts/keep.md")
        self.add("_posts/.gitignore", "*.md\n!keep.md\n!personal.md\n!local.md\n")
        personal = self.root / ".git" / "personal-ignore"
        personal.write_text("personal.md\n", encoding="utf-8")
        run_git(self.root, "config", "core.excludesFile", str(personal))
        (self.root / ".git/info/exclude").write_text("local.md\n", encoding="utf-8")
        self.add("_posts/ignored.md")
        with (self.root / "README.md").open("a", encoding="utf-8") as readme:
            readme.write("| `.gitignore` | Project rules |\n")
        run_git(self.root, "add", "-f", "--", *sorted(self.paths))
        self.assertEqual(check_repository(self.root), [
            "Tracked path excluded by repository .gitignore: .local-preview/note.md",
            "Tracked path excluded by repository .gitignore: _posts/ignored.md",
            "Tracked path excluded by repository .gitignore: scripts/token.json",
        ])
