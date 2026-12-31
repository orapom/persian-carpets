#!/usr/bin/env python3
"""Take new designs from a source folder into the repository, take designs out, or give them other names.

    python3 tools/import.py SOURCE [--words FILE] [--as FOLDER=NAME]
    python3 tools/import.py [SOURCE] --exclude FILE            take out every design named in FILE, for good
    python3 tools/import.py [SOURCE] --rename OLD=NEW          give a design another id, everywhere (repeatable)
    python3 tools/import.py [SOURCE] --hold FILE [--held JSON]   leave out for now what FILE names: designs, or single carpets as in qom-silk-3
    python3 tools/import.py SOURCE --held JSON                 take designs in again, with the texts that were put aside in JSON

SOURCE holds one folder for each school, each with a `carpets.js` that fills `MORE['id'] = {fa, en, from, tone, dyes, draw}`;
it may also be one such folder. A design holds as many variants as it has colours in `tone`, one or more. A file may enter or change its designs through helpers of its own, called with the id first, as in
`hang('id', …)`: the file is run, and what stands in MORE at its end counts, not its text. A design that is here already is replaced by the new drawing.
A design may also carry `type:'<id of a type>'`; it is then linked to that type in metadata/links.json. And it may carry
`like:[…]`, for each variant the page about the real carpet it is drawn after, or null where it follows none.
A file may begin with a table of woven writing, `WOVEN['name'] = {d, w, h}`: d the outline as an SVG path, w and h its size.
The table goes into the module; a row that no design uses any more is dropped with its design.
For every folder this script
  - writes src/designs/<school>.js as a module that takes what it needs from src/loom.js,
  - rewrites comments with the word list, if one is given, and turns the data addresses of museums into their pages,
  - loads all designs once in Chrome, to see that they are sound and to read their dyes,
  - adds an unfinished entry to carpets.json for every design that has none, and brings the dyes of the others up to date,
  - reports which designs still want metadata or a type.
Then draw what is missing with `python3 tools/draw.py --all`.

FILE holds one id to a line. Code, helpers that nothing else needs, data, links and pictures of these designs are removed.
The ids are kept in metadata/excluded.txt and new names in metadata/renamed.json, so that a later import does not bring the
old ones back.

What is on hold is not barred: without its line in the list the same id comes in again. With --held, its data, layout plan
and link are put aside in that file (keep it outside the repository) and taken from there when the design comes back.

The word list has one rule to a line: `pattern => replacement`, or a pattern alone, which drops the whole comment.
Patterns are regular expressions, matched in comments only, without regard to case.
"""
import argparse, json, pathlib, re, shutil, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import build
from draw import ROOT, Loom, line_up, names, read, write, on_wall

EXCLUDED, RENAMED, LINKS = (ROOT / 'metadata' / x for x in ('excluded.txt', 'renamed.json', 'links.json'))
HEAD, TAIL = 'const designs = {};\n{\n', '\n}\nexport default designs;\n'
# folder names of the first sources, said plainly; any other name is kept (court2 becomes city-2)
SCHOOL = {'court': 'city'}
ROLE = {'k': 'outline', 'g': 'field', 'd': 'second ground', 'a': 'first motif colour', 'b': 'second motif colour',
        'c': 'third motif colour', 's': 'stems and leaves', 't2': 'second leaf', 'i': 'highlights'}
PLACE = {'Isfahan': 'اصفهان', 'Kashan': 'کاشان', 'Nain': 'نائین', 'Qom': 'قم', 'Mashhad': 'مشهد', 'Tabriz': 'تبریز', 'Kerman': 'کرمان',
         'Fars': 'فارس', 'Heris': 'هریس'}
# a statement that enters a design or changes it: designs['id']… or helper('id', …)
ENTRY = re.compile(r"(?:designs\[|[A-Za-z_]\w*\()'([a-z0-9-]+)'[\],]")
WRITING = re.compile(r'''WOVEN(?:\[(['"`])(.+?)\1\]|\.(\w+))\s*=(?!=)''')      # one row of the table of woven writing
SPLIT = re.compile(r'''('(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`)|(/\*.*?\*/|//[^\n]*)''', re.S)


def school_name(folder, given):
    if folder in given:
        return given[folder]
    folder = folder.removeprefix('real-')
    base, num = re.fullmatch(r'(.*?)-?(\d*)', folder).groups()
    return SCHOOL.get(base, base) + (f'-{num}' if num else '')


def rules(path):
    out = []
    for line in pathlib.Path(path).read_text(encoding='utf-8').splitlines():
        if line.strip() and not line.startswith('#'):
            p, arrow, r = line.partition('=>')
            out.append((re.compile(p.strip(), re.I), r.strip() if arrow else None))
    return out


def clean(text, words):
    def one(m):
        if m.group(1):
            return m.group(1)
        c = m.group(2)
        for p, r in words:
            if p.search(c):
                if r is None:
                    return ''
                c = p.sub(r, c)
        return c
    return SPLIT.sub(one, text)


def exports():
    s = (ROOT / 'src/loom.js').read_text(encoding='utf-8')
    names = set()
    for m in re.finditer(r'^export (?:const|let|function)\s*\*?\s*(\{[^}]*\}|\w+)', s, re.M):
        names.update(re.findall(r'\w+', m.group(1)))
    # one `const` may bind several names: a=…,b=… ; look each one up where it is bound
    for line in re.findall(r'^export const .*(?:\n(?!export |/\*).*)*', s, re.M):
        depth = 0
        for m in re.finditer(r"'[^']*'|[(\[{]|[)\]}]|,(\w+)=(?!=|>)", line):
            t = m.group(0)
            if t in '([{':
                depth += 1
            elif t in ')]}':
                depth -= 1
            elif m.group(1) and depth == 0:
                names.add(m.group(1))
    return names - {'carpet', 'now'}


def pieces(body):
    """The statements, comments and wrapping braces of a file of designs, in order: [kind, text]."""
    out, i, n = [], 0, len(body)

    def quoted(i):                    # from an opening quote to behind the closing one
        q, i = body[i], i + 1
        while body[i] != q:
            if q == '`' and body.startswith('${', i):
                i = nest(i + 1)
            else:
                i += 2 if body[i] == '\\' else 1
        return i + 1

    def comment(i):
        if body.startswith('/*', i):
            return body.index('*/', i) + 2
        end = body.find('\n', i)
        return n if end < 0 else end

    def step(i):                      # behind the next token
        if body.startswith(('/*', '//'), i):
            return comment(i)
        if body[i] in '\'"`':
            return quoted(i)
        return nest(i) if body[i] in '([{' else i + 1

    def nest(i):
        i += 1
        while body[i] not in ')]}':
            i = step(i)
        return i + 1

    begins = re.compile(r'\n\s*(?:const |let |function|designs\[|WOVEN\[|/\*|//|[{}]|$)')
    while i < n:
        j = i
        if body[i].isspace():
            while j < n and body[j].isspace():
                j += 1
            kind = 'space'
        elif body.startswith(('/*', '//'), i):
            j, kind = comment(i), 'comment'
        elif body[i] in '{};':
            j, kind = i + 1, 'brace'
        else:
            while j < n and body[j] not in ';}' and not begins.match(body, j):
                j = step(j)
            if j < n and body[j] == ';':
                j += 1
            kind = 'code'
        out.append([kind, body[i:j]])
        i = j
    return out


def binds(code):
    """The names a top-level statement defines, or an empty set if it does anything else."""
    m = re.match(r'function\s*\*?\s*(\w+)', code)
    if m:
        return {m.group(1)}
    m = re.match(r'(?:const|let)\s', code)
    if not m:
        return set()
    flat, deep = '', 0
    for c in code[m.end():]:
        if c in '([{':
            deep += 1
        flat += ' ' if deep else c
        if c in ')]}':
            deep -= 1
    return set(re.findall(r'(?:^|,)\s*(\w+)\s*=(?![=>])', flat))


def without(body, ids):
    """Take the designs out, then every helper that nothing calls any more, then comments that stand before nothing."""
    ps, dead = pieces(body), set()
    for k, (kind, t) in enumerate(ps):
        m = kind == 'code' and ENTRY.match(t)
        if m and m.group(1) in ids:
            dead.add(k)
    if not dead:
        return body
    makers = re.findall(r'const (\w+)=\([^)]*\)=>[^\n]*?\bdesigns\[', body)
    enters = re.compile(r'designs\[' + ''.join(rf'|{n}\(' for n in makers))
    stack, entry = [], {k for k, (kind, t) in enumerate(ps) if kind == 'code' and (m := ENTRY.match(t))}
    for k, (kind, t) in enumerate(ps):          # a block whose designs all go is left out whole, with the heading before it
        if kind == 'brace' and t == '{':
            stack.append(k)
        elif kind == 'brace' and t == '}' and stack:
            a = stack.pop()
            inside = entry & set(range(a, k))
            if inside & dead and all(j in dead or not enters.match(ps[j][1]) for j in inside):
                dead |= set(range(a, k + 1))
                b = a - 1
                while b >= 0 and ps[b][0] == 'space' and ps[b][1].count('\n') < 2:
                    b -= 1
                if b >= 0 and ps[b][0] == 'comment':
                    dead.add(b)
    bare = [SPLIT.sub(' ', t) if kind == 'code' else '' for kind, t in ps]
    words = [set(re.findall(r'\w+', t)) for t in bare]
    bound = {k: ns for k, t in enumerate(bare) if (ns := binds(t))}
    while True:
        used = [w for k, w in enumerate(words) if k not in dead]
        more = {k for k, ns in bound.items() if k not in dead and sum(bool(ns & w) for w in used) == 1}   # only itself
        if not more:
            break
        dead |= more
    for k, (kind, t) in enumerate(ps):          # woven writing that only these designs held
        m = kind == 'code' and WRITING.match(t)
        if m and k not in dead:
            n = re.escape(m.group(2) or m.group(3))
            if not any(re.search(rf'''(['"`]){n}\1|\bWOVEN\.{n}\b''', u) for j, (what, u) in enumerate(ps) if j != k and j not in dead and what == 'code'):
                dead.add(k)
    for k, (kind, _) in enumerate(ps):
        if kind != 'comment':
            continue
        own = []                      # the code a comment speaks of: up to the next comment, brace or empty line
        for j in range(k + 1, len(ps)):
            if ps[j][0] in ('comment', 'brace') or ps[j][0] == 'space' and ps[j][1].count('\n') > 1:
                break
            if ps[j][0] == 'code':
                own.append(j)
        if own and set(own) <= dead:
            dead.add(k)
    left = ''.join(t for k, (_, t) in enumerate(ps) if k not in dead)
    return re.sub(r'\n\s*\n(?:\s*\n)+', '\n\n', left).strip()


def items(t, key):
    """Where the entries of the list `key` stand in the code of a design: [(start, end)], or None if it is not written out."""
    m = re.search(rf'[{{,\s]{key}\s*:\s*\[', t)
    if not m:
        return None
    i, deep, quote, spans = m.end(), 0, None, [m.end()]
    out = []
    while True:
        c = t[i]
        if quote:
            i += c == '\\'
            quote = None if c == quote else quote
        elif c in '\'"`':
            quote = c
        elif c in '([{':
            deep += 1
        elif c in ')]}' and deep:
            deep -= 1
        elif not deep and c in ',]':
            out.append((spans[-1], i))
            spans.append(i + 1)
            if c == ']':
                return out
        i += 1


def blank(body, id, n):
    """Take one variant out of a design: null in its lists of tones, dyes and links, so that the others keep their numbers."""
    out, ps = [], pieces(body)
    own = [t for kind, t in ps if kind == 'code' and (m := ENTRY.match(t)) and m.group(1) == id]
    if own and (len(own) > 1 or not own[0].startswith('designs[')):          # a helper has a hand in it: take the variant out when all is entered
        less = f"designs['{id}'] = {{ ...designs['{id}'], ...Object.fromEntries(['tone', 'dyes', 'like'].filter(k => designs['{id}'][k]).map(k => [k, designs['{id}'][k].map((x, i) => i == {n - 1} ? null : x)])) }};"
        return body if less in body else body + '\n' + less
    for kind, t in ps:
        if kind == 'code' and t.startswith(f"designs['{id}']"):
            for key in ('tone', 'dyes', 'like'):
                spans = items(t, key)
                if spans is None and key != 'like':
                    sys.exit(f'{id}: the list {key} is not written out, so variant {n} cannot be left out')
                if spans and len(spans) >= n:
                    t = t[:spans[n - 1][0]] + 'null' + t[spans[n - 1][1]:]
        out.append(t)
    return ''.join(out)


def renamed(body, new):
    return re.sub(r"(designs\[')([^']+)('\])|(?<![\w.])([A-Za-z_]\w*\(')([a-z0-9-]+)(',)",
                  lambda m: m.group(1) + new.get(m.group(2), m.group(2)) + m.group(3) if m.group(1) else m.group(4) + new.get(m.group(5), m.group(5)) + m.group(6), body) if new else body


# Older drawings snapped flowers to a coarse grid, or prepared motifs small and enlarged them. Drawn fine, they keep stems, petals and clean edges.
SHARP_CELL = 'const kc=(w,h,u,fn)=>cell(w,h,fn);'
SHARP_KNOT = 'const knot=(w,h,u,pal,fn)=>{const r=cell(w,h,fn);r.w=w;r.h=h;return r};'
SHARP_NEAR = ("// what is drawn S times larger is also prepared S times larger, so that no motif is blurred by enlarging\n"
              "const near=function*(S,it){for(;;){const k=K;zoom(k*S);let r;try{r=it.next()}finally{zoom(k)}if(r.done)return;yield}};\n")


def sharp(body):
    """The coarse helpers of a file of designs, made fine; a file without them, or one mended before, stays as it is."""
    body = body.replace('u=D.u||0;', 'u=0;')
    for head, end, new in (('const kc=(w,h,u,fn)=>{', '\n', SHARP_CELL), ('const knot=(w,h,u,pal,fn)=>{', 'return r};', SHARP_KNOT)):
        i = body.find(head)
        if i >= 0 and not body.startswith(new, i):
            j = body.index(end, i) + (len(end) if end != '\n' else 0)
            body = body[:i] + new + body[j:]
    i = body.find('const lay=function*(g,w,h,o,up,fn){')
    if i >= 0 and 'const near=function*' not in body:
        j = body.index('g.restore();yield};', i)
        b = body[i:j].replace('yield*fn(', 'yield*near(S,fn(').replace('(h-(v?o.cy:h/2))/S)}', '(h-(v?o.cy:h/2))/S))}').replace('-135,135)}', '-135,135))}')
        body = body[:i] + SHARP_NEAR + b + body[j:]
    return body


def module(body, title, known):
    body = sharp(body).replace('o.plainview', 'o.full')                    # weavers call the whole sheet plainview
    body = re.sub(r'(?<=[;{}])K=(?!=)([^;{}]+)(?=[;}])', r'zoom(\1)', body)      # a module may not set what it imports
    bare = SPLIT.sub(' ', body)
    used = sorted(n for n in known if re.search(rf'(?:(?<![.\w])|(?<=\.\.\.)){n}\b', bare))
    lines, row = [], ''
    for n in used:
        if len(row) + len(n) > 108:
            lines.append(row)
            row = ''
        row += n + ', '
    lines.append(row)
    take = '\n'.join('  ' + r.rstrip() for r in lines)
    if re.search(r'\bWOVEN\b', bare) and not re.search(r'\b(?:const|let|var)\s+WOVEN\b', bare):
        body = 'const WOVEN = {};                 // woven writing: outlines from Noto Nastaliq, under the Open Font Licence\n' + body
    body = '\n'.join(l.rstrip() for l in body.splitlines())
    return f'''/* {title}
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {{
{take}
}} from '../loom.js';

{HEAD}{body}{TAIL}'''


def keep_module(name, body, out, new, known):
    """Write one file of designs without the excluded ones and under the new names; an empty one goes. True if it changed."""
    p, body = ROOT / 'src/designs' / f'{name}.js', renamed(without(body, out), new)
    if not any(kind == 'code' and ENTRY.match(t) for kind, t in pieces(body)):
        if p.exists():
            p.unlink()
            return True
        return False
    text = module(body, 'designs of the school: ' + name, known)
    if p.exists() and p.read_text(encoding='utf-8') == text:
        return False
    p.write_text(text, encoding='utf-8')
    return True


def load(p, other):
    return json.loads(p.read_text(encoding='utf-8')) if p.exists() else other


def ids_in(p):
    lines = p.read_text(encoding='utf-8').splitlines() if p.exists() else []
    return {x.split('#')[0].strip() for x in lines} - {''}


def aside(held, single, file):
    """Keep the data, layout plan and link of what goes on hold in a file outside the repository."""
    if not file or not (ROOT / 'carpets.json').exists():
        return
    p = pathlib.Path(file)
    box, link = load(p, {}), load(LINKS, {})
    plans = dict(re.findall(r"^  '([^']+)': (\{.*\}),$", (ROOT / 'src/compose.js').read_text(encoding='utf-8'), re.M))
    for c in read()['carpets']:
        i, ns = c['id'], [v['n'] for v in c['variants'] if (c['id'], v['n']) in single]
        if i in held:
            box[i] = {'carpet': c, 'plan': plans.get(i), 'type': link.get(i)}
        elif ns:
            old = box.get(i) or {'carpet': {**c, 'variants': []}, 'plan': None, 'type': link.get(i)}
            old['carpet']['variants'] = sorted([v for v in old['carpet']['variants'] if v['n'] not in ns] + [v for v in c['variants'] if v['n'] in ns], key=lambda v: v['n'])
            box[i] = old
    p.write_text(line_up(box) + '\n', encoding='utf-8')


def settle(out, new, single=()):
    """Bring the layout plans, data, links and pictures into line with the excluded and renamed designs."""
    p = ROOT / 'src/compose.js'
    s = p.read_text(encoding='utf-8')

    def plan(m):
        i = m.group(2)
        return '' if i in out else m.group(1) + new.get(i, i) + m.group(3)
    t = re.sub(r"^(  ')([^']+)(': \{.*\},\n)", plan, s, flags=re.M)
    if t != s:
        p.write_text(re.sub(r'\n\n\n+', '\n\n', t), encoding='utf-8')
    links = load(LINKS, {})
    kept = {new.get(k, k): v for k, v in links.items() if k not in out}
    if kept != links:
        LINKS.write_text(line_up(dict(sorted(kept.items()))) + '\n', encoding='utf-8')
    gone = []
    if (ROOT / 'carpets.json').exists():
        data = read()
        gone = [c['id'] for c in data['carpets'] if c['id'] in out]
        data['carpets'] = [c for c in data['carpets'] if c['id'] not in out]
        for c in data['carpets']:
            c['variants'] = [v for v in c['variants'] if (c['id'], v['n']) not in single]
            if c['id'] not in new:
                continue
            old, c['id'] = c['id'], new[c['id']]
            for v in c['variants']:
                now = names(c['id'], v['n'])
                for a, b in zip((*names(old, v['n']), on_wall(old, v['n'])), (*now, on_wall(c['id'], v['n']))):
                    if (ROOT / a).exists():
                        (ROOT / b).parent.mkdir(parents=True, exist_ok=True)
                        (ROOT / a).replace(ROOT / b)
                if 'image' in v:
                    v['image'], v['small'] = now
            shutil.rmtree(ROOT / 'images' / old, ignore_errors=True)
        write(data)
    for i in out:
        shutil.rmtree(ROOT / 'images' / i, ignore_errors=True)
        for f in [*(ROOT / 'images/small').glob(f'{i}-*.webp'), *(ROOT / 'images/wall').glob(f'{i}-*.webp')]:
            if re.fullmatch(r'\d+', f.stem[len(i) + 1:]):
                f.unlink()
    for i, n in single:
        for f in (*names(i, n), on_wall(i, n)):
            (ROOT / f).unlink(missing_ok=True)
    return gone


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('source', nargs='?')
    a.add_argument('--words', help='rules for the comments, kept outside the repository')
    a.add_argument('--as', dest='name', action='append', default=[], metavar='FOLDER=NAME', help='give a school another name')
    a.add_argument('--exclude', metavar='FILE', help='ids of designs to take out for good, one to a line')
    a.add_argument('--rename', action='append', default=[], metavar='OLD=NEW', help='give a design another id')
    a.add_argument('--hold', metavar='FILE', help='designs, or single carpets like qom-silk-3, to leave out for now')
    a.add_argument('--held', metavar='JSON', help='where the data of what is on hold is kept')
    o = a.parse_args()
    if not (o.source or o.exclude or o.rename or o.hold):
        a.error('say a SOURCE folder, --exclude, --hold or --rename')
    if o.hold and not pathlib.Path(o.hold).is_file():
        a.error(f'{o.hold} is no file')
    if o.source and not pathlib.Path(o.source).is_dir():
        a.error(f'{o.source} is no folder')
    if o.exclude and not pathlib.Path(o.exclude).is_file():
        a.error(f'{o.exclude} is no file')
    words, given, known = rules(o.words) if o.words else [], dict(x.split('=') for x in o.name), exports()
    folder, wrote = ROOT / 'src/designs', []
    folder.mkdir(parents=True, exist_ok=True)

    here = {c['id'] for c in read()['carpets']} if (ROOT / 'carpets.json').exists() else set()
    out, new = ids_in(EXCLUDED), load(RENAMED, {})
    if o.exclude:
        out |= ids_in(pathlib.Path(o.exclude))
        EXCLUDED.write_text('# designs that are no carpet of a known type; tools/import.py leaves them out\n' + '\n'.join(sorted(out)) + '\n', encoding='utf-8')
    for x in o.rename:
        old, is_, name = x.partition('=')
        if not is_ or not re.fullmatch('[a-z0-9-]+', name):
            a.error(f'--rename wants OLD=NEW in small letters, not {x}')
        if old not in here:
            a.error(f'no design is called {old}')
        if name in here:
            a.error(f'{name} is already taken')
        new = {**{k: name if v == old else v for k, v in new.items()}, old: name}
        here = here - {old} | {name}
    new = {k: v for k, v in new.items() if k != v}
    if o.rename:
        RENAMED.write_text(json.dumps(new, indent=1) + '\n', encoding='utf-8')
    sources = []
    if o.source:
        top = pathlib.Path(o.source)
        sources = [top / 'carpets.js'] if (top / 'carpets.js').exists() else sorted(top.glob('*/carpets.js'))
    coming = {f: build.pages(re.sub(r'\bMORE\b', 'designs', clean(f.read_text(encoding='utf-8'), words))).strip() for f in sources}
    # which designs a file holds is asked of the file itself: it is run, and the designs that stand there at its end count
    at = {school_name(f.parent.name, given): f for f in coming}
    found = {i: [at[s].parent.name for s in ss] for i, ss in Loom(pages=1, modules={s: module(coming[f], s, known) for s, f in at.items()}).run().found.items()} if coming else {}
    held = ids_in(pathlib.Path(o.hold)) if o.hold else set()
    single = {(m.group(1), int(m.group(2))) for x in held - here - set(found) if (m := re.fullmatch(r'(.+)-(\d+)', x))}
    held -= {f'{i}-{n}' for i, n in single}
    twice = {i: fs for i, fs in found.items() if len(fs) > 1 and i not in out | held}
    if twice:
        sys.exit('In more than one folder of the source; import only the right one: ' + '; '.join(f'{i} ({", ".join(fs)})' for i, fs in sorted(twice.items())))
    aside(held, single, o.held)
    gone = settle(out | held, new, single)
    if gone:
        print('Taken out: ' + ', '.join(gone))
    out |= held

    def fewer(body):
        for i, n in sorted(single):
            body = blank(body, i, n)
        return body
    own = {s: [i for i, fs in found.items() if f.parent.name in fs] for s, f in at.items()}
    for p in sorted(folder.glob('*.js')):
        body = p.read_text(encoding='utf-8').split(HEAD, 1)[1].rsplit(TAIL, 1)[0]
        newer = {new.get(i, i) for school, x in own.items() if school != p.stem for i in x}      # what comes in replaces what is here
        if keep_module(p.stem, fewer(body), out | newer, new, known):
            wrote.append(p.stem)
    for f, body in coming.items():
        name = school_name(f.parent.name, given)
        if keep_module(name, fewer(body), out, new, known):
            wrote.append(name)
    print('Written: ' + (', '.join(dict.fromkeys(wrote)) or 'nothing new'))

    info = Loom(pages=1).run().info
    still = sorted((out | {k for k, v in new.items() if k != v}) & set(info))
    if still:
        sys.exit('Left out or renamed, and still entered by the code in a way this script does not see; mend the source: ' + ', '.join(still))
    data = read() if (ROOT / 'carpets.json').exists() else {'carpets': []}
    have = {c['id']: c for c in data['carpets']}
    types, say = {t['id'] for t in load(ROOT / 'types.json', {'types': []})['types']}, load(ROOT / 'metadata/words.json', {})['after']
    wrong = [f'{i}: there is no type {d["type"]}' for i, d in info.items() if types and d.get('type') and d['type'] not in types]
    for i, d in info.items():
        like = d.get('like')
        if like is not None and (not isinstance(like, list) or len(like) != len(d['tone'])):
            wrong.append(f'{i}: `like` wants one entry for each variant')
        wrong += [f'{i}: {u!r} is not the address of a page' for u in like or [] if u is not None and (not re.match(r'https?://\S+$', str(u)) or build.is_picture(u) or build.is_data(u))]
    if wrong:
        sys.exit('Mend this in the source and import again; carpets.json is as it was:\n  ' + '\n  '.join(wrong))
    box = load(pathlib.Path(o.held), {}) if o.held else {}
    back = {i: x for i, x in box.items() if i in info and set(v['n'] for v in x['carpet']['variants']) & {n for n, t in enumerate(info[i]['tone'], 1) if t}}
    for id, d in info.items():
        c = have.get(id)
        if not c:
            c = back[id]['carpet'] if id in back else {'id': id, 'name': {'en': d['en'], 'fa': d['fa']}, 'school': d['school'], 'type_id': None, 'place': {'en': d['from'], 'fa': PLACE.get(d['from'], '')},
                 'type': None, 'structure': None, 'motifs': [], 'period': None, 'about': None, 'sources': [], 'confidence': None,
                 'variants': [{'n': n + 1, 'tone': {'en': t, 'fa': ''}, 'differs': None} for n, t in enumerate(d['tone']) if t]}
            data['carpets'].append(c)
        c['school'] = d['school']
        old = {v['n']: v for v in back[id]['carpet']['variants']} if id in back else {}
        for n, t in enumerate(d['tone'], 1):
            if t and n not in {v['n'] for v in c['variants']}:
                c['variants'].append(old.get(n) or {'n': n, 'tone': {'en': t, 'fa': ''}, 'differs': None})
        c['variants'] = sorted((v for v in c['variants'] if d['tone'][v['n'] - 1]), key=lambda v: v['n'])
        for x in c['variants']:
            dyes = d['dyes'][x['n'] - 1]
            if d.get('like'):
                u = d['like'][x['n'] - 1]
                x['after'] = {**say['follows' if u else 'own'], 'url': u}
            x['pile'] = (dyes.get('f') or dyes['d']).upper()
            x['palette'] = [{'role': r, 'hex': dyes[k].upper()} for k, r in ROLE.items() if dyes.get(k)]
    write(data)

    links = load(LINKS, {})
    if back:
        links = {**{i: x['type'] for i, x in back.items() if x.get('type')}, **links}
        LINKS.write_text(line_up(dict(sorted(links.items()))) + '\n', encoding='utf-8')
        p = ROOT / 'src/compose.js'
        plans = p.read_text(encoding='utf-8')
        for i, x in back.items():
            if x.get('plan') and f"  '{i}': " not in plans:
                plans = re.sub(r'\n+\};\nexport function plan', lambda m: f"\n  '{i}': {x['plan']}," + m.group(0), plans)
        p.write_text(plans, encoding='utf-8')
        pathlib.Path(o.held).write_text(line_up({i: x for i, x in box.items() if i not in back}) + '\n', encoding='utf-8')
        print('Taken in again: ' + ', '.join(back))
    told = {i: d['type'] for i, d in info.items() if d.get('type')}
    for i, t in told.items():
        if links.get(i) not in (None, t):
            print(f'{i}: the code says type {t}, the link said {links[i]}; the code is followed')
    if any(links.get(i) != t for i, t in told.items()):
        LINKS.write_text(line_up(dict(sorted({**links, **told}.items()))) + '\n', encoding='utf-8')

    build.build()
    bare = [c['id'] for c in data['carpets'] if not (c['about'] and c['type'] and c['structure'] and all(x['differs'] for x in c['variants']))]
    lost = [i for i in have if i not in info]
    print(f'{len(info)} designs in {len({d["school"] for d in info.values()})} schools')
    if lost:
        print('In carpets.json but not in the code: ' + ', '.join(lost))
    print('Without metadata: ' + (', '.join(bare) if bare else 'none'))


if __name__ == '__main__':
    main()
