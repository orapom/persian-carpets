#!/usr/bin/env python3
"""Check the repository before it is published.

    python3 tools/check.py [--deny FILE] [--research ENTRIES]

Every design has full metadata in English and Persian and a link to a type, every variant its two pictures of the right
size, no two pictures are the same, nothing is left over, and the pages made from the data are up to date. FILE lists words that must not appear
anywhere in the repository, one to a line (regular expressions, any case). Keep that file outside the repository.
No research notes may be here: no fields but the known ones in types.json, no links to picture files or to the raw data of museums. ENTRIES is the
encyclopedia as it was handed in (entries.json); with it, every text file is also searched for what its notes say.
qa.py looks at the pictures themselves and is run as well.
"""
import argparse, hashlib, json, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build
import qa
from import_types import DEAD, LOOK, ORDER, PART
from draw import FULL, ROOT, SMALL, names, read

SKIP = {'.git', '.cache', 'out', '__pycache__'}
TEXT = {'.md', '.js', '.json', '.py', '.html', '.css', '.csv', '.txt', '.gpl', '.svg', '.xml', ''}
PICTURES = {'.webp', '.jpg', '.jpeg', '.png', '.gif', '.avif', '.tif'}


def near(v):
    """True if every real carpet named beside a variant has a title, a place and a page."""
    return all(set(x) == {'title', 'where', 'url'} and re.match(r'https?://\S+$', x['url']) and not build.is_picture(x['url']) and not build.is_data(x['url']) for x in v.get('near') or [])


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('--deny', help='file with forbidden words, outside the repository')
    a.add_argument('--research', metavar='ENTRIES', help='entries.json as handed in, to search for its notes')
    o = a.parse_args()
    from PIL import Image, UnidentifiedImageError
    bad, hints = [], []
    say = lambda *x: bad.append(' '.join(map(str, x)))
    data = read()
    carpets = data['carpets']

    if not data.get('note', {}).get('en') or not data['note'].get('fa'):
        say('carpets.json: the note that these are new drawings is missing')
    ids = [c['id'] for c in carpets]
    for i in {i for i in ids if ids.count(i) > 1}:
        say(i, 'is listed twice')
    both = lambda x: isinstance(x, dict) and x.get('en', '').strip() and x.get('fa', '').strip()
    code = '\n'.join(p.read_text(encoding='utf-8') for p in (ROOT / 'src/designs').glob('*.js'))
    # a design is entered as designs['id'] = … or by a helper of its file that writes into designs, called as helper('id', …)
    helpers = set(re.findall(r'const (\w+)=\([^)]*\)=>[^\n]*?\bdesigns\[', code))
    entered = set(re.findall(r"designs\['([^']+)'\]\s*=(?!=)", code)) | {i for h, i in re.findall(r"(?<![\w.])(\w+)\('([a-z0-9-]+)',", code) if h in helpers}
    for i in sorted(entered):
        if i not in ids:
            say(i, 'is in src/designs but not in carpets.json')
    seen, looks, total, wanted = {}, [], 0, set()
    for c in carpets:
        i = c['id']
        if i not in entered:
            say(i, 'has no drawing in src/designs')
        for k in ('name', 'place', 'type', 'structure', 'period', 'about'):
            if not both(c.get(k)):
                say(i, 'wants', k)
        if not c.get('motifs') or not all(both(m) for m in c['motifs']):
            say(i, 'wants motifs')
        if not c.get('sources') or c.get('confidence') not in ('high', 'medium', 'low'):
            say(i, 'wants sources or confidence')
        if c.get('about') and re.search('[a-zA-Z]{4,}', c['about']['fa']):
            say(i, 'has English words in its Persian text')
        if not c['variants'] or len({v['n'] for v in c['variants']}) < len(c['variants']):
            say(i, 'wants at least one variant, each with a number of its own')
        if len({v['tone']['en'] for v in c['variants']}) < len(c['variants']):
            say(i, 'has two variants of the same colour name')
        for v in c['variants']:
            k = f'{i}-{v["n"]}'
            if v.get('after') and (not both(v['after']) or v['after'].get('url') and (not re.match('https?://', v['after']['url']) or build.is_picture(v['after']['url']))):
                say(k, 'has no proper “drawn after”')
            if 'name' in v and not both(v['name']) or not near(v):
                say(k, 'has a name in one language only, or a real carpet near it without title, place or page')
            if not both(v.get('tone')) or not both(v.get('differs')):
                say(k, 'wants tone or differs')
            if len(v.get('palette') or []) < 5 or not all(re.fullmatch('#[0-9A-F]{6}', p['hex']) for p in v['palette']):
                say(k, 'has no proper palette')
            r = v.get('ratio')                   # a carpet after a real one has the proportions of that one
            if r and not (1 <= r <= 8 and (ROOT / f'src/real/{k}.js').exists()):
                say(k, 'has a ratio, but no file in src/real, or a ratio below 1')
            for path, whole in zip(names(i, v['n']), (FULL, SMALL)):
                size = (whole[0], round(FULL[0] / r / 2) * 2 if whole == FULL else round(SMALL[0] * (round(FULL[0] / r / 2) * 2) / FULL[0])) if r else whole
                wanted.add(path)
                p = ROOT / path
                if not p.exists():
                    say(path, 'is missing')
                    continue
                raw = p.read_bytes()
                h = hashlib.sha256(raw).hexdigest()
                if h in seen:
                    say(path, 'is the same file as', seen[h])
                seen[h] = path
                try:
                    with Image.open(p) as im:
                        if im.size != size or im.format != 'WEBP':
                            say(path, 'is', im.format, im.size, 'instead of', size)
                        if {'exif', 'xmp', 'icc_profile'} & set(im.info):
                            say(path, 'carries hidden metadata')
                        if whole == SMALL:
                            looks.append((path, im.convert('RGB').resize((24, 16)).tobytes()))
                except UnidentifiedImageError:
                    say(path, 'cannot be read')
                    continue
                if whole == FULL:
                    total += len(raw)
                    if (v.get('width'), v.get('height'), v.get('bytes'), v.get('image')) != (*size, len(raw), path):
                        say(k, 'has other width, height, bytes or image in carpets.json than on the disk')
    for n, (p, x) in enumerate(looks):
        for q, y in looks[n + 1:]:
            if sum(abs(s - t) for s, t in zip(x, y)) < 2.5 * len(x):
                say(p, 'looks like', q)
    # the texts around the carpets
    terms, words = build.vocabulary(), build.load('metadata/words.json')
    types, links = {t['id']: t for t in build.load('types.json', {'types': []})['types']}, build.load('metadata/links.json', {})
    for t in build.load('glossary.json')['terms']:
        if not (t['en'] and t['fa'] and both(t['text'])):
            say('glossary.json:', t['id'], 'wants a text in both languages')
        if not t['sources']:
            hints.append(f'glossary.json: {t["id"]} names no source')
    for c in carpets:
        if c['id'] not in links:
            say(c['id'], 'has no type in metadata/links.json; write null there if the encyclopedia does not have it yet')
        elif links[c['id']] is None:
            hints.append(f'{c["id"]}: its type is not in types.json yet')
        elif links[c['id']] not in types:
            say(c['id'], 'has the type', links[c['id']], 'which has no entry in types.json')
        elif c['id'] in types and links[c['id']] != c['id']:        # one name for two things would mislead a reader
            say(c['id'], 'is named like a type but linked to another,', links[c['id']])
        if (c.get('structure') or {}).get('en') not in words['structures']:
            say(c['id'], 'has a structure that metadata/words.json does not know')
        for m in c.get('motifs') or []:
            if build.plain(m['en']) not in terms:
                say(c['id'], 'has the motif', m['en'], 'that glossary.json does not know')
    for i in links:
        if i not in ids:
            say('metadata/links.json names', i, 'and there is no such design')
    out = ROOT / 'metadata/excluded.txt'
    for i in out.read_text(encoding='utf-8').splitlines() if out.exists() else []:
        if i in ids:
            say(i, 'is excluded and still here')
    # research notes stay with the researchers
    fields = set(ORDER)
    for i, t in types.items():
        if set(t) - fields:
            say('types.json:', i, 'has the fields', ', '.join(sorted(set(t) - fields)))
        if t.get('confidence') not in words['confidence']:
            say('types.json:', i, 'does not say how sure its text is')
        for x in t.get('looks') or []:
            if set(x) - set(LOOK):
                say('types.json:', i, 'has a look with', ', '.join(sorted(set(x) - set(LOOK))))
        for x in t.get('parts') or []:
            if set(x) - set(PART) or not (x.get('name') and x.get('fa')) or not re.fullmatch(r'https?://\S+', x.get('source') or 'http://-'):
                say('types.json:', i, 'has a part that is not name, fa and the address of a page:', x)
        for s in t.get('similar') or []:
            if s.get('id') and s['id'] not in types:
                say('types.json:', i, 'is similar to', s['id'], 'which is not here')
    for name in ('carpets.json', 'types.json', 'glossary.json'):
        if (build.load(name) or {}).get('license') != 'CC0-1.0':
            say(name, 'does not name the licence, or is missing')
    for p in (ROOT / 'images').rglob('*'):
        if p.is_file() and p.parent.name not in ('readme', 'wall') and str(p.relative_to(ROOT)) not in wanted:
            say(p.relative_to(ROOT), 'belongs to no carpet')

    walls = {f'{c["id"]}-{v["n"]}' for c in carpets for v in c['variants']}
    there = {p.stem for p in (ROOT / 'images/wall').glob('*.webp')}
    for k in sorted(walls ^ there):
        say(k, 'has no picture in images/wall: run tools/draw.py --all' if k in walls else 'lies in images/wall and is no carpet')
    page = build.load('metadata/page.json')
    for k in page['first'].values():
        if k not in walls:
            say('metadata/page.json begins a page with', k, 'which is not here')
    for i in types:
        for k, group in (('region', 'regions'), ('kind', 'kinds')):
            if types[i].get(k) not in page[group]:
                say('types.json:', i, 'has a', k, 'that metadata/page.json does not name')
    for i in {i for i in ('learn', 'words') if i in types}:
        say('the type', i, 'has the address of another page')

    files = [p for p in ROOT.rglob('*') if p.is_file() and p.suffix != '.part' and not SKIP & set(p.relative_to(ROOT).parts)]
    for p in files:
        r = p.relative_to(ROOT)
        if p.suffix.lower() in PICTURES and not (r.parts[0] == 'images' or str(r) in ('page/icon.png', 'page/share.jpg')):
            say(r, 'is a picture outside images/: photographs of others may not be copied here')
        if p.stat().st_size > 50e6:
            say(p.relative_to(ROOT), 'is larger than 50 MB')
    texts = {p: p.read_text(encoding='utf-8', errors='replace') for p in files if p.suffix in TEXT}
    for p, s in texts.items():
        if p.suffix in {'.py', ''}:
            continue
        for u in re.findall(r'https?://[^\s"\'<>|`]+', s):
            if build.is_picture(u) and not u.startswith((build.HOME, build.LARGE)) or DEAD.search(u):
                say(p.relative_to(ROOT), 'links to a picture file or a dead page:', u)
            if build.is_data(u):
                say(p.relative_to(ROOT), 'links to raw data, not to a page:', u)
    if o.research:
        squeeze = lambda s: re.sub(r'\W+', ' ', s.lower())
        entries = json.loads(pathlib.Path(o.research).read_text(encoding='utf-8'))
        allowed = squeeze(' '.join(json.dumps({k: v for k, v in e.items() if k not in ('images', 'looks', 'parts')}, ensure_ascii=False) + json.dumps([[{k: x.get(k) for k in keep} for x in e.get(f) or []] for f, keep in (('looks', LOOK), ('parts', PART))], ensure_ascii=False) for e in entries))
        notes = {}
        for e in entries:
            for text in [x.get('drawing') or '' for x in e.get('looks') or []] + [x.get('what') or '' for x in e.get('images') or []] + [x.get('why') or '' for x in e.get('parts') or []]:
                w = squeeze(text).split()
                for n in range(0, max(1, len(w) - 6), 3):         # seven words in a row are no accident
                    bit = ' '.join(w[n:n + 7])
                    if len(w) >= 7 and bit not in allowed:
                        notes[bit] = e['id']
        for p, s in texts.items():
            w = squeeze(s).split()
            for n in range(len(w) - 6):
                bit = ' '.join(w[n:n + 7])
                if bit in notes:
                    say(p.relative_to(ROOT), f'holds a research note on {notes[bit]}: “{bit}”')
                    break
    bad.extend(qa.run()[0])
    if o.deny:
        f = pathlib.Path(o.deny).resolve()
        if ROOT in f.parents:
            say('The list of forbidden words must stay outside the repository.')
        words = [w.strip() for w in f.read_text(encoding='utf-8').splitlines() if w.strip() and not w.startswith('#')]
        deny = re.compile('|'.join(f'(?:{w})' for w in words), re.I)
        for p in files:
            r = str(p.relative_to(ROOT))
            if deny.search(r):
                say(r, 'has a forbidden word in its name')
            if p.suffix in TEXT:
                for n, line in enumerate(p.read_text(encoding='utf-8', errors='replace').splitlines(), 1):
                    m = deny.search(line)
                    if m:
                        say(f'{r}:{n} has the forbidden word "{m.group(0)}"')
            else:
                m = re.search('|'.join(f'(?:{w})' for w in words if w.isascii()).encode(), p.read_bytes()[:400] + p.read_bytes()[-400:], re.I) if words else None
                if m and len(m.group(0)) > 5:
                    say(r, 'has a forbidden word inside')
    build.build(check=True)
    for x in sorted(set(build.stale)):
        say(x, 'is not up to date: run tools/build.py')
    for d in ('.cache', 'out'):
        if (ROOT / d).exists():
            say(d + '/ is a build leftover: delete it')
    for p in ('README.md', 'GALLERY.md', 'CONTRIBUTING.md', 'metadata/SCHEMA.md', 'index.html', 'LICENSE', '.nojekyll', 'page/fonts/OFL.txt', 'page/icon.png', 'page/share.jpg', 'images/readme/head.webp', 'package.json', 'types/README.md'):
        if not (ROOT / p).exists():
            say(p, 'is missing')

    print(f'{len(carpets)} designs, {len(looks)} carpets, large pictures {total / 1e6:.0f} MB, {total / 1e6 / max(1, len(looks)):.2f} MB on average, all files {sum(p.stat().st_size for p in files) / 1e6:.0f} MB')
    if sum(p.stat().st_size for p in files) > 2.5e9:
        say('the repository is larger than 2.5 GB')
    if hints:
        print(f'Good to know ({len(hints)}, no fault):')
        print('\n'.join('  ' + x for x in hints))
    for x in bad[:200]:
        print('  ' + x)
    print(f'{len(bad)} problems' if bad else 'Everything is in order.')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
