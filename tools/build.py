#!/usr/bin/env python3
"""Make everything that is made from the json files.

    python3 tools/build.py                 the data of the page, index.html, types/*.md, GALLERY.md, GLOSSARY.md, README counts, csv, palettes
    python3 tools/build.py --site DIR      the same, then the finished web site in DIR (for GitHub Pages)

The sources are carpets.json, types.json, glossary.json and metadata/. The name of the site stands in metadata/name.json. Everything this script
writes is written over the next time; do not edit it by hand. draw.py, import.py and import_types.py run it at their end.
"""
import argparse, csv, html, io, json, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from draw import ROOT, read, write
import page_data

HOME = 'https://orapom.github.io/persian-carpets/'
CODE = 'https://github.com/orapom/persian-carpets'
LARGE = 'https://raw.githubusercontent.com/orapom/persian-carpets/main/images/'
SITE_LIMIT = 400e6
ABOUT = 'Carpets of Iran and its neighbours, by region: what each type is, how to recognise it, and new drawings to look at closely. In Persian and English, free for any use.'
# the large pictures of the README, two to a row
BEST = ['kashan-medallion-2', 'heris-leaves-1', 'khamseh-birds-3', 'isfahan-seirafian-1', 'gonbad-4', 'bakhtiari-khesht-1', 'tree-of-life-1', 'gabbeh-abrash-1']
OWN = ['page/data', 'types', 'palettes']          # folders that hold nothing but what is written here

MISSING = {'en': 'This type is not in the encyclopedia yet', 'fa': 'این نوع هنوز در دانشنامه نیست'}

made, stale, dry = set(), [], False


def load(name, other=None):
    p = ROOT / name
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else other


def emit(name, text):
    p = ROOT / name
    made.add(name)
    if p.exists() and p.read_bytes() == text.encode():
        return
    stale.append(name)
    if not dry:
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(text.encode())


def plain(s):
    """Letters only, for comparing names: no accents, dashes, half-spaces or Arabic forms."""
    s = s.lower().translate(str.maketrans('öüäâáàéèíîóôúûçğışيكةۀأإآ', 'ouaaaaeeiioouucgisیکههااا'))
    return re.sub(r'[\u064b-\u0652\u0654\u0670\u200c\u200f\s_’\'()-]+', '', s)


def vocabulary():
    """Every word and spelling of glossary.json → its entry."""
    out = {}
    for t in load('glossary.json', {'terms': []})['terms']:
        for w in (t['id'], t['en'], t['fa'], *t['also']):
            out.setdefault(plain(w), t)
    return out


def two(x):
    return [x.get('en') or '', x.get('fa') or ''] if x else ['', '']


def is_picture(url):
    """True for an address that is a picture file itself. The pages of Wikimedia Commons are named like files, but they are pages."""
    url = url or ''
    return bool(re.search(r'\.(jpe?g|png|gif|webp|avif|tiff?|bmp|svg)([?#/:]|$)', url, re.I)) and not re.search(r'/wiki/[^/]+:[^/]+$', url)


# museums give their data at one address and show the object at another; a reader wants the second
PAGES = [(re.compile(p), r) for p, r in (
    (r'https?://collectionapi\.metmuseum\.org/public/collection/v\d+/objects/(\d+)', r'https://www.metmuseum.org/art/collection/search/\1'),
    (r'https?://api\.vam\.ac\.uk/v\d+/(?:museum)?object/(O\d+)/?', r'https://collections.vam.ac.uk/item/\1/'),
    (r'https?://openaccess-api\.clevelandart\.org/api/artworks/\?q=([\w%+-]+)[\w%+=&,.-]*', r'https://www.clevelandart.org/art/collection/search?search=\1'),
    (r'https?://openaccess-api\.clevelandart\.org/api/artworks/(\d[\w.]*)', r'https://www.clevelandart.org/art/\1'))]


def pages(text):
    """A text in which every known data address of a museum has become the page about the same object."""
    for p, r in PAGES:
        text = p.sub(r, text)
    return text


def is_data(url):
    """True for an address that answers with raw data instead of a page."""
    return bool(re.match(r'https?://(?:[\w-]*api\.|[^/]+/api/)', url or ''))


def compact(x):
    return json.dumps(x, ensure_ascii=False, separators=(',', ':'))


def fa(x):
    return str(x).translate(str.maketrans('0123456789', '۰۱۲۳۴۵۶۷۸۹'))


def called(c, v):
    """The name of one carpet: its own, where a further dye of a design has one, else that of the design."""
    return v.get('name') or c['name']


def woven():
    """True once a design holds woven writing."""
    return any(re.search(r'\bWOVEN\[', p.read_text(encoding='utf-8')) for p in (ROOT / 'src/designs').glob('*.js'))


class Book:
    """All the data, joined."""

    def __init__(self):
        self.words, self.terms, self.voc = load('metadata/words.json'), load('glossary.json', {'terms': []})['terms'], vocabulary()
        self.page, self.name_of_site = load('metadata/page.json'), load('metadata/name.json')
        self.types = {t['id']: t for t in load('types.json', {'types': []})['types']}
        link, data = load('metadata/links.json', {}), read()
        old = json.dumps(data)
        data['title'] = {'en': 'Carpets drawn in code after Persian and Afghan types', 'fa': 'قالی‌هایی کشیده با کد، از روی گونه‌های ایران و افغانستان'}
        data['license'] = 'CC0-1.0'
        for n, c in enumerate(data['carpets']):
            t = link.get(c['id'])
            c = {k: v for k, v in c.items() if k != 'type_id'}
            at = list(c).index('school') + 1
            data['carpets'][n] = dict([*list(c.items())[:at], ('type_id', t if t in self.types else None), *list(c.items())[at:]])
        data['carpets'].sort(key=lambda c: c['school'] == 'classics')        # the simplest drawings come last
        order = ('title', 'note', 'license', 'schema', 'carpets')
        data = {**{k: data[k] for k in order if k in data}, **{k: v for k, v in data.items() if k not in order}}
        if json.dumps(data) != old:
            stale.append('carpets.json')
            if not dry:
                write(data)
        self.data, self.carpets, self.woven = data, data['carpets'], woven()
        self.of = {}
        for c in self.carpets:
            self.of.setdefault(c['type_id'], []).append(c)
        # the regions in their order, and inside them the wide types before their parts
        rank = {r: n for n, r in enumerate(self.words['regions'])}
        self.sorted = sorted(self.types.values(), key=lambda t: (rank.get(t.get('region'), 99), t.get('en') or t['id']))

    def term(self, word):
        return self.voc.get(plain(word))

    def motifs(self, labels):
        ids = [(self.term(x) or {}).get('id') or x for x in labels]
        return list(dict.fromkeys(ids))

    def place(self, c):
        """Where a type is known its word on the place counts, not the design's own."""
        t = self.types.get(c['type_id'])
        return t['place'] if t and (t.get('place') or {}).get('en') else c['place']

    def period(self, c):
        t = self.types.get(c['type_id'])
        return t['period'] if t and (t.get('period') or {}).get('en') else c['period']

    def layout(self, c):
        return self.words['structures'].get((c['structure'] or {}).get('en'), 'allover')

    def shown(self, t):
        """The drawn carpets of a type and of the types that are part of it, its own first."""
        out, todo, seen = [], [t['id']], set()
        while todo:
            i = todo.pop(0)
            if i not in seen:
                seen.add(i)
                out += self.of.get(i, [])
                todo += [x['id'] for x in self.types.values() if x.get('part_of') == i]
        return out

    def name(self, s):
        """An entry of `similar` → (id or None, {en, fa}). Only what has an id here becomes a link."""
        if s.get('id') in self.types:
            return s['id'], self.types[s['id']]
        w = s.get('name') or s.get('id') or ''
        if isinstance(w, dict):
            return None, w
        w = w.replace('-', ' ')
        return None, {'en': w[:1].upper() + w[1:], 'fa': w}

    def sure(self, t):
        return self.words['confidence'].get(t.get('confidence')) or {}


# ------------------------------------------------------------------------------------------------ the page

def social(b):
    title = f'{b.name_of_site["fa"]} · {b.name_of_site["en"]}'
    return f'''<link rel="canonical" href="{HOME}">
<meta property="og:type" content="website">
<meta property="og:title" content="{html.escape(title)}">
<meta property="og:description" content="{html.escape(ABOUT)}">
<meta property="og:url" content="{HOME}">
<meta property="og:image" content="{HOME}page/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="fa_IR">
<meta property="og:locale:alternate" content="en_GB">
<meta name="twitter:card" content="summary_large_image">'''


def front(b, large):
    """index.html. large: where the full pictures are."""
    s = (ROOT / 'tools/page.html').read_text(encoding='utf-8')
    for k, v in {'code': CODE, 'large': large, 'fa': html.escape(b.name_of_site['fa']), 'en': html.escape(b.name_of_site['en']), 'about': html.escape(ABOUT), 'social': social(b)}.items():
        s = s.replace('{' + k + '}', v)
    return s


# ------------------------------------------------------------------------------------------------ Markdown

def md(s):
    return re.sub(r'([\[\]*_<>|`])', r'\\\1', (s or '').replace('\n', ' '))


def link(title, url):
    return f'[{md(title)}](<{url}>)' if url else md(title)


def rtl(*lines):
    return ['<div dir="rtl">', '', *lines, '', '</div>', '']


def strip(c, up='', width=200):
    """One row with the carpets of a design, and below it which real carpet each was drawn after."""
    row = [f'<a href="{up}images/{c["id"]}/{c["id"]}-{v["n"]}.webp"><img src="{up}images/small/{c["id"]}-{v["n"]}.webp" width="{width}" loading="lazy" alt="{html.escape(called(c, v)["en"])}, {v["tone"]["en"]}"></a>'
           for v in c['variants']]
    own = lambda v: f'<br>{md(v["name"]["en"])} · {md(v["name"]["fa"])}' if v.get('name') else ''
    return ['| ' + ' | '.join(f'{v["tone"]["en"]} · {v["tone"]["fa"]}{own(v)}' for v in c['variants']) + ' |', '|' + ':-:|' * len(row), '| ' + ' | '.join(row) + ' |',
            *(['| ' + ' | '.join(after_md(v) for v in c['variants']) + ' |'] if any(v.get('after') or v.get('near') for v in c['variants']) else []), '']


def after_md(v):
    a = v.get('after')
    if v.get('near'):
        return 'a real carpet near this one · قالی واقعیِ نزدیک به آن: ' + ', '.join(link(x['title'], x['url']) for x in v['near'])
    if not a:
        return ''
    return f'[drawn after · کشیده از روی](<{a["url"]}>)' if a.get('url') else f'{md(a["en"])} · {md(a["fa"])}'


T = {'en': {'place': 'Place', 'weavers': 'Weavers', 'period': 'Period', 'recognise': 'How to recognise it', 'colours': 'Colours', 'structure': 'Structure', 'borders': 'Borders', 'dyes': 'Dyes',
            'sizes': 'Sizes', 'similar': 'Easily taken for each other', 'real': 'Real examples', 'sources': 'Sources', 'ours': 'Our drawings of it', 'part': 'Belongs to', 'parts': 'Types within it', 'within': 'Villages, clans, workshops and designs within it',
            'layout': 'Layout', 'motifs': 'Motifs', 'knot': 'Knot', 'density': 'Knots per dm²', 'warp': 'Warp', 'weft': 'Weft', 'pile': 'Pile', 'also': 'Also called', 'sure': 'How sure we are', 'kind': 'Kind', 'region': 'Region'},
     'fa': {'place': 'جا', 'weavers': 'بافندگان', 'period': 'دوره', 'recognise': 'چگونه بشناسیمش', 'colours': 'رنگ‌ها', 'structure': 'ساختار', 'borders': 'حاشیه‌ها', 'dyes': 'رنگزاها',
            'sizes': 'اندازه‌ها', 'similar': 'با چه اشتباه می‌شود', 'real': 'نمونه‌های واقعی', 'sources': 'منابع', 'ours': 'نقاشی‌های ما از آن', 'part': 'بخشی از', 'parts': 'گونه‌های درون آن', 'within': 'روستاها، طایفه‌ها، کارگاه‌ها و نقشه‌های درون آن',
            'layout': 'نقشه', 'motifs': 'نقش‌ها', 'knot': 'گره', 'density': 'گره در دسی‌متر مربع', 'warp': 'تار', 'weft': 'پود', 'pile': 'پرز', 'also': 'نام‌های دیگر', 'sure': 'چه اندازه مطمئنیم', 'kind': 'نوع', 'region': 'ناحیه'}}


def structure(b, t, l):
    st, out = t.get('structure') or {}, []
    if st.get('knot') in b.words['knots']:
        out.append((T[l]['knot'], b.words['knots'][st['knot']][l]))
    if st.get('density'):
        out.append((T[l]['density'], fa(st['density']) if l == 'fa' else st['density']))
    if l == 'en':                      # these three are kept in English only
        out += [(T[l][k], st[k]) for k in ('warp', 'weft', 'pile') if st.get(k)]
    return out


def term_names(b, ids, l):
    """The words of the glossary; for one it does not hold, the name the page uses."""
    own = b.page['motifs']
    return [x for x in dict.fromkeys(b.voc[plain(x)][l] if plain(x) in b.voc else own.get(x, {}).get(l) or (x.replace('-', ' ') if l == 'en' else '') for x in ids) if x]


def type_md(b, t):
    en, f, sep = t.get('en') or t['id'], t.get('fa') or '', {'en': ', ', 'fa': '، '}
    out = [f'# {md(en)} · {md(f)}', '', f'[All types](README.md) · [Carpets](../GALLERY.md) · [Glossary](../GLOSSARY.md) · [This page in the guide]({HOME}#/type/{t["id"]})', '']
    ours = b.shown(t)
    if ours:
        c = ours[0]
        out += [f'<img src="../images/small/{c["id"]}-{c["variants"][0]["n"]}.webp" width="720" alt="{html.escape(c["name"]["en"])}: a new drawing after this type">', '']
    for l in ('en', 'fa'):
        g = lambda k: (t.get(k) or {}).get(l) or ''
        L, x = T[l], []
        if g('short'):
            x += [f'**{md(g("short"))}**', '']
        facts = [(L['also'], sep[l].join(t.get('aliases') or [])), (L['kind'], (b.words['kinds'].get(t.get('kind')) or {}).get(l)), (L['region'], (b.words['regions'].get(t.get('region')) or {}).get(l)),
                 (L['place'], g('place')), (L['weavers'], g('weavers')), (L['period'], g('period')),
                 (L['layout'], sep[l].join(term_names(b, t.get('layout') or [], l))), (L['motifs'], sep[l].join(term_names(b, b.motifs(t.get('motifs') or []), l))), (L['sure'], b.sure(t).get(l))]
        up = b.types.get(t.get('part_of'))
        x += [f'- {k}: {md(v)}' for k, v in facts if v]
        if up:
            x.append(f'- {L["part"]}: {link(up.get(l) or up["id"], up["id"] + ".md")}')
        kids = [k for k in b.sorted if k.get('part_of') == t['id'] and k['id'] != t['id']]
        if kids:
            x.append(f'- {L["parts"]}: ' + sep[l].join(link(k.get(l) or k['id'], k['id'] + '.md') for k in kids))
        x += ['', md(g('about')), '']
        if t.get('confidence') == 'low':
            x += [f'*{b.sure(t)["long"][l]}*', '']
        if g('recognise'):
            x += [f'### {L["recognise"]}', '', *(f'- {md(p)}' for p in g('recognise')), '']
        if t.get('colours'):
            x += [f'### {L["colours"]}', '', *(f'- `{c["hex"]}` {md((c.get("name") or {}).get(l))}' for c in t['colours']), '']
            if g('dyes'):
                x += [md(g('dyes')), '']
        st = [f'- {k}: {md(str(v))}' for k, v in structure(b, t, l)] + [f'- {L[k]}: {md(g(k))}' for k in ('borders', 'sizes') if g(k)]
        note = ((t.get('structure') or {}).get('notes') or {}).get(l)
        if st or note:
            x += [f'### {L["structure"]}', '', *st, '', *([md(note), ''] if note else [])]
        if t.get('similar'):
            x += [f'### {L["similar"]}', '']
            for s in t['similar']:
                i, n = b.name(s)
                x.append(f'- **{link(n.get(l) or n["en"], i + ".md" if i else "")}**: {md((s.get("how") or {}).get(l))}')
            x.append('')
        if t.get('parts'):
            x += [f'### {L["within"]}', '', sep[l].join(link(p['name'] if l == 'en' else p['fa'], p.get('source')) for p in t['parts']), '']
        out += [f'## {md(en)}', '', *x] if l == 'en' else rtl(f'## {md(f)}', '', *x)
    shown = [x for x in t.get('looks') or [] if (x.get('example') or {}).get('url')]
    if shown:
        out += [f'## {T["en"]["real"]} · {T["fa"]["real"]}', '']
        for x in shown:
            e = x['example']
            out.append(f'- {md((x.get("name") or {}).get("en"))} · {md((x.get("name") or {}).get("fa"))}: {link(e.get("title") or "example", e["url"])}' + ''.join(f', {md(str(e[k]))}' for k in ('date', 'where') if e.get(k)))
        out.append('')
    if ours:
        out += [f'## {T["en"]["ours"]} · {T["fa"]["ours"]}', '', 'New drawings after the type, made in code. They are not pictures of real carpets.', '']
        for c in ours:
            out += [f'**{md(c["name"]["en"])} · {md(c["name"]["fa"])}**', '', *strip(c, '../', 180)]
    if t.get('sources'):
        out += [f'## {T["en"]["sources"]} · {T["fa"]["sources"]}', '', *(f'- {link(s.get("title") or s.get("url"), s.get("url"))}' for s in t['sources']), '']
    out += ['---', '', f'{b.words["checked"]["en"]} [Tell us]({CODE}/issues). Text and drawings: CC0, free for any use.', '', *rtl(f'{b.words["checked"]["fa"]} [به ما بگویید]({CODE}/issues).')]
    emit(f'types/{t["id"]}.md', '\n'.join(out))


def types_md(b):
    out = ['# All types · همهٔ گونه‌ها', '', f'{len(b.types)} types of Persian and Afghan carpets and their neighbours, by region. A picture means that we have drawn it.', '']
    if not b.types:
        out += ['The texts are still being written. Until then see [the drawn carpets](../GALLERY.md) and [the glossary](../GLOSSARY.md).', '']
    for r, n in b.words['regions'].items():
        ts = [t for t in b.sorted if t.get('region') == r]
        if not ts:
            continue
        out += [f'## {n["en"]} · {n["fa"]}', '']
        for t in ts:
            ours = b.of.get(t['id'])
            pic = f' <a href="{t["id"]}.md"><img src="../images/small/{ours[0]["id"]}-{ours[0]["variants"][0]["n"]}.webp" width="90" align="right" alt=""></a>' if ours else ''
            out.append(f'- **[{md(t.get("en"))}]({t["id"]}.md)** · {md(t.get("fa"))}{pic}<br>{md((t.get("short") or {}).get("en"))}')
        out.append('')
    odd = [t for t in b.sorted if t.get('region') not in b.words['regions']]
    if odd:
        out += ['## Other', '', *(f'- [{md(t.get("en") or t["id"])}]({t["id"]}.md)' for t in odd), '']
    emit('types/README.md', '\n'.join(out))


def gallery_md(b):
    n = sum(len(c['variants']) for c in b.carpets)
    out = ['# Gallery · نگارخانه', '', f'{len(b.carpets)} designs, {n} carpets, in the order of the regions. Click a picture for the large one (3840×2560). '
           'All of them are new drawings after traditional types, not pictures of real carpets.', '', '[All types](types/README.md) · [Glossary](GLOSSARY.md) · [Home](README.md)', '']
    done = set()
    for r, name in b.words['regions'].items():
        ts = [t for t in b.sorted if t.get('region') == r and b.of.get(t['id'])]
        if ts:
            out += [f'## {name["en"]} · {name["fa"]}', '']
        for t in ts:
            out += [f'### [{md(t["en"])}](types/{t["id"]}.md) · {md(t["fa"])}', '']
            for c in b.of[t['id']]:
                done.add(c['id'])
                out += [f'**{md(c["name"]["en"])}** · {md(c["name"]["fa"])} · `{c["id"]}`', '', *strip(c)]
    rest = [c for c in b.carpets if c['id'] not in done]
    if rest:
        out += ['## Other carpets · فرش‌های دیگر' if done else '## The carpets · قالی‌ها', '']
        for c in rest:
            out += [f'**{md(c["name"]["en"])}** · {md(c["name"]["fa"])} · {md(b.place(c)["en"])} · `{c["id"]}`', '', *([f'*{MISSING["en"]}* · *{MISSING["fa"]}*', '', md((c['about'] or {}).get('en')), '', *rtl(md((c['about'] or {}).get('fa')))] if b.types else []), *strip(c)]
    emit('GALLERY.md', '\n'.join(out))


KIND = [('layout', 'Layouts', 'نقشه‌ها'), ('motif', 'Motifs', 'نقش‌ها'), ('technique', 'Techniques', 'شیوه‌های بافت'), ('word', 'Words of the craft', 'واژه‌های کار')]


def glossary_md(b):
    out = ['# Glossary · واژه‌نامه', '', f'{len(b.terms)} words. Every entry names the page it was checked against.', '',
           ' · '.join(f'[{en}](#{en.lower().replace(" ", "-")}--{f.replace(" ", "-")})' for _, en, f in KIND), '']
    for k, en, f in KIND:
        out += [f'## {en} · {f}', '']
        for t in b.terms:
            if t['kind'] == k:
                src = ', '.join(link(re.sub(r'^https?://(www\.)?([^/]+).*', r'\2', u), u) for u in t['sources'])
                out += [f'<a id="{t["id"]}"></a>**{md(t["en"])} · {md(t["fa"])}**<br>{md(t["text"]["en"])}' + (f' <sub>({src})</sub>' if src else ''), '', f'<div dir="rtl">{html.escape(t["text"]["fa"])}</div>', '']
    emit('GLOSSARY.md', '\n'.join(out))


def row_pictures():
    """The pictures of the README, 1200 wide: small enough to load at once, sharp in two columns."""
    from PIL import Image
    for k in BEST:
        source, p = ROOT / 'images' / k.rsplit('-', 1)[0] / f'{k}.webp', ROOT / 'images/readme' / f'{k}.webp'
        if source.exists() and (not p.exists() or p.stat().st_mtime < source.stat().st_mtime):
            stale.append(p.relative_to(ROOT).as_posix())
            if not dry:
                p.parent.mkdir(parents=True, exist_ok=True)
                with Image.open(source) as im:
                    im.convert('RGB').resize((1200, 800), Image.LANCZOS).save(p, 'WEBP', quality=72, method=6)


def readme(b):
    p = ROOT / 'README.md'
    if not p.exists():
        return
    s = p.read_text(encoding='utf-8')
    by = {f'{c["id"]}-{v["n"]}': (c, v) for c in b.carpets for v in c['variants']}
    grid = [f'<a href="images/{by[k][0]["id"]}/{k}.webp"><img src="images/readme/{k}.webp" width="49%" alt="{html.escape(called(*by[k])["en"])}, {by[k][1]["tone"]["en"]}"></a>' for k in BEST if k in by]
    m, k = len(by), len(b.types)
    n0 = b.name_of_site
    parts = {'name': f'{n0["en"]} · {n0["fa"]}', 'grid': '\n<p align="center">\n' + '\n'.join(grid) + '\n</p>\n',
             'count': (f'{k} types of carpet, ' if k else '') + f'{m} drawn carpets, {len(b.terms)} words explained',
             'count-fa': (f'{fa(k)} نوع فرش، ' if k else '') + f'{fa(m)} فرش کشیده‌شده و شرح {fa(len(b.terms))} واژه',
             'woven': ' The outlines of the woven writing in some designs come from the font Noto Nastaliq, which is under the same licence.' if woven() else '',
             'woven-fa': ' نقش نوشته‌های بافته در برخی طرح‌ها از قلم نوتو نستعلیق گرفته شده که همین پروانه را دارد.' if woven() else ''}
    for mark, new in parts.items():
        s = re.sub(rf'(<!-- {mark} -->).*?(<!-- /{mark} -->)', lambda x: x.group(1) + new + x.group(2), s, flags=re.S)
    emit('README.md', s)


# ------------------------------------------------------------------------------------------------ tables and palettes

def table(head, rows):
    f = io.StringIO()
    csv.writer(f, lineterminator='\n').writerows([head, *rows])
    return '\ufeff' + f.getvalue()


def tables(b):
    rows = []
    for c in b.carpets:
        for v in c['variants']:
            t = b.types.get(c['type_id']) or {}
            rows.append([f'{c["id"]}-{v["n"]}', c['id'], c['type_id'], called(c, v)['en'], called(c, v)['fa'], *two(b.place(c)), t.get('region'), b.layout(c), ' '.join(b.motifs(m['en'] for m in c['motifs'])),
                         *two(v['tone']), ' '.join(p['hex'] for p in v['palette']), v.get('image'), v.get('small'), v.get('width'), v.get('height'), v.get('bytes'), *((v['after'].get('url') or '', v['after']['en'], v['after']['fa']) if v.get('after') else ('', '', '')), ' '.join(x['url'] for x in v.get('near') or [])])
    emit('carpets.csv', table('carpet design type name_en name_fa place_en place_fa region layout motifs colour_en colour_fa dyes image small width height bytes after after_en after_fa near'.split(), rows))
    rows = []
    for t in b.sorted:
        p, d, st = t.get('place') or {}, t.get('period') or {}, t.get('structure') or {}
        rows.append([t['id'], t.get('en'), t.get('fa'), '; '.join(t.get('aliases') or []), t.get('kind'), t.get('part_of'), t.get('region'), p.get('en'), p.get('fa'), p.get('lat'), p.get('lon'), d.get('from'), d.get('to'),
                     ' '.join(t.get('layout') or []), ' '.join(b.motifs(t.get('motifs') or [])), st.get('knot'), st.get('density'), *two(t.get('short')), t.get('confidence'), *two(b.sure(t)), ' '.join(c['id'] for c in b.of.get(t['id'], []))])
    emit('types.csv', table('id en fa aliases kind part_of region place_en place_fa lat lon from to layout motifs knot density short_en short_fa confidence confidence_en confidence_fa designs'.split(), rows))


def palettes(b):
    slug = lambda s: s.replace(' ', '-')
    css = ['/* The dyes of every carpet as CSS variables. Put the class of a carpet on an element:', '   <div class="carpet-kashan-medallion-1" style="background: var(--field); color: var(--highlights)">',
           '   Made by tools/build.py. CC0, free for any use. */']
    js = {'license': 'CC0-1.0', 'carpets': {}, 'types': {}}
    for c in b.carpets:
        for v in c['variants']:
            k = f'{c["id"]}-{v["n"]}'
            css.append(f'.carpet-{k} {{ ' + ' '.join(f'--{slug(p["role"])}: {p["hex"]};' for p in v['palette']) + ' }')
            js['carpets'][k] = {'name': f'{called(c, v)["en"]}, {v["tone"]["en"]}', 'name_fa': f'{called(c, v)["fa"]}، {v["tone"]["fa"]}', 'dyes': {slug(p['role']): p['hex'] for p in v['palette']}}
            emit(f'palettes/gimp/{k}.gpl', f'GIMP Palette\nName: {called(c, v)["en"]}, {v["tone"]["en"]}\nColumns: {len(v["palette"])}\n# CC0, free for any use\n'
                 + ''.join('%3d %3d %3d\t%s\n' % (*(int(p['hex'][i:i + 2], 16) for i in (1, 3, 5)), p['role']) for p in v['palette']))
    for t in b.types.values():
        if t.get('colours'):
            js['types'][t['id']] = {'name': t.get('en'), 'name_fa': t.get('fa'), 'colours': [{'en': (x.get('name') or {}).get('en'), 'fa': (x.get('name') or {}).get('fa'), 'hex': x['hex']} for x in t['colours']]}
    from draw import line_up
    emit('palettes/carpets.css', '\n'.join(css) + '\n')
    emit('palettes/palettes.json', line_up(js) + '\n')


def build(check=False):
    """Write everything; with check only say what is not up to date."""
    global dry
    dry = check
    made.clear()
    stale.clear()
    b = Book()
    for name, text in page_data.make(b, compact).items():
        emit(name, text)
    emit('index.html', front(b, 'images/'))
    for t in b.sorted:
        type_md(b, t)
    types_md(b)
    gallery_md(b)
    glossary_md(b)
    row_pictures()
    readme(b)
    tables(b)
    palettes(b)
    for d in OWN:
        for p in sorted((ROOT / d).rglob('*')):
            if p.is_file() and p.name != '.DS_Store' and p.relative_to(ROOT).as_posix() not in made:
                stale.append(p.relative_to(ROOT).as_posix())
                if not check:
                    p.unlink()
    return b


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('--site', metavar='DIR', help='write the finished web site into this folder')
    o = a.parse_args()
    b = build()
    print(f'{len(b.types)} types, {len(b.carpets)} designs, {len(b.terms)} words; {len(set(stale))} files written anew')
    if o.site:
        import site_files
        site_files.write_site(b, pathlib.Path(o.site))


if __name__ == '__main__':
    main()
