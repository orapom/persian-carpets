/* The cloth of the opened carpet, beside it: a small piece of it as it comes before any dye, flat and standing free, in the true size of its knots.
   One turns it, leans it, comes nearer and moves a lamp over it; the dye of the carpet can be laid on. const c = bench(host, options); c.end() */
import { near } from './near.js';

const W = {
  fa: { title: 'بافت این فرش', shut: 'بستن بافت', solid: 'سه‌بعدی', flat: 'دوبعدی، از روبه‌رو', hint: 'بکش تا بچرخد؛ چراغ را هم جابه‌جا کن', raw: 'بی‌رنگ', dyed: 'رنگ‌شده', lamp: 'بلندی چراغ', zoom: 'نزدیکی', cm: 'سانتی‌متر', mm: 'میلی‌متر', tied: 'گره چطور بسته می‌شود', wait: 'رنگ‌کردن…',
    name: { p: 'قالی با گره فارسی', t: 'قالی با گره ترکی', 1: 'گلیم', 2: 'سوماک', 3: 'جاجیم', 4: 'نمد' },
    say: { p: 'در این گره، نخ پرز دور یک تار کامل می‌پیچد و از زیر تار کناری رد می‌شود. برای همین هر گره یک سر نزدیک به هم دارد و خط‌های نقش نرم‌تر درمی‌آیند.', t: 'در این گره، نخ پرز روی هر دو تار می‌افتد و دو سرش از میان آن‌ها بالا می‌آید. برای همین هر گره دو سر هم‌اندازه دارد و بافت درشت‌تر و محکم‌تر دیده می‌شود.', 1: 'این بافت پرز ندارد. پودهای رنگی از زیر و روی تارها رد می‌شوند و آن‌ها را می‌پوشانند؛ رنگ همان پود است.', 2: 'این بافت پرز ندارد. پود رنگی دور تارها می‌پیچد و ردیف‌های مورب می‌سازد که مثل گیس بافته دیده می‌شوند.', 3: 'این بافت پرز ندارد. تارهای رنگی روی کار می‌آیند و پود را می‌پوشانند؛ برای همین نقش‌ها نوارهای بلند هستند.', 4: 'این یکی بافته نمی‌شود. پشم را خیس می‌کنند و می‌مالند تا الیافش در هم قفل شود؛ تار و پود و گره ندارد.' },
    rows: { dens: 'تراکم', step: 'اندازهٔ هر گره', thread: 'تار و پود', yarn: 'جنس نخ', strands: 'رشته‌های هر گره', pile: 'پرز', shine: 'برق' },
    dens: (n, r) => `حدود ${n} گره در دسی‌متر مربع، یعنی ${r} گره در هر سانتی‌متر`, thread: (a, b) => `${a} تار و ${b} پود در ده سانتی‌متر`, yarns: (a, b, c) => [a && `تار ${a}`, b && `پود ${b}`, c && `پرز ${c}`].filter(Boolean).join('، '), stuff: { c: 'پنبه', w: 'پشم', s: 'ابریشم' }, or: ' یا ', pile: ['کوتاه', 'متوسط', 'بلند'], shine: ['کم', 'ملایم', 'زیاد، مثل ابریشم'],
    sure: { D: 'شمرده از روی عکس', d: 'از دانش‌نامهٔ همین نوع', k: 'از دانش‌نامهٔ همین نوع', '': 'تخمین ما' } },
  en: { title: 'The cloth of this carpet', shut: 'Close the cloth', solid: 'In the round', flat: 'Flat, from the front', hint: 'Drag to turn it; move the lamp too', raw: 'Undyed', dyed: 'Dyed', lamp: 'Height of the lamp', zoom: 'Nearness', cm: 'cm', mm: 'mm', tied: 'How it is tied', wait: 'Dyeing…',
    name: { p: 'Pile, Persian knot', t: 'Pile, Turkish knot', 1: 'Kilim', 2: 'Soumak', 3: 'Jajim', 4: 'Felt' },
    say: { p: 'The yarn goes right round one warp and passes behind the next. Each knot ends in one close tuft, and the lines of the design come out softer.', t: 'The yarn lies over two warps and both its ends come up between them. Each knot has two equal heads, and the cloth looks coarser and firmer.', 1: 'There is no pile. Coloured wefts pass over and under the warps and hide them; the colour is the weft.', 2: 'There is no pile. The coloured weft is wrapped round the warps in slanting rows that look like a plait.', 3: 'There is no pile. Coloured warps lie on top and hide the weft, so the patterns are long stripes.', 4: 'This is not woven. Wool is wetted and rubbed until its fibres lock; it has no warp, weft or knots.' },
    rows: { dens: 'Density', step: 'Size of a knot', thread: 'Warp and weft', yarn: 'Yarn', strands: 'Strands in a knot', pile: 'Pile', shine: 'Sheen' },
    dens: (n, r) => `about ${n} knots to a square decimetre, ${r} to a centimetre`, thread: (a, b) => `${a} warps and ${b} wefts in ten centimetres`, yarns: (a, b, c) => [a && `warp of ${a}`, b && `weft of ${b}`, c && `pile of ${c}`].filter(Boolean).join(', '), stuff: { c: 'cotton', w: 'wool', s: 'silk' }, or: ' or ', pile: ['short', 'medium', 'long'], shine: ['little', 'soft', 'strong, as silk'],
    sure: { D: 'counted on the photograph', d: 'from the encyclopedia of its type', k: 'from the encyclopedia of its type', '': 'our estimate' } },
};

// how a thread goes, drawn plainly: the warps from the front (and, for a knot, seen from above, cut through)
const warp = x => `<path class="wp" d="M${x} 4V86"/>`, cut = (x, y = 62) => `<circle class="wp" cx="${x}" cy="${y}" r="7"/>`;
const SIGNS = {
  p: [30, 128].map(x => cut(x, 46) + cut(x + 36, 46) + `<path class="yn" d="M${x + 52} 6V48C${x + 52} 72 ${x + 24} 72 ${x + 22} 50C${x + 20} 24 ${x - 14} 22 ${x - 14} 46C${x - 14} 70 ${x + 13} 70 ${x + 13} 46V6"/>`).join(''),
  t: [40, 76, 124, 160].map(x => cut(x, 40)).join('') + [58, 142].map(x => `<path class="yn" d="M${x - 5} 10V44C${x - 5} 58 ${x - 31} 60 ${x - 31} 40S${x - 10} 24 ${x} 24 ${x + 31} 20 ${x + 31} 40 ${x + 5} 58 ${x + 5} 44V10"/>`).join(''),
  1: [30, 65, 100, 135, 170].map(warp).join('') + [18, 36, 54, 72].map((y, j) => `<path class="yn" d="M8 ${y}${[30, 65, 100, 135, 170].map((x, i) => `Q${x} ${y + ((i + j) % 2 ? 11 : -11)} ${x + 17.5} ${y}`).join('')}"/>`).join(''),
  2: [30, 65, 100, 135, 170].map(warp).join('') + [22, 46, 70].map(y => [30, 65, 100, 135].map(x => `<path class="yn" d="M${x - 9} ${y + 9}L${x + 44} ${y - 9}"/>`).join('')).join(''),
  3: [18, 38, 58, 78, 98, 118, 138, 158, 178].map((x, i) => `<path class="yn" d="M${x} 4V86" stroke-dasharray="${i % 2 ? '30 12' : '9 12 30 12'}"/>`).join('') + [22, 64].map(y => `<path class="wp thin" d="M4 ${y}H196"/>`).join(''),
  4: Array.from({ length: 46 }, (_, i) => { const a = i * 2.4, x = 12 + (i * 73) % 170, y = 10 + (i * 41) % 70; return `<path class="yn thin" d="M${x} ${y}q${(Math.cos(a) * 18).toFixed(1)} ${(Math.sin(a) * 18).toFixed(1)} ${(Math.cos(a + 1) * 30).toFixed(1)} ${(Math.sin(a + 1) * 16).toFixed(1)}"/>`; }).join(''),
};

/* wool: as in the plan of the design (src/compose.js). lang: fa or en. num(n, digits): a number in that language. dye(part): a promise of a canvas
   of that share of the carpet, or null. shut(): what the cross does */
export function bench(host, { wool, lang, num, dye, shut }) {
  const t = W[lang], a = wool, d = Math.min(2, devicePixelRatio || 1), kind = a.cloth || (a.twin ? 't' : 'p'), long = a.cm[0], wide = a.cm[1];
  const rows = a.rows / long, across = a.across / wide, side = a.cloth == 4 ? 4 : Math.min(6, Math.max(1.3, (a.cloth ? 22 : 15) / across));      // knots to a cm; the piece has some fifteen of them
  const sure = k => { const s = a.sure || ''; return s.includes(k.toUpperCase()) ? k.toUpperCase() : s.includes(k) ? k : ''; }, mark = k => `<small class="${k ? '' : 'est'}">${t.sure[k]}</small>`, stuff = s => [...s || ''].map(k => t.stuff[k]).join(t.or), name = t.rows, row = (k, v, m) => v ? `<dt>${k}</dt><dd>${v}${m ?? ''}</dd>` : '';
  let [y0, y1, y2] = a.yarn || []; if (a.cloth) { y1 ||= y2; if (a.cloth < 4) y2 = ''; else y0 = y1 = ''; } const high = a.cloth ? a.cloth == 4 ? .6 : .3 : .2 + .5 * a.deep;
  host.innerHTML = `<header><h3>${t.title}</h3><button data-shut aria-label="${t.shut}" title="${t.shut}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <p class="nm">${t.name[kind]}${a.cloth || sure('k') ? '' : mark('')}</p>
    <div class="st solid" tabindex="0" role="application" aria-label="${t.solid}. ${t.hint}"><canvas></canvas><b>${t.solid}</b><i class="bulb" role="slider" aria-label="${t.lamp}"></i><em></em></div>
    <div class="st flat"><canvas></canvas><b>${t.flat}</b><em></em></div>
    <div class="sw"><span><button data-dye="0" aria-pressed="true">${t.raw}</button><button data-dye="1" aria-pressed="false">${t.dyed}</button></span><label>${t.zoom}<input type="range" data-n min="0" max="1" step=".01" value=".06"></label><label>${t.lamp}<input type="range" data-h min=".08" max="1" step=".01" value=".55"></label></div>
    <p class="say">${t.say[kind]}</p>
    <svg class="tie" viewBox="0 0 200 90" role="img" aria-label="${t.tied}">${SIGNS[kind]}</svg>
    <dl>${a.cloth ? a.cloth == 4 ? '' : row(name.thread, t.thread(num(Math.round(across * 10)), num(Math.round(rows * 10))), mark('')) : row(name.dens, t.dens(num(Math.round(rows * across * 100 / 50) * 50), num((rows + across) / 2, 1)), mark(sure('d'))) + row(name.step, `${num(10 / across, 1)} × ${num(10 / rows, 1)} ${t.mm}`)}
    ${row(name.yarn, a.cloth == 4 ? stuff(y2) : t.yarns(stuff(y0), stuff(y1), stuff(y2)), mark('d'))}${a.cloth ? '' : row(name.strands, num(a.strands), mark('')) + row(name.pile, t.pile[a.deep < .85 ? 0 : a.deep < 1.3 ? 1 : 2], mark('')) + row(name.shine, t.shine[a.shine < .9 ? 0 : a.shine < 2 ? 1 : 2], mark(''))}</dl>`;
  // the undyed piece: wool is ivory, silk paler, cotton shows only at the edge; no two tufts are quite the same
  const N = 1024, plain = document.createElement('canvas'), g = plain.getContext('2d'); plain.width = plain.height = N;
  g.fillStyle = a.shine >= 2 ? '#FFF8E6' : a.cloth == 4 ? '#EADBBB' : '#F8ECCB'; g.fillRect(0, 0, N, N);
  let r = 7; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647, nx = a.cloth == 4 ? 40 : across * side, ny = a.cloth == 4 ? 40 : rows * side;
  for (let y = 0; y < ny; y++) { const lot = rnd(); for (let x = 0; x < nx; x++) { g.fillStyle = rnd() > .5 ? `rgba(255,248,230,${(rnd() * .10 + lot * .04).toFixed(3)})` : `rgba(104,80,48,${(rnd() * .09 + lot * .03).toFixed(3)})`; g.fillRect(x / nx * N, y / ny * N, N / nx + .6, N / ny + .6); } }
  const piece = { ...a, cm: [side, side], rows: a.cloth == 4 ? 60 : ny, across: a.cloth == 4 ? 60 : nx, ends: [0, 0], web: [0, 0], cut: 1, high };
  const n = near(plain, 4, piece); if (!n) { host.classList.add('none'); return { end() {} }; }
  const V = { a: -.55, t: .82, z: .06, lamp: [.3, .2], high: .55 }, [solid, flat] = host.querySelectorAll('.st'), cs = host.querySelectorAll('.st canvas'), bulb = host.querySelector('.bulb'), ems = host.querySelectorAll('.st em');
  const inv = ([[a, b, c], [d, e, f], [g, h, i]]) => { const A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, q = 1 / (a * A + b * B + c * C); return [[A * q, (c * h - b * i) * q, (b * f - c * e) * q], [B * q, (a * i - c * g) * q, (c * d - a * f) * q], [C * q, (b * g - a * h) * q, (a * e - b * d) * q]]; };
  // from a place on the piece, up over the floor, to a pixel of the picture: turned round its middle, then leaned back, as page.js does for the carpet
  const way = (w, h, z, A, T, up) => { const c = Math.cos(A) * z, s = Math.sin(A) * z, C = w / 2, D = h / 2, k = Math.cos(T), S = Math.sin(T), F = 2.4 * Math.max(w, h), q = -S / F, l = up * z * k / F, m = N / 2;
    const X = [c, -s, -(c - s) * m], Y = [s, c, -(s + c) * m], R = Y.map((v, i) => v * q + (i == 2 ? 1 - l : 0)); return [X.map((v, i) => v + C * R[i]), Y.map((v, i) => v * k - (i == 2 ? up * z * S : 0) + D * R[i]), R]; };
  const bar = (e, px) => { const s = [.1, .2, .5, 1, 2].findLast(s => s * px < 110) || .1; e.style.width = s * px + 'px'; e.textContent = s < 1 ? `${num(s * 10)} ${t.mm}` : `${num(s)} ${t.cm}`; };
  let on = 0, alive = true, ready = null;
  const paint = () => { on = 0; if (!alive) return; let more = false;
    for (const [i, box] of [solid, flat].entries()) { const w = Math.round(box.clientWidth * d), h = Math.round(box.clientHeight * d); if (!w || !h) continue; const c = cs[i]; if (c.width != w || c.height != h) { c.width = w; c.height = h; }
      const near = 1 + V.z * V.z * 7 + V.z * 1.5, z = i ? w / N * 1.02 * near : Math.min(w, h * 1.25) / N * .62 * near, A = i ? 0 : V.a, T = i ? 0 : V.t, J = inv(way(w, h, z, A, T, 0)), I = T > .001 ? inv(way(w, h, z, A, T, n.thick)) : J;
      const at = i ? [V.lamp[0] * w, V.lamp[1] * h] : [V.lamp[0] * w, V.lamp[1] * h], q = (i ? J : inv(way(w, h, z, A, T * .35, 0))).map(r => r[0] * at[0] + r[1] * at[1] + r[2]), lim = v => Math.max(-N * .8, Math.min(N * 1.8, v));
      more = n.show(w, h, 0, 0, z, I, J, { lamp: [lim(q[0] / q[2]), lim(q[1] / q[2]), V.high * N], shade: T > .001 ? 1 : 0 }) || more; const x = c.getContext('2d'); x.clearRect(0, 0, w, h); x.drawImage(n.canvas, 0, 0); bar(ems[i], z * N / side / d); }
    bulb.style.left = V.lamp[0] * 100 + '%'; bulb.style.top = V.lamp[1] * 100 + '%'; bulb.style.scale = .8 + V.high * .6; if (more) ask(); };
  const ask = () => { if (!on) on = requestAnimationFrame(paint); }, lean = v => V.t = Math.max(0, Math.min(1.2, v)), zoom = v => { V.z = Math.max(0, Math.min(1, v)); host.querySelector('[data-n]').value = V.z; };
  const hands = new Map(); let light = false;
  const down = e => { e.stopPropagation(); hands.set(e.pointerId, [e.clientX, e.clientY]); light = e.target == bulb; try { solid.setPointerCapture(e.pointerId); } catch {} };
  const move = e => { const p = hands.get(e.pointerId); if (!p) return; e.stopPropagation(); const q = [e.clientX, e.clientY], r = solid.getBoundingClientRect();
    if (light) V.lamp = [(q[0] - r.left) / r.width, (q[1] - r.top) / r.height].map(v => Math.max(.03, Math.min(.97, v)));
    else if (hands.size == 1) { V.a -= (q[0] - p[0]) * .01; lean(V.t - (q[1] - p[1]) * .008); }
    else { const o = [...hands].find(([k]) => k != e.pointerId)[1], f = p => [Math.hypot(p[0] - o[0], p[1] - o[1]), Math.atan2(p[1] - o[1], p[0] - o[0])], [l, A] = f(p), [l2, B] = f(q); let s = B - A; if (s > Math.PI) s -= 2 * Math.PI; if (s < -Math.PI) s += 2 * Math.PI; V.a += s; zoom(V.z + Math.log2(l2 / l) * .35); }
    hands.set(e.pointerId, q); ask(); };
  const up = e => { hands.delete(e.pointerId); if (!hands.size) light = false; };
  solid.addEventListener('pointerdown', down); solid.addEventListener('pointermove', move); solid.addEventListener('pointerup', up); solid.addEventListener('pointercancel', up);
  for (const s of [solid, flat]) s.addEventListener('wheel', e => { e.preventDefault(); e.stopPropagation(); zoom(V.z - e.deltaY * (e.ctrlKey ? .01 : .002)); ask(); }, { passive: false });
  solid.addEventListener('keydown', e => { const k = e.key, m = { ArrowLeft: () => V.a += .15, ArrowRight: () => V.a -= .15, ArrowUp: () => lean(V.t + .1), ArrowDown: () => lean(V.t - .1), '+': () => zoom(V.z + .08), '=': () => zoom(V.z + .08), '-': () => zoom(V.z - .08) }[k]; if (m) { e.preventDefault(); e.stopPropagation(); m(); ask(); } });
  host.addEventListener('input', e => { e.stopPropagation(); if (e.target.matches('[data-n]')) V.z = +e.target.value; if (e.target.matches('[data-h]')) V.high = +e.target.value; ask(); });
  host.addEventListener('keydown', e => { if (e.target.matches('input')) e.stopPropagation(); });
  host.addEventListener('click', async e => { if (e.target.closest('[data-shut]')) return shut(); const b = e.target.closest('[data-dye]'); if (!b) return; const want = +b.dataset.dye, all = host.querySelectorAll('[data-dye]');
    if (want && !ready) { b.textContent = t.wait; ready = dye(side / wide, side / long, N).catch(() => null); } const c = want ? await ready : plain; if (!alive) return; all[1].textContent = t.dyed; if (!c) { ready = null; return; }
    all.forEach(x => x.setAttribute('aria-pressed', x == b)); n.fine(c, 0, 0, c.width / N); ask(); });
  const ro = new ResizeObserver(ask); ro.observe(solid); ro.observe(flat); paint();
  return { end() { alive = false; cancelAnimationFrame(on); ro.disconnect(); n.end(); host.replaceChildren(); } };
}
