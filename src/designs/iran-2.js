/* designs of the school: iran-2
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  PI, T, TAU, abs, atan2, ceil, cnv, cos, floor, hypot, max, min, rng, round, sin, sqrt,
} from '../loom.js';
import { add } from '../knots.js';
import Rabadeh_4 from '../real/abadeh-4.js';
import Rabadeh_5 from '../real/abadeh-5.js';

const designs = {};
{
/* ---------- the sheet of knots ----------
   One dot of the sheet is one knot. A knot is U units, so that at 3840 pixels it is exactly 4 pixels wide.
   fn gets X, Y: half the carpet in knots; 0,0 is the middle knot. A standing sheet gets the same carpet, turned. */
const U = 694 / 960;
function* loom(g, w, h, fn) {
  const tn = h > w, W = tn ? h : w, H = tn ? w : h, X = ceil(W / U / 2 - .5), Y = ceil(H / U / 2 - .5), c = cnv(2 * X + 1, 2 * Y + 1), b = c.getContext('2d', { willReadFrequently: true });
  b.imageSmoothingEnabled = false;
  b.translate(X + .5, Y + .5);
  yield* fn(b, X, Y);
  g.save();
  if (tn) { g.translate(w, 0); g.transform(0, 1, -1, 0, 0, 0); }     // turned, never mirrored: some carry writing
  g.imageSmoothingEnabled = false;
  g.drawImage(c, W / 2 - (X + .5) * U, H / 2 - (Y + .5) * U, c.width * U, c.height * U);
  g.restore();
  yield;
}
/* a block of knots, both ends included */
const B = (g, x0, y0, x1, y1, c) => { if (!c || x1 < x0 || y1 < y0) return; g.fillStyle = c; g.fillRect(x0 - .5, y0 - .5, x1 - x0 + 1, y1 - y0 + 1); };
/* a frame between two distances from the edge */
const band = (g, X, Y, a, b, c) => { const x = X - a, y = Y - a, X1 = X - b, Y1 = Y - b; B(g, -x, -y, x, -Y1, c); B(g, -x, Y1, x, y, c); B(g, -x, -Y1, -X1, Y1, c); B(g, X1, -Y1, x, Y1, c); };
/* a figure from rows of letters; m: h mirrored to the right, q mirrored both ways. The last column (and row) is the axis */
const bm = (s, m) => { let r = s.trim().split(/\s+/); const n = max(...r.map(l => l.length)); r = r.map(l => l.padEnd(n, '.')); if (m) r = r.map(l => l + [...l].slice(0, -1).reverse().join('')); if (m == 'q') r = [...r, ...r.slice(0, -1).reverse()]; return r; };
/* a figure on its own scrap, 0,0 in the middle; ks: dyes of the outlines, from the inside out */
const art = (a, b, fn, ks) => {
  ks = ks ? [].concat(ks) : [];
  const n = ks.length, W = 2 * (a + n) + 1, H = 2 * (b + n) + 1;
  let c = cnv(W, H), q = c.getContext('2d', { willReadFrequently: true });
  q.imageSmoothingEnabled = false;
  q.translate(a + n + .5, b + n + .5);
  fn(q);
  for (const k of ks) {
    const m = cnv(W, H), e = m.getContext('2d'), o = cnv(W, H), r = o.getContext('2d', { willReadFrequently: true });
    e.drawImage(c, 0, 0);
    e.globalCompositeOperation = 'source-in';
    e.fillStyle = k;
    e.fillRect(0, 0, W, H);
    for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) r.drawImage(m, x, y);
    r.drawImage(c, 0, 0);
    c = o;
  }
  const ox = a + n + .5, oy = b + n + .5;
  return {
    c, a: a + n, b: b + n, lay: (g, x, y, r = 0, sx = 1, sy = 1) => {
      if (!r && sx == 1 && sy == 1) { g.drawImage(c, x - ox, y - oy); return; }
      g.save();
      g.translate(x, y);
      if (r) g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][r], 0, 0);
      g.scale(sx, sy);
      g.drawImage(c, -ox, -oy);
      g.restore();
    },
  };
};
/* a figure from a rule: f(x, y) gives the dye of each knot, or nothing */
const rule = (a, b, f, ks) => art(a, b, g => { for (let y = -b; y <= b; y++) for (let x = -a, c0 = 0, l = 0; x <= a + 1; x++) { const c = x <= a ? f(x, y) || 0 : 0; if (c !== c0) { if (c0) B(g, l, y, x - 1, y, c0); c0 = c; l = x; } } }, ks);
const knit = (r, P, ks) => { const a = r[0].length >> 1, b = r.length >> 1; return rule(a, b, (x, y) => { const c = (r[y + b] || '')[x + a]; return c && c != '.' ? P[c] : 0; }, ks); };
/* tiles round a frame whose middle line lies at X, Y; y of a tile points inwards. fn(g, x, y, i, n, side); co lays the corner */
const at = (i, n, X) => { const t = (i - n / 2) * 2 * X / n; return t < 0 ? -round(-t) : round(t); };
const ring = (g, X, Y, st, fn, co, even) => {
  for (let s = 0; s < 4; s++) {
    const l = s % 2 ? Y : X, d = s % 2 ? X : Y;
    let n = max(2, round(2 * l / st));
    if (even && n % even) n = max(even, round(n / even) * even);
    g.save();
    g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0);
    for (let i = co ? 1 : 0; i < n; i++) fn(g, at(i, n, l), -d, i, n, s);
    if (co) co(g, -l, -d, s);
    g.restore();
  }
};
/* a stripe from depth a to b, by a rule: f(t, d) with t from 0 to per along the side, d from the outer edge inwards; the corners are mitred.
   c: the depth from the edge of the sheet at which a figure (t = per / 2) stands on the diagonal, so that each corner holds it whole */
const strip = (g, X, Y, a, b, per, f, c) => {
  for (let s = 0; s < 4; s++) {
    const l = s % 2 ? Y : X, d0 = s % 2 ? X : Y, L = c == null ? 2 * l + 1 : 2 * (l - c), n = max(1, round(L / per)), z = n * per / L, o = c == null ? l + .5 : l - c + (per / 2 + per) / z;
    g.save();
    g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0);
    for (let d = a; d <= b; d++) for (let x = -l + d, c0 = 0, i = x; x <= l - d + 1; x++) {
      const c = x <= l - d ? f(((x + o) * z % per + per) % per, d - a) || 0 : 0;
      if (c !== c0) { if (c0) B(g, i, -d0 + d, x - 1, -d0 + d, c0); c0 = c; i = x; }
    }
    g.restore();
  }
};
/* solid many-cornered shape and its line, without soft edges */
const rows = (q, put) => {
  let y0 = 1e9, y1 = -1e9;
  for (const [, y] of q) { y0 = min(y0, y); y1 = max(y1, y); }
  for (let y = ceil(y0 - .001); y <= y1 + .001; y++) {
    const X = [];
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], Y = y + .0007; if ((a[1] > Y) != (b[1] > Y)) X.push(a[0] + (Y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); }
    X.sort((a, b) => a - b);
    for (let i = 0; i + 1 < X.length; i += 2) { const l = ceil(X[i] - .01), r = floor(X[i + 1] + .01); if (r >= l) put(l - .5, y - .5, r - l + 1, 1); }
  }
};
const poly = (g, q, c) => { g.fillStyle = c; rows(q, (x, y, w, h) => g.fillRect(x, y, w, h)); };
const line = (g, q, w, c, open) => {
  g.fillStyle = c;
  const E = w / 2, o = w % 2 ? 0 : -.5;
  for (let i = 0; i < q.length - (open ? 1 : 0); i++) {
    const a = q[i], b = q[(i + 1) % q.length], n = max(1, round(max(abs(b[0] - a[0]), abs(b[1] - a[1]))));
    for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n; g.fillRect(Math.sign(x) * round(abs(x)) - E + o, Math.sign(y) * round(abs(y)) - E + o, w, w); }
  }
};
const lines = (g, q, l, open) => l.forEach(([w, c]) => line(g, q, w, c, open));
const size = (q, s, x = 0, y = 0, sx = 1) => q.map(([a, b]) => [x + a * s * sx, y + b * s]);
/* a quarter of an outline, from the right end (A, 0) to the top (0, B), made whole */
const quad = q => { const r = [...q].reverse(), o = [...q]; r.forEach(([x, y]) => o.push([-x, y])); q.forEach(([x, y]) => o.push([-x, -y])); r.forEach(([x, y]) => o.push([x, -y])); return o.filter((a, i) => { const b = o[(i + o.length - 1) % o.length]; return a[0] != b[0] || a[1] != b[1]; }); };
/* stairs from a to b in n steps */
const steps = (a, b, n, rise) => { const o = []; for (let i = 0; i < n; i++) { const x = round(a[0] + (b[0] - a[0]) * i / n), y = round(a[1] + (b[1] - a[1]) * i / n), X = round(a[0] + (b[0] - a[0]) * (i + 1) / n), Y = round(a[1] + (b[1] - a[1]) * (i + 1) / n); o.push([x, y], rise ? [x, Y] : [X, y]); } o.push(b); return o; };
const dia = (g, x, y, a, b, c) => { for (let j = -b; j <= b; j++) { const e = round(a * (1 - abs(j) / (b + .6))); B(g, x - e, y + j, x + e, y + j, c); } };
const nest = (g, x, y, l, k = 1) => l.forEach(([a, c]) => dia(g, x, y, a, round(a * k), c));
/* only whole knots are cut off, so that no edge is blurred */
const clip = (g, q, f) => { g.save(); g.beginPath(); rows(q, (x, y, w, h) => g.rect(x, y, w, h)); g.clip(); f(); g.restore(); };
/* figures packed into what is still free, each a little different from the last, as a weaver fills her field from memory.
   free: a rule painted opaque where figures may stand; list: {s: figures, n how many at most, gap knots of air, tries, flip} */
const pack = (g, X, Y, free, list, seed = 5) => {
  const W = 2 * X + 1, H = 2 * Y + 1, c = cnv(W, H), b = c.getContext('2d', { willReadFrequently: true }), R = rng(seed), a = new Uint8Array(W * H);
  b.translate(X + .5, Y + .5);
  free(b);
  const d = b.getImageData(0, 0, W, H).data;
  for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3] > 90 ? 0 : 1;
  const shape = (s, gap) => {
    const m = (s.mask ||= {});
    if (m[gap]) return m[gap];
    const w = s.c.width, h = s.c.height, q = s.c.getContext('2d').getImageData(0, 0, w, h).data, W1 = w + 2 * gap, H1 = h + 2 * gap, e = new Uint8Array(W1 * H1), own = [], air = [];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (q[(y * w + x) * 4 + 3] > 90) { own.push([x - s.a, y - s.b]); for (let j = -gap; j <= gap; j++) for (let i = -gap; i <= gap; i++) if (abs(i) + abs(j) <= gap * 1.4) e[(y + gap + j) * W1 + x + gap + i] = 1; }
    for (let y = 0; y < H1; y++) for (let x = 0; x < W1; x++) if (e[y * W1 + x] && (x % 2 == 0 && y % 2 == 0 || !e[y * W1 + x - 1] || !e[y * W1 + x + 1] || !e[(y - 1) * W1 + x] || !e[(y + 1) * W1 + x])) air.push([x - gap - s.a, y - gap - s.b]);
    for (let i = air.length - 1; i > 0; i--) { const j = floor((i * 7919) % (i + 1)), t = air[i]; air[i] = air[j]; air[j] = t; }
    return m[gap] = { own, air };
  };
  for (const k of list) {
    const T0 = k.tries || 60 * (k.n || 100), gap = k.gap ?? 2;
    for (let t = 0, n = 0; t < T0 && n < (k.n || 1e9); t++) {
      const s = k.s[floor(R() * k.s.length)], f = k.flip && R() < .5 ? -1 : 1, x = floor(R() * W) - X, y = floor(R() * H) - Y, m = shape(s, gap);
      if (abs(x) + s.a > X || abs(y) + s.b > Y || a[(y + Y) * W + x + X]) continue;
      let ok = 1;
      for (const [i, j] of m.air) { const u = x + f * i + X, v = y + j + Y; if (u < 0 || v < 0 || u >= W || v >= H || a[v * W + u]) { ok = 0; break; } }
      if (!ok) continue;
      for (const [i, j] of m.own) a[(y + j + Y) * W + x + f * i + X] = 1;
      s.lay(g, x, y, 0, f);
      n++;
    }
  }
};
/* the light and dark of wool dyed in several baths, across the length of the carpet */
const abrash = (g, x0, y0, x1, y1, c, amt = .03, seed = 3) => { const R = rng(seed); let v = 0, z = 0; for (let x = x0; x <= x1; x++) { if (R() < .05) z = (R() - .5) * 2 * amt; v += (z - v) * .3; B(g, x, y0, x, y1, T(c, round(v * 200) / 200)); } };
/* ---------- small figures of the Fars looms ---------- */
/* an eight-cornered flower; v: how its inside is cut */
const octo = (r, A, b, C, K, v = 0) => rule(r, r, (x, y) => {
  x = abs(x); y = abs(y);
  const n = max(x, y, (x + y) * .71);
  if (n > r + .1) return 0;
  if (n > r - 1) return K;
  if (n <= r * .17) return C;
  if (n <= r * .34) return v % 2 ? b : K;
  const m = min(x, y), e = abs(x - y);
  if (v == 0) return m <= r * .13 ? b : e <= r * .16 ? K : A;
  if (v == 1) return e <= r * .3 ? A : m <= r * .1 ? K : C;
  if (v == 2) return m <= r * .22 ? A : e <= r * .12 ? A : b;
  return n > r * .66 ? (m <= r * .12 || e <= r * .14 ? K : A) : e <= r * .2 || m <= r * .1 ? b : A;
});
/* a feathered tree: a pointed oval of slanting leaves */
const feather = (a, b, A, C, S, K) => art(a + 2, b, g => {
  const st = round(b * .3);
  for (let y = -b; y <= b - st; y++) {
    const t = (y + b) / (2 * b - st), w = round(a * min(1, 1.25 * sin(PI * min(1, t * .94 + .03)) ** .75) - ((y + b) % 7 < 3 ? 2 : 0));
    for (let x = -w; x <= w; x++) { const q = ((y + abs(x) * .8) % 7 + 7) % 7; B(g, x, y, x, y, abs(x) <= 1 ? S : abs(x) >= w - 0 ? K : q < 2.6 ? C : A); }
  }
  B(g, -1, b - st, 1, b, S);
});

/* ================= 1. Darreh-Shuri: the two-coloured bag, and the gabbeh of camels ================= */
const camel = (f, k, girth, sad) => { const s = .46, P = [[0, 22], [8, 10], [30, 4], [52, 8], [62, 22], [80, 40], [105, 58], [140, 58], [165, 44], [200, 18], [222, 10], [262, 16], [290, 36], [306, 62], [306, 92], [300, 100], [296, 150], [304, 170], [284, 170], [288, 150], [282, 108], [268, 100], [258, 112], [262, 150], [268, 170], [248, 170], [250, 150], [240, 100], [180, 96], [166, 104], [164, 150], [170, 170], [150, 170], [154, 150], [152, 104], [146, 104], [146, 150], [150, 170], [128, 170], [134, 150], [132, 96], [110, 84], [84, 62], [60, 44], [48, 34], [20, 34], [4, 30]];
  return art(80, 46, g => {
    const q = size(P, s, -76, -36);
    poly(g, q, f);
    line(g, size([[304, 60], [326, 86], [330, 100]], s, -76, -36), 2, f, 1);
    B(g, -65, -30, -64, -29, girth); // the eye
    line(g, size([[262, 60], [250, 82], [238, 96]], s, -76, -36), 1, girth, 1);
    line(g, size([[132, 58], [134, 94]], s, -76, -36), 1, girth, 1);
    line(g, size([[146, 56], [148, 100]], s, -76, -36), 1, girth, 1);
    // the plaited halter and the load, like an open fan
    line(g, size([[48, 10], [52, 34]], s, -76, -36), 1, girth, 1);
    for (let j = 0; j < 17; j++) { const w = j < 6 ? 4 + 2 * j : round(16 * (1 - (j - 6) / 11)); for (let x = -w; x <= w; x++) { const e = (x + j * 2 + 60) % 8 < 4 != (j % 6 < 3); B(g, -14 + x, -27 + j, -14 + x, -27 + j, abs(x) >= w - 1 ? sad[2] : e ? sad[0] : sad[1]); } }
  }, k); };
/* a pot like a boat, a trunk, and blocks of many colours for its flowers; a hen on either side */
const patchTree = (p, m = 1.32) => { const u = q => round(q * m), z = 10; return art(u(92), u(104), g => {
  const C = [p.b, p.c, p.i, p.k, p.s, p.t2, p.a, p.b, p.c, p.i], R = rng(8), O = q => q.map(([x, y]) => [u(x), u(y)]);
  const twig = (q, c) => { for (const e of [1, -1]) lines(g, O(q).map(([x, y]) => [x * e, y]), [[7, p.i], [5, c]], 1); };
  twig([[0, 40], [36, 8]], p.b);
  twig([[0, 6], [30, -24]], p.b);
  twig([[0, 74], [44, 44]], p.c);
  twig([[0, -36], [22, -56]], p.b);
  lines(g, O([[0, 88], [0, -74]]), [[9, p.i], [7, p.b], [1, p.t2]], 1);
  // flowers of coloured patches, with a stepped edge
  for (const [x, y, w, h] of [[27, -14, 5, 5], [22, -48, 4, 3]]) for (let j = 0; j < h; j++) { const o = j == 0 || j == h - 1 ? 1 : 0; for (let pass = 0; pass < 2; pass++) for (let i = 0; i < w - o; i++) { const c = C[floor(R() * C.length)]; for (const e of [1, -1]) { const X = u(x) + i * z, Y = u(y) + j * z, a = e > 0 ? X : -X - z + 2; if (pass) B(g, a, Y, a + z - 3, Y + z - 3, c); else B(g, a - 2, Y - 2, a + z - 1, Y + z - 1, p.i); } } }
  // the head of the tree: stepped buds
  for (const [x, y, r] of [[0, -84, 17], [24, -64, 12], [-24, -64, 12]]) nest(g, u(x), u(y), [[r + 2, p.i], [r, p.c], [round(r * .66), p.i], [round(r * .4), p.b]], .95);
  // a hen on either side
  for (const e of [1, -1]) {
    const q = O([[42, 62], [50, 52], [68, 53], [75, 38], [82, 33], [91, 41], [83, 45], [80, 62], [70, 71], [52, 71]]).map(([x, y]) => [x * e, y]);
    poly(g, q, e > 0 ? p.c : p.b); line(g, q, 1, p.i);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { const x = u(51) + i * 10, y = u(56) + j * 8; B(g, e > 0 ? x : -x - 7, y, e > 0 ? x + 7 : -x, y + 6, [p.b, p.i, p.s, p.i, p.k, p.c][(i * 2 + j + (e > 0 ? 0 : 3)) % 6]); }
    for (const x of [58, 68]) { B(g, e * u(x), u(71), e * u(x), u(78), p.i); B(g, e * u(x) - 2, u(78), e * u(x) + 2, u(78), p.i); }
    B(g, e * u(82) - 1, u(38), e * u(82), u(38) + 1, p.k);
  }
  const pot = O([[-60, 84], [60, 84], [46, 103], [-46, 103]]);
  poly(g, pot, p.c); line(g, pot, 2, p.i);
  for (let j = 0; j < 2; j++) for (let i = -6 + j; i <= 6 - j; i++) B(g, i * 10 - 4, u(88) + j * 9, i * 10 + 3, u(88) + 6 + j * 9, C[(i + 6 + j * 3) % C.length]);
}, p.k); };
const bee = (A, b, C, K) => art(17, 16, g => {
  for (const e of [1, -1]) {
    lines(g, [[0, -4], [e * 9, -8], [e * 14, -1], [e * 10, 6]], [[3, K], [1, A]], 1);
    lines(g, [[0, 2], [e * 7, 3], [e * 12, 11]], [[3, K], [1, A]], 1);
    poly(g, [[e * 3, -5], [e * 10, -3], [e * 7, 2], [e * 2, 1]], A);
  }
  nest(g, 0, -2, [[6, K], [5, A], [3, b], [1, C]], 1.3);
  nest(g, 0, 9, [[5, K], [4, A], [2, b]], 1.1);
  nest(g, 0, -12, [[4, K], [3, C], [1, A]]);
});
function* khorjin(g, X, Y, p) {
  const e = 9, tw = [14, 50, 30, 40], F = Y - e - tw.reduce((a, b) => a + b), M = 58, x0 = M, x1 = X - 14, G = 66;
  B(g, -X, -Y, X, Y, p.k);
  const alt = (x, y, l, D, L) => { const o = ((floor(y / 2) % 2 + 2) % 2) * 3, q = ((x + o) % 6 + 6) % 6 < 2 && ((y % 2) + 2) % 2 == 0; return l != q ? L : D; };
  const row = (y, f) => { for (let x = -X, c0 = 0, l = x; x <= X + 1; x++) { const c = x <= X ? f(x, y) : 0; if (c !== c0) { if (c0) B(g, l, y, x - 1, y, c0); c0 = c; l = x; } } };
  // the wrapped edge, the plain edge, the slanting plaids and the chain of discs
  const wrap = [p.d, p.b, p.c, p.g, p.b, p.s], plaid = [p.b, p.b, p.c, p.s, p.c, p.t2], P2 = (x, y) => { const k = floor((((x + y * 1.1) / 5) % 6 + 6) % 6); const c = plaid[k]; return k == 3 && floor(x / 30) % 3 == 0 ? p.d : c; };
  for (let j = 0; j <= Y; j++) {
    const d = Y - j, f = d < e ? (x, y) => { const q = floor((x + (y > 0 ? 1 : -1) * 2 * d + 6000) / 34); return ((x + 2 * y) % 5 + 5) % 5 == 0 ? p.k : wrap[q % 6]; }
      : d < e + tw[0] ? (x, y) => ((x + y) % 4 + 4) % 4 == 0 ? p.d : p.t
      : d < e + tw[0] + tw[1] ? P2
      : d < e + tw[0] + tw[1] + tw[2] ? (x, y) => { const s = 26, t = ((x % s) + s) % s - s / 2, u = d - e - tw[0] - tw[1] - tw[2] / 2, n = max(abs(t), abs(u), (abs(t) + abs(u)) * .72), l = n < 3.2 ? 0 : n < 10 ? 1 : abs(t) > 11 && abs(u) < 2.6 ? 1 : abs(u) > 16; const q = ((x + y) % 4 + 4) % 4 == 0 && y % 2 == 0; return l != (q && n > 3.2) ? p.a : p.d; }
      : d < Y - F ? P2 : null;
    if (f) { row(j, f); if (j) row(-j, f); }
  }
  yield;
  // the middle of each face: rows of buds between ladders, and a net of triangles
  const L = x1 - x0 - 2 * G, n = max(2, round(L / 56)), H = L / n, m = max(2, round(2 * F / 62)), W = 2 * F / m, sl = hypot(H, W / 2);
  const bud = (u, y) => { const s = W / 3, t = (((y + F) % s) + s) % s - s / 2, a = abs(t); return u < 3 ? a < 6 : u < 13 ? hypot(u - 8, t * .95) < 5.6 && !(hypot(u - 8, t) < 1.8) : u < 18 ? a < 1.7 : u < 24 ? a < 1.7 + (u - 18) * 1.1 : a > 99; };
  const ladder = (u, y) => (((y + u * 1.4) % 12) + 12) % 12 < 6;
  const head = (u, y) => u < 3 ? 1 : u < 5 ? 0 : u < 13 ? ladder(u, y) : u < 15 ? 0 : u < 17 ? 1 : u < 19 ? 0 : u < 45 ? bud(u - 19, y) : u < 47 ? 0 : u < 49 ? 1 : u < 51 ? 0 : u < 59 ? !ladder(-u, y) : u < 62 ? 0 : 1;
  const near = q => abs(q - round(q));
  const face = (x, y) => {
    const a = abs(x);
    if (a > x1) return ((x + y) % 6 + 6) % 6 < 3 ? 2 : 3;
    if (a < x0) { const s = 28, r = ((y % s) + s) % s - s / 2; return a > 50 ? 0 : a > 47 ? 1 : a > 44 ? 0 : a > 26 ? abs(r) < (a - 26) * .75 && abs(r) > (a - 26) * .75 - 6 || abs(r) > 12 - (a - 26) * .2 && a < 34 : a > 23 ? 1 : a > 20 ? 0 : ladder(a, y); }
    const u = a - x0, w = x1 - a;
    if (u < G) return head(u, y);
    if (w < G) return head(w, y);
    const v0 = (u - G) / H, r = y / W + (m % 2 ? .5 : 0), d = min(near(v0) * H, near(r - v0 / 2) * W * H / sl, near(r + v0 / 2) * W * H / sl);
    return d < 2.7 ? 0 : d < 7.6 ? 1 : d < 11 ? 0 : 1;
  };
  for (let y = -F; y <= F; y++) { row(y, (x, y) => { const l = face(x, y); return l == 2 ? p.b : l == 3 ? p.s : alt(x, y, l ? 1 : 0, p.g, p.a); }); if (y % 60 == 0) yield; }
  // red threads where the pieces are sewn together
  for (const s of [1, -1]) for (let y = -Y; y <= Y; y++) for (const d of [x1 + 1, x0 - 3]) B(g, s * d, y, s * d + 1, y, ((y % 8) + 8) % 8 < 5 ? p.b : p.s);
  // the plaited cords that close the mouths, with their loops and tassels
  const cord = (q, w) => { const pt = []; for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], n = ceil(hypot(b[0] - a[0], b[1] - a[1])); for (let k = 0; k < n; k++) pt.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n, atan2(b[1] - a[1], b[0] - a[0])]); }
    for (const [x, y] of pt.slice(0, -w - 2)) { g.fillStyle = p.k; g.fillRect(round(x) - w - 1.5, round(y) - w - 1.5, 2 * w + 3, 2 * w + 3); }
    pt.forEach(([x, y, t], i) => { for (let j = -w; j <= w; j++) { const c = ((i + abs(j) * 1.2) % 10 + 10) % 10 < 5 ? p.b : abs(j) % 4 == 3 ? p.t2 : p.s; const X0 = round(x - sin(t) * j), Y0 = round(y + cos(t) * j); B(g, X0, Y0, X0 + 1, Y0, c); } }); };
  const bend = q => { const o = []; for (let i = 0; i + 1 < q.length; i++) { const [a, b, c, d] = [q[max(0, i - 1)], q[i], q[i + 1], q[min(q.length - 1, i + 2)]]; for (let k = 0; k < 10; k++) { const t = k / 10; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } o.push(q[q.length - 1]); return o; };
  for (const s of [1, -1]) {
    // the tassel first, then the cord over it
    for (let i = -9; i <= 9; i++) line(g, [[s * 31, s * (F + 38)], [s * 31 + i * 1.3, s * (F + 74 - abs(i * 5) % 7)]], 1, i % 3 ? i % 2 ? p.b : p.c : p.a, 1);
    cord(bend([[34, -Y], [32, -F], [36, -F * .3], [32, F * .4], [34, F], [31, F + 42]].map(([x, y]) => [s * x, s * y])), 5);
    cord(bend([[s * 10, -s * Y], [s * 9, -s * F * .9], [s * 10, -s * F * .5], [s * 24, -s * F * .24], [s * 20, s * 4], [s * 6, s * 6], [s * 3, -s * F * .2], [s * 9, -s * F * .42]]), 4);
  }
  yield;
}
function* camels(g, X, Y, p) {
  // from the edge: small lozenges on orange, eight-cornered flowers on black, twisted cord, red with insects, checks, orange with flowers
  B(g, -X, -Y, X, Y, p.k);
  band(g, X, Y, 2, 13, p.c);
  ring(g, X - 8, Y - 8, 11, (g, x, y, i) => nest(g, x, y, [[3, p.k], [2, i % 3 ? p.i : p.b], [0, p.c]]), (g, x, y) => nest(g, x, y, [[3, p.k], [2, p.i], [0, p.c]]));
  band(g, X, Y, 14, 47, p.k);
  const S0 = [[p.i, p.b, p.c], [p.c, p.k, p.i], [p.b, p.i, p.c], [p.a, p.d, p.b], [p.s, p.k, p.i], [p.i, p.d, p.b], [p.c, p.i, p.b]];
  const fl = (r, k) => S0.flatMap(([a, b, c], i) => [octo(r, a, b, c, k, i % 4), octo(r, a, b, c, k, (i + 2) % 4)]), f13 = fl(13, p.k), f12 = fl(12, p.k);
  const R = rng(14), pick = l => l[floor(R() * l.length)];
  ring(g, X - 30.5 | 0, Y - 30.5 | 0, 32, (g, x, y) => pick(f13).lay(g, x, y), (g, x, y) => f13[0].lay(g, x, y));
  strip(g, X, Y, 48, 52, 8, (t, d) => d == 0 || d == 4 ? p.k : (t + d * 1.5) % 8 < 4 ? p.i : p.c);
  band(g, X, Y, 53, 88, p.b);
  const bs = [[p.i, p.c, p.b], [p.k, p.i, p.c], [p.c, p.i, p.d], [p.d, p.i, p.c], [p.s, p.i, p.b], [p.i, p.d, p.c]].map(([a, b, c]) => bee(a, b, c, a == p.k ? p.i : p.k));
  ring(g, X - 71, Y - 71, 40, (g, x, y, i) => bs[(i * 5 + (i >> 2)) % 6].lay(g, x, y), (g, x, y) => bs[0].lay(g, x, y));
  strip(g, X, Y, 89, 95, 8, (t, d) => d == 0 || d == 6 ? p.i : (t + d * 1.2) % 8 < 4 ? p.k : p.i);
  band(g, X, Y, 96, 126, p.c);
  ring(g, X - 111, Y - 111, 31, (g, x, y) => pick(f12).lay(g, x, y), (g, x, y) => f12[3].lay(g, x, y));
  band(g, X, Y, 127, 128, p.k);
  const x = X - 129, y = Y - 129;
  abrash(g, -x, -y, x, y, p.g, .035);
  yield;
  // a file of camels above; below them two great trees of coloured patches, and feathered trees between
  const m = 1.24, tr = patchTree(p, m), tx = x - round(92 * m) - 14, red = camel(p.b, [p.i], p.i, [p.k, p.i, p.c]), wh = camel(p.i, [p.b], p.b, [p.k, p.c, p.c]);
  const F = [feather(17, 44, p.b, p.i, p.c, p.c), feather(17, 44, p.i, p.k, p.s, p.i), feather(17, 44, p.c, p.b, p.i, p.b)];
  const mask = []; const lay = (s, X, Y, f = 1) => { s.lay(g, X, Y, 0, f); mask.push([s, X, Y, f]); };
  const nc = max(1, floor((2 * x - 8) / 166)), cw = (2 * x - 8) / nc;
  for (let i = 0; i < nc; i++) lay(i % 2 ? wh : red, round((i - (nc - 1) / 2) * cw) - 3, -y + 62);
  const ty = y - round(104 * m) - 5;
  for (const s of [1, -1]) lay(tr, s * tx, ty, s);
  const free0 = 2 * (tx - round(92 * m)), nt = max(1, floor(free0 / 58)) | 1;
  for (const [j, Y] of [[0, y - 54], [1, y - 164]]) for (let i = 0; i < nt; i++) { const X = round((i - (nt - 1) / 2) * free0 / nt); lay(F[(abs(i - (nt - 1) / 2) + j) % 2 ? 1 : j ? 2 : 0], X, Y); }
  yield;
  const free = b => { B(b, -x + 4, -y + 4, x - 4, y - 4, '#000'); b.globalCompositeOperation = 'destination-out'; for (const [s, X, Y, f] of mask) for (const [i, j] of [[0, 0], [4, 0], [-4, 0], [0, 4], [0, -4]]) s.lay(b, X + i, Y + j, 0, f); b.globalCompositeOperation = 'source-over'; };
  const goat = knit(bm(`.......A.A. ........AA. A.......AAA A.......A.. AAAAAAAAA.. .AAAAAAAA.. .AAAAAAA... .A.A...A.A. .A.A...A.A.`), { A: p.c }), ch = knit(bm(`....A.... ...ABA... ..AB.BA.. .AB.I.BA. ..AB.BA.. ...ABA... ....A....`), { A: p.b, B: p.c, I: p.i });
  const big = [octo(11, p.b, p.i, p.c, p.c, 1), octo(11, p.b, p.k, p.i, p.c, 0), octo(10, p.k, p.b, p.i, p.c, 2), octo(10, p.i, p.b, p.c, p.b, 3)], sm = [octo(6, p.b, p.i, p.c, p.c, 1), octo(6, p.i, p.b, p.c, p.b, 0), octo(5, p.c, p.i, p.b, p.b, 2)];
  pack(g, x, y, free, [{ s: big, n: 18, gap: 10, tries: 5000 }, { s: [goat], n: 8, gap: 8, tries: 3000, flip: 1 }, { s: sm, n: 26, gap: 8, tries: 6000 }, { s: [ch], n: 30, gap: 9, tries: 5000 }], 11);
  yield;
}
designs['darreh-shuri'] = {
  fa: 'دره‌شوری', en: 'Darreh-Shuri', from: 'Mahur Milati and Semirom, Fars', type: 'darreh-shuri',
  like: ['https://ne-rugsociety.org/spbag-exhibit/qashqai-bag-plate-3/', 'https://zollanvari.com/gabbehs'],
  tone: ['ivory', 'blue'],
  dyes: [
    { k: '#1A1714', f: '#1F2740', g: '#232A40', t: '#8FA3A6', u: '#1A2034', d: '#2C4A68', a: '#EADFC8', b: '#C23A28', c: '#C2843A', s: '#7E7A48', t2: '#7A4326', i: '#F0E8D6' },
    { k: '#1C1416', f: '#22344A', g: '#2C4660', t: '#3A5674', u: '#22384E', d: '#26386A', a: '#D9929A', b: '#C8262C', c: '#DE6A22', s: '#8E8A4E', t2: '#6E1F28', i: '#EFE4CC' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? camels : khorjin)(b, X, Y, p); }); },
};
/* the same sheet in larger steps, n knots each: for kilims, whose slits make every slanting line a stair */
const coarse = (g, X, Y, n, fn) => {
  const a = floor((X - (n >> 1)) / n), b = floor((Y - (n >> 1)) / n), c = cnv(2 * a + 1, 2 * b + 1), q = c.getContext('2d', { willReadFrequently: true });
  q.imageSmoothingEnabled = false;
  q.translate(a + .5, b + .5);
  fn(q, a, b);
  g.drawImage(c, -(a + .5) * n, -(b + .5) * n, c.width * n, c.height * n);
  return [a * n + (n >> 1), b * n + (n >> 1)];
};
/* the ribs of a weft-faced weave, along the short side */
const ribs = (g, X, Y, a = .1) => { const R = rng(5); g.save(); for (let x = -X; x <= X; x++) { g.globalAlpha = a * (x & 1 ? 1 : .15) + R() * .05; B(g, x, -Y, x, Y, x & 1 ? '#000' : '#fff'); } g.restore(); };

/* ================= 2. Amaleh: the lion kilim of the Ardkapan, and the two medallions of the Chegini ================= */
function* lionKilim(g, X, Y, p) {
  B(g, -X, -Y, X, Y, p.t);
  const [ex, ey] = coarse(g, X, Y, 3, (g, X, Y) => {
    const W = 36, x = X - W, y = Y - W, brick = T(p.b, .03);
    B(g, -X, -Y, X, Y, p.t);
    // teeth in red, white ground with dark lozenges, blue
    strip(g, X, Y, 0, 19, 10, (t, d) => { const w = abs(t - 5); return d < 1 + w * .9 ? p.t : d < 3.4 + w * .9 ? (floor(t) % 1 ? p.b : p.b) : w * .95 + abs(d - 8.6) <= 4.4 ? p.t2 : d < 13.4 + (5 - w) * .7 ? p.i : p.d; }, 8.6);
    band(g, X, Y, 20, 31, p.d);
    // little panels with combs
    const cols = [[p.i, p.c, p.b], [p.a, p.b, p.d], [p.i, p.s, p.b], [p.k, p.d, p.c], [p.i, p.u, p.b], [p.s, p.i, p.k], [p.i, brick, p.b], [p.a, p.k, p.b], [p.b, p.k, p.i], [p.u, p.i, p.b], [p.k, p.b, p.i], [p.i, p.k, p.a], [p.s, p.a, p.t2], [p.k, brick, p.a]];
    const box = ([A, b, C], w) => art(w, 4, g => {
      B(g, -w, -4, w, 4, A);
      B(g, -w + 2, -1, w - 2, 1, C);
      for (let x = -w + 2; x <= w - 2; x += 3) { B(g, x, -2, x + 1, 2, C); }
      B(g, -w + 2, 0, w - 2, 0, b);
      for (let x = -w + 2; x <= w - 2; x += 3) { B(g, x, -1, x + 1, 1, b); }
      for (let x = -w + 1; x <= w; x += 3) { B(g, x, -4, x, -4, C); B(g, x, 4, x, 4, C); }
    });
    const bx = cols.map(c => box(c, 7)), co = cols.map(c => box(c, 4));
    let k = 0;
    ring(g, X - 25, Y - 25, 17, (g, x, y) => bx[(k++ * 5 + (k >> 3)) % 14].lay(g, x, y), (g, x, y, s) => co[(s * 3) % 14].lay(g, x, y));
    // the field, in the reds of several baths
    const reds = [p.g, p.g, p.b, p.g, brick, T(p.b, .02), brick, T(p.b, .01), p.g, brick, p.b, p.g, brick, T(p.b, .02)];
    { const R = rng(21); let c = p.b, x0 = 32 - X; while (x0 <= X - 32) { const w = 6 + floor(R() * 26); c = reds[floor(R() * reds.length)]; B(g, x0, 32 - Y, min(X - 32, x0 + w), Y - 32, c); x0 += w; } }
    strip(g, X, Y, 32, 39, 8, (t, d) => { const w = 4 - abs(t - 4); return d < w * .9 ? p.d : d < 2.2 + w * .9 ? p.i : 0; }, 34);
    // the lion: measured in hundredths of its own height
    const S = min((2 * x - 14) / 950, (2 * y - 10) / 545), ox = -712, oy = -427, Q = q => q.map(([a, b]) => [(a + ox) * S, (b + oy) * S]);
    const tail = [[1108, 520], [1112, 486], [1146, 486], [1150, 455], [1132, 412], [1104, 362], [1052, 312], [984, 278], [905, 262], [905, 234], [962, 234], [1042, 254], [1102, 302], [1152, 362], [1180, 445], [1180, 494], [1158, 526]], tip = [[782, 246], [854, 202], [912, 246], [854, 294]];
    const body = [[237, 268], [262, 250], [300, 248], [304, 214], [326, 186], [380, 162], [438, 180], [482, 206], [522, 250], [558, 292], [590, 340], [598, 403], [820, 405], [1050, 406], [1086, 440], [1112, 484], [1110, 520], [1108, 562], [1120, 610], [1112, 656], [1080, 690], [1042, 682], [1044, 656], [1066, 642], [1056, 602], [1030, 570], [970, 560], [930, 574], [892, 562], [906, 592], [910, 632], [882, 692], [816, 696], [810, 680], [832, 650], [856, 626], [850, 584], [836, 545], [680, 548], [526, 548], [500, 602], [450, 652], [430, 692], [384, 692], [384, 660], [402, 626], [416, 572], [414, 512], [402, 520], [396, 572], [370, 622], [358, 672], [336, 686], [300, 680], [302, 656], [320, 622], [326, 562], [332, 502], [298, 462], [304, 430], [322, 382], [262, 382], [254, 366], [286, 362], [270, 345], [240, 322]];
    for (const q of [tail, tip, body]) lines(g, Q(q), [[5, p.c]]);
    // the curls of the mane stand out in yellow
    for (const [a, b] of [[306, 222], [318, 196], [340, 178], [366, 164], [396, 160], [424, 172], [452, 188], [478, 204], [500, 226], [520, 250], [540, 274], [560, 296], [576, 320], [590, 346]]) { const [u, v] = Q([[a, b]])[0]; for (let i = 0; i < 3; i++) B(g, round(u) + i, round(v) - 4 + i, round(u) + i, round(v) - 2 + i, i % 2 ? p.c : p.k); }
    for (const q of [tail, tip, body]) { lines(g, Q(q), [[3, p.k]]); poly(g, Q(q), p.i); }
    const L = (q, w = 1, open = 1) => line(g, Q(q), w, p.k, open);
    clip(g, Q(body), () => {
      poly(g, Q([[230, 266], [262, 256], [270, 290], [262, 336], [236, 320]]), p.k);
      B(g, ...Q([[262, 262]])[0].map(round), ...Q([[270, 268]])[0].map(round), p.i);
      // the mane, like a wall of slanting bricks
      const M = [[402, 180], [470, 196], [520, 244], [556, 290], [592, 344], [602, 404], [602, 548], [520, 546], [470, 520], [420, 486], [394, 430], [402, 330]];
      clip(g, Q(M), () => { for (let j = -8; j < 18; j++) { const y0 = 150 + j * 31; L([[380, y0], [620, y0 + 118]]); for (let i = 0; i < 8; i++) { const u = 396 + i * 34 + (j % 2) * 15; L([[u, y0 + (u - 380) * .49], [u + 5, y0 + (u - 380) * .49 + 31]]); } } for (let i = 0; i < 9; i++) L([[540 + i * 8, 300 + i * 8], [602, 330 + i * 26]], 1); });
      L([[402, 190], [404, 330], [392, 372]]);
      // the beard: rows of upright threads
      for (let j = 0; j < 6; j++) L([[322 - j * 5, 376 + j * 15], [394, 376 + j * 15]], j % 2 ? 1 : 1);
      for (let i = 0; i < 9; i++) L([[322 + i * 9, 376], [306 + i * 11, 456 + (i % 3) * 12]]);
      L([[262, 372], [304, 376], [330, 372]]); L([[274, 352], [300, 344], [322, 354], [304, 368], [280, 362]], 1);
      // brow and curls
      L([[318, 212], [344, 200], [356, 210]], 1); L([[318, 236], [338, 240]], 2); L([[330, 190], [350, 178], [372, 176]]); L([[372, 170], [392, 178], [388, 192]]); L([[420, 184], [444, 192], [440, 210], [462, 214]]); L([[470, 214], [492, 228], [486, 244]]);
      // signs on the coat, one column after another
      const zz = (u, a, b) => { const q = []; for (let v = a, i = 0; v <= b; v += 17, i++) q.push([u + (i % 2 ? 16 : 0), v]); L(q); }, dash = (u, a, b, d = 14) => { for (let v = a; v <= b; v += 17) L([[u, v + 8], [u + d, v]], 2); }, fir = (u, v) => { L([[u, v], [u, v + 34]]); L([[u - 16, v + 34], [u, v + 8], [u + 16, v + 34]]); L([[u - 8, v + 34], [u, v + 18], [u + 8, v + 34]]); }, tri = (u, v) => L([[u - 11, v + 20], [u, v], [u + 11, v + 20]], 1, 0), dm = (u, v) => L([[u - 11, v], [u, v - 11], [u + 11, v], [u, v + 11]], 1, 0);
      zz(616, 420, 530); fir(662, 424); fir(662, 478); dash(700, 418, 524); zz(736, 414, 520); dash(766, 414, 530); zz(792, 414, 500); dm(796, 522); tri(828, 446); tri(828, 512); L([[818, 478], [822, 498], [834, 498], [838, 478]]);
      dash(852, 418, 440); tri(868, 452); dm(868, 494); dm(868, 520); zz(890, 436, 506); dm(898, 530); dash(930, 424, 530, 18); dash(948, 432, 500, 8); L([[968, 466], [976, 480], [984, 466]]); L([[968, 492], [976, 504], [984, 492]]); L([[970, 516], [970, 530], [982, 530], [982, 516]]);
      fir(1026, 446); L([[1010, 498], [1026, 512], [1042, 498]]); zz(1050, 450, 540); dash(1072, 420, 440); dash(1088, 520, 560); dash(1062, 580, 640, 18); dash(880, 560, 620, 14); dash(1086, 590, 650, 12);
      // toes
      for (const [a, b] of [[312, 668], [326, 668], [340, 662], [396, 678], [410, 680], [424, 676], [824, 684], [840, 684], [856, 680], [1052, 678], [1066, 676], [1080, 674]]) L([[a, b], [a + 3, b + 14]]);
      L([[404, 470], [440, 440]], 1); { const [u, v] = Q([[430, 472]])[0]; nest(g, round(u), round(v), [[3, p.k]]); }
      L([[416, 520], [432, 500], [470, 520], [520, 552]]);
    });
    // the sign on the cheek
    { const [u, v] = Q([[362, 278]])[0].map(round), r = max(4, round(24 * S));
      for (let i = -r; i <= r; i += 2) { const e = r - abs(i); B(g, u + i, v - e - 3, u + i, v + e + 3, p.b); }
      nest(g, u, v, [[r, p.b]]); const a = max(2, round(r * .5));
      B(g, u - a, v, u + a, v, p.d); B(g, u, v - a, u, v + a, p.d); B(g, u, v - a, u + a - 1, v - a, p.d); B(g, u + a, v, u + a, v + a - 1, p.d); B(g, u - a + 1, v + a, u, v + a, p.d); B(g, u - a, v - a + 1, u - a, v, p.d); }
    // rings on the tail, chevrons on its tuft
    clip(g, Q(tail), () => { for (const [a, b] of [[930, 248], [962, 252], [994, 264], [1026, 278], [1054, 296], [1080, 318], [1104, 344], [1124, 372]]) L([[a, b - 22], [a + 14, b + 22]], 1); });
    clip(g, Q(tip), () => { for (let i = 0; i < 6; i++) L([[912, 206 + i * 3], [800 + i * 16, 247], [912, 288 - i * 3]]); });
    for (let i = 0; i < 8; i++) for (const s of [1, -1]) { const u = 796 + i * 14, [a, b] = Q([[u, 247 + s * (i < 4 ? 14 + i * 10 : 80 - i * 9)]])[0].map(round); B(g, a, b - (s > 0 ? 0 : 2), a, b + (s > 0 ? 2 : 0), p.c); }
    // the octagon with its hooks
    { const [u, v] = Q([[692, 264]])[0].map(round), s = S, H = [[0, -66], [58, -34], [58, 34], [0, 66], [-58, 34], [-58, -34]], O = (q, f = 1) => q.map(([a, b]) => [u + a * s * f, v + b * s * f]);
      poly(g, O(H, 1.06), p.c); poly(g, O(H), p.k); poly(g, O(H, .95), p.t2);
      for (const a of [1, -1]) for (const b of [1, -1]) { line(g, O([[a * 14, b * 18], [a * 32, b * 32], [a * 46, b * 24], [a * 42, b * 12]]), 2, p.i, 1); line(g, O([[0, b * 18], [0, b * 44], [a * 14, b * 52]]), 2, p.i, 1); }
      for (const [r, c] of [[26, p.c], [22, p.d], [15, p.s], [9, p.b], [3, p.i]]) poly(g, O([[-r, -r * .45], [-r * .45, -r], [r * .45, -r], [r, -r * .45], [r, r * .45], [r * .45, r], [-r * .45, r], [-r, r * .45]]), c); }
    for (const b of [220, 285]) { const [u, v] = Q([[1190, b]])[0].map(round); B(g, u - 1, v - 4, u + 1, v + 4, p.k); for (let i = -4; i <= 4; i += 2) B(g, u - 1 + ((i + 4) / 2) % 2, v + i, u + ((i + 4) / 2) % 2, v + i, p.c); }
  });
  for (let i = 0; ex + i <= X || ey + i <= Y; i++) { band(g, X, Y, i, i, i ? p.t : p.k); if (i > 3) break; }
  yield;
  ribs(g, X, Y);
  yield;
}
/* a boteh with a stepped edge, its tip to the right */
const jag = (A, C, K, f) => art(24, 17, g => {
  const q = [[-22, 4], [-14, 14], [2, 13], [14, 6], [21, -6], [22, -13], [15, -9], [4, -12], [-10, -11], [-18, -6]];
  for (const [a, b] of [[-17, -11], [-9, -15], [0, -16], [-20, 11], [-9, 16], [3, 15], [12, 11]]) dia(g, a, b, 2, 2, K);
  poly(g, q, K); poly(g, size(q, .84), A); poly(g, size(q, .66), f);
  line(g, size([[-22, 4], [-10, 9], [4, 7], [14, -1], [2, -5], [-12, -5]], .5), 2, C); B(g, -2, 0, 2, 2, A);
});
function* chegini(g, X, Y, p) {
  B(g, -X, -Y, X, Y, p.k);
  strip(g, X, Y, 1, 8, 9, (t, d) => d == 0 || d == 7 ? p.k : (t + d * 1.3) % 9 < 5 ? p.b : p.c);
  band(g, X, Y, 9, 40, p.d);
  band(g, X, Y, 9, 9, p.c); band(g, X, Y, 40, 40, p.c);
  // a broken stem with a leaf in every bend
  strip(g, X, Y, 10, 39, 52, (t, d) => { const m = t < 26 ? t : 52 - t, z = 6 + m * .66; return abs(d - z) < 1.6 ? p.a : abs(d - z) < 2.8 ? p.k : 0; });
  const leaf = (A, b) => art(9, 7, g => { poly(g, [[-9, 5], [-7, -3], [0, -7], [8, -6], [9, 0], [3, 3], [-2, 7]], A); line(g, [[-6, 3], [0, -2], [6, -3]], 1, b, 1); B(g, -1, 0, 1, 1, b); }, p.k), lf = [leaf(p.b, p.i), leaf(p.a, p.b), leaf(p.b, p.c), leaf(p.t2, p.i)], st = knit(bm(`..A.. .ABA. ABCBA .ABA. ..A..`), { A: p.a, B: p.b, C: p.i }, p.k);
  ring(g, X - 25, Y - 25, 26, (g, x, y, i) => { lf[(i * 3 + (i >> 3)) % 4].lay(g, x, y + (i % 2 ? -7 : 7), 0, i % 2 ? 1 : -1); }, (g, x, y) => { B(g, x - 14, y - 14, x + 14, y + 14, p.d); octo(12, p.a, p.b, p.i, p.k, 1).lay(g, x, y); });
  strip(g, X, Y, 41, 54, 11, (t, d) => d == 0 || d == 13 ? p.k : d == 1 || d == 12 ? p.t2 : (t + d * 1.1) % 11 < 5 ? p.c : (t + d * 1.1) % 11 < 6.4 ? p.t2 : p.a);
  const x = X - 55, y = Y - 55;
  abrash(g, -x, -y, x, y, p.g, .03, 8);
  yield;
  const mask = [], lay = (s, X, Y, r = 0, f = 1) => { s.lay(g, X, Y, r, f); mask.push([s, X, Y, r, f]); };
  // a file of botehs all round
  const J = [jag(p.c, p.a, p.d, p.g), jag(p.a, p.c, p.k, p.b), jag(p.c, p.a, p.d, p.t2)], nx = round((2 * x - 50) / 56), ny = round((2 * y - 60) / 44);
  for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) lay(J[(i + (s > 0 ? 1 : 0)) % 3], round((i - nx / 2) * (2 * x - 56) / nx), s * (y - 22), 0, 1);
  for (let j = 1; j < ny; j++) for (const s of [-1, 1]) lay(J[(j + (s > 0 ? 2 : 0)) % 3], s * (x - 28), round((j - ny / 2) * (2 * y - 44) / ny), 0, 1);
  yield;
  // two stepped medallions with the four-armed device
  const A = min(142, round((x - 60) / 2 - 12)), H = min(104, round(y * .43)), cx = round((x - 56) / 2 + 2), Q = quad([[A, 0], [A, round(H * .26)], ...steps([A - 22, round(H * .26)], [round(A * .2), H - 12], 4, 0), [round(A * .2), H], [0, H]].filter((q, i, l) => !i || q[0] != l[i - 1][0] || q[1] != l[i - 1][1]));
  const med = art(A + 4, H + 4, g => {
    lines(g, Q, [[9, p.k], [7, p.c], [3, p.k]]); poly(g, Q, p.d);
    const s = min(A / 142, H / 112) * 1.04, P = q => q.map(([a, b]) => [a * s, b * s]);
    // spear heads on the long axis
    for (const e of [1, -1]) { const q = P([[52, 0], [64, -14], [88, -18], [112, -10], [122, 0], [112, 10], [88, 18], [64, 14]]).map(([a, b]) => [a * e, b]); lines(g, q, [[5, p.c]]); poly(g, q, p.d); const r = P([[70, 0], [90, -8], [110, 0], [90, 8]]).map(([a, b]) => [a * e, b]); lines(g, r, [[3, p.k]]); poly(g, r, p.c); lines(g, P([[46, 0], [70, 0]]).map(([a, b]) => [a * e, b]), [[3, p.c]], 1); }
    const body = quad(P([[52, 0], [36, -14], [28, -26], [36, -34], [56, -34], [60, -28], [68, -30], [68, -46], [44, -48], [40, -58], [26, -66], [14, -58], [22, -46], [12, -34], [8, -28], [0, -28]]).map(([a, b]) => [a, b]));
    const Q4 = body;
    lines(g, Q4, [[5, p.k], [3, p.c]]); poly(g, Q4, p.i);
    const inn = quad(P([[40, 0], [22, -15], [0, -15]])); lines(g, inn, [[3, p.b]]); poly(g, inn, p.d);
    const i2 = quad(P([[30, 0], [16, -8], [0, -8]])); lines(g, i2, [[1, p.c]]); poly(g, i2, p.b); B(g, -round(12 * s), -1, round(12 * s), 1, p.d);
    for (const e of [1, -1]) for (const f of [1, -1]) { const [u, v] = [round(34 * s) * e, round(48 * s) * f]; nest(g, u, v, [[4, p.b], [2, p.k]]); line(g, P([[48 * e, -34 * f], [48 * e, -46 * f]]), 1, p.b, 1); }
    const net = knit(bm(`...A ..AK .AKB AKBK .AKB ..AK ...A`, 'h'), { A: p.c, B: p.i, K: p.b }); for (const f of [1, -1]) { net.lay(g, 0, f * (H - 26)); }
  });
  for (const s of [1, -1]) lay(med, s * cx, 0);
  // what joins them, and the small lozenges on hooks
  const joint = art(24, 20, g => { lines(g, [[-24, 0], [-12, 0], [0, -13], [12, 0], [24, 0], [12, 0], [0, 13], [-12, 0]], [[5, p.k], [3, p.c]]); nest(g, 0, 0, [[7, p.k], [5, p.d], [2, p.c]]); });
  const hook = art(20, 24, g => { for (const e of [1, -1]) lines(g, [[e * 3, 24], [e * 3, 8], [e * 17, -6], [e * 17, -16]], [[4, p.t2], [2, p.c]], 1); lines(g, [[0, -20], [9, -10], [0, 0], [-9, -10]], [[4, p.t2], [2, p.c]]); nest(g, 0, -10, [[3, p.d]]); });
  if (2 * (cx - A) > 56) lay(joint, 0, 0);
  for (const s of [1, -1]) { for (const f of [1, -1]) { hook.lay(g, s * cx, f * (H + 32), f < 0 ? 0 : 2); mask.push([hook, s * cx, f * (H + 32), f < 0 ? 0 : 2, 1]); } if (x - cx - A > 106) lay(joint, s * (cx + A + 30), 0); }
  yield;
  // flowering trees that lie along the carpet, dark leaves outlined in ochre
  const tree = art(82, 34, g => {
    line(g, [[-82, 0], [50, 0]], 3, p.k, 1); for (let i = -80; i < 50; i += 4) B(g, i, 0, i + 1, 0, p.c);
    const fan = (u, v, a) => { const c = cos(a), s = sin(a), R = q => q.map(([m, n]) => [u + m * c - n * s, v + m * s + n * c]); for (const q of [[[0, 0], [5, -10], [12, -14], [17, -8], [23, -9], [31, 0], [23, 9], [17, 8], [12, 14], [5, 10]]]) { lines(g, R(q), [[4, p.c]]); poly(g, R(q), p.d); line(g, R([[2, 0], [26, 0]]), 1, p.t, 1); line(g, R([[8, 0], [16, -9]]), 1, p.t, 1); line(g, R([[8, 0], [16, 9]]), 1, p.t, 1); } };
    fan(48, 0, 0);
    for (const e of [1, -1]) { line(g, [[-2, 0], [10, e * 12]], 1, p.c, 1); line(g, [[-52, 0], [-40, e * 12]], 1, p.c, 1); fan(4, e * 18, e * .2); fan(-48, e * 18, e * .2); }
  });
  const link = art(13, 9, g => { lines(g, [[-10, 6], [-3, 2], [3, -2], [10, -6]], [[5, p.k], [3, p.i]], 1); for (const e of [1, -1]) nest(g, e * 9, -e * 5, [[4, p.k], [3, p.c], [1, p.k]]); });
  const v1 = y - 86, nt = max(1, floor((2 * x - 100) / 178));
  for (const f of [1, -1]) {
    for (let i = 0; i < nt; i++) { const u = round((i - (nt - 1) / 2) * (2 * x - 84) / nt); if (v1 - 34 > H + 6 || abs(abs(u) - cx) > 100) lay(tree, u, f * v1); }
    if (2 * (cx - A * .42) > 180) lay(tree, 0, f * round(H * .62 + 14));
  }
  yield;
  const tri = (a, b) => art(6, 5, g => { for (let i = -6; i <= 5; i++) B(g, i, -round((i + 6) * .42), i, round((i + 6) * .42), i < -1 ? b : a); }, p.t2), tris = [tri(p.c, p.a), tri(p.i, p.c), tri(p.d, p.b), tri(p.b, p.c), tri(p.a, p.b), tri(p.d, p.d)];
  const chains = [[0, 2, 5], [1, 0, 2], [3, 4, 5], [4, 5, 1]].map(l => art(22, 6, g => { l.forEach((k, i) => tris[k].lay(g, -14 + i * 14, 0)); }));
  const bud = art(8, 6, g => { nest(g, -2, 0, [[5, p.d]]); nest(g, 4, -3, [[3, p.d]]); nest(g, 4, 3, [[3, p.d]]); B(g, -5, 0, 3, 0, p.c); }), net = knit(bm(`..A.. .A.A. A.B.A .A.A. ..A..`), { A: p.t2, B: p.c });
  const free = b => { B(b, -x + 3, -y + 3, x - 3, y - 3, '#000'); b.globalCompositeOperation = 'destination-out'; for (const [s, X, Y, r, f] of mask) for (const [i, j] of [[0, 0], [3, 0], [-3, 0], [0, 3], [0, -3]]) s.lay(b, X + i, Y + j, r, f); b.globalCompositeOperation = 'source-over'; };
  pack(g, x, y, free, [{ s: [link], n: 40, gap: 5, tries: 3000, flip: 1 }, { s: [bud], n: 70, gap: 5, tries: 5000 }, { s: chains, n: 170, gap: 4, tries: 16000 }, { s: tris, n: 160, gap: 4, tries: 16000 }, { s: [net], n: 90, gap: 3, tries: 7000 }], 5);
  yield;
}
designs['amaleh'] = {
  fa: 'عمله', en: 'Amaleh', from: 'Firuzabad and Khonj, Fars', type: 'amaleh',
  like: ['https://www.essiecarpets.com/product/kilim-qashqai-12/', 'https://golchehcarpet.com/%D8%A8%D8%A7-%D8%A8%D9%87%D8%AA%D8%B1%DB%8C%D9%86-%D9%82%D8%A7%D9%84%DB%8C%D8%A8%D8%A7%D9%81%D8%A7%D9%86-%D8%A7%DB%8C%D9%84-%D9%82%D8%B4%D9%82%D8%A7%DB%8C%DB%8C-%D8%A2%D8%B4%D9%86%D8%A7-%D8%B4%D9%88/'],
  tone: ['crimson', 'brick'],
  dyes: [
    { k: '#2B1B1C', f: '#7E1E30', g: '#9E2A40', t: '#1F3328', u: '#5E6A8C', d: '#22466E', a: '#D8A878', b: '#B03A3C', c: '#E0A85C', s: '#6E9464', t2: '#3A2020', i: '#EFE6CF' },
    { k: '#1C1418', f: '#6A2618', g: '#A8472C', t: '#3E4C6E', u: '#8C3822', d: '#1E2238', a: '#E2A668', b: '#C2562E', c: '#D98A3C', s: '#7A6A3A', t2: '#5A2018', i: '#F0DDB4' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? chegini : lionKilim)(b, X, Y, p); }); },
};
/* ---------- more small figures of the Fars looms ---------- */
/* what a field already holds, as a mask for `pack`; pad: knots of air round it */
const kept = (inside, mask, pad = 3) => b => { inside(b); b.globalCompositeOperation = 'destination-out'; for (const [s, X, Y, r = 0, f = 1] of mask) for (const [i, j] of [[0, 0], [pad, 0], [-pad, 0], [0, pad], [0, -pad]]) s.lay(b, X + i, Y + j, r, f); b.globalCompositeOperation = 'source-over'; };
const inlay = (g, mask) => (s, X, Y, r = 0, f = 1) => { s.lay(g, X, Y, r, f); mask.push([s, X, Y, r, f]); };
const bot = (A, b, K) => knit(bm(`.......... ......AAA. .....AAAAA ......AAAA ...AAAAAAA ..AABBBAAA .AABBABBAA .AABAAABAA .AABBBBAA. ..AAAAAA.. ...AAAA... ..........`), { A, B: b }, K);
const chk = (A, b, K, u = 3) => art(2 * u + 1, 2 * u + 1, g => { for (const [x, y, c] of [[0, -u - 1, A], [0, u + 1, A], [-u - 1, 0, b], [u + 1, 0, b]]) dia(g, x, y, u - 1, u - 1, c); dia(g, 0, 0, 1, 1, K); dia(g, -u - 1, 0, 0, 0, A); dia(g, u + 1, 0, 0, 0, A); }, K);
const four = (A, b, K) => art(5, 5, g => { for (const x of [-3, 3]) for (const y of [-3, 3]) B(g, x - 2, y - 2, x + 2, y + 2, A); B(g, -5, 0, 5, 0, K); B(g, 0, -5, 0, 5, K); B(g, -1, -1, 1, 1, b); }, K);
const tile = (A, C, D, K) => art(13, 13, g => { B(g, -5, -13, 5, 13, A); B(g, -13, -5, 13, 5, A); for (const e of [1, -1]) { B(g, e * 5, -13, e * 5, 13, K); B(g, -13, e * 5, 13, e * 5, K); B(g, -4, e * 9, 4, e * 9, T(A, -.09)); B(g, e * 9, -4, e * 9, 4, T(A, -.09)); } B(g, -5, -5, 5, 5, K); B(g, -4, -4, 4, 4, C); B(g, -2, -2, 2, 2, K); B(g, -1, -1, 1, 1, D); }, K);
/* a round flower of small stones: petals of two dyes round a wheel */
const wheel = (r, A, b, C, K, n = 8) => rule(r, r, (x, y) => { const d = hypot(x, y), t = (atan2(y, x) / TAU * n + n + .25) % 1, w = floor(((atan2(y, x) / TAU * n + n + .25)) % n); if (d > r + .3 - (t < .12 || t > .88 ? 1.4 : 0)) return 0; if (d > r - 1.1) return K; if (d < r * .2) return C; if (d < r * .32) return K; return t < .14 ? K : d > r * .64 && d < r * .74 ? K : (w % 2) != (d > r * .7) ? A : b; });
const hen = (A, b, K) => knit(bm(`.........A.. ........ABA. ........AAAA A.......AA.. AA.....AAA.. AAAAAAAAA... .AABBBAAA... .AAABBAA.... ..AAAAA..... ...A..A..... ...A..A..... ..AA.AA.....`), { A, B: b }, K);
const chick = (A, K) => knit(bm(`....AA. ....AAA A..AA.. AAAAA.. .AAAA.. ..AA... ..A.A.. ..A.A..`), { A }, K);
/* a crowned flower on a stem with two arms */
const crown = (A, b, C, I, K) => art(26, 38, g => {
  poly(g, [[-15, 6], [-18, -22], [-12, -14], [-9, -28], [-4, -18], [0, -34], [4, -18], [9, -28], [12, -14], [18, -22], [15, 6]], A);
  for (const [w, c] of [[4, K], [2, I]]) line(g, [[-12, -8], [0, -19], [12, -8]], w, c, 1);
  poly(g, [[-8, 2], [-6, -6], [0, -13], [6, -6], [8, 2], [3, 0], [0, 3], [-3, 0]], C); dia(g, 0, -4, 2, 2, b);
  lines(g, [[0, 6], [0, 36]], [[3, A]], 1); B(g, -9, 36, 9, 37, A);
  for (const e of [1, -1]) { lines(g, [[0, 26], [e * 21, 10]], [[4, A], [2, I]], 1); }
  nest(g, 0, 12, [[8, K], [7, I], [4, C], [2, b]]);
}, K);
/* two leaves like wings on an arrow head */
const wing = (A, b, I, K) => art(17, 15, g => { poly(g, [[-16, 0], [0, 14], [16, 0], [8, -1], [0, -8], [-8, -1]], A); for (const e of [1, -1]) lines(g, [[e * 5, -2], [e * 15, -12]], [[3, K], [1, I]], 1); nest(g, 0, 1, [[5, I], [3, b], [1, A]]); }, K);
/* a feather as a comb: a slanting bar with teeth on one side */
const quill = (A, b, I, K) => art(38, 24, g => { const q = [[-37, 17], [-26, 20], [36, -16], [30, -22], [20, -22]]; for (let i = 0; i < 9; i++) { const x = -24 + i * 6.6, y = 17 - i * 3.9; poly(g, [[x, y], [x + 7, y - 4], [x + 6, y + 8 - (i % 2)]], b); } poly(g, q, A); for (let i = 0; i < 15; i++) line(g, [[-31 + i * 4, 16 - i * 2.35], [-27 + i * 4, 10 - i * 2.35]], 1, T(A, .14), 1); line(g, [[-30, 18], [32, -18]], 1, I, 1); }, K);
/* the tall fowl with a crest and a long neck */
const crane = (A, b, I, K) => art(42, 30, g => {
  poly(g, [[-40, -12], [-34, -9], [-32, -18], [-25, -11], [-20, -20], [-14, -8], [-10, -4], [-2, -6], [26, -8], [30, -14], [40, -12], [38, -4], [30, -2], [4, 1], [-2, 8], [-14, 12], [-26, 8], [-36, 4], [-30, 0], [-40, -2], [-34, -6]], A);
  lines(g, [[-6, 0], [-16, -1], [-16, 6], [-9, 5]], [[1, I]], 1); B(g, 33, -10, 34, -9, I); B(g, 2, -4, 20, -4, b);
  for (const x of [-18, -10]) { line(g, [[x, 10], [x + 2, 26]], 2, A, 1); B(g, x, 26, x + 7, 27, A); }
}, K);
/* a bare tree of straight branches; n pairs */
const twigs = (A, b, I, K, n = 4) => art(24, 40, g => { lines(g, [[0, 38], [0, -30]], [[3, A]], 1); for (let i = 0; i < n; i++) for (const e of [1, -1]) { const y = 22 - i * 13, w = 19 - i * 3; lines(g, [[0, y], [e * w, y - 11]], [[3, A], [1, i % 2 ? I : b]], 1); dia(g, e * w, y - 12, 2, 2, b); } for (let y = -26; y < 36; y += 4) B(g, 0, y, 0, y + 1, I); nest(g, 0, -33, [[6, A], [4, I], [2, b]]); }, K);
/* the great hook of the Qashqai device, laid along the edge of a medallion */
const hooky = (A, K, s = 1) => art(27, 24, g => { for (const [w, c] of [[8, K], [6, A]]) { line(g, [[-26, 0], [10, 0]], w, c, 1); for (const e of [1, -1]) line(g, [[8, 0], [8, e * 18], [22, e * 18], [22, e * 8], [15, e * 8]], w, c, 1); } });
/* the tribal device: a body with four animal heads and hooks. a: half its length; s: 1 whole; dyes A body, b its heart, C in the heart, I edge */
const device = (a, A, b, C, I, K, D) => { const s = a / 60, P = q => q.map(([x, y]) => [x * s, y * s]); return art(ceil(62 * s), ceil(50 * s), g => {
  const q = quad(P([[60, 0], [48, -9], [44, -15], [50, -20], [54, -24], [54, -38], [38, -41], [35, -32], [44, -31], [44, -27], [34, -25], [26, -32], [22, -43], [10, -44], [8, -34], [15, -28], [12, -22], [6, -20], [0, -20]]));
  lines(g, q, [[5, K], [3, I]]); poly(g, q, A);
  const h = quad(P([[34, 0], [27, -8], [15, -14], [0, -15]])); lines(g, h, [[3, I]]); poly(g, h, b);
  const e = quad(P([[24, 0], [12, -8], [0, -9]])); lines(g, e, [[1, K]]); poly(g, e, C); nest(g, 0, 0, [[round(6 * s), K], [round(5 * s), I], [round(3 * s), D]]);
  for (const x of [1, -1]) { dia(g, x * round(16 * s), 0, round(3 * s), round(3 * s), D); for (const y of [1, -1]) { nest(g, ...P([[x * 15, y * 38]])[0].map(round), [[2, I], [0, K]]); nest(g, ...P([[x * 47, y * 34.5]])[0].map(round), [[1, I]]); } }
}); };
/* narrow stripes of the Fars borders; each fills the depth from a on and says where the next begins */
const mitre = (g, X, Y, a, c1, c2, K) => { strip(g, X, Y, a, a + 4, 6, (t, d) => d == 0 || d == 4 ? K : (t + d) % 6 < 3 ? c1 : c2); return a + 5; };
const fillets = (g, X, Y, a, l) => { for (const c of l) { band(g, X, Y, a, a, c); a++; } return a; };
/* a file of small botehs with a cross between each two */
const botRow = (g, X, Y, a, wd, st, gd, S, K, cross) => { band(g, X, Y, a, a + wd - 1, gd); const m = a + (wd - 1) / 2 | 0; ring(g, X - m, Y - m, st, (g, x, y, i, n, s) => { S[(i * 7 + s * 2 + (i >> 2)) % S.length].lay(g, x, y, 0, i % 2 && !cross ? -1 : 1); }, (g, x, y, s) => S[s % S.length].lay(g, x, y)); if (cross) ring(g, X - m, Y - m, st, (g, x, y) => { const e = (wd >> 1) - 3; for (const f of [1, -1]) line(g, [[x + st / 2 - 3, y - e * f], [x + st / 2 + 3, y + e * f]], 1, cross, 1); }, (g, x, y) => 0); return a + wd; };
/* a broken stem with a square flower in every bend */
const meander = (g, X, Y, a, wd, per, gd, c1, c2, fl, K) => { band(g, X, Y, a, a + wd - 1, gd); strip(g, X, Y, a, a + wd - 1, per, (t, d) => { const h = per / 2, u = t < h ? t : per - t, z = 3 + (wd - 7) * min(1, max(0, (u - h * .22) / (h * .56))), e = abs(d - z); return e < 1.5 ? (floor(t / h) ? c1 : c2) : e < 2.6 ? K : 0; }, a + wd / 2); const m = a + (wd - 1) / 2; ring(g, X - floor(m), Y - floor(m), per / 2, (g, x, y, i, n, s) => fl[(i + s) % fl.length].lay(g, x, y + (i % 2 ? 1 : -1) * round(wd * .2)), (g, x, y, s) => fl[s % fl.length].lay(g, x, y), 2); return a + wd; };

/* ================= 3. Shesh Boluki: two joined diamonds among fowl; a stepped medallion in slanting rows of flowers ================= */
function* sheshFowl(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, L = p.t2, S = p.s;
  B(g, -X, -Y, X, Y, K);
  // checks, then botehs on apricot, a stem on red, botehs on blue, with fine dotted lines between
  const dot = (g, a) => { strip(g, X, Y, a, a + 3, 4, (t, d) => d == 0 || d == 3 ? K : t < 2 ? I : N); return a + 4; };
  let a = 1;
  strip(g, X, Y, a, a + 16, 18, (t, d) => { const j = floor(d / 6), u = t % 9, k = (floor(t / 9) + j) % 2, e = u >= 2 && u < 7 && d % 6 > 0 && d % 6 < 5 && (floor(u) + d) % 2; return d % 6 == 5 ? K : k ? e ? j == 1 ? K : R : I : e ? I : j == 1 ? R : N; });
  a += 17; a = dot(g, a);
  const bo = [[R, I], [N, I], [R, O], [K, R], [O, R], [L, I], [R, N]].map(([A, b]) => bot(A, b, K)), bi = [[R, I], [O, R], [I, R], [L, I], [R, O], [K, O]].map(([A, b]) => bot(A, b, A == K ? I : K));
  a = botRow(g, X, Y, a, 19, 19, p.a, bo, K, N); a = dot(g, a);
  a = meander(g, X, Y, a, 25, 44, R, K, O, [four(L, I, K)], O);
  a = fillets(g, X, Y, a, [K, I, K, R, K, I, K]);
  a = botRow(g, X, Y, a, 19, 20, N, bi, I, L); a = fillets(g, X, Y, a, [K, I, K, R, K, I]);
  const x = X - a, y = Y - a;
  // the corners first, then the light field with its toothed edge
  B(g, -x, -y, x, y, N);
  const th = 20, nz = max(2, round(x * .62 / 24)), hx = round(x * .62 / nz) * nz, zz = []; for (let i = -nz; i <= nz; i++) zz.push([i * hx / nz, -y + 26 + ((i + nz) % 2 ? th : 0)]);
  const E = [...zz, [x - 2, -round(y * .34)], [x - 2, round(y * .34)], ...zz.map(([u, v]) => [u, -v]).reverse(), [-x + 2, round(y * .34)], [-x + 2, -round(y * .34)]].map(([u, v]) => [round(u), round(v)]);
  lines(g, E, [[15, R], [13, K], [11, L]]);
  { let n = 0; line(g, E, 9, I); const q = [...E, E[0]]; for (let i = 0; i + 1 < q.length; i++) { const [u, v] = q[i], [w, z] = q[i + 1], l = hypot(w - u, z - v), m = floor(l / 7); for (let k = 0; k < m; k++, n++) { const f = (k + .5) / m, X0 = round(u + (w - u) * f), Y0 = round(v + (z - v) * f); dia(g, X0, Y0, 3, 3, n % 2 ? K : R); } } }
  lines(g, E, [[5, K], [3, O], [1, R]]); poly(g, E, p.g);
  yield;
  // two diamonds and three lesser ones along the middle line
  const h1 = round(y * .56), A1 = round(min(h1 * 1.18, (x - 40) * .4)), h2 = round(h1 * .4), A2 = round(A1 * .38), nk = 13, st = (a, b, w) => { const o = [], n = max(1, round(abs(b[0] - a[0]) / 6)); for (let i = 0; i <= n; i++) o.push([round(a[0] + (b[0] - a[0]) * i / n), round(a[1] + (b[1] - a[1]) * i / n)]); return o; };
  const cut = (A, h) => round(A * (1 - nk / h)), c1 = A2 * (1 - nk / h2) + A1 * (1 - nk / h1), up = [];
  // the outline above the middle line, from left to right
  for (const [cx, A, h] of [[-2 * c1, A2, h2], [-c1, A1, h1], [0, A2, h2], [c1, A1, h1], [2 * c1, A2, h2]]) { const o = cut(A, h); up.push([cx - (cx == -2 * c1 ? A : o), cx == -2 * c1 ? 0 : -nk], [cx, -h], [cx + (cx == 2 * c1 ? A : o), cx == 2 * c1 ? 0 : -nk]); }
  const sc = min(1, (x - 26) / (2 * c1 + A2)), Q0 = up.map(([u, v]) => [u * sc, v]), Q = [...Q0, ...Q0.slice(1, -1).map(([u, v]) => [u, -v]).reverse()].map(([u, v]) => [round(u), round(v)]);
  lines(g, Q, [[21, K], [19, O], [15, K], [13, I]]);
  { const q = [...Q, Q[0]]; let n = 0; for (let i = 0; i + 1 < q.length; i++) { const [u, v] = q[i], [w, z] = q[i + 1], l = hypot(w - u, z - v), m = floor(l / 9); for (let k = 0; k < m; k++, n++) { const f = (k + .5) / m, d = 4.5, nx = (z - v) / l, ny = (u - w) / l; dia(g, round(u + (w - u) * f + nx * d), round(v + (z - v) * f + ny * d), 2, 2, n % 2 ? K : N); } } }
  lines(g, Q, [[7, K], [5, N], [3, I]]); poly(g, Q, R);
  yield;
  const mask = [], lay = inlay(g, mask), cl = round(c1 * sc);
  const dev = device(round(min(A1 * sc * .52, h1 * .74)), N, p.a, O, I, K, R), bean = art(8, 16, g => { poly(g, [[-3, -15], [3, -14], [7, -4], [7, 8], [2, 15], [-5, 13], [-7, 4], [-5, -6]], I); for (const [u, v] of [[0, -9], [1, -2], [-1, 4], [2, 9]]) { dia(g, u, v, 1, 1, R); } }, K), stone = art(15, 15, g => { for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (abs(i) + abs(j) <= 2) { dia(g, i * 6, j * 6, 3, 3, I); dia(g, i * 6, j * 6, 2, 2, (i + j) & 1 ? O : R); } }, K), honey = art(9, 9, g => { for (const [u, v] of [[-5, -4], [0, -6], [5, -4], [-5, 4], [0, 6], [5, 4], [0, 0]]) { B(g, u - 2, v - 2, u + 2, v + 2, K); B(g, u - 1, v - 1, u + 1, v + 1, O); } }, N);
  for (const s of [-1, 1]) { dev.lay(g, s * cl, 0); const r = h1 * .7; for (const e of [1, -1]) { bean.lay(g, s * cl + e * round(A1 * sc * .2), -round(h1 * .62) * e, 1); bean.lay(g, s * cl + e * round(A1 * sc * .2) * -1, -round(h1 * .62) * e, 1); stone.lay(g, s * cl + e * round(A1 * sc * .7), 0); nest(g, s * cl, e * round(h1 * .8), [[7, I], [5, N], [3, O], [1, K]]); } }
  for (const c of [-2, 0, 2]) for (const [u, v] of [[-14, 0], [14, 0], [0, -13], [0, 13]]) honey.lay(g, round(c * cl) + round(u * min(1, A2 / 50)), round(v * h2 / 44));
  yield;
  const field = b => { poly(b, E, '#000'); b.globalCompositeOperation = 'destination-out'; line(b, E, 13, '#000'); poly(b, Q, '#000'); line(b, Q, 27, '#000'); b.globalCompositeOperation = 'source-over'; };
  const hk = hooky(O, K), up1 = h1 + 34;
  for (const s of [-1, 1]) for (const e of [-1, 1]) if (h1 + 60 < y - 46) lay(hk, s * cl, e * (h1 + 34), e > 0 ? 1 : 3);
  const cr = crown(N, R, O, I, K), cr2 = crown(L, N, O, I, K), cn = crane(R, O, I, K), ql = quill(N, R, I, K), tw = twigs(N, R, I, K), tw2 = twigs(R, O, I, K, 5);
  const w = [wheel(12, R, p.g, O, K, 8), wheel(11, N, R, I, K, 8), wheel(12, O, R, N, K, 10), octo(11, R, I, O, K, 3), octo(11, N, O, R, K, 1), wheel(9, R, I, N, K, 6)], ti = [tile(O, R, L, K), tile(R, L, O, K)], ck = [[R, O], [R, N], [N, O], [R, p.a], [N, R], [O, L]].map(([A, b]) => chk(A, b, K)), wn = [wing(R, O, I, K), wing(p.a, R, N, K), wing(L, R, O, K)];
  const free = () => kept(field, mask, 3), dn = X > Y * 1.7 ? 1.3 : 1;
  // the three long-necked fowl, then flowers, feathers and trees, and the small things last
  pack(g, x, y, free(), [{ s: [cn], n: 3, gap: 7, tries: 2600, flip: 1 }, { s: [cr, cr2], n: 9 * dn, gap: 6, tries: 6000 }, { s: [ql], n: 6 * dn, gap: 5, tries: 3000, flip: 1 }, { s: [tw, tw2], n: 5 * dn, gap: 5, tries: 4000 }, { s: w, n: 26 * dn, gap: 6, tries: 6000 }, { s: ti, n: 8 * dn, gap: 5, tries: 3000 }, { s: wn, n: 14 * dn, gap: 5, tries: 5000 }, { s: [hen(K, R, 0), chick(K, 0), chick(R, K), hen(p.a, R, K)], n: 34 * dn, gap: 4, tries: 9000, flip: 1 }, { s: ck, n: 120 * dn, gap: 4, tries: 16000 }, { s: [bot(O, R, K), bot(R, O, K), bot(L, I, K)], n: 60, gap: 4, tries: 9000, flip: 1 }, { s: [four(R, O, K)], n: 30, gap: 3, tries: 4000 }, { s: [knit(bm('.A. ABA .A.'), { A: R, B: O }), knit(bm('.A. ABA .A.'), { A: O, B: R })], n: 160, gap: 4, tries: 9000 }], 3);
  yield;
  const corner = b => { B(b, -x + 2, -y + 2, x - 2, y - 2, '#000'); b.globalCompositeOperation = 'destination-out'; poly(b, E, '#000'); line(b, E, 21, '#000'); b.globalCompositeOperation = 'source-over'; };
  const st9 = (A, b) => art(9, 9, g => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { B(g, i * 6 - 2, j * 6 - 2, i * 6 + 2, j * 6 + 2, A); B(g, i * 6, j * 6, i * 6, j * 6, b); } }, K);
  pack(g, x, y, corner, [{ s: [w[0], w[2], octo(12, I, R, O, K, 0)], n: 12, gap: 5, tries: 3000 }, { s: ti, n: 6, gap: 5, tries: 1500 }, { s: [st9(I, R), st9(O, R)], n: 16, gap: 4, tries: 3000 }, { s: [chk(I, R, K), chk(R, O, I), chk(O, p.a, K), chk(R, I, K)], n: 120, gap: 3, tries: 14000 }, { s: [bot(I, R, K), bot(O, R, K)], n: 24, gap: 3, tries: 4000 }, { s: [four(I, R, K)], n: 60, gap: 3, tries: 6000 }, { s: [knit(bm('.A. ABA .A.'), { A: I, B: R })], n: 90, gap: 3, tries: 6000 }], 7);
  yield;
}
function* sheshRows(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, L = p.t2, S = p.s, C = p.a;
  B(g, -X, -Y, X, Y, K);
  let a = 1;
  strip(g, X, Y, a, a + 13, 16, (t, d) => { const j = floor(d / 7), u = t % 8, k = (floor(t / 8) + j) % 2, e = abs(u - 3.5) + abs(d % 7 - 3); return d % 7 == 6 || u >= 7 ? K : k ? e < 2 ? K : C : e < 2 ? I : j ? R : S; });
  a += 14; a = mitre(g, X, Y, a, R, I, K);
  const arrow = (A, b) => art(9, 5, g => { poly(g, [[-9, -4], [-2, 0], [-9, 4]], A); poly(g, [[9, -4], [2, 0], [9, 4]], b); dia(g, 0, 0, 1, 1, K); }, K), ar = [[R, N], [N, O], [L, R], [O, N], [K, R], [R, O]].map(([A, b]) => arrow(A, b));
  band(g, X, Y, a, a + 14, I); ring(g, X - a - 7, Y - a - 7, 24, (g, x, y, i, n, s) => ar[(i * 5 + s) % 6].lay(g, x, y), (g, x, y, s) => octo(6, R, I, N, K, 1).lay(g, x, y)); a += 15;
  a = mitre(g, X, Y, a, O, R, K);
  // saw-toothed leaves on either side of a slanting stem, brown ground
  const wd = 27, m = a + 13, pr = art(9, 7, g => { for (const [u, v] of [[-5, 2], [0, -4], [5, 2]]) nest(g, u, v, [[4, K], [3, C], [1, R]]); dia(g, 0, 1, 1, 1, O); });
  band(g, X, Y, a, a + wd - 1, S); strip(g, X, Y, a, a + wd - 1, 56, (t, d) => { const h = 28, u = t < h ? t : 56 - t, z = 3 + (wd - 7) * u / h, e = d - z, w = (u * 1.1 + (e < 0 ? 0 : 4)) % 7; return abs(e) < 1 ? O : abs(e) < 2 ? K : abs(e) < 4 + w * .6 && u > 3 && u < 25 ? R : 0; }, m);
  { const oc = octo(7, R, I, O, K, 1); ring(g, X - m, Y - m, 28, (g, x, y, i) => pr.lay(g, x, y + (i % 2 ? 7 : -7), 0, 1, i % 2 ? 1 : -1), (g, x, y) => oc.lay(g, x, y), 2); }
  a += wd; a = mitre(g, X, Y, a, O, R, K); a = mitre(g, X, Y, a, N, C, K);
  const bi = [[R, I], [N, O], [L, R], [O, N], [K, I]].map(([A, b]) => bot(A, b, K)); a = botRow(g, X, Y, a, 16, 17, I, bi, K, R); a = fillets(g, X, Y, a, [K, R, K]);
  const x = X - a, y = Y - a;
  B(g, -x, -y, x, y, R);
  // the deep blue field with stepped ends; hooks stand along its edge
  const e0 = [round(x * .56), -y + 6], e1 = [x - 5, -round(y * .2)], n = 7, up = steps(e0, e1, n, 0), E = quad(up.slice().reverse().map(([u, v]) => [u, v]));
  lines(g, E, [[5, K], [3, I]]); poly(g, E, N);
  { const bx = art(4, 4, g => { B(g, -4, -4, 4, 4, K); B(g, -3, -3, 3, 3, I); B(g, -1, -1, 1, 1, R); }), T1 = knit(bm(`..A.. ..A.. A.A.A AAAAA .AAA. ..A..`), { A: O }, K); const box = (u, v) => { if (u > x - 6 || -v > y - 6) return; for (const s of [1, -1]) for (const t of [1, -1]) bx.lay(g, s * u, t * v); };
    for (let i = 0; i + 2 < up.length; i += 2) { const [u0, v0] = up[i], [u1] = up[i + 1], [, v2] = up[i + 2]; box(u1 + 9, v0 + 1); box(u1 + 9, v0 + 12); if (u1 - u0 > 20) box(u1 - 4, v0 - 9); if (v2 - v0 > 30 && 0) box(u1 + 9, v0 + 22); }
    for (let i = 0; i * 22 < e0[0] - 10; i++) for (const s of i ? [1, -1] : [1]) for (const t of [1, -1]) T1.lay(g, s * i * 22, t * (y - 13), t > 0 ? 2 : 0); }
  yield;
  // the stepped medallion with fir cones along its edge
  const H = round(y * .43), A = round(H * 1.36), M = quad([[A, 0], [A, -8], ...steps([A - 10, -8], [14, -H + 6], 8, 1).slice(0), [14, -H], [0, -H]]);
  const inM = 9;
  lines(g, M, [[7, K], [5, R], [3, I]]); poly(g, M, I);
  const mask = [], lay = inlay(g, mask);
  { const dv = device(round(H * .78), R, L, N, C, K, O);
    const cone = art(4, 5, g => { nest(g, 0, 0, [[4, R], [2, K], [0, O]], 1.2); }, K), k = 7; for (let i = 0; i <= k; i++) for (const s of [1, -1]) for (const t of [1, -1]) { const f = (i + .1) / (k + .9); if (i) cone.lay(g, s * round((A - 14) * (1 - f)), t * round((H - 12) * f)); }
    dv.lay(g, 0, 0);
    const st = art(10, 10, g => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (abs(i) + abs(j) < 2) { dia(g, i * 6, j * 6, 3, 3, N); dia(g, i * 6, j * 6, 1, 1, O); } }, K); for (const s of [1, -1]) { st.lay(g, s * round(A * .78), 0); } cone.lay(g, 0, H - 12); cone.lay(g, 0, 12 - H); }
  yield;
  // rows of flowers slanting away from the middle line; every other row has eight-pointed stars
  const fw = [octo(12, C, R, I, K, 2), octo(12, I, N, R, K, 1), wheel(11, C, R, O, K, 8), octo(12, R, C, O, K, 3), octo(12, C, L, R, K, 0)], star = art(15, 15, g => { for (const [w, c] of [[5, K], [3, C]]) { line(g, [[-13, 0], [13, 0]], w, c, 1); line(g, [[0, -13], [0, 13]], w, c, 1); line(g, [[-10, -10], [10, 10]], w, c, 1); line(g, [[-10, 10], [10, -10]], w, c, 1); } nest(g, 0, 0, [[5, K], [4, R], [2, I]]); }), sn = art(16, 16, g => { for (const [u, v] of [[-10, -4], [-10, 4], [10, -4], [10, 4], [-4, -10], [4, -10], [-4, 10], [4, 10]]) { dia(g, u, v, 4, 4, O); dia(g, u, v, 2, 2, K); } for (const [u, v] of [[-7, 0], [7, 0], [0, -7], [0, 7], [0, 0]]) { dia(g, u, v, 4, 4, S); dia(g, u, v, 1, 1, O); } }, K);
  const field = b => { poly(b, E, '#000'); b.globalCompositeOperation = 'destination-out'; line(b, E, 7, '#000'); poly(b, M, '#000'); line(b, M, 11, '#000'); for (const t of [1, -1]) B(b, -e0[0], t > 0 ? y - 22 : -y, e0[0], t > 0 ? y : -y + 22, '#000'); b.globalCompositeOperation = 'source-over'; };
  const c = cnv(2 * X + 1, 2 * Y + 1), b = c.getContext('2d', { willReadFrequently: true }); b.translate(X + .5, Y + .5); field(b); const D = b.getImageData(0, 0, 2 * X + 1, 2 * Y + 1).data, ok = (u, v, r) => { for (let i = -r; i <= r; i += 3) for (let j = -r; j <= r; j += 3) if (abs(i) + abs(j) <= r * 1.4 && !(D[((v + j + Y) * (2 * X + 1) + u + i + X) * 4 + 3] > 90)) return 0; return 1; };
  const rw = 34, uu = 33;
  for (const s of [1, -1]) line(g, [[s * (A + 6), 0], [s * (x - 24), 0]], 3, K, 1), line(g, [[s * (A + 6), 0], [s * (x - 24), 0]], 1, C, 1);
  for (let j = -8; j <= 8; j++) for (let i = 0; i < 24; i++) for (const s of i ? [1, -1] : [1]) { const v = round(j * uu), u = round(i * rw - (abs(j) % 2) * rw / 2 * 0), k = i + abs(j); if (!ok(s * u, v, 13)) continue; const q = k % 4 == 3 ? sn : k % 4 == 1 ? star : fw[(k * 3 + (k >> 2)) % 5]; lay(q, s * u, v); }
  yield;
  // hooks and small blossoms between them, and the red corners with half a device in each
  const tk = knit(bm(`A...A AA.AA .AAA. ..A.. ..A..`), { A: O }), cc = [chk(R, C, K, 2), chk(C, R, K, 2), knit(bm(`.AA. AAAA ABBA .AA.`), { A: R, B: I }, K), knit(bm('.A. ABA .A.'), { A: I, B: R }, 0), knit(bm(`..AA .A.. AAA. .AA.`), { A: S }, 0), knit(bm(`..AA .A.. AAA. .AA.`), { A: C }, 0)];
  pack(g, x, y, kept(field, mask, 2), [{ s: [tk], n: 60, gap: 2, tries: 5000, flip: 1 }, { s: cc.slice(0, 3), n: 200, gap: 2, tries: 14000 }, { s: cc.slice(3), n: 400, gap: 3, tries: 14000 }], 9);
  yield;
  const dv = device(36, R, L, N, I, K, O), mk = [], lc = inlay(g, mk), du = min(x - 56, round(x * .85)), dvv = y - 47;
  if (x - e0[0] > 110) for (const s of [1, -1]) for (const t of [1, -1]) lc(dv, s * (x - 45), t * (y - 38));
  const corner = b => { B(b, -x + 2, -y + 2, x - 2, y - 2, '#000'); b.globalCompositeOperation = 'destination-out'; poly(b, E, '#000'); line(b, E, 31, '#000'); b.globalCompositeOperation = 'source-over'; };
  pack(g, x, y, kept(corner, mk, 3), [{ s: [octo(11, C, S, O, K, 0), octo(11, I, R, N, K, 1), sn], n: 16, gap: 4, tries: 3000 }, { s: [chk(I, N, K), chk(C, R, K), chk(N, I, K)], n: 60, gap: 3, tries: 6000 }, { s: [bot(I, N, K), bot(O, N, K)], n: 30, gap: 3, tries: 3000 }, { s: [cc[3], cc[5], four(N, I, K)], n: 160, gap: 3, tries: 6000 }], 4);
  yield;
}
designs['shesh-boluki'] = {
  fa: 'شش‌بلوکی', en: 'Shesh Boluki', from: 'Fars', type: 'shesh-boluki',
  like: ['https://claremontrug.com/antique-oriental-rugs-carpets/rug/?id=7457', 'https://claremontrug.com/antique-oriental-rugs-carpets/persian/blue/qashqai-shishboluki-persian-antique-tribal-rug-6617'],
  tone: ['ivory', 'blue'],
  dyes: [
    { k: '#1B1A26', f: '#1B2C52', g: '#D9CBA6', t: '#E2D6B6', u: '#C8B88E', d: '#1D3F68', a: '#D9986C', b: '#AE2230', c: '#C08C34', s: '#4A3426', t2: '#5B7BA6', i: '#EFE4C8' },
    { k: '#1B1720', f: '#16304A', g: '#1C4460', t: '#25547A', u: '#143450', d: '#1C4460', a: '#E0B584', b: '#A2302A', c: '#C49A48', s: '#4A2E24', t2: '#4C7A94', i: '#EBDCB6' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? sheshRows : sheshFowl)(b, X, Y, p); }); },
};
/* ================= 4. Arab Jinni: people in striped dress, sun lions, a deity with four arms ================= */
/* a face as the group draws it: brows that run into the nose, wide eyes, a pointed chin; 0,0 is its middle */
const face = (g, x, y, I, K, cap, mood = 0) => {
  poly(g, [[-10, -14], [10, -14], [10, 5], [5, 14], [-5, 14], [-10, 5]].map(([u, v]) => [x + u, y + v]), K);
  poly(g, [[-9, -13], [9, -13], [9, 5], [4, 13], [-4, 13], [-9, 5]].map(([u, v]) => [x + u, y + v]), I);
  for (const e of [1, -1]) { B(g, e > 0 ? x + 2 : x - 7, y - 7, e > 0 ? x + 7 : x - 2, y - 7, K); B(g, x + e * 5 - 1, y - 4, x + e * 5 + 1, y - 3, K); }
  B(g, x, y - 7, x, y + 3, K); B(g, x - 1, y + 3, x + 1, y + 3, K);
  line(g, mood ? [[x - 5, y + 6], [x - 3, y + 8], [x + 3, y + 8], [x + 5, y + 6]] : [[x - 4, y + 8], [x + 4, y + 8]], 1, K, 1);
  if (cap) { B(g, x - 9, y - 16, x + 9, y - 13, cap); for (let i = -8; i <= 8; i += 4) B(g, x + i, y - 19, x + i + 1, y - 17, cap); }
};
/* stripes: a list of dyes, w knots each, set out from the middle */
const stripes = (q, l, w, x0 = 0) => (g) => { const xs = q.map(a => a[0]), ys = q.map(a => a[1]), a = min(...xs), b = max(...xs), c = min(...ys), d = max(...ys); clip(g, q, () => { for (let x = a; x <= b; x++) { const i = floor((abs(x - x0) + (w >> 1)) / w); B(g, x, c, x, d, l[i % l.length]); } }); };
/* a person, frontal. c: { coat, skirt: lists of dyes, cap, arms: 'hips' | 'up' | 'one', belt, shoe, vest, dots } */
const person = (c, p) => art(46, 70, g => {
  const K = p.k, I = p.i, coat = [[-13, -34], [13, -34], [16, -28], [15, 8], [-15, 8], [-16, -28]], sk = [[-15, 9], [15, 9], [19, 16], [19, 50], [-19, 50], [-19, 16]];
  // arms, bent at the elbow
  const arm = (e, up) => { const o = up ? [[13, -32], [30, -14], [31, -36], [39, -36], [38, -4], [28, -3], [14, -14]] : [[13, -33], [42, -12], [42, -7], [22, 7], [15, 4], [30, -9], [14, -18]]; const q = o.map(([x, y]) => [e * x, y]); poly(g, q, c.coat[0]);
    clip(g, q, () => { for (let i = -12; i < 30; i++) for (const w of [0]) line(g, [[e * (4 + i * 6 / 2), -40], [e * (34 + i * 6 / 2), 14]], 1, c.coat[(i + 40) % c.coat.length], 1); });
    line(g, q, 1, K);
    if (up) { B(g, e > 0 ? 29 : -41, -41, e > 0 ? 41 : -29, -37, p.b); for (let i = 0; i < 4; i++) B(g, e * (30 + i * 3) - (e < 0 ? 1 : 0), -48, e * (30 + i * 3) + (e > 0 ? 1 : 0), -42, i % 2 ? p.b : I); } };
  arm(1, c.arms == 'up' || c.arms == 'one'); arm(-1, c.arms == 'up');
  // the coat, open in front or closed
  stripes(coat, c.coat, 3)(g); line(g, coat, 1, K);
  if (c.vest) { B(g, -4, -34, 4, 8, c.vest); B(g, -5, -34, -5, 8, K); B(g, 5, -34, 5, 8, K); for (let y = -30; y < 8; y += 5) dia(g, 0, y, 1, 1, c.belt); }
  if (c.chevron) clip(g, coat, () => { for (const e of [1, -1]) for (let y = -52; y < 14; y += 6) line(g, [[e * 6, y + 12], [e * 18, y]], 2, c.chevron, 1); });
  // the skirt, striped, in blocks or strewn with dots
  if (c.dots) { poly(g, sk, c.skirt[0]); for (let j = 0; j < 8; j++) for (let i = -4; i <= 4; i++) dia(g, i * 4 + (j % 2) * 2, 18 + j * 4, 1, 1, c.skirt[1 + (i + j + 9) % (c.skirt.length - 1)]); }
  else if (c.block) clip(g, sk, () => { for (let j = 0; j < 8; j++) for (let i = -4; i <= 4; i++) { const x = i * 7 + (j % 2) * 3; B(g, x - 3, 9 + j * 6, x + 3, 14 + j * 6, c.skirt[(i + j * 2 + 12) % c.skirt.length]); } });
  else { stripes(sk, c.skirt, 3)(g); for (let i = -5; i <= 5; i++) if (i % 2) for (let y = 16; y < 48; y += 5) B(g, i * 3, y, i * 3, y + 2, i % 4 ? I : K); }
  line(g, sk, 1, K);
  B(g, -16, 8, 16, 11, c.belt); B(g, -16, 7, 16, 7, K); B(g, -16, 12, 16, 12, K);
  // shoes that point outwards
  for (const e of [1, -1]) { const q = [[3, 51], [8, 51], [9, 56], [16, 59], [16, 62], [3, 62]].map(([x, y]) => [e * x, y]); poly(g, q, c.shoe); }
  B(g, -4, -40, 4, -34, I); B(g, -5, -37, 5, -37, p.b);
  if (c.hair) { for (const e of [1, -1]) { lines(g, [[e * 9, -62], [e * 16, -64], [e * 20, -56], [e * 17, -48], [e * 12, -50]], [[4, K], [2, c.hair]], 1); } }
  face(g, 0, -52, I, K, c.cap, c.mood);
}, p.k);
/* a lion as a checked cloth, its own face like a sun with rays, and a human face above its back; dir 1: the lion's head is on the right */
const sunLion = (A, b, F, p, R) => art(54, 36, g => {
  const K = p.k, I = p.i, tw = (q) => { const ys = q.map(a => a[1]), xs = q.map(a => a[0]); clip(g, q, () => { for (let y = min(...ys); y <= max(...ys); y++) for (let x = min(...xs); x <= max(...xs); x++) B(g, x, y, x, y, ((x + (floor(y / 3) % 2 ? y : -y)) % 4 + 4) % 4 < 2 ? A : b); }); line(g, q, 1, K); };
  // the raised tail
  tw([[-52, -30], [-43, -30], [-43, -24], [-46, -24], [-40, -12], [-34, -4], [-34, 4], [-42, 2], [-49, -14]]);
  tw([[-40, -6], [30, -6], [34, 0], [34, 14], [32, 18], [32, 34], [20, 34], [20, 30], [24, 28], [20, 18], [6, 18], [4, 34], [-8, 34], [-8, 30], [-4, 28], [-6, 18], [-20, 18], [-22, 34], [-34, 34], [-34, 30], [-28, 28], [-30, 16], [-42, 24], [-44, 34], [-54, 34], [-54, 30], [-50, 26], [-46, 8]].map(([x, y]) => [x, y]));
  // the head: a round mane of rays with a face of its own
  const m = [28, -12]; for (let r = 24; r >= 0; r--) { }
  poly(g, polyOct(m[0], m[1], 24), K); poly(g, polyOct(m[0], m[1], 23), R); for (let i = -23; i <= 23; i += 3) for (let y = -23; y <= 23; y++) if (abs(i) + abs(y) < 32 && (abs(i) > 11 || y < -10 || y > 12)) B(g, m[0] + i, m[1] + y, m[0] + i, m[1] + y, (abs(y) + abs(i)) % 6 < 3 ? I : F);
  poly(g, [[-11, -10], [11, -10], [11, 3], [5, 12], [-5, 12], [-11, 3]].map(([x, y]) => [m[0] + x, m[1] + y]), F); line(g, [[-11, -10], [11, -10], [11, 3], [5, 12], [-5, 12], [-11, 3]].map(([x, y]) => [m[0] + x, m[1] + y]), 1, K);
  for (const e of [1, -1]) { B(g, m[0] + e * 5 - 2, m[1] - 5, m[0] + e * 5 + 2, m[1] - 2, I); B(g, m[0] + e * 5, m[1] - 4, m[0] + e * 5, m[1] - 3, K); } B(g, m[0], m[1] - 6, m[0], m[1] + 4, K); B(g, m[0] - 3, m[1] + 7, m[0] + 3, m[1] + 7, K);
  // the sun: a human face
  B(g, -14, -9, -6, -6, I); face(g, -10, -20, I, K, p.b, 1);
}, p.k);
const polyOct = (x, y, r) => [[-r, -r * .42], [-r * .42, -r], [r * .42, -r], [r, -r * .42], [r, r * .42], [r * .42, r], [-r * .42, r], [-r, r * .42]].map(([a, b]) => [round(x + a), round(y + b)]);
/* a goat with swept horns, looking to the right */
const ibex = (A, K, I) => art(34, 23, g => {
  poly(g, [[-30, -8], [8, -8], [14, -14], [26, -14], [33, -6], [31, -3], [22, -4], [17, 2], [15, 6], [16, 20], [20, 22], [11, 22], [10, 8], [-16, 8], [-18, 20], [-14, 22], [-23, 22], [-25, 6], [-30, 0], [-34, -14], [-31, -14]], A);
  for (const o of [0, 5]) line(g, [[20 - o, -14], [12 - o, -21], [2 - o, -20], [-3 - o, -16]], 2, A, 1);
  for (const x of [6, -12]) line(g, [[x, 7], [x + 1, 17]], 2, A, 1); line(g, [[25, -4], [24, 3]], 1, A, 1);
  B(g, 24, -11, 25, -10, I == A ? K : I);
}, K);
/* a bird with a spread tail of threads */
const fan = (A, b, I, K) => art(31, 18, g => {
  poly(g, [[-30, -14], [2, -12], [10, -4], [16, -12], [22, -16], [30, -13], [23, -9], [18, 2], [8, 8], [-6, 6], [-26, 0]], A);
  for (let i = 0; i < 4; i++) line(g, [[-28 + i, -11 + i * 4], [2, -8 + i * 3]], 1, I, 1); poly(g, [[2, -4], [10, 0], [6, 5], [0, 3]], b); B(g, 21, -13, 22, -12, K);
  for (const x of [2, 8]) { line(g, [[x, 7], [x, 16]], 1, A, 1); B(g, x - 2, 16, x + 3, 16, A); }
}, K);
/* the great peacock: a square wheel, a stepped body and an upright neck, drawn in outlines */
const peacock = (A, b, c, I, K, S) => art(40, 38, g => {
  B(g, -39, -34, -16, 0, A); for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) B(g, -37 + i * 6, -32 + j * 5, -34 + i * 6, -30 + j * 5, (i + j) % 3 ? I : b);
  poly(g, [[-39, 0], [-28, 22], [22, 22], [36, 6], [36, -26], [40, -30], [30, -36], [26, -26], [26, 2], [18, 12], [-14, 12], [-14, 0]], S);
  poly(g, [[-12, 12], [-12, -12], [12, -22], [20, -14], [20, 10], [16, 12]], c); lines(g, [[-12, 11], [-12, -12], [12, -22], [20, -14], [20, 11]], [[1, I]], 1);
  poly(g, [[-6, 8], [-6, -6], [8, -12], [14, -8], [14, 6]], b); poly(g, [[-1, 5], [0, -2], [8, -5], [8, 4]], I); poly(g, [[2, 3], [3, -1], [6, -2], [6, 3]], c);
  line(g, [[-28, 22], [22, 22], [36, 6], [36, -26]], 1, I, 1); for (let y = -22; y < 4; y += 5) line(g, [[28, y + 3], [34, y]], 1, b, 1); for (let x = -26; x < 20; x += 6) line(g, [[x, 19], [x + 3, 15]], 1, b, 1); B(g, 32, -32, 33, -31, K);
  for (const x of [-10, 10]) line(g, [[x, 23], [x - 8, 36]], 2, A, 1), line(g, [[x, 23], [x + 8, 36]], 2, A, 1);
}, K);
/* the figure with four arms, wrapped in a brown cloth with a slanting sash */
const deity = p => art(58, 92, g => {
  const K = p.k, I = p.i, C = [[-13, -46], [13, -46], [30, -20], [30, 36], [22, 66], [-22, 66], [-30, 36], [-30, -20]];
  for (const e of [1, -1]) for (const [u, v, w, z] of [[14, -38, 48, -66], [20, -26, 52, -40]]) { const q = [[u, v - 5], [w, z - 5], [w + 3, z + 3], [u, v + 6]].map(([x, y]) => [e * x, y]); poly(g, q, I); line(g, q, 1, K); for (let i = 0; i < 4; i++) B(g, e * (w - 1 + i * 2), z - 11 + i * 2, e * (w - 1 + i * 2), z - 5 + i * 2, I); }
  clip(g, C, () => { for (let y = -46; y <= 66; y++) for (let x = -30; x <= 30; x++) { const s = x * .9 + y; B(g, x, y, x, y, abs(s + 18) < 3 || abs(s - 52) < 3 ? p.c : abs(s + 18) < 4 || abs(s - 52) < 4 ? K : (x + y * 2) % 3 == 0 ? p.b : p.s); } });
  line(g, C, 1, K); B(g, -10, -52, 10, -46, p.c); B(g, -8, -50, 8, -48, p.b);
  for (const e of [1, -1]) { const q = [[5, 67], [15, 67], [15, 82], [24, 86], [24, 90], [5, 90]].map(([x, y]) => [e * x, y]); poly(g, q, I); for (let i = 0; i < 3; i++) B(g, e * (17 + i * 3), 87, e * (17 + i * 3), 90, K); }
  face(g, 0, -67, I, K, 0, 0); poly(g, [[-9, -81], [-10, -90], [-5, -84], [0, -92], [5, -84], [10, -90], [9, -81]], p.b);
}, p.k);
/* an odd number of columns that fits the field, the widths by turns; and the figures of every column, set out evenly from edge to edge.
   what(i, k): the figures of column i, counted from the middle; k: which of the two widths */
const columns = (x, w) => { let n = 1; while ((n + 1) / 2 * w[0] + (n + 1) / 2 * w[1] + (n % 4 == 1 ? w[1] + w[0] : w[0] + w[1]) / 2 <= 2 * x + 14 && n < 25) n += 2; return n; };
const files = (x, y, n, w, what, lay) => {
  const h = n >> 1, W = i => w[i % 2 ? 1 : 0], all = Array.from({ length: n }, (_, i) => W(abs(i - h))).reduce((a, b) => a + b), z = (2 * x - 12) / all;
  for (let i = 0; i <= h; i++) {
    let u = 0; for (let j = 1; j <= i; j++) u += (W(j - 1) + W(j)) / 2 * z;
    const l = what(i, i % 2).filter(Boolean), sum = l.reduce((a, f) => a + 2 * f.b + 1, 0); let L = l, S = sum;
    while (S > 2 * y - 10 - L.length * 3) { S -= 2 * L[L.length - 1].b + 1; L = L.slice(0, -1); }
    const gap = (2 * y - S) / (L.length + 1);
    for (const s of i ? [1, -1] : [1]) { let v = -y; for (const f of L) { v += gap; lay(f, s * round(u), round(v + f.b), 0, -s); v += 2 * f.b + 1; } }
  }
};
/* a tortoise-like flower: a six-cornered shell */
const shell = (A, b, C, I, K) => rule(15, 11, (x, y) => { x = abs(x); y = abs(y); if (y > 11 || x + y * .6 > 15.6) return 0; if (y > 10 || x + y * .6 > 14.2) return K; const e = abs(x - y * .8); return x < 3 && y < 3 ? C : e < 1.4 ? I : y > x * .9 ? (y == 6 ? K : A) : (x == 8 ? K : b); });
const pine = (A, b, K, n = 5) => art(10, 5 + n * 5, g => { for (let i = 0; i < n; i++) line(g, [[-8, 6 + i * 9 - n * 5 + 2], [0, i * 9 - n * 5], [8, 6 + i * 9 - n * 5 + 2]], 2, i % 2 ? b : A, 1); });
const ess = (A) => knit(bm(`.AAAA AA... .AAA. ...AA AAAA.`), { A }, 0), hook3 = A => knit(bm(`...A... ..A.A.. .A...A. A..A..A ..A.A.. .A...A.`), { A }, 0);
/* the bazubandi border: eight-cornered stars between small hooked leaves, on ivory */
const bazu = (g, X, Y, a, wd, st, gd, S, L, K) => {
  band(g, X, Y, a, a + wd - 1, gd); const m = a + (wd >> 1);
  const lf = L.map(([A, b]) => art(12, 7, g => { poly(g, [[-12, -7], [-4, -7], [2, -2], [8, -6], [12, -2], [9, 5], [0, 6], [-6, 1], [-12, 0]], A); line(g, [[-8, -4], [-2, -1], [6, 1]], 1, b, 1); dia(g, 7, 0, 1, 1, b); }, K));
  ring(g, X - m, Y - m, st, (g, x, y, i, n, s) => S[(i + s) % S.length].lay(g, x, y), (g, x, y, s) => S[(s * 3 + 1) % S.length].lay(g, x, y));
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m, n = max(2, round(2 * l / st)); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0);
    for (let i = 0; i < n; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2); B(g, x - 14, -d, x + 14, -d, K); for (let k = -13; k <= 13; k += 3) B(g, x + k, -d - 1, x + k, -d + 1, K); nest(g, x, -d, [[3, K], [2, L[i % L.length][0]]]); let j = 0; for (const u of [1, -1]) for (const v of [1, -1]) lf[(i * 3 + j++ * 2 + s) % lf.length].lay(g, x + u * 13 - (u > 0 ? 0 : 0), -d + v * 10, 0, u, v); }
    g.restore(); }
  return a + wd;
};
/* slanting double hooks on a dark stripe, the outermost border of many Khamseh rugs */
const slant = (g, X, Y, a, wd, per, gd, l, I, K) => { band(g, X, Y, a, a + wd - 1, K); strip(g, X, Y, a, a + wd - 1, per * l.length, (t, d) => { const u = (t + d * .8) % (per * l.length), i = floor(u / per), v = u % per; return d == 0 || d == wd - 1 ? K : v < per * .3 ? I : v < per * .42 ? K : v < per * .8 ? (d == (wd >> 1) ? K : l[i % l.length]) : gd; }, null); return a + wd; };
function* jinni(g, X, Y, p, dark) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, A0 = p.a;
  B(g, -X, -Y, X, Y, K);
  let a = 1;
  if (!dark) {
    a = slant(g, X, Y, a, 15, 12, K, [R, G, R, N], I, K); a = mitre(g, X, Y, a, R, L, K);
    const S = [[O, R, N], [N, I, O], [R, I, G], [G, R, I], [N, O, R], [R, O, N]].map(([A, b, C]) => octo(13, A, b, C, K, 1));
    a = bazu(g, X, Y, a, 39, 76, I, S, [[R, O], [G, I], [N, R], [O, R], [R, I]], K); a = mitre(g, X, Y, a, R, L, K);
  } else {
    // birds in file on red, then steps of coloured blossoms on gold
    const bd = [I, O, L, A0, G].map(A => knit(bm(`A......AA A.....AAA AA...AA.. AAAAAAA.. .AAAAA... ...A.A...`), { A }, K));
    band(g, X, Y, a, a + 13, R); ring(g, X - a - 7, Y - a - 7, 17, (g, x, y, i, n, s) => bd[(i * 2 + s) % 5].lay(g, x, y), (g, x, y) => nest(g, x, y, [[5, K], [4, I], [2, N]])); a += 14;
    a = mitre(g, X, Y, a, N, I, K);
    const bl = [[I, R], [O, N], [I, L], [R, I], [A0, K], [O, R]].map(([A, b]) => art(9, 9, g => { for (const [u, v] of [[-5, -4], [4, -5], [-4, 5], [5, 4]]) { B(g, u - 3, v - 3, u + 3, v + 3, A); } B(g, -2, -2, 2, 2, b); B(g, -8, -1, -5, 1, b); B(g, 5, -1, 8, 1, b); }, K));
    band(g, X, Y, a, a + 24, G); ring(g, X - a - 12, Y - a - 12, 23, (g, x, y, i, n, s) => { bl[(i * 5 + s) % 6].lay(g, x, y); }, (g, x, y, s) => octo(9, I, R, N, K, 1).lay(g, x, y)); a += 25;
    a = mitre(g, X, Y, a, N, A0, K);
  }
  const x = X - a, y = Y - a; B(g, -x, -y, x, y, p.g);
  if (!dark) abrash(g, -x, -y, x, y, p.g, .025, 4);
  yield;
  const mask = [], lay = inlay(g, mask);
  const man = (coat, skirt, o = {}) => person({ coat, skirt, cap: R, belt: O, shoe: O, ...o }, p);
  if (!dark) {
    const P = [man([O, R, G, R], [O, R, N, R], { mood: 1 }), man([G, O], [R, I, N, I], { arms: 'one', vest: R }), man([N, R, L, N], [L, O, N, R], { mood: 1 }), man([R], [R, I, O, I], { arms: 'up', vest: N, belt: N, dots: 1 }), man([L, R, N, I], [R, L, O, R], { mood: 1 }), man([R, G, O, G], [N, I, R, I], { arms: 'one' })];
    const Li = [sunLion(L, N, R, p, O), sunLion(O, R, N, p, R)], Go = [ibex(R, K, I), ibex(I, K, K)], Bi = [fan(I, R, G, K), fan(R, I, O, K)];
    // columns of people and columns of beasts by turns, the two sides facing each other
    const T3 = [[P[0], P[2], P[3]], [P[1], P[5], P[4]], [P[2], P[0], P[1]]], n = columns(x, [100, 118]);
    files(x, y, n, [100, 118], (i, k) => k ? (floor(i / 2) % 2 ? [Li[1], Go[1], Bi[1], Go[0], Li[0], Bi[0], Go[1]] : [Li[0], Go[0], Bi[0], Li[1], Go[1], Bi[1], Go[0]]) : T3[(i / 2) % 3], lay);
  } else {
    const st1 = [R, O, K, O], st2 = [L, R, I, R], D = deity(p), P = [man(st1, st1, { belt: I }), man(st2, st2, { belt: I }), man([R, K], [R, O, L, I], { chevron: I, vest: R, block: 1, hair: R }), man([I, K], [I, R, K, R], { chevron: K, vest: R, belt: L, hair: R })];
    const Li = [sunLion(O, A0, R, p, O), sunLion(I, L, R, p, L), sunLion(A0, R, R, p, I)], pk = peacock(R, O, L, I, K, A0), Go = [R, I, T(L, .06), G, R, T(L, .1)].map(A => ibex(A, K, A == I ? K : I));
    const wd = [124, 98], n = columns(x, wd);
    files(x, y, n, wd, (i, k) => { const j = i >> 1; return k ? (j % 2 ? [P[2], pk, P[0], Go[(j + 3) % 6]] : [Go[(j + 2) % 6], P[1], pk, P[3]]) : (j % 2 ? [D, Go[1], Li[j % 3], P[(j + 1) % 4]] : [P[j % 4], Li[(j + 1) % 3], Go[0], D]); }, lay);
  }
  yield;
  const field = b => B(b, -x + 3, -y + 3, x - 3, y - 3, '#000');
  if (!dark) pack(g, x, y, kept(field, mask, 2), [{ s: [chick(R, I), chick(I, K), hen(G, O, K)], n: 34, gap: 3, tries: 5000, flip: 1 }, { s: [octo(6, I, R, N, K, 1), octo(6, R, I, O, K, 0)], n: 20, gap: 4, tries: 3000 }, { s: [ess(G), hook3(G), hook3(O)], n: 40, gap: 3, tries: 4000 }, { s: [Q9(I, R, K), Q9(O, R, K), Q9(R, I, K), Q9(I, N, K)], n: 520, gap: 4, tries: 26000 }], 6);
  else pack(g, x, y, kept(field, mask, 2), [{ s: [shell(R, L, O, I, K), shell(I, R, L, O, K), shell(A0, G, R, I, K)], n: 22, gap: 4, tries: 5000 }, { s: [pine(I, R, K, 5), pine(L, A0, K, 4), pine(R, A0, K, 6), pine(I, R, K, 3)], n: 60, gap: 3, tries: 9000 }, { s: [octo(7, I, R, L, K, 1), octo(7, R, I, O, K, 0), octo(6, L, R, I, K, 1)], n: 40, gap: 3, tries: 6000 }, { s: [hook3(I), hook3(R), hook3(A0), ess(I), ess(L), ess(O), ess(R)], n: 260, gap: 3, tries: 20000, flip: 1 }, { s: [knit(bm('.A. ABA .A.'), { A: R, B: I }), knit(bm('.A. ABA .A.'), { A: I, B: R })], n: 200, gap: 3, tries: 9000 }], 6);
  yield;
}
const Q9 = (A, b, K) => knit(bm(`AAAAA AAAAA AABAA AAAAA AAAAA`), { A, B: b }, K);
designs['arab-jinni'] = {
  fa: 'عرب جنی', en: 'Arab Jinni', from: 'The Morghab plain, Fars', type: 'arab-jinni',
  like: Array(2).fill('https://www.rugtracker.com/2020/05/rugs-from-fars-region.html'),
  tone: ['deep blue', 'black'],
  dyes: [
    { k: '#17131F', f: '#201A3A', g: '#262246', t: '#322C58', u: '#1C1936', d: '#2C479A', a: '#D9A060', b: '#A8202C', c: '#D29A3E', s: '#3E6A4C', t2: '#5C3A6E', i: '#F0E6CC' },
    { k: '#17110F', f: '#2A1A16', g: '#1D1614', t: '#2C2220', u: '#120D0C', d: '#2E3F78', a: '#D07A4A', b: '#A02C24', c: '#D8A04A', s: '#4E4A2E', t2: '#6FA3BC', i: '#F0E6CC' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* jinni(b, X, Y, p, o.v); }); },
};
/* ================= 5. Baharlu: three medallions of one colour in a garden of birds; the round medallion with the star border ================= */
/* the fowl of the Khamseh: a body like a box, a stepped tail, three or four legs */
const murgh = (A, b, C, K) => art(15, 13, g => {
  poly(g, [[-15, -9], [-10, -11], [-8, -5], [6, -5], [8, -12], [14, -12], [15, -8], [11, -7], [10, 5], [-10, 5], [-13, 0]], A);
  for (let i = 0; i < 4; i++) line(g, [[-7 + i * 4, 3], [-5 + i * 4, -1], [-7 + i * 4, -3]], 1, i % 2 ? C : b, 1);
  for (const x of [-8, -3, 3, 8]) { B(g, x, 6, x, 11, A); B(g, x, 11, x + 2, 11, A); }
  B(g, 11, -11, 12, -10, K); for (let i = 0; i < 3; i++) B(g, 8 + i * 2, -13, 8 + i * 2, -13, b);
}, K);
/* the long bird with open beak and a wing of another colour */
const wingbird = (A, b, K) => art(20, 11, g => {
  poly(g, [[-20, -8], [-12, -5], [-4, 0], [6, 0], [10, -6], [15, -8], [20, -10], [17, -6], [20, -4], [14, -3], [10, 6], [2, 9], [-8, 7], [-15, 1]], A);
  poly(g, [[-5, 3], [-3, -9], [1, -10], [6, -1], [5, 5], [-1, 6]], b); line(g, [[-2, 3], [-1, -7]], 1, K, 1); B(g, 13, -6, 14, -6, b); for (const x of [-2, 3]) line(g, [[x, 8], [x, 11]], 1, A, 1);
}, K);
const pome = (A, b, C, K, r = 7) => art(r + 1, r + 3, g => { poly(g, polyOct(0, 1, r), A); poly(g, polyOct(0, 1, r * .5), b); dia(g, 0, 1, 1, 1, C); for (const i of [-3, 0, 3]) B(g, i, -r - 2, i, -r + 1, A); }, K);
/* the pomegranate tree: a red stem with fruit and burst flowers on straight boughs */
const pomTree = (S, l, I, K, h = 44, n = 3) => { const F = l.map(([A, b, C], i) => pome(A, b, C, K, i % 2 ? 6 : 7)); return art(32, h + 4, g => {
  lines(g, [[0, h], [0, -h + 12]], [[4, K], [2, S]], 1);
  for (let i = 0; i < n; i++) for (const e of [1, -1]) { const y = h - 18 - i * (2 * h - 34) / n; lines(g, [[0, y], [e * (12 - i), y - 6], [e * (21 - i * 3), y - 6]], [[3, K], [1, S]], 1); F[(i * 2 + (e > 0 ? 1 : 0) * 0 + i) % F.length].lay(g, e * (22 - i * 3), y - 8); for (const u of [8]) line(g, [[e * 3, y + 9], [e * u, y + 4]], 1, I, 1); }
  // the burst flower at its head
  for (let i = -4; i <= 4; i++) line(g, [[0, -h + 14], [i * 3.4, -h + 1 + abs(i) * 1.8]], 2, i % 2 ? I : S, 1); nest(g, 0, -h + 13, [[6, K], [5, l[0][0]], [3, I], [1, K]]);
}, K); };
/* rosettes in brackets with a boteh on either side, on red */
const cartouches = (g, X, Y, a, wd, st, gd, S, Bo, I, K) => {
  band(g, X, Y, a, a + wd - 1, gd); const m = a + (wd >> 1), r = (wd >> 1) - 3;
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m, n = max(2, round(2 * l / st)); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0);
    for (let i = 0; i < n; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2), h = l / n - 13; for (const e of [1, -1]) { lines(g, [[x + e * h, -d - r + 2], [x + e * 3, -d - r + 2], [x + e * 3, -d + r - 8]], [[3, K], [1, I]], 1); Bo[(i * 3 + s + (e > 0 ? 2 : 0)) % Bo.length].lay(g, x + e * round(h * .55 + 2), -d + 3, 0, e); for (let k = 0; k < 2; k++) line(g, [[x + e * (h - 1 - k * 4), -d + r], [x + e * (h - 5 - k * 4), -d + r - 4]], 1, k ? I : K, 1); } }
    g.restore(); }
  ring(g, X - m, Y - m, st, (g, x, y, i, n, s) => S[(i * 2 + s) % S.length].lay(g, x, y), (g, x, y, s) => S[(s * 3 + 1) % S.length].lay(g, x, y));
  return a + wd;
};
/* the chequered chain of the Khamseh */
const chain = (g, X, Y, a, l, K) => { strip(g, X, Y, a, a + 9, 8 * l.length, (t, d) => { if (d == 0 || d == 9) return K; const i = floor(t / 4), j = d > 4 ? 1 : 0; return (i + j) % 2 ? l[(i >> 1) % l.length] : j ? T(l[0], .25) : l[0]; }); return a + 10; };
function* baharluBirds(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, A0 = p.a;
  B(g, -X, -Y, X, Y, K); let a = 1;
  strip(g, X, Y, a, a + 13, 24, (q, d) => { const t = (q + 5.5) % 24, u = t % 12, e = abs(u - 5.5) + abs(d - 6.5); return d == 0 || d == 13 || u >= 11 ? K : e < 2 ? (t < 12 ? R : I) : e < 4 ? K : t < 12 ? I : R; }, a + 6.5); a += 14;
  a = chain(g, X, Y, a, [N, I, O, I, A0], K);
  const S = [[I, N, O], [L, R, I], [I, R, N], [O, R, G], [G, O, R], [L, I, R]].map(([A, b, C], i) => octo(12, A, b, C, K, [0, 3, 2][i % 3])), Bo = [[I, R], [G, O], [N, L], [O, R], [L, I], [K, I]].map(([A, b]) => { const q = bot(A, b, A == K ? I : K); return q; });
  a = cartouches(g, X, Y, a, 37, 62, R, S, Bo, I, K);
  a = chain(g, X, Y, a, [N, I, O, I, A0], K); a = mitre(g, X, Y, a, R, I, K);
  const x = X - a, y = Y - a;
  // striped corners, then the dark garden with notched long sides
  B(g, -x, -y, x, y, I);
  for (let v = -y; v <= y; v++) { const q = ((v + y) % 18); if (q >= 9) B(g, -x, v, x, v, q == 9 || q == 17 ? K : R); }
  for (let v = -y; v + 9 <= y; v += 18) for (let u = -x; u <= x; u += 8) { line(g, [[u, v + 6], [u + 3, v + 2], [u + 6, v + 6]], 1, K, 1); B(g, u + 2, v + 13, u + 4, v + 13, I); }
  const n = max(2, round((x * 1.3) / 74)), hx = x * .74, zz = []; for (let i = 0; i <= 2 * n; i++) zz.push([round(-hx + i * hx / n), i % 2 ? -y + 22 : -y + 4]);
  const E = [...zz, [x - 3, -round(y * .5)], [x - 3, round(y * .5)], ...zz.map(([u, v]) => [u, -v]).reverse(), [-x + 3, round(y * .5)], [-x + 3, -round(y * .5)]];
  lines(g, E, [[11, K], [9, L], [5, K], [3, R]]); poly(g, E, p.g);
  yield;
  const mask = [], lay = inlay(g, mask);
  // three medallions of one colour, their poles ending in lozenges
  const m = max(3, round(2 * x / 262)) | 1, pi = (2 * x - 70) / m, H = round(min(y * .58, pi * .46)), A = round(min(pi * .5 - 17, H * 1.02));
  const outer = [[17, K], [15, N], [11, K], [9, R], [5, K], [3, I]], pole = (q, w) => lines(g, q, [[w + 10, K], [w + 8, N], [w + 4, K], [w + 2, R], [w, A0]], 1);
  const cs = Array.from({ length: m }, (_, i) => round((i - (m - 1) / 2) * pi)), QQ = cs.map(c => quad([...steps([A, 0], [0, H], round(H / 8), 1)]).map(([u, v]) => [u + c, v]));
  const xe = round((m - 1) / 2 * pi + A + (x - ((m - 1) / 2 * pi + A)) * .56); pole([[-xe, 0], [xe, 0]], 7);
  const lz = art(16, 16, g => { nest(g, 0, 0, [[16, K], [15, N], [13, K], [12, R], [10, A0], [6, K], [5, I], [3, R], [1, I]]); });
  for (const c of cs) { pole([[c, -y + 30], [c, y - 30]], 7); }
  for (const Q of QQ) lines(g, Q, outer); for (const Q of QQ) poly(g, Q, I);
  for (const c of cs) for (const e of [1, -1]) lay(lz, c, e * (y - 28)); for (const e of [1, -1]) lay(lz, e * (xe + 4), 0);
  yield;
  const F = [[R, I, K], [O, R, I], [L, I, R], [R, O, N], [A0, R, I]], tr = pomTree(R, F, O, K, 46, 3), tr2 = pomTree(O, [F[2], F[0], F[3]], I, K, 34, 2);
  const inn = b => { for (const Q of QQ) poly(b, Q, '#000'); b.globalCompositeOperation = 'destination-out'; for (const Q of QQ) line(b, Q, 5, '#000'); b.globalCompositeOperation = 'source-over'; };
  const gar = b => { poly(b, E, '#000'); b.globalCompositeOperation = 'destination-out'; line(b, E, 5, '#000'); for (const Q of QQ) { poly(b, Q, '#000'); line(b, Q, 21, '#000'); } B(b, -xe, -10, xe, 10, '#000'); for (const c of cs) B(b, c - 10, -y, c + 10, y, '#000'); b.globalCompositeOperation = 'source-over'; };
  // inside each: a tree on the middle line, birds on either side of it, the same in all three
  const wb = [[N, O], [R, O], [L, I], [G, O], [K, O]], mw = wb.map(([A, b]) => wingbird(A, b, K)), mu = [[R, O, I], [N, I, O], [L, R, I], [O, R, K], [G, I, O]].map(([A, b, C]) => murgh(A, b, C, K));
  for (const c of cs) { const ti = pomTree(R, [[N, O, I], [R, O, I], [L, I, R]], G, K, min(46, H - 22), 3); lay(ti, c, 4); for (const e of [1, -1]) { lay(mw[1], c + e * round(A * .46), -round(H * .24), 0, -e); lay(mu[1], c + e * round(A * .5), 14, 0, -e); lay(mw[3], c + e * round(A * .34), round(H * .46), 0, -e); } }
  // in the garden: trees between the medallions, birds facing them in pairs
  const half = []; for (let i = 0; i + 1 < m; i++) half.push((cs[i] + cs[i + 1]) / 2); const ty = round((y + 14) / 2) + 4;
  for (const c of half) for (const e of [1, -1]) { lay(tr, round(c), e > 0 ? y - 74 : -y + 76); const y0 = e > 0 ? y - 74 : -y + 76; for (const f of [1, -1]) { lay(mw[f > 0 ? 1 : 1], round(c) + f * 48, y0 - 22, 0, -f); lay(mu[3], round(c) + f * 46, y0 + 14, 0, -f); } }
  for (const s of [1, -1]) for (const e of [1, -1]) lay(tr2, s * round((x + (m - 1) / 2 * pi + A * .55) / 2 + 2), e * round(y * .34) + 0);
  yield;
  const N2 = [[I, K], [O, K], [R, K], [L, K], [A0, K]], lil = N2.map(([A, b]) => chick(A, b)), four8 = [octo(7, R, I, O, K, 1), octo(7, L, R, I, K, 3), octo(8, O, R, N, K, 2), pome(R, O, I, K, 5), pome(L, I, R, K, 5), octo(8, A0, N, R, K, 0)], comb = [knit(bm(`A.A.A.A AAAAAAA .BBBBB. ..AAA.. ...A...`), { A: O, B: R }, K), knit(bm(`A.A.A.A AAAAAAA .BBBBB. ..AAA.. ...A...`), { A: L, B: I }, K)], tiny = (l) => l.map(([A, b]) => knit(bm('.A. ABA .A.'), { A, B: b })), bits = l => l.map(A => knit(bm(`AA. A.. AAA ..A .AA`), { A }));
  pack(g, x, y, kept(gar, mask, 2), [{ s: mw.slice(0, 4), n: 26, gap: 3, tries: 6000, flip: 1 }, { s: mu, n: 34, gap: 3, tries: 7000, flip: 1 }, { s: four8, n: 90, gap: 3, tries: 9000 }, { s: comb, n: 40, gap: 2, tries: 5000 }, { s: lil, n: 120, gap: 2, tries: 12000, flip: 1 }, { s: [four(I, R, K), four(O, N, K), chk(R, I, K, 2), chk(L, O, K, 2)], n: 120, gap: 2, tries: 10000 }, { s: [...bits([I, O, R, A0]), ...tiny([[I, R], [R, O], [O, R]])], n: 900, gap: 2, tries: 26000 }], 8);
  yield;
  pack(g, x, y, kept(inn, mask, 2), [{ s: mu.slice(0, 4), n: 9, gap: 3, tries: 5000, flip: 1 }, { s: four8, n: 30, gap: 2, tries: 6000 }, { s: [chick(R, K), chick(N, K), chick(L, K)], n: 40, gap: 2, tries: 7000, flip: 1 }, { s: [four(R, I, K), four(N, O, K), chk(R, O, K, 2)], n: 40, gap: 2, tries: 6000 }, { s: [...bits([K, R, N]), ...tiny([[R, O], [N, R]])], n: 400, gap: 2, tries: 16000 }], 9);
  yield;
}
/* an eight-pointed star with stepped arms */
const starEight = (A, b, C, K, r = 12) => rule(r, r, (x, y) => { x = abs(x); y = abs(y); const q = min(max(x, y) * 1.36, x + y); const m = max(x, y) <= r * .7 || x + y <= r; if (!m) return 0; return q < r * .24 ? C : q < r * .42 ? b : max(x, y) > r * .7 - 1 && x + y > r - 1 ? K : A; }, K);
function* baharluRound(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, A0 = p.a;
  B(g, -X, -Y, X, Y, K); let a = 1;
  a = mitre(g, X, Y, a, I, K, K);
  const fl = [octo(5, R, I, N, K, 1), octo(5, O, R, I, K, 1), octo(5, L, I, R, K, 1)], bv = (gd, c1, fs) => { a = meander(g, X, Y, a, 21, 34, gd, c1, c1, fs, K); };
  bv(A0, K, fl); a = mitre(g, X, Y, a, N, I, K);
  // stars on ivory between hooked brackets
  const wd = 35, m = a + 17, st = [[R, I, N], [N, I, R], [G, I, R], [R, O, K]].map(([A, b, C]) => starEight(A, b, C, K, 13)), br = [R, G, N].map(A => art(8, 7, g => { for (const e of [1, -1]) line(g, [[e * 2, 7], [e * 7, 7], [e * 7, -5], [e * 2, -5], [e * 2, 0]], 2, A, 1); }, 0));
  band(g, X, Y, a, a + wd - 1, I);
  ring(g, X - m, Y - m, 47, (g, x, y, i, n, s) => st[(i + s) % 4].lay(g, x, y), (g, x, y, s) => st[(s * 2 + 1) % 4].lay(g, x, y), 4);
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m; let n = max(2, round(2 * l / 47)); if (n % 4) n = max(4, round(n / 4) * 4); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0); for (let i = 0; i < n; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2); if (abs(x) > l - 14) continue; br[i % 3].lay(g, x, -d - 9); br[(i + 1) % 3].lay(g, x, -d + 9, 0, 1, -1); } g.restore(); }
  a += wd; a = mitre(g, X, Y, a, N, I, K); bv(A0, N, fl.slice().reverse()); a = mitre(g, X, Y, a, R, O, K);
  const x = X - a, y = Y - a; B(g, -x, -y, x, y, p.u);
  // the red band that draws the field in at the shoulders
  const P = (o) => { const s = round(x * .2), t = round(x * .46), y0 = y - 12 - o, y1 = y - 48 - o, xx = x - 10 - o; return [[-xx, -round(y * .36)], [-xx, round(y * .36)]].slice(0, 0).concat([[xx, round(y * .3)], [x - 78 - o * .6, y0], [t, y0], [s + 20, y1], [-s - 20, y1], [-t, y0], [-x + 78 + o * .6, y0], [-xx, round(y * .3)], [-xx, -round(y * .3)], [-x + 78 + o * .6, -y0], [-t, -y0], [-s - 20, -y1], [s + 20, -y1], [t, -y0], [x - 78 - o * .6, -y0], [xx, -round(y * .3)]]).map(([u, v]) => [round(u), round(v)]); };
  const E0 = P(0), E = P(25); lines(g, E0, [[7, K], [5, I], [1, K]]); poly(g, E0, R); clip(g, E0, () => abrash(g, -x, -y, x, y, R, .05, 12)); lines(g, E0, [[3, I]]); lines(g, E, [[5, K], [3, O]]); poly(g, E, p.g); clip(g, E, () => abrash(g, -x, -y, x, y, p.g, .02, 6));
  yield;
  // the scalloped round, its white edge stepping from lobe to lobe
  const r = round(y * .47), nl = 16, lob = k => Array.from({ length: nl * 12 }, (_, i) => { const t = i / (nl * 12) * TAU, q = (r + k) * (.88 + .12 * abs(sin(t * nl / 2)) ** .7); return [cos(t) * q * 1.12, sin(t) * q].map(v => Math.sign(v) * round(abs(v))); });
  lines(g, lob(0), [[7, K], [5, I]]); poly(g, lob(-2), A0); line(g, lob(-5), 1, K);
  const hc = polyOct(0, 0, 27);
  for (let i = 0; i < 8; i++) { const t = i * TAU / 8, q = [cos(t) * 1.12, sin(t)]; lines(g, [[q[0] * 26, q[1] * 26], [q[0] * r * .62, q[1] * r * .62]].map(q => q.map(v => Math.sign(v) * round(abs(v)))), [[9, K], [7, i % 2 ? R : G]], 1); }
  const mk = [], li = inlay(g, mk), cr = [octo(11, R, I, N, K, 3), octo(11, N, O, R, K, 2)];
  for (let i = 0; i < 8; i++) { const t = i * TAU / 8, q = [cos(t) * 1.12, sin(t)].map(v => Math.sign(v) * round(abs(v) * r * .66)); li(cr[i % 2], ...q); }
  poly(g, polyOct(0, 0, 31), K); poly(g, polyOct(0, 0, 30), G); poly(g, polyOct(0, 0, 24), K); poly(g, polyOct(0, 0, 23), O); poly(g, polyOct(0, 0, 17), I); starEight(N, I, R, K, 13).lay(g, 0, 0);
  yield;
  const inside = b => { poly(b, lob(-8), '#000'); b.globalCompositeOperation = 'destination-out'; poly(b, polyOct(0, 0, 35), '#000'); for (let i = 0; i < 8; i++) { const t = i * TAU / 8; line(b, [[cos(t) * 26, sin(t) * 26], [cos(t) * r * .74, sin(t) * r * .66]], 13, '#000'); } b.globalCompositeOperation = 'source-over'; };
  pack(g, x, y, kept(inside, mk, 2), [{ s: [octo(8, R, I, K, K, 1), octo(8, N, O, R, K, 0), octo(8, G, I, R, K, 3)], n: 24, gap: 3, tries: 5000 }, { s: [chick(I, K), hen(N, I, K), hen(R, O, K)], n: 12, gap: 2, tries: 3000, flip: 1 }, { s: [four(R, I, K), four(N, I, K), four(K, O, 0)], n: 60, gap: 2, tries: 6000 }, { s: [knit(bm('.A. ABA .A.'), { A: K, B: I }), knit(bm('.A. ABA .A.'), { A: I, B: R })], n: 160, gap: 2, tries: 8000 }], 5);
  // the field: angular sprays, birds and botehs, as thick as leaves
  const mask = [], lay = inlay(g, mask), spr = (A, b, C) => art(20, 17, g => { lines(g, [[-18, 14], [-8, 4], [6, 4], [14, -6]], [[2, C]], 1); lines(g, [[-8, 4], [-10, -8]], [[2, C]], 1); lines(g, [[4, 4], [10, 12]], [[2, C]], 1); for (const [u, v, w] of [[14, -9, 6], [-10, -11, 5], [12, 12, 4]]) nest(g, u, v, [[w, A], [w - 2, b], [w - 4, K]]); for (const [u, v] of [[-2, -1], [2, 9], [-14, 6]]) nest(g, u, v, [[3, O]], .8); }, K);
  const sp = [spr(R, I, G), spr(A0, R, G), spr(O, R, L), spr(L, I, R), spr(I, R, G)], field = b => { poly(b, E, '#000'); b.globalCompositeOperation = 'destination-out'; line(b, E, 5, '#000'); poly(b, lob(5), '#000'); b.globalCompositeOperation = 'source-over'; };
  const tr = pomTree(R, [[A0, R, I], [R, O, I], [L, I, R]], O, K, 42, 3), u1 = round((r * 1.12 + x - 34) / 2) + 6;
  for (const e of [1, -1]) { lay(tr, e * u1, 0); for (const f of [1, -1]) lay(murgh(f > 0 ? O : L, R, I, K), e * u1 + f * 44, 8, 0, -f); }
  pack(g, x, y, kept(field, mask, 2), [{ s: [wingbird(R, O, K), wingbird(L, I, K), wingbird(O, R, K)], n: 12, gap: 3, tries: 4000, flip: 1 }, { s: [murgh(R, O, I, K), murgh(A0, R, K, K), murgh(I, R, N, K)], n: 18, gap: 3, tries: 5000, flip: 1 }, { s: sp, n: 80, gap: 2, tries: 12000, flip: 1 }, { s: [octo(8, R, I, O, K, 1), octo(8, A0, R, G, K, 3), octo(7, O, R, I, K, 0), bot(I, R, K), bot(R, O, K), bot(O, R, K)], n: 90, gap: 2, tries: 12000, flip: 1 }, { s: [four(I, R, K), four(O, R, K), chk(R, I, K, 2), chick(I, K), chick(O, K)], n: 200, gap: 2, tries: 14000, flip: 1 }, { s: [knit(bm('.A. ABA .A.'), { A: R, B: I }), knit(bm('.A. ABA .A.'), { A: O, B: R }), knit(bm('.AA A.. .A.'), { A: G })], n: 500, gap: 2, tries: 16000 }], 7);
  yield;
  const cor = b => { B(b, -x + 2, -y + 2, x - 2, y - 2, '#000'); b.globalCompositeOperation = 'destination-out'; poly(b, E0, '#000'); line(b, E0, 11, '#000'); b.globalCompositeOperation = 'source-over'; };
  pack(g, x, y, cor, [{ s: [octo(8, A0, R, I, K, 1), octo(8, I, N, R, K, 3), octo(8, L, I, R, K, 0)], n: 40, gap: 4, tries: 5000 }, { s: [four(I, R, K), four(O, N, K), four(A0, R, K), chk(R, I, K, 2)], n: 90, gap: 3, tries: 8000 }, { s: [knit(bm('.A. ABA .A.'), { A: O, B: R })], n: 160, gap: 3, tries: 7000 }], 3);
  yield;
}
designs['baharlu'] = {
  fa: 'بهارلو', en: 'Baharlu', from: 'Darab, eastern Fars', type: 'baharlu',
  like: ['https://www.brianmacdonaldantiquerugs.co.uk/1082920/antique-khamseh-confederacy-rug-baharlu-subtribe-fars-province-southwest-persia/', 'https://www.knightsantiques.co.uk/430308/antique-south-west-persian-khamseh-rug-baharlu-sub-tribe-star-border-circa-1900/'],
  tone: ['night blue', 'indigo'],
  dyes: [
    { k: '#17131C', f: '#1A1C36', g: '#1D2140', t: '#2A2F54', u: '#151832', d: '#36507E', a: '#D48A72', b: '#B0302C', c: '#D2A143', s: '#5F7E54', t2: '#7FA3BC', i: '#EFE3C8' },
    { k: '#191318', f: '#1B2450', g: '#22305E', t: '#2E3F76', u: '#4A3230', d: '#22305E', a: '#C27C5E', b: '#A03426', c: '#D0A24C', s: '#4C6A56', t2: '#6D93B0', i: '#ECE0C6' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? baharluRound : baharluBirds)(b, X, Y, p); }); },
};
/* ================= 6. Abadeh: the Heybatlu medallion with its device in the corners; vases with two birds ================= */
/* the Heybatlu device: a white scalloped cross of eight coils, small flowers inside. r: half its size */
const heyb = (r, I, b, C, D, K) => art(r + 2, r + 2, g => {
  const s = r / 40, P = q => q.map(([x, y]) => [round(x * s), round(y * s)]);
  for (const t of [0, 1]) for (const e of [1, -1]) for (const f of [1, -1]) {
    const m = q => P(q.map(([x, y]) => t ? [y * f, x * e] : [x * e, y * f]));
    lines(g, m([[3, 30], [8, 38], [22, 38], [32, 31], [31, 19], [21, 18], [19, 27], [24, 29]]), [[round(4.5 * s) + 2, K], [round(4.5 * s), I]], 1);
  }
  { const o = P(quad([[34, 0], [31, -12], [16, -14], [14, -16], [12, -31], [0, -34]])); line(g, o, 1, K); poly(g, o, I); }
  const q = P(quad([[33, 0], [24, -7], [11, -7], [11, -11], [7, -11], [7, -24], [0, -33]])); line(g, q, 1, K); poly(g, P(quad([[24, 0], [18, -4], [7, -4], [7, -7], [4, -7], [4, -18], [0, -24]])), D);
  for (const [x, y] of [[0, 0], [11, 11], [-11, 11], [11, -11], [-11, -11], [0, 27], [0, -27], [27, 0], [-27, 0]]) { const [u, v] = P([[x, y]])[0], c = x && y ? b : C; nest(g, u, v, [[round(6 * s) + 1, K], [round(6 * s), c], [round(2.5 * s), I], [0, K]]); }
}, K);
/* a cypress like a vase: ribs that open upwards, on a small foot */
const ribbed = (A, b, K, r = 21, h = 30) => art(r, h, g => { const q = [[0, -h], [5, -h + 9], [r - 6, -h * .45], [r - 2, -h * .1], [r - 8, h * .3], [3, h * .62], [3, h * .8], [8, h - 1], [-8, h - 1], [-3, h * .8], [-3, h * .62], [-r + 8, h * .3], [-r + 2, -h * .1], [-r + 6, -h * .45], [-5, -h + 9]].map(q => q.map(round)); poly(g, q, A); clip(g, q.slice(0, 6).concat(q.slice(9)), () => { for (let i = -5; i <= 5; i++) line(g, [[i, round(h * .55)], [round(i * 3.4), round(-h * .8 + abs(i) * 3)]], 1, b, 1); }); }, K);
const branchy = (S, l, K, h = 40, w = 13, st = 7) => art(w + 3, h, g => { line(g, [[0, -h + 2], [0, h]], 1, S, 1); for (let y = -h + 6, i = 0; y < h - 6; y += st, i++) { const u = round(w * min(1, (y + h) / h * 1.2)); for (const e of [1, -1]) { line(g, [[0, y + 5], [e * u, y - 1]], 1, S, 1); dia(g, e * u, y - 2, 1, 1, l[i % l.length]); } } nest(g, 0, -h + 3, [[3, l[0]], [1, l[1]]]); }, K);
/* a rose of rings and petals */
const rose = (r, A, b, C, K, n = 8) => rule(r, r, (x, y) => { const d = hypot(x, y), t = atan2(y, x), e = r * (.86 + .14 * abs(cos(n * t / 2))) + .2; if (d > e) return 0; if (d > e - 1) return K; if (d < r * .17) return C; if (d < r * .3) return K; const q = abs(sin(n * t / 2)); return d > r * .62 ? (q < .16 ? K : A) : abs(sin(n * t / 2 + .8)) < .22 ? A : b; });
/* a flower in profile: petals above, a toothed cup below */
const tulip = (r, A, b, C, G, K) => art(r, r, g => { for (let i = -3; i <= 3; i++) { const t = i * .42; line(g, [[0, round(r * .3)], [round(sin(t) * r * .86), round(r * .3 - cos(t) * r * 1.1)]], max(3, round(r * .3)), i % 2 ? A : b, 1); } nest(g, 0, round(-r * .05), [[round(r * .38), K], [round(r * .3), C], [round(r * .12), A]]); poly(g, [[-r * .75, r * .1], [-r * .3, r * .3], [0, r * .15], [r * .3, r * .3], [r * .75, r * .1], [r * .3, r * .85], [0, r - 1], [-r * .3, r * .85]].map(q => q.map(round)), G); }, K);
function* abadehHeyb(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, A0 = p.a;
  B(g, -X, -Y, X, Y, K); let a = 1;
  a = mitre(g, X, Y, a, R, L, K);
  const hs = [[R, I], [G, R], [L, R]].map(([A, b]) => art(6, 5, g => { nest(g, 0, 0, [[5, A], [2, b]], .8); B(g, 0, 3, 0, 5, A); }, K)), nar = () => { a = meander(g, X, Y, a, 17, 26, I, G, K, hs, 0); };
  nar(); a = fillets(g, X, Y, a, [K, R, K]);
  // linked rosettes between leaves that swing from side to side, dark ground
  const wd = 37, m = a + 18, st = 56, S = [rose(12, O, A0, R, K), rose(12, L, I, R, K), rose(12, A0, O, N, K), rose(12, L, T(L, -.08), O, K)], lf = [G, L, G, N].map((A, i) => art(15, 8, g => { const q = [[-15, 5], [-6, -4], [4, -7], [14, -5], [9, 0], [14, 4], [2, 3], [-6, 7]]; poly(g, q, A); line(g, [[-12, 4], [-3, -1], [9, -4]], 1, i == 3 ? L : T(A, .13), 1); }, K)), bl = art(5, 5, g => { for (const [u, v] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) dia(g, u, v, 2, 2, I); dia(g, 0, 0, 1, 1, R); }, K);
  band(g, X, Y, a, a + wd - 1, p.g);
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m, n = max(2, round(2 * l / st)); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0); for (let i = 0; i < n; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2); lines(g, [[x - 14, -d + 7], [x - 6, -d], [x + 6, -d], [x + 14, -d - 7]], [[3, K], [1, R]], 1); lf[(i + s) % 4].lay(g, x - 7, -d - 10); lf[(i + s + 2) % 4].lay(g, x + 7, -d + 10, 2); if (abs(x) < l - 34) { bl.lay(g, x + 11, -d - 12); bl.lay(g, x - 11, -d + 12); } } g.restore(); }
  ring(g, X - m, Y - m, st, (g, x, y, i, n, s) => S[(i + s) % 4].lay(g, x, y), (g, x, y, s) => S[(s * 3) % 4].lay(g, x, y));
  a += wd; a = fillets(g, X, Y, a, [K, R, K]); nar(); a = mitre(g, X, Y, a, R, N, K);
  const x = X - a, y = Y - a;
  B(g, -x, -y, x, y, R); abrash(g, -x, -y, x, y, R, .025, 5);
  // the dark field: pointed at the ends, scalloped along the sides
  const hx = x * .5, n = max(3, round(hx * 2 / 62)), zz = []; for (let i = 0; i < n; i++) for (const [t, v] of [[0, 15], [.18, 4], [.5, 0], [.82, 4]]) zz.push([-hx + (i + t) * 2 * hx / n, -y + 10 + v]); zz.push([hx, -y + 25]);
  const E = [...zz, [x - 6, 0], ...zz.map(([u, v]) => [u, -v]).reverse(), [-x + 6, 0]].map(q => q.map(round));
  lines(g, E, [[13, K], [11, O], [9, K], [7, A0], [3, R], [1, K]]); poly(g, E, p.g); clip(g, E, () => abrash(g, -x, -y, x, y, p.g, .02, 9));
  yield;
  const mask = [], lay = inlay(g, mask);
  // the octagon with the device, vases on pillars at its two ends
  const r = round(y * .33), oc = k => polyOct(0, 0, r + k);
  lines(g, oc(0), [[7, K], [5, O], [3, K], [1, I]]); poly(g, oc(-1), R); line(g, oc(-6), 1, A0); lay(heyb(round(r * .68), I, R, N, R, K), 0, 0);
  const u8 = octo(5, O, N, I, K, 1); for (let i = 0; i < 8; i++) { const t = (i + .5) * TAU / 8; u8.lay(g, Math.sign(cos(t)) * round(abs(cos(t)) * r * .84), Math.sign(sin(t)) * round(abs(sin(t)) * r * .84)); }
  const rib = ribbed(I, N, K), rib2 = ribbed(L, I, K, 15, 22), rib3 = ribbed(R, O, K, 17, 26), b1 = branchy(G, [O, R], 0, 44, 14), b2 = branchy(A0, [I, R], 0, 34, 7, 5), urn = art(24, 24, g => { poly(g, [[-13, -20], [13, -20], [9, -12], [22, -2], [22, 8], [11, 18], [13, 23], [-13, 23], [-11, 18], [-22, 8], [-22, -2], [-9, -12]], L); poly(g, [[-15, -1], [0, -9], [15, -1], [15, 5], [0, 12], [-15, 5]], R); nest(g, 0, 1, [[7, K], [6, O], [3, N]]); line(g, [[-10, -17], [10, -17]], 1, I, 1); }, K);

  for (const s of [1, -1]) {
    for (const f of [1, -1]) { lay(rib, s * round(r * 1.5), f * round(y * .47)); lay(b1, s * round(r * 1.5 + 62), f * round(y * .47)); lay(b2, s * round(r * .62), f * round(y * .6)); lay(rib2, s * round(r * 2.9), f * round(y * .3)); }
    lay(urn, s * (r + 38), 0); lay(rib3, s * (r + 88), 0); lay(urn, s * (r + 138), 0); if (x - r > 270) lay(rib2, s * (r + 188), 0);
  }
  const big = [rose(10, R, A0, O, K), rose(9, A0, R, I, K), rose(9, L, I, R, K), octo(9, R, I, O, K, 3), rose(10, O, R, I, K), octo(8, I, R, N, K, 1)], bi = [chick(I, K), chick(O, K), hen(A0, R, K), hen(L, I, K)];
  const sm = [octo(5, R, O, I, K, 1), octo(5, A0, R, I, K, 0), octo(5, O, N, I, K, 1), octo(5, I, R, N, K, 0), octo(5, L, R, I, K, 1), chk(R, A0, K, 2), chk(O, R, K, 2), four(L, I, K), four(R, O, K), bot(R, O, K), bot(L, I, K), bot(O, R, K)], ti = [[R, I], [A0, R], [O, R], [I, R], [G, O]].map(([A, b]) => knit(bm('.A. ABA .A.'), { A, B: b }));
  const field = b => { poly(b, E, '#000'); b.globalCompositeOperation = 'destination-out'; line(b, E, 5, '#000'); poly(b, oc(8), '#000'); b.globalCompositeOperation = 'source-over'; };
  pack(g, x, y, kept(field, mask, 2), [{ s: [branchy(R, [I, O], 0, 20, 7, 5), branchy(G, [R, A0], 0, 22, 8, 6)], n: 18, gap: 3, tries: 4000 }, { s: big, n: 46, gap: 3, tries: 8000 }, { s: bi, n: 22, gap: 2, tries: 4000, flip: 1 }, { s: sm, n: 420, gap: 2, tries: 32000, flip: 1 }, { s: ti, n: 700, gap: 1, tries: 26000 }], 12);
  yield;
  const mk = [], lc = inlay(g, mk), hr = min(46, round((x - hx) * .27), round(y * .25)), dv = heyb(hr, I, R, N, G, K);
  for (const s of [1, -1]) for (const f of [1, -1]) { lc(dv, s * (x - hr - 12), f * (y - hr - 10)); }
  const cor = b => { B(b, -x + 2, -y + 2, x - 2, y - 2, '#000'); b.globalCompositeOperation = 'destination-out'; poly(b, E, '#000'); line(b, E, 17, '#000'); b.globalCompositeOperation = 'source-over'; };
  pack(g, x, y, kept(cor, mk, 3), [{ s: [branchy(A0, [I, O], 0, 24, 7, 5)], n: 8, gap: 3, tries: 3000 }, { s: [rose(9, I, A0, N, K), rose(9, L, I, O, K), octo(8, N, O, I, K, 1)], n: 24, gap: 3, tries: 4000 }, { s: [octo(5, N, O, I, K, 1), octo(5, I, N, R, K, 0), octo(5, L, I, R, K, 1), chk(I, N, K, 2), four(O, N, K), bot(I, N, K), bot(N, O, K)], n: 160, gap: 2, tries: 14000 }, { s: [knit(bm('.A. ABA .A.'), { A: O, B: K }), knit(bm('.A. ABA .A.'), { A: K, B: I }), knit(bm('.A. ABA .A.'), { A: I, B: N })], n: 300, gap: 2, tries: 14000 }], 4);
  yield;
}
/* a parrot on a bough, looking to the right */
const parrot = (A, b, I, K) => art(13, 17, g => { poly(g, [[-13, 15], [-9, 3], [-5, -4], [0, -9], [2, -15], [8, -16], [12, -11], [9, -10], [9, -3], [6, 4], [0, 8], [-6, 9], [-10, 16]], A); poly(g, [[-8, 6], [-3, -3], [3, -3], [3, 3], [-3, 6]], b); B(g, 6, -13, 7, -13, I); }, K);
function* abadehVase(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, A0 = p.a;
  B(g, -X, -Y, X, Y, K); let a = 1;
  // narrow stripes with small trefoils, the main one of linked flowers on ivory
  const tre = (A, b) => art(5, 6, g => { poly(g, [[0, -6], [4, 0], [2, 4], [-2, 4], [-4, 0]], A); dia(g, 0, 0, 1, 1, b); B(g, -4, 5, 4, 5, A); }, 0), nar = (gd, l) => { band(g, X, Y, a, a + 14, gd); ring(g, X - a - 7, Y - a - 7, 13, (g, x, y, i) => l[i % l.length].lay(g, x, y), (g, x, y) => nest(g, x, y, [[5, K], [4, O], [2, R]])); a += 15; };
  a = fillets(g, X, Y, a, [R, R, R, K]); nar(I, [tre(K, O), tre(G, I)]); a = fillets(g, X, Y, a, [K, R, K, L, K]);
  const wd = 35, m = a + 17, st = 70, F1 = [rose(12, R, A0, O, K), rose(12, N, L, I, K)], bud = tulip(11, R, A0, O, G, K), bu2 = tulip(11, N, L, I, G, K), sp = art(17, 14, g => { line(g, [[-17, 0], [17, 0]], 1, G, 1); for (const e of [1, -1]) { line(g, [[-6 * e, 0], [-2 * e, -8 * e], [6 * e, -10 * e]], 1, G, 1); poly(g, [[-3 * e, -5 * e], [-10 * e, -12 * e], [-1 * e, -12 * e]], G); nest(g, 9 * e, -9 * e, [[4, e > 0 ? L : O], [2, R]]); poly(g, [[10 * e, 2 * e], [16 * e, 8 * e], [6 * e, 9 * e]], G); } }, 0);
  band(g, X, Y, a, a + wd - 1, I);
  ring(g, X - m, Y - m, 35, (g, x, y, i, n) => { if (i % 2) sp.lay(g, x, y); }, 0, 4); ring(g, X - m, Y - m, 35, (g, x, y, i, n, s) => { if (i % 2 == 0) (i % 4 == 2 ? F1[(i >> 2) % 2] : (i >> 2) % 2 ? bud : bu2).lay(g, x, y); }, (g, x, y, s) => F1[s % 2].lay(g, x, y), 4);
  a += wd; a = fillets(g, X, Y, a, [K, L, K, R, K]); nar(I, [tre(K, O), tre(R, I)]); a = fillets(g, X, Y, a, [K, R, R, K]);
  const x = X - a, y = Y - a; B(g, -x, -y, x, y, p.g); abrash(g, -x, -y, x, y, p.g, .015, 5);
  yield;
  // one repeat: a vase, three roses, two birds under an arch of stems; a tall lotus and a dark rose stand between two vases
  const ny = max(3, round(2 * y / 112)), nx = max(4, round(2 * x / 104)), H = 2 * y / ny, W = 2 * x / nx, h = round(H / 2), w = round(W / 2);
  const Pi = [rose(12, R, A0, I, K, 8), rose(11, A0, R, O, K, 8)], pr = parrot(T(N, .02), L, I, K), pr2 = parrot(p.u, O, I, K), to = tulip(12, A0, R, I, G, K), lo = tulip(16, A0, R, O, N, K), dk = rose(10, p.f, L, O, K, 8), lil = rose(7, R, O, I, K, 6), bl = rose(6, N, L, I, K, 6);
  const leaf = (g, x, y, a, l, c) => { const q = [[0, 0], [l * .4, -l * .24], [l, 0], [l * .4, l * .24]].map(([u, v]) => [round(x + u * cos(a) - v * sin(a)), round(y + u * sin(a) + v * cos(a))]); poly(g, q, c); line(g, [q[0], q[2]], 1, K, 1); };
  const one = v => art(w + 14, h + 4, g => {
    const y0 = h - 5;
    // the arch
    for (const e of [1, -1]) {
      const S = q => line(g, q.map(([u, v]) => [e * u, v]), 2, G, 1);
      S([[7, y0 - 26], [20, y0 - 34], [34, y0 - 48], [38, y0 - 62], [31, y0 - 76], [18, y0 - 84], [4, y0 - 88]]); S([[38, y0 - 62], [w - 2, y0 - 72]]); S([[34, y0 - 48], [w - 3, y0 - 44]]); S([[10, y0 - 12], [24, y0 - 10], [32, y0 - 18]]);
      for (const [u, v, t, l] of [[22, y0 - 36, -2, 10], [36, y0 - 52, .5, 11], [37, y0 - 68, -.7, 11], [26, y0 - 80, -1.9, 10], [26, y0 - 80, 1.2, 9], [12, y0 - 86, -1.9, 9], [28, y0 - 13, .9, 9], [30, y0 - 17, -1, 9], [w - 8, y0 - 46, -2, 9]]) leaf(g, e * u, v, e > 0 ? t : PI - t, l, G);
      (v ? pr2 : pr).lay(g, e * 21, y0 - 60, 0, -e);
      lil.lay(g, e * 34, y0 - 26);
      if (H > 100) bl.lay(g, e * 30, y0 - 93);
    }
    if (H > 100) { rose(9, N, L, O, K, 8).lay(g, 0, y0 - 100); for (const e of [1, -1]) { leaf(g, e * 8, y0 - 100, e > 0 ? -.3 : PI + .3, 13, G); leaf(g, e * 8, y0 - 98, e > 0 ? .5 : PI - .5, 11, G); } }
    // the vase with zigzags, on a foot
    const q = [[-7, y0 - 24], [7, y0 - 24], [5, y0 - 20], [13, y0 - 14], [12, y0 - 7], [5, y0 - 3], [10, y0], [-10, y0], [-5, y0 - 3], [-12, y0 - 7], [-13, y0 - 14], [-5, y0 - 20]]; lines(g, q, [[3, K]]); poly(g, q, G); clip(g, q, () => { for (let i = 0; i < 4; i++) line(g, [[-14, y0 - 19 + i * 5], [-7, y0 - 15 + i * 5], [0, y0 - 19 + i * 5], [7, y0 - 15 + i * 5], [14, y0 - 19 + i * 5]], 1, i % 2 ? O : p.u, 1); });
    to.lay(g, 0, y0 - 64); Pi[v].lay(g, -13, y0 - 36); Pi[v].lay(g, 13, y0 - 36); Pi[1 - v].lay(g, 0, y0 - 46);
  }), O2 = [one(0), one(1)];
  const btw = art(20, h + 2, g => { const y0 = h - 5; line(g, [[0, y0], [0, y0 - 30]], 2, G, 1); for (const e of [1, -1]) { leaf(g, 0, y0 - 6, e > 0 ? -.4 : PI + .4, 16, N); leaf(g, 0, y0 - 10, e > 0 ? -1 : PI + 1, 12, G); } lo.lay(g, 0, y0 - 34); dk.lay(g, 0, y0 - 74); line(g, [[0, y0 - 51], [0, y0 - 98]], 1, G, 1); dk.lay(g, 0, y0 - 74); if (H > 100) tulip(9, R, O, I, G, K).lay(g, 0, y0 - 97); for (const e of [1, -1]) leaf(g, 0, y0 - 60, e > 0 ? -.7 : PI + .7, 10, G); });
  g.save(); g.beginPath(); g.rect(-x - .5, -y - .5, 2 * x + 1, 2 * y + 1); g.clip();
  for (let j = 0; j < ny; j++) { const v = round(-y + (j + .5) * H); B(g, -x, min(y, v + h - 4), x, min(y, v + h - 4), G); for (let i = 0; i < nx; i++) O2[(i + j) % 2].lay(g, round(-x + (i + .5) * W), v); for (let i = 1; i < nx; i++) btw.lay(g, round(-x + i * W), v); yield; }
  g.restore();
  // buds and seeds in what is left
  const c = g.canvas, D = g.getImageData(0, 0, c.width, c.height).data; const free = b => { for (let j = -y + 3; j <= y - 3; j++) for (let i = -x + 3; i <= x - 3; i++) { const k = ((j + Y) * c.width + i + X) * 4; if (D[k] > 175 && D[k + 1] > 165 && D[k + 2] > 130 && D[k] - D[k + 2] < 75) B(b, i, j, i, j, '#000'); } };
  pack(g, x, y, free, [{ s: [rose(5, R, O, I, K, 6), rose(5, N, L, I, K, 6)], n: 90, gap: 2, tries: 9000 }, { s: [knit(bm('..A.. .ABA. AABAA .AAA. ..A..'), { A: R, B: O }), knit(bm('..A.. .ABA. AABAA .AAA. ..A..'), { A: L, B: N })], n: 160, gap: 2, tries: 12000 }, { s: [knit(bm('.A. ABA .A.'), { A: A0, B: R }), knit(bm('AA. .AA ..A'), { A: G })], n: 500, gap: 2, tries: 18000, flip: 1 }], 6);
  yield;
}
designs['abadeh'] = {
  fa: 'آباده', en: 'Abadeh', from: 'Abadeh, Fars', type: 'abadeh',
  like: ['https://knightsantiques.co.uk/983845/antique-abedeh-rug-with-tribal-design-outstanding-example-circa-1920/', 'https://www.knightsantiques.co.uk/528834/antique-abedeh-rug-with-zili-sultan-design-superb-soft-colours-circa-1900/'],
  tone: ['navy and red', 'ivory'],
  dyes: [
    { k: '#17121A', f: '#1A1E3A', g: '#1E2542', t: '#2A3358', u: '#161B32', d: '#26365E', a: '#CE8466', b: '#A2302C', c: '#CF9A46', s: '#4F6B4E', t2: '#5F8AA8', i: '#EDE1C6' },
    { k: '#2A1F1C', f: '#5C2A48', g: '#E6D9B8', t: '#EDE3C8', u: '#5A4030', d: '#2A3C6A', a: '#D98C78', b: '#B8504A', c: '#CC9C54', s: '#3F5A44', t2: '#6D8CAC', i: '#EEE4CA' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? abadehVase : abadehHeyb)(b, X, Y, p); }); },
};
/* ---------- curved drawing on a fine sheet, for the villages of Chahar Mahal ---------- */
/* a quarter of the sheet, 0,0 the middle, laid four times so that it meets itself on the middle knots */
const mirror4 = (g, X, Y, fn) => { const c = cnv(X + 1, Y + 1), b = c.getContext('2d', { willReadFrequently: true }); b.imageSmoothingEnabled = false; b.translate(.5, .5); fn(b); for (const s of [1, -1]) for (const t of [1, -1]) { g.save(); g.scale(s, t); g.drawImage(c, -.5, -.5); g.restore(); } };
/* a soft curve through points */
const curve = (q, n = 10) => { const o = []; for (let i = 0; i + 1 < q.length; i++) { const [a, b, c, d] = [q[max(0, i - 1)], q[i], q[i + 1], q[min(q.length - 1, i + 2)]]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } o.push(q[q.length - 1]); return o; };
/* lobes swelling outwards between points; h: how far, as a part of their width */
const lobes = (q, h = .3, tip = .55) => { const o = []; for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], dx = b[0] - a[0], dy = b[1] - a[1], e = a[2] ?? h; for (let k = 0; k < 14; k++) { const t = k / 14, z = sin(PI * t) ** tip * e; o.push([a[0] + dx * t + dy * z, a[1] + dy * t - dx * z]); } } o.push(q[q.length - 1].slice(0, 2)); return o.map(([x, y]) => [round(max(0, x)), round(max(0, y))]); };
const turnPt = (u, v, a, x = 0, y = 0) => [x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)];
/* a palmette seen from the side, looking along a: rings of petals of three dyes */
const palm = (r, [A, b, C, D], K, a = 0, n = 9) => rule(r + 1, r + 1, (x, y) => {
  const u = x * cos(a) + y * sin(a) + r * .3, v = -x * sin(a) + y * cos(a), t = atan2(v, u), d = hypot(u, v), s = abs(cos(n * t / 2)), e = r * (.62 + .6 * max(0, (1 + cos(t)) / 2) ** .8) * (.84 + .16 * s) * (abs(t) > 2.3 ? .8 : 1), q = d / e;
  if (q > 1) return 0; if (d > e - 1.1) return K;
  if (q > .7) return s < .2 ? K : A; if (q > .7 - 1.3 / e) return K; if (q > .42) return abs(sin(n * t / 2)) < .24 ? T(b, .1) : b; if (q > .42 - 1.2 / e) return K; if (q > .2) return C; return D; });
/* a bent leaf; teeth along its back when it is long */
const blade = (l, A, b, K, a = 0, bend = .5, w = .2) => { const q = [], z = [], N = 16; for (let i = 0; i <= N; i++) { const t = i / N, X = l * t, Y = bend * l * (t * t - t * .4), W = l * w * sin(PI * t ** .7) * (l > 26 ? .8 + .4 * (i % 2) : 1) + .4; q.push([X, Y - W]); z.push([X, Y + W * .7]); } const o = [...q, ...z.reverse()].map(([u, v]) => turnPt(u - l * .5, v, a)), m = ceil(l * .75) + 2; return art(m, m, g => { poly(g, o, A); if (l > 11) line(g, Array.from({ length: 9 }, (_, i) => { const t = .08 + i / 10; return turnPt(l * t - l * .5, bend * l * (t * t - t * .4), a); }), 1, b, 1); }, K); };
/* a boteh whose tip bends over, drawn with a curve; a: where it leans */
const paisley = (r, A, b, C, K, a = 0) => { const P0 = [[-.1, 1], [-.75, .75], [-.85, .1], [-.5, -.45], [0, -.8], [.5, -1.1], [.95, -.95], [.8, -.6], [.5, -.62], [.55, -.2], [.8, .3], [.6, .85], [-.1, 1]], o = s => curve(P0, 5).map(([u, v]) => turnPt(u * r * s, (v * s + (1 - s) * .25) * r, a)); return art(ceil(r * 1.35) + 1, ceil(r * 1.35) + 1, g => { poly(g, o(1), A); poly(g, o(.66), K); poly(g, o(.58), b); nest(g, ...turnPt(0, r * .35, a).map(round), [[max(1, round(r * .22)), C]]); }, K); };
/* scrolling stems with flowers at their hearts, then leaves and buds in what is left. free: where they may grow (a mask on the quarter);
   o: { st, S stem dye, F flowers, L leaves, m small things, seed, had: figures that stand there already } */
const garden = (b, X, Y, free, o) => {
  const W = X + 1, H = Y + 1, st = o.st || 64, c = cnv(W, H), v = c.getContext('2d', { willReadFrequently: true }), m = cnv(W, H), k = m.getContext('2d', { willReadFrequently: true });
  v.translate(.5, .5); k.translate(.5, .5); free(k); k.globalCompositeOperation = 'destination-out'; for (const [s, x, y, r = 0, f = 1, e = 1] of o.had || []) s.lay(k, x, y, r, f, e); k.globalCompositeOperation = 'source-over';
  const D = k.getImageData(0, 0, W, H).data, ok = (x, y, r) => { if (x < 0 || y < 0) return 0; for (let j = -r; j <= r; j += 3) for (let i = -r; i <= r; i += 3) if (i * i + j * j <= r * r + 4) { const u = x + i, w = y + j; if (u < 0 || w < 0) continue; if (u >= W || w >= H || D[(w * W + u) * 4 + 3] < 90) return 0; } return 1; };
  const seats = []; let n = 0;
  for (let j = 0; j * st * .86 < Y + st; j++) for (let i = 0; i * st < X + st; i++) {
    const cx = (i + .5 + (j % 2) * .5 - (j % 2 ? .5 : 0)) * st, cy = (j + .5) * st * .86, d = (i + j) % 2 ? 1 : -1, q = [], a0 = d > 0 ? PI : 0;
    for (let t = 0; t <= 26; t++) { const a = a0 + d * t / 26 * TAU * 1.12, r = st * .5 * (1 - .74 * t / 26); q.push([cx + cos(a) * r, cy + sin(a) * r * .9]); }
    line(v, q, 2, o.S, 1);
    seats.push([round(q[26][0]), round(q[26][1]), 1], [round(q[8][0]), round(q[8][1]), 2], [round(q[0][0]), round(q[0][1]), 3], [round(q[15][0]), round(q[15][1]), 2]);
  }
  v.globalCompositeOperation = 'destination-in'; v.drawImage(m, -.5, -.5); v.globalCompositeOperation = 'source-over';
  b.drawImage(c, -.5, -.5);
  const had = [...(o.had || [])], put = (s, x, y, f = 1) => { s.lay(b, x, y, 0, f); had.push([s, x, y, 0, f]); }, near = (x, y, r) => had.some(([s, u, w]) => hypot(u - x, w - y) < r + max(s.a, s.b) * .92 + 1);
  for (const lv of [1, 3, 2]) for (const [x, y, l] of seats) if (l == lv) { const s = o.F[lv - 1][n++ % o.F[lv - 1].length], r = max(s.a, s.b); if ((x < r && x) || (y < r && y)) continue; if (ok(x, y, r) && !near(x, y, r)) put(s, x, y); }
  const fr = q => { q.drawImage(m, -.5, -.5); q.globalCompositeOperation = 'destination-out'; q.drawImage(c, -.5, -.5); for (const [s, x, y, r = 0, f = 1, e = 1] of had) s.lay(q, x, y, r, f, e); q.globalCompositeOperation = 'source-over'; };
  pack(b, X, Y, fr, o.m, o.seed || 5);
  return had;
};
/* a broad border: flowers on its middle line, from one to the next two arching stems with leaves; every corner holds one whole flower */
const archBorder = (g, X, Y, a, wd, st, gd, o) => {
  band(g, X, Y, a, a + wd - 1, gd); const m = a + (wd >> 1), h = (wd >> 1) - 5;
  for (let s = 0; s < 4; s++) {
    const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m; let n = max(2, round(2 * l / st)); if (n % 2) n++;
    g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0);
    for (let i = 0; i < n; i++) {
      const x0 = at(i, n, l), x1 = at(i + 1, n, l), w = x1 - x0, x = round((x0 + x1) / 2), e = i % 2 ? 1 : -1;
      for (const f of [1, -1]) line(g, curve([[x0, 0], [x0 + w * .2, f * h * .55], [x, f * h * .8], [x1 - w * .2, f * h * .55], [x1, 0]].map(([u, v]) => [u, v - d])), 2, f == e ? o.S : o.S2 || o.S, 1);
      const z = (u, v) => (i % 2 ? [x - u, v - d] : [x + u, v - d]).map(round);
      for (const [k, u, v, fx, fy] of o.mid(w, h)) k.lay(g, ...z(u, v), 0, (i % 2 ? -1 : 1) * (fx || 1), fy || 1);
    }
    for (let i = 1; i < n; i++) { const k = i % 2 ? o.A : o.B; k[((i >> 1) + s) % k.length].lay(g, at(i, n, l), -d); }
    g.restore();
  }
  for (const e of [1, -1]) for (const f of [1, -1]) o.corner.lay(g, e * (X - m), f * (Y - m));
  return a + wd;
};
/* narrow ones: a wave of small flowers, and beads */
const waveRow = (g, X, Y, a, wd, per, gd, S, fl, K) => { band(g, X, Y, a, a + wd - 1, gd); const m = a + (wd - 1) / 2; strip(g, X, Y, a, a + wd - 1, per, (t, d) => { const z = (wd - 1) / 2 + sin(t / per * TAU) * (wd / 2 - 2.6); return abs(d - z) < 1 ? S : 0; }, m); ring(g, X - floor(m), Y - floor(m), per / 2, (g, x, y, i, n, s) => fl[(i + s) % fl.length].lay(g, x, y), (g, x, y, s) => fl[s % fl.length].lay(g, x, y), 2); return a + wd; };
const star = (R, r, n, ph = 0) => Array.from({ length: 2 * n }, (_, i) => { const t = i * PI / n + ph, q = i % 2 ? r : R; return [round(cos(t) * q), round(sin(t) * q)]; });
/* a rose in several reds, petals folded over each other */
const fullRose = (r, A, b, D, K) => rule(r, r, (x, y) => { const d = hypot(x, y), t = atan2(y, x), e = r * (.9 + .1 * cos(5 * t)); if (d > e) return 0; if (d > e - 1) return D; const s = (t / TAU * 5 + d * .16 + 10) % 1; return d < r * .2 ? D : s < .18 ? D : (d % (r * .42)) < r * .12 ? A : s < .55 ? b : A; }, K);

/* ================= 7. Chaleshtor: petalled medallion in a crowded red field, with roses ================= */
function* chaleshtor(g, X, Y, p, v) {
  const K = p.k, I = p.i, R = p.g, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, M = p.b;
  B(g, -X, -Y, X, Y, K); let a = 1;
  const ro = [rose(6, L, I, R, K, 6), rose(6, P, R, O, K, 6), rose(6, O, R, I, K, 6)], beads = () => { strip(g, X, Y, a, a + 4, 7, (t, d) => d == 0 || d == 4 ? K : (t + d) % 7 < 3 ? (v ? I : P) : (t + d) % 7 < 4 ? K : M); a += 5; };
  if (v) { band(g, X, Y, a, a + 3, R); a = a + 4; a = fillets(g, X, Y, a, [K]); } else beads();
  const nar = () => { a = v ? waveRow(g, X, Y, a, 15, 26, I, K, [rose(5, R, P, O, K, 6), rose(5, N, L, I, K, 6)], K) : waveRow(g, X, Y, a, 17, 38, N, G, ro, K); a = fillets(g, X, Y, a, [K, P, K]); };
  nar();
  // the main border in the red of the field
  const pal = (l, r = 14, t = PI / 2) => palm(r, l, K, t), inw = [[P, N, I, R], [I, R, O, N], [L, N, P, O]].map(l => pal(l)), sd = [rose(12, N, L, I, K), rose(12, I, P, R, K), rose(12, O, R, N, K)];
  const lf = [blade(19, G, T(G, .14), K, .5, .6), blade(19, G, T(G, .14), K, 2.6, -.6), blade(15, O, R, K, .2, .7)], bu = [tulip(7, P, I, N, G, K), tulip(7, I, O, R, G, K)], pz = [paisley(9, I, N, O, K), paisley(9, L, N, I, K)];
  a = archBorder(g, X, Y, a, 49, 62, v ? T(R, -.04) : T(R, -.02), { S: G, S2: v ? O : P, A: inw, B: sd, corner: rose(15, I, P, R, K), mid: (w, h) => [[pz[0], 0, -1], [lf[0], -w * .3, -h * .82], [lf[1], w * .3, -h * .82, 1], [lf[1], -w * .26, h * .86, 1, -1], [lf[0], w * .28, h * .86, 1, -1], [bu[0], 1, -h * .95], [bu[1], 0, h * .95, 1, -1], [rose(4, I, R, O, K, 5), -w * .2, 0], [rose(4, O, I, R, K, 5), w * .2, 1]] });
  a = fillets(g, X, Y, a, [K, P, K]); nar();
  const x = X - a, y = Y - a, CG = v ? N : I;
  B(g, -x, -y, x, y, CG); abrash(g, -x, -y, x, y, CG, .015, 4);
  yield;
  // the red field with its waved edge; the corner is what it leaves
  const F = v ? lobes([[x - 5, 0], [x - 40, y * .3, .3], [x - 112, y * .42, .34], [x - 134, y * .78, .28], [x - 214, y * .74, .2], [x - 262, y - 1]], .24)
    : lobes([[x - 5, 0], [x - 34, y * .33, .22], [x - 96, y * .4, .34], [x - 128, y * .73, .24], [x - 208, y * .76, .34], [x - 262, y - 1]], .3), FF = quad(F.filter((q, i, l) => !i || q[0] != l[i - 1][0] || q[1] != l[i - 1][1]));
  const box = [[-x, -y], [x, -y], [x, y + 1], [-x, y + 1]];
  clip(g, box, () => lines(g, FF, v ? [[9, K], [7, P], [3, I], [1, K]] : [[13, K], [11, T(N, -.08)], [5, O], [1, K]])); poly(g, FF, R); clip(g, FF, () => abrash(g, -x, -y, x, y, R, .03, 7));
  yield;
  const MA = round(min(y * .86, x * .46)), MB = round(y * .72);
  const med = quad(lobes([[MA, 0, .12], [MA * .8, MB * .22, .42], [MA * .62, MB * .52, .42], [MA * .4, MB * .78, .42], [MA * .12, MB * .9, .4], [0, MB]].map(([u, w, h]) => [u, w, h]), .4).filter((q, i, l) => !i || q[0] != l[i - 1][0] || q[1] != l[i - 1][1]));
  // pendants on the long axis
  const pen = quad(lobes([[34, 0, .1], [14, 13, .3], [0, 21]], .3)), pd = s => pen.map(([u, w]) => [u + s * (MA + 44), w]);
  const mg = v ? I : N, stem = s => lines(g, [[s * (MA - 2), 0], [s * (x - 40), 0]], [[5, K], [3, P]], 1);
  for (const s of [1, -1]) { stem(s); lines(g, pd(s), [[7, K], [5, v ? I : P], [1, K]]); poly(g, pd(s), v ? I : N); palm(12, [O, R, I, N], K, s > 0 ? 0 : PI).lay(g, s * (MA + 44), 0); palm(17, [P, N, I, O], K, s > 0 ? PI : 0).lay(g, s * (x - 34), 0); }
  lines(g, med, v ? [[11, K], [9, P], [5, K], [3, O]] : [[9, K], [7, P], [3, K], [1, I]]); poly(g, med, mg); clip(g, med, () => abrash(g, -x, -y, x, y, mg, .02, 9));
  yield;
  const smalls = (l, s1) => [{ s: s1, n: 26, gap: 1, tries: 5000 }, { s: l.map(([A, b], i) => blade(13 + (i % 3) * 3, A, b, K, i * 1.05, i % 2 ? .6 : -.6)), n: 90, gap: 1, tries: 14000 }, { s: l.map(([A, b], i) => blade(9, A, b, K, i * 1.9 + .4, .5)), n: 160, gap: 1, tries: 14000 }, { s: l.map(([A, b]) => knit(bm('.A. ABA .A.'), { A, B: b }, K)), n: 300, gap: 1, tries: 14000 }];
  const quarterMask = (inside, outside) => b => { inside(b); b.globalCompositeOperation = 'destination-out'; outside(b); b.globalCompositeOperation = 'source-over'; };
  // the field
  const G2 = T(G, .12), fL = [[G, G2], [O, R], [G, O], [I, N], [G, G2], [P, N], [L, N]];
  mirror4(g, X, Y, b => garden(b, X, Y, quarterMask(q => poly(q, FF, '#000'), q => { line(q, FF, 9, '#000'); poly(q, med, '#000'); line(q, med, 15, '#000'); for (const s of [1]) { poly(q, pd(s), '#000'); line(q, pd(s), 11, '#000'); dia(q, x - 34, 0, 26, 26, '#000'); B(q, 0, -1, x, 4, '#000'); } B(q, 0, y - 2, X, Y, '#000'); }),
    { st: 62, S: G, seed: 4, F: [[palm(15, [L, N, P, O], K, -.8), palm(15, [I, N, O, R], K, .9), palm(14, [O, N, I, P], K, 2.4), palm(15, [N, L, I, P], K, -2.2)], [rose(8, I, P, N, K), rose(8, L, I, R, K), rose(7, O, I, N, K), paisley(9, I, N, O, K, .6)], [rose(10, P, N, I, K), rose(10, I, O, N, K), rose(9, N, O, I, K)]], m: smalls(fL, [paisley(8, I, N, P, K, .4), paisley(8, N, O, I, K, -.9), tulip(7, P, I, N, G, K), tulip(7, O, I, N, G, K)]) }));
  yield;
  // the corners: a wreath of roses round a dark boteh, or scrolls on navy
  const cu = x - (v ? 40 : 62), cv = y - (v ? 36 : 54), wr = v ? 0 : 1, c3 = [fullRose(9, P, M, T(M, -.1), K), fullRose(8, M, P, T(M, -.12), K)], had = [];
  mirror4(g, X, Y, b => {
    const pb = v ? palm(19, [P, L, I, R], K, PI * 1.25) : paisley(17, N, L, O, K, 2.2);
    if (wr) for (let i = 0; i < 13; i++) { const t = .6 + i * .4, s = c3[i % 2], q = [s, round(cu + cos(t) * 37), round(cv + sin(t) * 35)]; s.lay(b, q[1], q[2]); had.push(q); }
    pb.lay(b, cu, cv); had.push([pb, cu, cv]);
    garden(b, X, Y, quarterMask(q => B(q, 0, 0, x - 1, y - 1, '#000'), q => { poly(q, FF, '#000'); line(q, FF, 15, '#000'); }), { st: 48, S: G, seed: 9, had, F: [[rose(9, P, M, O, K), palm(12, v ? [I, P, N, O] : [N, L, P, O], K, .8)], [rose(7, v ? I : N, L, O, K, 6), rose(7, M, P, I, K, 6)], [rose(8, O, R, I, K), rose(8, L, N, I, K)]], m: smalls(v ? [[I, R], [O, R], [G, G2], [L, I], [P, I], [G, G2], [O, I]] : [[G, G2], [N, L], [G, O], [M, P], [G, G2], [K, O], [L, N]], [paisley(8, v ? I : O, M, N, K, 2), tulip(7, M, P, I, G, K)]) });
  });
  yield;
  // the heart of the medallion: a star of ivory and roses, or a dark quatrefoil
  const hr = round(MB * .55), hq = v ? quad(lobes([[MB * .74, 0, .12], [MB * .34, MB * .17, .3], [MB * .2, MB * .34, .1], [0, MB * .56]], .3).filter((q, i, l) => !i || q[0] != l[i - 1][0] || q[1] != l[i - 1][1])) : star(hr * 1.12, hr * .72, 8);
  lines(g, hq, [[7, K], [5, v ? M : P], [1, K]]); poly(g, hq, v ? N : I);
  mirror4(g, X, Y, b => garden(b, X, Y, quarterMask(q => poly(q, med, '#000'), q => { line(q, med, 9, '#000'); poly(q, hq, '#000'); line(q, hq, 11, '#000'); }), { st: 46, S: G, seed: 6, F: [[palm(12, v ? [P, N, O, I] : [O, R, I, N], K, .7), palm(12, v ? [N, L, P, I] : [P, M, I, N], K, -.7), fullRose(9, P, M, T(M, -.1), K)], [rose(7, v ? N : I, v ? L : P, O, K, 6), paisley(9, v ? R : P, v ? O : M, N, K, .8)], [rose(8, v ? M : I, P, O, K, 7), rose(8, L, I, R, K, 7)]], m: smalls(v ? [[G, G2], [N, L], [G, O], [R, P], [G, G2], [K, O], [L, N]] : [[G2, G], [O, R], [I, R], [L, I], [P, M], [G2, G], [O, I]], [paisley(7, v ? N : I, v ? L : R, O, K, .5), tulip(7, v ? M : I, P, O, G, K)]) }));
  yield;
  const big = fullRose(11, P, M, T(M, -.12), K);
  // what stands in the heart: roses, and scrolls between them
  const hd = v ? [[big, round(MB * .5), 0], [big, 0, round(MB * .34)]] : Array.from({ length: 8 }, (_, i) => [big, round(cos(i * PI / 4) * hr * .78), round(sin(i * PI / 4) * hr * .78)]);
  mirror4(g, X, Y, b => garden(b, X, Y, q => { poly(q, hq, '#000'); q.globalCompositeOperation = 'destination-out'; line(q, hq, 7, '#000'); dia(q, 0, 0, 22, 22, '#000'); q.globalCompositeOperation = 'source-over'; }, { st: 32, S: G, seed: 3, had: hd, F: v ? [[rose(7, L, I, O, K, 6)], [rose(5, M, P, O, K, 5)], [rose(6, I, O, R, K, 6)]] : [[rose(5, N, L, O, K, 6)], [rose(4, M, P, O, K, 5)], [rose(6, O, R, N, K, 6)]], m: smalls(v ? [[G2, I], [L, I], [G2, O], [O, R]] : [[G, G2], [N, L], [G2, G], [O, R]], [tulip(6, M, P, O, G, K)]) }));
  for (const [q, u, w] of hd) for (const e of u ? [1, -1] : [1]) for (const f of w ? [1, -1] : [1]) if (v || u >= 0 && w >= 0) q.lay(g, e * u, f * w);
  rose(14, M, P, O, K, 8).lay(g, 0, 0);
  yield;
}
designs['chaleshtor'] = {
  fa: 'چالشتر', en: 'Chaleshtor', from: 'Chaleshtor, Chahar Mahal', type: 'chaleshtor',
  like: ['https://ahmadcarpets.com/48983/', 'https://ahmadcarpets.com/39285/'],
  tone: ['madder red', 'crimson'],
  dyes: [
    { k: '#1D1316', f: '#5E121E', g: '#A8242F', t: '#B83640', u: '#8C1C28', d: '#1F2B47', a: '#E07480', b: '#C93A4C', c: '#C29A4E', s: '#3A5B45', t2: '#6E8CB0', i: '#EFE2C8' },
    { k: '#1C1218', f: '#58101E', g: '#A01E30', t: '#B03040', u: '#86182A', d: '#1A233E', a: '#E08484', b: '#C43A4A', c: '#CFA45A', s: '#3E5C48', t2: '#6684AC', i: '#EDE0C4' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* chaleshtor(b, X, Y, p, o.v); }); },
};
/* ================= 8 and 9. Saman and Boldaji: gardens laid out in panels ================= */
/* panels between bars bw knots wide. kind(i, j) gives the art of a panel: i counted from the middle column, j from the top; bar(g, a, b) one length of a bar, a long and b deep; knot: what stands on the crossings */
const beds = function* (g, x, y, nx, ny, bw, kind, bar, knot, K) {
  const W = (2 * x + 1 + bw) / nx, H = (2 * y + 1 + bw) / ny, X0 = i => round(-x - .5 + i * W), Y0 = j => round(-y - .5 + j * H), made = new Map();
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
    const a = X0(i), b = X0(i + 1) - bw - 1, c = Y0(j), d = Y0(j + 1) - bw - 1, A = floor((b - a) / 2), D = floor((d - c) / 2), f = kind(i - (nx - 1) / 2, j), key = f.key + '/' + A + '/' + D;
    let s = made.get(key); if (!s) { s = art(A, D, q => f.draw(q, A, D), 0); made.set(key, s); }
    B(g, a, c, b, d, K); s.lay(g, a + A, c + D, 0, i - (nx - 1) / 2 > 0 ? -1 : 1); if (j % 4 == 3) yield;
  }
  for (let j = 1; j < ny; j++) for (let i = 0; i < nx; i++) { const a = X0(i), b = X0(i + 1) - bw - 1, l = (b - a) >> 1; bar(g, a + l, Y0(j) - (bw >> 1) - 1, l, (bw - 1) >> 1, 0); }
  for (let i = 1; i < nx; i++) for (let j = 0; j < ny; j++) { const c = Y0(j), d = Y0(j + 1) - bw - 1, l = (d - c) >> 1; bar(g, X0(i) - (bw >> 1) - 1, c + l, l, (bw - 1) >> 1, 1); }
  for (let i = 1; i < nx; i++) for (let j = 1; j < ny; j++) knot(g, X0(i) - (bw >> 1) - 1, Y0(j) - (bw >> 1) - 1);
  yield;
};
const lying = (g, x, y, up, f) => { g.save(); g.translate(x, y); if (up) g.transform(0, 1, 1, 0, 0, 0); f(); g.restore(); };
/* a cypress of chevrons on a short trunk */
const chevCypress = (a, b, A, C, K, S) => art(a, b, g => { const st = round(b * .28), w = y => { const t = (y + b) / (2 * b - st); return round(a * min(1, 1.1 * sin(PI * .84 * min(1, t + .01) ** 1.15)) * (t > .93 ? 1 - (t - .93) * 7 : 1)); }; for (let y = -b; y <= b - st; y++) { const u = w(y); for (let x = -u; x <= u; x++) B(g, x, y, x, y, abs(x) == u ? K : ((y + abs(x) * .8) % 8 + 8) % 8 < 2.4 ? C : A); } B(g, -2, b - st, 2, b, S); B(g, -6, b - 2, 6, b, S); }, K);
/* an odd weaver's bird with a long tail; to the right */
const songbird = (A, b, I, K) => art(15, 10, g => { poly(g, [[-15, 6], [-8, 0], [-3, -4], [3, -5], [5, -10], [10, -10], [14, -7], [10, -6], [9, 0], [4, 5], [-3, 6], [-10, 7]], A); poly(g, [[-6, 2], [0, -2], [5, 0], [1, 4]], b); B(g, 8, -8, 9, -8, I); for (const x of [0, 4]) line(g, [[x, 5], [x, 10]], 1, K, 1); }, K);
const deer = (A, b, K) => art(17, 15, g => { poly(g, [[-15, -3], [6, -4], [10, -12], [16, -11], [15, -7], [11, -6], [9, 3], [9, 15], [6, 15], [5, 5], [-9, 5], [-11, 15], [-14, 15], [-14, 3]], A); lines(g, [[11, -12], [9, -15], [5, -15]], [[1, A]], 1); lines(g, [[13, -12], [13, -15]], [[1, A]], 1); for (const [u, v] of [[-10, 0], [-4, 1], [2, 0]]) dia(g, u, v, 1, 1, b); B(g, 13, -10, 13, -10, K); }, K);
const vaseOn = (g, x, y, s, A, b, K, I) => { const q = [[-6, -15], [6, -15], [4, -10], [11, -3], [10, 6], [4, 11], [8, 14], [-8, 14], [-4, 11], [-10, 6], [-11, -3], [-4, -10]].map(([u, v]) => [round(x + u * s), round(y + v * s)]); lines(g, q, [[3, K]]); poly(g, q, A); line(g, [[x - round(9 * s), y - 1], [x - round(4 * s), y + 3], [x, y - 1], [x + round(4 * s), y + 3], [x + round(9 * s), y - 1]], 2, b, 1); B(g, x - round(5 * s), y - round(13 * s), x + round(5 * s), y - round(13 * s), I); };
/* bars of Saman: a dark oval between chevrons */
const samanBar = p => (g, x, y, l, d, up) => lying(g, x, y, up, () => {
  const K = p.k; B(g, -l, -d, l, d, K); B(g, -l, -d + 1, l, d - 1, p.i);
  for (let u = 0; u <= l; u++) for (let v = -d + 1; v < d; v++) { const e = u - 14 - abs(v) * .8, c = e < 0 ? 0 : e < 7 ? p.s : e < 9 ? K : e < 16 ? p.c : e < 18 ? K : e < 24 ? p.i : e < 26 ? K : p.u; if (c) for (const s of [1, -1]) B(g, s * u, v, s * u, v, c); }
  dia(g, 0, 0, 10, d - 2, K); dia(g, 0, 0, 8, d - 3, p.b); dia(g, 0, 0, 3, 2, p.i); for (const s of [1, -1]) if (l > 44) { dia(g, s * (l - 8), 0, 5, d - 3, p.b); dia(g, s * (l - 8), 0, 2, 1, p.i); }
});
function* saman(g, X, Y, p, v) {
  const K = p.k, I = p.i, R = p.g, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, M = p.b, G2 = T(G, .13);
  B(g, -X, -Y, X, Y, K); let a = 1;
  a = mitre(g, X, Y, a, P, M, K);
  const tu = [tulip(6, P, I, O, G, K), tulip(6, I, P, M, G, K)], nar = () => { band(g, X, Y, a, a + 18, v ? N : M); strip(g, X, Y, a, a + 18, 48, (t, d) => abs(d - 9 - sin(t / 48 * TAU) * 6) < 1 ? G2 : 0, a + 9); ring(g, X - a - 9, Y - a - 9, 24, (g, x, y, i) => tu[i % 2].lay(g, x, y, 0, 1, i % 2 ? 1 : -1), (g, x, y) => rose(7, I, P, O, K, 6).lay(g, x, y), 2); a += 19; a = fillets(g, X, Y, a, [K, O, K]); };
  a = fillets(g, X, Y, a, []); nar();
  // ivory: rosettes and palmettes by turns, dark sickle leaves behind them
  const sick = blade(24, N, L, K, .45, .9, .24), gl = blade(17, G, G2, K, -.5, .7), pa = [[P, I, R, O], [M, P, I, N], [L, I, M, N]].map(l => palm(15, l, K, -PI / 2)), rr = [rose(13, P, I, M, K, 10), rose(13, O, P, N, K, 10), rose(13, M, P, O, K, 10)];
  a = archBorder(g, X, Y, a, 47, 66, I, { S: G, S2: G, A: rr, B: pa, corner: palm(17, [P, I, M, N], K, PI / 4), mid: (w, h) => [[sick, -w * .12, -h * .62], [sick, w * .12, h * .62, -1, -1], [gl, w * .26, -h * .6], [gl, -w * .26, h * .6, -1, -1], [rose(5, M, P, O, K, 6), w * .06, -h * .15], [tulip(6, M, P, O, G, K), w * .02, -h * .98], [tulip(6, L, I, N, G, K), -w * .02, h * .98, 1, -1], [rose(4, O, R, N, K, 5), -w * .02, h * .2]] });
  a = fillets(g, X, Y, a, [K, O, K]); nar();
  const x = X - a, y = Y - a;
  yield;
  if (!v) {
    const big = fullRose(10, P, M, T(M, -.12), K), sm = fullRose(8, P, M, T(M, -.12), K), sb = [songbird(I, L, K, K), songbird(O, M, K, K)], dr = deer(I, L, K), lv = [blade(15, G, G2, K, .6, .6), blade(15, G, G2, K, 2.4, -.6), blade(12, G2, G, K, -.9, .5)], bl = [rose(6, M, P, O, K, 6), rose(6, N, L, I, K, 6), rose(6, O, I, M, K, 6)];
    const edge = (g, a, b, gd, e) => { B(g, -a, -b, a, b, gd); for (const [d, c] of [[0, K], [1, e], [2, K]]) { B(g, -a + d, -b + d, a - d, -b + d, c); B(g, -a + d, b - d, a - d, b - d, c); B(g, -a + d, -b + d, -a + d, b - d, c); B(g, a - d, -b + d, a - d, b - d, c); } };
    const fill = (g, a, b, had, gd, l, seed) => { const D = g.getImageData(0, 0, 2 * a + 1, 2 * b + 1).data, q = hex3(gd); pack(g, a, b, m => { for (let j = -b + 5; j <= b - 5; j++) for (let i = -a + 5; i <= a - 5; i++) { const k = ((j + b) * (2 * a + 1) + i + a) * 4; if (abs(D[k] - q[0]) + abs(D[k + 1] - q[1]) + abs(D[k + 2] - q[2]) < 12) B(m, i, j, i, j, '#000'); } }, l, seed); };
    const wee = (l) => [{ s: [bl[0], bl[1], bl[2]].slice(0, l), n: 9, gap: 2, tries: 1500 }, { s: [blade(9, G, G2, K, .7, .5), blade(9, G2, G, K, 2.3, .5), blade(9, O, M, K, -.8, .5), blade(9, G, G2, K, -2.2, .5)], n: 22, gap: 2, tries: 2500 }, { s: [knit(bm('.A. ABA .A.'), { A: P, B: M }, K), knit(bm('.A. ABA .A.'), { A: O, B: I }, K)], n: 24, gap: 2, tries: 2000 }];
    const kinds = {
      // a wreath of roses round a white deer and birds
      wreath: { key: 'w', draw: (g, a, b) => { edge(g, a, b, N, I); const r = min(a, b) - 17; for (let i = 0; i < 14; i++) { const t = (i + .5) / 14 * TAU; lv[i % 2].lay(g, round(cos(t) * (r + a - b) * .82), round(sin(t) * r * .82)); } for (let i = 0; i < 14; i++) { const t = i / 14 * TAU; (i % 2 ? sm : big).lay(g, round(cos(t) * (r + (a - b) * .9)), round(sin(t) * r)); } dr.lay(g, 0, 8); sb[0].lay(g, -3, -18); fill(g, a, b, 0, N, wee(3), 4); } },
      cypress: { key: 'c', draw: (g, a, b) => { edge(g, a, b, I, M); chevCypress(19, b - 9, R, N, K, O).lay(g, 0, 0); for (const e of [1, -1]) { line(g, [[e * 8, b - 6], [e * 30, b - 14]], 1, G, 1); fullRose(13, P, M, T(M, -.12), K).lay(g, e * round(a * .56), b - 22); line(g, curve([[e * 6, b - 8], [e * a * .8, b - 44], [e * a * .5, -b * .35], [e * a * .72, -b * .7]].map(q => q.map(round))), 1, G, 1); sb[e > 0 ? 0 : 1].lay(g, e * round(a * .52), -4, 0, -e); tulip(10, P, M, O, G, K).lay(g, e * round(a * .7), -round(b * .66)); bl[1].lay(g, e * round(a * .42), -round(b * .42)); } fill(g, a, b, 0, I, wee(3), 6); } },
      bush: { key: 'b', draw: (g, a, b) => { edge(g, a, b, I, M); lines(g, [[0, b - 6], [0, -b + 20]], [[3, G]], 1); for (const e of [1, -1]) { for (const [u, w, f] of [[.62, .5, big], [.7, .02, sm], [.42, -.34, bl[1]], [.72, -.55, bl[0]], [.3, .22, bl[2]]]) { line(g, curve([[0, b * (w + .36)], [e * a * u * .5, b * (w + .3)], [e * a * u, b * w]].map(q => q.map(round))), 2, G, 1); f.lay(g, e * round(a * u), round(b * w)); lv[e > 0 ? 0 : 1].lay(g, e * round(a * u * .55), round(b * (w + .2))); } } palm(16, [P, M, I, N], K, -PI / 2).lay(g, 0, -round(b * .62)); palm(13, [L, N, O, M], K, -PI / 2).lay(g, 0, round(b * .02)); vaseOn(g, 0, b - 18, .8, N, L, K, I); fill(g, a, b, 0, I, wee(3), 9); } },
      // a great boteh that bends like a bird, on red
      bend: { key: 'n', draw: (g, a, b) => { edge(g, a, b, M, I); const z = paisley(30, I, N, O, K, -.5); line(g, curve([[a * .3, b - 8], [-a * .1, b * .55], [-a * .5, b * .35], [-a * .66, -b * .2]].map(q => q.map(round))), 2, G, 1); z.lay(g, -round(a * .2), -round(b * .22)); for (const [u, w, t] of [[.12, .55, .3], [-.2, .62, 2.7], [.36, .3, -.7], [.5, .62, .2], [-.62, .5, 2.3]]) blade(26, O, R, K, t, .7, .2).lay(g, round(a * u), round(b * w)); palm(15, [P, I, N, O], K, -.8).lay(g, round(a * .55), -round(b * .02)); rose(9, I, P, N, K).lay(g, round(a * .62), -round(b * .6)); rose(7, N, L, I, K, 6).lay(g, round(a * .22), -round(b * .66)); fill(g, a, b, 0, M, [{ s: [rose(5, I, O, N, K, 6), rose(5, P, I, N, K, 6)], n: 8, gap: 2, tries: 900 }, ...wee(2).slice(1)], 3); } },
      jar: { key: 'j', draw: (g, a, b) => { edge(g, a, b, R, O); vaseOn(g, 0, round(b * .3), 1.9, P, N, K, I); for (const e of [1, -1]) { line(g, curve([[e * 8, -b * .16], [e * a * .5, -b * .3], [e * a * .66, b * .1], [e * a * .5, b * .5]].map(q => q.map(round))), 2, G2, 1); big.lay(g, e * round(a * .62), round(b * .62)); sm.lay(g, e * round(a * .66), round(b * .05)); bl[2].lay(g, e * round(a * .4), -round(b * .3)); tulip(9, I, P, N, G, K).lay(g, e * round(a * .68), -round(b * .5)); lv[e > 0 ? 0 : 1].lay(g, e * round(a * .46), round(b * .3)); } line(g, [[0, -b * .1], [0, -b * .5]].map(q => q.map(round)), 2, G2, 1); palm(17, [I, L, M, O], K, -PI / 2).lay(g, 0, -round(b * .5)); fill(g, a, b, 0, R, wee(3), 7); } },
      // a niche: two columns, a drawn curtain, a vase of flowers
      niche: { key: 'q', draw: (g, a, b) => { edge(g, a, b, L, M); poly(g, [[-a + 4, -b + 4], [a - 4, -b + 4], [a - 4, -b + 30], [a * .5, -b + 26], [a * .28, -b + 17], [0, -b + 12], [-a * .28, -b + 17], [-a * .5, -b + 26], [-a + 4, -b + 30]].map(q => q.map(round)), M); line(g, [[-a + 4, -b + 30], [-a * .5, -b + 26], [-a * .28, -b + 17], [0, -b + 12], [a * .28, -b + 17], [a * .5, -b + 26], [a - 4, -b + 30]].map(q => q.map(round)), 2, K, 1); for (const e of [1, -1]) { for (const [q, c] of [[[[a - 5, -b + 31], [a * .56, -b + 31], [a * .62, 0], [a - 5, b * .45]], P], [[[a * .5, -b + 28], [a * .4, -b + 24], [a * .4, b - 16], [a * .5, b - 16]], I]]) { const z = q.map(([u, w]) => [round(e * u), round(w)]); poly(g, z, c); line(g, z, 1, K); } for (let i = 0; i < 4; i++) line(g, [[e * (a - 9 - i * 5), -b + 32], [e * (a - 7 - i * 3), round(b * (.3 - i * .08))]], 1, M, 1); B(g, e > 0 ? round(a * .36) : -round(a * .54), b - 16, e > 0 ? round(a * .54) : -round(a * .36), b - 10, O); rose(6, I, P, M, K, 6).lay(g, e * round(a * .74), round(b * .66)); } vaseOn(g, 0, round(b * .52), 1.1, N, O, K, I); rose(12, P, M, O, K, 8).lay(g, 0, -round(b * .24)); for (const e of [1, -1]) { sm.lay(g, e * 14, round(b * .06)); bl[2].lay(g, e * 16, -round(b * .3)); lv[e > 0 ? 0 : 1].lay(g, e * 20, round(b * .3)); } bl[1].lay(g, 0, -round(b * .5)); fill(g, a, b, 0, L, wee(1).slice(1), 5); } },
    };
    const nx = max(3, round((2 * x + 1) / 158)) | 1, ny = 3, T3 = [['jar', 'niche', 'jar'], ['bush', 'bend', 'bush'], ['wreath', 'cypress', 'wreath'], ['bush', 'bend', 'bush']];
    yield* beds(g, x, y, nx, ny, 15, (i, j) => kinds[T3[abs(i) % 4][j]], samanBar(p), (g, u, w) => { B(g, u - 7, w - 7, u + 7, w + 7, K); octo(7, L, N, I, K, 1).lay(g, u, w); }, K);
    return;
  }
  // the medallion: broken and curved lines together, on a net of flowering stems
  B(g, -x, -y, x, y, R); abrash(g, -x, -y, x, y, R, .035, 11);
  const nx = max(3, round(x / 48)), ny = max(3, round(y / 48)), sx = x / nx, sy = y / ny, at2 = (i, j) => [round(i * sx), round(j * sy)];
  mirror4(g, X, Y, b => {
    for (let i = -ny; i <= nx + 1; i++) for (const e of [1, -1]) { const q = []; for (let k = 0; k <= ny; k++) q.push(at2(e > 0 ? i + k : i + ny - k, k)); clip(b, [[0, 0], [x, 0], [x, y], [0, y]], () => { for (let k = 0; k + 1 < q.length; k++) { const [u, w] = q[k], [z, t] = q[k + 1], m = [(u + z) / 2, (w + t) / 2]; line(b, curve([[u, w], [m[0] - 5 * e, m[1] + 5], [z, t]].map(q => q.map(round)), 6), 2, G2, 1); } }); }
    const F = [palm(14, [P, I, N, O], K, -PI / 2), rose(11, I, P, O, K), palm(14, [O, I, N, P], K, PI / 2), rose(11, L, I, M, K)], S2 = [rose(6, O, I, N, K, 6), tulip(8, I, P, O, G, K), rose(6, P, I, O, K, 6)];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const [u, w] = at2(i, j); if ((i + j) % 2 == 0) { if (u + 15 < x && w + 15 < y) F[(i + j * 2) / 1 % 4 | 0].lay(b, u, w); } else { if (u + 10 < x && w + 10 < y) S2[(i + j) % 3].lay(b, u, w); for (const [d, f] of [[-16, 0], [16, 0]]) if (u + d + 8 < x && u + d > 8 && w + 9 < y) blade(12, G, G2, K, d > 0 ? .3 : 2.8, .5).lay(b, u + d, w); } }
    // small things in every mesh
    const L3 = [rose(5, I, M, O, K, 6), rose(5, P, I, N, K, 6), rose(5, O, N, I, K, 6)], pz = [paisley(7, I, N, O, K, .3), paisley(7, P, N, I, K, -.3), tulip(6, O, I, N, G, K)];
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const go = (s, m, n) => { const [u, w] = at2(m, n); if (u + s.a + 2 < x && w + s.b + 2 < y) s.lay(b, u, w); }; go(L3[(i + j) % 3], i + .5, j + .5); go(pz[(i * 2 + j) % 3], i + .5, j); go(pz[(i + j * 2 + 1) % 3], i, j + .5); }
  });
  yield;
  // ivory corners, stepped, with a cypress in each
  const cw = round(x * .4), ch = round(y * .72), C0 = [[x - cw, y], [x - cw + 10, y - 22], [x - cw + 34, y - 22], [x - cw + 34, y - ch * .5], [x - cw * .5, y - ch * .5], [x - cw * .42, y - ch * .78], [x - 26, y - ch * .78], [x - 22, y - ch], [x, y - ch], [x, y]].map(q => q.map(round));
  mirror4(g, X, Y, b => {
    clip(b, [[0, 0], [x, 0], [x, y + 1], [0, y + 1]], () => { lines(b, C0, [[13, K], [11, N], [5, O], [1, K]]); poly(b, C0, I); });
    const cy = chevCypress(17, 38, G, N, K, O), had = [[cy, x - 40, y - 46, 0, 1, -1], [cy, x - 40, y - 46], [fullRose(11, P, M, T(M, -.12), K), x - 78, y - 22]]; had[2][0].lay(b, had[2][1], had[2][2]);
    garden(b, X, Y, q => { poly(q, C0, '#000'); q.globalCompositeOperation = 'destination-out'; line(q, C0, 9, '#000'); q.globalCompositeOperation = 'source-over'; }, { st: 40, S: G, seed: 4, had, F: [[rose(9, M, P, O, K), palm(11, [N, L, P, O], K, -PI / 2)], [rose(6, O, M, N, K, 6)], [rose(7, L, I, M, K, 6)]], m: [{ s: [blade(13, G, G2, K, .7, .5), blade(13, N, L, K, 2.2, .5), blade(12, O, M, K, -.7, .5)], n: 60, gap: 2, tries: 7000 }, { s: [knit(bm('.A. ABA .A.'), { A: P, B: M }, K), knit(bm('.A. ABA .A.'), { A: L, B: N }, K)], n: 60, gap: 2, tries: 4000 }] });
  });
  for (const e of [1, -1]) for (const f of [1, -1]) chevCypress(17, 38, G, N, K, O).lay(g, e * (x - 40), f * (y - 46));
  yield;
  const A = round(min(x * .5, y * .95)), D = round(y * .76), md = quad([[A, 0], [A * .9, D * .16], [A * .84, D * .16], ...lobes([[A * .84, D * .16, .3], [A * .62, D * .5, .3], [A * .34, D * .78, .3]], .3), [A * .3, D * .78], [A * .16, D * .88], [0, D]].map(q => q.map(round)).filter((q, i, l) => !i || q[0] != l[i - 1][0] || q[1] != l[i - 1][1]));
  const pn = quad([[40, 0], [26, 8], [18, 20], [10, 20], [0, 30]]);
  for (const s of [1, -1]) { const u = s * (A + 48); lines(g, [[s * A, 0], [s * (A + 84), 0]], [[7, K], [5, O]], 1); const q = pn.map(([m, n]) => [m + u, n]); lines(g, q, [[9, K], [7, O], [3, K], [1, I]]); poly(g, q, N); palm(14, [P, I, M, O], K, s > 0 ? 0 : PI).lay(g, u, 0); }
  lines(g, md, [[17, K], [15, O], [11, K], [9, I], [3, K], [1, M]]); poly(g, md, N); clip(g, md, () => abrash(g, -x, -y, x, y, N, .02, 2));
  yield;
  // in it an ivory lozenge with a vase, willows above and below, cypresses to the sides
  const il = quad([[A * .4, 0], [A * .3, D * .16], [A * .24, D * .16], [A * .14, D * .34], [A * .08, D * .34], [0, D * .46]].map(q => q.map(round)));
  const wil = art(30, 27, g => { lines(g, [[0, 27], [0, -16]], [[3, O]], 1); for (let i = 1; i < 6; i++) for (const e of [1, -1]) { const u = i * 5; line(g, curve([[0, -14 + i], [e * u * .6, -26 + i * 2.4], [e * u, -14 + i * 2], [e * (u + 1), 14 - i * 2]].map(q => q.map(round)), 6), 2, i % 2 ? G2 : G, 1); for (let y = -10 + i * 2; y < 12 - i * 2; y += 5) B(g, e * (u + 2), y, e * (u + 2), y + 1, i % 2 ? O : I); } }, 0);
  const had = [], pt = (s, u, w) => had.push([s, round(u), round(w)]);
  lines(g, il, [[9, K], [7, M], [3, K], [1, O]]); poly(g, il, I);
  vaseOn(g, 0, round(D * .2), 1.3, N, O, K, I); for (const e of [1, -1]) { line(g, curve([[e * 4, D * .06], [e * A * .12, -D * .04], [e * A * .22, D * .08]].map(q => q.map(round))), 2, G, 1); fullRose(9, P, M, T(M, -.12), K).lay(g, e * round(A * .22), round(D * .05)); rose(6, L, I, N, K, 6).lay(g, e * round(A * .1), -round(D * .12)); blade(13, G, G2, K, e > 0 ? .5 : 2.6, .5).lay(g, e * round(A * .13), round(D * .12)); } palm(15, [P, M, O, N], K, -PI / 2).lay(g, 0, -round(D * .16)); rose(5, O, M, N, K, 6).lay(g, 0, -round(D * .34));
  { const c = g.canvas, Z = g.getImageData(0, 0, c.width, c.height).data, q = hex3(I); pack(g, X, Y, b => { for (let j = -round(D * .42); j <= D * .42; j++) for (let i = -round(A * .37); i <= A * .37; i++) { const k = ((j + Y) * c.width + i + X) * 4; if (abs(i) / A / .39 + abs(j) / D / .45 < 1 && abs(Z[k] - q[0]) + abs(Z[k + 1] - q[1]) < 8) B(b, i, j, i, j, '#000'); } }, [{ s: [rose(5, L, I, N, K, 6), rose(5, P, M, O, K, 6), rose(5, O, M, N, K, 6)], n: 16, gap: 2, tries: 40000 }, { s: [blade(10, G, G2, K, .7, .5), blade(10, G2, G, K, 2.3, .5), blade(10, N, L, K, -.8, .5), blade(10, G, G2, K, -2.2, .5)], n: 40, gap: 2, tries: 60000 }, { s: [knit(bm('.A. ABA .A.'), { A: P, B: M }, K), knit(bm('.A. ABA .A.'), { A: L, B: N }, K)], n: 40, gap: 2, tries: 40000 }], 5); }
  const cq = chevCypress(12, 30, G2, O, K, O);
  for (const f of [1, -1]) { wil.lay(g, 0, f * round(D * .68), 0, 1, 1); for (const e of [1, -1]) { cq.lay(g, e * round(A * .52), f * round(D * .3)); rose(11, O, P, I, K).lay(g, e * round(A * .3), f * round(D * .55)); } } for (const e of [1, -1]) { palm(17, [I, P, M, O], K, e > 0 ? 0 : PI).lay(g, e * round(A * .7), 0); }
  pt(wil, 0, D * .68); pt(cq, A * .52, D * .3); pt(rose(11, O, P, I, K), A * .3, D * .55); pt(palm(17, [I, P, M, O], K, 0), A * .7, 0);
  mirror4(g, X, Y, b => garden(b, X, Y, q => { poly(q, md, '#000'); q.globalCompositeOperation = 'destination-out'; line(q, md, 9, '#000'); poly(q, il, '#000'); line(q, il, 13, '#000'); q.globalCompositeOperation = 'source-over'; }, { st: 36, S: G, seed: 5, had, F: [[rose(7, P, I, O, K, 6), rose(7, L, I, M, K, 6)], [rose(5, O, I, N, K, 6)], [rose(6, I, P, M, K, 6)]], m: [{ s: [blade(12, G2, G, K, .7, .5), blade(12, O, M, K, 2.2, .5), blade(11, L, I, K, -.7, .5)], n: 60, gap: 2, tries: 7000 }, { s: [knit(bm('.A. ABA .A.'), { A: P, B: M }, K), knit(bm('.A. ABA .A.'), { A: O, B: I }, K)], n: 80, gap: 2, tries: 5000 }] }));
  yield;
}
const hex3 = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
designs['saman'] = {
  fa: 'سامان', en: 'Saman', from: 'Saman, Chahar Mahal', type: 'saman',
  like: ['https://bid.sarasotaestateauction.com/online-auctions/sarasota-estate/rare-persian-hand-knotted-saman-bakhtiari-garden-panel-wool-rug-9537650', null],
  tone: ['ivory and red', 'brownish red'],
  dyes: [
    { k: '#1D1518', f: '#5E1F1E', g: '#8F3A32', t: '#A04A40', u: '#722A26', d: '#222C52', a: '#E0988A', b: '#A83234', c: '#C99C48', s: '#46654F', t2: '#5C7FA4', i: '#EDE2C8' },
    { k: '#1C1416', f: '#54201E', g: '#86382E', t: '#984838', u: '#6C2A24', d: '#1E2440', a: '#DB9A82', b: '#A23A34', c: '#CDA04C', s: '#486850', t2: '#6888A4', i: '#EADFC4' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* saman(b, X, Y, p, o.v); }); },
};
/* ---------- figures of Boldaji: trees and vases turned to geometry ---------- */
/* a flame-shaped cypress with a jagged edge, small flowers inside */
const jagTree = (a, b, A, l, K, out) => art(a, b, g => {
  const n = 7, q = [[0, -b]]; for (let i = 0; i < n; i++) { const t = (i + 1) / n, w = a * sin(PI * min(1, t * .8 + .06)) ** .9; q.push([round(w * .74), round(-b + (2 * b - 14) * (t - .5 / n))], [round(w), round(-b + (2 * b - 14) * (t - .5 / n) - 4)], [round(w * .72), round(-b + (2 * b - 14) * t)]); } q.push([3, b - 12], [3, b], [-3, b], [-3, b - 12]);
  for (let i = q.length - 5; i > 0; i--) q.push([-q[i][0], q[i][1]]);
  poly(g, q, A); for (let j = 0; j < 4; j++) for (const u of j % 2 ? [-1, 1] : [0]) { const y = round(-b * .5 + j * b * .36), s = l[j % l.length]; if (abs(u) * a * .36 < a) nest(g, u * round(a * .36), y, [[3, K], [2, s], [0, A]]); }
}, out || K);
/* a tree like a comb: heavy toothed branches on both sides of a thin stem */
const combTree = (a, b, A, b2, S, K, n = 4) => art(a, b, g => {
  lines(g, [[0, -b + 4], [0, b]], [[3, S]], 1);
  const h = floor((2 * b - 16) / n / 2) - 2;
  for (let i = 0; i < n; i++) { const y = round(-b + 10 + h + i * (2 * b - 16) / n); for (const e of [1, -1]) { const q = [[5, y - h + 3]]; const m = 6; for (let k = 0; k < m; k++) { const u = 5 + (a - 6) * k / m, w = 5 + (a - 6) * (k + 1) / m; q.push([round(u + 2), y - h], [round(w), y - h + 3]); } for (let k = m - 1; k >= 0; k--) { const u = 5 + (a - 6) * k / m, w = 5 + (a - 6) * (k + 1) / m; q.push([round(w - 1), y + h - 3], [round(u + 2), y + h]); } q.push([5, y + h - 3]); const z = q.map(([u, w]) => [u * e, w]); poly(g, z, (i + (e > 0)) % 2 ? A : b2); line(g, z, 1, K); line(g, [[e * 2, y], [e * 7, y]], 1, S, 1); } if (i < n - 1 || 1) for (const e of [1, -1]) nest(g, e * 6, round(y + (2 * b - 16) / n / 2) - 1, [[2, S]]); }
  for (const e of [1, -1]) nest(g, e * 5, -b + 5, [[3, S], [1, A]]);
}, 0);
/* a square flower: eight blocks round a heart */
const blockRose = (r, A, b, C, I, K) => art(r, r, g => { const u = round(r * .3); for (const [x, y, c] of [[0, -2.2, A], [0, 2.2, A], [-2.2, 0, A], [2.2, 0, A], [-1.4, -1.4, b], [1.4, -1.4, b], [-1.4, 1.4, b], [1.4, 1.4, b]]) { const X = round(x * u), Y = round(y * u); if (x && y) B(g, X - u + 1, Y - u + 1, X + u - 1, Y + u - 1, c); else if (x) B(g, X - u, Y - round(u * .7), X + u, Y + round(u * .7), c); else B(g, X - round(u * .7), Y - u, X + round(u * .7), Y + u, c); if (x && y) line(g, [[Math.sign(x) * u, Math.sign(y) * u], [X + Math.sign(x) * (u - 1), Y + Math.sign(y) * (u - 1)]], 1, K, 1); } B(g, -u, -u, u, u, K); B(g, -u + 1, -u + 1, u - 1, u - 1, C); B(g, -2, -2, 2, 2, I); B(g, -1, -1, 1, 1, K); dia(g, 0, -r + 1, 2, 2, C); dia(g, 0, r - 1, 2, 2, C); }, K);
/* leaves rising like flames from a small foot */
const flame = (a, b, l, K) => art(a, b, g => { const n = l.length; for (let i = n - 1; i >= 0; i--) for (const e of [1, -1]) { const t = i / (n - 1), u = round(a * (.1 + .88 * t)), top = round(-b + t * b * .75); const q = [[0, b - 8], [u * .45, b * .35], [u * .72, top + 10], [u, top], [u * .96, top + 16], [u * .7, b * .52], [2, b]].map(([x, y]) => [round(e * x), round(y)]); poly(g, q, l[i]); line(g, q, 1, K); } nest(g, 0, round(b * .42), [[8, K], [7, l[1]], [4, l[0]], [1, K]]); B(g, -5, b - 5, 5, b, l[0]); }, 0);
const shieldOf = (a, b, A, b2, C, I, K) => art(a, b, g => { const o = s => [[0, -b], [a * .4, -b * .78], [a * .5, -b * .62], [a * .86, -b * .4], [a, -b * .1], [a, b * .1], [a * .86, b * .4], [a * .5, b * .62], [a * .4, b * .78], [0, b]].flatMap(([x, y]) => [[x * s, y * s]]).map(q => q.map(round)); const w = s => { const q = o(s); return [...q, ...q.slice(1, -1).reverse().map(([x, y]) => [-x, y])]; }; poly(g, w(1), A); poly(g, w(.8), K); poly(g, w(.74), b2); poly(g, w(.5), K); poly(g, w(.44), I); poly(g, w(.22), C); for (const y of [-.86, .86]) dia(g, 0, round(b * y), 2, 2, C); }, K);
const kiteOf = (a, b, A, C, I, K) => art(a, b, g => { poly(g, [[0, -b * .72], [a, -b * .1], [0, b * .62], [-a, -b * .1]].map(q => q.map(round)), I); poly(g, [[0, -b * .6], [a * .82, -b * .1], [0, b * .46], [-a * .82, -b * .1]].map(q => q.map(round)), K); poly(g, [[0, -b * .56], [a * .76, -b * .1], [0, b * .42], [-a * .76, -b * .1]].map(q => q.map(round)), A); for (const [x, y] of [[0, -.3], [-.3, -.1], [.3, -.1], [0, .1], [0, -.1]]) nest(g, round(x * a), round(y * b), [[4, K], [3, C], [1, I]]); for (const e of [1, -1]) { lines(g, [[0, -b * .7], [e * a * .35, -b * .86], [e * a * .5, -b + 1]].map(q => q.map(round)), [[3, I]], 1); lines(g, [[0, b * .6], [e * a * .3, b * .8], [e * a * .16, b - 1]].map(q => q.map(round)), [[3, C]], 1); } nest(g, 0, round(b * .8), [[5, I], [3, C]]); }, K);
const winged = (a, b, l, K) => art(a, b, g => { for (const [y, c, w] of [[-.1, l[0], 1], [.16, l[1], .8]]) for (const e of [1, -1]) { const q = [[0, y * b + 6], [w * a * .4, y * b - 4], [w * a, y * b - 12], [w * a * .82, y * b + 6], [w * a * .4, y * b + 14], [0, y * b + 18]].map(([x, z]) => [round(e * x), round(z)]); poly(g, q, c); line(g, q, 1, K); } lines(g, [[0, b], [0, -b * .5]].map(q => q.map(round)), [[7, K], [5, l[2]]], 1); for (const e of [1, 0, -1]) { line(g, [[0, -b * .4], [e * a * .5, -b * .72]].map(q => q.map(round)), 1, l[0], 1); nest(g, round(e * a * .5), round(-b * (e ? .8 : .88)), [[7, K], [6, l[3]], [3, l[2]], [1, K]], .8); } nest(g, 0, round(b * .86), [[6, K], [5, l[0]], [2, l[2]]]); }, 0);
const twigFl = (S, l, K, b) => art(9, b, g => { line(g, [[0, -b + 5], [0, b]], 1, S, 1); for (let y = b - 5, i = 0; y > -b + 12; y -= 9, i++) for (const e of [1, -1]) { line(g, [[0, y], [e * 5, y - 5]], 1, S, 1); dia(g, e * 6, y - 6, 1, 1, l[i % l.length]); } nest(g, 0, -b + 4, [[4, l[0]], [2, l[1]], [0, K]]); }, K);
/* the angular palmettes and saw leaves of the ivory border */
const blockPalm = (A, b, C, K) => art(13, 17, g => { poly(g, [[-3, -17], [3, -17], [4, -12], [9, -10], [9, -4], [13, -4], [13, 3], [9, 3], [9, 9], [5, 11], [4, 17], [-4, 17], [-5, 11], [-9, 9], [-9, 3], [-13, 3], [-13, -4], [-9, -4], [-9, -10], [-4, -12]], A); B(g, -5, -8, 5, 7, K); for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) B(g, -4 + i * 5, -7 + j * 5, -1 + i * 5, -4 + j * 5, (i + j) % 2 ? b : C); B(g, -1, 12, 1, 14, C); }, K);
const sawLeaf = (A, b, K) => art(6, 17, g => { const q = []; for (let i = 0; i <= 6; i++) q.push([5, -16 + i * 5], [2, -13 + i * 5]); q.push([2, 17], [-4, 17], [-4, 12], [-2, 10], [-3, -10], [-5, -13], [-5, -17]); poly(g, q, A); line(g, [[-1, -12], [0, 10]], 1, b, 1); }, K);
/* a bird-like figure, one after another in file */
const filer = (A, b, K) => art(17, 12, g => { poly(g, [[-17, -9], [-12, -9], [-11, -2], [-6, 2], [0, 0], [3, -7], [8, -11], [17, -11], [14, -7], [17, -5], [12, -2], [15, 2], [8, 3], [6, 9], [0, 11], [-8, 11], [-13, 6], [-15, -2]], A); line(g, [[-7, 6], [0, 5], [7, -4]], 1, b, 1); for (const e of [0, 6]) line(g, [[-6 + e, 11], [-8 + e, 12]], 1, A, 1); }, K);

/* ================= 9. Boldaji: dark panels with light angular trees; the later rug of five rows ================= */
function* boldajiOld(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, W = p.u;
  B(g, -X, -Y, X, Y, K); let a = 1;
  // triangles, one row against the other
  const tri = () => { strip(g, X, Y, a, a + 10, 12, (t, d) => { const w = abs(t - 6); return d == 0 || d == 10 ? K : w * 1.5 < d - .6 ? P : w * 1.5 < d + .8 ? K : L; }, a + 5); a += 11; }, chain2 = () => { strip(g, X, Y, a, a + 6, 14, (t, d) => { const e = abs(t - 7) + abs(d - 3) * 1.4; return d == 0 || d == 6 ? K : e < 2 ? I : e < 4.4 ? R : N; }, a + 3); a += 7; };
  chain2(); tri();
  const wd = 45, m = a + 22; band(g, X, Y, a, a + wd - 1, I);
  const bp = [[R, L, O], [G, P, I], [T(R, -.08), O, L], [N, O, P], [T(G, .05), R, O]].map(([A, b, C]) => blockPalm(A, b, C, K)), sl = [[N, L], [G, O], [R, P], [N, O]].map(([A, b]) => sawLeaf(A, b, K)), sq = art(3, 3, g => { B(g, -3, -3, 3, 3, K); for (const u of [-2, 1]) for (const w of [-2, 1]) B(g, u, w, u + 1, w + 1, u == w ? P : L); });
  strip(g, X, Y, a, a + 11, 27, (t, d) => abs(d - 1 - (13.5 - abs(t - 13.5)) * .62) < .8 ? K : 0, m);
  ring(g, X - m, Y - m, 54, (g, x, y, i, n, s) => bp[(i * 2 + s) % 5].lay(g, x, y + 4), (g, x, y, s) => { nest(g, x, y, [[17, K], [16, R], [11, K], [10, I], [6, K], [5, L], [2, O]]); });
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m, n = max(2, round(2 * l / 54)); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0); for (let i = 0; i < n; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2); sl[(i + s) % 4].lay(g, x + 6, -d + 3, 0, 1); sl[(i + s) % 4].lay(g, x - 6, -d + 3, 0, -1); sq.lay(g, x, -d - 15); if (i) for (const e of [-1, 1]) sq.lay(g, at(i, n, l) + e * 11, -d - 16); } g.restore(); }
  a += wd; tri(); chain2();
  const x = X - a, y = Y - a;
  yield;
  const dk = [p.g, K, W, T(p.g, .02), K, W, T(K, .015)], fls = [[P, R], [O, R], [I, L], [P, O], [L, I]].map(([A, b]) => octo(5, A, b, I, K, 1)), four2 = [[P, R], [O, K], [I, R], [L, O]].map(([A, b]) => knit(bm(`.AA. AAAA ABBA .AA.`), { A, B: b }, K)), pal = blockRose;
  const rest = (g, a, b, seed, gd) => { const D = g.getImageData(0, 0, 2 * a + 1, 2 * b + 1).data, q = hex3(gd); pack(g, a, b, m => { for (let j = -b + 3; j <= b - 3; j++) for (let i = -a + 3; i <= a - 3; i++) { const k = ((j + b) * (2 * a + 1) + i + a) * 4; if (D[k] == q[0] && D[k + 1] == q[1] && D[k + 2] == q[2]) B(m, i, j, i, j, '#000'); } }, [{ s: fls, n: 12, gap: 4, tries: 1600 }, { s: four2, n: 14, gap: 3, tries: 1600 }, { s: [knit(bm('.A. ABA .A.'), { A: P, B: R }), knit(bm('.A. ABA .A.'), { A: O, B: I })], n: 16, gap: 3, tries: 1200 }], seed); };
  const tw = (S, b) => twigFl(S, [P, O], K, b), side = (g, a, b, S) => { for (const e of [1, -1]) tw(S, b - 12).lay(g, e * (a - 14), 4); };
  const F = {
    cyp: (A, bird) => (g, a, b) => { jagTree(round(min(a - 16, b * .56)), b - 9, A, [R, N, L, R], K).lay(g, 0, 0); if (bird) for (const e of [1, -1]) songbird(I, L, K, K).lay(g, e * (a - 18), b - 16, 0, -e); },
    twc: A => (g, a, b) => { jagTree(round(min(a - 28, b * .5)), b - 8, A, [R, N, O, R], K).lay(g, 0, 0); side(g, a, b, R); },
    comb: (A, C) => (g, a, b) => combTree(a - 9, b - 6, A, C, O, K, 4).lay(g, 0, 0),
    kite: () => (g, a, b) => kiteOf(round(min(a - 14, b * .66)), b - 6, L, O, I, K).lay(g, 0, 0),
    ros: (A, C) => (g, a, b) => { pal(round(min(a - 19, b - 10)), A, C, L, I, K).lay(g, 0, 0); side(g, a, b, O); },
    fla: () => (g, a, b) => { flame(round(min(a - 24, b * .8)), b - 9, [O, L, I, P, R], K).lay(g, 0, 0); side(g, a, b, L); },
    sh: A => (g, a, b) => { shieldOf(round(min(a - 30, b * .46)), b - 9, A, R, P, I, K).lay(g, 0, 0); side(g, a, b, O); },
    win: () => (g, a, b) => winged(a - 12, b - 9, [O, P, L, R], K).lay(g, 0, 0),
  };
  const T7 = [[F.cyp(O, 1), F.win(), F.cyp(O, 1)], [F.comb(P, R), F.kite(), F.comb(P, R)], [F.ros(P, O), F.twc(I), F.ros(P, O)], [F.fla(), F.ros(O, I), F.fla()], [F.sh(O), F.comb(R, P), F.sh(P)], [F.ros(O, P), F.cyp(R, 0), F.ros(O, L)], [F.comb(R, P), F.fla(), F.comb(P, R)]];
  const nx = max(3, round((2 * x + 1) / 112)) | 1;
  const pole = (g, u, w, l, d, up) => lying(g, u, w, up, () => { B(g, -l, -d, l, d, K); for (let i = -l; i <= l; i++) for (let j = -d + 1; j < d; j++) B(g, i, j, i, j, ((i + j) % 10 + 10) % 10 < 5 ? L : I); });
  yield* beds(g, x, y, nx, 3, 7, (i, j) => { const c = ((i + 3) % 7 + 7) % 7, gd = dk[c]; return { key: c + '-' + j, draw: (g, a, b) => { B(g, -a, -b, a, b, gd); T7[c][j](g, a, b); rest(g, a, b, c * 3 + j + 2, gd); } }; }, pole, (g, u, w) => { B(g, u - 3, w - 3, u + 3, w + 3, K); B(g, u - 2, w - 2, u + 2, w + 2, R); B(g, u, w, u, w, I); }, K);
}
function* boldajiLate(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, V = p.u;
  B(g, -X, -Y, X, Y, K); let a = 1;
  const zz = () => { band(g, X, Y, a, a + 9, V); strip(g, X, Y, a, a + 9, 10, (t, d) => abs(d - 1.5 - abs(t - 5) * 1.3) < 1 ? I : 0, a + 5); a += 10; a = fillets(g, X, Y, a, [K]); };
  zz();
  const fi = [[N, L], [R, K], [G, O], [V, P], [O, K], [L, K]].map(([A, b]) => filer(A, b, K)), wd = 33, m = a + 16; band(g, X, Y, a, a + wd - 1, I);
  const arrowlet = [O, G, V].map(A => knit(bm(`A...A .A.A. ..A..`), { A }, 0));
  ring(g, X - m, Y - m, 40, (g, x, y, i, n, s) => fi[(i * 5 + s + (i >> 2)) % 6].lay(g, x, y), (g, x, y, s) => { rose(12, R, P, O, K, 8).lay(g, x, y); });
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m, n = max(2, round(2 * l / 40)); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0); for (let i = 1; i < n - 1; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2); arrowlet[i % 3].lay(g, x - 5, -d - 11, 2); arrowlet[(i + 1) % 3].lay(g, x + 4, -d + 11); } g.restore(); }
  a += wd; a = fillets(g, X, Y, a, [K]); zz();
  const x = X - a, y = Y - a;
  yield;
  const big = fullRose(11, P, R, V, K), small = rose(4, P, R, O, K, 5), tee = knit(bm(`..A.. .AAA. ABBBA AABAA .AAA. ..A..`), { A: P, B: K }, K), wee = [[R, O], [O, K], [I, R], [L, I]].map(([A, b]) => knit(bm('.A. ABA .A.'), { A, B: b })), chv = [I, O, R].map(A => knit(bm(`A...A .A.A. ..A..`), { A }, 0));
  const rim = (g, a, b, gd, e) => { B(g, -a, -b, a, b, e); B(g, -a + 1, -b + 1, a - 1, b - 1, gd); };
  const rest = (g, a, b, gd, seed, dark) => { const D = g.getImageData(0, 0, 2 * a + 1, 2 * b + 1).data, q = hex3(gd); pack(g, a, b, m => { for (let j = -b + 4; j <= b - 4; j++) for (let i = -a + 4; i <= a - 4; i++) { const k = ((j + b) * (2 * a + 1) + i + a) * 4; if (D[k] == q[0] && D[k + 1] == q[1] && D[k + 2] == q[2]) B(m, i, j, i, j, '#000'); } }, [{ s: dark ? [chv[0], chv[1]] : [knit(bm(`A...A .A.A. ..A..`), { A: G }), knit(bm(`A...A .A.A. ..A..`), { A: R })], n: 8, gap: 2, tries: 900 }, { s: dark ? wee : [knit(bm('.A. ABA .A.'), { A: R, B: K }), knit(bm('.A. ABA .A.'), { A: G, B: O })], n: 16, gap: 3, tries: 1200 }], seed); };
  // rows of little winged buds on one dye
  const rowsOf = (gd, A, b, e) => (g, a, b0) => { rim(g, a, b0, gd, e); const s = art(6, 5, g => { poly(g, [[-6, -5], [0, -5], [3, -2], [1, 3], [-2, 5], [-2, -1]], A); poly(g, [[2, 5], [6, -1], [6, 5]], b); B(g, -3, -3, -1, -3, b); }, K), n = max(3, round((2 * a - 6) / 17)), m = max(4, round((2 * b0 - 6) / 17)); for (let j = 0; j < m; j++) { const v = round(-b0 + 4 + (j + .5) * (2 * b0 - 7) / m); for (let i = 0; i < n; i++) s.lay(g, round(-a + 4 + (i + .5) * (2 * a - 7) / n), v, 0, 1); if (j) B(g, -a + 5, round(-b0 + 4 + j * (2 * b0 - 7) / m), a - 5, round(-b0 + 4 + j * (2 * b0 - 7) / m), T(gd, gd == I ? -.12 : -.07)); } };
  // three plumed trees under a net of dots
  const plume3 = (gd, A, C, e) => (g, a, b) => { rim(g, a, b, gd, e); for (let j = 0; j < 4; j++) for (let i = -j; i <= j; i++) if ((i + j) % 2 == 0) { B(g, i * 5 - 1, -b + 8 + (3 - j) * 5, i * 5, -b + 9 + (3 - j) * 5, L); } const t = (x, w, h, A, S) => { const y0 = b - 4; lines(g, [[x, y0], [x, y0 - h * .55]].map(q => q.map(round)), [[5, K], [3, S]], 1); const q = [[0, -h], [w * .25, -h * .84], [w * .55, -h * .86], [w * .5, -h * .7], [w, -h * .66], [w * .6, -h * .48], [0, -h * .4], [-w * .6, -h * .48], [-w, -h * .66], [-w * .5, -h * .7], [-w * .55, -h * .86], [-w * .25, -h * .84]].map(([u, v]) => [round(x + u), round(y0 + v)]); lines(g, q, [[3, K]]); poly(g, q, A); line(g, [[x, y0 - h * .46], [x, y0 - h * .86]].map(q => q.map(round)), 1, S, 1); for (const e of [1, -1]) line(g, [[x, y0 - 3], [x + e * w * .8, y0 - 11]].map(q => q.map(round)), 2, S, 1); }; t(0, a * .42, b * 1.42, A, G); for (const e of [1, -1]) t(e * a * .6, a * .3, b * .86, C, G); for (const e of [1, -1]) rose(5, R, O, K, K, 6).lay(g, e * (a - 11), -b + 13); rest(g, a, b, gd, 3, gd != I); };
  // a great boteh with a saw edge, a flower standing beside it
  const sawBoteh = (gd, e) => (g, a, b) => { rim(g, a, b, gd, e); const n = 26, q = []; const c = curve([[-.1, .95], [-.75, .5], [-.7, -.05], [-.3, -.4], [.1, -.7], [.62, -.86], [.5, -.5], [.3, -.38], [.42, 0], [.34, .5], [-.1, .95]], 5); c.forEach(([u, v], i) => { const s = i % 3 == 0 ? 1.13 : .97; q.push([round((u * s) * a * .82 - a * .08), round(v * s * b * .8)]); }); poly(g, q, R); line(g, q, 1, K); const z = s => c.map(([u, v]) => [round((u * s - (1 - s) * .16) * a * .82 - a * .08), round((v * s + (1 - s) * .2) * b * .8)]); lines(g, z(.62), [[3, O]]); poly(g, z(.62), N); poly(g, z(.24), R); line(g, [[a * .62, b - 6], [a * .62, -b * .1]].map(q => q.map(round)), 1, G, 1); tulip(7, R, P, O, G, K).lay(g, round(a * .64), round(b * .22)); rose(6, P, R, K, K, 6).lay(g, round(a * .64), -round(b * .24)); rose(5, O, R, K, K, 6).lay(g, -round(a * .62), -round(b * .66)); rose(4, L, I, K, K, 5).lay(g, -round(a * .7), round(b * .74)); rest(g, a, b, gd, 5, gd != I); };
  const roses = (gd, e) => (g, a, b) => { rim(g, a, b, gd, e); for (const [u, v] of [[-.5, -.56], [.5, -.56], [.46, .06], [-.5, .1], [0, .62]]) { line(g, [[0, b - 5], [u * a, v * b + 8]].map(q => q.map(round)), 2, G, 1); } for (const [u, v, s] of [[-.48, -.56, 0], [.48, -.56, 0], [.46, .08, 0], [-.48, .12, 0]]) big.lay(g, round(u * a), round(v * b)); rose(6, L, I, O, K, 6).lay(g, 0, -round(b * .2)); for (const e of [1, -1]) { blade(17, I, R, K, e > 0 ? -.5 : PI + .5, e * .5, .24).lay(g, e * round(a * .5), round(b * .66)); blade(13, G, O, K, e > 0 ? -.9 : PI + .9, e * .5, .24).lay(g, e * round(a * .22), round(b * .5)); } rest(g, a, b, gd, 8, 1); };
  const cypr = (gd, e) => (g, a, b) => { rim(g, a, b, gd, e); chevCypress(round(a * .34), round(b * .62), G, N, K, O).lay(g, 0, round(b * .3)); for (const s of [1, -1]) { chevCypress(round(a * .22), round(b * .34), G, N, K, O).lay(g, s * round(a * .64), round(b * .58)); tulip(7, O, I, R, G, K).lay(g, s * round(a * .4), -round(b * .5)); tulip(6, I, O, R, G, K).lay(g, s * round(a * .72), -round(b * .08)); rose(5, P, I, R, K, 6).lay(g, s * round(a * .72), -round(b * .72)); } rose(6, I, P, R, K, 6).lay(g, 0, -round(b * .66)); rest(g, a, b, gd, 6, 1); };
  const heartV = (gd, e) => (g, a, b) => { rim(g, a, b, gd, e); const H = s => [[0, .62], [-.62, .02], [-.6, -.34], [-.3, -.46], [0, -.22], [.3, -.46], [.6, -.34], [.62, .02]].map(([u, v]) => [round(u * s * a * .72), round((v * s + .16) * b * .72)]); for (let i = 0; i < 7; i++) for (const s of [1, -1]) { const t = -PI / 2 + s * (.3 + i * .3), u = cos(t) * a * .72, v = sin(t) * b * .6 - b * .12; nest(g, round(u), round(v), [[5, K], [4, i % 2 ? P : I], [2, R]]); } rose(7, R, P, O, K, 7).lay(g, 0, -round(b * .74)); lines(g, H(1), [[3, K]]); poly(g, H(1), O); poly(g, H(.72), R); poly(g, H(.4), O); poly(g, H(.18), K); poly(g, [[-a * .1, b * .54], [a * .1, b * .54], [a * .1, b * .66], [a * .42, b * .74], [a * .36, b * .88], [-a * .36, b * .88], [-a * .42, b * .74], [-a * .1, b * .66]].map(q => q.map(round)), O); for (const s of [1, -1]) tulip(7, I, P, R, G, K).lay(g, s * round(a * .7), round(b * .56)); rest(g, a, b, gd, 4, 1); };
  const bloom = (gd, e) => (g, a, b) => { rim(g, a, b, gd, e); const Z = q => { const o = q.map(([u, v]) => [round(u * a), round(v * b)]); return [...o, ...o.map(([u, v]) => [-u, v]).reverse()]; }; const o = Z([[0, -.72], [.3, -.6], [.26, -.36], [.52, -.24], [.46, .06], [.26, .3], [0, .4]]); lines(g, o, [[3, K]]); poly(g, o, R); const i1 = Z([[0, -.56], [.16, -.4], [.36, -.14], [.2, .16], [0, .24]]); lines(g, i1, [[3, O]]); poly(g, i1, N); const i2 = Z([[0, -.4], [.12, -.2], [0, .06]]); lines(g, i2, [[1, I]]); poly(g, i2, P); lines(g, [[0, b * .42], [0, b - 5]].map(round2), [[5, K], [3, G]], 1); for (const s of [1, -1]) { rose(8, R, I, K, K, 7).lay(g, s * round(a * .5), round(b * .62)); for (let k = 0; k < 5; k++) line(g, [[s * a * .8 - 3, -b * .62 + k * 9], [s * a * .8, -b * .62 + k * 9 - 3], [s * a * .8 + 3, -b * .62 + k * 9]].map(round2), 1, I, 1); } rest(g, a, b, gd, 7, 1); };
  const round2 = q => q.map(round);
  const red = T(R, 0), wine = V, k5 = [
    [rowsOf(red, O, K, I), roses(K, P), sawBoteh(I, R), roses(K, P), rowsOf(red, O, K, I)],
    [sawBoteh(N, O), plume3(I, V, G, R), cypr(wine, I), plume3(I, V, G, R), sawBoteh(N, O)],
    [plume3(I, G, R, R), rowsOf(red, O, K, I), heartV(N, O), rowsOf(red, O, K, I), plume3(I, G, R, R)],
    [bloom(N, O), rowsOf(I, G, R, K), chevGreen(red, G, P, I), rowsOf(I, G, R, K), bloom(N, O)],
    [cypr(wine, I), bloom(K, P), rowsOf(I, V, O, K), bloom(K, P), cypr(wine, I)],
    [rowsOf(red, O, K, I), heartV(K, O), sawBoteh(I, R), heartV(K, O), rowsOf(red, O, K, I)]];
  function chevGreen(gd, A, C, e) { return (g, a, b) => { rim(g, a, b, gd, e); jagTree(round(a * .52), b - 7, A, [C, I, O, C], K).lay(g, 0, 0); for (const s of [1, -1]) { twigFl(I, [O, R], K, round(b * .66)).lay(g, s * (a - 11), round(b * .2)); rose(5, I, O, K, K, 6).lay(g, s * (a - 11), -round(b * .72)); } rest(g, a, b, gd, 9, 1); }; }
  const nx = max(5, round((2 * x + 1) / 84)) | 1, h = nx >> 1;
  yield* beds(g, x, y, nx, 5, 7, (i, j) => { const c = (h - abs(i)) % 6; return { key: c + '-' + j, draw: (g, a, b) => k5[c][j](g, a, b) }; }, (g, u, w, l, d, up) => lying(g, u, w, up, () => { B(g, -l, -d, l, d, K); B(g, -l, -d + 1, l, d - 1, V); for (let i = -l + 3; i <= l - 3; i += 6) B(g, i, -0, i + 1, 0, O); }), (g, u, w) => { B(g, u - 3, w - 3, u + 3, w + 3, K); B(g, u - 2, w - 2, u + 2, w + 2, O); B(g, u, w, u, w, R); }, K);
}
designs['boldaji'] = {
  fa: 'بلداجی', en: 'Boldaji', from: 'Boldaji, Chahar Mahal', type: 'boldaji',
  like: ['https://rugrabbit.com/node/248541', 'https://ahmadcarpets.com/49671/'],
  tone: ['dark green and black', 'ruby and ivory'],
  dyes: [
    { k: '#191519', f: '#16302A', g: '#17382F', t: '#214A3E', u: '#33211E', d: '#20304E', a: '#D9826E', b: '#A2362E', c: '#D2B05C', s: '#3E6048', t2: '#5B7E9E', i: '#EADDB8' },
    { k: '#1D161C', f: '#4A1424', g: '#A81F3C', t: '#BA3650', u: '#5E1A2A', d: '#1E2438', a: '#E27C8C', b: '#B02440', c: '#DD8A50', s: '#2F5244', t2: '#7E93A0', i: '#EFE5CC' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? boldajiLate : boldajiOld)(b, X, Y, p); }); },
};
/* ================= 10. The carpets of the Bakhtiari khans: ordered by name, signed in the upper border ================= */
/* woven writing: width, height and one bit for each knot */
const WRIT = {
  'ardal-1': [236, 24, 'AAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAeAAAAAAAAAAfwAAAAAAAAYAAACAAAAAAAAAAAAAPAAAAAAAAAAP4AAAAAAAAGAAAAgAAAAAAAAAAAADgAAAAAAAAACAAAAAAAAADwAAMYAAAAAAAAAAAABwAAAIEAAAAACAAAACAAAB8gADGEAAAADwAARgAAgAAAiBAAAAEBAAAABwAAAMIQABhAAAAA/AAEcAAcAAAJgQAAACeQAAAAIAAAACIAAYQAAAABgADGAAPwAAGYMAAAIvkAHgAABwAAAiAAGMAAAAAwAAwAAAcAABmDAAAHJhAD4AAG/AAA4gA5DAAAAB4ACMAAAcAAEZgwCADiAQAQAAHxwAA8IAOQwAAAP8AAjAAAMAABGXMDgAgnEAAAAD4QAB8CAEkMAAAD4AAIz4CGAAARnzFwAQJzAAAIAmYAAcAgB+DAAAbQABCN+AhgACEZ8z4GECcwAAEB/MAAEAIAfAwAAPgAE4jRAY4AJxGTf4BDg3MEAHA/8AIBAjQOAIIAGwABOI/wHeAGcR/vwAw8MyDgfgf8ACAR88GACDAfgAAgCP4D8ABAEf+YAIHD4gf/wMAAAgEePDAAg//wAAIBB8DuAAQCD8AACAw+AH/wGAAAYDADxgAAH/wAADAQABwAAGAgAAAAgIAAAfABAAAGAgAAQAAA/AAAAwMAAAAABgYAAAAMGAAAAAAwAABgYAAIAAAAAAAAP+AAAAAAf8AAAAD/AAAAAAYAAAf8AAGAAAAAAAAD/AAAAAAH+AAAAA/gAAAAAEAAAD/AABAAAABgAAAfgAAAAAA/AAAAAHwAAAAACAAAA/AAAgAAAAYAAABgAAAAAADAAAAAAwAAAAABgAAADAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAIAAAAAAAAA'],
  'ardal-2': [116, 32, 'AAAAAAAAAAAAEAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAADgAAAAAAAAAAAIAAAAABoAAAAAAAAAAAEAAAABAxgAACAAAAAAABAAAAAQPwAB/AAAAAAAAQAAAAEDwAA/wAAAAAAAEAAAABA4AAZgAAAAAAABAAEAAQIAAIACAAgAAAAQABAAEGAAHgAgAIAAAAEAAwABBwAB+AIAGAAAABAAMAAY8AHDACABgAAAAQADAAHyAD5gBgAYAAAAMAAwAD8AAdwAYAGAABADGBMAA+AAH4AGAJjgBwAzwzAAMAACQABgGY4A5AM8IwQDAABgAAYBGOB4QDDGIEAwAAQMAGAxBg8MAwzCBAMAAMDgBAYQIeDAIZwAwCAADASAAOAGMAwCM4AMAgAAwAgAHADGAMBuYADAYAAMAQADADhADAwAAA4MAADgcAAAAAwA/4AAAP/AAA/+AAAAAYAP+AAAB/gAAH/AAAAAEAB/AAAAfwAAA/gAAAACAAGAAAABgAAADAAAAABgAAAAAAAAAAAAAAAAAAgAA='],
  'saman-1': [210, 28, 'AAAAAAAAAAAAAAAAAAAAAAAAAAABgAGAAAEAAAAAAGAAAAAAAAAAAAAAAAAAAD/AAOAAAOAAAAAAPDAAAAAAAAAAAAAAAAAAH+AAOAAAOAAAAAFmPAAAAAAAAAAD4AAAAAAAAAAfAAAEAAAAAPw8AAAAAAAAAAH+AAAAgAAQAAfkAAAAAAAIPzwAAABAAAAAAAcAAAAgIAQAAfMMAAAAAAYEHAAAACHAAAAAAIAAABgIIwAAAMIACAAAAYAEAAAACHAAAAAAwAAABgZ8wAAAMIAHAAYAYAPgAAACDAAAAAvgAAABgb8wAAAMIAPAB4AYAP4AAACAAAACH/AAAABgZowAAA4IAPABwAYBDzAABCAAAADP8AAABhgYAgAAD4IAPADwAYDBjgADCAAAAH/AAAADhAZwgAAHwIADAGAEQD/jgADCHAAA/wAAAAHhAZ4gAAfAIAHEEAEYD/AAADGPwAA7gAAAAPhAb5gAAYAIAOIMAMYD8AAjDGZwIwxAAAAH4BAb5gIAwAYAcYPAIYfwABDjHRgR4wAAAAfwDAZ5gYAwsZgwQPAYc8AABHjH3AR4gAAAA/gDAcxgQAx+dggQPAwfoAABBCD/AQwgAAAA6ACAfxAQAh+PhgwDDwfAAADACD+AwAgAAABgAAAfgAQAgkPnAwDHgOAAADAGB4AwBgAAADAAAAPAAwBgAPPAwCEAAAAADAEAAAwDAAAACAAAAAAAwBAAAcA4GAAAMAADgcAAA4HBAAAGBAAAAAA4HAAAAA+8AAB+AAD74AAA++fgAAMPgAAAAA+eAAAAA/8AAD8AAD/wAAA/8fgAAIfgAAAAAf+AAAAAf4AABsAAB/wAAAf4dAAAQNAAAAAAf8AAAAAPgAAAAAAA/AAAAPwAAAAwAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAA'],
  'saman-2': [190, 31, 'AAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAfAAAAAAAAA4AAAAAAAAAAAAAAAAAAAQDAAAAAAAAAHgAAAAAAAAAAAAAAAAAABAMMAAAAAAAAOAAAAAAAAAAAAAAAAAAAEB/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAQD8AAAAAAAAAAAAAAAAAAAAAAAAAAAADAPAAAAAAAAAAAAAAAAADAAAAAAACAAAMAwAAAAAAAAAEDAYAAGAeAAAAAAAIAAAwGAAAAAAAAAAwIBgAAYB4AAAAAABgAADAQAAAAAAAAADAgEAABADAAAAAAAGAAAMDwEBERBB4AAMCAQAAEAAAAAAAAAQAAAwfAwMTGEPgAAwIBAAAQAAAAAAAABGAADj4DA/8/w3AADBgEAABAAAAAAAAAE8AAP5AMD/h+CMAAMGAQAAEAHwAAAAAATwAA/AAwP8HwYwAAgYDAAAwA/AAAAACRGAAD8ADA4AYB/AACBgMAGDAH4BAAAAfMAAAPgAMBgBgD8AQYGAwBwMAxgMAAAD4wAAAwAAQGAGAGwDBgYDAPAwGMAgQAAYDADADAABAYAYADAIHhmOP4Dh/wGBAAPAOIIAMAAEBgBgAMBgfHY9+APf8A4OAP8A5ggAgAAQEAGAAwEB8fh+AAfvgHA///gB8GACAABAQAYADAwBg+HwAB8AA4B//4AHwYAYAAEBABAAEDACDwOAADgAHgD/+BceBgBgAAAAAAAAAMAYAAAAAAAAwAD8APwAGAMAAAAAAAAAA4DAAAAAAAAAAAAAB/AAYBwAAAAAAAAADw8AAAAAAAAAAAAADIAB4OAAAAAAAAAAP/gAAAAAAAAAAADAAAAH/wAAAAAAAAAAf8AAAAAAAAAAAAeAAAAf/AAAAAAAAAAB/gAAAAAAAAAAAB4AAAA/4AAAAAAAAAAB4AAAAAAAAAAAADAAAAB+AAAAA='],
};
const write = (g, name, x, y, c) => { const [w, h, s] = WRIT[name], b = atob(s), x0 = round(x - w / 2), y0 = round(y - h / 2); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = j * w + i; if (b.charCodeAt(n >> 3) & 128 >> (n & 7)) B(g, x0 + i, y0 + j, x0 + i, y0 + j, c); } };
/* a rayed flower with a square heart */
const rayed = (a, b, A, C, D, I, K, n = 14) => art(a, b, g => { for (let i = 0; i < n; i++) { const t = (i + .5) / n * TAU, u = [cos(t), sin(t)], v = [-sin(t), cos(t)], w = PI / n * .82; poly(g, [[0, 0], [(u[0] * .72 + v[0] * w * .8) * a, (u[1] * .72 + v[1] * w * .8) * b], [u[0] * a, u[1] * b], [(u[0] * .72 - v[0] * w * .8) * a, (u[1] * .72 - v[1] * w * .8) * b]].map(q => q.map(round)), i % 2 ? A : T(A, -.06)); } const r = round(min(a, b) * .5); B(g, -r, -r, r, r, K); B(g, -r + 1, -r + 1, r - 1, r - 1, C); B(g, -r + 3, -r + 3, r - 3, r - 3, K); B(g, -r + 4, -r + 4, r - 4, r - 4, I); nest(g, 0, 0, [[max(1, r - 5), D], [1, K]]); }, K);
/* a many-lobed flower with bars of two dyes and a square heart */
const lobed = (a, b, A, C, D, I, K) => art(a, b, g => { const q = quad([[a, 0], [a, b * .3], [a * .82, b * .42], [a * .82, b * .7], [a * .6, b * .74], [a * .5, b], [a * .2, b], [a * .14, b * .84], [0, b * .84]].map(q => q.map(round))); poly(g, q, A); clip(g, q, () => { for (const e of [1, -1]) for (let i = -2; i <= 2; i++) B(g, e > 0 ? round(a * .5) : -a, i * 6 - 1, e > 0 ? a : -round(a * .5), i * 6, C); for (const e of [1, -1]) for (const u of [-.3, 0, .3]) B(g, round(u * a) - 1, e > 0 ? round(b * .55) : -b, round(u * a), e > 0 ? b : -round(b * .55), C); }); const r = round(b * .48); B(g, -r, -r, r, r, K); B(g, -r + 1, -r + 1, r - 1, r - 1, I); B(g, -r + 3, -r + 3, r - 3, r - 3, D); nest(g, 0, 0, [[max(1, r - 4), K], [max(0, r - 6), I]]); }, K);
/* a lozenge with stairs and teeth */
const toothLoz = (r, A, b, C, I, K) => art(r, r, g => { for (let i = 0; i <= r - 3; i += 4) for (const e of [1, -1]) for (const f of [1, -1]) dia(g, e * i, f * (r - 3 - i), 2, 2, A); nest(g, 0, 0, [[r - 3, A], [r - 7, K], [r - 8, b], [r - 12, I], [r - 15, C], [r - 18, K]].filter(q => q[0] > 0)); }, K);
/* a boteh that curls in on itself, like an elephant's head */
const curl = (A, b, C, I, K) => art(23, 18, g => { const q = [[-22, 0], [-20, -10], [-12, -17], [4, -18], [16, -13], [22, -3], [22, 8], [17, 16], [9, 17], [8, 10], [12, 7], [13, 0], [8, -6], [0, -7], [-4, -2], [0, 4], [0, 12], [-8, 16], [-18, 11]]; poly(g, q, A); line(g, size(q, .82), 1, I); const z = [[-14, 0], [-11, -7], [-4, -11], [-9, -3], [-6, 4], [-6, 9], [-12, 6]]; poly(g, z, b); nest(g, -11, 0, [[2, C]]); for (const [u, v] of [[4, -12], [13, -8], [18, 2], [16, 11]]) nest(g, u, v, [[2, C], [0, K]]); }, K);
/* a bulb on a stem, like a pomegranate in its husk */
const bulb = (A, b, C, I, K) => art(14, 22, g => { const o = s => quad([[13 * s, 0], [11 * s, 7 * s], [6 * s, 13 * s], [2 * s, 21 * s], [0, 22 * s]].map(q => q.map(round))); poly(g, o(1), A); poly(g, o(.74), K); poly(g, o(.68), b); poly(g, o(.42), I); nest(g, 0, 0, [[4, K], [3, C]], 1.4); }, K);
const spike = (S, l, h) => art(12, h, g => { line(g, [[0, -h + 1], [0, h]], 1, S, 1); for (let y = -h + 5, i = 0; y < h - 2; y += 6, i++) { const w = min(11, 3 + i * 2); for (let u = 3; u <= w; u += 4) for (const e of [1, -1]) dia(g, e * u, y - round(u * .5), 1, 1, l[(i + (u >> 2)) % l.length]); } }, 0);
const fir2 = (A, S, h) => art(13, h, g => { line(g, [[0, -h], [0, h]], 2, S, 1); for (let y = -h + 4, i = 0; y < h - 2; y += 5, i++) for (const e of [1, -1]) line(g, [[0, y + 4], [e * min(12, 4 + i * 2), y - 1]], 2, A, 1); }, 0);
const cross4 = (A, b, I, K) => art(8, 8, g => { for (const [u, v] of [[-5, 0], [5, 0], [0, -5], [0, 5]]) B(g, u - 2, v - 2, u + 2, v + 2, A); for (const [u, v] of [[-4, -4], [4, -4], [-4, 4], [4, 4]]) B(g, u - 1, v - 1, u + 1, v + 1, b); B(g, -2, -2, 2, 2, I); B(g, -1, -1, 1, 1, K); }, K);
/* the panel with the writing: an eight-cornered cartouche */
const panel = (g, x, y, a, b, l, gd, ink, lines2) => { const q = d => [[-a + d, -b + 14], [-a + 14 + d * .4, -b + d], [a - 14 - d * .4, -b + d], [a - d, -b + 14], [a - d, b - 14], [a - 14 - d * .4, b - d], [-a + 14 + d * .4, b - d], [-a + d, b - 14]].map(([u, v]) => [round(x + u), round(y + v)]); l.forEach((c, i) => poly(g, q(i * 2), c)); poly(g, q(l.length * 2), gd); for (const [n, u, v] of lines2) write(g, n, x + u, y + v, ink); };
function* khanArdal(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, V = p.u, W = '#D4702E', G2 = T(G, .14);
  B(g, -X, -Y, X, Y, K); let a = 1;
  const nar = () => { band(g, X, Y, a, a + 9, I); strip(g, X, Y, a, a + 9, 16, (t, d) => { const z = 4.5 + (t < 8 ? 1 : -1) * (2.6 - abs((t % 8) - 4) * .5); return abs(d - z) < 1 ? R : abs(t % 8 - 4) < 1.2 && (t < 8 ? d < 3 : d > 6) ? N : 0; }, a + 5); a += 10; a = fillets(g, X, Y, a, [K, R, K]); };
  a = fillets(g, X, Y, a, [R, R, K]); nar();
  // red border: dark lozenges with four curls, white-edged tents between them
  const wd = 67, m = a + 33, st = 58; band(g, X, Y, a, a + wd - 1, R);
  const tent = art(17, 14, g => { poly(g, [[-17, -14], [17, -14], [9, 3], [0, 12], [-9, 3]], I); poly(g, [[-14, -14], [14, -14], [7, 1], [0, 8], [-7, 1]], N); poly(g, [[-9, -14], [9, -14], [4, -4], [0, 0], [-4, -4]], O); nest(g, 0, -9, [[3, R], [1, I]]); }, K);
  const med = (A, b) => art(27, 25, g => { const o = s => quad([[27 * s, 0], [27 * s, 5 * s], [19 * s, 9 * s], [19 * s, 14 * s], [11 * s, 17 * s], [8 * s, 24 * s], [0, 25 * s]].map(q => q.map(round))); poly(g, o(1), I); poly(g, o(.93), K); poly(g, o(.89), A); for (const e of [1, -1]) for (const f of [1, -1]) { lines(g, [[e * 3, f * 9], [e * 9, f * 13], [e * 14, f * 9], [e * 11, f * 6]], [[2, b]], 1); lines(g, [[e * 10, f * 2], [e * 18, f * 5], [e * 21, f * 1]], [[2, b]], 1); } nest(g, 0, 0, [[9, K], [8, R], [5, I], [3, K], [2, b]]); for (const f of [1, -1]) nest(g, 0, f * 18, [[3, P], [1, K]]); }, K);
  const ms = [med(N, O), med(T(L, -.1), G2), med(V, O), med(N, P)], half = art(10, 25, g => { for (const e of [1, -1]) { lines(g, [[-10, e * 25], [0, e * 10], [10, e * 25]], [[3, K], [1, I]], 1); } nest(g, 0, 0, [[7, K], [6, L], [3, I], [1, R]]); for (const e of [1, -1]) nest(g, 0, e * 11, [[2, O]]); }, 0);
  for (let s = 0; s < 4; s++) { const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m, n = max(2, round(2 * l / st)); g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0); for (let i = 0; i < n; i++) { const x = round((at(i, n, l) + at(i + 1, n, l)) / 2); tent.lay(g, x, -d - 19); if (abs(x) < l - 34) tent.lay(g, x, -d + 19, 0, 1, -1); else nest(g, Math.sign(x) * (l - 33), -d + 26, [[5, K], [4, I], [2, N], [0, O]]); nest(g, x, -d, [[5, K], [4, O], [2, R], [0, I]]); } g.restore(); }
  ring(g, X - m, Y - m, st, (g, x, y, i, n, s) => ms[(i + s) % 4].lay(g, x, y), (g, x, y, s) => ms[0].lay(g, x, y));
  const pw = 150; panel(g, 0, -Y + m, pw, 33, [K, O, K, I, K], R, I, [['ardal-1', 0, -14], ['ardal-2', 0, 9]]);
  { const lf = [blade(17, G2, O, K, .4, .6), blade(17, L, I, K, 2.7, -.6)]; for (const e of [1, -1]) { lf[e > 0 ? 0 : 1].lay(g, e * 92, -Y + m + 13); nest(g, e * 114, -Y + m + 12, [[6, K], [5, O], [3, N], [1, I]]); } }
  a += wd; a = fillets(g, X, Y, a, [K, R, K]); nar();
  const x = X - a, y = Y - a; B(g, -x, -y, x, y, p.g); abrash(g, -x, -y, x, y, p.g, .018, 5);
  yield;
  // columns of flowers on upright stems, the same on both sides of the middle
  const nc = max(5, round((2 * x) / 52)) | 1, cw = (2 * x + 1) / nc, nr = max(6, round(2 * y / 44)), rh = (2 * y + 1) / nr, h = nc >> 1, D = [R, L, O, G, P, W, V, I], dk = c => c == N || c == V ? I : N;
  const c3 = k => [D[k % 8], D[(k + 3) % 8], D[(k + 5) % 8]], row = [
    k => { const [A, b, C] = c3(k); return rayed(22, 17, A, b, C, I, K); }, k => { const [A, b, C] = c3(k + 2); return lobed(20, 16, A, C, b, I, K); },
    k => { const [A, b, C] = c3(k + 1); return toothLoz(20, A, b, C, I, K); }, k => { const [A, b, C] = c3(k + 4); return curl(A, b, C, I, K); },
    k => { const [A, b, C] = c3(k + 3); return bulb(A, b, C, I, K); }, k => fir2(k % 2 ? G2 : P, O, 20), k => spike(G2, [O, P, I], 20)];
  const kindAt = (c, r) => [[0, 5, 0, 6], [2, 1, 2, 4], [1, 3, 6, 1], [4, 0, 1, 5], [3, 2, 4, 3], [1, 6, 0, 2]][r % 6][(c + (r / 6 | 0)) % 4];
  const ux = c => round(c * cw), vy = (r, c = 0) => round(-y + (r + (c % 2 ? 1 : .5)) * rh), mask = [], crs = [cross4(P, R, I, K), cross4(I, L, O, K), cross4(O, R, I, K), cross4(L, P, I, K)];
  for (let c = 0; c <= h; c++) for (const e of c ? [1, -1] : [1]) for (const [w, d] of [[3, K], [1, c % 2 ? O : G2]]) line(g, [[e * ux(c), vy(0)], [e * ux(c), vy(nr - 1)]], w, d, 1);
  for (let r = 0; r + 1 < nr; r++) { const at3 = c => round((vy(r, c) + vy(r + 1, c)) / 2); for (let c = 0; c < h; c++) for (const e of [1, -1]) if ((c + r) % 3 != 1) line(g, [[e * ux(c), at3(c)], [e * (ux(c) + 14), at3(c) - (c % 2 ? 6 : -6)], [e * (ux(c + 1) - 14), at3(c + 1) + (c % 2 ? 6 : -6)], [e * ux(c + 1), at3(c + 1)]], 1, r % 3 ? G2 : P, 1); for (let c = 0; c <= h; c++) for (const e of c ? [1, -1] : [1]) { if (c % 2 && r + 2 == nr) continue; crs[(c + r * 3) % 4].lay(g, e * ux(c), at3(c)); mask.push([crs[0], e * ux(c), at3(c)]); } }
  yield;
  for (let r = 0; r < nr; r++) { for (let c = 0; c <= h; c++) { if (c % 2 && r + 1 == nr) continue; const k = kindAt(c, r), s = row[k](c * 3 + r * 5); for (const e of c ? [1, -1] : [1]) { s.lay(g, e * ux(c), vy(r, c), 0, e); mask.push([s, e * ux(c), vy(r, c), 0, e]); } } if (r % 3 == 2) yield; }
  const fm = b => { B(b, -x + 2, -y + 2, x - 2, y - 2, '#000'); b.globalCompositeOperation = 'destination-out'; for (let c = 0; c <= h; c++) for (const e of [1, -1]) B(b, e * ux(c) - 2, -y, e * ux(c) + 2, y, '#000'); b.globalCompositeOperation = 'source-over'; };
  mirror2(g, X, Y, b => { const mk = mask.map(([s, u, v, r = 0, f = 1]) => [s, u, v, r, f]); pack(b, X, Y, kept(q => { fm(q); q.globalCompositeOperation = 'destination-out'; B(q, -X, -Y, -1, Y, '#000'); q.globalCompositeOperation = 'source-over'; }, mk, 2), [{ s: [octo(7, P, R, I, K, 1), octo(7, O, N, I, K, 3), octo(7, L, I, R, K, 0), rose(7, R, O, I, K, 6), rose(7, I, V, O, K, 6), hen(O, R, K), hen(I, L, K)], n: 44, gap: 3, tries: 9000 }, { s: [knit(bm('.A. AAA ABA AAA .A.'), { A: P, B: R }, K), knit(bm('.A. AAA ABA AAA .A.'), { A: O, B: N }, K), knit(bm('AA..A .AAA. ..AAA'), { A: R }, K), knit(bm('AA..A .AAA. ..AAA'), { A: L }, K)], n: 130, gap: 2, tries: 14000 }, { s: [knit(bm('.A. ABA .A.'), { A: O, B: R }), knit(bm('.A. ABA .A.'), { A: P, B: I }), knit(bm('.A. ABA .A.'), { A: I, B: L }), knit(bm('AA. .AA ..A'), { A: G2 })], n: 260, gap: 2, tries: 14000 }], 7); });
  yield;
}
/* the right half, laid again on the left */
const mirror2 = (g, X, Y, fn) => { const c = cnv(2 * X + 1, 2 * Y + 1), b = c.getContext('2d', { willReadFrequently: true }); b.imageSmoothingEnabled = false; b.translate(X + .5, Y + .5); fn(b); for (const s of [1, -1]) { g.save(); g.scale(s, 1); g.drawImage(c, -X - .5, -Y - .5); g.restore(); } };
function* khanSaman(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, V = p.u, G2 = T(G, .14);
  B(g, -X, -Y, X, Y, K); let a = 1;
  strip(g, X, Y, a, a + 13, 22, (t, d) => { const e = abs(t % 11 - 5.5) + abs(d - 6.5); return d == 0 || d == 13 ? K : e < 1.6 ? I : e < 4 ? (t < 11 ? R : L) : V; }, a + 6.5); a += 14; a = fillets(g, X, Y, a, [K, O, K]);
  // ivory border: dark fans on the middle line, red bands that swing round clusters of flowers
  const wd = 71, m = a + 35, st = 82; band(g, X, Y, a, a + wd - 1, I);
  const fan2 = (A, b, C) => art(20, 26, g => { for (let i = -3; i <= 3; i++) { const t = i * .36, e = [sin(t) * 24, -4 - cos(t) * 21]; line(g, [[0, 8], e.map(round)], 7, K, 1); line(g, [[0, 8], e.map(round)], 5, i % 2 ? b : A, 1); nest(g, round(e[0] * .92), round(e[1] * .92 + .6), [[2, C]]); } poly(g, [[-9, 4], [9, 4], [5, 12], [11, 25], [-11, 25], [-5, 12]], A); for (let j = 0; j < 3; j++) B(g, -4 + j, 9 + j * 5, 4 - j, 10 + j * 5, C); }, K), fs = [fan2(N, V, O), fan2(V, N, P), fan2(N, L, O), fan2(G, N, O)];
  const pod = (A, b) => art(9, 11, g => { nest(g, 0, 1, [[8, A], [5, I], [3, b]], 1.1); for (const e of [-1, 0, 1]) line(g, [[e * 2, -6], [e * 5, -11]], 2, A, 1); }, K), pd = [pod(R, O), pod(P, R), pod(L, R)], tiny = [rose(4, R, O, K, K, 5), rose(4, P, R, K, K, 5), rose(4, L, I, K, K, 5), rose(4, O, R, K, K, 5)];
  for (let s = 0; s < 4; s++) {
    const l = (s % 2 ? Y : X) - m, d = (s % 2 ? X : Y) - m; let n = max(2, round(2 * l / st)); if (n % 2) n++;
    g.save(); g.transform(...[[1, 0, 0, 1], [0, 1, -1, 0], [-1, 0, 0, -1], [0, -1, 1, 0]][s], 0, 0);
    for (let i = 0; i < n; i++) { const x0 = at(i, n, l), w = at(i + 1, n, l) - x0, c = x0 + w / 2, z = (u, v) => [c + u * w, v - d].map(round);
      for (const f of [1, -1]) { const q = curve([[-.5, 0], [-.36, f * 24], [-.12, f * 29], [.06, f * 16], [-.06, f * 6], [-.2, f * 12]].map(([u, v]) => z(u, v)), 8), q2 = curve([[.5, 0], [.36, f * 24], [.12, f * 29], [-.06, f * 16], [.06, f * 6], [.2, f * 12]].map(([u, v]) => z(u, v)), 8); for (const e of [q, q2]) line(g, e, 4, K, 1); for (const e of [q, q2]) line(g, e, 2, R, 1); }
      pd[(i + s) % 3].lay(g, ...z(0, 0)); for (const [u, v, k] of [[-.27, 0, 0], [.27, 0, 1], [0, -24, 2], [0, 24, 3], [-.25, -20, 3], [.25, -20, 2], [-.25, 20, 1], [.25, 20, 0], [-.42, -29, 1], [.42, -29, 1], [-.42, 29, 0], [.42, 29, 0]]) tiny[(k + i) % 4].lay(g, ...z(u, v)); }
    for (let i = 1; i < n; i++) fs[(i + s) % 4].lay(g, at(i, n, l), -d + 1, 0, 1, i % 2 ? -1 : 1);
    g.restore();
  }
  for (const e of [1, -1]) for (const f of [1, -1]) { const c = wheel(24, R, P, I, K, 12); c.lay(g, e * (X - m), f * (Y - m)); rose(12, I, O, R, K, 8).lay(g, e * (X - m), f * (Y - m)); }
  panel(g, 0, -Y + m, 132, 35, [K, R, K], I, K, [['saman-1', 0, -13], ['saman-2', 0, 12]]);
  a += wd; a = fillets(g, X, Y, a, [K]);
  strip(g, X, Y, a, a + 14, 24, (t, d) => { const u = t % 12, e = abs(u - 5.5) + abs(d - 7); return d == 0 || d == 14 || u >= 11 ? K : e < 2 ? R : e < 5 ? (t < 12 ? L : I) : e < 6 ? K : T(O, -.1); }, a + 7); a += 15; a = fillets(g, X, Y, a, [K]);
  const x = X - a, y = Y - a; B(g, -x, -y, x, y, R); abrash(g, -x, -y, x, y, R, .035, 13);
  yield;
  // the corners: rosettes in a net, an urn in each
  const urn = art(38, 50, g => { const o = s => [[-16, -50], [16, -50], [18, -44], [10, -36], [34, -16], [37, 2], [28, 24], [12, 34], [16, 48], [-16, 48], [-12, 34], [-28, 24], [-37, 2], [-34, -16], [-10, -36], [-18, -44]].map(([u, v]) => [round(u * s), round(v * s)]); poly(g, o(1), V); clip(g, o(1), () => { for (let i = 0; i < 7; i++) { const z = curve([[-38, -14 + i * 9], [-20, -24 + i * 8], [0, -28 + i * 9], [20, -24 + i * 8], [38, -14 + i * 9]], 6); line(g, z, 3, [G, N, L, K, G, N, O][i], 1); } B(g, -20, -40, 20, -37, O); B(g, -14, 34, 14, 36, O); }); for (let i = -2; i <= 2; i++) nest(g, i * 10, 6 - abs(i) * 2, [[4, K], [3, O], [1, R]]); }, K), ux = x - 48, uy = y - 58, mask = [];
  const A = round(min(x * .82, y * 1.52)), D = y - 6, el = k => Array.from({ length: 40 * 6 }, (_, i) => { const t = i / 240 * TAU, z = 1 - .035 * abs(cos(20 * t)) ** 4; return [cos(t) * (A + k) * z, sin(t) * (D + k) * z].map(v => Math.sign(v) * round(abs(v))); });
  const rn = [rose(9, L, I, R, K, 8), rose(9, P, O, K, K, 8), rose(9, I, P, N, K, 8)], stp = 26, nx = round(x / stp), ny = round(y / stp);
  mirror4(g, X, Y, b => { clip(b, [[0, 0], [x, 0], [x, y], [0, y]], () => { for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) if ((i + j) % 2 == 0) { const u = round((i + .5) * x / (nx + .5)) - 6, v = round((j + .5) * y / (ny + .5)) - 6; for (const [d, e] of [[1, 1], [1, -1]]) line(b, [[u, v], [u + d * stp, v + e * stp]], 1, T(O, -.02), 1); } }); for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) { const u = round((i + .5) * x / (nx + .5)) - 6, v = round((j + .5) * y / (ny + .5)) - 6; if (u + 9 > x - 1 || v + 9 > y - 1 || abs(u - ux) < 45 && abs(v - uy) < 57) continue; if ((i + j) % 2 == 0) rn[(i + j * 2) % 3].lay(b, u, v); else tiny[(i + j) % 4].lay(b, u, v); } });
  for (const e of [1, -1]) for (const f of [1, -1]) urn.lay(g, e * ux, f * uy + (f > 0 ? 0 : 0), 0, e);
  yield;
  // the great roundel: a net of red bands, and in every bed other flowers
  lines(g, el(0), [[9, K], [7, O], [3, K]]); poly(g, el(-1), p.g);
  const S = 74, uS = A / 3.1, vS = D / 2.35, band1 = 9, cell = (i, j) => abs(i * 3 + j * 5 + abs(i * j)) % 6, F = [[P, R], [O, R], [I, P], [L, I], [R, O], [G2, O]], fl = F.map(([A, b], i) => [rose(5, A, b, K, K, 6), rose(4, A, b, K, K, 5)]), gd = [p.g, T(p.g, .035), p.g, T(V, -.04), p.g, T(N, .01)];
  mirror4(g, X, Y, b => clip(b, el(-6), () => {
    // the beds, each with its own ground and its own little flower
    for (let v = 0; v <= D; v++) for (let u = 0, c0 = 0, l = 0; u <= A + 1; u++) { const s = u / uS + v / vS, t = u / uS - v / vS, i = floor(s), j = floor(t + 20) - 20, c = u <= A ? gd[cell(i, j)] : 0; if (c !== c0) { if (c0) B(b, l, v, u - 1, v, c0); c0 = c; l = u; } }
    for (let r = 0; r * 12 < D; r++) for (let q = 0; q * 14 < A; q++) { const u = q * 14 + (r % 2) * 7, v = r * 12, s = u / uS + v / vS, t = u / uS - v / vS, i = floor(s), j = floor(t + 20) - 20, k = cell(i, j), e = min(abs(s - round(s)), abs(t - round(t))) * uS * .72; if (e < 9) continue; fl[k][(q + r) % 2].lay(b, u, v); }
    // the red bands, and a rosette on every crossing
    for (const w of [[band1, K], [band1 - 2, R], [1, P]]) for (let n = -6; n <= 6; n++) for (const e of [1, -1]) line(b, [[-A, e * (n * vS + A / uS * vS)], [A, e * (n * vS - A / uS * vS)]].map(q => q.map(round)), w[0], w[1], 1);
  }));
  { const rs = [rose(13, I, R, O, K, 10), rose(13, O, P, N, K, 10), rose(12, L, I, R, K, 10)]; for (let i = -6; i <= 6; i++) for (let j = -6; j <= 6; j++) { const u = (i + j) / 2 * uS, v = (i - j) / 2 * vS; if ((u / (A - 18)) ** 2 + (v / (D - 18)) ** 2 < 1 && abs(abs(u) - A * .62) / (A * .17 + 26) + abs(v) / (D * .42 + 26) > 1 && abs(u) / (A * .4 + 20) + abs(v) / (D * .74 + 20) > 1) rs[(abs(i + j) + abs(i - j)) / 2 % 3 | 0].lay(g, Math.sign(u) * round(abs(u)), Math.sign(v) * round(abs(v))); } }
  yield;
  // ivory lozenges: a small one on each side, the great one with willows and a red pool
  const loz2 = (cx, a, b, c) => { const q = quad(lobes([[a, 0, .06], [a * .62, b * .34, .1], [a * .3, b * .72, .1], [0, b]], .1)).map(([u, v]) => [u + cx, v]); lines(g, q, [[9, K], [7, R], [3, K], [1, O]]); poly(g, q, c); return q; };
  const q0 = [], sd = round(A * .62);
  for (const e of [1, -1]) { q0.push(loz2(e * sd, round(A * .17), round(D * .42), I)); const s = shieldOf(20, 34, O, N, R, I, K); s.lay(g, e * sd, 0); mask.push([s, e * sd, 0]); for (const f of [1, -1]) { const t = rose(8, R, P, O, K, 7); t.lay(g, e * sd, f * round(D * .27)); mask.push([t, e * sd, f * round(D * .27)]); } }
  const C = loz2(0, round(A * .4), round(D * .74), I); q0.push(C);
  const pa = round(A * .25), pb = round(D * .24), pool = k => Array.from({ length: 96 }, (_, i) => [cos(i / 96 * TAU) * (pa + k), sin(i / 96 * TAU) * (pb + k)].map(v => Math.sign(v) * round(abs(v))));
  const wil = art(27, 29, g => { lines(g, [[0, 29], [0, -18]], [[3, O]], 1); for (let i = 1; i < 6; i++) for (const e of [1, -1]) { const u = i * 4.6; line(g, curve([[0, -16 + i], [e * u * .6, -28 + i * 2.4], [e * u, -14 + i * 2], [e * (u + 1), 18 - i * 2]].map(q => q.map(round)), 6), 3, i % 2 ? G : T(G, .08), 1); } }, K);
  for (const f of [1, -1]) { const v = f * round(D * .5) + (f > 0 ? 4 : -2); wil.lay(g, 0, v); mask.push([wil, 0, v]); }
  poly(g, pool(3), K); poly(g, pool(1), O); poly(g, pool(-1), K); poly(g, pool(-2), R);
  { const v = shieldOf(14, pb - 6, O, N, P, I, K); for (const e of [1, -1]) v.lay(g, e * 17, 0); const c = rose(9, I, P, R, K, 8); c.lay(g, 0, 0); for (const e of [1, -1]) { c.lay(g, e * round(pa * .62), 0); for (const f of [1, -1]) tiny[1].lay(g, e * round(pa * .52), f * round(pb * .5)); const w = palm(12, [R, O, N, I], K, e > 0 ? 0 : PI); w.lay(g, e * round(A * .315), 0); mask.push([w, e * round(A * .315), 0]); } }
  mirror2(g, X, Y, b => pack(b, X, Y, kept(q => { for (const z of q0) poly(q, z, '#000'); q.globalCompositeOperation = 'destination-out'; for (const z of q0) line(q, z, 7, '#000'); poly(q, pool(7), '#000'); B(q, -X, -Y, -1, Y, '#000'); q.globalCompositeOperation = 'source-over'; }, mask, 2), [{ s: [rose(6, R, O, K, K, 6), rose(6, L, R, I, K, 6), rose(6, O, R, N, K, 6)], n: 20, gap: 2, tries: 9000 }, { s: tiny, n: 60, gap: 2, tries: 14000 }, { s: [knit(bm('.A. ABA .A.'), { A: R, B: O }), knit(bm('.A. ABA .A.'), { A: G, B: P }), knit(bm('AA. .AA ..A'), { A: G })], n: 160, gap: 2, tries: 16000 }], 5));
  yield;
}
designs['bakhtiari-khan'] = {
  fa: 'خانی بختیاری', en: 'Bakhtiari khan carpet', from: 'Ardal and Saman, Chahar Mahal', type: 'bakhtiari-khan',
  like: ['https://hali.com/news/a-persian-weaving-legacy', 'https://www.lot-art.com/auction-lots/A-Bakhtiari-Saman-Khan-carpet-of-arabesque-design-made-for-Amir-Hossein-Khan-Ilkhan-Zafar-d/45-bakhtiari_saman-12.11.25-bonham'],
  tone: ['navy and red', 'black and ivory'],
  dyes: [
    { k: '#15121C', f: '#1A1E40', g: '#1D2244', t: '#2A315C', u: '#5A3F7A', d: '#24326A', a: '#D9849A', b: '#A8202E', c: '#D8AE3E', s: '#35664E', t2: '#4F86AE', i: '#EFE6D0' },
    { k: '#19131A', f: '#2A1A26', g: '#1E1A26', t: '#302A3A', u: '#44304A', d: '#26305A', a: '#D0808A', b: '#96313A', c: '#CDA047', s: '#3E5C48', t2: '#7088A6', i: '#EDE3CC' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? khanSaman : khanArdal)(b, X, Y, p); }); },
};
/* ================= 11. Safi-Khani: lilies on branching stems round one small lozenge; three diamonds among feathered boughs ================= */
/* a lily cut like a maple leaf, with a cross of light in it */
const lily = (r, A, b, K, ph = 0) => art(r, r, g => {
  const q = []; for (let i = 0; i < 8; i++) { const t = i * PI / 4 + ph, k = i % 2 ? .78 : 1; q.push([cos(t) * r * k, sin(t) * r * k], [cos(t + PI / 8) * r * .5, sin(t + PI / 8) * r * .5]); }
  poly(g, q.map(q => q.map(round)), A);
  for (let i = 0; i < 4; i++) { const t = i * PI / 2 + PI / 4 + ph; line(g, [[0, 0], [cos(t) * r * .52, sin(t) * r * .52]].map(q => q.map(round)), r > 11 ? 2 : 1, b, 1); }
  nest(g, 0, 0, [[2, K], [0, b]]);
}, K);
/* a stepped lozenge on ivory with hooks in its corners and a six-cornered heart */
const heartLoz = (A, D, l, K) => art(A + 4, D + 4, g => {
  const [I, R, N, O, P] = l, st = k => { const n = round(D / 7), o = []; for (let i = 0; i <= n; i++) { const x = round(A * (1 - i / n) * k), y = round(D * i / n * k); o.push([x, y]); if (i < n) o.push([x, round(D * (i + 1) / n * k)]); } return quad(o); };
  lines(g, st(1), [[5, K], [3, I]]); poly(g, st(1), I); line(g, st(.93), 1, R);
  for (const e of [1, -1]) { for (const f of [1, -1]) { lines(g, [[e * A * .3, f * D * .46], [e * A * .5, f * D * .3], [e * A * .62, f * D * .2], [e * A * .56, f * D * .08]].map(q => q.map(round)), [[4, K], [2, N]], 1); lines(g, [[e * A * .16, f * D * .62], [e * A * .28, f * D * .56], [e * A * .22, f * D * .44]].map(q => q.map(round)), [[4, K], [2, R]], 1); } nest(g, e * round(A * .76), 0, [[7, K], [6, R], [3, O], [1, K]], .9); nest(g, 0, e * round(D * .76), [[6, K], [5, N], [3, O], [1, K]], .9); }
  const hx = k => quad([[A * .56 * k, 0], [A * .34 * k, D * .42 * k], [0, D * .42 * k]].map(q => q.map(round))); poly(g, hx(1.08), K); poly(g, hx(1), R); poly(g, hx(.74), K); poly(g, hx(.68), O); poly(g, hx(.46), K); poly(g, hx(.42), R); octo(round(D * .15) + 2, P, R, I, K, 1).lay(g, 0, 0);
});
/* the small stripes: a red wave with half flowers, between slanting cords */
const redWave = (g, X, Y, a, gd, c, I, K) => { strip(g, X, Y, a, a + 13, 26, (t, d) => { const z = 6.5 + sin(t / 26 * TAU) * 4.2, e = abs(d - z); if (d == 0 || d == 13) return K; if (e < 1) return K; const u = hypot((t % 13) - 6.5, d - (t < 13 ? 2.4 : 10.6)); return u < 1.3 ? I : u < 3 ? c : gd; }, a + 6.5); return a + 14; };
function* safiLily(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, V = p.u;
  B(g, -X, -Y, X, Y, K); let a = 1;
  strip(g, X, Y, a, a + 7, 10, (t, d) => d == 0 || d == 7 ? K : t < 5 ? (d < 4 ? L : N) : N); a += 8;
  a = redWave(g, X, Y, a, R, O, I, K); a = mitre(g, X, Y, a, O, R, K);
  // dark border: ivory rings of leaves in brackets, by turns with red tents
  const wd = 41, m = a + 20, st = 46; band(g, X, Y, a, a + wd - 1, p.g);
  const leafRing = (A, b) => art(13, 15, g => { for (let i = 0; i < 9; i++) { const t = (i - 4) * .62 - PI / 2, u = [cos(t) * 9, sin(t) * 10 + 1].map(round); nest(g, u[0], u[1], [[3, A]], 1); } line(g, [[-6, 7], [0, 14], [6, 7]], 3, A, 1); nest(g, 0, 1, [[5, K], [4, b], [1, K]], 1.3); }, K), rings = [leafRing(I, L), leafRing(P, N), leafRing(I, V), leafRing(O, L)];
  const tent = (A, b) => art(15, 14, g => { const q = [[0, -13], [4, -8], [7, -8], [8, -3], [12, -2], [12, 4], [15, 12], [7, 8], [0, 10], [-7, 8], [-15, 12], [-12, 4], [-12, -2], [-8, -3], [-7, -8], [-4, -8]]; poly(g, q, A); poly(g, [[0, -4], [7, 6], [0, 7], [-7, 6]], b); nest(g, 0, 3, [[2, K]]); }, K), tents = [tent(R, O), tent(R, G), tent(T(R, -.05), O)], br = art(4, 16, g => { line(g, [[4, -15], [-2, -10], [-3, 0], [-2, 10], [4, 15]], 2, O, 1); for (let y = -9; y <= 9; y += 4) B(g, 0, y, 1, y + 1, V); }, 0);
  ring(g, X - m, Y - m, st, (g, x, y, i, n, s) => { if (i % 2) { rings[(i >> 1) % 4].lay(g, x, y); br.lay(g, x - 19, y, 0, 1); br.lay(g, x + 19, y, 0, -1); } else tents[(i >> 1) % 3].lay(g, x, y); }, (g, x, y) => { octo(14, R, O, I, K, 3).lay(g, x, y); }, 2);
  a += wd; a = mitre(g, X, Y, a, O, R, K); a = redWave(g, X, Y, a, R, O, I, K); a = fillets(g, X, Y, a, [K, I, K]);
  const x = X - a, y = Y - a; B(g, -x, -y, x, y, R); abrash(g, -x, -y, x, y, R, .03, 6);
  yield;
  // the dark field cut to a long hexagon, with a file of hooks along its edge
  const cx = round(min(x * .42, y * 1.05)), E = quad([[x - 6, 0], [x - 6, round(y * .22)], [x - cx, y - 8], [0, y - 8]]);
  lines(g, E, [[13, K], [11, R], [1, K]]); { const q = [...E, E[0]]; for (let i = 0; i + 1 < q.length; i++) { const [u, v] = q[i], [w, z] = q[i + 1], l = hypot(w - u, z - v), n = floor(l / 9); for (let k = 0; k < n; k++) { const f = (k + .5) / n, px = round(u + (w - u) * f), py = round(v + (z - v) * f); nest(g, px, py, [[3, K], [2, k % 2 ? O : I], [0, K]]); } } } poly(g, E, p.g); line(g, E, 1, O);
  clip(g, E, () => abrash(g, -x, -y, x, y, p.g, .012, 3)); line(g, E, 1, O);
  yield;
  // stems that branch from the middle line, a lily at every fork
  const LC = [[R, I], [O, R], [I, R], [P, R], [V, O], [R, O], [L, I]], ly = LC.map(([A, b], i) => lily(17, A, b, K, i % 2 ? PI / 4 : 0)), ls = LC.map(([A, b], i) => lily(13, A, b, K, i % 2 ? 0 : PI / 4)), ro = [rose(6, I, R, K, K, 7), rose(6, P, N, I, K, 7), rose(6, O, R, K, K, 7), rose(6, L, I, R, K, 7)];
  const A = min(74, round(y * .36)), D = round(A * .86), sx = 37, sy = (y - 30) / round((y - 30) / 33);
  mirror4(g, X, Y, b => {
    const inside = (u, v, r) => { const n = (u) => u <= x - 6 && u >= 0; return n(u + r) && v + r < y - 10 && (u + r * 1.2) * (y - 8 - y * .22) + (v + r * 1.2) * (cx - 6) < (x - 6) * (y - 8) - y * .22 * (x - cx) - 60 && abs(u) / (A + 14 + r) + abs(v) / (D + 14 + r) > 1; };
    const nx = ceil(x / sx) + 1, ny = ceil(y / sy) + 1, S = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i * sx, v = j * sy; if ((i + j) % 2 || !inside(u, v, 12)) continue; S.push([u, v, i, j]); }
    for (const [u, v, i, j] of S) for (const [du, dv] of [[sx, -sy], [sx, sy], [2 * sx, 0]]) if (S.some(q => abs(q[0] - u - du) < 1 && abs(q[1] - v - dv) < 1)) { if (!dv && j % 2 == 0 && i % 4) continue; if (dv && (i * 3 + j) % 5 == 4) continue; const m1 = [u + du * .5, v + dv * .25], q = dv ? [[u, v], m1, [u + du, v + dv]] : [[u, v], [u + du, v]]; line(b, q.map(q => q.map(round)), 1, (i + j) % 4 ? O : G, 1); if (dv) { const c = [u + du * .5, v + dv * .25].map(round); nest(b, c[0], c[1], [[3, K], [2, (i % 2) ? P : I], [0, R]]); } }
    for (const [u, v, i, j] of S) { const k = (i * 2 + j * 3 + (i * j >> 1)) % 7; ((i + 2 * j) % 6 == 3 ? ro[(i + j) >> 1 & 3] : i % 3 == 1 ? ls[k] : ly[k]).lay(b, round(u), round(v)); }
  });
  yield;
  heartLoz(A, D, [I, R, N, O, P], K).lay(g, 0, 0);
  // what is left: buds, three-petalled blossoms, little leaves
  const bud3 = l => l.map(([A, b]) => knit(bm(`A...A AA.AA .AAA. .ABA. ..A..`), { A, B: b }, K)), c = g.canvas, Z = g.getImageData(0, 0, c.width, c.height).data, q = hex3(p.g), nearG = k => abs(Z[k] - q[0]) + abs(Z[k + 1] - q[1]) + abs(Z[k + 2] - q[2]) < 26;
  mirror4(g, X, Y, b => pack(b, X, Y, m => { for (let j = 0; j < y - 10; j++) for (let i = 0; i < x - 8; i++) if (nearG(((j + Y) * c.width + i + X) * 4)) B(m, i, j, i, j, '#000'); }, [{ s: [...[[I, R], [R, O], [O, R], [P, R]].map(([A, b]) => lily(8, A, b, K)), tulip(7, R, O, I, G, K), tulip(7, I, P, R, G, K), tulip(7, O, R, I, G, K)], n: 26, gap: 2, tries: 30000 }, { s: bud3([[I, R], [R, O], [O, R], [P, R], [L, I]]), n: 90, gap: 2, tries: 40000 }, { s: [knit(bm('.A. ABA .A.'), { A: O, B: R }), knit(bm('.A. ABA .A.'), { A: R, B: I }), knit(bm('A.. .A. AA.'), { A: G }), knit(bm('A.. .A. AA.'), { A: L })], n: 130, gap: 2, tries: 40000 }], 5));
  yield;
  // the red corners: two pale lilies on forked stems, with smaller flowers
  mirror4(g, X, Y, b => { const ux = x - round(cx * .3), uy = y - round(y * .24); if (cx < 60) return; const had = [], put = (s, u, v) => { s.lay(b, u, v); had.push([s, u, v]); }; for (const q of [[[x - 6, uy], [ux + 16, uy], [ux, uy - 20]], [[ux + 16, uy], [ux - 4, uy + 14]], [[x - 14, uy - 34], [x - 14, uy]]]) line(b, q.map(q => q.map(round)), 1, N, 1);
    put(lily(18, I, R, K), ux, uy - 24); put(lily(18, I, R, K, PI / 4), ux - 8, uy + 20); put(lily(14, N, O, K), x - 20, uy - round(y * .2)); put(ro[1], x - 18, uy + 4);
    pack(b, X, Y, m => { B(m, 0, 0, x - 3, y - 3, '#000'); m.globalCompositeOperation = 'destination-out'; poly(m, E, '#000'); line(m, E, 17, '#000'); for (const [s, u, v] of had) for (const d of [[0, 0], [2, 0], [-2, 0], [0, 2], [0, -2]]) s.lay(m, u + d[0], v + d[1]); m.globalCompositeOperation = 'source-over'; }, [{ s: [lily(8, N, O, K), lily(8, O, N, K, PI / 4), ro[0], ro[2], ro[3]], n: 14, gap: 3, tries: 20000 }, { s: bud3([[N, O], [I, N], [O, N]]), n: 30, gap: 3, tries: 20000 }, { s: [knit(bm('.A. ABA .A.'), { A: N, B: I }), knit(bm('.A. ABA .A.'), { A: O, B: N })], n: 60, gap: 3, tries: 14000 }], 8); });
  yield;
}
function* safiThree(g, X, Y, p) {
  const K = p.k, I = p.i, R = p.b, N = p.d, O = p.c, G = p.s, L = p.t2, P = p.a, V = p.u;
  B(g, -X, -Y, X, Y, K); let a = 1;
  strip(g, X, Y, a, a + 7, 8, (t, d) => d == 0 || d == 7 ? K : (t < 4) == (d < 4) ? R : V); a += 8;
  a = redWave(g, X, Y, a, V, P, I, K);
  // ivory: leaves that lean in pairs on a broken stem
  const wd = 29, m = a + 14; band(g, X, Y, a, a + wd - 1, I);
  strip(g, X, Y, a, a + wd - 1, 44, (t, d) => { const u = t < 22 ? t : 44 - t, z = 4 + u * .95; return abs(d - z) < 1.2 ? R : abs(d - z) < 2.2 ? K : 0; }, m);
  const lf = (A, b) => art(9, 7, g => { poly(g, [[-9, -5], [-3, -6], [0, -2], [3, -6], [9, -5], [6, 1], [2, 2], [0, 7], [-2, 2], [-6, 1]], A); nest(g, 0, 0, [[2, b]]); }, K), ls = [lf(R, O), lf(N, P), lf(V, I), lf(R, I), lf(G, O)];
  ring(g, X - m, Y - m, 22, (g, x, y, i, n, s) => ls[(i * 3 + s) % 5].lay(g, x, y + (i % 2 ? 6 : -6), 0, 1, i % 2 ? 1 : -1), (g, x, y) => { B(g, x - 12, y - 12, x + 12, y + 12, I); octo(12, R, I, O, K, 1).lay(g, x, y); }, 2);
  a += wd; a = redWave(g, X, Y, a, V, P, I, K); a = mitre(g, X, Y, a, R, N, K);
  const x = X - a, y = Y - a, md = max(3, round(2 * x / 260)) | 1, w = 2 * x / md, H = y - 40, A = min(round(w / 2) - 16, round(H * 1.1)), D = min(H, round(A * 1.02));
  // red ground at the sides, the dark field runs between them in zigzag
  B(g, -x, -y, x, y, p.g); abrash(g, -x, -y, x, y, p.g, .015, 6);
  const tri = []; for (const f of [1, -1]) for (let i = 0; i <= md; i++) { const c = round((i - md / 2) * w), h = round(y * .58), b0 = round(w * .46), q = [[c - b0, f * (y + 1)], [c, f * (y - h)], [c + b0, f * (y + 1)]]; tri.push(q); clip(g, [[-x, -y], [x, -y], [x, y], [-x, y]], () => { lines(g, q, [[9, K], [7, O], [5, K], [3, I]]); poly(g, q, R); }); }
  yield;
  const mask = [], lay = inlay(g, mask), cs = Array.from({ length: md }, (_, i) => round((i - (md - 1) / 2) * w)), Q = [];
  lines(g, [[-x + 6, 0], [x - 6, 0]], [[7, K], [5, I], [1, R]], 1);
  for (const c of cs) { const k = abs(round(c / w)) % 2 == ((md >> 1) % 2 ? 1 : 0), gd = md == 3 ? (c ? I : R) : k ? I : R, n = round(D / 6), o = []; for (let i = 0; i <= n; i++) { const u = round(A * (1 - i / n)), v = round(D * i / n); o.push([u, v]); if (i < n) o.push([u, round(D * (i + 1) / n)]); } const q = quad(o).map(([u, v]) => [u + c, v]); Q.push(q); lines(g, q, [[11, K], [9, gd == I ? R : I], [5, K], [3, O]]); poly(g, q, gd); device(round(.86 / (.9 / A + .66 / D)), gd == I ? R : N, gd == I ? N : R, O, gd == I ? K : I, K, P).lay(g, c, 0); for (const e of [1, -1]) { nest(g, c + e * round(A * .8), 0, [[8, K], [7, gd == I ? N : P], [4, O], [1, K]]); nest(g, c, e * round(D * .86), [[7, K], [6, gd == I ? N : P], [3, I], [1, K]]); } }
  yield;
  // feathered boughs lie in the dark field and on the red
  const bough = (A, b, h) => art(12, h, g => { line(g, [[0, -h], [0, h]], 2, b, 1); for (let y = -h + 3, i = 0; y < h - 4; y += 5, i++) for (const e of [1, -1]) line(g, [[e, y + 6], [e * min(11, 5 + i * 2), y]], 2, A, 1); }, 0);
  const dark = b => { B(b, -x + 3, -y + 3, x - 3, y - 3, '#000'); b.globalCompositeOperation = 'destination-out'; for (const q of tri) { poly(b, q, '#000'); line(b, q, 13, '#000'); } for (const q of Q) { poly(b, q, '#000'); line(b, q, 15, '#000'); } B(b, -x, -6, x, 6, '#000'); b.globalCompositeOperation = 'source-over'; }, red = b => { for (const q of tri) poly(b, q, '#000'); b.globalCompositeOperation = 'destination-out'; for (const q of tri) line(b, q, 9, '#000'); B(b, -X, -Y, X, -y + 3, '#000'); B(b, -X, y - 3, X, Y, '#000'); B(b, -X, -Y, -x + 3, Y, '#000'); B(b, x - 3, -Y, X, Y, '#000'); b.globalCompositeOperation = 'source-over'; };
  const cm = (A, b) => art(13, 9, g => { poly(g, [[-13, 8], [-9, 2], [9, -8], [13, -8], [11, -3], [-7, 8]], A); for (let i = 0; i < 4; i++) line(g, [[-8 + i * 5, 3 - i * 3], [-8 + i * 5, 8 - i * 3]], 1, b, 1); }, K);
  pack(g, x, y, dark, [{ s: [bough(R, P, 21), bough(P, R, 21), bough(T(R, .06), O, 18)], n: 46, gap: 4, tries: 30000 }, { s: [cm(I, R), cm(P, N)], n: 12, gap: 4, tries: 5000, flip: 1 }, { s: [octo(9, R, I, O, K, 1), octo(9, P, R, I, K, 3), octo(8, L, I, R, K, 0), wheel(9, R, O, I, K, 8)], n: 26, gap: 3, tries: 9000 }, { s: [chk(R, I, K, 2), chk(P, O, K, 2), four(R, I, K), four(O, R, K), four(L, I, K)], n: 130, gap: 3, tries: 16000 }, { s: [knit(bm('.A. ABA .A.'), { A: R, B: I }), knit(bm('.A. ABA .A.'), { A: O, B: R })], n: 260, gap: 3, tries: 12000 }], 6);
  yield;
  pack(g, x, y, red, [{ s: [bough(N, O, 19), bough(V, O, 16)], n: 16, gap: 4, tries: 9000 }, { s: [octo(9, N, I, O, K, 1), octo(8, I, N, R, K, 3), octo(8, L, I, N, K, 0)], n: 22, gap: 3, tries: 6000 }, { s: [chk(I, N, K, 2), four(N, I, K), four(O, N, K), bot(I, N, K), bot(N, O, K)], n: 90, gap: 3, tries: 12000 }, { s: [knit(bm('.A. ABA .A.'), { A: N, B: I }), knit(bm('.A. ABA .A.'), { A: O, B: N })], n: 160, gap: 3, tries: 9000 }], 4);
  yield;
}
designs['safi-khani'] = {
  fa: 'صفی‌خانی', en: 'Safi-Khani', from: 'Farashband, Fars', type: 'safi-khani',
  like: Array(2).fill('https://golchehcarpet.com/%D8%A8%D8%A7-%D8%A8%D9%87%D8%AA%D8%B1%DB%8C%D9%86-%D9%82%D8%A7%D9%84%DB%8C%D8%A8%D8%A7%D9%81%D8%A7%D9%86-%D8%A7%DB%8C%D9%84-%D9%82%D8%B4%D9%82%D8%A7%DB%8C%DB%8C-%D8%A2%D8%B4%D9%86%D8%A7-%D8%B4%D9%88/'),
  tone: ['black and red', 'aubergine'],
  dyes: [
    { k: '#17101A', f: '#6E1620', g: '#1E1628', t: '#2C2238', u: '#6A3C5E', d: '#24284E', a: '#E09A78', b: '#C0282C', c: '#D99A48', s: '#5E7A52', t2: '#7C92B0', i: '#F0E4C2' },
    { k: '#180F18', f: '#5C1422', g: '#281830', t: '#38243E', u: '#5A2030', d: '#2A2450', a: '#DE8C86', b: '#B2222C', c: '#D28E44', s: '#4E6A50', t2: '#7486A8', i: '#EEDFC4' }],
  *draw(g, w, h, p, o) { yield* loom(g, w, h, function* (b, X, Y) { yield* (o.v ? safiThree : safiLily)(b, X, Y, p); }); },
};
}
add(designs, 'abadeh', 4, Rabadeh_4);
add(designs, 'abadeh', 5, Rabadeh_5);
export default designs;
