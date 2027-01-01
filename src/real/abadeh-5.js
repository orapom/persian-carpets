/* The design under an Abadeh of Zili Sultan pattern: every figure clean and whole, as it was meant, in its place on the real
   carpet. One unit is one knot of the real one */
import { TAU, abs, atan2, ceil, cos, floor, hypot, max, min, rng, round, sin } from '../loom.js';
const sign = Math.sign;
export const wool = (() => {
  const X = 422, Y = 555, W = 2 * X + 1, H = 2 * Y + 1, hyp = hypot, MX = 4, MT = 15, MB = 24;
  const DYE = { i: '#D2BE98', k: '#1F1816', g: '#2D3530', G: '#353D37', h: '#6C7867', n: '#151C28', b: '#192840', l: '#3F608A', u: '#1F3C63', c: '#A8A387', r: '#88332A', R: '#B0655A', d: '#63201B', p: '#903A31', P: '#B56C64', q: '#661D1C',
    s: '#9B3F33', S: '#C9AA8A', w: '#2F1B17', y: '#BC9B5E', o: '#A5502C', B: '#753827', T: '#A7604C', D: '#4A2A21', e: '#CDB68C', x: '#26292D', z: '#2E3644', f: '#A38F70',
    C: '#8E9479', v: '#44646A', X: '#1F2B3B', E: '#252825', A: '#5F2820', H: '#6A3523', M: '#5F3427', m: '#58201A', L: '#B87F74', F: '#9C9C84', Y: '#7F6A58', j: '#7C8488', U: '#1F3350', W: '#382F27', V: '#274463' };
  /* the palette of the hand drawn figures */
  const FINE = { g: '#D2BE98', i: '#DCCBA6', R: '#87372A', L: '#A9635A', P: '#BC8277', M: '#974537', D: '#632019', N: '#16243F', B: '#2A4468', K: '#201815', G: '#303A35', H: '#526259', C: '#A8A68C', T: '#8C9379', Y: '#C6AE72', O: '#71301F', W: '#2F1B17', S: '#9B4335' };
  // the drawing is an exact rectangle: nothing in it bends. The waves of the cloth belong to the weaving, not to the design
  const bent = () => 0, dip = () => 0, hump = new Float32Array(W + 16), CORD = 5, STRIP = 4;
  let g, frame = null, tint = rng(3);
  // a knot of the sheet, where the cloth has it
  const lay = (x, y) => [MX + x + X + .5, MT + y + Y + .5];
  const paint = (c, fine) => { const h = c[0] == '#' ? c : (fine ? FINE : DYE)[c] || DYE[c]; const j = tint(), f = c == 'i' && !fine ? 1 : 1 + (j - .5) * .07; return `rgb(${[1, 3, 5].map(i => min(255, parseInt(h.slice(i, i + 2), 16) * f) | 0)})`; };

  /* ---------- the pen: the same words as the one that sets knots, but it draws lines */
  const pen = () => {
    const R = rng(29);
    let ox = 0, oy = 0, f = 1, jx = 0, jy = 0, wob = .22, t = 0, low = 0, zoom = 1, group = null, fine = 0;
    const spot2 = (u, v) => { let a = ox + f * (u + jx), b = oy + v + jy; [a, b] = t == 0 ? [a, b] : t == 1 ? [-b, a] : t == 2 ? [-a, -b] : [b, -a]; if (frame) [a, b] = frame(a, b); return lay(a, b); };
    const at = ([x, y, z]) => { if (group) [x, y] = group(x, y); return [...spot2(x, y), z]; };
    const press = q => low ? q.map(([x, y, z]) => [x, y > 90 ? 90 + (y - 90) * .88 : y, z]) : q;
    // a smooth line through points; a third number in a point: a corner
    const spline = (q, open, k = .17) => { const p = new Path2D(), n = q.length, e = i => open ? q[max(0, min(n - 1, i))] : q[(i + n) % n]; p.moveTo(q[0][0], q[0][1]); for (let i = 0; i < (open ? n - 1 : n); i++) { const a = e(i - 1), b = e(i), c = e(i + 1), d = e(i + 2), m = b[2] ? 0 : k, o = c[2] ? 0 : k; p.bezierCurveTo(b[0] + (c[0] - a[0]) * m, b[1] + (c[1] - a[1]) * m, c[0] - (d[0] - b[0]) * o, c[1] - (d[1] - b[1]) * o, c[0], c[1]); } if (!open) p.closePath(); return p; };
    const inner = (q, e) => { let s = 0; const n = q.length; for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } if (abs(s) < 14) return q; const z = (s > 0 ? e : -e) * (abs(s) < 60 ? .6 : 1); return q.map(([x, y, w], i) => { const a = q[(i + n - 1) % n], b = q[(i + 1) % n], u = b[0] - a[0], v = b[1] - a[1], l = hyp(u, v) || 1; return [x - v / l * z, y + u / l * z, w]; }); };
    // which corners are sharp: those that turn by more than a right angle, so leaves keep their points
    const sharp = q => q.map(([x, y, z], i) => { const n = q.length, a = q[(i + n - 1) % n], b = q[(i + 1) % n], u = x - a[0], v = y - a[1], s = b[0] - x, r = b[1] - y; return [x, y, z || (u * s + v * r) / ((hyp(u, v) * hyp(s, r)) || 1) < -.05 ? 1 : 0]; });
    const me = { where: (u, v) => at([u, v]),
      low: z => { low = z; return me; }, wild: w => { wob = w * .5; return me; }, R,
      at: (x, y, d = 1, side = 0) => { ox = x; oy = y; f = d; jx = jy = 0; t = side; return me; },
      go: (k = 1) => { jx = k ? (R() - .5) * 2 * k : 0; jy = k ? (R() - .5) * 2 * k : 0; return me; },
      here: d => [ox + f * d, oy, f, t],
      both: fn => { const g = f; fn(1); f = -g; fn(-1); f = g; return me; },
      // figures drawn by hand, in units of their own: z of them to a knot
      hand: (z, fn, h = 1, x = 0, y = 0, r = 0) => { const old = [group, zoom, fine, low, wob], c = cos(r), s = sin(r), up = group; group = (a, b) => { a *= h; const p = [x + (a * c - b * s) / z, y + (a * s + b * c) / z]; return up ? up(...p) : p; }; zoom = old[1] / z; fine = 1; low = 0; wob = 0; fn(me); [group, zoom, fine, low, wob] = old; return me; },
      fill: (q, c, e, w = 4) => { const p = spline(q.map(at)); if (e) { g.strokeStyle = paint(e, fine); g.lineWidth = w * 2 * zoom; g.lineJoin = 'round'; g.stroke(p); } g.fillStyle = paint(c, fine); g.fill(p); return p; },
      line: (q, c, w) => { g.strokeStyle = paint(c, fine); g.lineWidth = w * zoom; g.lineCap = g.lineJoin = 'round'; g.stroke(spline(q.map(at), 1)); return me; },
      inside: (p, fn) => { g.save(); g.clip(p); fn(); g.restore(); return me; },
      egg: (x, y, a, b, c, e, w) => me.fill(Array.from({ length: 10 }, (_, i) => [x + cos(i * TAU / 10) * a, y + sin(i * TAU / 10) * b]), c, e, w),
      blade: (a, b, w, bend, c, e, v) => { const x = b[0] - a[0], y = b[1] - a[1], l = hyp(x, y), u = x / l, t = y / l, L = [], Q = []; for (const [s, h] of [[.15, .55], [.4, 1], [.68, .8], [.88, .34]]) { const o = bend * 4 * s * (1 - s), X = a[0] + x * s - t * o, Y = a[1] + y * s + u * o; L.push([X - t * h * w / 2, Y + u * h * w / 2]); Q.unshift([X + t * h * w / 2, Y - u * h * w / 2]); } const p = me.fill([[a[0], a[1], 1], ...L, [b[0], b[1], 1], ...Q], c, e, w * .11); if (v) me.line([[a[0] + x * .14 - t * bend * .45, a[1] + y * .14 + u * bend * .45], [a[0] + x * .5 - t * bend, a[1] + y * .5 + u * bend], [a[0] + x * .84 - t * bend * .5, a[1] + y * .84 + u * bend * .5]], v, w * .07); return p; },
      // the words of the old pen
      put: (u, v, c) => { if (c) me.egg(u, v, .5, .5, c); return me; },
      box: (a, b, c, d, z) => { me.fill([[a - .45, b - .5, 1], [c + .45, b - .5, 1], [c + .45, (b + d) / 2, 0], [c + .45, d + .5, 1], [a - .45, d + .5, 1], [a - .45, (b + d) / 2, 0]], z); return me; },
      ink: (q, w, c) => { q = press(q); if (q.length == 2 && q[0][0] == q[1][0] && q[0][1] == q[1][1]) return me.egg(...q[0], .5, .5, c), me; return me.line(q, c, w > 1 ? w * .92 : .82); },
      shape: (q, fill, edge, hard) => {
        const c = typeof fill == 'string' ? fill : fill.dye || 'g', vein = fill.vein, z = edge && !hard ? .5 : edge ? .4 : 0;
        q = press(q); let p = sharp(q).map(([x, y, k]) => [x + (R() - .5) * 2 * wob, y + (R() - .5) * 2 * wob, k]); p = z ? inner(p, z) : p;
        const e = edge == 'g' && (c == 'g' || c == 'G') ? 'k' : edge; const P = me.fill(p, c, e, .4);
        if (vein) { let A = 0, B = 0, d = 0; for (const a of p) for (const b of p) { const l = hyp(a[0] - b[0], a[1] - b[1]); if (l > d) { d = l; A = a; B = b; } } if (d > 4) { const m = p.reduce((s, a) => [s[0] + a[0] / p.length, s[1] + a[1] / p.length], [0, 0]), n = (a, s) => [m[0] + (a[0] - m[0]) * s, m[1] + (a[1] - m[1]) * s]; const o = c == 'r' ? .1 : .05, w = [m[0] - (B[1] - A[1]) * o, m[1] + (B[0] - A[0]) * o]; me.inside(P, () => { me.line([n(A, .7), w, n(B, .7)], vein, c == 'r' ? .5 : .32); }); } }
        return me;
      },
      oval: (x, y, a, b, fill, edge) => { const c = typeof fill == 'string' ? fill : fill.dye || 'r'; me.egg(x, y, edge ? a - .45 : a, edge ? b - .45 : b, c, edge, .4); if (fill.vein && a > 1.5) me.line([[x - a * .3, y - b * .35], [x + a * .1, y - b * .1], [x, y + b * .35]], fill.vein, .35); return me; },
      leaf: (x0, y0, x1, y1, w, b, fill) => { me.blade([x0, y0], [x1, y1], w, b, fill.dye || fill, 'k', 'h'); return me; },
      // a figure written in rows of letters: round the steps, one dye over the other. dyes: letter to dye, the first lies under all
      sew: (u, v, s, dyes) => {
        const L = s.split(' '), h = L.length, w = max(...L.map(l => l.length)), all = [...new Set(s)].filter(c => c != '.' && c != ' ' && c != 'x'), order = dyes ? Object.keys(dyes) : all.sort((a, b) => 'kgGEDndBrbUXzVPyceif'.indexOf(a) - 'kgGEDndBrbUXzVPyceif'.indexOf(b));
        const trace = (has, c, grow) => {
          const next = new Map(), key = (x, y) => y * 1000 + x, add = (a, b) => { const l = next.get(a); l ? l.push(b) : next.set(a, [b]); };
          for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (has(x, y)) { if (!has(x, y - 1)) add(key(x, y), key(x + 1, y)); if (!has(x + 1, y)) add(key(x + 1, y), key(x + 1, y + 1)); if (!has(x, y + 1)) add(key(x + 1, y + 1), key(x, y + 1)); if (!has(x - 1, y)) add(key(x, y + 1), key(x, y)); }
          const P = new Path2D();
          for (const [a0] of next) while (next.get(a0)?.length) {
            const loop = []; let a = a0, d = 0;
            do { const l = next.get(a); let i = 0; if (l.length > 1 && d) { const r = d == 1 ? -1000 : d == 1000 ? 1 : d == -1 ? 1000 : -1; i = max(0, l.findIndex(b => b - a == r)); } const b = l.splice(i, 1)[0]; loop.push([(a % 1000 + b % 1000) / 2, (floor(a / 1000) + floor(b / 1000)) / 2]); d = b - a; a = b; } while (a != a0);
            let q = loop; const n = q.length; if (n > 6) for (let k = 0; k < 2; k++) q = q.map((p, i) => { const a = q[(i + n - 1) % n], b = q[(i + 1) % n]; return [(a[0] + p[0] * 2 + b[0]) / 4, (a[1] + p[1] * 2 + b[1]) / 4]; });
            P.addPath(spline(q.map(([x, y]) => at([u + x - .5, v + y - .5]))));
          }
          g.fillStyle = g.strokeStyle = paint(c, 0); g.fill(P); g.lineJoin = 'round'; g.lineWidth = grow; g.stroke(P);
        };
        const of = (x, y) => L[y]?.[x] ?? '.', solid = c => c != '.' && c != 'x';
        trace((x, y) => solid(of(x, y)), dyes ? dyes[order[0]] : order[0], .55);
        for (const c of order.slice(1)) if (s.includes(c)) trace((x, y) => of(x, y) == c, dyes ? dyes[c] : c, .22);
        return me;
      },
      torn: (u, v, s) => me.sew(u, v, s),
    };
    return me;
  };
  const spot = (x, y, s = 0) => { let n = Math.imul(x + 4096, 374761393) + Math.imul(y + 4096, 668265263) + Math.imul(s, 1442695041) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const fleck = (c, l) => ({ dye: c, vein: c == 'g' || c == 'G' ? 'h' : c == 'b' ? 'l' : l }), raw = () => ({ dye: 'r', vein: 'L' });
  const turned = t => t.slice(1).split('\n').map(l => [...l].reverse().join('')).join(' '), lines = t => t.slice(1).split('\n'), back = L => L.map(l => [...l].reverse().join(''));
  /* ---------- the figures of the field, each drawn as it was meant, read off r08, r09, r10 and r04 (s/tiles.md has their places and parts).
     In knots: u from the axis of a vase, or of a lotus; v from the head of the row */
  const sym = q => [...q, ...q.slice().reverse().filter(([x]) => x).map(([x, y, z]) => [-x, y, z])], moved = (q, x, y) => q.map(([a, b, c]) => [a + x, b + y, c]);
  const inked = F => F.map(c => DYE[c] || c);
  const leaf = (p, a, b, w, bend = 0, vein = 1) => p.blade(a, b, w, bend, 'G', 'K', vein && w > 4.5 ? 'H' : 0);
  const twig = (p, q, w = .9) => { p.line(q, 'K', w + .5); p.line(q, 'G', w); };
  // a closed bud, its foot at x, y, pointing along r (0: up): madder with one seam, held by two green sepals
  const bud = (p, x, y, l, w, r = 0, tip = 0) => p.hand(1, () => {
    p.inside(p.fill([[0, 0, 1], [-w * .44, -l * .2], [-w * .5, -l * .48], [-w * .3, -l * .82], [0, -l, 1], [w * .3, -l * .82], [w * .5, -l * .48], [w * .44, -l * .2]], 'R', 'K', .42), () => { p.line([[0, -l * .2], [w * .06, -l * .5], [0, -l * .84]], 'D', .4); });
    for (const e of [-1, 1]) p.blade([0, .6], [e * w * .62, -l * .5], w * .32, e * w * .14, 'G', 'K');
    if (tip) p.blade([0, -l * .78], [0, -l - tip], w * .3, 0, 'G', 'K');
  }, 1, x, y, r);
  // the inside of a pomegranate: rose, and across its whole width quiet bands of madder: [height, half depth]
  const bands = (p, q, M, list, w) => p.inside(p.fill(q, ROSE[M]), () => { list.forEach(([y, h], i) => { const e = i & 1 ? .3 : -.3; p.fill([[-w, y - h, 1], [-w * .45, y - h + e], [0, y - h - e * .6], [w * .5, y - h + e * .7], [w, y - h, 1], [w, y + h, 1], [w * .4, y + h + e], [-w * .1, y + h - e * .6], [-w * .5, y + h + e * .5], [-w, y + h, 1]], M); }); });
  const ROSE = { '#903A31': '#AC5F57', '#88332A': '#A6594F', '#8F382E': '#AA5C52' };
  /* the flower at the head of the stem: a round fruit with rows of pink, drawn in to a small crown of two lobes between which the stem comes up */
  const finial = (p, F, s, slim) => p.hand(1, () => { const [, M, D] = inked(F);
    const B = sym(slim ? [[0, 9.4], [2.8, 9.6], [5.4, 11], [7.5, 13.8], [8.8, 17.2], [8.9, 20.4], [7.4, 23], [4.8, 24.5], [4.2, 25.5], [4.6, 26.6], [6, 27.6, 1], [5, 28.7, 1], [5.5, 30.2], [5.6, 32, 1], [4.2, 31.4], [3.2, 31, 1], [2.6, 31.7], [1.9, 32.5, 1], [1.2, 31.4], [0, 31, 1]]
      : [[0, 9.4], [4.2, 9.8], [7.8, 11.8], [9.9, 14.9], [10.3, 18.1], [9.3, 21.4], [7, 23.8], [4.9, 25], [4.5, 25.9], [5.2, 26.7], [7.2, 27.4, 1], [6.3, 28.6, 1], [6.8, 29.8], [7, 31.3, 1], [5.6, 30.8], [4.7, 30.5, 1], [4.1, 31.2], [3.3, 32.1, 1], [2.5, 30.9], [1.6, 30.2, 1], [0, 29]]);
    p.inside(p.fill(B, M, D, .6), () => {
      bands(p, slim ? sym([[0, 11.2], [3, 11.6], [5.6, 13.6], [7.1, 16.9], [7.3, 19.9], [5.8, 21.9], [3, 23], [0, 23.3]]) : sym([[0, 11.1], [4, 11.5], [6.7, 13.1], [8.4, 15.7], [8.7, 18.2], [7.7, 20.8], [5.4, 22.7], [2.8, 23.6], [0, 23.8]]), M, [[13.5, 1], [16.9, 1.15], [20.4, 1.05]], 12);
    });
  });
  /* the rose beside the bell: a round eye, a pink petal curled about it, three petals above, two at the side, one that hangs down */
  const roseA = (p, x, y, F, r = 0) => p.hand(1, () => { const [L, M, D] = inked(F), pet = (q, c = L) => p.fill(q, c, D, .24);
    leaf(p, [-4.4, -4], [-6.8, -12.2], 4.6, -.5); leaf(p, [-1.8, -6], [.6, -14], 4.6, .5);
    p.inside(p.fill([[-3.2, -5.2], [-2.6, -7], [-.6, -8.4], [3, -9.2], [6.8, -8.2], [9.4, -5.6], [9.9, -2.4], [9.7, .6], [7.2, 3], [5.2, 4.4], [3.6, 6.4], [1.2, 7], [.4, 9], [-2.4, 10.4], [-5.8, 9.4], [-8.4, 6.6], [-9.7, 3.4], [-9.2, .8], [-9.5, -1.8], [-8.8, -4.2], [-6.6, -5.4]], M, D, .42), () => {
      pet([[-2.3, -6], [-.3, -7.7], [1.7, -8], [1.6, -6], [-.6, -5]]); pet([[2.5, -8.2], [5.2, -7.9], [6, -6], [4.2, -5.5], [2.4, -6]]); pet([[6.6, -7.2], [8.8, -5], [9, -2.2], [7.6, -2.6], [6.9, -4.8]]);
      pet([[-8.3, -3.6], [-6.4, -4.4], [-5.5, -3], [-6.6, -.6], [-8.4, .2]]); pet([[-8.8, 2], [-7.2, 1.4], [-6, 4.2], [-6.4, 6], [-7.8, 5.4]]); pet([[8.9, -1], [8.9, .4], [7, 2.2], [5.2, 3.2], [6.2, .8]]);
      pet([[-6.6, 7.2], [-5, 6], [-2.4, 7.3], [0, 7.4], [-.6, 8.7], [-2.6, 9.5], [-5, 8.8]]);
      p.fill([[-5.6, -1], [-4.4, -4], [-1, -5], [3, -4.8], [5.6, -2.8], [6, .4], [4.2, 3.8], [.8, 5.8], [-3, 5.2], [-5.4, 2.6]], M, D, .36);
      p.fill([[1.2, -4.2], [3.6, -3.4], [5, -1], [4.6, 1.6], [2.4, 4], [-.8, 4.8], [-3.6, 3.6], [-4.9, .9], [-4.3, -1.7, 1], [-3.2, .2], [-1.8, 2.3], [.4, 3], [2.5, 1.9], [3.2, -.4], [2.6, -2.6]], 'P', D, .24);
      p.fill([[-2.6, -1.4], [-1, -3], [1, -2.8], [2.1, -1], [1.7, 1], [-.1, 1.9], [-2, 1.1]], 'P', D, .36); p.line([[-1.2, -.9], [.2, -1.6], [.9, -.3], [-.1, .5]], M, .42);
    });
  }, 1, x, y, r);
  /* the rose beside the vase, seen from the side: a head of two petals, two long ones upright in the middle, a pointed wing left and right, a cup below */
  const roseB = (p, x, y, F, r = 0) => p.hand(1, () => { const [L, M, D] = inked(F);
    leaf(p, [2, 6.6], [7.4, 12], 4, -.6); leaf(p, [5, -3], [6.6, -9.6], 2.2, .4);
    // a petal from its foot a, b: outer wool, pink within, a vein or two
    const pet = (a, b, t, l, w, c = L, tip = 0) => p.hand(1, () => { const e = tip ? [[0, -l, 1]] : [[w * .2, -l * .99], [0, -l * .94], [-w * .2, -l * .99]].reverse(); const q = [[0, 0, 1], [-w * .34, -l * .28], [-w * .5, -l * .62], [-w * .42, -l * .88], ...e, [w * .42, -l * .88], [w * .5, -l * .62], [w * .34, -l * .28]]; const P = p.fill(q, M, D, .36); p.inside(P, () => { p.fill(q.map(([x, y, z]) => [x * .68, -l * .16 + y * .76, z]), c); p.line([[0, -l * .24], [0, -l * .68]], M, .42); }); }, 1, a, b, t);
    pet(.4, 2, -.27, 12.4, 6.6); pet(.6, 2, .24, 10.8, 6.2);
    pet(.2, 4, -1.28, 10.6, 5.4); pet(.6, 4, 1.3, 10.6, 5, L, 1);
    pet(.2, 3.6, -.84, 10.4, 6.2); pet(.8, 3.6, .8, 9, 5.8);
    pet(-.2, 2.6, TAU / 2 + .36, 5, 4.6, 'P'); pet(1.6, 2.6, TAU / 2 - .4, 5.2, 4.8, 'P');
    pet(0, 4, -.34, 9, 5, 'P'); pet(1, 4, .36, 8, 4.8, 'P'); pet(.5, 4.2, 0, 5.4, 4.2);
  }, 1, x, y, r);
  /* the great flower, a leaning peony: one body of red brown with a wavy edge of madder that comes up between the lobes; in it blue lobes, no two alike, open
     towards the heart; a broken ring of blue about a small pale eye above the middle; petals of madder below it and one group of blue that hangs at the foot */
  const wild = (p, x, y, r, h = 1) => p.hand(1, () => {
    const Z = .97, q = a => a.map(([u, v, c]) => [u * Z, v * Z, c]);
    const body = q([[-11.5, -4.2, 1], [-12.2, -7.4], [-10.6, -10], [-7.8, -10.4], [-6.2, -9.5, 1], [-5.6, -11.9], [-3.3, -13.1], [-1.2, -12.3], [-.5, -11, 1], [.2, -13.3], [2.5, -14.1], [4.8, -12.8], [5.5, -10.7, 1], [7.6, -11.2], [9.4, -9.7], [9.5, -7.5, 1], [11.9, -7.1], [13, -4.3], [12.3, -1.3], [10.9, 0, 1], [13.2, .7], [14.5, 3], [13.2, 5.2], [12.8, 7.7], [9.7, 9.4], [6.3, 8.6, 1], [6.6, 10.9], [5, 13.4], [3.2, 13.3, 1], [1.5, 15], [-1.1, 14.8], [-2, 13.5, 1], [-3.9, 13.4], [-4.9, 11.9], [-4.8, 10.5, 1], [-7.2, 11.4], [-9.3, 9.8], [-9.5, 6.9, 1], [-12.3, 6.9], [-14, 4.7], [-13.2, 2.1], [-11.4, 1.1, 1], [-13, -.6], [-13, -2.9]]);
    p.inside(p.fill(body, '#7C2F25', 'D', .3), () => {
      p.line([...body, body[0]], 'R', 2);
      // the seams between the petals, from the edge towards the heart
      for (const a of [[[-6.2, -9.5], [-5.2, -7.6]], [[-.5, -11], [-.6, -8]], [[5.5, -10.7], [4.6, -7.6]], [[9.5, -7.5], [6.6, -5.4]], [[10.9, 0], [6.8, .6]], [[6.3, 8.6], [5.4, 5.6]], [[-4.8, 10.5], [-4, 7]], [[-9.5, 6.9], [-6.4, 5.2]], [[-11.4, 1.1], [-7.4, 1.6]], [[-11.5, -4.2], [-8, -3.6]]]) p.line(q(a), 'R', .9);
      const blue = (o, v, k = 1.3) => { const m = o.reduce((s, a) => [s[0] + a[0] / o.length, s[1] + a[1] / o.length], [0, 0]); p.inside(p.fill(q(o.map(([u, w]) => [m[0] + (u - m[0]) * k, m[1] + (w - m[1]) * k])), 'N'), () => { for (const a of v) p.line(q(a), 'B', .85); }); };
      blue([[-10.6, -4.6], [-11, -7.1], [-9.9, -8.9], [-7.6, -9.2], [-6.6, -7.9], [-8, -6.9], [-8.6, -4.8]], [[[-9.8, -5.4], [-9.7, -7.2], [-8.2, -8.2]]], 1.5);
      blue([[-4.9, -9.4], [-4.7, -11.2], [-3.2, -12], [-1.7, -11.2], [-1.7, -9.4], [-3, -8.2]], [[[-3.9, -9.6], [-3.4, -11]], [[-2.5, -9.4], [-2.6, -10.8]]]);
      blue([[.6, -9.6], [.8, -12.2], [2.5, -13], [4.2, -11.9], [4.3, -9.7], [3.3, -8], [1.6, -8.1]], [[[1.7, -9.2], [1.9, -11.8]], [[3.2, -9.2], [3.3, -11.2]]], 1.5);
      blue([[5.7, -8.2], [6.2, -9.9], [7.7, -10.1], [8.5, -8.9], [7.9, -7.2], [6.6, -6.7]], [], 1.1);
      blue([[8.1, -5.4], [10, -6.2], [11.4, -5.6], [11.9, -3.9], [11.2, -1.6], [9.5, -.8], [8, -1.8], [8.5, -3.6]], [[[9.2, -4.9], [10.7, -4.4], [10.5, -2.4]], [[9.2, -2], [9.5, -3.2]]], 1.5);
      blue([[10, 1.4], [12, 1.5], [13.4, 3], [12.2, 5], [11.7, 7], [9.5, 8.2], [7.6, 7.5], [8, 6], [9.6, 5.1], [10.1, 3.4]], [[[11.2, 2.5], [11.3, 4.4], [10.4, 6.5], [9, 7]]]);
      blue([[-8.3, 7.2], [-8.1, 9.3], [-6.9, 10.2], [-5.5, 9.2], [-5.3, 7.5], [-6.6, 6.2]], [], 1.15);
      blue([[-12.9, 4.4], [-12.2, 3], [-10.1, 3.1], [-8.3, 4.3], [-8.5, 5.7], [-10.4, 5.5], [-12, 5.9]], [[[-11.6, 4.4], [-9.4, 4.5]]]);
      blue([[-11.8, -2.6], [-11.8, -.9], [-10.5, .3], [-8.7, .5], [-7.9, -.9], [-9.2, -1.6], [-9.7, -2.9]], [[[-10.8, -1.9], [-10.3, -.7], [-9, -.4]]], 1.55);
      // petals of madder under the eye
      p.fill(q([[-3.4, 1], [-5.6, 3.4], [-6, 5.8], [-4.4, 7.2], [-2.4, 6.6, 1], [-.8, 8], [1.6, 7.8], [2.6, 6.4, 1], [4.8, 6.8], [6.2, 5.2], [5.6, 3], [3.2, .8], [0, 0]]), '#8B382D', 'D', .3);
      for (const a of [[[-2.4, 6.6], [-2, 4.4], [-1, 2.8]], [[2.6, 6.4], [2.2, 4.4], [1.2, 2.8]], [[-4.6, 5.6], [-3.8, 3.8]], [[.2, 6.4], [.2, 4.6]], [[4.6, 5.2], [3.6, 3.6]]]) p.line(q(a), 'D', .36);
      // the group at the foot, three petals grown together
      blue([[-4, 8.8], [-4, 11.4], [-3, 12.5], [-1.6, 12.3], [-.7, 13.7], [1.3, 13.9], [2.7, 12.3], [4.4, 12.3], [5.4, 10.5], [5, 8.2], [3.6, 7.6], [1.7, 9], [-.9, 9.2], [-2.6, 7.9]], [[[-2.8, 9.4], [-2.8, 11.2]], [[.3, 10.6], [.4, 12.6]], [[3.7, 9], [3.7, 10.9]]], 1.14);
      for (const a of [[[-1.6, 12.6], [-1.5, 10.4]], [[2.7, 12.6], [2.3, 10.4]]]) p.line(q(a), 'R', .55);
      // the broken ring
      for (const o of [[[-4.5, -3.8], [-5.9, -3.4], [-6.7, -1.4], [-6.5, 1], [-5.2, 2.8], [-3.6, 3], [-4.4, 1.2], [-4.7, -.8]], [[-4.2, -4.6], [-4.3, -6], [-2.6, -6.9], [0, -7.1], [1.6, -6.4], [1.4, -5.2], [-.6, -5.5], [-2.6, -5.2]], [[3, -6.2], [4.8, -5.4], [6, -3.2], [6.1, -.6], [5, 1.3], [3.8, 1], [4.3, -1.2], [3.9, -3.2], [2.7, -4.7]], [[5, 3], [6.6, 2.2], [7.7, 3], [6.9, 4.4], [5.3, 4.5]], [[-7.2, 3.6], [-5.6, 4], [-4.4, 5], [-5.4, 6], [-7, 5.3]]]) p.fill(q(o), 'N');
      for (const a of [[[-5.7, -2.4], [-5.8, .2], [-5, 1.8]], [[-3.2, -6], [-.8, -6.3]], [[4.2, -4.4], [5.1, -2.6], [5.1, -.6]]]) p.line(q(a), 'B', .6);
      p.fill(q([[1.9, -4.7], [3, -3], [2.5, -.9], [1.2, .6], [.2, 2.5], [-2, 2.3], [-3, .5], [-2.7, -1], [-3.6, -2.9], [-1.4, -4]]), 'R', 'D', .22);
      p.fill(q([[1.6, -3.8, 1], [1.7, -2.1], [.7, -.9], [.1, 1, 1], [-1.3, .6], [-1.2, -.9], [-2.4, -2.3, 1], [-.5, -2.5]]), '#DCC48C', 'D', .2);
      p.line([...body, body[0]], 'R', 1.7);
    });
  }, h, x, y, r);
  // a small round flower: eight petals of madder on dark wool, a pale eye; a bud of four grains hangs under it
  const disc = p => {
    p.hand(1.07, () => { p.fill(Array.from({ length: 16 }, (_, i) => { const t = i * TAU / 16, r = i % 2 ? 6.3 : 7.1; return [sin(t) * r, -cos(t) * r]; }), 'G', 'K', .25); for (let i = 0; i < 8; i++) p.hand(1, () => p.fill([[-.6, -3], [-1.75, -4.6], [-1.35, -6], [0, -6.4], [1.35, -6], [1.75, -4.6], [.6, -3]], i % 2 ? 'R' : 'S', 'D', .15), 1, 0, 0, i * TAU / 8); p.egg(0, 0, 1.75, 1.75, 'i', 'K', .4); p.egg(0, 0, .55, .55, 'C'); }, 1, 21.4, 22.6);
    leaf(p, [20.4, 29], [17.8, 30.8], 1.4, .3, 0); leaf(p, [22.4, 29], [25, 30.8], 1.4, -.3, 0);
    p.hand(1.1, () => { p.fill([[0, -4.6], [2.7, -3], [3.5, 0], [2.3, 3], [0, 4.8, 1], [-2.3, 3], [-3.5, 0], [-2.7, -3]], 'G', 'K', .25); for (const [a, b, c] of [[-1.35, -1.7, 'R'], [1.35, -1.7, 'S'], [-1.25, 1.3, 'S'], [1.25, 1.3, 'R']]) p.egg(a, b, 1.15, 1.25, c, 'D', .12); p.egg(0, 3.3, .6, .7, 'R'); }, 1, 21.4, 34);
  };
  /* a tulip that hangs: its foot at x, y; a blue heart with three scallops between two strong petals of madder that spread wide and are notched at their ends */
  const tulip = (p, x, y, r, z = 1) => p.hand(1 / z, () => {
    for (const [a, l, w] of [[1.08, 9.6, 6.6], [-.9, 9.2, 6.2]]) p.hand(1, () => { const P = p.fill([[0, 0, 1], [-w * .36, -l * .3], [-w * .5, -l * .72], [-w * .36, -l * .99], [-w * .04, -l * .84, 1], [w * .32, -l * 1.02], [w * .5, -l * .74], [w * .36, -l * .3]], 'R', 'K', .5); p.inside(P, () => { p.fill([[0, -l * .22], [-w * .24, -l * .5], [-w * .28, -l * .84], [0, -l * .7], [w * .28, -l * .86], [w * .26, -l * .5]], 'S'); p.line([[0, -l * .24], [0, -l * .62]], 'D', .36); }); }, 1, 0, 0, a);
    p.inside(p.fill([[0, 0, 1], [-2, -2.8], [-3.7, -6.2], [-3.9, -8.4], [-2.5, -9.4], [-1.4, -8.9, 1], [0, -10], [1.4, -8.9, 1], [2.5, -9.4], [3.9, -8.4], [3.7, -6.2], [2, -2.8]], 'N', 'K', .5), () => { p.fill([[0, -2.6], [-2, -6], [-2.3, -8], [-1.2, -7.6], [0, -8.7], [1.2, -7.6], [2.3, -8], [2, -6]], 'B'); p.line([[0, -2.4], [0, -7]], 'N', .45); });
    for (const e of [-1, 1]) p.blade([0, .9], [e * 2.9, -2.5], 1.7, e * .5, 'G', 'K'); p.blade([0, 1], [0, -3.4], 1.8, 0, 'G', 'K');
  }, 1, x, y, r);
  // a hanging flower of four lobes, nearly black, straight sided, a square of madder in its upper part; along the outer side and below a narrow edge of madder
  const square = (p, x, y, w, h, e = 1) => p.hand(1, () => { const a = w / 2, b = h / 2;
    const o = [[0, -b * .86, 1], [a * .48, -b], [a * .9, -b * .94], [a * .98, -b * .48], [a * .87, 0, 1], [a * .98, b * .48], [a * .9, b * .94], [a * .48, b], [0, b * .86, 1], [-a * .48, b], [-a * .9, b * .94], [-a * .98, b * .48], [-a * .87, 0, 1], [-a * .98, -b * .48], [-a * .9, -b * .94], [-a * .48, -b]];
    p.fill(moved(o, -e * .9, .9), 'R', 'K', .2); p.fill(o, '#262D2C', 'K', .25);
    const k = w * .17, u = e * a * .22, v = -b * .42; p.fill([[u, v - k], [u + k * .9, v - k * .9], [u + k, v], [u + k * .9, v + k * .9], [u, v + k], [u - k * .9, v + k * .9], [u - k, v], [u - k * .9, v - k * .9]], 'R', 'K', .15);
  }, 1, x, y);
  /* ---------- the vase with its fruits */
  // the pale flower over it, in a wreath of madder, with a bow below; its thin stem goes down between the fruits
  const head = (p, s, tall, cut) => p.hand(1, () => {
    twig(p, [[0, 80], [0, 88], [0, 96]], .7);
    { if (!cut)
      p.inside(p.fill(sym([[0, 62.4], [3.6, 63.1], [6.6, 65.6], [8.1, 69.2], [7.9, 73], [6, 76.4], [3.2, 78.1], [0, 78.6]]), '#C6C2A2', 'R', 1.1), () => {
        // three rows of madder: three drops, five leaflets that slant to the middle, a broken zigzag
        for (const i of [-1, 0, 1]) { const x = i * 3.5, y = 66.7 + abs(i) * .5; p.fill([[x - 1.6, y + .2, 1], [x - .3, y - 1.3], [x + 1.6, y - .1, 1], [x + .3, y + 1.3]], 'R'); }
        for (let i = -2; i <= 2; i++) { const x = i * 2.85, e = i > 0 ? -1 : 1, y = 70.7; p.fill([[x - 1.3 * e, y - 1.4, 1], [x + .9 * e, y - 1], [x + 1.3 * e, y + 1.4, 1], [x - .9 * e, y + 1]], 'R'); }
        for (const i of [-1.5, -.5, .5, 1.5]) { const x = i * 2.9, e = i > 0 ? 1 : -1, y = 74.8 - abs(i) * .25; p.fill([[x - 1.35 * e, y - 1.1, 1], [x + .6 * e, y - 1], [x + 1.35 * e, y + 1.1, 1], [x - .6 * e, y + 1]], 'R'); }
      });
      p.both(() => { p.fill([[.2, 79, 1], [2.4, 78], [5.2, 78.2], [7, 80], [6.2, 82.2], [4, 82.8], [1.8, 81.6], [.2, 80.2, 1]], 'R', 'D', .25); p.fill([[3.1, 79.5], [4.8, 79.3], [5.8, 80.4], [4.7, 81.5], [3.2, 80.9]], 'C', 'D', .2); }); p.egg(0, 79.5, 1.1, 1.2, 'S', 'D', .25);
    }
  });
  const pomes = (p, F, s, F2 = F, turn = 200, bare) => p.both(() => { const [, M, D] = inked(F), [, M2] = inked(F2), two = F2 != F; p.hand(1, () => {
    const Z = 99.5;
    // the yellow leaf under the fruit, with its dark midrib
    p.inside(p.fill([[.3, 100, 1], [3.3, 102.6], [4.3, 106.2], [3.4, 109.8], [.6, 113.2, 1], [-2.4, 110.4], [-3.9, 106.6], [-3, 102.8]], 'Y', 'G', .25), () => { for (const e of [-1, 1]) for (const y of [104.4, 107.2]) p.line([[0, y + 1.4], [e * 2.6, y - .6]], '#D8C795', .5); });
    p.line([[0, 99.6], [.2, 106], [.5, 112.4]], 'K', 1); p.line([[0, 99.6], [.2, 106], [.5, 112.4]], 'G', .6);
    // the fruit and its skirt, one rose red body: neck, ball with a darker rim, two lobes that spread below; a pink line within, level rows
    const n = .9, N = q => q.map(([x, y, c]) => [x * n, y, c]), body = sym(N([[0, 78.9], [2.7, 79.3], [3.3, 81.2], [4, 82.5], [7.2, 84], [9.9, 86.8], [11, 90.6], [10.3, 94.4], [7.9, 97.4], [7.3, 99], [8.8, 101.4], [8.7, 104.2], [6.2, 105.7], [3.6, 104.5], [1.7, 102], [0, 99.7, 1]]));
    p.inside(p.fill(body, M, D, .7), () => {
      p.fill([[-1.5, 82.4], [-1, 81], [0, 80.5], [1, 81], [1.5, 82.4], [0, 82]], ROSE[M]);
      bands(p, N([[0, 83.6], [3.4, 84], [6.8, 85.6], [9, 88.2], [9.6, 90.9], [8.8, 94], [6.6, 96.4], [3.4, 97.6], [0, 97.9], [-3.4, 97.6], [-6.6, 96.4], [-8.8, 94], [-9.6, 90.9], [-9, 88.2], [-6.8, 85.6], [-3.4, 84]]), M, [[86.5, 1.05], [90.6, 1.2], [94.8, 1.1]], 12);
      if (two) p.fill([[-13, 98.4, 1], [13, 98.4, 1], [13, 107, 1], [-13, 107, 1]], M2);
      for (const e of [-1, 1]) { p.line([[e * 3.2, 101.8], [e * 4.3, 103.2], [e * 4.9, 104.4]], D, .4); }
    });
    // three round lobes of blue, seamed and edged with madder, on a small blue foot
    if (!bare) {
      p.fill(sym([[0, 78.4], [2.9, 78.5], [3.3, 79.5], [0, 79.9]]), 'N', 'R', .3); p.line([[-2, 79.1], [2, 79.1]], 'B', .4);
      for (const [a, b, z] of [[-3.5, 75.7, 2.9], [3.5, 75.7, 2.9], [0, 72.3, 3.2]]) { const P = p.fill(a ? [[a - z, b + .3], [a - z * .6, b - z * .8], [a + z * .2, b - z * .95], [a + z * .9, b - z * .3], [a + z * .85, b + z * .6], [a, b + z * .95], [a - z * .8, b + z * .7]] : [[0, b - z * 1.35, 1], [z * .7, b - z * .65], [z, b + .2], [z * .6, b + z * .8], [0, b + z * .9], [-z * .6, b + z * .8], [-z, b + .2], [-z * .7, b - z * .65]], 'N', 'R', .4); p.inside(P, () => p.egg(a - .5, b - .3, z * .46, z * .5, 'B')); }
      p.line([[0, 77.8], [0, 75.6]], 'R', .5);
    }
    leaf(p, [7.6, 81.9], [11.4, 79.2], 1.9, .4, 0);
  }, 1, 13.5, 0); });
  /* the vase: a broad bowl whose dark edge begins as a leaf beside the fruits; in it a fan of chevrons, madder and pale wool by turns between dark
     lines, a cross of madder where they meet; a pale collar; a wide low foot with short rays at its head and one row of nine points on pale wool */
  const vase = (p, s) => p.hand(1, () => { const top = s < 316, pale = top ? DYE.v : 'C';
    const bowl = sym([[0, 99], [5, 103], [8, 105.6], [10.6, 109.6], [12, 112.6], [8.6, 119.6], [7.2, 122], [0, 122]]);
    p.fill(moved(bowl, 0, 0), 'G');
    p.both(() => { p.fill([[21.8, 103.4, 1], [22.7, 106.6], [21.5, 109.8], [18.2, 112.9], [14.2, 115.9], [10.4, 119.3], [7.8, 122.4, 1], [7.5, 121.4], [9.8, 118], [13.3, 114.8], [16.8, 111.6], [18.7, 107.8]], 'G', 'K', .3); });
    // the dark knob between the fruits
    p.fill(sym([[0, 94, 1], [2.9, 95.8], [5.4, 98.6], [5.9, 101.2], [3.8, 104], [0, 106.6, 1]]), 'G', 'K', .3);
    const V = (y, u, v, c, w = 1.55) => { const q = [[-u, v], [0, y, 1], [u, v]]; p.line(q, 'K', w + 1.1); p.line(q, c, w); };
    V(104.6, 1.5, 103.5, pale, 1.2); V(107.5, 3.8, 104.9, 'R'); V(110.3, 6.8, 105.6, pale, 1.8); V(113.1, 8.6, 107, 'R'); V(115.9, 10, 108.8, pale, 1.8); V(118.6, 11.3, 110.7, 'R');
    p.both(() => { for (const [a, b, c] of [[[3.6, 119], [11.4, 113.5], pale], [[5.4, 120.9], [9, 118.3], 'R']]) { p.line([a, b], 'K', 2.3); p.line([a, b], c, 1.3); } });
    p.fill(sym([[0, 113.6], [1.2, 114.2], [1.3, 116.6, 1], [3.8, 117], [4, 119, 1], [1.5, 119.3, 1], [1.2, 121.4], [0, 122.3]]), 'R', 'K', .45); p.fill(sym([[0, 115.4, 1], [.6, 117.4], [0, 120.6, 1]]), 'P');
    // the collar
    p.fill(sym([[0, 121.9], [7.4, 121.6, 1], [6.5, 123.2], [7.6, 125, 1], [0, 125]]), pale, 'K', .5); p.line([[-5.6, 123.4], [0, 123.6], [5.6, 123.4]], 'H', .35);
    // the foot
    const dome = sym([[0, 125.3], [5.6, 125.7], [10.8, 127.2], [15.4, 129.8], [18.6, 132.6], [20.6, 135.6, 1]]);
    p.inside(p.fill(dome, '#B9B394'), () => {
      p.fill([[-17, 124, 1], [17, 124, 1], [17, 131.2, 1], [13, 130.9], [5.6, 131], [0, 127.6, 1], [-5.6, 131], [-13, 130.9], [-17, 131.2, 1]], 'K');
      p.both(() => { for (const [a, b, c] of [[[1.4, 126.6], [6.3, 130.4], 'R'], [[4.1, 126.7], [9.3, 130.3], pale], [[7.2, 127.4], [12.3, 130.4], 'R'], [[10.6, 128.5], [14.4, 130.7], pale]]) p.line([a, b], c, 1.35); });
      p.line([[-22, 135], [0, 135], [22, 135]], top ? DYE.v : 'T', 1.1);
      for (let i = -4; i <= 4; i++) p.fill([[i * 3.9 - .55, 133, 1], [i * 3.9, 132], [i * 3.9 + .55, 133, 1], [i * 3.9, 134]], 'R');
    });
    p.line([[-20.5, 135.2], [-18.6, 132.6], [-15.4, 129.8], [-10.8, 127.2], [-5.6, 125.7], [0, 125.3], [5.6, 125.7], [10.8, 127.2], [15.4, 129.8], [18.6, 132.6], [20.5, 135.2]], 'K', .95);
  });
  // a cup on its stem: a pink rim toothed above with drooping ends, a line of navy, a straight cone that darkens to its point, two small leaves close to the point
  const cone = p => p.hand(1, () => {
    twig(p, [[0, 88], [0, 94.6]], 1.3);
    p.inside(p.fill(sym([[0, 76.3], [6.7, 76.3, 1], [0, 91, 1]]), '#B47468', 'D', .4), () => {
      const step = (y, c) => p.fill([[-8, y, 1], ...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(i => [i * 1.1, y - (i & 1 ? .8 : 0), 1]), [8, y, 1], [3, 92, 1], [-3, 92, 1]], c);
      step(80.2, '#A2564D'); step(83.4, 'R'); step(87, 'D');
      for (const [y, n] of [[78.1, 4], [81.9, 3], [85.2, 2]]) for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 2.3; p.fill([[x - .75, y, 1], [x, y - .6], [x + .75, y, 1], [x, y + .6]], n == 4 ? 'R' : 'L'); }
    });
    for (const e of [-1, 1]) p.blade([e * .2, 92], [e * 5.5, 83], 2.6, e * .5, 'G', 'K');
    { const q = [[-9.7, 74.2, 1], [-8.6, 71.9, 1]]; for (let i = -3; i <= 3; i++) q.push([i * 2.35 - .55, 72.7, 1], [i * 2.35 + .6, 71.3, 1]); q.push([8.6, 72.3, 1], [9.7, 74.2, 1], [8, 74.3], [6.6, 74.9, 1], [0, 75], [-6.6, 74.9, 1], [-8, 74.3]);
      p.inside(p.fill(q, 'L', 'R', .4), () => { for (let i = -3; i <= 3; i++) p.fill([[i * 2.35 - .7, 73.7, 1], [i * 2.35, 73.1], [i * 2.35 + .7, 73.7, 1], [i * 2.35, 74.3]], 'P'); }); }
    p.line([[-7.4, 75.5], [0, 75.8], [7.4, 75.5]], 'K', 1.6); p.line([[-7.3, 75.5], [0, 75.8], [7.3, 75.5]], 'N', 1.1);
  }, 1, 31.8, 0);
  /* the great bird on the stem: slim, its back curved, leaning out; a red wing of scales that runs as a pointed band from the shoulder out past the root
     of the tail; the tail long and drawn to a point */
  const bird = (p, s) => p.hand(1, () => {
    // one long narrow tail that runs to a point, two feathers lying close together
    p.fill([[14, 54.6], [17.6, 55.4], [20.2, 58.2], [22, 62], [23.2, 66.4], [23.9, 74.6, 1], [21.8, 69.6], [19.8, 65.2], [17, 61], [12.6, 57]], 'G', 'K', .3);
    const P = p.fill([[7.4, 38.9], [8.9, 37], [11, 37], [12.4, 38.7], [12.5, 40.8], [11.8, 42.8], [12.2, 45], [15, 49], [18.2, 53], [19.4, 55.8], [18, 57.6], [14.8, 57.6], [11.2, 56.4], [7.8, 54.2], [5.5, 51.2], [4.6, 47.8], [4.9, 44.4], [5.9, 41.6]], 'G', 'K', .36);
    p.inside(P, () => {
      for (const q of [[[6.1, 45.6], [6.3, 49.2], [8.2, 52.2], [11.4, 54.6]], [[13.4, 56.2], [16.4, 57.2]]]) p.line(q, 'H', .4);
      p.line([[8, 42.2], [7.1, 44.2]], 'H', .36);
    });
    p.line([[16.6, 57.6], [19.6, 61.6], [21.6, 66], [23, 71]], 'H', .4);
    // the wing: scales of madder on dark wool
    p.inside(p.fill([[8.6, 46.6], [9.9, 44.4], [11.8, 44.4], [15.4, 47], [19, 50.6], [22.6, 56.6, 1], [18, 56], [13.6, 53.8], [10.2, 50.6]], 'W', 'K', .35), () => {
      for (const [x, y] of [[10.5, 46], [9.9, 48.6], [13, 47.3], [12.2, 50.6], [15.2, 49.3], [14.6, 52.5], [17.3, 51.6], [17, 54.1], [19.3, 53.9], [21, 55.6]]) p.hand(1, () => { p.fill([[-1.1, -.9], [0, -1.25], [1.1, -.9], [1.2, .3], [0, 1.35, 1], [-1.2, .3]], 'S', 'D', .16); p.line([[-.5, -.4], [0, -.65], [.5, -.4]], 'P', .28); }, 1, x, y, -.78);
    });
    // a small tip of madder for a beak
    p.fill([[12, 38.9, 1], [13.2, 39], [14.2, 40.2], [14.3, 41.6, 1], [13.2, 40.9], [12.2, 40.7, 1]], 'R', 'D', .2);
    p.egg(10.2, 39.3, .74, .74, 'i', 'K', .2); p.egg(10.3, 39.3, .3, .3, 'K');
  });
  // ribs of a wing: n short lines beside each other between two edges
  const ribs = (p, a, b, c, d, n) => { for (let i = 0; i < n; i++) { const t = (i + .5) / n, x0 = a[0] + (b[0] - a[0]) * t, y0 = a[1] + (b[1] - a[1]) * t, x1 = c[0] + (d[0] - c[0]) * t, y1 = c[1] + (d[1] - c[1]) * t; p.line([[x0, y0], [(x0 + x1) / 2 + .2, (y0 + y1) / 2 - .2], [x1, y1]], 'K', .55); } };
  const legs = (p, L, y) => { for (const x of L) { p.line([[x, y - 2.6], [x, y]], 'R', .9); for (const d of [-1.3, 0, 1.3]) p.line([[x, y - .2], [x + d, y + 1]], 'R', .55); } };
  const eye = (p, x, y) => { p.egg(x, y, .7, .7, 'i', 'K', .2); p.egg(x - .05, y, .28, .28, 'K'); };
  const beak = (p, x, y) => p.fill([[x + 2.4, y - 1, 1], [x + .8, y - .6], [x - .7, y + .5, 1], [x + .9, y + .7], [x + 2.4, y + 1, 1]], 'R', 'D', .2);
  /* the dark bird beside the bell, its wings thrown up in a V */
  const flying = p => p.hand(1.05, () => {
    legs(p, [15.6, 19.2], 24.2); p.fill([[7.6, 8.7, 1], [6.6, 9.1], [5.7, 10.3, 1], [6.7, 10.4], [7.6, 10.6, 1]], 'R', 'D', .2);
    p.inside(p.fill([[21.6, 17.6, 1], [22, 13.6], [24.6, 10.4], [27, 8.5], [29.2, 7.6, 1], [28.8, 11], [27.6, 14.4], [24.6, 17.4]], 'C', 'K', .5), () => ribs(p, [22.4, 15.6], [29, 8.6], [24.6, 17], [30.4, 11], 4));
    p.inside(p.fill([[13.4, 17.4, 1], [13, 13.8], [14.4, 11], [17, 9.8, 1], [19.4, 12], [20.9, 15.2], [20.8, 19, 1]], 'C', 'K', .5), () => ribs(p, [14, 16.4], [17.2, 10.6], [18.6, 18.4], [20.6, 13.6], 4));
    p.inside(p.fill([[6.9, 9.4], [8, 7.7], [10.2, 7.8], [11.6, 9.6], [12.4, 12.8], [14.4, 16], [17.4, 18], [20.6, 18.3], [23.6, 17.4], [26.2, 14.8], [28.9, 11.2, 1], [28.2, 15.6], [26.4, 19.6], [22.8, 22], [18.6, 22.4], [14.6, 20.6], [11.4, 17], [9, 13]], 'W', 'K', .4), () => { p.line([[14.4, 20], [18.6, 21.6], [22.8, 21.2], [26, 18.8]], 'R', .8); p.line([[10.6, 12], [12.4, 15.4], [15.4, 18.4]], 'O', .5); });
    eye(p, 9, 9.7);
  }, .89, 3.5, .2);
  // the one that stands beside it, its wing folded, the tail low
  const hen = p => p.hand(1, () => {
    legs(p, [36, 39.6], 29.4); beak(p, 29.9, 12.2);
    p.inside(p.fill([[30.2, 11.6], [31.4, 9.6], [33.6, 9.3], [35.3, 11], [35.4, 13.6], [34.2, 16.2], [34.4, 19], [37.4, 21.6], [42, 23], [47.2, 25.2, 1], [45.2, 27.4], [40.4, 27.7], [35.4, 26.4], [31.6, 23.4], [29.9, 19.2], [30.2, 15]], 'W', 'K', .4), () => { p.line([[31.8, 18], [33, 22], [36.6, 24.9], [42, 26]], 'O', .5); });
    p.inside(p.fill([[34, 17, 1], [34.6, 14.6], [36.6, 13.4], [39, 16], [41.2, 19.4], [43.6, 23.4, 1], [39.4, 22.9], [35.8, 21]], 'C', 'K', .5), () => ribs(p, [35, 19.6], [41, 22.6], [36.8, 15], [41.4, 20.4], 4));
    eye(p, 32.4, 12);
  });
  // the one that sits on the cup
  const perched = p => p.hand(1, () => {
    legs(p, [28.4, 32], 70.8); beak(p, 18.2, 57.3);
    p.inside(p.fill([[19.8, 56.8], [21.2, 54.8], [23.6, 54.7], [25.2, 56.6], [25.2, 59.2], [23.9, 61.6], [24.4, 64], [27.6, 66], [32.6, 67], [38.8, 67.4, 1], [37.4, 69.7], [32, 70.2], [26.6, 69.7], [22.6, 67.6], [20.6, 64], [20.2, 60]], 'W', 'K', .4), () => { p.line([[21.8, 62.4], [23.4, 66], [27, 68], [32.4, 68.7]], 'O', .5); });
    p.inside(p.fill([[24.8, 63.6, 1], [26.4, 61.6], [29.4, 61.4], [32.6, 63], [36.8, 66.3, 1], [31.6, 66.4], [27.2, 65.6]], 'C', 'K', .5), () => ribs(p, [26, 64.8], [34, 66], [28, 61.6], [34.4, 64.6], 4));
    eye(p, 22.2, 57.2);
  });

  /* ---------- what grows between the vases */
  const birds = (p, F, s) => { p.hand(1, () => {
    // the long level leaf over the small flower
    twig(p, [[21.4, 13.6], [21.4, 16.4]], .7); { const P = p.fill([[8.9, 12.1, 1], [10.6, 10.5], [15, 10], [20.6, 10.5], [26.4, 10], [30.4, 10.6], [31.8, 12, 1], [30.1, 12.7, 1], [30.9, 14, 1], [27.4, 14.8], [21, 14.5], [14.8, 14.9], [11, 14.1]], 'G', 'K', .36); p.inside(P, () => { p.line([[10.6, 12.2], [20, 12.5], [29, 12.1]], 'H', .4); }); }
    // the stem between the two great birds, its shoulders where the twigs leave it
    // it is drawn once, with the first half, so that the small flowers of both sides lie over the ends of its branches
    if (p.here(0)[2] > 0) { p.fill([[0, 29.8], [1.5, 30.4], [1.6, 35.7, 1], [6, 33.3], [11.4, 29.7], [18, 24.8, 1], [18.8, 25.8, 1], [12, 31], [7.4, 34.8], [4, 38.4], [2, 41.4], [1.25, 44.4], [1.15, 52], [1.9, 54.4], [2.5, 57.4], [2.1, 60.6], [0, 62], ...[[2.1, 60.6], [2.5, 57.4], [1.9, 54.4], [1.15, 52], [1.25, 44.4], [2, 41.4], [4, 38.4], [7.4, 34.8], [12, 31], [18.8, 25.8, 1], [18, 24.8, 1], [11.4, 29.7], [6, 33.3], [1.6, 35.7, 1], [1.5, 30.4]].map(([x, y, c]) => [-x, y, c])], 'G', 'K', .36); }
    disc(p);
    // tendrils of madder over the blue flowers
    p.line([[3.6, 62.4], [7, 61.6], [10.6, 62.2], [14.2, 62], [15, 64.6], [13.9, 67.8]], 'R', .6); for (const [a, b] of [[[6, 61.8], [8, 63.6]], [[10, 62], [11.8, 60.2]], [[14.9, 64], [16.8, 65.4]], [[14.5, 66], [12.4, 65.2]]]) p.blade(a, b, 1, .2, 'R', 'D');
    // a bud that nods towards the bird, on a crooked twig
    twig(p, [[30, 42.4], [33, 41.6], [36.4, 42.2], [36.6, 45], [36.5, 48]], .6); leaf(p, [30.6, 42.2], [19, 39], 2.6, 1.1, 0); bud(p, 30, 43, 9.6, 5.6, -TAU / 4 - .04); leaf(p, [28, 45.2], [23.2, 48.4], 1.5, .4, 0); leaf(p, [29.4, 45], [28.6, 48.6], 1.3, .2, 0); leaf(p, [35.8, 41.8], [39.6, 40], 1.5, -.3, 0);
    // from the rose a stem runs down past a hanging bud to the crossing
    twig(p, [[42.6, 37], [43.4, 41], [43.4, 54], [41.6, 62.4]], .7); bud(p, 43.6, 54.4, 13, 5.8, .03, 2.4); leaf(p, [43, 54.6], [41.4, 58.6], 1.4, .3, 0);
    // the crossing: thin twigs, a broad leaf, two narrow ones; three square buds hang from it
    twig(p, [[34, 62.8], [38, 62.6], [41.2, 62.4], [47, 61.4], [52, 62.3], [56.5, 63.8]], .7); twig(p, [[41.2, 62.4], [40.4, 70], [39.6, 77], [37.6, 82]], .6); twig(p, [[41.8, 62.4], [43, 68], [42.8, 76], [39.2, 82.4]], .6);
    twig(p, [[39.8, 65], [36, 66.4], [32.4, 71]], .6); twig(p, [[44.4, 62], [47.4, 65.4], [49.4, 71]], .6);
    leaf(p, [40.6, 62.6], [33, 67.4], 3, .6); leaf(p, [47.4, 61.4], [49.4, 55.6], 2.6, -.3); leaf(p, [48, 61.8], [54, 66.8], 2.2, -.5, 0); leaf(p, [42.4, 66], [46, 69], 1.4, -.2, 0); leaf(p, [40, 73], [37.4, 75.4], 1.1, .2, 0); leaf(p, [27.6, 67.8], [27.3, 63.4], 1.9, .2, 0);
    if (p.here(0)[1] > -552) { square(p, 31.4, 73.8, 8.2, 8); square(p, 50, 74, 9.2, 8.2, -1); } square(p, 36.8, 84.4, 7.5, 7.6);
    leaf(p, [49.6, 78.6], [48.6, 84], 2, .3, 0); leaf(p, [28.6, 78.6], [25, 82.6], 1.8, .4, 0); leaf(p, [31, 78.8], [29.6, 82.6], 1.4, .2, 0);
    // below: a hanging bud, two level leaves on a thin stem, two berries
    twig(p, [[28.4, 80], [28, 86]], .6); bud(p, 28, 84.4, 12.4, 5.2, TAU / 2, 2); twig(p, [[28, 98], [25, 99.4], [24, 104], [24.4, 110], [26, 116.4]], .7);
    leaf(p, [22.4, 97.4], [34, 97.6], 2.6, -.5); leaf(p, [24, 101.8], [32, 102.4], 2.2, .7, 0); leaf(p, [24.2, 105], [22, 102], 1.1, .2, 0);
    twig(p, [[24.4, 107], [22, 108.6]], .5); p.egg(20.8, 109, 1.8, 1.9, 'R', 'K', .3); p.egg(20.5, 108.7, .7, .7, 'P'); twig(p, [[24.6, 109], [27, 109.6]], .5); p.fill([[26.8, 109.8], [28.6, 107.6], [31.4, 108], [32.8, 110.4], [31.2, 112.6], [28.2, 112.2]], 'R', 'K', .3); p.line([[28.4, 109.8], [30, 109.2], [31.2, 110.4]], 'P', .5);
    leaf(p, [25.4, 113.6], [30.6, 111.8], 1.8, .4, 0); tulip(p, 26.2, 116.6, TAU / 2 + .24, 1.03);
  });
    roseA(p, 41, 27.6, F, (p.R() - .5) * .16);
    bird(p, s);
    // the tulip at the tail of the bird
    p.hand(1, () => { twig(p, [[36.5, 48], [35, 50.4], [31.2, 53]], .6); leaf(p, [34.8, 50.4], [37.6, 53.6], 1.5, -.3, 0); tulip(p, 30.9, 53, TAU / 2 + .36, .93); });
  };

  // half of a vase with the ladder stem, birds on cups and roses
  const ladder = (p, F, s) => { p.hand(1, () => {
    // the bough round the great flower: a tall bud, leaves, a small bud at its end; a second bud towards the wing
    twig(p, [[16.4, 55], [19, 51], [22.4, 47.4], [25, 42.6], [27.6, 37.8], [31, 33.4], [36, 30.9], [42, 30], [48, 29.8], [56.5, 29.6]], .7);
    twig(p, [[24.4, 33], [24.6, 37], [25.8, 41]], .7); bud(p, 24.5, 33.8, 10.4, 6.4, .02, .9); leaf(p, [24.6, 36.6], [21.6, 33.8], 1.4, .2, 0); leaf(p, [25, 37], [28.2, 34.6], 1.4, -.2, 0);
    twig(p, [[43, 30], [43.4, 31.4]], .6); bud(p, 43.4, 31.4, 8.4, 5.6, 2.05, .8); leaf(p, [37.4, 43], [33.4, 33.8], 5, -.5); leaf(p, [42, 41], [40.2, 31.9], 4.8, .4); leaf(p, [32.6, 32.2], [30.2, 28.4], 1.5, .3, 0); leaf(p, [50, 29.8], [53.6, 34], 2.2, -.4, 0);
    twig(p, [[22.4, 47.4], [23.4, 47.6]], .6); bud(p, 22.8, 47.6, 7.6, 5.4, TAU / 4 + .05, .8); leaf(p, [22, 46.6], [28.6, 43.4], 1.8, .7, 0); leaf(p, [20, 50.2], [25, 52.4], 1.6, -.4, 0);
    // the stem with its shoulders
    // a thin stem; close under the fruit a small crown of pointed leaves
    p.fill(sym([[0, 31.2], [1.2, 31.8], [1.25, 40], [1.2, 56], [1.6, 59.6], [2.4, 62], [0, 62.4]]), 'G', 'K', .36);
    for (const c of ['K', 0]) for (const [x, y, w, b, y0] of [[5, 38.9, 2.3, .5, 42.8], [4.7, 33.8, 2.5, .5, 41.2]]) p.both(() => p.blade([0, y0], [x, y], w, -b, 'G', c));
    // the leaf over the wing; the wing: a slender bar of madder in a dark edge, under it a small pale wing with dark ribs in a dark feather
    leaf(p, [10.9, 31.4], [10.2, 23.4], 3.3, -.3);
    p.fill([[18, 30.2, 1], [18.9, 34], [18.9, 39.6], [20, 44], [18.4, 48.6], [16, 53.4], [14.2, 49.2], [12, 45.4], [10.6, 42], [9.6, 38.4, 1], [13, 34.4]], 'G', 'K', .3);
    p.inside(p.fill([[10.7, 38.4, 1], [13.8, 35], [17, 32.6, 1], [17.5, 37], [17.3, 41.6], [16.7, 45, 1], [15.4, 43.4], [14.2, 44.8, 1], [13, 42.4], [11.8, 42.4, 1]], '#B9B899', 'K', .3), () => { for (const q of [[[12.6, 38.4], [12.9, 42.6]], [[14.4, 37.4], [14.6, 44.4]], [[16.1, 36.2], [16.2, 44]]]) p.line(q, 'K', .6); });
    p.inside(p.fill([[5.9, 39.3, 1], [7, 37], [10.6, 33.7], [14.6, 30.6], [17.8, 29.4, 1], [16.3, 31.7], [12.4, 35], [8.6, 38.2]], 'R', 'K', .6), () => p.line([[7.8, 37.3], [11.6, 34], [15.6, 30.9]], 'S', .5));
    twig(p, [[16, 52], [14.6, 57], [14.8, 62.6]], .8); twig(p, [[17.2, 52], [16.6, 58], [15.6, 63]], .6); leaf(p, [14.8, 60], [15, 68.6], 3.2, .3); leaf(p, [16, 57.6], [18.4, 62.6], 1.6, -.3, 0);
    // a small tapering leaf and the small rose at its foot
    // an upright narrow leaf stands on a small bud of madder that sits in two leaves
    leaf(p, [8.3, 55.2], [4.9, 42.8], 3.4, -.5);
    for (const [a, b, c] of [[[8.9, 61.6], [4.6, 59.2], .7], [[8.9, 61.6], [12.9, 58.6], -.7]]) p.blade(a, b, 2, c, 'G', 'K');
    p.inside(p.fill([[8.3, 53.5, 1], [10.1, 54.6], [11.1, 56.8], [10.4, 59.2], [8.8, 60.6], [7.1, 59.4], [6.1, 57.2], [6.7, 54.8]], 'R', 'K', .32), () => { p.fill([[8.3, 54], [9.6, 56.2], [8.8, 59.6], [7.6, 56.4]], 'S', 'D', .2); });
    // what hangs from the great flower: two leaves, a bud, three threads
    twig(p, [[40, 66.2], [46, 65.2], [52, 64.6], [56.5, 63.8]], .7); twig(p, [[46.2, 64.6], [46.4, 74]], 1); leaf(p, [46.4, 69.8], [41.4, 67.2], 2.4, -.4, 0); leaf(p, [46.6, 69.8], [51.8, 67.2], 2.4, .4, 0); for (const a of [-2, 0, 2]) twig(p, [[46.5, 81.4], [46.5 + a * .9, 83.4], [46.5 + a, 86.8]], .45);
    bud(p, 46.5, 73.4, 8.6, 5.8, TAU / 2);
    // under the cup: a level pair of leaves with its tips turned up, a berry, a small bud, a leaf
    leaf(p, [32, 98], [39.8, 94.8], 2.6, 1); leaf(p, [32, 98], [24, 97.6], 2.6, -.7); leaf(p, [26.6, 97], [26, 93.4], 1.5, .2, 0); twig(p, [[32, 98], [33, 101.4]], .6);
    p.egg(33.6, 103.8, 1.8, 1.8, 'R', 'K', .45); p.egg(33.3, 103.5, .8, .8, 'P'); twig(p, [[28, 98], [26.4, 103], [27, 108], [29.4, 113]], .6); bud(p, 26, 102.4, 5, 2.8, 3.5); leaf(p, [28.6, 107.4], [35, 113], 3, -.8); leaf(p, [28.8, 112], [27.6, 116], 1.5, .2, 0);
  });
    { const r = p.R(); wild(p, 44, 51.4, (r - .5) * .2, r * 64 % 1 < .5 ? 1 : -1); } flying(p); hen(p); cone(p); perched(p);
    roseB(p, 22.9, 123.2, F, (p.R() - .5) * .1);
  };
  // the bough beside the lotus: one dark, drooping branch, its broad leaves grown together in three steps as in a twig of fir; the lowest is long and turns its point in to the foot of the lotus
  const bough = (p, x, y, f) => { p.at(x, y, f); p.hand(1, () => {
    // one closed shape: a domed top whose shoulders droop to points; grown together with it a second tier of two leaves, two short fingers on the side of the
    // lotus; on a thin piece one long narrow leaf that bends in to the neck of the fruit
    p.fill([[14.4, 111.5], [18, 112.5], [21.4, 114.6], [25, 118.4, 1], [21.6, 117.5], [17.6, 117.7, 1], [20, 119.6], [22.2, 122.4], [24.4, 127, 1], [20.8, 124.6], [17.4, 123.5], [15.7, 123.7, 1],
      [16.5, 125.9], [15.9, 128.5], [13.6, 130.3], [9.4, 131.7, 1], [11.5, 129.6], [12.9, 127.6], [14, 123.9, 1], [11.6, 124.4], [7.9, 126.2, 1], [9.4, 123.9], [11.6, 122.3, 1], [7.3, 122.6, 1], [9.8, 120.6], [12.2, 118.2, 1], [9.6, 118.6], [6.7, 120.6, 1], [8.2, 117.2], [10, 114.4], [11.9, 112.4]], 'G', 'K', .36);
  }); };
  // the three buds over the lotus; two thin stems, a knot with a leaf; from it a leaf bends down towards the rose, the bough goes to the great flower
  const buds = p => p.hand(1, () => {
    for (const q of [[[-1.2, 17], [-1, 20], [.6, 24]], [[1.2, 17], [1.6, 20], [.8, 24]], [[-6.4, 17.4], [-3, 20.4], [.4, 24.4]], [[6.6, 17], [4.6, 20.6], [.8, 24.4]]]) twig(p, q, .6);
    bud(p, 0, 17.6, 8.6, 5, 0, .8); bud(p, -4.8, 16.8, 8, 5.8, -1.05, .6); bud(p, 5, 16.6, 8, 5.8, 1.05, .6);
    leaf(p, [.6, 22.6], [-.8, 31], 4.6, .4);
  });
  const bend = p => p.hand(1, () => { twig(p, [[0, 29.6], [-3, 29.6]], .8); p.blade([-.6, 29], [-7.6, 40], 3.6, 2.4, 'G', 'K'); });
  /* the lotus: a pale heart woven over with slanting stitches of madder, a zone of madder petals at its foot, pointed sepals round it, green and red by
     turns with their tips bent out, a leaf of madder at the crown; it stands in a funnel of blue on a small pot with two dark handles */
  const lotus = (p, s) => { buds(p); p.hand(1, () => {
    p.fill(sym([[0, 94], [5.6, 94.6], [10, 99], [11.8, 105], [11, 111], [6, 114], [0, 114]]), 'G', 'K', .3);
    p.both(() => {
      // sepals like small flames, green and madder by turns, each of one dye in a thin dark edge, the tips curled outwards
      const sepal = (c, q) => { p.fill(q, c, 'K', .4); };
      sepal('G', [[.8, 99, 1], [1.6, 93], [3.4, 89.2], [6, 87.1], [9, 87], [11.2, 89.3, 1], [9, 89.5], [8.5, 92], [8.6, 96], [7.6, 101]]);
      sepal('G', [[8.6, 108, 1], [9.2, 102.8], [11.3, 99.6], [14, 98], [16.4, 98.1], [18.2, 100.5, 1], [16, 100.9], [15, 103], [14.3, 106], [11.6, 109]]);
      sepal('R', [[7.2, 102.6, 1], [7.6, 97.6], [8.8, 94.1], [10.7, 92], [13, 91.5], [14.9, 93.5, 1], [12.8, 93.8], [11.7, 96.2], [11, 99.6], [9.4, 103.4]]);
      sepal('R', [[8.4, 113.2, 1], [9.2, 109.8], [11.2, 107], [13.8, 105.5], [16.2, 105.2], [18, 107.2, 1], [15.8, 107.7], [14.4, 109.6], [12.6, 112], [10.2, 113.8]]);
    });
    p.inside(p.fill(sym([[0, 84.6, 1], [1.4, 87], [2.4, 90], [2.1, 93.2], [1.5, 96.4], [0, 97.6]]), 'R', 'K', .45), () => { p.line([[0, 87.4], [0, 92.4]], 'L', .5); p.line([[-2.6, 93.2], [0, 94.2], [2.6, 93.2]], 'K', .5); });
    const H = sym([[0, 96.4], [4, 97.2], [7.4, 99.6], [9.6, 103], [10.1, 107], [8.8, 110.4], [6, 112.4], [2.4, 113], [0, 114.4, 1]]);
    p.inside(p.fill(H, '#CBA88C', 'D', .42), () => {
      // stitches, row by row, slanting down to the axis
      for (let k = 0; k < 13; k++) for (let i = 0; i < 9; i++) for (const e of [-1, 1]) { const x = .75 + i * 1.3, y = 97.4 + k * 1.95 - i * .98 + (i % 2 ? 0 : 0); if (y < 95 || y > 108.6 - abs(x) * .12) continue; p.line([[e * (x + .44), y - .42], [e * (x - .44), y + .42]], 'R', .62); }
      const Q = p.fill(sym([[0, 105.4], [3.6, 106], [7, 107.6], [10.6, 109.4], [9, 115], [0, 116]]), 'S', 'D', .3);
      p.inside(Q, () => { for (const a of [-7.4, -4.9, -2.5, 0, 2.5, 4.9, 7.4]) p.fill([[a * .96, 107.3 + abs(a) * .24], [a * 1.06 + .8, 109 + abs(a) * .16], [a * .9, 112], [a * 1.06 - .8, 109 + abs(a) * .16]], a ? 'P' : 'i', 'D', .2); });
    });
    // the funnel
    p.inside(p.fill(sym([[0, 113.6, 1], [2.6, 112.4], [6.6, 112], [10.4, 113.4, 1], [8.8, 115], [6.4, 116.4], [4.6, 118.8], [2.8, 120.6], [2.1, 122.4], [2.3, 125.6], [0, 125.8]]), 'N', 'K', .36), () => { p.line([[-8, 113.9], [-4.6, 114.6], [-2.6, 117.6], [-1, 120.6], [-.8, 124.6]], 'B', .8); p.line([[8, 113.9], [4.6, 114.6], [2.6, 117.6], [1, 120.6], [.8, 124.6]], 'B', .8); }); p.fill(sym([[0, 112, 1], [1.1, 113.6], [0, 116.2, 1]]), 'P', 'D', .2);
    // its foot, and the pot
    p.fill(sym([[0, 125.4], [1.6, 125.5, 1], [2.4, 126.9], [3.8, 128.4, 1], [0, 128.5]]), 'R', 'K', .42); p.line([[-4.4, 129.5], [0, 129.7], [4.4, 129.5]], 'K', 1.5); p.line([[-4, 129.5], [0, 129.7], [4, 129.5]], 'C', .75);
    for (const e of [-1, 1]) p.fill([[e * 3, 130.2, 1], [e * 5.2, 130.8], [e * 6.4, 133], [e * 6.4, 135.4], [e * 5.2, 138, 1], [e * 5.6, 135], [e * 5, 132.4]], 'K');
    p.inside(p.fill(sym([[0, 130.5], [3.2, 130.7], [5, 132.4], [5.5, 134.6], [4.7, 136.8], [3.4, 138.2, 1], [0, 138.2]]), '#CBA88C', 'K', .36), () => { for (const y of [131.6, 133.8, 136]) p.line([[-5.6, y - .7], [-2.8, y + .9, 1], [0, y - .7, 1], [2.8, y + .9, 1], [5.6, y - .7]], 'R', .85); });
  }); };
  const field = p => {
    const R = rng(8), P = 113, Q = 125.86, low = []; for (let r = -1; r < 8; r++) for (let c = -4; c <= 4; c++) { const x = c * P - (r & 1 ? 0 : P / 2); if (abs(x) <= X + 60) for (const f of [1, -1]) bough(p, x + P / 2, round(-552 + Q * r), f); }
    // rose in two pots: one bluish, one like brick; F: light, middle, dark
    const pots = [['P', 'p', 'q'], ['R', 'r', 'd'], ['R', '#8F382E', 'd']], y = r => round(-552 + Q * r);
    const some = [[1, 1, 0, 1], [0, 0, 0, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 0, 1, 1], [0, 1, 0, 2], [1, 0, 0, 2], [0, 1, 0, 0]];      // finials, pomegranates, roses, cups, row by row
    const turn = { 0: 94, 1: 95, 2: 99, 3: 94, 4: 93, 6: 95 };                   // rows in which another madder begins at this height of the pomegranates
    for (let r = -1; r < 8; r++) for (let c = -4; c <= 4; c++) {
      // the foot of a row runs over the top of the next one
      const odd = r & 1, x = c * P - (odd ? 0 : P / 2), kind = (c + (odd ? 1 : 0)) & 1, s = r * 40 + c + 300, F = i => pots[some[max(0, r)][i]];
      if (abs(x) > X + 60) continue;
      const m = R() < .5 ? 1 : 0;
      
      p.at(x, y(r)); finial(p, F(0), s, kind);
      p.at(x - P / 2, y(r)); lotus(p, s);
      for (const f of [1, -1]) { p.at(x, y(r), f); (kind ? ladder : birds)(p, F(kind ? 3 : 2), s * 2 + f + m); p.at(x + f * P / 2, y(r), f); low.push([x + f * P / 2, y(r), f, s]); if (!kind) bend(p, s); }
      p.at(x, y(r)); head(p, s, kind, !r); pomes(p, F(1), s, ...(turn[r] ? [pots[F(1) == pots[2] ? 1 : 2], turn[r]] : [F(1), 200]), !r); vase(p, s);
    }
  };
  const SIDE = { cord: 5, l0: 2, g0: 3, b0: 13, l1: 1, g1: 3, w0: 1, u0: 1, s0: 5, main: 24, s1: 5, u1: 1, w1: 1, g2: 3, b1: 14, l2: 1, g3: 3 }, HEAD = { ...SIDE, cord: 4, l0: 1, b0: 11, b1: 13, u0: 1, s0: 5, u1: 1, s1: 5 }, FOOT = { ...SIDE, cord: 4, l0: 1, g0: 4, b0: 16, g3: 4, u0: 1, s0: 6, u1: 1, s1: 6, b1: 15 };      // the foot is the broadest
  const deep = o => Object.values(o).reduce((a, b) => a + b);
  const border = () => {
    const R = rng(12), p = pen();
    // where each stripe begins and ends, from outside: long sides, head, foot
    const from = {}; { let a = 0, b = 0, c = 0; for (const k in SIDE) from[k] = [a, a += SIDE[k], b, b += HEAD[k], c, c += FOOT[k]]; }
    // of a stripe on side s: its breadth, its outer line, and from where to where it runs along the side
    const span = (k, s) => { const [a, a1, b, b1, c, c1] = from[k]; return s % 2 ? [a1 - a, X - a, ...(s == 1 ? [b1 - Y, Y - c1] : [c1 - Y, Y - b1])] : s ? [b1 - b, Y - b, a - X, X - a] : [c1 - c, Y - c, a - X, X - a]; };
    const run = (t0, t1, v) => { const n = max(1, ceil((t1 - t0) / 5)); return Array.from({ length: n + 1 }, (_, i) => [t0 + (t1 - t0) * i / n, v]); };
    // a level band from depth a to depth b of a stripe
    const band = (k, c, a = 0, b = 0) => { for (let s = 0; s < 4; s++) { const [D, e, t0, t1] = span(k, s); p.at(0, 0, 1, s); const o = e + .5 - a, i = e + .5 - D + b, q = [...run(t0 - .5, t1 + .5, o), ...run(t0 - .5, t1 + .5, i).reverse()], col = typeof c == 'function' ? c(s) : c; q[0][2] = q[q.length / 2 - 1][2] = q[q.length / 2][2] = q[q.length - 1][2] = 1; p.fill(q, col); } };
    band('l0', 'k');
    for (const [k, z0] of [['g0', 0], ['g1', 1], ['g2', 2], ['g3', 4]]) {
      band(k, 'k');
      for (let s = 0; s < 4; s++) { const [D, e, t0, t1] = span(k, s), n = round((t1 - t0) / 3.7), z = (t1 - t0 + 1) / n; p.at(0, 0, 1, s); const dye = s == 2 ? '#8A4334' : s ? '#A04C3D' : '#934639'; for (let i = 0; i < n; i++) { const t = t0 - .5 + (i + .5) * z, w = z * .335, o = e + .4, u = e + .6 - D, r = .45; p.fill([[t - w + r, o], [t + w - r, o], [t + w, o - r], [t + w, u + r], [t + w - r, u], [t - w + r, u], [t - w, u + r], [t - w, o - r]], dye); R(); } }
      for (let s = 0; s < 4; s++) { const [D, e, t0, t1] = span(k, s); p.at(0, 0, 1, s); for (const v of [e + .4, e + .6 - D]) p.line(run(t0 - .5, t1 + .5, v), 'k', .3); }
    }
    band('l1', 'k'); band('l2', 'k'); band('w0', s => s == 2 ? 'c' : 'e'); band('w1', s => s == 2 ? 'c' : 'e');
    /* the blue line with its teeth, slim and slanting; a red hook lies along each */
    for (const [u, k, r] of [['u0', 's0', 0], ['u1', 's1', 1]]) {
      const blue = s => s == 0 ? '#30476C' : s == 2 ? '#263E64' : '#2B456C';
      band(k, 'i'); band(u, blue);
      for (let s = 0; s < 4; s++) {
        const [D, e, t0, t1] = span(k, s), base = r ? e + .5 - D : e + .5, h = r ? 1 : -1, deep = D - 1.2;
        p.at(0, 0, 1, s);
        const n = round((t1 - t0) / 6), z = (t1 - t0 + 1) / n, kk = deep / 5;
        const A0 = t0 - .5, B0 = t1 + .5;
        /* a stripe like a barber's pole: a blue hook grows from the blue edge, a red one of the same weight lies along it and bends over its point; a thin
           line of ivory, then the next pair. Where the slant turns, both directions meet in a closed V */
        const pair = (t, d, own) => { const P = ([y, q, c]) => [t - d * y, base + h * (q > 1 ? 1 + (q - 1) * kk : q), c], A = s == 2 ? '#7C2C26' : '#8A342B';
          p.fill([[.9, .8, 1], [2.5, .8, 1], [3.6, 2], [4.6, 3.3], [5.1, 4.6], [4.4, 5.2], [3.2, 4.9], [2.7, 3.9], [1.9, 2.5]].map(P), A);
          if (own) p.fill([[.3, .8, 1], [1.3, 2], [2.3, 3.2], [2.5, 4.1], [1.6, 4.2], [.2, 3.1], [-1.2, 1.9], [-2.4, .8, 1]].map(P), blue(s)); };
        const half = (a, b, d) => { const e1 = base - h * .2, e2 = base + h * (D + .1), P = new Path2D(); [[a, e1], [b, e1], [b, e2], [a, e2]].forEach(([u, v], i) => { const [x, y] = p.where(u, v); i ? P.lineTo(x, y) : P.moveTo(x, y); }); P.closePath(); p.inside(P, () => { for (let i = -2; i < n + 2; i++) { const t = t0 - .5 + (i + .5) * z; if (t > a - 9 && t < b + 9) pair(t, d, (a == A0 || t > a) && (b == B0 || t < b)); } p.fill([[a, base - h * .2, 1], [b, base - h * .2, 1], [b, base + h * 1.1, 1], [a, base + h * 1.1, 1]], blue(s)); }); };
        if (s % 2) half(A0, B0, s == 1 ? 1 : -1);
        else { const g = (s == 2) == !r ? 1 : -1, turn = A0 + round(((s ? -4 : 0) - A0) / z) * z; if (s && r) half(A0, B0, g); else { half(A0, turn + .04, g); half(turn - .04, B0, -g); } }
      }
    }
    /* the white stripes: dark drops with a small window, a stem on both sides, a free dark star beside the inner one */
    const ring = [[0, 1.5], [2.6, 1.5], [3.2, 2.4], [4.4, 3.4], [6.1, 3.75], [7.8, 3.4], [9, 2.5], [10, 1.4], [11.6, 1], [12.6, .6], [14, .5]], drop = [[0, 1.8], [1.4, 1.4], [3, 1.5], [4, 2.5], [5.4, 3.5], [6.9, 3.85], [8.4, 3.6], [10.2, 2.7], [11.6, 1.4], [13.2, .7], [14, .5]];
    const beads = (k, long0, foot, head) => {
      band(k, 'i');
      for (let s = 0; s < 4; s++) {
        const long = s % 2, [D, e, t0, t1] = span(k, s), n = round((t1 - t0) / (long ? long0 : s ? head : foot)), l = (t1 - t0) / 2, z = 14 / D, back = k == 'b1' && !s, L = s ? ring : drop, mid = s ? 6.1 : 6.9;
        for (let i = 0; i < n; i++) {
          const navy = k == 'b1' && s == 2 && i > 3 && i % 3 < 2, x = t0 + (i + .5) * 2 * l / n + (R() - .5) * .6, c0 = R(), K = navy ? 'X' : s == 2 ? c0 < .5 ? 'x' : 'k' : c0 < .2 ? 'E' : 'k', M = navy ? 'n' : s == 2 ? c0 < .5 ? 'A' : '#6E2C25' : s ? c0 < .75 ? '#7C3028' : '#6E2C25' : '#6A2E25';
          const V = v => back ? e + .5 - D + v / z : e + .5 - v / z; p.at(x, 0, 1, s);
          p.fill([...L.map(([v, h], i) => [h > 2.9 ? h - .55 : h, V(v), i == 0 || i == L.length - 1 ? 1 : 0]), ...[...L].reverse().map(([v, h], i) => [-(h > 2.9 ? h - .55 : h), V(v), i == 0 || i == L.length - 1 ? 1 : 0])], K);
          // the head is a small rosette: a cream eye in a ring of six beads, in a dark outline of soft lobes
          for (let j = 0; j < 6; j++) { const a = (j + .5) * TAU / 6; p.egg(cos(a) * 2.45, V(mid) + sin(a) * 2.5 / z, 1.5, 1.5 / z, K); }
          for (let j = 0; j < 6; j++) { const a = (j + .5) * TAU / 6; p.egg(cos(a) * 2.3, V(mid) + sin(a) * 2.4 / z, .88, .9 / z, M); }
          p.egg(0, V(mid), 1.15, 1.35 / z, 'i', K, .22);
          if (i == n - 1) continue; p.at(x + l / n, 0, 1, s); const y = V(12.2 - (back ? 0 : .4)); for (let j = 0; j < 5; j++) { const a = j * TAU / 5; p.egg(sin(a) * 1.12, y - (s ? 1 : -1) * cos(a) * 1.12, .74, .74, K); } p.egg(0, y, .72, .72, s == 2 ? 'D' : '#7C3028');
        }
      }
    };
    beads('b0', 8.6, 9.4, 9); beads('b1', 8.6, 9.3, 8.9);

    /* the main stripe: a palmette like a face, a dark tree, flowers in madder, flowers in blue, a fringed square with a rose eye */
    let end = 0;
    // eight petals, each by itself, round a small heart
    const flower = (x, y, c, m) => p.hand(1, () => { const a = c == 'u' ? end == 2 ? 'U' : end ? 'V' : 'u' : end ? '#8C382D' : 'r'; for (let i = 0; i < 8; i++) p.hand(1, () => { p.fill([[0, -1.75], [-.85, -2.5], [-1.16, -3.6], [-.75, -4.55], [0, -4.8], [.75, -4.55], [1.16, -3.6], [.85, -2.5]], DYE[a] || a); }, 1, 0, 0, (i + .5) * TAU / 8); p.egg(0, 0, 1.4, 1.4, DYE[m]); p.egg(0, 0, .45, .45, DYE.e); }, 1, x, y);
    /* a small round face, nearly as wide as high, with a short chin that steps in and sinks into the collar; two large dark eyes close together. The arch
       over it is made of separate beads of madder on dark wool, over it a comb */
    const face = () => p.hand(1, () => {
      const B = end ? '#7C2F26' : 'R', F = end == 1 ? '#98A695' : '#A9A88C';
      for (let i = -3; i <= 3; i++) p.line([[i * 1.85, -9.6 + abs(i) * .5], [i * 1.85, -15.7]], i % 2 ? B : 'G', i % 2 ? .95 : .7);
      p.inside(p.fill([[-8.8, 8.3, 1], [-8.8, -2.4], [-7.9, -6], [-5.4, -9.2], [-2.6, -10.9], [0, -11.1], [2.6, -10.9], [5.4, -9.2], [7.9, -6], [8.8, -2.4], [8.8, 8.3, 1]], '#4B1D17', 'K', .5), () => {
        p.fill([[-9, 5.3, 1], [9, 5.3, 1], [9, 8.6, 1], [-9, 8.6, 1]], 'K');
        for (const e of [-1, 1]) {
          for (const [x, y, a, b] of [[1.85, -8.5, 1.72, 1.95], [5.35, -6.3, 1.8, 1.8], [6.75, -2.75, 1.8, 1.5], [6.8, .45, 1.8, 1.5], [6.75, 3.6, 1.8, 1.5]]) p.egg(e * x, y, a, b, end ? '#8A382D' : '#95402F');
          p.fill([[e * 3, 5.9, 1], [e * 8, 5.9, 1], [e * 8, 7.7, 1], [e * 3.4, 7.7, 1]], F);
        }
      });
      // broad above, with two large dark eyes, drawn in to a short narrow chin
      p.fill(sym([[0, -5.2], [2.1, -4.8], [3.7, -3.4], [4.2, -1.4], [3.9, .7], [3.1, 2.3], [2.1, 3.5], [1.2, 4.6], [0, 5]]), end == 1 ? '#A9B3A0' : '#BDB997', B, .55);
      for (const e of [-1, 1]) p.fill([[e * .55, -.3], [e * 1.1, -1.55], [e * 2.3, -1.75], [e * 3.2, -.75], [e * 2.5, .35], [e * 1.2, .45]], 'K');
      p.fill([[-2.2, 6.3], [-1.2, 6.1], [0, 6.3], [1.2, 6.1], [2.2, 6.3], [2.4, 8.2, 1], [-2.4, 8.2, 1]], 'G');
      for (const e of [-1, 1]) for (let i = 0; i < 7; i++) p.line([[e * 9.7, -5.6 + i * 2.1], [e * 10.7, -5.6 + i * 2.1]], i % 2 ? 'G' : B, .7);
    });
    const tree = (s, tall) => p.hand(1, () => {
      const G = end == 2 ? '#35372F' : 'G', o = p.R() < .5 ? 1 : -1;
      for (const e of [-1, 1]) { const y = 12.8; p.fill([[e * 8, y - 2.5, 1], [e * 9.1, y - .8], [e * 10, y, 1], [e * 9.1, y + .8], [e * 8, y + 2.5, 1], [e * 6.9, y + .8], [e * 6, y, 1], [e * 6.9, y - .8]], 'N', 'R', .5); p.fill([[e * .6, 15], [e * 2, 13.8], [e * 3.9, 14.2], [e * 4.9, 15.6], [e * 4, 17, 1], [e * 2.3, 16.7]], 'R', 'D', .25); p.line([[e * 6.6, 18.4], [e * 8.2, 17.7]], 'K', .7); }
      p.inside(p.fill(sym([[0, 8.6], [2, 8.8], [4.3, 10.2], [4, 11.8], [1.9, 13], [1.2, 15], [1.4, 17.4], [0, 17.6]]), G, 'K', .3), () => { for (const e of [-1, 1]) p.fill([[e * 1.3, 9.3], [e * 3.2, 9.9], [e * 3.6, 11], [e * 2.4, 11.6], [e * 1.8, 10.6]], 'R'); });
      // the fir: three tiers with long pointed side lobes and deep waists, the lowest narrower, on a short stem
      p.fill(sym([[0, 15.8], [2, 16.4], [3.6, 17.9], [6.4, 20.9, 1], [5, 20.7], [3, 21.1, 1], [4.2, 22.2], [6.3, 24.8, 1], [4.8, 24.5], [2.7, 24.8, 1], [3.6, 25.7], [5.1, 27.8, 1], [3.2, 27.5], [.85, 27.7, 1], [.8, 29.4, 1], [0, 29.4]]), G, 'K', .3);
    });
    const comb = (s, two) => p.hand(1, () => {
      const L = two ? 8.8 : end ? 4.2 : 4.9, B = end ? '#7C2F26' : 'R', w = two || end ? 5 : 5.6;
      for (const e of [-1, 1]) { for (let i = -3; i <= 3; i++) p.line([[i * 1.45, e * (L - 1)], [i * 1.55, e * (L + 1.8)]], i % 2 ? B : 'K', .52); const n = two ? 5 : 3; for (let i = -n; i <= n; i++) p.line([[e * (w - .8), i * 1.45], [e * (w + 2.5), i * 1.5]], i % 2 ? B : 'K', .52); }
      p.fill([[-w + .9, -L + .5], [0, -L - .2], [w - .9, -L + .5], [w + .1, 0], [w - .9, L - .5], [0, L + .2], [-w + .9, L - .5], [-w - .1, 0]], 'G', 'K', .35);
      for (const y of two ? [-4.2, 4.2] : [.3]) {  p.fill(Array.from({ length: 12 }, (_, i) => { const a = i * TAU / 12, k = i % 2 ? 3.15 : 3.6; return [sin(a) * k, y - cos(a) * k]; }), B, 'D', .25); p.egg(0, y, 2.3, 2.35, 'L'); p.egg(0, y, .6, .6, 'D'); }
    });
    const half = (e, a, b, h) => { const n = (a + b) / 2, r = (b - a) / 2, k = 12.1; p.hand(1, () => {
      const o = z => [[e * k, n - r * z, 1], [e * (k - h * .62 * z), n - r * .8 * z], [e * (k - h * z), n - r * .3 * z], [e * (k - h * z), n + r * .3 * z], [e * (k - h * .62 * z), n + r * .8 * z], [e * k, n + r * z, 1]];
      const P = p.fill(o(1), end ? '#85352A' : 'R', 'K', .5); p.inside(P, () => { p.fill(o(.62), 'S'); });
      for (const v of [-1, 1]) p.blade([e * (k - .6), n + v * r * .96], [e * (k - h * .9), n + v * (r + 1.8)], 1.1, e * v * .3, 'G', 'K');
    }); };
    // beside the fringed square a small bough climbs along the edge, with leaves and berries by turns
    const zig = (e, a, n, w = 5) => p.hand(1, () => { p.line([[e * 11.2, a - .6], [e * 10.7, a + n * w / 2], [e * 11.2, a + n * w + .4]], 'K', .7); for (let i = 0; i < n; i++) { const y = a + (i + .5) * w; p.blade([e * 10.9, y + 1.4], [e * 7.9, y - 1.6], 1.7, e * .5, 'G', 'K'); p.egg(e * 9.2, y + 2, .85, .85, end ? '#7C2F26' : 'R', 'K', .25); } });
    band('main', 'i');
    const place = (s, mid, dir, v0, v1, fn) => {
      const [D, o, l0, l1] = span('main', s == 3 ? 1 : s), c = o - (D - 1) / 2; frame = (u, v) => { const t = mid + dir * v, e = c + u; return s == 0 ? [t, e] : s == 1 ? [-e, t] : s == 2 ? [t, -e] : [e, t]; };
      const a = dir > 0 ? max(v0 - .5, l0 - .5 - mid) : max(v0 - .5, mid - l1 - .5), b = dir > 0 ? min(v1 + .5, l1 + .5 - mid) : min(v1 + .5, mid - l0 + .5); p.at(0, 0);
      if (b > a) { const side = u => Array.from({ length: 13 }, (_, i) => p.where(u, a + (b - a) * i / 12)), q = [...side(-12.6), ...side(12.6).reverse()], P = new Path2D(); q.forEach(([x, y], i) => i ? P.lineTo(x, y) : P.moveTo(x, y)); P.closePath(); p.inside(P, fn); } frame = null;
    };
    const set = (per, tall) => (side, mid, dir, v0 = -16.1, v1 = per - 16.1) => place(side, mid, dir, v0, v1, () => {
      const s = floor(R() * 99), J = [1, 2, 3].map(() => R() * 2 - 1), z = per / 82.7, y = v => 8 + (v - 8) * z; p.at(0, 0);
      p.at(0, 0); for (const e of [-1, 1]) { p.line([[e * 11.4, -34], [e * 11.4, -12], [e * 11.4, 0], [e * 11.4, y(20)]], 'k', .8); for (let v = -33; v < y(19); v += 2.6) p.line([[e * 11.4, v], [e * 12.4, v]], 'k', .7); }
      face(); tree(s, tall); for (const e of [-1, 1]) half(e, y(20), y(tall ? 32 : 30), tall ? 4.4 : 3.2);
      flower(.4, y(34.4) + J[0] * .3, 'B', 'U');
      p.hand(1, () => { const B = end ? '#7C2F26' : 'R', m = y(35.4);
        for (let i = 0; i < 6; i++) p.hand(1, () => p.fill([[0, -1.3], [-1, -2], [-1.15, -2.9], [-.5, -3.6], [.5, -3.6], [1.15, -2.9], [1, -2]], i % 2 ? 'M' : B), 1, -8.2, m, i * TAU / 6); p.egg(-8.2, m, 1, 1, 'i', 'K', .4);
        p.blade([7, m - 6.4], [10.4, m - 3.6], 1.3, .2, 'G', 'K'); p.fill([[5.8, m - 2.8, 1], [11, m - 2.8, 1], [10.6, m], [11, m + 2.8, 1], [5.8, m + 2.8, 1], [6.2, m]], 'G', 'K', .3); p.fill([[6.9, m - 2, 1], [9.9, m - 2, 1], [9.4, m - .4, 1], [7.4, m - .4, 1]], B); p.fill([[6.9, m + .1, 1], [9.9, m + .1, 1], [10.1, m + 2.1, 1], [6.7, m + 2.1, 1]], DYE.i); for (const [a, b] of [[-.7, 0], [.7, 0], [0, -.65], [0, .65]]) p.egg(8.4 + a, m + 1.1 + b, .46, .46, 'K'); });
      const k = y(44) + J[1] * .4; flower(-4.95, k, 'u', 'r'); flower(4.95, k + J[2] * .2, 'u', 'r');
      if (v1 < 55) return;
      const f = R() < .5 ? 1 : -1; half(-f, y(47.6), y(55.4), 3); zig(-f, y(tall ? 56.4 : 55.2), 2, tall ? 4.4 : 4); half(f, y(50), y(54.8), 2.2); zig(f, y(tall ? 56 : 55.2), 2, tall ? 4.4 : 4);
      p.at(0, per - (tall ? 26.4 : 24.2)); comb(s); p.at(0, 0);
      const v = per - (tall ? 18.3 : 18.2); p.hand(1, () => { for (const u of [-6.4, 0, 6.4]) { p.blade([u - 1.4, v + 1.6], [u + 1.8, v - 1], 1.8, .4, u ? 'N' : 'K'); p.line([[u - 1.6, v], [u, v + .9]], u ? 'N' : 'K', .5); } });
    });
    end = 2; const foot = set(78.4), top = set(85), wing = set(82.7, 1);
    place(0, 0, 1, -14, 14, () => { comb(5); zig(1, -8, 3); half(-1, -10.6, -3.4, 3); half(-1, 3.4, 10.6, 3); });
    end = 1; place(2, -4, 1, -14, 14, () => { comb(5, 1); zig(-1, -7, 3); zig(1, -7, 3); });
    for (const e of [1, -1]) for (let i = 0; i < 5; i++) { end = 2; foot(0, e * (58 + i * 78.4), -e, -16.1, i ? 62.3 : 51.4); end = 1; top(2, -4 + e * (27 + i * 86), e); }
    end = 0; for (let i = -1; i < 12; i++) for (const s of [1, 3]) wing(s, -485 + i * 82.7, 1, -16.1, 66.6);
    for (const s of [1, 3]) { const [D, o] = span('main', 1), last = Y - from.main[5], c = s == 1 ? 1 : -1; p.at(0, 0); p.line([[c * (o + .5), last + .2], [c * (o - D / 2), last + .2], [c * (o - D + .5), last + .2]], 'k', .8); for (let d = 1; d < D; d += 2.4) p.line([[c * (o - d), last], [c * (o - d), last - 1.4]], 'k', .7); }
  };

  /* everything: g has knots for units; the ground first, one even ivory */
  const all = G => {
    g = G; tint = rng(3); frame = null; const R = rng(17), q = pen();
    const outline = new Path2D(), pts = []; for (let x = -X + 3.4; x <= X - 3.4; x += 4) pts.push(lay(x, -Y + 3.6)); for (let y = -Y + 3.6; y <= Y - 3.6; y += 4) pts.push(lay(X - 3.4, y)); for (let x = X - 3.4; x >= -X + 3.4; x -= 4) pts.push(lay(x, Y - 3.6)); for (let y = Y - 3.6; y >= -Y + 3.6; y -= 4) pts.push(lay(-X + 3.4, y)); pts.forEach(([x, y], i) => i ? outline.lineTo(x, y) : outline.moveTo(x, y)); outline.closePath();
    g.save(); g.clip(outline); g.fillStyle = DYE.i; g.fillRect(0, 0, W + 8, H + 40);
    field(q); border();
    g.restore();
  };
  function* edge(g, w, h, o) {
    const lie = w > h, sx = (lie ? h : w) / (W + 2 * MX), sy = (lie ? w : h) / (H + MT + MB), R = rng(41), px = g.getTransform().a * sx;
    g.save();
    if (lie) g.transform(0, -sx, sy, 0, MT * sy, h - MX * sx); else g.transform(sx, 0, 0, sy, MX * sx, MT * sy);
    g.lineCap = 'round';
    const path = (q, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(q[0][0], q[0][1]); for (let i = 1; i < q.length; i++) g.lineTo(q[i][0], q[i][1]); g.stroke(); };
    const wool = (c, f) => `rgb(${c.map(a => max(0, min(255, a * f)) | 0).join()})`;

    // the ends: first the threads, then the woven strip they come from
    /* tongues: [x, length] in knots, smooth between them, so that the ragged outline is that of the photographs; strip: breadth of the woven
       band, 0 where the threads come straight out of the wool */
    const loose = (y0, d, strip, tongues, most, slope) => {
      const at = x => y0 - dip(x) - (d < 0 ? hump[max(0, x | 0)] : 0), hair = max(.26, .75 / px), D = [];
      { let i = 0, off = 0, n = 0, clump = 0; for (let x = 0; x < W + 8; x++) { while (i < tongues.length - 2 && tongues[i + 1][0] <= x) i++; const [a, p] = tongues[i], [b, q] = tongues[i + 1], t = max(0, min(1, (x - a) / (b - a))); off += ((R() - .5) * 3.4 - off) * .34; if (n-- <= 0) { n = 4 + R() * 7; clump = (R() - .55) * 2.4; } D.push(max(1.6, p + (q - p) * t * t * (3 - 2 * t) + off * .9 + clump * min(1, p / 11))); } }
      const L = x => D[max(0, min(W, x | 0))], dye = (f, a) => d > 0 ? `rgba(${min(255, 216 * f) | 0},${min(255, 210 * f) | 0},${min(255, 196 * f) | 0},${a})` : `rgba(${min(255, 208 * f) | 0},${min(255, 201 * f) | 0},${min(255, 190 * f) | 0},${a})`;
      // one thread: from its root, a its lean, c its curl
      const one = (x, l, a, c, col, w) => { a = x > W - 24 ? min(a, .02) : x < 24 ? max(a, -.02) : a; const y = at(x), e = cos(a) * l, f = sin(a) * l; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + f * .1 - c * .5, y + d * e * .4, x + f * .5 + c, y + d * e * .75, x + f, y + d * (e > most * .8 ? most * .8 + (1 - Math.exp((most * .8 - e) / (most * .16))) * most * .2 * (.35 + .65 * spot(x * 9 | 0, l * 9 | 0, 6)) : e)); g.stroke(); };
      // a soft grey felt under the threads, thinner towards its ragged edge
      for (const [f, a] of [[.9, .2], [.74, .35], [.55, .6], [.36, .9]]) { g.fillStyle = dye(.98, a); g.beginPath(); g.moveTo(2.4, at(2) - d * .5); for (let x = 2.4; x < W - 2.4; x += .7) g.lineTo(x, at(x) + d * L(x) * f * (.8 + R() * .34)); for (let x = W - 2.4; x > 2.4; x -= 2) g.lineTo(x, at(x) - d * .4); g.fill(); }
      // tufts lie over each other in no order; neighbours lean the same way, no thread stands out from the rest
      const T = [], step = 1.5; for (let x = 2.4; x < W - 2.4; x += step) T.push(x + R() * step); for (let i = T.length - 1; i > 0; i--) { const k = R() * (i + 1) | 0; [T[i], T[k]] = [T[k], T[i]]; }
      const N = Float32Array.from({ length: 80 }, () => R() * 2 - 1), sway = x => { const v = x / 13, i = v | 0, q = v - i; return N[i] * (1 - q) + N[i + 1] * q; };
      const lean0 = x => slope + sway(x) * .25;
      for (const x0 of T) {
        const l0 = L(x0), lean = slope + sway(x0) * .4 + (R() - .5) * .3, lit = .99 + R() * .06, curl = (R() - .5) * l0 * .22;
        one(x0 + .7, l0 * .7, lean, curl, 'rgba(120,106,93,.07)', 1.7);
        for (let i = 0; i < 15; i++) { const across = R() < (d > 0 ? .36 : .22), x = max(2.4, min(W - 2.4, x0 + (R() - .5) * 4.6)), l = L(x) * (across ? .4 + R() * .4 : .4 + .62 * R() ** .8), a = across ? (R() < .5 ? -1 : 1) * (.5 + R() * .55) : lean + (R() - .5) * (d > 0 ? .95 : .62); one(x, l, a, curl + (R() - .5) * l * .22, dye(lit * (.92 + R() * .11), d > 0 ? .36 : .5), hair * (d > 0 ? 1.9 : 1.4)); }
      }
      // over them the warps, thread by thread, each with its shadow
      for (let x = 2.8; x < W - 2.8; x += .62 + R() * .3) { const l = L(x) * (.8 + R() * .26), a = max(-.5, min(.5, lean0(x) + (R() - .5) * .16)), c = (R() - .5) * l * .1, s = R(); one(x + .22, l, a, c, 'rgba(112,98,84,.3)', .34); one(x, l, a, c, dye(.98 + s * .12, .92), .36); }
      // at the root the threads are shaded, brownish where no strip is woven
      if (d > 0) for (let x = 3; x < W - 3; x += .28) { const f = R(), y = at(x); g.strokeStyle = f < .75 ? 'rgba(134,111,88,.08)' : 'rgba(222,217,208,.3)'; g.lineWidth = .7; g.beginPath(); g.moveTo(x, y); g.lineTo(x + slope * 2 + (R() - .5), y + d * (.8 + R() * 1.8)); g.stroke(); }
      else for (const h of [1, 1.7, 2.5, 3.3]) for (let x = 3; x < W - 4; x += 3) { const n = q => { const i = q | 0, f = q - i; return N[i % 80] * (1 - f) + N[(i + 1) % 80] * f; }, v = (n(x / 23) * .4 + n(x / 9) * .15 + .5) * min(1, max(.25, (x - 140) / 160)); g.fillStyle = `rgba(134,111,88,${max(0, .13 * v)})`; g.beginPath(); g.moveTo(x, at(x) + .3); g.lineTo(x + 3, at(x + 3) + .3); g.lineTo(x + 3, at(x + 3) - h); g.lineTo(x, at(x) - h); g.fill(); }
      if (strip) { // a scrap of the woven end at the left corner, a solid white band passing into the fluff
        g.fillStyle = 'rgba(212,205,195,.92)'; g.beginPath(); g.moveTo(3, at(3) + .4); for (let x = 3; x <= strip; x += .8) g.lineTo(x, at(x) + d * (5.2 * min(1, (strip - x) / 60) * (.72 + R() * .5))); for (let x = strip; x > 3; x -= 2) g.lineTo(x, at(x) + .4); g.fill();
        for (let x = 3; x < strip; x += .24) { const l = 4.6 * min(1, (strip - x) / 45) * (.75 + R() * .4), f = R(), y = at(x); g.strokeStyle = f < .3 ? 'rgba(186,176,163,.35)' : 'rgba(210,203,193,.6)'; g.lineWidth = .45; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .7) * 1.6, y + d * l); g.stroke(); }
      }
      const s = []; for (let x = 5; x <= W - 5; x += 2) s.push([x, at(x) - d * .35 + (R() - .5) * .4]); g.lineCap = 'butt'; path(s, 1.1, '#2B1D19'); g.lineCap = 'round';
      return one;
    };
    // the foot (r07): short and nearly bare on the left, long tongues on the right, two bays in which the floor shows
    loose(H - STRIP - .5, 1, 0, [[0, 9], [20, 15], [90, 17], [170, 15.6], [260, 17.4], [350, 16], [440, 17.6], [530, 16.2], [620, 17.4], [710, 16], [790, 17.2], [835, 15], [850, 9]], MB + STRIP - 5, .12); yield;
    // the head (r03, r05): a scrap of white strip at the left corner, from there on threads straight out of the dark row, gaps down to the wool
    loose(STRIP + .5, -1, 135, [[0, 7], [24, 10], [90, 11.4], [170, 10.4], [260, 11.6], [350, 10.6], [440, 11.6], [530, 10.6], [620, 11.6], [710, 10.6], [790, 11.4], [835, 10], [850, 7]], MT + 2, -.16); yield;

    // the cords: outside one of brown wool, inside one of madder, wound over and over
    const cord = (side, a, r, dye) => {
      const Q = Float32Array.from({ length: H + 9 }, () => R() * 2 - 1), slow = (y, n) => { y = max(0, y) / n; const i = y | 0, q = y - i; return Q[i] * (1 - q) + Q[i + 1] * q; }, turnIn = y => 1.8 * (Math.exp(-y / 4) + Math.exp(-(H - y) / 4));
      // uneven; at the ends it bends into the corner
      const X = y => (side < 0 ? a + turnIn(y) : W - a - turnIn(y)) - bent(y) + slow(y, 9) * .2 + slow(y, 2.5) * .15, F = []; { let v = 1, z = 1; for (let y = 0; y < H + 4; y++) { if (R() < .05) v = .72 + R() * .5; z += (v - z) * .2; F.push(z); } }
      const y0 = STRIP + 1.9 - dip(side < 0 ? 0 : W), y1 = H - STRIP - 2.3 - dip(side < 0 ? 0 : W), q = []; for (let y = y0; y <= y1; y += 3) q.push([X(y), y]); q.push([X(y1), y1]);
      g.lineCap = 'round';
      path(q, r * 2 + .3, wool(dye, .68)); path(q, r * 1.7, wool(dye, .82)); g.lineCap = 'butt';
      let group = 0; for (let y = y0 + .4; y < y1 - .3; y += .5 + R() ** 2 * 1.9) {
        group = group > 0 ? group - 1 : R() < .035 ? 5 + R() * 6 : 0;
        const x = X(y), f = F[max(0, y | 0)] * (.84 + R() * .3), p = r * (.86 + R() * .3), e = .45 + R() * .5;
        g.strokeStyle = wool(dye, f * .9); g.lineWidth = .55 + R() * .5; g.beginPath(); g.moveTo(x - p, y - e); g.lineTo(x + p, y + e); g.stroke();
        g.strokeStyle = wool(dye, f * (1.12 + R() * .3)); g.lineWidth = .3; g.beginPath(); g.moveTo(x - p * R() * .8, y - e * .5); g.lineTo(x + p * R() * .6, y + e * .4); g.stroke();
        if (R() < (group > 0 ? .55 : .03)) { const u = x + (R() - .5) * r * 1.2; g.strokeStyle = `rgba(206,170,152,${.35 + R() * .35})`; g.lineWidth = .36; g.beginPath(); g.moveTo(u - .5, y - .3); g.lineTo(u + .6, y + .4); g.stroke(); }
      }
      // short hairs stand off the outer cord
      if (a < 2) for (let y = y0; y < y1; y += .5 + R() * 1.1) { const x = X(y) + side * r * .8, l = .3 + R() * .8; g.strokeStyle = wool(dye, .8 + R() * .7).replace('rgb', 'rgba').replace(')', ',.35)'); g.lineWidth = .3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + side * l, y + (R() - .4) * 1.4); g.stroke(); }
      path(q.map(([x, y]) => [x + r * .8, y]), r * .5, 'rgba(20,10,8,.17)'); path(q.map(([x, y]) => [x - r * .8, y]), r * .4, 'rgba(20,10,8,.1)'); path(q.map(([x, y]) => [x - r * .15, y]), r * .5, 'rgba(255,225,205,.05)');
    };
    for (const e of [-1, 1]) { const q = []; for (let y = STRIP + 1.6 - dip(e < 0 ? 0 : W); y < H - STRIP - 3 - dip(e < 0 ? 0 : W); y += 3) q.push([(e < 0 ? 3 : W - 3) - bent(y), y]); g.lineCap = 'butt'; path(q, 5, '#43241B'); cord(e, 3.7, 1.4, [150, 72, 57]); cord(e, 1.05, 1.5, [150, 92, 70]); yield; }
    g.restore();
  }
  return { all, edge, units: [W + 2 * MX, H + MT + MB] };
})();
export default {
  tone: 'soft ivory and madder, in smooth lines',
  like: 'https://www.knightsantiques.co.uk/528834/antique-abedeh-rug-with-zili-sultan-design-superb-soft-colours-circa-1900/',
  /* its dyes: k outline, f, g and d grounds, a b c motifs, s t2 leaves, i highlights; as in the other designs */
  dyes: { k: '#1F1816', f: '#192840', g: '#C3AE8A', t: '#D3BE95', u: '#BFA67C', d: '#753827', a: '#83382D', b: '#91473D', c: '#192840', s: '#252A26', t2: '#30372F', i: '#D2BE98' },
  *draw(g, w, h, p, o) {
    const [U, V] = wool.units, all = (!o || o.e == 1) && abs(max(w, h) / min(w, h) - V / U) < .03, lie = w > h, a = lie ? h : w, b = lie ? w : h;
    g.save(); if (lie) g.transform(0, -1, 1, 0, 0, h);
    if (all) g.scale(a / U, b / V); else { const z = max(a / 330, b / 470); g.translate(a / 2, b / 2); g.scale(z, z); g.translate(-U / 2, -(V - 9) / 2); }
    wool.all(g); g.restore(); yield;
  },
  *edge(g, w, h, p, o) { yield* wool.edge(g, w, h, o); },
};
