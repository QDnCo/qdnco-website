"""Validate the actual static release, including pages intentionally outside the sitemap."""
from collections import deque
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urljoin, urlsplit, unquote
from xml.etree import ElementTree as XML

HOST = 'https://qdnco.com'


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.meta, self.links, self.assets, self.canonical = {}, [], [], []
        self.h1 = 0
        self.in_head = self.in_title = self.ld = False
        self.title = ''
        self.feed(source)
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'head':
            self.in_head = True
        elif tag == 'title':
            self.in_title = self.in_head
        elif tag == 'h1':
            self.h1 += 1
        elif tag == 'meta':
            self.meta[attrs.get('name')] = attrs.get('content', '')
        elif tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonical.append(attrs.get('href'))
        elif tag == 'a' and attrs.get('href'):
            self.links.append(attrs['href'])
        elif tag == 'link' and attrs.get('rel') in ('stylesheet', 'icon', 'preload'):
            self.assets.append(attrs.get('href', ''))
        if tag == 'script':
            self.ld = attrs.get('type') == 'application/ld+json'
        if tag in ('script', 'img', 'source', 'video'):
            self.assets.extend(attrs[k] for k in ('src', 'poster') if attrs.get(k))
            for candidate in attrs.get('srcset', '').split(','):
                if candidate.strip():
                    self.assets.append(candidate.strip().split()[0])

    def handle_endtag(self, tag):
        if tag == 'head':
            self.in_head = False
        elif tag == 'title':
            self.in_title = False
        elif tag == 'script':
            self.ld = False

    def handle_data(self, text):
        if self.in_title:
            self.title += text
        if self.ld:
            json.loads(text)


def check(root):
    errors, indexed, excluded, titles, descriptions, graph = [], set(), set(), {}, {}, {}
    urls = [loc.text for loc in XML.parse(root / 'sitemap.xml').findall('.//{*}loc')]
    if len(urls) != len(set(urls)):
        errors.append('Repeated sitemap URL')
    planned = set(re.findall(r"'(https://qdnco.com/[^']+)'", Path('content/noindex-pages.mjs').read_text()))
    for file in sorted(root.rglob('*.html')):
        path = '/' + file.relative_to(root).as_posix().removesuffix('index.html')
        url = HOST + path
        source = file.read_text()
        try:
            page = Page(source)
        except ValueError as exc:
            raise ValueError(f'{file}: invalid structured data') from exc
        if not 0 <= source.find('/js/attribution.js?') < source.find('/js/analytics.js?'):
            errors.append(f'{path} attribution order')
        if 'noindex' in page.meta.get('robots', ''):
            if path.startswith(('/answers/', '/guides/')):
                excluded.add(url)
        else:
            indexed.add(url)
            if page.canonical != [url] or page.h1 != 1:
                errors.append(f'{path} canonical={page.canonical} h1={page.h1}')
            for value, seen, label in [(page.title, titles, 'title'), (page.meta.get('description'), descriptions, 'description')]:
                if not value or value in seen:
                    errors.append(f'{path} missing or duplicate {label} ({seen.get(value)})')
                seen[value] = path
        graph[url] = set()
        for ref in page.links + page.assets:
            dest = urlsplit(urljoin(url, ref))
            if dest.hostname not in ('qdnco.com', 'www.qdnco.com'):
                continue
            target = unquote(dest.path) or '/'
            resource = root / target.lstrip('/')
            if resource.is_dir():
                resource /= 'index.html'
            if not resource.is_file():
                errors.append(f'{path} missing {target}')
            if ref in page.links:
                graph[url].add(HOST + target.removesuffix('index.html'))
    if planned != excluded:
        errors.append(f'Exclusion list disagrees with robots: {planned ^ excluded}')
    if set(urls) != indexed:
        errors.append(f'Sitemap eligibility mismatch: {set(urls) ^ indexed}')
    depth = {HOST + '/': 0}
    queue = deque(depth)
    while queue:
        url = queue.popleft()
        for target in graph.get(url, set()) & indexed:
            if target not in depth:
                depth[target] = depth[url] + 1
                queue.append(target)
    for url in sorted(indexed):
        if url not in depth or ('/dubai/' in url and depth[url] > 3):
            errors.append(f'{url} unreachable or too deep')
    if errors:
        raise ValueError('\n'.join(dict.fromkeys(errors)))
    print(f'Checked {len(graph)} pages, {len(indexed)} indexable, {len(planned)} editorial exclusions, max depth {max(depth.values())}')


if __name__ == '__main__':
    check(Path('site'))
