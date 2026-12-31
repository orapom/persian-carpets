/* What the page draws: a piece of a carpet that runs on beyond its edges, without a border. The whole carpets, with their
   borders, are made by src/loom.js and src/compose.js; here the same designs and the same knots fill a part of a page.
   It runs in worker.js, or in the page itself where a browser has no such workers. tools/draw.py makes images/wall/ with it.

   job: { id, school, v    the design and its variant
          w, h             size in CSS pixels
          s                CSS pixels to one unit of the drawing
          d                device pixels to one CSS pixel
          o                where the design is set out from: cx, cy, W, L, R, seed, e
          entire           1 for the whole carpet with its border; w to h is 3 to 2 (2 to 3 for one that stands), or what the real carpet has that it follows
          ground           what is laid under a carpet with fringes, for a kind of picture that cannot be clear
          wall             1 for a frame of the gallery: s and o follow from its size
          stops            for the head of a page: where the carpet goes dark and out of focus, so that words can stand on it } */
import { carpet, cnv, ctx, hex, weave, zoom } from '../src/loom.js';
import { plan } from '../src/compose.js';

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

function* piece(it, { w, h, s, d, v, o, stops, down, back, dim }) {
  const c = cnv(Math.max(1, Math.round(w * d)), Math.max(1, Math.round(h * d))), g = ctx(c), k = s * d, p = it.dyes[v];
  zoom(k);
  g.scale(k, k);
  for (const _ of it.draw(g, w / s, h / s, p, { ...o, v })) { yield; zoom(k); }
  if (stops) yield* veil(g, w / s, h / s, p, k, { stops, down, back, dim });
  yield* weave(c, { d, seed: Math.round(w + h) });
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

/* the whole carpet, in w by h pixels. Drawings lie on their side, top to the right; for a sheet higher than wide they are stood up.
   One that follows a real carpet stands by itself, and knows best how large its knots are */
function* sheet(it, { id, school, v }, w, h, knot, fuzz) {
  const P = plan(id, school, v), up = h > w && !P.bare;
  const c = yield* carpet(it, { ...P, v, width: up ? h : w, height: up ? w : h, knot: P.bare && P.knot || knot, fuzz });
  if (!up) return c;
  const r = cnv(w, h), g = ctx(r);
  g.setTransform(0, -1, 1, 0, 0, h);
  g.drawImage(c, 0, 0);
  c.width = 0;
  return r;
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
  const { id, school, v, w, h, d, knot, fuzz, ground } = job, c = yield* sheet(it, job, Math.round(w * d), Math.round(h * d), knot, fuzz);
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
