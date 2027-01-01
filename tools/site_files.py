"""The web site, for `build.py --site DIR`: the page with everything it needs, and what search engines want.

The folder can be served from any address: every link in it is relative. Only the sitemap, the canonical address and the
sharing picture name the public address, because they must, and 404.html its path, since it is shown at any depth. The full pictures
stay in the repository and are fetched from there.
"""
import shutil, sys

from build import CODE, HOME, LARGE, ROOT, SITE_LIMIT, front

COPY = ['page', 'src', 'examples', 'palettes', 'images/wall', 'images/small']
FILES = ['textures.html', 'carpets.json', 'types.json', 'glossary.json', 'carpets.csv', 'types.csv', 'LICENSE', '.nojekyll']
MARK = 'page/data/index.js'

LOST = '''<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>اینجا فرشی نیست · Nothing lies here</title>
<link rel="icon" href="{home}page/icon.png">
<link rel="stylesheet" href="{home}page/style.css">
</head>
<body class="app">
<main><section class="band top gh" style="--pile:{pile};--fs:8vw"><div class="pc still" data-id="{id}" data-school="{school}" data-v="{v}"></div>
<h1>اینجا فرشی نیست</h1><p>چنین صفحه‌ای نداریم. <a class="u" href="{home}">برگشت به {fa}</a></p>
<p lang="en" dir="ltr">There is no page at this address. <a class="u" href="{home}?lang=en">Back to {en}</a></p></section></main>
<script type="module" src="{home}page/lost.js"></script>
</body>
</html>
'''


def write_site(b, site):
    site = site.resolve()
    if site == ROOT or ROOT in site.parents or site in ROOT.parents:
        sys.exit('The site wants a folder of its own, outside the repository.')
    if site.exists() and any(p.name not in ('.git', '.DS_Store') for p in site.iterdir()) and not any((site / m).exists() for m in (MARK, 'carpets.json')):
        sys.exit(f'{site} holds something else; give an empty folder or one this script made.')
    made = set()

    def put(name, text):
        p = site / name
        made.add(p)
        if not p.exists() or p.read_bytes() != text.encode():
            p.parent.mkdir(parents=True, exist_ok=True)
            p.write_bytes(text.encode())

    def copy(source, name):
        p = site / name
        made.add(p)
        p.parent.mkdir(parents=True, exist_ok=True)
        if not p.exists() or p.stat().st_size != source.stat().st_size or p.stat().st_mtime < source.stat().st_mtime:
            shutil.copy2(source, p)

    for name in FILES:
        copy(ROOT / name, name)
    for d in COPY:
        for p in sorted((ROOT / d).rglob('*')):
            if p.is_file() and p.name != '.DS_Store':
                copy(p, p.relative_to(ROOT).as_posix())
    first = b.page['first']['gallery']
    rug, one = next((c, v) for c in b.carpets for v in c['variants'] if f'{c["id"]}-{v["n"]}' == first)
    put('index.html', front(b, LARGE))
    put('404.html', LOST.format(home='/' + HOME.split('/', 3)[3], pile=one['pile'], id=rug['id'], school=rug['school'], v=one['n'] - 1, **b.name_of_site))
    put('robots.txt', f'User-agent: *\nAllow: /\nSitemap: {HOME}sitemap.xml\n')
    put('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + ''.join(f'<url><loc>{HOME}{u}</loc></url>\n' for u in ('', 'examples/one-carpet.html', 'examples/background.html')) + '</urlset>\n')

    gone = 0
    for p in sorted(site.rglob('*'), reverse=True):
        if '.git' in p.relative_to(site).parts[:1]:
            continue
        if p.is_file() and p not in made:
            p.unlink()
            gone += 1
        elif p.is_dir() and not any(p.iterdir()):
            p.rmdir()
    size = sum(p.stat().st_size for p in made)
    print(f'{site}: {len(made)} files, {size / 1e6:.0f} MB' + (f'; {gone} old files removed' if gone else ''))
    if size > SITE_LIMIT:
        sys.exit(f'The site is larger than {SITE_LIMIT / 1e6:.0f} MB: lower the quality of the pictures in images/wall/ (tools/draw.py).')
