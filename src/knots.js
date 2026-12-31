/* Tools for carpets drawn knot by knot, shared by the drawings in src/real/. A changed helper changes every carpet that uses
   it: add new ones, leave those that are here as they are. */
import {
  PI, T, TAU, abs, atan2, ceil, cnv, cos, floor, hypot, max, min, rng, round, sin, sqrt,
} from './loom.js';

/* Put a carpet of src/real/ into its design as variant n. R: { tone, dyes, like, draw, edge } */
export const add = (designs, id, n, R) => {
  const d = designs[id], was = d.draw, hem = d.edge;
  for (const k of ['tone', 'dyes', 'like']) { d[k] = [...(d[k] || [])]; if (k in R) d[k][n - 1] = R[k]; }
  d.draw = function* (g, w, h, p, o) { yield* (o.v == n - 1 ? R.draw : was).call(this, g, w, h, p, o); };
  if (R.edge || hem) d.edge = function* (g, w, h, p, o) { const f = o.v == n - 1 ? R.edge : hem; if (f) yield* f.call(this, g, w, h, p, o); };
};
/* ---------- the sheet of knots ----------
   One dot of the sheet is one knot. A knot is U units, so that at 3840 pixels it is exactly 4 pixels wide.
   fn gets X, Y: half the carpet in knots; 0,0 is the middle knot. A standing sheet gets the same carpet, turned. */
export const U = 694 / 960;
export function* loom(g, w, h, fn) {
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
export const B = (g, x0, y0, x1, y1, c) => { if (!c || x1 < x0 || y1 < y0) return; g.fillStyle = c; g.fillRect(x0 - .5, y0 - .5, x1 - x0 + 1, y1 - y0 + 1); };
/* a frame between two distances from the edge */
export const band = (g, X, Y, a, b, c) => { const x = X - a, y = Y - a, X1 = X - b, Y1 = Y - b; B(g, -x, -y, x, -Y1, c); B(g, -x, Y1, x, y, c); B(g, -x, -Y1, -X1, Y1, c); B(g, X1, -Y1, x, Y1, c); };
/* a figure from rows of letters; m: h mirrored to the right, q mirrored both ways. The last column (and row) is the axis */
export const bm = (s, m) => { let r = s.trim().split(/\s+/); const n = max(...r.map(l => l.length)); r = r.map(l => l.padEnd(n, '.')); if (m) r = r.map(l => l + [...l].slice(0, -1).reverse().join('')); if (m == 'q') r = [...r, ...r.slice(0, -1).reverse()]; return r; };
/* a figure on its own scrap, 0,0 in the middle; ks: dyes of the outlines, from the inside out */
export const art = (a, b, fn, ks) => {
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
export const rule = (a, b, f, ks) => art(a, b, g => { for (let y = -b; y <= b; y++) for (let x = -a, c0 = 0, l = 0; x <= a + 1; x++) { const c = x <= a ? f(x, y) || 0 : 0; if (c !== c0) { if (c0) B(g, l, y, x - 1, y, c0); c0 = c; l = x; } } }, ks);
export const knit = (r, P, ks) => { const a = r[0].length >> 1, b = r.length >> 1; return rule(a, b, (x, y) => { const c = (r[y + b] || '')[x + a]; return c && c != '.' ? P[c] : 0; }, ks); };
/* tiles round a frame whose middle line lies at X, Y; y of a tile points inwards. fn(g, x, y, i, n, side); co lays the corner */
export const at = (i, n, X) => { const t = (i - n / 2) * 2 * X / n; return t < 0 ? -round(-t) : round(t); };
export const ring = (g, X, Y, st, fn, co, even) => {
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
export const strip = (g, X, Y, a, b, per, f, c) => {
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
export const rows = (q, put) => {
  let y0 = 1e9, y1 = -1e9;
  for (const [, y] of q) { y0 = min(y0, y); y1 = max(y1, y); }
  for (let y = ceil(y0 - .001); y <= y1 + .001; y++) {
    const X = [];
    for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length], Y = y + .0007; if ((a[1] > Y) != (b[1] > Y)) X.push(a[0] + (Y - a[1]) * (b[0] - a[0]) / (b[1] - a[1])); }
    X.sort((a, b) => a - b);
    for (let i = 0; i + 1 < X.length; i += 2) { const l = ceil(X[i] - .01), r = floor(X[i + 1] + .01); if (r >= l) put(l - .5, y - .5, r - l + 1, 1); }
  }
};
export const poly = (g, q, c) => { g.fillStyle = c; rows(q, (x, y, w, h) => g.fillRect(x, y, w, h)); };
export const line = (g, q, w, c, open) => {
  g.fillStyle = c;
  const E = w / 2, o = w % 2 ? 0 : -.5;
  for (let i = 0; i < q.length - (open ? 1 : 0); i++) {
    const a = q[i], b = q[(i + 1) % q.length], n = max(1, round(max(abs(b[0] - a[0]), abs(b[1] - a[1]))));
    for (let k = 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, y = a[1] + (b[1] - a[1]) * k / n; g.fillRect(Math.sign(x) * round(abs(x)) - E + o, Math.sign(y) * round(abs(y)) - E + o, w, w); }
  }
};
export const lines = (g, q, l, open) => l.forEach(([w, c]) => line(g, q, w, c, open));
export const size = (q, s, x = 0, y = 0, sx = 1) => q.map(([a, b]) => [x + a * s * sx, y + b * s]);
/* a quarter of an outline, from the right end (A, 0) to the top (0, B), made whole */
export const quad = q => { const r = [...q].reverse(), o = [...q]; r.forEach(([x, y]) => o.push([-x, y])); q.forEach(([x, y]) => o.push([-x, -y])); r.forEach(([x, y]) => o.push([x, -y])); return o.filter((a, i) => { const b = o[(i + o.length - 1) % o.length]; return a[0] != b[0] || a[1] != b[1]; }); };
/* stairs from a to b in n steps */
export const steps = (a, b, n, rise) => { const o = []; for (let i = 0; i < n; i++) { const x = round(a[0] + (b[0] - a[0]) * i / n), y = round(a[1] + (b[1] - a[1]) * i / n), X = round(a[0] + (b[0] - a[0]) * (i + 1) / n), Y = round(a[1] + (b[1] - a[1]) * (i + 1) / n); o.push([x, y], rise ? [x, Y] : [X, y]); } o.push(b); return o; };
export const dia = (g, x, y, a, b, c) => { for (let j = -b; j <= b; j++) { const e = round(a * (1 - abs(j) / (b + .6))); B(g, x - e, y + j, x + e, y + j, c); } };
export const nest = (g, x, y, l, k = 1) => l.forEach(([a, c]) => dia(g, x, y, a, round(a * k), c));
/* only whole knots are cut off, so that no edge is blurred */
export const clip = (g, q, f) => { g.save(); g.beginPath(); rows(q, (x, y, w, h) => g.rect(x, y, w, h)); g.clip(); f(); g.restore(); };
/* figures packed into what is still free, each a little different from the last, as a weaver fills her field from memory.
   free: a rule painted opaque where figures may stand; list: {s: figures, n how many at most, gap knots of air, tries, flip} */
export const pack = (g, X, Y, free, list, seed = 5) => {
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
export const abrash = (g, x0, y0, x1, y1, c, amt = .03, seed = 3) => { const R = rng(seed); let v = 0, z = 0; for (let x = x0; x <= x1; x++) { if (R() < .05) z = (R() - .5) * 2 * amt; v += (z - v) * .3; B(g, x, y0, x, y1, T(c, round(v * 200) / 200)); } };
/* a quarter of the sheet, 0,0 the middle, laid four times so that it meets itself on the middle knots */
export const mirror4 = (g, X, Y, fn) => { const c = cnv(X + 1, Y + 1), b = c.getContext('2d', { willReadFrequently: true }); b.imageSmoothingEnabled = false; b.translate(.5, .5); fn(b); for (const s of [1, -1]) for (const t of [1, -1]) { g.save(); g.scale(s, t); g.drawImage(c, -.5, -.5); g.restore(); } };
