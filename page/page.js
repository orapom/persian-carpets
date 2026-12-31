/* The page: a gallery of carpets, a page for every type, how to read a carpet, and the words of the craft.
   What it shows comes from page/data/, made by tools/build.py; what it draws, from draw.js.

     #/                            the gallery; filters stand after a question mark, as in #/carpets?region=fars&colour=blue
     #/carpets/<type>              one type
     #/carpets/learn[/<region>]    how to read a carpet, and the regions
     #/carpets/words[/<word>]      the words

   L is the language, fa or en. Pairs of words are [Persian, English]. */
(() => {
const GD=window.GUIDE,$=s=>document.querySelector(s),root=document.documentElement,HERE=new URL('.',document.currentScript.src).href;
const CODE=root.dataset.code,LARGE=root.dataset.large;
const mem={get(k,d){try{return JSON.parse(localStorage.getItem('carpets.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('carpets.'+k,JSON.stringify(v))}catch{}}};
const asked=new URLSearchParams(location.search).get('lang');
let L=asked=='en'||asked=='fa'?asked:mem.get('lang','fa'),dark=mem.get('dark',matchMedia('(prefers-color-scheme:dark)').matches);
// a language asked for in the address becomes the reader's own and leaves the address, or every reload would undo a later choice
if(asked==L){mem.set('lang',L);if(mem.get('lang')==L)history.replaceState(null,'',location.pathname+location.hash)}

/* ============================================================ words */
const W={
 fa:{
  brand:GD.name[0], find:'جست‌وجوی فرش', other:'EN', otherL:'نمایش به انگلیسی', dark:'حالت تیره', light:'حالت روشن', skip:'رفتن به محتوا', none:'چیزی پیدا نشد. نام، شهر، ایل یا نقش دیگری بنویس.',
  found:n=>`${n} نتیجه`, close:'بستن', keys:'کلید Enter صفحهٔ فرش را باز می‌کند و Shift+Enter خود فرش را بزرگ نشان می‌دهد؛ Escape می‌بندد.', newtab:'در برگهٔ تازه', carpets:'نگارخانهٔ فرش',
  csub:n=>`اینجا ${n} فرش پهن است. هر کدام از جایی آمده و داستانی دارد؛ بگرد، بزرگشان کن و یاد بگیر چطور بشناسی‌شان.`, noRug:'هنوز فرشش را نداریم', large:'دیدن بزرگ', next:'فرش بعدی',
  prev:'فرش قبلی', zin:'نزدیک‌تر', zout:'دورتر', fcol:'رنگ و وضع فرش', gWall:'فرش‌ها', gLearn:'خواندن فرش', gWords:'واژه‌ها', gNav:'بخش‌های راهنما', gFind:'نام فرش، شهر یا ایل', whole:'فرش کامل', region:'منطقه', kind:'گونه',
  layout:'نقشه', motif:'نقش', colour:'رنگ', period:'زمان', any:'همه', without:x=>`برداشتن «${x}»`, clear:'پاک‌کردن همه', again:'دوباره',
  newT:'تازه‌ترین فرش‌ها', newS:'آخرین فرش‌هایی که بافته شده‌اند.', allT:'همهٔ فرش‌ها',
  sumT:(a,b)=>`${a} نوع${b=='۰'?'، بی‌فرش':`، ${b} فرش`}`, gNone:'چیزی با این ترکیب پیدا نشد', gNoneS:'یکی از این‌ها را بردار تا دوباره فرش ببینی:', minus:(x,n)=>`بی «${x}»: ${n}`,
  aboutR:'دربارهٔ این منطقه', othT:'نوع‌هایی که هنوز فرششان را نداریم', untyped:'فرش‌های دیگر', untypedS:'این نوع هنوز در دانشنامه نیست.', nearT:'فرش واقعیِ نزدیک به این، نه الگوی آن', woven:' نقش نوشته‌های بافته از قلم نوتو نستعلیق است، با پروانهٔ آزاد قلم (OFL).', place:'جا', weavers:'بافندگان',
  when:'زمان بافت', also:'نام‌های دیگر', partOf:'شاخه‌ای از', kids:'شاخه‌هایش', story:'داستانش', recog:'چطور بشناسی‌اش', layT:'نقشه', motT:'نقش‌ها', bordT:'حاشیه', colT:'رنگ‌ها',
  dyeT:'رنگ‌ها از کجا می‌آیند؟', strT:'بافتش', ground:'زمینه', main:'اصلی', accent:'کمی', simT:'با این‌ها اشتباهش نگیر', within:'روستاها، طایفه‌ها، کارگاه‌ها و نقشه‌های درون آن', sureT:'چقدر مطمئنیم؟',
  sure:['مدرک کمی پیدا کردیم. این صفحه را با احتیاط بخوان؛ شاید بخشی از آن درست نباشد.','بیشتر این نوشته چند منبع دارد، ولی منابع در بعضی جزئیات یکی نیستند.','چند منبع معتبر این نوشته را تأیید می‌کنند.'],
  srcT:'منابع', phoT:'عکس فرش‌های واقعی', phoS:'عکس‌ها مال دیگران است؛ پیوند هر کدام در برگهٔ تازه باز می‌شود.', oursT:n=>`فرش‌های ما از این نوع: ${n}`, ours0:'فرش‌های ما از این نوع',
  oursNo:'هنوز فرشی از این نوع نداریم؛ رنگ‌های بالای صفحه رنگ‌های خود این نوع است.', oursKid:'هنوز فرشی از خود این نوع نداریم. این‌ها از شاخه‌هایش هستند:', prevT:'قبلی در این منطقه',
  nextT2:'بعدی در این منطقه', noType:'چنین فرشی در راهنما نیست', noTypeS:'شاید نشانی کامل کپی نشده باشد. از میان فرش‌ها پیدایش کن.', knot:'گره', warp:'چله', weft:'پود', pile:'پرز',
  fineK:'ریزی بافت', size:'اندازه', kSym:'متقارن', kAsym:'نامتقارن', kBoth:'هر دو گره، متقارن و نامتقارن', kFlat:'گره ندارد؛ بافت تخت است', sSym:'نخ دور دو چله می‌پیچد و محکم می‌نشیند.',
  sAsym:'نخ دور یک چله می‌پیچد؛ خط‌های گردان با آن نرم‌تر درمی‌آید.', sBoth:'بافنده‌ها در جاهای مختلف یکی از این دو را زده‌اند.', sFlat:'نقش را خود پودهای رنگی می‌سازند.',
  sWarp:'نخ‌های کشیده روی دار، از سر تا ته فرش.', sWeft:'نخی که پس از هر رج گره می‌گذرد و آن‌ها را نگه می‌دارد.', sPile:'رویهٔ نرم فرش؛ سر بریدهٔ گره‌ها.',
  sFine:'در مربعی به ضلع ده سانتی‌متر، به‌اندازهٔ یک کف دست.', fin:['درشت‌باف','میانه','ریزباف','بسیار ریزباف'], finT:(a,b)=>a==b?a:`از ${a} تا ${b}`,
  knots:(a,b,up)=>up?`تا ${b} گره`:a==b?`حدود ${a} گره`:`${a} تا ${b} گره`, oneP:'این عدد از یک یا چند فرش اندازه‌گیری‌شده است.', typeIs:'نوع', spec:'ویژگی‌اش', drawnA:'از روی',
  learnT:'خواندن فرش', learnS:'فرش را مثل یک صفحه بخوان: اول میانه، بعد گوشه‌ها، بعد قاب. چند دقیقه کافی است تا بتوانی دربارهٔ هر فرشی چیزی بگویی.', planT:'بخش‌های یک فرش',
  planS:'روی هر نام بزن تا جایش را ببینی.',
  parts:[['field','زمینه','بخش بزرگ میانی. اول رنگ آن را ببین؛ حال‌وهوای فرش از همین‌جا می‌آید.'],['medal','ترنج','نقش بزرگ وسط. گرد و نرم است یا شکسته و تیز؟ شهری‌ها بیشتر گردند و روستایی‌ها شکسته.'],['corner','لچک','چهار گوشهٔ زمینه؛ بیشتر وقت‌ها یک‌چهارم همان ترنج.'],['border','حاشیهٔ اصلی','پهن‌ترین قاب. ببین نقشش در گوشه‌ها درست می‌چرخد یا بریده می‌شود.'],['guard','طره','نوارهای باریک دو طرف حاشیه، مثل خط‌کشی دور عکس.'],['fringe','ریشه','سر نخ‌های چله. جزو خود فرش است و بعداً دوخته نشده.']],
  knotT:'گره و پشم', knotS:'فرش از هزاران گرهٔ کوچک ساخته می‌شود. بافنده یک رج گره می‌زند، پود را رد می‌کند، با شانه می‌کوبد و رج بعدی را شروع می‌کند.',
  k3:[['symmetric','گرهٔ متقارن','نخ دور هر دو چله می‌پیچد. در آذربایجان، کردستان، قفقاز و میان بسیاری از ایل‌ها رایج است.'],['asymmetric','گرهٔ نامتقارن','نخ دور یک چله می‌پیچد و از پشت دیگری می‌گذرد. در کاشان، اصفهان، قم و کرمان با آن گل‌های گردان می‌بافند.'],['flatweave','بافت تخت','گرهی نیست. پودهای رنگی از لای چله‌ها می‌گذرند و خودشان نقش می‌شوند؛ مثل گلیم.']],
  wool:[['پشم','بیشتر فرش‌ها از پشم گوسفندند. پشم خوب نرم و کمی براق است و با راه‌رفتن زیباتر می‌شود.'],['ابریشم','نازک و براق است و خط‌های بسیار ریز را ممکن می‌کند. گاهی همهٔ فرش و گاهی فقط دور گل‌هاست.'],['پنبه','در شهرها چله و پود بیشتر از پنبه است، چون صاف می‌ماند. ایل‌ها پشم خودشان را به کار می‌برند.'],['رنگ','روناس سرخ می‌دهد، نیل آبی، و پوست انار و اسپرک زرد. اگر یک رنگ رگه‌رگه است، نخ را چند بار رنگ کرده‌اند؛ به آن ابرش می‌گویند.']],
  laysT:'نقشه‌های آشنا', laysS:'هر فرش یکی از این چیدمان‌ها را دارد، یا دو تا را با هم. روی هر کدام بزن تا فرش‌هایش را ببینی.', mapT:'فرش از کجا می‌آید؟',
  mapS:'هر نقطه جای یک نوع فرش است. منطقه‌ای را باز کن تا نقشه و فرش‌هایش را ببینی. نقشه ساده است و مرزی نشان نمی‌دهد.', caspian:'دریای خزر', gulf:'خلیج فارس', mapR:'نقشهٔ منطقه',
  mapRS:'نقطه‌ها جاهایی هستند که می‌شناسیم؛ نقطهٔ بزرگ‌تر چند نوع را با هم دارد.', mapNo:n=>`جای ${n} نوع روی نقشه نیامده است.`, typesR:n=>`نوع‌های این منطقه: ${n}`,
  seeR:'دیدن فرش‌های این منطقه', ntypes:n=>`${n} نوع`, prevR:'منطقهٔ قبلی', nextR:'منطقهٔ بعدی', wordsT:'واژه‌های فرش',
  wordsS:'این‌ها را در صفحهٔ فرش‌ها زیاد می‌بینی. هر جا زیر واژه‌ای نقطه‌چین بود، رویش بزن تا معنی‌اش بیاید.', seeW:'فرش‌هایش', allW2:'همهٔ واژه‌ها', repo:'گیت‌هاب',
  tFail:'نوشتهٔ این صفحه باز نشد.', tLoad:'نوشتهٔ این صفحه دارد باز می‌شود…', drawnNo:'بر پایهٔ نقش‌های ثبت‌شدهٔ این نوع کشیده شده و فرش معینی به‌عنوان الگوی آن ثبت نشده است.', sure3:['کم','متوسط','زیاد'],
  codeT:'کد این فرش', take:'دانلود', sizeT:'اندازه به پیکسل', kindT:'نوع فایل', taking:'در حال بافتن…', takeT:(a,b)=>`${a} در ${b}`, taking:'در حال دریافت…',
  foot:'فرش‌ها نقاشی‌هایی تازه از روی نوع‌های سنتی‌اند، ساخته با کد و کمک هوش مصنوعی، نه عکس فرش‌های واقعی. نوشته‌ها از منابع نام‌برده گرد آمده و هنوز کارشناسی آن‌ها را بازبینی نکرده است. همه‌چیز اینجا برای هر کاری آزاد است (CC0).',
  tell:'اگر چیزی اشتباه است، بگو.', some:'از هر منطقه یکی',
 },
 en:{
  brand:GD.name[1], find:'Search carpets', other:'فا', otherL:'Show in Persian', dark:'Dark mode', light:'Light mode', skip:'Skip to content',
  none:'Nothing found. Try another name, town, tribe or motif.', found:n=>`${n} found`, close:'Close', keys:'Enter opens the page of a carpet, Shift+Enter shows it large, Escape closes.',
  newtab:'in a new tab', carpets:'Carpet gallery',
  csub:n=>`${n} carpets are laid out here. Each comes from somewhere and has a story: look around, open one large, and learn how to tell them apart.`, noRug:'no carpet of it yet',
  large:'See it large', next:'Next carpet', prev:'Previous carpet', zin:'Nearer', zout:'Farther', fcol:'Colour and state', gWall:'Carpets', gLearn:'Reading a carpet', gWords:'Words', gNav:'Parts of the guide',
  gFind:'Carpet, town or tribe', whole:'Whole carpets', region:'Region', kind:'Kind', layout:'Layout', motif:'Motif', colour:'Colour', period:'Period', any:'All', without:x=>`Remove “${x}”`, clear:'Clear all',
  newT:'Newest carpets', newS:'The last ones that were woven.', allT:'All carpets', again:'Try again', sumT:(a,b)=>`${a} ${a=='1'?'type':'types'}, ${b=='0'?'no carpet yet':b+(b=='1'?' carpet':' carpets')}`, gNone:'Nothing fits this combination',
  gNoneS:'Take one of these away to see carpets again:', minus:(x,n)=>`Without “${x}”: ${n}`, aboutR:'About this region', othT:'Types we have no carpet of yet', untyped:'Other carpets',
  untypedS:'This type is not in the encyclopedia yet.', nearT:'A real carpet near this one, not its model', woven:' The outlines of woven writing come from the font Noto Nastaliq, under the Open Font Licence (OFL).', place:'Place', weavers:'Weavers', when:'Woven', also:'Other names', partOf:'A branch of', kids:'Its branches', story:'Its story',
  recog:'How to recognise it', layT:'Layout', motT:'Motifs', bordT:'Borders', colT:'Colours', dyeT:'Where the colours come from', strT:'How it is made', ground:'ground', main:'main',
  accent:'a little', simT:'Not to be confused with', within:'Villages, clans, workshops and designs within it', sureT:'How sure are we?',
  sure:['We found little evidence. Read this page with care; parts of it may be wrong.','Most of this has several sources, though they disagree on some details.','Several reliable sources support this page.'],
  srcT:'Sources', phoT:'Photographs of real carpets', phoS:'The photographs belong to others; each link opens in a new tab.', oursT:n=>`Our carpets of this type: ${n}`,
  ours0:'Our carpets of this type', oursNo:'We have no carpet of this type yet; the colours at the top are the type’s own.',
  oursKid:'We have no carpet of this type itself yet. These are from its branches:', prevT:'Previous in this region', nextT2:'Next in this region', noType:'This carpet is not in the guide',
  noTypeS:'Perhaps the address was not copied whole. Look for it among the carpets.', knot:'Knot', warp:'Warp', weft:'Weft', pile:'Pile', fineK:'Fineness', size:'Size', kSym:'Symmetric',
  kAsym:'Asymmetric', kBoth:'Both, symmetric and asymmetric', kFlat:'No knots; it is a flatweave', sSym:'The yarn goes round two warps and sits firmly.',
  sAsym:'The yarn goes round one warp, which helps curving lines.', sBoth:'Weavers in different places used one or the other.', sFlat:'The coloured wefts themselves make the pattern.',
  sWarp:'The threads stretched on the loom from end to end.', sWeft:'The thread passed after each row to hold the knots.', sPile:'The soft face: the cut ends of the knots.',
  sFine:'In a square of ten centimetres, about the palm of a hand.', fin:['coarse','medium','fine','very fine'], finT:(a,b)=>a==b?a[0].toUpperCase()+a.slice(1):`From ${a} to ${b}`,
  knots:(a,b,up)=>up?`up to ${b} knots`:a==b?`about ${a} knots`:`${a} to ${b} knots`, oneP:'The figure comes from one or a few measured carpets.', typeIs:'Type', spec:'What is special',
  drawnA:'Drawn after', learnT:'Reading a carpet',
  learnS:'Read a carpet like a page: first the middle, then the corners, then the frame. A few minutes are enough to have something to say about any carpet.', planT:'The parts of a carpet',
  planS:'Press a name to see where it is.',
  parts:[['field','Field','The large middle part. Look at its colour first; the mood of the carpet comes from it.'],['medal','Medallion','The great figure in the centre. Round and soft, or angular and sharp? City carpets are mostly round, village ones angular.'],['corner','Corner pieces','The four corners of the field, often a quarter of the medallion each.'],['border','Main border','The widest frame. See whether its pattern turns the corner neatly or is cut off.'],['guard','Guard stripes','Narrow bands on both sides of the border, like the ruled lines round a picture.'],['fringe','Fringe','The ends of the warps. It is part of the carpet, not sewn on later.']],
  knotT:'Knots and wool', knotS:'A carpet is made of thousands of small knots. The weaver ties a row, passes the weft, beats it down with a comb and begins the next.',
  k3:[['symmetric','Symmetric knot','The yarn goes round both warps. Usual in Azerbaijan, Kurdistan, the Caucasus and among many tribes.'],['asymmetric','Asymmetric knot','The yarn goes round one warp and behind the other. Kashan, Isfahan, Qom and Kerman weave curving flowers with it.'],['flatweave','Flatweave','There is no knot. Coloured wefts pass between the warps and become the pattern themselves, as in a kilim.']],
  wool:[['Wool','Most carpets are sheep’s wool. Good wool is soft and a little glossy, and grows more beautiful underfoot.'],['Silk','Thin and shining, it allows very fine lines. Sometimes the whole carpet is silk, sometimes only the outline of the flowers.'],['Cotton','In towns warp and weft are mostly cotton, because it stays flat. Tribes use their own wool.'],['Dye','Madder gives red, indigo blue, pomegranate skin and weld yellow. Where one colour runs in bands, the yarn was dyed in several batches; this is called abrash.']],
  laysT:'Familiar layouts', laysS:'Every carpet has one of these arrangements, or two together. Press one to see its carpets.', mapT:'Where do carpets come from?',
  mapS:'Each dot is the place of one type. Open a region to see its map and carpets. The map is simple and shows no borders.', caspian:'Caspian Sea', gulf:'Persian Gulf',
  mapR:'Map of the region', mapRS:'The dots are the places we know; a larger dot holds several types.',
  mapNo:n=>n=='1'?'One type has no place on the map.':`${n} types have no place on the map.`, typesR:n=>`Types of this region: ${n}`, seeR:'See the carpets of this region',
  ntypes:n=>`${n} ${n=='1'?'type':'types'}`, prevR:'Previous region', nextR:'Next region', wordsT:'Words of the carpet',
  wordsS:'You will meet these often in the guide. Where a word has a dotted line under it, press it to see what it means.', seeW:'Its carpets', allW2:'All words', repo:'GitHub',
  tFail:'The text of this page did not open.', tLoad:'Opening the text of this page…', drawnNo:'Drawn from the documented motifs of its type; no single carpet is recorded as its model.',
  sure3:['a little','fairly','very'], codeT:'Code of this carpet', take:'Download', sizeT:'Size in pixels', kindT:'Kind of file', taking:'Weaving…', takeT:(a,b)=>`${a} × ${b}`, taking:'Downloading…',
  foot:'The carpets are new drawings after traditional types, made in code with the help of AI; they are not photographs of real carpets. The texts were gathered from the sources they name and have not been reviewed by a specialist. Everything here is free for any use (CC0).',
  tell:'Tell us if something is wrong.', some:'One from each region',
 },
};
const w=k=>W[L][k];
const num=n=>L=='fa'?String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]):String(n),esc=s=>String(s).replace(/[&<>"]/g,c=>`&#${c.charCodeAt()};`);
const LENS='<svg class="ic" viewBox="0 0 20 20" aria-hidden="true"><circle cx="9" cy="9" r="6"/><path d="m14 14 4 4"/></svg>',HALF='<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M10 2.5a7.5 7.5 0 0 1 0 15z" fill="currentColor"/></svg>';
// the slanted arrow has one meaning everywhere: it leads out, in a new tab
const ARR='<svg class="ar" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2h8v8M12 2 2 12"/></svg>',CHEV=d=>`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="${d<0?'M10 3 5 8l5 5':'m6 3 5 5-5 5'}"/></svg>`;
const wv=s=>`<span class="wv">${s}</span>`;
const lx=a=>a?(L=='fa'?a[0]||a[1]:a[1]||a[0])||'':'',ex=a=>esc(lx(a)),CROSS='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 2 8 8M10 2l-8 8"/></svg>',sep=()=>L=='fa'?'، ':', ',big3=n=>num(L=='fa'?n:n.toLocaleString('en'));
const mod=(a,b)=>((a%b)+b)%b,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),two=a=>a.reduce((r,x,i)=>(i%2?r[r.length-1].push(x):r.push([x]),r),[]),say=s=>$('#live').textContent=s;
// letters that look alike are one letter; accents, half-spaces and vowel signs do not count
const norm=s=>s.toLowerCase().normalize('NFKC').replace(/ي|ى/g,'ی').replace(/ك/g,'ک').replace(/أ|إ|آ/g,'ا').replace(/ۀ|ة/g,'ه').replace(/[\u064B-\u065F\u0670\u200c\u200f\u200e\u0640]/g,'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[-_()«».,،؛’]/g,' ');
const gn=s=>norm(s).normalize('NFD').replace(/[\u0300-\u036f\u0653-\u0655]/g,'').replace(/\s+/g,' ').trim(),keyW=a=>{const s=gn(a.join(' '));return' '+s+' '+a.map(x=>gn(x).replace(/ /g,'')).join(' ')+' '};

/* ============================================================ colours (OKLCH, as in src/loom.js) */
const lin=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4,gam=c=>255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const okl=h=>{const[r,g,b]=rgb(h).map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(A,B),Math.atan2(B,A)]};
const lch=(l0,c,h)=>{l0=Math.min(.98,Math.max(.03,l0));for(let i=0;;i++){const A=c*Math.cos(h),B=c*Math.sin(h),l=(l0+.3963377774*A+.2158037573*B)**3,m=(l0-.1055613458*A-.0638541728*B)**3,s=(l0-.0894841775*A-1.291485548*B)**3,q=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
  if(i>40||q.every(v=>v>-.0005&&v<1.0005))return'#'+q.map(v=>Math.round(Math.min(255,Math.max(0,gam(Math.max(0,v))))).toString(16).padStart(2,'0')).join('');c*=.94}};
const lum=h=>{const[r,g,b]=rgb(h).map(lin);return .2126*r+.7152*g+.0722*b},contrast=(a,b)=>{const x=lum(a)+.05,y=lum(b)+.05;return Math.max(x,y)/Math.min(x,y)};
// a title in the colour of its carpet, light enough or dark enough to be read on either ground
const accs=new Map(),accent=o=>{let a=accs.get(o.k);if(!a){const own=okl(o.p.g||o.p.f),[,c,h]=own[1]<.07&&o.p.b?okl(o.p.b):own,C=Math.min(.16,c),go=(l,s,bg)=>{let x;do x=lch(l+=s,C,h);while(contrast(x,bg)<5.2&&l>.1&&l<.95);return x};accs.set(o.k,a=[go(.56,-.02,'#F0EEEF'),go(.66,.02,'#1F1A21')])}return a};
const famOf=c=>{const[l,q,h]=okl(c),a=(h*180/Math.PI+360)%360;return q<.035?l>.6?'light':'dark':l>.84&&q<.07?'light':a<8||a>345?(l>.55?'pink':'red'):a<35?(l>.62?'pink':'red'):a<65?(l<.45?'brown':'orange'):a<105?(l<.5?'brown':'gold'):a<165?'green':a<215?'turq':a<285?'blue':'purple'};

/* ============================================================ the carpets and their types */
const FAM=GD.fam,RUGL=[],RUGK={};
GD.by=new Map(GD.t.map(t=>[t.i,Object.assign(t,{rugs:[],kids:[]})]));for(const t of GD.t)if(t.o)GD.by.get(t.o).kids.push(t);
// a carpet lies on its side, as wide as a screen, unless its figures would lie too: then it stands. All that follow a real carpet stand as that one hangs
const STAND=new Set('baluch-prayer-1 baluch-prayer-2 baluch-prayer-3 baluch-prayer-4 ferdows-arab-1 kizil-ayak-4 kizil-ayak-7 isfahan-ahmad-1 isfahan-davari-1 haji-jalili-2'.split(' '));
for(const[id,school,type,fa,en,pf,pe,vs]of GD.rugs)for(const[n,tf,te,fam,g,f,a,b,own,r]of vs){const t=GD.by.get(type)||null,o={k:id+'-'+n,id,school,v:n-1,n:own||[fa,en],own,from:[pf,pe],tone:[tf,te[0].toUpperCase()+te.slice(1)],fam,p:{g,f,a,b},t,r:r?1/r:STAND.has(id+'-'+n)?2/3:1.5,real:!!r};RUGL.push(RUGK[o.k]=o);t?.rugs.push(o)}
const periods=([a,b])=>{if(a==null&&b==null)return new Set;const f=a??-9999,t=b??9999,s=new Set;if(f<1700)s.add('p1');if(f<1850&&t>1700)s.add('p2');if(f<1920&&t>1850)s.add('p3');if(t>1920)s.add('p4');if(a!=null&&b==null)s.add('now');return s};
GD.items=GD.t.map(t=>({t,rugs:t.rugs,n:t.n,key:keyW([...t.n,...t.a,...(t.v||[]),...(t.p||[]),...t.rugs.flatMap(o=>[...o.n,...o.from])]),fams:new Set(t.c.filter((c,i)=>c[2]==0||!i).map(c=>famOf(c[1]))),mg:new Set(t.m.map(m=>GD.m[m]?.[1]).filter(Boolean)),pd:periods(t.y)}));
for(const id of new Set(RUGL.filter(o=>!o.t).map(o=>o.id))){const r=RUGL.filter(o=>o.id==id);GD.items.push({t:null,rugs:r,n:r[0].n,key:keyW([...r[0].n,...r[0].from])})}
const rn=o=>lx(o.n),toneW=o=>lx(o.tone),cityW=o=>lx(o.from);
// the long texts come only when a type or a carpet is opened
let txt=null;
const texts=()=>GD.x?Promise.resolve():txt??=new Promise((ok,no)=>{const s=document.createElement('script');s.src=HERE+'data/texts.js';s.onload=()=>GD.x?ok():no(Error('texts.js'));s.onerror=()=>{s.remove();no(Error('texts.js'))};document.head.append(s)}).catch(e=>{txt=null;throw e});

/* ============================================================ drawing
   A ready picture lies in every frame first. Workers then draw the same carpet in the true size of the frame, one after
   another, the nearest first. Where they cannot, the page draws in short turns; where that fails too, the picture stays. */
const DPR=()=>Math.min(3,devicePixelRatio||1),D2=()=>Math.min(2,DPR());
let still=0,lone=0;addEventListener('scroll',()=>still=performance.now(),{passive:true});
// no turn starts while the page is being scrolled, and none runs much past ten milliseconds
function spin(it,done,alive){if(!alive())return done();if(performance.now()-still<160&&still)return setTimeout(spin,90,it,done,alive);
 const t=performance.now();let r;do r=it.next();while(!r.done&&performance.now()-t<10);r.done?done(r.value):setTimeout(spin,0,it,done,alive)}
const asBlob=(c,q,type)=>lone?c:new Promise(r=>c.toBlob(r,type||'image/jpeg',q)),onCanvas=b=>{const c=document.createElement('canvas');c.width=b.width;c.height=b.height;c.getContext('bitmaprenderer').transferFromImageBitmap(b);return c};
// hands: the second weaves the large pictures, the others what comes near. hand(job, quality, alive) → a JPEG, or bare pixels without a quality
const HANDS=[0,1,2,3].map(()=>{let k=null,no=0,n=0,met=0;const wait=new Map(),stop=()=>{no=lone=1;k?.terminate();k=null;for(const f of wait.values())f(null);wait.clear()};
 return async(job,q,alive)=>{
  if(!k&&!no)try{k=new Worker(HERE+'worker.js',{type:'module'});k.onerror=e=>{e.preventDefault?.();stop()};k.onmessage=e=>{const[i,x]=e.data,f=wait.get(i);wait.delete(i);met=1;if(typeof x=='string')console.warn(x);f?.(typeof x=='string'?null:x)}}catch{stop()}
  if(k){const i=++n,x=await new Promise(f=>{const late=setTimeout(()=>{if(wait.has(i)&&!met)stop()},2e4);wait.set(i,v=>{clearTimeout(late);f(v)});k.postMessage([i,job,q&&(job.type||'image/jpeg'),q])});if(x||k)return x}
  try{const it=await(await import(HERE+'draw.js')).start(job),c=await new Promise(r=>spin(it,r,alive));return c&&(q?await asBlob(c,q,job.type):await createImageBitmap(c))}catch(e){return null}}});
const jobOf=o=>({id:o.id,school:o.school,v:o.v}),
// a carpet after a real one (o.real) has the proportions of that one, width to height o.r, and nothing round its fringes; all others are 3 to 2, or 2 to 3 if they stand.
// hi: the height to a width; span: both, to a longer side
hi=(o,w)=>o.r==1.5?w*2/3:Math.round(w/o.r/2)*2,span=(o,x)=>o.r<1?[Math.round(x*o.r/2)*2,x]:[x,hi(o,x)],long=(o,w)=>Math.max(w,w/o.r),PHONE='(max-width:760px)',on=q=>matchMedia(q).matches,
// everything on this page is woven here; until a carpet is ready one sees the colour of its ground. Only a browser that cannot weave gets this picture
first=(o,near)=>`<img src="images/${near?'wall':'small'}/${o.k}.webp" alt="" loading="lazy" decoding="async">`;

/* --- the head of a page: one carpet, clear on the far side and dark under the words */
const pc=o=>`<div class="pc" data-pc="${o.k}" aria-hidden="true"></div>`,kept=new Map();
// drawn for the side it hangs on and never turned over like a mirror image: some carpets carry writing
// on a phone it is spread under the whole head: soft beneath the words, clear below them. The owner chose this look: keep it
function headJob(o,w,h,ph,d,left){const s=2,W1=Math.ceil(w/s),H1=Math.ceil(h/s);return{...jobOf(o),w:W1*s,h:H1*s,s,d,down:ph,back:!ph&&left,o:{cx:ph?W1*.5:left?H1*.45:W1-H1*.45,cy:ph?H1*.8:H1*.55,W:ph?W1*.98:Math.min(W1*.56,H1*1.32),L:ph?W1*.5:H1*.56,seed:5,e:left?1:-1},stops:ph?[[0,.95],[.45,.8],[.78,.1],[1,0]]:[[0,1],[.34,.92],[.62,.1],[1,0]]}}
async function hang(){const el=$('#main .pc');if(!el)return;const o=RUGK[el.dataset.pc],ph=on(PHONE),b=[el.offsetWidth,el.offsetHeight],d=DPR(),key=[o.k,...b,d,ph,L].join();if(!b[0]||!b[1]||el._k==key)return;el._k=key;
 let c=kept.get(key);if(!c){const job=headJob(o,...b,ph,d,L=='fa'),x=await HANDS[1](job,0,()=>el.isConnected&&el._k==key);if(!el.isConnected||el._k!=key)return;
  if(!x){el.classList.add('still');el.innerHTML=first(o,1);return}
  c=onCanvas(x);c.style.width=job.w+'px';c.style.height=job.h+'px';if(L=='fa')c.style.left=c.style.right='auto';kept.set(key,c);if(kept.size>6)kept.delete(kept.keys().next().value)}
 el.replaceChildren(c);el.classList.add('seen')}
// one clear sheet of bare pile, only its light and shade, laid over each title's own colour; plain colour shows until it is ready
HANDS[1]({pile:1,d:D2()},0,()=>true).then(b=>b&&onCanvas(b).toBlob(x=>root.style.setProperty('--weave',`url(${URL.createObjectURL(x)})`)));

/* --- the frames: finished pictures are kept, packed, up to a limit */
const store=(max)=>{const m=new Map();let sum=0;return{get(k){const e=m.get(k);if(e){m.delete(k);m.set(k,e)}return e},has:k=>m.has(k),put(k,blob){if(m.has(k))return m.get(k);const e={blob,use:0};m.set(k,e);sum+=weight(blob);for(const[q,x]of m){if(sum<=max)break;if(x.use||x==e)continue;m.delete(q);sum-=weight(x.blob)}return e},size:()=>[m.size,sum]}};
const weight=x=>x.size??x.width*x.height*4;
const shots=store(72e6),wants=new Map(),hot=[];
function want(el,job){if(!job)return;const e=shots.get(job.key);e?lay2(el,e):(wants.set(el,job),pump())}
const unpack=e=>createImageBitmap(e.blob).then(onCanvas),empty=el=>{for(const c of el.querySelectorAll('canvas'))c.width=0;el.replaceChildren()};
function lay2(el,e,fresh){if(el._shot==e)return;drop(el);e.use++;el._shot=e;unpack(e).then(c=>{if(el._shot!=e)return;if(fresh)c.className='new';el.replaceChildren(c)})}
function drop(el){wants.delete(el);if(el._shot){el._shot.use--;el._shot=null;empty(el)}}
const visible=(el)=>{const r=el.getBoundingClientRect(),y=r.top+r.height/2,x=r.left+r.width/2;return Math.abs(y-innerHeight/2)+Math.abs(x-innerWidth/2)*.5+(r.bottom<0||r.top>innerHeight||r.right<0||r.left>innerWidth?1e4:0)};
const cores=navigator.hardwareConcurrency||4,LOOMS=[0,...cores>5?[2,3]:cores>3?[2]:[]],busy=new Set,doing=new Set,pump=()=>LOOMS.forEach(pumpOne);
async function pumpOne(hand){if(busy.has(hand))return;busy.add(hand);try{for(;;){
  let el=null,b=1e9;for(const[e]of wants){if(!e.isConnected){wants.delete(e);continue}if(doing.has(e))continue;const s=visible(e);if(s<b){b=s;el=e}}
  if(!el)break;const job=wants.get(el),alive=()=>el.isConnected&&wants.get(el)==job;let e=shots.get(job.key),fresh=!e;doing.add(el);
  try{if(!e){const blob=await job.make(alive,hand);if(blob)e=shots.put(job.key,blob);else if(alive()){wants.delete(el);el.innerHTML=first(RUGK[el.dataset.k],!whole)}}
   if(e&&wants.get(el)==job){wants.delete(el);lay2(el,e,fresh)}}finally{doing.delete(el)}
  await new Promise(r=>setTimeout(r,0))}}finally{busy.delete(hand)}}
let rushing=0;async function rush(h){hot.push(h);if(rushing)return;rushing=1;try{while(hot.length){const h=hot.pop();hot.length=0;if(!h.alive())continue;const c=await h.make(h.alive).catch(e=>console.error(e));if(h.alive())c?h.done(c):h.fail?.()}}finally{rushing=0}}
// carpets whose drawing has a border on one side only: a near piece of the drawing would be bare on the other side, so for these the
// whole carpet is woven and its middle shown. Some show another part: middle and width, as parts of the whole
const MIDDLE=new Set('birjand-5 boteh-1 boteh-2 boteh-3 boteh-4 boteh-5 chodor-4 enjelas-1 enjelas-2 enjelas-3 enjelas-4 enjelas-5 ferdows-arab-4 ferdows-arab-5 firuzabad-3 garden-carpets-1 garden-carpets-2 garden-carpets-3 garden-carpets-4 gonbadi-1 gonbadi-2 gonbadi-4 gonbadi-5 heriz-1 heriz-2 heriz-3 heriz-4 heriz-5 joshaqani-1 joshaqani-2 joshaqani-3 joshaqani-4 joshaqani-5 kashan-1 kashan-2 kashan-3 kashan-4 kashan-5 kashan-silk-1 kashan-silk-2 kashan-silk-3 kashan-silk-4 kheshti-1 kheshti-2 kheshti-3 kheshti-4 kheshti-5 khotan-1 khotan-2 khotan-3 khotan-4 khotan-5 kizil-ayak-4 kizil-ayak-5 kizil-ayak-7 kordi-sofreh-5 lion-gabbeh-3 mahal-1 mahal-2 mahal-3 mahal-4 mahal-5 mehraban-hamadan-1 mehraban-hamadan-3 mehraban-hamadan-4 mihrab-5 mud-5 qom-jamshidi-1 qom-jamshidi-2 qom-jamshidi-3 qom-jamshidi-4 qom-silk-book-1 qom-silk-book-2 qom-silk-book-3 qom-silk-book-4 qom-silk-book-5 salor-1 salor-2 salor-3 salor-4 saraband-1 saraband-2 saraband-3 saraband-5 saryk-3 sickle-leaf-2 sickle-leaf-3 sickle-leaf-4 silk-heriz-1 silk-heriz-5 sultanabad-1 sultanabad-2 sultanabad-3 sultanabad-4 sultanabad-5 tuyserkan-1 tuyserkan-2 tuyserkan-3 tuyserkan-4 vist-1 vist-4 ziegler-1 ziegler-2 ziegler-3 ziegler-4'.split(' ')),PART={'khotan-2':[.7,.5,.4],'khotan-5':[.3,.5,.4],'salor-3':[.735,.5,.38],'salor-2':[.5,.367,.5],'mihrab-5':[.27,.4,.48],'kordi-sofreh-5':[.27,.45,.42],'ferdows-arab-4':[.5,.495,.74],'lion-gabbeh-3':[.51,.55,.56]};
let whole=mem.get('whole',false)===true;root.classList.toggle('whole',whole);
const rugJob=(o,el)=>{const b=[el.offsetWidth,el.offsetHeight],d=D2();return{key:[o.k,...b,d,whole].join(),async make(alive,hand){return b[0]?HANDS[hand](whole?{...jobOf(o),entire:1,w:b[0],h:hi(o,b[0]),d,...o.real&&{type:'image/webp'}}:MIDDLE.has(o.k)||o.r<1?{...jobOf(o),r:o.r,part:PART[o.k]||[.5,.5,o.r<1?.62:.5],w:b[0],h:b[1],d}:{...jobOf(o),wall:1,w:b[0],h:b[1],d},.9,alive):null}}};
const WALL=':is(#wall,#newest)';let eyes=[];const blind=()=>{eyes.forEach(e=>e.disconnect());eyes=[];wants.clear()};
function eye(root,margin,job){const o=new IntersectionObserver(es=>es.forEach(e=>{e.isIntersecting?want(e.target,job(e.target)):(drop(e.target))}),{root,rootMargin:margin});eyes.push(o);return o}
const letGo=box=>box&&box.querySelectorAll('.rgp').forEach(drop);
function watchWall(){const e=eye(null,'900px 0px',el=>rugJob(RUGK[el.dataset.k],el));document.querySelectorAll(WALL+' .rgp').forEach(x=>e.observe(x))}
document.addEventListener('load',e=>{const p=e.target.closest?.('.rgp');if(p&&!p._was){p._was=1;e.target.className='new'}},true);
document.addEventListener('error',e=>{if(e.target.closest?.('.rgp'))e.target.remove()},true);

/* ============================================================ one carpet, very large */
document.body.insertAdjacentHTML('beforeend','<dialog id="rug" aria-labelledby="rugh"></dialog>');
const big=$('#rug');let at=0,bigN=0,shownR=[],bigR=[],newR=[];
function openRug(k,list=shownR){bigR=list;at=Math.max(0,bigR.findIndex(o=>o.k==k));
 big.innerHTML=`<div class="rgp"></div><div class="cp"><h2 id="rugh" tabindex="-1"></h2><p id="rugp"></p><p id="rugd"></p><div><button data-go2="-1" aria-label="${w('prev')}" title="${w('prev')}">${CHEV(-1)}</button><button data-go2="1" aria-label="${w('next')}" title="${w('next')}">${CHEV(1)}</button><button data-z="-1" aria-label="${w('zout')}" title="${w('zout')}">${SIGN('')}</button><button data-z="1" aria-label="${w('zin')}" title="${w('zin')}">${SIGN('M12 5v14')}</button><button data-x>${w('close')}</button></div></div>`;big.showModal();showRug();$('#rugh').focus()}
function showRug(){const o=bigR[at],box=big.querySelector('.rgp'),n=++bigN,alive=()=>n==bigN&&big.open;big.style.setProperty('--pile',o.p.f);big.style.setProperty('--r',o.r);$('#rugh').textContent=rn(o);rugMore(o);
 const W1=Math.min(box.offsetWidth,box.offsetHeight*o.r),small=whole&&[...document.querySelectorAll(WALL+' .rgp')].find(e=>e.dataset.k==o.k)?._shot;empty(box);box._was=1;if(small)unpack(small).then(c=>alive()&&!box.querySelector('canvas')&&layRug(box,c));
 const rd=Math.min(DPR(),Math.sqrt(5e6/(W1*W1/o.r))),make=(hand,d,a)=>HANDS[hand]({...jobOf(o),entire:1,w:W1,h:hi(o,W1),d,knot:Math.max(1,Math.round(long(o,W1)*d/1440))},0,a);restZ(box,o);hot.length=0;let done=0;
 // a coarse one comes at once, from another hand; it makes way for the good one
 setTimeout(()=>{if(!alive())return;if(!small&&FAR!=1)make(FAR,rd/3,alive).then(b=>b&&!done&&alive()&&layRug(box,onCanvas(b)));
  rush({alive,make:a=>make(1,rd,a),done:b=>{done=1;layRug(box,onCanvas(b));if(FAR!=1&&!on('(pointer:coarse)'))setTimeout(()=>alive()&&Z?.o==o&&fetchNear(),400)},fail:()=>{box.innerHTML=first(o)}})},60)}
/* the opened carpet from nearer: two fingers, a wheel, a double tap or the buttons; a drag moves it. The whole carpet is woven once more,
   FINE pixels along it, and laid on the graphics card (near.js), which shows it from any distance and grows the wool of it from very near:
   NEAR pixels of the screen to one of the sheet are the end. Without such a card it stays a picture, and nobody gets nearer than it is sharp.
   A phone holds no larger canvas than 16.7 million */
const most=o=>Math.min(4992,Math.floor(Math.sqrt(16.6e6*Math.max(o.r,1/o.r))/32)*32),FINE=5760,NEAR=5,fineJob=o=>{const[w,h]=span(o,on('(pointer:coarse)')?most(o):FINE);return{...jobOf(o),entire:1,w,h,d:1,knot:4,fuzz:1}};
const FAR=LOOMS.length>1?LOOMS.at(-1):1;let card=!!window.WebGL2RenderingContext,nearLib=null;
function fetchNear(){const me=Z;if(me.asked)return;me.asked=1;const ok=()=>Z?.o==me.o&&big.open;
 const flat=e=>{card=false;Z.max=farZ(Z);e.className='hi';Z.box.append(e);putZ()};
 Promise.all([HANDS[FAR](fineJob(me.o),0,ok),card?nearLib??=import(HERE+'near.js').catch(()=>null):null]).then(([b,lib])=>{if(!ok())return b?.close?.();
  if(!b){const i=new Image;i.alt='';i.src=fullOf(me.o);return me.o.r<1||flat(i)}
  const n=lib?.near(b,Math.max(b.width,b.height)/1100);if(!n)return flat(onCanvas(b));b.close?.();n.canvas.className='gl';n.canvas.addEventListener('webglcontextlost',()=>{if(Z?.n==n){n.canvas.remove();Z.n=null;Z.asked=0}});Z.n=n;putZ()})}
const farZ=q=>Math.max(1,FINE*(card?NEAR:1)/long(q.o,q.w)/(devicePixelRatio||1)),dropNear=()=>{if(Z?.n){const n=Z.n;Z.n=null;n.canvas.remove();n.end()}};
let turnN=0;const drawNear=()=>{if(!turnN)turnN=requestAnimationFrame(()=>{turnN=0;const n=Z?.n;if(!n||!big.open)return;if(Z.z==1)return n.canvas.remove();const d=DPR(),b=Z.box;n.show(Math.round(b.clientWidth*d),Math.round(b.clientHeight*d),Z.x*d,Z.y*d,Z.w*Z.z*d/n.width);if(!n.canvas.isConnected)b.append(n.canvas)})};
const SIGN=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14${d}"/></svg>`;
const layRug=(box,c)=>{box.querySelectorAll(':scope>:not(.hi,.gl)').forEach(e=>e.remove());box.prepend(c)};
let Z=null;const fingers=new Map();
function restZ(box,o){big.classList.remove('near');fingers.clear();const cw=box.clientWidth,ch=box.clientHeight,W=Math.min(cw,ch*o.r);
 const same=Z?.o==o&&Z.box==box&&Z;if(!same)dropNear();
 Z={box,o,w:W,h:W/o.r,x0:(cw-W)/2,y0:(ch-W/o.r)/2,x:0,y:0,z:1,n:same&&same.n,asked:same&&same.asked};Z.max=farZ(Z);box.style.setProperty('--w',W+'px');putZ()}
function putZ(){const{box,z}=Z;if(z<1.005){Z.z=1;Z.x=Z.x0;Z.y=Z.y0;big.classList.remove('near')}else{big.classList.add('near');const f=(p,c,s)=>s<=c?clamp(p,0,c-s):clamp(p,c-s,0);Z.x=f(Z.x,box.clientWidth,Z.w*z);Z.y=f(Z.y,box.clientHeight,Z.h*z);
  fetchNear()}
 for(const k of'xy')box.style.setProperty('--'+k,Z[k]+'px');box.style.setProperty('--z',Z.z);
 for(const b of big.querySelectorAll('[data-z]'))b.disabled=b.dataset.z>0?Z.z>=Z.max-.001:Z.z==1;drawNear()}
function zoomTo(z,px,py){z=clamp(z,1,Z.max);const k=z/Z.z;Z.x=px-(px-Z.x)*k;Z.y=py-(py-Z.y)*k;Z.z=z;putZ()}
const midZ=k=>zoomTo(Z.z*k,Z.box.clientWidth/2,Math.min(Z.box.clientHeight/2,Z.y+Z.h*Z.z/2)),inZ=e=>{const r=Z.box.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
let tapT=0,tapAt=[0,0],moved=0;
big.addEventListener('pointerdown',e=>{if(!Z||e.button||!e.target.closest('.rgp'))return;e.preventDefault();if(!fingers.size)moved=0;fingers.set(e.pointerId,inZ(e));try{Z.box.setPointerCapture(e.pointerId)}catch{}});
big.addEventListener('pointermove',e=>{const a=fingers.get(e.pointerId);if(!a)return;const b=inZ(e),other=[...fingers].find(([i])=>i!=e.pointerId)?.[1];moved+=Math.hypot(b[0]-a[0],b[1]-a[1]);fingers.set(e.pointerId,b);
 if(other){const D=p=>Math.hypot(p[0]-other[0],p[1]-other[1])||1;Z.x+=(b[0]-a[0])/2;Z.y+=(b[1]-a[1])/2;zoomTo(Z.z*D(b)/D(a),(b[0]+other[0])/2,(b[1]+other[1])/2)}else if(Z.z>1){Z.x+=b[0]-a[0];Z.y+=b[1]-a[1];putZ()}});
const liftZ=e=>{if(!fingers.delete(e.pointerId)||fingers.size||e.type!='pointerup'||moved>12)return;const p=inZ(e),t=performance.now();if(t-tapT<320&&Math.hypot(p[0]-tapAt[0],p[1]-tapAt[1])<30){tapT=0;zoomTo(Z.z>1?1:Math.min(Z.max,2.5),...p)}else{tapT=t;tapAt=p}};
big.addEventListener('pointerup',liftZ);big.addEventListener('pointercancel',liftZ);
// a pinch on a trackpad comes as a wheel with ctrl; two fingers sliding on it move the carpet, a mouse wheel brings it nearer
big.addEventListener('wheel',e=>{if(!Z||!e.target.closest('.rgp'))return;e.preventDefault();const pad=!e.deltaMode&&(e.deltaX||e.wheelDeltaY===-3*e.deltaY);if(e.ctrlKey||!pad)zoomTo(Z.z*Math.exp(-clamp(e.deltaMode?e.deltaY*30:e.deltaY,-60,60)*(e.ctrlKey?.012:.005)),...inZ(e));else if(Z.z>1){Z.x-=e.deltaX;Z.y-=e.deltaY;putZ()}},{passive:false});
let gz=1;for(const t of['gesturestart','gesturechange'])big.addEventListener(t,e=>{e.preventDefault();if(!Z||fingers.size||!e.target.closest('.rgp'))return;if(t=='gesturestart')gz=Z.z;else zoomTo(gz*e.scale,...inZ(e))});
big.addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b)midZ(b.dataset.z>0?1.5:1/1.5)});
big.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const k={'+':1.5,'=':1.5,'-':1/1.5,'0':0}[e.key];if(k!=null){e.preventDefault();k?midZ(k):zoomTo(1,0,0)}});
/* a download is woven on the spot in the size asked for; a phone holds no canvas over 16.7 million pixels. Where weaving fails, the full picture opens */
const SIZES=o=>on('(pointer:coarse)')?[1920,3840,most(o)]:[1920,3840,7680,11520,...(navigator.deviceMemory??8)<8?[]:[15360]];
const KINDS=['jpeg','png','webp'];
// WebP takes a browser minutes above this size
document.addEventListener('change',e=>{const k=e.target.closest?.('[data-kind]');if(!k)return;const z=k.parentNode.querySelector('[data-size]');for(const q of z.options)q.disabled=k.value=='webp'&&+q.value>7680;if(z.selectedOptions[0]?.disabled)z.value='7680'});
async function takeRug(b){const o=bigR[at],box=b.parentNode,x=+box.querySelector('[data-size]').value,[wide,high]=span(o,x),type='image/'+box.querySelector('[data-kind]').value,all=[...box.querySelectorAll('button,select')],say=box.querySelector('[role=status]');for(const e of all)e.disabled=true;say.textContent=w('taking');
 let f=await HANDS[1]({...jobOf(o),type,entire:1,w:wide,h:high,d:1,...type=='image/jpeg'&&{ground:'#fff'},knot:Math.max(1,Math.round(x/1440)),fuzz:Math.max(1,Math.round(x/FINE))},.95,()=>true);if(f instanceof HTMLCanvasElement){const c=f;f=await new Promise(r=>c.toBlob(r,type,.95))}
 for(const e of all)e.disabled=false;say.textContent='';const a=document.createElement('a');
 // a browser that cannot write the kind asked for writes another: the name follows what it is
 if(f){a.href=URL.createObjectURL(f);a.download=`${o.k}-${wide}x${high}.${f.type.slice(6).replace('jpeg','jpg')}`;setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}else{a.href=fullOf(o);a.target='_blank';a.rel='noopener'}a.click();b.focus()}
/* the drawing of this carpet in the repository; the line where it begins is found in the same file here */
const codeOf=o=>`${CODE}/blob/main/src/${o.real?'real/'+o.k:'designs/'+o.school}.js`,codes={};
async function codeLine(o){if(!o.real)try{const t=await(codes[o.school]??=fetch(new URL(`../src/designs/${o.school}.js`,HERE)).then(r=>r.ok?r.text():'')),i=[`designs['${o.id}']`,`('${o.id}',`,`'${o.id}'`].map(s=>t.indexOf(s)).find(i=>i>=0),a=$('#rugd [data-code]');
 if(i>=0&&a&&bigR[at]==o)a.href=codeOf(o)+'#L'+t.slice(0,i).split('\n').length}catch{}}
const stepRug=d=>{at=mod(at+d,bigR.length);showRug()},fullOf=o=>LARGE+o.id+'/'+o.k+'.webp';
/* its colour and type, the short text, what is special, the real carpet it follows, how sure we are, and the full picture to take */
function rugMore(o){const t=o.t,pl=t&&t.r!='many'&&t.p?shortP(t):cityW(o),x=GD.special?.[o.id]?.[o.v+1],row=(k,v)=>`<span><b>${w(k)}${/[?؟]$/.test(w(k))?'':':'}</b> ${v}</span>`;
 $('#rugp').innerHTML=[t&&`${w('typeIs')}: ${typeA(t)}`,pl&&esc(pl),esc(toneW(o))].filter(Boolean).join(' · ');const y=GD.special?.[o.id]?.a;
 $('#rugd').innerHTML=(t?`<span class="sh">${ex(t.s)}</span>`:`<span class="sh"><b>${w('untypedS')}</b>${y?' '+ex(y):''}</span>`)+(x?(lx(x)?row('spec',esc(lx(x))):'')+(x[3]?row('nearT',x[3].map(r=>extA(r[2],r[0])+` <bdi>${esc(r[1])}</bdi>`).join(sep())):x[2]?row('drawnA',extA(x[2],new URL(x[2]).hostname.replace(/^www\./,''))):`<span>${w('drawnNo')}</span>`):'')+(t?row('sureT',w('sure3')[t.f]??w('sure3')[1]):'')+`<span class="take"><select data-size aria-label="${w('sizeT')}">${SIZES(o).map(x=>`<option value="${x}"${x==3840?' selected':''}>${w('takeT')(...span(o,x).map(num))}</option>`).join('')}</select><select data-kind aria-label="${w('kindT')}">${KINDS.map(k=>`<option value="${k}">${k=='jpeg'?'JPG':k=='png'?'PNG':'WebP'}</option>`).join('')}</select><button data-take>${w('take')}</button><a class="u" data-code href="${codeOf(o)}" target="_blank" rel="noopener">${w('codeT')}</a><i role="status"></i></span>`;codeLine(o);
 if(!x)texts().then(()=>big.open&&bigR[at]==o&&GD.special[o.id]&&(rugMore(o),Z?.z==1&&restZ(Z.box,o)),()=>{})}        // the text makes the frame smaller: the carpet is measured again
// a picture from another address is fetched first, so that it is saved and not only shown
big.addEventListener('click',async e=>{const a=e.target.closest('a[download]');if(!a||new URL(a.href).origin==location.origin||a._busy)return;e.preventDefault();a._busy=1;const was=a.textContent;a.textContent=w('taking');
 try{const r=await fetch(a.href);if(!r.ok)throw 0;const u=URL.createObjectURL(await r.blob()),b=document.createElement('a');b.href=u;b.download=a.download;b.click();setTimeout(()=>URL.revokeObjectURL(u),6e4)}catch{open(a.href,'_blank','noopener')}a._busy=0;a.textContent=was});
big.addEventListener('click',e=>{const b=e.target.closest('[data-go2]'),t=e.target.closest('[data-take]');if(t)takeRug(t);else if(b)stepRug(+b.dataset.go2);else if(e.target==big||e.target.closest('[data-x]'))big.close();else if(e.target.closest('a:not([target])')){big._go=1;big.close()}});
big.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();stepRug(L=='fa'?-d:d)}});
big.addEventListener('close',()=>{if(big.open)return;bigN++;dropNear();big.querySelector('.rgp')?.replaceChildren();if(big._go){big._go=0;return}const b=(bigR==shownR||bigR==newR)&&[...document.querySelectorAll(WALL+' [data-rug]')].find(x=>x.dataset.rug==bigR[at]?.k&&!x.closest('.newest')==(bigR!=newR));if(b){const r=b.getBoundingClientRect();if(r.bottom<120||r.top>innerHeight-80)b.scrollIntoView({block:'center'});b.focus({preventScroll:true})}else $('#find')?.focus({preventScroll:true})});

/* ============================================================ filters, and where we are */
const FK=['region','kind','layout','motif','colour','period'],blank=()=>({q:'',region:'',kind:'',layout:'',motif:'',colour:'',period:''});
let gS=blank();const LI0='<svg class="li" viewBox="0 0 24 34" aria-hidden="true"><rect x="1.5" y="1.5" width="21" height="31"/>';
const LYI={medallion:'<path class="s" d="M12 9l5 8-5 8-5-8z"/>','medallion-corners':'<path class="s" d="M12 10l4.5 7-4.5 7-4.5-7zM2 2h7L2 11zM22 2h-7l7 9zM2 32h7L2 23zM22 32h-7l7-9z"/>','multi-medallion':'<path class="s" d="M12 4l4 4.300-4 4.300-4-4.300zM12 12.700l4 4.300-4 4.300-4-4.300zM12 21.400l4 4.300-4 4.300-4-4.300z"/>','pole-medallion':'<path class="s" d="M12 10l5 7-5 7-5-7z"/><path d="M12 4v26"/>',allover:'<path class="s" d="M5 5h2v2H5zM11 8h2v2h-2zM17 5h2v2h-2zM5 13h2v2H5zM17 13h2v2h-2zM11 17h2v2h-2zM5 21h2v2H5zM17 21h2v2h-2zM11 26h2v2h-2zM5 28h2v2H5zM17 28h2v2h-2z"/>',repeat:'<path d="M7 5l3 4-3 4-3-4zM17 5l3 4-3 4-3-4zM7 13l3 4-3 4-3-4zM17 13l3 4-3 4-3-4zM7 21l3 4-3 4-3-4zM17 21l3 4-3 4-3-4z"/>',compartment:'<path d="M8.500 2v30M15.500 2v30M2 9.500h20M2 17h20M2 24.500h20"/>',garden:'<path d="M10 2v30M14 2v30M2 15h20M2 19h20"/><path class="s" d="M5 7h2v2H5zM17 7h2v2h-2zM5 25h2v2H5zM17 25h2v2h-2z"/>',directional:'<path d="M12 29V6M7 11l5-6 5 6M7 19l5-6 5 6"/>',prayer:'<path d="M5 32V15q0-5 7-10 7 5 7 10v17"/>',tree:'<path d="M12 30V14"/><circle class="s" cx="12" cy="11" r="6"/>',vase:'<path class="s" d="M8 30h8l-1-3q3-5-1-8h-4q-4 3-1 8z"/><path d="M12 19V7M12 14L7 9M12 14l5-5"/>',stripes:'<path d="M6 2v30M10 2v30M14 2v30M18 2v30"/>','open-field':'<rect x="5.500" y="5.500" width="13" height="23"/>',pictorial:'<circle class="s" cx="16" cy="9" r="2.500"/><path d="M2 26l6-9 5 6 3-4 6 8"/>',runner:'<path class="s" d="M12 4l2 3-2 3-2-3zM12 12l2 3-2 3-2-3zM12 20l2 3-2 3-2-3z"/><path d="M7 2v30M17 2v30"/>'};
const lyI=k=>LI0+(LYI[k]||'')+'</svg>';
const optsOf=k=>k=='region'?Object.entries(GD.rg).map(([v,a])=>[v,lx(a),'']):k=='kind'?Object.entries(GD.kd).map(([v,a])=>[v,lx(a),'']):k=='layout'?Object.entries(GD.ly).map(([v,a])=>[v,lx(a),lyI(v)]):k=='motif'?Object.entries(GD.mg).map(([v,a])=>[v,lx(a),'']):k=='colour'?Object.entries(FAM).map(([v,a])=>[v,lx(a),`<i style="--sw:${a[2]}"></i>`]):k=='period'?Object.entries(GD.pd).map(([v,a])=>[v,lx(a),'']):[];
const optName=(k,v)=>k=='q'?v:optsOf(k).find(o=>o[0]==v)?.[1]||v;
// the carpets of one entry that pass; null when the entry itself does not
function passes(it,S,q){const t=it.t;if(S.region&&t?.r!=S.region||S.kind&&t?.k!=S.kind||S.layout&&!t?.l.includes(S.layout)||S.motif&&!it.mg?.has(S.motif)||S.period&&!it.pd?.has(S.period))return null;for(const x of q)if(!it.key.includes(x))return null;
 let r=it.rugs;if(S.colour)r=r.filter(o=>o.fam==S.colour);return r.length||t&&!it.rugs.length&&(!S.colour||it.fams.has(S.colour))?r:null}
const wordsOf=S=>gn(S.q).split(' ').filter(Boolean),found=S=>{const q=wordsOf(S),a=[];for(const it of GD.items){const r=passes(it,S,q);if(r)a.push({it,rugs:r})}return a};
const BARS={wall:{get S(){return gS},n:S=>found(S).length,go:(k)=>{address(k!='q');wallNow()}}};
const facets=m=>{const S=BARS[m].S;return FK.map(k=>`<button data-fc="${k}" aria-expanded="false" aria-controls="gp-${m}" class="${S[k]?'on':''}">${S[k]?`<span class="sr">${w(k)}: </span>${esc(optName(k,S[k]))}`:w(k)}${CHEV(1)}</button>`).join('')+`<button data-whole aria-pressed="${whole}">${w('whole')}</button>`};
// near pieces or whole carpets on the wall; what the reader was looking at stays in its place
function setWhole(){const y0=($('.gbar')?.getBoundingClientRect().bottom||0),f=[...document.querySelectorAll(WALL+' figure')].find(e=>e.getBoundingClientRect().bottom>y0+40),y=f?.getBoundingClientRect().top;
 whole=!whole;mem.set('whole',whole);root.classList.toggle('whole',whole);letGo($('#wall'));letGo($('#newest'));blind();document.querySelectorAll(WALL+' .rgp').forEach(empty);
 document.querySelectorAll('[data-whole]').forEach(b=>b.setAttribute('aria-pressed',whole));if(f&&y<innerHeight)scrollBy({top:f.getBoundingClientRect().top-y,behavior:'instant'});watchWall()}
const barG=m=>`<div class="gbar" data-bar="${m}"><label class="gq">${LENS}<span class="sr">${w('gFind')}</span><input type="search" value="${esc(BARS[m].S.q)}" placeholder="${w('gFind')}" autocomplete="off" spellcheck="false" enterkeyhint="search"></label><div class="fl gf" role="group" aria-label="${w('fcol')}">${facets(m)}</div><div class="gp" id="gp-${m}" role="group" hidden></div></div>`;
const chips=m=>{const S=BARS[m].S,a=['q',...FK].filter(k=>S[k]);return a.map(k=>{const n=k=='q'?`«${S.q}»`:optName(k,S[k]);return`<button class="chip" data-drop="${k}" aria-label="${esc(W[L].without(n))}">${esc(n)}${CROSS}</button>`}).join('')+(a.length>1?`<button class="u" data-drop="*">${w('clear')}</button>`:'')};
const barOf=e=>e.closest('[data-bar]'),closeP=(focus)=>document.querySelectorAll('.gp:not([hidden])').forEach(p=>{p.hidden=true;const b=p.parentNode.querySelector('[aria-expanded=true]');b?.setAttribute('aria-expanded','false');if(focus)b?.focus({preventScroll:true})});
function openP(b){const bar=barOf(b),m=bar.dataset.bar,k=b.dataset.fc,p=bar.querySelector('.gp'),S=BARS[m].S,was=b.getAttribute('aria-expanded')=='true';closeP();if(was)return;p.dataset.k=k;p.setAttribute('aria-label',w(k));
 p.innerHTML=`<button data-op="" aria-pressed="${!S[k]}">${w('any')}</button>`+optsOf(k).map(([v,n,i])=>{const c=BARS[m].n({...S,[k]:v});return`<button data-op="${v}" aria-pressed="${S[k]==v}" ${c||S[k]==v?'':'disabled'}>${i}<span>${esc(n)}</span><small>${num(c)}</small></button>`}).join('');p.hidden=false;p.scrollTop=0;b.setAttribute('aria-expanded','true');b.scrollIntoView({block:'nearest',inline:'nearest'})}
function setF(m,k,v,focus){const S=BARS[m].S;if(k=='*')Object.assign(S,blank());else S[k]=v;const bar=document.querySelector(`[data-bar="${m}"]`);closeP();bar.querySelector('.gf').innerHTML=facets(m);if(k!='q'||v==='')if(k=='q'||k=='*')bar.querySelector('input').value='';BARS[m].go(k);if(focus)(bar.querySelector(`[data-fc="${focus}"]`)||bar.querySelector('input')).focus({preventScroll:true})}

/* --- where we are: #/carpets?region=…, #/carpets/<type>, #/carpets/learn/<region>, #/carpets/words/<word> */
const dec=s=>{try{return decodeURIComponent(s||'')}catch{return''}},here=()=>{const i=location.hash.indexOf('?'),p=(i<0?location.hash:location.hash.slice(0,i)).split('/');return{b:dec(p[2]),c:dec(p[3]),q:new URLSearchParams(i<0?'':location.hash.slice(i+1))}};
const readF=q=>{const S=blank();S.q=(q.get('q')||'').slice(0,80);for(const k of FK){const v=q.get(k);if(v&&optsOf(k).some(o=>o[0]==v))S[k]=v}return S},hashF=S=>{const p=new URLSearchParams;for(const k of['q',...FK])if(S[k])p.set(k,S[k]);const s=p.toString();return'#/carpets'+(s?'?'+s:'')};
const address=push=>{const h=hashF(gS),was=location.hash;if(h==was||h=='#/carpets'&&(!was||was=='#/'))return;history[push?'pushState':'replaceState'](null,'',h);gAt=h};


/* ============================================================ pieces every page uses */
const gnav=(at,extra='')=>`<nav class="crumb" aria-label="${w('gNav')}">${[['','gWall'],['/learn','gLearn'],['/words','gWords']].map(([h,k])=>`<a class="u dup" href="#/carpets${h}" ${at==k?'aria-current="page"':''}>${w(k)}</a>`).join('')}${extra}</nav>`;
const fitH=n=>{const long=Math.max(...n.split(' ').map(s=>s.length),n.length*.42);return`--fs:${Math.min(8,72/long).toFixed(1)}vw`};
// a type without a carpet: its own colours, in stripes that mirror each other
const strips2=t=>{const g=t.c.find(c=>c[2]==0)||t.c[0],o=t.c.filter(c=>c!=g),h=[];o.forEach((c,i)=>{h.push([g[1],i?2.2:4],[c[1],c[2]==1?1.5:.5])});return[...h,[g[1],3],...h.slice().reverse()].map(([c,n])=>`<i style="--sw:${c};--g:${n}"></i>`).join('')};
const deep=c=>{const[,q,h]=okl(c);return lch(.26,Math.min(.09,q),h)};
const bandG=(o,t,nav,h1,p)=>`<section class="band top gh" style="--pile:${o?o.p.f:deep((t.c.find(c=>c[2]==0)||t.c[0])[1])};${fitH(h1)}">${o?pc(o):`<div class="strp" aria-hidden="true">${strips2(t)}</div>`}${nav}<h1 tabindex="-1">${esc(h1)}</h1>${p}</section>`;
const typeA=(t,c='u')=>`<a class="${c}" href="#/carpets/${t.i}">${ex(t.n)}</a>`,accT=t=>accent(t.rugs[0]||{k:'t:'+t.i,p:{g:(t.c.find(c=>c[2]==0)||t.c[0])[1],b:(t.c.find(c=>c[2]==1)||t.c[0])[1]}}),accS=t=>{const[l,d]=accT(t);return`--cl:${l};--cd:${d}`};
const shortP=t=>t.p?lx(t.p).split(/[،,;(؛]/)[0].trim():'';
// words that the glossary knows, once on each page
let told=new Set,rxW={};const wordRx=()=>rxW[L]??=(()=>{const m=new Map;GD.w.forEach(x=>x[L=='fa'?5:6].forEach(s=>m.set(s.toLowerCase(),x[0])));const a=[...m.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');return[m,L=='fa'?new RegExp(`(?<![\\u0600-\\u06FF\\u200c])(?:${a})(?![\\u0621-\\u065F\\u0670-\\u06D3])`,'g'):new RegExp(`\\b(?:${a})\\b`,'gi')]})();
const gl=s=>{const[m,r]=wordRx();return esc(s).replace(r,x=>{const k=m.get(x.toLowerCase());if(!k||told.has(k))return x;told.add(k);return`<a class="term" data-w="${k}" href="#/carpets/words/${k}" aria-haspopup="dialog">${x}</a>`})},gx=a=>gl(lx(a));



/* ============================================================ the gallery */
const figG=(o,flat)=>{const t=o.t,n=rn(o),one=t&&!flat&&(n==lx(t.n)||t.rugs.every(x=>x.id==o.id));return`<figure${o.r==1.5?'':` style="--r:${o.r}"`}><button data-rug="${o.k}" aria-label="${w('large')}: ${esc(n)}${sep()}${toneW(o)}"><span class="rgp${o.real?' bare':''}" data-k="${o.k}" style="--pile:${o.p.f}"></span></button><figcaption>${flat&&t?typeA(t,'u ty')+(n!=lx(t.n)?`<span>${n}</span>`:''):one?'':`<b>${n}</b>`}${one?`<b>${toneW(o)}</b>`:`<span>${toneW(o)}</span>`}</figcaption></figure>`};
const sheets=(a,flat)=>`<div class="lay">`+two(a).map(x=>`<div class="${flat?'pair':'sheet2'}">${x.map(o=>figG(o,flat)).join('')}</div>`).join('')+'</div>';
const roomG=(t,r)=>`<section class="room" style="${accS(t)}"><header><h3><a href="#/carpets/${t.i}">${wv(ex(t.n))}</a></h3><p>${[t.p&&t.r!='many'?esc(shortP(t)):'',lx(GD.kd[t.k])].filter(Boolean).join(' · ')}</p><p class="sh">${ex(t.s)}</p></header>${sheets(r)}</section>`;
function resG(){const a=found(gS),flat=!!gS.colour,n=a.reduce((n,x)=>n+x.rugs.length,0);shownR=[];const sum=`<div id="gsum"><p>${W[L].sumT(num(a.filter(x=>x.it.t).length),num(n))}</p>${chips('wall')}</div>`;
 if(!a.length){const on=['q',...FK].filter(k=>gS[k]),nm1=k=>k=='q'?gS.q:optName(k,gS[k]);return sum+`<div class="none"><h2>${w('gNone')}</h2><p>${w('gNoneS')}</p><div>${on.map(k=>[k,BARS.wall.n({...gS,[k]:''})]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([k,c])=>`<button class="chip" data-drop="${k}">${esc(W[L].minus(nm1(k),W[L].ntypes(num(c))))}</button>`).join('')}<button class="chip" data-drop="*">${w('clear')}</button></div></div>`}
 const wings=new Map(Object.keys(GD.rg).map(k=>[k,[]]));wings.set('',[]);for(const x of a)wings.get(x.it.t?.r??'').push(x);let h='';
 for(const[r,l]of wings){if(!l.length)continue;const own=l.filter(x=>x.rugs.length),oth=l.filter(x=>!x.rugs.length&&x.it.t);
  h+=`<section class="wing"><header><h2>${r?ex(GD.rg[r]):w('untyped')}</h2>${r?`<a class="u" href="#/carpets/learn/${r}">${w('aboutR')}</a>`:`<p>${w('untypedS')}</p>`}</header>`;
  if(flat||!r){const f=own.flatMap(x=>x.rugs);shownR.push(...f);h+=`<div class="flat">${sheets(f,1)}</div>`}else for(const x of own){shownR.push(...x.rugs);h+=roomG(x.it.t,x.rugs)}
  if(oth.length)h+=`<div class="oth"><h3>${w('othT')}</h3><ul role="list">${oth.map(({it:{t}})=>`<li><a href="#/carpets/${t.i}"><i style="--sw:${t.c[0][1]}"></i><span>${ex(t.n)}</span></a></li>`).join('')}</ul></div>`;h+='</section>'}
 return sum+h}
// the newest carpets lie above everything, then a woven strip, then the list with its filters; who comes with a filter gets the list at once
const newG=()=>{newR=FK.some(k=>gS[k])||gS.q?[]:GD.new.map(k=>RUGK[k]);return newR.length?`<section class="wing newest" id="newest"><header><h2>${w('newT')}</h2><p>${w('newS')}</p></header><div class="flat">${sheets(newR,1)}</div></section><div class="divide"><h2>${w('allT')}</h2></div>`:''};
function wallNow(){const y=$('#wall').getBoundingClientRect().top,h=$('.gbar').getBoundingClientRect().bottom;letGo($('#wall'));blind();$('#wall').innerHTML=resG();if(y<h)scrollBy(0,$('#wall').getBoundingClientRect().top-h);watchWall();say($('#gsum p').textContent)}
const vWall=()=>{gS=readF(here().q);const o=RUGK[GD.first.gallery]||RUGL[0];return`<section class="band top hall gh" style="--pile:${o.p.f};--fs:9vw">${pc(o)}${gnav('gWall')}<h1 tabindex="-1">${w('carpets')}</h1><p>${W[L].csub(num(RUGL.length))}</p></section>${newG()}${barG('wall')}<div id="wall">${resG()}</div>`};

/* ============================================================ one type */
const KNOT={symmetric:'<path class="yb" d="M24 40Q24 55 40 55H54M96 40Q96 55 80 55H66"/><path class="wp" d="M34 2h12v92H34zM74 2h12v92H74z"/><path class="y" d="M24 42Q24 26 40 26H80Q96 26 96 42M52 55Q56 57 56 88M68 55Q64 57 64 88"/>',asymmetric:'<path class="yb" d="M24 40Q24 55 40 55H54M60 30Q66 40 78 42 98 44 98 58"/><path class="wp" d="M34 2h12v92H34zM74 2h12v92H74z"/><path class="y" d="M24 42Q24 26 40 26H52Q59 26 62 34M52 55Q57 57 57 88M98 55V88"/>',flatweave:'<path class="wp" d="M12 2h9v92h-9zM34 2h9v92h-9zM56 2h9v92h-9zM78 2h9v92h-9zM100 2h9v92h-9z"/><path class="y" d="M4 14H28M50 14H72M94 14H116M28 26H50M72 26H94M4 38H28M50 38H72M94 38H116M28 50H50M72 50H94"/><path class="y y2" d="M4 62H28M50 62H72M94 62H116M28 74H50M72 74H94M4 86H28M50 86H72M94 86H116"/>'};
const knotS=k=>`<svg class="kn" viewBox="0 0 120 96" aria-hidden="true">${KNOT[k]}</svg>`,finI=n=>n<1000?0:n<2500?1:n<5000?2:3;
const extA=(u,n,c='u')=>/^https?:\/\//.test(u)?`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener noreferrer"><bdi>${esc(n)}</bdi>${ARR}<span class="sr"> (${w('newtab')})</span></a>`:`<bdi>${esc(n)}</bdi>`;
const motA=(m)=>{const a=GD.m[m],n=L=='fa'?a?.[0]:a?.[2]||m.replace(/-/g,' ');return!n?'':a[1]?`<a class="u" href="#/carpets?motif=${a[1]}">${esc(n)}</a>`:`<span>${esc(n)}</span>`};
const swL=(t,id='',names=1)=>`<ul class="sw" ${id?`id="${id}"`:''} role="list">${[...t.c].sort((a,b)=>a[2]-b[2]).map(c=>`<li style="--g:${[3.2,1.9,1][c[2]]??1}"><i style="--sw:${c[1]}"></i>${names?`<b>${ex(GD.c[c[0]])}</b><small>${w(['ground','main','accent'][c[2]]||'accent')}</small>`:''}</li>`).join('')}</ul>`;
function vType(t){told=new Set;const x=GD.x[t.i],own=t.rugs,kid=own.length?[]:t.kids.flatMap(k=>k.rugs),o=own[0]||null,reg=GD.t.filter(y=>y.r==t.r),i=reg.indexOf(t),pv=reg[i-1],nx=reg[i+1],par=GD.by.get(t.o),k=x.k,f=x.q;shownR=own.length?own:kid;
 const fact=(n,v)=>v?`<dt>${w(n)}</dt><dd>${v}</dd>`:'',str=(n,v,s,pic='')=>v?`<div><dt>${w(n)}</dt><dd>${v}<small>${s}</small></dd>${pic&&`<dd aria-hidden="true">${pic}</dd>`}</div>`:'',mat=j=>x.st[j]&&lx(x.st[j])&&gl(lx(x.st[j])),kinds=t.l.filter(l=>GD.ly[l]),mots=[...new Set(t.m.map(motA).filter(Boolean))];
 const kn={symmetric:['kSym','sSym'],asymmetric:['kAsym','sAsym'],both:['kBoth','sBoth'],flatweave:['kFlat','sFlat']}[k],F=W[L].fin;
 return bandG(o,t,gnav('',`<a class="u" href="#/carpets?region=${t.r}">${ex(GD.rg[t.r])}</a>`),lx(t.n),`<p>${ex(t.s)}</p>`)+`<div style="${accS(t)}">
 <div class="gd"><section class="w3"><h2>${wv(w('story'))}</h2><p class="big">${gx(x.a)}</p></section><section><dl class="fc">${fact('place',ex(t.p))}${fact('weavers',ex(x.w))}${fact('when',ex(x.p))}${fact('kind',`<a class="u" href="#/carpets?kind=${t.k}">${ex(GD.kd[t.k])}</a>`)}${fact('partOf',par&&typeA(par))}${fact('kids',t.kids.map(y=>typeA(y)).join(sep()))}${fact('also',t.a.length?`<bdi>${t.a.slice(0,8).map(esc).join('</bdi>'+sep()+'<bdi>')}</bdi>`:'')}</dl></section></div>
 <section class="ours" id="wall"><h2>${shownR.length&&own.length?W[L].oursT(num(own.length)):w('ours0')}</h2>${own.length?'':`<p>${w(kid.length?'oursKid':'oursNo')}</p>`}${sheets(shownR,kid.length)}</section>
 <div class="gd"><section class="all"><h2>${wv(w('recog'))}</h2><ol class="rec" role="list">${lx(x.r).map((s,n)=>`<li><b aria-hidden="true">${num(n+1)}</b><span>${gl(s)}</span></li>`).join('')}</ol></section>
 <section class="w2"><h2>${wv(w('layT'))}</h2><div class="lys">${kinds.map(l=>`<a href="#/carpets?layout=${l}">${lyI(l)}<span><b>${ex(GD.ly[l])}</b><small>${esc(GD.ly[l][L=='fa'?2:3])}</small></span></a>`).join('')}</div></section><section class="w2"><h2>${wv(w('motT'))}</h2><div class="mots">${mots.join('')}</div>${lx(x.b)?`<h3 style="margin-top:22px">${w('bordT')}</h3><p>${gx(x.b)}</p>`:''}</section>
 <section class="all"><h2>${wv(w('colT'))}</h2>${swL(t,'tcol')}${lx(x.d)?`<h3 style="margin-top:22px">${w('dyeT')}</h3><p class="big">${gx(x.d)}</p>`:''}</section>
 <section class="all"><h2>${wv(w('strT'))}</h2><dl class="st">${kn?str('knot',w(kn[0]),w(kn[1]),knotS(k=='both'?'symmetric':k)+(k=='both'?knotS('asymmetric'):'')):''}${str('warp',mat(0),w('sWarp'))}${str('weft',mat(1),w('sWeft'))}${str('pile',mat(2),w('sPile'))}${k=='flatweave'?'':f?str('fineK',W[L].finT(F[finI(f[2]?f[1]:f[0])],F[finI(f[1])])+sep()+W[L].knots(big3(f[0]),big3(f[1]),f[2]),w('sFine')+(f[3]?' '+w('oneP'):'')):''}${str('size',ex(x.z),'')}</dl>${lx(x.n)?`<p class="big" style="margin-top:24px">${gx(x.n)}</p>`:''}</section>
 ${x.l.length?`<section class="all"><h2>${wv(w('simT'))}</h2><ul class="sim" role="list">${x.l.map(l=>{const y=GD.by.get(l[0]);return`<li><b>${y?typeA(y):`<bdi>${esc(l[1])}</bdi>`}</b><p>${gl(L=='fa'?l[2]:l[3])}</p></li>`}).join('')}</ul></section>`:''}
 ${x.v?`<section class="all"><h2>${wv(w('within'))}</h2><p class="big">${x.v.map(p=>p[2]?extA(p[2],lx(p)):`<bdi>${esc(lx(p))}</bdi>`).join(sep())}</p></section>`:''}
 <section class="w2"><h2>${wv(w('sureT'))}</h2><p class="big">${W[L].sure[t.f]||W[L].sure[1]}</p>${x.o.length?`<h3 style="margin-top:22px">${w('srcT')}</h3><ul class="src" role="list">${x.o.map(s=>`<li>${extA(s[1],s[0])}</li>`).join('')}</ul>`:''}</section>
 ${x.i.length?`<section class="w2"><h2>${wv(w('phoT'))}</h2><p class="mu">${w('phoS')}</p><ul class="src" role="list">${x.i.map(s=>`<li>${extA(s[3],s[2])} <small>${ex(s)}</small></li>`).join('')}</ul></section>`:''}</div>
 <nav class="pn" aria-label="${ex(GD.rg[t.r])}">${pv?`<a rel="prev" href="#/carpets/${pv.i}">${CHEV(-1)}<span><small>${w('prevT')}</small><b>${ex(pv.n)}</b></span></a>`:''}${nx?`<a rel="next" href="#/carpets/${nx.i}"><span><small>${w('nextT2')}</small><b>${ex(nx.n)}</b></span>${CHEV(1)}</a>`:''}</nav></div>`}
const vNoType=()=>{const o=RUGK[GD.first.gallery]||RUGL[0];return`<section class="band top gh" style="--pile:${o.p.f};${fitH(w('noType'))}">${pc(o)}${gnav('')}<h1 tabindex="-1">${w('noType')}</h1><p>${w('noTypeS')} <a class="u" href="#/carpets">${w('gWall')}</a></p></section>`};

/* ============================================================ learning */
const lobes=(cx,cy,W1,H1,n,d)=>{let s='';for(let i=0;i<=360;i+=4){const a=i*Math.PI/180,r=1-d*Math.abs(Math.cos(a*n/2));s+=(i?'L':'M')+(cx+Math.sin(a)*W1*r).toFixed(1)+' '+(cy-Math.cos(a)*H1*r).toFixed(1)}return s+'z'};
const PLAN=(()=>{const X0=20,Y0=26,W1=300,H1=430,fl=(x,y,r,c,m)=>`<g transform="translate(${x} ${y})"><path fill="${c}" d="${lobes(0,0,r,r,6,.34)}"/><circle r="${r*.34}" fill="${m}"/></g>`,row=(n,x0,y0,x1,y1,f)=>Array.from({length:n},(_,i)=>f(x0+(x1-x0)*i/(n-1),y0+(y1-y0)*i/(n-1),i)).join(''),R='#9E1F2B',N1='#1E2F5C',I='#EFE2C6',G='#C99A3B',B='#5F8DA8',V='#4C7355';
 const F=[X0+58,Y0+58,W1-116,H1-116],[fx,fy,fw,fh]=F,ring=(i,c)=>`<rect x="${X0+i}" y="${Y0+i}" width="${W1-2*i}" height="${H1-2*i}" fill="${c}"/>`,dots=(i,c)=>row(23,X0+i,Y0+i,X0+W1-i,Y0+i,(x,y)=>`<circle cx="${x}" cy="${y}" r="2.200" fill="${c}"/>`)+row(23,X0+i,Y0+H1-i,X0+W1-i,Y0+H1-i,(x,y)=>`<circle cx="${x}" cy="${y}" r="2.200" fill="${c}"/>`)+row(33,X0+i,Y0+i,X0+i,Y0+H1-i,(x,y)=>`<circle cx="${x}" cy="${y}" r="2.200" fill="${c}"/>`)+row(33,X0+W1-i,Y0+i,X0+W1-i,Y0+H1-i,(x,y)=>`<circle cx="${x}" cy="${y}" r="2.200" fill="${c}"/>`);
 const cx=fx+fw/2,cy=fy+fh/2,b=32,bw=[...Array(7)].map((_,i)=>[X0+b+(W1-2*b)*i/6,i]),cr=(x,y,a,z)=>`<g transform="translate(${x} ${y}) scale(${a} ${z})"><path fill="${N1}" stroke="${G}" stroke-width="2.500" d="M0 0H74Q70 22 52 24 50 44 32 48 28 78 0 90z"/>${fl(20,22,11,I,R)}</g>`;
 return`<svg viewBox="0 0 340 482" role="img" aria-label="@@"><g class="pt0" data-p="fringe">${[...Array(50)].map((_,i)=>`<path stroke="${I}" stroke-width="2.200" d="M${X0+3+i*6} ${Y0-20}v20M${X0+3+i*6} ${Y0+H1}v20"/>`).join('')}</g><g class="pt0" data-p="guard">${ring(0,N1)+ring(3,G)+dots(8,N1)}</g><g class="pt0" data-p="border">${ring(14,N1)}${bw.map(([x,i])=>fl(x,Y0+b,12,i%2?B:I,R)+fl(x,Y0+H1-b,12,i%2?B:I,R)).join('')}${[1,2,3,4,5,6,7,8].map(i=>{const y=Y0+b+(H1-2*b)*i/9;return fl(X0+b,y,12,i%2?B:I,R)+fl(X0+W1-b,y,12,i%2?B:I,R)}).join('')}</g><g class="pt0" data-p="guard">${ring(48,G)+dots(53,N1)}</g><g class="pt0" data-p="field"><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="${R}"/>${[[.5,.09],[.2,.36],[.8,.36],[.12,.5],[.88,.5],[.2,.64],[.8,.64],[.5,.91]].map(([x,y],i)=>fl(fx+fw*x,fy+fh*y,8,i%2?G:B,I)).join('')}</g><g class="pt0" data-p="corner">${cr(fx,fy,1,1)+cr(fx+fw,fy,-1,1)+cr(fx,fy+fh,1,-1)+cr(fx+fw,fy+fh,-1,-1)}</g><g class="pt0" data-p="medal"><path fill="${N1}" stroke="${G}" stroke-width="2.500" d="M${cx} ${cy-104}l11 15-11 20-11-20zM${cx} ${cy+104}l11-15-11-20-11 20z"/><path fill="${N1}" stroke="${G}" stroke-width="3" d="${lobes(cx,cy,60,80,8,.14)}"/><path fill="${I}" d="${lobes(cx,cy,42,56,8,.14)}"/><path fill="${V}" d="${lobes(cx,cy,26,35,8,.2)}"/>${fl(cx,cy,13,I,R)}</g></svg>`})();
const SEA=[[[47.5,43.2],[47.5,42.9],[48.3,42],[49.2,41],[49.7,40.6],[50.4,40.4],[49.6,40.2],[49.4,39.3],[48.87,38.75],[48.87,38.4],[49.46,37.47],[49.95,37.42],[50.65,36.92],[51.4,36.66],[52.65,36.71],[53.9,36.9],[53.85,37.45],[53.8,38.5],[53.1,39.3],[53,39.95],[52.9,41.1],[52.5,41.6],[52.4,42.2],[51.7,43.2]],[[47.9,29.9],[48.6,29.95],[49,30.35],[49.6,30.15],[50.15,30.05],[50.5,29.6],[50.65,29.15],[50.83,28.95],[51.1,28.4],[51.3,27.95],[52,27.8],[52.6,27.4],[53.4,26.8],[54.7,26.5],[55.6,26.9],[56.5,27.1],[56.3,26.3],[56,25.8],[51.6,25],[51.2,26.1],[50.2,26.4],[49.3,27.4],[48.6,28.1],[48.35,28.8],[48,29.4]],[[45.15,38.15],[45.5,38.2],[45.75,37.7],[45.7,37.25],[45.4,37.15],[45.25,37.5]]];
const boxOf=(a,m,min)=>{let[s,n,e,x]=[1/0,-1/0,1/0,-1/0];for(const[la,lo]of a){s=Math.min(s,la);n=Math.max(n,la);e=Math.min(e,lo);x=Math.max(x,lo)}const k=Math.cos((s+n)/2*Math.PI/180);let h=Math.max(min,n-s+2*m),v=Math.max(min*1.5/k,x-e+2*m/k);const cy=(s+n)/2,cx=(e+x)/2;if(v*k<h*1.35)v=h*1.35/k;if(v*k>h*2)h=v*k/2;return{s:cy-h/2,n:cy+h/2,w:cx-v/2,e:cx+v/2,r:v*k/h}};
const onMap=(b,la,lo)=>[(lo-b.w)/(b.e-b.w)*100,(b.n-la)/(b.n-b.s)*100],mapG=(b,inner)=>{const H=1000/b.r,P=(lo,la)=>{const[x,y]=onMap(b,la,lo);return(x*10).toFixed(1)+' '+(y*H/100).toFixed(1)},st=b.n-b.s>9?5:b.n-b.s>4?2:1,g=[];for(let i=Math.ceil(b.w/st)*st;i<b.e;i+=st)g.push(`M${P(i,b.n)}L${P(i,b.s)}`);for(let i=Math.ceil(b.s/st)*st;i<b.n;i+=st)g.push(`M${P(b.w,i)}L${P(b.e,i)}`);
 const nm1=(k,la,lo)=>{const[x,y]=onMap(b,la,lo);return x>8&&x<92&&y>5&&y<95?`<em lang="${L}" style="left:${x}%;top:${y}%">${w(k)}</em>`:''};return`<div class="map" style="aspect-ratio:${b.r.toFixed(3)}"><svg viewBox="0 0 1000 ${H.toFixed(0)}" preserveAspectRatio="none" aria-hidden="true"><path class="grt" d="${g.join('')}"/>${SEA.map(p=>`<path class="sea" d="M${p.map(q=>P(...q)).join('L')}z"/>`).join('')}</svg>${nm1('caspian',40.6,51.2)}${nm1('gulf',27.6,50.9)}${inner}</div>`};
const RC=['madder','lapis','walnut','teal','rose','leaf','plum','brick','indigo','sea'],regC=r=>`var(--${RC[Object.keys(GD.rg).indexOf(r)%RC.length]})`,INMAP=t=>t.g&&t.g[0]>26&&t.g[0]<43&&t.g[1]>43&&t.g[1]<70;
const regs=()=>Object.keys(GD.rg),ofR=r=>GD.t.filter(t=>t.r==r);
function vLearn(){told=new Set;const P=GD.t.filter(t=>INMAP(t)&&t.r!='historic'&&t.r!='many'),b=boxOf(P.map(t=>t.g),1.2,10),mid=r=>{const a=P.filter(t=>t.r==r).map(t=>t.g),m=i=>{const s=a.map(x=>x[i]).sort((x,y)=>x-y);return s[s.length>>1]};return a.length?onMap(b,m(0),m(1)):null},o=RUGK[GD.first.learn]||RUGL[0],W1=W[L];
 return bandG(o,null,gnav('gLearn'),w('learnT'),`<p>${w('learnS')}</p>`)+`<div class="gd"><section class="all"><h2>${w('planT')}</h2><p class="mu">${w('planS')}</p><div class="plan">${PLAN.replace('@@',w('planT'))}<ul role="list">${W1.parts.map(([k,n,s])=>`<li><button data-part="${k}" aria-pressed="false"><b>${n}</b>${s}</button></li>`).join('')}</ul></div></section>
 <section class="all"><h2>${w('knotT')}</h2><p class="big">${w('knotS')}</p></section>${W1.k3.map(([k,n,s])=>`<section>${knotS(k)}<h3>${n}</h3><p>${gl(s)}</p></section>`).join('')}<section class="all"><dl class="st">${W1.wool.map(([n,s])=>`<div><dt><b style="color:var(--fg);font-size:18px">${n}</b></dt><dd style="font-weight:400;font-size:16px">${gl(s)}</dd></div>`).join('')}</dl></section>
 <section class="all"><h2>${w('laysT')}</h2><p class="mu" style="margin-bottom:22px">${w('laysS')}</p><div class="lys many">${Object.entries(GD.ly).map(([k,a])=>`<a href="#/carpets?layout=${k}">${lyI(k)}<span><b>${ex(a)}</b><small>${esc(a[L=='fa'?2:3])}</small></span></a>`).join('')}</div></section>
 <section class="all"><h2>${w('mapT')}</h2><p class="mu" style="margin-bottom:18px">${w('mapS')}</p>${mapG(b,P.map(t=>{const[x,y]=onMap(b,...t.g);return`<i class="dot" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;--c:${regC(t.r)}"></i>`}).join('')+regs().map((r,i)=>{const m=mid(r);return m?`<a class="rl" lang="${L}" dir="${root.dir}" href="#/carpets/learn/${r}" style="left:${m[0].toFixed(2)}%;top:${m[1].toFixed(2)}%" data-x="${m[0].toFixed(2)}" data-y="${m[1].toFixed(2)}" aria-label="${ex(GD.rg[r])}"><b aria-hidden="true">${num(i+1)}</b><span>${ex(GD.rg[r])}</span></a>`:''}).join(''))}<nav class="chs" aria-label="${w('region')}">${regs().map((r,i)=>`<a href="#/carpets/learn/${r}" style="--c:${regC(r)}"><b aria-hidden="true">${num(i+1)}</b><span>${ex(GD.rg[r])}</span><small>${W1.ntypes(num(ofR(r).length))}</small></a>`).join('')}</nav></section></div>`}
let spots=[];
function vRegion(r){told=new Set;const a=ofR(r),has=a.find(t=>t.rugs.length),g=GD.rg[r],P=r=='many'?[]:a.filter(INMAP),K=regs(),i=K.indexOf(r),pv=K[i-1],nx=K[i+1];spots=[];let map='';
 if(P.length){const b=boxOf(P.map(t=>t.g),.45,3.2),near=(b.n-b.s)/32;for(const t of P){const s=spots.find(s=>Math.hypot(s.g[0]-t.g[0],(s.g[1]-t.g[1])*.84)<near);s?s.t.push(t):spots.push({g:t.g,t:[t]})}
  map=`<section class="w2"><h2>${wv(w('mapR'))}</h2>${mapG(b,spots.map((s,n)=>{const[x,y]=onMap(b,...s.g),one=s.t.length==1,l=one?lx(s.t[0].n):shortP(s.t[0]),at=`class="pt" lang="${L}" style="left:${x.toFixed(2)}%;top:${y.toFixed(2)}%;--z:${Math.min(24,9+s.t.length*2.4).toFixed(0)}px"`;return one?`<a ${at} href="#/carpets/${s.t[0].i}"><i></i><span dir="auto">${esc(l)}</span></a>`:`<button ${at} data-spot="${n}" aria-haspopup="dialog"><i></i><span dir="auto">${esc(l)} ${num(s.t.length)}</span></button>`}).join(''))}<p class="mu" style="margin-top:10px">${w('mapRS')}${a.length>P.length?' '+W[L].mapNo(num(a.length-P.length)):''}</p></section>`}
 return bandG(has?.rugs[0],a[0],gnav('gLearn'),lx(g),'')+`<div class="gd" style="${accS(has||a[0])}"><section class="${map?'w2':'w3'}"><p class="big" style="font-size:20px">${gl(g[L=='fa'?2:3])}</p><p style="margin-top:18px"><a class="btn" href="#/carpets?region=${r}">${w('seeR')}</a></p></section>${map}
 <section class="all"><h2>${wv(W[L].typesR(num(a.length)))}</h2><div class="tys" style="margin-top:14px">${a.map(t=>`<a href="#/carpets/${t.i}">${swL(t,'',0)}<b>${ex(t.n)}</b><small>${[t.p&&r!='many'?esc(shortP(t)):'',lx(GD.kd[t.k])].filter(Boolean).join(' · ')}</small></a>`).join('')}</div></section></div>
 <nav class="pn" aria-label="${w('region')}">${pv?`<a rel="prev" href="#/carpets/learn/${pv}">${CHEV(-1)}<span><small>${w('prevR')}</small><b>${ex(GD.rg[pv])}</b></span></a>`:''}${nx?`<a rel="next" href="#/carpets/learn/${nx}"><span><small>${w('nextR')}</small><b>${ex(GD.rg[nx])}</b></span>${CHEV(1)}</a>`:''}</nav>`}
// names on a map: beside the dot where there is room, else only when the dot is touched
function namesOn(){const m=$('.map');if(!m)return;const R=m.getBoundingClientRect(),hit=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1],pts=[...m.querySelectorAll('.pt')],put=[...m.querySelectorAll('em')].map(e=>{const r=e.getBoundingClientRect();return[r.left-R.left,r.top-R.top,r.right-R.left,r.bottom-R.top]}),c=pts.map(e=>{const r=e.getBoundingClientRect(),x=r.left-R.left+14,y=r.top-R.top+14,z=parseInt(e.style.getPropertyValue('--z'))/2+1;return[x,y,[x-z,y-z,x+z,y+z]]});
 pts.map((e,i)=>[e,i]).sort((a,b)=>parseInt(b[0].style.getPropertyValue('--z'))-parseInt(a[0].style.getPropertyValue('--z'))).forEach(([e,i])=>{const[x,y]=c[i],l=e.querySelector('span').offsetWidth;let s='x';for(const[k,b]of[['r',[x+10,y-10,x+10+l,y+10]],['l',[x-10-l,y-10,x-10,y+10]],['b',[x-l/2,y+10,x+l/2,y+30]],['t',[x-l/2,y-30,x+l/2,y-10]]])if(b[0]>2&&b[2]<R.width-2&&b[1]>2&&b[3]<R.height-2&&!put.some(p=>hit(p,b))&&!c.some((q,j)=>j!=i&&hit(q[2],b))){s=k;put.push(b);break}e.dataset.side=s});
 // region names move apart until none covers another
 const L1=[...m.querySelectorAll('.rl')];if(!L1.length)return;const q=L1.map(e=>({e,x:+e.dataset.x*R.width/100,y:+e.dataset.y*R.height/100,w:e.offsetWidth/2+3,h:e.offsetHeight/2+1}));for(let n=0;n<160;n++){let mv=0;for(let i=0;i<q.length;i++)for(let j=0;j<i;j++){const a=q[i],b=q[j],dx=a.w+b.w-Math.abs(a.x-b.x),dy=a.h+b.h-Math.abs(a.y-b.y);if(dx>0&&dy>0){mv=1;if(dy<dx){const s=a.y<b.y?-1:1;a.y+=s*dy/2;b.y-=s*dy/2}else{const s=a.x<b.x?-1:1;a.x+=s*dx/2;b.x-=s*dx/2}}}for(const a of q){a.x=clamp(a.x,a.w,R.width-a.w);a.y=clamp(a.y,a.h,R.height-a.h)}if(!mv)break}for(const a of q){a.e.style.left=a.x+'px';a.e.style.top=a.y+'px'}}
const wordF=x=>x[7]?`<a class="u" href="#/carpets?${esc(x[7].startsWith('q=')?'q='+encodeURIComponent(x[7].slice(2)):x[7])}">${w('seeW')}</a>`:'';
const vWords=()=>{const o=RUGK[GD.first.words]||RUGL[RUGL.length>>1];return bandG(o,null,gnav('gWords'),w('wordsT'),`<p>${w('wordsS')}</p>`)+`<div class="gd"><dl class="gls all">${GD.w.map(x=>`<div data-word="${x[0]}"><dt tabindex="-1">${esc(L=='fa'?x[1]:x[2])}<small lang="${L=='fa'?'en':'fa'}"><bdi>${esc(L=='fa'?x[2]:x[1])}</bdi></small></dt><dd>${esc(L=='fa'?x[3]:x[4])} ${wordF(x)}</dd></div>`).join('')}</dl></div>`};

/* ============================================================ which of them, and the frame round it */
/* --- a small note beside the word or the dot */
document.body.insertAdjacentHTML('beforeend','<div id="gpop" popover role="dialog" tabindex="-1"></div>');const gpop=$('#gpop');
function note(el,label,h){gpop.setAttribute('aria-label',label);gpop.innerHTML=h;gpop.showPopover();const r=el.getBoundingClientRect(),W1=gpop.offsetWidth,H1=gpop.offsetHeight,x=clamp(L=='fa'?r.right-W1:r.left,16,Math.max(16,innerWidth-W1-16)),y=r.bottom+10+H1<innerHeight?r.bottom+10:Math.max(12,r.top-H1-10);gpop.style.left=x+'px';gpop.style.top=y+'px';gpop.focus({preventScroll:true})}
const hideNote=()=>{try{gpop.hidePopover()}catch{}};gpop.addEventListener('click',e=>{if(e.target.closest('a'))hideNote()});addEventListener('scroll',e=>{if(e.target==document&&gpop.matches(':popover-open')&&Math.abs(scrollY-(gpop._y??=scrollY))>60)hideNote()},{passive:true});gpop.addEventListener('toggle',()=>gpop._y=scrollY);
const vWait=(t,bad)=>bandG(t.rugs[0]||null,t,gnav('',`<a class="u" href="#/carpets?region=${t.r}">${ex(GD.rg[t.r])}</a>`),lx(t.n),`<p>${ex(t.s)}</p>`)+`<p class="gwait" role="status">${bad?`${w('tFail')} <button class="btn" data-again>${w('again')}</button>`:w('tLoad')}</p>`;
function view(){const{b,c}=here();if(!b)return vWall();if(b=='learn')return c&&Object.hasOwn(GD.rg,c)?vRegion(c):vLearn();if(b=='words')return vWords();const t=GD.by.get(b);if(!t)return vNoType();if(GD.x)return vType(t);
 const again=ok=>{if(here().b!=b)return;const f=document.activeElement?.tagName=='H1';if(ok)render(1);else $('.gwait').outerHTML=vWait(t,1).slice(vWait(t,1).lastIndexOf('<p class="gwait"'));if(f)$('#main h1').focus({preventScroll:true})};texts().then(()=>again(1),()=>again(0));return vWait(t)}
const titleOf=()=>{const{b,c}=here();return!b?'':b=='learn'?c&&GD.rg[c]?lx(GD.rg[c]):w('learnT'):b=='words'?w('wordsT'):GD.by.has(b)?lx(GD.by.get(b).n):w('noType')};
function chrome(){root.lang=L;root.dir=L=='fa'?'rtl':'ltr';root.dataset.theme=dark?'dark':'light';$('#skip').textContent=w('skip');
 const{b}=here(),mac=/Mac/.test(navigator.platform),th=w(dark?'light':'dark'),out=`<a href="${CODE}" target="_blank" rel="noopener">${w('repo')}</a>`,ways=[['','gWall',!b],['/learn','gLearn',b=='learn'],['/words','gWords',b=='words']];
 $('#head').innerHTML=`<a class="brand" href="#/">${w('brand')}</a><nav aria-label="${w('brand')}">${ways.map(([h,k,on])=>`<a href="#/carpets${h}" ${on?'aria-current="page"':''}>${w(k)}</a>`).join('')}${out}</nav><div class="label"><button class="find" id="find" aria-haspopup="dialog" aria-label="${w('find')}">${LENS}<span>${w('find')}</span><kbd>${mac?'⌘ K':'Ctrl K'}</kbd></button><button class="tb" id="lang" lang="${L=='fa'?'en':'fa'}" aria-label="${w('otherL')}" title="${w('otherL')}">${w('other')}</button><button class="tb" id="theme" aria-label="${th}" title="${th}">${HALF}</button></div>`;
 $('#foot').innerHTML=`${w('foot')}${GD.woven?w('woven'):''} <a class="u" href="${CODE}/issues" target="_blank" rel="noopener">${w('tell')}</a><nav class="ft" aria-label="${w('gNav')}">${ways.map(([h,k])=>`<a class="u" href="#/carpets${h}">${w(k)}</a>`).join('')}${out.replace('<a','<a class="u"')}</nav>`}
let bandH=0,drawn=false,gAt='',gY=['',0];const over=()=>$('#head').classList.toggle('solid',scrollY>bandH-70);
function render(keep){letGo($('#main'));blind();shownR=[];chrome();const m=$('#main'),t=titleOf();m.innerHTML=view();document.title=(t?t+(L=='fa'?'، ':' – '):'')+w('brand');
 bandH=m.firstElementChild.offsetHeight;document.fonts?.ready.then(()=>{const b=$('#main').firstElementChild;if(b&&b.offsetHeight!=bandH){bandH=b.offsetHeight;hang();over()}});if(!keep){scrollTo(0,0);if(drawn){const f=m.querySelector('h1');f.focus({preventScroll:true})}}drawn=true;
 over();hang();if(big.open){big._go=1;big.close()}watchWall();hideNote();namesOn();
 // back in the gallery one stands where one left it; a word asked for comes to the middle
 const h=here(),was=gAt;gAt=location.hash;if(!keep&&!h.b&&was!=gAt&&gY[0]==gAt&&gY[1]>200)scrollTo(0,gY[1]);
 if(h.b=='words'&&h.c){const e=document.querySelector(`[data-word="${CSS.escape(h.c)}"]`);if(e){e.classList.add('on');if(was!=gAt){e.scrollIntoView({block:'center'});e.firstElementChild.focus({preventScroll:true})}}}}
addEventListener('scroll',()=>{over();if(!here().b&&gAt==location.hash)gY=[gAt,scrollY]},{passive:true});
addEventListener('hashchange',()=>render());
let rs,vw=innerWidth,sz=innerWidth+'x'+innerHeight;addEventListener('resize',()=>{if(sz==innerWidth+'x'+innerHeight)return;sz=innerWidth+'x'+innerHeight;clearTimeout(rs);rs=setTimeout(()=>{if(big.open)showRug();if(innerWidth==vw)return;const cross=(vw<=760)!=(innerWidth<=760);vw=innerWidth;if(cross&&!big.open)return render(1);bandH=$('#main').firstElementChild.offsetHeight;hang();over();namesOn();letGo($('#wall'));letGo($('#newest'));blind();watchWall()},260)});

/* ============================================================ search: every carpet, by name, type, town, tribe, motif and other names */
const dlg=$('#dlg');let hits=[],sel=0,leaving=false;const leave=h=>{leaving=true;dlg.close();location.hash==h?render():location.hash=h};
// a further dye with a name of its own stands for itself
const IDX=[...new Map(RUGL.map(o=>[o.own?o.k:o.id,o]).reverse()).values()].reverse().map(o=>({o,t:o.t})).concat(GD.t.filter(t=>!t.rugs.length).map(t=>({o:null,t}))).map(({o,t})=>({o,t,n:keyW(o?o.n:t.n),names:(o?o.n:t.n).map(gn),
 a:keyW([...(t?[...t.n,...t.a]:[])]),p:keyW([...(o?o.from:[]),...(t?[...(t.p||[]),...GD.rg[t.r].slice(0,2),...GD.kd[t.k],...t.m.flatMap(m=>[GD.m[m]?.[0]||'',m,GD.m[m]?.[2]||'',...(GD.mg[GD.m[m]?.[1]]||[])]),...t.l.flatMap(l=>GD.ly[l]?.slice(0,2)||[])]:[])]),
 v:keyW(t?.v||[]),
 c:keyW(o?RUGL.filter(x=>x.id==o.id&&(o.own?x==o:!x.own)).flatMap(x=>[...x.tone,...FAM[x.fam].slice(0,2)]):[]),s:keyW(t?t.s:[])}));
function search(q){const k=gn(q).split(' ').filter(Boolean);if(!k.length)return Object.keys(GD.rg).map(r=>IDX.find(x=>x.o&&x.t?.r==r)).filter(Boolean);
 const one=gn(q).replace(/ /g,''),rate=(o,x)=>{const all=f=>f.includes(' '+x+' '),part=f=>f.includes(' '+x);return o.names.includes(x)?13:all(o.n)?11:all(o.a)?10:o.n.startsWith(' '+x)?9:part(o.n)?7:part(o.a)?6:all(o.p)||all(o.v)?5:o.n.includes(x)||part(o.p)||part(o.v)?4:part(o.c)?3:o.a.includes(x)||o.p.includes(x)||o.v.includes(x)?2:part(o.s)?1:0};
 return IDX.map(o=>{let s=0;for(const x of k){const v=rate(o,x);if(!v){s=0;break}s+=v}if(!s&&k.length>1)s=rate(o,one);return s&&{o,s:s-(o.o?0:2)}}).filter(Boolean).sort((a,b)=>b.s-a.s).map(x=>x.o)}
const sq=({o,t})=>{const g=o?o.p.g:t.c[0][1],a=o?o.p.a||o.p.f:(t.c[1]||t.c[0])[1],b=o?o.p.f:(t.c[2]||t.c[0])[1];return`<svg class="sq" viewBox="0 0 34 34" aria-hidden="true"><path fill="${b}" d="M0 0h34v34H0z"/><path fill="${a}" d="M3 3h28v28H3z"/><path fill="${g}" d="M4.500 4.500h25v25h-25z"/><path fill="${a}" d="m17 9 7 8-7 8-7-8z"/><path fill="${b}" d="m17 13 3.500 4-3.500 4-3.500-4z"/></svg>`};
function openS(){if(dlg.open)return;
 dlg.setAttribute('aria-label',w('find'));dlg.innerHTML=`<div class="q">${LENS}<input id="q" type="text" role="combobox" aria-expanded="true" aria-controls="list" aria-autocomplete="list" autocomplete="off" spellcheck="false" aria-label="${w('find')}" aria-describedby="keys" placeholder="${w('find')}"><button class="tb" id="x">${w('close')}</button></div><div id="res"></div><p class="keys" id="keys">${w('keys')}</p><div id="cloth" aria-hidden="true"></div>`;
 dlg.showModal();$('#q').oninput=results;$('#x').onclick=()=>dlg.close();results();$('#q').focus()}
// the village, clan or workshop inside a type that answers to what was asked, when the names of the type do not
const partOf=({t,o},q)=>{if(!t?.v||!q)return'';const k=gn(q).split(' '),has=s=>k.every(x=>(' '+gn(s)).includes(' '+x));return[...t.n,...t.a,...(o?o.n:[])].some(has)?'':t.v.find(has)||''};
function results(){const q=$('#q').value.trim(),a=search(q);hits=a.slice(0,80);sel=0;
 $('#res').innerHTML=`<p class="cap" role="status">${q?a.length?W[L].found(num(a.length)):w('none'):w('some')}</p><div role="listbox" id="list" aria-label="${w('gWall')}">${hits.map((x,i)=>{const{o,t}=x,n=o?rn(o):lx(t.n),tn=t?lx(t.n):'',pt=partOf(x,q),[l,d]=t?accT(t):accent(o);
  return`<div class="hit" role="option" id="o${i}" style="--cc:${dark?d:l}">${sq(x)}<div><a class="to" tabindex="-1" href="${t?'#/carpets/'+t.i:'#/'}"><b><bdi>${esc(n)}</bdi></b></a><p>${t?ex(t.s):w('untypedS')}</p><div class="si"><span>${[pt&&`<bdi>${esc(pt)}</bdi>`,tn!=n&&esc(tn),t&&t.p&&t.r!='many'?esc(shortP(t)):o&&esc(cityW(o)),!o&&w('noRug')].filter(Boolean).join(' · ')}</span></div></div>${o?`<button class="act pg" tabindex="-1" data-big="${i}"><span>${w('large')}</span><kbd aria-hidden="true">⇧ ↵</kbd></button>`:''}</div>`}).join('')}</div>`;$('#res').scrollTop=0;pick()}
const strips=new Map();let sw;
function pick(){document.querySelectorAll('.hit').forEach((a,i)=>{a.setAttribute('aria-selected',i==sel);if(i==sel&&sel)a.scrollIntoView({block:'nearest'})});hits.length?$('#q').setAttribute('aria-activedescendant','o'+sel):$('#q').removeAttribute('aria-activedescendant');
 const x=hits[sel],o=x?.o,box=$('#cloth'),k=o?o.k:x?'t:'+x.t.i:'',f=o?o.p.f:x?deep((x.t.c.find(c=>c[2]==0)||x.t.c[0])[1]):'';if(f){dlg.style.setProperty('--pile',f);dlg.style.setProperty('--dye',f)}if(!box.offsetWidth||box.dataset.k==k)return;box.dataset.k=k;
 const name=x?`<span>${esc(o?rn(o):lx(x.t.n))}</span>`:'',show=()=>{if($('#cloth')?.dataset.k!=k)return;const c=strips.get(k);$('#cloth').innerHTML=name;if(c)$('#cloth').prepend(c)};
 clearTimeout(sw);if(!o){box.innerHTML=(x?`<div class="strp">${strips2(x.t)}</div>`:'')+name;return}if(strips.has(k))return show();
 sw=setTimeout(async()=>{const b=await HANDS[1]({...jobOf(o),w:300,h:760,s:2,d:D2(),o:{cx:75,cy:165,W:150,L:60,seed:5,e:-1}},0,()=>$('#cloth')?.dataset.k==k);if(b){strips.set(k,onCanvas(b));if(strips.size>24)strips.delete(strips.keys().next().value);show()}else if($('#cloth')?.dataset.k==k)$('#cloth').innerHTML=first(o,1)+name},120)}
const largeOf=x=>{leaving=true;dlg.close();openRug(x.o.k,RUGL.filter(o=>x.t?o.t==x.t:!o.t))},pageOf=x=>x.t?leave('#/carpets/'+x.t.i):largeOf(x);
dlg.addEventListener('keydown',e=>{if(e.isComposing||!hits.length)return;const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();sel=mod(sel+d,hits.length);pick()}else if(e.key=='Enter'&&e.target.id=='q'){e.preventDefault();const x=hits[sel];e.shiftKey&&x.o?largeOf(x):pageOf(x)}});
dlg.addEventListener('click',e=>{if(e.target==dlg)return dlg.close();const b=e.target.closest('[data-big]'),a=e.target.closest('#res a');if(b)largeOf(hits[+b.dataset.big]);else if(a&&!e.metaKey&&!e.ctrlKey){e.preventDefault();pageOf(hits[+a.closest('.hit').id.slice(1)])}});
dlg.addEventListener('close',()=>{if(!leaving)$('#find')?.focus({preventScroll:true});leaving=false});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.code=='KeyK'){e.preventDefault();if(big.open)return;dlg.open?dlg.close():openS()}});

/* ============================================================ what a press does */
document.addEventListener('click',e=>{const q=s=>e.target.closest?.(s);let b;if(big.open||dlg.open)return;
 if(!q('.gbar'))closeP();
 if(b=q(WALL+' [data-rug]'))openRug(b.dataset.rug,b.closest('.newest')?newR:shownR);
 else if(q('[data-whole]'))setWhole();else if(b=q('[data-fc]'))openP(b);else if(b=q('[data-op]')){const p=b.closest('.gp'),m=barOf(b).dataset.bar,k=p.dataset.k,S=BARS[m].S;setF(m,k,S[k]==b.dataset.op?'':b.dataset.op,k)}
 else if(b=q('[data-drop]')){setF('wall',b.dataset.drop,'',FK.includes(b.dataset.drop)?b.dataset.drop:'q')}
 else if((b=q('.term'))&&!e.metaKey&&!e.ctrlKey){e.preventDefault();const x=GD.w.find(x=>x[0]==b.dataset.w);note(b,L=='fa'?x[1]:x[2],`<b>${esc(L=='fa'?x[1]:x[2])}</b><p>${esc(L=='fa'?x[3]:x[4])}</p>${wordF(x)}<a class="u" href="#/carpets/words/${x[0]}">${w('allW2')}</a>`)}
 else if(b=q('[data-spot]')){const s=spots[+b.dataset.spot];note(b,shortP(s.t[0]),`<b>${esc(shortP(s.t[0]))}</b>${s.t.map(t=>typeA(t)).join(' ')}`)}
 else if(b=q('[data-part]')){const on=b.getAttribute('aria-pressed')!='true',p=b.closest('.plan');p.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',on&&x==b));p.classList.toggle('sel',on);p.querySelectorAll('.pt0').forEach(x=>x.classList.toggle('on',on&&x.dataset.p==b.dataset.part))}
 else if(q('[data-again]'))render(1)
 else if(q('#find'))openS();
 else if(q('#lang')){L=L=='fa'?'en':'fa';mem.set('lang',L);render(1);$('#lang').focus()}
 else if(q('#theme')){dark=!dark;mem.set('dark',dark);chrome();over();$('#theme').focus()}
 else if(q('#skip')){e.preventDefault();$('#main').focus()}
 else if((b=q('a[href^="#/"]'))&&b.getAttribute('href')==location.hash){e.preventDefault();render()}});
let tq;document.addEventListener('input',e=>{const i=e.target.closest?.('.gq input');if(!i)return;const m=barOf(i).dataset.bar;clearTimeout(tq);tq=setTimeout(()=>{if(i.isConnected){BARS[m].S.q=i.value.trim().slice(0,80);closeP();BARS[m].go('q')}},220)});
addEventListener('keydown',e=>{if(dlg.open||big.open||e.isComposing)return;const p=$('.gp:not([hidden])');if(e.key=='Escape'&&p){e.preventDefault();closeP(1);return}
 if(e.key=='Escape'&&e.target.matches?.('.gq input')&&e.target.value){e.preventDefault();setF(barOf(e.target).dataset.bar,'q','','q');return}
 // arrows walk through the choices of an open list
 if(p&&/^Arrow/.test(e.key)&&barOf(e.target)&&!e.target.matches('input')){const a=[...p.querySelectorAll('button:not([disabled])')],i=a.indexOf(document.activeElement),f=e.key=='ArrowDown'||e.key==(L=='fa'?'ArrowLeft':'ArrowRight')?1:-1;e.preventDefault();a[i<0?0:mod(i+f,a.length)].focus()}});
render();
})();
