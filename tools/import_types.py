#!/usr/bin/env python3
"""Take the texts of the encyclopedia into types.json and rebuild everything that is made from them.

    python3 tools/import_types.py encyclopedia/entries.json      one finished file
    python3 tools/import_types.py ENCYCLOPEDIA_DIR               a folder: every */entries.json (and entries.json) in it
    python3 tools/import_types.py WHERE --dry                    only report, write nothing
    python3 tools/import_types.py WHERE --fix FILE               FILE holds {"rename": {old id: new id}}: old type ids are mended, here and in metadata/links.json
    python3 tools/import_types.py WHERE --links FILE             FILE holds {design id: type id}: it is followed where metadata/links.json says something else

What the researchers wrote for themselves stays out: how a look is drawn, their list of photographs, their part of the work, why a part was named,
and every link that points straight at a picture file. A museum's data address becomes the museum's page. A look keeps its name and the link to the page about that carpet.
types.json is written anew each time: one entry for every type, sorted by id. Nothing is dropped silently. The report names
  - entries without an id (a file that cannot be read stops the import, and nothing is written), doubles (the fuller one is kept, the other is named),
  - missing or odd fields, `part_of` and `similar` that lead nowhere, motifs that glossary.json does not know,
  - types that were here before and are gone, and designs whose type has no entry, with names that come close.
The fields are explained in metadata/SCHEMA.md.
"""
import argparse, collections, difflib, json, pathlib, re, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build
from draw import ROOT, line_up

TITLE = {'en': 'An open guide to Persian and Afghan carpets', 'fa': 'راهنمای آزاد قالی ایران و افغانستان'}
NOTE = {'en': 'Researched and written with the help of AI. It may hold mistakes; corrections with a source are very welcome.',
        'fa': 'با کمک هوش مصنوعی پژوهیده و نوشته شده و شاید خطا داشته باشد؛ هر اصلاحی با ذکر منبع بسیار پذیرفته است.'}
ORDER = ('id fa en aliases kind part_of region place weavers period short about recognise layout motifs borders colours dyes structure sizes similar '
         'parts looks sources confidence').split()
BOTH = 'weavers short about recognise borders dyes sizes'.split()
INTERNAL = {'images', 'part'}            # fields that are never taken over; of a look only these are:
LOOK = ('name', 'example')
PART = ('name', 'fa', 'source')           # and of a part these
DEAD = re.compile(r'nikancarpet\.com/.*article/315\b')           # pages that are gone


def parts(where):
    p = pathlib.Path(where)
    if p.is_file():
        return [p]
    if not p.is_dir():
        sys.exit(f'{where} is neither a file nor a folder.')
    found = [f for f in [p / 'entries.json', *sorted(p.glob('*/entries.json'))] if f.exists()]
    return found or sys.exit(f'There is no entries.json in {where}.')


def gather(files, say):
    """All entries, id → entry. Of two with one id the fuller is kept."""
    kept, home = {}, {}
    for f in files:
        name = f.parent.name + '/' + f.name if len(files) > 1 else f.name
        try:
            data = json.loads(f.read_text(encoding='utf-8'))
        except (OSError, ValueError) as e:
            sys.exit(f'{name} cannot be read, so nothing is written: {e}\nIs somebody still writing it? Try again, or mend the file.')
        data = data.get('types', []) if isinstance(data, dict) else data
        for n, e in enumerate(data):
            i = e.get('id') if isinstance(e, dict) else None
            if not isinstance(i, str) or not re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', i):
                say('files', f'{name}: entry {n + 1} has no proper id ({i!r}) and is left out')
                continue
            if i in kept:
                size = lambda x: len(json.dumps(x, ensure_ascii=False))
                better = size(e) > size(kept[i])
                say('doubles', f'{i} is in {home[i]} and in {name}; the fuller one, from {name if better else home[i]}, is kept')
                if not better:
                    continue
            kept[i], home[i] = e, name
    return kept


def renames(path):
    return json.loads(pathlib.Path(path).read_text(encoding='utf-8')).get('rename', {}) if path else {}


def tidy(types, new, say):
    """Leave the research notes out, mend old ids, and bring `similar` into one shape: `id` for a type that is here, else `name`."""
    out = {}
    for i, t in types.items():
        t = json.loads(build.pages(json.dumps({k: v for k, v in t.items() if k not in INTERNAL}, ensure_ascii=False)))
        if t.get('part_of') in new:
            t['part_of'] = new[t['part_of']]
        if 'looks' in t:
            t['looks'] = [{k: x[k] for k in LOOK if k in x} for x in t['looks'] or []]
            for x in t['looks']:
                e = x.get('example') or {}
                if build.is_picture(e.get('url')) or DEAD.search(e.get('url') or ''):
                    say('links', f'{i}: {e["url"]}')
                    x['example'] = {k: v for k, v in e.items() if k != 'url'}
        if 'sources' in t:
            for s in t['sources'] or []:
                if build.is_picture(s.get('url')) or DEAD.search(s.get('url') or ''):
                    say('links', f'{i}: {s["url"]}')
            t['sources'] = [s for s in t['sources'] or [] if not (build.is_picture(s.get('url')) or DEAD.search(s.get('url') or ''))]
            t['sources'] = list({s.get('url') or json.dumps(s): s for s in reversed(t['sources'])}.values())[::-1]      # one page, one line
        if 'parts' in t:
            t['parts'] = [{k: x[k] for k in PART if x.get(k)} for x in t['parts'] or []]
            for x in t['parts']:
                m = re.match(r'https?://\S+', x.get('source') or '')           # only a page: no remark on where or how it was read
                if x.pop('source', None) and m and not (build.is_picture(m.group(0)) or build.is_data(m.group(0)) or DEAD.search(m.group(0))):
                    x['source'] = m.group(0)
            if not t['parts']:
                del t['parts']
        if 'similar' in t:
            same = []
            for s in t['similar'] or []:
                x = s.get('id') or s.get('id_or_name') or s.get('name') or ''
                x = new.get(x, x)
                rest = {k: v for k, v in s.items() if k not in ('id', 'id_or_name', 'name')}
                same.append({'id': x, **rest} if x in types or s.get('id') else {'name': s.get('name') or x, **rest})
            t['similar'] = same
        out[i] = t
    return out


def both(x):
    return isinstance(x, dict) and all(x.get(l) for l in ('en', 'fa'))


def look_over(types, terms, words, say):
    """Everything in the entries that is missing, odd or leads nowhere."""
    names = collections.defaultdict(set)
    for i, t in types.items():
        for n in (i, t.get('en'), t.get('fa'), *(t.get('aliases') or [])):
            names[build.plain(n or '')].add(i)
    unknown = collections.defaultdict(list)
    for i, t in types.items():
        lack = [k for k in ('fa', 'en') if not t.get(k)] + [k for k in BOTH if not both(t.get(k))]
        lack += [k for k in ('layout', 'motifs', 'colours', 'sources') if not t.get(k)]
        if not both(t.get('period')):
            lack.append('period')
        if t.get('kind') != 'design' and not both(t.get('place')):
            lack.append('place')
        lack += [k for k in ('structure', 'similar', 'looks') if k not in t]
        if lack:
            say('missing', f'{i}: ' + ', '.join(lack))
        for k, known in (('kind', words['kinds']), ('region', words['regions'])):
            if t.get(k) not in known:
                say('odd', f'{i}: {k} is {t.get(k)!r}')
        if t.get('confidence') not in ('high', 'medium', 'low'):
            say('odd', f'{i}: confidence is {t.get("confidence")!r}')
        for x in t.get('layout') or []:
            if (terms.get(build.plain(x)) or {}).get('kind') != 'layout':
                say('odd', f'{i}: layout {x!r} is not in glossary.json')
        for x in t.get('motifs') or []:
            if build.plain(x) not in terms:
                unknown[x].append(i)
        p = t.get('place') or {}
        if p.get('lat') is not None and not (0 < p['lat'] < 60 and 20 < (p.get('lon') or 0) < 100):
            say('odd', f'{i}: lies at {p.get("lat")}, {p.get("lon")}')
        d = t.get('period') or {}
        if d.get('from') and d.get('to') and d['from'] > d['to']:
            say('odd', f'{i}: ends ({d["to"]}) before it begins ({d["from"]})')
        for c in t.get('colours') or []:
            if not re.fullmatch('#[0-9A-Fa-f]{6}', str(c.get('hex'))):
                say('odd', f'{i}: colour {c.get("hex")!r}')
        for x in t.get('parts') or []:
            if not (x.get('name') and x.get('fa')):
                say('odd', f'{i}: a part wants its name in both languages: {x}')
        for u in [x.get('url') for k in ('sources',) for x in t.get(k) or []] + [(x.get('example') or {}).get('url') for x in t.get('looks') or []]:
            if u and not re.match('https?://', u):
                say('odd', f'{i}: {u!r} is no web address')
        up, seen = t.get('part_of'), {i}
        if up and up not in types:
            say('nowhere', f'{i}: part_of {up}')
        while up in types:
            if up in seen:
                say('odd', f'{i}: part_of runs in a circle')
                break
            seen.add(up)
            up = types[up].get('part_of')
        for s in t.get('similar') or []:
            x = s.get('id') or ''
            if x and x not in types:
                hit = names.get(build.plain(x))
                say('nowhere', f'{i}: similar {x}' + (f' (perhaps {", ".join(sorted(hit))})' if hit else ''))
    for x, where in sorted(unknown.items(), key=lambda y: (-len(y[1]), y[0])):
        say('motifs', f'{x}: ' + ', '.join(where[:6]) + (f' and {len(where) - 6} more' if len(where) > 6 else ''))


def links(types, say):
    """Designs whose type is not here, or that have none; and where a design's own facts speak against its type."""
    link = build.load('metadata/links.json', {})
    ids = {c['id']: c for c in build.load('carpets.json', {'carpets': []})['carpets']}
    pool = {build.plain(n): i for i, t in types.items() for n in (i, t.get('en'), *(t.get('aliases') or [])) if n}
    for i, c in ids.items():
        t = link.get(i)
        if not t:
            say('designs', f'{i} has no type in metadata/links.json')
        elif t not in types:
            near = {pool[n] for w in (t, c['place']['en'], c['name']['en']) for n in difflib.get_close_matches(build.plain(w), pool, 3, .72)}
            say('designs', f'{i} → {t}, which has no entry' + (f' (near: {", ".join(sorted(near))})' if near else ''))
        else:
            e = types[t]
            own, his = c['place']['en'], ' '.join([(e.get('place') or {}).get('en') or '', e.get('en') or '', *(e.get('aliases') or [])])
            if e.get('place') and not set(re.findall(r'\w{3,}', own.lower())) & set(re.findall(r'\w{3,}', his.lower())):
                say('against', f'{i} says “{own}”, its type {t} says “{e["place"].get("en")}”; the type is shown. Read the design\'s own text again')
    for i in link:
        if i not in ids:
            say('designs', f'metadata/links.json names {i}, and there is no such design')


def follow(types, new, table, say):
    """Mend old type ids in metadata/links.json, and follow the table of designs where there is one."""
    link = build.load('metadata/links.json', {})
    ids = {c['id'] for c in build.load('carpets.json', {'carpets': []})['carpets']}
    now = {k: new.get(v, v) if v not in types else v for k, v in link.items()}
    now.update({k: new.get(v, v) for k, v in table.items() if k in ids})
    for k in sorted(now):
        if link.get(k) != now[k]:
            say('linked', f'{k}: {link.get(k)} → {now[k]}')
    if now != link:
        (ROOT / 'metadata/links.json').write_text(line_up(dict(sorted(now.items()))) + '\n', encoding='utf-8')


HEADS = [('links', 'Links left out (dead, or straight to a picture)'), ('linked', 'Designs linked anew'), ('files', 'Files and entries left out'), ('doubles', 'Doubles'), ('gone', 'Here before and gone now'), ('missing', 'Missing fields'), ('odd', 'Odd values'),
         ('nowhere', 'Leads nowhere'), ('motifs', 'Motifs unknown to glossary.json'), ('designs', 'Designs without a type'), ('against', 'Design and type disagree')]


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('where', help='entries.json, or a folder with parts')
    a.add_argument('--dry', action='store_true', help='report only')
    a.add_argument('--fix', metavar='FILE', help='settled renames of type ids')
    a.add_argument('--links', metavar='FILE', help='design id → type id, the authority over metadata/links.json')
    o = a.parse_args()
    notes = collections.defaultdict(list)
    say = lambda head, line: notes[head].append(line)
    files = parts(o.where)
    new = renames(o.fix)
    types = tidy(dict(sorted(gather(files, say).items())), new, say)
    before = {t['id'] for t in build.load('types.json', {'types': []})['types']}
    for i in sorted(before - set(types)):
        say('gone', i)
    look_over(types, build.vocabulary(), build.load('metadata/words.json'), say)
    if types and not o.dry:
        follow(types, new, json.loads(pathlib.Path(o.links).read_text(encoding='utf-8')) if o.links else {}, say)
    links(types, say)
    if not types:
        sys.exit('No entry could be read; types.json is left as it was.')
    if not o.dry:
        ordered = [{**{k: t[k] for k in ORDER if k in t}, **{k: v for k, v in t.items() if k not in ORDER}} for t in types.values()]
        new = line_up({'title': TITLE, 'note': NOTE, 'license': 'CC0-1.0', 'schema': 'metadata/SCHEMA.md', 'types': ordered}) + '\n'
        t = ROOT / 'types.tmp'
        t.write_text(new, encoding='utf-8')
        t.replace(ROOT / 'types.json')
        build.build()
    for k, head in HEADS:
        if notes[k]:
            print(f'\n{head} ({len(notes[k])})')
            print('\n'.join('  ' + x for x in notes[k]))
    print(f'\n{len(types)} types from {len(files)} file{"s" * (len(files) > 1)}, {len(set(types) - before)} of them new' + (', nothing written' if o.dry else ', types.json and all pages are written'))
    sys.exit(1 if notes['files'] else 0)


if __name__ == '__main__':
    main()
