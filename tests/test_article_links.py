"""Verify link behavior in published HTML, before any Blogger theme script runs."""
import sys
import tempfile
import unittest
from pathlib import Path

from bs4 import BeautifulSoup

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from markdown_parser import parse_and_convert


class ArticleLinksTest(unittest.TestCase):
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
