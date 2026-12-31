#!/usr/bin/env python3
"""Draw the carpets in headless Chrome and keep them as WebP.

    python3 tools/draw.py --all                     draw every picture that is missing, those of the page (images/wall) as well
    python3 tools/draw.py --id kashan-medallion     one design (repeatable; add -2 for its second variant)
    python3 tools/draw.py --id qom-silk-1 --size 7680x5120 --png     one lossless picture of any size, into out/

Needs Python 3.9+, Pillow and Google Chrome (or Chromium; set CHROME to its path if it is not found).
Nothing is fetched from the network: this script serves the repository to Chrome on 127.0.0.1, every page
asks for one carpet after another, draws it and hands the bare pixels back.
"""
import argparse, io, json, os, pathlib, queue, shutil, subprocess, sys, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / 'carpets.json'
FULL, SMALL = (3840, 2560), (720, 480)
WALL = ((789, 421), (563, 421), (563, 421), (789, 421)), 1.5     # the frames of the page's gallery in CSS pixels, again from the first after the fourth, and how much finer
WALL_QUALITY, WALL_TARGET = (70, 60, 50, 42), 170_000
QUALITY, SMALL_QUALITY = (82, 74, 66, 60), 86     # the first that brings a carpet under TARGET bytes, else the last
TARGET = 2_050_000
LEAST_FREE = 2 * 1024 ** 3        # stop when the disk has less than this left
RELOAD_AFTER = 16                 # a fresh page after so many carpets keeps memory low

PAGE = '''<!doctype html><meta charset="utf-8"><title>loom</title><script type="module">
const send = (to, body) => fetch(to, { method: 'POST', body });
try {
  const loom = await import('/src/loom.js'), { plan } = await import('/src/compose.js'), all = {}, info = {}, found = {};
  const wall = async j => { const it = await (await import('/page/draw.js')).start({ ...j, school: info[j.id].school }); let r; while (!(r = it.next()).done); return r.value; };
  for (const s of await (await fetch('/schools')).json())
    for (const [id, d] of Object.entries((await import(`/src/designs/${s}.js`)).default)) {
      all[id] = d;
      (found[id] ??= []).push(s);
      info[id] = { school: s, fa: d.fa, en: d.en, from: d.from, tone: d.tone, dyes: d.dyes, type: d.type, like: d.like };
    }
  await send('/info', JSON.stringify({ info, found }));
  for (;;) {
    const r = await fetch('/next');
    if (r.status == 204) break;
    if (r.status == 205) { location.reload(); break; }
    const j = await r.json();
    try {
      const t = performance.now(), c = j.wall ? await wall(j) : loom.now(all[j.id], { ...plan(j.id, info[j.id].school, j.v), ...j });
      const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height);
      await send(`/done?${j.key}&${Math.round(performance.now() - t)}`, d.data);
    } catch (e) { await send(`/fail?${j.key}`, String(e.stack || e)); }
  }
} catch (e) { await send('/broken', String(e.stack || e)); }
</script>'''


def find_chrome():
    names = [os.environ.get('CHROME'), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
             '/Applications/Chromium.app/Contents/MacOS/Chromium', 'google-chrome', 'google-chrome-stable', 'chromium',
             'chromium-browser', r'C:\Program Files\Google\Chrome\Application\chrome.exe']
    for n in names:
        if n and (os.path.exists(n) or shutil.which(n)):
            return n
    sys.exit('Chrome was not found. Set CHROME to its path.')


class Loom:
    """A small server and up to four Chrome pages. jobs: dicts with id, v, width, height; keep(job, rgba, ms) takes the picture.
    Afterwards `info` holds what every design says of itself, and `found` the schools it stands in. modules: school → code, read instead of src/designs."""

    def __init__(self, jobs=(), keep=None, pages=3, modules=None):
        self.modules, self.found = modules, {}
        self.jobs, self.keep, self.total = queue.Queue(), keep, len(jobs)
        self.open, self.failed, self.info, self.error = {}, [], None, None
        self.count, self.lock, self.stop = 0, threading.Lock(), None
        self.served = {}
        for n, j in enumerate(jobs):
            self.jobs.put({**j, 'key': str(n)})
        self.pages = max(1, min(4, pages, max(1, len(jobs))))

    def run(self):
        loom = self

        class Answer(BaseHTTPRequestHandler):
            protocol_version = 'HTTP/1.1'

            def log_message(self, *a):
                pass

            def say(self, code, body=b'', kind='text/plain'):
                self.send_response(code)
                self.send_header('Content-Type', kind)
                self.send_header('Content-Length', str(len(body)))
                self.send_header('Cache-Control', 'no-store')
                self.end_headers()
                try:
                    self.wfile.write(body)
                except (BrokenPipeError, ConnectionResetError):
                    pass            # the page was closed

            def do_GET(self):
                path, _, who = self.path.partition('?')
                if path == '/':
                    return self.say(200, PAGE.encode(), 'text/html; charset=utf-8')
                if path == '/schools':
                    return self.say(200, json.dumps(sorted(loom.modules if loom.modules is not None else (p.stem for p in (ROOT / 'src/designs').glob('*.js')))).encode(), 'application/json')
                if path == '/next':
                    n = loom.served[self.client_port()] = loom.served.get(self.client_port(), 0) + 1
                    if n > RELOAD_AFTER:
                        loom.served[self.client_port()] = 0
                        return self.say(205)
                    if loom.stop:
                        return self.say(204)
                    try:
                        j = loom.jobs.get_nowait()
                    except queue.Empty:
                        return self.say(204)
                    loom.open[j['key']] = j
                    return self.say(200, json.dumps(j).encode(), 'application/json')
                if loom.modules is not None and path.startswith('/src/designs/'):
                    return self.say(200, loom.modules[path[13:-3]].encode(), 'text/javascript; charset=utf-8')
                f = (ROOT / path.lstrip('/')).resolve()
                if (ROOT / 'src' in f.parents or ROOT / 'page' in f.parents) and f.suffix == '.js' and f.exists():
                    return self.say(200, f.read_bytes(), 'text/javascript; charset=utf-8')
                self.say(404)

            def client_port(self):
                return self.headers.get('User-Agent', '').rsplit('page/', 1)[-1]

            def do_POST(self):
                body = self.rfile.read(int(self.headers['Content-Length'] or 0))
                path, _, q = self.path.partition('?')
                if path == '/info':
                    x = json.loads(body)
                    loom.found, loom.info = x['found'], x['info']
                elif path == '/broken':
                    loom.error = body.decode()
                elif path == '/fail':
                    j = loom.open.pop(q)
                    loom.failed.append((j, body.decode()))
                    print(f"  {j['id']}-{j['v'] + 1} failed: {body.decode()[:300]}", flush=True)
                elif path == '/done':
                    key, ms = q.split('&')
                    j = loom.open[key]
                    try:
                        loom.keep(j, body, int(ms))
                    except OSError as e:
                        loom.stop = f'could not write: {e}'
                    del loom.open[key]
                    with loom.lock:
                        loom.count += 1
                    if shutil.disk_usage(ROOT).free < LEAST_FREE:
                        loom.stop = 'less than 2 GB is free on the disk'
                self.say(200)

        server = ThreadingHTTPServer(('127.0.0.1', 0), Answer)
        server.daemon_threads = True
        threading.Thread(target=server.serve_forever, daemon=True).start()
        chrome, port, alive = find_chrome(), server.server_address[1], []

        def launch(n):
            home = ROOT / '.cache' / f'chrome-{n}'
            home.mkdir(parents=True, exist_ok=True)
            cmd = [chrome, '--headless=new', f'--user-data-dir={home}', f'--user-agent=page/{n}', '--no-first-run', '--mute-audio',
                   '--no-default-browser-check', '--disable-extensions', '--disable-background-networking', '--disable-sync',
                   '--disable-component-update', '--disk-cache-size=1', '--remote-debugging-port=0', '--window-size=400,300', f'http://127.0.0.1:{port}/']
            if shutil.which('nice'):
                cmd = ['nice', '-n', '10'] + cmd     # the computer stays usable
            return subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

        try:
            alive = [launch(n + 1) for n in range(self.pages)]
            begun = time.time()
            while True:
                time.sleep(.2)
                if self.error:
                    raise SystemExit('The designs could not be loaded:\n' + self.error)
                if self.info is None and time.time() - begun > 90:
                    raise SystemExit('Chrome did not answer within 90 seconds.')
                if self.info is not None and not self.open and (self.stop or self.count + len(self.failed) >= self.total):
                    break
                for n, p in enumerate(alive):
                    if p.poll() is not None and not self.stop:   # a page that died is opened again
                        if time.time() - begun < 5:
                            raise SystemExit('Chrome closed at once.')
                        alive[n] = launch(n + 1)
        finally:
            for p in alive:
                p.terminate()
            for p in alive:
                try:
                    p.wait(10)
                except subprocess.TimeoutExpired:
                    p.kill()
            server.shutdown()
        return self


def fitting(im):
    """The best quality that keeps the whole near TARGET, judged by a band across the carpet, a sixth of it."""
    w, h = im.size
    band = im.crop((0, h // 3, w, h // 3 + h // 6))
    for q in QUALITY:
        b = io.BytesIO()
        band.save(b, 'WEBP', quality=q, method=4)
        if b.tell() * 6 <= TARGET:
            break
    return q


def read():
    return json.loads(DATA.read_text(encoding='utf-8'))


def line_up(x, deep=0):
    """JSON with short things on one line, so that the file stays small and its differences readable."""
    flat = json.dumps(x, ensure_ascii=False)
    if len(flat) <= 170 or not isinstance(x, (dict, list)):
        return flat
    pad = ' ' * (deep + 1)
    if isinstance(x, dict):
        rows = [f'{pad}{json.dumps(k, ensure_ascii=False)}: {line_up(v, deep + 1)}' for k, v in x.items()]
        return '{\n' + ',\n'.join(rows) + '\n' + ' ' * deep + '}'
    return '[\n' + ',\n'.join(pad + line_up(v, deep + 1) for v in x) + '\n' + ' ' * deep + ']'


def write(data):
    t = DATA.with_suffix('.tmp')
    t.write_text(line_up(data) + '\n', encoding='utf-8')
    t.replace(DATA)


def names(id, n):
    return f'images/{id}/{id}-{n}.webp', f'images/small/{id}-{n}.webp'


def on_wall(id, n):
    """The ready picture of the page's gallery: a piece of the same drawing without its border, as page/draw.js weaves it."""
    return f'images/wall/{id}-{n}.webp'


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument('--all', action='store_true', help='every picture that is missing')
    a.add_argument('--id', action='append', default=[], help='a design, or a variant as in qom-silk-1')
    a.add_argument('--size', help='WIDTHxHEIGHT in pixels, or the width alone; pictures of another size go to out/')
    a.add_argument('--png', action='store_true', help='lossless, into out/')
    a.add_argument('--units', type=float, help='length of the longer side in units (1100); less comes nearer')
    a.add_argument('--knot', type=int, help='pixels to a knot')
    a.add_argument('--force', action='store_true', help='draw again what is there')
    a.add_argument('--pages', type=int, default=3, help='Chrome pages at a time, 1 to 4')
    a.add_argument('--quality', type=int, help='WebP quality; left out, the best that keeps a carpet near 2 MB')
    o = a.parse_args()
    if not o.all and not o.id:
        a.error('say --all or --id')
    try:
        from PIL import Image
    except ImportError:
        sys.exit('Pillow is missing: python3 -m pip install Pillow')

    data = read()
    size = tuple(int(x) for x in (o.size.lower() + ('' if 'x' in o.size.lower() else 'x0')).split('x')) if o.size else FULL
    ratio = {(c['id'], v['n'] - 1): v['ratio'] for c in data['carpets'] for v in c['variants'] if v.get('ratio')}
    # a carpet drawn after a real one has the proportions of that one
    high = lambda id, v: round(size[0] / ratio[id, v] / 2) * 2 if (id, v) in ratio else size[1] or size[0] * 2 // 3
    aside = o.png or size != FULL or bool(o.units) or bool(o.knot)
    known = {c['id']: c for c in data['carpets']}
    want = []
    for id, c in known.items():
        for v in (x['n'] - 1 for x in c['variants']):         # a design holds one variant or many; each keeps its number
            if o.all or id in o.id or f'{id}-{v + 1}' in o.id:
                want.append((id, v))
    for x in o.id:
        if not any(x in (id, f'{id}-{v + 1}') for id, v in want):
            sys.exit(f'No design or variant is called {x}.')
    jobs = []
    for id, v in want:
        full, small = (ROOT / p for p in names(id, v + 1))
        if aside or o.force or not (full.exists() and small.exists()):
            jobs.append({'id': id, 'v': v, 'width': size[0], 'height': high(id, v),
                         **({'units': o.units} if o.units else {}), **({'knot': o.knot} if o.knot else {})})
        if not aside and (o.force or not (ROOT / on_wall(id, v + 1)).exists()):
            (w, h), d = WALL[0][v % 4], WALL[1]
            jobs.append({'id': id, 'v': v, 'wall': 1, 'w': w, 'h': h, 'd': d, 'width': int(w * d + .5), 'height': int(h * d + .5)})         # halves go up, as in the page
    if not jobs:
        print('Nothing is missing.')
    begun, lock = time.time(), threading.Lock()

    def keep(j, raw, ms):
        im = Image.frombuffer('RGBA', (j['width'], j['height']), raw, 'raw', 'RGBA', 0, 1)
        if im.getextrema()[3][0] == 255:       # a carpet with fringes keeps its clear surroundings
            im = im.convert('RGB')
        id, n = j['id'], j['v'] + 1
        if j.get('wall'):
            p = ROOT / on_wall(id, n)
            p.parent.mkdir(parents=True, exist_ok=True)
            for q in WALL_QUALITY:
                b = io.BytesIO()
                im.save(b, 'WEBP', quality=q, method=5)
                if b.tell() <= WALL_TARGET:
                    break
            t = p.with_suffix('.part')
            t.write_bytes(b.getvalue())
            t.replace(p)
        elif aside:
            p = ROOT / 'out' / f"{id}-{n}-{size[0]}x{j['height']}.{'png' if o.png else 'webp'}"
            p.parent.mkdir(exist_ok=True)
            im.save(p) if o.png else im.save(p, quality=o.quality or 90, method=4)
        else:
            p, s = (ROOT / x for x in names(id, n))
            p.parent.mkdir(parents=True, exist_ok=True)
            s.parent.mkdir(parents=True, exist_ok=True)
            half = im.resize((SMALL[0], round(SMALL[0] * im.height / im.width)), Image.LANCZOS)
            t = p.with_suffix('.part')
            im.save(t, 'WEBP', quality=o.quality or fitting(im), method=4)
            u = s.with_suffix('.part')
            half.save(u, 'WEBP', quality=SMALL_QUALITY, method=6)
            u.replace(s)
            t.replace(p)
        with lock:
            print(f'  {loom.count + 1}/{len(jobs)}  {id}-{n}  {p.stat().st_size / 1e6:.2f} MB  drawn in {ms / 1000:.1f} s', flush=True)

    loom = Loom(jobs, keep, o.pages)
    if jobs:
        loom.run()
    if not aside:
        # sizes are read from the files, so the data always tells what is there
        data = read()               # it may have been edited while the carpets were drawn
        for c in data['carpets']:
            for x in c['variants']:
                full, small = names(c['id'], x['n'])
                if (ROOT / full).exists():
                    with Image.open(ROOT / full) as im:
                        x.update(image=full, small=small, width=im.width, height=im.height, bytes=(ROOT / full).stat().st_size)
                    x.setdefault('made', time.strftime('%Y-%m-%dT%H:%MZ', time.gmtime()))      # the newest lie at the top of the list
        write(data)
        import build
        build.build()
    if jobs:
        print(f'{loom.count} drawn, {len(loom.failed)} failed, {time.time() - begun:.0f} s')
    if loom.stop:
        sys.exit('Stopped: ' + loom.stop)
    sys.exit(1 if loom.failed else 0)


if __name__ == '__main__':
    main()
