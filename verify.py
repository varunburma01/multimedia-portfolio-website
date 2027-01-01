"""Check local page links, media references, titles and unique element IDs."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote

ROOT = Path(__file__).resolve().parent
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids = []; self.refs = []; self.titles = 0
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs: self.ids.append(attrs['id'])
        if tag == 'title': self.titles += 1
        for key in ('href', 'src'):
            if key in attrs: self.refs.append(attrs[key])

pages = {}
for file in sorted(ROOT.glob('*.html')):
    parser = Page(); parser.feed(file.read_text()); pages[file.name] = parser
    assert len(parser.ids) == len(set(parser.ids)), f'Duplicate ID in {file.name}'
    assert parser.titles == 1, f'Missing or duplicate title in {file.name}'
    assert 'main' in parser.ids, f'Missing main landmark in {file.name}'
checks = 0
for file, page in pages.items():
    for ref in page.refs:
        parsed = urlsplit(ref)
        if parsed.scheme or parsed.netloc: continue
        target = unquote(parsed.path) or file
        assert (ROOT / target).is_file(), f'Missing {target} referenced by {file}'
        if parsed.fragment and target in pages:
            assert parsed.fragment in pages[target].ids, f'Missing fragment {ref} in {file}'
        checks += 1
print(f'Validated {len(pages)} pages and {checks} local link/media references; unique IDs, page titles and main landmarks verified.')
