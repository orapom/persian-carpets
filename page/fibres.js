/* The cloth part of "Reading a carpet": how a carpet is woven, what density is, how a knot takes its dye, the kinds of cloth,
   and how this page weaves its own. All pictures are made here, live, of one small piece of the Abadeh carpet.

   html(L)            the sections, in fa or en
   mount(box, L)      brings them to life; gives back what ends them */
import { near } from './near.js';
import { plan, woolOf as known } from '../src/compose.js';

const CM = 14, KEY = ['abadeh', 4];                     // the piece: centimetres of its side, and the carpet it is from
const SHOW = [['gabbeh-abrash', 0], ['heriz', 2], ['abadeh', 4], ['qom-silk', 1], ['isfahan-haghighi', 0]];
const KINDS = [['kashan-manchester', 2], ['heriz', 2], ['senneh-kilim', 0], ['shahsavan-soumak', 0], ['jajim-stripes', 0], ['turkmen-namad', 0]];
const SRC = [['https://islamic-art.smb.museum/en/story/cxc_project_carpet_factsheet', 'Museum für Islamische Kunst, Berlin'], ['https://www.turkotek.com/Marla/Updates3.pdf', 'Marla Mallett, Woven Structures: updates'], ['https://www.warrug.com/pages/structures', 'Warrug, rug structures']];

const T = {
  fa: {
    weaveT: 'یک رج چطور بافته می‌شود؟', weaveS: 'فرش از پایین به بالا جلو می‌رود، همیشه با همین سه کار.',
    steps: [['گره', 'برای هر خانهٔ نقشه، یک تکه نخ رنگی دور دو چلهٔ کنار هم گره می‌خورد و سرش بریده می‌شود.'], ['پود', 'وقتی رج تمام شد، یک یا چند پود از لای همهٔ چله‌ها رد می‌شود و گره‌ها را نگه می‌دارد.'], ['کوبیدن', 'با شانه روی پود می‌کوبند تا رج سفت سر جایش بنشیند. بعد نوبت رج بعدی است.']],
    stop: 'ایست', go: 'ادامه', loom: 'بافته شدن فرش، رج به رج',
    layT: 'سه نخ، سه کار', lay: [['چله', 'نخ‌های سفتی که از اول روی دار کشیده شده‌اند. همان‌ها در دو سر فرش ریشه می‌شوند.'], ['پود', 'نخی که بین رج‌ها از پهنا رد می‌شود. از رو دیده نمی‌شود، از پشت چرا.'], ['پرز', 'سر بریدهٔ گره‌ها که بالا می‌ایستد. همهٔ رنگ و نقشی که می‌بینی همین است.']],
    densT: 'تراکم: چند گره در هر سانتی‌متر؟', densS: 'همان تکه از یک نقشه، با همان اندازه. هر چه گره بیشتر باشد خط‌ها نرم‌تر و گل‌ها ظریف‌تر می‌شوند؛ با گرهٔ درشت، نقشه باید ساده و شکسته باشد.',
    dens: 'تراکم', names: ['گبه', 'هریس', 'آباده', 'ابریشم قم', 'اصفهان'], per: 'گره در هر سانتی‌متر', raj: 'رج، یعنی گره در حدود ۷ سانتی‌متر', dm: 'گره در هر دسی‌متر مربع', all: 'میلیون گره در یک فرش ۲ در ۳ متر', wide: 'پهنای تصویر ۸ سانتی‌متر است.',
    dyeT: 'هر گره یک رنگ دارد', dyeS: 'بافنده برای هر گره یک نخ برمی‌دارد. پس خط نازکی که روی کاغذ صاف است، روی فرش از دانه‌های رنگی ساخته می‌شود. روی نقشه حرکت کن و ببین هر گره چه رنگی می‌گیرد.',
    paper: 'نقشه', cloth: 'فرش', dyeA: 'نقشه از نزدیک؛ با کلیدهای جهت هم می‌شود گره را عوض کرد', one: 'اینجا فقط یک رنگ زیر گره است؛ گره همان را می‌گیرد.', two: (a, k) => `اینجا دو رنگ زیر یک گره افتاده است. از ۹ نقطه، ${a} تا تیره است؛ پس گره رنگ ${k ? 'تیره' : 'روشن'} را می‌گیرد.`,
    sureQ: 'آیا همیشه همهٔ تارهای یک گره هم‌رنگ‌اند؟', sureA: 'تقریباً همیشه. یک گره از یک تکه نخ است و نخ را پیش از بافتن رنگ کرده‌اند؛ فقط کمی پررنگ و کم‌رنگ می‌شود. یک استثنا ثبت شده است: در بعضی فرش‌ها، مثلاً فرش‌های افغانستان، دو نخ با رنگ متفاوت را به هم تابیده‌اند تا رنگی میان آن دو به دست بیاید. برای فرش ایرانی منبع روشنی از این کار پیدا نکردیم و آن را نساخته‌ایم.',
    kindT: 'شش بافت از نزدیک', kindS: 'همان نقشه با شش بافت. پهنای هر تصویر ۲ سانتی‌متر است.',
    kinds: [['قالی با گرهٔ نامتقارن', 'هر گره یک سر دیده می‌شود، کمی کج. برای خط‌های گردان و ریز.'], ['قالی با گرهٔ متقارن', 'هر گره دو سر کنار هم دارد. محکم و درشت‌تر؛ اینجا با تراکم هریس.'], ['گلیم', 'پرز ندارد. پودهای رنگی چله‌ها را کامل می‌پوشانند و هر دو رو یک شکل است.'], ['سوماک', 'نخ رنگی دور چله‌ها می‌پیچد و ردیف‌های مورب و برجسته می‌سازد.'], ['جاجیم', 'اینجا چله‌ها دیده می‌شوند، نه پودها؛ برای همین نقشش بیشتر راه‌راه است.'], ['نمد', 'بافته نمی‌شود. پشم را با آب و فشار به هم می‌مالند تا یک‌تکه شود.']],
    ourT: 'فرش‌های این سایت چطور بافته می‌شوند؟', ourS: 'هیچ‌کدام عکس نیست. برنامه‌ای نقشه را می‌کشد و بعد آن را گره به گره می‌بافد؛ همین چهار تصویر هم همین حالا روی دستگاه تو ساخته شده‌اند.',
    stages: [['نقشهٔ تمیز', 'شکل‌ها و رنگ‌ها بدون هیچ بافتی کشیده می‌شوند. اگر الگو یک فرش واقعی باشد، اندازه‌ها و رنگ‌ها از روی آن است و پارگی‌ها و لکه‌هایش نمی‌آید.'], ['هر گره یک رنگ', 'نقشه به تعداد گره‌های همان نوع فرش خانه‌خانه می‌شود و هر خانه یک رنگ نخ می‌گیرد.'], ['پرز و نخ', 'از هر خانه یک دسته نخ بیرون می‌آید، با تعداد تار، بلندی و برق همان نوع.'], ['نور', 'پرزها روی هم سایه می‌اندازند. انگشت یا نشانگر را روی این تصویر ببر تا چراغ جابه‌جا شود.']],
    hand: 'برای فرش‌هایی که از روی یک فرش واقعی کشیده می‌شوند، یکی می‌کشد و یکی دیگر، بی‌خبر از دورهای قبل، آن را کنار عکس‌ها می‌گذارد و ایراد می‌گیرد؛ و دوباره از نو، چندین دور.',
    knowT: 'چقدر از این‌ها را می‌دانیم؟', knowS: n => `برای ${n} طرح و رنگ این سایت، هر عدد از یکی از این سه جا آمده است.`, levels: ['از خود فرش', 'از نوع فرش', 'برآورد ما'], rows: ['اندازه', 'تراکم', 'نوع گره'], flat: n => `${n} بافت بی‌پرز گره ندارند و در دو ردیف آخر نیامده‌اند؛ تعداد نخ‌هایشان برآورد ماست.`, lv: ['روی خود آن فرش اندازه گرفته یا شمرده شده است.', 'در نوشته‌ها برای فرش‌های این نوع آمده است.', 'منبعی نداشتیم و از فرش‌های مشابه حدس زدیم.'],
    asT: 'فرض‌های ما', asS: 'جاهایی که برای ساختن تصویر باید تصمیمی می‌گرفتیم.', by: ['با منبع', 'برآورد ما', 'انتخاب ما'],
    as: [[0, 'هر گره یک رنگ', 'قاعدهٔ بافت همین است: هر خانهٔ نقشه یک گره.'], [2, 'دو رنگ زیر یک گره', 'اگر دست‌کم یک‌سوم جای گره تیره باشد، تیره می‌شود؛ وگرنه خط‌های نازک دور گل‌ها گم می‌شدند. بافندهٔ واقعی این را با چشم تصمیم می‌گیرد.'], [1, 'کم و زیاد شدن رنگ', 'هر گره تا حدود ۴٫۵ درصد روشن‌تر یا تیره‌تر از همسایه‌اش است، چون پشم یکدست رنگ نمی‌گیرد.'], [1, 'تراکم، وقتی منبع نیست', 'برای شهری حدود ۴۵۰۰، روستایی ۱۵۰۰ و ایلی ۱۳۰۰ گره در دسی‌متر مربع.'], [1, 'تعداد تار در هر گره', 'بین ۳ و ۱۱؛ هر چه گره درشت‌تر، نخ پرتارتر.'], [1, 'کلفتی فرش', 'حدود ۵ تا ۱۰ میلی‌متر؛ کوتاه برای ابریشم، بلند برای گبه.'], [1, 'بی‌نظمی دست', 'گره‌ها کمی جابه‌جا و کج‌اند تا مثل کار ماشین نباشد. اندازهٔ این بی‌نظمی حدس ماست.'], [1, 'رنگ', 'رنگ‌ها را از روی عکس می‌گیریم. نور عکاسی و صفحهٔ تو می‌توانند آن را کمی عوض کنند.']],
    srcT: 'منبع‌ها', wait: 'در حال بافتن…', bad: 'این مرورگر نمی‌تواند تصویر نزدیک بافت را نشان دهد.',
  },
  en: {
    weaveT: 'How is one row woven?', weaveS: 'A carpet grows from the bottom upwards, always by the same three steps.',
    steps: [['Knot', 'For every square of the plan a piece of dyed yarn is knotted round two neighbouring warps, and its end is cut.'], ['Weft', 'When the row is full, one or more wefts pass between all the warps and hold the knots.'], ['Beat', 'A comb beats the weft down until the row sits tight. Then the next row begins.']],
    stop: 'Pause', go: 'Go on', loom: 'A carpet being woven, row by row',
    layT: 'Three yarns, three tasks', lay: [['Warp', 'The tight threads stretched on the loom from the start. At both ends of the carpet they become the fringe.'], ['Weft', 'The thread that crosses between the rows. It is hidden on the face and seen on the back.'], ['Pile', 'The cut ends of the knots, standing up. All the colour and pattern you see is this.']],
    densT: 'Density: how many knots to a centimetre?', densS: 'The same piece of one design, at the same size. More knots make smoother lines and finer flowers; with coarse knots a design has to be simple and angular.',
    dens: 'Density', names: ['Gabbeh', 'Heriz', 'Abadeh', 'Qom silk', 'Isfahan'], per: 'knots to a centimetre', raj: 'raj, the knots in about 7 centimetres', dm: 'knots to a square decimetre', all: 'million knots in a carpet of 2 by 3 metres', wide: 'The picture is 8 centimetres wide.',
    dyeT: 'Each knot has one colour', dyeS: 'The weaver takes one yarn for each knot. So a thin line that is smooth on paper is made of coloured grains on the carpet. Move over the plan and see which colour each knot takes.',
    paper: 'Plan', cloth: 'Carpet', dyeA: 'The plan from near; the arrow keys also change the knot', one: 'There is only one colour under this knot, and the knot takes it.', two: (a, k) => `Two colours fall under one knot here. Of 9 points ${a} ${a == '1' ? 'is' : 'are'} dark, so the knot takes the ${k ? 'dark' : 'light'} one.`,
    sureQ: 'Are all strands of a knot always of one colour?', sureA: 'Almost always. A knot is one piece of yarn, and the yarn was dyed before weaving; only its shade varies a little. One exception is recorded: in some rugs, Afghan ones for example, two yarns of different colours were twisted together to get a colour between them. We found no clear source for this in Persian carpets, and have not made it.',
    kindT: 'Six cloths from near', kindS: 'The same design in six cloths. Each picture is 2 centimetres wide.',
    kinds: [['Pile, asymmetric knot', 'Each knot shows one head, a little aslant. For curved and fine lines.'], ['Pile, symmetric knot', 'Each knot has two heads side by side. Strong and coarser; here at the density of Heriz.'], ['Kilim', 'It has no pile. Coloured wefts cover the warps entirely, and both faces look alike.'], ['Soumak', 'The coloured yarn wraps round the warps and makes slanting, raised rows.'], ['Jajim', 'Here one sees the warps, not the wefts; that is why it is mostly striped.'], ['Felt', 'It is not woven. Wool is rubbed with water and pressure until it is one piece.']],
    ourT: 'How are the carpets of this site woven?', ourS: 'None of them is a photograph. A program draws the plan and then weaves it knot by knot; these four pictures, too, were made on your device just now.',
    stages: [['The clean plan', 'Shapes and colours are drawn without any cloth. Where the model is a real carpet, measures and colours follow it, and its tears and stains are left out.'], ['One colour to a knot', 'The plan is divided into as many knots as carpets of this type have, and each takes one colour of yarn.'], ['Pile and yarn', 'From each knot rises a tuft, with the strands, length and sheen of its type.'], ['Light', 'The tufts cast shadows on each other. Move a finger or the pointer over this picture to move the lamp.']],
    hand: 'For carpets drawn after a real one, one hand draws, and another, who does not know the earlier rounds, lays the result beside the photographs and finds its faults; then it begins again, for many rounds.',
    knowT: 'How much of this do we know?', knowS: n => `For the ${n} designs and colourings of this site, every figure comes from one of these three places.`, levels: ['The carpet itself', 'Its type', 'Our estimate'], rows: ['Size', 'Density', 'Kind of knot'], flat: n => `${n} cloths without pile have no knots and are left out of the last two rows; their thread counts are our estimate.`, lv: ['Measured or counted on that very carpet.', 'Written down for carpets of this type.', 'We had no source and judged from similar carpets.'],
    asT: 'What we assume', asS: 'Places where a picture needs a decision.', by: ['Has a source', 'Our estimate', 'Our choice'],
    as: [[0, 'One colour to a knot', 'This is the rule of weaving: each square of the plan is one knot.'], [2, 'Two colours under one knot', 'If at least a third of its place is dark, it becomes dark; otherwise the thin outlines of the flowers would be lost. A real weaver decides this by eye.'], [1, 'Changes of shade', 'Each knot is up to about 4.5 per cent lighter or darker than its neighbour, as wool never takes dye evenly.'], [1, 'Density, where there is no source', 'About 4500 knots to a square decimetre for city carpets, 1500 for villages and 1300 for tribes.'], [1, 'Strands in a knot', 'Between 3 and 11; the coarser the knot, the more strands in its yarn.'], [1, 'Thickness of the carpet', 'About 5 to 10 millimetres; short for silk, long for gabbeh.'], [1, 'The unevenness of hands', 'Knots stand a little out of place and aslant, so that it does not look machine made. How much is our guess.'], [1, 'Colour', 'We take the colours from photographs. The light of the photograph and your screen can change them a little.']],
    srcT: 'Sources', wait: 'Weaving…', bad: 'This browser cannot show the cloth from near.',
  },
};
const nf = L => (x, d = 0) => (+(+x).toFixed(d)).toLocaleString(L == 'fa' ? 'fa-IR' : 'en-GB', { maximumFractionDigits: d });
let cars = null; const load = async () => cars ||= (await (await fetch(new URL('../carpets.json', import.meta.url))).json()).carpets;
const woolOf = ([i, v]) => known(i, cars.find(c => c.id == i).school, v);

export function html(L) {
  const t = T[L], fig = (k, r = '1') => `<canvas data-f="${k}" style="aspect-ratio:${r}" aria-hidden="true"></canvas>`, txt = ([n, s]) => `<h3>${n}</h3><p>${s}</p>`;
  return `<section class="all"><h2>${t.weaveT}</h2><p class="big">${t.weaveS}</p></section>
  <section class="all loom"><div><canvas data-f="loom" role="img" aria-label="${t.loom}"></canvas><button class="u" data-loom>${t.stop}</button></div><ol>${t.steps.map((s, i) => `<li data-step="${i}"><b>${s[0]}</b>${s[1]}</li>`).join('')}</ol></section>
  <section class="all"><h3 class="h">${t.layT}</h3><div class="tri">${t.lay.map(s => `<div>${txt(s)}</div>`).join('')}</div></section>
  <section class="all"><h2>${t.densT}</h2><p class="big">${t.densS}</p></section>
  <section class="all dens"><figure>${fig('dens', '4/3')}<figcaption>${t.wide}</figcaption></figure><div><div class="ch" role="group" aria-label="${t.dens}">${t.names.map((n, i) => `<button data-d="${i}" aria-pressed="${i == 2}">${n}</button>`).join('')}</div><input type="range" min="2" max="14" step=".1" aria-label="${t.dens}, ${t.per}"><dl>${['per', 'raj', 'dm', 'all'].map(k => `<div><dd data-n="${k}">–</dd><dt>${t[k]}</dt></div>`).join('')}</dl></div></section>
  <section class="all"><h2>${t.dyeT}</h2><p class="big">${t.dyeS}</p></section>
  <section class="all dyes"><figure><canvas data-f="paper" style="aspect-ratio:4/3" tabindex="0" role="application" aria-label="${t.dyeA}"></canvas><figcaption>${t.paper}</figcaption></figure><figure>${fig('cloth', '4/3')}<figcaption>${t.cloth}</figcaption></figure><p class="say" role="status"></p></section>
  <section class="all"><h3>${t.sureQ}</h3><p class="read">${t.sureA}</p></section>
  <section class="all"><h2>${t.kindT}</h2><p class="mu">${t.kindS}</p><div class="tri kinds">${t.kinds.map((s, i) => `<div>${fig('kind' + i, '4/3')}${txt(s)}</div>`).join('')}</div></section>
  <section class="all"><h2>${t.ourT}</h2><p class="big">${t.ourS}</p><div class="four">${t.stages.map((s, i) => `<div>${fig('stage' + i)}${txt(s)}</div>`).join('')}</div><p class="read" style="margin-top:28px">${t.hand}</p></section>
  <section class="all know"><h2>${t.knowT}</h2><p class="mu" data-know></p><ul class="lg">${t.levels.map((n, i) => `<li><i class="l${i}"></i><span><b>${n}</b>${t.lv[i]}</span></li>`).join('')}</ul><div class="bars"></div><p class="mu" data-flat></p></section>
  <section class="all"><h2>${t.asT}</h2><p class="mu">${t.asS}</p><ul class="as">${t.as.map(([k, n, s]) => `<li><b>${n}</b><p>${s}</p><small>${t.by[k]}</small></li>`).join('')}</ul></section>
  <section class="all"><h3>${t.srcT}</h3><ul class="src">${SRC.map(([u, n]) => `<li><a class="u" dir="ltr" lang="en" href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join('')}</ul></section>`;
}

/* the loom: knots, weft, comb. A star grows out of it, row by row, and begins again */
function loom(cv, tell) {
  const C = 17, R = 15, g = cv.getContext('2d'), DYE = ['#9E1B22', '#1E2F5C', '#EFE2C6', '#C4913A'], h = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return s - Math.floor(s); };
  const dye = (i, j) => { const x = Math.abs(i - 8), y = Math.abs(j - 7), a = Math.max(x, y), b = x + y; if (a < 2) return 3; if (b < 5 || a < 4 && b < 6) return 2; if (b < 8 && a < 6) return 1; return (x == 8 || y == 7) && (x + y) % 2 ? 3 : 0; };
  const KNOT = 105, WEFT = 900, BEAT = 520, ROW = C * KNOT + WEFT + BEAT, FIRST = 5, rest = 2600;
  let W = 0, H = 0;
  const draw = time => {
    const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), hh = Math.round(cv.clientHeight * d); if (!w || !hh) return;
    if (w != W || hh != H) { cv.width = W = w; cv.height = H = hh; }
    const u = W / C, v = H / (R + 4.2), y0 = H - v * .9, T0 = time % ((R - FIRST) * ROW + rest), j = Math.min(R, FIRST + Math.floor(T0 / ROW)), t = j == R ? 0 : T0 % ROW, step = t < C * KNOT ? 0 : t < C * KNOT + WEFT ? 1 : 2, k = step ? C : t / KNOT, wf = step ? Math.min(1, (t - C * KNOT) / WEFT) : 0, bt = step == 2 ? (t - C * KNOT - WEFT) / BEAT : 0, down = bt < .5 ? bt * 2 : 1, gap = v * 1.15 * (1 - down * down);
    g.clearRect(0, 0, W, H);
    const warp = (x, a, b) => { const q = g.createLinearGradient(x - u * .1, 0, x + u * .1, 0); q.addColorStop(0, '#A99A80'); q.addColorStop(.4, '#F1E8D5'); q.addColorStop(1, '#8F8068'); g.fillStyle = q; g.fillRect(x - u * .1, a, u * .2, b - a); };
    for (let i = 0; i < C * 2; i++) warp((i + .5) * u / 2, 0, H);
    const weft = (y, part = 1) => { for (let i = 0; i < C * 2; i++) { const a = W - (i + 1) * u / 2, e = Math.min(1, part * C * 2 - i); if (e <= 0) break; const over = i % 2, x = a + (1 - e) * u / 2; g.fillStyle = over ? '#DCCDAF' : '#8D7C60'; if (over) { g.beginPath(); g.roundRect(x - u * .04, y - v * .1, u / 2 * e + u * .08, v * .2, v * .1); g.fill(); } else { g.fillRect(x, y - v * .05, u / 2 * e, v * .1); warp(a + u / 4, y - v * .2, y + v * .2); } } };
    const tuft = (i, r, y) => { const x = i * u, c = DYE[dye(i, r)], n = 6; g.fillStyle = c; g.beginPath(); g.roundRect(x + u * .02, y - v * 1.02, u * .96, v * 1.62, [u * .2, u * .2, u * .42, u * .42]); g.fill(); g.lineWidth = Math.max(1, u * .05); g.lineCap = 'round';
      for (let s = 0; s < n; s++) { const e = h(i * 7 + s, r), a = x + u * (.12 + s * .76 / (n - 1)); g.strokeStyle = e > .5 ? `rgba(255,240,220,${.1 + (e - .5) * .34})` : `rgba(0,0,0,${.12 + (.5 - e) * .4})`; g.beginPath(); g.moveTo(a, y - v * .86); g.quadraticCurveTo(a + (e - .5) * u * .3, y - v * .2, a + (e - .5) * u * .2, y + v * (.36 + e * .14)); g.stroke(); }
      g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x + u * .05, y - v * 1.02, u * .9, v * .1); };
    const loop = (i, r, y, e) => { const x = i * u, c = DYE[dye(i, r)], a = x + u * .25, b = x + u * .75, m = x + u / 2; g.strokeStyle = c; g.lineCap = 'round'; g.lineWidth = u * .2; const l = v * 1.1 * e; g.beginPath(); g.moveTo(m - u * .11, y - v * .3); g.lineTo(m - u * .13, y - v * .3 + l); g.moveTo(m + u * .11, y - v * .3); g.lineTo(m + u * .13, y - v * .3 + l); g.stroke(); g.lineWidth = v * .3; g.beginPath(); g.moveTo(a - u * .08, y - v * .55); g.lineTo(a - u * .08 + (b - a + u * .16) * Math.min(1, e * 1.6), y - v * .55); g.stroke(); g.strokeStyle = 'rgba(255,240,220,.2)'; g.lineWidth = v * .06; g.beginPath(); g.moveTo(a, y - v * .62); g.lineTo(a + (b - a) * e, y - v * .62); g.stroke(); };
    weft(y0 + v * .35); weft(y0 + v * .6);
    for (let r = 0; r < j; r++) { const y = y0 - r * v; weft(y - v * 1.08); for (let i = 0; i < C; i++) tuft(i, r, y); }
    if (j < R) { const y = y0 - j * v - gap * .8; for (let i = 0; i < Math.ceil(k); i++) bt > .5 ? tuft(i, j, y) : loop(i, j, y, Math.min(1, k - i)); if (wf) weft(y - v * (1.1 + (1 - down) * .35), wf);
      if (step == 2) { const up = bt < .5 ? 1 - down : (bt - .5) * 2, cy = y - v * (1.2 + up * 1.6); g.globalAlpha = bt < .5 ? 1 : 1 - up; g.fillStyle = '#6E4522'; g.beginPath(); g.roundRect(0, cy - v * 1.5, W, v * .8, v * .2); g.fill(); g.fillStyle = '#B8B2AA'; for (let i = 0; i < C * 2 - 1; i++) g.fillRect((i + 1) * u / 2 - u * .05, cy - v * .72, u * .1, v * .78); g.globalAlpha = 1; } }
    tell(j == R ? -1 : step);
  };
  return draw;
}

/* ask the worker for the clean piece once, and keep it */
let piece = null;
const cutOut = async () => {
  await load(); const P = plan(KEY[0], cars.find(c => c.id == KEY[0]).school, KEY[1]), LONG = 4096, H = LONG, W = Math.round(LONG / P.ratio / 2) * 2, px = LONG / P.wool.cm[0], hand = new Worker(new URL('worker.js', import.meta.url), { type: 'module' }); let n = 0; const wait = new Map();
  hand.onmessage = ({ data: [i, x] }) => { const f = wait.get(i); wait.delete(i); f(typeof x == 'string' ? (console.warn(x), null) : x); };
  const ask = (f, x, y, s) => new Promise(r => { wait.set(++n, r); hand.postMessage([n, { id: KEY[0], school: cars.find(c => c.id == KEY[0]).school, v: KEY[1], w: W * f, h: H * f, view: [x * f, y * f, s * f, s * f], f, skin: 'none', room: 9e7 }]); });
  const s = Math.round(CM * px / 2) * 2, x = Math.round(W * .457 - s / 2), y = Math.round(H * .387 - s / 2), fs = Math.round(7.6 * px / 2) * 2, fx = (s - fs) / 2, fy = fx;
  const [big, fine] = await Promise.all([ask(4, x, y, s), ask(10, x + fx, y + fy, fs)]); hand.terminate();
  return big && { big, fine, at: [fx * 4, fy * 4], f: 2.5, px: px * 4, mid: [(fx + fs / 2) * 4, (fy + fs / 2) * 4] };
};

export function mount(box, L) {
  const t = T[L], num = nf(L), $ = q => box.querySelector(q), fig = k => $(`[data-f="${k}"]`), still = matchMedia('(prefers-reduced-motion:reduce)').matches; let over = false, n = null; const offs = [];
  // the loom runs while it is seen
  { const cv = fig('loom'), b = $('[data-loom]'), st = [...box.querySelectorAll('[data-step]')]; let was = -2, time = still ? 1100 : 0, last = 0, run = !still, seen = false, fr = 0;
    const draw = loom(cv, s => { if (s != was) { was = s; st.forEach((e, i) => e.classList.toggle('on', i == s)); } }), tick = a => { fr = 0; if (last && run) time += Math.min(60, a - last); last = a; draw(time); if (seen && run && !over) fr = requestAnimationFrame(tick); }, wake = () => { last = 0; fr ||= requestAnimationFrame(tick); };
    b.textContent = run ? t.stop : t.go; b.onclick = () => { run = !run; b.textContent = run ? t.stop : t.go; wake(); };
    const io = new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; if (seen) wake(); }), ro = new ResizeObserver(wake); io.observe(cv); ro.observe(cv); offs.push(() => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(fr); }); }
  // how much is known: counted from the plans themselves
  load().then(() => { if (over) return; const c = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; let all = 0, flat = 0;
    for (const o of cars) for (const v of (o.variants || [{ n: 1 }]).map(x => x.n - 1)) { const w = known(o.id, o.school, v), s = w?.sure || ''; all++; c[0][s.includes('S') ? 0 : s.includes('s') ? 1 : 2]++; if (w?.cloth) { flat++; continue; } c[1][s.includes('D') ? 0 : s.includes('d') ? 1 : 2]++; c[2][s.includes('k') ? 1 : 2]++; }
    $('[data-know]').textContent = t.knowS(num(all)); $('[data-flat]').textContent = t.flat(num(flat));
    $('.bars').innerHTML = c.map((r, i) => { const a = r[0] + r[1] + r[2]; return `<div><b>${t.rows[i]}</b><span>${r.map((x, k) => x ? `<i class="l${k}" style="flex-grow:${x}" title="${t.levels[k]}: ${num(x)}"></i>` : '').join('')}</span><small>${r.map((x, k) => x ? `<em><i class="l${k}"></i>${t.levels[k]}: ${num(x)}</em>` : '').join('')}</small></div>`; }).join(''); });

  const bad = () => { if (over) return; box.classList.add('nogl'); $('.say').textContent = t.bad; };
  const near_ = async () => {
    $('.say').textContent = t.wait; piece ||= cutOut(); const p = await piece; if (over) return; if (!p) { piece = null; return bad(); }
    const s = p.big.width, side = [p.mid[0] + 2.5 * p.px, p.mid[1] + .7 * p.px], home = woolOf(KEY), made = (w, q = {}) => { const o = { ...w, ...q }, a = o.across / o.cm[1], b = o.rows / o.cm[0]; return { strands: o.strands || 7, twin: o.twin || 0, deep: o.deep || 1, shine: o.shine || 0, cloth: o.cloth || 0, cut: 1, cm: [CM, CM], ends: [0, 0], rows: b * CM, across: a * CM }; };
    n = near(p.big, 4, made(home)); if (!n) return bad(); if (p.fine) n.fine(p.fine, ...p.at, p.f, 1);
    // a piece of so many centimetres, cm, round a place, into the canvas k
    const put = (k, cm, { at = p.mid, bare = 0, lamp } = {}) => { const c = typeof k == 'string' ? fig(k) : k, d = Math.min(2, devicePixelRatio || 1), w = Math.round(c.clientWidth * d), h = Math.round(c.clientHeight * d); if (!w || !h) return; const z = w / (cm * p.px); n.show(w, h, w / 2 - at[0] * z, h / 2 - at[1] * z, z, undefined, undefined, { bare, d, lamp: lamp && [at[0] + (lamp[0] - .5) * w / z, at[1] + (lamp[1] - .5) * h / z, lamp[2] * w / z] }); if (c.width != w || c.height != h) { c.width = w; c.height = h; } const g = c.getContext('2d'); g.clearRect(0, 0, w, h); g.drawImage(n.canvas, 0, 0); return { g, w, h, z }; };

    // density
    let D = { ...home }; const range = $('.dens input'), per = w => Math.sqrt(w.across / w.cm[1] * w.rows / w.cm[0]), say = () => { const a = per(D); range.value = a; range.setAttribute('aria-valuetext', `${num(a, 1)} ${t.per}`); const N = a * a * 100; $('[data-n=per]').textContent = num(a, 1); $('[data-n=raj]').textContent = num(a * 7); $('[data-n=dm]').textContent = num(Math.round(N / 50) * 50); $('[data-n=all]').textContent = num(N * 600 / 1e6, 1); }, dens = () => { n.weave(made(D)); put('dens', 8); };
    say(); $('.ch').onclick = e => { const b = e.target.closest('button'); if (!b) return; D = { ...woolOf(SHOW[b.dataset.d]) }; box.querySelectorAll('.ch button').forEach(x => x.setAttribute('aria-pressed', x == b)); say(); dens(); };
    range.oninput = () => { const q = +range.value / per(D); D.across *= q; D.rows *= q; D.strands = Math.max(3, Math.min(11, Math.round(33 / range.value))); box.querySelectorAll('.ch button').forEach(x => x.setAttribute('aria-pressed', false)); say(); dens(); };

    // the dye of a knot: the same nine places and the same rule as in near.js
    const ka = s / made(home).across, kb = s / made(home).rows, N = 14, wide = N * ka / p.px, at = [(Math.round(side[0] / ka) + .5 * (N % 2)) * ka, Math.round(side[1] / kb) * kb], b2 = document.createElement('canvas'); b2.width = p.fine ? p.fine.width : s; b2.height = b2.width; const bg = b2.getContext('2d', { willReadFrequently: true }); bg.drawImage(p.fine || p.big, 0, 0); const ff = p.fine ? p.f : 1, o0 = p.fine ? p.at : [0, 0];
    const look = (x, y) => { const r = ka / 12 * ff, a = bg.getImageData(Math.round((x - o0[0]) * ff - r / 2), Math.round((y - o0[1]) * ff - r / 2), Math.max(1, Math.round(r)), Math.max(1, Math.round(r))).data, m = [0, 0, 0]; for (let i = 0; i < a.length; i += 4) for (const k of [0, 1, 2]) m[k] += a[i + k] * 4 / a.length; return m; };
    const ask = (i, j) => { const c = [(i + .5) * ka, (j + .5) * kb], m = [...Array(9)].map((_, q) => look(c[0] + (q % 3 - 1) * .32 * ka, c[1] + (Math.floor(q / 3) - 1) * .32 * kb)), l = m.map(c => (c[0] * .3 + c[1] * .55 + c[2] * .15) / 255), lo = Math.min(...l), hi = Math.max(...l), two = hi - lo >= .06, dark = l.filter(x => x < (lo + hi) / 2).length; return { two, dark, c: two ? m[l.indexOf(dark > 2 ? lo : hi)] : m[4], m }; };
    const i0 = Math.round(at[0] / ka - N / 2), j0 = Math.round(at[1] / kb - N * .375), M = Math.floor(N * .75); let I = i0 + 5, J = j0 + 4; { let best = 9; for (let j = j0 + 2; j < j0 + M - 2; j++) for (let i = i0 + 3; i < i0 + N - 3; i++) { const a = ask(i, j), q = a.two ? Math.abs(a.dark - 4.4) + Math.hypot(i - i0 - N / 2, j - j0 - M / 2) * .2 : 9; if (q < best) { best = q; I = i; J = j; } } }
    const dye = () => { n.weave(made(home)); const a = ask(I, J); for (const k of ['paper', 'cloth']) { const q = put(k, wide, { at, bare: k == 'paper' ? 1 : 0 }); if (!q) continue; const { g, w, h, z } = q, X = i => (i * ka - at[0]) * z + w / 2, Y = j => (j * kb - at[1]) * z + h / 2, u = ka * z, v = kb * z;
      if (k == 'paper') { g.strokeStyle = 'rgba(255,255,255,.28)'; g.lineWidth = Math.max(1, w / 700); g.beginPath(); for (let i = i0 - 1; i <= i0 + N + 1; i++) { g.moveTo(X(i), 0); g.lineTo(X(i), h); } for (let j = j0 - 2; j <= j0 + M + 2; j++) { g.moveTo(0, Y(j)); g.lineTo(w, Y(j)); } g.stroke();
        for (let m = 0; m < 9; m++) { g.beginPath(); g.arc(X(I + .5 + (m % 3 - 1) * .32), Y(J + .5 + (Math.floor(m / 3) - 1) * .32), u * .07, 0, 7); g.fillStyle = '#fff'; g.fill(); g.lineWidth = u * .03; g.strokeStyle = '#000'; g.stroke(); } }
      for (const [c, l] of [['#000', .13], ['#fff', .06]]) { g.strokeStyle = c; g.lineWidth = u * l; g.strokeRect(X(I) - u * .04, Y(J) - v * .04, u * 1.08, v * 1.08); } }
      $('.say').innerHTML = `<i style="background:rgb(${a.c.map(Math.round)})"></i>${a.two ? t.two(num(a.dark), a.dark > 2) : t.one}`; };
    const lim = (x, a, b) => Math.max(a, Math.min(b, x)), go = (i, j) => { i = lim(i, i0, i0 + N - 1); j = lim(j, j0, j0 + M - 1); if (i == I && j == J) return; I = i; J = j; dye(); };
    for (const k of ['paper', 'cloth']) { const c = fig(k), f = e => { const r = c.getBoundingClientRect(), z = r.width / (wide * p.px); go(Math.floor(((e.clientX - r.left - r.width / 2) / z + at[0]) / ka), Math.floor(((e.clientY - r.top - r.height / 2) / z + at[1]) / kb)); }; c.onpointermove = f; c.onpointerdown = f; }
    fig('paper').onkeydown = e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { e.preventDefault(); go(I + m[0], J + m[1]); } };

    // six cloths; four steps of ours
    const kinds = () => KINDS.forEach((k, i) => { n.weave(made(woolOf(k), i ? {} : { twin: 0 })); put('kind' + i, 2, { at: side }); });
    let lamp = [.24, .2, .26]; const light = () => { n.weave(made(home)); put('stage3', 5.4, { lamp }); }, stages = () => { n.weave(made(home)); [1, 3, 0].forEach((bare, i) => put('stage' + i, 5.4, { bare })); light(); };
    fig('stage3').onpointermove = fig('stage3').onpointerdown = e => { const r = e.target.getBoundingClientRect(); lamp = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, .26]; light(); };
    const all = () => { if (!over) { dens(); dye(); kinds(); stages(); } }; all(); let w0 = box.clientWidth, rs = 0; const ro = new ResizeObserver(() => { if (box.clientWidth == w0) return; w0 = box.clientWidth; clearTimeout(rs); rs = setTimeout(all, 200); }); ro.observe(box); offs.push(() => { ro.disconnect(); clearTimeout(rs); });
  };
  const io = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { io.disconnect(); near_().catch(e => { console.warn(e); bad(); }); } }, { rootMargin: '900px' }); io.observe($('.dens')); offs.push(() => io.disconnect());
  return () => { over = true; offs.forEach(f => f()); n?.end(); };
}
