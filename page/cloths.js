/* The page of cloths (textures.html?c=abadeh-5&r=.7417&l=fa): one carpet in the round, and any cloth laid on its clean drawing.
   c: the carpet and its variant. r: width to height of its sheet. l: fa or en */
import { near } from './near.js';
import { bench } from './cloth.js';
import { careful, plan } from '../src/compose.js';

/* cloths that are finished, with the parameters of a carpet: [design, variant - 1, name in Persian, in English]. Only good ones: a kind of cloth is added
   here once the first carpet that has it is done */
const READY = [];

const Q = new URLSearchParams(location.search), L = Q.get('l') == 'en' ? 'en' : 'fa', key = Q.get('c') || 'abadeh-5', $ = q => document.querySelector(q);
const T = {
  fa: { title: 'بافت‌ها', back: 'برگشت به همین فرش', pick: 'بافت را انتخاب کن', knobs: 'تنظیم‌ها', reset: 'برگرداندن تنظیم‌ها', wait: 'در حال کشیدن فرش…', bad: 'این مرورگر نمای سه‌بعدی را ندارد.', all: 'همهٔ فرش', corner: 'گوشه', close: 'نزدیک', yarn: 'تا نخ', lamp: 'چراغ', high: 'بلندی چراغ', move: 'جابه‌جایی به جای چرخاندن', left: 'چرخش به چپ', right: 'چرخش به راست', flat: 'از روبه‌رو', inn: 'نزدیک‌تر', out: 'دورتر', cm: 'سانتی‌متر', mm: 'میلی‌متر', stage: 'فرش سه‌بعدی؛ بکش تا بچرخد',
    kind: 'نوع بافت', kinds: { p: 'قالی، گره فارسی', t: 'قالی، گره ترکی' }, tabs: ['بافت', 'فضا', 'نور'], more: 'بافت‌های دیگر با ساخته شدن فرش‌هایشان اینجا اضافه می‌شوند.', own: 'بافت همین فرش', none: 'بدون بافت',
    where: 'فرش کجا باشد؟', places: ['هیچ‌جا', 'زمین خنثی', 'اتاق', 'روی دیوار'], floor: 'کف', floors: ['خنثی', 'چوب روشن', 'چوب تیره'], wall: 'رنگ دیوار', walls: ['سفید گرم', 'خاکستری', 'سبز تیره', 'آجری'],
    when: 'وقت روز', times: ['روز', 'غروب', 'شب'], sun: 'نور بیرون', lamps: 'چراغ‌ها', add: 'چراغ تازه', none_: 'چراغی روشن نیست.', lampN: n => `چراغ ${n}`, drag: 'چراغ را روی تصویر بکش تا جایش عوض شود.', shape: 'نوع چراغ', shapes: ['لامپ', 'نورافکن'], dye: 'رنگ نور', dyes: ['گرم', 'سفید', 'سرد', 'سرخ', 'سبز'], any: 'رنگ دلخواه', strong: 'شدت', up: 'بلندی', off: 'فاصله از دیوار', lean: 'زاویه', turn: 'جهت', wide: 'پهنای نور', drop: 'برداشتن این چراغ', deg: x => `${x} درجه`, per100: x => `${x} درصد`,
    fine: 'ریزی بافت', strands: 'رشته‌های هر گره', deep: 'بلندی پرز', shine: 'برق نخ', per: x => `${x} در هر سانتی‌متر`, pile: x => `${x} میلی‌متر`, sheen: ['کم', 'ملایم', 'زیاد', 'مثل ابریشم'] },
  en: { title: 'Cloths', back: 'Back to this carpet', pick: 'Choose a cloth', knobs: 'Settings', reset: 'Undo the settings', wait: 'Drawing the carpet…', bad: 'This browser cannot show it in the round.', all: 'Whole', corner: 'Corner', close: 'Near', yarn: 'To the yarn', lamp: 'Lamp', high: 'Height of the lamp', move: 'Move it instead of turning', left: 'Turn left', right: 'Turn right', flat: 'From the front', inn: 'Nearer', out: 'Farther', cm: 'cm', mm: 'mm', stage: 'The carpet in the round; drag to turn it',
    kind: 'Kind of cloth', kinds: { p: 'Pile, Persian knot', t: 'Pile, Turkish knot' }, tabs: ['Cloth', 'Place', 'Light'], more: 'Other cloths are added here as their carpets are finished.', own: 'Its own cloth', none: 'No cloth',
    where: 'Where is the carpet?', places: ['Nowhere', 'Plain floor', 'A room', 'On a wall'], floor: 'Floor', floors: ['Plain', 'Light wood', 'Dark wood'], wall: 'Colour of the walls', walls: ['Warm white', 'Grey', 'Dark green', 'Brick'],
    when: 'Time of day', times: ['Day', 'Evening', 'Night'], sun: 'Light from outside', lamps: 'Lamps', add: 'New lamp', none_: 'No lamp is on.', lampN: n => `Lamp ${n}`, drag: 'Drag the lamp in the picture to move it.', shape: 'Kind of lamp', shapes: ['Bulb', 'Spotlight'], dye: 'Colour of the light', dyes: ['Warm', 'White', 'Cold', 'Red', 'Green'], any: 'Any colour', strong: 'Strength', up: 'Height', off: 'Distance from the wall', lean: 'Angle', turn: 'Direction', wide: 'Width of the beam', drop: 'Remove this lamp', deg: x => `${x}°`, per100: x => `${x} %`,
    fine: 'Fineness', strands: 'Strands in a knot', deep: 'Length of the pile', shine: 'Sheen', per: x => `${x} to a centimetre`, pile: x => `${x} mm`, sheen: ['little', 'soft', 'strong', 'as silk'] },
}[L];
const num = (x, d = 0) => (+x.toFixed(d)).toLocaleString(L == 'fa' ? 'fa-IR' : 'en-GB', { useGrouping: false, maximumFractionDigits: d }), lim = (v, a, b) => Math.max(a, Math.min(b, v));
document.documentElement.lang = L; document.documentElement.dir = L == 'fa' ? 'rtl' : 'ltr';
try { if (JSON.parse(localStorage.getItem('carpets.dark'))) document.documentElement.dataset.theme = 'dark'; } catch {}

const all = (await (await fetch('carpets.json')).json()).carpets, cut = key.lastIndexOf('-'), id = key.slice(0, cut), v = +key.slice(cut + 1) - 1;
// only carpets with a cloth of their own are tried on here
if (!careful(id, v)) { location.replace('./'); await new Promise(() => {}); }
const me = all.find(c => c.id == id), school = me.school, P = plan(id, school, v), home = P.wool;
const name = (me.variants?.[v]?.name || me.name)[L];
document.title = `${T.title} · ${name}`;
const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`, B = (k, t, d) => `<button data-do="${k}" aria-label="${t}" title="${t}">${I(d)}</button>`;
const seg = (k, names, on = 0) => `<div class="seg" role="group" data-seg="${k}">${names.map((n, i) => `<button data-v="${i}" aria-pressed="${i == on}">${n}</button>`).join('')}</div>`;
document.body.insertAdjacentHTML('afterbegin', `<aside><h1>${T.title}</h1><p class="of">${name}</p><a class="back" href="./?rug=${encodeURIComponent(key)}">${T.back}</a>
  <div class="tabs" role="tablist">${T.tabs.map((n, i) => `<button role="tab" data-tab="${i}" aria-selected="${!i}" aria-controls="t${i}">${n}</button>`).join('')}</div>
  <section id="t0" role="tabpanel"><div id="shelf"></div><p class="note">${T.more}</p><div class="bench" id="bench"></div><h2>${T.knobs}</h2><div id="knobs"></div><button id="reset" class="line">${T.reset}</button></section>
  <section id="t1" role="tabpanel" hidden><h2>${T.where}</h2><div class="places" data-seg="place">${T.places.map((n, i) => `<button data-v="${i}" aria-pressed="${!i}"><svg viewBox="0 0 64 44" aria-hidden="true">${['<path class="r" d="M14 9h36v26H14z"/>', '<path class="f" d="M0 16h64v28H0z"/><path class="r" d="M20 20h24l8 17H12z"/>', '<path class="w" d="M0 0h64v20H0z"/><path class="f" d="M0 20h64v24H0z"/><path class="k" d="M24 4h16v11H24z"/><path class="r" d="M20 24h24l8 15H12z"/>', '<path class="w" d="M0 0h64v36H0z"/><path class="f" d="M0 36h64v8H0z"/><path class="r" d="M21 5h22v26H21z"/>'][i]}</svg>${n}</button>`).join('')}</div>
    <div id="floors"><h2>${T.floor}</h2>${seg('floor', T.floors, 1)}</div><div id="walls"><h2>${T.wall}</h2>${seg('wall', T.walls)}</div></section>
  <section id="t2" role="tabpanel" hidden><h2>${T.when}</h2>${seg('time', T.times)}<label>${T.sun}<output></output><input type="range" id="sun" min="0" max="150" value="100"></label><h2>${T.lamps}</h2><div id="lamps"></div></section></aside>
  <main tabindex="0" aria-label="${T.stage}"><canvas></canvas><div id="cm"></div><div id="bulbs"></div><p id="wait" role="status">${T.wait}</p>
  <div class="bar"><button data-see="all">${T.all}</button><button data-see="corner">${T.corner}</button><button data-see="close">${T.close}</button><button data-see="yarn">${T.yarn}</button></div>
  <div class="bar side" dir="ltr">${B('left', T.left, 'M5 11a7.5 7.5 0 1 1 1.6 6M5 5v6h6')}${B('right', T.right, 'M19 11a7.5 7.5 0 1 0-1.6 6M19 5v6h-6')}${B('flat', T.flat, 'M6 4h12v16H6z')}<button data-do="move" aria-pressed="false" aria-label="${T.move}" title="${T.move}">${I('M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3')}</button>${B('inn', T.inn, 'M5 12h14M12 5v14')}${B('out', T.out, 'M5 12h14')}</div></main>`);

/* the cloths on the shelf: real ones, each from the plan of its own design. a, b: knots or threads to a centimetre, across and along */
const ask = (w, name) => ({ name, kind: w.cloth || (w.twin ? 't' : 'p'), a: w.across / w.cm[1], b: w.rows / w.cm[0], strands: w.strands || 7, deep: w.deep || 1, shine: w.shine || 0, yarn: w.yarn, sure: w.sure });
const base = home || plan('abadeh', all.find(c => c.id == 'abadeh').school, 4).wool, shelf = [ask(base, T.own), ...READY.filter(([i, v]) => i != id).map(([i, v, fa, en]) => ask(plan(i, all.find(c => c.id == i).school, v).wool, L == 'fa' ? fa : en)), { ...ask(base, T.none), kind: '0' }];
let on = 0, s = { ...shelf[0] };
const cm = home?.cm || [200, Math.round(200 / (P.ratio || 1.5))];
const made = s => ({ ...home, cm, cloth: +s.kind || 0, twin: s.kind == 't' ? 1 : 0, strands: s.strands, deep: s.deep, shine: s.shine, high: +s.kind ? 0 : .2 + .5 * s.deep, rows: s.b * cm[0], across: s.a * cm[1] });
$('#shelf').innerHTML = shelf.map((c, i) => `<button data-c="${i}" aria-pressed="${!i}"><canvas></canvas>${c.name}</button>`).join('');
$('#knobs').innerHTML = `<label>${T.kind}<select data-k="kind">${['p', 't'].map(k => `<option value="${k}">${T.kinds[k]}</option>`).join('')}</select></label>` + [['fine', 1.5, 16, .1], ['deep', .3, 3.5, .05], ['strands', 2, 12, 1], ['shine', 0, 3, .1]].map(([k, a, b, c]) => `<label>${T[k]}<output></output><input type="range" data-k="${k}" min="${a}" max="${b}" step="${c}"></label>`).join('');
const knobs = () => { const pile = s.kind == 'p' || s.kind == 't', say = { fine: T.per(num(Math.sqrt(s.a * s.b), 1)), deep: T.pile(num(s.deep * 4.5, 1)), strands: num(s.strands), shine: T.sheen[s.shine < .5 ? 0 : s.shine < 1.3 ? 1 : s.shine < 2.1 ? 2 : 3] };
  for (const e of document.querySelectorAll('[data-k]')) { const k = e.dataset.k; e.value = k == 'fine' ? Math.sqrt(s.a * s.b) : s[k]; if (k == 'kind') { e.parentNode.hidden = !pile; continue; } e.previousElementSibling.textContent = say[k]; e.disabled = k == 'fine' ? s.kind == '0' : !pile; e.parentNode.classList.toggle('off', e.disabled); }
  document.querySelectorAll('[data-c]').forEach((b, i) => b.setAttribute('aria-pressed', i == on)); };
knobs();

/* the drawing comes from a worker, clean, and again finer where one looks */
const hand = new Worker(new URL('worker.js', import.meta.url), { type: 'module' }), jobs = new Map(); let jobN = 0;
hand.onmessage = ({ data: [n, x] }) => { const f = jobs.get(n); jobs.delete(n); f?.(typeof x == 'string' ? (console.warn(x), null) : x); };
const draw = job => new Promise(r => { jobs.set(++jobN, r); hand.postMessage([jobN, { id, school, v, ...job }]); });
const r = +Q.get('r') || (P.ratio ? 1 / P.ratio : 1.5), LONG = matchMedia('(pointer:coarse)').matches ? 4096 : 5760, even = x => Math.round(x / 2) * 2, W = r < 1 ? even(LONG * r) : LONG, H = r < 1 ? LONG : even(LONG / r);
const stage = $('main'), cv = $('main canvas'), c2 = cv.getContext('2d'), px = LONG / cm[0];      // pixels of the sheet to a centimetre
const sheet = await draw({ entire: 1, w: W, h: H, d: 1, skin: 'none' }), n = sheet && near(sheet, LONG / 1100, made(s));
if (!n) { $('#wait').textContent = T.bad; throw new Error('no near view'); }
$('#wait').hidden = true;

const inv = ([[a, b, c], [d, e, f], [g, h, i]]) => { const A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, q = 1 / (a * A + b * B + c * C); return [[A * q, (c * h - b * i) * q, (b * f - c * e) * q], [B * q, (a * i - c * g) * q, (c * d - a * f) * q], [C * q, (b * g - a * h) * q, (a * e - b * d) * q]]; };
const by = (m, x, y) => { const [X, Y, Z] = m.map(r => r[0] * x + r[1] * y + r[2]); return [X / Z, Y / Z]; };
// where one looks: a place of the sheet in the middle of the window, how near, how far turned and leaned
const V = { x: W / 2, y: H / 2, z: 1, a: 0, t: 0, yaw: 0, pitch: 0, b: 0 }, P0 = { place: 0, floor: 1, wall: 0, time: 0, sun: 1 }; let d = 1, w = 1, h = 1, moves = false; const hung = () => P0.place == 3;
// b: the picture turned back after turning and leaning, so that a carpet on a wall stays upright however one walks round it
const way = (up = 0, { x, y, z, a, t, b = 0 } = V, [w1, h1] = [w, h]) => { const c = Math.cos(a) * z, S = Math.sin(a) * z, C = w1 / 2, D = h1 / 2, k = Math.cos(t), N = Math.sin(t), F = 1.9 * Math.max(w1, h1), q = -N / F, l = up * z * k / F, X = [c, -S, -(c * x - S * y)], Y0 = [S, c, -(S * x + c * y)], R = Y0.map((v, i) => v * q + (i == 2 ? 1 - l : 0)), Y = Y0.map((v, i) => v * k - (i == 2 ? up * z * N : 0)), e = Math.cos(b), f = Math.sin(b);
  return [X.map((v, i) => e * v - f * Y[i] + C * R[i]), X.map((v, i) => f * v + e * Y[i] + D * R[i]), R]; };
const whole = () => { const a = hung() ? V.yaw * .6 : V.a, c = hung() ? 1 : Math.abs(Math.cos(a)), q = hung() ? 0 : Math.abs(Math.sin(a)); return Math.min(w * .9 / (W * c + H * q), h * .84 / ((W * q + H * c) * (hung() ? 1 : Math.cos(V.t * .8)))); };
const tidy = () => { if (hung()) { V.yaw = lim(V.yaw, -1, 1); V.pitch = lim(V.pitch, -.3, .22); const x = Math.sin(V.yaw), y = Math.sin(V.pitch) * Math.cos(V.yaw); V.t = Math.asin(Math.min(.95, Math.hypot(x, y))); V.a = V.t > 1e-5 ? Math.atan2(x, y) : 0; V.b = -V.a; } else { V.b = 0; V.t = lim(V.t, 0, 1.12); } V.z = lim(V.z, whole() * (P0.place > 1 ? .32 : .7), w / (.8 * px)); V.x = lim(V.x, 0, W); V.y = lim(V.y, 0, H); };

/* the place: a room of the size the carpet needs, the sun and the lamps. Lengths in pixels of the sheet, as near.js has them */
const WALLS = [[.90, .875, .83], [.70, .70, .69], [.20, .27, .235], [.60, .35, .27]], TIMES = [{ amb: [.50, .51, .53], sun: [.74, .71, .64], sky: [.86, .93, 1] }, { amb: [.30, .25, .27], sun: [1.02, .54, .24], sky: [1, .66, .42] }, { amb: [.05, .058, .08], sun: [.03, .045, .09], sky: [.03, .05, .11] }], GLOW = [[1, .76, .46], [1, .96, .9], [.74, .86, 1], [1, .25, .16], [.35, 1, .5]], lamps = []; let held = -1;
const unit = v => { const l = Math.hypot(...v); return v.map(x => x / l); };
function scene() {
  const { place, time, sun } = P0; if (!place && !time && sun == 1 && !lamps.length) return; const q = TIMES[time], u = px, { x, y, z, a, t, b } = V, F = 1.9 * Math.max(w, h), c = Math.cos(a), S = Math.sin(a), k = Math.cos(t), N = Math.sin(t), e = Math.cos(b), f = Math.sin(b);
  const back = (X, v, m) => { const Y = v * k + m * N, U = -v * N + m * k; return [(c * X + S * Y) / z, (-S * X + c * Y) / z, U / z]; }, eye = back(0, 0, F).map((v, i) => v + [x, y, 0][i]), D = [back(e, -f, 0), back(f, e, 0), back(0, 0, -F)], low = place == 3 ? Math.max(20, Math.min(60, 232 - cm[0] * H / Math.max(W, H))) * u : 0, top = Math.max(272 * u, H + low + 24 * u);
  // the ray of a pixel, counted from the corner of the picture
  D[2] = D[2].map((v, i) => v - D[0][i] * w / 2 - D[1][i] * h / 2);
  const o = { kind: place + 1, cm: u, eye, ray: [0, 1, 2].map(i => D.map(r => r[i])), wood: P0.floor, wallC: WALLS[P0.wall], sky: q.sky.map(v => v * (time == 2 ? 1 : .25 + .75 * Math.min(1, sun))), amb: q.amb.map(v => v * (time == 2 ? .6 + .4 * sun : .12 + .88 * sun)), sunC: q.sun.map(v => v * sun), sunD: unit([-.42, -.52, .82]) };
  const L = lamps.map(l => ({ at: l.at, strong: l.strong, dye: l.dye, to: l.spot ? [...[Math.sin(l.lean) * Math.cos(l.turn), Math.sin(l.lean) * Math.sin(l.turn), -Math.cos(l.lean)], Math.cos(l.wide)] : null }));
  if (place == 2) { o.b0 = [-130 * u, -125 * u, 0]; o.b1 = [W + 130 * u, H + 130 * u, 275 * u]; o.win = [W * .5 - 95 * u, W * .5 + 95 * u, 85 * u, 225 * u]; o.sunD = unit(time == 1 ? [-.5, -.95, .40] : [-.38, -.8, .62]); }
  if (place == 3) { o.b0 = [-175 * u, H + low - top, 0]; o.b1 = [W + 175 * u, H + low, 620 * u]; o.win = [95 * u, 245 * u, 85 * u, 225 * u]; o.sunD = unit(time == 1 ? [-.86, -.18, .5] : [-.78, -.42, .56]); }
  if (place > 1 && time < 2) { o.sunC = o.sunC.map(v => v * 1.25); o.amb = o.amb.map((v, i) => v * (time == 2 ? 1 : 1.2) * [.86, .82, .77][i]); L.push({ at: place == 2 ? [W / 2, o.b0.y ?? o.b0[1] - 30 * u, 165 * u] : [o.b0[0] - 30 * u, o.b1[1] - 160 * u, 170 * u], strong: .8 * sun, dye: q.sky, to: null }); }
  o.lights = L; return o;
}
let frame = 0; const paint = () => { frame = 0; d = Math.min(2, devicePixelRatio || 1); const a = Math.round(stage.clientWidth * d), b = Math.round(stage.clientHeight * d); if (!a || !b) return; if (a != w || b != h) { const first = w == 1; w = cv.width = a; h = cv.height = b; if (first) see('all', 1); } tidy();
  const J = inv(way()), K = V.t > .001 ? inv(way(n.thick)) : J;
  const more = n.show(w, h, 0, 0, V.z, K, J, { scene: scene(), bare: s.kind == '0' ? 1 : 0, shade: V.t > .001 ? 1 : 0 });
  c2.clearRect(0, 0, w, h); c2.drawImage(n.canvas, 0, 0);
  const dots = $('#bulbs'); while (dots.children.length > lamps.length) dots.lastChild.remove(); while (dots.children.length < lamps.length) dots.append(document.createElement('i'));
  lamps.forEach((l, i) => { const e = dots.children[i], m = way(l.at[2]), q = m[2][0] * l.at[0] + m[2][1] * l.at[1] + m[2][2], [x, y] = by(m, l.at[0], l.at[1]); e.hidden = q < .08; e.dataset.l = i; e.textContent = num(i + 1); e.className = i == held ? 'on' : ''; e.style.cssText = `left:${lim(x / w * 100, 2, 98)}%;top:${lim(y / h * 100, 3, 97)}%;--l:rgb(${l.dye.map(v => Math.round(255 * Math.min(1, v * .85 + .15)))})`; });
  const k = V.z * px / d, c = [.1, .2, .5, 1, 2, 5, 10, 20, 50, 100].findLast(c => c * k < 130) || .1; $('#cm').style.width = c * k + 'px'; $('#cm').textContent = c < 1 ? `${num(c * 10)} ${T.mm}` : `${num(c)} ${T.cm}`;
  if (more) go(); else refine(); };
const go = () => { frame ||= requestAnimationFrame(paint); };
let goal = 0; const glide = to => { const from = { ...V }, t0 = performance.now(), me = ++goal, ms = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 520, f = t => { if (me != goal) return; const q = lim((t - t0) / ms, 0, 1), e = 1 - (1 - q) ** 3; for (const k in to) V[k] = k == 'z' ? from.z * (to.z / from.z) ** e : from[k] + (to[k] - from[k]) * e; go(); if (q < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
const wide = c => w / (c * px);
function see(k, once) { const up = hung(), far = P0.place > 1 ? .58 : 1, A = up ? 0 : k == 'all' ? -.5 : k == 'corner' ? .6 : k == 'close' ? -.35 : -.3, t = up ? 0 : k == 'all' ? .85 : k == 'corner' ? .95 : k == 'close' ? .75 : .8, to = k == 'all' ? { x: W / 2, y: H / 2 } : k == 'corner' ? { x: W * .09, y: H * .93, z: wide(30) } : { x: W * .32, y: H * .4, z: wide(k == 'close' ? 14 : 3) };
  Object.assign(to, up ? { yaw: k == 'all' ? -.3 : -.5, pitch: 0 } : { a: A, t });
  if (k == 'all') { const o = { ...V }; Object.assign(V, to); to.z = whole() * far; Object.assign(V, o); } if (once) Object.assign(V, to); else glide(to); }

// the part one looks at, drawn finer; one at a time, once the hand rests
let part = null, busy = false, top = 8, rest = 0; const refine = () => { clearTimeout(rest); rest = setTimeout(async () => { const f = Math.min(top, [8, 6, 4, 3, 2].findLast(f => f >= V.z * .93) || 8); if (busy || V.z <= 1.1 || f < 2) return;
  const J = inv(way()), C = [[0, 0], [1, 0], [0, 1], [1, 1]].map(([i, j]) => by(J, i * w, j * h)), m = (i, f, lo, hi) => lim(f(...C.map(c => c[i])), lo, hi); let x0 = m(0, Math.min, 0, W), y0 = m(1, Math.min, 0, H), x1 = m(0, Math.max, 0, W), y1 = m(1, Math.max, 0, H);
  const most = 3600 / f; if (x1 - x0 > most) { x0 = lim(V.x - most / 2, 0, W - most); x1 = x0 + most; } if (y1 - y0 > most) { y0 = lim(V.y - most / 2, 0, H - most); y1 = y0 + most; } if (x1 - x0 < 4 || y1 - y0 < 4) return;
  if (part && part.f >= f && part.x <= x0 + 1 && part.y <= y0 + 1 && part.X >= x1 - 1 && part.Y >= y1 - 1) return;
  const gx = (x1 - x0) * .12, gy = (y1 - y0) * .12, x = Math.floor(Math.max(0, x0 - gx)), y = Math.floor(Math.max(0, y0 - gy)), X = Math.ceil(Math.min(W, x1 + gx)), Y = Math.ceil(Math.min(H, y1 + gy));
  busy = true; const c = await draw({ w: W * f, h: H * f, view: [x * f, y * f, (X - x) * f, (Y - y) * f], f, room: LONG < 5000 ? 16e6 : 9e7 }); busy = false;
  if (c && n.agrees(c, x, y, f) && n.fine(c, x, y, f)) part = { x, y, X, Y, f }; else top = [6, 4, 3, 2].find(x => x < f) || 1; c?.close?.(); go(); }, 180); };

/* the sample beside it, as in the opened carpet: undyed or dyed, flat and in the round. Made anew when a knob has come to rest */
let show = null, later = 0; const sample = now => { clearTimeout(later); later = setTimeout(() => { const box = $('#bench'), dyed = box.querySelector('[data-dye="1"]')?.getAttribute('aria-pressed') == 'true'; show?.end(); show = null; box.hidden = s.kind == '0'; if (box.hidden || $('#t0').hidden) return; const same = ['kind', 'a', 'b', 'strands', 'deep', 'shine'].every(k => s[k] == shelf[on][k]), m = made(s);
  show = bench(box, { wool: { ...m, yarn: s.yarn, sure: same ? s.sure : '', ends: [0, 0], web: [0, 0] }, lang: L, num, shut: () => {}, dye: async (sw, sl, N) => { const lies = W > H, x = Math.round(W * .42), y = Math.round(H * .4), a = Math.round((lies ? sl : sw) * W), b = Math.round((lies ? sw : sl) * H), f = Math.min(8, Math.max(1, N / a)), c = await draw({ w: W * f, h: H * f, view: [x, y, a, b].map(v => Math.round(v * f)), f, room: 16e6 }); if (!c) return null; const k = document.createElement('canvas'); k.width = k.height = N; k.getContext('2d').drawImage(c, 0, 0, N, N); c.close?.(); return k; } });
  box.classList.toggle('mine', !same); if (dyed) box.querySelector('[data-dye="1"]')?.click(); }, now ? 0 : 320); };
const dress = () => { n.weave(made(s)); knobs(); go(); sample(); };
$('#shelf').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (b) { on = +b.dataset.c; s = { ...shelf[on] }; dress(); } });
$('#knobs').addEventListener('input', e => { const k = e.target.dataset.k, x = e.target.value; if (k == 'kind') s.kind = x; else if (k == 'fine') { const q = +x / Math.sqrt(s.a * s.b); s.a *= q; s.b *= q; } else s[k] = +x; dress(); });
$('#reset').addEventListener('click', () => { s = { ...shelf[on] }; dress(); });

// the three leaves, the place and the time of day
const leaf = k => { document.querySelectorAll('[data-tab]').forEach((b, i) => { b.setAttribute('aria-selected', i == k); $('#t' + i).hidden = i != k; }); sample(1); };
$('.tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) leaf(+b.dataset.tab); });
const places = () => { $('#floors').hidden = P0.place == 0; $('#walls').hidden = P0.place < 2; $('#sun').value = P0.sun * 100; $('#sun').previousElementSibling.textContent = T.per100(num(P0.sun * 100)); for (const g of document.querySelectorAll('[data-seg]')) if (g.dataset.seg in P0) g.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i == P0[g.dataset.seg])); };
let picked = false; const newLamp = () => { const i = lamps.length, up = hung(); lamps.push({ at: up ? [W * (.25 + .5 * (i % 2)), -H * .02, 75 * px] : [W * (.22 + .56 * (i % 2)), H * (.25 + .4 * (i >> 1 & 1)), 130 * px], dye: GLOW[0], c: 0, strong: .9, spot: false, lean: up ? .5 : 0, turn: Math.PI / 2, wide: .5 }); held = i; lampList(); go(); };
$('aside').addEventListener('click', e => { const b = e.target.closest('[data-seg] [data-v]'); if (!b) return; const k = b.parentNode.dataset.seg, v = +b.dataset.v; if (k in P0) { const was = P0[k]; P0[k] = v; if (k == 'floor') picked = true; if (k == 'place' && v != was) { if (!picked) P0.floor = v > 1 ? 1 : 0; if ((v == 3) != (was == 3)) { lamps.forEach((l, i) => { l.at = v == 3 ? [W * (.25 + .5 * (i % 2)), -H * .02, 75 * px] : [W * (.22 + .56 * (i % 2)), H * .25, 130 * px]; }); V.yaw = V.pitch = 0; lampList(); } see('all', 1); } if (k == 'time') { P0.sun = 1; if (v == 2 && !lamps.length) newLamp(); } places(); go(); } });
$('#sun').addEventListener('input', e => { P0.sun = e.target.value / 100; places(); go(); });
const hex = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join(''), LK = [['strong', 5, 250, v => v.strong * 100, (l, x) => l.strong = x / 100, x => T.per100(num(x))], ['up', 15, 300, l => l.at[2] / px, (l, x) => l.at[2] = x * px, x => `${num(x)} ${T.cm}`], ['lean', 0, 85, l => l.lean * 180 / Math.PI, (l, x) => l.lean = x * Math.PI / 180, x => T.deg(num(x))], ['turn', 0, 360, l => (l.turn * 180 / Math.PI + 360) % 360, (l, x) => l.turn = x * Math.PI / 180, x => T.deg(num(x))], ['wide', 8, 70, l => l.wide * 180 / Math.PI, (l, x) => l.wide = x * Math.PI / 180, x => T.deg(num(x * 2))]];
function lampList() { const l = lamps[held]; $('#lamps').innerHTML = `<div class="ls">${lamps.map((l, i) => `<button data-hold="${i}" aria-pressed="${i == held}"><i style="background:${hex(l.dye)}"></i>${T.lampN(num(i + 1))}</button>`).join('')}${lamps.length < 6 ? `<button data-add class="line">${T.add}</button>` : ''}</div>` + (!l ? `<p class="note">${T.none_}</p>` : `<p class="note">${T.drag}</p><h3>${T.shape}</h3>${seg('shape', T.shapes, +l.spot)}<h3>${T.dye}</h3><div class="glow">${GLOW.map((c, i) => `<button data-glow="${i}" aria-pressed="${l.c == i}" aria-label="${T.dyes[i]}" title="${T.dyes[i]}" style="background:${hex(c)}"></button>`).join('')}<input type="color" value="${hex(l.dye)}" aria-label="${T.any}" title="${T.any}"></div>${LK.filter(([k]) => l.spot || k == 'strong' || k == 'up').map(([k, a, b, of, , say]) => `<label>${k == 'up' && hung() ? T.off : T[k]}<output>${say(of(l))}</output><input type="range" data-lk="${k}" min="${a}" max="${b}" value="${of(l)}"></label>`).join('')}<button data-drop class="line">${T.drop}</button>`); }
$('#lamps').addEventListener('click', e => { const b = e.target.closest('button'), l = lamps[held]; if (!b) return; if (b.dataset.hold) held = +b.dataset.hold; else if ('add' in b.dataset) return newLamp(); else if ('drop' in b.dataset) { lamps.splice(held, 1); held = lamps.length - 1; } else if (b.dataset.glow) { l.c = +b.dataset.glow; l.dye = GLOW[l.c]; } else if (b.parentNode.dataset.seg == 'shape') { l.spot = b.dataset.v == '1'; if (l.spot) l.strong = Math.max(l.strong, 1.3); } lampList(); go(); });
$('#lamps').addEventListener('input', e => { const l = lamps[held]; if (e.target.type == 'color') { l.dye = [1, 3, 5].map(i => parseInt(e.target.value.slice(i, i + 2), 16) / 255); l.c = -1; $('#lamps .ls [aria-pressed=true] i').style.background = e.target.value; document.querySelectorAll('.glow button').forEach(b => b.setAttribute('aria-pressed', false)); } const k = LK.find(k => k[0] == e.target.dataset.lk); if (k) { k[4](l, +e.target.value); e.target.previousElementSibling.textContent = k[5](+e.target.value); } go(); });
places(); lampList();
stage.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.see) return see(b.dataset.see); const k = b.dataset.do;
  if (k == 'move') { moves = !moves; b.setAttribute('aria-pressed', moves); }
  if (k == 'left' || k == 'right') glide(hung() ? { yaw: V.yaw + (k == 'left' ? -1 : 1) * Math.PI / 12 } : { a: V.a + (k == 'left' ? -1 : 1) * Math.PI / 12 }); if (k == 'flat') glide(hung() ? { yaw: 0, pitch: 0 } : { a: 0, t: 0 }); if (k == 'inn' || k == 'out') glide({ z: V.z * (k == 'inn' ? 1.6 : 1 / 1.6) }); });

// one finger turns and leans it; two bring it nearer, turn and move it. Shift, the right button or the cross of arrows: one finger moves it
const hands = new Map(); let light = null; const at = e => { const r = stage.getBoundingClientRect(); return [(e.clientX - r.left) * d, (e.clientY - r.top) * d]; };
const shift = (p, q) => { const J = inv(way()), [a, b] = [by(J, ...p), by(J, ...q)]; if ([...a, ...b].every(isFinite)) { V.x -= lim(b[0] - a[0], -W / 3, W / 3); V.y -= lim(b[1] - a[1], -H / 3, H / 3); } };
const zoom = (k, p) => { const a = by(inv(way()), ...p); V.z = lim(V.z * k, whole() * .7, w / (.8 * px)); const b = by(inv(way()), ...p); if ([...a, ...b].every(isFinite)) { V.x += lim(a[0] - b[0], -W / 4, W / 4); V.y += lim(a[1] - b[1], -H / 4, H / 4); } };
stage.addEventListener('pointerdown', e => { if (e.target.closest('.bar')) return; goal++; light = e.target.dataset.l ? lamps[held = +e.target.dataset.l] : null; if (light && !$('#t2').hidden) lampList(); const p = at(e); p.move = moves || e.shiftKey || e.button == 2; hands.set(e.pointerId, p); try { stage.setPointerCapture(e.pointerId); } catch {} });
stage.addEventListener('pointermove', e => { const a = hands.get(e.pointerId); if (!a) return; const b = at(e), o = [...hands].find(([k]) => k != e.pointerId)?.[1]; b.move = a.move;
  if (light) { const m = inv(way(light.at[2])), [u, v] = [by(m, ...a), by(m, ...b)]; if ([...u, ...v].every(isFinite)) { light.at[0] = lim(light.at[0] + v[0] - u[0], -W, 2 * W); light.at[1] = lim(light.at[1] + v[1] - u[1], -H, 2 * H); } }
  else if (o) { const D = p => Math.hypot(p[0] - o[0], p[1] - o[1]) || 1, G = p => Math.atan2(p[1] - o[1], p[0] - o[0]), mid = p => [(p[0] + o[0]) / 2, (p[1] + o[1]) / 2]; let g = G(b) - G(a); g -= Math.round(g / 2 / Math.PI) * 2 * Math.PI; shift(mid(a), mid(b)); if (!hung()) V.a += g; zoom(D(b) / D(a), mid(b)); }
  else if (a.move) shift(a, b); else if (hung()) { V.yaw -= (b[0] - a[0]) / d * .004; V.pitch -= (b[1] - a[1]) / d * .003; } else { V.a -= (b[0] - a[0]) / d * .007; V.t -= (b[1] - a[1]) / d * .006; }
  hands.set(e.pointerId, b); go(); });
for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, e => { hands.delete(e.pointerId); if (!hands.size) light = null; });
stage.addEventListener('contextmenu', e => e.preventDefault());
stage.addEventListener('wheel', e => { e.preventDefault(); goal++; zoom(Math.exp(-lim(e.deltaMode ? e.deltaY * 30 : e.deltaY, -60, 60) * (e.ctrlKey ? .012 : .005)), at(e)); go(); }, { passive: false });
stage.addEventListener('keydown', e => { if (e.target != stage) return; const m = { ArrowLeft: () => { V.a += .12; V.yaw += .1; }, ArrowRight: () => { V.a -= .12; V.yaw -= .1; }, ArrowUp: () => { V.t += .08; V.pitch += .05; }, ArrowDown: () => { V.t -= .08; V.pitch -= .05; }, '+': () => V.z *= 1.25, '=': () => V.z *= 1.25, '-': () => V.z /= 1.25 }[e.key]; if (m) { e.preventDefault(); goal++; m(); go(); } });
new ResizeObserver(go).observe(stage);

// each cloth on the shelf shows a piece of this very carpet, twelve millimetres wide
const k = 2, A = Math.round(104 * k), E = Math.round(A / 1.25), o = { x: W * .32, y: H * .4, z: A / (1.2 * px), a: 0, t: 0 }, half = Math.ceil(1.3 * px), bit = [Math.round(o.x) - half, Math.round(o.y) - half, 2 * half, 2 * half];
dress();
{ const c = await draw({ w: W * 6, h: H * 6, view: bit.map(v => v * 6), f: 6, room: LONG < 5000 ? 16e6 : 9e7 }); if (c && n.agrees(c, bit[0], bit[1], 6)) n.fine(c, bit[0], bit[1], 6, 1); c?.close?.(); part = null; }
for (const [i, c] of document.querySelectorAll('#shelf canvas').entries()) { const J = inv(way(0, o, [A, E])); n.weave(made(shelf[i])); n.show(A, E, 0, 0, o.z, J, J, { bare: shelf[i].kind == '0' ? 1 : 0 }); c.width = A; c.height = E; c.getContext('2d').drawImage(n.canvas, 0, 0); }
dress();
