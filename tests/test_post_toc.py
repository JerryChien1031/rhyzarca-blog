import sys
import tempfile
import unittest
from pathlib import Path

from bs4 import BeautifulSoup

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from markdown_parser import parse_and_convert


class PostTocTests(unittest.TestCase):
    def render(self, body, folder='_posts', name='example'):
        with tempfile.TemporaryDirectory() as tmp:
            source = Path(tmp) / folder / (name + '.md')
            source.parent.mkdir()
            source.write_text(body, encoding='utf-8')
            _, html = parse_and_convert(source, [])
        return BeautifulSoup(html, 'html.parser')

    def test_h3_outline_includes_quoted_further_reading_and_preserves_ids(self):
        body = '### First {#original}\n\n#### Detail\n\n### Second\n\n> ### Further reading'
        soup = self.render(body)
        toc = soup.select_one('nav[data-rz-post-toc]')
        self.assertEqual(toc.find_next_sibling().name, 'h3')
        self.assertEqual(toc['aria-label'], '本文目錄')
        self.assertEqual([a.get_text() for a in toc.select('a')], ['First', 'Second', 'Further reading'])
        for link, heading in zip(toc.select('a'), soup.select('h3')):
            self.assertEqual(soup.find_all(id=link['href'][1:]), [heading])
        self.assertEqual(toc.a['href'], '#original')

    def test_generated_ids_do_not_collide_across_posts_or_with_existing_targets(self):
        body = '<span id="rz-one-1"></span>\n\n## First\n\n### Detail\n\n## Second'
        combined = self.render(body, name='one')
        combined.append(self.render('## First\n\n## Second', name='two'))
        links = combined.select('nav[data-rz-post-toc] a')
        self.assertEqual([a.get_text() for a in links], ['First', 'Second'] * 2)
        for link in links:
            targets = combined.find_all(id=link['href'][1:])
            self.assertEqual(len(targets), 1)
            self.assertEqual(targets[0].name, 'h2')

    def test_scope_and_short_articles(self):
        self.assertFalse(self.render('A short note.').select('[data-rz-post-toc]'))
        self.assertFalse(self.render('## One\n\n## Two', folder='_pages').select('[data-rz-post-toc]'))
        page = '---\nlang: en\n---\n\n## About\n\n## Contact'
        self.assertFalse(self.render(page, folder='_pages').select('[data-rz-post-toc]'))
        soup = self.render('## One\n\n### Subchapter')
        self.assertEqual([a.get_text() for a in soup.select('nav a')], ['One', 'Subchapter'])

    def test_english_h3_outline_is_in_the_body_imported_on_language_switch(self):
        source = ROOT / '_pages/rhyzarca-origin-and-value-en.md'
        _, html = parse_and_convert(source)
        soup = BeautifulSoup(html, 'html.parser')
        body = soup.select_one('[data-rz-edition-body][lang="en"]')
        toc, = body.select('nav[data-rz-post-toc]')
        self.assertEqual(toc['aria-label'], 'Table of Contents')
        self.assertIn('Table of Contents', toc.select_one('.toc-title').get_text())
        links = toc.select('a')
        headings = body.select('h3')
        self.assertEqual([a.get_text() for a in links], [h.get_text().strip() for h in headings])
        for link, heading in zip(links, headings):
            self.assertEqual(body.find_all(id=link['href'][1:]), [heading])
        self.assertIn(body.select_one('blockquote h3'), headings)

    def test_existing_tesla_fragments(self):
        editions = (
            ('_posts/2026-12-03-machine-hermeneutics-tesla-mental-lab.md', 'zh-TW', '互動'),
            ('_pages/tesla-mental-lab-en.md', 'en', 'teams'),
        )
        for path, lang, chapter in editions:
            with self.subTest(lang=lang):
                _, html = parse_and_convert(ROOT / path)
                soup = BeautifulSoup(html, 'html.parser')
                toc, = soup.select(f'[data-rz-edition-body][lang="{lang}"] nav[data-rz-post-toc]')
                self.assertEqual([a['href'] for a in toc.select('a')], [f'#section-{i}' for i in range(6)])
                self.assertIn(chapter, soup.find(id='section-2').get_text())
