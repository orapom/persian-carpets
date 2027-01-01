/* What the page draws: a piece of a carpet that runs on beyond its edges, without a border. The whole carpets, with their
   borders, are made by src/loom.js and src/compose.js; here the same designs and the same knots fill a part of a page.
   It runs in worker.js, or in the page itself where a browser has no such workers. tools/draw.py makes images/wall/ with it.

   job: { id, school, v    the design and its variant
          w, h             size in CSS pixels
          s                CSS pixels to one unit of the drawing
          d                device pixels to one CSS pixel
          o                where the design is set out from: cx, cy, W, L, R, seed, e
          entire           1 for the whole carpet with its border; w to h is 3 to 2 (2 to 3 for one that stands), or what the real carpet has that it follows
          view             [x, y, w, h] in pixels: only this part of the whole carpet, f times larger than the sheet it is laid over and without a pile;
                           room: the most pixels a sheet may have on the way there. If it needs a larger one, it fails
          wool             1 for a sheet much larger than any screen: with every strand, as from near
          keep             1 for a picture to keep
          skin             another surface than the carpet's own wool: ui, none, or site: the plain cloth of all carpets that have none of their own
          ground           what is laid under a carpet with fringes, for a kind of picture that cannot be clear
          wall             1 for a frame of the gallery: s and o follow from its size
          stops            for the head of a page: where the carpet goes dark and out of focus, so that words can stand on it } */
import { carpet, cnv, ctx, hex, room, weave, zoom } from '../src/loom.js';
import { plan } from '../src/compose.js';
import { near } from './near.js';

const schools = {};
const design = async (id, school) => (await (schools[school] ??= import(`../src/designs/${school}.js`))).default[id];

/* under the words the carpet is soft and dark; towards the far side it comes out clear */
function* veil(g, w, h, p, k, { stops, down, back, dim }) {
  const V = g.canvas;
  let b = V;
  for (const n of [2, 4, 8]) {
    const c = cnv(Math.max(1, Math.ceil(V.width / n)), Math.max(1, Math.ceil(V.height / n))), x = ctx(c);
    x.imageSmoothingQuality = 'high';
    x.drawImage(b, 0, 0, c.width, c.height);
    b = c;
  }
  const run = (x, dye) => {
    const G = down ? x.createLinearGradient(0, 0, 0, h) : back ? x.createLinearGradient(w, 0, 0, 0) : x.createLinearGradient(0, 0, w, 0);
    for (const [t, a] of stops) G.addColorStop(t, dye(a));
    return G;
  };
  const soft = cnv(V.width, V.height), m = ctx(soft);
  m.scale(k, k);
  m.fillStyle = run(m, a => `rgba(0,0,0,${a})`);
  m.fillRect(0, 0, w, h);
  m.globalCompositeOperation = 'source-in';
  m.imageSmoothingQuality = 'high';
  m.drawImage(b, 0, 0, w, h);
  yield;
  g.drawImage(soft, 0, 0, w, h);
  const [r, n, u] = hex(p.f).map(x => x * .62 | 0);
  g.fillStyle = run(g, a => `rgba(${r},${n},${u},${a * (dim || .72)})`);
  g.fillRect(0, 0, w, h);
  yield;
}

function* piece(it, { w, h, s, d, v, o, stops, down, back, dim, skin }) {
  const c = cnv(Math.max(1, Math.round(w * d)), Math.max(1, Math.round(h * d))), g = ctx(c), k = s * d, p = it.dyes[v];
  zoom(k);
  g.scale(k, k);
  for (const _ of it.draw(g, w / s, h / s, p, { ...o, v })) { yield; zoom(k); }
  if (stops) yield* veil(g, w / s, h / s, p, k, { stops, down, back, dim });
  if (skin != 'none') yield* weave(c, { d, seed: Math.round(w + h) });
  return c;
}

/* bare pile, only its light and shade: it is laid over the colour of every title */
function* pile({ d }) {
  const c = cnv(1100 * d, 260 * d), g = ctx(c);
  g.fillStyle = '#808080';
  g.fillRect(0, 0, c.width, c.height);
  yield* weave(c, { d, seed: 23 });
  const m = g.getImageData(0, 0, c.width, c.height), a = m.data, n = a.length / 4;
  let u = 0, q = 0;
  for (let i = 1; i < a.length; i += 4) { u += a[i]; q += a[i] * a[i]; }
  u /= n;
  q = Math.sqrt(q / n - u * u);
  for (let i = 0; i < a.length; i += 4) {
    const v = (a[i + 1] - u) / q;
    a[i] = a[i + 1] = a[i + 2] = v > 0 ? 255 : 0;
    a[i + 3] = v > 0 ? Math.min(56, v * 30) : Math.min(105, -v * 44);
  }
  g.putImageData(m, 0, 0);
  return c;
}

/* other surfaces for a carpet than its own wool. none: the bare drawing. ui: the plain even pile of the page's own pieces, to go beside type and buttons,
   with knots of 1.35 CSS pixels. d: device pixels to one of CSS; for a picture to keep, as if it were 900 of them long */
function* dress(c, skin, d) {
  if (skin == 'ui') yield* weave(c, { d, seed: c.width + c.height });
}

/* the whole carpet, in w by h pixels. Drawings lie on their side, top to the right; for a sheet higher than wide they are stood up.
   One that follows a real carpet stands by itself, and knows best how large its knots are */
function* sheet(it, { id, school, v, skin, keep, d }, w, h, knot, fuzz) {
  if (skin && skin != 'own' && skin != 'site') { const c = yield* view(it, { id, school, v, w, h, view: [0, 0, w, h], room: 2.68e8, f: 1 }); yield* dress(c, skin, keep ? Math.max(1, Math.max(w, h) / 900) : d || 1); return c; }
  const P = plan(id, school, v), up = h > w && !P.bare;
  if (skin == 'site' && P.care) for (const k of ['wool', 'mesh', 'abrash', 'grain', 'knot']) delete P[k];
  const c = yield* carpet(it, { ...P, v, width: up ? h : w, height: up ? w : h, knot: P.wool && (!P.wool.table || Math.max(w, h) < 4200) ? Math.max(1, Math.round(Math.max(w, h) / P.wool.rows)) : P.bare && P.knot || knot, fuzz });
  if (!up) return c;
  const r = cnv(w, h), g = ctx(r);
  g.setTransform(0, -1, 1, 0, 0, h);
  g.drawImage(c, 0, 0);
  c.width = 0;
  return r;
}

/* a part of a sheet of w by h pixels, much finer than a whole sheet could be */
function* view(it, { id, school, v, w, h, view: [x, y, a, b], room: most, f }) {
  const P = plan(id, school, v), up = h > w && !P.bare, W = up ? h : w, H = up ? w : h;
  const t = carpet(it, { ...P, v, width: W, height: H, view: up ? [h - y - b, x, b, a] : [x, y, a, b] });
  let n;
  for (;;) {
    room(most || 9e7, f);
    try { n = t.next(); } finally { room(0); }
    if (n.done) break;
    yield;
  }
  if (!up) return n.value;
  const r = cnv(a, b), g = ctx(r);
  g.setTransform(0, -1, 1, 0, 0, b);
  g.drawImage(n.value, 0, 0);
  return r;
}

/* a very large sheet, for a download: what one sees from near on the page, tile by tile, with every strand of wool. Null where there is no graphics card for it */
const SHEET = 5760, TILE = 3072;
function* wool(it, job, w, h) {
  const z = Math.max(w, h) / SHEET, w0 = Math.round(w / z), h0 = Math.round(h / z), base = yield* sheet(it, job, w0, h0, 4, 1), n = near(base, SHEET / 1100, plan(job.id, job.school, job.v).wool);
  if (!n) return null;
  base.width = 0;
  const c = cnv(w, h), g = ctx(c), M = 14;
  let f = Math.ceil(z);
  for (let y = 0; y < h; y += TILE) for (let x = 0; x < w; x += TILE) {
    const X = Math.max(0, Math.floor(x / z) - M), Y = Math.max(0, Math.floor(y / z) - M), A = Math.min(w0, Math.ceil((x + TILE) / z) + M) - X, B = Math.min(h0, Math.ceil((y + TILE) / z) + M) - Y;
    for (; f > 1; f--) {
      let p = null;
      try { p = yield* view(it, { ...job, w: w0 * f, h: h0 * f, f, view: [X * f, Y * f, A * f, B * f] }); } catch (e) { if (!(e instanceof RangeError)) throw e; }
      if (p && n.agrees(p, X, Y, f) && n.fine(p, X, Y, f, 1)) break;
    }
    n.show(TILE, TILE, -x, -y, z);
    g.drawImage(n.canvas, x, y);
    yield;
  }
  n.end();
  return c;
}

/* a part of the whole carpet: x, y its middle and p its width, as parts of the whole; r: width to height of the carpet */
function* middle(it, job) {
  const { w, h, d, r = 1.5, part: [x, y, p] } = job, a = Math.round(w * d), b = Math.round(h * d), W = Math.round(a / p), H = Math.round(W / r);
  const all = yield* sheet(it, job, W, H, Math.max(1, Math.round(Math.max(W, H) / 1440)), 1), c = cnv(a, b);
  const at = (m, s, full) => Math.max(0, Math.min(full - s, Math.round(full * m - s / 2)));
  ctx(c).drawImage(all, -at(x, a, W), -at(y, b, H));
  return c;
}

function* all(it, job) {
  const { id, school, v, w, h, d, knot, fuzz, ground } = job, W = Math.round(w * d), H = Math.round(h * d);
  const c = job.wool && (!job.skin || job.skin == 'own') && (yield* wool(it, job, W, H)) || (yield* sheet(it, job, W, H, knot, fuzz));
  if (ground && plan(id, school, v).bare) {
    const g = ctx(c);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'destination-over';
    g.fillStyle = ground;
    g.fillRect(0, 0, c.width, c.height);
  }
  return c;
}

/* a generator that stops often; its last value is the finished canvas */
export async function start(job) {
  if (job.pile) return pile(job);
  if (job.view) return view(await design(job.id, job.school), job);
  if (job.part) return middle(await design(job.id, job.school), job);
  if (job.entire) return all(await design(job.id, job.school), job);
  return piece(await design(job.id, job.school), job.wall ? { ...job, ...whole(job.w, job.h, plan(job.id, job.school, job.v).full) } : job);
}

/* the same carpet in a frame of any size: its short side is always 290 units, so small and large agree.
   A design laid out for the whole sheet is shown whole */
function whole(w, h, full) {
  const s = Math.min(w, h) / (full ? 453 : 290);
  if (full) return { w, h, s, o: { cx: w / s / 2, cy: h / s / 2, W: 350, L: 165, R: 264, seed: 5, e: -1, full } };
  return { w, h, s, o: { cx: w / s / 2, cy: h / s / 2, W: 250, L: 72, R: 120, seed: 5, e: -1 } };
}
