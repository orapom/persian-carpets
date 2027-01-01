/* The ruler of the opened carpet: lines of measure below and beside it, as on a drawing; they follow when one comes nearer, turns or leans the carpet.
   The measures come with the plan of the design (src/compose.js): cm, the length and width; ends and side, how much of the sheet lies outside of that, in shares.
   page.js calls open for every carpet, room for the space the lines need, and draw whenever the carpet moves */
const T = { fa: { cm: 'سانتی‌متر', m2: 'متر مربع', real: 'بدون ریشه', kind: 'اندازهٔ معمول این نوع', guess: 'اندازهٔ تقریبی، تخمین ما', was: (a, b) => `فرش اصلی ${a} × ${b} است؛ این طرح کوتاه‌تر کشیده شده` },
  en: { cm: 'cm', m2: 'square metres', real: 'without fringes', kind: 'a usual size of its type', guess: 'about, our estimate', was: (a, b) => `the real one is ${a} × ${b}; the drawing has other proportions` } };
const fa = () => document.documentElement.lang != 'en', t = () => T[fa() ? 'fa' : 'en'];
const num = (x, d = 1) => (+x.toFixed(d)).toLocaleString(fa() ? 'fa-IR' : 'en-GB', { useGrouping: false, maximumFractionDigits: d });
const small = () => matchMedia('(max-width:760px)').matches;
let big, cv, g, size = null;

export function open(dialog, wool) {
  big = dialog; cv = null;
  big.querySelectorAll('.rul, .size').forEach(e => e.remove());
  size = wool ? { cm: wool.cm, top: wool.ends?.[0] || 0, foot: wool.ends?.[1] || 0, side: wool.side || 0 } : null; if (!size) return;
  const w = t(), [l, b] = wool.cm, sure = wool.sure || '', p = document.createElement('p');
  cv = document.createElement('canvas'); cv.className = 'rul'; cv.setAttribute('aria-hidden', 'true'); big.querySelector('.rgp').after(cv); g = cv.getContext('2d');
  p.className = 'size';
  p.innerHTML = `<strong><bdi>${num(l)}</bdi> × <bdi>${num(b)}</bdi></strong> <span>${w.cm}</span><small>${wool.real ? w.was(...wool.real.map(x => num(x))) : sure.includes('S') ? w.real : sure.includes('s') ? w.kind : w.guess} · ${num(l * b / 1e4, 2)} ${w.m2}</small>`;
  big.querySelector('#rugp').after(p);
}

/* the room the ruler needs round the carpet: above, right, below, left */
export const room = () => small() ? [56, 58, 146, 50] : [56, 84, 122, 92];

const STEPS = [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100], step = (px, least) => STEPS.find(s => s * px >= least) || 100;
// every mark between two places, in cm: f(place, 0 small | 1 half | 2 with a number, step)
function marks(px, from, to, f, least = 5, far = 46) { const a = step(px, least), big = STEPS.find(s => s * px >= far && Math.abs(s / a - Math.round(s / a)) < 1e-6) || 100, half = big / 2;
  const near = (v, s) => Math.abs(v / s - Math.round(v / s)) < 1e-4; for (let i = Math.ceil(from / a - 1e-6); i * a <= to + 1e-6; i++) { const v = i * a; f(v, near(v, big) ? 2 : near(v, half) ? 1 : 0, big); } }
const line = (x, y, X, Y) => { g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); }, crisp = v => Math.round(v) + .5;
const text = (s, x, y, turn, al = 'center') => { g.save(); g.translate(x, y); if (turn) g.rotate(-Math.PI / 2); g.textAlign = al; g.textBaseline = 'middle'; g.direction = fa() ? 'rtl' : 'ltr'; g.fillText(s, 0, 0); g.restore(); };
const font = (n, w = 500) => { g.font = `${w} ${n}px Vazirmatn,Inter,sans-serif`; };

export function draw(Z, M) {
  if (!size || !cv) return;
  const box = Z.box, d = devicePixelRatio || 1, w = box.clientWidth, h = box.clientHeight;
  Object.assign(cv.style, { left: box.offsetLeft + 'px', top: box.offsetTop + 'px', width: w + 'px', height: h + 'px' });
  if (cv.width != Math.round(w * d) || cv.height != Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
  g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
  // one that lies on its side has its length along the window, and its ends left and right
  const lies = Z.w > Z.h, s = lies ? { cm: [size.cm[1], size.cm[0]], top: size.side, foot: size.side, side: (size.top + size.foot) / 2 } : size;
  const W = Z.w * Z.z, H = Z.h * Z.z, x = Z.x + W * s.side, X = Z.x + W * (1 - s.side), y = Z.y + H * s.top, Y = Z.y + H * (1 - s.foot);
  const k = { w, h, x, X, y, Y, px: (X - x) / s.cm[1], py: (Y - y) / s.cm[0], len: s.cm[0], wid: s.cm[1], near: Z.z > 1.004, ink: getComputedStyle(big).getPropertyValue('--ruler').trim() || '#fff' };
  if (Math.abs(Z.a) > .0005 || Z.t > .001) return slanted(k, s, Z, M);
  wall(k);
}

/* turned or leaning: a ruler along the long side and one along the short side, lying on the floor with the carpet. Nearer, a bar of known length, as on a map */
function slanted(k, s, Z, M) {
  const at = (cx, cy, out = [0, 0]) => { const x = Z.w * (s.side + cx / k.wid * (1 - 2 * s.side)) + out[0] / Z.z, y = Z.h * (s.top + cy / k.len * (1 - s.top - s.foot)) + out[1] / Z.z, [a, b, c] = M.map(r => r[0] * x + r[1] * y + r[2]); return [a / c, b / c]; };
  g.strokeStyle = g.fillStyle = k.ink; g.lineWidth = 1.25; font(small() ? 11.5 : 13, 650);
  const side = (p, L, far) => { line(...p(0, 0), ...p(L, 0)); for (const a of [0, L]) line(...p(a, -7), ...p(a, 7)); marks(k.py, 0, L, (v, b) => { line(...p(v, 0), ...p(v, b == 2 ? 8 : b ? 6 : 3)); if (b == 2 && v && L - v > far) text(num(v), ...p(v, 21)); }); font(small() ? 12.5 : 15, 850); text(num(L), ...p(L, 24)); font(small() ? 11.5 : 13, 650); };
  const foot = s.foot * Z.h * Z.z; side((v, o) => at(v, k.len, [0, foot + 16 + o]), k.wid, 34 / k.px); side((v, o) => at(0, v, [-16 - o, 0]), k.len, 24 / k.py);
  if (Z.z < 1.25) return;
  const c = STEPS.findLast(v => v * k.px <= 150) || .1, W = c * k.px, x = 24, y = k.h - (small() ? 126 : 28); g.fillStyle = '#1A1216E6'; g.beginPath(); g.roundRect(x - 12, y - 24, W + 24, 40, 4); g.fill(); g.strokeStyle = g.fillStyle = '#F8ECDA'; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - 2); g.lineTo(x, y + 6); g.lineTo(x + W, y + 6); g.lineTo(x + W, y - 2); g.stroke(); font(12.5, 700); text(num(c) + ' ' + t().cm, x + W / 2, y - 9);
}

/* one line below, one beside the carpet. Nearer, they stay at the edge of the window */
function wall(k) {
  const { w, h, x, X, y, Y } = k, bed = k.near ? getComputedStyle(big).getPropertyValue('--veil').trim() : null, by = Math.min(Y + 24, h - 34), lx = Math.max(x - 26, 40);
  if (bed) { g.fillStyle = bed; g.fillRect(0, h - 48, w, 48); g.fillRect(0, 0, 54, h - 48); }
  const x0 = Math.max(x, k.near ? 54 : 0), x1 = Math.min(X, w), y0 = Math.max(y, 0), y1 = Math.min(Y, k.near ? h - 48 : h);
  g.strokeStyle = g.fillStyle = k.ink; g.lineWidth = 1; font(small() ? 11.5 : 13);
  line(x0, crisp(by), x1, crisp(by)); line(crisp(lx), y0, crisp(lx), y1);
  const end = [7, 7]; for (const a of [x, X]) if (a >= x0 - 1 && a <= x1 + 1) line(crisp(a), by - end[0], crisp(a), by + end[1]); for (const a of [y, Y]) if (a >= y0 - 1 && a <= y1 + 1) line(lx - 7, crisp(a), lx + 7, crisp(a));
  const tail = 16;      // no number so near the end that it would touch the whole length
  marks(k.px, (x0 - x) / k.px, (x1 - x) / k.px, (c, b) => { const a = x + c * k.px; g.globalAlpha = b ? 1 : .55; line(crisp(a), by, crisp(a), by + (b == 2 ? 7 : b ? 5 : 3)); g.globalAlpha = 1; if (b == 2 && (k.near || c > 0 && X - a > 40) && a - x0 > -1 && x1 - a > tail) text(num(c), a, by + 18); });
  marks(k.py, (y0 - y) / k.py, (y1 - y) / k.py, (c, b) => { const a = y + c * k.py; g.globalAlpha = b ? 1 : .55; line(lx, crisp(a), lx - (b == 2 ? 7 : b ? 5 : 3), crisp(a)); g.globalAlpha = 1; if (b == 2 && (k.near || c > 0 && Y - a > 26) && a > 12 && y1 - a > 8) text(num(c), lx - 20, a + 1); });
  if (!k.near) { font(small() ? 12.5 : 15, 800); text(num(k.wid), X, by + 19); text(num(k.len), lx - 22, Y); }
}
