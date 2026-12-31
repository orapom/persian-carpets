#!/usr/bin/env python3
"""The pictures that stand for the page elsewhere, all taken from the page's own head or from a carpet:

    python3 tools/head.py

    images/readme/head.webp   the wide picture at the top of README.md
    page/share.jpg            what a link to the page shows in a message
    page/icon.png             the small icon: the heart of a carpet

Run it again after the name (metadata/name.json) or the first carpet of the page (metadata/page.json) has changed.
Chrome opens index.html in a frame; the load of that frame is held back until the carpet is woven, then the picture is taken.
"""
import pathlib, subprocess, sys, tempfile, threading, time
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

from PIL import Image

from draw import ROOT, find_chrome

PATIENCE = 9                                            # seconds for the workers to weave
ICON = 'isfahan-seirafian-1'
FRAME = '''<!doctype html><meta charset="utf-8"><style>*{margin:0;border:0}body{overflow:hidden}iframe{display:block;width:96vw;height:%(tall)spx}</style>
<iframe src="/index.html?lang=%(lang)s"></iframe><img src="/wait" width="1" height="1" style="position:absolute;opacity:0"><script>
const f = document.querySelector('iframe');
f.onload = () => {
  const d = f.contentDocument, name = %(name)s, s = d.createElement('style');
  s.textContent = '#head,.crumb,#dlg,#foot{display:none!important}.hall{min-height:%(tall)spx!important;padding-bottom:%(foot)spx!important}.hall h1{white-space:nowrap;max-width:none!important}.hall p{max-width:none!important;font-size:%(small)spx!important;margin-top:6px!important}.pc canvas{animation:none!important}';
  d.head.append(s);
  d.querySelector('.hall h1').textContent = name.fa;
  const p = d.querySelector('.hall p');
  p.textContent = name.en;
  p.lang = 'en';
  p.style.fontWeight = 800;
  f.style.width = '100vw';                             // the page draws its head anew when it grows wider
};
</script>'''


class Answer(SimpleHTTPRequestHandler):
    page = ''

    def log_message(self, *a):
        pass

    def do_GET(self):
        if self.path == '/wait':
            time.sleep(PATIENCE)
            return self.send_error(404)
        if self.path == '/frame':
            body = Answer.page.encode()
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(body)))
            self.end_headers()
            return self.wfile.write(body)
        super().do_GET()


def take(port, w, h, scale, small, foot):
    Answer.page = FRAME % {'lang': 'fa', 'name': (ROOT / 'metadata/name.json').read_text(encoding='utf-8'), 'small': small, 'foot': foot, 'tall': h}
    with tempfile.TemporaryDirectory() as t:
        out = pathlib.Path(t) / 'head.png'
        subprocess.run([find_chrome(), '--headless=new', f'--user-data-dir={t}/profile', '--no-first-run', '--hide-scrollbars', '--disable-extensions', '--force-prefers-reduced-motion', f'--window-size={w},{h}',
                        f'--force-device-scale-factor={scale}', f'--screenshot={out}', f'http://127.0.0.1:{port}/frame'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=90)
        if not out.exists():
            sys.exit('Chrome took no picture.')
        return Image.open(out).convert('RGB').copy()


def main():
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Answer, directory=str(ROOT)))
    server.daemon_threads = True
    threading.Thread(target=server.serve_forever, daemon=True).start()
    (ROOT / 'images/readme').mkdir(parents=True, exist_ok=True)
    take(server.server_port, 1360, 480, 2, 40, 58).save(ROOT / 'images/readme/head.webp', quality=78, method=6)
    take(server.server_port, 1200, 630, 1, 40, 80).save(ROOT / 'page/share.jpg', quality=84, optimize=True)
    server.shutdown()
    with Image.open(ROOT / 'images' / ICON.rsplit('-', 1)[0] / f'{ICON}.webp') as im:
        x, y = im.width // 2, im.height // 2
        im.convert('RGB').crop((x - 130, y - 130, x + 130, y + 130)).resize((180, 180), Image.LANCZOS).save(ROOT / 'page/icon.png', optimize=True)
    for p in ('images/readme/head.webp', 'page/share.jpg', 'page/icon.png'):
        print(p, f'{(ROOT / p).stat().st_size / 1e3:.0f} KB')


if __name__ == '__main__':
    main()
