"""The data of the web page, made from carpets.json, types.json, glossary.json and metadata/page.json. build.py calls it.

page/data/index.js   what the gallery, the filters and the search need: loaded with the page
page/data/texts.js   the long texts of the types and what is special about each carpet: fetched when one is opened
Every pair of words in these files is [Persian, English]."""
import math, re

# ---------------------------------------------------------------- the structure, in words a beginner understands
MATERIAL = [('goat hair', 'موی بز'), ('camel hair', 'پشم شتر'), ('camel-hair', 'پشم شتر'), ('metal', 'نخ فلزی'), ('acrylic', 'اکریلیک'), ('kork', 'کرک'), ('silk', 'ابریشم'), ('cotton', 'پنبه'), ('jute', 'کنف'), ('wool', 'پشم')]
SOMETIMES = re.compile(r'sometimes|some |later|at times|often with|occasional|increasingly|rarely|now ')
WEFTS = ((r'\bone\b|single', 'یک'), (r'\btwo\b|double', 'دو'), (r'\bthree\b', 'سه'), (r'several|many', 'چند'))
WEFT_COLOURS = ((r'blue', 'آبی'), (r'\bred\b|coral', 'سرخ'), (r'pink', 'صورتی'), (r'brown', 'قهوه‌ای'), (r'grey|gray', 'خاکستری'))
PLAIN = {'none': 'ندارد؛ نمد بافته نیست', 'as in the place of weaving': 'مانند بافته‌های دیگر همان جا', 'split reed, palm leaf, rush or stalks': 'نی شکافته، برگ خرما، جگن یا ساقهٔ گیاه'}      # said as a whole
HEIGHT = ((r'short', 'کوتاه'), (r'medium', 'متوسط'), (r'long|high', 'بلند'))

NEWEST = 8      # so many of the newest carpets lie at the top of the list


def stuff(s):
    seen = list(dict.fromkeys(fa for _, fa in sorted((s.find(k), fa) for k, fa in MATERIAL if k in s)))
    if len(seen) < 2:
        return ''.join(seen)
    if SOMETIMES.search(s):
        return seen[0] + '، گاهی ' + ' یا '.join(seen[1:])
    return (' یا ' if ' or ' in s or ';' in s or ' in ' in s else ' و ').join(seen)


def material(s, part):
    """The English note, and the same in Persian as far as its words are known."""
    if not s or re.match(r'(unknown|not established|depends)', s):
        return None
    if part != 'pile' and s in PLAIN:
        return [PLAIN[s], s[0].upper() + s[1:]]
    if part == 'pile' and 'felted' in s:
        return ['ندارد؛ نمد است', 'None; it is felt']
    if part == 'pile' and s.startswith('none'):
        return ['ندارد؛ بافت تخت است', 'None; it is a flatweave']
    b = re.sub(r'\([^)]*\)', '', s).lower()
    known = lambda table: [w for k, w in table if re.search(k, b)]
    fa = [stuff(b)]
    if part == 'weft':
        if 'one thick and one thin' in b:
            fa.append('یک پود کلفت و یک پود نازک پس از هر رج')
        elif re.search(r'shoot|shot|weft', b) and known(WEFTS):
            fa.append(' یا '.join(known(WEFTS)) + ' پود پس از هر رج')
        c = known(WEFT_COLOURS)
        if c:
            fa.append('گاهی ' + ' یا '.join(c) if len(c) > 1 or re.search('some|often|usual', b) else 'به رنگ ' + c[0])
    if part == 'warp' and 'depressed' in b:
        fa.append('یک‌درمیان خوابیده پشت هم')
    if part == 'pile' and known(HEIGHT):
        fa.append(' تا '.join(known(HEIGHT)))
    return ['، '.join(x for x in fa if x), s[0].upper() + s[1:]]


def density(s):
    """[from, to, 1 if the figure is only an upper limit, 1 if it comes from single pieces]"""
    if not s:
        return None
    one = bool(re.search(r'\bone\b|piece|\bin the\b|examples', s))
    b = re.split(r' in | according', re.sub(r'\([^)]*\)', '', s).split(';')[0])[0]
    n = [int(x) for x in re.findall(r'\d{3,5}', b)]
    return [min(n), max(n), int(b.strip().startswith('up to')), int(one)] if n else None


# ---------------------------------------------------------------- colours

def oklch(c):
    r, g, b = (v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in (int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)))
    l, m, s = ((.4122214708 * r + .5363325363 * g + .0514459929 * b) ** (1 / 3), (.2119034982 * r + .6806995451 * g + .1073969566 * b) ** (1 / 3), (.0883024619 * r + .2817188376 * g + .6299787005 * b) ** (1 / 3))
    A, B = 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s
    return .2104542553 * l + .793617785 * m - .0040720468 * s, math.hypot(A, B), math.degrees(math.atan2(B, A)) % 360


def ground(c):
    """The colour family a ground belongs to."""
    l, q, a = oklch(c)
    if q < .035:
        return 'light' if l > .6 else 'dark'
    if l > .84 and q < .07:
        return 'light'
    if a < 8 or a > 345:
        return 'pink' if l > .55 else 'red'
    if a < 35:
        return 'pink' if l > .62 else 'red'
    if a < 65:
        return 'brown' if l < .45 else 'orange'
    if a < 105:
        return 'brown' if l < .5 else 'gold'
    return 'green' if a < 165 else 'turq' if a < 215 else 'blue' if a < 285 else 'purple'


def colour_family(tone, dye, colours):
    """The family the name of a colour belongs to; a name of several words goes by its first colour, an unknown one by the dye."""
    known = {t: k for k, c in colours.items() for t in c['tones']}
    for w in (tone, *re.split(r'[ -]', tone)):
        if w in known:
            return known[w]
    return ground(dye)


# ---------------------------------------------------------------- everything together

def make(b, compact):
    """b: the joined data (build.Book) → {file name: text}"""
    page, name = b.page, b.name_of_site
    two = lambda x: [(x or {}).get('fa') or '', (x or {}).get('en') or '']
    named = lambda table: {k: two(v) + (two(v['text']) if v.get('text') else []) for k, v in table.items()}
    used, names, types, texts = {}, {}, [], {}
    lost = sorted({m for t in b.sorted for m in t.get('motifs') or []} - set(page['motifs']))
    if lost:
        print('metadata/page.json has no Persian name for the motifs:', ', '.join(lost))
    rank = {i: n for n, i in enumerate(page['order'])}           # the well-known types come first; one that is not named yet, last
    for t in sorted(b.types.values(), key=lambda t: rank.get(t['id'], len(rank))):
        p, d, st = t.get('place') or {}, t.get('period') or {}, t.get('structure') or {}
        for m in t.get('motifs') or []:
            x = page['motifs'].get(m, {})
            used[m] = [x.get('fa', ''), x.get('group', ''), *([x['en']] if x.get('en') else [])]
        dyes = [[names.setdefault(tuple(two(c.get('name'))), len(names)), c['hex'], 'gma'.find((c.get('share') or 'a')[0])] for c in t.get('colours') or [] if c.get('hex')]
        types.append({'i': t['id'], 'n': two(t), 'a': t.get('aliases') or [], 'k': t['kind'], 'r': t['region'], 's': two(t.get('short')), 'y': [d.get('from'), d.get('to')], 'l': t.get('layout') or [], 'm': t.get('motifs') or [],
                      'c': dyes or [[names.setdefault(('', ''), len(names)), '#7A5A44', 0]], 'f': 'lmh'.find((t.get('confidence') or 'm')[0]), **({'v': list(dict.fromkeys(x for p in t['parts'] for x in (p['fa'], p['name']))) } if t.get('parts') else {}), **({'o': t['part_of']} if t.get('part_of') in b.types else {}), **({'p': two(p)} if p.get('fa') or p.get('en') else {}),
                      **({'g': [round(p['lat'], 2), round(p['lon'], 2)]} if p.get('lat') and p.get('lon') else {})})
        like = []
        for s in t.get('similar') or []:
            i, n = b.name(s)
            like.append([i or '', n.get('en') or '', *two(s.get('how'))])
        web = lambda u: bool(re.match('https?://', u or ''))
        once = lambda rows: list({r[-1]: r for r in reversed(rows)}.values())[::-1]
        real = [[*two(x.get('name')), ', '.join(str(e[k]) for k in ('title', 'date') if e.get(k)), e['url']] for x in t.get('looks') or [] for e in [x.get('example') or {}] if web(e.get('url'))]
        texts[t['id']] = {'a': two(t.get('about')), 'r': [(t.get('recognise') or {}).get(l) or [] for l in ('fa', 'en')], 'w': two(t.get('weavers')), 'p': two(d), 'b': two(t.get('borders')), 'd': two(t.get('dyes')), 'z': two(t.get('sizes')),
                          'k': st.get('knot'), 'q': density(st.get('density')), 'st': [material(st.get(k), k) for k in ('warp', 'weft', 'pile')], 'n': two(st.get('notes')),
                          'l': like, 'o': once([[s.get('title') or s['url'], s['url']] for s in t.get('sources') or [] if web(s.get('url'))]), 'i': once(real),
                          **({'v': [[p['fa'], p['name'], p.get('source') or ''] for p in t['parts']]} if t.get('parts') else {})}
    rugs, special = [], {}
    late = {}                                    # the newest carpets, one of a type, for the top of the list
    for made, c, v in sorted(((v['made'], c, v) for c in b.carpets for v in c['variants'] if v.get('made')), key=lambda x: x[0], reverse=True):
        late.setdefault(f'{c["id"]}-{v["n"]}' if v.get('ratio') else c['type_id'] or c['id'], f'{c["id"]}-{v["n"]}')
    for c in b.carpets:
        pot = lambda v: {p['role']: p['hex'] for p in v['palette']}
        rugs.append([c['id'], c['school'], c['type_id'], *two(c['name']), *two(b.place(c)), [[v['n'], *two(v['tone']), colour_family(v['tone']['en'], pot(v)['field'], page['colours']), pot(v)['field'], v['pile'], *(pot(v).get(f'{k} motif colour', '') for k in ('first', 'second')), *([two(v['name']) if v.get('name') else 0] if v.get('name') or v.get('ratio') else []), *([v['ratio']] if v.get('ratio') else [])] for v in c['variants']]])
        special[c['id']] = {v['n']: [*two(v.get('differs')), (v.get('after') or {}).get('url') or '', *([[[x['title'], x['where'], x['url']] for x in v['near']]] if v.get('near') else [])] for v in c['variants']}
        if not c['type_id']:                     # no type speaks for it, so its own text does
            special[c['id']]['a'] = two(c.get('about'))
    words = []
    for t in sorted(b.terms, key=lambda t: ('word', 'layout', 'motif', 'technique').index(t['kind'])):
        x = page['words'].get(t['id'], {})
        own = lambda s: re.sub(r'\s*\(.*?\)', '', s).strip()
        say = [own(t['fa']), own(t['en']).lower(), *(own(s).lower() for s in t.get('also') or [])]
        met = [] if x.get('quiet') else sorted({s for s in say if len(s) > 2})
        words.append([t['id'], t['fa'], t['en'], *two(t['text']), [s for s in met if re.search('[\u0600-\u06ff]', s)], [y for s in met if re.fullmatch(r"[a-zà-ž' -]+", s) for y in (s, s + 's')], x.get('leads_to', '')])
    head = {'name': two(name), 'first': page['first'], 't': types, 'c': [list(k) for k in names], 'm': used, 'mg': named(page['motif_groups']), 'kd': named(page['kinds']), 'ly': named(page['layouts']), 'pd': named(page['periods']),
            'rg': named(page['regions']), 'fam': {k: [*two(v), v['show']] for k, v in page['colours'].items()}, 'w': words, 'rugs': rugs, 'new': list(late.values())[:NEWEST], **({'woven': 1} if b.woven else {})}
    rows = lambda x: '[\n' + ',\n'.join(compact(y) for y in x) + '\n]' if isinstance(x, list) and len(x) > 3 else compact(x)
    lines = lambda x: '{\n' + ',\n'.join(f'{compact(k)}:{compact(v)}' for k, v in x.items()) + '\n}'
    note = '// made by tools/build.py; do not edit\n'
    return {'page/data/index.js': note + 'window.GUIDE={\n' + ',\n'.join(f'{compact(k)}:{rows(v)}' for k, v in head.items()) + '\n};\n',
            'page/data/texts.js': note + 'GUIDE.x=' + lines(texts) + ';\nGUIDE.special=' + lines(special) + ';\n'}
