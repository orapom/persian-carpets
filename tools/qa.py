#!/usr/bin/env python3
"""Look for weak or broken pictures among the finished carpets.

    python3 tools/qa.py                    all large pictures, several at a time
    python3 tools/qa.py qom-silk shiraz-2  only these designs or carpets

Every large picture must open, have the exact size (its own, if the carpet has a ratio) and carry no hidden metadata; the small one must show the same carpet.
Flagged are empty blocks (80 pixels wide, deviation of the light under 1.2), empty rows and columns (under 1.5), pictures that are
almost black or washed out, and two carpets that look nearly the same (a difference hash of 256 bits).
A plain ground can belong to a type. Look at what is flagged; if it is right, name the carpet in metadata/plain-grounds.txt,
one to a line, with the reason after a #. That silences the empty blocks, rows and columns of this carpet and nothing else.
If the reason begins with “dark:”, a carpet that is dark on purpose is let through as well.
check.py runs all this too.
"""
import os, re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from draw import FULL, ROOT, SMALL, names, read

BLOCK, FLAT_BLOCK, FLAT_LINE = 80, 1.2, 1.5
EDGE = 64                                # the overcast edge is one plain cord; rows and columns are read inside it
EYE = (90, 60)
DARK, PALE, FAINT = 30, 226, 9           # mean light under or over this, or a deviation of the whole under FAINT
SAME, DOUBLE = 4.0, 14                   # mean difference of large and small; bits by which two carpets must differ


def spread(im, size):
    """The deviation of the light inside each cell when the picture is divided into size[0] × size[1] cells."""
    from PIL import Image
    box = lambda x: list(x.convert('F').resize(size, Image.BOX).get_flattened_data() if hasattr(x, 'get_flattened_data') else x.convert('F').resize(size, Image.BOX).getdata())
    high, low = im.point([v * v >> 8 for v in range(256)]), im.point([v * v & 255 for v in range(256)])      # the square in two bytes
    return [max(0, 256 * h + l - m * m) ** .5 for m, h, l in zip(box(im), box(high), box(low))]


def on_grey(im):
    """The picture on a middle grey, where it is clear around the fringes of a carpet."""
    from PIL import Image
    if im.mode != 'RGBA':
        return im.convert('RGB')
    ground = Image.new('RGB', im.size, '#808080')
    ground.paste(im, mask=im.getchannel('A'))
    return ground


def look(job):
    """One carpet → its name, what is wrong, what is flagged as plain, and its hash."""
    from PIL import Image, ImageChops, ImageStat
    k, large, small, ratio = job
    h = round(FULL[0] / ratio / 2) * 2 if ratio else FULL[1]
    whole, part = (FULL[0], h), (SMALL[0], round(SMALL[0] * h / FULL[0]))
    bad, plain, bits = [], [], None
    try:
        with Image.open(ROOT / large) as im, Image.open(ROOT / small) as sm:
            for path, x, size in ((large, im, whole), (small, sm, part)):
                if x.size != size or x.format != 'WEBP':
                    bad.append(f'{path} is {x.format} {x.size}, not {size}')
                if {'exif', 'xmp', 'icc_profile'} & set(x.info):
                    bad.append(f'{path} carries hidden metadata')
            full, half = (on_grey(x) for x in (im, sm))
    except (OSError, SyntaxError) as e:
        return k, [f'{k} does not open: {e}'], [], None
    if bad:
        return k, bad, [], None
    d = sum(ImageStat.Stat(ImageChops.difference(full.resize(EYE, Image.BOX), half.resize(EYE, Image.BOX))).mean) / 3      # from afar: single knots differ
    if d > SAME:
        bad.append(f'{k}: the small picture shows something else (difference {d:.1f})')
    g = full.convert('L')
    st = ImageStat.Stat(g)
    if st.mean[0] < DARK or st.mean[0] > PALE or st.stddev[0] < FAINT:
        bad.append(f'{k}: {"almost black" if st.mean[0] < DARK else "washed out"} (light {st.mean[0]:.0f}, deviation {st.stddev[0]:.0f})')
    w, h = whole
    n = sum(x < FLAT_BLOCK for x in spread(g, (w // BLOCK, h // BLOCK)))
    if n:
        plain.append(f'{n} empty blocks')
    for what, size in (('rows', (1, h)), ('columns', (w, 1))):
        n = sum(x < FLAT_LINE for x in spread(g, size)[EDGE:-EDGE])
        if n:
            plain.append(f'{n} empty {what}')
    t = list(half.convert('L').resize((17, 16), Image.LANCZOS).tobytes())
    bits = sum((t[y * 17 + x] > t[y * 17 + x + 1]) << (y * 16 + x) for y in range(16) for x in range(16))
    return k, bad, plain, (bits, half.resize((12, 8), Image.BOX).tobytes())


def run(only=()):
    """→ (problems, carpets with a plain ground that is allowed, number looked at)"""
    p = ROOT / 'metadata/plain-grounds.txt'
    lines = p.read_text(encoding='utf-8').splitlines() if p.exists() else []
    allowed, dark = {x.split('#')[0].strip() for x in lines}, {x.split('#')[0].strip() for x in lines if re.search(r'#\s*dark:', x)} - {''}
    jobs = [(f'{c["id"]}-{v["n"]}', *names(c['id'], v['n']), v.get('ratio')) for c in read()['carpets'] for v in c['variants'] if not only or c['id'] in only or f'{c["id"]}-{v["n"]}' in only]
    bad, fine, seen = [], [], []
    with ProcessPoolExecutor(max(2, min(8, (os.cpu_count() or 4) - 2))) as pool:
        for k, b, plain, h in pool.map(look, jobs, chunksize=4):
            bad += [x for x in b if not (k in dark and 'almost black' in x)]
            if plain:
                fine.append(k) if k in allowed else bad.append(f'{k}: ' + ', '.join(plain))
            if h:
                seen.append((k, *h))
    for n, (a, x, p) in enumerate(seen):
        for b, y, q in seen[n + 1:]:
            if (x ^ y).bit_count() < DOUBLE and sum(abs(s - t) for s, t in zip(p, q)) / len(p) < 20:
                bad.append(f'{a} is nearly the same as {b}')
    return bad, fine, len(jobs)


if __name__ == '__main__':
    bad, fine, n = run(set(sys.argv[1:]))
    print('\n'.join('  ' + x for x in bad))
    print(f'{n} carpets looked at, {len(bad)} to look into, {len(fine)} with a plain ground that is allowed')
    sys.exit(1 if bad else 0)
