/* designs of the school: fars
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import { contrast,
  D, K, P, PI, T, TAU, abs, atan2, bands, ceil, cell, cnv, contour, cos, ctx, dia, dot, field, floor, frame,
  grid, heart, hypot, ink, leaf, max, min, ogee, okl, palmette, petal, play, polar, rng, rosette, round,
  shaded, sin, tone, trace, turn, turned, under,
} from '../loom.js';

const designs = {};
{
/* Rugs of Fars: ten types, four real carpets each, and a fifth of seven of them (at the end of the file).
   Dyes are read the same way everywhere: a yellow, b red, c mid blue, s green, t2 apricot or brown, i ivory, d indigo. */
{
/* ---------------------------------------------------------------- small woven figures, one letter one knot */
const FIG={
hen:`..........aa..
.a.......aaa..
.aa......aacc.
.aaa....aaa...
.aabaaaaaaa...
..aabbbbaa....
...abbbbba....
....aaaaa.....
.....c.c......
.....c.c......
....cc.cc.....`,
bird:`........aa.
.......aica
a......aa..
baaaaaaaa..
.babbbaaa..
..aabbaa...
...aaaa....
....c.c....
...cc.cc...`,
long:`...........aa..
..........aica.
..........aa...
...aaaaaaaaa...
..abbabbaaa....
.aaabbbaaa.....
baabaaaa.......
bab..c.c.......
ba..cc.cc......
b..............`,
peacock:`..a.b.a.b........
.babababab.......
abcbcbcbcba....a.
.abababababa..aia
abcbcbcbcbca..aac
.abababababa.aa..
..bcbcbcbca.aa...
...ababababaaa...
....aaabbbaaa....
.....aaaaaaa.....
......aaaaa......
.......c.c.......
.......c.c.......
......cc.cc......`,
goat:`..........bb...
.........b..b..
........b..aab.
a.......b.aiaaa
.a.......aaaaa.
.aaaaaaaaaaa...
..aabaabaaa....
..aaaaaaaaa....
..aaaaaaaa.....
..a.a...a.a....
..a.a...a.a....
..a.a...a.a....
.aa.aa..aaaa...`,
goat2:`...bb.........c.c.........bb...
..b..b.......cbcbc.......b..b..
.baa..b.......cbc.......b..aab.
aaaia.b...c..s.s.s..c...b.aiaaa
.aaaaa...cbc..sss..cbc...aaaaa.
...aaaa...c.s..s..s.c...aaaa...
....aaaaaaaaaaaaaaaaaaaaaaa....
....aaabaabaabaabaabaabaaaa....
....aaaaaaaaaaaaaaaaaaaaaaa....
....aaaaaaaaaaaaaaaaaaaaaaa....
....a.a.a.a.........a.a.a.a....
....a.a.a.a.........a.a.a.a....
....a.a.a.a.........a.a.a.a....
...aa.aaa.aa.......aa.aaa.aa...`,
dog:`a........a..
.a......aaa.
.a......aiaa
.aaaaaaaaa..
..aaabaaa...
..aaaaaaa...
..a.a..a.a..
..a.a..a.a..`,
camel:`.....aa....aa...
....aaaa...aia..
...aaaaaa..aaaa.
.aaabbbaaa.aa...
a.aabbbaaaaaa...
a.aaaaaaaaaa....
..aaaaaaaa......
..a.a..a.a......
..a.a..a.a......
..a.a..a.a......
.aa.aa.aaaa.....`,
f5:`.aa.aa.
aaabaaa
aabbbaa
.bbcbb.
aabbbaa
aaabaaa
.aa.aa.`,
f7:`..aaa..
.abbba.
abbcbba
abcicba
abbcbba
.abbba.
..aaa..`,
f9:`..aa.aa..
.aaaaaaa.
aabbabbaa
aabbcbbaa
.aacicaa.
aabbcbbaa
aabbabbaa
.aaaaaaa.
..aa.aa..`,
f11:`....aaa....
..a.aba.a..
.aaaabaaaa.
..aabbbaa..
aaabcccbaaa
abbbcicbbba
aaabcccbaaa
..aabbbaa..
.aaaabaaaa.
..a.aba.a..
....aaa....`,
f13:`.....aaa.....
..aa.aba.aa..
.abaaabaaaba.
.aabaaaaabaa.
..aaabbbaaa..
aaaabcccbaaaa
abbabcicbabba
aaaabcccbaaaa
..aaabbbaaa..
.aabaaaaabaa.
.abaaabaaaba.
..aa.aba.aa..
.....aaa.....`,
x3:`.a.
aba
.a.`,
x5:`..a..
.aba.
abcba
.aba.
..a..`,
sq:`aaaa
abba
abba
aaaa`,
ess:`aaaa...
a..a...
aa.a...
...a...
.aabaa.
...a...
...a.aa
...a..a
...aaaa`,
zee:`aa...
.a...
.a.a.
..aa.
...a.
...aa`,
comb:`a.a.a.a.a.a.a
a.a.a.a.a.a.a
a.a.a.a.a.a.a
aaaaaaaaaaaaa
abbcbbcbbcbba
aaaaaaaaaaaaa
.....aba.....
.....aba.....
.....aaa.....`,
comb2:`a.a.a.a.a.a.a
a.a.a.a.a.a.a
a.a.a.a.a.a.a
aaaaaaaaaaaaa
abbcbbcbbcbba
aaaaaaaaaaaaa
a.a.a.a.a.a.a
a.a.a.a.a.a.a
a.a.a.a.a.a.a`,
sprig:`..aaa..
.abcba.
..aaa..
...s...
s..s..s
.s.s.s.
..sss..
...s...`,
sprig3:`....aaa....
.b.abcba.b.
bcb.aaa.bcb
.b...s...b.
.s...s...s.
..s..s..s..
...s.s.s...
....sss....
.....s.....
...sssss...`,
shrub:`......aaa......
.....abcba.....
......aaa......
.bb....s....bb.
bcbb...s...bbcb
.bb.s..s..s.bb.
..s..s.s.s..s..
...s..sss..s...
.aa.s..s..s.aa.
aba..s.s.s..aba
.a.ss.sss.ss.a.
.....s.s.s.....
......sss......
.......s.......
.....ttttt.....`,
tree:`.......s.......
......sss......
.....sasas.....
....s..s..s....
...s.asssa.s...
.....sssss.....
...s...s...s...
..s.a.sss.a.s..
....sssssss....
..s....s....s..
.s.a..sss..a.s.
...sssssssss...
.......t.......
.......t.......
.....ttttt.....`,
hook:`..s..a..s..
.s.s.a.s.s.
.s...a...s.
..ss.a.ss..
s...sss...s
.s...s...s.
..ss.s.ss..
s...sss...s
.s...s...s.
..ss.s.ss..
....sss....
.....t.....
....ttt....`,
tulip:`a.a.a
aabaa
abcba
.aba.
..s..
s.s.s
.sss.
..s..`,
urn:`..aaa...bbb...aaa..
..aba...bab...aba..
..aaa...bbb...aaa..
...s.....s.....s...
...ss....s....ss...
....ss...s...ss....
.....ss..s..ss.....
......ss.s.ss......
.....ccccccccc.....
......ccccccc......
...cccciaiaiccc....
..c..ccaiaiacc.c...
..c..cciaiaicc.c...
...cccccccccccc....
......ccccccc......
.......ccccc.......
........ccc........
......ccccccc......`,
eagle:`..aa.....aa..
.aiaa...aaia.
a...aa.aa...a
a.a.aaaaa.a.a
aaa.abcba.aaa
.aaaabcbaaaa.
.a.aabcbaa.a.
aa..abcba..aa
.....aaa.....
...aa.a.aa...
...a..a..a...`,
cross:`aa.....aa
aaa...aaa
.aab.baa.
..abbba..
...bcb...
..abbba..
.aab.baa.
aaa...aaa
aa.....aa`,
};
const rows={};for(const n in FIG)rows[n]=FIG[n].split('\n');

/* one figure as a stamp: thin dark outline first, then its dyes */
const fig=(n,u,p,A,B,C,out)=>{const R=rows[n],H=R.length,W=max(...R.map(r=>r.length)),m={a:A,b:B,c:C||p.a,i:p.i,k:p.k,s:p.s,t:p.t2},q=cell(W*u+3,H*u+3,g=>{g.translate(-W*u/2,-H*u/2);
  const lay=(e,f)=>{const by=new Map();R.forEach((r,y)=>{for(let x=0;x<r.length;){const ch=r[x];let z=x+1;while(z<r.length&&r[z]==ch)z++;if(m[ch]){const col=f||m[ch];if(!by.has(col))by.set(col,[]);by.get(col).push([x*u-e,y*u-e,(z-x)*u+2*e,u+2*e])}x=z}});for(const[c,l]of by){g.beginPath();l.forEach(a=>g.rect(...a));g.fillStyle=c;g.fill()}};
  if(out!==0)lay(.75,out||p.k);lay(.06)});q.w=W*u+1.5;q.h=H*u+1.5;return q};

/* a drawing made in coarse knots: smooth shapes go in, stepped ones come out, every knot one of the dyes in pal */
const knot=(w,h,u,pal,fn)=>{const r=cell(w,h,fn);r.w=w;r.h=h;return r};

/* ---------------------------------------------------------------- stepped shapes, as points */
const mir=q=>{const o=[...q],r=q.slice(0,-1).reverse();r.forEach(([x,y])=>o.push([x,-y]));q.slice(1).forEach(([x,y])=>o.push([-x,-y]));r.slice(0,-1).forEach(([x,y])=>o.push([-x,y]));return o};
const stp=(a,b,n)=>{const q=[[0,-b]];for(let i=0;i<n;i++){const x=(i+1)*a/n;q.push([x,-b+i*b/n]);q.push([x,-b+(i+1)*b/n])}return mir(q)};
/* a long panel with stepped, pointed ends: half length A, half width B, the flat side runs to F */
const pan=(A,B,F,n)=>{const q=[[0,-B],[F,-B]];for(let i=0;i<n;i++){const x=F+(i+1)*(A-F)/n;q.push([x,-B+i*B/n]);q.push([x,-B+(i+1)*B/n])}return mir(q)};
const oct=(a,b,c)=>mir([[0,-b],[a-c,-b],[a,-b+c],[a,0]]);
const hexa=(a,b,f)=>mir([[0,-b],[f,-b],[a,0]]);
const turn90=o=>o.map(([x,y])=>[y,x]);
/* a diamond with fine teeth on every side */
const saw=(a,b,n,t)=>{const q=[[0,-b]];for(let i=0;i<n;i++){const x=i*a/n,y=-b+i*b/n;q.push([x+a/n*.5+t,y+b/n*.5-t]);q.push([x+a/n,y+b/n])}return mir(q)};
const area=(g,o,f)=>{trace(g,o);g.fillStyle=f;g.fill()};
/* rings of one dye after the other, each stepped line parallel to the last. mk(a,b) gives the shape, list = [inset, dye] */
const nest=(g,a,b,list,mk)=>{const O=mk(a,b),L=list.filter(e=>e[0]>=0),st=(w,c)=>{trace(g,O);g.lineJoin='miter';g.miterLimit=6;g.strokeStyle=c;g.lineWidth=w;g.stroke()};for(const[d,f]of list)if(d<0)st(-2*d,f);if(!L.length)return;
 g.save();trace(g,O);g.fillStyle=L[L.length-1][1];g.fill();g.clip();for(let i=L.length-2;i>=0;i--)st(2*L[i+1][0],L[i][1]);g.restore()};
const ds=(g,a,b,n,list)=>nest(g,a,b,list,(A,B)=>stp(A,B,n));
const line=(g,pts,w,c,cap)=>{g.lineJoin='miter';g.lineCap=cap||'square';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const box=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};

/* arms or hooks, repeated round a centre: 'rot' turns them all the same way, 'mir' folds them */
const arms=(g,R,list,sym,lw,c,k)=>{const go=(w,f)=>{for(let e=0;e<4;e++){g.save();sym=='rot'?g.rotate(e*PI/2):g.scale(e&1?-1:1,e&2?-1:1);for(const l of list)line(g,l.map(([x,y])=>[x*R,y*R]),w,f);g.restore()}};if(k)go(lw+1.8,k);go(lw,c)};
/* the emblem of the Qashqai: four hooked arms round a small core, all turning one way, so that it seems to spin */
const EMB=[[[0,.2],[0,.62],[.32,.62],[.32,.36]],[[0,.44],[-.13,.44]]];
/* the same arms in a wide medallion: stretched to A along and Z across, the line of even width */
const spin=(g,A,Z,list,lw,c,k)=>{const go=(w,f)=>{for(let e=0;e<4;e++)for(const l of list)line(g,l.map(([x,y])=>{for(let i=0;i<e;i++)[x,y]=[-y,x];return[x*A,y*Z]}),w,f)};if(k)go(lw+1.8,k);go(lw,c)};
/* the same as a crab: four limbs folded inwards, a claw at either side, a forked head above and below */
const CRAB=[[[.14,.12],[.52,.12],[.52,.4],[.29,.4],[.29,.27]],[[0,.2],[0,.7],[.13,.7]],[[.52,.12],[.7,.12],[.7,0]]];
const emblem=(g,R,p,o)=>{const lw=o.lw||R*.1;if(o.crab){arms(g,R,CRAB,'mir',lw,o.arm,p.k);if(R>70)arms(g,R,CRAB.slice(0,1),'mir',lw*.28,o.vein||p.k)}else{arms(g,R,R>70?EMB.slice(0,1):EMB,'rot',lw,o.arm,p.k);if(R>70)arms(g,R,EMB.slice(0,1),'rot',lw*.28,o.vein||p.k)}ds(g,R*.27,R*.27,4,[[0,p.k],[1,o.arm],[1+lw*.45,p.k],[2+lw*.45,o.core]]);if(o.heart)o.heart.lay(g,0,0)};
/* latch hooks standing on the four sides of a stepped diamond a×b */
const latch=(g,a,b,n,l,w,c,k)=>{const go=(W,f)=>{for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);for(let i=0;i<n;i++){const t=(i+.5)/n,x=a*t,y=-b*(1-t);line(g,[[x-w,y+w],[x+l*.62,y-l*.62],[x+l*.62-l*.55,y-l*.62-l*.1]],W,f)}g.restore()}};if(k)go(w+1.8,k);go(w,c)};

/* the eshkali boteh in knots, tip bent to the right */
const drop=(b,s)=>{b.beginPath();b.moveTo(.5*s,-.98*s);b.bezierCurveTo(.02*s,-1.08*s,-.3*s,-.72*s,-.46*s,-.2*s);b.bezierCurveTo(-.76*s,.36*s,-.5*s,.98*s,.02*s,.98*s);b.bezierCurveTo(.6*s,.98*s,.76*s,.34*s,.44*s,-.06*s);b.bezierCurveTo(.2*s,-.36*s,.1*s,-.62*s,.5*s,-.98*s);b.closePath()};
const boteh=(s,u,p,A,B,C,D)=>{const r=knot(1.7*s,2.2*s,u,[p.k,A,B,C,D||p.i],b=>{const f=(z,dy,c,q)=>{b.save();b.translate(0,dy);drop(b,z);if(q){b.strokeStyle=p.k;b.lineWidth=q;b.stroke()}b.fillStyle=c;b.fill();b.restore()};
  f(s*.9,0,A,u*1.9);if(s>7)f(s*.62,s*.16,p.k);f(s*.56,s*.17,B);if(s>9){const y=s*.34,z=max(u*1.05,s*.15);b.fillStyle=D||p.i;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])b.fillRect(i*z*1.05-z/2,y+j*z*1.05-z/2,z,z);b.fillStyle=C;b.fillRect(-z*.5,y-z*.5,z,z)}else{b.fillStyle=C;b.fillRect(-u*.9,s*.2,u*1.8,u*1.8)}
  if(s>18){b.fillStyle=C;for(let i=0;i<9;i++){const t=PI*.62+i*PI*1.75/9;b.fillRect(cos(t)*s*.55-u*.6,s*.3+sin(t)*s*.55-u*.6,u*1.2,u*1.2)}}});r.w=1.42*s;r.h=1.95*s;return r};

/* ---------------------------------------------------------------- setting figures into a ground */
/* tiers of stamps, the largest first; mask paints where they may stand. returns [stamp,x,y,flip] */
const strew=(w,h,mask,tiers,seed=5)=>{const S=.5,W=ceil(w*S),H=ceil(h*S),c=cnv(W,H),b=ctx(c),R=rng(seed),A=new Uint8Array(W*H),out=[];b.scale(S,S);mask(b);const d=b.getImageData(0,0,W,H).data;for(let i=0;i<A.length;i++)A[i]=d[i*4+3]>200?0:1;
 for(const t of tiers){const kept=[];for(let i=0;i<t.n*4;i++){const e=t.of[floor(R()*t.of.length)],x=R()*w,y=R()*h,gp=t.gap??1.5,x0=round((x-e.w/2-gp)*S),x1=round((x+e.w/2+gp)*S),y0=round((y-e.h/2-gp)*S),y1=round((y+e.h/2+gp)*S);
   if(t.far&&kept.some(k=>hypot(k[0]-x,k[1]-y)<t.far))continue;if(t.like&&kept.some(k=>k[2]==e&&hypot(k[0]-x,k[1]-y)<t.like))continue;
   let ok=1;for(let j=max(0,y0);j<=min(H-1,y1)&&ok;j++)for(let q=max(0,x0);q<=min(W-1,x1);q++)if(A[j*W+q]){ok=0;break}
   if(!ok)continue;for(let j=max(0,y0);j<=min(H-1,y1);j++)A.fill(1,j*W+max(0,x0),j*W+min(W-1,x1)+1);kept.push([x,y,e]);out.push([e,x,y,t.flip?(R()<.5?-1:1):1])}}
 return out};
const put=(g,l)=>l.forEach(([e,x,y,f])=>e.lay(g,x,y,f));
/* the field a figure must stand in whole: between the long borders, and in a whole carpet between the short ones as well.
   o.whole is half its length, or [half, how far its middle lies below, half its height, how far its middle lies to the right] (compose.js);
   r as from `rug`, B half the width of the field */
const room=(r,B,o)=>{const[l,m=0,f,d=0]=o.whole?[].concat(o.whole):[1e4],b=min(B,f||B);return r.up?[r.X-B,-1e4,r.X+B,1e4]:[r.X+d-l,r.Y+m-b,r.X+d+l,r.Y+m+b]};
const sower=(r,B,o)=>(w,h,mask,tiers,seed)=>{const[x0,y0,x1,y1]=room(r,B,o).map((v,i)=>i<2?v+2.5:v-2.5);return strew(w,h,m=>{mask(m);m.globalCompositeOperation='destination-out';m.fillStyle='#000';m.fillRect(-9,-9,x0+9,h+18);m.fillRect(x1,-9,w-x1+9,h+18);m.fillRect(-9,-9,w+18,y0+9);m.fillRect(-9,y1,w+18,h-y1+9)},tiers,seed)};
/* a frame of the gallery shows a piece of the drawing; page heads and whole carpets do not come here */
const near=o=>o.e<0&&o.L==72&&o.W==250;
/* a mask from shapes: all of it, minus or plus outlines set at x,y, with a margin m */
const cut=(b,o,x,y,m,add)=>{b.save();b.translate(x,y);b.globalCompositeOperation=add?'source-over':'destination-out';trace(b,o);b.fillStyle='#000';b.fill();if(m){b.lineWidth=2*m;b.strokeStyle='#000';if(add)b.globalCompositeOperation='destination-out';b.stroke()}b.restore()};

/* small figures in the ring between two stepped outlines, centred on 0,0 */
const ring=(g,a,b,O,I,m,tiers,seed)=>{const l=strew(2*a,2*b,q=>{cut(q,O,a,b,m,1);if(I)cut(q,I,a,b,m)},tiers,seed);g.save();g.translate(-a,-b);put(g,l);g.restore()};
/* a toothed leaf in full drawing, in several positions */
const leaves=(p,l,cs)=>cs.flatMap((c,i)=>[0,1].map(k=>{const a=(i*1.3+k*1.9)%PI-PI/2,W=l*abs(cos(a))+l*.42*abs(sin(a))+3,H=l*abs(sin(a))+l*.42*abs(cos(a))+3,q=cell(W+4,H+4,g=>{g.rotate(a);leaf(g,-l*.48,l*.07,l*.96,0,.55,p,c)});q.w=W;q.h=H;return q}));

/* the dye lots of the ground: bands across the length of the rug */
const abrash=(g,x,y,w,h,c,up,amt=.03,seed=3)=>{const R=rng(seed);box(g,x,y,w,h,c);for(let t=0,n=up?h:w;t<n;){const z=4+R()*R()*46;g.fillStyle=T(c,round((R()-.5)*16)/8*amt);up?g.fillRect(x,y+t,w,z+.5):g.fillRect(x+t,y,z+.5,h);t+=z}};

/* ---------------------------------------------------------------- borders: along x, y runs inwards from 0 to w */
const blossom=(p,u)=>[['b','a','c'],['c','i','b'],['t2','i','d'],['a','b','i'],['s','a','b']].map(([A,B,C])=>fig('f9',u,p,p[A],p[B],p[C]));
const TILE={
 bar:(p,w,[A,B,C,D])=>[(C?D?4:3:2)*w*.62,(g,P)=>{const L=[A,B,C,D].filter(Boolean),z=P/L.length;L.forEach((c,i)=>box(g,-P/2+i*z,0,z+.4,w,c))}],
 slant:(p,w,L)=>[L.length*w*.75,(g,P)=>{const z=P/L.length,n=L.length;for(let i=-n;i<2*n;i++){g.beginPath();const x=-P/2+i*z;g.moveTo(x,0);g.lineTo(x+z+.3,0);g.lineTo(x+z+.3+w*.8,w);g.lineTo(x+w*.8,w);g.fillStyle=L[(i+n)%n];g.fill()}}],
 zig:(p,w,[A,B,C])=>[w*1.15,(g,P)=>{box(g,-P/2,0,P+1,w,B);g.beginPath();g.moveTo(-P/2,w);g.lineTo(0,0);g.lineTo(P/2,w);g.fillStyle=A;g.fill();if(C){g.beginPath();g.moveTo(-P*.22,w);g.lineTo(0,w*.45);g.lineTo(P*.22,w);g.fillStyle=C;g.fill()}}],
 heads:(p,w,[A,B,O])=>[w*1.5,(g,P)=>{box(g,-P/2,0,P+1,w,B);const s=w/6,q=[[0,.4],[1,1.2],[1.9,2.4],[1,3.5],[1,4.3],[3,6.2]],o=[...q.map(([x,y])=>[-x,y]).reverse(),...q.slice(1)].map(([x,y])=>[x*P/6,y*s]);trace(g,o);g.fillStyle=A;g.strokeStyle=O||p.k;g.lineWidth=1.2;g.fill();g.stroke()}],
 check:(p,w,[A,B])=>[w,(g,P)=>{box(g,-P/2,0,P+1,w,A);box(g,-P/2,0,P/2,w/2,B);box(g,0,w/2,P/2,w/2,B)}],
 dots:(p,w,[G,A,B])=>[w*1.9,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=w*.46;for(const[x,c]of[[-P/4,A],[P/4,B||A]]){g.save();g.translate(x,w/2);dia(g,z,z);g.fillStyle=p.k;g.fill();dia(g,z*.74,z*.74);g.fillStyle=c;g.fill();box(g,-z*.17,-z*.17,z*.34,z*.34,p.i);g.restore()}}],
 // the angular vine: a stem that steps up and down, a blossom in every bay
 vine:(p,w,[G,S,F])=>{const u=w/22,B=F||blossom(p,u*.98);return[w*4,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=P/4,a=w*.16,b=w*.84;const q=[];for(let i=-1;i<=5;i++){const x=-P/2+i*z,e=i%2;q.push([x+z*.04,e?b:a],[x+z*.42,e?b:a],[x+z*.62,w/2])}const tw=[p.s,p.a].map(c=>contrast(c,G)<1.25?p.t2:c);
    // the twigs lie under the stem, so that nothing cuts it
    for(let i=0;i<4;i++){const x=-P/2+(i+.26)*z,e=i%2?-1:1;for(const s of[-1,1]){line(g,[[x+s*u*2,(i%2?b:a)+e*u*2.6],[x+s*u*7.4,(i%2?b:a)+e*u*2.6],[x+s*u*7.4,(i%2?b:a)+e*u*5]],u*1.5,tw[i%2],'butt')}}
    line(g,q,u*2.9,p.k,'butt');line(g,q,u*1.7,S,'butt');
    for(let i=0;i<4;i++){const x=-P/2+(i+.26)*z,e=i%2?-1:1,y=w/2+e*w*.17;line(g,[[x,i%2?b:a],[x,y]],u*1.5,S,'butt');B[i%B.length].lay(g,x,y);const X=x+z*.5;g.save();g.translate(X,w/2-e*w*.28);dia(g,u*2.6,u*2.6);ink(g,[p.b,p.c,p.a,p.t2][i],p.k,.8);g.restore()}}]},
 // Shekarlu: nested diamond, hooked bar, hexagon, hooked bar on white
 poly:(p,w,[G])=>[w*3.7,(g,P)=>{box(g,-P/2,0,P+1,w,G);const h=w*.44,v=w*.5,z=P/4;
   for(const[x,k]of[[-z*2,0],[0,1],[2*z,0]]){g.save();g.translate(x,v);if(k){ds(g,w*.62,h,6,[[0,p.k],[1,p.b],[w*.07,p.i],[w*.1,p.c],[w*.17,p.k],[w*.19,p.a],[w*.25,p.b]])}else{const H=(a,b)=>hexa(a,b,a*.5);nest(g,w*.62,h,[[0,p.k],[1,p.c],[w*.07,p.i],[w*.1,p.a],[w*.17,p.k],[w*.19,p.s],[w*.25,p.b]],H)}fig('x3',w*.036,p,p.i,p.k,0,0).lay(g,0,0);g.restore()}
   for(const x of[-z,z]){g.save();g.translate(x,v);const t=w*.055,go=(W,c)=>{line(g,[[0,-h*.62],[0,h*.62]],W,c,'butt');for(const e of[-1,1])for(const s of[-1,1])line(g,[[0,e*h*.3],[s*w*.17,e*h*.3],[s*w*.17,e*h*.62]],W,c)};go(t+1.8,p.k);go(t,x<0?p.b:p.s);for(const e of[-1,1]){g.save();g.translate(0,e*h*.78);dia(g,w*.09,w*.1);ink(g,p.a,p.k,1);g.restore()}g.save();dia(g,w*.09,w*.1);ink(g,p.c,p.k,1);g.restore();g.restore()}}],
 // stamps in a row on a ground: [ground, stamps, space between]
 figs:(p,w,[G,L,q=6])=>{const n=L.length,Z=max(...L.map(e=>e.w))+q;return[n*Z,(g,P)=>{box(g,-P/2,0,P+1,w,G);L.forEach((e,i)=>e.lay(g,-P/2+(i+.5)*P/n,w/2))}]},
 quin:(p,w,[G,A])=>[w*2.6,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=w*.3;for(const[x,y]of[[0,.5],[-1,.2],[1,.2],[-1,.8],[1,.8]])box(g,x*w*.42-z/2,y*w-z/2,z,z,A)}],
 bot:(p,w,[G])=>{const L=[['i','b','a'],['a','b','i'],['c','i','b'],['b','i','a']].map(c=>boteh(w*.21,1.1,p,...c.map(e=>p[e])));return[w*2.6,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=P/4;for(let i=-2;i<6;i++){const k=(i+4)%4;L[k].lay(g,-P/2+(i+.15)*z,w*.27);L[k].lay(g,-P/2+(i-.35)*z,w*.73)}}]},
 // half motifs along the inner edge: they seem to go on beyond it
 half:(p,w,[G,A,B,C])=>[w*2.6,(g,P)=>{box(g,-P/2,0,P+1,w,G);for(const[x,c,d]of[[-P/2,A,C],[0,B,A],[P/2,A,C]]){g.save();g.translate(x,0);nest(g,w*.95,w*.86,[[0,p.k],[1,c],[w*.22,p.k],[w*.28,d]],(a,b)=>stp(a,b,5));g.restore()}for(const x of[-P/4,P/4]){g.save();g.translate(x,w);nest(g,w*.4,w*.42,[[0,p.k],[1,C]],(a,b)=>stp(a,b,3));g.restore()}}],
 // large slanting leaves between hooks
 leafs:(p,w,[G,A,B])=>[w*2.5,(g,P)=>{box(g,-P/2,0,P+1,w,G);const u=w/34;for(const[x,c,d]of[[-P/2,A,B],[0,B,A],[P/2,A,B]]){g.save();g.translate(x,w/2);g.transform(1,0,-.55,1,0,0);const L=stp(w*.2,w*.42,6);bands(g,L,[[2.4,p.k]]);area(g,L,c);area(g,L.map(([x,y])=>[x*.5,y*.62]),p.a);line(g,[[0,-w*.36],[0,w*.36]],u*1.6,p.k,'butt');g.restore();const X=x+P/4;for(const[W,q]of[[u*4+1.8,p.k],[u*4,d]]){line(g,[[X,w*.88],[X,w*.42]],W,q);for(const s of[-1,1])line(g,[[X,w*.42],[X+s*w*.24,w*.42],[X+s*w*.24,w*.66],[X+s*w*.13,w*.66]],W,q)}g.save();g.translate(X,w*.2);dia(g,w*.09,w*.09);ink(g,c,p.k,1);g.restore()}}],
 rhomb:(p,w,[G,A,B,C])=>[w*3.3,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=P/3;for(let i=-2;i<=2;i++){const c=[A,B,C][(i+3)%3],d=[B,A,p.a][(i+3)%3];g.save();g.translate(i*z,w/2);ds(g,z*.42,w*.43,6,[[0,p.k],[1.1,c],[w*.13,p.i],[w*.17,p.k],[w*.2,d],[w*.3,p.i]]);g.restore();for(const e of[-1,1]){g.save();g.translate((i+.5)*z,w/2+e*w*.5);g.scale(1,e);const t=[[-z*.24,0],[-z*.24,-1.5],[-z*.16,-1.5],[-z*.16,-w*.1],[-z*.08,-w*.1],[-z*.08,-w*.19],[z*.08,-w*.19],[z*.08,-w*.1],[z*.16,-w*.1],[z*.16,-1.5],[z*.24,-1.5],[z*.24,0]];trace(g,t);ink(g,e>0?d:c,p.k,1.6);g.restore()}}}],
 // small diamonds, each quartered in two dyes
 quart:(p,w,[G,A,B,C])=>[w*1.7,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=P/2;for(let i=-1;i<=1;i++){g.save();g.translate(i*z,w/2);const O=stp(z*.46,w*.44,5);bands(g,O,[[2.4,p.k]]);area(g,O,A);trace(g,O);g.clip();const c=i?B:C;box(g,0,-w,z,w,c);box(g,-z,0,z,w,c);box(g,-.7,-w,1.4,2*w,p.k);box(g,-z,-.7,2*z,1.4,p.k);g.restore()}}],
 // wave and dot
 wave:(p,w,[G,A,B])=>[w*2.4,(g,P)=>{box(g,-P/2,0,P+1,w,G);const q=[];for(let i=-3;i<=3;i++){const y=i%2?w*.8:w*.2,x=i*P/2;q.push([x-P*.1,y],[x+P*.1,y])}line(g,q,w*.17+1.8,p.k,'butt');line(g,q,w*.17,A,'butt');for(const[x,y]of[[-P/2,.3],[0,.72],[P/2,.3]]){g.save();g.translate(x,w*y);dia(g,w*.17,w*.17);ink(g,B,p.k,1.6);g.restore()}}],
};
/* end: a place along the stripe where a repeat is to end whole */
const strip=(g,L,y,w,p,kind,cs,end)=>{if(kind=='line')return box(g,-L/2,y,L,w,cs[0]);const[P0,fn]=TILE[kind](p,w,cs),n=max(1,round(L/P0)),P=P0,c=cell(P+1,w,b=>{b.translate(0,-w/2);fn(b,P)}),s=end==null?0:(((end-P/2-(kind=='kash'?w*.16:0))%P)+P)%P;for(let i=-ceil(n/2)-2;i<=ceil(n/2)+1;i++)c.lay(g,i*P+s,y+w/2)};
/* the long borders of a rug that lies along the sheet (or stands, on an upright sheet). list from the outer edge in: [width, kind, dyes].
   mid: the middle of the rug lies in the middle of the sheet, so both borders show; else it lies on the origin */
const rug=(w,h,o,mid)=>{const up=h>w,{cx,cy}=o,m=mid?(up?w/2:h/2):up?cx:cy,S=mid?m:up?max(cx,w-cx):max(cy,h-cy),z=up?min(1,S/118):1;return{up,m,S,z,X:up?m:cx,Y:up?cy:m,at:(t,s)=>up?[m+s,cy+t]:[cx+t,m+s],L:2*(up?max(cy,h-cy):max(cx,w-cx))+60}};
const rails=(g,r,list,p)=>{let W=0;for(const e of[-1,1]){g.save();r.up?g.transform(0,1,-e,0,r.X+e*r.S,r.Y):g.transform(1,0,0,-e,r.X,r.Y+e*r.S);let y=0;for(const[w,k,c]of list){const q=w*r.z;strip(g,r.L,y,q+.4,p,k,c);y+=q}W=y;g.restore()}return W};
const thick=(l,r)=>l.reduce((a,b)=>a+b[0],0)*r.z;

/* ================================================================ Qashqai emblem */
designs['qashqai-emblem']={fa:'ترنج قشقایی',en:'Qashqai emblem medallion',from:'Fars',type:'qashqai-emblem',like:['https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category','https://collections.vam.ac.uk/item/O67583/','https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category','https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category'],tone:['ivory','navy','red','blue'],
 dyes:[
  {k:'#1A1218',f:'#141C36',g:'#1D2843',t:'#2A3860',u:'#141C33',d:'#9C2C27',a:'#D99A6C',b:'#9C2C27',c:'#4F6E94',s:'#6A7750',t2:'#4A3226',i:'#E9DEC6'},
  {k:'#17111A',f:'#161F3A',g:'#E9DEC6',t:'#F1E8D4',u:'#D6C8AA',d:'#1D2843',a:'#D0A046',b:'#8A2522',c:'#4A6C98',s:'#55704D',t2:'#C8713A',i:'#E9DEC6'},
  {k:'#1B0F12',f:'#5E1518',g:'#9C2C27',t:'#AE3A30',u:'#7E1F1E',d:'#1D2843',a:'#D0A046',b:'#A8322B',c:'#52779C',s:'#55704D',t2:'#C9793F',i:'#E9DEC6'},
  {k:'#12101A',f:'#141D38',g:'#22305A',t:'#2C3C66',u:'#17203A',d:'#1D2843',a:'#D0A046',b:'#9C2C27',c:'#5B80A4',s:'#55704D',t2:'#C9793F',i:'#E9DEC6'}],
 draw:function*(g,w,h,p,o){const crab=o.v>3,v=crab?(o.v-4)*2:o.v,r=rug(w,h,o,v==3),{X,Y,up,z}=r,D=o.L*1.42,all=(g,fn)=>{g.save();g.translate(X,Y);if(up)g.transform(0,1,1,0,0,0);fn(g);g.restore()};
  const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e));
  const edge=[[[3,'line',[p.d]],[7,'zig',[p.i,p.b,p.d]],[1.6,'line',[p.k]],[26,'vine',[p.i,p.d]],[1.6,'line',[p.k]],[7,'slant',[p.b,p.i,p.c,p.a]],[1.6,'line',[p.k]]],
   [[8,'dots',[p.i,p.b,p.c]],[1.4,'line',[p.k]],[6,'zig',[p.a,p.d]],[1.4,'line',[p.k]],[30,'vine',[p.b,p.i]],[1.4,'line',[p.k]],[6,'zig',[p.a,p.d]],[1.4,'line',[p.k]],[8,'dots',[p.d,p.i,p.t2]],[1.4,'line',[p.k]]],
   [[3,'line',[p.d]],[6,'zig',[p.a,p.d]],[1.4,'line',[p.k]],[22,'vine',[p.i,p.c]],[1.4,'line',[p.k]],[6,'zig',[p.d,p.a]],[1.4,'line',[p.k]]],
   [[3,'line',[p.b]],[8,'check',[p.i,p.d]],[1.4,'line',[p.k]],[22,'vine',[p.b,p.i]],[1.4,'line',[p.k]],[6,'slant',[p.a,p.d,p.i,p.b]],[1.4,'line',[p.k]]]][v],bw=thick(edge,r),B=r.S-bw,sow=sower(r,B,o);
  if(v==0){ // one ivory medallion on indigo, its emblem as wide as the sheet, botehs in rows in the red corners
   const A=o.L*2.12,H=r.S*1.36,n=15,C=A*1.62,CB=H*1.62,EZ=(B-7)/.7,EA=A*.98,EW=EZ*.13,EC=EZ*.3; // the emblem: EA along, EZ across, all four arms inside the borders
abrash(g,0,0,w,h,p.d,up,.02);yield;
   const bt=['i','a','c','i'].map((c,i)=>boteh(8.2,1.15,p,p[c],p[['b','b','i','c'][i]],p[['a','k','b','a'][i]]));for(const[i,j,x,y]of grid(X,Y,w,h,19,21))bt[(j%4+4)%4].lay(g,x+(j%2?9.5:0),y);yield;
   all(g,g=>{ds(g,C,CB,22,[[-5,p.k],[-3.6,p.i],[-1.6,p.k],[0,p.g]])});
   const M=up?turn90(stp(A,H,n)):stp(A,H,n),O=up?turn90(stp(C,CB,22)):stp(C,CB,22);
   const fl=[F('f11',1.25,'b','i','a'),F('f11',1.25,'i','b','a'),F('f11',1.25,'a','b','i')],sm=[F('f7',1.2,'a','b','i'),F('f7',1.2,'c','i','b'),F('f5',1.2,'i','b','a')],ti=[F('x5',1.2,'b','i','a'),F('x5',1.2,'s','a','i'),F('x3',1.2,'a','b'),F('x3',1.2,'c','i')];yield;
   const L=leaves(p,30,[p.a,p.s,p.c,p.b]);
   put(g,sow(w,h,b=>{cut(b,O,X,Y,5,1);cut(b,M,X,Y,13)},[{of:fl,n:700,far:36},{of:L,n:1500,flip:1,gap:.6,like:34},{of:sm,n:900,gap:1},{of:ti,n:2600,gap:.6}],4));yield;
   all(g,g=>{ds(g,A,H,n,[[-10,p.k],[-8.6,p.a],[-5,p.k],[-3.8,p.b],[0,p.k],[1.4,p.i],[5,p.c],[7.4,p.i]]);
    if(crab){const u=o.L*1.6,lw=u*.082;arms(g,u,CRAB,'mir',lw,p.d,p.k);arms(g,u,CRAB.slice(0,1),'mir',lw*.3,p.a);ds(g,u*.3,u*.3,6,[[0,p.k],[1.4,p.b],[8,p.k],[9.4,p.a],[13,p.d]]);return}
    const lw=EW;spin(g,EA,EZ,EMB.slice(0,1),lw,p.d,p.k);spin(g,EA,EZ,EMB.slice(0,1),lw*.3,p.a);ds(g,EC,EC,6,[[0,p.k],[1.4,p.b],[8,p.k],[9.4,p.a],[13,p.d]])});yield;
   const ban=cnv(ceil(w*.5),ceil(h*.5));{const b=ctx(ban);b.scale(.5,.5);cut(b,M,X,Y,17,1);b.globalCompositeOperation='destination-out';b.translate(X,Y);if(up)b.transform(0,1,1,0,0,0);const u=o.L*1.6;crab?arms(b,u,CRAB,'mir',u*.082+5,'#000'):spin(b,EA,EZ,EMB.slice(0,1),EW+5,'#000');dia(b,crab?u*.34:EC*1.14,crab?u*.34:EC*1.14);b.fill()}
   const f2=[F('f11',1.2,'b','a','i'),F('f11',1.2,'c','i','b')],s2=[F('f7',1.15,'b','i','a'),F('f7',1.15,'c','a','b'),F('sprig',1.15,'b','a','i'),F('sprig',1.15,'a','b','i')],t2=[F('x5',1.15,'b','a','k'),F('x5',1.15,'s','i','b'),F('x3',1.15,'c','i'),F('x3',1.15,'a','b')];
   put(g,strew(w,h,b=>b.drawImage(ban,0,0,ban.width*2,ban.height*2),[{of:f2,n:500,far:40},{of:L,n:900,flip:1,gap:.6,like:40},{of:s2,n:700,gap:1.2},{of:t2,n:2200,gap:.8}],9));
  }
  if(v==1){ // three white diamonds in a dark octagon
   box(g,0,0,w,h,p.g);const len=D*1.56,O0=oct(len,B-5,B*.62),O=up?turn90(O0):O0,a=D*.5,b=min(B*.93,D*.56),sh=stp(a,b,9),M=up?turn90(sh):sh;
   const cs=[F('x5',1.2,'b','i','a'),F('x5',1.2,'c','i','b'),F('x3',1.2,'s','a')],cf=[F('f7',1.2,'b','a','i'),F('f7',1.2,'c','i','b'),F('sprig',1.2,'b','a','i')],cg=[F('f11',1.5,'b','a','i'),F('f11',1.5,'d','i','b'),F('sprig3',1.5,'b','a','i'),F('sprig3',1.5,'c','b','a')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);cut(q,O,X,Y,6)},[{of:cg,n:900,gap:1.4,like:30},{of:cf,n:1200,gap:1},{of:cs,n:2500,gap:.7}],2));yield;
   all(g,g=>{for(const[d,c]of[[5,p.k],[4,p.b],[1.4,p.k],[0,p.d]])area(g,oct(len+d,B-5+d,B*.62+d*.5),c)});yield;
   const T1=[F('peacock',1.75,'c','i','b'),F('peacock',1.75,'b','a','i'),F('hook',1.9,'s','b','i'),F('hook',1.9,'a','b','i'),F('goat',1.65,'a','b','i'),F('goat',1.65,'i','b','a')],T2=[F('hen',1.45,'i','b','a'),F('hen',1.45,'b','a','a'),F('hen',1.45,'c','i','a'),F('bird',1.5,'a','b','b'),F('dog',1.5,'t2','i','b'),F('sprig3',1.4,'b','i','a')],T3=[F('f7',1.2,'b','a','i'),F('f7',1.2,'i','b','a'),F('f7',1.2,'t2','i','b'),F('ess',1.1,'a','b'),F('ess',1.1,'i','b'),F('sprig',1.15,'i','b','a')],T4=[F('x5',1.15,'i','b','a'),F('x3',1.15,'a','b'),F('x3',1.15,'c','i'),F('x3',1.15,'b','i')];yield;
   put(g,sow(w,h,q=>{cut(q,O,X,Y,4,1);for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);cut(q,M,x,y,13)}},[{of:T1,n:900,flip:1,like:44,gap:1},{of:T2,n:1200,flip:1,like:24,gap:1},{of:T3,n:1600,gap:1},{of:T4,n:3000,gap:.6}],11));yield;
   const hx=F('f7',1.25,'t2','a','b'),R1=[F('f13',1.75,'t2','s','a'),F('f13',1.75,'a','t2','b')],bd=[F('bird',1.25,'c','a','b'),F('bird',1.25,'b','a','k')],e2=F('x5',1.2,'b','a','k'),e3=F('x3',1.2,'s','a');
   const med=k=>cell(a*2+34,b*2+34,g=>{ds(g,a,b,9,[[0,p.k],[1.4,p.i]]);latch(g,a,b,9,9,2.6,p.b,p.i);ds(g,a,b,9,[[-1,p.k],[.5,p.b],[4,p.k],[5.2,p.i],[9,p.c],[11.4,p.i]]);
     const q=min(1,b/84);g.scale(q,q);for(const[x,y]of[[0,-b*.6/q],[0,b*.6/q],[a*.62/q,0],[-a*.62/q,0]]){g.save();g.translate(x,y);const H=hexa(13,10,6);area(g,H.map(([x,y])=>[x*1.1,y*1.12]),p.k);area(g,H,p.d);area(g,H.map(([x,y])=>[x*.86,y*.86]),p.c);g.restore();hx.lay(g,x,y)}R1[k].lay(g,0,0);g.scale(1/q,1/q);
     if(q>.8)for(const s of[-1,1])for(const e of[-1,1]){bd[e>0?1:0].lay(g,s*a*.35,e*b*.27,-s,1);e2.lay(g,s*a*.2,e*b*.5);e3.lay(g,s*a*.5,e*b*.13);e3.lay(g,s*a*.1,e*b*.36)}
     for(const e of[-1,1])box(g,-3,e*(b+4)-6,6,12,p.i)});
   yield;for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);med(i?0:1).lay(g,x,y);yield}
  }
  if(v==2){ // three emblems on indigo, red outer field, botehs and hens
   abrash(g,0,0,w,h,p.g,up,.025);const len=D*1.62,a=D*.49,b=min(B*.92,D*.55),Q0=pan(len,B-2,len*.66,7),Q=up?turn90(Q0):Q0,sh=stp(a,b,10),M=up?turn90(sh):sh;
   const E=[F('hen',1.6,'d','i','a'),F('hen',1.6,'i','d','a'),F('sprig3',1.45,'a','d','i'),F('f11',1.5,'i','d','a'),boteh(10,1.2,p,p.d,p.a,p.i),boteh(10,1.2,p,p.i,p.d,p.a)],e=[F('f7',1.25,'a','d','i'),F('x5',1.3,'i','d','a'),F('x3',1.3,'d','i')];put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);cut(q,Q,X,Y,7)},[{of:E,n:900,flip:1,gap:2,like:36},{of:e,n:1600,gap:1.6}],3));yield;
   all(g,g=>{for(const[d,c]of[[5,p.k],[3.8,p.i],[1.4,p.k],[0,p.d]])area(g,pan(len+d,B-2+d,len*.66+d*.4,7),c)});
   const bo=[['b','i','a'],['i','b','a'],['a','b','i'],['s','a','b'],['c','i','b']].map(c=>boteh(9.4,1.15,p,...c.map(e=>p[e]))),hn=[F('hen',1.3,'i','b','a'),F('hen',1.3,'b','i','a'),F('hen',1.3,'a','b','b'),F('hen',1.3,'c','i','a')],s3=[F('f7',1.15,'b','a','i'),F('f7',1.15,'i','b','a'),F('f5',1.15,'a','b','i')],s4=[F('x5',1.15,'i','b','a'),F('x3',1.15,'a','b'),F('x3',1.15,'b','i'),F('x3',1.15,'c','i')];yield;
   put(g,sow(w,h,q=>{cut(q,Q,X,Y,4,1);for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);cut(q,M,x,y,9)}},[{of:[...bo,...hn],n:1700,gap:1.6,like:34},{of:s3,n:900},{of:s4,n:2600,gap:.8}],21));yield;
   const G=[[p.i,p.b,p.d,p.a],[p.b,p.i,p.d,p.a],[p.i,p.b,p.d,p.a]],ht=F('f7',1.5,'a','b','i'),q1=F('x5',1.3,'c','a','b'),q2=F('f5',1.3,'c','a','i'),q3=F('x3',1.3,'a','k');
   const med=([gr,rim,arm,co],k)=>cell(a*2+30,b*2+30,g=>{ds(g,a,b,10,[[-8,p.k],[-6.6,p.i],[-4,p.k],[-3,p.a],[0,p.k],[1.4,rim],[5.4,p.k],[6.6,gr]]);emblem(g,min(a,b)*.92,p,{arm,core:rim,vein:p.a,heart:ht,lw:min(a,b)*.105,crab});const R=min(a,b)*.92;if(crab)for(const s of[-1,1])for(const e of[-1,1]){q2.lay(g,s*a*.33,e*b*.42);q1.lay(g,s*a*.6,e*b*.2);q3.lay(g,s*a*.14,e*b*.66)}else for(let e=0;e<4;e++)for(const[q,x,y]of[[q2,.16,.42],[q1,-.4,.52],[q3,-.13,.76]]){let X=x,Y=y;for(let i=0;i<e;i++)[X,Y]=[-Y,X];q.lay(g,X*R,Y*R)}for(const e of[-1,1]){g.save();g.scale(e,1);box(g,a*.98,-5,13,10,p.k);box(g,a*.98,-3.4,13,6.8,p.a);g.restore()}});
   for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);med(G[i+1],i).lay(g,x,y);yield}
  }
  if(v==3){ // the emblem as an all-over repeat, dark field as a soft octagon, ivory corners
   abrash(g,0,0,w,h,p.g,up,.03);const sy=(2*B)/max(2,round(2*B/74)),a=min(36,sy*.485),b=a,sx=a*2.33,R=[p.b,p.i,p.a,p.s];const hs=F('f5',1.05,'i','b','a');
   const M=R.map((c,k)=>cell(a*2+10,b*2+10,g=>{const li=c==p.i||c==p.a;ds(g,a,b,8,[[0,p.k],[1.3,li?p.b:p.i],[3.6,p.k],[4.8,c]]);emblem(g,a*.93,p,{arm:li?p.d:p.i,core:li?p.a:p.b,lw:a*.108,heart:hs});const q=fig('x3',1.1,p,li?p.b:p.a,p.k,0);for(const s of[-1,1])for(const e of[-1,1])q.lay(g,s*a*.36,e*b*.36)}));yield;
   const rs=[F('f7',1.2,'i','b','a'),F('f7',1.2,'t2','i','b')],st=[F('x5',1.15,'a','b','i'),F('x3',1.15,'c','i'),F('x3',1.15,'b','a')],n=round(2*B/sy);
   const P=up?(t,s)=>[X+s,Y+t]:(t,s)=>[X+t,Y+s];const T0=ceil(r.L/2/sx)+1;const pts=[];for(let i=-2*T0;i<=2*T0;i++)for(let j=-n;j<=n;j++)if((i+j)%2==0){const s=j*sy/2+0;if(abs(s)>B+a)continue;pts.push([i,j,...P(i*sx/2,s)])}
   put(g,strew(w,h,q=>{q.fillRect(0,0,w,h);for(const[,,x,y]of pts)cut(q,stp(a,b,8),x,y,2)},[{of:rs,n:900,gap:1},{of:st,n:3500,gap:.8}],6));yield;
   for(const[i,j,x,y]of pts)M[(((i+j)/2)%4+4)%4].lay(g,x,y);yield;
   // corner pieces far along the rug
   const len=o.L*2.55;g.save();g.beginPath();g.rect(0,0,w,h);const O=mir([[0,-B-9],[len*.72,-B-9],[len*.72,-B],...Array.from({length:9},(_,i)=>[[len*.72+(i+1)*len*.36/9,-B+i*B/9*1],[len*.72+(i+1)*len*.36/9,-B+(i+1)*B/9]]).flat()]);const OO=up?turn90(O):O;g.save();g.translate(X,Y);[...OO].reverse().forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.restore();g.clip('evenodd');box(g,0,0,w,h,p.i);
   const bt=[['b','i','a'],['d','a','b'],['c','i','b'],['a','b','i']].map(c=>boteh(9,1.15,p,...c.map(e=>p[e])));for(const[i,j,x,y]of grid(X,Y,w,h,21,24))bt[((i+2*j)%4+4)%4].lay(g,x+(j%2?10.5:0),y);g.restore();
   g.save();g.translate(X,Y);bands(g,OO,[[7,p.k],[5,p.b],[2,p.k]]);g.restore();
  }
  yield;rails(g,r,edge,p);yield}};

/* ================================================================ Shekarlu */
designs['shekarlu']={fa:'شکرلو',en:'Shekarlu',from:'Semirom',type:'shekarlu',like:['https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category','https://georgiamuseum.org/online-exhibitions/beyond-utility-rugs-of-southwest-persia/','https://georgiamuseum.org/online-exhibitions/beyond-utility-rugs-of-southwest-persia/','https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category'],tone:['red','blue','ivory','red'],
 dyes:[
  {k:'#1D0F10',f:'#6A1D17',g:'#A33B2C',t:'#B24A38',u:'#8A2E22',d:'#2A3550',a:'#D2A448',b:'#9C3226',c:'#6E90A6',s:'#5D7552',t2:'#5A3A2A',i:'#EADFC8'},
  {k:'#16141C',f:'#243A50',g:'#4F6F8C',t:'#5E7F9C',u:'#3F5D78',d:'#26344E',a:'#D2A448',b:'#A33B2C',c:'#33527A',s:'#5D7552',t2:'#5A3A2A',i:'#EADFC8'},
  {k:'#1B1214',f:'#5E1F1A',g:'#A33B2C',t:'#B24A38',u:'#8A2E22',d:'#26344E',a:'#D2A448',b:'#A33B2C',c:'#4F6F8C',s:'#5D7552',t2:'#5A3A2A',i:'#EADFC8'},
  {k:'#171514',f:'#66201A',g:'#A33B2C',t:'#B24A38',u:'#8A2E22',d:'#2A3550',a:'#D2A448',b:'#9C3226',c:'#4F6F8C',s:'#4C6A4A',t2:'#5A3A2A',i:'#EADFC8'}],
 draw:function*(g,w,h,p,o){const v=o.v,r=rug(w,h,o,v==1),{X,Y,up}=r,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e));
  const edge=[[[3,'line',[p.t2]],[6,'zig',[p.b,p.i]],[1.4,'line',[p.k]],[44,'poly',[p.i]],[1.4,'line',[p.k]],[6,'slant',[p.b,p.i,p.c,p.i]],[1.4,'line',[p.k]]],
   [[5,'zig',[p.b,p.i]],[1.4,'line',[p.k]],[38,'poly',[p.i]],[1.4,'line',[p.k]],[5,'zig',[p.b,p.i]],[1.4,'line',[p.k]]],
   [[3,'line',[p.b]],[7,'dots',[p.i,p.c,p.b]],[1.4,'line',[p.k]],[42,'poly',[p.i]],[1.4,'line',[p.k]],[7,'check',[p.d,p.i]],[1.4,'line',[p.k]]],
   [[3,'line',[p.b]],[7,'heads',[p.b,p.s,p.k]],[1.4,'line',[p.k]],[42,'poly',[p.i]],[1.4,'line',[p.k]],[6,'zig',[p.a,p.d]],[1.4,'line',[p.k]]]][v],B=r.S-thick(edge,r),sow=sower(r,B,o);
  if(v<2)abrash(g,0,0,w,h,p.g,up,.028,v+4);yield;
  if(v==0){ // combs, shrubs and animals, loosely spaced on one even red
   const cs=['a','i','c','s'],big=[...cs.map((c,i)=>F(i%2?'comb2':'comb',2.05,c,['b','d','i','a'][i],['i','b','a','i'][i])),...cs.map((c,i)=>F(i%2?'comb':'comb2',2.05,c,['d','s','a','i'][i],'k'))],an=[F('goat',1.9,'i','d','a'),F('goat',1.9,'a','d','a'),F('goat',1.9,'d','a','i'),F('peacock',1.7,'c','i','a'),F('goat',1.9,'c','i','a')],sh=[F('shrub',1.7,'a','i','d'),F('shrub',1.7,'i','a','d'),F('hook',1.8,'i','a','d'),F('tree',1.7,'a','i','d')],st=[F('f11',1.6,'i','d','a'),F('f11',1.6,'a','s','i'),F('f11',1.6,'d','a','i'),F('ess',1.6,'a','i'),F('ess',1.6,'i','a'),F('ess',1.6,'c','i')],ti=[F('x5',1.5,'i','d','a'),F('x5',1.5,'a','d','i'),F('x3',1.6,'c','i'),F('x3',1.6,'s','a')];yield;
   put(g,sow(w,h,q=>q.fillRect(0,0,w,h),[{of:big,n:260,far:66,gap:4,like:150},{of:an,n:500,far:56,gap:3,flip:1,like:140},{of:sh,n:600,far:52,gap:3,like:120},{of:st,n:900,gap:3.5,like:60},{of:ti,n:900,gap:4}],14));
  }
  if(v==1){ // fifteen combs in ranks on blue, bird-head medallions between them
   const c1=['b','a','i','s','b','i','a'].map((c,i)=>F(i%2?'comb2':'comb',2.1,c,['i','b','d','a','a','b','d'][i],'k')),sx=o.whole&&!up?100:92,n=up?2:3,sy=2*B/n,P=[];
   const M=[['b','i','a'],['i','b','d'],['a','d','b'],['d','a','b']].map(([A,Bb,C])=>cell(80,80,g=>{latch(g,21,21,3,9,3,p[A],p.k);for(const e of[0,1,2,3]){g.save();g.rotate(e*PI/2);line(g,[[0,-20],[0,-31],[6,-31],[6,-26]],4.6,p.k);line(g,[[0,-20],[0,-31],[6,-31],[6,-26]],2.8,p[A]);g.restore()}ds(g,23,23,6,[[-1.2,p.k],[0,p[A]],[4,p.k],[5.2,p[Bb]],[9,p.k],[10,p[C]]]);F('f5',1.5,Bb,A,'i').lay(g,0,0)}));yield;
   const T0=ceil(r.L/2/sx)+1;const at=(t,s)=>up?[X+s,Y+t]:[X+t,Y+s];
   for(let i=-T0;i<=T0;i++)for(let j=0;j<n;j++)P.push([i,j,...at((i+.5)*sx+(j%2?0:3),-B+(j+.5)*sy),0]);for(let i=-T0;i<=T0;i++)for(let j=0;j<n-1;j++)P.push([i,j,...at(i*sx+(j?-3:3),-B+(j+1)*sy),1]);
   if(o.whole){const[x0,,x1]=room(r,B,o);P.splice(0,P.length,...P.filter(([,,x,,m])=>x-(m?33:16)>x0&&x+(m?33:16)<x1))} // only whole ones
   for(const[i,j,x,y,m]of P)m?M[((i*3+j)%4+4)%4].lay(g,x,y):c1[((i*2+j*3)%7+7)%7].lay(g,x,y);yield;
   const an=[F('goat',1.4,'i','b','a'),F('goat',1.4,'d','a','a'),F('hen',1.5,'a','b','b'),F('hen',1.5,'i','b','a'),F('sprig3',1.35,'b','a','i')],s=[F('ess',1.35,'i','b'),F('ess',1.35,'a','b'),F('ess',1.35,'d','i'),F('f7',1.35,'b','i','a'),F('f7',1.35,'i','b','a')],ti=[F('x5',1.3,'i','b','a'),F('x3',1.4,'d','i'),F('x3',1.4,'a','b'),F('x3',1.4,'b','i')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const[,,x,y,m]of P){m?cut(q,stp(32,32,5),x,y,2):cut(q,oct(17,13,2),x,y,2)}},[{of:an,n:700,flip:1,gap:2,like:60},{of:s,n:900,gap:2},{of:ti,n:1600,gap:1.6}],8));
  }
  if(v==2){ // canes from one end to the other
   const cs=[p.b,p.c,p.a,p.s,p.i],n=up?6:B>200?11:5,W=2*B/n;const bud=(c,A,Bb,C)=>fig(c,1.12,p,p[A],p[Bb],p[C]);yield;
   for(let j=0;j<n;j++){const k=(j+5-n%5+2)%5,c=cs[k],q=-B+j*W,st=[p.i,p.i,p.b,p.i,p.b][k],bl=[[['a','i','b'],['i','c','a']],[['b','i','a'],['a','b','i']],[['b','i','d'],['d','i','b']],[['i','b','a'],['b','a','i']],[['c','a','b'],['b','a','c']]][k].map(c=>bud('f11',...c)),P=W*2.5;
    const t=cell(P+1,W+1.6,g=>{box(g,-P/2-1,-W/2-.8,P+3,W+1.6,p.k);box(g,-P/2-1,-W/2+.3,P+3,1.5,k==4?p.t2:p.i);box(g,-P/2-1,-W/2+1.4,P+3,W-1.9,c);const a=W*.27;const z=[];for(let i=-3;i<=3;i++)z.push([i*P/2-P*.06,i%2?a:-a],[i*P/2+P*.06,i%2?a:-a]);const lf=k==3?p.a:p.s;
      // a flower on its own stalk in every bend, leaves beside it and where the stem crosses the middle
      for(const[x,s]of[[0,1],[P/2,-1],[-P/2,-1]])line(g,[[x,-s*a],[x,s*W*.1]],3.2,p.k,'butt');line(g,z,4,p.k,'butt');line(g,z,2.4,st,'butt');for(const[x,s]of[[0,1],[P/2,-1],[-P/2,-1]]){line(g,[[x,-s*a],[x,s*W*.1]],1.8,st,'butt');for(const e of[-1,1]){leaf(g,x+e*P*.07,-s*a,W*.2,(e>0?0:PI)+e*s*1,e*s*.6,p,lf);leaf(g,x+e*P*.12,-s*a*.94,W*.15,(e>0?0:PI)-e*s*.35,-e*s*.6,p,lf)}bl[s>0?0:1].lay(g,x,s*W*.17)}
      for(const s of[-1,1])for(const e of[-1,1])leaf(g,s*P*.25,0,W*.19,e*.5+(e>0?0:PI),e*.6,p,lf)});
    const off=(j*37%11)/11*P,m=ceil(r.L/2/P)+1;for(let i=-m;i<=m;i++){g.save();if(up){g.translate(X+q+W/2,Y+i*P+off);g.rotate(PI/2)}else g.translate(X+i*P+off,Y+q+W/2);t.lay(g,0,0);g.restore()}yield}
  }
  if(v==3){ // two hooked medallions, then the flat woven end
   const D=o.L*1.5,a=D*.485,b=min(B*.94,D*.53);abrash(g,0,0,w,h,p.g,up,.03,8);const sh=stp(a+7,b+7,9),M=up?turn90(sh):sh;yield;
   const big=[F('comb',1.7,'i','d','a'),F('comb2',1.7,'a','d','i'),F('comb',1.7,'c','i','a'),F('goat',1.6,'i','d','a'),F('goat',1.6,'d','a','i'),F('goat',1.6,'a','d','i'),F('sprig3',1.5,'i','a','d')],md=[F('ess',1.4,'i','d'),F('ess',1.4,'a','d'),F('f9',1.4,'i','d','a'),F('f9',1.4,'d','a','i'),F('hen',1.35,'i','d','a'),F('hen',1.35,'c','i','a')],ti=[F('x5',1.3,'a','d','i'),F('x3',1.4,'i','d'),F('x3',1.4,'d','a'),F('x3',1.4,'c','i')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);cut(q,M,x,y,5)}},[{of:big,n:500,flip:1,gap:3,like:90},{of:md,n:900,flip:1,gap:2.4,like:40},{of:ti,n:1800,gap:1.8}],5));yield;
   const f9=F('f13',2.3,'i','b','a'),f7=F('f7',1.6,'a','b','i'),sq=F('ess',1.5,'i','k'),cb=F('comb',1.55,'i','b','k'),x5=F('x5',1.4,'i','b','a');
   const med=(gr,al)=>cell(a*2+40,b*2+40,g=>{latch(g,a,b,7,15,4.2,p.a,p.k);ds(g,a,b,9,[[-1.4,p.k],[0,p.a],[3.6,p.k],[5,p.b],[9,p.k],[10.2,p.i],[13.4,p.k],[14.6,gr]]);
      const A=a*.52,Bb=b*.52;latch(g,A,Bb,3,9,2.8,al,p.k);ds(g,A,Bb,6,[[-1.4,p.k],[0,al],[3,p.k],[4.2,p.b],[A*.36,p.k],[A*.36+1.2,gr]]);f9.lay(g,0,0);
      ring(g,a,b,stp(a,b,9),stp(A+8,Bb+8,6),16,[{of:[f7,F('f9',1.3,'i','b','a'),F('hen',1.35,'i','b','a')],n:500,like:24,flip:1,gap:1},{of:[x5,F('x3',1.3,'a','b'),F('x3',1.3,'i','b')],n:900,gap:.7}],3)});
   const ms=[med(p.s,p.i),med(p.c,p.i)];for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);ms[i?0:1].lay(g,x,y);yield}
   for(const i of[-1,0]){const[x,y]=r.at((i+.5)*D,0);g.save();g.translate(x,y);dia(g,8,8);ink(g,p.i,p.k,2);dia(g,4,4);ink(g,p.b,p.k,1);g.restore()}
  }
  yield;rails(g,r,edge,p);
  // the woven end; a whole carpet has its border there instead
  if(v==3&&!o.whole){const E=o.L*2.62;g.save();for(const e of[-1,1]){g.save();g.transform(...(up?[1,0,0,e,X,Y+e*E]:[0,1,e,0,X+e*E,Y]));let y=0;const kl=[[9,'zig',[p.a,p.b]],[2,'line',[p.k]],[14,'dots',[p.d,p.a,p.b]],[2,'line',[p.k]],[9,'slant',[p.s,p.i,p.b,p.i]],[2,'line',[p.k]],[14,'dots',[p.b,p.i,p.s]],[2,'line',[p.k]],[9,'zig',[p.i,p.c]],[2,'line',[p.k]]];for(const[q,k,c]of[[2,'line',[p.k]],[7,'check',[p.i,p.d]],[2,'line',[p.k]],[26,'poly',[p.i]],[2,'line',[p.k]],...kl,[20,'line',[p.b]],[2,'line',[p.k]],...kl,[20,'line',[p.b]],[2,'line',[p.k]],...kl,...kl,...kl,...kl,...kl,...kl]){if(y>r.L/2-E+60)break;strip(g,2*max(w,h),y,q+.4,p,k,c);y+=q}g.restore()}g.restore()}
  yield}};

{const d=designs['qashqai-emblem'];for(const[i,c]of[[0,'ivory and red'],[2,'red and indigo']]){d.tone.push(c);d.dyes.push(d.dyes[i]);d.like.push(d.like[i])}}
/* ================================================================ Khamseh */
designs['khamseh']={fa:'خمسه',en:'Khamseh',from:'Eastern Fars',type:'khamseh',like:['https://collection.powerhouse.com.au/object/441895','https://georgiamuseum.org/online-exhibitions/beyond-utility-rugs-of-southwest-persia/','https://www.bbolour.com/south-persian','https://hagopmanoyan.com/product/khamseh-carpet-107/'],tone:['navy','blue','navy','red'],
 dyes:[
  {k:'#0C0E1A',f:'#141A2E',g:'#1A2138',t:'#242C48',u:'#131829',d:'#11172A',a:'#CF8F5B',b:'#872823',c:'#4B6C88',s:'#55694C',t2:'#46301F',i:'#E4D8BE'},
  {k:'#13111A',f:'#1B2D4A',g:'#E4D8BE',t:'#EDE3CC',u:'#CFC0A0',d:'#1A2138',a:'#B98E3E',b:'#872823',c:'#3F6A96',s:'#4E6B4C',t2:'#7A5128',i:'#E4D8BE'},
  {k:'#0E0D16',f:'#191B30',g:'#1A2138',t:'#252D4A',u:'#121728',d:'#5E1A1C',a:'#D08A72',b:'#872823',c:'#B65A4E',s:'#56714E',t2:'#7E8A5A',i:'#E4D8BE'},
  {k:'#170C12',f:'#5C1A16',g:'#A0342A',t:'#B04237',u:'#862820',d:'#1A2138',a:'#B98E3E',b:'#8E2A24',c:'#4B6C88',s:'#3F2434',t2:'#46301F',i:'#E4D8BE'}],
 draw:function*(g,w,h,p,o){const wide=o.v==5,v=wide?1:o.v,r=rug(w,h,o,v==3),{X,Y,up}=r,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e));
  const edge=[[[3,'line',[p.t2]],[7,'dots',[p.d,p.a,p.i]],[1.4,'line',[p.k]],[28,'vine',[p.b,p.i]],[1.4,'line',[p.k]],[6,'zig',[p.i,p.d]],[1.4,'line',[p.k]],[13,'bar',[p.b,p.i,p.c,p.a]],[1.4,'line',[p.k]]],
   [[3,'line',[p.b]],[6,'zig',[p.b,p.i]],[1.4,'line',[p.k]],[27,'vine',[p.d,p.a]],[1.4,'line',[p.k]],[7,'zig',[p.a,p.b]],[1.4,'line',[p.k]]],
   [[3,'line',[p.b]],[7,'slant',[p.b,p.i,p.s,p.i]],[1.4,'line',[p.k]],[28,'vine',[p.i,p.s,[F('f9',1.27,'b','a','i'),F('f9',1.27,'c','i','b'),F('f9',1.27,'d','a','i')]]],[1.4,'line',[p.k]],[7,'dots',[p.b,p.i,p.a]],[1.4,'line',[p.k]]],
   [[3,'line',[p.t2]],[12,'figs',[p.a,[F('tulip',1.35,'b','i','d'),F('tulip',1.35,'d','i','b')],5]],[2.4,'quin',[p.t2,p.i]],[25,'bot',[p.d]],[2.4,'quin',[p.t2,p.i]],[9,'slant',[p.b,p.i,p.c,p.a,p.d]],[1.4,'line',[p.k]]]][v],B=r.S-thick(edge,r),sow=sower(r,B,o);
  if(v==0){const D=o.L*1.44,a=D*.49,b=min(B*.86,D*.52);box(g,0,0,w,h,p.g);const n=9;
   abrash(g,0,0,w,h,p.g,up,.018);
   // cane corners
   const len=D*1.52,Q0=pan(D*1.74,B+1,D*1.06,8),Q=up?turn90(Q0):Q0;
   {const L=[p.b,p.i,p.c,p.a,p.d,p.i],z=5.6;for(let i=0,x=-z*300;x<r.L;x+=z,i++){const c=L[i%6];up?box(g,0,Y+x,w,z+.3,c):box(g,X+x,0,z+.3,h,c);up?box(g,0,Y+x,w,.9,p.k):box(g,X+x,0,.9,h,p.k)}
    g.save();g.translate(X,Y);bands(g,Q,[[11,p.k],[8.6,p.i],[5,p.k]]);area(g,Q,p.g);g.restore()}yield;
   const sh=stp(a,b,n),M=up?turn90(sh):sh;
   const A1=[F('hen',1.5,'i','t2','a'),F('hen',1.5,'a','i','i'),F('hen',1.5,'b','i','a'),F('hen',1.5,'c','i','a'),F('hen',1.5,'t2','a','a')],A2=[F('goat',1.25,'a','i','i'),F('bird',1.35,'c','i','a'),F('hook',1.35,'a','b','i'),F('sprig3',1.3,'b','i','a'),F('peacock',1.25,'b','a','i')],A3=[F('f7',1.2,'b','a','i'),F('f7',1.2,'c','i','b'),F('sprig',1.2,'a','b','i'),F('ess',1.15,'t2','a')],A4=[F('x5',1.2,'a','b','i'),F('x3',1.2,'c','i'),F('x3',1.2,'b','a'),F('x3',1.2,'i','b')];yield;
   put(g,sow(w,h,q=>{cut(q,Q,X,Y,6,1);for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);cut(q,M,x,y,6)}},[{of:A1,n:700,flip:1,like:34},{of:A2,n:700,flip:1,like:50},{of:A3,n:1200},{of:A4,n:3000,gap:.9}],7));yield;
   const med=(gr,rim,s)=>{const c=cell(a*2+16,b*2+16,g=>{ds(g,a,b,n,[[-6.4,p.k],[-5,p.i],[-1.4,p.k],[0,rim],[4,p.k],[5.2,p.a],[7.4,p.k],[8.6,gr]]);const A=a*.4,z=b*.4;ds(g,A,z,5,[[-1.2,p.k],[0,p.i],[3,p.k],[4.2,rim==p.i?p.b:rim],[9,p.d]]);F('f9',1.5,'a','b','i').lay(g,0,0)});return c};
   const ms=[med(p.b,p.c),med(p.c,p.b)];const Hn=['i','a','d'].map((c,i)=>F('hen',1.3,c,['b','d','i'][i],'a')),tn=[F('x5',1.2,'i','b','a'),F('x3',1.2,'a','k'),F('f5',1.2,'i','d','a')],inn=up?turn90(stp(a-11,b-11,n)):stp(a-11,b-11,n),core=up?turn90(stp(a*.42,b*.42,5)):stp(a*.42,b*.42,5);
   const S=strew(a*2,b*2,q=>{q.save();if(up){}q.restore();cut(q,stp(a-11,b-11,n),a,b,0,1);cut(q,stp(a*.42,b*.42,5),a,b,3)},[{of:Hn,n:900,flip:1,gap:1.6,like:24},{of:[F('sprig',1.2,'i','a','b')],n:200},{of:tn,n:1200,gap:1}],3);
   for(const i of[-1,0,1]){const[x,y]=r.at(i*D,0);g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);ms[i?0:1].lay(g,0,0);g.restore();g.save();if(!up){g.translate(x-a,y-b);put(g,S)}g.restore();yield}
  }
  if(v==1){ // white cane, colour, colour, white; a vivid blue medallion laid on the cloth
   const n=wide?15:B>200?21:9,W=2*B/n;const Z=W/30,mo=(c,...l)=>l.map(([A,Bb,C],i)=>i%2?F('f9',1.15*Z,A,Bb,C):boteh(7.4*Z,1,p,p[A],p[Bb],p[C])),
    on={[p.i]:mo(p.i,['b','a','i'],['c','i','b'],['s','a','i'],['b','i','a']),[p.b]:mo(p.b,['i','c','a'],['a','d','i'],['a','d','i'],['i','c','b']),[p.d]:mo(p.d,['a','b','i'],['i','b','a'],['i','b','a'],['b','a','i']),[p.s]:mo(p.s,['i','b','a'],['b','i','a'],['a','b','i'],['i','d','a']),[p.t2]:mo(p.t2,['i','d','a'],['a','d','i'],['a','b','i'],['i','b','a'])};
   for(let j=0;j<n;j++){const white=(j%3==1),c=white?p.i:[p.b,p.d,p.s,p.b,p.t2,p.d][((j/3|0)*2+(j%3?1:0))%6],s=-B+j*W,zz=white?p.b:p.i,z2=white?p.c:p.a,P=W*(wide?1.9:5.2);
     const t=cell(P+1,W+1,g=>{box(g,-P/2-1,-W/2-.5,P+3,W+1,c);
       if(wide){// a thin zigzag and one small diamond in every bend
        const a=W*.24,z=[];for(let i=-2;i<=2;i++)z.push([i*P/2,i%2?a:-a]);line(g,z,1.7,zz,'butt');for(const[x,y]of[[P/2,-a*.35],[0,a*.35],[-P/2,-a*.35]]){g.save();g.translate(x,y);dia(g,2.7,2.7);ink(g,z2,p.k,.9);g.restore()}return box(g,-P/2-1,-W/2-.5,P+3,1.3,p.k)}
       const a=W*.36,z=[];for(let i=-3;i<=3;i++)z.push([i*P/4,i%2?a:-a]);line(g,z,2.9,p.k,'butt');line(g,z,1.7,zz,'butt');
       // in every bend a boteh or a flower, a small diamond on either side
       for(let i=-2;i<=2;i++){const x=i*P/4,s=i%2?-1:1;on[c][(i+4)%4].lay(g,x,s*W*.13);for(const e of[-1,1]){g.save();g.translate(x+e*W*.42,s*W*.3);dia(g,2.4*Z,2.4*Z);ink(g,z2,p.k,.9);g.restore()}}box(g,-P/2-1,-W/2-.5,P+3,1.3,p.k)});
     const off=(j*53%17)/17*P,m=ceil(r.L/2/P)+1;for(let i=-m;i<=m;i++){g.save();if(up){g.translate(X+s+W/2,Y+i*P+off);g.rotate(PI/2)}else g.translate(X+i*P+off,Y+s+W/2);t.lay(g,0,0);g.restore()}if(j%4==3)yield}
   const D=up?0:o.e*o.L*1.46,a=up?o.L*1.25:96,b=min(B*.72,86),V=T(p.c,.02,1.15);
   const big=cell(a*2+16,b*2+16,g=>{ds(g,a,b,9,[[-6,p.k],[-4.6,p.i],[-1.4,p.k],[0,p.b],[4,p.k],[5.2,V]]);ds(g,a*.5,b*.5,6,[[-1.3,p.k],[0,p.i],[3.4,p.k],[4.6,p.b],[10,p.k],[11.2,p.d]]);F('f11',1.7,'a','b','i').lay(g,0,0)});
   const sm=cell(76,72,g=>{ds(g,32,30,6,[[-4,p.k],[-2.8,p.i],[-1,p.k],[0,p.b],[4,p.k],[5.2,p.a],[8,p.k],[9,p.d]]);F('f7',1.4,'i','b','a').lay(g,0,0)});yield;
   const q=(t,c)=>{const[x,y]=r.at(D+t,0);g.save();g.translate(x,y);if(up)g.rotate(PI/2);c.lay(g,0,0);g.restore()};for(const e of[-1,1])q(e*(a+42),sm);q(0,big);{const[x,y]=r.at(D,0);g.save();g.translate(x,y);if(up)g.rotate(PI/2);ring(g,a,b,stp(a,b,9),stp(a*.5,b*.5,6),8,[{of:[F('hen',1.3,'i','b','a'),F('hen',1.3,'d','a','a'),F('sprig',1.3,'b','a','i'),F('f7',1.3,'i','b','a'),F('f7',1.3,'a','d','i')],n:500,flip:1,like:30,gap:1.2},{of:[F('x5',1.25,'i','b','a'),F('x3',1.25,'d','i'),F('x3',1.25,'a','b')],n:900,gap:.8}],5);g.restore()}
  }
  if(v==2){ // foreign roses turned to steps: large round flowers in offset rows
   abrash(g,0,0,w,h,p.g,up,.022);const pal=[p.k,p.b,p.c,p.a,p.i,p.s,p.t2,p.d];
   const rose=(R,A,Bb,C,E)=>knot(R*2+6,R*2+6,1.45,pal,b=>{const pt=(n,z,q,c,rot)=>{for(let i=0;i<n;i++){b.save();b.rotate(i*TAU/n+rot);b.beginPath();b.ellipse(z,0,q*.95,q*1.12,0,0,TAU);b.fillStyle=p.k;b.fill();b.beginPath();b.ellipse(z,0,max(.8,q*.95-1.7),max(.8,q*1.12-1.7),0,0,TAU);b.fillStyle=c;b.fill();b.restore()}};
     pt(9,R*.7,R*.29,A,0);pt(9,R*.7,R*.13,Bb,0);pt(7,R*.45,R*.24,Bb,.3);pt(7,R*.45,R*.1,C,.3);dot(b,0,0,R*.34,p.k);dot(b,0,0,R*.28,C);dot(b,0,0,R*.18,p.k);dot(b,0,0,R*.12,E)});
   const big=[rose(29,p.b,p.c,p.a,p.i),rose(29,p.i,p.a,p.c,p.b),rose(29,p.c,p.b,p.a,p.i)],sm=[rose(15,p.c,p.b,p.i,p.b),rose(15,p.i,p.c,p.b,p.i),rose(15,p.a,p.b,p.i,p.b)];yield;
   const lf=[p.s,p.t2].map(c=>knot(32,17,1.4,pal,b=>{b.beginPath();b.moveTo(-15,0);b.quadraticCurveTo(-2,-9,15,0);b.quadraticCurveTo(-2,9,-15,0);b.strokeStyle=p.k;b.lineWidth=2.6;b.stroke();b.fillStyle=c;b.fill();b.beginPath();b.moveTo(-12,0);b.lineTo(10,0);b.strokeStyle=c==p.s?p.t2:p.s;b.lineWidth=1.5;b.stroke()}));
   const sx=92,sy=66,P=[];for(let j=-4;j<=4;j++)for(let i=-ceil(r.L/2/sx)-1;i<=ceil(r.L/2/sx)+1;i++){const[x,y]=r.at(i*sx+(j%2?sx/2:0)-6,j*sy);P.push([i,j,x,y])}
   const lay=(c,x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);c.lay(g,0,0);g.restore()};
   for(const[i,j,x,y]of P){line(g,[[x-46,y+33],[x-23,y+16],[x,y],[x+23,y+16],[x+46,y+33]],3.4,p.k,'butt');line(g,[[x-46,y+33],[x,y],[x+46,y+33]],1.8,p.s,'butt');for(const s of[-1,1]){lay(lf[0],x+s*33,y-15,s>0?-.62:PI+.62);lay(lf[1],x+s*36,y+11,s>0?.62:PI-.62)}lay(lf[1],x-11,y-37,-PI/2-.5);lay(lf[0],x+11,y-37,-PI/2+.5);lay(lf[0],x-12,y+36,PI/2+.6);lay(lf[1],x+12,y+36,PI/2-.6)}yield;
   for(const[i,j,x,y]of P){big[((i*2+j)%3+3)%3].lay(g,x,y);const[x2,y2]=[x+(up?0:sx/2),y+(up?sx/2:0)];sm[((i+j*2)%3+3)%3].lay(g,x2,y2)}
   const ti=[F('f5',1.35,'i','b','a'),F('f5',1.35,'a','c','i'),F('x3',1.35,'c','i'),F('x3',1.35,'t2','i')];put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const[i,j,x,y]of P){cut(q,polar(33,()=>1,16),x,y,0);cut(q,polar(19,()=>1,12),x+(up?0:sx/2),y+(up?sx/2:0),0);q.globalCompositeOperation='destination-out';for(const s of[-1,1]){q.fillRect(x+s*34-15,y-24,30,48);q.fillRect(x-24,y+s*37-14,48,28)}q.globalCompositeOperation='source-over'}},[{of:ti,n:2500,gap:.8}],3));
  }
  if(v==3){ // botehs in diagonal rows, one dye to a row
   abrash(g,0,0,w,h,p.g,up,.022,6);const C=[['a','b','i'],['d','c','i'],['i','b','a'],['t2','a','i'],['c','d','i'],['s','b','a']],s=16,sx=31,sy=34,B0=C.map(([a,b,c])=>boteh(s,1.3,p,p[a],p[b],p[c],p[c]));yield;
   // a row keeps its dye and leans half a step at every line
   const n=ceil(max(w,h)/sx)+8;for(let j=-6;j<=6;j++)for(let i=-n;i<=n;i++){const q=up?j*2:j,x=X+i*sx+q*sx/2,y=Y+j*sy;if(!up||1)B0[((i%6)+6)%6].lay(g,x,y)}if(up)for(let j=-16;j<=16;j++)if(abs(j)>6)for(let i=-n;i<=n;i++)B0[(((i-j*0)%6)+6)%6].lay(g,X+i*sx+j*sx,Y+j*sy);yield;
   const e=fig('x3',1.3,p,p.i,p.k,0),e2=fig('x3',1.3,p,p.a,p.k,0);for(let j=-16;j<=16;j++)for(let i=-n;i<=n;i++)(i%2?e:e2).lay(g,X+(i+.5)*sx+j*(up?sx:sx/2)-1,Y+j*sy-10);
  }
  yield;rails(g,r,edge,p);yield}};

/* ================================================================ Arab Khamseh */
designs['arab-khamseh']={fa:'عرب خمسه',en:'Arab Khamseh',from:'Bavanat',type:'arab-khamseh',like:['https://paykareh.scu.ac.ir/article_17278_3fc766eeb8f90bc3d4e5b0ed68639eee.pdf','https://claremontrug.com/antique-oriental-rugs-carpets/persian/blue/khamseh-antique-persian-rug-7721','https://paykareh.scu.ac.ir/article_17278_3fc766eeb8f90bc3d4e5b0ed68639eee.pdf','https://paykareh.scu.ac.ir/article_17278_3fc766eeb8f90bc3d4e5b0ed68639eee.pdf'],tone:['navy','brown','red','red'],
 dyes:[
  {k:'#0D0C14',f:'#171A2A',g:'#1B2136',t:'#262C44',u:'#131728',d:'#241A22',a:'#B08A54',b:'#8E1F26',c:'#3E5878',s:'#3C5A4C',t2:'#5A3A2C',i:'#E6DCC8'},
  {k:'#100C0E',f:'#2C2019',g:'#4A3324',t:'#5A412F',u:'#35241A',d:'#1C2030',a:'#B98A48',b:'#9B2430',c:'#3F5878',s:'#4A5C48',t2:'#7A5236',i:'#E6DCC8'},
  {k:'#140B14',f:'#641217',g:'#A01F26',t:'#B02C32',u:'#80161C',d:'#1D2444',a:'#CFA04E',b:'#A01F26',c:'#3E5488',s:'#2E3C6C',t2:'#6E2A22',i:'#E6DCC8'},
  {k:'#140C14',f:'#60161A',g:'#A3272B',t:'#B23438',u:'#841D20',d:'#1F2850',a:'#D08A48',b:'#A3272B',c:'#44608C',s:'#2C3A68',t2:'#5A3428',i:'#E6DCC8'}],
 draw:function*(g,w,h,p,o){const v=o.v,r=rug(w,h,o,v==0),{X,Y,up}=r,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e));
  const edge=[[[2,'line',[p.t2]],[6,'dots',[p.d,p.b,p.a]],[1.4,'line',[p.k]],[24,'vine',[T(p.b,.04),p.d,[F('f9',1.09,'i','b','a'),F('f9',1.09,'d','a','i'),F('f9',1.09,'c','i','b')]]],[1.4,'line',[p.k]],[7,'zig',[p.b,p.d]],[1.4,'line',[p.k]],[4,'bar',[p.i,p.b]],[1.4,'line',[p.k]]],
   [[3,'line',[p.t2]],[6,'bar',[p.b,p.i,p.d,p.a]],[1.4,'line',[p.k]],[24,'vine',[p.b,p.a]],[1.4,'line',[p.k]],[6,'zig',[p.i,p.d]],[1.4,'line',[p.k]],[14,'half',[p.i,p.b,p.d,p.a]],[1.4,'line',[p.k]]],
   [[3,'line',[p.d]],[6,'line',[p.b]],[1.4,'line',[p.i]],[4,'line',[p.d]],[34,'leafs',[p.i,p.b,p.d]],[4,'line',[p.d]],[1.4,'line',[p.i]]],
   [[3,'line',[p.k]],[12,'figs',[p.k,[F('f7',1.2,'a','i','b'),F('f7',1.2,'i','b','a')],5]],[1.4,'line',[p.k]],[6,'zig',[p.d,p.b]],[1.4,'line',[p.k]],[28,'rhomb',[p.i,p.b,p.d,p.t2]],[1.4,'line',[p.k]],[6,'zig',[p.d,p.a]],[1.4,'line',[p.k]]]][v],B=r.S-thick(edge,r),sow=sower(r,B,o);
  if(v==0){ // six white bowls in two columns, everything else dark on dark
   abrash(g,0,0,w,h,p.g,up,.03,5);const D=o.L*1.18,a=D*.43,b=B*.44,s=B*.5;
   // clouds of dull red in the ground, without an outline
   const cl=T(p.b,-.1,.85);for(const[i,j,x,y]of grid(X,Y,w,h,D,B)){if(j%2)continue;const z=stp(up?B*.42:D*.36,up?D*.3:B*.3,5);for(const e of[-1,1]){const[x1,y1]=r.at((i+.5)*D,e*s*0+j*B);g.save();g.translate(x1,y1);area(g,z,cl);g.restore()}}
   const O0=hexa(a,b,a*.2),O=up?turn90(O0):O0;yield;const N=T(p.c,-.07),R=T(p.b,-.02),J=p.s,Bn=p.t2;
   const S1=[F('hook',1.35,N,R,Bn),F('hook',1.35,R,N,J),F('shrub',1.25,R,N,Bn),F('shrub',1.25,N,R,Bn),F('goat',1.3,Bn,R,N),F('peacock',1.2,N,R,Bn)],S2=[F('hen',1.35,R,N,Bn),F('hen',1.35,N,R,Bn),F('hen',1.35,Bn,R,N),F('hen',1.35,J,R,N),F('sprig3',1.2,R,N,Bn)],S3=[F('f9',1.2,R,N,Bn),F('f9',1.2,N,R,Bn),F('f7',1.2,Bn,R,'a'),F('f7',1.2,R,Bn,'a')],S4=[F('x5',1.2,R,Bn,'a'),F('x3',1.2,N,R),F('x3',1.2,R,Bn),F('x3',1.2,Bn,R),F('x3',1.2,J,R)];yield;
   const T0=ceil(r.L/2/D)+1,C=[];for(let i=-T0;i<=T0;i++)for(const e of[-1,1])C.push([i,e,...r.at(i*D,e*s)]);
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const[,,x,y]of C)cut(q,O,x,y,5)},[{of:S1,n:900,flip:1,like:60},{of:S2,n:900,flip:1,like:30},{of:S3,n:900},{of:S4,n:2600,gap:.9}],12));yield;
   for(const e of[-1,1]){const[x0,y0]=r.at(-r.L/2,e*s),[x1,y1]=r.at(r.L/2,e*s);line(g,[[x0,y0],[x1,y1]],6,p.k,'butt');line(g,[[x0,y0],[x1,y1]],3.4,p.i,'butt')}
   const bush=cell(up?b*2:a*2,up?a*2:b*2,g=>{g.fillStyle=p.i;const W=up?b:a,H=up?a:b;fig('shrub',min(H/9.5,W/11.6),p,p.b,p.a,p.c).lay(g,0,1);const hn=[F('hen',1.15,'b','c','a'),F('hen',1.15,'c','b','a')],q=F('x5',1.1,'b','a','k'),q2=F('x3',1.1,'c','i');for(const s of[-1,1]){if(!up)hn[s>0?1:0].lay(g,s*a*.52,b*.1,-s,1);else hn[s>0?1:0].lay(g,0,s*a*.56,-s,1);q.lay(g,s*W*.12*(up?1:4.4),H*(up?.7:-.28));q2.lay(g,s*W*(up?.3:.36),H*(up?.45:.52))}});
   for(const[i,e,x,y]of C){g.save();g.translate(x,y);bands(g,O,[[9,p.k]]);area(g,O,p.i);const in1=O.map(([x,y])=>[x*.87,y*.87]);bands(g,in1,[[3.6,p.b]]);const in2=O.map(([x,y])=>[x*.8,y*.8]);bands(g,in2,[[1.4,p.d]]);bush.lay(g,0,0);g.restore()}
  }
  if(v==1){ // stepped diamonds that enter one another, a new heart in each; camels hung upside down
   abrash(g,0,0,w,h,p.g,up,.05,9);{const R=rng(4);for(let t=0;t<(up?h:w);t+=30+R()*50){g.globalAlpha=.55;const z=14+R()*40;up?box(g,0,t,w,z,p.d):box(g,t,0,z,h,p.d);g.globalAlpha=1}}
   const D=o.L*.98,a=D*.78,b=B*.8,n=11,T0=ceil(r.L/2/D)+1,sh=stp(a,b,n),M=up?turn90(sh):sh;yield;
   const S1=[F('hook',1.55,'b','i','a'),F('hook',1.55,'a','b','i'),F('camel',1.5,'b','i','a')],S2=[boteh(12,1.3,p,p.b,p.i,p.a),boteh(12,1.3,p,p.c,p.a,p.i),F('f13',1.4,'a','b','i'),F('f13',1.4,'i','b','a'),F('camel',1.35,'b','a','a')],S3=[F('hen',1.2,'c','i','a'),F('f7',1.2,'b','a','i'),F('f7',1.2,'c','i','b'),F('ess',1.2,'a','b')],S4=[F('x5',1.2,'a','b','i'),F('x3',1.2,'c','i'),F('x3',1.2,'b','a')];
   sow(w,h,q=>{q.fillRect(0,0,w,h);for(let i=-T0;i<=T0;i++){const[x,y]=r.at(i*D,0);cut(q,M,x,y,6)}},[{of:S1,n:900,flip:1,like:50},{of:S2,n:900,like:36},{of:S3,n:1200},{of:S4,n:2600,gap:.9}],6).forEach(([e,x,y,f])=>e.lay(g,x,y,f,e==S1[2]||e==S2[4]?-1:1));yield;
   const gr=[p.d,p.b,p.c,p.t2,p.s],rm=[p.b,p.i,p.a,p.b,p.a];const heart=[g=>{for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.beginPath();g.moveTo(0,-19);g.lineTo(5.4,-8);g.lineTo(-5.4,-8);ink(g,i%2?p.a:p.i,p.k,1.4);g.restore()}F('f9',1.4,'b','a','i').lay(g,0,0)},g=>{for(const[W,c]of[[12,p.k],[9,p.i],[3,p.b]]){line(g,[[-16,0],[16,0]],W,c,'butt');line(g,[[0,-16],[0,16]],W,c,'butt')}F('f7',1.4,'a','b','i').lay(g,0,0)},g=>F('f13',2.4,'i','b','a').lay(g,0,0)];
   const mk=k=>cell(a*2+14,b*2+14,g=>{if(up)g.rotate(0);ds(g,a,b,n,[[-3.4,p.k],[-2,p.i],[0,p.k],[1.2,rm[k]],[6,p.k],[7.2,p.d==gr[k]?p.a:p.d],[10,p.k],[11.2,gr[k]]]);const A=a*.52,z=b*.52;ds(g,A,z,7,[[-1.3,p.k],[0,p.i],[2.6,p.k],[3.8,[p.t2,p.d,p.b][k%3]]]);heart[k%3](g);if(!up)ring(g,a,b,stp(a,b,n),stp(A,z,7),13,[{of:[F('hen',1.25,'i','b','a'),F('hen',1.25,'b','i','a'),F('f7',1.25,'i','b','a'),F('f7',1.25,'a','b','i'),F('sprig',1.2,'b','a','i')],n:500,flip:1,like:26,gap:1},{of:[F('x5',1.2,'a','b','i'),F('x3',1.2,'i','b'),F('x3',1.2,'c','i')],n:900,gap:.6}],k+3)});
   const ms=[0,1,2,3,4].map(mk);yield;const seq=[];for(let i=T0;i>=1;i--)seq.push(i,-i);seq.push(0);
   for(const i of seq){const[x,y]=r.at(i*D,0);g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);ms[((i*2)%5+5)%5].lay(g,0,0);g.restore()}
  }
  if(v==2){ // four dark bowls in a row, white deer and birds on strong red
   abrash(g,0,0,w,h,p.g,up,.02,4);const D=o.L*1.12,a=D*.5,b=min(B*(up?.5:.6),D*.4),T0=ceil(r.L/2/D)+1,sh=saw(a,b,9,2.4),M=up?turn90(sh):sh;yield;
   const zz=up?.6:1,pal=[p.i,p.d,p.k,p.b,p.a,p.c],deer=turned=>knot(92*zz,84*zz,1.45,pal,b=>{b.scale(zz,zz);const L=[[[-14,8],[-20,18],[-31,25],[-34,33]],[[-9,10],[-10,22],[-19,30]],[[20,6],[27,17],[24,27],[30,35]],[[24,4],[34,12],[37,22],[45,27]]],ant=[[[-28,-20],[-30,-30],[-26,-39]],[[-29,-26],[-38,-33]],[[-30,-31],[-37,-39]],[[-24,-20],[-19,-29],[-9,-33]],[[-19,-28],[-20,-37]],[[-13,-31],[-9,-39]]];
     const dr=(k,c)=>{const e=k?4:0;b.lineJoin=b.lineCap='round';L.forEach(l=>line(b,l,5.4+e,c,'butt'));ant.forEach(l=>line(b,l,2.6+e*.8,c,'butt'));b.lineCap='round';b.beginPath();b.moveTo(-14,3);b.bezierCurveTo(-6,-4,16,-5,24,1);b.lineWidth=17+e;b.strokeStyle=c;b.stroke();line(b,[[-15,0],[-22,-11],[-25,-17]],9+e,c,'round');b.beginPath();b.ellipse(turned?-22:-31,-18,8+e/2,5+e/2,turned?.1:-.25,0,TAU);b.fillStyle=c;b.fill();line(b,[[31,-4],[38,-9]],4+e,c,'butt');line(b,[[-19,-22],[-13,-26]],3+e*.7,c,'butt')};dr(1,p.d);dr(0,p.i);
     for(const[x,y]of[[-8,-2],[0,-4],[8,-3],[16,-1],[-3,4],[6,4],[14,5]])b.fillRect(x,y,2.4,2.4,b.fillStyle=p.a);b.fillStyle=p.d;b.fillRect(turned?-20:-31,-20,2.4,2.4)});
   const fly=knot(70*zz,52*zz,1.45,pal,b=>{b.scale(zz,zz);const dr=(k,c)=>{const e=k?3.6:0;b.lineCap='round';line(b,[[-20,2],[-4,2],[14,6]],10+e,c,'round');line(b,[[-20,2],[-28,-4]],6+e,c,'round');for(let i=0;i<4;i++)line(b,[[-4+i*2,0],[2+i*7,-22+i*3]],4.4+e,c,'butt');for(let i=0;i<3;i++)line(b,[[14,6],[30,2+i*7]],3.6+e,c,'butt');line(b,[[-31,-5],[-35,-3]],3+e*.6,c,'butt')};dr(1,p.d);dr(0,p.i);b.fillStyle=p.b;b.fillRect(-29,-6,2.2,2.2);b.fillStyle=p.a;for(let i=0;i<4;i++)b.fillRect(-14+i*6,2,2.4,2.4)});
   const dA=deer(0),dB=deer(1);const C=[];for(let i=-T0;i<=T0;i++)C.push([i,...r.at((i+.5)*D,0)]);yield;const Q=[];const off=B-b*.44,fit=o.whole&&!up; // in a whole carpet seven figures to a row, none cut
   for(let i=-(fit?3:T0);i<=(fit?3:T0);i++)for(const e of[-1,1]){const t=fit?i*168:i*D+(up?0:o.e*7),s=e*(B-(up?25:43)),[x,y]=r.at(t,s);Q.push([(i+(e>0?1:0))%2?fly:(i%4?dA:dB),x,y,(i+(e>0?1:0))%2?(e>0?1:-1):e>0?-1:1])}
   put(g,Q);yield;const br=[F('sprig3',1.35,'i','a','b'),F('hook',1.35,'a','i','d'),F('sprig3',1.35,'a','i','b')],sm=[F('f7',1.3,'d','a','i'),F('f7',1.3,'i','d','a'),F('sprig',1.25,'i','d','a')],ti=[F('x5',1.25,'d','a','i'),F('x3',1.3,'i','d'),F('x3',1.3,'d','i')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const[,x,y]of C)cut(q,M,x,y,7);q.globalCompositeOperation='destination-out';for(const[e,x,y]of Q)q.fillRect(x-e.w/2+4,y-e.h/2+4,e.w-8,e.h-8)},[{of:br,n:700,like:40,gap:2},{of:sm,n:900,gap:2},{of:ti,n:1800,gap:1.6}],4));yield;
   const med=k=>cell(a*2+16,b*2+16,g=>{bands(g,sh,[[8,p.k],[5.6,p.i]]);area(g,sh,p.d);const s2=stp(a*.72,b*.72,8);bands(g,s2,[[2.4,p.c]]);ds(g,a*.5,b*.52,6,[[-1.4,p.k],[0,p.i],[2.6,p.k],[3.8,p.b],[12,p.k],[13,p.c]]);F('f11',1.5,'i','b','a').lay(g,0,0);const f=[F('f7',1.25,'b','i','a'),F('x5',1.25,'i','b','a'),F('x3',1.25,'a','b')];for(const s of[-1,1]){f[0].lay(g,s*a*.62,0);for(const e of[-1,1]){f[1].lay(g,s*a*.34,e*b*.44);f[2].lay(g,s*a*.52,e*b*.34);f[2].lay(g,s*a*.16,e*b*.66)}}});
   const m=med(0);for(const[i,x,y]of C){g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);m.lay(g,0,0);g.restore()}
  }
  if(v==3){ // the endless tree: leafy stems ruled from end to end, stepped dark corners with one light rosette
   abrash(g,0,0,w,h,p.g,up,.02,7);const S=13,P=8.6,row=[[p.d,p.i],[p.d,p.a],[p.d,p.c]].map(([c1,c2])=>cell(P*2,S,g=>{for(let i=-2;i<=2;i++)for(const e of[-1,1]){g.beginPath();const x=i*P;g.moveTo(x,0);g.lineTo(x+5.4,e*(S*.46));g.lineTo(x+8.6,e*(S*.46));g.lineTo(x+3.4,0);g.closePath();g.fillStyle=i%2?c2:c1;g.fill()}box(g,-P-1,-.8,P*2+2,1.6,p.k)}));
   const n=ceil(max(w,h)/S)+2,m=ceil(r.L/2/(P*2))+1;for(let j=-n;j<=n;j++)for(let i=-m;i<=m;i++){const[x,y]=r.at(i*P*2,j*S);if(x<-20||y<-20||x>w+20||y>h+20)continue;g.save();g.translate(x,y);if(up)g.rotate(PI/2);row[abs(j)%3].lay(g,0,0,j%2?-1:1,1);g.restore()}yield;
   const A=o.L*2.5,F0=o.L*1.02,Q0=pan(A,B,F0,10),Q=up?turn90(Q0):Q0;g.save();g.beginPath();g.rect(0,0,w,h);g.save();g.translate(X,Y);[...Q].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.restore();g.clip('evenodd');box(g,0,0,w,h,p.d);g.restore();
   g.save();g.translate(X,Y);bands(g,Q,[[15,p.k],[12.6,p.i],[8.4,p.k],[7,p.a],[3,p.k]]);g.restore();yield;
   const big=[];for(const e of[-1,1])for(const s of[-1,1])big.push(r.at(e*(o.L*2.16),s*(B-(up?22:34))));const rs=knot(62,62,1.45,[p.k,p.i,p.b,p.a,p.c,p.d],b=>{for(let i=0;i<8;i++){b.save();b.rotate(i*PI/4);petal(b,28,11,4);b.fillStyle=p.k;b.fill();petal(b,26,8.6,5);b.fillStyle=p.i;b.fill();petal(b,18,4,6);b.fillStyle=i%2?p.c:p.b;b.fill();b.restore()}dot(b,0,0,8.6,p.k);dot(b,0,0,7,p.b);dot(b,0,0,3.4,p.a)});
   for(const[x,y]of big)rs.lay(g,x,y);const s1=[F('f9',1.3,'i','b','a'),F('f9',1.3,'b','i','a'),F('hen',1.35,'i','b','a'),F('hen',1.35,'a','b','i'),F('sprig3',1.25,'b','a','i')],s2=[F('f7',1.25,'c','i','b'),F('f7',1.25,'a','b','i'),F('sprig',1.2,'b','i','a')],s3=[F('x5',1.2,'i','b','a'),F('x3',1.2,'a','b'),F('x3',1.2,'c','i'),F('x3',1.2,'b','i')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);cut(q,Q,X,Y,9);for(const[x,y]of big)cut(q,polar(30,()=>1,20),x,y,0)},[{of:s1,n:900,flip:1,like:36,gap:2},{of:s2,n:900,gap:1.6},{of:s3,n:2500,gap:1}],8));yield;
   // the small medallion, its pendants reaching out from behind the centre
   const a=o.L*.98,b=min(B*.74,a*.72);g.save();g.translate(X,Y);if(up)g.transform(0,1,1,0,0,0);for(const e of[-1,1]){g.save();g.translate(e*(a+34),0);ds(g,28,22,5,[[-5,p.k],[-3.6,p.b],[0,p.k],[1.2,p.d]]);F('f9',1.5,'i','b','a').lay(g,0,0);g.restore();g.save();g.translate(e*(a+4),0);box(g,-9,-4,18,8,p.k);g.restore()}nest(g,a,b,[[-7,p.k],[-5.6,p.b],[-1.4,p.k],[0,p.i],[3,p.k],[4.4,p.d]],(A,Z)=>pan(A,Z,A*.3,8));ds(g,a*.5,b*.5,7,[[-1.4,p.k],[0,p.i],[14,p.b]]);ring(g,a,b,pan(a,b,a*.3,8),stp(a*.5,b*.5,7),10,[{of:[F('f9',1.4,'i','b','a'),F('f9',1.4,'b','i','a'),F('hen',1.4,'i','b','a'),F('hen',1.4,'a','b','i'),F('sprig3',1.3,'b','a','i')],n:600,flip:1,like:36,gap:1.6},{of:[F('f7',1.25,'c','i','b'),F('x5',1.25,'i','b','a'),F('x3',1.25,'a','b')],n:1500,gap:1}],5);g.restore();
  }
  yield;rails(g,r,edge,p);yield}};

/* ================================================================ Luri of Fars */
designs['luri-fars']={fa:'لری فارس',en:'Luri of Fars',from:'Kohgiluyeh',type:'luri-fars',like:['https://www.bidandhammer.com/auctions/carpets-rugs-and-tapestries-asn0011/a-gabbeh-luri-rug-lot-33/','https://knightsantiques.co.uk/1066731/antique-long-rug-by-the-luri-tribe-superb-rustic-quality-circa-1900/','https://georgiamuseum.org/online-exhibitions/beyond-utility-rugs-of-southwest-persia/','http://www.turkotek.com/salon_00097/salon_2.html'],tone:['navy','blue','black','brown'],
 dyes:[
  {k:'#100E16',f:'#162038',g:'#1F2B48',t:'#2A3858',u:'#172036',d:'#1F2B48',a:'#CC9A41',b:'#9C332A',c:'#4E7090',s:'#4F6A4C',t2:'#5A3E2C',i:'#E6DBC4'},
  {k:'#100F18',f:'#1A2642',g:'#26365C',t:'#32456E',u:'#1C2A48',d:'#1B2644',a:'#CC9A41',b:'#9C332A',c:'#4E7090',s:'#4F6A4C',t2:'#4A3426',i:'#E6DBC4'},
  {k:'#0C0B10',f:'#1C191F',g:'#26222A',t:'#322D37',u:'#1B181E',d:'#26222A',a:'#CC9A41',b:'#9C332A',c:'#4E7090',s:'#4F6A4C',t2:'#5A3E2C',i:'#E6DBC4'},
  {k:'#120D10',f:'#33241B',g:'#22345A',t:'#2D426C',u:'#1A2947',d:'#3E2C22',a:'#CC9A41',b:'#9C332A',c:'#6C93AE',s:'#5A7452',t2:'#7A5638',i:'#E6DBC4'}],
 draw:function*(g,w,h,p,o){const v=o.v,r=rug(w,h,o,0),{X,Y,up}=r,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e));
  const edge=[[[3,'line',[p.t2]],[12,'zig',[p.b,p.i,p.a]],[1.6,'line',[p.k]],[20,'quart',[p.d,p.i,p.b,p.a]],[1.6,'line',[p.k]],[9,'bar',[p.b,p.i,p.c,p.a]],[1.6,'line',[p.k]]],
   [[4,'line',[p.b]],[8,'bar',[p.b,p.a,p.d,p.i]],[1.6,'line',[p.k]],[26,'figs',[p.i,[F('f13',1.55,'b','a','i'),F('cross',1.5,'d','a','b'),F('f13',1.55,'d','i','a'),F('cross',1.5,'b','a','d')],9]],[1.6,'line',[p.k]],[8,'zig',[p.a,p.b]],[1.6,'line',[p.k]]],
   [[4,'line',[p.b]],[1.6,'line',[p.k]],[46,'poly',[p.i]],[1.6,'line',[p.k]],[8,'slant',[p.b,p.i,p.c,p.i]],[1.6,'line',[p.k]]],
   [[4,'line',[p.t2]],[9,'heads',[p.b,p.i,p.k]],[1.6,'line',[p.k]],[22,'wave',[p.i,p.b,p.c]],[1.6,'line',[p.k]],[9,'heads',[p.a,p.b,p.k]],[1.6,'line',[p.k]]]][v],B=r.S-thick(edge,r),sow=sower(r,B,o);
  const n0=ceil(r.L/2/(o.L*1.4)),far=Array.from({length:2*n0+1},(_,i)=>i-n0); // as many medallions as the sheet is long
  if(v==0){ // four crab medallions with uneven teeth, long pile
   abrash(g,0,0,w,h,p.g,up,.05,3);const D=o.L*1.44,a=D*.49,b=min(B*.95,D*.55);
   const rag=(a,b,s)=>{const R=rng(s),one=()=>{const q=[[0,-b]],n=9;for(let i=0;i<n;i++){const x=i*a/n,y=-b+i*b/n,t=1+R()*5;q.push([x+a/n*(.4+R()*.3)+t,y+b/n*.4-t]);q.push([x+a/n,y+b/n])}return q},f=(q,sx,sy)=>q.map(([x,y])=>[x*sx,y*sy]);return[...f(one(),1,1),...f(one(),1,-1).reverse(),...f(one(),-1,-1),...f(one(),-1,1).reverse()]};
   const CR=[[[.12,.14],[.3,.32],[.52,.32],[.52,.14],[.7,.14]],[[.3,.32],[.3,.52],[.14,.52],[.14,.66]]],S=[rag(a,b,3),rag(a,b,8),rag(a,b,14)],C=[[p.b,p.i,p.a,p.d],[p.i,p.b,p.d,p.a],[p.a,p.d,p.b,p.i]];yield;
   const s1=[F('f11',1.6,'b','i','a'),F('f11',1.6,'i','b','a'),F('cross',1.5,'a','b','i'),F('x5',2.2,'i','b','a')],s2=[F('x5',1.6,'a','b','i'),F('x5',1.6,'c','i','b'),F('tulip',1.5,'b','a','i'),F('ess',1.4,'i','b')],s3=[F('x3',1.5,'b','a'),F('x3',1.5,'i','b'),F('x3',1.5,'c','i')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const i of far){const[x,y]=r.at(i*D,0);cut(q,up?turn90(S[0]):S[0],x,y,11)}},[{of:s1.concat(F('hen',1.8,'i','b','a'),F('hen',1.8,'a','b','i'),F('sprig3',1.6,'b','a','i')),n:900,gap:2,like:44,flip:1},{of:s2,n:1200,gap:2},{of:s3,n:1600,gap:1.8}],6));yield;
   for(const i of far){const k=((i%3)+3)%3,[x,y]=r.at(i*D,0),[gr,rim,cr,hr]=C[k],O=S[k];g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);bands(g,O,[[7,p.k]]);area(g,O,rim);const I=O.map(([x,y])=>[x*.9,y*.9]);bands(g,I,[[3,p.k]]);area(g,I,gr);
     const R=min(a,b)*.98;arms(g,R,CR,'mir',R*.1,cr,p.k);for(const e of[-1,1])for(const[q,c]of[[R*.1+1.8,p.k],[R*.1,cr]]){line(g,[[0,e*R*.2],[0,e*R*.6]],q,c);line(g,[[e*R*.2,0],[e*R*.72,0]],q,c)}ds(g,R*.27,R*.27,5,[[0,p.k],[1.4,cr],[6,p.k],[7.4,hr]]);F('f7',1.7,rim,gr,'i').lay(g,0,0);
     const t=F('x5',1.5,rim,p.k==hr?'i':hr,'a'),t2=F('x3',1.5,rim,'k');for(const s of[-1,1])for(const e of[-1,1]){t.lay(g,s*a*.42+i,e*b*.42*.42);t2.lay(g,s*a*.2,e*b*.62);t2.lay(g,s*a*.62,e*b*.22)}g.restore();yield}
  }
  if(v==1){ // latch-hook medallions, no two the same, rosettes like stars between them
   abrash(g,0,0,w,h,p.g,up,.035,11);const D=o.L*1.4,K0=[[1,.94,8,0],[.92,1,7,.02],[1.04,.88,9,-.015]],mk=[p.b,p.i,p.a],a0=D*.41,b0=min(B*.82,D*.47);yield;
   const s1=[F('f11',1.5,'b','i','a'),F('f11',1.5,'i','b','a'),F('f11',1.5,'a','b','i'),F('f9',1.5,'c','i','b')],s2=[F('f7',1.4,'b','a','i'),F('f7',1.4,'i','b','a'),F('f7',1.4,'a','d','i'),F('f7',1.4,'c','i','a')],s3=[F('x5',1.35,'i','b','a'),F('x3',1.35,'a','b'),F('x3',1.35,'c','i'),F('x3',1.35,'b','i')],sh=stp(a0+13,b0+13,8),M=up?turn90(sh):sh;
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const i of far){const[x,y]=r.at(i*D,0);cut(q,M,x,y,0)}},[{of:s1,n:700,gap:2.4,like:30},{of:s2,n:1200,gap:2,like:20},{of:s3,n:2600,gap:1.5}],17));yield;
   for(const i of far){const k=((i%3)+3)%3,[ka,kb,n,ro]=K0[k],a=a0*ka,b=b0*kb,[x,y]=r.at(i*D,i%2*3),rim=mk[k],gr=[p.i,p.b,p.d][k],in2=[p.b,p.i,p.a][k];g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);g.rotate(ro);
     latch(g,a,b,n-1,17,4.4,k==1?p.a:p.i,p.k);ds(g,a,b,n+1,[[-1.6,p.k],[0,rim==p.i?p.a:p.i],[4,p.k],[5.4,rim],[11,p.k],[12.4,gr]]);const A=a*.46,z=b*.46;latch(g,A,z,3,9,2.8,in2,p.k);ds(g,A,z,6,[[-1.4,p.k],[0,in2],[4.6,p.k],[6,p.c],[13,p.k],[14,p.d]]);F('f13',1.7,'i','b','a').lay(g,0,0);
     const u=[F('f9',1.45,in2,'a','i'),F('x5',1.5,'c','a','b'),F('ess',1.4,in2,'k')];for(const s of[-1,1]){u[0].lay(g,s*a*.68,0);u[0].lay(g,0,s*b*.68);for(const e of[-1,1]){u[(k+s+3)%2+1].lay(g,s*a*.42,e*b*.36)}}g.restore();yield}
  }
  if(v==2){ // stepped diamonds joined by anchors, a dark quiet field, two bright birds
   abrash(g,0,0,w,h,p.g,up,.022,5);const D=o.L*1.42,a=D*.37,b=min(B*.9,D*.42),n=6,L=[[p.b,p.a,p.d,p.i],[p.i,p.b,p.c,p.a],[p.a,p.c,p.b,p.i]];yield;const pts=far;
   const anc=(g,l)=>{const go=(W,c)=>{line(g,[[-l,0],[l,0]],W,c,'butt');for(const e of[-1,1])for(const s of[-1,1])line(g,[[e*l*.42,0],[e*l*.42,s*15],[e*(l*.42+10),s*15],[e*(l*.42+10),s*8]],W,c)};go(7.4,p.k);go(4.4,p.i);go(1.4,p.b);dia(g,8,8);ink(g,p.a,p.k,2);dia(g,4,4);ink(g,p.b,p.k,1)};
   for(const i of pts){const[x,y]=r.at((i+.5)*D,0);g.save();g.translate(x,y);if(up)g.rotate(PI/2);anc(g,D*.5-a+3);g.restore()}
   for(const i of pts){const[x,y]=r.at(i*D,0),[c1,c2,c3,c4]=L[((i%3)+3)%3];g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);ds(g,a,b,n,[[-2,p.k],[0,c1],[7,p.k],[8.6,c2],[15.6,p.k],[17.2,c4],[23,p.k],[24.6,c3]]);const A=a*.4,z=b*.4;ds(g,A,z,4,[[0,p.k],[1.6,c4],[7,p.k],[8.4,c1]]);F('f7',1.6,c2,c3,'i').lay(g,0,0);g.restore()}yield;
   const bd=[F('peacock',2.2,'b','a','c'),F('peacock',2.2,'c','i','b')],bp=[[o.L*1.42*(up?.5:o.whole?-.48:1.5),-B*.6,0],[o.L*1.42*(up?-.5:.52),B*.42,1]].map(([t,s,k])=>[bd[k],...r.at(t,s),k?1:-1]);put(g,bp);
   const od=[[p.b,p.i],[p.a,p.b],[p.c,p.a],[p.s,p.i],[p.i,p.b]].map(([A,Bb],k)=>{const c=cell(30,30,g=>{if(k%2)nest(g,10,10,[[-1.4,p.k],[0,A],[3.4,p.k],[4.4,Bb]],(a,b)=>oct(a,b,a*.55));else ds(g,12,12,4,[[-1.4,p.k],[0,A],[3.4,p.k],[4.4,Bb]])});c.w=c.h=27;return c}),ti=[F('x5',1.4,'t2','a','b'),F('x3',1.5,'t2','k'),F('x3',1.5,'c','k')],sh=stp(a,b,n),M=up?turn90(sh):sh;
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);for(const i of pts){let[x,y]=r.at(i*D,0);cut(q,M,x,y,9);[x,y]=r.at((i+.5)*D,0);cut(q,oct(28,24,4),x,y,3)}q.globalCompositeOperation='destination-out';for(const[e,x,y]of bp)q.fillRect(x-e.w/2-5,y-e.h/2-5,e.w+10,e.h+10)},[{of:od,n:900,far:36,gap:4},{of:ti,n:900,gap:6,far:15}],7));
  }
  if(v==3){ // great birds with small birds on their backs; the blue yarn runs out and the rug goes on in brown
   const E=up?h-(h-Y)*.32:X+o.e*o.L*1.94;abrash(g,0,0,w,h,p.g,up,.035,2);const E0=o.e>0?E:0,W0=o.e>0?w-E:E;g.save();g.beginPath();up?g.rect(0,E,w,h):g.rect(E0,0,W0,h);g.clip();abrash(g,0,0,w,h,p.d,up,.02,6);g.restore();yield;
   const pal=[p.k,p.b,p.i,p.a,p.c,p.t2,p.s],bird=(A,Bb,C,E1,Z)=>knot(104*Z,96*Z,1.9,pal,b=>{b.scale(Z,Z);const one=(A,Bb,C,k)=>{const dr=(q,c)=>{const e=q?5/k/Z:0;b.lineCap='butt';for(let i=0;i<5;i++)line(b,[[16,4],[42,-14+i*8.4]],7+e,q?c:i%2?Bb:A,'butt');b.beginPath();b.ellipse(-2,6,25+e/2,15+e/2,-.12,0,TAU);b.fillStyle=c;b.fill();line(b,[[-20,2],[-28,-10],[-29,-17]],10+e,c,'butt');b.beginPath();b.arc(-30,-19,7+e/2,0,TAU);b.fill();line(b,[[-35,-19],[-43,-16]],4+e*.6,q?c:C,'butt');for(const x of[-8,5])line(b,[[x,16],[x,29],[x-7,29]],4+e*.8,q?c:C,'butt')};dr(1,p.k);dr(0,A);
      b.beginPath();b.ellipse(1,6,16,8.4,-.12,0,TAU);b.fillStyle=p.k;b.fill();b.beginPath();b.ellipse(1,6,14,6.4,-.12,0,TAU);b.fillStyle=Bb;b.fill();for(let i=-1;i<=1;i++){b.fillStyle=C;b.fillRect(i*8-1,3.6-i,3.4,3.4)}b.fillStyle=C;for(let i=0;i<3;i++)b.fillRect(-26+i*2.4,-9+i*4,3,2.4);b.fillStyle=p.k;b.fillRect(-33,-22,3.4,3.4);line(b,[[-30,-26],[-30,-31]],2.6,C,'butt')};
     b.save();b.translate(0,14);one(A,Bb,C,1);b.restore();b.save();b.translate(3,-21);b.scale(.46,.46);one(E1,C,Bb,.46);b.restore()});
   const Z=up?.74:1,bs=[bird(p.b,p.i,p.a,p.i,Z),bird(p.i,p.b,p.c,p.b,Z),bird(p.a,p.b,p.i,p.c,Z),bird(p.c,p.i,p.b,p.a,Z)];yield;const sx=112*Z,sy=up?88:98,P=[];
   for(let j=-6;j<=6;j++)for(let i=-ceil(r.L/2/sx)-3;i<=ceil(r.L/2/sx)+3;i++){const x=X+(i+.5)*sx+(j%2?sx*.5:0)+(up?0:8),y=Y+j*sy+(up?0:(i%2?7:-5))-(up?0:2);P.push([bs[((i+j*2)%4+4)%4],x,y,(i+j)%2?-1:1])}
   const R=room(r,B,o);for(const[e,x,y,f]of P){const s=up?abs(x-X):abs(y-Y);if(s<B-8&&(!o.whole||x-54>R[0]&&x+54<R[2]&&y-44>R[1]&&y+47<R[3]))e.lay(g,x,y,f)}yield;
   const s0=[F('camel',1.7,'a','b','i'),F('camel',1.7,'i','b','a'),F('camel',1.7,'t2','i','b')],s1=[F('hen',1.7,'i','b','a'),F('hen',1.7,'c','i','a'),F('hen',1.7,'b','a','i')],s2=[F('f13',1.5,'i','b','a'),F('f13',1.5,'b','i','a'),F('f13',1.5,'a','b','i'),F('sprig',1.6,'b','i','a')],s3=[F('f5',1.6,'i','b','a'),F('x5',1.6,'a','b','i'),F('x3',1.7,'c','i')];
   put(g,sow(w,h,q=>{q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';for(const[e,x,y,f]of P){q.save();q.translate(x,y);q.scale(f*Z,Z);q.fillRect(-46,-10,94,56);q.fillRect(-18,-46,44,40);q.fillRect(-44,-18,28,20);q.restore()}},[{of:s0,n:500,flip:1,gap:2},{of:s1,n:700,flip:1,gap:2,like:40},{of:s2,n:900,gap:2,like:30},{of:s3,n:1600,gap:2}],4));
  }
  yield;rails(g,r,edge,p);yield}};

/* ================================================================ a rug that stands upright: its frame, mitred, open at the foot */
const frame=(g,x0,y0,x1,y1,list,p,foot)=>{let W=list.reduce((a,b)=>a+b[0],0);const side=(q,tr,L,end)=>{g.save();g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();g.transform(...tr);let y=0;for(const[w,k,c]of list){strip(g,L+80,y,w+.4,p,k,c,end);y+=w}g.restore()};
 // foot: where the carpet ends below, so that the open sides end with a whole figure
 const m=(x0+x1)/2,n=(y0+y1)/2,end=foot==null?null:foot-n;side([[x0,y0],[x1,y0],[x1-W,y0+W],[x0+W,y0+W]],[1,0,0,1,m,y0],x1-x0);side([[x0,y0],[x0+W,y0+W],[x0+W,y1],[x0,y1]],[0,1,1,0,x0,n],y1-y0,end);side([[x1,y0],[x1-W,y0+W],[x1-W,y1],[x1,y1]],[0,1,-1,0,x1,n],y1-y0,end);return W};
/* fine borders of the Kashkuli */
TILE.kash=(p,w,[G,q])=>[w*2.9,(g,P)=>{box(g,-P/2,0,P+1,w,G);const A=w*.2,c=w/2,pts=[];for(let x=-P;x<=P;x+=1)pts.push([x,c+sin(x/P*TAU)*A]);line(g,pts,2.2,q.k,'butt');line(g,pts,1.2,q.s,'butt');for(const[x,e]of[[-P*.25,1],[P*.25,-1],[-P*.75,-1],[P*.75,1]]){for(const s of[-1,1]){leaf(g,x+s*w*.16,c-e*w*.04,w*.4,(s>0?0:PI)+s*e*.5,-s*e*.7,q,s>0?q.s:q.t2)}rosette(g,x,c+e*w*.13,w*.27,8,q,0,e>0?0:1)}for(const x of[-P/2,0,P/2])for(const e of[-1,1])rosette(g,x,c+e*w*.31,w*.12,6,q,0,e>0?2:3)}];
/* great separate petals, in the Indian manner */
TILE.petals=(p,w,[G,L,q])=>[w*.92*L.length,(g,P)=>{box(g,-P/2,0,P+1,w,G);const n=L.length,z=P/n;for(let i=-1;i<=n;i++){const x=-P/2+(i+.5)*z,c=L[(i+n)%n];g.save();g.translate(x,w*.94);g.rotate(-PI/2+.22);shaded(g,ogee,w*.86,w*.27,0,c,q.k,1.5);shaded(g,petal,w*.62,w*.12,w*.1,L[(i+n+1)%n],q.k,1);g.restore();rosette(g,x+z*.5,w*.24,w*.13,6,q,0,(i+5)%3);leaf(g,x+z*.42,w*.9,w*.34,-PI/2-.2,.5,q,q.s)}}];
/* rosettes set between double triangles like brackets */
TILE.brack=(p,w,[G,A,B,L])=>[w*2.5*L.length,(g,P)=>{box(g,-P/2,0,P+1,w,G);const n=L.length,z=P/n;for(let i=0;i<n;i++){const x=-P/2+(i+.5)*z;L[i].lay(g,x,w/2);for(const s of[-1,1]){for(const[d,c]of[[0,A],[w*.26,B]]){const t=[[x+s*(w*.62+d),w*.1],[x+s*(w*.92+d),w*.5],[x+s*(w*.62+d),w*.9]];if(d>w*.3)continue;trace(g,t);ink(g,c,p.k,1.6)}}}}];
/* figures pointing in and out in turn */
TILE.inout=(p,w,[G,A,B])=>[w*2,(g,P)=>{box(g,-P/2,0,P+1,w,G);for(const[x,e,c]of[[-P/4,1,A],[P/4,-1,B]]){g.save();g.translate(x,w/2);g.scale(1,e);const u=w/12,o=[[-4,-6],[-4,-4],[-2.4,-4],[-2.4,-2],[-4.4,-2],[-4.4,1],[-2.4,1],[-2.4,3],[-1,3],[-1,5],[0,5]].map(([x,y])=>[x*u,y*u]),O=[...o,...o.slice(0,-1).reverse().map(([x,y])=>[-x,y])];trace(g,O);ink(g,c,p.k,1.8);box(g,-u,-3.4*u,2*u,3*u,p.i);g.restore()}}];

/* a cypress: toothed flame on a column, feathered inside. drawn whole, stands on 0,0 */
const cypress=(H,W,p,c,col)=>{const r=cell(W*2+8,H+8,g=>{g.translate(0,H/2);const n=round(H/9),L=[],w=t=>W*(.2+.8*sin(PI*min(1,t*1.04)**.62))*(1-t**5*.75);for(let i=0;i<=n;i++){const t=i/n,y=-H*.16-t*H*.82;L.push([w(t),y]);if(i<n)L.push([w(t+.5/n)*.84,y-H*.82/n*.55])}L.push([0,-H]);const O=[...L,...L.slice(0,-1).reverse().map(([x,y])=>[-x,y])];
  box(g,-W*.2-1.2,-H*.2,W*.4+2.4,H*.2,p.k);box(g,-W*.2,-H*.2,W*.4,H*.2,col);box(g,-W*.34-1,-5,W*.68+2,5,p.k);box(g,-W*.34,-4,W*.68,4,col);box(g,-W*.2,-H*.1,W*.4,1.4,p.k);bands(g,O,[[2.6,p.k]]);area(g,O,c);g.save();trace(g,O);g.clip();
  for(let i=0;i<n+3;i++){const y=-H*.1-i*H*.86/n;for(const s of[-1,1]){line(g,[[0,y],[s*W*1.1,y-W*.62]],2.6,i%2?T(c,-.075):T(c,.085,1.1),'butt');line(g,[[0,y+2],[s*W*1.1,y+2-W*.62]],.9,p.k,'butt')}}g.restore();line(g,[[0,-H*.16],[0,-H*.95]],2.2,p.k,'butt');line(g,[[0,-H*.16],[0,-H*.94]],1,p.a,'butt')});r.at=(g,x,y,sx=1)=>r.lay(g,x,y-H/2,sx,1);return r};
/* a round vase with a narrow neck and two ears, its mouth at 0,0 */
const vase=(g,s,p,c,band)=>{const L=[[-.2,0],[-.34,-.02],[-.34,.07],[-.17,.12],[-.15,.32]],body=()=>{g.beginPath();g.moveTo(-.34*s,-.03*s);g.lineTo(.34*s,-.03*s);g.lineTo(.3*s,.07*s);g.bezierCurveTo(.12*s,.14*s,.14*s,.24*s,.18*s,.32*s);g.bezierCurveTo(.66*s,.42*s,.62*s,.96*s,.16*s,1.06*s);g.lineTo(.3*s,1.18*s);g.lineTo(-.3*s,1.18*s);g.lineTo(-.16*s,1.06*s);g.bezierCurveTo(-.62*s,.96*s,-.66*s,.42*s,-.18*s,.32*s);g.bezierCurveTo(-.14*s,.24*s,-.12*s,.14*s,-.3*s,.07*s);g.closePath()};
 for(const[w,q]of[[.13*s,p.k],[.13*s-2.2,c]])for(const e of[-1,1]){g.beginPath();g.moveTo(e*.2*s,.14*s);g.bezierCurveTo(e*.58*s,.04*s,e*.62*s,.34*s,e*.42*s,.46*s);g.strokeStyle=q;g.lineWidth=max(1,w);g.stroke()}
 body();ink(g,c,p.k,2.4);g.save();body();g.clip();box(g,-s,.5*s,2*s,.3*s,p.k);box(g,-s,.53*s,2*s,.24*s,band);for(let i=-3;i<=3;i++)rosette(g,i*.18*s,.65*s,.085*s,6,p,0,(i+4)%3);box(g,-s,.33*s,2*s,.04*s,p.i);box(g,-s,.95*s,2*s,.05*s,p.i);box(g,-s,.02*s,2*s,.04*s,band);g.globalAlpha=.35;box(g,-.52*s,.36*s,.1*s,.6*s,T(c,.2));g.globalAlpha=1;g.restore()};

/* the nazem: a niche full of flowers. c: {N half width, C centre, edge, sp spandrel dyes, arch(N,H), top, spring, vases, ...} */
function*niche(g,w,h,o,p,c){const{N,C}=c,bw=c.edge.reduce((a,b)=>a+b[0],0),P=2*(N+bw),H=h+(c.foot??0),top=bw,ys=c.spring,Ha=ys-top-c.gap,A=c.arch(N,Ha),up=A.filter(([,y])=>y<=.01).sort?A:A;
 // the niche as one outline: arch above the spring line, straight sides below
 const hi=A.filter(([x,y])=>y<=.01),R=hi.filter(([x])=>x>=0),L=hi.filter(([x])=>x<0),n=[...R.map(([x,y])=>[x,y]),[N,H-ys+40],[-N,H-ys+40],[-N,0],...L];
 const cv=cnv(ceil((2*N+2)*K),ceil(H*K)),b=ctx(cv);b.scale(K,K);b.translate(N+1,0);
 box(b,-N-1,0,2*N+2,H,c.sp.g);under(b,-N-1,0,2*N+2,H,c.sp,2,.8);yield;
 const spf=field(N,ys+10,m=>{m.fillStyle='#000';m.fillRect(0,top+2,N+1,ys+10);m.save();m.translate(0,ys);m.globalCompositeOperation='destination-out';trace(m,n);m.fill();bands(m,n,[[13,'#000']]);m.restore();if(c.corner){m.globalCompositeOperation='destination-out';dot(m,N-21,top+20,19,'#000')}},c.sp,{seed:c.seed+3,scale:.56,big:c.corner?0:.8,gap:1});for(const s of[1,-1]){b.save();b.scale(s,1);yield*play(b,spf);b.restore()}
 if(c.corner)for(const s of[-1,1])rosette(b,s*(N-21),top+20,15,8,c.corner,0,0);
 b.save();b.translate(0,ys);bands(b,n,[[9,p.k],[7,c.rim[0]],[3.6,p.k],[2.2,c.rim[1]]]);area(b,n,p.g);b.save();trace(b,n);b.clip();under(b,-N,-ys,2*N,H,p,4,.8);b.restore();b.restore();yield;
 // what stands in the niche: vase, bouquet, trees
 const vs=c.vs,vy=c.vy,ty=c.ty,items=[],stems=[];
 for(const f of c.flowers(N,H,ys,top)){items.push(f)}
 for(const f of items){const[x,y,r,kind,v,from]=f,fy=from??vy;stems.push([[0,fy],[x*.12,(fy+y)/2+(fy>y?-8:8)],[x*.9,y+(fy>y?r*1.6+10:-r*1.6-10)],[x,y]])}
 const curve=(m,q)=>{m.beginPath();m.moveTo(...q[0]);m.bezierCurveTo(...q[1],...q[2],...q[3])};
 const cyH=c.cyH,cyW=c.cyW,block=m=>{m.fillStyle='#000';m.save();m.translate(0,ys);trace(m,n);m.fill();m.globalCompositeOperation='destination-out';bands(m,n,[[9,'#000']]);m.restore();m.globalCompositeOperation='destination-out';for(const[x,y,r]of items)dot(m,x,y,r+1.6,'#000');m.strokeStyle='#000';m.lineWidth=3.4;for(const q of stems){curve(m,q);m.stroke()}
   m.beginPath();m.ellipse(0,vy+vs*.6,vs*.7,vs*.74,0,0,TAU);m.fill();if(ty){m.beginPath();m.ellipse(0,ty-vs*.6,vs*.7,vs*.74,0,0,TAU);m.fill()}if(c.hill)m.fillRect(0,c.hill-3,N*.5,99);m.beginPath();m.moveTo(N,H);if(c.pillar)m.lineTo(N-cyW-3,H);else{m.lineTo(N-cyW*.36-3,H);m.lineTo(N-cyW*.3-3,H-cyH*.14);m.lineTo(N-cyW*.86-3,H-cyH*.24)}m.lineTo(N-cyW-4,H-cyH*.42);m.lineTo(N-cyW-3,H-cyH*.56);m.lineTo(N-5,H-cyH-6);m.lineTo(N,H-cyH-6);m.fill()};
 const fl=field(N,H,block,p,{seed:c.seed,scale:c.scale||.62,big:0,gap:.8,fill:1.3});yield;for(const s of[1,-1]){b.save();b.scale(s,1);yield*play(b,fl);b.restore()}
 for(const s of[1,-1]){b.save();b.scale(s,1);for(const q of stems){curve(b,q);b.lineCap='round';b.strokeStyle=p.k;b.lineWidth=2.6;b.stroke();b.strokeStyle=p.s;b.lineWidth=1.4;b.stroke()}b.restore()}
 for(const[x,y,r,kind,v]of items)for(const s of x?[1,-1]:[1]){const X=s*x;if(kind){palmette(b,X,y,r,c.fan?-PI/2+s*(x/N)*.8:-PI/2,p,v)}else{for(const e of[-1,1])leaf(b,X,y,r*1.9,PI/2+e*1.1,e*.8,p,e>0?p.s:p.t2);rosette(b,X,y,r,r>12?12:8,p,0,v)}}yield;
 if(c.sun){const[y,r]=c.sun;for(let i=0;i<16;i++){b.save();b.translate(0,y);b.rotate(i*TAU/16);shaded(b,petal,r,r*.2,r*.4,i%2?c.sunc[0]:c.sunc[1],p.k,1.3);b.restore()}dot(b,0,y,r*.52,p.k);dot(b,0,y,r*.46,c.sunc[2]);for(let i=0;i<10;i++)dot(b,cos(i*TAU/10)*r*.33,y+sin(i*TAU/10)*r*.33,r*.055,p.i);rosette(b,0,y,r*.22,6,p,0,0)}
 if(c.hill){const q=[[-N*.5,H+9],[-N*.5,c.hill+16],[-N*.38,c.hill+16],[-N*.38,c.hill+8],[-N*.22,c.hill+8],[-N*.22,c.hill],[N*.22,c.hill],[N*.22,c.hill+8],[N*.38,c.hill+8],[N*.38,c.hill+16],[N*.5,c.hill+16],[N*.5,H+9]];bands(b,q,[[4,p.k]]);area(b,q,p.t2);for(let i=-4;i<=4;i++){leaf(b,i*N*.1,H,10,-PI/2+i*.1,.4,p,p.s)}}
 b.save();b.translate(0,vy);vase(b,vs,p,c.vc[0],c.vc[1]);b.restore();if(ty){b.save();b.translate(0,ty);b.scale(1,-1);vase(b,vs,p,c.vc[0],c.vc[1]);b.restore()}
 const cy=cypress(cyH,cyW,p,c.cyc,c.col);if(c.pillar){for(const s of[-1,1]){b.save();b.translate(s*N,H);b.scale(-s,1);const O=[[0,2],[cyW,2],[cyW,-cyH*.7],[cyW*.8,-cyH*.7],[cyW*.8,-cyH*.8],[cyW*.55,-cyH*.8],[cyW*.55,-cyH*.9],[cyW*.28,-cyH*.9],[cyW*.28,-cyH],[0,-cyH]];bands(b,O,[[5,p.k],[3,p.i]]);area(b,O,c.cyc);trace(b,O);b.clip();for(let y=0;y<cyH;y+=15)for(let x=0;x<3;x++)rosette(b,6+x*14,-7-y,4.4,6,p,0,(x+y/15)%3);b.restore()}}else{b.save();b.beginPath();b.rect(-N,0,2*N,H);b.clip();for(const s of[-1,1])cy.at(b,s*N,H);b.restore()}yield;
 // laid beside one another, each in its border
 for(let i=-ceil((C+P)/P);i<=ceil((w-C)/P)+1;i++){const x=C+i*P;if(x+P/2<0||x-P/2>w)continue;for(let y0=0;y0<h;y0+=H)g.drawImage(cv,x-N-1,y0,cv.width/K,cv.height/K);frame(g,x-P/2,0,x+P/2,H+60,c.edge,p,h);yield}}

designs['nazem']={fa:'ناظم',en:'Nazem',from:'Fars',type:'nazem',like:['https://www.rugtracker.com/2020/05/rugs-from-fars-region.html','https://www.rugtracker.com/2020/05/rugs-from-fars-region.html','https://www.rugtracker.com/2020/05/rugs-from-fars-region.html','https://frafiorentino.blogspot.com/2015/06/the-niche-rug-and-throne.html'],tone:['red','ivory','red','navy'],
 dyes:[
  {k:'#1E0B10',f:'#6C1820',g:'#942530',t:'#A83440',u:'#7A1B26',d:'#1E2B47',a:'#E8DCC0',b:'#D8B84E',c:'#6D8FB0',s:'#7F8A56',t2:'#CC6F35',i:'#E8DCC0'},
  {k:'#1C141A',f:'#66191F',g:'#E8DCC0',t:'#F0E7D0',u:'#D8CAA8',d:'#1E2B47',a:'#942530',b:'#CC6F35',c:'#35527E',s:'#66714C',t2:'#D8B84E',i:'#F3EAD6'},
  {k:'#1B0A12',f:'#4E1020',g:'#7E1B2B',t:'#94283A',u:'#671422',d:'#1E2B47',a:'#E8DCC0',b:'#CC6F35',c:'#D8B84E',s:'#7F8A56',t2:'#7C9AB8',i:'#E8DCC0'},
  {k:'#1C141A',f:'#1C2742',g:'#E8DCC0',t:'#F0E7D0',u:'#D8CAA8',d:'#1E2B47',a:'#CC6F35',b:'#942530',c:'#35527E',s:'#66714C',t2:'#D8B84E',i:'#F3EAD6'}],
 draw:function*(g,w,h,p,o){const v=o.v,ph=h>w,C=ph?o.cx:o.cx+o.e*o.L*(v==1?0:1.5),IV={...p,g:'#E8DCC0',t:'#F0E7D0',u:'#D8CAA8',a:'#942530',b:'#CC6F35',c:'#35527E',s:'#66714C',t2:'#D8B84E',d:'#1E2B47'},NV={...p,g:'#1E2B47',t:'#2A3A5C',u:'#152036',a:'#E8DCC0',b:'#CC6F35',c:'#D8B84E',s:'#7F8A56',t2:'#B04048',d:'#121A2E'},RD={...p,g:'#942530',t:'#A83440',u:'#7A1B26',a:'#E8DCC0',b:'#D8B84E',c:'#6D8FB0',s:'#7F8A56',t2:'#CC6F35',d:'#1E2B47'};
  const F=(n,u,q,...c)=>fig(n,u,q,...c.map(e=>q[e]||e)),k=p.k,ln=[1.4,'line',[k]],nar=q=>[[7,'kash',[q.g,q]],ln];
  const edge=[[[2.4,'line',['#1E2B47']],ln,[27,'figs',[RD.d,[F('bird',1.55,NV,'i','b','c'),F('f11',1.6,NV,'b','i','c'),F('bird',1.55,NV,'c','b','i'),F('sprig3',1.5,NV,'t2','c','i')],7]],ln,[7,'zig',['#E8DCC0','#942530']],ln],
   [[2.4,'line',['#942530']],ln,[7,'zig',['#942530','#D8B84E']],ln,[26,'kash',[RD.g,RD]],ln,[7,'zig',['#E8DCC0','#1E2B47']],ln],
   [[2.4,'line',['#1E2B47']],ln,[27,'petals',['#1E2B47',['#E8DCC0','#CC6F35','#D8B84E','#7C9AB8'],NV]],ln,[7,'slant',['#E8DCC0','#942530','#D8B84E','#1E2B47']],ln],
   [[2.4,'line',['#942530']],ln,[26,'kash',[NV.g,NV]],ln,[7,'zig',['#D8B84E','#942530']],ln]][v],bw=edge.reduce((a,b)=>a+b[0],0);
  const N=ph?w/2-bw*.62:v==1?o.L*1.62:122,lob=(n,b,e)=>(N,H)=>contour(N,H,n,b,e),foot=ph?0:8;
  const HH=h+foot+(v==1&&near(o)?40:0),vs=v==1?50:v==2?40:44,vy=ph?HH-76:HH-vs*1.24-(v==3?26:4);
  const fl=(N,H,ys,top)=>{const m=v==1?1.7:1,V=vy-top-26;if(v==2){const mid=(vy+top+vs*1.2+12)/2;return[[0,mid,17,0,0],[N*.34,mid+2,10,1,1],[N*.62,mid-6,8.4,0,1],[N*.24,mid+31,8,0,2],[N*.24,mid-31,8,0,2,top+vs*1.24],[N*.5,mid+38,8.6,1,0],[N*.5,mid-38,8.6,0,3,top+vs*1.24],[0,mid+34,8,1,2],[0,mid-34,8,0,1,top+vs*1.24]]}
   const y=t=>vy-t*V;return ph?[[0,y(.14),12,1,0],[N*.42,y(.12),9,0,1],[0,y(.34),13,0,0],[N*.5,y(.3),10,1,1],[N*.3,y(.46),9,0,2],[0,y(.56),12,1,2],[N*.55,y(.55),9,0,3],[N*.34,y(.7),10,1,0],[0,y(.78),14,0,0]]:v==3?[[0,y(.2),9.4,1,0],[N*.34,y(.17),8,0,1],[N*.2,y(.37),8,0,2],[N*.55,y(.38),9,1,1],[N*.36,y(.58),8.6,0,0],[N*.68,y(.6),7.4,0,3],[N*.45,y(.8),7.6,0,1]]:[[0,y(.2),11*m**.4,1,0],[N*.3,y(.15),9,0,1],[N*.56,y(.24),9.4,1,1],[0,y(.5),13*m**.3,0,0],[N*.27,y(.42),9,0,2],[N*.5,y(.55),10,1,2],[N*.22,y(.7),8.4,1,1],[N*.7,y(.5),8,0,3],[0,y(.86),12,0,0],[N*.42,y(.84),8.6,0,1],...(v==1?[[N*.4,y(.33),9,0,0],[N*.64,y(.72),10,1,0],[N*.8,y(.3)-6,8.4,0,1],[N*.12,y(.34),8,0,3],[N*.76,y(.08),9,0,2]]:[])]};
  // a frame of the gallery shows this one below its upper border, with the whole vase
  const up1=v==1&&near(o);if(up1){g.save();g.translate(0,-50)}
  yield*niche(g,w,up1?h+40:h,o,p,{N,C,edge,foot,gap:ph?14:9,spring:ph?h*.34:v==1?150:140,arch:lob([4,5,4,5][v],.34,[1.5,1.7,1.5,1.45][v]),sp:[IV,NV,NV,NV][v],rim:[[p.b,'#1E2B47'],['#942530','#D8B84E'],['#D8B84E','#E8DCC0'],['#942530','#D8B84E']][v],seed:[11,5,23,8][v],scale:ph?.66:.6,vs,vy,ty:v==2?bw+vs*1.24+16:0,vc:[['#1E2B47','#D8B84E'],['#35527E','#E8DCC0'],['#1E2B47','#E8DCC0'],['#35527E','#D8B84E']][v],cyH:ph?h*.5:[176,182,170,172][v],cyW:ph?26:[35,48,33,34][v],cyc:v==2?'#5B6B44':'#66714C',col:[p.b,'#942530','#D8B84E','#942530'][v],flowers:fl,sun:v==3?[bw+44,30]:0,sunc:['#D8B84E','#CC6F35','#942530'],hill:v==3?HH-26:0});
  if(up1)g.restore();
 }};

/* ================================================================ Firuzabad */
designs['firuzabad']={fa:'فیروزآباد',en:'Firuzabad',from:'Firuzabad',type:'firuzabad',like:['https://goljaam.icsa.ir/article-1-532-fa.pdf','https://goljaam.icsa.ir/article-1-532-fa.pdf','https://goljaam.icsa.ir/article-1-532-fa.pdf','https://goljaam.icsa.ir/article-1-532-fa.pdf'],tone:['gold','red','ivory','saffron'],
 dyes:[
  {k:'#1C120E',f:'#5E3A0E',g:'#C08A35',t:'#CD9A48',u:'#A87526',d:'#232C4B',a:'#8C2328',b:'#EBE3D2',c:'#3E5F8C',s:'#5B7048',t2:'#B0603F',i:'#EBE3D2'},
  {k:'#180B12',f:'#5A161B',g:'#8C2328',t:'#9C3036',u:'#731A20',d:'#232C4B',a:'#C89A3F',b:'#8C2328',c:'#547AA0',s:'#5B7048',t2:'#B0603F',i:'#EBE3D2'},
  {k:'#1C1412',f:'#203529',g:'#EBE3D2',t:'#F3ECDD',u:'#D9CDB4',d:'#4A3228',a:'#C89A3F',b:'#8C2328',c:'#547AA0',s:'#2F4A3A',t2:'#4A3228',i:'#EBE3D2'},
  {k:'#1A1212',f:'#553A12',g:'#B4863C',t:'#C1944A',u:'#9C722E',d:'#232C4B',a:'#EBE3D2',b:'#8C2328',c:'#7F9FBC',s:'#5B7048',t2:'#B0603F',i:'#EBE3D2'}],
 draw:function*(g,w,h,p,o){const v=o.v,ph=h>w,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),k=p.k,ln=[1.4,'line',[k]];
  if(v==0){ // the one-headed nazem of today: stepped dome, amber ground, dark pillars
   const SP={...p,g:'#232C4B',t:'#303B5E',u:'#1A2139',a:'#EBE3D2',b:'#B4383C',c:'#C89A3F',s:'#6E8458',t2:'#547AA0',d:'#151B30'},WH={...p,g:'#EBE3D2',a:'#8C2328',b:'#C89A3F',c:'#3E5F8C'},RS={...p,a:'#EBE3D2',b:'#8C2328',c:'#3E5F8C'};
   const edge=[[2,'line',[p.a]],ln,[7,'dots',['#232C4B','#C89A3F','#8C2328']],ln,[24,'kash',['#EBE3D2',WH]],ln,[7,'dots',['#232C4B','#EBE3D2','#8C2328']],ln],bw=edge.reduce((a,b)=>a+b[0],0),N=ph?w/2-bw*.62:124,HH=h+(ph?0:8),vs=40,vy=ph?HH*.62:HH*.62;
   const st=(N,H)=>{const q=[[0,-H],[N*.2,-H]],S=[[.2,.96],[.36,.96],[.36,.88],[.5,.88],[.5,.79],[.62,.79],[.62,.69],[.73,.69],[.73,.57],[.83,.57],[.83,.43],[.91,.43],[.91,.26],[1,.26],[1,0]];S.forEach(([x,y])=>q.push([x*N,-y*H]));return mir(q)};
   const y=t=>vy-t*(vy-bw-22);
   yield*niche(g,w,h,o,p,{N,C:ph?o.cx:o.cx+o.e*o.L*1.5,edge,foot:ph?0:8,gap:5,spring:ph?h*.3:128,arch:st,sp:SP,rim:['#EBE3D2','#8C2328'],corner:RS,seed:31,scale:.54,vs,vy,ty:0,vc:['#EBE3D2','#8C2328'],cyH:ph?h*.36:112,cyW:ph?28:36,cyc:'#232C4B',col:p.a,pillar:1,fan:1,flowers:(N,H)=>[[0,y(.24),10,1,0],[N*.24,y(.18),8,0,1],[N*.46,y(.2),8.4,1,2],[0,y(.55),12,0,0],[N*.2,y(.42),7.6,0,2],[N*.4,y(.5),8.4,0,0],[N*.62,y(.42),7.4,0,1],[N*.24,y(.74),8,1,1],[N*.52,y(.72),7.4,0,3],[0,y(.86),9,0,1],[N*.24,vy+vs*.7,7.4,0,1,vy+vs*1.1],[N*.5,vy+vs*.6,7.4,0,0,vy+vs*1.1],[N*.42,vy+vs*1.35,8,1,0,vy+vs*1.1],[N*.2,vy+vs*1.7,7.4,0,2,vy+vs*1.1],[0,vy+vs*1.9,8,0,0,vy+vs*1.1]]});return}
  const r=rug(w,h,o,v==3),{X,Y,up}=r;
  const edge=[0,[[3,'line',[p.b]],ln,[7,'line',[p.d]],ln,[36,'vine',[p.i,p.d,[F('f9',1.6,'b','a','i'),F('f9',1.6,'c','i','b'),F('f9',1.6,'a','b','i'),F('f9',1.6,'b','c','i')]]],ln,[7,'dots',[p.d,p.i,p.a]],ln],
   [[2,'line',[p.b]],ln,[34,'figs',[p.s,[0,1].map(()=>{const c=cell(34,34,g=>{ds(g,16,16,7,[[-1.6,p.k],[0,T(p.b,.05)],[4,p.k],[5.2,p.a],[7.4,p.k],[8.6,p.b],[13,p.i]])});c.w=31;return c}),3]],ln,[7,'zig',[p.b,p.i]],ln],
   [[8,'dots',[p.d,p.c,p.i]],ln,[3,'line',[p.d]],[22,'vine',[p.i,p.d,[F('f7',1.3,'b','i','a'),F('f7',1.3,'d','c','i')]]],[3,'line',[p.d]],ln]][v],B=r.S-thick(edge,r);
  if(v==1){ // everything mirrored: a small white diamond on a red panel with stepped ends, dark corners
   const D=up?o.L*1.5:o.e*o.L*1.46,A=o.L*1.9,F0=o.L*.42,Q0=pan(A,B,F0,12),Q=up?turn90(Q0):Q0,[CX,CY]=up?[X,Y]:[X+D,Y];box(g,0,0,w,h,p.d);
   for(const e of[-1,0,1]){const x=up?CX:CX+e*2*A*1.0,y=up?CY+e*2*A:CY;g.save();g.translate(x,y);bands(g,Q,[[10,k],[7.6,p.a],[4,k]]);area(g,Q,p.g);const I=Q.map(([x,y])=>[x*(up?.965:.968),y*(up?.968:.965)]);bands(g,I,[[1.4,p.i]]);g.restore()}yield;
   const M=26,qw=up?B:A,qh=up?A:B,PO=Q,mw=o.L*.4,mh=B*.42,m1=up?turn90(stp(mw,mh,8)):stp(mw,mh,8);
   const R=room(r,B,o),lay4=l=>{for(const e of[-1,0,1])for(const sx of[1,-1])for(const sy of[1,-1])l.forEach(([c,x,y])=>{const px=(up?CX:CX+e*2*A)+sx*(x-M),py=(up?CY+e*2*A:CY)+sy*(y-M);if(px>-30&&py>-30&&px<w+30&&py<h+30&&!(o.whole&&(px-c.w/2<R[0]||px+c.w/2>R[2])))c.lay(g,px,py,sx,up?1:sy)})};
   const t1=[F('sprig3',1.4,'a','i','c'),F('hook',1.4,'i','a','c'),F('tree',1.35,'i','a','c'),F('bird',1.4,'i','a','a'),F('hen',1.35,'a','d','i')],t2=[F('f9',1.25,'i','d','a'),F('f7',1.3,'a','d','i'),F('sprig',1.3,'i','a','d'),F('sprig',1.3,'c','i','a'),F('cross',1.15,'c','i','a')],t3=[F('x5',1.25,'i','d','a'),F('x3',1.25,'a','d'),F('x3',1.25,'c','i')];
   // the quarter is drawn with a margin all round, so that nothing hangs over the border or over the other quarters
   lay4(strew(qw+2*M,qh+2*M,q=>{q.save();q.beginPath();q.rect(M,M,qw,qh);q.clip();cut(q,Q,M,M,8,1);cut(q,m1,M,M,8);q.restore()},[{of:t1,n:900,gap:1.4,like:46},{of:t2,n:1400,gap:1.2,like:20},{of:t3,n:2600,gap:.8}],15));yield;
   const cb=[F('f13',1.75,'i','c','a'),F('f13',1.75,'a','b','i')];lay4(strew(qw+2*M,qh+2*M,q=>{q.save();q.beginPath();q.rect(M,M,qw-(up?0:2),qh-(up?2:0));q.clip();q.fillRect(0,0,999,999);cut(q,Q,M,M,8);q.restore()},[{of:cb,n:900,gap:2,like:34},{of:[F('sprig3',1.4,'b','a','i'),F('hen',1.4,'i','b','a'),F('bird',1.4,'c','i','a')],n:900,gap:1.6,like:30},{of:[F('f7',1.25,'b','i','a'),F('x5',1.25,'a','b','i'),F('x3',1.25,'c','i')],n:2200,gap:.9}],7));yield;
   for(const e of[-1,0,1]){g.save();up?g.translate(CX,CY+e*2*A):g.translate(CX+e*2*A,CY);if(up)g.transform(0,1,1,0,0,0);latch(g,mw,mh,5,8,2.6,p.a,k);ds(g,mw,mh,8,[[-4.4,k],[-3,p.d],[-1.4,k],[0,p.i]]);ds(g,mw*.56,mh*.56,6,[[-1.4,k],[0,p.d],[4,p.i],[6,k],[7.2,T(p.b,.05)]]);F('f9',1.6,'i','a','d').lay(g,0,0);for(const s of[-1,1])F('f5',1.3,'b','a','d').lay(g,s*mw*.7,0);g.restore()}
  }
  if(v==2){ // pairs of rams and yellow birds, facing, on white; crowds of tiny animals between them
   box(g,0,0,w,h,p.g);const pal=[p.t2,p.a,p.b,p.i,p.k,T(p.t2,.12),p.c],Z=up?.78:1;
   const ram=knot(112*Z,92*Z,1.55,pal,b=>{b.scale(Z,Z);b.translate(4,4);const D=p.t2;b.beginPath();b.moveTo(-26,-16);b.bezierCurveTo(-6,-22,20,-20,40,-17);b.bezierCurveTo(50,-14,49,8,42,13);b.bezierCurveTo(20,17,-10,18,-26,14);b.closePath();b.fillStyle=D;b.fill();for(const[x,q]of[[-24,0],[-13,2],[27,2],[38,0]]){b.fillStyle=q?T(D,.12):D;b.fillRect(x,8,7,32);b.fillStyle=p.k;b.fillRect(x-1.6,37,9,4)}
      line(b,[[-24,-8],[-34,-20],[-40,-26]],13,D,'butt');b.beginPath();b.moveTo(-34,-34);b.lineTo(-56,-19);b.lineTo(-52,-11);b.lineTo(-32,-18);b.closePath();b.fill();b.fillStyle=D;b.fill();line(b,[[44,-12],[52,-2],[50,8]],5,D,'butt');
      b.beginPath();b.arc(-22,-23,15,PI*.95,PI*2.55);b.strokeStyle=p.k;b.lineWidth=9;b.stroke();b.strokeStyle=p.a;b.lineWidth=5.6;b.stroke();for(let i=0;i<8;i++){const a=PI*1.02+i*PI*1.5/8;line(b,[[-22+cos(a)*12,-23+sin(a)*12],[-22+cos(a)*18,-23+sin(a)*18]],1.6,p.k,'butt')}
      b.fillStyle=p.i;b.fillRect(-43,-27,3.4,3.4);b.fillStyle=p.b;b.fillRect(-28,3,64,2);for(let i=0;i<6;i++){b.save();b.translate(-18+i*10.6,-5);dia(b,4,4.6);b.fillStyle=i%2?p.b:p.a;b.fill();b.restore()}});
   const yb=knot(84*Z,48*Z,1.55,pal,b=>{b.scale(Z,Z);const dr=(e,c,c2)=>{b.beginPath();b.ellipse(-10,4,17+e,10.5+e,-.1,0,TAU);b.fillStyle=c;b.fill();line(b,[[-22,-1],[-27,-12]],7+2*e,c,'butt');b.beginPath();b.arc(-28,-14,5+e,0,TAU);b.fill();line(b,[[-32,-13],[-39,-11]],2.6+2*e,c,'butt');for(let i=0;i<4;i++)line(b,[[2,2+i*2.2],[36,-10+i*7]],4.2+2*e,e?c:i%2?c2:c,'butt');for(const x of[-14,-5])line(b,[[x,12],[x,21],[x-5,21]],2.2+2*e,e?c:c2,'butt')};dr(1.5,p.k,p.k);dr(0,p.a,p.b);b.fillStyle=p.b;b.fillRect(-18,1,14,3);b.fillStyle=p.k;b.fillRect(-30,-16,2,2);for(let i=0;i<3;i++){b.fillStyle=p.i;b.fillRect(-20+i*6,6,2.6,2.6)}});
   yield;const P=up?w*1.0:o.L*1.52,Q=[],R0=up?-1:0,rows=up?[-2,-1,0,1,2]:[0,1],hR=up?150:138,y0=up?Y-hR*.5:r.m-r.S+thick(edge,r)+44;const C=up?X:X+o.e*P;const sx=P*.25;
   for(const j of rows)for(let i=-ceil(w/P)-1;i<=ceil(w/P)+1;i++)for(const s of[-1,1]){Q.push([ram,C+i*P+s*sx,y0+j*hR,s]);Q.push([yb,C+i*P+s*(sx+2),y0+j*hR+(up?74:69),-s])}
   // the small panels of colour, in the upper and the lower zone of the field
   const pn=(a,b,A,Bb,C)=>{const c=cell(a+4,b+4,g=>{box(g,-a/2-1.4,-b/2-1.4,a+2.8,b+2.8,p.k);box(g,-a/2,-b/2,a,b,A);box(g,-a/2+3,-b/2+3,a-6,b-6,p.k);box(g,-a/2+4.2,-b/2+4.2,a-8.4,b-8.4,Bb);const n=max(1,round((a-10)/11));for(let i=0;i<n;i++){g.save();g.translate((i-(n-1)/2)*11,0);dia(g,4.6,min(6,b/2-5));ink(g,C,p.k,1.4);g.restore()}});return[c,a,b]};
   const pd=[pn(30,24,p.b,p.a,p.d),pn(30,24,p.c,p.i,p.b),pn(30,24,p.a,p.b,p.i),pn(30,24,p.s,p.a,p.b)],pw=[pn(46,26,p.b,p.a,p.d),pn(46,26,p.s,p.i,p.b),pn(46,26,p.c,p.b,p.a),pn(46,26,p.a,p.c,p.i)],cp=[];
   {const add=([c,a,b],x,y)=>cp.push([c,x,y,a,b]),yb0=y0+hR+69+30,y1=r.m+r.S-thick(edge,r);for(const j of rows)for(let i=-ceil(w/P)-1;i<=ceil(w/P)+1;i++)add(pd[(((i+j*2)%4)+4)%4],C+i*P,y0+j*hR+22);
    if(!up&&y1<h&&y1-yb0>60)for(let i=-ceil(w/P)*2-2;i<=ceil(w/P)*2+2;i++)add(pw[((i%4)+4)%4],C+(i+.5)*P/2,y1-(i%2?22:46))}
   put(g,Q);yield;const an=[['b','a'],['c','i'],['t2','i'],['b','i'],['c','b']],t1=an.map(([A,Bb],i)=>F(['hen','dog','bird','goat','hen'][i],1.05,A,Bb,'a')),t2=an.map(([A,Bb],i)=>F(['bird','hen','x5','dog','x5'][i],.95,A,Bb,'a'));
   // seen whole, no small figure stands where the border would cut it: half the field, its middle below cy, half its height
   const fits=(x,y,a,b)=>!o.whole||abs(x-o.cx)+a/2<o.whole[0]&&abs(y-o.cy-o.whole[1])+b/2<o.whole[2],keep=cp.filter(([,x,y,a,b])=>fits(x,y,a+3,b+3));cp.length=0;cp.push(...keep);
   put(g,strew(w,h,q=>{q.fillRect(0,0,w,h);q.globalCompositeOperation='destination-out';for(const[e,x,y,s]of Q){q.save();q.translate(x,y);q.scale(s*Z,Z);if(e==ram){q.fillRect(-55,-34,34,34);q.fillRect(-40,-44,40,60);q.fillRect(-4,-16,60,36);q.fillRect(-23,10,22,34);q.fillRect(28,10,24,34)}else{q.fillRect(-41,-20,22,18);q.fillRect(-29,-10,68,28)};q.restore()}},[{of:t1,n:2400,flip:1,gap:1,like:20},{of:t2,n:3000,flip:1,gap:.9},{of:[F('x3',1.1,'b','i'),F('x3',1.1,'c','i'),F('x3',1.1,'t2','a')],n:2600,gap:.8}],10).filter(([q,x,y])=>!cp.some(([,x2,y2,a,b])=>abs(x-x2)<a/2+2+q.w/2&&abs(y-y2)<b/2+2+q.h/2)&&fits(x,y,q.w,q.h)));for(const[c,x,y]of cp)c.lay(g,x,y);
  }
  if(v==3){ // the little Kermani: dark rosettes in small diamonds on mustard, exact
   box(g,0,0,w,h,p.g);const a=30,b=(2*B)/round(2*B/60)/2,rs=F('f9',1.3,'d','c','b'),r2=F('f5',1.05,'b','a','i'),x3=F('x3',1.05,'b','a');
   const t=cell(a*2+1,b*2+1,g=>{const one=(x,y)=>{g.save();g.translate(x,y);const z=a*.58,q=b*.58;for(const[W,c]of[[3.6,k],[2.2,p.c],[.9,p.i]]){dia(g,z,q);g.lineJoin='miter';g.strokeStyle=c;g.lineWidth=W;g.stroke()}rs.lay(g,0,0);for(const s of[-1,1])for(const e of[-1,1]){leaf(g,s*a*.24,e*b*.55,16,atan2(-e*b,s*a)*1,s*e*.9,p,p.b);leaf(g,s*a*.28,e*b*.62,13,atan2(-e*b,s*a),-s*e*.7,p,p.s)}for(const[x,y]of[[0,-q],[0,q],[z,0],[-z,0]])r2.lay(g,x,y);g.restore()};one(0,0);for(const s of[-1,1])for(const e of[-1,1])one(s*a,e*b);for(const s of[-1,1]){x3.lay(g,s*a*.8,0);x3.lay(g,0,s*b*.8)}});yield;
   for(const[i,j,x,y]of grid(X,Y,w,h,a*2,b*2))t.lay(g,x,y);
  }
  yield;rails(g,r,edge,p);yield}};

/* ================================================================ Shiraz */
designs['shiraz']={fa:'شیراز',en:'Shiraz',from:'Shiraz',type:'shiraz',like:['https://collections.vam.ac.uk/item/O117610/','https://collections.vam.ac.uk/item/O147529/','https://collections.vam.ac.uk/item/O115733/','https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category'],tone:['navy','ivory','brown','copper'],
 dyes:[
  {k:'#14121A',f:'#17203A',g:'#E8DFCC',t:'#F0E9DA',u:'#D4C8AC',d:'#202B49',a:'#CFA14A',b:'#9A3029',c:'#5F83A4',s:'#4C664A',t2:'#C8713A',i:'#E8DFCC'},
  {k:'#17131A',f:'#1A2440',g:'#E8DFCC',t:'#F0E9DA',u:'#D4C8AC',d:'#202B49',a:'#CFA14A',b:'#9A3029',c:'#41638E',s:'#4C664A',t2:'#6E1F22',i:'#E8DFCC'},
  {k:'#1C120F',f:'#4A3320',g:'#A88258',t:'#B58F66',u:'#927049',d:'#202B49',a:'#C8713A',b:'#9A3029',c:'#4A6C94',s:'#33493A',t2:'#6E1F22',i:'#E8DFCC'},
  {k:'#1A100E',f:'#6A2D1B',g:'#B05A3C',t:'#BC694A',u:'#974A30',d:'#202B49',a:'#C99A45',b:'#8E2C24',c:'#5B7C9C',s:'#4C664A',t2:'#6E3A24',i:'#E8DFCC'}],
 draw:function*(g,w,h,p,o){const v=o.v,r=rug(w,h,o,v>1),{X,Y,up}=r,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),k=p.k,ln=[1.4,'line',[k]];
  const turn=(x,y,fn)=>{g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);fn(g);g.restore()};
  const edge=[[[2.4,'line',[p.b]],[10,'vine',[p.d,k,[F('x5',1.3,'b','a','i'),F('x5',1.3,'b','i','a')]]],ln,[22,'inout',[p.a,p.b,T(p.b,-.06)]],ln,[10,'vine',[p.d,k,[F('x5',1.3,'b','a','i'),F('x5',1.3,'b','i','a')]]],ln],
   [[11,'bar',[p.d,p.d,p.i]],ln,[27,'stem',[p.d,p.i,p.t2]],ln,[4,'zig',[p.b,p.i]],ln],
   [[8,'heads',[p.c,p.b,p.s]],ln,[27,'double',[p.i,p.t2]],ln,[8,'heads',[p.s,p.b,T(p.t2,-.05)]],ln],
   [[3,'line',[p.b]],[6,'zig',[p.a,p.d]],ln,[24,'vine',[p.d,p.a]],ln,[6,'zig',[p.i,p.b]],ln]][v],B=r.S-thick(edge,r),sow=sower(r,B,o);
  if(v==0){ // white diamonds threaded on a white bar, on one long dark medallion
   box(g,0,0,w,h,p.g);const sx=o.whole?91:86,len=sx*6+70,a=36,b=min(44,B*.62),n=6;
   const t=7,q=[[0,-B+t]];{const z=22;for(let x=0;x<len-70;x+=z*2){q.push([x+z*.5,-B+t],[x+z*.5,-B+t+8],[x+z*1.5,-B+t+8],[x+z*1.5,-B+t])}q.push([len-60,-B+t]);for(let i=1;i<=9;i++){const x=len-60+i*9;q.push([x,-B+t+(i-1)*(B-t)/9],[x,-B+t+i*(B-t)/9])}}const O0=mir(q),O=up?turn90(O0):O0;
   g.save();g.translate(X,Y);bands(g,O,[[14,k],[12,p.a],[8.6,p.b],[5,p.s],[2,k]]);area(g,O,p.d);g.restore();const rm=[F('x5',1.2,'b','a','i'),F('x3',1.2,'c','i'),F('f7',1.2,'b','a','i')];put(g,sow(w,h,m=>{m.fillRect(0,0,w,h);cut(m,O,X,Y,9)},[{of:rm,n:1200,gap:2}],3));yield;
   const M=up?turn90(stp(a,b,n)):stp(a,b,n),pts=[],m0=o.whole?5:6;for(let i=-m0;i<=m0;i++)pts.push([i,...r.at(i*sx,0)]);
   const S1=[['b','a','i'],['a','b','i'],['c','i','b'],['t2','i','b'],['i','b','a'],['s','a','i']].map(c=>boteh(11.5,1.2,p,...c.map(e=>p[e]))),S2=[F('eagle',1.75,'b','a','i'),F('hen',1.7,'t2','i','a'),F('goat',1.6,'c','i','a'),F('hen',1.7,'i','b','a')],S3=[F('x5',1.2,'a','b','i'),F('x3',1.2,'c','i'),F('x3',1.2,'b','a'),F('x3',1.2,'s','a')];
   put(g,sow(w,h,m=>{cut(m,O,X,Y,5,1);m.globalCompositeOperation='destination-out';const[x0,y0]=r.at(-len,-7),[x1,y1]=r.at(len,7);m.fillRect(x0,y0,x1-x0,y1-y0);m.globalCompositeOperation='source-over';for(const[,x,y]of pts)cut(m,M,x,y,8)},[{of:S2,n:300,flip:1,like:90,far:50,gap:1.2},{of:S1,n:2600,gap:.6,like:30},{of:S3,n:3500,gap:.6}],19));yield;
   {const[x0,y0]=r.at(-sx*6-30,0),[x1,y1]=r.at(sx*6+30,0);line(g,[[x0,y0],[x1,y1]],11,k,'butt');line(g,[[x0,y0],[x1,y1]],8,p.i,'butt');line(g,[[x0,y0],[x1,y1]],1.6,p.b,'butt')}
   const dv=[F('eagle',1.35,'b','a','c'),F('eagle',1.35,'c','a','b')],bd=[F('bird',.95,'b','a','k'),F('bird',.95,'c','a','k'),F('bird',.95,'s','a','k')],bt=[boteh(5.6,1,p,p.b,p.a,p.i),boteh(5.6,1,p,p.c,p.i,p.b)],x3=F('x3',1,'b','a');
   for(const[i,x,y]of pts){g.save();g.translate(x,y);const A=up?b:a,Bb=up?a:b;ds(g,A,Bb,n,[[-6,k],[-4.6,p.i],[-1.4,k],[0,p.b],[1.8,k],[2.8,p.i]]);dv[abs(i)%2].lay(g,0,0);for(const s of[-1,1])for(const e of[-1,1])bd[(abs(i)+(e>0?1:0))%3].lay(g,s*A*.36,e*Bb*.36,-s,1);for(const e of[-1,1]){bt[e>0?1:0].lay(g,0,e*Bb*.62);x3.lay(g,e*A*.72,0)}g.restore()}
  }
  if(v==1){ // two dark hexagons with pendants on white, crowds of red flower heads, lattice corners
   box(g,0,0,w,h,p.g);const D=o.L*1.46,a=o.L*.52,b=min(B*.72,o.L*.52),H0=hexa(a,b,a*.36),HH=up?turn90(H0):H0,len=D*1.5;
   const O0=mir([[0,-B-9],[D*.94,-B-9],...Array.from({length:10},(_,i)=>[[D*.94+(i+1)*D*.06,-B+i*B*.1],[D*.94+(i+1)*D*.06,-B+(i+1)*B*.1]]).flat()].map(([x,y])=>[x,min(0,y)])),O=up?turn90(O0):O0,at=i=>r.at(i*D,0);yield;
   const S1=[F('f11',1.35,'b','a','i'),F('f11',1.35,'t2','b','i'),F('f9',1.35,'b','t2','a'),F('f9',1.35,'t2','a','b')],S2=[F('bird',1.45,'c','b','a'),F('bird',1.45,'s','b','a'),F('goat',1.2,'t2','a','b'),boteh(10,1.2,p,p.c,p.i,p.b),boteh(10,1.2,p,p.b,p.i,p.a)],S3=[F('sprig',1.2,'b','a','i'),F('sprig',1.2,'c','a','i'),F('f7',1.2,'b','i','a')],S4=[F('x5',1.15,'t2','a','i'),F('x3',1.2,'b','a'),F('x3',1.2,'c','i')];
   put(g,sow(w,h,m=>{cut(m,O,X,Y,8,1);for(const i of[-1,0,1]){const[x,y]=at(i);cut(m,HH,x,y,8);for(const e of[-1,1]){const[x,y]=r.at(i*D+e*(a+13),0);cut(m,oct(17,15,5),x,y,2)}}},[{of:S2,n:500,flip:1,like:70,far:34},{of:S1,n:1600,gap:1.4,like:20},{of:S3,n:1400,gap:1.2},{of:S4,n:3000,gap:.8}],5));yield;
   // corners: white lattice on dark blue
   g.save();g.beginPath();g.rect(0,0,w,h);{const q=[...O];g.save();g.translate(X,Y);q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.restore()}g.clip('evenodd');box(g,0,0,w,h,p.d);const s0=26;for(let i=-40;i<60;i++){line(g,[[X+i*s0-400,Y-400],[X+i*s0+400,Y+400]],2.2,p.i,'butt');line(g,[[X+i*s0+400,Y-400],[X+i*s0-400,Y+400]],2.2,p.i,'butt')}const fc=[F('x5',1.35,'b','a','i'),F('x5',1.35,'a','b','i'),F('x5',1.35,'c','i','b')];for(const[i,j,x,y]of grid(X+s0/2,Y,w,h,s0/2,s0/2))if((i+j)%2==0)fc[((i+j*2)%3+3)%3].lay(g,x,y);g.restore();
   g.save();g.translate(X,Y);for(const[W,c]of[[15,k],[13,p.b],[9.4,p.i],[5.6,p.c],[2,k]])bands(g,O,[[W,c]]);g.restore();yield;
   const med=i=>g=>{const z=i?1.0:.94;for(const e of[-1,1]){g.save();g.translate(e*(a+14)*z,0);box(g,-15,-3.4,30,6.8,k);ds(g,14,13,4,[[-1.4,k],[0,p.d],[3,p.a],[5,k],[6,p.b]]);g.restore()}nest(g,a*z,b*z,[[-6,k],[-4.6,p.a],[-1.4,k],[0,p.d]],(A,Z)=>hexa(A,Z,A*.36));bands(g,hexa(a*z*.84,b*z*.84,a*z*.3),[[1.6,p.c]]);
     const S=min(a,b)*z;for(const[W,c]of[[12,k],[9,p.b],[2.4,p.i]]){line(g,[[-S*.46,0],[S*.46,0]],W,c,'butt');line(g,[[0,-S*.46],[0,S*.46]],W,c,'butt');for(const s of[-1,1]){line(g,[[s*S*.34,-S*.2],[s*S*.34,S*.2]],W*.75,c,'butt');line(g,[[-S*.2,s*S*.34],[S*.2,s*S*.34]],W*.75,c,'butt')}}F('f13',S/32,'c','a','i').lay(g,0,0);
     const A=a*z,Z=b*z;if(!up){const l=strew(2*A,2*Z,m=>{cut(m,hexa(A,Z,A*.36),A,Z,14,1);m.save();m.translate(A,Z);m.globalCompositeOperation='destination-out';m.fillRect(-S*.52,-S*.52,S*1.04,S*1.04);m.fillRect(-15,-Z,30,2*Z);m.fillRect(-A,-15,2*A,30);for(const s of[-1,1])for(const e of[-1,1])m.fillRect(s*A*.4-13,e*Z*.52-11,26,22);m.restore()},[{of:[F('f7',1.25,'b','i','a'),F('f7',1.25,'i','b','a')],n:500,gap:1},{of:[F('x5',1.25,'a','b','i'),F('x3',1.25,'c','i'),F('x3',1.25,'b','a')],n:1500,gap:.8}],4);g.save();g.translate(-A,-Z);put(g,l);g.restore()}};
   const sp=F('sprig3',1.7,'b','i','a'),bd=[F('bird',1.2,'i','b','a'),F('bird',1.2,'a','b','i')],x5=F('x5',1.25,'a','b','i'),f7=F('f7',1.25,'i','b','a');
   for(const i of[-1,0,1]){const[x,y]=at(i);turn(x,y,med(i));const A=up?b:a,Z=up?a:b,z=i?1:.94;g.save();g.translate(x,y);sp.lay(g,0,-Z*z*.68);sp.lay(g,0,Z*z*.68,1,-1);for(const s of[-1,1]){g.save();g.translate(s*A*z*.66,0);g.rotate(s*PI/2);sp.lay(g,0,0);g.restore();for(const e of[-1,1]){bd[e>0?1:0].lay(g,s*A*z*.4,e*Z*z*.52,-s,1);x5.lay(g,s*A*z*.24,e*Z*z*.24)}}g.restore();yield}
  }
  if(v==2){ // two rows of serrated lozenges, chequered inside, on camel
   abrash(g,0,0,w,h,p.g,up,.022,5);const D=o.L*.78,s=B*.5,a=D*.485,b=B*.455,sh=saw(a,b,7,3.4),M=up?turn90(sh):sh,T0=ceil(r.L/2/D)+1,pts=[];for(let i=-T0;i<=T0;i++)for(const e of[-1,1]){const t=(i+.5)*D;if(!o.whole||abs(t)+a<o.whole)pts.push([i,e,...r.at(t,e*s)])}yield;
   const S1=[F('sprig3',1.3,'b','d','a'),F('sprig3',1.3,'d','i','b'),F('f13',1.3,'d','a','i'),F('f13',1.3,'b','i','d'),F('f11',1.3,'i','b','d')],S2=[F('f7',1.25,'b','i','d'),F('f7',1.25,'d','a','i'),F('sprig',1.2,'i','b','d'),F('f7',1.25,'s','i','b')],S3=[F('x5',1.2,'d','i','b'),F('x3',1.2,'b','i'),F('x3',1.2,'i','d'),F('x3',1.2,'s','i')];
   put(g,sow(w,h,m=>{m.fillRect(0,0,w,h);for(const[,,x,y]of pts)cut(m,M,x,y,4)},[{of:S1,n:900,like:40},{of:S2,n:1200},{of:S3,n:2600,gap:.8}],6));yield;
   const C=[[p.b,p.i,p.d,p.a],[p.d,p.a,p.b,p.c],[p.s,p.b,p.i,p.t2],[p.t2,p.a,p.d,p.i]];
   const loz=C.map((c,m)=>cell(a*2+12,b*2+12,g=>{bands(g,sh,[[3.4,k]]);area(g,sh,c[0]);const I=stp(a*.86,b*.86,9);bands(g,I,[[1.8,k]]);const n=5,u=a*.84/n,z=b*.84/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=(i-j)*u,y=(i+j-n+1)*z;const q=max(abs(i-2),abs(j-2)),f=q==0?p.i:q==1?((i+j)%2?c[1]:c[3]):((i+j)%2?c[2]:c[(i==j||i+j==4)?1:0]);g.save();g.translate(x,y);const O=stp(u*.98,z*.98,4);bands(g,O,[[1.6,k]]);area(g,O,f);dia(g,u*.3,z*.3);g.fillStyle=f==p.i?p.b:f==p.d?p.a:f==p.b?p.i:p.d;g.fill();g.restore()}}));yield;
   for(const[i,e,x,y]of pts){turn(x,y,g=>loz[(((i*(e>0?1:-1)+(e>0?1:2))%4)+4)%4].lay(g,0,0))}
  }
  if(v==3){ // great botehs on warm terracotta
   abrash(g,0,0,w,h,p.g,up,.03,9);const C=[['d','a','i'],['i','b','d'],['s','i','b'],['a','d','i']],s=up?25:32,pal=[p.k,p.d,p.i,p.s,p.a,p.b,p.c,p.t2];
   const big=C.map(([A,Bb,Cc],n)=>knot(1.72*s,2.3*s,1.35,pal,b=>{const f=(z,dy,c,q)=>{b.save();b.translate(0,dy);drop(b,z);if(q){b.strokeStyle=p.k;b.lineWidth=q;b.stroke()}b.fillStyle=p[c]||c;b.fill();b.restore()};f(s*.95,0,A,3);f(s*.78,s*.06,p.k);f(s*.73,s*.06,Bb);f(s*.6,s*.12,p.k);f(s*.55,s*.12,A);const y=s*.42;for(let i=0;i<8;i++){const t=i*TAU/8;dot(b,cos(t)*s*.2,y+sin(t)*s*.2,s*.085,p[Bb])}dot(b,0,y,s*.12,p.k);dot(b,0,y,s*.085,p[Cc]);line(b,[[0,s*.12],[-s*.06,-s*.1]],1.6,p[Bb],'butt');for(let i=0;i<4;i++){const t=i*TAU/4;dot(b,-s*.06+cos(t)*s*.08,-s*.12+sin(t)*s*.08,s*.05,p[Cc])}}));yield;
   const sx=up?48:62,sy=(2*B)/round(2*B/66),n=round(B/sy);for(let j=-n-1;j<=n+1;j++)for(let i=-ceil(max(w,h)/sx)-1;i<=ceil(max(w,h)/sx)+1;i++){const f=((j%2)+2)%2,x=up?X+i*sx+(f?sx/2:0):X+(i+.5)*sx+(f?sx/2:0),y=up?Y+j*66:Y+(j+(round(2*B/sy)%2?0:.5))*sy;big[(((i+j*2+(f?1:0))%4)+4)%4].lay(g,x,y,f?-1:1)}if(up)for(let j=-12;j<=12;j++)if(abs(j)>n+1)for(let i=-6;i<=6;i++){const f=((j%2)+2)%2;big[(((i+j*2+(f?1:0))%4)+4)%4].lay(g,X+i*sx+(f?sx/2:0),Y+j*66,f?-1:1)}
   const e1=[F('x5',1.4,'i','b','a'),F('x5',1.4,'d','a','i')];for(let j=-14;j<=14;j++)for(let i=-ceil(max(w,h)/sx)-1;i<=ceil(max(w,h)/sx)+1;i++){const f=((j%2)+2)%2,y=up?Y+j*66:Y+(j+(round(2*B/sy)%2?0:.5))*sy;e1[(i+j)&1].lay(g,(up?X+(i+.5)*sx:X+(i+1)*sx)+(f?sx/2:0),y+(f?4:2))}
  }
  yield;rails(g,r,edge,p);yield}};
/* white uprights and dark cross stems with buds, on blue */
TILE.stem=(p,w,[G,A,B])=>[w*2.1,(g,P)=>{box(g,-P/2,0,P+1,w,G);const z=P/3;[p.c,p.b,p.s].forEach((c,i)=>{const x=-P/2+(i+.5)*z;box(g,x-z*.5-.9,0,1.8,w,A);line(g,[[x,w*.1],[x,w*.9]],2.2,T(B,.08),'butt');for(const y of[.3,.7]){line(g,[[x-z*.3,w*y],[x+z*.3,w*y]],2.2,T(B,.08),'butt');for(const s of[-1,1]){g.save();g.translate(x+s*z*.27,w*y);dia(g,z*.17,w*.11);ink(g,c,p.k,1);g.restore()}}g.save();g.translate(x,w/2);dia(g,z*.2,w*.13);ink(g,p.a,p.k,1);g.restore()})}];
/* two stems that cross, a red flower, then a blue one */
TILE.double=(p,w,[G,S])=>{const f=[fig('f11',w/19,p,p.b,p.a,p.i),fig('f11',w/19,p,p.d,p.i,p.b)];return[w*3.4,(g,P)=>{box(g,-P/2,0,P+1,w,G);for(const s of[-1,1]){const q=[];for(let i=-3;i<=3;i++){const e=(i%2?1:-1)*s;q.push([i*P/4-P*.05,w/2+e*w*.32],[i*P/4+P*.05,w/2+e*w*.32])}line(g,q,3,p.k,'butt');line(g,q,1.6,S,'butt')}for(let i=-2;i<=2;i++){f[(i+2)%2].lay(g,i*P/4,w/2);const x=(i+.5)*P/4;for(const e of[-1,1]){g.save();g.translate(x,w/2+e*w*.36);dia(g,w*.09,w*.09);ink(g,i%2?p.b:p.c,p.k,1);g.restore()}}}]};

/* ================================================================ Neyriz */
designs['neyriz']={fa:'نی‌ریز',en:'Neyriz',from:'Neyriz',type:'neyriz',like:['https://www.brianmacdonaldantiquerugs.co.uk/stock.asp?t=category&c=Antique+AFSHAR+Tribal+Rugs','https://www.brianmacdonaldantiquerugs.co.uk/stock.asp?t=category&c=Antique+AFSHAR+Tribal+Rugs','https://paykareh.scu.ac.ir/article_18449_32535578dd55e867e5d193090c8a0c1f.pdf','https://www.rugaddiction.co.uk/medium-rugs/antique-neyriz-rug-202m-x-154m'],tone:['yellow','navy','ivory','ivory'],
 dyes:[
  {k:'#1A1416',f:'#57400F',g:'#E3CB87',t:'#EAD596',u:'#D4BA72',d:'#1E2A4C',a:'#C2963F',b:'#A12C2F',c:'#46678F',s:'#5E7350',t2:'#5B3B29',i:'#EBE1CB'},
  {k:'#11131F',f:'#1A2542',g:'#222F52',t:'#2D3B62',u:'#1A2440',d:'#1A2440',a:'#C2963F',b:'#A12C2F',c:'#7E9FBC',s:'#5E7350',t2:'#5B3B29',i:'#E9DDC3'},
  {k:'#1A1214',f:'#262648',g:'#E9DDC3',t:'#F1E8D3',u:'#D8CAA8',d:'#2A2A4E',a:'#C2963F',b:'#A3222B',c:'#46658E',s:'#3F5A42',t2:'#B0573A',i:'#E9DDC3'},
  {k:'#1A1416',f:'#1C2746',g:'#EBE1CB',t:'#F3EBDA',u:'#D9CDB2',d:'#222F52',a:'#C2963F',b:'#A12C2F',c:'#47688F',s:'#5E7350',t2:'#5B3B29',i:'#F3EBDA'}],
 draw:function*(g,w,h,p,o){const v=o.v,ph=h>w,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),k=p.k,ln=[1.4,'line',[k]];
  if(v==0||v==3){ // the tree and its birds
   const vf=[F('f9',1.5,'b','a','i'),F('f9',1.5,'a','b','i'),F('f9',1.5,'b','i','a')];
   const edge=v?[[2.4,'line',[p.b]],ln,[6,'zig',[p.a,p.d]],ln,[32,'vine',[p.d,p.a,[F('f9',1.42,'b','i','a'),F('f9',1.42,'i','b','a'),F('f9',1.42,'a','b','i')]]],ln,[6,'zig',[p.b,p.i]],ln]:[[3,'line',[p.b]],ln,[33,'vine',[p.d,p.s,vf]],ln,[5,'slant',[p.i,p.b,p.i,p.c]],ln],bw=edge.reduce((a,b)=>a+b[0],0),N=ph?w/2-bw*.6:v?172:196,P=2*(N+bw),C=ph?o.cx:o.cx+o.e*o.L*1.46;
   abrash(g,0,0,w,h,p.g,ph,.012,v+2);yield;const base=ph?h*.97:h+6,top=bw+16,H=base-top;const S=ph?.72:1;
   const paint=function*(X){const Q=[],stop=[];const ln2=(q,W,c)=>{line(g,q.map(([x,y])=>[X+x,y]),W+2.4,k,'butt');line(g,q.map(([x,y])=>[X+x,y]),W,c,'butt')};
     const FL=v?[F('f13',1.55*S,'b','a','i'),F('f13',1.55*S,'d','a','i'),F('f13',1.55*S,'a','b','i'),F('f13',1.55*S,'b','i','d')]:[F('f11',1.7*S,'b','a','i'),F('f11',1.7*S,'d','a','i'),F('f11',1.7*S,'b','i','a'),F('f11',1.7*S,'i','b','a')],SM=[F('f7',1.4*S,'b','a','i'),F('f7',1.4*S,'c','i','b'),F('f7',1.4*S,'a','b','i')],BD=[F('bird',2.1*S,'b','a','a'),F('bird',2.1*S,'d','a','a'),F('long',1.75*S,'b','a','i'),F('bird',2.1*S,'s','a','b'),F('bird',2.1*S,'c','b','a')];
     const flowers=[],birds=[];const lv=v?5:4;
     for(let j=0;j<lv;j++){const y=base-H*(v?.2+j*.165:.16+j*.2),R=v?N*[.8,.74,.62,.46,.26][j]:N*[.84,.88,.72,.4][j],up=v?H*.085:H*.1;for(const s of[-1,1]){const jit=v?0:s*(j%2?5:-4);if(v){ // level, then bent upwards
          ln2([[0,y],[s*R,y],[s*R,y-up]],3.4*S,p.t2);flowers.push([s*R,y-up-8*S,(j+(s>0?1:0))%4,1]);const m=R*.52;if(j<4){ln2([[s*m,y],[s*m,y-up*.8]],2.4*S,p.t2);flowers.push([s*m,y-up*.8-5*S,(j*2+(s>0?1:0))%3,0]);birds.push([s*(R*.76),y-(9*2.1/2+2)*S,-s,(j*2+(s>0?1:0))%5])}
          for(let x=14;x<R-6;x+=9){if(abs(x-m)<5)continue;for(const e of[-1,1])ln2([[s*x,y+e*1.6],[s*(x+4),y+e*6.4*S]],1.5,(x/9|0)%2?p.s:T(p.s,.08))}}
        else{const n=5,rise=H*[.11,.1,.1,.08][j],q=[[0,y+10]],Yi=x=>y+10-rise*ceil(min(1,x/R)*n-.5)/n;for(let i=0;i<=n;i++){const x=R*(i+.5)/n;if(x<R){q.push([s*x,Yi(x-1)]);q.push([s*x,Yi(x+1)])}else q.push([s*R,Yi(R)])}
          for(let x=15;x<R-9;x+=8.4)for(const e of[-1,1]){const y1=Yi(x);ln2([[s*x,y1+e*2.4],[s*(x+2),y1+e*5.4*S],[s*(x+5.4),y1+e*8.6*S]],2.5*S,((x/8.4|0)+(e>0))%2?p.s:T(p.s,.1))}
          ln2(q,(4.6-j*.6)*S,p.t2);const tip=[s*R,Yi(R)];ln2([tip,[tip[0],tip[1]-12*S]],2.8*S,p.t2);flowers.push([tip[0],tip[1]-20*S,(j*2+(s>0?1:0))%4,1]);
          const fr=j<3?[.36,.8]:[.55];fr.forEach((t,i)=>{const x=R*t,y1=Yi(x);ln2([[s*x,y1],[s*x,y1-13*S]],2.2*S,p.t2);flowers.push([s*x,y1-18*S,(j+i+(s>0?1:0))%3,0])});if(j<3){const x=R*.58;birds.push([s*x,Yi(x)-(9*2.1/2+3)*S,(j+(s>0?1:0))%2?1:-1,(j*2+(s>0?0:3))%5])}}}}
     // the trunk in its three pieces
     const tw=(v?8:11)*S;for(let i=0;i<3;i++){const y1=base-H*i/3*.98,y0=base-H*(i+1)/3*.98,W=tw*(1-i*.2);box(g,X-W/2-1.4,y0,W+2.8,y1-y0,k);box(g,X-W/2,y0+1,W,y1-y0-2,[p.t2,p.b,p.t2][v?i:0]);for(let y=y1-7;y>y0+4;y-=8){line(g,[[X-W/2,y],[X,y-4],[X+W/2,y]],1.5,[p.a,p.i,p.a][i],'butt')}box(g,X-W/2-3.4,y0-2,W+6.8,5,k);box(g,X-W/2-2.2,y0-.8,W+4.4,2.6,p.a)}
     const cap=[X,base-H*.98-12*S];FL[0].lay(g,...cap);
     // the tree grows from a small stepped hill
     g.save();g.translate(X,h-bw*.0);ds(g,(v?40:48)*S,(v?25:30)*S,5,[[-1.4,k],[0,p.a],[3,k],[4.2,p.s],[12,T(p.s,-.07)]]);for(const s of[-1,1]){const f=SM[s>0?0:1];f.lay(g,s*17*S,-7*S)}g.restore();
     for(const[x,y,c,b]of flowers)(b?FL:SM)[c%(b?4:3)].lay(g,X+x,y);for(const[x,y,s,c]of birds)BD[c].lay(g,X+x,y,s);yield;
     // what is left: v3 has animals beside the tree, v0 keeps its ground open
     const mask=m=>{m.fillRect(X-N+4,bw+4,2*N-8,h-bw-8);m.globalCompositeOperation='destination-out';m.fillRect(-9,h-3,w+18,99);m.fillRect(X-12,0,24,h);m.fillRect(X-52*S,h-34*S,104*S,34*S+9);m.lineCap='butt';for(const[x,y,c,b]of flowers)m.fillRect(X+x-(b?13:7)*S,y-(b?13:7)*S,(b?26:14)*S,(b?26:14)*S);for(const[x,y]of birds)m.fillRect(X+x-15*S,y-13*S,30*S,26*S);for(let j=0;j<lv;j++){const y=base-H*(v?.2+j*.165:.16+j*.2),R=v?N*[.8,.74,.62,.46,.26][j]:N*[.84,.88,.72,.4][j];if(v)m.fillRect(X-R-2,y-9,2*R+4,18);else for(const s of[-1,1])for(let i=0;i<6;i++){const x=s*R*(i+.5)/6;m.fillRect(X+x-R/12-2,y+10-H*.1*(i+1)/6-14,R/6+4,34)}}};
     const an=[F('goat',1.75*S,'t2','a','a'),F('goat',1.75*S,'b','a','a'),F('goat',1.75*S,'d','i','a'),F('dog',1.6*S,'a','b','b')],sm=[F('hen',1.35*S,'b','a','a'),F('hen',1.35*S,'c','i','a'),F('sprig3',1.3*S,'b','a','i'),F('sprig3',1.3*S,'d','a','i'),F('f9',1.2*S,'c','i','b')],ti=[F('x5',1.2,'b','a','i'),F('x5',1.2,'d','i','a'),F('x3',1.25,'s','a'),F('x3',1.25,'a','b')];
     put(g,strew(w,h,mask,v?[{of:an,n:500,flip:1,like:60,gap:2},{of:sm,n:900,flip:1,gap:2,like:30},{of:ti,n:1500,gap:2.4}]:[{of:[F('f5',1.3,'b','a','i'),F('x5',1.3,'c','i','b'),F('x5',1.3,'b','a','i')],n:500,far:30,gap:5}],v+5));frame(g,X-P/2,0,X+P/2,h+90,edge,p,h);yield};
   for(let i=-2;i<=2;i++){const X=C+i*P;if(X+P/2<0||X-P/2>w)continue;yield*paint(X)}return}
  const r=rug(w,h,o,v==1),{X,Y,up}=r;
  if(v==1){ // level rows of upright botehs on indigo, brocaded panels at both ends
   const D=9;abrash(g,0,0,w,h,p.g,1,.045,3);const s=15.5,C=[['b','i','a'],['i','b','d'],['a','b','i'],['s','a','b'],['c','d','i']],bt=C.map(([A,Bb,Cc])=>boteh(s,1.25,p,p[A],p[Bb],p[Cc],p[Cc])),sx=33,sy=37;yield;
   const pn=[[4,'line',[p.b]],ln,[6,'zig',[p.a,p.b]],ln,[17,'figs',[p.b,[F('cross',1.3,'i','a','d'),F('f9',1.3,'a','d','i'),F('cross',1.3,'c','i','b'),F('f9',1.3,'i','d','a')],7]],ln,[6,'slant',[p.i,p.d,p.a,p.d]],ln,[11,'dots',[p.d,p.i,p.b]],ln,[6,'zig',[p.b,p.i]],ln],R={...r,up:0,X:o.cx,Y:h/2,S:h/2,L:2*max(o.cx,w-o.cx)+60,z:1},H=thick(pn,R),n=floor((h-2*H)/sy),y0=h/2-(n-1)/2*sy;
   for(let j=0;j<n;j++){for(let i=-ceil(w/sx)-1;i<=ceil(w/sx)+1;i++)bt[(((i+j*2)%5)+5)%5].lay(g,o.cx+i*sx+4,y0+j*sy)}const x3=[F('x3',1.35,'a','b'),F('x3',1.35,'i','b')];for(let j=0;j<=n;j++)for(let i=-ceil(w/sx)-1;i<=ceil(w/sx)+1;i++)x3[(i+j)&1].lay(g,o.cx+(i+.5)*sx+3,y0+(j-.5)*sy);yield;rails(g,R,pn,p);yield;return}
  if(v==2){ // the jungle: a red diamond, chains and triangles on its axis, birds and a goat with two heads
   const edge=[[2.4,'line',[p.b]],ln,[6,'zig',[p.i,p.b]],ln,[30,'figs',[p.d,[F('f13',1.75,'b','i','a'),F('hook',1.7,'i','b','a'),F('f13',1.75,'s','i','b'),F('hook',1.7,'a','i','b')],8]],ln,[5,'bar',[p.i,p.b]],ln],B=r.S-thick(edge,r),sow=sower(r,B,o);
   box(g,0,0,w,h,p.g);const D=up?0:o.e*o.L*1.46,a=up?o.L*.8:80,b=min(B*.74,78),q=[],place=(t,s)=>r.at(D+t,s);const M=up?turn90(stp(a,b,9)):stp(a,b,9);yield;
   const chain=[],tri=[];for(const e of[-1,1]){for(let i=0;i<3;i++)chain.push(place(e*(a+16+i*26),0));tri.push([...place(e*(a+190),0),e])}
   const TR=[];{const n=9,A=104,Z=B;for(let i=0;i<n;i++){TR.push([i*A/n,-(i)*Z/n],[i*A/n,-(i+1)*Z/n])}}const Tq=[[0,0],...TR.slice(1),[104,-B-4],[1300,-B-4],[1300,B+4],[104,B+4],...TR.slice(1).reverse().map(([x,y])=>[x,-y])];
   const T2=(g,x,y,e,m)=>{g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);g.scale(e,1);m(g);g.restore()};
   const goat=F('goat2',up?1.5:2.1,'b','i','a'),goatAt=up?[X,Y-a-120]:[X+D+o.e*52,Y-B+36];
   const BD=[F('hen',1.75,'b','a','a'),F('hen',1.75,'d','i','b'),F('long',1.6,'t2','a','b'),F('long',1.6,'d','a','b'),F('hen',1.75,'s','a','b'),F('bird',1.8,'s','a','b'),F('peacock',1.5,'t2','a','d')],TRs=[F('shrub',1.5,'b','a','i'),F('shrub',1.5,'d','b','a'),F('sprig3',1.5,'b','a','i')],sm=[F('hen',1.25,'t2','a','b'),F('hen',1.25,'d','a','b'),F('f7',1.25,'b','a','i'),F('bird',1.25,'b','i','a')],ti=[F('x5',1.2,'b','a','i'),F('x3',1.25,'d','i'),F('x3',1.25,'s','a')];
   put(g,sow(w,h,m=>{m.fillRect(0,0,w,h);cut(m,M,...place(0,0),6);for(const[x,y]of chain)cut(m,stp(14,14,4),x,y,3);for(const[x,y,e]of tri)T2(m,x,y,e,m=>{m.globalCompositeOperation='destination-out';trace(m,Tq);m.fill()});m.globalCompositeOperation='destination-out';m.fillRect(goatAt[0]-goat.w/2-3,goatAt[1]-goat.h/2-3,goat.w+6,goat.h+6);for(const e of[-1,1]){const[x0,y0]=r.at(-999,e*B),[x1,y1]=r.at(999,e*(B-13));up?m.fillRect(min(x0,x1),0,13,h):m.fillRect(0,min(y0,y1),w,13)}},[{of:BD,n:900,flip:1,gap:2,like:60},{of:TRs,n:900,gap:2,like:44},{of:sm,n:1200,flip:1,gap:1.6,like:22},{of:ti,n:2400,gap:1.3}],27));yield;
   goat.lay(g,...goatAt);const tf=[F('f9',1.35,'i','d','a'),F('x5',1.5,'a','d','i')];
   for(const e of[-1,1])for(let t=-ceil(r.L/18);t<=ceil(r.L/18);t++){const[x,y]=r.at(t*9,e*(B-7));for(const s of[-1,1]){const l=up?[[x,y],[x+s*5,y-5]]:[[x,y],[x+5,y+s*5]];line(g,l,4,k,'butt');line(g,l,2.2,t%2?p.s:p.b,'butt')}}
   for(const[x,y,e]of tri)T2(g,x,y,e,g=>{bands(g,Tq,[[8,k],[5.6,p.i],[2.4,k]]);area(g,Tq,p.b);g.save();trace(g,Tq);g.clip();for(let i=0;i<r.L/24;i++)for(let j=-5;j<=5;j++)if(abs(j)*22<i*20-6)tf[(i+j)&1].lay(g,i*24+20,j*24);g.restore()});
   for(const[x,y]of chain)T2(g,x,y,1,g=>{ds(g,13,13,4,[[-1.4,k],[0,p.b],[4,k],[5,p.i]])});
   T2(g,...place(0,0),1,g=>{ds(g,a,b,9,[[-6,k],[-4.6,p.i],[-1.4,k],[0,p.b]]);latch(g,a*.56,b*.56,4,9,3,p.a,k);ds(g,a*.56,b*.56,6,[[-1.4,k],[0,p.i],[3.4,k],[4.6,p.d]]);ds(g,a*.26,b*.26,4,[[-1.4,k],[0,T('#C98078',0)],[7,p.b]]);ring(g,a,b,stp(a,b,9),stp(a*.56+10,b*.56+10,6),4,[{of:[F('hen',1.2,'i','a','a'),F('f7',1.2,'i','d','a')],n:500,flip:1,like:20},{of:[F('x5',1.2,'a','d','i'),F('x3',1.2,'i','d')],n:900,gap:.8}],4)});
   yield;rails(g,r,edge,p);yield}
 }};

/* ================================================================ the lions */
/* side view, walking to the left, about 200×150 at Z=1. c: body, mane, light, dark */
const lion=(Z,p,c,op={})=>knot((op.sword?236:op.w||238)*Z,(op.sword?166:154)*Z,op.u||1.75,[p.k,c.body,T(c.body,-.09),T(c.body,.07),c.mane,c.light,p.i,p.b,...(op.pal||[])],b=>{b.scale(Z,Z);b.translate(op.sword?12:4,op.sword?14:10);const S=[],K1=T(c.body,-.09);
 const limb=(q,w,f)=>S.push((e,k)=>{b.lineJoin='round';b.lineCap='butt';b.beginPath();q.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));b.strokeStyle=k||f;b.lineWidth=w+e*2;b.stroke()});
 const paw=(x,y,f)=>S.push((e,k)=>{b.beginPath();b.ellipse(x-4,y,11+e,5.4+e,0,0,TAU);b.fillStyle=k||f;b.fill()});
 S.push((e,k)=>{b.beginPath();b.moveTo(80,-16);b.bezierCurveTo(118,-22,108,-72,74,-66);b.bezierCurveTo(54,-62,56,-44,38,-52);b.strokeStyle=k||c.body;b.lineWidth=8+e*2;b.lineCap='round';b.stroke();b.beginPath();b.ellipse(32,-54,12+e,7+e,.35,0,TAU);b.fillStyle=k||c.mane;b.fill()});
 limb([[-22,12],[-20,34],[-22,56]],14,K1);paw(-23,57,K1);limb([[52,10],[58,34],[52,56]],14,K1);paw(51,57,K1);
 S.push((e,k)=>{b.beginPath();b.moveTo(-54,-34);b.bezierCurveTo(-20,-42,30,-34,62,-39);b.bezierCurveTo(92,-40,96,-6,86,14);b.bezierCurveTo(60,26,0,28,-44,26);b.bezierCurveTo(-74,20,-76,-26,-54,-34);b.closePath();b.fillStyle=k||c.body;b.fill();if(e){b.strokeStyle=k;b.lineWidth=2*e;b.stroke()}});
 op.sword?limb([[-52,14],[-82,24],[-90,2]],14,c.body):limb([[-50,12],[-50,36],[-52,56]],15,c.body);if(!op.sword)paw(-53,57,c.body);
 limb([[74,4],[82,32],[78,56]],17,c.body);paw(77,57,c.body);
 if(op.sword){S.push((e,k)=>{b.beginPath();b.moveTo(-90,-4);b.quadraticCurveTo(-92,-52,-112,-84);b.quadraticCurveTo(-84,-60,-82,-4);b.closePath();b.fillStyle=k||p.i;b.fill();if(e){b.strokeStyle=k;b.lineWidth=2*e;b.stroke()}b.beginPath();b.rect(-100-e,-6-e,28+2*e,5+2*e);b.fillStyle=k||c.mane;b.fill()});paw(-86,2,c.body)}
 const hx=-58,hy=-30;S.push((e,k)=>{b.beginPath();b.arc(hx,hy,40+e,0,TAU);b.fillStyle=k||c.mane;b.fill()});
 for(const f of S)f(2.4,p.k);for(const f of S)f(0);
 // mane, face
 for(let i=0;i<26;i++){const t=i*TAU/26;line(b,[[hx+cos(t)*23,hy+sin(t)*23],[hx+cos(t)*38,hy+sin(t)*38]],2.6,i%2?p.k:c.light,'butt')}
 const fw=op.human?22:23,fh=op.human?26:24;for(const s of[-1,1]){b.beginPath();b.arc(hx+s*19,hy-21,8.4,0,TAU);b.fillStyle=p.k;b.fill();dot(b,hx+s*19,hy-21,5.6,c.body)}
 b.beginPath();b.ellipse(hx,hy,fw+2.4,fh+2.4,0,0,TAU);b.fillStyle=p.k;b.fill();b.beginPath();b.ellipse(hx,hy,fw,fh,0,0,TAU);b.fillStyle=op.human?c.light:T(c.body,.07);b.fill();
 for(const s of[-1,1]){b.beginPath();b.ellipse(hx+s*9.6,hy-5,6,4.4,0,0,TAU);b.fillStyle=p.k;b.fill();b.beginPath();b.ellipse(hx+s*9.6,hy-5,4.6,3,0,0,TAU);b.fillStyle=p.i;b.fill();b.fillStyle=p.k;b.fillRect(hx+s*9.6-1.8,hy-8,3.6,5.4)}
 if(op.human){for(const s of[-1,1])line(b,[[hx+s*1.6,hy-11],[hx+s*9,hy-14],[hx+s*17,hy-10]],2.6,p.k,'butt');line(b,[[hx-1,hy-9],[hx-2.4,hy+6],[hx+3,hy+6]],2.2,p.k,'butt');b.fillStyle=p.b;b.fillRect(hx-6,hy+12,12,3.4);for(const s of[-1,1]){b.fillStyle=c.body;b.fillRect(hx+s*13-2.4,hy+4,4.8,4)}}
 else{line(b,[[hx-3,hy-6],[hx-3,hy+5]],1.8,p.k,'butt');line(b,[[hx+3,hy-6],[hx+3,hy+5]],1.8,p.k,'butt');b.fillStyle=p.k;b.fillRect(hx-6,hy+4,12,5);b.fillRect(hx-11,hy+12,22,7);b.fillStyle=p.i;for(let i=-1;i<=1;i++)b.fillRect(hx+i*6-1.6,hy+12.6,3.2,2.6);for(const s of[-1,1])for(const e of[-2,2])line(b,[[hx+s*13,hy+8+e],[hx+s*21,hy+6+e*2.4]],1.6,p.k,'butt')}
 // rows of small marks along the body
 for(let j=0;j<3;j++)for(let i=0;i<8;i++){const x=-6+i*11+(j%2?5:0),y=-24+j*13;if(x>78)continue;b.fillStyle=j%2?p.k:c.mane;b.fillRect(x,y,5.4,3)}
 for(const x of[-53,-23,51,77])if(!(op.sword&&x==-53))for(let i=0;i<3;i++)b.fillRect(x-13+i*4,58,1.8,3.4,b.fillStyle=p.k)});
designs['lion-gabbeh']={fa:'گبهٔ شیری',en:'Lion gabbeh',from:'Fars',type:'lion-gabbeh',like:['https://www.bbolour.com/all-tribal-and-village-rugs/qashqai-gabbeh-with-iconic-persian-lions','https://rajshomar.birjand.ac.ir/article_1781_f54f5fe97b4881dca328067eeacb9281.pdf','https://galerieshabab.com/rugs/antique-persian-gabbeh-pictorial-rug-25257',null],tone:['red','blue','red','ivory'],
 dyes:[
  {k:'#1C1010',f:'#5E1A16',g:'#8E2822',t:'#9E342C',u:'#741E1A',d:'#22335C',a:'#D0A045',b:'#A8342B',c:'#4E6E98',s:'#5E6E48',t2:'#4C3427',i:'#E9DEC5'},
  {k:'#14121C',f:'#182646',g:'#22335C',t:'#2D406E',u:'#1A284A',d:'#22335C',a:'#C9793A',b:'#A8342B',c:'#53719E',s:'#5E6E48',t2:'#4C3427',i:'#E9DEC5'},
  {k:'#221412',f:'#6E241C',g:'#A8342B',t:'#B8443A',u:'#8C2821',d:'#22335C',a:'#DCA35C',b:'#A8342B',c:'#4E6E98',s:'#5E6E48',t2:'#4C3427',i:'#E9DEC5'},
  {k:'#2A1A14',f:'#4C3427',g:'#E3D6BA',t:'#ECE1C9',u:'#D0C09E',d:'#22335C',a:'#C9793A',b:'#A8342B',c:'#4E6E98',s:'#6E7650',t2:'#4C3427',i:'#E9DEC5'}],
 draw:function*(g,w,h,p,o){const v=o.v,r=rug(w,h,o,v==0||v==3),{X,Y,up}=r,F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),k=p.k,ln=[1.6,'line',[k]];
  const edge=[[[4,'line',[p.d]],ln,[13,'zig',[p.i,p.d,p.b]],ln,[5,'bar',[p.a,p.d]],ln],
   [[9,'line',[p.b]],ln,[15,'figs',[T(p.d,-.05),[F('x5',1.7,'b','i','a'),F('x3',1.7,'a','b')],26]],ln,[3,'line',[p.b]],ln],
   [[4,'line',[p.t2]],ln,[33,'brack',[p.i,p.b,p.d,[F('f13',1.85,'b','i','d'),F('f13',1.85,'d','i','b')]]],ln,[6,'zig',[p.t2,p.a]],ln],
   [[4,'line',[p.t2]],ln,[17,'figs',[p.t2,[F('f9',1.45,'i','b','a'),F('f9',1.45,'a','t2','i')],9]],ln,[6,'bar',[p.b,p.i,p.d,p.i]],ln]][v],B=r.S-thick(edge,r),sow=sower(r,B,o);
  abrash(g,0,0,w,h,p.g,1,[.03,.055,.03,.022][v],v*7+3);yield;const e=o.e,C=up||v==1&&near(o)||v==3&&o.whole?X:X+e*o.L*1.52,L=[];
  if(v==0){const q=lion(up?.66:.74,p,{body:p.a,mane:p.t2,light:'#C9793A'},{sword:1,u:1.6,pal:[p.t2]});yield;const P=up?w*1.1:182,y0=r.m-B*.5+2;if(up)for(let i=-3;i<=3;i++)L.push([q,X,Y+(i+.5)*140,i%2?-1:1]);else for(let i=-ceil(w/P)-1;i<=ceil(w/P)+1;i++)for(const s of[-1,1])L.push([q,C+i*P,r.m+s*B*.5+1,(i+(s>0?1:0))%2?-1:1])}
  if(v==1){const q=lion(up?2*B/216:1.12,p,{body:p.a,mane:T('#C9793A',-.17),light:T(p.a,.1)},{u:1.9});yield;const P=up?300:246;if(up)for(const s of[-1,1])L.push([q,X,Y+s*o.L*1.75,s]);else L.push([q,C+(near(o)?-4:e*24),Y+4,1])}
  if(v==2){const q=lion(up?2*B/216:1.04,p,{body:p.a,mane:T('#C9793A',-.13),light:'#EBC98E'},{human:1,w:236,u:up?1.4:1.85});yield;const P=up?300:246;if(up)for(const s of[-1,1])L.push([q,X,Y+s*o.L*1.75,1]);else L.push([q,C+e*22,Y+14,1])}
  if(v==3){const cs=[[p.a,p.t2,'#DCA35C'],[p.t2,'#C9793A','#8A6244'],[p.b,p.t2,'#D0A045']],q=cs.map(([a,b,c])=>lion(.46,p,{body:a,mane:b,light:c},{u:1.35,pal:[p.t2]}));yield;const px=up?104:118,py=(2*B)/round(2*B/84);const n=ceil(max(w,h)/82)+1;for(let j=-n;j<=n;j++)for(let i=-ceil(w/px)-1;i<=ceil(w/px)+1;i++){const y=up?Y+j*84:r.m+(j+(round(2*B/py)%2?0:.5))*py;const x=(up?X:C)+i*px+(j%2&&!up?px/2:0);if((!up||!i)&&!(o.whole&&abs(x-X)+52>o.whole))L.push([q[(((i+j)%3)+3)%3],x,y,j%2?-1:1])}} // in a whole carpet only whole lions
  put(g,L);yield;
  const no=m=>{m.fillRect(0,0,w,h);m.globalCompositeOperation='destination-out';for(const[e,x,y]of L)m.fillRect(x-e.w/2+3,y-e.h/2+3,e.w-6,e.h-6)};
  const fl=[[],[]];
  if(v==0)put(g,sow(w,h,no,[{of:[F('f13',1.4,'i','d','a'),F('f13',1.4,'d','a','i'),F('cross',1.4,'a','d','i')],n:400,like:50,gap:3},{of:[F('x5',1.5,'i','d','a'),F('x5',1.5,'a','d','i'),F('sprig',1.4,'i','a','d')],n:700,gap:3.4,like:24}],5));
  if(v==1){const low=[F('goat',1.7,'b','i','a'),F('dog',1.7,'b','a','i')];const l=[];for(const[,x,y]of L){if(up){l.push([low[0],x+34,y+76,1],[low[1],x-36,y+76,-1])}else l.push([low[0],x-e*0+22,Y+B-0>h?h-13:h-16,1],[low[1],x+54+18,Y-74,-1])}put(g,l);put(g,sow(w,h,m=>{no(m);for(const[e,x,y]of l)m.fillRect(x-20,y-16,40,32)},[{of:[F('x3',1.7,'c','i')],n:200,far:58,gap:9}],4))}
  if(v==2){const bl=[['i','d','a'],['d','i','a'],['a','d','i'],['i','a','d']].map(c=>F('sprig',1.9,...c)),b2=[['i','d','a'],['d','a','i'],['a','d','i']].map(c=>F('sprig3',1.7,...c)),em=cell(58,42,g=>{const s=lion(.24,p,{body:'#D0A045',mane:p.t2,light:p.a},{w:236,u:1.15});for(let i=0;i<12;i++){g.save();g.translate(9,-9);g.rotate(i*TAU/12);petal(g,12,2.6,4);ink(g,i%2?p.i:'#D0A045',k,1);g.restore()}dot(g,9,-9,5,k);dot(g,9,-9,4,p.i);s.lay(g,0,4)});
   const ep=up?[]:[[em,C+e*4+42,Y-94,1]];put(g,ep);
   // the second lion and sun, at the other end of the field; on an upright sheet both, above and below the lion
   const e2=up?[[X,Y+o.L*1.75-51,.78],[X,Y+o.L*1.75+64,.9]]:h>r.m+200?[[C+e*4+42,Y+132,1]]:[[C+e*22+e*148,Y+82,1]];
   // flowers may come close to the lion: only his figure is kept free
   put(g,sow(w,h,m=>{m.fillRect(0,0,w,h);m.globalCompositeOperation='destination-out';const Z=up?2*B/216:1.04;for(const[,x,y,f]of L){m.save();m.translate(x+4*Z,y+10*Z);m.scale(f*Z,Z);m.fillRect(-102,-76,90,80);m.fillRect(-70,-46,164,78);m.fillRect(18,-78,92,60);m.fillRect(-70,10,64,56);m.fillRect(36,10,62,56);m.restore()}for(const[,x,y]of ep)m.fillRect(x-31,y-25,62,48)},[{of:b2,n:500,gap:1.6,like:40},{of:bl,n:900,gap:1.4,like:22},{of:[F('f7',1.5,'i','d','a'),F('x5',1.6,'d','a','i'),F('x5',1.6,'a','d','i')],n:1200,gap:1.4}],8).filter(([q,x,y])=>!e2.some(([X2,Y2,z])=>abs(x-X2)<30*z+q.w/2&&abs(y-Y2)<22*z+q.h/2)));for(const[x,y,z]of e2)em.lay(g,x,y,z,z)}
  if(v==3)put(g,sow(w,h,no,[{of:[F('f11',1.3,'b','a','i'),F('f11',1.3,'d','i','a'),F('sprig',1.4,'b','a','i'),F('sprig',1.4,'d','a','i')],n:900,gap:1.6,like:40},{of:[F('x5',1.3,'t2','a','i'),F('x3',1.4,'b','a'),F('x3',1.4,'s','i')],n:1200,gap:2}],6));
  yield;rails(g,r,edge,p);yield}};

/* ================================================================ the fifth carpets, v 4 of seven designs */
/* a border closed on all four sides: every stripe holds a whole number of repeats, with a square block at each corner */
const TRIM={poly:.25,half:.25,rhomb:0,birds:0};
const closed=(g,x0,y0,x1,y1,list,p)=>{let y=0;for(const[w,k,c]of list){const a=x0+y,b=y0+y,A=x1-y,B=y1-y;if(k=='line'){box(g,a,b,A-a,w+.3,c[0]);box(g,a,B-w-.3,A-a,w+.3,c[0]);box(g,a,b,w+.3,B-b,c[0]);box(g,A-w-.3,b,w+.3,B-b,c[0])}else{
  const[P0,fn]=TILE[k](p,w,c),tr=TRIM[k]||0;for(const[L,T]of[[A-a-2*w,[[1,0,0,1,(a+A)/2,b],[1,0,0,-1,(a+A)/2,B]]],[B-b-2*w,[[0,1,1,0,a,(b+B)/2],[0,1,-1,0,A,(b+B)/2]]]]){const n=max(1,round(L/P0+tr)),P=L/(n-tr),t=cell(P+1,w+.4,q=>{q.translate(0,-w/2);fn(q,P)});for(const m of T){g.save();g.transform(...m);g.beginPath();g.rect(-L/2,0,L,w+.4);g.clip();for(let i=0;i<n;i++)t.lay(g,(i-(n-1)/2)*P,w/2);g.restore()}}
  const G=typeof c[0]=='string'?c[0]:p.i;for(const X of[a+w/2,A-w/2])for(const Y of[b+w/2,B-w/2]){box(g,X-w/2-.2,Y-w/2-.2,w+.4,w+.4,G);g.save();g.translate(X,Y);if(w>14)ds(g,w*.4,w*.4,6,[[-1.2,p.k],[0,G==p.b?p.a:p.b],[w*.09,p.k],[w*.12,p.i],[w*.2,p.k],[w*.23,p.d]]);else{dia(g,w*.34,w*.34);ink(g,c.find(q=>q!=G)||p.i,p.k,1.2)}g.restore()}}y+=w}};
/* where the field lies. as a whole carpet it has its border all round, on a wide strip only along its length. F: the field, x0 y0 x1 y1 */
const lay5=(w,h,o,list,mid)=>{const plain=!!o.full,r=rug(w,h,o,mid||plain);if(plain)Object.assign(r,{X:w/2,Y:h/2,at:(t,s)=>[w/2+t,h/2+s]});const W=thick(list,r),B=r.S-W;return{...r,W,B,plain,F:plain?[W,W,w-W,h-W]:r.up?[r.m-B,-30,r.m+B,h+30]:[-30,r.m-B,w+30,min(h+30,r.m+B)]}};
const edge5=(g,w,h,r,list,p)=>r.plain?closed(g,0,0,w,h,list,p):rails(g,r,list,p);
const inF=(q,F,m)=>q.fillRect(F[0]+m,F[1]+m,F[2]-F[0]-2*m,F[3]-F[1]-2*m);
const out5=(q,l,m=2)=>{q.save();q.globalCompositeOperation='destination-out';for(const[e,x,y]of l)q.fillRect(x-e.w/2-m,y-e.h/2-m,e.w+2*m,e.h+2*m);q.restore()};
Object.assign(rows,{
man:`....kkk....
...kkkkk...
...tttt....
...iiiii...
...ikiki...
...iibii...
....iii....
.aaaacaaaa.
aaaabcbaaaa
aa.abcba.aa
aa.abbba.aa
ii.ccccc.ii
...aaaaa...
..aaaaaaa..
..aababaa..
..aaaaaaa..
...tt.tt...
...tt.tt...
...tt.tt...
..kkk.kkk..`.split('\n'),
woman:`....bbb....
...bbbbb...
..bbiiibb..
..bikikib..
..biibiib..
..bbiiibb..
..b.iii.b..
..aaacaaa..
.aaabcbaaa.
.aa.aca.aa.
.aa.aaa.aa.
.ii.ccc.ii.
...aaaaa...
..aabbbaa..
..aaaaaaa..
.aabbabbaa.
.aaaaaaaaa.
aabbbabbbaa
ccccccccccc
...k...k...`.split('\n'),
fan:`a............
ba........aa.
aba......aiaa
baba.....aa..
ababa...aa...
bababaaaaa...
ababacccaa...
bababaaaa....
ababaaaa.....
baba..c......
aba...c......
ba....c......
a....cc......`.split('\n'),
eyes:`..aaaaa..
.abbbbba.
abbiiibba
abbikibba
abbiiibba
.abbbbba.
a.abbba.a
aa.aba.aa
.s..s..s.
..s.s.s..
...sss...`.split('\n'),
star:`....a....
....a....
.a.aba.a.
..abbba..
aabbcbbaa
..abbba..
.a.aba.a.
....a....
....a....`.split('\n')});
/* an s in a small hexagon */
TILE.esses=(p,w,[G,L])=>[w*1.9*L.length,(g,P)=>{box(g,-P/2,0,P+1,w,G);const n=L.length,z=P/n;L.forEach(([A,Bb],i)=>{g.save();g.translate(-P/2+(i+.5)*z,w/2);nest(g,z*.44,w*.46,[[0,p.k],[1,A]],(a,b)=>hexa(a,b,a*.5));fig('zee',w*.1,p,Bb,Bb,0,0).lay(g,0,0);g.restore()})}];
/* birds and flowers by turns on an angular stem */
TILE.birds=(p,w,[G,S,L])=>[w*.98*L.length,(g,P)=>{box(g,-P/2,0,P+1,w,G);const n=L.length,z=P/n,q=[];for(let i=-1;i<=n;i++){const y=i&1?w*.9:w*.1,x=-P/2+i*z;q.push([x+z*.04,y],[x+z*.96,y])}line(g,q,3.4,p.k,'butt');line(g,q,1.8,S,'butt');for(let i=0;i<n;i++){const x=-P/2+(i+.5)*z,e=i&1?-1:1;L[i].lay(g,x,w/2+e*w*.09);for(const s of[-1,1]){const y=i&1?w*.9:w*.1;line(g,[[x+s*z*.2,y],[x+s*z*.2,y+e*w*.1]],2,S,'butt')}}}];

/* nazem: a red niche, one bouquet out of one vase, a half cypress on a column at each side */
function*nazem5(g,w,h,p,o,IV,NV){const ph=h>w,pl=!!o.full,ln=[1.4,'line',[p.k]],edge=[[2.4,'line',['#1E2B47']],ln,[7,'slant',['#1E2B47','#E8DCC0','#942530','#D8B84E']],ln,[26,'kash',['#E8DCC0',IV]],ln,[7,'zig',['#1E2B47','#D8B84E']],ln],bw=edge.reduce((a,b)=>a+b[0],0);
 const N=pl?w/4-bw:ph?w/2-bw*.62:126,C=pl?w/4:ph?o.cx:o.cx+o.e*o.L*1.5,foot=pl?-bw:ph?0:8,HH=h+foot,vs=ph?38:pl?46:42,vy=HH-vs*1.24-(ph?26:4),top=bw,V=vy-top-24,z=ph?.8:pl?1.12:.94,y=t=>vy-t*V;
 const fl=[[0,.15,13,1,0],[.26,.09,11.5,0,0],[.47,.17,9,1,1],[.13,.27,7.6,0,2],[.35,.29,8.6,0,3],[0,.39,9,0,1],[.57,.36,7.6,0,0],[.23,.43,8.4,1,2],[.43,.5,8,0,2],[.1,.53,7.6,0,3],[.68,.55,7.6,1,1],[.29,.61,8,0,1],[.54,.67,8.6,0,0],[.12,.69,8.4,1,1],[.35,.76,9,0,3],[0,.86,15,0,0],[.24,.88,8.6,1,2]].filter((q,i)=>!ph||![2,8,9,16].includes(i)).map(([a,t,r,k,v])=>[N*a,y(t),r*z,k,v]);
 yield*niche(g,w,h,o,p,{N,C,edge,foot,gap:ph?14:8,spring:ph?h*.34:pl?172:146,arch:(N,H)=>contour(N,H,6,.36,1.5),sp:NV,rim:['#E8DCC0','#1E2B47'],seed:47,scale:ph?.6:.54,vs,vy,ty:0,vc:['#1E2B47','#D8B84E'],cyH:ph?h*.5:pl?250:184,cyW:ph?25:38,cyc:'#66714C',col:'#D8B84E',flowers:()=>fl,sun:0,hill:0});
 if(pl)for(const i of[0,1])closed(g,i*w/2,0,(i+1)*w/2,h,edge,p)}

/* shekarlu: no two figures of the ground alike, two peacocks, three horned animals, three trees, four white combs set aslant */
function*shek5(g,w,h,p,o){const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),ln=[1.4,'line',[p.k]],es=[['b','i'],['c','a'],['a','b'],['s','i']].map(q=>q.map(e=>p[e])),edge=[[3,'line',[p.t2]],[10,'esses',[p.i,es]],ln,[46,'poly',[p.i]],ln,[10,'esses',[p.d,es]],ln],r=lay5(w,h,o,edge),{X,Y,up,B,plain,F:R}=r;
 abrash(g,0,0,w,h,p.g,up,.03,5);yield;
 const pal=[p.k,p.a,p.b,p.c,p.i,p.s,p.d],pea=(A,Bb,C,D,Z)=>knot(112*Z,92*Z,1.5,pal,b=>{b.scale(Z,Z);b.translate(-2,4);for(const k of[1,0]){const e=k?4/Z**.5:0;for(let i=0;i<8;i++){const t=PI*(.86+i*.092),x=cos(t)*47,y=sin(t)*47+12;line(b,[[-4+cos(t)*8,12+sin(t)*8],[x,y]],8.6+e*.7,k?p.k:i%2?Bb:C,'butt');dot(b,x,y,6.4+e/2,k?p.k:i%2?C:D);if(!k){dot(b,x,y,3.4,p.k);dot(b,x,y,2.1,p.i)}}
   b.beginPath();b.ellipse(6,16,23+e/2,14+e/2,-.12,0,TAU);b.fillStyle=k?p.k:A;b.fill();line(b,[[20,12],[31,-6],[32,-20]],10+e,k?p.k:A,'butt');dot(b,34,-23,7+e/2,k?p.k:A);line(b,[[38,-22],[48,-19]],3.6+e*.6,k?p.k:D,'butt');for(const x of[2,13])line(b,[[x,27],[x,40],[x+7,40]],3.4+e*.7,k?p.k:D,'butt');for(const x of[28,34,40])line(b,[[34,-29],[x,-39]],2+e*.5,k?p.k:D,'butt')}
   b.beginPath();b.ellipse(1,15,15,8.6,-.1,0,TAU);b.fillStyle=p.k;b.fill();b.beginPath();b.ellipse(1,15,13,6.8,-.1,0,TAU);b.fillStyle=Bb;b.fill();for(let i=0;i<4;i++){b.fillStyle=i%2?D:p.i;b.fillRect(-10+i*6.4,12,3.4,5)}for(let i=0;i<3;i++){b.fillStyle=D;b.fillRect(24+i*2.4,5-i*7,7,2.4)}b.fillStyle=p.i;b.fillRect(32,-26,4,4);b.fillStyle=p.k;b.fillRect(33.4,-25,2,2.4)});
 const Z=plain?1.3:up?B/112:.9,P1=pea(p.c,p.b,p.a,p.i,Z),P2=pea(p.b,p.c,p.i,p.a,Z*.96);yield;
 const u=plain?2.5:up?1.3:1.75,G=[F('goat',u,'i','b','a'),F('goat',u,'a','d','i'),F('goat',u*.96,'b','i','a')],Tr=[F('shrub',u,'a','b','i'),F('tree',u*.94,'a','i','b'),F('shrub',u*1.04,'i','a','b')],cu=plain?2.6:up?1.35:1.9,cb=fig('comb',cu,p,p.i,p.b,p.a),slant=cell(cu*17,cu*17,g=>{g.rotate(-PI/4);cb.lay(g,0,0)}),sl2=cell(cu*17,cu*17,g=>{g.rotate(PI/4);cb.lay(g,0,0)});slant.w=slant.h=sl2.w=sl2.h=cu*14.6;
 const A=[],add=(c,x,y,f=1)=>A.push([c,x,y,f]);
 if(plain){add(P1,X-158,Y-22,1);add(P2,X+166,Y-14,-1);[-196,-6,184].forEach((x,i)=>add(G[i],X+x,Y+62+[0,-6,5][i],[1,1,-1][i]));[-176,12,200].forEach((x,i)=>add(Tr[i],X+x,Y+118+[1,-3,0][i]));add(slant,X-52,Y-112);add(sl2,X+62,Y-104);add(sl2,X-228,Y-112);add(slant,X+232,Y-108)}
 else if(up){const y=Y+o.L*1.33;add(P1,X-B*.49,y,1);add(P2,X+B*.49,y+3,-1);[-.66,.02,.68].forEach((s,i)=>{add(G[i],X+s*B,y+39+[0,3,-1][i],i==2?-1:1);add(Tr[i],X+s*B,y+69+[0,2,0][i])});add(slant,X-B*.5,y+97);add(sl2,X+B*.52,y+99);add(sl2,X-B*.55,Y-o.L*1.4);add(slant,X+B*.5,Y-o.L*1.38)}
 else{const e=o.e,L=o.L;add(P1,X+e*L*1.42,Y-B*.4,e);add(P2,X+e*L*2.42,Y-B*.36,-e);[1.28,1.92,2.52].forEach((t,i)=>{add(G[i],X+e*t*L,Y+B*[.2,.17,.23][i],i==2?-e:e);add(Tr[i],X+e*(t+.04)*L,Y+B*[.62,.6,.63][i])});add(slant,X+e*L*1.92,Y-B*.66);add(sl2,X+e*L*1.92,Y-B*.18);add(sl2,X+e*L*3.02,Y-B*.5);add(slant,X+e*L*2.98,Y+B*.3)}
 const D=['a','b','c','s','i','d'],mk=(s,n)=>Array.from({length:n},(_,i)=>{const c=[D[i%6],D[(i*2+1+(i/6|0))%6],D[(i*3+4)%6]];if(c[1]==c[0])c[1]=D[(i+3)%6];if(c[2]==c[1])c[2]=D[(i+2)%6];const S=[(a,b)=>stp(a,b,6),(a,b)=>hexa(a,b,a*.5),(a,b)=>oct(a,b,a*.5)][i%3],H=fig(i%2?'f5':'x5',s>15?1.35:1,p,p[c[0]],p[c[2]],p.i),k=cell(s*2+12,s*2+12,g=>{if(s>15&&i%4==0)latch(g,s*.8,s*.8,3,5,2.2,p[c[1]],p.k);const z=s>15&&i%4==0?s*.8:s;nest(g,z,z,[[-1.2,p.k],[0,p[c[0]]],[z*.2,p.k],[z*.26,p.i==p[c[0]]?p.b:p.i],[z*.34,p.k],[z*.4,p[c[1]]],[z*.62,p.k],[z*.68,p[c[2]]]],S);H.lay(g,0,0)});k.w=k.h=s*2+1;return k});
 const z=plain?1.12:up?.74:.92,b1=mk(19*z,17),b2=mk(13*z,13),b3=mk(8*z,11),s3=[F('ess',1.35,'i','b'),F('ess',1.35,'a','b'),F('ess',1.35,'b','i'),F('ess',1.35,'c','i')],s4=[F('x5',1.2,'a','b','i'),F('x5',1.2,'i','b','a'),F('x3',1.3,'c','i'),F('x3',1.3,'a','b'),F('x3',1.3,'b','i')];yield;
 const m=q=>{inF(q,R,3);out5(q,A,1.5)};put(g,strew(w,h,m,[{of:b1,n:1700,gap:.5,like:84},{of:b2,n:3200,gap:.5,like:36},{of:s3,n:160,gap:1,like:44},{of:b3,n:3600,gap:.5,like:18},{of:s4,n:2600,gap:.6}],23));yield;put(g,A);yield;edge5(g,w,h,r,edge,p);yield}

/* firuzabad: upright stripes, red in the middle, a chain of plants in each */
function*firuz5(g,w,h,p,o){const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),ln=[1.4,'line',[p.k]],lt='#8FA0AE',ol='#A99143',red=T(p.b,.03,1.05),edge=[[3,'line',[p.b]],ln,[9,'dots',[lt,p.b,p.i]],ln,[34,'vine',[p.d,p.i,[F('f9',1.5,'b','i','a'),F('f9',1.5,'i','b','a'),F('f9',1.5,'b','a','i'),F('f9',1.5,'i','a','b')]]],ln,[9,'dots',[p.i,p.b,p.d]],ln],r=lay5(w,h,o,edge),{X,up,plain,F:R}=r;
 const n=plain?9:up?3:0,S=n?(R[2]-R[0])/n:56,C=plain?w/2:up?r.m:X+o.e*o.L*1.62,top=up?0:R[1],bot=up?h:plain?R[3]:h+40,Pn=S*(up?1.9:1.75),k=max(1,round((bot-top)/(Pn))),P=plain?(bot-top)/k:Pn;box(g,0,0,w,h,p.d);yield;
 const on=(G,a,b,c,s,t2)=>({...p,g:G,a,b,c,s,t2}),ks=[on(red,p.i,p.a,'#7FA0C4','#8FA070',p.i),on(p.d,p.i,'#B4383C',p.a,'#7F9468','#7FA0C4'),on(ol,p.b,p.d,p.i,'#3E5234',p.d),on(lt,p.b,p.d,p.i,'#3F5638',p.a)];
 const tl=ks.map((q,m)=>[0,1].map(v=>cell(S+.6,P+.6,g=>{box(g,-S/2-1,-P/2-1,S+2,P+2,q.g);const u=S/56,L=(pts,W,c)=>{g.beginPath();g.moveTo(...pts[0]);g.bezierCurveTo(...pts[1],...pts[2],...pts[3]);g.strokeStyle=c;g.lineWidth=W;g.stroke()},yy=t=>P*(.5-t);
   for(const[W,c]of[[3.2*u+.6,p.k],[1.8*u,q.s]]){line(g,[[0,-P/2-1],[0,P/2+1]],W,c,'butt');for(const s of[-1,1]){L([[0,yy(.1)],[s*9*u,yy(.12)],[s*17*u,yy(.2)],[s*16*u,yy(.31)]],W*.8,c);L([[0,yy(.46)],[s*6*u,yy(.48)],[s*15*u,yy(.52)],[s*16.5*u,yy(.63)]],W*.8,c)}}
   for(const s of[-1,1]){leaf(g,s*1.6*u,yy(.06),17*u,s>0?-.28:PI+.28,-s*.5,q,q.s);leaf(g,s*1.6*u,yy(.4),15*u,s>0?-.5:PI+.5,-s*.5,q,q.t2);leaf(g,s*1.6*u,yy(.93),14*u,s>0?-.7:PI+.7,-s*.4,q,q.s);leaf(g,s*17*u,yy(.2),8*u,s>0?-.2:PI+.2,s*.5,q,q.s)}
   for(const s of[-1,1]){if(v){palmette(g,s*16*u,yy(.35),8*u,-PI/2,q,1);rosette(g,s*16.5*u,yy(.67),6.4*u,8,q,0,1)}else{rosette(g,s*16*u,yy(.35),6.8*u,8,q,0,2);palmette(g,s*16.5*u,yy(.67),8*u,-PI/2,q,0)}}
   if(v)palmette(g,0,yy(.75),14*u,-PI/2,q,0);else rosette(g,0,yy(.75),12.6*u,12,q,0,0);rosette(g,0,yy(.26),6*u,8,q,0,v?1:3);
   for(const s of[-1,1]){const x=s*S/2;box(g,x-1.9,-P/2-1,3.8,P+2,p.k);box(g,x-.9,-P/2-1,1.8,P+2,p.i)}})));yield;
 const N=n?(n-1)/2:ceil(max(C,w-C)/S)+1;for(let i=-N;i<=N;i++){const a=abs(i),t=tl[a?(up?[2,1,3]:[1,2,3])[(a-1)%3]:0];for(let j=0;j<k+2;j++){const y=plain?bot-(j+.5)*P:top+(k-j+.5)*P;if(y<top-P||y>bot+P)continue;t[(j+a)%2].lay(g,C+i*S,y)}}yield;edge5(g,w,h,r,edge,p);yield}

/* khamseh: botehs and flower heads by turns on banded indigo, a border of flowering shrubs */
function*kham5(g,w,h,p,o){const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),ln=[1.4,'line',[p.k]],sh=[F('shrub',1.72,'b','a','i'),F('shrub',1.72,'c','b','a'),F('shrub',1.72,'t2','c','i'),F('shrub',1.72,'d','a','b')],edge=[[2.4,'line',[p.b]],ln,[7,'zig',[p.b,p.a]],ln,[30,'figs',[p.i,sh,7]],ln,[7,'dots',[p.d,p.t2,p.i]],ln],plain=!!o.full,E=plain?34:0,r0=lay5(w-2*E,h,o,edge),r=plain?{...r0,X:w/2,F:[r0.F[0]+E,r0.F[1],r0.F[2]+E,r0.F[3]]}:r0,{X,Y,up,B,F:R}=r;
 // the dye lots: wide uneven zones, dark to lighter, with fine streaks in them
 {const Q=rng(12),n=up?h:w;box(g,0,0,w,h,p.g);for(let t=-20,i=0;t<n;i++){const z=34+Q()*88,c=T(p.g,[-.035,.03,-.01,.07,.015,-.045,.05][i%7]);up?box(g,0,t,w,z+.5,c):box(g,t,0,z+.5,h,c);for(let s=0;s<z;s+=5+Q()*13){const q=1.4+Q()*3;g.globalAlpha=.4;up?box(g,0,t+s,w,q,T(c,(Q()-.5)*.05)):box(g,t+s,0,q,h,T(c,(Q()-.5)*.05));g.globalAlpha=1}t+=z}}yield;
 const s=up?12:15.4,C=[['b','i','a'],['i','b','d'],['t2','b','i'],['c','i','b'],['a','d','b'],['s','i','a']],bt=C.map(([a,b,c])=>boteh(s,1.2,p,p[a],p[b],p[c],p[c])),fu=s/7.4,fh=C.map(([a,b,c],i)=>F(i%2?'f13':'f11',i%2?fu:fu*1.17,a,b,c)),x5=[F('x5',1.25,'a','b','i'),F('x5',1.25,'i','b','a')],x3=[F('x3',1.3,'c','i'),F('x3',1.3,'t2','i')];yield;
 const fw=R[2]-R[0],ht=R[3]-R[1],nx=plain?floor(fw/34):2*ceil(w/33)+3,ny=plain?floor(ht/33):up?2*ceil(h/30)+1:2*ceil(B/33)+1,sx=plain?fw/nx:up?2*B/3.55:35,sy=plain?ht/ny:up?30:2*B/round(2*B/34),x0=plain?(R[0]+R[2])/2:X,y0=plain?(R[1]+R[3])/2:up?Y:Y+(round(2*B/34)%2?0:sy/2);
 for(let j=0;j<ny;j++)for(let i=-1;i<=nx;i++){const y=y0+(j-(ny-1)/2)*sy,x=x0+(i-(nx-1)/2)*sx+(j%2?sx/4:-sx/4);if((plain||up)&&(x<R[0]+s*.8||x>R[2]-s*.8))continue;const q=((i*5+j*3+(i*j)%4)%6+6)%6;((i+j)%2?fh:bt)[q].lay(g,x,y);if(x+sx/2<R[2]-6)((i+j)%2?x5:x3)[j%2].lay(g,x+sx/2,y+((i+j)%2?-sy*.28:sy*.28))}yield;
 if(plain){closed(g,E,0,w-E,h,edge,p);for(const e of[0,1]){g.save();g.transform(0,1,e?-1:1,0,e?w:0,h/2);let y=0;for(const[q,k,c]of[[3,'line',[p.t2]],[4,'line',[p.b]],[1.2,'line',[p.k]],[3,'line',[p.c]],[1.2,'line',[p.k]],[5,'line',[p.b]],[1.2,'line',[p.k]],[13,'check',[p.i,p.d]],[1.4,'line',[p.k]]]){if(k=='check'){const z=q/2,n=round(h/z),b=h/n;for(let i=0;i<n;i++)for(let j=0;j<2;j++)box(g,-h/2+i*b,y+j*z,b+.2,z+.2,c[(i+j)%2])}else strip(g,h,y,q+.3,p,k,c);y+=q}g.restore()}}else rails(g,r,edge,p);yield}

/* arab khamseh: three medallions with bird heads on their edges, a tree between each two, the wheel of four botehs, peacocks in the outer field */
function*arab5(g,w,h,p,o){const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),k=p.k,ln=[1.4,'line',[k]],edge=[[3,'line',[p.t2]],[7,'bar',[p.b,p.a,p.g,p.i]],ln,[26,'inout',[p.i,p.b,p.g]],ln,[7,'zig',[p.a,p.s]],ln],r=lay5(w,h,o,edge),{up,B,plain,F:R}=r,C0=plain?0:up?o.L*1.28:o.e*o.L*1.4,at=(t,s)=>r.at(t+C0,s),[X,Y]=at(0,0); // the rug lies so that a medallion and a tree stand clear of the centre
 abrash(g,0,0,w,h,p.d,up,.025,4);const O=up?17:30,Bi=B-O,D=plain?((R[2]-R[0])/2-O)*.66:o.L*(up?1.62:1.46),n1=plain||up?1:max(1,floor((r.L/2-abs(C0)-110)/D)),I1=Array.from({length:2*n1+1},(_,i)=>i-n1),T0=plain?(R[2]-R[0])/2-O:D*(n1+.88),a=D*(up?.31:.335),b=min(Bi*.86,a*1.42),I0=pan(T0,Bi,T0-20,4),In=up?turn90(I0):I0;
 g.save();g.translate(X,Y);bands(g,In,[[9,k],[6.8,p.i],[3,k]]);area(g,In,p.g);trace(g,In);g.clip();g.translate(-X,-Y);abrash(g,0,0,w,h,p.g,up,.03,8);g.restore();yield;
 // the flock of peacocks, one behind the other round the field
 {const u=up?.98:1.55,f=[F('fan',u,'b','i','a'),F('fan',u,'g','a','i'),F('fan',u,'s','i','a'),F('fan',u,'i','b','g')],st=up?19:29,dt=F('x3',1.2,'i','b');const Rr=(x0,x1,at,e)=>{const n=max(1,round((x1-x0)/st)),q=(x1-x0)/n;for(let i=0;i<n;i++){const[x,y]=at(x0+(i+.5)*q);if(x<-20||y<-20||x>w+20||y>h+20)continue;f[(i+(e>0?2:0))%4].lay(g,x,y,e)}};
  for(const e of[-1,1]){const s=e*(Bi+O/2+1);if(plain){Rr(R[0]+4,R[2]-4,x=>[x,Y+s],e);Rr(R[1]+O+4,R[3]-O-4,y=>[X+e*(T0+O/2+1),y],-e)}else Rr(-r.L/2,r.L/2,t=>r.at(t,s),e)}if(!plain)for(const e of[-1,1])for(let j=0;j<40;j++)for(let i=-6;i<=6;i++){if(abs(i)*st>Bi)continue;const[x,y]=at(e*(T0+18+j*st),i*st);if(x<-20||y<-20||x>w+20||y>h+20)continue;f[(i+j+8)%4].lay(g,x,y,i%2?-1:1)}}yield;
 const wheel=(R,c1,c2,c3)=>{const q=knot(R*2.3,R*2.3,max(.9,R/26),[k,c1,c2,c3],b=>{for(const[z,c,dy]of[[1,k,0],[.86,0,0],[.5,k,.08],[.38,1,.08]])for(let i=0;i<4;i++){b.save();b.rotate(i*PI/2);b.translate(0,-R*(.5-dy));drop(b,R*.56*z);b.fillStyle=c===k?k:c?c3:i%2?c2:c1;b.fill();b.restore()}dot(b,0,0,R*.16,k);dot(b,0,0,R*.1,c3)});q.w=q.h=R*2.1;return q};
 // a medallion: stepped, bird heads looking out from its edge, another heart in each
 const med=(m,gr,rim,c3)=>cell(a*2+44,b*2+44,g=>{const hd=(W,c,c2)=>{for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);const n=up?3:4;for(let i=0;i<n;i++){const t=(i+.62)/n,x=a*t,y=-b*(1-t);line(g,[[x-3,y+3],[x+4,y-4],[x+4,y-10],[x+11,y-10]],W,c,'square');if(c2)box(g,x+3,y-11.2,2,2,c2)}g.restore()}};hd(5.6,k);hd(3.4,rim,k);
   ds(g,a,b,10,[[-1.6,k],[0,rim],[4,k],[5.4,p.i],[7.6,k],[8.8,gr]]);const z=min(a,b*.8);
   if(m==1){wheel(z*.72,p.i,p.a,p.g).lay(g,0,0)}else if(m==0){ds(g,a*.6,b*.56,7,[[-1.4,k],[0,p.a],[4,k],[5.2,p.b]]);ds(g,a*.3,b*.28,4,[[-1.2,k],[0,p.i],[3,k],[4,p.g]]);F('f7',1.4,'a','b','i').lay(g,0,0)}else{for(const[W,c]of[[z*.2+2,k],[z*.2,p.i],[z*.07,p.b]]){line(g,[[-z*.5,0],[z*.5,0]],W,c,'butt');line(g,[[0,-z*.62],[0,z*.62]],W,c,'butt');for(const s of[-1,1]){line(g,[[-z*.2,s*z*.55],[z*.2,s*z*.55]],W*.8,c,'butt');line(g,[[s*z*.45,-z*.2],[s*z*.45,z*.2]],W*.8,c,'butt')}}F('f11',z/38,'b','a','i').lay(g,0,0)}
   const f=[F('eyes',up?.9:1.25,'i',m==1?'g':'b','a'),F('f7',1.15,'i','b','a'),F('x5',1.15,'a','b','i'),F('x3',1.15,c3,'i')];const K0=stp(a,b,10),hr=m==1?polar(z*.74,()=>1,20):m==0?stp(a*.6+3,b*.56+3,7):[[-z*.6,-z*.68],[z*.6,-z*.68],[z*.6,z*.68],[-z*.6,z*.68]];
   for(const e of[-1,1])if(!up&&m!=2)f[0].lay(g,0,e*b*.7,1,-e*-1);ring(g,a,b,K0,hr,12,[{of:[f[1]],n:300},{of:f.slice(2),n:900,gap:.7}],m+3)});
 const M=[med(0,p.b,p.a,'s'),med(1,p.b,p.i,'a'),med(2,p.s,p.a,'b')];yield;
 // the tree: a trunk, level branches turned up at the tips, an s in every leaf, two-headed goats standing on them
 const lf=[[p.s,p.i],[p.a,p.b],[p.b,p.i]].map(([A,Bb])=>{const u=up?.8:1.12,c=cell(20*u,20*u,g=>{nest(g,7.4*u,8.6*u,[[-1,k],[0,A]],(a,b)=>hexa(a,b,a*.45));fig('zee',1.5*u,p,Bb,Bb,0,0).lay(g,0,0)});c.w=15.6*u;c.h=18*u;return c}),gt=[F('goat2',up?.72:1.12,'i','b','a'),F('goat2',up?.72:1.12,'a','b','i')],occ=[];
 const tree=(x,y,H,half,lv,n)=>{const S=up?.7:1,W=c=>c;const l2=(q,W,c)=>{line(g,q.map(([a,b])=>[x+a,y+b]),W+2.2,k,'butt');line(g,q.map(([a,b])=>[x+a,y+b]),W,c,'butt')};const br=[];for(let j=0;j<lv;j++){const yb=H/2-H*(up?.2+j*.7/lv:.12+j*.72/(lv-1)),R=half(yb-8*S)-9*S;if(R>17*S)br.push([yb,R])}
   for(const[yb,R]of br)for(const s of[-1,1]){if(R>40*S)l2([[s*R*.52,yb],[s*R*.52,yb+6*S]],2.2*S,p.a);for(let q=9*S;q<R-5*S;q+=6.6*S)for(const e of[-1,1])if(abs(q-R*.52)>4*S||e<0)l2([[s*q,yb+e*1.6*S],[s*(q+3.4*S),yb+e*5*S]],1.7*S,e>0?p.s:T(p.s,.1));l2([[0,yb],[s*R,yb],[s*R,yb-7*S]],3*S,p.a)}l2([[0,H/2],[0,-H/2+8*S]],5.4*S,p.t2);for(let q=H/2-5;q>-H/2+10;q-=7)line(g,[[x-2.6*S,y+q],[x,y+q-3],[x+2.6*S,y+q]],1.3,p.a,'butt');l2([[-9*S,H/2],[9*S,H/2]],3*S,p.a);
   const pt=(c,a,b,f)=>{c.lay(g,x+a,y+b,f);occ.push([c,x+a,y+b])};pt(lf[2],0,-H/2+3*S);br.forEach(([yb,R],j)=>{for(const s of[-1,1]){pt(lf[(j+(s>0?1:0)+n)%3],s*R,yb-14*S);if(R>40*S)pt(lf[(j+(s>0?2:1)+n)%3],s*R*.52,yb+13*S)}if(R>25*S&&j<2){const c=gt[(j+n)%2];pt(c,0+(j%2?1:-1)*R*.42,yb-c.h/2-1.4)}});occ.push([{w:16*S,h:H},x,y]);for(const[yb,R]of br)occ.push([{w:2*R+4,h:7},x,y+yb-2])};
 const gap=D/2,half=y=>max(12,gap-a*max(0,1-abs(y)/b)-(abs(y)<b?20:14));for(const i of I1.slice(0,-1)){const[x,y]=at((i+.5)*D,0);up?tree(x,y,D-2*a+12,()=>Bi-6,2,i+n1):tree(x,y,2*Bi-14,half,plain?6:5,i+n1);yield}
 for(const i of I1){const[x,y]=at(i*D,0);g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);M[(i+10)%3].lay(g,0,0);g.restore()}yield;
 const w1=[wheel(up?7:11.5,p.i,p.b,p.a),wheel(up?7:11.5,p.a,p.i,p.b)],e1=[F('eyes',1.5,'a','b','i'),F('eyes',1.5,'b','i','a')],s2=[F('f9',1.3,'b','i','a'),F('f9',1.3,'i','b','a'),F('hen',1.3,'a','b','i'),F('hen',1.3,'i','b','a'),F('sprig',1.3,'a','b','i')],s3=[F('x5',1.2,'a','b','i'),F('x3',1.2,'i','b'),F('x3',1.2,'c','i'),F('x3',1.2,'b','a')],mo=stp(a+13,b+13,10);
 put(g,strew(w,h,q=>{q.save();cut(q,In,X,Y,4,1);for(const i of I1){const[x,y]=at(i*D,0);cut(q,up?turn90(mo):mo,x,y,0)}q.restore();out5(q,occ,1.5)},[{of:w1,n:420,gap:1.5,like:90,far:60},{of:e1,n:500,gap:1.5,like:60},{of:s2,n:900,flip:1,gap:1.2,like:26},{of:s3,n:2400,gap:.9}],13));yield;edge5(g,w,h,r,edge,p);yield}

/* neyriz: a small ivory medallion among close botehs, here and there a bird in the place of one */
function*ney5(g,w,h,p,o){const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),ln=[1.4,'line',[p.k]],edge=[[2.4,'line',[p.b]],ln,[8,'slant',[p.b,p.i,p.d,p.i]],ln,[23,'vine',[p.i,p.s]],ln,[8,'slant',[p.a,p.d,p.i,p.b]],ln],r=lay5(w,h,o,edge),{X,Y,up,B,plain,F:R}=r;
 abrash(g,0,0,w,h,p.g,up,.03,6);const C=plain||up?0:o.e*o.L*1.72,[cx,cy]=up?[X,Y+o.L*1.75]:r.at(C,0),a=up?B*.42:plain?48:44,b=up?a*1.2:a*.94,A=plain?(R[2]-R[0])/2:up?0:max(o.L*1.42,w>800?w*.4:0),q0=B/9;yield;
 // the ivory corners, stepped
 const Q=plain||!up?pan(A,B+7,A*.56,8):0;if(Q){g.save();g.beginPath();g.rect(0,0,w,h);g.save();g.translate(cx,cy);Q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.restore();g.clip('evenodd');box(g,0,0,w,h,p.i);g.restore();g.save();g.translate(cx,cy);bands(g,Q,[[8,p.k],[5.8,p.b],[2,p.k]]);g.restore()}
 const s=up?11:13.4,sx=up?2*B/4:25.6,sy=up?25:28.5,S=[['b','i','a'],['a','b','i'],['s','i','b'],['c','d','i'],['b','a','d']],bt=S.map(([a,b,c])=>boteh(s,1.15,p,p[a],p[b],p[c],p[c])),bu=s/6.7,bd=[F('bird',bu,'i','b','b'),F('bird',bu,'a','b','i'),F('bird',bu,'c','i','a')],bk=F('bird',bu,'b','a','a'),x3=[F('x3',1.2,'i','b'),F('x3',1.2,'a','b')],x3d=F('x3',1.2,'b','d');yield;
 // which places are free: a boteh stands wholly in one ground, and clear of the medallion
 const mc=cnv(ceil(w),ceil(h)),m=ctx(mc);m.fillStyle='#0000ff';m.fillRect(0,0,w,h);if(Q){m.save();m.translate(cx,cy);trace(m,Q);m.fillStyle='#00ff00';m.fill();bands(m,Q,[[8,'#ff0000']]);m.restore()}else{m.fillStyle='#00ff00';m.fillRect(0,0,w,h)}m.save();m.translate(cx,cy);const M=stp(a+7,b+7,8);trace(m,M);m.fillStyle='#ff0000';m.fill();m.restore();const px=m.getImageData(0,0,mc.width,mc.height).data,see=(x,y,W,H)=>{let t=0;for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){const X=round(x+i*W/3),Y=round(y+j*H/3);if(X<0||Y<0||X>=mc.width||Y>=mc.height)continue;const e=(Y*mc.width+X)*4;if(px[e]>90)return 0;const v=px[e+1]>px[e+2]?1:2;if(t&&t!=v)return 0;t=v}return t||1};
 const nx=plain?floor((R[2]-R[0])/sx):0,ny=floor((plain?R[3]-R[1]:up?0:2*B)/sy),dx=plain?(R[2]-R[0])/nx:sx,dy=ny?2*B/ny:sy,N=ceil(max(w,h)/min(dx,dy))+2;const free=[];
 for(let j=-N;j<=N;j++)for(let i=-N;i<=N;i++){const x=(plain?w/2:X)+(i+(plain?(nx%2?0:.5):up?.5:0))*dx+(j%2?plain||up?dx/2:dx/2:0),y=Y+(j+(ny%2||up?0:.5))*dy;if(x<-20||y<-20||x>w+20||y>h+20||(plain||up)&&(x<R[0]+s*.86||x>R[2]-s*.86)||(plain||!up)&&(y<R[1]+s*.8||(plain&&y>R[3]-s*.8)))continue;const t=see(x,y,s*.72,s*.98),bi=(((i*5+j*7)%17)+17)%17==3;if(!t){free.push([x,y]);continue}if(bi)(t==1?bd[((i+j)%3+3)%3]:bk).lay(g,x,y,i%2?-1:1);else{const c=(((i+j*2)%5)+5)%5;bt[c].lay(g,x,y)}const q=[x+dx/2,y];if((plain||up)&&q[0]>R[2]-4)continue;if(see(q[0],q[1],2,2))(see(q[0],q[1],2,2)==2?x3d:x3[(i+j)&1]).lay(g,...q)}
 // small stars where no boteh would fit whole
 yield;{const ff=[F('f7',1.2,'b','a','i'),F('f7',1.2,'a','b','i')],f5=[F('x5',1.2,'a','b','i'),F('x5',1.2,'b','i','a')];for(const[i,[x,y]]of free.entries())for(const[c,d]of[[ff,4.6],[f5,3.2]]){if(see(x,y,d,d)){c[i%2].lay(g,x,y);break}}}
 g.save();g.translate(cx,cy);if(up){}latch(g,a,b,5,6,2.4,p.a,p.k);ds(g,a,b,8,[[-1.4,p.k],[0,p.b],[4,p.k],[5.2,p.i]]);const z=a/48;for(const s of[-1,1]){F('sprig3',1.25*z,'b','a','d').lay(g,0,s*b*.6,1,-s*-1);F('f5',1.2*z,'d','i','b').lay(g,s*a*.6,0)}F('f13',2.5*z,'b','a','i').lay(g,0,0);g.restore();yield;edge5(g,w,h,r,edge,p);yield}

/* luri: three linked medallions, and round them people, urns with flowers, birds, animals, shrubs, trees and stars */
function*luri5(g,w,h,p,o){const F=(n,u,...c)=>fig(n,u,p,...c.map(e=>p[e]||e)),k=p.k,ln=[1.6,'line',[k]],bb=[F('bird',2,'b','a','a'),F('f11',1.9,'d','a','b'),F('bird',2,'c','b','a'),F('f11',1.9,'b','i','a'),F('bird',2,'t2','a','b'),F('f11',1.9,'a','b','i')],edge=[[4,'line',[p.b]],ln,[8,'zig',[p.a,p.b]],ln,[34,'birds',[p.i,p.t2,bb]],ln,[8,'bar',[p.b,p.i,p.c,p.a]],ln],r0=lay5(w,h,o,edge),C0=r0.plain?0:r0.up?o.L*.72:o.e*o.L*.8,r={...r0,at:(t,s)=>r0.at(t+C0,s)},{X,Y,up,B,plain,F:R}=r; // on a wide strip a bay with people lies beside the origin
 abrash(g,0,0,w,h,p.g,up,.035,7);const D=plain?(R[2]-R[0])/3:o.L*(up?1.5:1.46),n0=plain?1:up?3:ceil(r.L/2/D)+1,far=Array.from({length:2*n0+1},(_,i)=>i-n0),K0=[[.93,.94],[1,1],[.9,.97]],a0=D*.42,b0=min(B*(up?.86:.78),D*.5);yield;
 const CC=[[p.b,p.i,p.a,p.d],[p.i,p.b,p.c,p.a],[p.a,p.b,p.d,p.i]],ks=i=>((i%3)+3)%3,sz=i=>[a0*K0[ks(i)][0],b0*K0[ks(i)][1]];
 const u=up?1.25:plain?1.95:1.8,men=[F('man',u,'b','a','c'),F('man',u,'c','i','b'),F('man',u,'a','b','c')],wo=[F('woman',u,'a','b','i'),F('woman',u,'b','i','a'),F('woman',u,'i','b','c'),F('woman',u,'c','b','i')],ur=[F('urn',u*.98,'b','a','a'),F('urn',u*.98,'a','i','b'),F('urn',u*.98,'i','a','c')];
 // people and urns first, in the bays between the medallions
 const A=[],bay=plain?[-1.5,-.5,.5,1.5]:far.map(i=>i+.5);bay.forEach((t,i)=>{const q=(((up?i:round(t-.5)*(o.e||1))%2)+2)%2;for(const e of[-1,1]){const s=e*B*(up?.66:.62),z=e>0?1:0,m=plain?(t<-1?22:t>1?-22:0):0,end=plain&&abs(t)>1;const[x,y]=r.at(t*D+m,s);if(up&&(i+z)%4==3)A.push([ur[i%3],x,y,1]);else if(up){A.push([(i+z)%2?men[(i+z)%3]:wo[(i+z)%4],x,y,1])}else if((q+z)%2){A.push([men[(i+z)%3],x-(end?0:15),y+[1,-2][z],1]);if(!end)A.push([wo[(i*2+z)%4],x+15,y+[-2,2][z],1])}else A.push([ur[(i+z)%3],x,y+2,1])}});
 const T1=[F('tree',u,'a','b','i'),F('shrub',u,'b','a','i'),F('shrub',u,'i','b','a'),F('goat',u*1.05,'i','b','a'),F('goat',u*1.05,'a','b','i'),F('peacock',u,'b','a','c'),F('camel',u*1.05,'t2','a','i'),F('dog',u*1.1,'b','i','a')],T2=[F('hen',u*.95,'i','b','a'),F('hen',u*.95,'a','b','i'),F('hen',u*.95,'c','i','a'),F('bird',u,'b','a','a'),F('star',u*.9,'i','b','a'),F('star',u*.9,'a','i','b'),F('sprig3',u*.9,'b','a','i')],T3=[F('star',1.15,'i','a','b'),F('f7',1.35,'b','a','i'),F('f7',1.35,'c','i','b'),F('x5',1.4,'a','b','i')],T4=[F('x5',1.2,'i','b','a'),F('x3',1.4,'a','b'),F('x3',1.4,'c','i'),F('x3',1.4,'b','i')];yield;
 put(g,strew(w,h,q=>{inF(q,R,4);for(const i of far){const[a,b]=sz(i),[x,y]=r.at(i*D,0),M=stp(a+12,b+12,9);cut(q,up?turn90(M):M,x,y,0);}q.globalCompositeOperation='destination-out';for(const t of bay){const[x,y]=r.at(t*D,0);q.fillRect(x-(up?7:D*.13),y-(up?D*.13:7),up?14:D*.26,up?D*.26:14)}q.globalCompositeOperation='source-over';out5(q,A,2)},[{of:T1,n:900,flip:1,gap:2.4,like:95},{of:T2,n:900,flip:1,gap:2.2,like:46},{of:T3,n:700,gap:2.4,like:26},{of:T4,n:1300,gap:2.2}],31));put(g,A);yield;
 for(const t of bay){if(plain&&abs(t)>1)continue;const[x,y]=r.at(t*D,0);g.save();g.translate(x,y);if(up)g.rotate(PI/2);const l=D*.13;box(g,-l,-5,2*l,10,k);box(g,-l,-3.2,2*l,6.4,p.a);box(g,-l,-.7,2*l,1.4,p.b);dia(g,8,8);ink(g,p.i,k,2);dia(g,4,4);ink(g,p.b,k,1);g.restore()}
 for(const i of far){const[a,b]=sz(i),m=ks(i),[c1,c2,c3,c4]=CC[m],[x,y]=r.at(i*D,0);g.save();g.translate(x,y);if(up)g.transform(0,1,1,0,0,0);if(m!=1)latch(g,a,b,6,9,3.4,p.i==c1?p.a:p.i,k);ds(g,a,b,9,[[-1.8,k],[0,m==1?p.b:p.i],[4,k],[5.6,c1]]);ds(g,a*.6,b*.6,7,[[-1.6,k],[0,c2],[4.4,k],[5.8,c3]]);latch(g,a*.3,b*.3,3,6,2.4,c4,k);ds(g,a*.3,b*.3,5,[[-1.2,k],[0,c4],[4,k],[5,m==1?p.b:p.i]]);F('f7',1.5,'a','b','i').lay(g,0,0);
  ring(g,a,b,stp(a,b,9),stp(a*.6+3,b*.6+3,7),8,[{of:[F('f7',1.25,c2==p.i?'i':'b','a','d'),F('x5',1.3,c3,c2,c4)],n:500,gap:1.2},{of:[F('x3',1.3,c2,c3)],n:700,gap:1}],m+2);g.restore();
  // birds on both sides of the heart
  if(!up){const bd=F('hen',1.25,c4,c2,c2);for(const s of[-1,1])bd.lay(g,x+s*a*.4,y,-s)}yield}
 edge5(g,w,h,r,edge,p);yield}

{const five=(id,fn,like,tone,dyes)=>{const M=designs[id],old=M.draw;M.like=[...M.like,like];M.tone=[...M.tone,tone];M.dyes=[...M.dyes,dyes];M.draw=function*(g,w,h,p,o){if(o.v==4)yield*fn(g,w,h,p,o);else yield*old(g,w,h,p,o)}};
const NZ={g:'#1E2B47',t:'#2A3A5C',u:'#152036',a:'#E8DCC0',b:'#CC6F35',c:'#D8B84E',s:'#7F8A56',t2:'#B04048',d:'#121A2E'},IZ={g:'#E8DCC0',t:'#F0E7D0',u:'#D8CAA8',a:'#942530',b:'#CC6F35',c:'#35527E',s:'#66714C',t2:'#D8B84E',d:'#1E2B47'};
five('nazem',(g,w,h,p,o)=>nazem5(g,w,h,p,o,{...p,...IZ},{...p,...NZ}),'https://www.knightsantiques.co.uk/999476/antique-qashqai-kashkuli-millefleur-prayer-rug-superb-condition-circa-1900/','red',{k:'#1E0B10',f:'#641722',g:'#942530',t:'#A5333E',u:'#7A1B26',d:'#1E2B47',a:'#E8DCC0',b:'#D8B84E',c:'#7C9CBC',s:'#7F8A56',t2:'#CC6F35',i:'#E8DCC0'});
five('shekarlu',shek5,'https://georgiamuseum.org/online-exhibitions/beyond-utility-rugs-of-southwest-persia/','navy',{k:'#15121A',f:'#1E2A40',g:'#2B3A54',t:'#384A68',u:'#202C42',d:'#2B3A54',a:'#D2A448',b:'#A33B2C',c:'#5B80A0',s:'#5D7552',t2:'#5A3A2A',i:'#EADFC8'});
five('firuzabad',firuz5,'https://goljaam.icsa.ir/article-1-532-fa.pdf','navy',{k:'#14121A',f:'#1A2340',g:'#232C4B',t:'#303B5E',u:'#1A2139',d:'#232C4B',a:'#C89A3F',b:'#8C2328',c:'#547AA0',s:'#5B7048',t2:'#B0603F',i:'#EBE3D2'});
five('khamseh',kham5,'https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category','blue',{k:'#10111C',f:'#1A2440',g:'#24304F',t:'#33436A',u:'#1A243E',d:'#1D2844',a:'#CFA24A',b:'#872823',c:'#5F84A4',s:'#55704D',t2:'#CF8F5B',i:'#E4D8BE'});
{const d=designs['khamseh'];d.tone.push('many-coloured');d.dyes.push(d.dyes[1]);d.like.push(d.like[1])}
five('arab-khamseh',arab5,'https://rugrabbit.com/node/243678','copper',{k:'#150E10',f:'#5A2517',g:'#24345C',t:'#314472',u:'#1A2746',d:'#B5583C',a:'#BE9138',b:'#8E2F27',c:'#6C8CB0',s:'#3C6A55',t2:'#5A3428',i:'#E6DCC8'});
five('neyriz',ney5,'https://knightsantiques.co.uk/stock.asp?c=Persian-Tribal-Village-Workshop-Rugs&t=category','navy',{k:'#12131F',f:'#1A2542',g:'#222F52',t:'#2D3B62',u:'#1A2440',d:'#222F52',a:'#C2963F',b:'#A12C2F',c:'#7E9FBC',s:'#5E7350',t2:'#5B3B29',i:'#E9DDC3'});
five('luri-fars',luri5,'https://knightsantiques.co.uk/807737/antique-luri-tribal-carpet-outstanding-example-with-many-tribal-elements-circa-1880/','navy',{k:'#100E16',f:'#162038',g:'#1F2B48',t:'#2A3858',u:'#172036',d:'#1F2B48',a:'#CC9A41',b:'#9C332A',c:'#5C82A4',s:'#5A7452',t2:'#7A5638',i:'#E6DBC4'})}
}
}
export default designs;
