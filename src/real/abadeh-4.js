/* abadeh-4, after one real carpet: https://www.knightsantiques.co.uk/528834/antique-abedeh-rug-with-zili-sultan-design-superb-soft-colours-circa-1900/ */
import { TAU, abs, atan2, ceil, cnv, cos, finer, floor, hypot, max, min, rng, round, sin } from '../loom.js';
import { rows } from '../knots.js';

/* ---------- Abadeh, the fourth: rows of vases with birds, one old carpet drawn figure by figure ----------
   The carpet stands: x runs across it, y along it, in knots from its middle, 845 by 1111 with its cords and white ends.
   A sheet of numbers, one a knot, says which dye it has. Every figure is drawn anew in each place, by corner points that
   move a little, as no two are alike in the real one. At the end the sheet is laid out as wool. */
const wool = (() => {
  const X = 422, Y = 555, W = 2 * X + 1, H = 2 * Y + 1, hyp = hypot;
  /* the dyes. i ivory  k black brown  g dark green  G its lighter wool  h grey green  n navy  b blue  l light blue  c celadon
     r madder  R its light, worn wool  d dark madder  p rose  P light rose  q dark rose  s salmon  S pale salmon  w aubergine brown  y yellow  o orange  u greenish blue of the border  x z its blue at the head and at the foot  f the pale faces
     B, T, D: madder, light and dark, of the border  C pale green of the vases  v their teal at the head  X dull navy of the beads at the head  E the little trees of the border  A dark red of the beads  H the brownish red of both ends */
  const DYE = { i: '#C4AE85', k: '#1F1816', g: '#242622', G: '#30322B', h: '#66705C', n: '#151C28', b: '#192840', l: '#3E5872', u: '#1F3D57', c: '#A8A387', r: '#83382D', R: '#A25A4C', d: '#672A21', p: '#8E423B', P: '#A9675B', q: '#7A2F2A',
    s: '#9F4D3F', S: '#C9AA8A', w: '#2F1B17', y: '#BC9B5E', o: '#A5502C', B: '#753827', T: '#A7604C', D: '#4A2A21', e: '#BFA67C', x: '#26292D', z: '#2E3644', f: '#A38F70',
    C: '#8E9479', v: '#44646A', X: '#1F2B3B', E: '#252825', A: '#5F2820', H: '#6A3523', M: '#5F3427', m: '#58201A', L: '#B87F74', F: '#9C9C84', Y: '#7F6A58', j: '#7C8488', U: '#1D2F38', W: '#382F27', V: '#29404C' };
  const key = Object.keys(DYE), no = Object.fromEntries(key.map((c, i) => [c, i])), rgb = key.map(c => [1, 3, 5].map(i => parseInt(DYE[c].slice(i, i + 2), 16)));
  // a number from 0 to 1 that belongs to a knot
  const spot = (x, y, s = 0) => { let n = Math.imul(x + 4096, 374761393) + Math.imul(y + 4096, 668265263) + Math.imul(s, 1442695041) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };

  /* ---------- the pen: it stands on the axis of a figure, turned to the right or to the left */
  const pen = (A, box) => {
    const R = rng(29), [x0, y0, x1, y1] = box;
    let ox = 0, oy = 0, f = 1, jx = 0, jy = 0, wob = .45, t = 0, low = 0;
    const dot = (x, y, c) => { x = round(x); y = round(y); if (x >= x0 && x <= x1 && y >= y0 && y <= y1) A[(y + Y) * W + x + X] = no[c]; };
    // t: a side of the border, turned about the middle of the carpet
    const put = (u, v, c) => { const a = ox + f * (u + jx), b = oy + v + jy; t == 0 ? dot(a, b, c) : t == 1 ? dot(-b, a, c) : t == 2 ? dot(-a, -b, c) : dot(b, -a, c); };
    const cut = (q, open) => { const o = []; for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; if (open && i == q.length - 1) { o.push(a); break; } if (open && !i) o.push(a); o.push([a[0] * .86 + b[0] * .14, a[1] * .86 + b[1] * .14], [a[0] * .14 + b[0] * .86, a[1] * .14 + b[1] * .86]); } return o; };
    const inner = (q, e) => { let s = 0; const n = q.length; for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } if (abs(s) < 36) return q; const z = (s > 0 ? e : -e) * (abs(s) < 90 ? .4 : 1); return q.map(([x, y], i) => { const a = q[(i + n - 1) % n], b = q[(i + 1) % n], u = b[0] - a[0], v = b[1] - a[1], l = hyp(u, v) || 1; return [x - v / l * z, y + u / l * z]; }); }; // slender ones lose less
    const press = q => low ? q.map(([x, y]) => [x, y > 90 ? 90 + (y - 90) * .88 : y]) : q;
    const me = {
      low: z => { low = z; return me; },
      at: (x, y, d = 1, side = 0) => { ox = x; oy = y; f = d; jx = jy = 0; t = side; return me; },
      // a new figure stands a knot off its place now and then
      go: (k = 1) => { jx = k ? round((R() - .5) * 2.2 * k) : 0; jy = k ? round((R() - .5) * 2.2 * k) : 0; return me; },
      wild: w => { wob = w; return me; },
      put, R, here: d => [ox + f * d, oy, f, t],
      box: (a, b, c, d, z) => { for (let v = b; v <= d; v++) for (let u = a; u <= c; u++) put(u, v, z); return me; },
      ink: (q, w, c, soft) => {
        if (soft != 2) q = press(q); if (soft == 1) q = cut(q, 1);
        for (let i = 0; i + 1 < q.length; i++) { const [a, b] = [q[i], q[i + 1]], n = max(1, ceil(max(abs(b[0] - a[0]), abs(b[1] - a[1])))); for (let k = 0; k <= n; k++) { const x = round(a[0] + (b[0] - a[0]) * k / n - (w - 1) / 2), y = round(a[1] + (b[1] - a[1]) * k / n - (w - 1) / 2); for (let v = 0; v < w; v++) for (let u = 0; u < w; u++) put(x + u, y + v, c); } }
        return me;
      },
      // a filled shape with its line; fill may be a rule of u, v
      shape: (q, fill, edge, hard) => {
        let p = (edge ? inner(press(q), .5) : press(q)).map(([x, y]) => [x + (R() - .5) * 2 * wob, y + (R() - .5) * 2 * wob]); if (!hard) p = cut(p);
        rows(p, (x, y, w) => { const v = round(y + .5), a = round(x + .5); for (let u = a; u < a + w; u++) { const c = typeof fill == 'string' ? fill : fill(u, low && v > 90 ? 90 + (v - 90) / .88 : v); if (c) put(u, v, c); } });
        if (edge) { me.ink([...p, p[0]], 1, edge, 2); if (edge == 'k') for (const [x, y] of p) { const e = R(); if (e < .3) put(round(x), round(y), 'n'); else if (e < .4) put(round(x), round(y), 'd'); } }
        return me;
      },
      oval: (x, y, a, b, fill, edge) => { const n = max(8, round((a + b) * .8)); return me.shape(Array.from({ length: n }, (_, i) => [x + cos(i * TAU / n) * a, y + sin(i * TAU / n) * b]), fill, edge, 1); },
      // by rows of letters
      sew: (u, v, s) => { s.split(' ').forEach((l, j) => [...l].forEach((c, i) => { if (c != '.') put(u + i, v + j, c == 'w' ? (e => e < .16 ? 'k' : e < .28 ? 'n' : e < .38 ? 'g' : e < .43 ? 'D' : c)(R()) : c == 'g' && R() < .3 ? 'G' : c == 'g' && R() < .1 ? 'k' : c == 'b' && R() < .22 ? 'n' : c == 'E' && R() < .3 ? 'k' : c == 'B' && R() < .3 ? 'd' : c == 'e' && R() < .22 ? 'c' : c); })); return me; },
      // the same, but every piece its own: rows a knot to the side, knots missing at the rim; x: red fringe, there or not
      torn: (u, v, s, x) => { const L = s.split(' '); let d = 0; L.forEach((l, j) => { if (R() < .3) d = round((R() - .5) * 2.4); [...l].forEach((c, i) => { if (c == '.' || c == 'x' && R() > x) return; const rim = !j || j == L.length - 1 || (l[i - 1] || '.') == '.' || (l[i + 1] || '.') == '.'; if (rim && R() < .06) return; put(u + i + d, v + j, c == 'x' ? 'd' : c == 'r' ? R() < .3 ? 'd' : 'B' : c == 'k' && R() < .22 ? 'g' : c == 'b' && R() < .3 ? 'n' : c == 'E' && R() < .3 ? 'k' : c == 'e' && R() < .3 ? 'i' : c); }); }); return me; },
      // a slender leaf from a to b, w its breadth, b its bend; it runs to a point
      leaf: (x0, y0, x1, y1, w, b, fill, edge) => { const l = hyp(x1 - x0, y1 - y0), a = (x1 - x0) / l, c = (y1 - y0) / l, q = [], z = []; for (const [t, h] of [[0, .3], [.2, .8], [.45, 1], [.7, .72], [.88, .36]]) { const m = b * 4 * t * (1 - t), x = x0 + a * l * t - c * m, y = y0 + c * l * t + a * m; q.push([x - c * h * w / 2, y + a * h * w / 2]); z.unshift([x + c * h * w / 2, y - a * h * w / 2]); } return me.shape([...q, [x1, y1], ...z], fill, edge || 0, 1); },
      both: fn => { const g = f; fn(1); f = -g; fn(-1); f = g; return me; },
    };
    return me;
  };

  /* ---------- figures of the field, in knots right of and below the axis of a vase; a row begins at the foot of the row above */
  const fleck = (c, l, n, s) => (u, v) => spot(u, v, s) < n ? l : c;
  // small red things: worn, dark knots in them, a rough edge
  const raw = (n, s) => (u, v) => { const e = spot(u, v, s); return e < n * .8 ? 'd' : e < n * .8 + .1 ? 'D' : e < n * .8 + .15 ? 'k' : e < n * .8 + .3 ? 'm' : e < .8 ? 'q' : e < .97 ? 'r' : 's'; };
  // a red flower by rows of knots: 0 light, 1 middle, 2 dark, 3 darkest, 4 a glossy knot; F: its three dyes, turn: a row from which another bath begins
  const glow = (p, x, y, L, F, s, F2 = F, turn = 999) => L.forEach((l, v) => [...l].forEach((c, u) => {
    if (c == '.') return; if (c == 'g') return p.put(x + u, y + v, 'g');
    const e = spot(u, v, s), f = spot(u >> 1, v, s + 1), G = v < turn + (u >> 2 & 1) ? F : F2, n = +c; if (e < .06 && ((l[u - 1] || '.') == '.' || (l[u + 1] || '.') == '.')) return;
    p.put(x + u, y + v, n == 4 ? 'L' : n == 3 ? e < .7 ? 'm' : 'd' : n == 2 ? e < .55 ? F[2] == 'd' ? 'd' : 'm' : F[2] : n == 1 ? f < .14 ? G[2] : e < .08 ? G[0] : G[1] : e > .93 ? 'L' : f < .2 ? G[1] : G[0]);
  }));
  const turned = t => t.slice(1).split('\n').map(l => [...l].reverse().join('')).join(' '), lines = t => t.slice(1).split('\n'), back = L => L.map(l => [...l].reverse().join(''));
  // the flower on the stem, read off r08: a bell, broadest low down, with a dark bar, a waist and a skirt
  const BELL = lines(`
......22222322222......
.....2221221112222.....
....222001223011122....
...22011022201010222...
...22004122104101222...
..2210012233210012222..
..2200112110120011222..
..2100102210123014122..
.210122010122330110222.
.210011121101221110122.
22004110111011101100122
22004412332212332211322
.2200133332332233213322
..22112332114101124122.
...21122001110112112...
...2211004011010112222.
....222100410110122....
......2110011011122....
.....22221122122411....
....2111222112142121...
...22110122g110122142..
...2212102gg2012214122.
....21120ggg201222122..
.....2232ggg2332.22....`);
  // and the one between the small birds: a ball with three bars, a narrow neck, a small skirt
  const BALL = lines(`
.......221122122.......
......221011201122.....
.....2210112011222.....
....221040113201122....
...22101110332011222...
...22100110022100122...
..2210112111212001222..
..2200123321211330012..
..2200133211231332012..
..2210022110110130012..
.222000111012111001422.
.221002332113221022112.
..2211221001001122122..
...221221001000112222..
......2110110001122....
.......22112112122.....
.......23112112........
......2221121122.......
.....221121112122......
.....2211021101422.....
......210211200122.....
.......2112g12212......
......22121g.222.......
......2222.gg222.......`);
  // two roses, their folds dark between light petals
  const ROSES = [lines(`
..........2222........
..........21012222222.
.........210011221012.
.........100011201012.
........2100111221012.
.......201002333210412
..20122201222210040122
..20001123100111210112
..21011222300013321042
.221111221310012211012
.220133223300112112141
.210123332233041221022
221001233223001231022.
221112223320010231014.
.22112223310041220122.
2121122231104121122...
.22122331221111202....
..3221013321112112....
..32100133222122......
..3321001012232.......
.....3210040112.......
.....22332013.........`), back(lines(`
.......22222.........
...2100401122........
..201004011122.......
..210023011122.......
.21101222011122......
.2100112401123301022.
210011211201332101233
2100123213321122101..
22012231233100221041.
221011231331002332102
221021122110012332012
220120123110023331021
.22112011210011221122
..2211012210012233122
....22101122112233102
....22104012231223012
.....3210123221212302
......32112332211022.
.......3322333201023.
.........332200010332
...........32100422..
............32212....`))];
  // the inside of a pomegranate: a dark rim, a light ring, level bands
  const POME = lines(`
.......2201112........
.....2221011222.......
....2210010112222.....
..2220400110011122....
.222104110001001122...
22210123232233323122..
221011222212222101222.
2210041111100000110122
2211041000111001001122
2210212232211123210122
2210122121221232310122
2210112223232321110022
2210011101111011100122
2210400112112111211122
2221011121121121112122
.22211012111211211222.
..222121110111212222..`);

  // the finial of the lotus above: its knob, and the pomegranate that hangs from it
  const finial = (p, F, s, ball) => { p.go(.6); const Z = ball ? BALL : BELL, L = p.R() < .5 ? Z : back(Z); glow(p, -11, 10, L, F, s); };
  // F2: the dye that was at hand from a level line on, right through a whole row of vases
  const pomes = (p, F, s, F2 = F, turn = 200) => p.both(e => {
    p.go(.5);
    p.shape([[13, 82], [15, 82], [17, 85], [21, 87], [24, 91], [25, 96], [22, 99.8], [19.4, 102], [23.2, 104], [23, 107.6], [20.6, 109.8], [17.4, 108.6], [15.6, 104.6], [14.6, 101.8], [13.4, 101.8], [12.2, 104.6], [10, 108.6], [7, 109], [4.8, 106.4], [5, 103.6], [8.6, 102], [5.4, 99.8], [3.5, 97], [3, 93], [4.5, 89], [8, 86], [11, 85]], (u, v) => { const k = spot(u, v, s + e); return k < .3 ? 'd' : k < .5 ? F2[2] : k < .56 ? 'L' : k < .85 ? F2[1] : F2[0]; }, F[2]); glow(p, 3, 84, p.R() < .5 ? POME : back(POME), F, s * 3 + e, F2, turn - 84);
    // yellow flower under it
    p.shape([[14, 104], [17, 107], [17.5, 111], [15.5, 115], [13.5, 116], [11, 114], [10, 111], [11, 107]], (u, v) => u == 14 || v == 111 && spot(u, v) < .6 ? 'g' : spot(u, v, 3) < .3 ? 'y' : 'e');
    p.ink([[14, 102], [14, 113]], 1, 'g');
  });
  // figures of few knots, row by row; they stand to the right of the axis
  const FLYING = turned(`
kk.kk.....................
.kckkk....................
.kccckkkk........kk...kkk.
..kccccckkk..kkkkcckkwwwwk
..kkcccccckkkkccccckkwwwwk
...kkccccckkkkcckkkkwwwwwk
...kkkkkcckkkccckkkkwwwwk.
...kkwwkkkkkccccccckwwwwk.
....kwwwkkwkccckkkkwwwwk..
....kwwwwwwkcccckkkkwwk...
.....kwwwwwkcccccccwwk....
......kwwwwwkkkkkccwwk....
......kwwwwwwwwwkkwwk.....
.......kwwwwwwwwwwwk......
.......kkwwwwwwwkr........
........r..kkkk.r.........`);
  const HEN = turned(`
............kkkk....
...........kkwwkk...
...........kwwwwkk..
..........kkwwwwwk..
...........kkwwwwwk.
..........ckkwwwwwk.
........kkcckwwwwwk.
.......kckccckwwwwk.
.......kkccckcckwwwk
......kkccckccckwwwk
....kkkcckkccckwwwwk
...kkccckcccckkwwwwk
..kkkkkccccckwwwwwwk
.kkwwkkkkkkwwwwwwwk.
.kkwwwwwwwwwwwwwwk..
kkwwwwwwwwwwwwwwk...
kkwwwwwwwwwwwwwk....
kwwwwwwkkwwwwkk.....
.kkwwkk..rr..rr.....
..kkk....rr..rr.....
.........rrr.rrr....
........r..rr..r....`);
  const PERCHED = turned(`
................kkkk...
..............kkwwkk...
..............kkwwwkk..
.............kkwwwkkrr.
.............kkwwwwk.r.
..............kwwwk....
..........kkkcckwwk....
.......kkkckkcckwwwk...
.....kkkccckkkckwwwk...
...kkcckkkkcccckwwwk...
..kkccccckccckkwwwwk...
kkkkkkkkkkkwwwwwwwk....
.kkwwwwwwwwwwwwwwk.....
.kwwwwwwwwwwwwwkk......
kkwwwwwwwwwwwkkk.......
kwwwkkkkkkkkkk.........
kkkkk....rr..r.........
kkk......rr..rr........`);
  // square buds as in r09: ragged dark leaves, a heart of madder off the centre, a torn red fringe on one side
  const BUDS = [`
.gggggggggg
xkkkkkggggg
xkkrrrrkggg
.kkrrrkkkgg
xkkkkkkkkkg
xxkkkkkkkgg
.kkkkgkkkgg
xkkkkkkkkkg
xxkkkkgkkkk
.xxkkxkkkx.
...x...x...`, `
ggggggggggg
ggkkkkkkgkg
ggkkrrrrkkx
gggkrrrkkkx
gggkkkkkkkx
gkkkkkkkkkx
gkkkkgkkkxx
gkkkkkkkkkx
.xkkkkkkkx.
..xxkxgxx..`, `
.ggggggggg
.gkkkkkkgg
xkkkrrrkgg
xkkrrrrkgg
.kkkkkkkgg
xkkkkkkkkg
xxkkkkkkgg
.xxkkkkgg.
...xx.xk..`, `
.ggggggggg.
gggkkkkkggg
ggkkkkrrrgg
.gkkkkrrkkg
gkkkkkkkkkg
.gkkkkkkkgg
.kkkkkkkkgg
.kkkgkkkgg.
...k..gg...`].map(t => t.trim().split('\n').join(' '));
  const CLOVER = `
.......d.......
......dnd......
.....dnbnd.....
....dnbbbnd....
....dbbbbbd....
...ddbbbbbdd...
.dnbbnbbbnbbnd.
dnbbbbrbbbbbbnd
dbbbbbbrrbbbbbd
dnbbbnbbrbnbbnd
.dnbbddrrddbnd.
...ddddddddd...
....dnbbnnd....
.....ddddd.....`.trim().split('\n').join(' ');
  const crown = p => p.both(() => p.go(.5).sew(6, 71, CLOVER));   // a clover leaf in blue, red threads in it
  const PALE = `
.....rrrrrrrr.....
...rrrccccccrrr...
..rrrcrreccerrrr..
.rrreerrrcrrrcerr.
rrrccceeeeeeeccrrr
rrceecccccccccccrr
rrcrrcccrecccrrccr
rrerrcrrccrrrcrcrr
rrcccrrcccrrrccccr
rrccccccccccccccrr
rreeeeececeeeeeerr
rrcrrreerrerrrrcrr
.rcerrrerrrrrreerr
.rrcecrrerrrcccrr.
..rreccccccccrrr..
..rrrrrccccrrrrr..
.rrreccrrrrreccrr.
.rreccrrrgrrrecccr
..rrcrrrrgrrrrccrr
...rrrrr.g.rrrrrr.
....rrr..g...rrr..`.trim().split('\n').join(' '), PALE1 = [...PALE].map((c, i) => c == 'c' && spot(i, 7) < .55 ? 'e' : c).join(''), PALE2 = PALE.split(' ').map(l => [...l].reverse().join('')).join(' ');
  const head = (p, s, tall, cut) => {
    p.go(.5);
    // the border covers most of row one: only the ribbon of the bow shows
    if (cut) { p.both(() => p.ink([[1, 80], [3, 82], [6, 83.6], [7.4, 81.6]], 1, 'r', 1).ink([[1, 80], [4, 79.6], [7, 81]], 1, 'q')); p.both(() => { p.oval(4.2, 82.4, 3.4, 2.4, 'r'); p.box(4, 82, 5, 82, 'e'); }); p.box(0, 83, 0, 98, 'g'); return; }
    p.sew(-8, 64, p.R() < .5 ? PALE1 : PALE2); p.box(0, 82, 0, 83, 'g');
    p.box(0, 84, 0, 98, 'g');
  };
  const vase = (p, s) => {
    p.go(0).low(1);
    // the body: narrow bands one in the other, pale green, black, madder
    const top = s < 316, pale = top ? 'v' : 'C', ink = 'k', bands = [[106.2, pale], [107.6, ink], [109.4, 'B'], [111, ink], [113.6, pale], [115.4, ink], [117.2, 'B'], [118.8, ink], [121.4, pale], [123.2, ink], [125, 'B'], [126.6, ink], [129.2, pale], [130.8, ink], [999, 'c']], at = (L, z) => { for (const [e, c] of L) if (z < e) return c; };
    p.shape([[-5, 105], [0, 104], [5, 105], [10, 109], [12, 113], [14, 116], [10, 121], [8, 124], [7, 126], [-7, 126], [-8, 124], [-10, 121], [-14, 116], [-12, 113], [-10, 109]], (u, v) => { const c = at(bands, v + abs(u) * .95), e = spot(u, v, s); return c == pale ? e < .05 ? ink : e < .14 ? 'h' : e < .42 && !top ? 'c' : c : c == ink && e < .22 ? 'g' : c == 'B' && e < .2 ? 'd' : c; }, 0, 1);
    p.shape([[0, 97], [2.4, 97.4], [3.9, 99], [4.6, 101], [5, 103.6], [4.6, 106], [3, 108], [-3, 108], [-4.6, 106], [-5, 103.6], [-4.6, 101], [-3.9, 99], [-2.4, 97.4]], (u, v) => { const e = spot(u, v, s); return e < .4 ? 'G' : e < .86 ? 'g' : 'k'; }, 0, 1).sew(-1, 105, 'ccc .c.');
    p.both(e => {
      p.ink([[22.5, 111], [19, 115], [15, 117.8], [11.4, 121], [8.6, 124.4], [7.4, 126.4], [7, 131]], 1, 'k', 1);
      p.shape([[19, 107.6], [22.4, 107.4], [22.5, 112], [20, 116], [18, 115.5], [19, 112]], fleck('g', 'G', .4, s), 'k');
    });
    // the waist, and the foot, pale green, cut off flat; red points along it
    p.shape([[-6.6, 126], [6.6, 126], [6.4, 130], [-6.4, 130]], (u, v) => { const e = spot(u, v, s); return e < .12 ? 'h' : e < .3 ? 'C' : 'c'; }, 0, 1).ink([[-6, 125.6], [-3.4, 126.4]], 1, 'k').ink([[3.4, 126.4], [6, 125.6]], 1, 'k');
    const y = v => round(90 + (v - 90) * .88); p.box(-2, y(118.6), 2, y(127.4), 'k').box(-5, y(122), 5, y(124.6), 'k'); for (let v = y(118.8); v <= y(127); v++) for (let u = -4; u <= 4; u++) if (abs(u) < 2 || v == y(122.8) || v == y(123.6) && abs(u) < 4) p.put(u, v, spot(u, v, s) < .55 ? 'r' : 'p');
    p.shape([[-7, 131], [7, 131], [12, 132.6], [16.6, 135.4], [19.4, 138.6], [20.6, 141.6], [-20.6, 141.6], [-19.4, 138.6], [-16.6, 135.4], [-12, 132.6]], (u, v) => { const e = spot(u, v, s), a = abs(u); return v < 132 && a < 5.6 ? 'k' : v < 136 ? at([[.4, 'c'], [1.6, 'k'], [2.9, 'B'], [4.2, 'k'], [6.8, 'c'], [8, 'k'], [10, 'd'], [99, 'k']], a - (v - 132) * 1.3) : v < 138 ? e < .1 ? 'h' : 'c' : v < 140 || e < .5 ? e < .12 ? 'i' : 'c' : 'i'; }, 0, 1);
    p.both(() => {
      p.ink([[0, 131], [6.6, 131], [12, 132.6], [16, 135.2], [19, 138.6], [20.6, 141.6]], 1, 'k', 1);
      for (const u of [2, 6, 10.2, 14.4]) p.ink([[u, 138.8], [u, 138.8]], 1, 'r');
    });
    p.low(0);
  };

  const BIRD = turned(`
............kkkkk....
...........kggggkk...
...........kggggggk..
...........kggggggk..
...........kkggggggk.
.............kggggggk
.............kggggggk
.............kggggggk
............kkkkggggk
...........kkkggggggk
.........kkkggggggggk
.........kggkkggggggk
........kgggkkkkggggk
.......kggkkkkgkggggk
......kgggkkkkggggggk
.....kggggkkgkkkggggk
....kgggkkkkkkkgggggk
...kgggkkkggkgggggggk
.kkkkkkgggkgUggggUggk
.kggkkgggkggUgggggk..
.kggkkkgggUUggggUk...
.kgkkgggUUUgggUgk....
..kkggggUggUggkk.....
..kggggkgggUggk......
.kgggkkkgggkk........`), BTAIL = turned(`
...gggggggk
...ggggggk.
...ggggg...
..gggggg...
..gggggg...
.ggg.gg....
.ggg.gg....
.ggg.g.....
ggg........
ggg........
ggg........
gg.........
gg.........
gg.........
.g.........`);
  const bird = (p, s) => {               // the great one on the stem: a round head, neck and breast in one curve
    p.sew(17, 63, BTAIL).sew(4, 39, [...BIRD].map(c => c == 'k' && p.R() < .6 ? 'x' : c).join(''));
    for (const [x, y, a, b] of [[10.2, 48.4, 1, 1.5], [12.2, 50.4, 1.3, 1], [10.4, 53, 1.3, 1.7], [14.4, 55.2, 1.4, 1.7], [17, 54.4, 1.5, 1.6], [18.6, 56.6, 1.1, 1.3], [21.4, 58, 1.5, 1.1]]) { const u0 = x + (p.R() - .5) * 1.2, v0 = y + .4 + (p.R() - .5) * 1.1; for (let v = floor(v0 - 3); v < v0 + 3; v++) for (let u = floor(u0 - 3); u < u0 + 3; u++) if (hyp((u - u0) / (a + .25), (v - v0) / (b + .25)) < 1) p.put(u, v, (e => e < .14 ? 'k' : e < .46 ? 'd' : e < .66 ? 'A' : e < .86 ? 'q' : 'r')(spot(u, v, s))); }
    p.sew(10, 41, 'd').sew(13, 42, '.rr .rr r..');
  };
  // two petals of madder round a blue heart
  const tulip = (p, s) => { p.shape([[1, -8], [5, -9.5], [9, -8], [10, -5], [6, -3], [3, -1.5], [.5, -3]], raw(.3, s), 'k'); p.shape([[11, -6], [13, -2], [15.5, 2], [15, 5], [12.5, 6.5], [11, 5], [10.5, 0]], raw(.2, s), 'k'); p.shape([[4, 1], [6, -2], [10, -5.5], [12, -1], [12, 4], [9.5, 6.5], [5, 6], [3, 4]], fleck('b', 'n', .35, s), 'n'); };
  const bud = (p, x, y, a, b, c = 'r', s = 1) => { p.oval(x, y, a + .8, b + .8, c == 'r' ? raw(.24, s) : fleck(c, 'D', .3, s), 'k'); if (b > 3) p.box(x, y - b + 1, x, y - 1, 'd'); return p; };
  const boxbud = (p, x, y, kind, s) => { p.torn(x - 5, y - 5, BUDS[p.R() < .3 ? 3 : kind], [0, .45, .8][floor(p.R() * 3)]); };

  const RING = lines(`
...kk..kkk...
..kkkkkrrkkk.
.krrrkrrrkrrk
.kkrrkrrrkrrk
.kkkkkkrkkkk.
kkkrkkkkkkrkk
krrrkiiikkrrk
krrrkiiikrrrk
kkrrkiiikrrrk
.kkkkkkkkkkkk
.krrrkskkrrrk
.krrrkrrkrrrk
..kkkkrrrkkk.
....kkkkkk...`);
  // half of a vase with the great birds
  const birds = (p, F, s) => {
    p.go(.5); p.shape([[7, 11], [14, 11], [20, 10.8], [31, 11], [34, 12.4], [30, 14.8], [18, 15], [14, 13.4], [8, 12]], fleck('g', 'G', .4, s), 'g');
    p.go(); // a small round flower with a bud under it
    RING.forEach((l, v) => [...l].forEach((c, u) => { const e = spot(u, v, s); if (c != '.' && !(c == 'k' && e < .05)) p.put(u + 16, v + 15, c == 'r' ? v < 6 ? e < .4 ? 'A' : e < .7 ? 'd' : 'D' : e < .22 ? 'd' : e < .4 ? 'A' : e < .72 ? 'q' : 'r' : c == 'k' ? e < .25 ? 'n' : e < .36 ? 'D' : 'k' : c); }));
    p.shape([[21, 29], [24, 29], [26, 33], [24, 37], [22.5, 38.6], [21, 37], [19, 33]], (u, v) => u == 22 ? 'k' : spot(u, v, s) < .2 ? 'k' : 'r', 'k'); p.ink([[28, 27], [29, 32]], 1, 'g').ink([[16, 26], [17, 30]], 1, 'g');
    p.go(); p.shape([[39, 8], [42, 12], [42, 17], [39, 20], [36, 17.5], [37, 12]], fleck('g', 'G', .3, s), 'g'); p.shape([[31.5, 16], [34, 15.5], [37, 20], [36, 22.5], [33, 21.5]], fleck('g', 'G', .3, s), 'g');
    glow(p, 31, 17, ROSES[p.R() < .5 ? 1 : 0], F, s);
    // stem and boughs
    p.go(0); p.ink([[17, 28.5], [11, 31], [5, 38]], 2, 'G', 1).ink([[0, 30], [0, 66]], 3, 'g'); p.shape([[0, 36], [4.4, 35], [3.8, 40], [1.8, 43], [0, 44]], fleck('g', 'G', .45, s), 'g'); p.shape([[0, 58], [1.4, 59], [2, 63], [1, 65], [0, 65]], 'g', 'g');
    p.go(.7); bird(p, s);
    p.go(); p.shape([[20.6, 40.4], [23.6, 39], [26, 39.4], [28, 37.8], [30, 38.6], [32, 38.4], [33.4, 40.6], [34, 43.6], [31.6, 45.8], [28, 44.8], [25, 43.4], [22, 42]], fleck('g', 'G', .3, s), 'g', 1).shape([[22.6, 40.8], [26.6, 40.2], [31, 40.6], [32.4, 43.4], [31, 44.6], [27.6, 43.4], [24.6, 42.4]], raw(.25, s), 0, 1); p.ink([[34, 42], [36, 41], [38, 39]], 1, 'g').ink([[36, 41], [36, 47], [34, 50]], 1, 'g', 1).sew(20, 45, '....gg..gg .....g..gg ........gg ..gg....gg .gg....gg.').ink([[36, 47], [37, 52]], 1, 'g');
    p.go(); p.ink([[42, 37], [45, 41], [46, 45]], 1, 'g'); p.shape([[44, 43], [47, 43], [48.5, 47], [47.5, 51], [45, 52.5], [42.5, 50], [42, 46]], raw(.25, s), 'g'); p.ink([[45, 52], [44, 57], [42, 64]], 2, 'g').ink([[47, 53], [47, 58]], 1, 'g');
    // tulip at the bird's tail
    p.go(.6); p.shape([[32, 53.5], [34, 57], [31, 59]], 'g', 'g'); p.shape([[23, 54], [27, 53], [30, 56], [28.5, 59.5], [25, 61], [22.8, 58]], raw(.3, s), 'k'); p.shape([[33, 57.5], [36, 59.5], [38.5, 64], [36.5, 66.5], [33, 66]], raw(.2, s), 'k'); p.shape([[26.5, 62], [28, 59.5], [31.5, 57.5], [33.5, 61], [33.5, 66], [29, 66], [27, 64.5]], fleck('b', 'n', .35, s), 'n');
    // the level bough, its leaf and three square buds
    p.go(.6); p.ink([[38, 64], [57, 64]], 1, 'g').ink([[52, 64], [59, 66]], 1, 'g'); p.shape([[51.5, 57.5], [51.5, 62], [49, 64], [51, 66], [54.5, 70], [49, 67.5], [45, 64], [46, 61]], fleck('g', 'G', .35, s), 'g'); p.shape([[34, 70], [38, 67], [41, 65], [40, 68], [37, 70.5]], 'G', 'g');
    p.ink([[41, 64], [40, 67], [38, 69], [37, 72]], 1, 'g', 1).ink([[43, 66], [44, 70], [43, 74], [44, 79], [43, 83], [42, 85]], 1, 'g', 1).ink([[44, 72], [43, 75], [44, 78]], 1, 'G').ink([[43, 67], [46, 69], [49, 70], [50, 73]], 1, 'g', 1);
    p.go(); boxbud(p, 34, 77, 0, s); p.go(); boxbud(p, 53, 77, 1, s); p.ink([[52, 82], [51, 85], [52, 88]], 1, 'g').ink([[53, 82], [52, 86]], 1, 'g'); p.go(); boxbud(p, 39, 88, 2, s);
    p.go(.6); p.box(5, 63, 8, 63, 'r').box(7, 64, 12, 64, 'r').box(8, 65, 8, 66, 'd').ink([[14, 64], [15, 67]], 1, 'r').ink([[14, 69], [12, 71]], 1, p.R() < .5 ? 'r' : 'd');
    side(p, s, 32, 94);
    p.go(.8); p.ink([[29, 101], [29, 118]], 1, 'g').shape([[29, 104], [33, 102.8], [38, 104.6], [33, 106]], 'G', 'g'); p.shape([[23, 100], [27, 99.5], [28, 101.5], [24, 102]], 'G', 'g'); for (const [x, y, e] of [[24.6, 111, 1], [35.6, 112.4, -1]]) p.shape([[x - 3 * e, y - 1.8], [x, y - 2.4], [x + 2 * e, y - .6], [x + 2.4 * e, y + 1.8], [x, y + 2.2], [x - 1.8 * e, y + .8]], fleck('d', 'r', .5, s), 0, 1).ink([[x - 4 * e, y - 2], [x - 2 * e, y - 1], [x - e, y + 2]], 1, 'g'); p.shape([[26.5, 118], [29, 114], [31, 118], [31, 120.5], [28, 119.5]], fleck('G', 'h', .3, s), 'g'); p.ink([[29, 109], [33, 112]], 1, 'g');
    p.go(.8); p.shape([[16.6, 121], [19, 118.4], [24.5, 119.6], [26.4, 122.6], [22, 125.6], [18.4, 127.6], [16, 125]], raw(.3, s), 'k'); p.shape([[26.4, 123.6], [29.4, 125.4], [33.6, 129], [30.4, 131.4], [26.6, 132]], raw(.2, s), 'k'); p.shape([[17.6, 129], [20.6, 126.6], [24.6, 123.6], [27, 126], [27, 131], [23.6, 133.6], [19.6, 132]], fleck('b', 'n', .35, s), 'n');
    p.ink([[25, 133], [26, 136]], 1, 'g').shape([[34.6, 129], [38, 129], [43, 132], [39, 132.4], [36, 131.4]], 'g', 'g');
  };
  const side = (p, s, x, y) => { p.go(.8); p.shape([[x, y - 7], [x + 2, y - 3], [x + 2.4, y + 2], [x + .6, y + 6], [x - 1.6, y + 3], [x - 2, y - 2]], raw(.2, s), 'k'); p.ink([[x, y - 7], [x, y - 9]], 2, 'g').ink([[x, y + 5], [x + 1, y + 9]], 1, 'g').ink([[23, 82], [21, 84]], 1, 'g'); };

  // a flower in blue and madder, of two rings of petals round a yellow eye
  const GREAT = turned(`
............rrr..............
............rbbrr.rbbr.......
...........rbbbbrbbbbbrrrr...
......rrrrrrbbbrbbbbbrrrrr...
......brbbrbbbbrrbbbbrrbbrr..
.....rbbrbbrbbbbrbbbrrbbbrr..
....rrrbrrrrrrrrrrrrrrrrrbrr.
...rrrrbrrrrrrrrrrrrrrrbbbrr.
..rrbbbrrrrrbbbrbbbrrrrbbbbr.
..rbbbbrrrbbbbbrbbrrbbrbbbbr.
..rbbbbrrrbbryyyyrrrbbbrbbbr.
..rbbbbrrrbbbyyyyyrrrbbbrbbrr
..rrbbbbrrbbbbryyyyrrrbbbrbrr
...rrrbbbrrbbbryyyyrrrbbbrbrr
...rrrbbbrrbbbrryyyrrrrbbrbb.
..rbbbrrrrrbbbrryyyrrrrbbbbb.
.bbbrrrrrrrrbbrryyrrrrbbbrrr.
rbbbrrrrrrbbbrrrrrrrrbbbrrrbr
.rbbrrrrbbrrrrrrrrrrbbbrrrbbr
..rbbbrrrbrrrrrrrrrbbbrrrbbbr
..rbbbrrrbbrrrrrrrrrrrrrbrbbr
..rbbbrrrbbrrrrrrrrrrrrrbbrr.
..rrbbbrbbbrrrrrrrrrrrrrbbr..
...rrbbbbbrbbrrrrrrrrrrbbbr..
....rrrrrr.rbbrbbbbrrbrrbbr..
..........rbbbbbbbbrbbrbbrr..
...........rbbbbbbbbbr.rbbr..
..........rrbbbbbbbbbrr.rr...
...........rbbbrbbbbrr.......
............rrr.rbbbr........`), petal = s => (c, i) => { const e = spot(i, s, 91); return c == 'r' ? e < .36 ? 'd' : e < .62 ? 'A' : e < .64 ? 's' : e < .76 ? 'q' : 'B' : c == 'b' ? e < .2 ? 'n' : e < .28 ? 'u' : e < .3 ? 'l' : c : c == 'y' ? e < .4 ? 'e' : e < .52 ? 'S' : e < .6 ? 'r' : c : c; };
  const wild = (p, x, y) => p.torn(x - 14, y - 13, [...GREAT].map(petal(p.R() * 99 | 0)).join(''));      // 29 by 30 knots, closed petals of blue, each with an edge of madder

  // read off r08 to the right and to the left of a stem
  const STEMS = [lines(`
..............kkkk......
gg...........kkrrrk.....
gg..........kkrrrkkkk...
gg.........kkrrrkggkk...
gg.........krrrkkcgkk...
gg..g.....krrrkkccckk...
gg.gg....krrrkkccccck...
gggg...kkrrrkkcccccgk...
gggggg.krrrkkccccccgkk..
ggggg.krrrrkccccccckkk..
ggggg.krrrkkckcckccgkk..
ggggg..kkkkkckcckccggk..
ggggg......gkckcckcggkk.
gggg........gkckckcggkk.
gg...........kckcckggkkk
gg...g.......gkkkcckggg.
gg...gg........gkckkggg.
gg...ggg.......gggggggg.
gg....ggg......gggggggg.
gg....gggg.....ggkgggggg
gg....gggg.....gggggkgg.
gg.....gggg....gggggg...
gg.....gggg.....ggg.gg..
gg.....ggggg.....g.g....
gg.....ggggg..gg.g..ggg.
gg......gggg...gg...ggg.
gg......kkook...ggg.....
ggg...ggroorok..ggg.....
ggg..gkroorrok..ggg.....
ggg..gkorroork..cgg.....
ggg...gkroorrk..cgg.....
ggg....gkorrok...gg.....
ggg.....gkrokg..cgg.....
gggg.......kggg.c.gg....
gggg..gggggggg..c.gg....
......ggggggg.....gg....
..................gg....`), lines(`
...............kkk......
gg............krrrkk....
gg...........krrrrkkk...
gg..........krrrrkgkk...
gg..........krrrkkcgk...
gg.........krrrkccccgk..
gg..g.....krrrkccccckk..
gg..gg...krrrkcccccckk..
ggggg...krrrkccccccckk..
gggggk.krrrkccccccckkk..
ggggg..krrrkckcckcckkk..
ggggg...kkkkckcckcckgk..
ggggg.....gkckcckcckgk..
gggg.......gkckcckckgg..
gg..........kkkcckckgkk.
gg...gg......gkgccckggk.
gg...ggg......ggkckkgg..
gg...ggg......gggggggg..
gg...ggg......ggggggggg.
gg...gggg.....ggggggggg.
gg...gggg.....gggggggg..
gg...ggggg....ggggggg...
gg...ggggg....gggggg....
gg...ggggg....ggggg.gg..
gg...ggggg....gggg.gg...
gg....gggg..g.ggg...g...
gg...kkook....ggg.......
ggg.gkroorok..ggg.......
ggg..kororrkg.ggg.......
ggg...rroorokkcgg.......
ggg..kkorrookgcgg.......
ggg....korokkg.gg.......
ggg...gkkkkggg.gg.......
gggg.gggggggg..gg.......
gggg...ggggggg.ggg......
.........gggg..ggg......
................gg......`)];
  // half of a vase with the ladder stem, birds on cups and roses
  const ladder = (p, F, s) => {
    p.go(.5); // a pair of dark birds with raised wings
    p.sew(8, 5, FLYING);
    p.go(.6); // a hen
    p.sew(31, 8, HEN);
    p.go(); bud(p, 25, 28, 3.6, 5.6, 'r', s); p.ink([[25, 34], [25.6, 38]], 2, 'g').ink([[26, 37], [29, 36.2], [31.6, 37.2], [33.6, 38], [33.6, 40]], 1, 'g').ink([[31, 35], [33, 32.6], [36, 31.6], [40, 31.8], [42.6, 33.6]], 1, 'g'); p.shape([[36, 37.6], [39.6, 37], [39.4, 39.4], [36.6, 39.6]], 'G', 'g'); p.shape([[40.6, 33.4], [44.6, 34.4], [45, 38], [41.6, 38.4]], fleck('g', 'G', .3, s), 'g'); p.ink([[26, 37], [24.4, 41], [22.6, 44], [21.6, 47]], 1, 'g');
    p.go(); p.shape([[44, 33], [48, 31.6], [51, 35], [51, 39], [47, 38.6], [44.6, 36.4]], raw(.25, s), 'g'); p.ink([[42, 32], [44, 34]], 1, 'g');
    p.go(.6); p.shape([[8.6, 23], [12, 23], [13, 28], [12, 34], [10, 31]], fleck('g', 'G', .4, s), 'g');
    // stem, red bar, the pale half wing under it, the broken leaf beside it and the small rose below, by rows
    p.go(0); STEMS[p.R() < .5 ? 1 : 0].forEach((l, v) => [...l].forEach((c, u) => { if (c != '.' && ((l[u + 1] || '.') != '.' || p.R() > .12)) p.put(u, v + 29, c == 'g' && u < 2 ? c : c == 'g' && u > 1 && p.R() < .06 ? 'n' : c == 'c' && p.R() < .08 ? 'h' : c == 'o' ? 'q' : c == 'r' ? (e => e < .3 ? 'd' : e < .5 ? 'A' : 'q')(p.R()) : c == 'k' && u > 15 && p.R() < .5 ? 'x' : c); })); p.box(0, 30, 1, 62, 'g').box(0, 57, 2, 62, 'g'); p.shape([[17, 65], [20, 67], [18.6, 71], [16.6, 70]], fleck('g', 'G', .35, s), 'g');
    p.go(.4); p.shape([[22, 47], [24.4, 45], [27.4, 46], [30.4, 45.8], [29.2, 49], [28.4, 52], [25.4, 53.2], [22, 52.4]], (u, v) => abs(u - 25.8) < 2.6 && abs(v - 49) < 2.7 ? spot(u, v, s) < .2 ? 'd' : 'r' : 'g', 'g'); p.ink([[24, 51], [20, 53]], 1, 'g').ink([[27, 53], [27, 55]], 1, 'g');
    p.shape([[27.8, 57.4], [31, 57], [32.4, 58.6], [28.8, 59.4]], 'G', 'g');
    p.go(.5); wild(p, 46.6, 51);
    p.go(.6); // a bird on a cup
    p.sew(18, 55, PERCHED);
    p.shape([[26, 77], [39, 77], [38.6, 82], [36, 88], [33, 93], [31.6, 93], [29, 88], [26.4, 82]], (u, v) => { const e = spot(u, v, s); return v < 83 ? e < .6 ? 'P' : 'p' : v < 85 ? e < .5 ? 'p' : 'r' : e < .16 ? 's' : e > .7 ? 'd' : 'r'; }, F[2]);
    p.shape([[22.6, 75], [27, 72.4], [30, 74], [38, 74], [42.4, 75.6], [38.4, 79], [26, 79]], fleck(F[1], F[0], .4, s), F[2]); p.ink([[26, 78], [39, 78]], 1, 'n');
    p.both(() => 0); p.shape([[25, 84], [27, 85], [30, 90], [32, 94], [32, 98], [30.6, 96], [26.6, 90]], fleck('g', 'G', .3, s), 'g'); p.shape([[40, 84], [38, 85], [35, 90], [32.6, 94], [32.6, 98], [34, 96], [38.6, 90]], fleck('g', 'G', .3, s), 'g');
    p.go(.7); // a pendant under the flower
    p.ink([[47, 66], [47, 78]], 2, 'g'); p.shape([[43.6, 68.4], [46.4, 67.6], [48, 70], [46, 71.8], [43.6, 71.2]], 'g', 'g'); p.shape([[52.6, 67.4], [52.6, 71], [50, 75], [48.4, 72], [49.6, 69.8]], fleck('g', 'G', .3, s), 'g'); p.shape([[50, 63], [53, 63.2], [51.4, 64.6]], 'G', 'g'); p.ink([[51, 69], [54, 66.6], [60, 65]], 1, 'g', 1); p.shape([[45, 77], [50, 77], [50.6, 81], [49, 85], [46.6, 85], [45, 81]], raw(.3, s), 'k'); p.sew(45, 85, '.gkg. g.g.g g.g.g ..g.g');
    p.go(.7); p.leaf(33, 101, 25.4, 98.6, 3.2, -1, fleck('g', 'G', .3, s)).leaf(31, 100.6, 40, 97, 3, 1.2, fleck('g', 'G', .3, s)).ink([[28, 98], [28, 96]], 1, 'g').ink([[26, 100], [25, 102]], 1, 'g').ink([[37, 101], [38, 102]], 1, 'g'); bud(p, 34.5, 107, 1.8, 1.8, 'd', s).ink([[37, 108], [39, 109]], 1, 'g'); p.shape([[24, 107], [26.6, 106], [27, 109.4], [25, 110.6]], fleck('d', 'r', .5, s), 0, 1); p.ink([[24, 102], [26, 105]], 1, 'g'); p.shape([[30, 111], [32.6, 111.6], [37, 116.6], [31, 115.6]], fleck('G', 'h', .3, s), 'g'); p.ink([[23, 82], [21, 84]], 1, 'g');
    p.go(.8); p.shape([[28, 116], [30, 118.6], [30, 122.4], [27, 121]], 'g', 'g').low(1).shape([[23, 135], [27, 135.4], [31.4, 138.8], [26, 139]], fleck('g', 'G', .4, s), 'g');
    // a pointed, leafy blossom
    p.shape([[21.6, 116], [25, 117.4], [27, 120.6], [30, 120.8], [30, 124.6], [32, 126.6], [34.6, 128], [31.6, 131], [29, 131.4], [29.6, 135], [26, 134.6], [22, 134.6], [20, 131.6], [17, 131], [15, 128.6], [12.4, 127], [14.6, 124], [15, 121], [18.6, 120], [19.4, 117]], (u, v) => { const e = spot(u, v, s), z = ((u - v * .12 + 20) % 4.4) / 4.4; return v > 129 && v < 131 && u > 19 ? e < .6 ? F[2] : F[1] : v > 121 && v < 129 && z < .46 && u > 16 && u < 29 || v > 130 && z > .4 && z < .86 || v < 121 && z > .3 && z < .7 ? e < .8 ? F[0] : F[1] : e < .18 ? 'm' : e < .46 ? F[2] : e < .62 ? 'r' : F[1]; }, F[2] == 'd' ? 'r' : F[2]).low(0);
  };

  /* the lotus in its blue vase between two others, on its own axis; three buds stand above it */
  const lotus = (p, s) => {
    p.go(.6); p.both(e => { p.shape([[5.4, 14], [8, 10.6], [12, 9.6], [15, 12], [13, 16], [9, 17.6]], raw(.2, s), 'g'); p.ink([[8, 17], [5, 21], [2, 23]], 1, 'g', 1); }); bud(p, 0, 11.6, 2, 3.8, 'r', s); p.ink([[0, 16], [0, 24]], 1, 'g');
    p.shape([[-4, 23], [0, 20.6], [3, 23], [3.6, 28], [1, 31], [-2.6, 30]], fleck('g', 'G', .5, s), 'g');
    p.go(.6);
    p.low(1);
    p.shape([[0, 92], [6, 92.4], [9.6, 96], [12, 100], [14, 105], [12.6, 109], [12, 114], [8, 116], [-8, 116], [-12, 114], [-12.6, 109], [-14, 105], [-12, 100], [-9.6, 96], [-6, 92.4]], 'k', 0, 1);
    p.both(() => { // petals behind the pale heart, dark and red by turns, their tips bent over; first those behind
      p.shape([[1.4, 100], [1.8, 94], [3, 91.6], [6, 90.4], [9, 89.6], [11.4, 92.4], [9.4, 93], [9.6, 96], [9, 100], [6, 101.6]], fleck('g', 'G', .35, s), 'g', 1);
      p.shape([[7.6, 100.6], [9, 96.4], [11.4, 94.6], [15.6, 95], [15.8, 97], [13.6, 98.8], [13, 102], [10.6, 105.6]], fleck('r', 'd', .12, s), 'k', 1);
      p.shape([[9.8, 108.6], [11, 104], [13, 101], [16.4, 101], [19.2, 103.2], [16.4, 104.6], [16, 108], [12, 110.4]], fleck('g', 'G', .35, s), 'g', 1);
      p.shape([[8.6, 115.8], [9.8, 111.6], [12.6, 108.8], [16, 107.8], [19.4, 111.4], [16, 112.4], [13, 115.8]], fleck('r', 'd', .12, s), 'k', 1);
      p.oval(2.2, 97.6, 1.2, 1.4, 'r', 'd');
    });
    p.shape([[0, 88.2], [1.6, 90.4], [3, 92.4], [2.2, 95], [.8, 97], [-.8, 97], [-2.2, 95], [-3, 92.4], [-1.6, 90.4]], fleck('r', 's', .1, s), 'k', 1);
    // the vase: a slender funnel with a drooping rim
    p.shape([[0, 117.6], [4, 115.2], [8, 115.2], [10.6, 118.6], [8.4, 118.2], [6.4, 119.2], [5, 122], [3.2, 124.6], [1.8, 126], [2, 130.4], [-2, 130.4], [-1.8, 126], [-3.2, 124.6], [-5, 122], [-6.4, 119.2], [-8.4, 118.2], [-10.6, 118.6], [-8, 115.2], [-4, 115.2]], (u, v) => { const e = spot(u, v, s); return e < .25 ? 'n' : e > .95 ? 'l' : 'b'; }, 'n', 1);
    p.shape([[0, 99.4], [4, 100.2], [7.4, 102.6], [9.6, 106], [10, 109.6], [9, 113.2], [6.6, 115.2], [2, 115.4], [1.4, 118], [0, 119], [-1.4, 118], [-2, 115.4], [-6.6, 115.2], [-9, 113.2], [-10, 109.6], [-9.6, 106], [-7.4, 102.6], [-4, 100.2]], (u, v) => {
      const a = abs(u), e = spot(u, v, s), d = hyp(u, v - 116.4);
      if (d < 7.6) return d > 6 ? e < .75 ? 'r' : 'd' : a < 1.6 && v > 113 ? 'P' : e < .5 ? 's' : e < .68 ? 'P' : 'r';
      return floor(v * .88 + a * .92 + .3) % 3 == 1 ? e < .86 ? e < .62 ? 'r' : 's' : 'S' : e > .97 ? 's' : 'S';     // slanting lines that meet on the axis
    });
    // the knob it stands on
    p.shape([[-1.6, 130], [1.6, 130], [4, 133.4], [-4, 133.4]], (u, v) => abs(u) < 1.6 ? 'r' : 'k', 0, 1).ink([[-4, 133.4], [4, 133.4]], 1, 'k').ink([[-4, 134.4], [4, 134.4]], 1, 'i').ink([[-5, 135.6], [5, 135.6]], 1, 'k');
    p.shape([[-4.6, 136.6], [4.6, 136.6], [5.6, 139], [4.6, 142.6], [-4.6, 142.6], [-5.6, 139]], (u, v) => (abs(u) - v * 1.2 + 300) % 3.6 < 1.6 ? 'r' : 'S'); p.both(() => p.ink([[5, 135.6], [6.4, 138], [6.4, 140], [5, 142.6]], 1, 'k')); p.low(0);
  };
  /* a bough beside the lotus, read off r08 by rows of knots, the one on its left and the one on its right: a small crown, out of it pointed
     leaves with ground between them; the lowest ends free */
  const BOUGHS = [back(lines(`
.........kkkkk......
.......kkggghk......
......kggggggkk.....
.....kggggggggk.....
...kkggggggghggk....
kkkkkgggggggggggk...
kkghhgg.kggggggggkk.
..kkkkk..kkggggggg..
......kggk.kggggkkk.
.....kggkkk.kgggkkkk
....kghgkkkg.k......
...kghhgkkkggggk....
..kggggk..kkgggkkkk.
.kkggkk...kkgggkkk..
kkggkk....kkkggggkk.
kkkk......kgk..kkk..
..........kggk......
..........kgggk.....
..........kggggk....
...........kgggkk...
............kgggkk..
.............kgggkk.
...............kkk..`)), lines(`
.......kkkkk........
.......kgggkk.......
......kgggggk.......
.....kggggggkk......
....kggggggggkkk....
....gggggggggggggkk.
....gggggggggkgggggk
kkkggggkkg..kkkggkk.
.kkkgggkkggg.kk.....
..kkkk.kkgggk.......
.......kkhggggk.....
......kgkkhgggggk...
.....kggkkkkgggggk..
....kgggkk..kkghgkk.
.kkkggkkkk....kgkkkk
kkkggkk.kkk....kkk..
.kkkk...kgk.........
.......kggk.........
......kgggk.........
.....kggggkk........
.....kgggk..........
...kggggk...........
..kkkkk.............`)];
  // drawn last of all: a knot of ground stays free round every bough, whatever lies beside it
  const bough = (p, s, A, B, first) => {
    const [x, y, f] = p.here(0), L = BOUGHS[p.R() < .25 ? 1 - first : first], ju = round((p.R() - .5) * 1.2), I = no.i; let d = 0;
    L.forEach((l, v) => { if (p.R() < .22) d = round((p.R() - .5) * 2); [...l].forEach((c, u) => {
      if (c == '.') return;
      const a = x + f * (u + ju + d + (L == BOUGHS[1] ? 8 : 6)), b = y + 111 + v, i = (b + Y) * W + a + X; if (a < 1 - X || a > X - 1 || b < 1 - Y || b > Y - 1) return;
      if (v < 7) { if (B[i] != I) return; } else for (let q = -1; q < 2; q++) for (let r = -1; r < 2; r++) if (B[i + q * W + r] != I) return;      // the crown may touch the lotus, as in the real one
      const e = spot(a, b, s); p.at(a, b).put(0, 0, c == 'k' ? e < .16 ? 'n' : e < .32 ? 'x' : e < .55 ? 'g' : 'k' : c == 'h' ? e < .6 ? 'h' : 'G' : e < .04 ? 'W' : e < .5 ? 'G' : e < .62 ? 'k' : 'g');
    }); });
  };
  // from the three buds a bough bends down towards the great birds
  const bend = (p, s) => { p.go(.5); p.shape([[-2, 26], [-7, 29], [-10, 33], [-11, 39], [-8.4, 41], [-6.4, 34], [-2, 31]], fleck('g', 'G', .4, s), 'g'); };

  const field = (A, box) => {
    const p = pen(A, box), R = rng(8), P = 113, Q = 126.43, low = [];
    // rose in two pots: one bluish, one like brick; F: light, middle, dark
    const pots = [['P', 'p', 'q'], ['R', 'r', 'd'], ['R', 's', 'd']], y = r => round(-556 + Q * r);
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
      p.at(x, y(r)); if (r) crown(p); head(p, s, kind, !r); pomes(p, F(1), s, ...turn[r] ? [pots[F(1) == pots[2] ? 1 : 2], turn[r]] : []); vase(p, s);
    }
    { const B = A.slice(); for (const [x, y, f, s] of low) { p.at(round(x), y, f); bough(p, s, A, B, f > 0 ? 1 : 0); } }
    // the green is a black green: blue black at the rim in places, single brownish knots in it
    { const [x0, y0, x1, y1] = box, dark = new Uint8Array(256); for (const c of 'gGknhWwDx') dark[no[c]] = 1;
      for (let y = max(y0, 1 - Y); y < min(y1, Y - 1); y++) for (let x = max(x0, 1 - X), i = (y + Y) * W + x + X; x < min(x1, X - 1); x++, i++) { const c = A[i]; if (c != no.g && c != no.G) continue; const rim = !dark[A[i - 1]] || !dark[A[i + 1]] || !dark[A[i - W]] || !dark[A[i + W]], e = spot(x, y, 87); if (rim ? spot(x >> 2, y >> 2, 88) < .36 && e < .8 : e < .03) A[i] = rim ? e < .2 ? no.n : no.x : no.W; } }
  };

  /* ---------- the border */
  const SIDE = { cord: 5, l0: 2, g0: 3, b0: 13, l1: 1, g1: 3, w0: 1, u0: 1, s0: 5, main: 24, s1: 5, u1: 1, w1: 1, g2: 3, b1: 14, l2: 1, g3: 3 }, HEAD = { ...SIDE, cord: 4, l0: 1, b0: 11, b1: 13, u0: 1, s0: 5, u1: 1, s1: 5 }, FOOT = { ...SIDE, cord: 4, l0: 1, g0: 4, b0: 16, g3: 4, u0: 1, s0: 6, u1: 1, s1: 6, b1: 15 };      // the foot is the broadest
  const deep = o => Object.values(o).reduce((a, b) => a + b);
  const border = A => {
    const R = rng(12), p = pen(A, [-X, -Y, X, Y]);
    // where each stripe begins and ends, from outside: long sides, head, foot
    const from = {}; { let a = 0, b = 0, c = 0; for (const k in SIDE) from[k] = [a, a += SIDE[k], b, b += HEAD[k], c, c += FOOT[k]]; }
    // of a stripe on side s: its breadth, its outer line, and from where to where it runs along the side
    const span = (k, s) => { const [a, a1, b, b1, c, c1] = from[k]; return s % 2 ? [a1 - a, X - a, ...(s == 1 ? [b1 - Y, Y - c1] : [c1 - Y, Y - b1])] : s ? [b1 - b, Y - b, a - X, X - a] : [c1 - c, Y - c, a - X, X - a]; };
    /* a stripe on four sides by a rule f(t, d, side): t along the side from its middle, d from the outside inwards.
       The ends run through to the corner, the long sides stand between them */
    const stripe = (k, f) => {
      for (let s = 0; s < 4; s++) {
        const [D, e, t0, t1] = span(k, s);
        p.at(0, 0, 1, s); // outside below
        for (let d = 0; d < D; d++) for (let t = t0; t <= t1; t++) { const c = f(t, d, s, D); if (c) p.put(t, e - d, c); }
      }
    };
    const plain = (k, c) => stripe(k, () => c);
    // cords and ends are drawn thread by thread in `edge`
    plain('l0', 'k');
    // small squares of worn madder between dark lines, a light point in most; at the head nearly black, with single points
    const blocks = s0 => (t, d, s, D) => {
      const f = spot(t, d, s + 5), M = D >> 1;
      if (s == 2) { const k = ((t + s0) % 4 + 4) % 4, e = spot(floor((t + s0) / 4), s, s0); return !s0 && !d ? 'k' : k < 2 || d != M && f < .6 ? f < .2 ? 'D' : 'k' : d == M ? k == 2 ? e < .8 ? 'P' : 'B' : e < .4 ? 'q' : 'D' : 'd'; }
      const z = s ? 3.7 : 3.2, n = floor((t + s0) / z), k = floor(t + s0 - n * z), e = spot(n, s, s0); if (!k) return f < .2 ? 'D' : 'k';
      if (s) { // each block its own: dark or worn, two or three light flecks at its edges
        const g = spot(n, s + 7, s0), a = floor(e * 9) % D, b = floor(g * 9) % D, u = 1 + floor(g * 2.4), w = 1 + floor(e * 2.6); if (e > .86 && k > 2) return 'D';
        return d == a && k == u || d == b && k == w && e < .75 ? f < .3 ? 'S' : f < .75 ? 'P' : 'T' : g < .16 && d == b ? 'T' : f < .16 ? 'D' : f < (g < .4 ? .55 : .3) ? 'A' : f < .62 ? 'd' : 'B';
      }
      if (!s && f < (s0 ? .34 : .55)) return f < .3 ? 'W' : 'D';
        if (d == M && e < .85 && k == (s ? 1 + (e < .4) : 1) || d == M - 1 && s && e < .3 && k == 1) return e < .14 ? 'S' : f < .6 ? 'P' : 'T';
      return f < .14 ? 'D' : f < .4 ? 'A' : f < .6 ? 'd' : f > .95 ? 'T' : s ? 'B' : 'M';
    };
    stripe('g0', blocks(0)); stripe('g1', blocks(1)); stripe('g2', blocks(2)); stripe('g3', blocks(4)); plain('l1', 'k'); plain('l2', 'k'); for (const k of ['w0', 'w1']) stripe(k, (t, d, s) => { const e = spot(t >> 1, s, k == 'w0' ? 61 : 62); return spot(t, s, 63) < .035 ? 'Y' : s == 2 ? e < .16 ? 'h' : e < .4 ? 'F' : e < .7 ? 'c' : 'e' : e < .05 ? 'h' : e < .2 ? 'c' : e < .5 ? 'e' : 'i'; });
    // an unbroken blue line, darker and lighter in soft passages; short teeth stand on it, between them red hooks round a light point
    const blue = (t, d, s) => { const e = spot(t, d, s), z = spot(t, d, s + 33), f = sin(t / 19 + s * 2 + 1) + sin(t / 7.3 + s) * .6 + (e - .5) * 2.4; if (!s) return z < .24 ? 'x' : z < .42 ? 'n' : f < 0 ? 'z' : z < .6 ? 'b' : 'z'; return z < (s == 2 ? .42 : s ? .36 : .3) ? z < .12 ? 'k' : 'x' : f < (s == 2 ? .6 : .1) ? 'n' : z > (s % 2 ? .8 : .55) ? s ? 'X' : 'z' : f < 2 ? 'b' : s % 2 ? 'u' : 'U'; };
    stripe('u0', blue); stripe('u1', blue);
    /* slim slanting strokes, six knots from one to the next: light, madder, blue, madder; the deeper, the narrower the blue. The last row is an unbroken
       thread of ground, and only behind it stand the dotted line and the half rounds */
    const STROKE = ['rbbbbb', 'irbbbr', 'irrbbr', 'iirbbr'], FEET = ['rbbbbb', 'rrbbbb', 'irrbbr', 'iirbrr', 'iirbrr'], BROAD = ['bbbbbb', 'irbbbr', 'irrbbr', 'iirbrr'];
    const slant = r => (t, d, s, D) => {
      const e = r ? D - 1 - d : d, a = spot(t, d, s + 70); if (e == D - 1) return a < .16 ? 'e' : a < .19 ? 'Y' : 'i';
      let y = s == 1 ? t : -t; if (!(s % 2)) { const turn = s ? !r && t > -4 : t > 0, m = s ? t + 4 : t; y = ((s == 2) == !r) != turn ? m : -m; }      // the slant turns at the middle: in both bands of the foot, in the outer one of the head
      const q = ((y + e + (spot(floor((y + e) / 6), s, r + 9) < .3 ? 1 : 0)) % 6 + 6) % 6, c = (s == 2 ? BROAD : s ? STROKE : FEET)[min(s ? 3 : 4, e)][q];
      return c == 'b' ? blue(t, d, s) : c == 'r' ? s % 2 ? a < .3 ? 'd' : a > .9 ? 's' : 'B' : s ? a < .3 ? 'D' : a < .62 ? 'A' : a < .82 ? 'd' : 'B' : a < .3 ? 'D' : a < .5 ? 'A' : 'M' : a < .15 ? 'e' : c;
    };
    stripe('s0', slant(0)); stripe('s1', slant(1));
    /* the white stripes: dark drops with a small window, a stem on both sides, a free dark star beside the inner one. On the long sides and at
       the head a broad stem on the outer line, a ring, and a point that reaches the inner line; at the foot slender drops with high white bottles */
    const ring = [[0, 1.5], [2.6, 1.5], [3.2, 2.6], [4.2, 3.5], [8, 3.5], [9, 2.6], [10, 1.5], [11.6, 1.2], [12.2, .6], [99, .6]], drop = [[0, 1.8], [1, 1.5], [3, 1.5], [4, 2.5], [5.4, 3.6], [8.4, 3.7], [10.2, 2.8], [11.6, 1.5], [13.2, .7], [99, .6]], wide = (l, d) => { let i = 1; while (l[i][0] < d) i++; const [a, p] = l[i - 1], [b, q] = l[i]; return p + (q - p) * (d - a) / (b - a); };
    const STAR = ['.kk. krrk .kk.', '.k. krk kkk', '.kk. kkrk .kk.', '.kk krk kk.'];
    const beads = (k, long0, foot, head) => {
      plain(k, 'i');
      for (let s = 0; s < 4; s++) {
        const long = s % 2, [D, e, t0, t1] = span(k, s), n = round((t1 - t0) / (long ? long0 : s ? head : foot)), l = (t1 - t0) / 2, z = 14 / D, back = k == 'b1' && !s, line = s ? ring : drop, mid = s ? 6.1 : 6.9;      // the inner row at the foot has its necks inwards
        for (let i = 0; i < n; i++) {
          // the inner row at the head is of dull navy and black by turns
          const blue = k == 'b1' && s == 2 && i > 3, x = round(t0 + (i + .5) * 2 * l / n), c0 = R(), K = blue ? (i + (c0 < .3)) % 3 < 2 ? 'X' : 'x' : s == 2 ? c0 < .4 ? 'x' : c0 < .7 ? 'g' : 'k' : !s ? c0 < .15 ? 'g' : 'k' : c0 < .22 ? 'g' : 'k', M = blue ? 'x' : s == 2 ? c0 < .6 ? 'k' : 'D' : (R(), 'D'), w = R() * .5 - .25, y = (R() - .5) * .8, slit = R(), pane = R() < .12 ? 'C' : R() < .3 ? 'e' : 'i', u1 = R() < .5 ? -1 : 0;
          const lay = d => back ? e - D + 1 + d : e - d;
          p.at(x, 0, 1, s);
          for (let d = 0; d < D; d++) for (let u = -4; u <= 4; u++) {
            const v = (d + .5) * z + y, q = abs(u + w), h = wide(line, max(0, v)); if (q > h) continue;
            if (s) { // the dyes lie mixed knot by knot in every ring, the stem is nearly black
              const a = spot(u, d, i + s * 90), body = v > 3 && v < 10.4, deep = q < h - .9;
              p.put(u, lay(d), s == 2 ? blue ? a < (body ? .2 : .1) ? 'X' : a < .5 ? 'n' : a < .74 ? 'x' : 'k' : a < .1 ? 'n' : a < .22 ? 'D' : a < .5 ? 'x' : a < .7 ? 'g' : 'k' : !body ? a < .12 ? 'g' : 'k' : deep ? a < .24 ? 'D' : a < .42 ? 'A' : a < .47 ? 'd' : a < .6 ? 'g' : 'k' : a < .72 ? 'k' : a < .86 ? 'g' : 'D'); continue;
            }
            p.put(u, lay(d), v > mid - 3 && v < mid + 3 && q < h - .7 && spot(u, d, i + s * 90) < .6 ? M : K == 'g' ? spot(u, d, i) < .45 ? 'g' : 'k' : spot(u, d, i) < .1 ? 'g' : K);
          }
          // its window, two knots by two or three; one in four nearly closed
          const m = round((mid - y) / z - .5);
          if (s) { const o = D - 4, S = STAR[floor(R() * 4)], q = s == 2 || slit < .1 ? 1 : 2, a = slit > .55 ? 3 : 2; for (let d = 0; d < q; d++) for (let u = 0; u < a; u++) if (spot(u, d, i + 7) > .06) p.put(u + (a == 3 ? -1 : u1), lay(m - (q > 1 ? 1 : 0) + d), pane); p.at(round(x + l / n), 0, 1, s); S.split(' ').forEach((l, v) => [...l].forEach((c, u) => { if (c != '.') p.put(u - (l.length >> 1), lay(o + v), c == 'r' ? s == 2 || spot(u, v, i + 5) < .5 ? 'D' : 'A' : blue ? spot(u, v, i) < .4 ? 'n' : 'x' : spot(u, v, i) < .16 ? 'D' : spot(u, v, i) < .28 ? 'g' : 'k'); })); continue; }
          const h = slit < .25 ? 0 : slit < .6 ? 1 : 2; for (let d = 0; d <= max(h, slit < .12 ? 0 : 1); d++) for (let u = 0; u < (slit < .25 ? 1 : 2); u++) if (h < 2 || d || u || c0 < .5) p.put(u + u1, lay(m - 1 + d), pane);
          p.at(round(x + l / n), 0, 1, s); // the star: free, a knot of ground round it
          const S = ['.k. krk .k.', 'kk. krk .kk', '.kk krk .k.'][floor(R() * 3)].split(' '), o = D - S.length - 1;
          S.forEach((l, v) => [...l].forEach((c, u) => { if (c != '.') p.put(u - (s ? 2 : 1), lay(o + v), c == 'r' ? R() < .25 ? 'A' : 'D' : K); }));
        }
      }
    };
    beads('b0', 8.6, 9.4, 9); beads('b1', 8.6, 9.3, 8.9);

    /* the main stripe. One set of figures along the stripe, u across it from its middle line, v along it: a palmette like a face, a dark tree,
       flowers in madder, flowers in blue, a fringed square with a rose eye */
    // eight petals round a heart, by rows of knots
    const PETALS = ['..ccjcc..', '.jccjccj.', 'ccjcjcjcc', 'cccjmjccc', 'jjjmmmjjj', 'cccjmjccc', 'ccjcjcjcc', '.jccjccj.', '..ccjcc..'], DOTS = ['..cc.cc..', '..ccjcc..', 'ccj...jcc', 'cccmmmccc', '.j.mmm.j.', 'cccmmmccc', 'ccj...jcc', '..ccjcc..', '..cc.cc..'];
    let end = 0;        // 0 long sides, 1 head, 2 foot: the head darker, the foot greyer
    const flower = (x, y, c, m, r, s) => (c == 'u' ? PETALS : DOTS).forEach((l, v) => [...l].forEach((a, u) => { const e = spot(u + x, v + y, s); if (a != '.') p.put(x + u - 4, y + v - 4, a == 'm' ? c != 'u' && e < .3 ? 'n' : m : a == 'j' ? c != 'u' ? e < .5 ? 'T' : 'e' : end == 1 ? e < .4 ? 'h' : e < .75 ? 'c' : 'U' : e < .4 ? 'f' : e < .85 ? 'e' : 'V' : c == 'u' ? end == 2 ? e < .36 ? 'z' : e < .8 ? 'U' : 'V' : end ? e < .42 ? 'U' : e < .7 ? 'V' : e < .9 ? 'n' : 'u' : e < .45 ? 'b' : e < .66 ? 'n' : e > .96 ? 'l' : 'u' : end ? e < .3 ? 'd' : e < .8 ? 'H' : 'B' : e < .2 ? 'd' : e > .85 ? 's' : 'r'); }));
    const FACE = `
...................
...................
.......k.r.k.......
.....r.k.r.k.r.....
...k.r.k.r.k.r.k...
...r.kkkkkkkkk.r...
.k..kkrrrkrrrkk..k.
...krkrrrkrrrkrk...
..krrkrrrkrrrkrrk..
.kkrrkkkkkkkkkrrkk.
.krrrkkrrrrrkkrrrk.
.kkkkkrfffffrkkkkk.
.krrkrfffffffrkrrk.
.kkkrfkkkffkkfrkkk.
.krrrfkkkffkkfrrrk.
.krrrkrfffffrkrrrk.
.kkkkkrffffhrkkkkk.
.krrrkrffhffrkrrrk.
.krrrkkrfhfrkkrrrk.
.kkkkkkrfffrkkkkkk.
.kFFFFFkkrkkFFFFFk.
.kFFFFFkkkkkFFFFFk.
.kkkkkkkkkkkkkkkkk.`.slice(1).split('\n').join(' ').replaceAll('r', 'B');
    const face = s => {
      p.sew(-9, -15, end ? [...FACE].map((c, i) => c == 'F' ? (e => e < .2 ? 'c' : e < .62 ? 'h' : 'F')(spot(i, s, 18)) : c == 'B' ? (e => e < (end == 1 ? .2 : .3) ? end == 1 ? 'H' : 'M' : e < .5 ? 'A' : e < .82 ? 'D' : 'k')(spot(i, s, 17)) : c == 'f' && end == 1 ? 'F' : c).join('') : [...FACE].map((c, i) => c == 'F' ? (e => e < .2 ? 'c' : e < .62 ? 'h' : 'F')(spot(i, s, 18)) : c == 'B' ? (e => e < .58 ? 'B' : e < .78 ? 'A' : e < .9 ? 'D' : 'k')(spot(i, s, 17)) : c).join(''));
      for (const e of [-1, 1]) for (let v = -9; v < 8; v++) if (v & 1) p.put(e * 10, v, v & 2 ? 'B' : 'k');      // small steps between the arch and the line
    };
    // the little tree: dark, in tiers with deep notches, read off by rows of knots; free ground round it
    const TREES = [`
.....EEEEEEE.....
....EEEEEEEE.....
...EEEEEEEEE.....
..EEEEEEEEEE.....
.EEEEEEEEEEEE....
.EEEEEEEEEEEE....
.EEE.EEEEEEEEE...
....EEEEEEEEEEE..
...EEEEEE.EEEEE..
...EEEEEEE.EEEE..
..EEEEEEEE.......
.EEEEEEEEEE......
.EEEEEEEEEEE.....
...EEEEEEEEE.....`, `
......EEEE.......
....EEEEEEEE.....
...EEEEEEEEEE....
..EEEEEEEEEEEE...
.EEEEEEEEEEEEE...
.EEE.EEEEE.EEE...
....EEEEEEE......
...EEEEEEEEE.....
..EEEEEEEEEEE....
.EEEEEEEEEEEE....
.EEEEEEEEEEEEE...
..EE.EEEEE.EE....`, `
......EEEEE......
.....EEEEEEE.....
...EEEEEEEEEE....
..EEEEEEEEEEEE...
..EEE.EEEEEEEE...
.....EEEEEEE.....
...EEEEEEEEE.....
..EEEEEEEEEEEE...
.EEEE.EEEEEEEE...
.EEE.EEEEEE.EE...
...EEEEEEEEE.....
..EEEEEEEEEEE....
..EEE.EEEE.EE....`].map(t => t.slice(1).split('\n').join(' '));
    // at the ends a long branch lies along the border, its sharp leaves swept away from the knob (r03, r07)
    const BRANCH = [`
......EEEE.......
.....EEEEE.......
.....EEEEEE......
.EE..EEEEEE......
..EEEEEEEEE......
...EEEEEEEEEE....
.....EEEEEEEEEE..
...EEEEEE.EEEEE..
..EEEEEEEE..EEE..
.EEEEEEEEE.......
EEEEEEEEEEEE.....
EE.EEEEEEEEEE....
....EEEE.EEEEE...
...EEE.....EEE...
..EE.........E...`, `
.......EEE.......
.....EEEEEE......
...EEEEEEEE......
..EEEEEEEEEE.....
.EEE.EEEEEEEE....
.....EEEEEEEEEE..
.....EEEEEE.EEEE.
...EEEEEEEE...EE.
..EEEEEEEEE......
.EEE.EEEEEEEE....
.EE..EEEEEEEEE...
....EEEEE..EEEE..
....EEEE.....EE..
...EEE...........
...E.............`, `
......EEEEE......
.....EEEEEEE.....
.....EEEEEEE.....
....EEEEEEEEEE...
...EEEEEEEEEE....
...EEEEEEEEE.....
..EEEEEEEEEE.....
.EE.EEEEEEEEE....
.....EEEEEEEEE...
.....EEEEEEEEEE..
....EEEEEEE..EEE.
...EEEEEEEE......
..EEEE..EEEE.....
..EE......EE.....`].map(t => t.slice(1).split('\n'));
    // under the face: a dark brown red knob, two small red leaves, a blue lozenge free on each side; v from the eyes of the face
    const tree = (s, tall) => {
      if (tall) p.sew(-5, 8, '...kkkkk... ...kDkDk... .kkDDkDDkk. kDDkkgkkDDk kkDkgGgkDkk .kkkgGgkkk. ...kkgkk...').sew(-5, 14, '.rrd.k.drr. rrPrdkdrPrr rrrdkkkdrrr .rr.....rr.');
      else p.sew(-3, 8, '..kkk.. .kDkDk. kDkgkDk kkgGgkk .kkgkk. ..kkk..').torn(-4, 13, '.rr...rr. rrr.k.rrr rrr.k.rrr .r..k..r.');
      for (const e of [-1, 1]) { p.at(0, 0, e); p.sew(tall ? 6 : 5, tall ? 10 : 12, end == 2 ? '..D.. .DzD. DzXzD .DzD. ..D..' : '..D.. .DnD. DbbbD .DbD. ..D..'); }
      p.at(0, 0, -1);
      if (tall) p.sew(-8, 17, TREES[floor(s / 7) % 3]); else BRANCH[floor(s / 7) % 3].forEach((l, v) => [...l].forEach((c, u) => { const e = spot(u, v, s), rim = (l[u - 1] || '.') == '.' || (l[u + 1] || '.') == '.'; if (c == 'E') p.put(u - 8, v + 16, e < (rim ? .5 : .3) ? 'k' : e < .52 ? end == 2 ? 'W' : 'g' : e < .72 ? end == 2 ? 'k' : 'E' : 'G'); }));
      p.sew(-10, 18, '.kk kk.').sew(8, 18, 'kk kk').ink([[6, 30], [9, 32.6]], 1, 'k').ink([[7, 30], [10, 32.6]], 1, 'k'); if (tall) p.sew(-5, 31, 'Bkk .kk .k.'); p.at(0, 0);
    };
    // a dark square with a rose heart; bristles in four groups, dark and red by turns, those towards the lines stand a little off
    const comb = (s, two) => {
      const L = two ? 8.6 : 5;
      p.shape([[-4, -L], [-1, -L - .6], [2, -L], [4.6, -L + 1], [5.4, -2], [5.4, 2], [4.4, L - 1], [2, L], [-1, L + .6], [-4, L - .4], [-5.4, 2], [-5.2, -2]], (u, v) => { const e = spot(u, v, s); return e < .3 ? 'D' : e < .5 ? 'G' : e < .75 ? 'k' : 'g'; }, 'k', 1);
      for (const e of two ? [-4, 4] : [0]) { p.oval(0, e, two ? 3.4 : 2.7, two ? 3 : 2.5, (u, v) => end == 2 ? spot(u, v, s) < .45 ? 's' : 'H' : spot(u, v, s) < .3 ? 'P' : 's', end == 2 ? 'D' : 'B'); if (spot(s, 4) < .6) p.put(0, round(e), 'k'); }
      for (const e of [-1, 1]) {
        for (let i = -2; i <= 2; i++) p.ink([[i * 2, e * (L + 1)], [i * 2, e * (L + (s == 5 && !two ? 1.6 : 2.4) + p.R())]], 1, i & 1 ? 'B' : 'k');
        for (let i = -2; i <= 2; i++) p.ink([[e * 6, i * (two ? 3 : 2)], [e * (6.8 + p.R()), i * (two ? 3 : 2)]], 1, i & 1 && p.R() < .7 ? 'B' : 'k');
      }
      if (!two && !end) { // the long sides (r04): rays all round, thick and dark or madder by turns; the rose stands off the middle, madder beside it
        for (const e of [-1, 1]) for (let i = -2; i <= 2; i++) p.ink([[e * 6, i * 2], [e * (8.4 + p.R() * 1.2), i * 2]], 1, i & 1 ? 'B' : 'k').put(round(e * 8), i * 2 + 1, i & 1 ? 'k' : 'D');
        for (let u = -7; u <= 7; u++) { const c = u & 1 ? 'k' : u & 2 ? 'B' : 'D'; if (u % 4) p.box(u, 6, u, 7, c); }
        p.oval(2.4, .6, 2, 2.2, raw(.2, s)); p.oval(-1.6, -.2, 2.9, 2.9, (u, v) => spot(u, v, s) < .4 ? 'P' : 's', 'B'); p.put(-2, 0, 'k');
      } else if (!two) for (let i = -2; i <= 2; i++) p.ink([[-9.6, i * 2], [-8.6 - p.R(), i * 2]], 1, 'k');
    };
    // along the lines: a plump half round of madder with a dark back, and a dark zigzag. e: which line, a to b along it
    const half = (e, a, b, h, s) => { const n = (a + b) / 2, r = (b - a) / 2 * (end ? .78 : 1), q = []; if (end) h *= .72; for (let i = 0; i <= 10; i++) { const w = i / 10 * Math.PI; q.push([e * ((end ? 11.2 : 12) - sin(w) * (h + .5)), n - cos(w) * r]); } p.shape(q, (u, v) => { const k = spot(u, v, s); return end ? k < .3 ? 'A' : k < .9 ? 'H' : 'B' : k < .3 ? 'd' : k > .94 ? 's' : 'B'; }, 0, 1); p.ink(q, 1, 'k'); };
    const zig = (e, a, n, w = 5) => { const q = []; for (let i = 0; i <= n; i++) { q.push([e * 10.6, a + i * w]); if (i < n) q.push([e * (8 + p.R() * .6), a + (i + .5) * w]); } p.ink(q.map(([x, y]) => [x + e, y]), 1, 'D').ink(q, 1, 'k'); for (let i = 0; i < n; i++) { const m = round(a + (i + .5) * w); p.box(e * 11, m - 1, e * 11, m + 1, end ? 'H' : 'B').put(e * 10, m, end ? 'H' : 'B'); } };
    plain('main', 'i');
    /* a set is drawn standing on a scrap of its own, then laid on its side of the border */
    const sets = (per, s, tall) => {
      const B = new Uint8Array(W * H).fill(255), q = pen(B, [-12, -40, 12, 100]), J = [1, 2, 3, 4, 5].map(i => round((spot(s, i, 19) - .5) * 3.4));
      Object.assign(p, q); // the figures above draw with p
      p.wild(.4);
      p.at(0, 0); face(s); if (tall) for (let u = -4; u <= 4; u += 2) p.ink([[u, -15], [u, -13]], 1, u & 2 ? 'k' : 'B');
      const z = per / 82.7, y = v => round(8 + (v - 8) * z), deep = tall ? 4.4 : 3.4;
      for (const e of [-1, 1]) { p.at(0, 0, e); for (let v = -34; v < y(20); v++) { p.put(11, v, 'k'); if (v % 3) p.put(12, v, 'k'); } }
      tree(s, tall); for (const e of [-1, 1]) half(e, y(20), y(tall ? 32 : 30), deep, s + e);
      flower(0, y(tall ? 35.6 : 36.2) + max(-1, min(0, J[0])), 'B', 'U', 4.7, s);
      // at one line a red thing with a pale heart, joined to the flower, under it a green leaf; at the other a small dark gable
      p.at(0, 0, -1); p.torn(-12, y(33), tall ? '.rrrr... .rrrrrg. rrrrr.g. .rrrr.e. rrrrrrrr rrrrrrrrr .rrrrrrr ..rr.rr.' : '.rrr. rrrrg rrrrge .rrrg. rrrrrr rrrrrrr rrrrrr. .r.rr.').box(-12, y(41.4), -11, y(46), 'g').torn(6, y(33.6), '.gggggg gDDggDD gD...kD g..k..g ..kkk.g .k.kk.. ...k...'); p.at(0, 0);
      flower(-5, y(tall ? 43.8 : 45) + (end == 2 ? min(0, max(-1, J[1])) : min(1, max(-1, J[1]))), 'u', 'r', 4.7, s); flower(5, y(tall ? 43.2 : 44.4) + (end == 2 ? min(0, max(-1, J[1])) : min(1, max(-1, J[1])) + (J[2] > 0 ? 1 : 0)), 'u', 'r', 4.7, s + 1); 
      const f = s % 2 ? 1 : -1; half(-f, y(47.6), y(55.4), 3.2, s + 5); zig(-f, y(57), 2); half(f, y(50), y(54.8), 2.2, s + 6); zig(f, y(56), 2);
      p.at(0, round(per - (tall ? 27.6 : 24.6)) + (tall ? max(-1, min(0, J[3])) : 0)); comb(s); p.at(0, 0);
      { const d0 = ['..kkk .kkkU kkkk.', '..kk .kUk kkk.', 'kkk. .kkk ..kk'], d1 = ['.kkk kkk.', 'kkk. .kkk', '.kk. kkkk'], L = tall ? d0 : d1, o = floor(spot(s, 6, 19) * 3); [-7, -1, 4].forEach((u, i) => p.sew(u + (spot(s, i, 23) < .5 ? 1 : 0), round(per) - (tall ? 19 : 16), L[(o + i) % 3].replaceAll('k', i & 1 ? 'k' : 'n').replaceAll('U', 'V'))); }
      return (s, mid, dir, v0 = -14, v1 = per - 15) => { // onto side s, its face at `mid` along the side, its tree towards dir
        const [D, o, l0, l1] = span('main', s == 3 ? 1 : s), c = o - (D - 1) / 2;
        for (let v = v0; v <= v1; v++) for (let u = -12; u <= 12; u++) { const c0 = B[(v + Y) * W + u + X]; if (c0 == 255) continue; const t = mid + dir * v, e = round(c + u); if (t < l0 || t > l1 || e > o || e <= o - D) continue; const [x, z] = s == 0 ? [t, e] : s == 1 ? [-e, t] : s == 2 ? [t, -e] : [e, t]; A[(z + Y) * W + x + X] = c0; }
      };
    };
    const own = { ...p }, kinds = (per, tall) => [1, 2, 3, 4, 5, 6].map(i => { const t = sets(per, i * 7, tall); Object.assign(p, own); return t; }), any = l => { let i = floor(R() * 5); if (i >= l.last) i++; l.last = i; return l[i]; };
    // foot: faces look outwards from a fringed square in the middle; head: they look inwards
    end = 2; const foot = kinds(78.4); end = 1; const top = kinds(85); end = 0; const wing = kinds(82.7, 1);
    // one fringed square in the middle of the foot, a double one in the middle of the head
    for (const [side, t0, two] of [[0, 0, 0], [2, -4, 1]]) {
      const [D, o] = span('main', side), B = new Uint8Array(W * H).fill(255); Object.assign(p, pen(B, [-12, -14, 12, 14])); p.at(0, 0); end = two ? 1 : 2; comb(5, two); if (two) { zig(-1, -7, 3); zig(1, -7, 3); } else { zig(1, -8, 3); half(-1, -10.6, -3.4, 3, 3); half(-1, 3.4, 10.6, 3, 4); } end = 0; Object.assign(p, own);
      for (let v = -14; v <= 14; v++) for (let u = -12; u <= 12; u++) { const c = B[(v + Y) * W + u + X]; if (c != 255) A[(round(o - (D - 1) / 2 + u) * (side ? -1 : 1) + Y) * W + t0 + v + X] = c; }
    }
    for (const e of [1, -1]) for (let i = 0; i < 5; i++) { any(foot)(0, e * (58 + round(i * 78.4)), -e, -14, i ? 64 : 48); any(top)(2, -4 + e * (27 + i * 86), e); }
    // twelve sets on the long sides; they end with their few leaves, then a dotted line, and next to it stands the face of the foot (r01)
    for (let i = -1; i < 12; i++) for (const s of [1, 3]) any(wing)(s, round(-485 + i * 82.7), 1, -15, 67);
    for (const s of [1, 3]) { const [D, o, l0, l1] = span('main', 1), last = Y - from.main[5], c = s == 1 ? 1 : -1; for (let d = 0; d < D; d++) for (let v = 0; v < 2; v++) if (v || d & 1) A[(last - v + Y) * W + c * (o - d) + X] = no.k; }
  };

  /* `weave` in loom.js gives each row of its knots a light of its own. In a sheet as finely divided as this one it would draw a line on every
     row of points, across the real rows of knots. These are the same lights, turned round, so that both together are even */
  const rowsOf = c => {
    const units = 1100, d = max(c.width, c.height) / units / 2, R = rng(11 + 3 * 7 + units), wave = (n, f) => { const a = Array.from({ length: n + 3 }, () => R() * 2 - 1); return t => { t *= f; const i = floor(t) % n, q = t - floor(t), s = q * q * (3 - 2 * q); return a[i] * (1 - s) + a[i + 1] * s; }; };
    const u = 1 / d, a = wave(60, .03 * u), b = wave(400, .24 * u); wave(60, .021 * u);
    for (let i = (ceil(c.width / (170 * d)) + 3) * (ceil(c.height / (62 * d)) + 4); i > 0; i--) R();
    return Float32Array.from({ length: c.height + 8 }, (_, j) => 1 / (1 + a(j) * .06 + b(j) * .028 + (R() - .5) * .03));
  };
  /* ---------- the outline: nothing in it is straight. A knot at x, y of the sheet lies at x - bent(y), y - dip(x) of the carpet */
  const MX = 4, MT = 15, MB = 24, CORD = 5, STRIP = 4;                    // room round the sheet for the bends and the fringes; cords and white ends in the sheet
  const bent = y => 1.6 * sin(y / 71 + 1) + 1 * sin(y / 29 + 2) + .45 * sin(y / 9.3) * sin(y / 47), dip = x => 1.6 * sin(x / 83) + 1.1 * sin(x / 37 + 4) + .5 * sin(x / 13);
  const hump = Float32Array.from({ length: W + 16 }, (_, x) => 2 * Math.exp(-(((x - 398) / 20) ** 2)) - 4.4 * Math.exp(-(((x - 438) / 16) ** 2)) - 1.4 * Math.exp(-(((x - 486) / 40) ** 2)));   // the sharp wave in the head, gone where the field begins
  // small soft noise in a tile of 64 by 64 knots, eight points to a knot: how far a tuft leans, and its light
  const T = 512, tuft = () => {
    const R = rng(77), net = (n, m) => { const L = Float32Array.from({ length: n * m }, () => R() * 2 - 1), o = new Float32Array(T * T); for (let j = 0, i = 0; j < T; j++) { const v = j / T * m, b = floor(v), q = v - b, B = (b + 1) % m, t = q * q * (3 - 2 * q); for (let k = 0; k < T; k++, i++) { const u = k / T * n, a = floor(u), p = u - a, A = (a + 1) % n, s = p * p * (3 - 2 * p); o[i] = (L[b * n + a] * (1 - s) + L[b * n + A] * s) * (1 - t) + (L[B * n + a] * (1 - s) + L[B * n + A] * s) * t; } } return o; };
    const pile = net(92, 104), x = net(13, 60), y = net(12, 34), f = net(12, 150), g = net(4, 64), fine = net(30, 230), dx = new Float32Array(T * T), dy = new Float32Array(T * T), li = new Float32Array(T * T);
    for (let i = 0; i < T * T; i++) { dx[i] = x[i] * .3; dy[i] = y[i] * .26; li[i] = 1 + f[i] * .026 + g[i] * .045 + fine[i] * .007 + pile[i] * .05; }
    return { dx, dy, li };
  };
  const whole = (w, h, o) => (!o || o.e == 1) && abs(max(w, h) / min(w, h) - (H + MT + MB) / (W + 2 * MX)) < .03;

  /* ---------- the wool: from the sheet of dyes to points of the picture */
  function* sheet(g, w, h, o) {
    const lie = w > h, near = !whole(w, h, o), A = new Uint8Array(W * H).fill(no.i);
    field(A, near ? [-X, -Y, X, Y] : [-336, deep(HEAD) - Y, 336, Y - deep(FOOT)]); yield;
    if (!near) { border(A); yield; }
    const m = g.getTransform(), k = hyp(m.a, m.b), PW = ceil(w * k) + 1, PH = ceil(h * k) + 1, Aw = lie ? h : w, Ah = lie ? w : h;
    const U = near ? max(Aw / 330, Ah / 470) * k : 0, ux = near ? U : Aw * k / (W + 2 * MX), uy = near ? U : Ah * k / (H + MT + MB);       // points of the picture to a knot
    const seen = m.b || m.c ? [PW, PH] : [min(PW, g.canvas.width + 1), min(PH, g.canvas.height + 1)], t = cnv(...seen), q = t.getContext('2d', { willReadFrequently: true }), im = q.createImageData(...seen), D = new Uint32Array(im.data.buffer);
    // every knot its colour: the dye, the bath of its row, the wear of its place
    const R = rng(5), col = new Uint32Array(W * H), net = (a, b, s) => { const n = ceil(W / a) + 2, L = Float32Array.from({ length: n * (ceil(H / b) + 2) }, () => R() * 2 - 1); return (x, y) => { const u = x / a, v = y / b, i = floor(u), j = floor(v), p = u - i, q = v - j, c = j * n + i; return (L[c] * (1 - p) + L[c + 1] * p) * (1 - q) + (L[c + n] * (1 - p) + L[c + n + 1] * p) * q; }; };
    /* abrash: level bands of 3 to 25 rows, from whitish to yellow; many do not reach across but end at a place of their own */
    const bands = () => { const b = new Float32Array(H); for (let j = 0; j < H;) { const n = 3 + floor(R() ** 2 * 23), v = (R() + R()) - 1 + (R() < .22 ? -.55 : R() < .2 ? .5 : 0); for (let e = j + n; j < e && j < H; j++) b[j] = v; } for (let j = 1; j < H; j++) b[j] = b[j - 1] * .4 + b[j] * .6; return b; };
    const left = bands(), right = bands(), seam = []; { let e = 0, n = 0; for (let j = 0; j < H; j++) { if (n-- <= 0) { e = (R() * 1.5 - .25) * W; n = 5 + R() * 22; } seam.push(e); } }
    // worn places: every other row down to the light ends of the wool
    const bare = Array.from({ length: 26 }, () => [100 + R() * 640, 100 + R() * 900, 8 + R() * 20, 2 + R() * 5, .3 + R() * .36]), wear = new Float32Array(W * H);
    for (const [x, y, a, b, f] of bare) for (let j = floor(y - b); j < y + b; j++) { const e = a * (.6 + R() * .5), s = (R() - .5) * 8; for (let u = floor(x - e + s); u < x + e + s; u++) wear[j * W + u] = f * (j & 1 ? 1 : .3) * (1 - abs(u - x - s) / e * .7) * (.4 + spot(u, j, 21)) + (spot(u, j, 22) > .93 ? .5 : 0); }
    // rubbed places: bright single knots, crowded together
    for (let n = 0; n < 34; n++) { const x = 100 + R() * 640, y = 90 + R() * 920, a = 9 + R() * 17, b = 7 + R() * 14; for (let j = floor(y - b); j < y + b; j++) for (let u = floor(x - a); u < x + a; u++) { const d = hyp((u - x) / a, (j - y) / b); if (d < 1 && spot(u, j, 24) > .86 + d * .12) wear[j * W + u] += .35 + spot(u, j, 25) * .4; } }
    for (let n = 0; n < 24; n++) { const x = 100 + R() * 640, y = 100 + R() * 900, a = 5 + R() * 9, b = 9 + R() * 17, z = .3 + R() * .5; for (let j = floor(y - b); j < y + b; j++) for (let u = floor(x - a); u < x + a; u++) { const d = hyp((u - x) / a, (j - y) / b) + (spot(u >> 2, j >> 2, 26) - .5) * .5; if (d < 1) wear[j * W + u] += (1 - d * .7) * z * ((u & 1 ? .34 : 0) + (j % 3 ? 0 : .2) + (spot(u, j, 27) > .8 ? 1.1 : 0)); } }
    const scar = new Float32Array(W * H), sore = (x, y, n, up, z) => { for (let i = 0; i < n; i++) { const u = round(up ? x + sin(i / 9) * .7 : x + i), v = round(up ? y + i : y), e = spot(u, v, 28); if (u > 0 && u < W && v > 0 && v < H && e < .62 && (i + v) % 2 < 1) scar[v * W + u] = z * (.55 + e); } };
    for (let n = 0; n < 40; n++) { const x = 95 + R() * 620, y = 95 + R() * 910, z = n < 22 ? .8 + R() * .3 : .3 + R() * .4, up = R() < .5, k = (n < 22 ? 3 : 2) + floor(R() * 4); for (let i = 0; i < k; i++) sore(x + (up ? i * 2 + 1 : (R() - .5) * 14), y + (up ? (R() - .5) * 14 : i * 2), 14 + R() * 26, up, z); }
    // beside the great birds: rows of light points along the stem and over the ground
    for (let r = 0; r < 8; r++) for (let c = -4; c <= 4; c++) { const odd = r & 1, x = c * 113 - (odd ? 0 : 56.5) + X, y = round(-556 + 126.43 * r) + Y; if (c + odd & 1 || x < 90 || x > W - 90 || R() < .25) continue; const e = R() < .5 ? -1 : 1, z = .75 + R() * .3; sore(x + e * 3, y + 44, 22, 1, z); sore(x + e * 5, y + 40, 24, 1, z * .8); for (let i = 0; i < 6; i++) sore(x + (e > 0 ? 18 : -44) + R() * 8, y + 42 + i * 3, 16 + R() * 14, 0, z * .8); }
    const post = net(1, 26), wide = net(70, 38), soft = net(9, 5), streak = net(34, 1), cast = net(6, 6), haze = net(17, 12), kind = new Uint8Array(key.length); for (const c of 'rRpPqsdBTmLM') kind[no[c]] = 1; for (const c of 'icSeyf') kind[no[c]] = 2; for (const c of 'kgGDwXEA') kind[no[c]] = 3;
    for (let j = 0, i = 0; j < H; j++) { const l0 = left[j], l1 = right[j], e = seam[j]; for (let x = 0; x < W; x++, i++) {
      const n = A[i], t = kind[n], s = t == 2 ? spot(x + j * 7 >> 4, j, 9) * .7 + spot(x + j * 3 >> 2, j, 9) * .3 : spot(x + j * 3 >> 2, j, 9) * .65 + spot(x, j, 9) * .35, q = min(1, max(0, (x - e) / 24 + .5)), a = (l0 * (1 - q) + l1 * q) * .68, f = streak(x, j), z = 1 + wide(x, j) * .05 + soft(x, j) * .045 + f * (t == 2 ? .006 : .013) + post(x, j) * .032 + (s - .5) * (t == 2 ? .028 : .075);
      let [r, v, b] = rgb[n];
      if (t == 2) { const pale = min(1, max(0, (j - 760) / 270)); r += 2 * pale; v += 3 * pale; b += 3 + 9 * pale; const u = a > 0 ? a : 0, y = a < 0 ? -a : 0; const o = haze(x, j) * 4 + cast(x, j) * 4.5; r += o * .35; v -= o * .35; b -= o * 1.1; if (spot(x, j, 31) > .9965) { r *= .72; v *= .66; b *= .6; } r += 6 * u - 8 * y; v += 6 * u - 12 * y; b += 8 * u - (24 - 8 * pale) * y; }
      else if (t == 1) { const u = s > .8 ? (s - .8) * 1.3 : 0; r += (190 - r) * u - 5 * a; v += (138 - v) * u + 3 * a; b += (128 - b) * u + 3 * a; }
      else if (t == 3) { const u = cast(x, j); r += u > 0 ? 6 * u : 2 * u; v += 1 - u; b += 2 * u; if (s > .86) { r += 13; v += 13; b += 11; } }
      const u = min(.9, wear[i] * (t == 2 ? 1 : t == 1 ? .2 : .06) + (t == 1 && spot(x, j, 23) > .965 && soft(x, j) > -.15 ? .22 + spot(x, j, 24) * .3 : 0) + ((n == no.b || n == no.n) && spot(x, j, 23) > .97 ? .22 : 0) + scar[i] * (t == 3 ? .6 : .9)); if (u) { r += (234 - r) * u; v += (222 - v) * u; b += (199 - b) * u; }
      const c = a => max(0, min(255, a * z)) | 0; col[i] = 255 << 24 | c(b) << 16 | c(v) << 8 | c(r);
    } }
    // the dye runs a little into the next knot
    for (let i = 1, a = col[0], z = W * H - 1; i < z; i++) { const c = col[i], d = col[i + 1], f = n => ((a >>> n & 255) + (d >>> n & 255) + (c >>> n & 255) * 12) / 14 | 0; col[i] = 255 << 24 | f(16) << 16 | f(8) << 8 | f(0); a = c; }
    yield;
    const wx = Float32Array.from({ length: H + MT + MB + 4 }, (_, y) => bent(y - (near ? 0 : MT))), wy = Float32Array.from({ length: W + 2 * MX + 4 }, (_, x) => dip(x - (near ? 0 : MX))), { dx, dy, li } = tuft();
    const soften = min(ux, uy) < 2 ? 1 : finer > 1 ? 2.6 : 1.35, ox = near ? (W - Aw * k / ux) / 2 : 0, oy = near ? (H - Ah * k / uy) / 2 : 0, B = Aw * k, X0 = near ? 0 : MX, Y0 = near ? 0 : MT;
    const x2 = near ? -99 : CORD - 1.2, x3 = near ? W + 99 : W - CORD + 1.2, y2 = near ? -99 : STRIP, y3 = near ? H + 99 : H - STRIP;                // the wool ends here
    const even = near || finer > 1 ? 0 : rowsOf(g.canvas), top = max(0, round(m.f));
    const a0 = m.b || m.c ? 0 : max(0, -round(m.e)), j0 = m.b || m.c ? 0 : max(0, -round(m.f)), TW = t.width, TH = t.height;               // the corner of what is seen of it
    for (let j = j0, i = 0; j < j0 + TH; j++) {
      for (let a = a0; a < a0 + TW; a++, i++) {
        const x0 = (lie ? B - 1 - j : a) / ux + ox, y0 = (lie ? a : j) / uy + oy, x1 = x0 - X0 + wx[y0 < 0 ? 0 : y0 | 0], y9 = y0 - Y0 + wy[x0 < 0 ? 0 : x0 | 0], y1 = near || y9 > 85 ? y9 : y9 + hump[x0 < MX ? 0 : x0 - MX | 0] * (y9 < 0 ? 1 : 1 - y9 / 85);
        const h = ((y1 + 64) * 8 & 511) << 9 | (x1 + 64) * 8 & 511, X1 = x1 + dx[h], Y1 = y1 + dy[h];
        if (X1 < x2 || X1 >= x3 || Y1 < y2 || Y1 >= y3) continue;
        // between two knots the wool passes softly from one dye to the other
        const X2 = X1 - .5, Y2 = Y1 - .5, i0 = X2 < 0 ? 0 : X2 >= W - 1 ? W - 2 : X2 | 0, j0 = Y2 < 0 ? 0 : Y2 >= H - 1 ? H - 2 : Y2 | 0, at = j0 * W + i0;
        let p0 = (X2 - i0 - .5) * soften + .5, q0 = (Y2 - j0 - .5) * soften + .5; p0 = p0 < 0 ? 0 : p0 > 1 ? 1 : p0; q0 = q0 < 0 ? 0 : q0 > 1 ? 1 : q0;
        const e3 = p0 * q0, e1 = p0 - e3, e2 = q0 - e3, e0 = 1 - p0 - e2, c0 = col[at], c1 = col[at + 1], c2 = col[at + W], c3 = col[at + W + 1];
        const r = (c0 & 255) * e0 + (c1 & 255) * e1 + (c2 & 255) * e2 + (c3 & 255) * e3, v = (c0 >>> 8 & 255) * e0 + (c1 >>> 8 & 255) * e1 + (c2 >>> 8 & 255) * e2 + (c3 >>> 8 & 255) * e3, b = (c0 >>> 16 & 255) * e0 + (c1 >>> 16 & 255) * e1 + (c2 >>> 16 & 255) * e2 + (c3 >>> 16 & 255) * e3;
        const f = li[h] * (even ? even[j + top] : 1);
        D[i] = 255 << 24 | min(255, b * f) << 16 | min(255, v * f) << 8 | min(255, r * f);
      }
      if (j % 500 == 499) yield;
    }
    q.putImageData(im, 0, 0);
    g.save();
    if (m.b || m.c) g.drawImage(t, 0, 0, PW / k, PH / k); else { g.setTransform(1, 0, 0, 1, round(m.e) + a0, round(m.f) + j0); g.drawImage(t, 0, 0); }
    g.restore();
    yield;
  }

  /* ---------- what is not pile: two cords on each long side, a white woven end and the loose threads of the warp at head and foot */
  function* edge(g, w, h, o) {
    if (!whole(w, h, o)) return;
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
      { let i = 0, off = 0, n = 0, clump = 0; for (let x = 0; x < W + 8; x++) { while (i < tongues.length - 2 && tongues[i + 1][0] <= x) i++; const [a, p] = tongues[i], [b, q] = tongues[i + 1], t = max(0, min(1, (x - a) / (b - a))); off += ((R() - .5) * 3.4 - off) * .34; if (n-- <= 0) { n = 4 + R() * 7; clump = (R() - .55) * 7.5; } D.push(max(1.6, p + (q - p) * t * t * (3 - 2 * t) + off * 1.6 + clump * min(1, p / 11))); } }
      const L = x => D[max(0, min(W, x | 0))], dye = (f, a) => d > 0 ? `rgba(${min(255, 212 * f) | 0},${min(255, 208 * f) | 0},${min(255, 200 * f) | 0},${a})` : `rgba(${min(255, 208 * f) | 0},${min(255, 201 * f) | 0},${min(255, 190 * f) | 0},${a})`;
      // one thread: from its root, a its lean, c its curl
      const one = (x, l, a, c, col, w) => { const y = at(x), e = cos(a) * l, f = sin(a) * l; g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + f * .1 - c * .5, y + d * e * .4, x + f * .5 + c, y + d * e * .75, x + f, y + d * (e > most * .8 ? most * .8 + (1 - Math.exp((most * .8 - e) / (most * .16))) * most * .2 * (.35 + .65 * spot(x * 9 | 0, l * 9 | 0, 6)) : e)); g.stroke(); };
      // a soft grey felt under the threads, thinner towards its ragged edge
      for (const [f, a] of [[1.04, .3], [.96, .5], [.88, .75], [.76, .96]]) { g.fillStyle = dye(.98, a); g.beginPath(); g.moveTo(2.4, at(2) - d * .5); for (let x = 2.4; x < W - 2.4; x += .7) g.lineTo(x, at(x) + d * L(x) * f * (.8 + R() * .34)); for (let x = W - 2.4; x > 2.4; x -= 2) g.lineTo(x, at(x) - d * .4); g.fill(); }
      // tufts lie over each other in no order; neighbours lean the same way, no thread stands out from the rest
      const T = [], step = 1.5; for (let x = 2.4; x < W - 2.4; x += step) T.push(x + R() * step); for (let i = T.length - 1; i > 0; i--) { const k = R() * (i + 1) | 0; [T[i], T[k]] = [T[k], T[i]]; }
      const N = Float32Array.from({ length: 80 }, () => R() * 2 - 1), sway = x => { const v = x / 13, i = v | 0, q = v - i; return N[i] * (1 - q) + N[i + 1] * q; };
      for (const x0 of T) {
        const l0 = L(x0), lean = slope + sway(x0) * .4 + (R() - .5) * .3, lit = .99 + R() * .06, curl = (R() - .5) * l0 * .22;
        one(x0 + .7, l0 * .7, lean, curl, 'rgba(120,106,93,.07)', 1.7);
        for (let i = 0; i < 15; i++) { const across = R() < (d > 0 ? .36 : .22), x = max(2.4, min(W - 2.4, x0 + (R() - .5) * 4.6)), l = L(x) * (across ? .4 + R() * .4 : .4 + .62 * R() ** .8), a = across ? (R() < .5 ? -1 : 1) * (.5 + R() * .55) : lean + (R() - .5) * (d > 0 ? .95 : .62); one(x, l, a, curl + (R() - .5) * l * .22, dye(lit * (.92 + R() * .11), d > 0 ? .36 : .5), hair * (d > 0 ? 1.9 : 1.4)); }
      }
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
    loose(H - STRIP - .5, 1, 0, [[0, 9], [22, 5], [60, 4], [96, 8], [128, 6], [160, 12], [188, 8], [222, 15], [250, 13], [282, 17], [306, 11], [338, 18], [372, 14], [404, 20], [432, 13], [470, 19], [498, 16], [526, 20], [543, 13], [552, 10], [560, 10], [570, 8.6], [579, 9.6], [588, 14], [622, 20], [648, 18], [658, 11], [664, 9.6], [672, 8.4], [682, 9.4], [690, 11], [706, 15], [742, 20], [778, 17], [806, 21], [846, 17]], MB + STRIP - 5, .12); yield;
    // the head (r03, r05): a scrap of white strip at the left corner, from there on threads straight out of the dark row, gaps down to the wool
    const one = loose(STRIP + .5, -1, 135, [[0, 6], [30, 6], [66, 10], [96, 11], [122, 9], [134, 7], [153, 13], [168, 11], [180, 7], [193, 11], [203, 13], [226, 13], [231, 5], [241, 4.4], [247, 11], [266, 12], [272, 5], [281, 8], [293, 9], [299, 5.6], [306, 4.8], [313, 5], [321, 9], [340, 12], [360, 14], [392, 13], [399, 5.6], [408, 4.8], [416, 4.6], [424, 5], [430, 10], [460, 9], [492, 11], [540, 9], [574, 11], [581, 5], [590, 10], [616, 11], [624, 4.6], [634, 9], [676, 10], [716, 11], [731, 6], [745, 10], [790, 11], [820, 9], [840, 11], [846, 9]], MT + 2, -.16); yield;
    for (let i = 0; i < 11; i++) one(3 + R() * 3, 13.5 + R() * 2, -.75 + R() * .95, (R() - .5) * 3, 'rgba(206,196,182,.8)', .42);

    // the cords: outside one of brown wool, inside one of madder, wound over and over
    const cord = (side, a, r, dye) => {
      const Q = Float32Array.from({ length: H + 9 }, () => R() * 2 - 1), slow = (y, n) => { y = max(0, y) / n; const i = y | 0, q = y - i; return Q[i] * (1 - q) + Q[i + 1] * q; }, turnIn = y => 1.8 * (Math.exp(-y / 4) + Math.exp(-(H - y) / 4));
      // uneven; at the ends it bends into the corner
      const X = y => (side < 0 ? a + turnIn(y) : W - a - turnIn(y)) - bent(y) + slow(y, 9) * .55 + slow(y, 2.5) * .25, F = []; { let v = 1, z = 1; for (let y = 0; y < H + 4; y++) { if (R() < .05) v = .72 + R() * .5; z += (v - z) * .2; F.push(z); } }
      const y0 = STRIP + .2 - dip(side < 0 ? 0 : W), y1 = H - STRIP - .8 - dip(side < 0 ? 0 : W), q = []; for (let y = y0; y <= y1; y += 3) q.push([X(y), y]); q.push([X(y1), y1]);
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
    for (const e of [-1, 1]) { const q = []; for (let y = STRIP + 1.6 - dip(e < 0 ? 0 : W); y < H - STRIP - 3 - dip(e < 0 ? 0 : W); y += 3) q.push([(e < 0 ? 3 : W - 3) - bent(y), y]); g.lineCap = 'butt'; path(q, 5, '#2B1814'); cord(e, 3.7, 1.4, [96, 38, 30]); cord(e, 1.05, 1.5, [82, 51, 43]); yield; }
    g.restore();
  }
  return { sheet, edge };
})();
export default {
  tone: 'soft ivory and madder',
  like: 'https://www.knightsantiques.co.uk/528834/antique-abedeh-rug-with-zili-sultan-design-superb-soft-colours-circa-1900/',
  /* its dyes: k outline, f, g and d grounds, a b c motifs, s t2 leaves, i highlights; as in the other designs */
  dyes: { k: '#1F1816', f: '#192840', g: '#C3AE8A', t: '#D3BE95', u: '#BFA67C', d: '#753827', a: '#83382D', b: '#91473D', c: '#192840', s: '#252A26', t2: '#30372F', i: '#C4AE85' },
  *draw(g, w, h, p, o) { yield* wool.sheet(g, w, h, o); },
  *edge(g, w, h, p, o) { yield* wool.edge(g, w, h, o); },
};
