"""Near pictures of the carpets whose drawing has a border on its right side only: a near piece of the drawing would be bare
on the left, so theirs is cut from the middle of the finished picture. The list is MIDDLE in page/page.js, and the page weaves
the same part itself (`middle` in page/draw.js). Run it after tools/draw.py:  python3 tools/cut.py [carpet ...]
"""
import re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SIZE = 1578, 842
# the same numbers as PART in page/page.js: middle of the piece and its width, as parts of the whole; the others are taken from the very middle, half as wide
AT = {'khotan-2': (.7, .5, .4), 'khotan-5': (.3, .5, .4), 'salor-3': (.735, .5, .38), 'salor-2': (.5, .367, .5), 'mihrab-5': (.27, .4, .48), 'kordi-sofreh-5': (.27, .45, .42), 'ferdows-arab-4': (.5, .495, .74), 'lion-gabbeh-3': (.51, .55, .56)}


def cut(k):
    im = Image.open(ROOT / 'images' / k.rsplit('-', 1)[0] / f'{k}.webp').convert('RGB')
    x, y, part = AT.get(k, (.5, .5, .5))
    w = im.width * part
    h = w * SIZE[1] / SIZE[0]
    x, y = im.width * x - w / 2, im.height * y - h / 2
    im.resize(SIZE, Image.LANCZOS, (x, y, x + w, y + h)).save(ROOT / 'images/wall' / f'{k}.webp', quality=74, method=5)


if __name__ == '__main__':
    named = re.search(r"MIDDLE=new Set\('([^']+)'", (ROOT / 'page/page.js').read_text())[1].split()
    with ProcessPoolExecutor(6) as pool:
        list(pool.map(cut, sys.argv[1:] or named))
