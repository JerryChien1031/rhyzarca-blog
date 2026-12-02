"""Verify link behavior in published HTML, before any Blogger theme script runs."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

from bs4 import BeautifulSoup

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from markdown_parser import parse_and_convert


class ArticleLinksTest(unittest.TestCase):
    def test_embedded_catalog_preserves_punctuation_through_blogger(self):
        title = "中文 × AI – Civilization’s 🧪 & </script> &#215;"
        edition = {'title': title, 'description': '摘要', 'url': 'https://blog.rhyzarca.com/p/example.html'}
        catalog = [{'id': '1', 'zh': edition, 'en': edition}]
        with tempfile.TemporaryDirectory() as directory:
            article = Path(directory) / '_posts' / 'article.md'
            article.parent.mkdir()
            article.write_text("---\nblogger_post_id: '1'\n---\nExample", encoding='utf-8')
            _, html = parse_and_convert(article, catalog)
        script = BeautifulSoup(html, 'html.parser').select_one('script[data-rz-catalog]')
        data = script.string
        self.assertTrue(data.isascii())
        self.assertNotRegex(data, '[<>&]')
        self.assertEqual(json.loads(data), catalog)

    def test_article_references_follow_the_reading_language_in_published_html(self):
        origin = 'https://blog.rhyzarca.com'

        def edition(path):
            return {'title': path, 'description': '', 'url': origin + path}

        a = {'id': '1', 'zh': edition('/2026/11/a.html'), 'en': edition('/p/a-en.html')}
        b = {'id': '2', 'zh': edition('/2026/09/b.html'), 'en': edition('/p/b-en.html')}
        pending = {'id': '3', 'zh': edition('/2026/09/pending.html'), 'en': None}
        catalog = [a, b, pending]
        body = '''
[Chinese source](/2026/09/b.html?m=1#evidence)
[English source](//blog.rhyzarca.com/p/b-en.html)
[Untranslated](/2026/09/pending.html)
[Category](/search/label/practice)
[Heading](#evidence)
[External](https://other.example/2026/09/b.html)
'''
        with tempfile.TemporaryDirectory() as directory:
            for lang, folder, frontmatter in (
                ('zh', '_posts', "blogger_post_id: '1'"),
                ('en', '_pages', "translation_of: '1'\nlang: en"),
            ):
                with self.subTest(lang=lang):
                    path = Path(directory) / folder / 'a.md'
                    path.parent.mkdir()
                    path.write_text(f'---\n{frontmatter}\n---\n{body}', encoding='utf-8')
                    _, html = parse_and_convert(path, catalog)
                    soup = BeautifulSoup(html, 'html.parser')
                    def href(label):
                        return soup.find('a', string=label).get('href')
                    self.assertEqual(href('Chinese source'), b[lang]['url'] + '?m=1#evidence')
                    self.assertEqual(href('English source'), b[lang]['url'])
                    self.assertEqual(href('Untranslated'), pending['zh']['url'] if lang == 'zh' else None)
                    self.assertEqual(href('Category'), '/search/label/practice')
                    self.assertEqual(href('Heading'), '#evidence')
                    self.assertEqual(href('External'), 'https://other.example/2026/09/b.html')
                    switch = soup.select_one('nav[data-rz-article] a[hreflang]')
                    self.assertEqual(switch['href'], a['en' if lang == 'zh' else 'zh']['url'])

    def test_only_external_web_links_open_in_a_new_tab(self):
        markdown = '''[Source](https://arxiv.org/abs/1234)
[Same blog](https://BLOG.RHYZARCA.COM/2026/11/post.html)
[English](/p/post-en.html)
[Section](#results)
[Email](mailto:author@example.org)
<a href="//references.example/paper" target="_self" rel="nofollow opener">Paper</a>
<a href="https://files.example/a.pdf" download>Download</a>
<a href="https://blog.rhyzarca.com.example/p" rel="noopener">Another site</a>
'''
        with tempfile.TemporaryDirectory() as directory:
            source = Path(directory) / 'article.md'
            source.write_text(markdown, encoding='utf-8')
            _, html = parse_and_convert(source)
        links = {a.get_text(): a for a in BeautifulSoup(html, 'html.parser').select('a[href]')}

        for label in ('Source', 'Paper', 'Another site'):
            self.assertEqual(links[label]['target'], '_blank')
            self.assertEqual(links[label]['rel'].count('noopener'), 1)
            self.assertIn('noreferrer', links[label]['rel'])
        self.assertEqual(links['Paper']['href'], '//references.example/paper')
        self.assertCountEqual(links['Paper']['rel'], ['nofollow', 'noopener', 'noreferrer'])
        for label in ('Same blog', 'English', 'Section', 'Email', 'Download'):
            self.assertNotIn('target', links[label])
            self.assertNotIn('rel', links[label])
