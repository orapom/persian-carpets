/* designs of the school: flatweaves
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, ceil, cell, cnv, cos, ctx, dia, finer, floor, hypot, ink, max, min, pick, rng, round, sin,
  spr, tone, turn, whole,
} from '../loom.js';

const designs = {};
{
/* ten flatweaves of Lorestan, Gilan, Khorasan, Fars, the Bakhtiari, Hakkari and Kerman, drawn stitch by stitch on a counted grid */
{
const md=(a,n)=>((a%n)+n)%n,num=h=>{const n=parseInt(h.slice(1),16);return(255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0};
/* a sprite is an array of rows of dye letters; mir: left half with its axis column; qua: a quarter with both axes */
const spr=s=>s.trim().split(/\s+/),mir=s=>spr(s).map(r=>r+[...r].slice(0,-1).reverse().join('')),qua=s=>{const a=mir(s);return a.concat(a.slice(0,-1).reverse())};
/* vector shapes taken down to stitches: layers of [letter, painter] */
const vec=(W,H,L)=>{const O=Array.from({length:H},()=>Array(W).fill('.')),c=cnv(W,H),g=ctx(c);for(const[k,f]of L){g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.translate(W/2,H/2);g.fillStyle=g.strokeStyle='#000';f(g);const d=g.getImageData(0,0,W,H).data;for(let i=0;i<W*H;i++)if(d[i*4+3]>120)O[i/W|0][i%W]=k}return O};
/* the loom: a buffer of cells centred on cx,cy; X,Y are counted from that centre. turn: the carpet lies on its side */
const loom=(g,w,h,p,o,u=2,turn=0)=>{if(h<w)o={...o,cy:h/2}; /* a lying carpet keeps its own middle; only along its length it follows the centre */
 const U=whole(u),k1=K/finer,l=ceil(o.cx/U),t=ceil(o.cy/U),NX=l+1+ceil((w-o.cx)/U),NY=t+1+ceil((h-o.cy)/U),buf=new Uint32Array(NX*NY),
  N=turn?NY:NX,M=turn?NX:NY,ox=turn?t:l,oy=turn?l:t,C={};
 for(const k of['k','f','g','t','u','d','a','b','c','s','t2','i']){const z=k=='t2'?'w':k;C[z]=num(p[k]);C[z+'1']=num(T(p[k],.055));C[z+'0']=C[z.toUpperCase()]=num(T(p[k],-.055))}
 const B={C,N,M,ox,oy,whole:!!o.full&&h/w>.5&&h/w<.9,R:[0,0,N-1,M-1],U};
 const at=turn?(x,y)=>x*NX+y:(x,y)=>y*NX+x;
 B.get=(X,Y)=>buf[at(X+ox,Y+oy)];
 B.set=(X,Y,c)=>{const x=X+ox,y=Y+oy,R=B.R;if(c&&x>=R[0]&&y>=R[1]&&x<=R[2]&&y<=R[3])buf[at(x,y)]=c};
 B.fn=f=>{const[a,b,c,d]=B.R;for(let y=b;y<=d;y++)for(let x=a;x<=c;x++){const v=f(x-ox,y-oy);if(v)buf[at(x,y)]=v}};
 B.fill=c=>B.fn(()=>c);
 B.box=(X0,Y0,X1,Y1,c)=>{for(let y=Y0;y<=Y1;y++)for(let x=X0;x<=X1;x++)B.set(x,y,typeof c=='function'?c(x-X0,y-Y0):c)};
 /* sides of the field, from the centre */
 B.side=()=>({l:B.R[0]-ox,t:B.R[1]-oy,r:B.R[2]-ox,b:B.R[3]-oy,w:B.R[2]-B.R[0]+1,h:B.R[3]-B.R[1]+1});
 /* a sprite at X,Y; left out when it would be cut, unless z.cut */
 B.sp=(S,X,Y,pal={},z={})=>{const m=z.z||1,H=S.length*m,W=S[0].length*m,x0=X-(W>>1),y0=Y-(H>>1),R=B.R,e=z.out?1:0;if(!z.cut&&(x0+ox-e<R[0]||y0+oy-e<R[1]||x0+W+ox-1+e>R[2]||y0+H+oy-1+e>R[3]))return 0;
  const q=(x,y)=>{let i=x/m|0,j=y/m|0;if(z.fx)i=S[0].length-1-i;if(z.fy)j=S.length-1-j;return S[j]&&S[j][i]};
  if(z.out)for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=q(x,y);if(c&&c!='.')for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])B.set(x0+x+a,y0+y+b,C[z.out])}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=q(x,y);if(c&&c!='.')B.set(x0+x,y0+y,C[pal[c]||c])}return 1};
 /* a border band: H deep, repeat per; tile(phase, depth from outside, index from the nearest end). corner(x,y), or 1 for one whole figure in each corner, or mitred: then two figures may grow together there. sides: 1 top and bottom, 2 flanks, 3 all */
 B.band=(H,per,tile,cor,sides=3,odd)=>{if(cor===1)cor=(x,y)=>tile(floor((per-H)/2)+x,y,0,1,99);const[a,b,c,d]=B.R,run=(L,horiz)=>{const both=sides==3,cut=both&&cor?H:0,len=L-2*cut;let n=max(1,round(len/per));if(odd&&n%2==0)n++;const k=n*per/len;
   for(let s=0;s<L;s++)for(let e=0;e<H;e++){if(both&&!cor&&(s<e||s>L-1-e))continue;let v;const s1=s-cut;if(cut&&(s1<0||s1>=len)){if(!horiz)continue;v=cor(min(s,L-1-s),e)}else{const q=floor((s1+.5)*k),i=q/per|0;v=tile(q-i*per,e,min(i,n-1-i),n,min(s1,len-1-s1))}
    if(!v)continue;if(horiz){buf[at(a+s,b+e)]=v;buf[at(a+s,d-e)]=v}else{buf[at(a+e,b+s)]=v;buf[at(c-e,b+s)]=v}}};
  if(sides&2)run(d-b+1,0);if(sides&1)run(c-a+1,1);B.R=[a+(sides&2?H:0),b+(sides&1?H:0),c-(sides&2?H:0),d-(sides&1?H:0)]};
 B.line=(n,c,sides=3)=>B.band(n,1,()=>c,0,sides);
 /* a border of upright figures: draw(X,Y,i,n,side) at even places, corner(X,Y) in the four corners */
 B.file=(H,c,per,perY,draw,corner)=>{const[a,b,e,d]=B.R;B.band(H,1,()=>c);const In=B.R;B.R=[a,b,e,d];const L=e-a+1-2*H,V=d-b+1-2*H,h=H>>1;
  let n=max(1,round(L/per));for(let i=0;i<n;i++){const X=round(a+H+(i+.5)*L/n-.5)-ox;draw(X,b+h-oy,i,n,0);draw(X,d-h-oy,i,n,1)}
  n=max(1,round(V/perY));for(let i=0;i<n;i++){const Y=round(b+H+(i+.5)*V/n-.5)-oy;draw(a+h-ox,Y,i,n,2);draw(e-h-ox,Y,i,n,3)}
  if(corner)for(const x of[a+h,e-h])for(const y of[b+h,d-h])corner(x-ox,y-oy);B.R=In};
 /* the weft carries small shifts of dye (abrash); then the cells go to the canvas */
 B.end=(am=.05,warp=0,seed=7)=>{const n=warp?N:M,r=rng(seed),F=new Float32Array(n);let v=0,go=0,left=0;for(let i=0;i<n;i++){if(--left<0){left=4+r()*16;go=(r()*2-1)*am}v+=(go-v)*.4;F[i]=1+v+(r()-.5)*am*.35}
  const b8=new Uint8ClampedArray(buf.buffer);for(let y=0;y<M;y++)for(let x=0;x<N;x++){const i=at(x,y)*4,f=F[warp?x:y];b8[i]*=f;b8[i+1]*=f;b8[i+2]*=f;b8[i+3]=255}
  const c=cnv(NX,NY);ctx(c).putImageData(new ImageData(b8,NX,NY),0,0);g.save();g.imageSmoothingEnabled=false;const X=round((o.cx-(l+.5)*U)*k1)/k1,Y=round((o.cy-(t+.5)*U)*k1)/k1;g.drawImage(c,X,Y,NX*U,NY*U);g.restore()};
 return B};
const mid=(p,n)=>abs(p-(n-1)/2);
/* the half-tone of the jajim: fine slanting lines of both colours */
const hat=(x,y,a,b)=>md(x+y,4)<2?a:b;
/* reciprocal medakhel, 12 by 12 */
const MED=[6,6,3,3,5,5,1,1,3,3,0,0],medak=(a,b)=>(q,d)=>mid(q,12)<MED[d]?a:b,
 /* its corner: one hook round the angle, joined to the teeth on both sides */
 medc=(a,b)=>(x,y)=>{const m=min(x,y),e=max(x,y)-m;return m>9||m==4||m==5||(m>5&&e<2)?b:a};
/* ------------------------------------------------ figures */
const IBEX=spr(`
.....aaaaaa........ ...aaa....aaa...... ..aa........aa..... ..a..........aa.... .aaa..........a...a aabaa.............a aaaaaa...........aa a..aaaaaaaaaaaaaaa. ...aaaaaaaaaaaaaaa. ...aaabbaabbaabaaa. ...aaaaaaaaaaaaaaa. ...aaaa......aaaaa. ...aaa........aaaa. ...a.a........a..a. ...a.a........a..a. ...a.a........a..a. ..aa.a.......aa.aa.`);
const GOAT=spr(`
..aa........... ...a.........a. .aaa.........aa aabaaaaaaaaaaa. aaaaaaaaaaaaaa. ..aaabbabbaaaa. ...aaaaaaaaaaa. ...aaa....aaaa. ...a.a....a..a. ...a.a....a..a. ..aa.a...aa.aa.`);
const DUCK=spr(`
................aaa.. ...............aabab. ...............aaaccc ...............aaa... ................aaa.. aa...............aaa. .aaa...aaaaaa....aaa. .aaaaaaaaaaaaaa.aaaa. ..aaaabbbbbbbaaaaaaa. ..aaabcbcbcbbbaaaaa.. ...aaabbbbbbbaaaaa... ....aaaaaaaaaaaaa.... ......aaaaaaaaa...... .........c..c........ ........cc.cc........`);
const DUCK2=spr(`
..........aaa.. ..........abacc ..........aa... a..........aa.. aa..aaaaa..aaa. .aaaaaaaaaaaaa. ..aabbbbbaaaaa. ..aabcbcbbaaa.. ...aaaaaaaaa... .....c..c...... ....cc.cc......`);
const BIRD=spr(`
..................aa.. ..................a... .................aaaa. ................aabacc ................aaaaa. a...............aaa... aaa............aaaa... .aaaa.......aaaaaaa... aa.aaaaaaaaaaaaaaaa... .aaaaaabbbbbbaaaaa.... aa.aaabcbcbcbbaaaa.... .aaaa.aabbbbaaaaa..... aaa.....aaaaaaaa...... a.........c..c........ ..........c..c........ .........cc.cc........`);
const HORSE=spr(`
.....a.a.................. ....aaaa.................. ...aabaaa................. .aaaaaaaac................ aaaaa.aaaac............... .aa....aaaac...........aa. .......aaaaabbbbbbaaaa..aa .......aaaaabcbcbbaaaaaa.a .......aaaaabbcbcbaaaaaa.a ......aaaaaabcbcbbaaaaa..a ......aaaaaabbbbbbaaaaa... .....aaaaa........aaaaa... ...aaa..aa........aa.aaa.. ..aa....aa.......aa....aa. .aa......aa.....aa......aa .a........aa...aa........a cc.........cc.cc........cc`);
const CAMEL=spr(`
.aaa..........aa...... aabaa........aaaa..... aaaaa.......aaaaaa.... c.aaa..aa..aaaaaaaa... ..aaa.aaaaaccccccaaa.. ..aaaaaaaaacbcbccaaaa. ...aaaaaaaaccbcbcaaaaa ...aaaaaaaacbcbccaaa.a ....aaaaaaaccccccaaa.a .....aaaaaaaaaaaaaaa.c ......aaaa.....aaaa... ......a..a......a.a... ......a..a......a.a... ......a..a......a.a... .....aa.aa.....aa.aa..`);
const GEESE=mir(`
..aaa....... .abaa......c caaaa.....cc ..aaa......c ...aa....... ...aa......a ...aaa...aaa ....aaaaaaaa ....aabbbbbb .....abcbcbc .....aabbbbb ......aaaaaa ........c..a ........c... .......cc...`);
const TREE=mir(`
.........b ........bb .......ba. ......ba.a .....bb.ba ....bb.b.a ...bb.b..a ..cb.b..ba ....b..b.a ...b..b..a ..b..b..ba .cb.b..b.a ...b..b..a ..b..b..ba .b..b..b.a cb.b..b..a ..b..b..ba .b..b..b.a .cbb..b..a ...ccb...a .........a ........aa ......cccc`);
const CYP=mir(`
.......a ......aa ......aa .....aab .....aba ....aaab ....abaa ...aaaab ...abaca ..aaaaab ..abacaa ..aaaaab .aabacaa .aaaaaab .abacaca .aaaaaab ..abacaa ...aaaab .....aaa .......c .......c .....ccc ....cccc`);
const FLOW=qua(`
...aa..a ..aabaaa .aabba.a aabba..a abba..cc .a...cbb .a..cbbi aaaacbii`);
const SIB=spr('.a.a. aabaa .bcb. aabaa .a.a.');
const HORN=mir(`
.aaaa... aa..aa.. a.aa.a.. a.a..aa. aa...aaa .....aaa ......aa .......a`);
const SCORP=qua(`
.aaaaa.... aa...aa... a..a..aa.. a.aa..aa.. aaa...aaa. .....aa.aa ........aa .......baa ......bbca .....bbccb`);
const ELI=mir(`
.......a ......aa .....aba ....abca .....aba ......aa .aaaa..a aaaaaa.a aa..aaaa aa...aaa aa.a.aaa aaaa.aba .aa.abba ...abbca ..aabbba .aaaaaaa`);
/* the same figure, taller, for the kilim where it stands alone */
const ELI2=mir(`
...........a ..........aa .........aba ........abca .........aba ..........aa ...aaaa....a ..aaaaaa..aa .aaa..aaaaaa .aa....aaaba .aa.aa.aabba .aaaaa.abbca ..aaa.aabbba .....aabbcba ....aabbbbaa .....aabbaaa ......aaaaaa ........aaaa ..........aa`);
/* ------------------------------------------------ people, as the weavers of flatweaves count them: a face:z hair and shoes:k */
const LADY=mir(`
.....kkk ....kkkk ....kzzz ....kzkz ....kzzz ....kzzb .....kzz z...bbbb bb.bbbbb .bbbbbib ..bbbbib ....bbbb .....iii ....cccc ....cccc ...ccccc ...ciccc ..cccccc ..cccccc .ccccccc .icicici .ccccccc ....kk..`);
const MOURN=mir(`
.....kkk ....kkkk ....kzzz ....kzkz ....kzzz ....kzzz .....kzz ....kkkk ...kkkkk ..kkkkxk ..kkkxkk ..kkkzzz ...kkkzz ....xxxx ....kkkk ...kkkkk ...kxkkk ..kkxkkk ..kkxkkx .kkkxkkx .kkkkkkk .xxxxxxx ....kk..`);
const MAN=mir(`
...wwww ..wwwww ...kzzz ...zzkz ...zzzz ...zzkk ....zzz ..bbbbb .bbbbbi bbbbbbi bb.bbbi bb.bbbi bb.iiii zz.bbbb ...bbbb ...dddd ...ddd. ...ddd. ...ddd. ...ddd. ...ddd. ..kkkk.`);
/* a rider with spread arms, seated: the near leg hangs over the saddle cloth */
const RIDER=mir('....www ...wwww ...kzzz ...kzkz ...kzzz ....zzz zz..bbb bbbbbbb .bbbbbi ...bbbi ...bbbb ...iiii ...dddd').concat(spr('....dddd..... ....ddd...... ....ddd...... ...kkkk......'));
/* the great rider, woven at twice the size with a face of single stitches */
const RIDER2=mir('.....ww ....www ....kzz ....kzz ....kzz .....zz zz..bbb bbbbbbb .bbbbbi ...bbbi ...bbbb ...iiii ...dddd').concat(spr('....dddd..... ....ddd...... ....ddd...... ...kkkk......'));
const rider2=(B,X,Y,pal,fx)=>{B.sp(RIDER2,X,Y,pal,{z:2,out:'k',fx});const y=Y-8,c=B.C;for(const s of[-1,1])B.box(X+s*2,y-4,X+s*2,y-3,c.k);B.box(X-1,y+1,X+1,y+1,c.k)};
/* the same on a camel, small */
const CRID=spr(`
..www... ..zzz... ..zzz... ...z.... .bbbbb.. zbbbbbb. z.bbib.. ..bbbb.. ..ddd... ..dd.... .kk.....`);
/* a woman with her hands on her hips, for the narrow strips */
const PERS=mir('..kkk .kzzz .kzkz ..kzz ..bbb .bbbb bb.bb b..bi .zbbb ..iii ..ccc .cccc .cici ccccc ...k.');
/* the bride's bundle, knotted at the top */
const BUND=mir('.b..... bb....b .bb.b.b ..bbbbb ....bbb ..bbbbb .bbibbb bbiaibb bbbibbi bbbbbia bbbibbi .biaibb ..bibbb ...bbbb');
const DEER=spr(`
.a.a.a........... .a.aaa........... ..aaa............ ...aa............ .aaaa............ aabaa...........a aaaaaa.........aa ...aaaaaaaaaaaaa. ...aaaabaabaabaa. ....aaaaaaaaaaaa. ....aaaabaabaaaa. ....aaaaaaaaaaaa. ....aa.......aaa. ....a.a.....a.aa. ....a.a.....a..a. ....a.a.....a..a. ...aa.a....aa.aa.`);
const DOG=spr(`
.a.a.........aa .aaaa.........a aabaa........aa aaaaaa.......a. ...aaaaaaaaaaa. ...aaaaaaaaaaa. ....aaaaaaaaaa. ....aa.....aaa. ....a.a...a..a. ....a.a...a..a. ...aa.a..aa.aa.`);
/* the short-horned beast with raised tail of the Afshar sofreh */
const ANI=spr(`
.....a.a....... ....aa.a....aa. ..aaaaa....aa.. aaabaaa....a... aaaaaaa....a... ....aaa....aa.. ....aaaaaaaaa.. ....aaaaaaaaaa. ....aabaabaaaa. .....aaaaaaaaa. .....aaa...aaa. .....a.a...a.a. .....a.a...a.a. ....aa.a..aa.a.`);
/* the horned fantasy beast of the Bakhtiari bands: four legs, eyes, nose and horns */
const BEAST=spr(`
.aaa.....aaa.................. aa.aa...aa.aa................. a...aa.aa...a............aaa.. aa...aaa...aa...........aa.aa. .....aaa................a...a. ...aaaaaaa..............aa..a. ..aaaaaaaaa..............aaaa. ..aiiaaaiia.................a. ..aikaaaika................aa. ..aaaanaaaaaaaaaaaaaaaaaaaaaa. ...aaanaaaaaaaaaaaaaaaaaaaaa.. ...aannnaaaaabaaabaaabaaaaaa......aaaaaaaabibabibabibaaaaa.. .....aaaaaaaabaaabaaabaaaaaa.. .........aaaaaaaaaaaaaaaaaaa.. .........aaaaaaaaaaaaaaaaaaa.. .........aaa.aaa.....aaa.aaa.. .........aa...aa.....aa...aa.. .........aa...aa.....aa...aa.. .........aa...aa.....aa...aa.. .........aa...aa.....aa...aa.. ........aaa..aaa....aaa..aaa..`);
/* a dancing woman with a stepped triangle for a skirt: F the ground under her feet, H her height, P half the way to the next hand; q: skirt, trim, blouse */
const dame=(B,X,F,H,P,q)=>{const{C}=B,[sk,tr,bl]=q,Z=H/38,st=v=>floor(v/2)*2;B.box(X-P,F-H,X+P,F,(x,y)=>{x-=P;const a=abs(x),v=(H-y)/Z; /* v: 0 under the feet, 38 over the head */
  if(v<2.2)return a>1.5*Z&&a<4.6*Z?C.k:0;
  if(v<19){const hw=(4+st(19-v)*.62)*Z;if(a>hw)return 0;if(a>hw-1)return C.k;return v<3.6?C.k:v<5.4?C[tr]:v<6.4?C.k:v<10&&(md(x+floor(v),4)<1.5)?C[tr]:v>11&&v<12.4?C[tr]:C[sk]}
  if(v<20.6)return a<4.2*Z?C[tr]:0;
  if(v<29){const dy=v-(26.6-1.6*sin(min(1,a/P)*PI/2)*2);if(a<=4.4*Z)return v>27.4&&a<1.3*Z?C.z:a<1&&v<27?C[tr]:C[bl];return abs(dy)<1.5?(a>P*.74?C.z:C[bl]):0}
  const r=hypot(a/Z,(v-33)*.95);if(r>5)return 0;return v>35.2||r>3.7?C.k:a==2&&abs(v-33.6)<.8?C.k:v<31.4&&v>30.4&&a<1?C.b:C.z})};
/* union of a square and a diamond: the eight-pointed star of the weavers. below 1 inside */
const star=(x,y,r)=>{x=abs(x);y=abs(y);return min(max(x,y)/(r*.72),(x+y)/r)};
/* ================================================ 1 Kuhdasht */
designs['kuhdasht-kilim']={fa:'گلیم کوهدشت',en:'Kuhdasht kilim',from:'Kuhdasht',type:'kuhdasht-kilim',like:Array(5).fill('https://goljaam.icsa.ir/article-1-768-fa.html'),tone:['ivory','red','red','rose','green'],
 dyes:[{k:'#1B1A20',f:'#1F3555',g:'#DCD3BE',t:'#E6DECB',u:'#CDC2A8',d:'#1F3555',a:'#B0413C',b:'#7D6F4F',c:'#D9682E',s:'#5E7E93',t2:'#6E4F38',i:'#F0E9D8'},
  {k:'#241A20',f:'#6B1730',g:'#8C1F3B',t:'#9C2B47',u:'#7A1931',d:'#4B4A50',a:'#E2552A',b:'#A87428',c:'#2E8FB0',s:'#A9A59C',t2:'#E08A2B',i:'#EDE4D2'},
  {k:'#1C1719',f:'#7E1420',g:'#C0202E',t:'#CE3340',u:'#A81925',d:'#2C5FA8',a:'#E9DFC9',b:'#6E9E86',c:'#E0762E',s:'#8FB4CC',t2:'#D9838E',i:'#F4ECDA'},
  {k:'#1D1719',f:'#7C1730',g:'#B3243F',t:'#C2344F',u:'#9E1D36',d:'#2C3F7A',a:'#E9DFCB',b:'#D98C98',c:'#DDB23C',s:'#4E8A62',t2:'#6E4F38',i:'#F5EDDD'},
  {k:'#1B1719',f:'#1C4F46',g:'#4DA08C',t:'#5DAE9A',u:'#43917E',d:'#22252D',a:'#D9B9A8',b:'#D9682E',c:'#DDB23C',s:'#2C5FA8',t2:'#B03A4A',i:'#F0E9D8'}],
 draw:function*(g,w,h,p,o){const v=o.v,tall=h>w;
  if(v==4){/* feast on the green side, mourning on the pale one */
   const B=loom(g,w,h,p,o),{C}=B,W=B.whole,S=B.side(),Hy=25,Hx=tall?0:25,bs=W?31:0,cut=W?0:tall?S.t+S.b>>1:144,pale=(x,y)=>(tall?y:x)>cut;C.x=num('#57515A');C.m=num('#B79A8E');C.z=num('#EBC7A4');
   B.fn((x,y)=>{const ex=min(x-S.l,S.r-x),ey=min(y-S.t,S.b-y),e=min(ex,ey),P=pale(x,y);
    if(e<1)return C.k;if(e<7){const s=ex<ey?y:x;return mid(md(s,10),10)<5.6-e*.8?(P?C.i:C.i):P?C.k:C.d}if(e<8)return P?C.k:C.c;
    const X=ex-8,Y=ey-8;if(X<Hx||Y<Hy){const c=X<Hx&&Y<Hy;return min(X-Hx,Y-Hy)==-1&&!c?C.k:P?C.m:C.d}
    const q=min(X-Hx,Y-Hy);if(q<1)return P?C.x:C.c;if(q<2)return C.k;if(W&&q>=2+bs&&q<4+bs)return q<3+bs?C.k:P?C.x:C.i;
    return P?(md(x*3+y*5,37)==0?C.a0:C.a):md(x*3+y*5,31)==0?C.t:md(x*5-y*3,37)==0?C.u:C.g});yield;
   const ink={a:'k',b:'x',c:'x'},FC=[['b','s'],['s','b'],['w','c'],['c','w'],['s','c'],['i','w']];
   const dancer=(X,Y,i)=>pale(X,Y)?B.sp(MOURN,X,Y,{}):B.sp(LADY,X,Y,{k:FC[md(i,6)][1]=='c'?'w':'t2'==0?'k':'x',b:FC[md(i,6)][0],c:FC[md(i,6)][1]});
   /* the outer band: a row of dancers on every side */
   const row=(a,b,f,per)=>{const n=max(1,floor((b-a)/per)),z=(b-a)/n;for(let i=0;i<n;i++)f(round(a+(i+.5)*z),i)};
   for(const Y of[S.t+8+12,S.b-8-12])row(S.l+8+Hx,S.r-8-Hx,(X,i)=>dancer(X,Y,i),15.2);
   if(!tall)for(const X of[S.l+20,S.r-20])row(S.t+8+Hy,S.b-8-Hy,(Y,i)=>dancer(X,Y,i+2),26);
   if(!tall)for(const X of[S.l+20,S.r-20])for(const Y of[S.t+20,S.b-20])B.box(X-11,Y-11,X+11,Y+11,(x,y)=>{const e=star(x-11,y-11,11.6),P=pale(X,Y);return e>1?0:e>.88?C.k:e>.62?(P?C.x:(x>11)==(y>11)?C.b:C.c):e>.52?C.i:e>.24?(P?C.k:C.s):C.i});yield;
   const horse=(X,Y,z,pal,fx)=>B.sp(HORSE,X,Y,pal,{z,out:z>1?'k':0,fx}),ride=(X,Y,z,pal,fx)=>B.sp(RIDER,X+(fx?-1:1)*round(2.5*z),Y-5*z,pal,{z,out:z>1?'k':0,fx});
   const gun=(X,Y,c)=>{for(let i=0;i<13;i++){B.set(X-i,Y-(i>>1),c);if(i<4)B.set(X-i,Y-(i>>1)+1,c)}};
   const small=(k,X,Y)=>{const P=pale(X,Y);
    if(k=='ride'){horse(X,Y+6,1,P?{a:'k',b:'x',c:'a'}:{a:['i','w'][md(X,2)],b:'s',c:'b'},P);ride(X,Y+6,1,P?{w:'k',b:'x',d:'k',i:'a0'}:{w:'k',b:'b',d:'s'},P);gun(X+(P?16:-1),Y-4,P?C.k:C.k)}
    if(k=='goat'){B.sp(GOAT,X-4,Y-6,{a:P?'k':'i',b:P?'a':'b'});B.sp(GOAT,X+4,Y+7,{a:P?'x':'k',b:P?'a':'c'},{fx:1})}
    if(k=='bund'){B.sp(BUND,X,Y,{b:'w',i:'c',a:'i'},{out:'k'})}
    if(k=='pair'){B.sp(P?MOURN:LADY,X-7,Y,P?{}:{b:'c',c:'b'});B.sp(P?MOURN:MAN,X+7,Y,P?{}:{w:'k',b:'s',d:'k'})}
    if(k=='drum'){B.sp(MAN,X+4,Y,{w:'k',b:'k',d:'k',i:'x'});B.box(X-11,Y-4,X+1,Y+8,(x,y)=>{const r=hypot(x-6,y-6);return r>6.3?0:r>5?C.k:r>4?C.w:(x+y)%5==0?C.a0:C.i});for(let i=0;i<5;i++)B.set(X-6+i,Y-6+(i>>1),C.k)}
    if(k=='pipe'){B.sp(MAN,X+5,Y,{w:'k',b:'k',d:'k',i:'x'});for(let i=0;i<12;i++)for(let j=-(i>8?i-8:0);j<=(i>8?i-8:0);j++)B.set(X+2-i,Y-5+(i>>1)+j,j||i>10?C.k:C.t2||C.k)}};
   if(W){/* the frame of square boxes with small scenes */const a=S.l+35,b=S.r-35,t=S.t+35,d=S.b-35,F=['ride','goat','bund','pair'],M=['drum','pair','ride','pipe'],put=(X,Y,i)=>small((pale(X,Y)?M:F)[md(i,4)],X,Y),ln=(X0,Y0,X1,Y1)=>B.box(X0,Y0,X1,Y1,C.k);
     const n=10,z=(b-a)/n;for(let i=0;i<n;i++){const X=round(a+(i+.5)*z);put(X,t+15,i<5?i:n-1-i);put(X,d-15,i<5?i+2:n+1-i);if(i)for(const Y of[t,d-bs+1])ln(round(a+i*z),Y,round(a+i*z),Y+bs-1)}
     const m=3,H=(d-t-2*bs)/m;for(let i=0;i<m;i++){const Y=round(t+bs+(i+.5)*H);put(a+15,Y,i+1);put(b-15,Y,i+(i?0:0)+3);for(const X of[a,b-bs+1])ln(X,round(t+bs+i*H),X+bs-1,round(t+bs+i*H))}for(const X of[a,b-bs+1])ln(X,d-bs,X+bs-1,d-bs)}
   yield;
   /* the bride on a white horse, the groom before her; the black horse and its leader */
   const feast=(X,Y,big)=>{horse(X+12,Y+12,2,{a:'i',b:'w',c:'c'});rider2(B,X+17,Y+2,{w:'w',k:'w',b:'b',i:'c',d:'w'});B.sp(MAN,X-28,Y+6,{w:'k',b:'s',d:'k',i:'c'},{z:big?2:1});
     if(big){B.sp(GOAT,X-10,Y+40,{a:'i',b:'g0'},{out:'k'});B.sp(LADY,X-36,Y-34,{b:'b',c:'s'});B.sp(LADY,X-21,Y-34,{b:'s',c:'b'});B.sp(MAN,X+36,Y-34,{w:'k',b:'b',d:'k'})}else{B.sp(GOAT,X-30,Y+25,{a:'i',b:'g0'},{out:'k'});if(!tall)B.sp(LADY,X-28,Y-19,{b:'b',c:'s'})}};
   const grief=(X,Y,big)=>{horse(X-10,Y+12,2,{a:'k',b:'x',c:'a0'},1);B.sp(MAN,X+(big?31:29),Y+6,{w:'k',b:'k',d:'k',i:'x'},{z:big?2:1});for(const[a,b]of big?[[-36,-34],[-20,-34],[-4,-34],[12,-34]]:[[-24,-17],[-8,-17],[8,-17]])B.sp(MOURN,X+a,Y+b,{})};
   if(W){feast(-50,0,1);grief(51,0,1)}
   else if(tall){feast(0,S.t+58,0);grief(0,S.b-68,0)}
   else{feast(104,0,0);grief(cut+41,0,0);B.box(cut,S.t+36,cut,S.b-36,C.k);
     for(let X=cut+108,i=0;X+16<S.r-36;X+=32,i++)for(const u of[-1,1])small(['drum','pair','ride','pipe'][md(i*2+(u>0),4)],X,u*16);
     for(let X=-14;X>S.l+50;X-=32)for(const u of[-1,1])small(['ride','bund','goat','pair'][md(X+u,4)],X,u*16)}
   B.end(.045)}
  if(v==0){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;
   B.line(1,C.k);B.band(4,4,(q,d)=>d<1||q<2?C.k:C.i);B.line(1,C.a);
   const H=W?27:17;B.file(H,C.g,W?31:22,W?25:18,(X,Y,i,n,s)=>{const q=i%2;B.sp(W?DUCK:DUCK2,X,Y,q?{a:'w',b:'t',c:'k'}:{a:'b',b:'i',c:'a'},{fx:s>1?s==3:q})},(X,Y)=>{const r=W?9:5;B.box(X-r,Y-r,X+r,Y+r,(x,y)=>{const m=max(abs(x-r),abs(y-r)),e=abs(x-r)+abs(y-r);return m>r-1?C.k:e<3?C.i:e<r-1?C.d:C.a})});
   B.line(1,C.a);B.band(4,4,(q,d)=>d>2||q<2?C.k:C.i);yield;
   B.fn((x,y)=>md(x,4)==0&&md(y,8)==(md(x,8)?4:0)?C.u:C.g);
   const S=B.side(),P=W?136:122,off=W?P/2:0,n=W?28:min(20,(S.h-6)>>2);
   /* on an upright piece the pools stand one above the other */
   if(tall){for(let j=-3;j<=3;j++){const Y=j*96;pool(0,Y,min(11,S.w/4-1|0));for(const s of[-1,1])B.sp(DUCK2,s*(S.r-8),Y+30,{a:s>0?'d':'w',b:'i',c:'a'},{fx:s>0});B.box(S.l,Y+42,S.r,Y+54,(x,y)=>{const m=abs(y-6),t=mid(md(x+S.l+6,12),13);return m>5?C.k:t<5-m?C.i:t<6-m?C.k:C.a})}B.end(.045)}
   else for(let k=-6;k<=6;k++){const X=k*P+off;if(X<S.l-60||X>S.r+60)continue;pool(X,0,n);
    for(const s of[-1,1])B.sp(HORN,X,s*(2*n+4),{a:'k'},{fy:s>0});
    const dx=round(n*(W?1.72:1.6)),dy=round(min(n*1.45,S.b-9));for(const sx of[-1,1])for(const sy of[-1,1])B.sp(DUCK,X+sx*dx,sy*dy,sx*sy>0?{a:'d',b:'s',c:'a'}:{a:'w',b:'b',c:'d'},{fx:sx>0})}
   if(tall){yield;return}
   function pool(X,Y,n){B.box(X-2*n-2,Y-2*n-2,X+2*n+2,Y+2*n+2,(a,b)=>{a=abs(a-2*n-2);b=abs(b-2*n-2);const e=(a+1>>1)+(b+1>>1),f=e/n;if(e>n)return 0;return e==n?((a>>2)%2?C.s:C.k):e==n-1?((a>>2)%2?C.s:0):e==n-2?C.g:f>.8?(e%2?C.k:C.d):f>.62?((a+b>>1)%4==0&&e%3==1?C.i:C.d):f>.57?C.i:f>.3?(e==round(n*.44)?C.A:C.a):f>.26?C.k:f>.12?C.i:f>.05?C.a:C.k})}
   yield;
   for(let k=-6;k<=6;k++){const X=k*P+(W?0:P/2);if(W&&k||X-9<S.l||X+9>S.r)continue;B.box(X-9,S.t,X+9,S.b,(a,y)=>{a-=9;y+=S.t;const m=abs(a);if(m==9)return C.k;if(m==8)return C.i;const q=md(y+6,12),t=mid(q,13);return m<1?C.k:t<(7-m)*.95?(md(floor((y+6)/12),2)?C.i:C.d):t<(7-m)*.95+1?C.k:C.a})}
   B.end(.045)}
  if(v==1){const B=loom(g,w,h,p,o,2,tall?0:1),{C}=B,W=B.whole;
   B.band(W?8:7,8,(q,d)=>{const m=mid(q,8);return d<1?C.k:m<4.4-d*.62?C.a:C.k},0,1);B.line(1,C.i,1);
   const H=W?25:17,tooth=(q,d)=>{const m=mid(q,14),r=7.2*(1-d/H);return d<2?C.k:m<r-3.2?C.w:m<r-.9?C.a:m<r?C.A:C.d0};B.line(2,C.a,2);B.band(H,14,tooth,0,2);B.line(1,C.k,2);B.line(1,C.i,2);B.line(1,C.k,2);yield;
   const S=B.side(),cw=S.w/2,n=W?5:0,rh=W?S.h/n:47,b=floor(rh/2)-2,a=floor(cw/2)-(W?6:3);
   B.fn((x,y)=>{const j=round(y/rh),dy=abs(y-round(j*rh)),mx=abs(x),dx=abs(mx-cw/2),odd=md(j,2);
    const k=dy*.62,hx=max(dx+k-a,dy-b);
    if(hx<=0){const q=-hx;if(q<1)return C.k;if(q<2.6)return odd?C.w:C.s;if(q<4)return C.k;
     const X=floor((dx+1)/2)*2,Y=floor((dy+1)/2)*2,r=b*.93,z=min(max(X*.62,Y)/(r*.66),(X*.62+Y)/(r*1.02));
     if(z<1){const h=(X*.8+Y)/r;return dx+dy<3.2?C.k:h<.3?(md(j,3)==0?C.c:md(j,3)==1?C.a:C.i):h<.38?C.k:z<.56?(odd?C.s:C.i):z<.64?(odd?C.b:C.d):z<.9?(odd?C.i:C.s):C.k}
     const ex=abs(dx-a*.74),ed=ex+dy;return ed<2?C.a:ed<4?C.i:ed<5?C.k:odd?(md(dx+dy,6)==0?C.b0:C.b):(md(dx+dy,6)==0?C.d0:C.d)}
    const gy=abs(y-(floor(y/rh)+.5)*rh),gx=min(abs(mx-cw+4.5),abs(mx)),hh=W?9:7;if(gy<hh&&gx<gy*.62+.6)return gx>gy*.62-.8||gy>hh-1?C.k:md(floor(y/rh),2)?C.i:C.c;
    return md(x*2+y,10)==0&&md(y,3)==0?C.t:C.g});
   B.end(.05)}
  if(v==2){const B=loom(g,w,h,p,o,2,tall?1:0),{C}=B,W=B.whole;
   B.line(1,C.k);B.band(9,12,(q,d)=>{const e=mid(q,12)+d;return abs(e-7)<1.1?C.i:e<7?C.g:C.d});B.line(1,C.k);B.line(1,C.i);yield;
   const S=B.side(),z=W?48:tall?26:35,A=W?84:104,A2=W?26:34,Lz=[C.k,C.b,C.s,C.c,C.w,C.g];
   const dia=(X,ay,a,b,big)=>{const e=(floor((X+1)/3)*3)/a+floor((ay+1)/2)*2/b;if(e>=1)return 0;const r=(1-e)*b;
       return r<1.6?C.k:r<4.2?(md((X/3|0)+(ay>>1),2)?C.i:C.k):r<5.8?C.k:r<8.5?C.b1:r<10?C.b0:big&&r>b*.42&&r<b*.42+2.2?(md(X>>1,2)?C.i:C.b0):big&&r>b*.62&&r<b*.62+1.5?C.b1:C.b};
   B.fn((x,y)=>{const ay=abs(y),ax=abs(x);
    if(ay<=z){let c=dia(ax,ay,A,z-3,1);if(c)return c;
     const X=abs(md(ax-A,2*A2)-A2);if(ax>A&&!(W&&ax>A+2*A2))c=dia(X,ay,A2,z*.66,0);if(c){const m=X+ay;return m<2?C.i:m<4?C.k:m<6?C.a:c}
     return md(x+y*3,14)==0&&y%2?C.t:C.g}
    if(ay<=z+5){const d=ay-z;return d<2?(d==1?C.i:C.k):md(x,4)<2?C.k:C.a}
    const mY=(z+5+S.b)/2,nn=round(S.r/22-.5),per=W?(S.r+.5)/(nn+.5):20,i=W?min(nn,round(ax/per)):round(ax/per),X=ax-round(i*per),Y=ay-mY,R=min(9,(S.b-z-6)/2-1),e=max(abs(X),abs(Y),(abs(X)+abs(Y))*.72),col=Lz[(i+(y<0?2:0))%6];
    if(e<=R){if(e>R-1)return C.k;const m=abs(X)+abs(Y);return m<2?col:m<R*.62?C.i:abs(abs(X)-abs(Y))<1.6?C.i:col}
    const j=W&&ax>nn*per?9:abs(ax-round((floor(ax/per)+.5)*per)),m=j+abs(abs(Y)-R+1);return m<2?C.g:m<3?C.k:md(x,6)==0&&md(y,6)==0?C.a0:C.a});yield;
   const DH=qua('.aaa... a..aa.. a.a.a.. .aa.aaa ......a');
   B.box(-1,-14,1,14,C.k);for(const k of[-12,-6,0,6,12])B.box(-6,k-1,6,k,C.k);
   for(const sx of[-1,1])for(const sy of[-1,1]){for(const[f,y]of W?[[.62,.8],[.86,.55],[.92,.86],[1.38,.8],[1.66,.62]]:[[.75,.8],[.93,.55],[1.2,.86],[1.62,.8]])B.sp(DH,round(sx*A*f),round(sy*z*y),{a:'i'});
    if(!W)for(let k=0;k<3;k++)B.sp(DH,sx*(A+2*A2*(k+1)),round(sy*z*.72),{a:'i'})}
   B.end(.055)}
  if(v==3){const B=loom(g,w,h,p,o,o.full&&h>w*.5&&h<w?8/3:7/3),{C}=B,W=B.whole,H=W?17:13;
   B.line(1,C.k);B.band(H,16,(q,d)=>{const e=abs(d-(H-1)/2-(mid(q,16)-3.75)*(W?1.3:.95));return e<1?C.k:(e>4.6&&e<5.4&&q%2)?C.b:C.a});B.line(1,C.k);B.line(2,C.g0);B.line(1,C.k);yield;
   B.fn((x,y)=>md(x*3+y*5,31)==0?C.t:md(x*5-y*3,37)==0?C.u:C.g);const S=B.side();
   const HOUSE=mir('...aaa ..abbb .abaaa abaaaa aaaaaa bbbbbb accacc aaaaaa accacc aaaaaa bbbbbb');
   const L=[[BIRD,{a:'d',b:'a',c:'c'}],[FLOW,{a:'d',b:'i',c:'a'}],[TREE,{a:'s',b:'b',c:'a'}],[GOAT,{a:'a',b:'d',c:'k'}],[HOUSE,{a:'a',b:'b',c:'d'}],[IBEX,{a:'d',b:'a',c:'k'}],[FLOW,{a:'a',b:'b',c:'d'}],[DUCK,{a:'a',b:'s',c:'c'}],[CYP,{a:'s',b:'c',c:'k'}],[GOAT,{a:'b',b:'a',c:'k'}],[HOUSE,{a:'b',b:'a',c:'s'}],[BIRD,{a:'a',b:'d',c:'c'}]];
   const big=W?[0]:[-108,108],rows=max(2,round(S.h/29)),rh=S.h/rows,cw=W?30:32,nx=ceil(max(-S.l,S.r)/cw);
   for(const X of big)B.sp(HORSE,X,0,{a:'i',b:'d',c:'b'},{z:2,out:'k',fx:X<0});
   /* the small rider with spread arms */
   C.z=num('#EBC7A4');for(const X of big)rider2(B,X+(X<0?-5:5),-10,{w:'w',b:'s',i:'c',d:'k'},X<0);
   for(let j=0;j<rows;j++)for(let i=-nx;i<=nx;i++){const X0=i*cw+(j%2?cw/2:0),r=pick(i*5+j*3+40,j*7+i+31,99),X=round(X0+(r%7)-3),Y=round(S.t+(j+.5)*rh+(r%5)-2);if(big.some(b=>abs(b-X)<44&&abs(Y)<30))continue;
    const q=L[md(i*5+j*7,12)];B.sp(q[0],X,Y,q[1],{fx:r%2,out:'k'})}
   yield;const R=rng(5);for(let n=0;n<260;n++){const X=round(S.l+5+R()*(S.w-11)),Y=round(S.t+5+R()*(S.h-11));let ok=1;for(let a=-4;a<5&&ok;a++)for(let b=-4;b<5;b++){const c=B.get(X+a,Y+b);if(c!=C.g&&c!=C.t&&c!=C.u){ok=0;break}}if(ok)B.sp(SIB,X,Y,{a:['a','c','s','b'][n%4],b:'d',c:'i'})}
   B.end(.05)}
  yield}};
/* ================================================ 2 Gilan */
designs['gilan-kilim']={fa:'گلیم گیلان',en:'Gilan kilim',from:'Talesh and Astara',type:'gilan-kilim',like:['https://hsi.kashanu.ac.ir/article_111662.html',...Array(4).fill('https://hsi.kashanu.ac.ir/article_111662_44c93a9c7503efaf778e6873b07380fb.pdf')],tone:['ivory','purple','red','blue','copper'],
 dyes:[{k:'#26222A',f:'#2B3557',g:'#EDE4D8',t:'#F4EDE3',u:'#DDD2C2',d:'#2B3557',a:'#A8413B',b:'#8FB0C4',c:'#CFA03A',s:'#D9A79C',t2:'#5A3A30',i:'#F6F0E6'},
  {k:'#1D1930',f:'#2E2A4A',g:'#E2DACA',t:'#EBE4D6',u:'#D2C8B4',d:'#2E2A4A',a:'#9C3A33',b:'#B9695A',c:'#CFA03A',s:'#56745A',t2:'#4A4578',i:'#EFE8DA'},
  {k:'#3A2523',f:'#7A1B22',g:'#ECE6DA',t:'#F4EFE5',u:'#DDD4C3',d:'#4A2E2B',a:'#A5262E',b:'#2F5C8C',c:'#CFA03A',s:'#56745A',t2:'#C8545A',i:'#F7F2E8'},
  {k:'#231B26',f:'#2A2F4C',g:'#8FA3B5',t:'#A3B5C5',u:'#7A8EA1',d:'#2A2F4C',a:'#A8343A',b:'#8FA3B5',c:'#CFA03A',s:'#56745A',t2:'#C98A8A',i:'#E1D8C6'},
  {k:'#1F1A1C',f:'#6E2F1C',g:'#E8E1D3',t:'#F1EBDF',u:'#D6CCBA',d:'#2F4A6D',a:'#A5502F',b:'#A9BFA5',c:'#D98A3C',s:'#4F7350',t2:'#5A3A2A',i:'#F6F1E6'}],
 draw:function*(g,w,h,p,o){const v=o.v;
  if(v==4){/* girls with patterned skirts, side by side under one border */
   const B=loom(g,w,h,p,o,h>w?2:5/3),{C}=B,W=B.whole,tall=h>w,H=W?15:11;C.z=num('#E6BC9A');C.y=num('#C98F6E');C.r=num('#B23A34');
   B.line(1,C.k);B.line(2,C.a);B.line(1,C.k);B.band(H,24,(q,d)=>{const y=(H-1)/2+(H/2-3.2)*sin(q/24*TAU),e=abs(d-y),m=abs(q-6)+abs(d-2.5),n=abs(q-18)+abs(d-H+3.5);return e<1.3?C.a:m<2.2?C.d:n<2.2?C.s:C.i});B.line(1,C.k);B.line(2,C.a);B.line(1,C.k);yield;
   const S=B.side(),bb=W?30:tall?0:19,F0=S.b-bb,top=S.t+(W?8:3),gh=F0-top-(W?6:3),sc=(tall?min(84,S.h*.4):gh)/200;
   B.fn((x,y)=>md(x*3+y*5,43)==0?C.u:C.g);
   if(bb){B.box(S.l,F0,S.r,S.b,(x,y)=>y<1||y==4?C.k:y<4?md(x,6)<3?C.i:C.d:C.a);const n=floor(S.w/22),z=S.w/n;for(let i=0;i<n;i++)B.sp(i%3==2?GOAT:DOG,round(S.l+(i+.5)*z),F0+(bb>>1)+3,{a:['k','i','w'][i%3],b:'a'},{fx:i<n/2})}
   /* the girl, cut in polygons and taken down to stitches */
   const pg=(g,L,m)=>{for(const s of m?[1,-1]:[1]){g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(s*x,y):g.moveTo(s*x,y));g.closePath();g.fill()}},ell=(g,x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()},ln=(g,L,w)=>{g.lineWidth=w;g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
   const skirt=[[0,-20],[8,-20],[13,-8],[21,8],[28,26],[34,46],[39,66],[42,86],[0,86]],f=1/sc,la=fn=>g=>{g.scale(sc,sc);fn(g)};
   const L=[['k',la(g=>{pg(g,[[0,-101],[8,-100],[14,-95],[17,-86],[18,-74],[21,-62],[24,-46],[25,-34],[18,-36],[11,-50],[0,-52]],1)})],
    ['k',la(g=>{ell(g,9,91,6.5,4);ell(g,-9,91,6.5,4);pg(g,skirt.map(([x,y])=>[x?x+f*1.1:0,y+(y>80?f:0)]),1)})],['a',la(g=>pg(g,skirt,1))],
    ['z',la(g=>{g.fillRect(-4,-68,8,12);pg(g,[[0,-60],[6,-58],[0,-46]],1)})],
    ['k',la(g=>{for(const s of[-1,1]){ell(g,s*20,-47,8.4+f*.8,9+f*.8,s*.2);ln(g,[[s*24,-42],[s*28,-31],[s*8,-20]],6.4+f*1.6)}pg(g,[[6,-59],[19,-56],[13,-40],[9,-19],[0,-19]],1)})],
    ['b',la(g=>{for(const s of[-1,1])ell(g,s*20,-47,8.4,9,s*.2);pg(g,[[5,-58],[18,-55],[12,-40],[8,-20],[0,-20],[0,-46]],1)})],
    ['z',la(g=>{for(const s of[-1,1])ln(g,[[s*24,-39],[s*27.5,-31],[s*9,-21]],5.4);pg(g,[[0,-60],[5,-59],[0,-46]],1)})],
    ['s',la(g=>{for(const s of[-1,1]){ln(g,[[s*17,-39],[s*28,-39.5]],Math.max(1.6,f));ln(g,[[s*5.5,-59],[0,-45.5]],Math.max(1.4,f))}for(const y of[-39,-33,-27])g.fillRect(-1,y,2,2.2)})],
    ['c',la(g=>g.fillRect(-9,-23,18,4))],['d',la(g=>g.fillRect(-9,-21.4,18,Math.max(1.2,f)))],
    ['z',la(g=>{pg(g,[[0,-97],[7,-95],[11,-88],[11,-79],[8.5,-71],[4,-65.5],[0,-64.5]],1)})],
    ['k',la(g=>{pg(g,[[0,-98],[8,-97],[13,-90],[12.5,-76],[10.6,-79],[9.6,-88],[4,-93],[0,-95]],1);for(const s of[-1,1]){ln(g,[[s*2.6,-85.4],[s*5,-86.8],[s*8.4,-85.2]],Math.max(1.3,f*.9))}})],
    ['i',la(g=>{for(const s of[-1,1])ell(g,s*5,-81,3.1,1.9)})],['k',la(g=>{for(const s of[-1,1]){ell(g,s*5,-81,Math.max(1.4,f*.6),Math.max(1.7,f*.6));ln(g,[[s*2,-82.4],[s*5,-83.3],[s*8.2,-81.8]],Math.max(.9,f*.8))}})],
    ['y',la(g=>{ln(g,[[.4,-81],[1.4,-75.4],[-1,-75]],Math.max(.9,f*.7))})],['r',la(g=>{ell(g,0,-70.4,3.3,Math.max(1.2,f*.7))})]];
   const Gw=ceil(96*sc)|1,Gh=ceil(206*sc)|1,girl=vec(Gw,Gh,L);yield;
   const V=(X,Y,x,y)=>[round(X+x*sc),round(Y+y*sc)],put=(X,Y)=>{B.sp(girl,X,Y,{},{cut:1});
    /* beasts of the skirt, facing in pairs; the hem in teeth */
    const m=round(42*sc);for(const[y,c]of[[80,'i'],[74,'c']]){const Y1=round(Y+y*sc),hw=round((y>78?40.8:39.8)*sc);for(let x=-hw+1;x<hw;x++)if(c=='i'?md(x,4)<2:1)B.set(X+x,Y1,C[c=='i'?'i':'k'])}
    const pr=(S1,x,y,pal)=>{for(const s of[-1,1])B.sp(S1,...V(X,Y,s*x,y),pal,{fx:s>0})};
    if(sc>.9){pr(DEER,20,59,{a:'i',b:'w'});pr(DUCK2,13,34,{a:'i',b:'w',c:'c'});B.sp(TREE,...V(X,Y,0,61),{a:'w',b:'c',c:'w'});pr(DUCK2,8.5,14,{a:'w',b:'i',c:'c'});for(const s of[-1,1])B.sp(SIB,...V(X,Y,s*34,64),{a:'c',b:'w',c:'i'});B.sp(SIB,...V(X,Y,0,-5),{a:'i',b:'w',c:'c'});B.sp(SIB,...V(X,Y,0,24),{a:'c',b:'w',c:'i'});B.sp(SIB,...V(X,Y,0,43),{a:'i',b:'w',c:'c'});for(const s of[-1,1])B.sp(SIB,...V(X,Y,s*28,44),{a:'c',b:'w',c:'i'})}
    else{pr(sc>.5?DEER:DUCK2,9.4/sc,sc>.5?56:58,{a:'i',b:'w',c:'c'});pr(SIB,5/sc,28,{a:'c',b:'w',c:'i'});B.sp(SIB,...V(X,Y,0,10),{a:'i',b:'w',c:'c'})}};
   const LEAF=mir('....a ...aa a..aa aa.ab aaaab .aaab ..aab ....b a...b aa..b .aaab ..aab ....b ...bb'),
    /* birds, flowers and leaves in mirror pairs beside her */
    side=(X,Y,hw,only)=>{const R=[[BIRD,-88,{a:'d',b:'c',c:'c'}],[FLOW,-66,{a:'c',b:'i',c:'a'}],[LEAF,-44,{a:'s',b:'k'}],[DUCK2,-20,{a:'c',b:'i',c:'k'}],[LEAF,4,{a:'d',b:'k'}],[SIB,24,{a:'a',b:'c',c:'d'}],[DUCK2,44,{a:'s',b:'i',c:'c'}],[SIB,62,{a:'c',b:'d',c:'i'}],[SIB,78,{a:'s',b:'a',c:'i'}]];
     for(const[q,y,pal]of sc>.9?R:tall?[[LEAF,-72,R[2][2]],[DUCK2,-24,R[3][2]],[SIB,24,R[5][2]],[SIB,70,R[7][2]]]:[[BIRD,-82,R[0][2]],[LEAF,-49,R[2][2]],[DUCK2,-20,R[3][2]],[SIB,6,R[5][2]],[DUCK2,34,R[6][2]],[SIB,62,R[7][2]]]){const Y1=round(Y+y*sc),at=y<0?26:y<8?31:46;for(const s of only?[only]:[-1,1]){const x=round((at*sc+hw)/2)+(y<-60&&hw-26*sc>40?0:0);if(hw-at*sc<q[0].length+2)continue;B.sp(q,X+s*x,Y1,pal,{fx:s>0})}}};
   if(tall){for(const s of[-1,1]){const Y=s<0?S.t+4+(Gh>>1):S.b-4-(Gh>>1);put(0,Y);side(0,Y,S.w/2-1)}}
   else{const Y=top+(Gh>>1),P=W?S.w/3:146;for(let i=W?-1:-5;i<=(W?1:5);i++){const X=round(i*P);if(X-(Gw>>1)<S.l||X+(Gw>>1)>S.r)continue;put(X,Y);side(X,Y,P/2-(W?0:2));yield}}
   const Rn=rng(9);for(let n=0;n<420;n++){const X=round(S.l+6+Rn()*(S.w-13)),Y=round(S.t+6+Rn()*(F0-S.t-14));let ok=1;for(let a=-6;a<7&&ok;a++)for(let b=-6;b<7;b++){const c=B.get(X+a,Y+b);if(c!=C.g&&c!=C.u){ok=0;break}}if(ok)B.sp(SIB,X,Y,{a:['c','s','d','a'][n%4],b:['d','c','c','s'][n%4],c:'i'})}
   B.end(.035)}
  if(v==0){const B=loom(g,w,h,p,o),{C}=B,W=B.whole,TC=[C.a,C.w,C.d],H=W?17:13;
   B.line(2,C.k);B.band(H,14,(q,d,i)=>{const m=mid(q,14),r=floor(7.5*(1-d/H)+.5),c=TC[i%3];return m<r-3?(i%3==0?C.c:i%3==1?C.s:C.b):m<r?c:m<r+1?C.k:C.g});yield;
   const S=B.side(),P=W?53:58,Q=W?53:50,n=13;
   const sets=[[C.d,C.b,C.a,C.s,C.c,C.d],[C.a,C.c,C.d,C.b,C.s,C.a],[C.w,C.s,C.b,C.a,C.d,C.c],[C.d,C.a,C.c,C.w,C.b,C.a],[C.a,C.b,C.w,C.c,C.d,C.s]];
   const loze=(X,Y,n,q,R=3*n+5)=>B.box(X-R,Y-R,X+R,Y+R,(x,y)=>{const ax=floor((abs(x-R)+1)/3),ay=floor((abs(y-R)+1)/3),e=ax+ay;if(e>n+1)return 0;if(e==n+1)return ax%2==0?C.k:0;if(e==n)return C.k;
      if(e==0)return C.k;if(e==1)return C.i;const k=(e-2)/2|0;return(e%2&&ax%2&&k%2==0)?C.i:q[k%6]});
   B.fill(C.g);
   for(let j=-6;j<=6;j++)for(let i=-14;i<=14;i++){if((i+j)%2)continue;if(W&&(abs(i)>2||abs(j)>1))continue;const X=i*P,Y=j*Q;if(X<S.l-50||X>S.r+50||Y<S.t-50||Y>S.b+50)continue;loze(X,Y,n,sets[md(i*3+j*5,5)])}
   if(W)for(const x of[-1,1])for(const y of[-1,1])loze(x*122,y*66,6,sets[1]);
   B.end(.04)}
  if(v==1){const B=loom(g,w,h,p,o),{C}=B;
   B.line(3,C.d);B.band(9,12,(q,d)=>{const m=mid(q,12)+abs(d-4);return m<1.6?C.c:m<3.6?C.a:m<4.6?C.g:C.d},1);B.line(2,C.d);B.line(2,C.a);B.line(2,C.k);yield;
   const n=9,s=5,P=n*s+1,f=(X,Y)=>floor((X+2)/s)+floor((Y+2)/s);
   B.fn((x,y)=>{const a=md(x,2*P),b=md(y,2*P),x1=min(a,2*P-a),y1=min(b,2*P-b);let q=0,X=x1,Y=y1,e=f(x1,y1);const e2=f(P-x1,P-y1);if(e2<e){e=e2;q=1;X=P-x1;Y=P-y1}
     if(e>n-1)return C.g;const A=q?[C.d,C.a,C.b,C.d,C.a]:[C.a,C.d,C.b,C.a,C.d];
     const ed=(md(X+2,s)==s-1&&f(X+1,Y)!=e)||(md(Y+2,s)==s-1&&f(X,Y+1)!=e);
     if(e==0)return q?C.c:C.g;if(e==1)return C.d;if(e==2)return C.g;const c=e>=7?0:e>=5?1:e>=4?2:3;return ed?C.k:e==5&&floor((X+2)/s)%2?C.c:A[c]});
   B.end(.05)}
  if(v==2){const B=loom(g,w,h,p,o,o.full&&h>w*.5&&h<w?2:5/3),{C}=B,W=B.whole;
   B.line(4,C.d);B.line(1,C.c);B.band(9,24,(q,d)=>{const m=q%8,k=q/8|0;return m<1||m>6||d<2||d>6?C.d:(m==3||m==4)&&d==4?C.i:[C.a,C.b,C.s][k]},1);B.line(1,C.i);B.line(3,C.d);yield;
   const S=B.side(),lf=(s,x0,y0,x1,y1,b,w)=>g=>{g.beginPath();g.moveTo(s*x0,y0);g.quadraticCurveTo(s*(x0+(x1-x0)*.25+b),y0+(y1-y0)*.9-b*.2,s*x1,y1);g.quadraticCurveTo(s*(x0+(x1-x0)*.75+w),y0+(y1-y0)*.15+w*.5,s*x0,y0+w);g.closePath()};
   const both=(x0,y0,x1,y1,b,w,ex)=>g=>{for(const s of[-1,1]){lf(s,x0,y0,x1,y1,b,w)(g);g.fill();if(ex){g.lineWidth=ex;g.stroke()}}};
   const head=z=>g=>{g.beginPath();g.moveTo(-11*z,-24);g.quadraticCurveTo(-6*z,-20,-5*z,-17);g.lineTo(0,-14-15*z);g.lineTo(5*z,-17);g.quadraticCurveTo(6*z,-20,11*z,-24);g.quadraticCurveTo(12*z,-8,0,-6+z*2);g.quadraticCurveTo(-12*z,-8,-11*z,-24);g.fill()};
   const pl=vec(57,55,[['k',both(1,20,29,-3,-1,9,2.4)],['k',both(1,6,27,-20,-2,8,2.4)],['k',head(1.17)],['a',both(1,20,29,-3,-1,9)],['d',both(1,6,27,-20,-2,8)],['w',both(4,20,24,2,-1,3)],['c',both(4,6,22,-14,-2,2)],
     ['a',head(1)],['w',head(.72)],['b',g=>{g.beginPath();g.moveTo(0,-27);g.lineTo(6,-15);g.lineTo(0,-6);g.lineTo(-6,-15);g.fill()}],['i',g=>{g.beginPath();g.moveTo(0,-20);g.lineTo(2.5,-15);g.lineTo(0,-11);g.lineTo(-2.5,-15);g.fill()}],
     ['k',g=>g.fillRect(-1.5,-5,3,30)],['s',g=>g.fillRect(-.5,-4,1,28)],['k',g=>{g.fillRect(-4,23,8,2);g.fillRect(-7,25,14,2);g.fillRect(-11,27,22,3)}],['a',g=>{g.fillRect(-6,26,12,1);g.fillRect(-9,28,18,1)}]].map(([k,f])=>[k,g=>{g.scale(.89,.89);f(g)}]));
   yield;B.fn((x,y)=>md(x,6)==0&&md(y+(md(x,12)?3:0),6)==0?C.u:C.g);
   const rows=max(1,W?floor(S.h/61.5):round(S.h/66)),rh=S.h/rows,nc=W?min(4,floor(S.w/65)):4,cw=W?S.w/nc:68,m=W?1:ceil(max(-S.l,S.r)/cw)+1,o2=S.w<130||nc%2?0:.5;
   const BUD=mir('..a .aa aba aab .aa ..s s.s .ss ..s');
   for(let j=0;j<rows;j++){const Y=round(S.t+(j+.5)*rh);for(let i=-m-1;i<=m;i++){B.sp(pl,round((i+o2)*cw),Y,{c:'d1'})}
    for(let i=-m-1;i<=m+1;i++){const X=round((i+o2+.5)*cw);B.sp(BUD,X,Y+round(rh*.5)-9,md(i,2)?{a:'s',b:'c'}:{a:'a',b:'c'});B.sp(BUD,X,Y-round(rh*.5)+10,md(i,2)?{a:'a',b:'c'}:{a:'b',b:'c'});B.sp(SIB,X,Y+8,{a:'b',b:'a',c:'c'})}}
   B.end(.035)}
  if(v==3){const B=loom(g,w,h,p,o),{C}=B,W=B.whole,D=num('#5A2622');
   B.line(1,C.k);B.line(W?9:7,D);B.line(1,C.i);B.line(2,D);B.line(1,C.k);yield;
   const L=[C.b,C.a,C.d,C.i,C.w,C.s,C.d,C.b,C.i,C.a,C.d,C.c,C.i,C.a],z=14;
   B.fn((x,y)=>{const X=floor(x/2)*2,Y=floor((abs(y)+1)/2)*2,a=X+Y+5000*z,b=X-Y+5000*z,i=floor(a/z)-5000,f=a%z,k=b%z,e=min(f,k,z-2-f,z-2-k),c=L[md(i,14)],dark=c==C.d;return e<2?(dark?C.k:D):e<4?c:e>=6?(dark?C.i:C.k):(c==C.i?C.b:c==C.b?C.i:c==C.a?C.w:dark?C.a:c==C.c?C.a:C.i)});
   B.end(.045)}
  yield}};
/* ================================================ 3 Kalat */
designs['kalat-palas']={fa:'پلاس کلات',en:'Kalat palas',from:'Kalat-e Naderi',type:'kalat-palas',like:Array(5).fill('https://goljaam.icsa.ir/article-1-566-fa.pdf'),tone:['red','orange','brown','copper','red'],
 dyes:[{k:'#2A1F26',f:'#7A1A22',g:'#B62A33',t:'#C53A42',u:'#A1222B',d:'#2A1F26',a:'#DE9A2B',b:'#5B4C94',c:'#CF6A2C',s:'#8C2028',t2:'#7E70B4',i:'#E8DEC9'},
  {k:'#1D1E2A',f:'#8A3218',g:'#C8512B',t:'#D3623C',u:'#B24522',d:'#2A2B3A',a:'#D9A62E',b:'#8E2A25',c:'#E08A3A',s:'#4B5478',t2:'#A53A24',i:'#DDD3C0'},
  {k:'#2B1520',f:'#4A2433',g:'#4A2433',t:'#5A2F40',u:'#3C1B29',d:'#381A28',a:'#A9782E',b:'#4B4A8C',c:'#7A2A2E',s:'#6E6CB0',t2:'#C89A4A',i:'#E8E0D0'},
  {k:'#241D22',f:'#7C3018',g:'#B9522F',t:'#C6623E',u:'#A34526',d:'#3A3D4C',a:'#C9963A',b:'#8A3A22',c:'#D98A4A',s:'#5A3A2A',t2:'#E3CF8E',i:'#E8E0D0'},
  {k:'#231B25',f:'#7E1B1E',g:'#C2362D',t:'#CE483C',u:'#AC2D26',d:'#28315A',a:'#E2A72D',b:'#5F5A9E',c:'#D06B2C',s:'#2E6A50',t2:'#8C2028',i:'#EDE4D2'}],
 draw:function*(g,w,h,p,o){const v=o.v;
  if(v==4){/* each band one named motif, as they are photographed in the study: figures 11, 12, 16, 19, 21, 25, 26, 29, 31, 38 */
   const B=loom(g,w,h,p,o),{C}=B,W=B.whole,tall=h>w;
   const PAW=qua('...aa.... ....aa..a aa...a.aa .aa..aaa. ..aa..aa. ...aaaaaa .aa.aaa.. aa..aa..b ..aaa..bb'),HK=qua('.aaaa.... aa..aa... a..a.aa.. a.aa..aa. aa.....aa .......aa ......aaa .....aa.a ....aa... ...aa....').map(r=>r);
   /* the wrapped edge, beads, and the border of leopard paws */
   B.line(1,C.k);B.band(4,8,(q,d)=>md(q+(d<2?0:4),8)<4?C.i:C.t2||C.k);B.line(1,C.k);const bh=W?25:tall?21:21;
   B.file(bh,C.g,W?26:24,W?24:22,(X,Y,i)=>B.sp(PAW,X,Y,{a:'i',b:i%2?'d':'a'},{}),(X,Y)=>B.box(X-9,Y-9,X+9,Y+9,(x,y)=>{const m=abs(x-9)+abs(y-9);return m>9?0:m>8?C.k:m>5?C.a:m>4?C.k:m>1?C.s:C.i}));
   B.line(1,C.k);B.line(2,C.d);B.line(1,C.i);B.line(1,C.k);yield;
   const S=B.side(),at=(Sp,x,d,P,H,pal,sh=0)=>{const j=round((x-sh)/P),X=x-sh-j*P+(Sp[0].length>>1),Y=d-((H-Sp.length)>>1),r=Sp[Y],c=r&&r[X];return c&&c!='.'?C[(pal[c]||c)]:0};
   const edge=(d,H,f)=>d<1||d>=H-1?C.k:f();
   const hooks=(x,d)=>edge(d,25,()=>at(HK,x,d,24,25,{a:'a'})||(m=>m<1?C.i:m<4?C.s:m<5?C.k:0)(abs(md(x,24)-12)+abs(d-12)*1.3)||(m=>m<2.5?C.i:0)(abs(md(x+12,24)-12)+abs(d-12))||C.g);
   const coin=(x,d)=>edge(d,17,()=>{const X=abs(md(x,22)-11),Y=abs(d-8),e=min(7-Y,(10-Y*.62-X)*.85);if(e<0)return C.g;return e<1.2||Y<1||abs(X-Y*.62)<1?C.a:C.s});
   const moth=(x,d)=>edge(d,17,()=>{const j=md(floor(x/20),2),X=abs(md(x,20)-10),Y=abs(d-8);if(Y<1)return C.k;const e=Y*1.25-X;return Y<8&&Y>1&&X>0&&e>=0&&Y<7?(e<1&&0?C.k:j?C.s:C.i):C.g});
   const net=(x,d)=>edge(d,21,()=>{const X=abs(md(x,14)-7),Y=abs(md(d+0,10)-5),m=X/7+Y/5,q=m<1?m:2-m;return q>.86?C.g:q>.4?C.k:q>.0&&q<.3?C.i:C.k});
   const khm=(x,d)=>edge(d,23,()=>{const X=abs(md(x,26)-13),Y=abs(d-11),r=abs(X-Y*1.05);if(Y>8&&X>7&&Y<11)return Y>9?C.d:C.d;if(r<1.6&&Y<9)return C.d;if(r<2.7&&Y<10)return C.a;const m=X+abs(Y-8)*1.4,n=13-X+Y*1.4;return m<1.5?C.k:m<4?C.i:n<2?C.a:n<5?C.b:n<6?C.i:C.t2});
   const san=(x,d)=>edge(d,19,()=>{const X=abs(md(x,12)-6),Y=abs(d-9),m=X/6+Y/9;return m<.2?C.k:m<.45?C.i:m<.56?C.k:m<.92?(md(floor(x/12),2)?C.b:C.c):m<1.08?C.a:C.k});
   const zig=(x,d)=>edge(d,13,()=>{const t=d-1-floor(abs(md(x,20)-10)*.62);return t==1?C.i:t==2||t==3?C.g:t==4||t==5?C.a:C.d});
   const luk=(x,d)=>edge(d,15,()=>{const X=abs(md(x,22)-11),Y=abs(d-7),m=X*.62+Y;return m<1.4?C.k:m<3.2?C.g:m<4.2?C.k:(m<6.9&&(X%4<2||m<5.6))||(X>8&&Y<1)?C.i:C.d});
   const chit=(x,d)=>edge(d,11,()=>{const m=abs(md(x,14)-7)*.62+abs(d-5),n=abs(md(x+7,14)-7)*.62+abs(abs(d-5)-4);return m<1.2?C.g:m<4?C.a:n<2.6?C.d:C.g});
   const bead=(x,d)=>d==1||d==2?(md(x,4)<2?C.i:C.d):C.d;
   const seq=[[4,bead],[17,coin],[4,bead],[23,khm],[4,bead],[11,chit],[4,bead],[13,zig],[4,bead],[21,net],[4,bead],[19,san],[4,bead],[15,luk],[4,bead],[17,moth]],tot=seq.reduce((a,s)=>a+s[0],0);
   /* the hooks lie in the middle; the other bands follow in the weaver's own order, not mirrored */
   const up=[[4,bead],[19,san],[4,bead],[17,moth],[4,bead],[15,luk],[4,bead],[21,net],[4,bead],[11,chit]],ut=up.reduce((a,s)=>a+s[0],0);
   B.fn((x,y)=>{if(abs(y)<=12)return hooks(x,y+12);if(y>0){let q=md(y-13,tot);for(const[H,f]of seq){if(q<H)return f(x,q);q-=H}}let q=md(-y-13,ut);for(const[H,f]of up){if(q<H)return f(x+5,q);q-=H}});B.end(.05)}
  const lz=(x,y,z)=>{const a=x+y+(z>>1)+5000*z,b=x-y+(z>>1)+5000*z,f=a%z,k=b%z;return[floor(a/z)-5000,floor(b/z)-5000,min(f,k,z-1-f,z-1-k)]};
  if(v==0){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;B.line(2,C.k);B.line(4,C.g);B.band(6,8,(q,d)=>md(q+d,8)<4?C.k:C.i);B.line(1,C.k);B.line(3,C.g);B.line(1,C.a);yield;
   const z=10,m0=W?6:9,Str=[C.b,C.k,C.a,C.b,C.c],Eye=[C.w,C.i,C.i,C.w,C.i];
   B.fn((x,y)=>{const[i,j,e]=lz(x,y,z),m=max(abs(i),abs(j));if(e<1)return C.g;let c=C.a,h=C.g;
    if(m>=m0&&m<m0+5){c=Str[m-m0];h=Eye[m-m0]}else if(md(i,4)==0||md(j,4)==0){c=C.k;h=C.i}else if(md(i,4)==2&&md(j,4)==2)h=C.b;
    return e<2?(c==C.k?C.g0:c):e<4&&(e<3||c!=C.k)?c:h});B.end(.055)}
  if(v==1){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;B.line(1,C.k);B.band(4,6,(q,d)=>(q<3)==(d<2)?C.b:C.i);B.line(1,C.d);B.line(W?13:8,C.g);B.line(1,C.d);yield;
   const loz=(x,d,per,H,c,bg,k)=>{const e=abs(md(x,per)-per/2)/(per/2)+abs(d-(H-1)/2)/(H/2);return e<k?C.a:e<.92?c:bg};
   const zig=(x,d,H,a,b,bg)=>{const e=d-abs(md(x,12)-6)*(H-5)/6;return e>=0&&e<2?a:e>=3&&e<5?b:bg};
   const dots=(x,d)=>md(x,4)<2&&d>0&&d<3?C.i:C.k;
   const dash=(x,d,H)=>{const q=md(x,30);return d<2||d>H-3?C.g:q<20?(q%4<2?(q%8<4?C.d:C.a):C.g):q>23&&q<27&&abs(d-(H-1)/2)<2?C.i:C.g};
   const seq=[[9,(x,d)=>zig(x,d,9,C.i,C.a,C.g)],[4,dots],[13,(x,d)=>dash(x,d,13)],[4,dots],[9,(x,d)=>zig(x,8-d,9,C.a,C.i,C.w)],[1,()=>C.k],[11,(x,d)=>loz(x,d,16,11,C.i,C.d,.35)],[1,()=>C.k],[4,()=>C.g],[4,dots],[13,(x,d)=>dash(x+15,d,13)],[4,dots]],tot=seq.reduce((a,s)=>a+s[0],0);
   B.fn((x,y)=>{const a=abs(y);
     if(a<17){if(a==0)return C.i;const d=a-1,e=abs(md(x,26)-13)/13+abs(d-7)/7.5,h=abs(md(x+13,26)-13)/13+abs(d-7)/7.5;if(a>14)return a>15?C.k:md(x,4)<2?C.i:C.d;return e<.22?C.g:e<.34?C.k:e<.8?C.i:e<.92?C.d:e<1.02?C.i:h<.2?C.a:C.d}
     if(a<21)return abs(md(x,8)-4)<=20-a?C.i:C.d;
     let q=md(a-21,tot);for(const[H,f]of seq){if(q<H)return f(abs(x),q);q-=H}});B.end(.05)}
  if(v==2){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;B.line(1,C.k);B.band(7,10,(q,d)=>md(q+d,10)<3&&d>0&&d<6?C.i:C.c);B.line(1,C.k);B.line(4,C.c);B.band(3,6,(q,d)=>d==1&&q>1&&q<4?C.i:C.c);B.line(1,C.k);yield;
   const z=9,n=17,hn=8,col=[C.a,C.b,C.b,C.a,C.g,C.b,C.a,C.b,C.g],eye=[C.b,C.w,C.w,C.b,C.a,C.s,C.g,C.a,C.b],sh=W?76:0;
   B.fn((x,y)=>{const[i,j,e]=lz(W?abs(x)-sh:x,y,z),a=md(i+hn,n)-hn,b=md(j+hn,n)-hn,m=max(abs(a),abs(b));if(e<1)return C.k;const wh=(m==4||m==8)&&(a+b)%2==0;return e<3?(wh?C.i:col[m]):wh?(e==3?C.c:C.i):m==0?C.i:eye[m]});B.end(.05)}
  if(v==3){const B=loom(g,w,h,p,o),{C}=B;B.line(1,C.k);B.band(7,12,(q,d)=>md(q+d,12)<6?C.d:C.b);B.line(1,C.i);B.line(1,C.k);yield;
   /* crosswise bands: the carpet lies on its side, so they stand upright */
   const wide=(y,d)=>{const m=abs(d-8),q=abs(md(y+11,22)-11),e=q+m*1.15;if(d==0||d==16||e<2)return C.k;if(e<4.5)return C.g;if(e<6)return C.k;if(e<8.6)return md(floor((y+11)/22),2)?C.w:C.i;const r=md(y,22),k=min(r,22-r);return(k<1&&m>3&&m<7)||(k<4&&k>0&&m==6)||(k==3&&m==5)?C.i:C.d};
   const comb=(y,d)=>d==0||d==12?C.k:d==6?C.a:md(y,4)<2?(md(floor(y/4),4)<2?C.s:C.a):C.g;
   const dots=(y,d)=>md(y,4)<2&&(d==1||d==2)?C.i:C.k;
   const zig=(y,d)=>{const t=abs(d-1-abs(md(y,14)-7));return t<1?C.a:t<2.1?C.b:C.g};
   const small=(y,d)=>{const e=abs(md(y,10)-5)+abs(d-4);return e<1.5?C.k:e<4?C.w:e<5?C.k:C.b};
   const seq=[[17,wide],[4,dots],[13,comb],[10,zig],[4,dots],[9,small],[4,dots],[10,(y,d)=>zig(y,9-d)],[13,comb],[4,dots]],tot=seq.reduce((a,s)=>a+s[0],0);
   B.fn((x,y)=>{let q=md(abs(x)+8,tot);for(const[H,f]of seq){if(q<H)return f(y,q);q-=H}});B.end(.05,1)}
  yield}};
/* a peacock with its tail opened over the back into a triangle that stands on its point */
const PEA=spr(`
a.a.a...aa.aa.aa.aa.aa.aa.aa.a .aaa....aaaaaaaaaaaaaaaaaaaaaa ..a......abbabbabbabbabbabbaa. .aaa.....aaaaaaaaaaaaaaaaaaa. aabaa.....acbacbacbacbacbaa .aaaa.....aaaaaaaaaaaaaaaaa ...aa......abbabbabbabbaa ...aa......aaaaaaaaaaaaa. ...aa.......acbacbacbaa ...aaa......aaaaaaaaaaa ....aa.......abbabbaa ....aaaaaaaaaaaaaaaaa ....aaaaaaaaaaaaaaaa ....aabbcbbcbbaaaaa .....aabbcbbcbaaa ......aaaaaaaaaa .......aaaaaaa ........c...c ........c...c .......cc..cc`);
const wide=(w,h,o)=>!!o.full&&h>w*.5&&h<w*.9;
/* ================================================ 4 Shisheh-dermeh */
designs['shisheh-dermeh']={fa:'شیشه‌درمه قشقایی',en:'Shisheh-dermeh',from:'Firuzabad and the Qashqai lands',type:'shisheh-dermeh',like:['https://jis.ut.ac.ir/article_77305_22ae925acb67532be75bdb9f54a75b06.pdf','https://aaj.semnan.ac.ir/article_2584_98079784dba8bfd469d2313cdebe8fcb.pdf','https://ne-rugsociety.org/spbag-exhibit/qashqai-bag-plate-3/','https://ne-rugsociety.org/spbag-exhibit/qashqai-bag-27/','https://goljaam.icsa.ir/article-1-585-fa.pdf'],tone:['navy','ivory','blue','grey','grey'],
 dyes:[{k:'#141B33',f:'#1B2541',g:'#1B2541',t:'#263152',u:'#141B33',d:'#7A221E',a:'#F0E9D8',b:'#9C2F28',c:'#C0622D',s:'#5E6E3E',t2:'#5A4030',i:'#F0E9D8'},
  {k:'#1B2541',f:'#1B2541',g:'#F0E9D8',t:'#F6F1E4',u:'#DED4BE',d:'#1B2541',a:'#F0E9D8',b:'#A5352B',c:'#C9732F',s:'#2F4A6D',t2:'#5A4030',i:'#F0E9D8'},
  {k:'#1B2541',f:'#1B2541',g:'#1B2541',t:'#263152',u:'#141B33',d:'#2B2320',a:'#F0E9D8',b:'#9C2F28',c:'#C9732F',s:'#5E6E3E',t2:'#5A4030',i:'#F0E9D8'},
  {k:'#1B2541',f:'#1B2541',g:'#F0E9D8',t:'#F6F1E4',u:'#DED4BE',d:'#2B2320',a:'#F0E9D8',b:'#B8482B',c:'#C9732F',s:'#8A8F45',t2:'#5A4030',i:'#F0E9D8'},
  {k:'#2B2320',f:'#222A4C',g:'#222A4C',t:'#2D365C',u:'#1A2140',d:'#5E1F1A',a:'#EAE2CF',b:'#A2352A',c:'#C0622D',s:'#5E6E3E',t2:'#5A4030',i:'#EAE2CF'}],
 draw:function*(g,w,h,p,o){const v=o.v,B=loom(g,w,h,p,o,5/3),{C}=B,W=B.whole,N1=C.k,I1=C.a;
  /* small linked triangles for the narrow stripes */
  const tri=(H,a,b,e=C.k)=>(q,d)=>d<1||d>H-2?e:mid(q,8)<=(d-1)*4/(H-2)?a:b;
  if(v==4){/* the horse cover of the Darreh-Shuri: two panels with a seam, two breast straps, plaited fringe at the lower edge */
   B.line(2,C.k);B.line(2,C.b);B.line(1,C.k);yield;const S=B.side(),tall=h>w,fr=W?24:15,sH=round(S.h*(W?.25:.24)),sw=round(S.w*(W?.2:.22)),F0=S.b-fr,T0=S.t+sH;
   const Q=[[3,()=>C.b],[1,()=>C.k],[9,(q,y)=>mid(md(y,8),8)<=q/2?C.b:C.k],[1,()=>C.i],[5,()=>C.d],[1,()=>C.k],[9,(q,y)=>{const m=mid(md(y,10),10)+abs(q-4);return m<1.6?C.c:m<3.6?C.i:m<4.6?C.k:C.b}],[1,()=>C.k],[4,()=>C.w],[1,()=>C.i],[3,()=>C.b],[1,()=>C.k]].slice(0,W?12:tall?4:8),tot=Q.reduce((a,s)=>a+s[0],0),str=(d,y)=>{for(const[n,f]of Q){if(d<n)return f(d,y);d-=n}};
   /* a lozenge with a butterfly of two dotted triangles; fine dark lines part the rows */
   const tw=(x,y)=>{let X=abs(md(x,20)-10),Y=abs(md(y,24)-12);if(X/10+Y/12>1){X=10-X;Y=12-Y}const m=X*1.2+Y,e=12-m;if(Y<1)return C.k;if(e<2.2)return md(X+Y,4)<1&&e>1?C.i:C.g;if(e<4.4)return C.i;
     /* the butterfly: two triangles, tip to tip */if(Y>=X*1.1+1)return Y==5&&X<1||Y==3&&X<1?C.g:C.i;return X==5&&Y==2?C.i:C.g};
   /* dotted triangles in rows, the other old ground of this weave, in the open neck */
   const tr=(x,y)=>{const q=md(y,12),X=mid(md(x+(floor(y/12)%2?7:0),14),14);return q<1||q>10?C.k:X<=q*.62?(md(x,2)&&q%3==0&&X<q*.62-1?C.d:C.w1):C.d};
   B.fn((x,y)=>{const e=min(x-S.l,S.r-x);
    if(y>F0){const d=y-F0;if(d<2)return C.k;if(d<4)return C.b;if(d<5)return C.k;/* plaits, bound at the head, loose below */const P=9,j=floor(x/P),u=x-j*P,m=abs(u-4),c=['k','b','c','k','w','b'][md(j,6)],en=fr-3-(md(j,2)?0:3);if(d>en)return C.d0;if(d<(W?9:7))return m<2?C.i:C.d0;if(m>(!W||d>en-7?3:2))return C.d0;return d>en-7?(u%2?C[c+(c=='k'?'1':'1')]:C[c]):md(u+d,4)<2?C[c+'1']:C[c]}
    if(y<T0&&e>=sw){const d=min(e-sw,T0-1-y);if(d<1)return C.k;if(d<3)return C.b;if(d<4)return C.i;if(d<6)return C.k;return tr(x,y-S.t)}
    if(e<tot)return str(e,y);if(y<T0){const d=sw-1-e;if(d<1)return C.k;if(d<4)return C.b;if(d<5)return C.k}
    const a=abs(x);if(a<1)return md(y,6)<4?C.c:C.k;if(a<3)return C.k;return tw(a-3,y-T0+12*40)});
   B.end(.05,1)}
  if(v==0){const pw=146;
   B.line(1,C.k);B.line(2,C.b);B.line(1,C.k);B.band(9,8,tri(9,C.i,C.g),0,1);B.line(1,C.b,1);
   /* lengthwise stripes beyond the figured panel */
   const Q=[[2,(d,y)=>C.i],[9,(d,y)=>C.b],[1,()=>C.k],[8,(d,y)=>mid(md(y,8),8)<=d/2?C.i:C.g],[1,()=>C.k],[6,()=>C.w],[2,()=>C.i],[7,()=>C.c],[2,()=>C.k],[7,()=>C.d],[2,()=>C.i],[5,()=>C.s],[1,()=>C.k],[8,(d,y)=>mid(md(y,8),8)<=(7-d)/2?C.i:C.g],[1,()=>C.k],[10,()=>C.b],[2,()=>C.k],[5,()=>C.c]],tot=Q.reduce((a,s)=>a+s[0],0);
   const S=B.side();
   const R=[[27,1],[15,0],[21,2],[15,0]],per=78,row=y=>{let q=md(y+13,per);for(let i=0;i<4;i++){if(q<R[i][0])return[i,q];q-=R[i][0]}};
   B.fn((x,y)=>{const a=abs(x);if(a>pw){let q=(a-pw-1)%tot;for(const[H,f]of Q){if(q<H)return f(q,y);q-=H}}
    const[i,q]=row(y);if(i==0)return I1;if(i==2)return N1;if(q==0||q==14)return i==1?(q?N1:N1):N1;
    /* kalak: hooked figures, light and dark alike */
    const t=mid(md(a+9,18),18),d=i==1?q-1:13-q;return[8,8,7,7,2,2,5,5,8,3,3,1,1][d]>t?(d==1||d==9)&&t<2?I1:N1:I1});yield;
   const y0=[];for(let k=-4;k<=4;k++)y0.push(k*per);
   for(const Y of y0){for(let i=0;i<8;i++)for(const s of[-1,1]){const X=19+i*36;if(X+16<pw){B.sp(PEA,s*X,Y+1,{a:'k',b:'i',c:'k'},{fx:s<0});B.sp(SIB,s*(X+11),Y+8,{a:'k',b:'k',c:'i'})}
      const G=13+i*36;if(G+34<pw+4){B.sp(GOAT,s*G,Y+39,{a:'i',b:'k'},{fx:s>0});B.box(s*(G+19)-8,Y+31,s*(G+19)+8,Y+47,(x,y)=>{const e=star(x-8,y-8,8.6);return e<.24?C.i:e<.5?C.k:e<=1?C.i:0})}}}
   B.box(0,S.t,0,S.b,(x,y)=>y%4<2?C.b:C.k);
   B.end(.04,1)}
  if(v==1){B.line(1,C.k);B.line(3,C.b);B.band(10,10,(q,d)=>d<1||d>8?C.k:mid(q,10)<=(d-1)*5/8?C.i:C.k);B.line(3,C.c);B.line(1,C.k);B.band(6,8,(q,d)=>md(q,8)<4==d<3?C.s:C.i);B.line(1,C.k);B.line(2,C.b);B.line(1,C.k);yield;
   const a=20,b=24;
   B.fn((x,y)=>{const X=abs(md(x,2*a)-a),Y=abs(md(y,2*b)-b),m=X/a+Y/b,X1=m<1?X:a-X,Y1=m<1?Y:b-Y,e=1-X1/a-Y1/b; // 0 on the line, 1 in the heart
    const vx=min(X+abs(b-Y),abs(a-X)+Y);if(vx<2)return I1;if(vx<8)return N1;
    if(e<.15)return N1;if(e<.2)return I1;
    const Q=abs(X1*b/a-Y1);if(Q<2.4&&max(X1,Y1)<9)return X1+Y1<2?I1:N1;
    const far=max(X1/a,Y1/b);return(X1<1.5&&Y1>10&&Y1<14)||(Y1<1.5&&X1>8&&X1<12)?N1:I1});
   B.end(.03,1)}
  if(v==2){B.line(1,C.d);B.line(4,C.b);B.line(1,C.i);B.line(3,C.s);B.line(1,C.i);B.band(7,8,tri(7,C.i,C.g));B.line(2,C.b);B.line(1,C.k);yield;
   const S=B.side(),z=26,br=W?[0]:[-136,136];
   B.fn((x,y)=>{const a=x+y+13+z*500,b=x-y+13+z*500,odd=(floor(a/z)+floor(b/z))&1,f=a%z,k=b%z,n=z-1,ef=min(f,n-f),ek=min(k,n-k),e=min(ef,ek),al=ef<ek?abs(k-n/2):abs(f-n/2);
    let c=odd;if(e<4&&(odd?al>5&&al<8:al<3))c^=1;else if(e==5||e==6)c^=1;else if(e>=8)c^=e<10||e>=12?1:0;return c?I1:N1});
   /* the bridge between the two bags, with its closing loops */
   for(const X of br)B.box(X-17,S.t,X+17,S.b,(x,y)=>{const m=abs(x-17);return m<1?C.k:m<5?C.b:m<6?C.i:m<8?C.s:m<9?C.i:m<15?(y%6<3?C.d:md(floor(y/6),2)?C.b:C.i):m<16?C.i:C.k});
   B.end(.035,1)}
  if(v==3){B.line(2,C.k);B.band(9,8,tri(9,C.k,C.i));B.line(2,C.b);B.line(2,C.s);B.line(1,C.k);yield;
   const S=B.side(),A=36,pe=W?124:130;
   B.fn((x,y)=>{const X=abs(md(x+pe,2*pe)-pe)*0+abs(x),t=abs(md(y,2*A)-A),pan=md(floor((X+pe/2)/pe),2);
    /* slim lengthwise lines of yellow-green and orange-red pass through the ripples */
    const q=md(X+t+4,10)<5;const l=md(X,26);if(q)return N1;return l<2?C.s:l>12&&l<15?C.b:I1});
   /* between the ripples stand columns of the small linked figure from the front */
   for(const X of W?[-94,94]:[-152,152])B.box(X-20,S.t,X+20,S.b,(x,y)=>{const m=abs(x-20);if(m>19)return C.k;if(m>17)return C.b;if(m>16)return C.k;y+=S.t;const e=m+abs(md(y,32)-16),r=abs(e-16),u=e>16?32-e:e;return r<2?N1:r<4?I1:u<2?I1:u<6?N1:u<8?I1:(m+y)%2&&r>4&&r<6?N1:r<9?I1:N1});
   B.end(.04,1)}
  yield}};
/* ================================================ 5 Qashqai jajim */
designs['qashqai-jajim']={fa:'جاجیم قشقایی (موج)',en:'Qashqai jajim',from:'Fars, land of the Qashqai',type:'qashqai-jajim',like:['https://www.albertolevi.com/rugs/antique-qashqai-jajim/','https://brianmacdonaldantiquerugs.co.uk/782219/antique-jajim-qashqai-nomads-fars-province-southwest-persia/','https://rugrabbit.com/node/248685','https://www.albertolevi.com/rugs/antique-qashqai-jajim-9/'],tone:['red','gold','saffron','rose'],
 dyes:[{k:'#241E27',f:'#17333A',g:'#A32D25',t:'#B13B32',u:'#8F251E',d:'#241E27',a:'#E8DFCD',b:'#A32D25',c:'#DDB260',s:'#17333A',t2:'#5A2A1C',i:'#E8DFCD'},
  {k:'#1B1F3D',f:'#1B1F3D',g:'#DE9A35',t:'#E6AB52',u:'#C98626',d:'#1B1F3D',a:'#E9E4D6',b:'#A92C35',c:'#DE9A35',s:'#1D5B4F',t2:'#1D4F85',i:'#E9E4D6'},
  {k:'#1F2028',f:'#6E1F19',g:'#8E2A22',t:'#9E392F',u:'#7B231C',d:'#1F2028',a:'#E6DCC6',b:'#8E2A22',c:'#DE9F40',s:'#8A857E',t2:'#C98A80',i:'#E6DCC6'},
  {k:'#2B1A1E',f:'#7E1626',g:'#B81F35',t:'#C23247',u:'#A71A2E',d:'#2B1A1E',a:'#E3A02B',b:'#A8301F',c:'#E3A02B',s:'#2F7F78',t2:'#6E2416',i:'#EFD9A8'}],
 draw:function*(g,w,h,p,o){const v=o.v,B=loom(g,w,h,p,o),{C}=B,W=B.whole;
  /* thin cross lines at both ends, overcast sides */
  const ends=(l,over)=>{B.band(3,6,(q,d)=>md(q+d,6)<3?over[0]:over[1],0,2);for(const[n,c,e]of l)B.band(n,4,(q,d)=>e&&q<2?e:c,0,1)};
  if(v==0){
   const L=[[7,C.w],[1,C.s],[11,C.a,1],[13,C.k],[14,C.b],[2,C.a],[10,C.k],[12,C.a,1],[14,C.b],[2,C.c],[12,C.d],[12,C.c,1],[14,C.s],[13,C.b],[2,C.a],[13,C.s],[12,C.a,1],[14,C.w],[2,C.c]],tot=L.reduce((a,s)=>a+s[0],0);
   const S0=B.side();ends([],[C.b,C.s]);yield;const S=B.side(),en=16;
   const at=(a,y)=>{let q=a%tot,i=0;while(q>=L[i][0])q-=L[i++][0];const P=L[(i+L.length-1)%L.length];let c=L[i][1];
     /* stepped teeth push out of every light stripe into its dark neighbour, in slanting lines of both colours */
     if(P[2]){const t=abs(md(y,10)-5),r=(5-t)*1.7;if(q<r)return q>r-1.8?P[1]:hat(q,y,P[1],c)}
     if(L[i][0]>10){if(q==1||q==L[i][0]-2)return c==C.a?C.i0:c==C.c?C.c0:c==C.b?C.b1:c==C.k?C.k1:c==C.s?C.s1:C.w1;if(L[i][2]&&abs(q-5)<1.1&&md(y,6)<3)return c==C.a?C.b:C.w;if(!L[i][2]&&c!=C.k&&abs(q-6.5)<1&&q>5)return md(y,4)<2?C.a:0||c}
     return c};
   B.fn((x,y)=>{const a=abs(x),e=min(y-S.t,S.b-y);if(e<en){if(e==0||e==4||e==5||e==11||e==12||e==15)return C.k;if(e<4)return C.b;if(e<11){return md(floor(a/4)+floor(e/3),2)?[C.b,C.s,C.w][md(floor(a/8),3)]:C.a}return C.c}
     if(a==0)return md(y,6)<4?C.k:C.a;return at(a-1,y)});
   B.end(.05,1)}
  if(v==1){ends([[1,C.k],[3,C.b,C.a],[1,C.k],[3,C.a,C.w],[1,C.k],[3,C.b,C.a],[1,C.k]],[C.b,C.s]);yield;
   const cw=W?26:27,Hh=W?47:46,am=7.5,cols=[C.k,C.b,C.a,C.w,C.c,C.s,C.b,C.c,C.w,C.b,C.a,C.s,C.c],zz=y=>{const t=md(y,Hh)/Hh;return(t<.5?t:1-t)*4-1},hd=[[C.b,C.a],[C.a,C.b],[C.k,C.c],[C.w,C.a],[C.c,C.k],[C.s,C.a]];
   const bx=(i,y)=>(i-.5)*cw+am*zz(floor(y/2)*2+(md(i,2)?Hh/2:0));
   B.fn((x,y)=>{let i=round(x/cw);if(x<bx(i,y))i--;else if(x>=bx(i+1,y))i++;const c=cols[md(i,13)],l=x-bx(i,y),r=bx(i+1,y)-x,e=min(l,r),o1=cols[md(i+(l<r?-1:1),13)];
     const yc=md(i,2)?Hh/2:0,yy=md(y-yc+Hh/2,Hh)-Hh/2,j=round((y-yc-yy)/Hh),X=abs(x-i*cw),Y=abs(yy),m=X+Y;
     const h=pick(i+20,j+20,7),q=hd[h%6];
     if(m<11&&h!=6){const A=q[0]==c?C.k==c?C.a:C.k:q[0],D=q[1]==c?C.b==c?C.k:C.b:q[1];if(m<2)return A;if(m<5)return D;if(m<7)return A;if(m<8)return D;if(m<10&&(X%3==0||Y==0))return D}
     else if(h==6&&m<5)return m<2?c:q[0]==c?C.a:q[0];
     if(e<1)return C.k;if(e<5&&abs(zz(y+(md(l<r?i:i+1,2)?Hh/2:0)))>.25)return hat(x,y,c,o1);return md(x+y,4)<1&&md(y,2)?(c==C.k?C.k1:c):c});
   B.end(.05,1)}
  if(v==2){ends([[1,C.k],[2,C.a],[4,C.b,C.a],[2,C.a],[1,C.k]],[C.k,C.c]);yield;
   const L=[[27,C.d,C.s,C.a],[2,C.a],[42,C.b,C.w,C.a],[2,C.a],[48,C.c,C.g,C.a],[2,C.a],[42,C.b,C.w,C.a],[2,C.a],[27,C.d,C.s,C.a]],tot=L.reduce((a,s)=>a+s[0],0),bh=W?62:56;
   B.fn((x,y)=>{const a=abs(x);if(a==0)return md(y,6)<4?C.k:C.b;let q=(a-1)%tot,i=0;while(q>=L[i][0])q-=L[i++][0];const[Z,c,c2]=L[i];if(Z==2)return C.a;
     const yy=md(y+(x>0?3:-2)+bh/2,bh);if(yy<8){if(yy==0||yy==7)return C.k;if(yy==3||yy==4)return c;return md(a,4)<2?C.a:C.b}
     const half=(bh-8)/2,ly=(yy-8)%half,dy=abs(ly-(half-1)/2),Dm=Z==27?18:Z*.43,r=floor((1-dy/(half/2))*Dm/2)*2;
     const e=Z==27?(i==0?27-1-q:q):min(q,Z-1-q);
     if(e<r-1.5){const k=r-e;return k<4?C.a:k<5.5?c:e<r*.32?(e<r*.14?c:C.a):hat(a,y,c2,c)}if(e<r+.5)return C.k;
     if(c==C.c&&half>20){const X=abs(q-Z/2+.5),Y=abs(yy-8-half);if(X+Y<5)return X+Y<2?C.b:C.s}
     return md(a+y,5)==0?(c==C.d?C.k1:c==C.b?C.b1:C.c1):c});
   B.end(.05,1)}
  if(v==3){ends([[2,C.s],[1,C.k],[3,C.g],[1,C.b,C.i],[3,C.g]],[C.s,C.g]);yield;
   const S=B.side(),R=rng(11),half=W?98:h>w?20:92,sw=h>w?4:8,n=9,cs=[];let c=C.g,left=0;for(let i=0;i<700;i++){if(--left<0){left=1+R()*8;const r=R();c=r<.45?C.g:r<.62?C.t:r<.8?C.u:r<.93?C.g:C.b}cs.push(c)}
   const seam=[C.a,C.g,C.b,C.b,C.b,C.w,C.b,C.g,C.b,C.w,C.w,C.b,C.g];
   B.fn((x,y)=>{const a=abs(x);if(a<13)return a==0&&md(y,5)<1?C.k:seam[a]==C.a?C.g1:seam[a];
     const q=a-half;let c;if(q<0){c=cs[a];if(half-a<3)c=half-a==2?C.k:C.g}else if(q<n*(sw+1)){const i=q/(sw+1)|0,d=q%(sw+1);c=i%2?C.c:C.k;if(d==sw)return C.k;if(d==0)c=i%2?C.c1:C.k1;if(i%2&&d==sw-1)c=C.c0}else{c=cs[(a*2)%600];if(q-n*(sw+1)<2)c=C.a}
     return md(a+y,4)<1?(c==C.g?C.u:c==C.t?C.g:c==C.c?C.c0:c==C.k?C.k1:c==C.u?C.g0:c):c});
   B.end(.045,1)}
  yield}};
/* ================================================ 6 Malband */
designs['malband']={fa:'مال‌بند (وریس)',en:'Malband pack bands',from:'The Zagros, Lorestan to Fars',type:'malband',like:['https://rjohnhowe.wordpress.com/2020/03/29/fred-mushkat-on-warp-faced-textiles-of-the-nomads-of-iran/','https://aaj.semnan.ac.ir/article_2584_98079784dba8bfd469d2313cdebe8fcb.pdf','https://rjohnhowe.wordpress.com/2014/01/12/mike-tschebull-on-bags-from-sw-and-ne-iran/','https://jis.ut.ac.ir/article_62827_ea84cbe047b3f33ed79a02cd264cb22b.pdf','https://rjohnhowe.wordpress.com/2010/07/29/mike-tschebull-on-transport-and-storage-bags-from-southwest-iran/'],tone:['navy','red','blue','black','ivory'],
 dyes:[{k:'#141B33',f:'#1F2A4A',g:'#1F2A4A',t:'#28355A',u:'#18213C',d:'#18213C',a:'#C0622D',b:'#A03A2A',c:'#D07A3C',s:'#4F6B4A',t2:'#8E2A25',i:'#E9DEC4'},
  {k:'#161E38',f:'#7A221E',g:'#8E2A25',t:'#9C3831',u:'#7A221E',d:'#1F2A4A',a:'#E9DEC4',b:'#1F2A4A',c:'#C99A3C',s:'#2F4A6D',t2:'#C0622D',i:'#F3ECDA'},
  {k:'#2B1E18',f:'#22385A',g:'#2F4A6D',t:'#3B5A82',u:'#263E5E',d:'#4A3428',a:'#E9DEC4',b:'#8E2A25',c:'#C99A3C',s:'#4A3428',t2:'#C0622D',i:'#F0E8D4'},
  {k:'#23201F',f:'#23201F',g:'#E9E1CE',t:'#F1EBDC',u:'#D6CCB4',d:'#23201F',a:'#E9E1CE',b:'#23201F',c:'#4A443F',s:'#3A3532',t2:'#6A625A',i:'#F1EBDC'},
  {k:'#1F1A1C',f:'#7A1F20',g:'#E9E1CE',t:'#F1EBDC',u:'#D8CEB6',d:'#232F52',a:'#D0A238',b:'#A62D2A',c:'#D0A238',s:'#4A3428',t2:'#A62D2A',i:'#F3ECDA'}],
 /* bands lie side by side as they were tied and stored: a broad one in the middle, slimmer ones above and below */
 draw:function*(g,w,h,p,o){const v=o.v,B=loom(g,w,h,p,o),{C}=B,W=B.whole;
  const plait=(a,b)=>B.band(6,8,(q,d)=>{const m=abs(d-2.5);return md(q+m*1.6,8)<4?a:b},0,2);
  if(W){plait(C.a,C.k);B.line(2,C.k);B.band(4,8,(q,d)=>md(q+d,8)<4?(v==3?C.a:C.w):C.k,0,1)}
  const S=B.side(),core=[];let Hs=W?[73,30,40]:[73,30,34];
  const rows=[];let y=-(Hs[0]>>1);rows.push([y,Hs[0],0]);let up=y,dn=y+Hs[0],k=1;while(dn<=S.b){const H=Hs[1+(k-1)%2];const HH=(S.b+1-dn)<H+14?S.b+1-dn:H;rows.push([dn,HH,k]);dn+=HH;k++}k=1;while(up>S.t){const H=Hs[1+(k-1)%2];const HH=(up-S.t)<H+14?up-S.t:H;rows.push([up-HH,HH,-k]);up-=HH;k++}
  const inside=(fn)=>rows.forEach(([Y,H,k])=>B.box(S.l,Y,S.r,Y+H-1,(x,d)=>{const e=min(d,H-1-d);return e<1?C.k:fn(x+S.l,d,H,k,e,d>H/2)}));
  if(v==4){/* the horned beast with eyes and nose, and hooked lozenges, between saw teeth in red and yellow */
   inside((x,d,H,k,e,low)=>{const big=k==0,E=big?11:abs(k)%2?6:H>35?8:5;if(e<(big?3:2))return md(x+(low?-e:e),6)<3?C.w0:C.k;/* twined edge */if(e<(big?4:2))return C.k;
     if(e<E-1){const f=e-(big?4:2),n=E-1-(big?4:2),z=big?10:6;return mid(md(x,z),z)<(n-f)*z/2/n?C.b:C.c}if(e<E)return C.k;return md(x*3+d*5,29)==0?C.t:md(x+d*3,37)==0?C.u:C.g});yield;
   for(const[Y,H,k]of rows){if(H<28)continue;const big=k==0,c=Y+((H-1)>>1),odd=abs(k)%2,P=big?(W?62:59):odd?28:36,n=ceil(max(-S.l,S.r)/P)+1;for(let i=-n;i<=n;i++){const X=i*P+(big||W&&!odd?0:P>>1),j=md(i+k,2);if(X-(big?27:13)<S.l||X+(big?27:13)>S.r)continue;
     if(big){if(j==0)B.sp(BEAST,X,c+1,{a:md(i,4)?'d':'s',b:'c',n:'b'},{z:2,fx:X>0});else{hooked(B,X,c,19,[[4,'b'],[2,'i'],[4,'d'],[2,'c'],[9,'b']],'b',5);for(const s of[-1,1])for(const u of[-1,1])B.sp(SIB,X+s*20,c+u*20,{a:s*u>0?'d':'s',b:'c',c:'b'})}}
     else if(odd)hooked(B,X,c,H>33?8:7,[[2,j?'d':'b'],[1,'i'],[2,j?'b':'d'],[9,'c']],j?'d':'b',4);
     else if(j)B.sp(BEAST,X,c,{a:md(i,4)==1?'s':'d',b:'c',n:'b'},{fx:X>0});else hooked(B,X,c,H>35?9:8,[[2,'b'],[1,'i'],[2,'s'],[9,'c']],'b',4)}}
   B.end(.05)}
  if(v==0){const SS=['.aaaa.','aa..aa','aaa...','..aaa.','...aaa','aa..aa','.aaaa.'];
   inside((x,d,H,k,e,low)=>{const big=k==0,E=big?12:abs(k)%2?7:9;if(e<2)return C.b;if(e<3)return C.k;if(e<E-1){if(big||E==9){const q=md(x,18),t=q%9,r=e-3;if(r>6)return 0||C.g;if(E==9&&r>4)return C.g;const row=SS[E==9?[0,2,3,4,6][r]:r];const c=t<6?row&&row[q<9?t:5-t]:'.';return c=='a'?(q<9?C.b:md(floor(x/18),2)?C.s:C.c):C.g}return md(x+(low?-e:e),8)<4?C.s:C.g}if(e<E)return C.b;return md(x*3+d*5,29)==0?C.t:C.g});yield;
   const M=[[TREE,{a:'a',b:'a',c:'a'}],[SCORP,{a:'a',b:'c',c:'g'}],[IBEX,{a:'a',b:'g'}],['star'],[ELI,{a:'a',b:'g',c:'a'}],[CYP,{a:'a',b:'g',c:'a'}],[BIRD,{a:'a',b:'g',c:'a'}],['snake'],[CAMEL,{a:'a',b:'g',c:'g'}],['loz']];
   const st=(X,Y,r,z)=>B.box(X-r,Y-r,X+r,Y+r,(x,y)=>{const e=star(floor(abs(x-r)/z)*z,floor(abs(y-r)/z)*z,r);return e<=1?(e<.22?C.a:e<.42?C.g:e<.66?C.a:e<.78?C.g:C.a):0});
   const lo=(X,Y,r,z)=>B.box(X-r-6,Y-r,X+r+6,Y+r,(x,y)=>{x=floor(abs(x-r-6)/z);y=floor(abs(y-r)/z);const m=x+y,n=r/z;return m>n?(y<2&&x<n+3&&x>n)||0?C.a:0:m>n-2?C.a:m>n-4?C.g:m>n-6?C.a:m>2?C.g:C.a});
   const sn=(X,Y,r,z)=>B.box(X-r-8,Y-r,X+r+8,Y+r,(x,y)=>{x=floor((x-r-8)/z);y=floor((y-r)/z);const t=abs(md(x+4,16)-8)-4;return abs(y-t*1.2)<2?(abs(y-t*1.2)<.8&&md(x,3)==0?C.g:C.a):0});
   const place=(m,X,Y,z,i)=>{if(m[0]=='star')st(X,Y,z>1?23:9,z);else if(m[0]=='loz')lo(X,Y,z>1?22:8,z);else if(m[0]=='snake')sn(X,Y,z>1?20:8,z);else B.sp(m[0],X,Y,m[1],{z,fx:i%2})};
   for(const[Y,H,k]of rows){const big=k==0,c=Y+(H>>1),P=big?58:26,n=ceil(max(-S.l,S.r)/P);for(let i=-n;i<=n;i++){const X=i*P;if(X-(big?28:12)<S.l||X+(big?28:12)>S.r)continue;
     if(big)place(M[md(i*3+1,10)],X,c,2,i);else if(H>33)place([M[3],M[8],M[9],[FLOW,{a:'a',b:'g',c:'a'}],[HORN,{a:'a'}],M[8]][md(i+k,6)],X,c,1,i);else place([['star'],['loz']][md(i,2)],X,c,1,i)}}
   B.end(.05)}
  if(v==1){const W=B.whole||h>w,P=W?66:74,kind=x=>{const j=W?round(x/P):floor(x/P),X=W?x-j*P:x-j*P-P/2,q=W?abs(j):x<0?-1-j:j;return[q,X]};
   const dash=(x,d)=>{const r=floor(d/2),q=md(x+r*3,12);return q<7?(d%2||q%6?C.a:C.a):C.d},fig=(x,d,H)=>{const q=abs(md(x,18)-9),yy=md(d-1,27);/* small upright bushes of the same dashes */const u=yy;return u<2?C.a:u>24||u<5?C.d:q<1||(q<8&&md(u+q,6)<2)?C.a:C.d};
   inside((x,d,H,k,e,low)=>{const big=k==0,E=big?9:6;if(e<2)return C.g;if(e<3)return C.a;if(e<E-1)return md(x+(low?-e:e),8)<4?C.a:C.d;if(e<E)return C.k;
     if(!big)return md(k,2)?dash(x,d):((q,m)=>{const r=(H-2*E)/2,t=abs(md(x,2*r)-r)+abs(d-(H-1)/2);return t<r*.3?C.g:t<r*.5?C.a:t<r*.92?C.d:t<r*1.1?C.a:C.g})();
     const[j,X]=kind(x),m=abs(X);if(m>P/2-2)return m>P/2-1?C.k:C.c;if(j%3==(W?0:1))return md(x*3+d*7,23)==0?C.g1:C.g;return j%3==(W?1:2)?fig(X+9,d-6,H):dash(x,d)});yield;
   /* cowries laid end to end round a red cloth, a ring of buttons inside */
   const COW=['.iii.','iiiii','iikii','iikii','iikii','iiiii','.iii.'],COWH=['.iiiii.','iiiiiii','iikkkii','iiiiiii','.iiiii.'],BUT=['.iii.','iiiii','ikiki','iiiii','.iii.'],BIG=['..iii..','.iiiii.','iikikii','iiiiiii','iikikii','.iiiii.','..iii..'];
   const J=ceil(max(-S.l,S.r)/P)+1;for(let j=-J;j<=J;j++){const X=W?j*P:j*P+P/2;const q=W?abs(j):j<0?-1-j:j;if(q%3!=(W?0:1))continue;const a=P/2-7,b=22;
    for(let i=-3;i<=3;i++){const x=round(X+i*(a*2-6)/7.4);for(const s of[-1,1])B.sp(COWH,x,s*b,{})}for(let i=-2;i<=2;i++)for(const s of[-1,1])B.sp(COW,round(X+s*(a-1)),i*8,{});
    for(let i=0;i<10;i++)B.sp(BUT,round(X+13*sin(i*TAU/10)),round(-13*cos(i*TAU/10)),{},{out:'d'});B.sp(BIG,round(X),0,{},{out:'d'});for(const s of[-1,1])for(const t of[-1,1])B.sp(BUT,round(X+s*18),t*13,{i:'c'},{out:'d'})}
   B.end(.05)}
  if(v==2){
   inside((x,d,H,k,e,low)=>{const big=k==0,E=big?9:5;if(e<2)return C.b;if(big&&e<E-1)return e<3?C.k:abs(md(x,8)-3.5)<e-2.5?C.b:C.c;if(e<E)return e<E-1&&!big?(md(x,6)<3?C.c:C.d):C.k;
     const hh=H-2*E,P=big?100:2*round(hh*1.3),q=md(x,P),t=abs(q-P/2)/(P/2),am=hh/2-(big?5:2.5),dy=d-(H-1)/2,s=big?2:1,f=u=>{const z=(abs(md(u+P/2-P/2,P)-P/2)/(P/2)-.5)*2;return max(-1,min(1,z*1.75))*am},y0=f(floor(q/s)*s),r=(dy-y0)*(abs(y0)<am-.5?.72:1),a=abs(r),z=big?1:.55;
     const tooth=md(x+d*0,big?6:4)<(big?3:2);
     if(a<.9*z+.2)return C.c;if(a<3.2*z)return r<0?C.b:C.d;if(a<5.4*z)return tooth?(r<0?C.b:C.d):r<0?C.d:C.b;if(a<6.6*z)return C.c;if(a<7.6*z)return C.k;
     const up=r<0,j=floor((x+(up?P/2:0))/P),light=up?md(j,2)==0:md(j,2)==1,cx0=up?0:P/2,X=abs(up?min(q,P-q):q-P/2)*1,Y=up?d-E:H-1-E-d,c=light?C.a:C.g,m=X*.62+Y;
     if(!big)return m<3?C.b:m<5?C.c:c;
     return m<5?C.c:m<7?C.k:m<13?C.b:m<14.5?(light?C.g:C.a):m<16?C.k:m<24?c:m<25.6?(light?C.d:C.a):md(floor(X)+Y,6)<1&&m>27?(light?C.a0:C.t):c});
   B.end(.045)}
  if(v==3){
   inside((x,d,H,k,e,low)=>{const big=k==0,E=big?14:abs(k)%2?8:9;if(e<(big?4:2))return C.k;if(e<(big?5:3))return C.a;if(e<E-2)return md(x+(low?e:-e)*1.4,8)<4?(md(e,3)==0&&0?C.k1:C.a):C.k;if(e<E-1)return C.k;if(e<E)return C.a;
     const hh=H-2*E;if(abs(k)%2==1){/* breast band: slanting bars that meet */const m=abs(d-(H-1)/2);return m<1?C.a:md(x+m*1.3,10)<5?C.a:C.k}
     const z=hh/3,q=big?z*1.25:z*1.4,X=abs(md(x,2*q)-q)/q,Y=abs(md(d-(H-1)/2+z,2*z)-z)/z;let m=X+Y,mm=m<1?m:2-m; /* point to point */
     const f=1-mm;return mm>.86?C.k:mm>.52?C.a:mm>.44?C.k:mm>.26&&big?C.k:mm<.13&&big?C.a:C.k});
   B.end(.035)}
  yield}};
/* a lozenge with hooks on every side; L: colours of its rings from the rim inwards */
const hooked=(B,X,Y,r,L,hc,gap=5)=>{const{C}=B;for(const sx of[-1,1])for(const sy of[-1,1])for(let t=2;t<=r-1;t+=gap){const x=r-t+1;for(let i=0;i<4;i++)B.set(X+sx*(x+i),Y+sy*t,C[hc]);for(let i=1;i<3;i++)B.set(X+sx*(x+3),Y+sy*(t-i>0?t-i:0),C[hc])}
 B.box(X-r,Y-r,X+r,Y+r,(x,y)=>{const m=abs(x-r)+abs(y-r);if(m>r)return 0;const q=r-m;let s=0;for(const[n,c]of L){s+=n;if(q<s)return C[c]}return C[L[L.length-1][1]]})};
const BOT=spr(`
.......aaa... ......aaaaa.. .....aa..aaa. .....a....aa. ....aa...aaa. ...aaa..aaa.. ..aaaabaaa... .aaabbbaaa... .aabbcbbaa... aaabcccbaa... aaabbcbbaa... aaaabbbaaa... .aaaaaaaa.... ..aaaaaa..... ....aa.......`);
const SPID=qua(`
....aaaa...... ...aa..aa..... ...a.a..a..... ...aaa..aa.... .........aa... aaaa......aa.a a..aa.....aaaa a.a.aa...aabbb aaa..aaaaabbcc ......aaaabccc .......aaabcci`);
const ROSE=qua(`
...aa..a ..abba.a .abbbaaa .abbabba ..aabbba ...abbcc aaabbcii`);
/* ================================================ 7 Horse cover */
designs['horse-cover']={fa:'جل اسب و روزینی',en:'Horse cover',from:'Fars, Lorestan and Sanandaj',type:'horse-cover',like:['https://jis.ut.ac.ir/article_77305_22ae925acb67532be75bdb9f54a75b06.pdf','http://www.cgie.org.ir/fa/article/240459/%D8%AC%D9%84','https://collections.vam.ac.uk/item/O115745/saddle-cover-unknown/','https://rjohnhowe.wordpress.com/2020/03/29/fred-mushkat-on-warp-faced-textiles-of-the-nomads-of-iran/','https://www.knightsantiques.co.uk/439018/antique-qashqai-tribal-horse-cover-blanket-or-rug-beautifully-decorated-circa-1890/'],tone:['red','green','navy','brown','ivory'],
 dyes:[{k:'#2B211C',f:'#74201B',g:'#9C2F28',t:'#AB3D34',u:'#8A2721',d:'#1F2A4A',a:'#E9DEC4',b:'#C0622D',c:'#2F4A6D',s:'#5E6E3E',t2:'#8A5A3C',i:'#F1E8D3'},
  {k:'#1E2233',f:'#33472F',g:'#9E3530',t:'#AC443E',u:'#8B2B27',d:'#25324D',a:'#E9E1D1',b:'#CFA445',c:'#56704C',s:'#56704C',t2:'#C46A3A',i:'#F2EBDD'},
  {k:'#141C36',f:'#1B2745',g:'#1B2745',t:'#24325A',u:'#151F39',d:'#A5332F',a:'#E9E1D1',b:'#D98F88',c:'#D9B45A',s:'#5C7B4F',t2:'#8E7A9E',i:'#F2EBDD'},
  {k:'#17203A',f:'#3E2A20',g:'#4A3428',t:'#5A4234',u:'#3C291F',d:'#1F2A4A',a:'#E9DEC4',b:'#9C2F28',c:'#C99A3C',s:'#5E6E3E',t2:'#8A5A3C',i:'#F1E8D3'},
  {k:'#2A1E1A',f:'#74201B',g:'#E9DEC4',t:'#F1E8D3',u:'#D9CCAE',d:'#1F2A4A',a:'#9C2F28',b:'#C0622D',c:'#C99A3C',s:'#5E6E3E',t2:'#6A4632',i:'#F4ECDA'}],
 draw:function*(g,w,h,p,o){const v=o.v,B=loom(g,w,h,p,o,2,v==2&&h>w?1:0),{C}=B,W=B.whole;
  if(v==4){/* knotted figures strewn like islands on a plain ivory cloth; dancing women hand in hand along the lower edge, tassels below */
   C.z=num('#DDAE86');B.line(1,C.k);B.band(W?7:5,8,(q,d)=>md(q+d,8)<4?C.a:C.d);B.line(1,C.k);B.line(1,C.c);yield;
   const S=B.side(),tall=h>w,fr=W?17:tall?13:12,H=W?43:tall?36:36,F0=S.b-fr,Y0=F0-H-(W?4:3);
   B.fn((x,y)=>{if(y>=F0){const d=y-F0;if(d<1)return C.k;if(d<3)return md(x,6)<3?C.a:C.c;if(d<4)return C.k;const j=floor(x/7),u=x-j*7,m=abs(u-3),c=['a','d','b','s','w','c'][md(j,6)];return d<6?(m<1?C.k:C.u):m>(d<8?1:2)||d>fr-(md(j,2)?2:3)?C.u:d==8?C.i:u%2?C[c+'1']:C[c]}
     return md(y,3)==0&&md(x+y,6)<2?C.u:md(x*3+y,17)==0?C.t:C.g});
   /* the row of women: the skirts change their dye from one to the next */
   const n=max(3,floor(S.w/(W?25:22))),z=S.w/n,DR=[['a','c','d'],['d','i','b'],['b','d','s'],['s','c','a'],['w','i','d'],['c','a','s']];for(let i=0;i<n;i++){const X=round(S.l+(i+.5)*z-.5);dame(B,X,F0-2,H-(W?1:0),round(z/2),DR[i%6])}yield;
   const SH=mir('.......a ...bb..a ....bb.a .bb..bba ..bb..ba ...bb..a bb..bb.a .bb..bba ..bbb.ba ....bbba ......ba .......a .......a ......aa .....aaa'),TUL=mir('.a..a .aa.a .aaaa .abab ..aab ...aa ....s ss..s .ss.s ..sss ....s ....s'),D=C.t2;
   const M=[[SH,{a:'w',b:'s'}],[GOAT,{a:'a',b:'c'}],[TUL,{a:'a',b:'c'}],[MAN,{w:'k',b:'d',d:'w',i:'c'}],[SH,{a:'w',b:'d'}],[HORSE,{a:'w',b:'a',c:'c'}],[ROSE,{a:'d',b:'a',c:'c'}],[LADY,{b:'d',c:'a'}],[DEER,{a:'d',b:'c'}],[TUL,{a:'b',b:'d'}],[CAMEL,{a:'b',b:'c',c:'d'}],[SH,{a:'k',b:'a'}],[BIRD,{a:'s',b:'c',c:'b'}],[MAN,{w:'w',b:'a',d:'k',i:'c'}],[IBEX,{a:'k',b:'b'}],[ROSE,{a:'a',b:'c',c:'d'}],[LADY,{b:'s',c:'b'}]];
   const top=S.t+2,hh=Y0-top,rows=max(1,round(hh/(W?33:32))),rh=hh/rows,cw=W?36:tall?30:36,m=ceil(max(-S.l,S.r)/cw)+1;let q=0;
   for(let j=0;j<rows;j++)for(let i=-m;i<=m;i++){const r=pick(i+60,j*3+20,97),X=round(i*cw+(j%2?cw/2:0)+(r%5)-2),Y=round(top+(j+.5)*rh+(floor(r/5)%5)-2);const e=M[md(i*7+j*5+(W?3:6),17)];B.sp(e[0],X,Y,e[1],{fx:floor(r/25)%2,out:'u'})}
   yield;const R=rng(4);for(let k=0;k<700;k++){const X=round(S.l+6+R()*(S.w-13)),Y=round(top+4+R()*(hh-8));let ok=1;for(let a=-7;a<8&&ok;a++)for(let b=-7;b<8;b++){const c=B.get(X+a,Y+b);if(c!=C.g&&c!=C.t&&c!=C.u){ok=0;break}}if(ok)B.sp(SIB,X,Y,{a:['a','d','s','b'][k%4],b:['c','a','b','d'][k%4],c:'i'})}
   B.end(.04)}
  if(v==0){B.line(1,C.k);B.band(W?8:5,8,(q,d)=>md(q+d,8)<4?C.b:C.d);B.line(1,C.k);B.line(1,C.a);yield;
   const S=B.side(),st=[[2,C.k],[3,C.s],[1,C.a],[3,C.w],[1,C.k]],sl=W?10:6,bh=W?48:43;
   /* bands from the middle outwards: kalak, peacocks, stars, goats, the lower edge */
   const kal=(x,d,H,a,b)=>{if(d==0||d==H-1)return C.k;const t=mid(md(x-1,18),18),q=[8,8,7,7,2,2,5,5,8,8,3,3,1,1,0][d-1];return q>t?((d==2||d==11)&&t<2?b:a):b};
   const L=[[9,'m'],[sl,'s'],[bh,'p'],[sl,'s'],[23,'t'],[sl,'s'],[23,'g'],[30,'m2']];
   B.fn((x,y)=>{const a=abs(y);let q=a,i=0;while(i<7&&q>=L[i][0])q-=L[i++][0];const t=L[i][1];
     if(t=='m')return kal(x,y+8,17,C.a,C.k);if(t=='s'){let e=q;if(y<0)0;for(const[n,c]of st){if(e<n)return c==C.a&&md(x,4)<2?C.k:c;e-=n}}
     if(t=='p')return md(x*3+a*5,31)==0?C.t:C.g;if(t=='t')return C.d;if(t=='g')return C.w0;return md(x,8)<4?C.b:C.k});yield;
   const y1=9+sl+(bh>>1),T=[{a:'a',b:'c',c:'b'},{a:'d',b:'a',c:'b'},{a:'k',b:'b',c:'a'},{a:'s',b:'a',c:'b'}],one=S.w<130,n=one?1:ceil(max(-S.l,S.r)/70)+1;
   for(let i=0;i<n;i++)for(const s of one?[1]:[-1,1])for(const u of[-1,1]){const X=one?0:s*(38+i*70),q=T[md(i*2+(u>0?1:0)+(s>0?2:0),4)];if(B.sp(PEA,X,u*y1+1,q,{z:2,out:'k',fx:s<0})){
      /* a small goat inside the open tail */const gx=X+s*7;B.box(gx-9,u*y1-11,gx+9,u*y1+2,(x,y)=>C.k&&(y<1||y>12)?0:C[q.a]);B.sp(GOAT,gx,u*y1-4,{a:q.a=='a'?'g':'a',b:q.a},{fx:s>0})}
     if(!one&&(i||s>0))B.sp(FLOW,s*i*70+(i?s*4:0),u*y1+12,{a:'b',b:'a',c:'d'},{out:'k'});B.sp(SIB,s*(18+i*70),u*y1+15,{a:'a',b:'b',c:'k'})}
   const y2=9+sl*2+bh+11,y3=y2+23+sl;for(let i=0;i<9;i++)for(const s of[-1,1])for(const u of[-1,1]){const X=s*(15+i*30);if(i%2==0)B.sp(ROSE,X,u*y2,{a:'a',b:i%4?'b':'g',c:'k'});else B.box(X-9,u*y2-9,X+9,u*y2+9,(x,y)=>{const e=star(x-9,y-9,9.6);return e<.2?C.k:e<.45?C.a:e<.6?C.s:e<=1?C.b:0});B.sp(GOAT,X+(i?0:0),u*y3,{a:i%2?'a':'k',b:'g'},{fx:s>0})}
   for(let y=S.t;y<=S.b;y++)B.set(0,y,md(y,4)<2?C.k:B.get(0,y));B.end(.05)}
  if(v==1){B.line(1,C.k);B.line(2,C.b);B.band(W?11:8,10,(q,d)=>{const H=W?11:8,m=mid(q,10);return m<(d+.5)*5/H?C.g:C.d});B.line(1,C.k);B.band(4,6,(q,d)=>d>0&&d<3&&q>0&&q<5?((q+d)%2?C.a:C.b):C.k);B.line(1,C.k);yield;
   const S=B.side(),nr=W?3:2,z=S.h/nr,nc=W?round((S.w/z-1)/2)*2+1:0,zx=W?S.w/nc:z,G=[['g','d','b'],['d','g','a'],['c','g','b']];
   B.fn((x,y)=>{const X0=W?x-S.l+.5:x+zx/2+zx*60,i=floor(X0/zx)-(W?(nc-1)/2:60),j=floor((y-S.t+.5)/z),X=abs(md(X0,zx)-zx/2)*z/zx,Y=abs(md(y-S.t+.5,z)-z/2),n=z/2,X1=floor(X),Y1=floor(Y),e=n-max(X1,Y1);
     const[g0,m0,h0]=G[md(abs(i)+abs(j),3)];
     if(e<1)return C.k;if(e<3)return md(floor((X1<Y1?X1:Y1)/2),2)?C.a:C[m0];if(e<4)return C.k;
     /* the star with four arms: four lozenges round a heart, light rims */
     const r=n-5,big=X1+Y1,arm=min(abs(X1-r*.52)+Y1*1.25,X1*1.25+abs(Y1-r*.52)),dg=abs(X1-Y1);
     /* every arm ends in a bend to the same side, like a turning wheel */
     const xs=md(X0,zx)<zx/2?-X1:X1,ys=md(y-S.t+.5,z)<n?-Y1:Y1,au=max(X1,Y1),av=X1>=Y1?(xs>0?ys:-ys):ys>0?-xs:xs,h1=max(abs(au-r+1)-1,abs(av-r*.23)-r*.23),h2=max(abs(av-r*.46+1)-1,abs(au-r*.9)-r*.1),hq=min(h1,h2);
     if(av>=0&&hq<1.5)return hq<=.5?C.i:C.k;
     if(big<2.5)return C[h0];if(big<4.5)return C.k;if(arm<r*.12)return C[h0];if(arm<r*.2)return C.k;if(arm<r*.4)return C[m0];if(arm<r*.52)return C.i;if(arm<r*.58)return C.k;
     const cx=X1-r*.66,cy=Y1-r*.66,cd=abs(cx)+abs(cy);if(cd<1.6)return C.i;if(cd<3.4)return C[h0];if(cd<4.4)return C.k;
     if(big>r*1.62&&e>4)return C[m0];if(big>r*1.62-1.2)return C.a;return md(X1+Y1*2,7)==0?C[g0+'1']:C[g0]});
   for(let y=S.t;W&&y<=S.b;y++)B.set(0,y,md(y,4)<2?C.k:B.get(0,y));B.end(.055)}
  if(v==2){const bw=W?13:9,flow=(q,d,H)=>{const y0=H/2-.5+(H/2-2.5)*sin(q/20*TAU),e=abs(d-y0),m1=abs(q-5)+abs(d-(H/2-2)),m2=abs(q-15)+abs(d-(H/2+1));return m1<1||m2<1?C.i:m1<3||m2<3?C.b:e<.8?C.s:C.c0?C.d&&C.t:0};
   B.line(1,C.k);B.band(8,20,(q,d)=>flow(q,d,8));B.line(1,C.c);B.line(1,C.k);
   B.band(bw,26,(q,d)=>{const t=md(q+d,26),c=t<13;const u=t%13;return u<1?C.k:(()=>{const m=abs(u-7)+abs(md(d,7)-3);return m<1.2?C.c:m<2.6?(c?C.d:C.i):c?C.a:C.w})()});B.line(1,C.k);B.line(1,C.c);B.band(8,20,(q,d)=>flow(q,d,8));B.line(1,C.a);B.line(1,C.k);yield;
   const S=B.side(),A=W?S.r*1.12:min(158,max(S.r,-S.l)*1.15),Bb=W?S.b*1.12:h>w?S.b*1.6:86;
   /* small herati: rosette in a lozenge, leaves outside it */
   const HE=(x,y)=>{const X=abs(md(x,24)-12),Y=abs(md(y,20)-10),m=X+Y*1.2,m2=(12-X)+(10-Y)*1.2;return m<1.5?C.c:m<4?C.i:m<5?C.k:m2<1.5?C.c:m2<3.6?C.b:m2<4.6?C.k:abs(m-9)<.8?C.g:(m>5.5&&m<8&&(X<1.5||Y<1.5))?C.b:abs(X-8.5)<1.6&&abs(Y-6)<2.4?(abs(X-8.5)<.7?C.i:C.s):md(x+y,7)==0&&m>10?C.s:C.d};
   const VY=(x,y)=>{const m=abs(md(x,20)-10)+abs(md(y+(md(floor(x/20),2)?0:8),16)-8);return m<1?C.t:m<2?C.t:C.g};
   const Mw=W?1:1;const slit=W?[-70,70]:[-122,122];
   B.fn((x,y)=>{const X=W?abs(x):abs(md(x+230,460)-230),X1=floor((X+1)/3)*3,Y1=floor((abs(y)+1)/3)*3,e=(X1/A+Y1/Bb-1)*A*.62;if(e>9)return HE(x,y);if(e>7)return C.k;if(e>5.5)return C.a;if(e>4.5)return C.k;if(e>1.5)return md(X1/3+Y1/3,2)?C.c:C.s;if(e>0)return C.k;
     return VY(x,y)});
   for(const X of slit)B.box(X-28,-14,X+28,14,(x,y)=>{const a=abs(x-28),b=abs(y-14),m=max(a-14,b);if(m>14)return 0;return m>13?C.k:m>12?C.c:m>11?C.k:m>5?flow(md(a>b+14?y+3:x+2,20),m-5,7):m>4?C.k:m>3?C.a:m>2?C.k:(x+y)%3?C.c:C.c0});
   for(const s of[-1,1])if(W){B.sp(HORN,0,s*26,{a:'b'},{fy:s<0});}
   if(W)for(const s of[-1,1]){B.sp(ROSE,0,s*46,{a:'k',b:'d',c:'i'});}B.sp(ROSE,0,0,{a:'b',b:'d',c:'i'});B.end(.045)}
  if(v==3){B.line(1,C.k);B.line(3,C.b);B.line(1,C.a);B.band(W?9:7,14,(q,d)=>{const H=W?9:7,m=mid(q,14),e=m+abs(d-(H-1)/2)*1.4;return d<1||d>H-2?C.k:e<1.5?C.c:e<3.5?C.a:e<5?C.b:C.d},1);B.line(1,C.a);B.line(2,C.s);B.line(1,C.k);yield;
   const S=B.side(),OY=qua('..aa...a .a..a.aa .a.aa.ab ..aa.abb ....aabc aa.aabcb aaaabcba'),py=W?21:21,px=21,TU=['b','s','c','b','c','s'],fw=[W?100:112,W?152:170];
   B.fn((x,y)=>md(x,3)==0?C.u:C.g);
   for(let j=-6;j<=6;j++)for(let i=0;i<20;i++)for(const s of[-1,1]){const X=s*(11+i*px),Y=round(j*py+(s>0?3:-2));if(abs(X)+8>=fw[0]&&abs(X)-8<=fw[1]&&(!W||Y<0))continue;if(abs(X)<S.r+20||!W)B.sp(OY,X,Y,{a:'a',b:'g',c:'c'})}
   /* tufts of coloured silk on the lower half, between the flowers */
   for(let j=-1;j<=6;j++)for(let i=1;i<20;i++)for(const s of[-1,1]){const X=s*i*px+s*1,Y=round((j+.5)*py+(s>0?3:-2)),c=TU[md(i*2+j,6)];if(Y<(W?0:-99))continue;for(const[a,b,e]of[[0,-2,c],[-1,-1,c],[0,-1,c+'1'],[1,-1,c],[-1,0,c],[0,0,c+'1'],[1,0,c],[-2,1,c],[0,1,c],[2,1,c],[-2,2,c+'0'],[0,2,c+'0'],[2,2,c+'0']])if(Y+3<S.b)B.set(X+a,Y+b,C[e])}
   /* the two breast flaps: a double cloth with crisp reversing figures */
   for(const s of[-1,1]){const x0=s<0?-fw[1]:fw[0],yb=W?-12:S.b;B.box(x0,S.t,x0+fw[1]-fw[0],yb,(x,y)=>{const Wd=fw[1]-fw[0],e=W?min(x,Wd-x,yb-S.t-y):min(x,Wd-x);if(e<1)return C.k;if(e<3)return C.b;if(e<4)return C.a;if(e<5)return C.k;const a=abs(x-Wd/2),b=abs(md(y+(W?0:-S.t+0)-(W?6:0)+16,32)-16),m=a+b,q=min(m,abs(32-m)),z=floor(m/16)%2;const k=q%16;const l=k<3||(k>5&&k<9)||(k>=11&&k<13);return(l!=(m>16))?C.a:C.d})}
   for(let y=S.t;y<=S.b;y++)B.set(0,y,md(y,4)<2?C.b:C.k);B.end(.05,1)}
  yield}};
/* ================================================ 8 Bakhtiari and Lori bags */
designs['bakhtiari-bags']={fa:'خورجین بختیاری و لری',en:'Bakhtiari and Lori bags',from:'Bakhtiari lands in the central Zagros',type:'bakhtiari-bags',like:['http://www.turkotek.com/mini_salon_00017/ms_17_t5.htm','https://www.metmuseum.org/art/collection/search/681582','https://ne-rugsociety.org/spbag-exhibit/luri-bakhtiyari-bag-face-28/','https://rjohnhowe.wordpress.com/2014/09/26/a-potpourri-of-khorjin-saddlebags-by-bob-emry-part-2/','https://rjohnhowe.wordpress.com/2014/01/12/mike-tschebull-on-bags-from-sw-and-ne-iran/'],tone:['ivory','rose','blue','red','brown'],
 dyes:[{k:'#2A1E18',f:'#6E1F1E',g:'#E9DEC4',t:'#F0E7D1',u:'#DDCFB0',d:'#1F2A4A',a:'#8E2A25',b:'#2F4A6D',c:'#C99A3C',s:'#B5534E',t2:'#3A2A20',i:'#F0E9D8'},
  {k:'#24201F',f:'#7A3220',g:'#E9E2D2',t:'#F1EBDE',u:'#DAD1BD',d:'#223A44',a:'#A3482F',b:'#223A44',c:'#C99A3C',s:'#3F5A48',t2:'#3A2A20',i:'#F3EDE0'},
  {k:'#1B2338',f:'#22345A',g:'#2A3F66',t:'#36507E',u:'#213256',d:'#3A2A20',a:'#8E2A25',b:'#E9DEC4',c:'#C99A3C',s:'#B5534E',t2:'#5A4030',i:'#F0E9D8'},
  {k:'#241A17',f:'#6E1F1E',g:'#8E2A25',t:'#9C3831',u:'#7A221E',d:'#1F2A4A',a:'#F0E9D8',b:'#1F2A4A',c:'#C99A3C',s:'#2F4A6D',t2:'#4A3428',i:'#F0E9D8'},
  {k:'#2B211C',f:'#6B1D1A',g:'#8E2A25',t:'#9E3831',u:'#7A221E',d:'#2A3F66',a:'#D9C8A4',b:'#2B211C',c:'#C99A3C',s:'#4C658F',t2:'#4A3428',i:'#E9DEC4'}],
 draw:function*(g,w,h,p,o){const v=o.v,B=loom(g,w,h,p,o),{C}=B,W=B.whole;
  if(v==4){/* the open bag along its length: bridge, mouths with loops, warp-faced faces in long stripes, pile at both ends */
   B.band(5,8,(q,d)=>d>3?C.k:md(q+d,8)<4?C.k:C.a0,0,1);B.band(5,8,(q,d)=>d>3?C.k:md(q+d,8)<4?C.a:C.k,0,2);yield;
   const S=B.side(),tall=h>w,A=tall?min(-S.t,S.b):0,E=W?S.r:214,pl=W?34:28,m1=W?27:-1,
    /* lengthwise stripes: plain ones, and ones whose light and dark warps take turns in dots and chains */
    chain=(x,q,n,a,b)=>{const m=abs(md(x,12)-6)*.7+abs(q-(n-1)/2);return abs(m-(n-1)/2+.6)<.9?a:m<1.2?C.c&&a:b},dots=(x,q,a,b)=>q==1&&md(x,4)<2?a:b,ripple=(x,q,n,a,b)=>md(x+(q%2?3:0),6)<3&&q>0&&q<n-1?a:b,zz=(x,q,n,a,b)=>abs(abs(md(x,2*(n-3))-(n-3))+1-q)<1?a:b,
    L=[[9,(x,q)=>chain(x,q+0,9,C.a,C.k)],[1,()=>C.g],[14,(x,q)=>q==4||q==9?C.u:C.g],[3,(x,q)=>dots(x,q,C.a,C.k)],[12,(x,q)=>q==5||q==6?md(x+q,4)<2?C.s:C.d:C.d],[1,()=>C.k],[7,(x,q)=>zz(x,q,7,C.a,C.g)],[1,()=>C.k],[13,(x,q)=>(q==4||q==8)&&md(x+q,8)<4?C.t:q==6&&md(x,4)<2?C.a0:C.b],[3,(x,q)=>dots(x,q,C.g1,C.k)],[4,()=>C.g],[9,(x,q)=>chain(x,q,9,C.a,C.d)],[4,()=>C.g],[1,()=>C.k],[5,(x,q)=>ripple(x,q,5,C.a,C.k)],[12,()=>C.d],[3,(x,q)=>dots(x,q,C.a,C.k)],[14,()=>C.g]],tot=L.reduce((a,s)=>a+s[0],0);
   const stripe=(x,y)=>{const a0=tall?abs(x):abs(y),al=tall?y:x;let q=md(a0+4,tot);for(const[n,f]of L){if(q<n)return f(al,q)||C.k;q-=n}};
   const fold=E-pl;
   B.fn((x,y)=>{const a=tall?abs(y):abs(x),c=tall?x:y,EE=tall?A:E,fd=EE-pl;
    if(a>=fd&&a<=EE){/* shaggy knotted pile across the full width, in the same three dyes with a touch of yellow */const q=a-fd;if(q<2)return C.k;if(q<4)return md(c,6)<3?C.c:C.g;if(q<5)return C.k;const n=pl-6,P=26,j=floor((c+P/2)/P),X=abs(md(c+P/2,P)-P/2),Y=abs(q-5-n/2),e=(floor(X/2)*2)/(P/2)+(floor((Y+1)/2)*2)/(n/2),sh=pick((x>>1)+400,(y>>1)+400,5)==0;
      const col=e<.18?'c':e<.36?'k':e<.7?(md(j,2)?'g':'d'):e<.86?'k':(md(j,2)?'d':'g');return sh?C[col+(col=='k'?'1':'0')]:C[col]}
    if(a>EE){/* the back: wefts leaning together, a slightly slanting ground */const s=stripe(x,y);return md(x+(y>0?y:-y),7)==0?C.k:s}
    const M0=W?30:tall?999:36;if(a>=M0-8&&a<=M0+3){/* the mouth: a row of dark woven loops */const q=a-M0+8,l=md(c,9);if(q<2)return q?C.a:C.k;if(q>9)return q>10?C.k:C.a;const e=abs(l-4);return e<4&&(e>1||q<4)&&(e<3||q>2)?(e==3||q==2?C.w:C.k):C.g}
    if(a<M0-8&&!tall){/* the bridge: plain cross bars */return a<1?C.k:a<3?C.a:a<4?C.k:a<9?C.d:a<10?C.a:a<11?C.k:md(c,8)<4&&a<14?C.c:a<14?C.k:C.g}
    return stripe(x,y)});
   B.end(.05,tall?0:1)}
  const HH=mir('aa... a.aa. aa.a. ...a. ..aaa ..aba ...aa');
  if(v==0){C.z=num('#D9A077');const gl=num('#CFA08C'),H=W?17:13;B.line(1,C.k);B.line(2,C.a);B.band(4,6,(q,d)=>md(q+d,6)<3?C.b:C.c);B.line(1,C.k);
   B.file(H,C.a,W?16:14,W?16:14,(X,Y,i,n,s)=>B.sp(HH,X,Y,{a:'i',b:'k'},{fy:0}),(X,Y)=>B.box(X-4,Y-4,X+4,Y+4,(x,y)=>{const m=abs(x-4)+abs(y-4);return m<2?C.c:m<4?C.i:m<5?C.k:0}));B.line(1,C.k);B.line(1,C.c);B.line(1,C.k);yield;
   const S=B.side(),ph=W?74:38,dip=W?14:8,P=W?S.w:150,edge=x=>{const m=W?abs(x)/(S.w/2):abs(md(x,P)-P/2)/(P/2),q=W?m:1-m+0;return S.b-ph+round(dip*(q<.3?1:q<.7?(.7-q)/.4:0)/2)*2};
   /* soumak: the red ground glints between the wraps */
   B.fn((x,y)=>md(y,4)==0&&md(x+floor(y/4)*2,5)<2?gl:md(y,4)==2&&md(x,9)==0?C.u:C.g);
   const top=S.b-ph-3-S.t,rows=max(1,round(top/(W?28:26))),rh=top/rows,n=ceil(max(-S.l,S.r)/29)+1;
   for(let j=0;j<rows;j++){const Y=round(S.t+(j+.5)*rh),geese=W?j==2-1&&0||j%3==1:j%2==1;if(j)B.box(S.l,round(S.t+j*rh)-1,S.r,round(S.t+j*rh)+0,(x,y)=>md(x,6)<3?C.a:y?C.b:C.g);
     for(let i=-n;i<=n;i++){const q=md(i+j,4);if(geese)B.sp(GEESE,i*30,Y,{a:['a','b','w','b'][q],b:['b','a','a','c'][q],c:'c'},{});else{const low=rh<28?3:2;if(B.sp(CAMEL,i*29+(W?0:0),Y+low,{a:['w','a','b','a'][q],b:'i',c:['c','b','c','b'][q]},{fx:0}))/* the rider on the hump */B.sp(CRID,i*29+3,Y+low-8,{w:'k',z:'z',b:['b','d','a','w'][q],i:'c',d:['a','c','w','c'][q]},{cut:1})}}}
   yield;
   /* the skirt of knotted pile with its saddle-shaped upper edge */
   B.fn((x,y)=>{const e=y-edge(x);if(e<0)return e>=-1?C.k:0;if(e<2)return C.c;if(e<3)return C.k;if(e<6)return md(floor(x/3),2)?C.i:C.a;if(e<7)return C.k;return md(x*3+y*5,17)==0?C.d1:C.d});
   const cy=S.b-round((ph-(W?0:0))/2)+(W?8:5),cs=W?[0]:[-225,-75,75,225].map(x=>x);
   for(const X0 of W?[0]:S.w<130?[0]:[-562,-412,-262,-112,112,262,412,562].filter(x=>x-48>S.l&&x+48<S.r)){const X=X0,r=W?24:12;B.box(X-r-2,cy-r-2,X+r+2,cy+r+2,(x,y)=>{const m=abs(x-r-2)+abs(y-r-2),e=m/r;return m>r+1?0:m>r?C.k:e>.82?C.i:e>.76?C.k:e>.5?C.a:e>.42?C.c:e>.3?C.k:e>.12?C.i:C.s});
     for(const s of[-1,1])if(W)for(const u of[-1,1])B.sp(BOT,X+s*(u>0?38:44),cy+(u>0?14:-15),{a:u>0?'a':'c',b:'i',c:'b'},{z:u>0?1:1,fx:s<0,out:'i'});else{B.sp(BOT,X+s*22,cy,{a:'a',b:'i',c:'c'},{fx:s<0,out:'k'});B.sp(BOT,X+s*40,cy,{a:'c',b:'i',c:'a'},{fx:s<0,out:'k'})}}
   if(W)for(const s of[-1,1]){const x0=s<0?S.l+3:S.r-75;B.box(x0,S.b-54,x0+72,S.b-3,(x,y)=>{const e=min(x,72-x,y,51-y);return e<1?C.k:e<3?C.a:e<4?C.k:C.i});for(let i=0;i<3;i++)B.sp(ROSE,x0+16+i*20,S.b-40,{a:'k',b:['a','b','c'][s<0?i:2-i],c:'i'});for(let i=0;i<3;i++)B.sp(GOAT,x0+16+i*20,S.b-18,{a:['b','w','a'][s<0?i:2-i],b:'i'},{fx:s<0})}
   B.end(.045)}
  if(v==1){/* two faces of white cotton, the dark plaited rope between them, pile on the outer edges */
   C.z=num('#DDB08C');const H=W?20:13,PL=['c','a','s','d1'];B.line(1,C.k);
   B.file(H,C.w,W?26:18,W?24:18,(X,Y,i,n,s)=>{const r=W?8:5,c=PL[i%4],c2=PL[(i+2)%4];B.box(X-r-2,Y-r,X+r+2,Y+r,(x,y)=>{const m=abs(x-r-2)+abs(y-r);const e=min(m/r,9);return m>r+1?(abs(y-r)==2&&abs(x-r-2)<r+2&&abs(x-r-2)>r-2?C.i:0):m>r?C.k:e>.7?C[c]:e>.5?C.i:e>.24?C[c2]:C.i})},(X,Y)=>B.sp(ROSE,X,Y,{a:'c',b:'a',c:'i'}));B.line(1,C.a);B.line(1,C.k);
   B.band(W?9:7,10,(q,d)=>{const m=mid(q,10);return(d==1||d==2)&&m<4||(d>2&&d<(W?7:6)&&m<1.2)?C.a:(d>4&&m>3.8)?C.d:C.g},0,3);B.line(1,C.k);yield;
   const S=B.side(),rw=W?9:9,ctr=W?[0]:[0,-232,232,-464,464];
   B.fn((x,y)=>md(y,3)==0&&md(x+y,6)<2?C.u:C.g);
   /* face geometry */
   const fc=W?[-67,67]:[-116,116,-348,348].filter(x=>x-60>S.l&&x+60<S.r),fw=W?58:102;
   const smalls=(x,y,H0,k)=>{const q=abs(md(x,12)-6);return k==0?(q+abs(y-3)<3?(q+abs(y-3)<1.2?C.c:C.a):0):k==1?(y<1?C.d:q%3==0&&y<5?C.d:0):(abs(md(x+y,8)-4)<1?C.a:abs(md(x-y,8)-4)<1?C.d:0)};
   const pw=W?36:42,php=W?min(62,S.b-24):S.b-6;
   for(const F of fc){for(const u of[-1,1])if(W){let y=php+5;let k=0;while(y+8<S.b){B.box(F-fw+16,u*y-3,F+fw-16,u*y+3,(x,yy)=>smalls(x-(fw-16),yy,7,k%2?1:0));B.box(F-fw+16,u*(y+6),F+fw-16,u*(y+6),()=>k%2?C.a:C.d);y+=11;k++}}
     /* the upright oblong with its twelve hooked lozenges */
     const ow=pw+8;B.box(F-ow,-php,F+ow,php,(x,y)=>{const e=min(x,2*ow-x,y,2*php-y);return e<1?C.k:e<3?((x+y>>1)%2?C.a:C.i):e<4?C.k:e<7?(md(x+y,6)<3?C.d:C.c):e<8?C.k:C.i});
     const cols=W?3:3,rows=W?4:3,cw=(2*ow-16)/cols,ch=(2*php-16)/rows;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const X=round(F-ow+8+(i+.5)*cw),Y=round(-php+8+(j+.5)*ch),c=(i+j)%2?'d':'a';hooked(B,X,Y,W?9:10,[[3,c],[1,'i'],[2,c=='d'?'a':'d'],[9,'c']],c,4);
       if(i<cols-1&&j<rows-1)B.box(X+round(cw/2)-1,Y+round(ch/2)-1,X+round(cw/2)+1,Y+round(ch/2)+1,(x,y)=>x==1||y==1?C.c:0)}
     /* birds, combs and small animals in the white beside it */
     for(const s of W?[F>0?1:-1]:[-1,1])for(const dx of W?[F>0?S.r-9-F:-S.l-9+F]:[ow+13,ow+35]){const X=F+s*dx,st=W?21:19;for(let j=-6;j<=6;j++){const Y=j*st;if(abs(Y)+9>S.b)continue;const q=md(j+(s>0?1:0)+(dx>ow+20?1:0),4);if(q%2)/* small people between the birds */B.sp(PERS,X,Y,{k:'t2'&&'k',b:q==1?'a':'d',i:'c',c:q==1?'d':'a'});else B.sp(DUCK2,X,Y,{a:['a','d','s','c'][q],b:'i',c:'c'},{fx:s>0})}}}
   for(const X of ctr)B.box(X-rw-9,S.t,X+rw+9,S.b,(x,y)=>{const m=abs(x-rw-9);if(m<rw-3){const t=md(y+m*1.4,9);return t<1?C.k:t<4?C.w1:C.w}if(m<rw-2)return C.k;const q=m-rw+2,t=floor(y/9),u=md(y,9);if(q>10)return C.k;if(u==0||q==0)return C.k;const c=[C.a,C.d,C.c][md(t,3)],e=max(abs(q-5),abs(u-4.5));return abs(q-5)+abs(u-4.5)<2.2?C.i:c});
   B.end(.045)}
  if(v==2){const gu=(q,d)=>{const m=mid(q,10)+abs(d-3);return d<1||d>5?C.k:m<1.5?C.c:m<3?C.b:C.a};B.line(1,C.k);B.line(2,C.a);B.band(7,10,gu,1);B.line(1,C.k);yield;
   const S=B.side(),sk=W?40:24,F0=S.b-sk;
   B.fn((x,y)=>{if(y>F0){const e=y-F0;if(e<2)return C.k;if(e<4)return C.a;if(e<5)return C.k;const q=W?x<0:md(floor(x/112),2)==0,t=md(x+pick(floor(y/3)+30,floor(x/9)+90,5),7);/* shaggy skirt, one half brown, one ivory */return q?(t<1?C.d0:t<3?C.d1:C.d):(t<1?C.b0:C.b)}
     return md(y,6)<1?(md(x,8)<6?C.s:C.a):md(y,6)==3?C.t:C.g});
   /* diamonds at three depths; seen whole, all of them stand inside the guard */
   const Hf=F0-S.t,px=W?min(50,floor((S.r-22)/3)):56,py=W?(Hf-50)/2|0:46,mY=round((S.t+F0)/2),D=[['a','i','c'],['b','a','d'],['c','d','b'],['s','b','a']];
   const R0=B.R;B.R=[2,R0[1],B.N-3,B.oy+F0-1];
   const dm=(X,Y,r,q,lite)=>B.box(X-r,Y-r,X+r,Y+r,(x,y)=>{const ax=floor((abs(x-r)+0)/2)*2,ay=abs(y-r),m=ax+ay,e=r-m;return e<0?0:e<1?C.k:lite?(e<3?C[q[0]]:e<4?C.k:0):e<4?C[q[0]]:e<5?C.k:e<8?C[q[1]]:e<9?C.k:m<3?C[q[1]]:e<14?C[q[2]]:C[q[0]]});
   const n=W?3:ceil(max(-S.l,S.r)/px);yield;
   for(let i=-n;i<=n;i++)for(let j=-3;j<=3;j++){const X=i*px,Y=mY+j*py;if(Y-10<S.t||Y+10>F0)continue;const X2=X+px/2,Y2=Y+py/2;if((W||h>w)&&i<n&&Y2+12<F0+3&&Y2>S.t)dm(X2,round(Y2),13,D[md(i+j,4)],1)}
   for(let i=-n;i<=n;i++)for(let j=-3;j<=3;j++){const X=i*px,Y=mY+j*py;if(Y-22<S.t-1||Y+22>F0+1)continue;dm(X,Y,W?20:22,D[md(abs(i)+abs(j)*2,4)],0)}
   if(!W)for(let i=-n;i<n;i++)for(const u of[-1,1])dm(i*px+px/2,mY+u*round(Hf/2-14),12,D[md(i,4)],0);
   B.R=R0;B.end(.05)}
  if(v==3){B.line(1,C.k);B.band(5,6,(q,d)=>md(q+d,6)<3?C.a:C.d);B.line(1,C.k);B.line(2,C.g);B.line(1,C.c);B.line(1,C.k);yield;
   const S=B.side(),E=W?S.r+1:215;
   /* the open khorjin along its length: bridge with slit panel, striped backs with white panels, pile at the fold, soumak faces */
   const L=[[12,'br'],[6,'lp'],[1,'k'],[W?56:92,'bk'],[1,'k'],[W?17:20,'pl'],[1,'k'],[400,'fc']],face0=L.reduce((a,l,i)=>i<7?a+l[0]:a,0);
   const loz=(x,y,z)=>{const a=x+y+z*500+(z>>1),b=x-y+z*500+(z>>1),f=a%z,k=b%z;return[floor(a/z)+floor(b/z),min(f,k,z-1-f,z-1-k),floor(a/z)-floor(b/z)]};
   B.fn((x,y)=>{const a=abs(x);let q=a,i=0;while(q>=L[i][0])q-=L[i++][0];const t=L[i][1],z=L[i][0];
     if(t=='k')return C.k;
     if(t=='br'){const m=q+abs(md(y,20)-10);return q<2?C.k:m<3?C.c:m<5?C.a:m<7?C.k:m<10?C.d:md(y,20)==0?C.k:C.g}
     if(t=='lp')return md(y,10)<5?(q<1?C.k:C.a):(q<1?C.k:C.w);
     if(t=='bk'){const s=md(q,26);const c=s<9?C.g:s<11?C.k:s<18?C.d:s<19?C.a:s<24?C.w:C.k;return(s==4)&&md(y,4)<2?C.c:s==14&&md(y,4)<2?C.a:c}
     if(t=='pl'){const m=abs(q-z/2+.5)+abs(md(y,22)-11);return m<2?C.i:m<4?C.g:m<5?C.k:m<8?C.c:m<9?C.k:md(y+q,9)==0?C.d1:C.d}
     const[n,e,d]=loz(a-face0-9,y,14);if(q<1)return C.a;if(q<2)return C.k;const cc=[['a','d','c'],['d','c','a'],['a','s','g'],['c','d','a']][md(d+ (n>>1)*0,4)];return e<1?C.k:e<2?C.g:e<4?C[cc[0]]:e<5?C.k:e<6?C[cc[1]]:C[cc[2]]});yield;
   /* white panels set among the stripes */
   const x0=19+(W?8:26),x1=19+(W?48:84),n=W?2:1,ph=W?70:min(84,S.h-20);for(const s of[-1,1])for(let j=0;j<n;j++){const Y=W?(j?1:-1)*46:0,X=s*(x0+x1)/2,hw=(x1-x0)/2;B.box(round(X-hw),Y-(ph>>1),round(X+hw),Y+(ph>>1),(x,y)=>{const e=min(x,2*hw-x,y,ph-y);return e<1?C.k:e<3?C.a:e<4?C.k:e<7?((x+y>>1)%3?C.a:C.g):e<8?C.k:md(y,4)==0&&md(x,5)<2?C.a0:C.a});
     const cx=round(X);if(W){hooked(B,cx,Y,9,[[3,'g'],[1,'a'],[2,'d'],[9,'c']],'g',4);B.sp(GOAT,cx,Y-22,{a:'d',b:'c'},{fx:s>0});B.sp(DUCK2,cx,Y+22,{a:'g',b:'c',c:'d'},{fx:s<0})}else{for(const u of[-1,1]){hooked(B,cx+u*12,0,8,[[3,u>0?'g':'d'],[1,'a'],[2,u>0?'d':'g'],[9,'c']],u>0?'g':'d',4);B.sp(GOAT,cx+u*11,-24,{a:u>0?'d':'g',b:'c'},{fx:s>0});B.sp(DUCK2,cx+u*11,24,{a:u>0?'g':'d',b:'c',c:'d'},{fx:s<0})}}}
   B.end(.05)}
  yield}};
/* ================================================ 9 Van and Hakkari */
designs['van-hakkari-kilim']={fa:'گلیم وان و هکاری (هرتوشی)',en:'Van and Hakkari kilim',from:'The mountains between Lake Van and Hakkari',type:'van-hakkari-kilim',like:['https://kureansiklopedi.com/tr/detay/hakkari-kilimi-ebc04','https://rugrabbit.com/node/226044','https://kureansiklopedi.com/tr/detay/hakkari-kilimi-ebc04','https://kureansiklopedi.com/tr/detay/hakkari-kilimi-ebc04'],tone:['navy','red','blue','brown'],
 dyes:[{k:'#1A1718',f:'#1E2645',g:'#1E2645',t:'#29335A',u:'#171E38',d:'#8A2623',a:'#E6DCC4',b:'#C29A44',c:'#BF6230',s:'#54694A',t2:'#4B3426',i:'#EFE7D3'},
  {k:'#231D1B',f:'#601817',g:'#74201F',t:'#84302D',u:'#641918',d:'#231D1B',a:'#E6DCC4',b:'#C29A44',c:'#8E2D29',s:'#54694A',t2:'#1E2645',i:'#EFE7D3'},
  {k:'#1B1719',f:'#1E2645',g:'#8A2623',t:'#99342F',u:'#751E1C',d:'#1E2645',a:'#E6DCC4',b:'#C29A44',c:'#BF6230',s:'#54694A',t2:'#4B3426',i:'#EFE7D3'},
  {k:'#1F1713',f:'#4B3426',g:'#4B3426',t:'#5B4231',u:'#3D291D',d:'#1E2645',a:'#E6DCC4',b:'#C29A44',c:'#BF6230',s:'#74201F',t2:'#54694A',i:'#EFE7D3'}],
 draw:function*(g,w,h,p,o){const v=o.v,B=loom(g,w,h,p,o),{C}=B,W=B.whole;
  const FIVE=(q,d,n,c,b)=>{const x=abs(q-(n-1)/2),y=abs(d-(n-1)/2);return x<1.6&&y<1.6?C.b:x>2.4&&x<5&&y>2.4&&y<5?c:b};
  if(v==0){const comb=(q,d)=>d<3?C.d:d<4?C.k:d<6?C.a:q>1&&q<6&&d<(W?15:12)?(q==2||q==5||d>(W?13:10)?C.a:C.a):C.g;B.line(1,C.k);B.band(W?17:13,8,comb);B.line(1,C.k);yield;
   const S=B.side(),gap=W?9:6,rh=(S.h-2*gap)/3,L=W?S.w/4:58,hh=rh/2-1,hw=L/2-.5,z=W?2:1;
   B.fn((x,y)=>{const Y0=y-S.t+.5,r=min(2,floor(Y0/(rh+gap))),l=Y0-r*(rh+gap);if(l>=rh){const d=l-rh,t=abs(md(x,8)-4)*(gap-2)/4;return d<1||d>=gap-1?C.k:d<t+.5?C.d:C.a}
     const Y=abs(l-rh/2),X0=x+(W?0:0)+L*50+(W?0:L/2),i=floor(X0/L)-50,X=abs(md(X0,L)-L/2),k=X+floor(Y/2)*2*.55,hx=max(k-hw,Y-hh),q=-hx,red=md(i+r,2);
     if(hx>0)return md(floor(x/2)+floor(y/2),2)?C.w:C.k;return q<1?C.k:q<(W?5:3)?C.a:q<(W?6:4)?C.k:q<(W?9:5.5)?(md(X-Y,6)<3?C.b:red?C.g:C.d):q<(W?10:6.5)?C.k:md(X+Y,7)==0?(red?C.d1:C.t):red?C.d:C.g});yield;
   for(let r=0;r<3;r++)for(let i=-12;i<=12;i++){const X=round((i+(W?.5:0))*L),Y=round(S.t+r*(rh+gap)+rh/2-.5),red=md(i+r,2),k=md(i+r*2,3),lo=red?'g':'d';if(W&&abs(i+.5)>2)continue;
     const pal=red?{a:'a',b:'b',c:'g'}:{a:'a',b:'c',c:'d'};if(k==0){const R=W?21:11;B.box(X-R,Y-R,X+R,Y+R,(x,y)=>{const e=star(floor(abs(x-R)/z)*z,floor(abs(y-R)/z)*z,R);return e<.16?C.a:e<.36?C.b:e<.46?C.k:e<.72?C[lo]:e<=1?C.a:0})}else B.sp(k==1?SCORP:ELI,X,Y,k==1?pal:{a:'a',b:red?'g':'d',c:'c'},{z,out:'k'});
     for(const s of[-1,1])for(const u of W?[0]:[0])B.sp(SIB,X+s*round(hw*(W?.74:.7)),Y+u,{a:s*(r-1.5)>0?'b':'c',b:'s',c:'a'})}
   B.end(.05)}
  if(v==1){const HO=mir('aaa.... a.aa..a aa.a.aa ...a.ab ..aaaab ......a'),bh=W?17:13;B.line(1,C.k);B.line(2,C.d);B.line(1,C.b);
   B.file(bh,C.g,W?36:30,W?36:30,(X,Y,i,n,s)=>{if(i%2)B.box(X-6,Y-5,X+5,Y+5,(x,y)=>{const a=x%4<3,b=y%4<3,i=x>>2,j=y>>2;return a&&b&&(i+j)%2==0?(i==1&&j==1?C.b:C.a):0});else B.sp(HO,X,Y,{a:'a',b:'b'},{fy:s==1})},(X,Y)=>B.box(X-5,Y-5,X+5,Y+5,(x,y)=>{const m=abs(x-5)+abs(y-5);return m<2?C.b:m<4?C.k:m<6?C.a:0}));B.line(1,C.b);B.line(2,C.k);yield;
   const S=B.side(),z=2,PX=32,PY=17,L=W?['b','c','d','g','c','d','s','c','d','g','d','c']:['g','d','c','b','d','c','s','d','c','b','d','g'];
   /* figures stand head to foot with no ground between them: each fills its lozenge of colour */
   const tier=(i,j)=>(abs(i)+abs(j))>>1;
   B.fn((x,y)=>{const sh=x>0?2:0,yy=y+sh,a=x/(PX/2),b=yy/PY,u=floor((a+b+1)/2),t=floor((a-b+1)/2),i=u+t,j=u-t,c=L[md(tier(i,j),12)],fu=md((a+b+1)/2,1),ft=md((a-b+1)/2,1),e=min(fu,1-fu,ft,1-ft);return e<.035?C.k:c=='d'?C.d1:c=='b'?C.b0:c=='s'?C.s0:C[c+'0']});
   for(let j=-9;j<=9;j++)for(let i=-24;i<=24;i++){if((i+j)%2)continue;const X=i*PX/2,Y=j*PY-(X>0?2:0),c=L[md(tier(i,j),12)];B.sp(ELI2,X,Y,{a:c=='d'?'k':c=='c'?'c1':c,b:c=='b'?'g':'b',c:'a'},{out:c=='b'?'k':'a',cut:1})}
   B.end(.045)}
  if(v==2){const n=13;B.line(1,C.k);B.line(2,C.d);B.line(1,C.a);B.band(n,n,(q,d,i)=>FIVE(q,d,n,C.a,i%2?C.d:C.g),(x,y)=>FIVE(x,y,n,C.c,C.d));B.line(1,C.a);B.line(1,C.k);yield;
   const S=B.side(),nr=W?5:3,bh=S.h/nr,G=['g','a','d'],PW=W?S.w/9:38;
   B.fn((x,y)=>{const l=y-S.t+.5,r=min(nr-1,floor(l/bh)),d=l-r*bh,e=min(d,bh-d);if(e<1)return C.k;if(e<3)return md(x,6)<3?C.b:C.k;if(e<4)return C.k;const g=G[md(r+(W?0:0),3)],X=abs(md(x+PW/2,PW)-PW/2);
     if(r%2){const q=PW/2-X;if(q<1)return C.k;if(q<3)return C[g=='a'?'g':'a'];if(q<4)return C.k}else{const q=PW/2-X,Y=abs(d-bh/2),m=q+Y;if(m<2)return C[g=='a'?'d':'b'];if(m<4)return C[g=='a'?'g':'a'];if(m<5)return C.k}return md(x+y*2,9)==0&&g!='a'?C[g+'1']:C[g]});
   for(let r=0;r<nr;r++){const Y=round(S.t+(r+.5)*bh-.5),g=G[md(r,3)];for(let i=-11;i<=11;i++){const X=round(i*PW);if(r%2){const R=11;B.box(X-R,Y-R,X+R,Y+R,(x,y)=>{const e=star(x-R,y-R,R+.4);if(e>1)return 0;const c=g=='a'?[C.k,C.d,C.a,C.g]:[C.k,C.a,C.b,C.g];return e>.9?c[0]:e>.68?(md(i,2)?C.g:g=='a'?C.d:C.c):e>.6?C.k:e>.38?(g=='a'?C.a:C.a):e>.3?C.k:md(i,2)?C.b:C.s})}
     else B.sp(SCORP,X,Y,{a:g=='a'?(md(i,2)?'d':'g'):md(i,2)?'a':g=='d'?'c':'b',b:g=='a'?'c':'a',c:g=='a'?'b':g},{out:'k'})}}
   B.end(.05)}
  if(v==3){const bh=W?21:15;B.line(1,C.k);B.line(2,C.d);B.line(1,C.k);B.band(bh,W?18:14,(q,d)=>{const n=W?18:14,m=mid(q,n)*.9+abs(d-(bh-1)/2),r=W?7:5.4;return m<1.6?C.k:m<r*.55?C.a:m<r*.8?C.c:m<r?C.k:C.a});B.line(1,C.k);B.line(2,C.s);B.line(1,C.k);yield;
   const S=B.side();B.fn((x,y)=>md(x*2+y*3,23)==0?C.t:md(x*3-y*2,29)==0?C.u:C.g);
   /* the white saw-tooth frame */
   B.band(6,8,(q,d)=>q<(6-d)*1.34?C.a:0);const F=B.side();
   const P=W?F.w/5-1.5:54,rows=W?[-round(F.h/4),round(F.h/4)]:[0],n=W?2:12;
   const HX=(X,Y,a,b,k)=>B.box(X-a-1,Y-b-1,X+a+1,Y+b+1,(x,y)=>{x=abs(x-a-1);y=abs(y-b-1);const q=min(a-x,b-y,(b+a*.45-y-floor(x/2)*2*.9)*.75);return q<0?0:q<1?C.k:q<3?C.a:q<4?C.k:k?C.d:C.s});
   if(h>w)for(let j=-6;j<=6;j++){B.sp(j%2?SCORP:SPID,0,j*32,j%2?{a:'a',b:'c',c:'b'}:{a:'c',b:'d',c:'b'},{out:'k'});for(const s of[-1,1])B.sp(SIB,s*12,j*32+16,{a:j%2?'a':'b',b:'s',c:'a'})}
   else for(const Y of rows)for(let i=-n;i<=n;i++){const X=round(i*P);const sp=md(i+(Y>0?1:0),2)==0;
     if(sp){if(!B.sp(SPID,X,Y,{a:'c',b:'d',c:'b',i:'a'},{z:2,out:'k'}))continue}else{const a=W?20:19,b=W?33:32;if(X-a<F.l||X+a>F.r)continue;HX(X,Y,a,b,1);B.sp(SCORP,X,Y,{a:'a',b:'c',c:'b'},{out:'k'});
       /* wolf mouths above and below */for(const u of[-1,1])B.box(X-7,Y+u*18-3,X+7,Y+u*18+3,(x,y)=>{const t=u<0?y:6-y,m=abs(x-7);return m<=6-t&&m>=2-t?((m+t)%3?C.c:C.a):0})}
     for(const s of[-1,1])for(const u of[-1,1])if(sp){B.sp(SIB,X+s*(W?9:9),Y+u*(W?27:26),{a:'a',b:'s',c:'b'});B.sp(SIB,X+s*(W?24:24),Y+u*(W?30:30),{a:'b',b:'d',c:'a'})}}
   if(W)for(let i=-7;i<=7;i++)B.sp(SIB,i*20,0,{a:i%2?'a':'c',b:'d',c:'b'},{});
   B.end(.055)}
  yield}};
/* ================================================ 10 Chehel-mashuleh */
designs['chehel-mashuleh']={fa:'گلیم چهل‌ماشوله',en:'Chehel-mashuleh kilim',from:'Baft, Kerman',type:'chehel-mashuleh',like:Array(5).fill('https://jfava.ut.ac.ir/article_93896_b9680590ac9e34668f03800a499e9538.pdf'),tone:['red','ivory','copper','purple','red'],
 dyes:[{k:'#1B1E36',f:'#7E1F1F',g:'#A12C2B',t:'#B03C38',u:'#8D2322',d:'#23294A',a:'#E9E0CC',b:'#6E9AB8',c:'#D6A137',s:'#2F5A40',t2:'#C9622F',i:'#F1EADA'},
  {k:'#2B1814',f:'#4A2A22',g:'#E3D6B4',t:'#EBE0C4',u:'#D4C59E',d:'#26305A',a:'#A8242F',b:'#C9622F',c:'#5E86A8',s:'#7A4E36',t2:'#D6A137',i:'#EFE6CF'},
  {k:'#2B2022',f:'#83201A',g:'#BE332C',t:'#CA443B',u:'#A92A24',d:'#2B2022',a:'#E8DCC0',b:'#7E8E9E',c:'#D6A137',s:'#3F6A4C',t2:'#8A8784',i:'#F1E8D2'},
  {k:'#1E1016',f:'#43212F',g:'#43212F',t:'#54303F',u:'#351825',d:'#23294A',a:'#E4D8C2',b:'#8E2B33',c:'#C9622F',s:'#3F5A44',t2:'#B56A6A',i:'#EFE6D2'},
  {k:'#1B1215',f:'#7A1E1A',g:'#B8312B',t:'#C5423A',u:'#A22822',d:'#2A1F22',a:'#EADFC6',b:'#C99A68',c:'#DDAA38',s:'#CF6A2C',t2:'#8E2A25',i:'#F2EAD8'}],
 draw:function*(g,w,h,p,o){const v=o.v;
  if(v==4){/* a dark square of beasts on a nearly empty red field, in a chain of diamonds called tas-bandi */
   const B=loom(g,w,h,p,o),{C}=B,W=B.whole,tall=h>w,H=W?27:tall?15:19,P=H+(H%2?1:0),h2=(H-1)/2;
   B.line(3,C.d);B.line(1,C.a);B.line(1,C.k);const b0=B.R,dS=B.side();
   const st2=v=>floor((v+1)/2)*2,dia=(q,d,n)=>{const m=st2(abs(q))+st2(abs(d));return m>n+1?0:m>n-2?C.a:m>n-4?C.k:abs(abs(q)-0)<1&&abs(d)<n*.32||abs(d)<1&&abs(q)<n*.32?C.a:m<n*.42?C.t2||C.w:C.g};
   B.band(H,P,(q,d)=>dia(q-(P/2-.5)+.5,d-h2,h2)||((x,y)=>{const m=x+y;return m<1.5?C.c:m<3.5?C.w:0})(abs(md(q+P/2,P)-P/2+.5),min(d,H-1-d))||C.d,()=>C.d);
   /* a cream beast in two of the corners, a diamond in the others */
   const in0=B.R;B.R=b0;for(const x of[-1,1])for(const y of[-1,1]){const X=x<0?dS.l+h2:dS.r-h2,Y=y<0?dS.t+h2:dS.b-h2;if(x==y&&H>18)B.sp(ANI,X,Y,{a:'a',b:'s'},{fx:x>0});else B.box(X-h2,Y-h2,X+h2,Y+h2,(q,d)=>dia(q-h2,d-h2,h2-1))}B.R=in0;
   B.line(1,C.k);B.line(1,C.a);B.line(1,C.k);const tH=W?9:6;B.band(tH,W?10:8,(q,d)=>{const z=W?10:8,m=mid(q,z),r=(tH-floor(d/2)*2)*z/2/tH;return m<r-1.2?C.d:m<r?C.a:C.g});yield;
   const S=B.side();B.fn((x,y)=>md(x*3+y*7,41)==0?C.t:md(x*5-y*3,53)==0?C.u:C.g);
   const col=['a','b','s','a','c','b','a','s'];
   /* square: half sizes a,b in cells; the zigzag runs round it at some distance */
   const sq=(X,Y,nx,ny,zg)=>{const a=nx*9+3,b=ceil(ny*8.5)+2;
    B.box(X-a-4,Y-b-4,X+a+4,Y+b+4,(x,y)=>{x-=a+4;y-=b+4;const ax=abs(x),ay=abs(y),in1=ax<=a&&ay<=b;if(in1)return C.d;const e=max(ax-a,ay-b),s=ax-a>ay-b?y:x;return ax>a&&ay>b?(e<=2?C.d:0):md(s+3,8)<(e<=2?6:3)?C.d:0});
    const cx=W?1:0;if(W)B.box(X-21,Y-11,X+21,Y+11,(x,y)=>{const e=min(x,42-x,y,22-y);return e<1?C.a:C.g});
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=round(X+(i-(nx-1)/2)*18),y=round(Y+(j-(ny-1)/2)*17);if(W&&abs(x-X)<30&&abs(y-Y)<19)continue;B.sp(ANI,x,y,{a:col[md(i+j*3,8)],b:col[md(i+j*3,8)]=='s'?'a':'s'},{fx:i>=nx/2})}
    if(W)for(const s of[-1,1])B.sp(ANI,X+s*10,Y,{a:'a',b:'s'},{fx:s>0});
    if(zg){const A=a+zg,Q=b+zg;B.box(X-A-5,Y-Q-5,X+A+5,Y+Q+5,(x,y)=>{x-=A+5;y-=Q+5;const ax=abs(x),ay=abs(y),side=ax-A>ay-Q,s=side?ay:ax,L=side?Q:A,n=max(1,round(L/6)),pz=L/n,t=abs(md(s,2*pz)-pz)/pz*7-3.5,e=(side?ax-A:ay-Q)-(t*(n%2?1:-1));return s<=L+1&&abs(e)<1.3?C.c:s<=L+1&&abs(e)<2.3?C.w:0})}};
   if(W){sq(0,0,7,5,15);for(const x of[-1,1])for(const y of[-1,1])B.sp(ANI,x*(S.r-11),y*(S.b-10),{a:'a',b:'s'},{fx:x>0,out:'k'})}
   else if(tall){for(const s of[-1,1]){const y=s*round(min(66,S.b-32));sq(0,y,2,3,0);}B.sp(ANI,0,0,{a:'a',b:'s'},{out:'k'})}
   else{const p0=112,ny=S.h>84?4:3;for(let k=-4;k<=4;k++){const X=k*p0;if(X-44<S.l||X+44>S.r)continue;sq(X,0,3,ny,ny*17+30<S.h?9:0);if(X+p0/2+8<S.r)for(const u of[-1,1])B.sp(ANI,X+p0/2,u*(S.b-13),{a:u>0?'a':'c',b:'s'},{fx:u>0,out:'k'});if(X+p0/2+8<S.r)B.sp(ANI,X+p0/2,0,{a:'b',b:'k'},{out:'k'})}}
   B.end(.055)}
  if(v==0){const B=loom(g,w,h,p,o,2,1),{C}=B,W=B.whole,H=W?28:20;B.line(1,C.k);B.band(4,8,(q,d)=>md(q+d,8)<4?C.c:C.s);B.line(1,C.k);
   /* bold stepped zigzag: red and navy teeth, a white line running between them */
   B.band(H,H,(q,d,i,n,z)=>{const s=2,e=floor(d/s)*s-(H-2)*(1-floor(mid(q,H)/s)*s/(H/2))*.92;return abs(e)<2?C.a:e<0?(e<-5&&e>-8&&(z>11||d>11)?C.w:C.g):(e>5&&e<8?C.b:C.d)});B.line(1,C.k);B.line(1,C.a);B.line(1,C.k);yield;
   const S=B.side(),TM=['g','b','c','s','a','d','w'];
   const big=(x,d,Z)=>{const P=Z+1,i=round(x/P),X=floor((abs(x-i*P)+1)/2)*2,Y=floor((abs(d)+1)/2)*2,m=X+Y,r=Z/2-1,c=['g','b','s'][md(i,3)];if(m>r+1)return md(x,3)==0&&abs(d)>Z/2-3?C.c:C.d;return m>r-1?C.a:m>r-3?C.k:m>r*.62?C[c]:m>r*.62-2?C.a:m>r*.62-3?C.k:abs(X-Y)<2&&m>2?C.c:m<3?C.i:C[c=='g'?'d':'g']};
   const termeo=(x,d,H0)=>{const t=x+floor(d/2)*2+7000,i=floor(t/8)%7,q=t%8;return d<1||d>H0-2?C.k:q<1?C.k:C[TM[i]+(q==1?'1':'')]};
   const sibak=(x,d)=>{const q=md(x,10)-2,r=SIB[d-2];const c=r&&r[q];return d<1||d>7?C.k:c&&c!='.'?(c=='c'?C.c:C.a):C.d};
   const teeth=(x,d)=>mid(md(x,8),8)<=d*.6?C.a:C.g;const pl=cs=>(x,d)=>C[cs[d]];
   const Z=33,seq=[[17,(x,d)=>d>15?C.k:big(x,d,Z)],[13,(x,d)=>termeo(x,d,13)],[4,pl(['c','k','g','k'])],[9,sibak],[7,teeth],[4,pl(['k','s','c','k'])],[13,(x,d)=>termeo(x,12-d,13)],[3,pl(['g','c','k'])],[9,sibak],[4,pl(['k','g','a','k'])]],tot=seq.reduce((a,s)=>a+s[0],0);
   /* seen on its side; the stripes match across the middle and return in the same order */
   B.fn((x,y)=>{let q=md(abs(y),2*tot);if(q>=tot)q=2*tot-1-q;for(const[n,f]of seq){if(q<n)return f(x,q);q-=n}});
   B.end(.05)}
  if(v==1){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;
   const FT=[0,1,3,4,4,2,5,5,2,1,1,0];B.line(1,C.k);B.line(1,C.a);B.band(12,14,(q,d)=>{const m=mid(q,14),up=FT[d]>m,dn=FT[11-d]>7-m;return d<1||d>10?C.s0:up?(m<1.5&&d>4&&d<8?C.w:C.a):dn?(7-m<1.5&&d>3&&d<7?C.b:C.g):C.f});B.line(1,C.k);
   /* broad stepped zigzags push in from both flanks */
   const S0=B.side(),zw=W?24:20;const S=S0;yield;
   const b=W?13:12,k0=round((S.r-16)/15-.86),a=W?(S.r-16)/(k0+.86):15,ph=md(k0,2)?b:0,RA=W?S.r-10:205,RB=W?S.b*1.15:78;
   B.fn((x,y)=>{const e0=min(x-S.l,S.r-x),zz=W?floor((b-abs(md(y-ph,2*b)-b))/b*.72*a/2+.5)*2:floor(abs(md(y,28)-14)/2)*2,d=e0-zz;if(d<16){const q=floor(d/2)*2;return q<0?C.d:q<2?C.k:q<8?C.a:q<10?C.k:q<13?C.i:C.k}
     const X=(x+a)/(2*a),Y=(y)/(2*b);
     /* six-sided cells: lozenges with their side points cut */
     const j0=floor(y/b);let best=9,sec=9,bi=0,bj=0,bx=0,by=0;for(let j=j0-1;j<=j0+2;j++){const i=round((x-(md(j,2)?a:0))/(2*a)),cx=i*2*a+(md(j,2)?a:0),cy=j*b,q=max((abs(x-cx)/a+abs(y-cy)/b*.72)/1.0,abs(x-cx)/(a*.98));const i2=i+(x>cx?1:-1),q2=max(abs(x-i2*2*a-(md(j,2)?a:0))/a+abs(y-cy)/b*.72,0);if(q<best){sec=min(best,q2);best=q;bi=cx;bj=cy;bx=x-cx;by=y-cy}else sec=min(sec,q)}
     const R=abs(bi)/RA+abs(bj)/RB,wv=pick(round(bi/a)+50,round(bj/b)+50,97),cell=R<.2?'d':R<.32?'c':R<.82?(wv%6==0?'t':'g'):(round(abs(bi)/a+abs(bj)/b)%4<2?'d':'a');
     const X1=abs(bx),Y1=abs(by),m=X1+Y1;const o1=['a','b','c','s'][wv%4],fl=cell=='d'||cell=='a'?(wv%2?'w':'i'):o1;
     if(sec-best<.13)return cell=='g'||cell=='t'?C.s:C.k;
     /* the small flower: four petals with a square heart */
     if(max(X1,Y1)<1.5)return C[cell=='g'||cell=='t'?'k':'a'==cell?'d':'b'];const pt=abs(X1-Y1);if(max(X1,Y1)<5&&pt<2.2&&m>3)return C[fl];if((X1<1&&Y1<7&&Y1>4)||(Y1<1&&X1<8&&X1>4))return C[fl+'0']||C[fl];
     return C[cell]});
   B.end(.05,0,4)}
  if(v==2){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;B.line(1,C.k);B.band(3,6,(q,d)=>q<3?C.a:C.g);B.line(1,C.k);
   B.band(12,12,medak(C.d,C.a),medc(C.d,C.a));B.line(1,C.k);
   const oc=(X,Y,r,c,k='k')=>{/* eight-sided flower with four hooked arms that turn like a wheel */B.box(X-r-4,Y-r-4,X+r+4,Y+r+4,(x,y)=>{const xs=x-r-4,ys=y-r-4;x=abs(xs);y=abs(ys);const tv=x>=y?(xs>0?ys:-ys):ys>0?-xs:xs;const e=max(x,y,(x+y)*.72);if(e<=r){const m=x+y;return e>r-1?C[k]:e>r-2.2?C.a:m<2?C.k:m<r*.42?C.a:m<r*.55?C[k]:abs(x-y)<1.2?C.a:C[c]}return(min(x,y)<2&&max(x,y)<=r+3)||(max(x,y)>r+1&&max(x,y)<=r+3&&tv<6&&tv>0)?C[r<9?c:k]:0})};
   const H=W?26:19;B.file(H,C.g,W?42:32,W?38:30,(X,Y,i,n,s)=>oc(X,Y,W?8:5,['s','c','w'][min(i,n-1-i)%3]),(X,Y)=>oc(X,Y,W?8:5,'b'));B.line(1,C.k);
   B.band(W?8:6,6,(q,d)=>(d==2||d==(W?5:3))&&q>1&&q<4&&(W||d==2)?C.i:C.b);B.line(1,C.k);yield;
   const S=B.side();B.fn((x,y)=>md(x*3+y*7,41)==0?C.t:md(x*5-y*3,53)==0?C.u:C.g);
   const med=(X,Y,n)=>B.box(X-2*n-3,Y-2*n-3,X+2*n+3,Y+2*n+3,(x,y)=>{const ax=floor((abs(x-2*n-3)+1)/2),ay=floor((abs(y-2*n-3)+1)/2),e=ax+ay;if(e>n+1)return 0;if(e==n+1)return ax%3==0?C.k:0;const q=n-e;return q<1?C.k:q<3?C.a:q<4?C.k:q<6?C.w:q<7?C.k:q<9?C.u:q<10?C.a:q<12?C.d:e<2?C.c:C.a});
   if(W){med(0,0,16);for(const a of[-1,1])for(const b of[-1,1])oc(a*78,b*30,13,a*b>0?'c':'s')}
   else{med(0,0,13);const k=ceil(max(-S.l,S.r)/116);for(let i=1;i<=k;i++)for(const s of[-1,1]){if(s*(i*116)+30>S.r||s*i*116-30<S.l)continue;med(s*i*116,0,min(13,(S.h>>2)-3))}for(let i=0;i<=k;i++)for(const s of[-1,1]){const X=s*(58+i*116);if(X-14>S.l&&X+14<S.r)oc(X,0,10,i%2?'c':'s')}}
   B.end(.06)}
  if(v==3){const B=loom(g,w,h,p,o),{C}=B,W=B.whole;B.line(1,C.k);B.line(1,C.b);B.band(12,12,medak(C.g,C.a),medc(C.g,C.a));B.line(1,C.k);B.line(2,C.b);B.line(1,C.k);yield;
   const S=B.side(),dl=(y,d)=>d==1&&md(y,4)<2?C.a:d==3&&md(y,6)<4?C.w:C.k;
   const FL=qua('.aa..a aabaaa abbaba .aabbc ..abcc aaabci'),SC=(y,d,P,H,S0,m)=>{const j=round(y/P),q=S0[d-((H-S0.length)>>1)],c=q&&q[y-round(j*P)+(S0[0].length>>1)];return c&&c!='.'?(m[md(j,m.length)][c]||C[c]):0};
   const HRN=qua('.aaa...a aa.aa.aa a..a..ab aa...aab ....aabb'),turn=a=>a[0].split('').map((_,x)=>a.map(r=>r[x]).join(''));const HR=turn(HRN),F2=FL;
   const flo=(y,d)=>SC(y,d,17,19,F2,[{a:C.b,b:C.w,c:C.k,i:C.a},{a:C.s,b:C.a,c:C.k,i:C.c},{a:C.w,b:C.b,c:C.k,i:C.a}])||C.g;
   const hrn=(y,d)=>SC(y,d,14,22,HR,[{a:C.a,b:C.b}])||C.d;
   const dmd=(y,d)=>{const X=floor((abs(md(y+19,38)-19)+1)/2)*2,Y=floor((abs(d-15)+1)/2)*2,m=X+Y,i=md(floor((y+19)/38),2);return m>17?(m>19?C.g:C.k):m>14?C.a:m>12?C.k:m>7?(i?C.b:C.s):m>5?C.w:C.k};
   const crs=(y,d)=>{const m=abs(md(y,20)-10)+abs(d-9),m2=abs(md(y+10,20)-10)+abs(d-9);return abs(m-10)<1.2?C.w:m<2?C.c:m<4?C.a:m2<2.5?C.c:C.s};
   const tee=(y,d)=>mid(md(floor(y/2)*2,12),12)<=floor(d/2)*2*.6?C.a:C.b;
   const seq=[[5,dl],[31,dmd],[5,dl],[19,flo],[5,dl],[12,tee],[5,dl],[22,hrn],[5,dl],[19,crs],[5,dl],[19,flo]],tot=seq.reduce((a,s)=>a+s[0],0);
   /* the runner lies on its side; its bands follow one another without a mirror */
   B.fn((x,y)=>{let q=md(W?floor((x-S.l)*(2*tot+5)/S.w):x-62,tot);for(const[n,f]of seq){if(q<n)return f(y,q);q-=n}});B.end(.055,1)}
  yield}};
}
}
export default designs;
