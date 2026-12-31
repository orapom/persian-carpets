/* designs of the school: city-2
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, beads, ceil, cell, cnv, contour, cos, ctx, dia, dot, field,
  floor, four, guard, gul, heart, hypot, ink, leaf, lotus, max, min, ogee, okl, palmette, petal, polar, rng,
  rosette, shaded, sin, sqrt, tone, trace, turn, under,
} from '../loom.js';

const designs = {};
{
/* ================================================================ city workshops, second set */
{
/* --- small helpers --- */
const on=(p,f,o={})=>({...p,g:f,t:T(f,.045),u:T(f,-.045),d:T(f,-.09),...o});
const at=(g,x,y,r,sx,sy,fn)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!=1||sy!=1)g.scale(sx,sy);fn(g);g.restore()};
const quad=(g,fn)=>{for(const x of[1,-1])for(const y of[1,-1])at(g,0,0,0,x,y,fn)};
const shift=(O,x,y,s=1)=>O.map(([a,b])=>[a*s+x,b*s+y]);
// draws the ends of a contour out into points
const tip=(O,tx,ty=tx,s=30)=>{let X=0,Y=0;O.forEach(([x,y])=>{X=max(X,x);Y=max(Y,y)});return O.map(([x,y])=>{const a=abs(x)>X*.6?max(0,1-abs(y)/s):0,b=abs(y)>Y*.6?max(0,1-abs(x)/s):0;return[x+Math.sign(x)*tx*a**1.9,y+Math.sign(y)*ty*b**1.9]})};
const box=O=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of O){a=min(a,x);b=min(b,y);c=max(c,x);d=max(d,y)}return[a,b,c,d]};
const flood=(g,w,h,q,s=3,d=1)=>{g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,q,s,d)};
const bed=(g,O,q,s=4,d=.9)=>{trace(g,O);g.fillStyle=q.g;g.fill();g.save();g.clip();const b=box(O);under(g,b[0],b[1],b[2]-b[0],b[3]-b[1],q,s,d);g.restore()};
// all outside a contour (0,0 = its centre)
const outside=(g,O,x0,y0,w,h,q,s=5)=>{g.save();g.beginPath();g.rect(x0,y0,w,h);O.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip('evenodd');g.fillStyle=q.g;g.fillRect(x0,y0,w,h);under(g,x0,y0,w,h,q,s,1);g.restore()};
// where flowers may grow: inside `ins` [contour, margin], never in `outs`
const plot=(X,Y,ins,outs)=>k=>{k.fillStyle='#000';if(ins){trace(k,ins[0]);k.fill();k.globalCompositeOperation='destination-out';bands(k,ins[0],[[ins[1]*2,'#000']])}else k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';for(const[O,m]of outs||[]){trace(k,O);k.fill();if(m>0)bands(k,O,[[m*2,'#000']])}};
const grow=function*(g,cx,cy,w,h,q,ins,outs,o){let X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));if(ins){const b=box(ins[0]);X=min(X,ceil(b[2]));Y=min(Y,ceil(b[3]))}const l=field(X,Y,plot(X,Y,ins,outs),q,o);yield;yield*four(g,cx,cy,w,h,l)};
// one tile, turned over at every seam
const mirror=(g,cx,cy,w,h,a,b,c)=>{for(let j=-ceil(cy/b)-1;j*b<h-cy;j++)for(let i=-ceil(cx/a)-1;i*a<w-cx;i++)c.lay(g,cx+(i+.5)*a,cy+(j+.5)*b,i&1?-1:1,j&1?-1:1)};
const nodes=function*(cx,cy,w,h,a,b,m=40){for(let j=-ceil((cy+m)/b);j*b<h-cy+m;j++)for(let i=-ceil((cx+m)/a);i*a<w-cx+m;i++)yield[i,j,cx+i*a,cy+j*b]};
// a carpet lying along the longer side of the carpet
const lie=fn=>function*(g,w,h,p,o){if(h<=w)return yield*fn(g,w,h,p,o);g.save();g.transform(0,1,1,0,0,0);yield*fn(g,h,w,p,{...o,cx:o.cy,cy:o.cx});g.restore()};
const Z=o=>min(1,max(.62,o.L/150));
/* half the field of a whole carpet, inside its frame of width b (compose.js); nothing where only a piece is shown */
const room=(o,w,h,b=70)=>o.e==1&&o.L>=140&&abs(o.cx-w/2)<1?[w/2-b*w/1100,h/2-b*w/1100]:null;

/* --- arabesque --- */
const run=(x,y,an,n,c,k=1,d=1.5)=>{const P=[[x,y]];for(let i=0;i<n;i++){x+=cos(an)*d;y+=sin(an)*d;an+=c;c*=k;P.push([x,y])}P.an=an;return P};
const bez=(a,b,c,d,n=40)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])});
const rib=(g,P,W)=>{const A=[],B=[],n=P.length-1;for(let i=0;i<=n;i++){const a=P[max(0,i-1)],b=P[min(n,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,m=W(i/n);A.push([P[i][0]+nx*m,P[i][1]+ny*m]);B.push([P[i][0]-nx*m,P[i][1]-ny*m])}g.beginPath();A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));B.reverse().forEach(([x,y])=>g.lineTo(x,y));g.closePath()};
const wire=(g,P,l)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineCap='round';g.lineJoin='round';for(const[w,c]of l){g.lineWidth=w;g.strokeStyle=c;g.stroke()}};
const horn=(g,P,w,c,q,lw=.9)=>{const t=tone(c),W=u=>w*(sin(PI*(.05+.95*u)**.72)**1.15*(1+.28*cos(u*TAU*2.5))+.07);rib(g,P,W);ink(g,t.d,q.k,lw);rib(g,P,u=>W(u)*.68);g.fillStyle=t.m;g.fill();rib(g,P,u=>W(u)*.26);g.fillStyle=t.h;g.fill()};
const ribbon=(g,P,w,c,q)=>{const t=tone(c),W=u=>w*min(1,.35+u*8,.35+(1-u)*8);rib(g,P,W);ink(g,t.d,q.k,1.1);rib(g,P,u=>W(u)-.7);g.fillStyle=t.l;g.fill();rib(g,P,u=>W(u)*.45);g.fillStyle=t.d;g.fill()};
/* a great serrated sickle leaf in two dyes, turned back on itself */
const sickle=(g,x,y,l,r,s,q,c1,c2,wd=.17)=>at(g,x,y,r,1,s,g=>{const N=26,b=l*.34,up=[],dn=[],mid=[];for(let i=0;i<=N;i++){const u=i/N,X=l*u,Y=-b*sin(PI*u)**1.1,f=(u*8)%1,m=l*wd*sin(PI*u**.8);up.push([X+l*.02*f,Y-m*(.8+.45*f)]);dn.push([X,Y+m*.72]);mid.push([X,Y])}
 const A=tone(c1),B=tone(c2),P=(a,b)=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));[...b].reverse().forEach(([x,y])=>g.lineTo(x,y));g.closePath()};
 P(up,dn);ink(g,A.d,q.k,1.3);P(up,mid);g.fillStyle=A.l;g.fill();P(mid,dn);g.fillStyle=B.m;g.fill();
 g.lineWidth=.5;g.strokeStyle=A.d;for(let i=3;i<N-1;i+=2){g.beginPath();g.moveTo(...mid[i]);g.lineTo(up[i+1][0]*.35+mid[i+1][0]*.65,up[i+1][1]*.72+mid[i+1][1]*.28);g.stroke()}
 wire(g,mid,[[1.3,q.k],[.6,A.h]]);for(let i=5;i<N-3;i+=4)dot(g,mid[i][0],mid[i][1]+l*.05*sin(PI*i/N),l*.017+.25,A.h)});
const coil=(x,y,R,d,a0,n)=>{const N=ceil(R*n*2.6);return Array.from({length:N+1},(_,i)=>{const t=i/N,r=R*(1-t*.84),a=a0+d*t*n*TAU;return[x+cos(a)*r,y+sin(a)*r]})};
/* flowers that are drawn once and kept */
const pots=new Map(),kept=(key,w,h,fn)=>{key=K+'|'+key;let c=pots.get(key);if(!c){if(pots.size>300)pots.clear();pots.set(key,c=cell(w,h,fn))}return c};
const lobe=(g,x,y,rx,ry,rot,c,k,lw)=>at(g,x,y,rot,1,1,g=>{const t=tone(c);g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);ink(g,t.d,k,lw);g.beginPath();g.ellipse(rx*.14,0,rx*.78,ry*.8,0,0,TAU);g.fillStyle=t.m;g.fill();g.beginPath();g.ellipse(rx*.42,0,rx*.4,ry*.56,0,0,TAU);g.fillStyle=t.h;g.fill()});
const rose=(g,x,y,r,rot,q,c)=>kept(['rose',r|0,q.k,c].join(),r*2.5,r*2.5,g=>{for(let i=0;i<7;i++)lobe(g,cos(i*TAU/7)*r*.6,sin(i*TAU/7)*r*.6,r*.42,r*.4,i*TAU/7,c,q.k,.9);const D=T(c,-.07,1.1);for(let i=0;i<5;i++){const a=(i+.4)*TAU/5;lobe(g,cos(a)*r*.34,sin(a)*r*.34,r*.32,r*.3,a,i%2?c:D,T(c,-.22),.7)}for(let i=0;i<3;i++){const a=i*TAU/3+.9;lobe(g,cos(a)*r*.13,sin(a)*r*.13,r*.2,r*.17,a,D,T(c,-.24),.6)}dot(g,0,0,r*.09,T(c,-.2))}).lay(g,x,y,1,1);
const pink=(g,x,y,r,rot,q,c,c2)=>at(g,x,y,rot,1,1,g=>kept(['pink',r|0,q.k,q.s,c,c2].join(),r*2.6,r*2.6,g=>{for(let i=-3;i<=3;i++)at(g,0,0,i*.3,1,1,g=>shaded(g,heart,r*(1.12-abs(i)*.05),r*.17,0,i%2?c2:c,q.k,.8));for(let i=-1;i<=1;i++)at(g,0,0,i*.36,1,1,g=>shaded(g,ogee,r*.62,r*.15,0,i?c:c2,q.k,.7));for(const s of[-1,1])leaf(g,-r*.1,0,r*.6,s*.95,s*.8,q,q.s);ogee(g,r*.32,r*.17,-r*.26);ink(g,tone(q.s).l,q.k,.8)}).lay(g,0,0));
const tulip=(g,x,y,r,rot,q,c,c2)=>at(g,x,y,rot,1,1,g=>kept(['tul',r|0,q.k,q.s,c,c2].join(),r*2.6,r*2,g=>{for(const s of[-1,1])at(g,-r*.1,0,s*.42,1,1,g=>shaded(g,ogee,r*1.05,r*.22,-r*.15,c2,q.k,.8));shaded(g,ogee,r*1.1,r*.26,-r*.3,c,q.k,.8);for(const s of[-1,1])leaf(g,-r*.3,0,r*.6,s*1.1,s*.9,q,q.s)}).lay(g,0,0));

/* --- edges --- */
const line3=(g,O,q,z=1,c=q.a,m=q.b)=>{const t=tone(c);bands(g,O,[[7,q.k],[6,t.d],[5.2,t.l],[3.9,q.k],[3,m],[1,q.k]].map(([w,c])=>[w*z,c]))};
// a crest of small split leaves standing on a contour
const crest=(g,O,st,r,q,c1,c2,side=1)=>{const c=kept(['crest',r,q.k,c1,c2].join(),r*3.2,r*3.2,g=>{g.rotate(-PI/2);for(const s of[-1,1])horn(g,run(0,0,s*.75,r*.62,-s*.13),r*.17,c2,q,.8);shaded(g,ogee,r*1.25,r*.3,-r*.1,c1,q.k,.8);dot(g,0,0,r*.16,c2)});along(O,st,(x,y,a)=>at(g,x,y,a+(side>0?0:PI),1,1,g=>c.lay(g,0,0)))};
// a ring of flowers and leaves along a contour
const wreath=function*(g,O,st,r,q,o={}){const L=[];along(O,st,(x,y,a,i)=>L.push([x,y,a,i]));let n=0;for(const[x,y,a,i]of L){for(const e of[-1,1])for(const s of[-1,1])leaf(g,x+cos(a)*e*r*.6,y+sin(a)*e*r*.6,st*.42,(e>0?a:a+PI)+s*e*.5,s*e*.7,q,s>0?q.s:q.t2);if(++n%40==39)yield}for(const[x,y,a,i]of L){i%2?palmette(g,x,y,r*1.06,a-PI/2*(o.in?-1:1),q,o.v??0):rosette(g,x,y,r*.86,8,q,a,o.w??1);if(++n%40==39)yield}};

/* --- borders across the carpet, at the distance A on both sides of the centre. Inner edge first --- */
const sides=function*(g,cx,cy,w,h,A,fn){for(const s of[1,-1]){const L=s>0?w-cx-A:cx-A;if(L<=0)continue;g.save();g.translate(cx,0);g.scale(s,1);g.translate(A,0);g.beginPath();g.rect(-1,0,L+2,h);g.clip();g.transform(0,1,1,0,0,0);yield*fn(g,h,L);g.restore();yield}};
const centred=(L,cy,st)=>cy-st*(ceil(cy/st)+1);
const plain=(g,L,y,W,q,gd)=>{g.fillStyle=q.k;g.fillRect(-9,y-.6,L+18,W+1.2);g.fillStyle=gd;g.fillRect(-9,y+.4,L+18,W-.8);under(g,-9,y,L+18,W,on(q,gd),4,.9)};

/* ================================================================ helpers of the second set */
const rot=(O,a)=>O.map(([x,y])=>[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a)]);
const put=(O,x,y,a=0)=>shift(rot(O,a),x,y);
const spin=(g,n,fn,o=0)=>{for(let i=0;i<n;i++){g.save();g.rotate((i+o)*TAU/n);fn(g,i);g.restore()}};
// closed outline from cubic pieces of its upper half, mirrored on the x axis: [[x,y],[c1],[c2],[x,y],…]
const half=(...P)=>{const o=[];for(let i=0;i+3<P.length;i+=3)bez(P[i],P[i+1],P[i+2],P[i+3],12).slice(i?1:0).forEach(e=>o.push(e));return[...o,...o.slice(1,-1).reverse().map(([x,y])=>[x,-y])]};
// a shield: scalloped foot at 0, point at l
const shield=(l,b)=>half([0,0],[l*.0,-b*.5],[l*.05,-b*.62],[l*.13,-b*.6],[l*.12,-b*1.12],[l*.4,-b*1.2],[l*.52,-b*.86],[l*.62,-b*.98],[l*.8,-b*.6],[l*.84,-b*.34],[l*.88,-b*.16],[l*.95,-b*.08],[l,0]);
// a long cartouche with pointed ends, along x
const oblong=(l,b)=>{const q=[[-l,0],[-l*.93,-b*.1],[-l*.9,-b*.3],[-l*.83,-b*.42],[-l*.84,-b*.8],[-l*.7,-b*1.02],[-l*.55,-b*.92],[-l*.4,-b*1.02],[-l*.2,-b],[0,-b]],a=half(...q),n=(a.length+2)/2,u=a.slice(0,n);return[...u,...u.slice(0,-1).reverse().map(([x,y])=>[-x,y]),...u.slice(1).map(([x,y])=>[-x,-y]),...u.slice(1,-1).reverse().map(([x,y])=>[x,-y])]};
const scallop=(R,n,d=.07)=>polar(R,t=>1-d+d*abs(cos(t*n/2))**.55);
const star=(R,n,d=.2)=>polar(R,t=>1-d+d*(1-abs(sin(t*n/2)))**1.5);
// one repeat with compartments in it: S=[{O outline in place, q dyes, x,y,a, fn(g) what fills it, e edge size}]
const tileOf=function*(a,b,q,S,o={}){const l=field(ceil(a/2),ceil(b/2),k=>{k.fillStyle='#000';k.fillRect(0,0,a/2-.5,b/2-.5);k.globalCompositeOperation='destination-out';for(const s of S){const O=put(s.O,s.x,s.y,s.a);trace(k,O);k.fill();bands(k,O,[[(s.e||1)*8+(o.gap||4),'#000']])}},q,{seed:o.seed||5,scale:o.scale||.6,big:o.big??0,gap:o.fg});yield;
 const c=cnv(ceil(a*K),ceil(b*K)),g=ctx(c);g.scale(c.width/a,c.height/b);g.translate(a/2,b/2);quad(g,g=>l.forEach(f=>f(g)));yield;
 for(const s of S){at(g,s.x,s.y,s.a||0,1,1,g=>{bed(g,s.O,s.q,3,.9);g.save();trace(g,s.O);g.clip();s.fn&&s.fn(g,s.q);g.restore();line3(g,s.O,s.q,s.e||1,s.c||s.q.a,s.m||s.q.b)});yield}
 return{lay:(g,x,y)=>g.drawImage(c,x-a/2,y-b/2,a,b)}};
// what fills a roundel: n arms of split leaves and palmettes round a flower
const arms=(g,R,n,q,v=0)=>{const w=R*.045+.5;spin(g,n,g=>{for(const s of[-1,1]){horn(g,bez([R*.2,0],[R*.42,s*R*.02],[R*.62,s*R*.1],[R*.56,s*R*.3*5/n],24),w,q.a,q);horn(g,bez([R*.5,s*R*.05],[R*.66,s*R*.06],[R*.86,s*R*.08],[R*.8,s*R*.26*6/n],24),w*.8,q.c,q);leaf(g,R*.3,s*R*.02,R*.2,s*.75,-s*.8,q,q.s)}palmette(g,R*.66,0,R*.17,0,q,v)});
 spin(g,n,g=>{rosette(g,R*.7,0,R*.075,6,q,0,1);leaf(g,R*.36,0,R*.24,0,.2,q,q.t2);rosette(g,R*.87,0,R*.045,5,q,0,0)},.5);dot(g,0,0,R*.26,q.d);rosette(g,0,0,R*.24,12,q,0,v)};
// what fills a shield of length l, half width b
const crestIn=(g,l,b,q,v=0)=>{wire(g,[[l*.1,0],[l*.86,0]],[[1.7,q.k],[.8,q.s]]);for(const s of[-1,1]){horn(g,bez([l*.14,0],[l*.1,s*b*.7],[l*.5,s*b*1.1],[l*.56,s*b*.45],22),b*.07+.5,q.a,q);horn(g,bez([l*.42,0],[l*.56,s*b*.2],[l*.8,s*b*.62],[l*.84,s*b*.12],20),b*.055+.4,q.c,q);leaf(g,l*.17,0,b*.5,s*.9,-s*.8,q,q.s);rosette(g,l*.26,s*b*.56,b*.13+.4,6,q,0,2)}palmette(g,l*.45,0,b*.42,0,q,v);rosette(g,l*.75,0,b*.13+.5,6,q,0,1);rosette(g,l*.13,0,b*.12+.4,6,q,0,0)};
const longIn=(g,l,b,q,v=0)=>{for(const e of[-1,1])at(g,0,0,0,e,1,g=>{wire(g,[[0,0],[l*.84,0]],[[1.7,q.k],[.8,q.s]]);for(const s of[-1,1]){horn(g,bez([l*.12,0],[l*.2,s*b*.9],[l*.5,s*b*.9],[l*.48,s*b*.3],22),b*.07+.5,q.a,q);horn(g,bez([l*.42,0],[l*.55,s*b*.75],[l*.8,s*b*.7],[l*.76,s*b*.15],20),b*.055+.4,q.c,q);leaf(g,l*.2,0,b*.5,s*.7,-s*.8,q,q.s);rosette(g,l*.34,s*b*.62,b*.12+.4,6,q,0,2)}palmette(g,l*.6,0,b*.34,0,q,1)});rosette(g,0,0,b*.44,10,q,0,v)};
const across=function*(cx,cy,w,h,a,b){for(let j=-ceil(cy/b+.5);j*b-b/2<h-cy;j++)for(let i=-ceil(cx/a+.5);i*a-a/2<w-cx;i++)if(cx+i*a+a/2>0&&cy+j*b+b/2>0)yield[i,j,cx+i*a,cy+j*b]};

/* ================================================================ 1 the compartment carpets of the first Safavid court */
designs['safavid-compartment']={fa:'قاب‌قابی صفوی',en:'Safavid compartment',from:'Tabriz',tone:['red','navy','ivory','copper','cream'],
 dyes:[{k:'#1D070B',f:'#6A0F1D',g:'#9A1B2B',t:'#AD2A38',u:'#841424',d:'#14274A',a:'#EBCB8E',b:'#D9862F',c:'#6FA3B4',s:'#C99A54',t2:'#5E7F5C',i:'#F7EBD0'},
  {k:'#060B1C',f:'#13224C',g:'#1A2F66',t:'#25407F',u:'#132452',d:'#0E1A3C',a:'#EAD3A0',b:'#B9362F',c:'#5FB0B4',s:'#B79A58',t2:'#4C7F8C',i:'#F6EDD6'},
  {k:'#2B1A18',f:'#22483F',g:'#EADDC0',t:'#F3E9D2',u:'#DDCCA8',d:'#1E4A44',a:'#9E2430',b:'#C9862E',c:'#2C5A7C',s:'#5D7F5A',t2:'#A9884E',i:'#FBF5E4'},
  {k:'#260E07',f:'#7A3012',g:'#B9561F',t:'#C96A30',u:'#A24717',d:'#5A1C10',a:'#F2D9A4',b:'#1F4560',c:'#7FB3A4',s:'#EAB863',t2:'#6E7F42',i:'#FBF0D8'},
  {k:'#2B1A18',f:'#22483F',g:'#EADDC0',t:'#F3E9D2',u:'#DDCCA8',d:'#1E4A44',a:'#9E2430',b:'#C9862E',c:'#2C5A7C',s:'#5D7F5A',t2:'#A9884E',i:'#FBF5E4'}],
 draw:lie(function*(g,w,h,p,o){const faint=o.v==4;if(faint)o={...o,v:2,seed:6};const{cx,cy,v}=o,z=Z(o);
  if(v==0){const S=300*z,A=on(p,'#16294E',{b:'#B8283A'}),B=on(p,'#EADBB8',{k:p.k,a:'#A8202E',b:'#1F3E6A',c:'#C98B3A',s:'#5D7F5A',t2:'#8A9FA0'}),C=on(p,'#D08A2C',{a:'#7C1424',b:'#1B3560',c:'#F4E4BC',s:'#5A5A26',t2:'#8A4A1C'}),D=on(p,'#2E6E6C',{b:'#A8202E',s:'#D9C48C'}),l=S*.192,b=S*.09,H=[];
   for(let i=0;i<8;i++){const a=i*TAU/8,r=S*.302;H.push({O:shield(l*(i%2?1.02:1),b),x:r*cos(a),y:r*sin(a),a,q:i%2?C:B,e:.72,fn:(g,q)=>crestIn(g,l,b,q,i%2)})}
   for(const x of[-1,1])for(const y of[-1,1])H.push({O:star(S*.2,8,.2),x:x*S/2,y:y*S/2,q:D,e:.8,fn:(g,q)=>arms(g,S*.185,8,q,1)});
   H.push({O:scallop(S*.295,16),x:0,y:0,q:A,e:1,fn:(g,q)=>arms(g,S*.275,8,q,0)});
   flood(g,w,h,p);const t=yield*tileOf(S,S,p,H,{scale:.55*z,seed:4});for(const[,,x,y]of across(cx,cy,w,h,S,S))t.lay(g,x,y);yield;
   for(const[,,x,y]of across(cx,cy,w,h,S,S)){rosette(g,x+S/2,y,5,8,p,0,0);rosette(g,x,y+S/2,5,8,p,0,0)}yield}
  if(v==1){const S=286*z,b2=S*sqrt(3),A=on(p,'#A32A2C',{b:'#17305E',c:'#E2A33F'}),B=on(p,'#2F8C94',{b:'#A32A2C',c:'#F0D79A',s:'#E8DDB0',t2:'#1C4F66'}),C=on(p,'#E9DCBC',{a:'#A32A2C',b:'#23457C',c:'#C08A34',s:'#4C7F6A',t2:'#8A9FA0'}),l=S*.2,b=S*.105,H=[];
   for(const[X,Y]of[[0,0],[-S/2,-b2/2],[S/2,-b2/2],[-S/2,b2/2],[S/2,b2/2]]){for(let i=0;i<6;i++){const a=i*TAU/6,r=S*.292;H.push({O:shield(l,b),x:X+r*cos(a),y:Y+r*sin(a),a,q:B,e:.75,fn:(g,q)=>crestIn(g,l,b,q,1)})}
    H.push({O:star(S*.285,12,.13),x:X,y:Y,q:A,e:1,fn:(g,q)=>arms(g,S*.255,6,q,0)})}
   for(const[X,Y]of[[0,0],[-S/2,-b2/2],[S/2,-b2/2],[-S/2,b2/2],[S/2,b2/2]])for(const s of[-1,1])H.push({O:scallop(S*.135,6,.16),x:X,y:Y+s*S/sqrt(3),q:C,e:.7,fn:(g,q)=>arms(g,S*.13,6,q,1)});
   flood(g,w,h,p);const t=yield*tileOf(S,b2,p,H,{scale:.55*z,seed:9});for(const[,,x,y]of across(cx,cy,w,h,S,b2))t.lay(g,x,y);yield}
  if(v==2){const R=168*z,A=on(p,'#1F5148',{a:'#EBDCB4',b:'#A32A34',c:'#D79A3C',s:'#9DB38A',t2:'#5C8A78',i:'#F8EFD8'}),B=on(p,'#A52B36',{a:'#F0DDB0',b:'#1D4A48',c:'#E0A545',s:'#DDB878',t2:'#6F8A66',i:'#F8EFD8'}),C=on(p,'#D39A3A',{a:'#7E1A28',b:'#1D4A48',c:'#F8EACB',s:'#5B6A2C',t2:'#94591E'}),l=86*z,b=28*z,n=16;flood(g,w,h,p);
   const M=scallop(R,24,.05),Q=[];for(let i=0;i<n;i++){const a=i*TAU/n,r=(i%2?176:182)*z;Q.push({O:i%2?oblong(38*z,25*z):shield(l,b),x:(r+(i%2?40*z:0))*cos(a),y:(r+(i%2?40*z:0))*sin(a),a,q:i%2?C:B})}
   for(let i=0;i<n;i++){const a=(i+.0)*TAU/n;Q.push({O:i%2?star(42*z,8,.2):scallop(27*z,8,.12),x:(i%2?332:316)*z*cos(a),y:(i%2?332:316)*z*sin(a),a,q:i%2?A:C,st:1+i%2})}
   // only whole stars: those above and below would run under the border
   const F=room(o,w,h);if(F)for(let i=Q.length-1;i>=n;i--)if(abs(Q[i].y)+44*z>F[1])Q.splice(i,1);
   yield*grow(g,cx,cy,w,h,faint?{...p,a:'#C98C84',b:'#D2AE74',c:'#8FA6AE',s:'#A3B296',t2:'#BBB08C',k:'#A08F78'}:{...p,a:'#B23A44',b:'#D39A3A',c:'#2F6386',s:'#5F8560',t2:'#A9884E',k:'#3A2620'},null,[[M,9],...Q.map(s=>[put(s.O,s.x,s.y,s.a),6])],{seed:6,scale:.72*z,big:.5});
   g.save();g.translate(cx,cy);const D=[cell(l*2.3,b*2.8,g=>{const O=shift(shield(l,b),-l/2,0);bed(g,O,B);g.save();g.translate(-l/2,0);crestIn(g,l,b,B,0);g.restore();line3(g,O,B,.85)}),cell(90*z,64*z,g=>{const O=oblong(38*z,25*z);bed(g,O,C);longIn(g,38*z,25*z,C,0);line3(g,O,C,.8)}),cell(100*z,100*z,g=>{const O=star(42*z,8,.2);bed(g,O,A);arms(g,39*z,8,A,1);line3(g,O,A,.8)}),cell(64*z,64*z,g=>{const O=scallop(27*z,8,.12);bed(g,O,C);arms(g,26*z,8,C,0);line3(g,O,C,.7)})];yield;
   Q.forEach((s,i)=>at(g,s.x,s.y,s.a,1,1,g=>s.st?D[s.st>1?2:3].lay(g,0,0):i%2?D[1].lay(g,0,0):D[0].lay(g,l/2,0)));bed(g,M,A);arms(g,R*.93,12,A,0);yield*wreath(g,scallop(R*.9,24,.05),17*z,6*z,A);line3(g,M,A,1.25);g.restore();yield}
  if(v==3){const S=304*z,A=on(p,'#5E1B1A',{b:'#D08A3C',c:'#7FB3A4',s:'#C99A54'}),B=on(p,'#1F4A60',{b:'#C4552A',c:'#EBC27A',s:'#A9C0A0',t2:'#4F8A92'}),C=on(p,'#F0E0BC',{a:'#A33A1C',b:'#1F4A60',c:'#C98B3A',s:'#5D7F5A',t2:'#A9884E'}),H=[],l=S*.205,b=S*.092;
   for(const s of[-1,1]){H.push({O:oblong(l,b),x:s*S/2,y:0,a:PI/2,q:C,e:.8,fn:(g,q)=>longIn(g,l,b,q,1)});H.push({O:oblong(l,b),x:0,y:s*S/2,a:0,q:C,e:.8,fn:(g,q)=>longIn(g,l,b,q,1)});for(const y of[-1,1])H.push({O:polar(S*.225,t=>.72+.28*abs(cos(t*2))**.5),x:s*S/2,y:y*S/2,q:A,e:.9,fn:(g,q)=>arms(g,S*.2,4,q,1)})}
   H.push({O:star(S*.375,8,.24),x:0,y:0,q:B,e:1.1,fn:(g,q)=>{arms(g,S*.33,8,q,0)}});
   flood(g,w,h,p);const t=yield*tileOf(S,S,p,H,{scale:.55*z,seed:12});for(const[,,x,y]of across(cx,cy,w,h,S,S))t.lay(g,x,y);yield}
 })};

/* ================================================================ 2 old Tabriz: the ground is nothing but split-leaf arabesque */
// one lobe of an arabesque leaf: swells soon, runs out into a long curled point; io = more belly on one side
const lobeW=(P,w,k=1)=>u=>k*w*(min(1,u*7+.25)*(1-u)**.75*(1+.9*sin(PI*min(1,u*1.9)))+.045);
const eslim=(g,x,y,an,L,w,c1,c2,q,s=1)=>{const n=L/1.5,P=run(x,y,an,n,s*.55/n,1+3.1/n),R=run(x+cos(an)*w*.7,y+sin(an)*w*.7,an-s*.75,n*.62,-s*.9/n,1+4.6/n),A=tone(c1),B=tone(c2),W=lobeW(P,w*.62),V=lobeW(R,w*.5);
 rib(g,R,V);g.lineJoin='round';g.strokeStyle=q.k;g.lineWidth=2.2;g.stroke();rib(g,P,W);g.stroke();rib(g,R,V);g.fillStyle=A.d;g.fill();rib(g,P,W);g.fill();rib(g,R,u=>V(u)*.78);g.fillStyle=A.l;g.fill();rib(g,P,u=>W(u)*.8);g.fill();
 // the inlay, in the second dye
 const cut=(P,W,a,z)=>{const m=P.slice(floor(P.length*a),floor(P.length*z)),n=m.length-1;rib(g,m,u=>W(a+(z-a)*u)*.42*min(1,u*5,(1-u)*4));ink(g,B.m,A.o,.6);wire(g,m.slice(floor(n*.15),ceil(n*.8)),[[.55,B.h]])};cut(R,V,.12,.72);cut(P,W,.14,.74);
 for(const u of[.2,.36,.5]){const m=P[floor(P.length*u)];dot(g,m[0],m[1],w*.075+.35,B.h)}
 // the bud where the leaf parts
 dot(g,x,y,w*.42+.6,q.k);dot(g,x,y,w*.42,A.l);dot(g,x,y,w*.22,B.m)};
// a leaf that leaves a ribbon at t, on side s, along it or against it
const off=(g,P,t,s,L,w,c1,c2,q,back=0,turn=.42)=>{const i=max(1,min(P.length-2,floor(P.length*t))),a=P[i-1],b=P[i+1],A=atan2(b[1]-a[1],b[0]-a[0])+(back?PI:0),e=back?-s:s;eslim(g,P[i][0],P[i][1],A+e*turn,L,w,c1,c2,q,e)};
designs['tabriz-arabesque']={fa:'اسلیمی تبریز کهن',en:'Old Tabriz arabesque',from:'Tabriz',tone:['blue','ivory','green','purple','emerald'],
 dyes:[{k:'#070C22',f:'#142C72',g:'#1C3F98',t:'#2A50AD',u:'#15327F',d:'#101F54',a:'#F0D9A2',b:'#C8443A',c:'#6FB4CE',s:'#5F86C8',t2:'#3E66B8',i:'#F8EED6'},
  {k:'#2A1712',f:'#7A2018',g:'#EDE0C4',t:'#F5ECD8',u:'#E0D0AC',d:'#7A2018',a:'#B2382A',b:'#24507A',c:'#D39A40',s:'#B9A67C',t2:'#C9B68E',i:'#FCF7E8'},
  {k:'#06170F',f:'#114432',g:'#1B6547',t:'#277857',u:'#125238',d:'#0B3425',a:'#EED49A',b:'#C8582E',c:'#A9CFA0',s:'#4C9A72',t2:'#368460',i:'#F8EED4'},
  {k:'#160A20',f:'#432058',g:'#5E2E78',t:'#6F3E8A',u:'#4E2466',d:'#2E123F',a:'#EFCF9C',b:'#C93F62',c:'#B4A8E6',s:'#8E62A8',t2:'#7A4E96',i:'#F8EADA'},
  {k:'#06170F',f:'#114432',g:'#1B6547',t:'#277857',u:'#125238',d:'#0B3425',a:'#EED49A',b:'#C8582E',c:'#A9CFA0',s:'#4C9A72',t2:'#368460',i:'#F8EED4'}],
 draw:lie(function*(g,w,h,p,o){const great=o.v==4;if(great)o={...o,v:2,seed:6};const{cx,cy,v}=o,z=Z(o);flood(g,w,h,p,4,.8);const lt=v==1,soft={...p,a:T(p.g,lt?-.1:.12),b:p.s,c:p.t2,i:T(p.g,lt?-.14:.17),k:T(p.g,lt?-.2:-.12)};
  const line=(k,P,W)=>{k.beginPath();P.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.lineWidth=W;k.lineCap='round';k.stroke()};
  const tile=function*(a,b,L,draw,sc=.62){const l=field(ceil(a),ceil(b),k=>{k.fillStyle='#000';k.fillRect(0,0,a-1,b-1);k.globalCompositeOperation='destination-out';for(const[P,W]of L)line(k,P,W)},soft,{seed:5+v,scale:sc*z,big:0});yield;const c=cell(a,b,g=>{g.translate(-a/2,-b/2);l.forEach(f=>f(g))});yield;const d=cell(a*2,b*2,g=>quad(g,g=>draw(g)));yield;mirror(g,cx,cy,w,h,a,b,c);yield;return d};
  if(v==0){const a=162*z,b=135*z,P=bez([0,b],[a*.66,b*1.0],[a*.34,b*0],[a,0]);
   const d=yield*tile(a,b,[[P,20*z]],g=>{for(const[t,s,L,wd,c,e,k]of[[.13,-1,72,15,p.c,p.b,0],[.36,-1,92,20,p.a,p.b,0],[.64,-1,92,20,p.a,p.b,1],[.87,-1,72,15,p.c,p.b,1],[.24,1,60,13,p.b,p.a,0],[.76,1,60,13,p.b,p.a,1]])off(g,P,t,s,L*z,wd*z,c,e,p,k);ribbon(g,P,5*z,p.a,p);const m=P[20];palmette(g,m[0],m[1],19*z,-.75,p,1)});
   for(const[,,x,y]of across(cx,cy,w,h,a*2,b*2))d.lay(g,x,y);yield;
   const st=cell(110*z,110*z,g=>{const O=star(38*z,8,.2),q=on(p,p.d,{s:p.c});bed(g,O,q);arms(g,36*z,8,q,1);line3(g,O,q,.9)}),kn=cell(90*z,70*z,g=>{for(const s of[-1,1])palmette(g,s*17*z,0,20*z,s>0?0:PI,p,0);rosette(g,0,0,10*z,8,p,0,1)});
   for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,60))((i+j)&1?kn:st).lay(g,x,y);yield}
  if(v==1){const a=172*z,b=150*z,R=56*z,X=a*.53,Y=b*.46,C=coil(X,Y,R,1,PI*.9,1.5),s0=C[0],S=[...bez([0,b],[a*.02,b*.86],[s0[0]-3*z,s0[1]+34*z],s0,24),...C.slice(1)];
   const d=yield*tile(a,b,[[S,15*z],[coil(X,Y,R*.95,1,PI*.9,1),20*z]],g=>{for(const[t,s,L,wd,c,e]of[[.12,1,60,14,p.b,p.a],[.26,-1,74,17,p.a,p.c],[.4,-1,80,18,p.b,p.a],[.5,-1,66,15,p.c,p.b],[.6,-1,56,13,p.a,p.c],[.47,1,40,10,p.c,p.a],[.72,1,34,9,p.b,p.c]])off(g,S,t,s,L*z,wd*z,c,e,p,0);ribbon(g,S,4.4*z,p.a,p);const E=S[S.length-1];palmette(g,E[0]-2*z,E[1],20*z,-2.4,p,1)});
   for(const[,,x,y]of across(cx,cy,w,h,a*2,b*2))d.lay(g,x,y);yield;
   for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,50)){if(j&1){for(const s of[-1,1])palmette(g,x,y+s*16*z,21*z,s*PI/2,p,2);for(const s of[-1,1])palmette(g,x+s*13*z,y,15*z,s>0?0:PI,p,1);rosette(g,x,y,10*z,10,p,0,0)}else{const O=star(26*z,8,.22);at(g,x,y,0,1,1,g=>{bed(g,O,on(p,p.a,{a:p.i}));rosette(g,0,0,17*z,12,{...p,a:p.i},0,0);line3(g,O,p,.8,p.c,p.b)})}}yield}
  if(v==2){const F=!great&&room(o,w,h),z=Z(o)*(F?.69:1),n=8,H=PI/n,pt=(r,s)=>[r*z*cos(H),s*r*z*sin(H)],ps=(r,a)=>[r*z*cos(a),r*z*sin(a)],arcs=[];for(const s of[-1,1]){arcs.push([bez(ps(150,0),ps(190,s*.02),ps(222,s*H*.55),pt(262,s)),p.a,5,s,0]);arcs.push([bez(pt(150,s),ps(195,s*H*.98),ps(238,s*H*.5),ps(272,0)),p.c,4.4,s,1]);arcs.push([great?bez(pt(262,s),ps(302,s*H*.98),ps(330,s*H*.45),ps(392,0)):bez(pt(262,s),ps(318,s*H*1.22),ps(368,s*H*.72),ps(392,0)),p.a,5,s,2])}
   const X=max(cx,w-cx),Y=max(cy,h-cy),M=scallop(150*z,16,.06),l=field(ceil(X),ceil(Y),k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';k.beginPath();k.arc(0,0,164*z,0,TAU);k.fill();for(let i=0;i<n;i++){k.save();k.rotate(i*TAU/n);arcs.forEach(e=>line(k,e[0],16*z));k.restore()}},soft,{seed:7,scale:.72*z,big:.3});yield;yield*four(g,cx,cy,w,h,l);
   const c=cell(300*z,330*z,g=>{g.translate(-270*z,0);for(const[P,,,s,k]of arcs){if(k==0){off(g,P,.45,s,58*z,14*z,p.b,p.a,p,0);off(g,P,.75,-s,52*z,13*z,p.a,p.b,p,1)}if(k==1){off(g,P,.35,-s,40*z,10*z,p.c,p.b,p,0)}if(k==2){off(g,P,.2,s,62*z,15*z,p.c,p.b,p,0);off(g,P,.5,s,74*z,17*z,p.a,p.b,p,0);off(g,P,.62,-s,58*z,14*z,p.b,p.a,p,1)}}});yield;
   const e=cell(300*z,330*z,g=>{g.translate(-270*z,0);for(const[P,f,wd]of arcs)ribbon(g,P,wd*z,f,p);palmette(g,205*z,0,17*z,0,p,1);palmette(g,284*z,0,27*z,0,p,0);palmette(g,398*z,0,24*z,0,p,1)}),f=cell(70*z,70*z,g=>{palmette(g,0,0,24*z,0,p,2)});yield;
   const D=on(p,p.d),st=g=>{spin(g,n,g=>c.lay(g,270*z,0));spin(g,n,g=>e.lay(g,270*z,0));spin(g,n,g=>f.lay(g,266*z,0),.5);bed(g,M,D);arms(g,138*z,12,D,0);line3(g,M,D,1.5)};
   // a quarter of a smaller star answers it from every corner
   if(F)for(const s of[1,-1])for(const t of[1,-1]){at(g,cx+s*F[0],cy+t*F[1],0,.74*s,.74*t,st);yield}
   at(g,cx,cy,0,1,1,st);yield}
  if(v==3){const a=128*z,b=92*z,W=s=>Array.from({length:81},(_,i)=>{const t=i/80;return[a*2*t-a,s*cos(t*TAU)*b*.5]}),A=W(1),B=W(-1);
   const l=field(ceil(a),ceil(b),k=>{k.fillStyle='#000';k.fillRect(0,0,a-1,b-1);k.globalCompositeOperation='destination-out';for(const P of[A,B])for(const y of[0,b*2])line(k,P.map(([x,Y])=>[x,Y+y]),20*z)},soft,{seed:8,scale:.62*z,big:0});yield;const c=cell(a,b,g=>{g.translate(-a/2,-b/2);l.forEach(f=>f(g))});mirror(g,cx,cy,w,h,a,b,c);yield;
   const lf=cell(a*2,b*2,g=>quad(g,g=>{off(g,A.slice(40),.36,1,66*z,16*z,p.a,p.b,p,1);off(g,A.slice(40),.66,1,54*z,13*z,p.b,p.a,p,0)})),rb=cell(a*2+4,b*1.3,g=>{ribbon(g,A,4.6*z,p.a,p);ribbon(g,B,4.6*z,p.c,p);for(const e of[-1,1])rosette(g,e*a/2,0,10*z,8,p,0,1)}),fl=cell(a,b*1.3,g=>{for(const s of[-1,1])palmette(g,0,s*12*z,18*z,s*PI/2,p,0);rosette(g,0,0,8*z,8,p,0,0)});yield;
   const all=[...across(cx,cy,w+a*2,h,a*2,b)].map(([i,j,x,y])=>[x-(j&1?a:0),y]);for(const[x,y]of all)lf.lay(g,x,y);yield;for(const[x,y]of all)rb.lay(g,x,y);yield;for(const[x,y]of all)fl.lay(g,x,y);yield}
 })};

/* ================================================================ 3 the hall carpet: two round medallions, a pool between them */
const ripple=(g,O,q,z,n=5)=>{const b=box(O),m=[(b[0]+b[2])/2,(b[1]+b[3])/2];for(let i=1;i<=n;i++){const s=1-i*.15;bands(g,O.map(([x,y])=>[m[0]+(x-m[0])*s,m[1]+(y-m[1])*s]),[[1.6*z,T(q.g,-.05)],[.7*z,T(q.g,i%2?.1:.05)]])}};
const fish=(g,x,y,l,r,s,q,c)=>at(g,x,y,r,1,s,g=>{const t=tone(c),P=bez([0,0],[l*.35,-l*.2],[l*.7,l*.12],[l,0],20);rib(g,P,u=>l*.15*sin(PI*u**.65)**.8*(u>.86?.6:1)+.2);ink(g,t.m,q.k,.9);for(const e of[-1,1]){g.beginPath();g.moveTo(l*.95,0);g.quadraticCurveTo(l*1.1,e*l*.04,l*1.24,e*l*.17);g.quadraticCurveTo(l*1.1,e*l*.15,l*.95,0);ink(g,t.d,q.k,.7)}rib(g,P.slice(3,15),u=>l*.05*sin(PI*u));g.fillStyle=t.h;g.fill();dot(g,l*.11,-l*.035,l*.022+.2,q.k)});
const sunring=function*(g,R,q,v,z){const n=[24,16,20,16][v];yield*lotus(g,[{n,r:R,r0:R*.6,w:R*2.5/n,f:q.b,e:q.a,m:2,in:R*.72},{n,o:.5,r:R*.86,r0:R*.5,w:R*2.2/n,f:q.d,e:q.c,m:1,in:R*.6},{n:n/2,r:R*.68,r0:R*.3,w:R*3.4/n,f:q.b,e:q.a,m:1,in:R*.42}],q);dot(g,0,0,R*.42,q.d);arms(g,R*.42,8,q,0)};
designs['hall-two-medallions']={fa:'تالاری دو ترنج و حوض',en:'Hall carpet, two medallions',from:'Tabriz',tone:['turquoise','red','saffron','grey'],
 dyes:[{k:'#052026',f:'#0B4A54',g:'#12707A',t:'#1D8088',u:'#0B5C67',d:'#0B3A46',a:'#F3DDA8',b:'#B8392E',c:'#E6A544',s:'#8FC4B0',t2:'#3E9A92',i:'#FBF1DA'},
  {k:'#1C070A',f:'#6E1018',g:'#A4202A',t:'#B52F38',u:'#8C161F',d:'#3E0A12',a:'#F0D6A0',b:'#1E3F6E',c:'#E08E3A',s:'#D2A25C',t2:'#C25A48',i:'#FAEFD8'},
  {k:'#2B1807',f:'#6E4208',g:'#D9981E',t:'#E4A834',u:'#C68612',d:'#7A3A10',a:'#FBE9BE',b:'#8E1F2A',c:'#1E5A66',s:'#8A5A12',t2:'#B4761A',i:'#FFF7E0'},
  {k:'#15171C',f:'#3A424E',g:'#8A93A0',t:'#99A2AE',u:'#79828F',d:'#2C3440',a:'#F2E6CE',b:'#A23340',c:'#D8A85C',s:'#C9CFCF',t2:'#5E6A78',i:'#FBF6EA'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),R=[176,184,172,178][v]*z,D=[470,500,490,480][v]*z,W=p.g;
  const M=[scallop(R,24,.045),star(R*1.06,16,.13),scallop(R,12,.09),tip(contour(R*1.02,R*.98,5,.3,1.35),12*z,12*z,16*z)][v],N=O=>O.map(([x,y])=>[x*.62,y*.62]);
  const water=on(p,['#7FCBD0','#2E86A8','#8ECFC4','#4FA0B8'][v],{a:p.i,b:'#C4472E',c:'#F0B24A',k:p.k}),P=[oblong(52*z,86*z),polar(74*z,t=>.74+.26*abs(cos(t*2))**.5),put(oblong(98*z,50*z),0,0,PI/2),star(80*z,8,.22)][v];
  // both sides of the centre carry a pool and then the second medallion
  flood(g,w,h,p,5,.9);const A=[];for(const s of[-1,1]){A.push([shift(P,s*D/2,0),11*z]);A.push([shift(M,s*D,0),10*z])}
  const crn=[];for(const s of[-1,1])for(const e of[-1,1])crn.push(shift(scallop(46*z,8,.13),s*D/2,e*(150*z)));
  yield*grow(g,cx,cy,w,h,{...p,...(v==3?{a:p.i}:{})},null,[[M,12*z],...A,...crn.map(O=>[O,7*z])],{seed:[4,8,11,6][v],scale:[.62,.7,.6,.66][v]*z,big:[.4,.2,.5,.3][v]});yield;
  const q=on(p,[p.d,p.d,'#F6E6BE',p.d][v],v==2?{a:p.b,b:p.c,c:'#D98A24',d:'#7A1A24',s:'#8A6A24'}:{}),m=cell(R*2.5,R*2.5,g=>{bed(g,M,q)});
  const med=function*(g){m.lay(g,0,0);yield*sunring(g,R*.9,q,v,z);const O=M.map(([x,y])=>[x*.945,y*.945]);beads(g,O,5*z,.95*z,q.i,0);line3(g,M,q,1.5*z)};
  g.save();g.translate(cx,cy);yield*med(g);
  // the second one is the first again
  const c=cnv(ceil(R*2.3*K),ceil(R*2.3*K)),b=ctx(c);b.scale(K,K);b.translate(R*1.15,R*1.15);if(w-cx>D-R*1.1||cx>D-R*1.1)yield*med(b);yield;for(const s of[-1,1])g.drawImage(c,s*D-R*1.15,-R*1.15,R*2.3,R*2.3);yield;
  const pool=cell(230*z,250*z,g=>{bed(g,P,on(water,p.b,{}));const I=P.map(([x,y])=>[x*.86,y*.86]);wreath(g,P.map(([x,y])=>[x*.93,y*.93]),9*z,3*z,p).next();trace(g,I);g.fillStyle=water.g;g.fill();g.save();g.clip();ripple(g,I,water,z,5);
    const F=water.b,G=water.c;for(const s of[-1,1])for(const e of[-1,1]){if(v==0||v==2)fish(g,s*20*z,e*36*z,24*z,e*PI/2-s*e*.12,s*e,water,s*e>0?F:G);else fish(g,s*18*z,e*32*z,25*z,atan2(e,s)+PI*.55,1,water,s*e>0?F:G)}
    rosette(g,0,0,17*z,12,{...water,a:p.i,b:p.b,c:p.c},0,0);for(let i=0;i<8;i++)leaf(g,cos(i*TAU/8)*16*z,sin(i*TAU/8)*16*z,11*z,i*TAU/8,.3,{...p,k:p.k},v==0?'#2F7F6A':'#3E8E72');g.restore();line3(g,I,p,.8*z);line3(g,P,p,1.15*z)});yield;
  for(const s of[-1,1]){pool.lay(g,s*D/2,0)}
  const cr=cell(110*z,110*z,g=>{const O=scallop(46*z,8,.13),Q=on(p,p.b,{b:p.d,d:p.d});bed(g,O,Q);arms(g,43*z,8,Q,1);line3(g,O,Q,.9*z)});crn.forEach((O,i)=>cr.lay(g,(i>1?1:-1)*D/2,(i%2?1:-1)*150*z));g.restore();yield})};

/* ================================================================ 4 Herat: huge palmettes and cloud bands */
// the great palmette, faces along r. c: rim, body, heart, core
const great=(g,x,y,r,rt,q,c,v=0)=>at(g,x,y,rt,1,1,g=>kept(['great',r|0,v,q.k,q.s,...c].join(),r*2.7,r*2.7,g=>{const[R,B,H,C]=c,n=[7,6,8][v],b=tone(B),hh=tone(H),I=q.i;g.translate(-r*.18,0);
 for(const s of[-1,1]){leaf(g,-r*.05,s*r*.04,r*.95,s*2.5,-s*1.1,q,q.t2);leaf(g,0,s*r*.05,r*1.05,s*2.02,-s*1,q,q.s)}
 // a flaming rim, each tongue with teeth
 for(let i=n;i>=0;i--)for(const s of i?[-1,1]:[1])at(g,0,0,s*i*2.0/n,1,1,g=>{const l=r*(1.17-.42*(i/n)**1.3);for(const e of[-1,1])at(g,l*.45,0,e*.3,1,1,g=>shaded(g,ogee,l*.44,r*.085,0,i%2?q.t2:q.s,q.k,.8));shaded(g,ogee,l,r*(v==1?.17:.14),r*.2,R,q.k,1.1)});
 // the body: a heart drawn out to a point
 const O=k=>half([-r*.12*k,0],[-r*.2*k,-r*.34*k],[r*.02,-r*.66*k],[r*.3*k,-r*.56*k],[r*.5*k,-r*.5*k],[r*.62*k,-r*.26*k],[r*.84*k,0]);
 trace(g,O(1));ink(g,b.d,q.k,1.5);trace(g,O(.93));g.fillStyle=b.l;g.fill();trace(g,O(.84));ink(g,b.m,q.k,.7);g.save();trace(g,O(.82));g.clip();
 for(let i=0;i<=6;i++)for(const s of i?[-1,1]:[1])at(g,-r*.06,0,s*i*.3,1,1,g=>shaded(g,petal,r*(.82-.045*i),r*.062,r*.2,i%2?B:b.h,b.o,.5));g.restore();
 beads(g,O(.885),max(2.4,r*.085),r*.014+.35,q.k,0);
 trace(g,O(.6));ink(g,hh.d,q.k,1.1);trace(g,O(.545));g.fillStyle=H;g.fill();under(g,0,0,0,0,q,3,.001);
 for(let i=2;i>=0;i--)for(const s of i?[-1,1]:[1])at(g,-r*.02,0,s*i*.42,1,1,g=>shaded(g,ogee,r*(.47-.07*i),r*.085,0,i%2?I:C,q.k,.8));
 for(const s of[-1,1])horn(g,run(-r*.05,0,s*1.15,r*.36,-s*1.9/(r*.36)),r*.05,I,q,.8);
 rosette(g,r*.02,0,r*.115+.6,8,{...q,a:I,b:C},0,0)}).lay(g,0,0));
// a cloud band: an omega of ribbon with curled ends and small flames
const cloud=(g,x,y,s,r,q,c)=>at(g,x,y,r,1,1,g=>kept(['cloud',s|0,q.k,q.b,c].join(),s*3,s*2.4,g=>{const d=s/24,A=run(0,-s*.55,0,27,1/12,1,d),e=run(...A[A.length-1],A.an,30,-.115,1.022,d),P=[...A,...e.slice(1)],F=[...P.slice(1).reverse().map(([x,y])=>[-x,y]),...P],t=tone(c),n=F.length-1,W=u=>s*.095*min(1,.3+min(u,1-u)*7),E=P[P.length-1];
 for(const[a,l]of[[-.62,.4],[0,.52],[.62,.4]])at(g,sin(a)*s*.56,-cos(a)*s*.56,a-PI/2,1,1,g=>shaded(g,ogee,s*l*.62,s*.085,-s*.03,q.b,q.k,1));
 for(const m of[-1,1]){const k=P[29];horn(g,run(k[0]*m,k[1],m>0?1.5:PI-1.5,s*.3/1.5,m*.12),s*.055,q.b,q,1)}
 rib(g,F,W);ink(g,t.d,q.k,1.5);rib(g,F,u=>W(u)*.76);g.fillStyle=t.l;g.fill();rib(g,F,u=>W(u)*.34);g.fillStyle=q.c;g.fill();for(const m of[-1,1]){dot(g,E[0]*m,E[1],s*.075,q.k);dot(g,E[0]*m,E[1],s*.055,t.l)}for(let i=8;i<n-6;i+=6)dot(g,F[i][0],F[i][1],s*.016+.3,t.h)}).lay(g,0,0));
// motifs of one quarter; the fine field keeps clear of them
const DR={G:(g,q,[,x,y,r,a,c,v])=>great(g,x,y,r,a,q,c,v),C:(g,q,[,x,y,r,a,c])=>cloud(g,x,y,r,a,q,c),K:(g,q,[,x,y,l,a,s,c1,c2])=>{sickle(g,x,y,l,a,s,q,c1,c2,.13);rosette(g,x+cos(a)*l*.04,y+sin(a)*l*.04,l*.075+1,6,q,0,1)},P:(g,q,[,x,y,r,a,v])=>palmette(g,x,y,r,a,q,v),R:(g,q,[,x,y,r,n,v])=>rosette(g,x,y,r,n,q,0,v),W:(g,q,[,P,c,l=1.6])=>wire(g,P,[[l+1.3,q.k],[l,c],[l*.35,tone(c).h]]),V:(g,q,[,P,st])=>{let s=0,k=0;for(let i=2;i<P.length;i++){s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s<st)continue;s=0;const e=k++%2?1:-1,A=atan2(P[i][1]-P[i-1][1],P[i][0]-P[i-1][0]);leaf(g,P[i][0],P[i][1],st*1.05,A+e*.8,-e*.9,q,k%3?q.s:q.t2)}}};
const clear=(k,L)=>{k.globalCompositeOperation='destination-out';k.lineCap='round';const path=(P,w)=>{k.beginPath();P.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.lineWidth=w;k.stroke()},c=(x,y,r)=>{k.beginPath();k.arc(x,y,r,0,TAU);k.fill()};
 for(const m of L){const[t,x,y,r,a]=m;if(t=='W')path(x,4);else if(t=='V')path(x,y*1.3);else if(t=='K')path(Array.from({length:14},(_,i)=>{const u=i/13,X=r*u,Y=-m[5]*r*.34*sin(PI*u)**1.1;return[x+X*cos(a)-Y*sin(a),y+X*sin(a)+Y*cos(a)]}),r*.32);else if(t=='C')c(x,y,r*.95);else if(t=='G')c(x+cos(a)*r*.05,y+sin(a)*r*.05,r*1.0);else c(x,y,r*1.08+1.5)}};
const stage=function*(g,cx,cy,w,h,q,ins,outs,L,o){let X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));if(ins){const b=box(ins[0]);X=min(X,ceil(b[2]));Y=min(Y,ceil(b[3]))}const m=plot(X,Y,ins,outs),l=field(X,Y,k=>{m(k);clear(k,L)},o.q||q,o);yield;yield*four(g,cx,cy,w,h,l);yield*four(g,cx,cy,w,h,L.map(e=>g=>DR[e[0]](g,q,e)))};
designs['herat-palmettes']={fa:'شاه‌عباسی هرات',en:'Herat palmettes',from:'Herat',tone:['wine','teal','black','gold'],
 dyes:[{k:'#1A050D',f:'#5A0E26',g:'#82183A',t:'#932747',u:'#6E102E',d:'#1C2F4E',a:'#F0D8A8',b:'#D98A3A',c:'#5E9CA8',s:'#8FA468',t2:'#4E7E72',i:'#FAF0DA'},
  {k:'#04191E',f:'#0A3F49',g:'#0F5B66',t:'#1A6C76',u:'#0A4A55',d:'#0A2E3C',a:'#F2D9A6',b:'#C6432F',c:'#E5A548',s:'#8DB48C',t2:'#3E8C8A',i:'#FAF0DA'},
  {k:'#0A0708',f:'#231A1C',g:'#241C20',t:'#33292D',u:'#1A1316',d:'#5E1420',a:'#EFD6A4',b:'#B83240',c:'#4F93A2',s:'#A08E52',t2:'#5E7F62',i:'#F8EEDA'},
  {k:'#2C1908',f:'#6B4410',g:'#C08A2A',t:'#CD9A3E',u:'#AC781C',d:'#5E2412',a:'#FBEBC4',b:'#8C1E2E',c:'#1F5868',s:'#5C6424',t2:'#80762E',i:'#FFF8E4'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),m=A=>A.map(e=>e.map((x,i)=>x));flood(g,w,h,p);
  const c1=[p.a,p.b,p.d,p.c],c2=[p.b,p.a,p.b,p.c],c3=[p.c,p.a,p.d,p.b],sc=L=>L.map(e=>e[0]=='W'||e[0]=='V'?[e[0],e[1].map(q=>q.map(t=>t*z)),e[0]=='V'?e[2]*z:e[2],e[3]]:[e[0],e[1]*z,e[2]*z,e[3]*z,...e.slice(4)]);
  const B=(...P)=>bez(...P,34);let L;const vines=(...A)=>sc(A.flatMap(q=>{const P=B(...q);return[['W',P,p.s,2],['V',P,13]]}));
  if(v==0){const S=B([170,0],[205,-0],[238,52],[238,104]),U=B([238,104],[300,150],[350,90],[352,40]);
   L=sc([['W',B([152,0],[190,0],[210,0],[250,0]),p.s,2],['W',S,p.s,2],['V',S,13],['W',U,p.s,2],['V',U,14],['G',262,0,60,0,c1,0],['G',236,122,46,PI/2,c2,1],['C',322,92,36,.6,p.i],['K',158,54,56,.9,1,p.a,p.c],['K',334,42,60,.15,1,p.c,p.b],['R',176,24,8,8,0],['G',400,122,50,PI/2+.4,c3,2],['G',470,0,58,0,c2,1],['C',150,140,30,0,p.i],['K',420,58,58,.2,-1,p.a,p.c],['C',500,100,30,-.5,p.i]])}
  if(v==1){const S=B([160,0],[200,58],[260,92],[330,70]),U=B([330,70],[380,50],[400,10],[372,0]);
   L=sc([['W',S,p.s,2],['V',S,14],['W',U,p.s,2],['C',196,0,34,PI/2,p.i],['G',285,0,56,PI,c2,0],['G',214,112,52,1.15,c1,2],['G',350,116,54,.7,c3,1],['K',146,64,52,1.3,1,p.c,p.a],['P',372,0,18,0,0],['R',262,72,8,8,1],['C',440,30,32,.8,p.i],['G',498,96,50,1.2,c1,0],['G',540,0,50,0,c2,2],['K',420,64,54,1.2,1,p.c,p.a]])}
  if(v==2){L=sc([['W',B([150,0],[260,0],[420,0],[620,0]),p.s,2.2],['V',B([150,0],[260,0],[420,0],[620,0]),18],['G',226,0,46,0,c2,1],['G',330,0,70,0,c1,2],['G',490,0,56,0,c2,0],['C',250,84,38,0,p.i],['K',152,40,56,.95,1,p.a,p.c],['K',366,72,66,0,1,p.a,p.b],['G',182,132,42,PI/2,c3,0],['G',312,136,50,PI/2,c1,1],['C',416,126,36,0,p.i],['G',520,120,50,PI/2,c3,2],['R',282,56,7,8,1]]);L=[...vines([[270,0],[250,44],[196,44],[184,96]],[[290,0],[304,44],[330,60],[368,72]],[[400,0],[418,64],[500,40],[520,90]],[[368,72],[350,90],[330,90],[316,100]]),...L]}
  if(v==3){const S=B([165,95],[225,150],[300,130],[318,58]),U=B([318,58],[325,10],[260,-4],[240,30]);
   L=sc([['W',S,p.s,2],['V',S,14],['G',300,0,62,0,c3,2],['G',206,60,48,.75,c1,1],['G',214,-0,0.1,0,c1,1],['K',246,92,74,.25,1,p.b,p.a],['C',192,0,30,PI/2,p.i],['C',360,72,32,.9,p.i],['G',306,134,48,1.35,c2,0],['K',150,112,56,.7,1,p.c,p.a],['G',430,96,52,.6,c1,1],['G',440,0,48,0,c2,0],['K',386,30,56,.1,-1,p.c,p.a],['C',520,50,32,.8,p.i]]).filter(e=>e[3]>1||e[0]=='W'||e[0]=='V')}
  if(v==0)L=[...vines([[262,0],[300,46],[316,20],[336,42]],[[330,0],[372,10],[404,40],[398,100]],[[172,56],[176,80],[190,96],[222,110]],[[336,42],[330,66],[326,70],[322,84]]),...L];
  if(v==1)L=[...vines([[372,0],[410,14],[412,44],[420,64]],[[420,64],[440,120],[470,110],[486,92]],[[262,74],[236,88],[226,92],[214,104]]),...L];
  if(v==3)L=[...vines([[350,0],[372,4],[380,16],[388,30]],[[318,58],[350,96],[390,60],[420,88]],[[192,0],[196,30],[196,40],[204,56]]),...L];
  // on a wide sheet the garden is turned over once more
  if(max(cx,w-cx)>600*z){const A=[560,540,585,570][v]*z,m=x=>2*A-x;L=[...L,...L.filter(e=>e[0]=='W'||e[0]=='V'||abs(e[1]-A)>1).map(e=>{const[t,x,y,r,a]=e;return t=='W'||t=='V'?[t,x.map(q=>[m(q[0]),q[1]]),...e.slice(2)]:t=='K'?[t,m(x),y,r,PI-a,-e[5],...e.slice(6)]:t=='R'?[t,m(x),...e.slice(2)]:[t,m(x),y,r,t=='C'?-a:PI-a,...e.slice(5)]})]}
  // under the centre the same garden goes on
  L=[...vines([[0,0],[40,10],[30,50],[56,60]],[[56,60],[96,70],[110,30],[150,24]],[[56,60],[70,110],[110,130],[160,120]]),...sc([['G',v%2?54:62,0,48,0,v%2?c1:c2,v%3],['G',0,84,44,PI/2,v%2?c2:c1,(v+1)%3],['K',56,60,54,.5,1,p.a,p.c],['R',0,0,12,10,1],['R',26,42,7,8,0]]),...L];
  // the fillers stay close to the ground, so that the great flowers rule
  const dk=v!=3,q={...p,a:T(p.g,dk?.2:.13,.9),b:T(p.g,dk?.12:-.1),c:T(p.g,dk?.16:-.16),s:T(p.g,dk?.12:-.12),t2:T(p.g,dk?.08:-.08),d:p.u,k:T(p.g,dk?-.1:-.2),i:T(p.g,dk?.28:.17,.7)};
  // in the whole carpet a flower at the side is there whole, or it is not there
  const S=room(o,w,h);if(S&&v<2)L=L.filter(e=>!'GCK'.includes(e[0])||abs(e[1])+e[3]*.8<S[0]);
  yield*stage(g,cx,cy,w,h,p,null,null,L,{seed:3+v,scale:.66*z,big:0,q})
 })};

/* --- birds, beasts, trees and vessels; all face +x, all drawn at size s --- */
const blob=(g,P,s=1)=>{const n=P.length,m=(a,b)=>[(a[0]+b[0])/2*s,(a[1]+b[1])/2*s];g.beginPath();g.moveTo(...m(P[n-1],P[0]));for(let i=0;i<n;i++)g.quadraticCurveTo(P[i][0]*s,P[i][1]*s,...m(P[i],P[(i+1)%n]));g.closePath()};
const bird=(g,x,y,s,d,q,c1,c2,v=0)=>at(g,x,y,v==2?-.35:0,d,1,g=>{const A=tone(c1),B=tone(c2);for(const e of v==1?[.5,.25,0,-.2]:[.18,0,-.18])at(g,-s*.24,s*.04,PI+e-(v==1?.35:.1),1,1,g=>{shaded(g,ogee,s*(v==1?.78:.56),s*.075,0,e>.1?c2:c1,q.k,.9);if(v==1)dot(g,s*.62,0,s*.035,q.a)});
 for(const e of[0,.1])wire(g,[[s*(.02+e),s*.14],[s*(.03+e),s*.32],[s*(.1+e),s*.33]],[[1.5,q.k],[.7,q.c]]);
 const P=[[-.34,.02],[-.2,-.14],[.04,-.2],[.17,-.36],[.27,-.47],[.38,-.44],[.41,-.32],[.36,-.16],[.3,.04],[.12,.18],[-.14,.16]];blob(g,P,s);ink(g,A.d,q.k,1.2);g.save();g.clip();blob(g,P.map(([x,y])=>[x*.96-.01,y*.96-.035]),s);g.fillStyle=A.l;g.fill();blob(g,[[.18,-.24],[.4,-.2],[.36,.1],[.1,.24],[.05,.05]],s);g.fillStyle=B.l;g.fill();g.restore();
 at(g,s*.1,-s*.06,PI-.22,1,1,g=>{for(const e of[.34,.12,-.1])at(g,0,0,e,1,1,g=>shaded(g,petal,s*.42,s*.1,0,e>.2?c1:c2,q.k,.8))});g.beginPath();g.moveTo(s*.385,-s*.4);g.lineTo(s*.52,-s*.35);g.lineTo(s*.385,-s*.32);ink(g,q.c,q.k,.8);dot(g,s*.31,-s*.38,s*.03+.2,q.k);dot(g,s*.32,-s*.385,s*.011+.1,q.i);if(v==1)for(const e of[-.3,0,.3])at(g,s*.3,-s*.46,-PI/2+e,1,1,g=>{wire(g,[[0,0],[s*.13,0]],[[.8,q.k]]);dot(g,s*.15,0,s*.022+.2,c2)})});
// kind 0 ibex, 1 stag, 2 gazelle
const beast=(g,x,y,s,d,q,c,k=0,v=0)=>at(g,x,y,0,d,1,g=>{const A=tone(c),leg=(P,f)=>{const Q=P.map(([a,b])=>[a*s,b*s]);wire(g,Q,[[s*.075+1.6,q.k],[s*.075,f]])},L=v?[[[-.38,-.1],[-.56,.1],[-.72,.16]],[[-.34,-.08],[-.4,.14],[-.56,.27]],[[.24,-.08],[.44,.06],[.6,-.02]],[[.2,-.08],[.36,.16],[.54,.14]]]:[[[-.36,-.1],[-.4,.14],[-.34,.4]],[[-.42,-.12],[-.5,.12],[-.47,.4]],[[.22,-.08],[.3,.12],[.27,.4]],[[.28,-.1],[.42,.06],[.36,.24]]];leg(L[1],A.d);leg(L[3],A.d);
 if(k==0){for(const e of[0,.07])wire(g,bez([s*.4,-s*.72],[s*(.3+e),-s*1.2],[-s*(.2-e),-s*1.22],[-s*(.32-e),-s*(.72+e)],26),[[s*.075+1.5,q.k],[s*.075,e?q.a:q.b],[s*.02,q.k]])}
 if(k==1)for(const e of[-1,1]){const B=bez([s*.4,-s*.74],[s*.36,-s*.95],[s*(.36+e*.34),-s*1.0],[s*(.36+e*.26),-s*1.28],16);for(const m of[5,9,13]){const w=B[m];wire(g,[w,[w[0]+e*s*.02+s*.1,w[1]-s*.15]],[[s*.035+1.4,q.k],[s*.035,q.a]])}wire(g,B,[[s*.045+1.4,q.k],[s*.045,q.a]])}
 if(k==2)for(const e of[0,.06])wire(g,bez([s*.4,-s*.74],[s*(.34-e),-s*.9],[s*(.44-e),-s*1.0],[s*(.32-e),-s*1.14],12),[[s*.04+1.4,q.k],[s*.04,q.a]]);
 at(g,-s*.5,-s*.24,PI+.8,1,1,g=>shaded(g,petal,s*.17,s*.045,0,c,q.k,.9));
 const P=[[-.54,-.14],[-.46,-.32],[-.14,-.27],[.16,-.33],[.29,-.56],[.35,-.76],[.45,-.77],[.62,-.62],[.58,-.55],[.45,-.56],[.42,-.24],[.3,-.03],[.02,-.07],[-.28,-.03],[-.46,.0]];blob(g,P,s);ink(g,A.d,q.k,1.3);g.save();g.clip();blob(g,P.map(([x,y])=>[x,y-.05]),s);g.fillStyle=A.l;g.fill();for(const[a,b]of[[-.36,-.2],[-.22,-.14],[-.08,-.2],[.06,-.14],[.2,-.22],[.3,-.4]])dot(g,a*s,b*s,s*.032,k==1?A.h:q.a);g.restore();leg(L[0],c);leg(L[2],c);at(g,s*.37,-s*.7,PI-.5,1,1,g=>shaded(g,petal,s*.16,s*.045,0,c,q.k,.8));dot(g,s*.46,-s*.67,s*.022+.25,q.k)});
const cypress=(g,x,y,H,W,q,c,c2)=>at(g,x,y,0,1,1,g=>{const O=[];for(let i=0;i<=30;i++){const u=i/30;O.push([W*sin(PI*u**.72)**.85*(1+.06*(i%2)),-H*.08-H*.92*u])}const Q=[...O,...O.slice(1,-1).reverse().map(([x,y])=>[-x,y])];g.fillStyle=q.k;g.fillRect(-W*.13-.6,-H*.12,W*.26+1.2,H*.12);g.fillStyle=c2;g.fillRect(-W*.13,-H*.12,W*.26,H*.12);trace(g,Q);ink(g,tone(c).d,q.k,1.3);trace(g,Q.map(([x,y])=>[x*.86,y*.97-H*.02]));g.fillStyle=c;g.fill();
 for(let j=0;j<11;j++){const u=.06+j*.082,m=W*.72*sin(PI*min(1,u+.02)**.72)**.85;for(const s of[-1,1])leaf(g,0,-H*.09-H*.9*u,m*1.05,-PI/2+s*.95,s*.5,q,j%2?tone(c).l:tone(c).h)}wire(g,[[0,-H*.1],[0,-H*.92]],[[1.2,tone(c).o]])});
/* vessels: k = shape, half widths from foot to lip */
const VES=[[[0,.2],[.05,.24],[.1,.12],[.18,.12],[.34,.38],[.52,.44],[.68,.32],[.78,.15],[.9,.14],[1,.24]],[[0,.16],[.05,.17],[.16,.3],[.36,.42],[.55,.38],[.68,.2],[.8,.13],[.94,.16],[1,.2]],[[0,.22],[.07,.26],[.13,.09],[.26,.08],[.36,.14],[.5,.42],[.78,.5],[.95,.48],[1,.52]],[[0,.13],[.12,.24],[.34,.36],[.58,.36],[.7,.24],[.78,.14],[.92,.12],[1,.15]],[[0,.3],[.06,.33],[.12,.3],[.4,.48],[.6,.46],[.78,.3],[.88,.28],[1,.36]],[[0,.24],[.05,.27],[.12,.12],[.24,.11],[.4,.3],[.55,.33],[.7,.24],[.84,.18],[1,.38]]];
const vessel=(g,x,y,H,k,q,c1,c2,c3,o={})=>at(g,x,y,o.r||0,o.d||1,1,g=>{const A=VES[k%6],m=k>5?1.15:1,at1=u=>{for(let i=1;i<A.length;i++)if(u<=A[i][0]){const a=A[i-1],b=A[i],t=(u-a[0])/(b[0]-a[0]),s=t*t*(3-2*t);return(a[1]+(b[1]-a[1])*s)*H*.92*m}return A[A.length-1][1]*H*.92},O=s=>{const R=[];for(let i=0;i<=44;i++)R.push([at1(i/44)*s,-H*i/44]);return[...R,...[...R].reverse().map(([x,y])=>[-x,y])]},t=tone(c1),hd=(P,l=.055)=>wire(g,P.map(([a,b])=>[a*H,b*H]),[[H*l+2,q.k],[H*l,t.d],[H*l*.45,t.l]]);
 // handles and spouts lie behind the body
 if(k==0||k==4)for(const s of[-1,1])hd(bez([s*.2,-.86],[s*.62,-.98],[s*.7,-.62],[s*.36,-.48],18));if(k==1){hd(bez([-.12,-.92],[-.56,-1.0],[-.6,-.5],[-.34,-.42],18));hd(bez([.3,-.4],[.52,-.44],[.5,-.82],[.68,-.9],18),.075)}if(k==3){hd(bez([-.1,-.9],[-.5,-.94],[-.52,-.5],[-.3,-.46],18))}if(k==5)for(const s of[-1,1])hd(bez([s*.2,-.72],[s*.5,-.76],[s*.46,-.44],[s*.28,-.42],14),.04);
 trace(g,O(1));g.lineJoin='round';ink(g,t.d,q.k,1.8);g.save();g.clip();g.fillStyle=t.m;g.fillRect(-H,-H*1.1,H*2,H*1.2);
 const bd=(a,b,f)=>{g.fillStyle=q.k;g.fillRect(-H,-H*b-.5,H*2,H*(b-a)+1);g.fillStyle=f;g.fillRect(-H,-H*b,H*2,H*(b-a))};bd(.3,.66,c2);bd(.7,.74,c3);bd(.23,.27,c3);bd(.9,.95,c2);const y0=-H*.48;
 if(k%3==0)for(let i=-3;i<=3;i++){rosette(g,i*H*.2,y0,H*.075,8,{...q,a:c3,b:c1},0,0);for(const s of[-1,1])dot(g,(i+.5)*H*.2,y0+s*H*.09,H*.02,c3)}
 if(k%3==1)for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(i*H*.13-H*.065,-H*.32);g.lineTo(i*H*.13,-H*.64);g.lineTo(i*H*.13+H*.065,-H*.32);ink(g,i%2?c3:c1,q.k,.7);dot(g,(i+.5)*H*.13,-H*.58,H*.018,c3)}
 if(k%3==2)for(let i=-2;i<=2;i++)leaf(g,i*H*.24-H*.1,y0+H*.05,H*.24,-.5,.8,q,i%2?c3:c1);
 // light on one side of the clay, shade on the other
 const G=g.createLinearGradient(-H*.45,0,H*.45,0);G.addColorStop(0,'rgba(255,248,225,.34)');G.addColorStop(.35,'rgba(255,248,225,0)');G.addColorStop(.7,'rgba(20,8,4,0)');G.addColorStop(1,'rgba(20,8,4,.32)');g.fillStyle=G;g.fillRect(-H,-H*1.1,H*2,H*1.2);g.restore();const lp=at1(1);g.beginPath();g.ellipse(0,-H,lp,H*.035+.4,0,0,TAU);ink(g,q.k,q.k,1);g.beginPath();g.ellipse(0,-H,lp*.86,H*.02+.2,0,0,TAU);g.fillStyle=t.o;g.fill()});

/* ================================================================ 6 Qom khishti: a picture in every brick */
const spray=(g,x,y,s,q,c1,c2,v=0)=>at(g,x,y,0,1,1,g=>{// a small flowering bush out of one root
 for(const[m,a,b]of[[-1,.42,-.52],[1,.42,-.52],[-1,.62,-.2],[1,.62,-.2],[0,0,-.78]]){wire(g,bez([0,0],[m*s*.04,-s*.3],[m*s*a*.7,s*(b+.1)],[m*s*a,s*b],18),[[2,q.k],[1.05,q.s]])}
 for(const m of[-1,1]){leaf(g,0,-s*.04,s*.42,-PI/2+m*1.25,m*.9,q,q.s);leaf(g,0,-s*.14,s*.36,-PI/2+m*.8,m*.9,q,q.t2);leaf(g,m*s*.05,-s*.4,s*.24,-PI/2+m*.75,m*.8,q,q.s);leaf(g,m*s*.4,-s*.24,s*.17,m>0?-.4:PI+.4,m*.7,q,q.t2);v?tulip(g,m*s*.43,-s*.54,s*.17,-PI/2+m*.4,q,c2,q.c):pink(g,m*s*.43,-s*.54,s*.16,-PI/2+m*.4,q,c2,q.a);rosette(g,m*s*.64,-s*.2,s*.1,8,q,0,v?1:2);rosette(g,m*s*.24,-s*.7,s*.055,6,q,0,3)}
 v?pink(g,0,-s*.78,s*.22,-PI/2,q,c1,q.a):rose(g,0,-s*.8,s*.2,0,q,c1)});
const tuft=(g,x0,x1,y,q,n=7)=>{for(let i=0;i<n;i++){const x=x0+(x1-x0)*(i+.5)/n;for(const a of[-.5,0,.5])leaf(g,x,y,5.5-abs(a)*2,-PI/2+a,a,q,i%2?q.s:q.t2);if(i%2)rosette(g,x,y-7,2.6,5,q,0,2)}};
const SCENE=[
 (g,s,q)=>{vessel(g,0,s*.43,s*.36,0,q,q.b,q.c,q.a);spray(g,0,s*.08,s*.47,q,q.b,q.c,0);for(const m of[-1,1]){bird(g,m*s*.33,s*.34,s*.21,-m,q,q.c,q.b);rosette(g,m*s*.38,s*.02,3.2,6,q,0,0)}tuft(g,-s*.42,s*.42,s*.44,q,9)},
 (g,s,q)=>{cypress(g,0,s*.42,s*.84,s*.15,q,q.t2,q.c);for(const m of[-1,1]){spray(g,m*s*.29,s*.42,s*.33,q,q.b,q.c,1);bird(g,m*s*.3,-s*.17,s*.23,-m,q,m>0?q.b:q.b,q.c,2);rosette(g,m*s*.36,-s*.36,4,6,q,0,1)}tuft(g,-s*.44,s*.44,s*.44,q,9)},
 (g,s,q)=>{const P=bez([-s*.42,s*.42],[-s*.1,s*.3],[-s*.32,-s*.12],[s*.38,-s*.3],34);wire(g,P,[[5,q.k],[3.6,q.c],[1.2,T(q.c,.12)]]);DR.V(g,q,[0,P,s*.09]);for(const[t,a,l,k]of[[.25,.2,.3,0],[.42,-1.5,.26,1],[.6,.9,.28,2],[.78,-1.3,.2,0],[.97,-.2,.05,1]]){const e=P[floor(33*t)],R=run(e[0],e[1],a,s*l/1.5,k==1?.03:-.03);wire(g,R,[[2.4,q.k],[1.3,q.s]]);const E=R[R.length-1];leaf(g,...R[floor(R.length/2)],s*.13,a+.8,-.8,q,q.t2);k==1?pink(g,E[0],E[1],s*.1,R.an,q,q.b,q.a):k?rosette(g,E[0],E[1],s*.085,8,q,0,1):rose(g,E[0],E[1],s*.105,0,q,q.b)}bird(g,-s*.02,-s*.19,s*.42,1,q,q.c,q.b,0);tuft(g,-s*.3,s*.44,s*.44,q,8)},
 (g,s,q)=>{wire(g,bez([0,s*.43],[-s*.05,s*.2],[s*.05,s*.0],[0,-s*.22],20),[[6,q.k],[4.4,q.c],[1.4,T(q.c,.12)]]);const R=rng(8),F=[];for(const m of[-1,1]){for(const[y0,x1,y1]of[[.18,.36,-.02],[.04,.38,-.24],[-.1,.22,-.4]]){const P=bez([0,s*y0],[m*s*x1*.4,s*(y0-.02)],[m*s*x1*.8,s*(y1+.12)],[m*s*x1,s*y1],20);wire(g,P,[[2.8,q.k],[1.7,q.c]]);for(let i=5;i<=20;i+=3){const e=P[min(20,i)];leaf(g,e[0],e[1],s*.12,-PI/2+m*(i%2?1.2:.1),m*.6,q,i%2?q.s:q.t2);F.push([e[0]+m*(i%2?4:-3),e[1]+(i%2?5:-6),i])}}}for(const[x,y,i]of F)rosette(g,x,y,s*(i>18?.055:.036),i>18?8:5,q,0,i%3);rosette(g,0,-s*.36,s*.075,8,q,0,1);for(const m of[-1,1])leaf(g,0,-s*.24,s*.14,-PI/2+m*.6,m*.6,q,q.s);for(const m of[-1,1])beast(g,m*s*.27,s*.33,s*.2,-m,q,q.b,2);tuft(g,-s*.44,s*.44,s*.44,q,9)},
 (g,s,q)=>{spray(g,0,s*.43,s*.94,q,q.b,q.c,0);for(const m of[-1,1]){horn(g,run(0,s*.42,-PI/2+m*1.35,s*.22,m*-.05),s*.03,q.c,q);rosette(g,m*s*.4,s*.3,s*.045,6,q,0,0)}},
 (g,s,q)=>{const O=scallop(s*.32,8,.12);trace(g,O);g.fillStyle=q.d;g.fill();arms(g,s*.29,8,on(q,q.d),0);line3(g,O,q,.7);for(const m of[-1,1])for(const e of[-1,1]){palmette(g,m*s*.36,e*s*.36,s*.1,atan2(e,m),q,1);leaf(g,m*s*.36,e*s*.24,s*.12,e*1.2,.6,q,q.s);leaf(g,m*s*.24,e*s*.37,s*.12,m>0?.2:PI-.2,.6,q,q.t2)}}];
designs['qom-khishti']={fa:'خشتی قم',en:'Qom khishti',from:'Qom',tone:['ivory','green','red','lilac'],
 dyes:[{k:'#22161A',f:'#1E3F5C',g:'#ECE0C6',t:'#F4EBD7',u:'#DFD1B2',d:'#1F4468',a:'#F7E9CC',b:'#B3324A',c:'#CF8E3E',s:'#4F7B58',t2:'#2F6A62',i:'#FCF7E8'},
  {k:'#07150F',f:'#164A34',g:'#1F6A4A',t:'#2B7B58',u:'#175A3D',d:'#0F3F2C',a:'#F3DFAE',b:'#CE4A3C',c:'#E2A549',s:'#A6C27E',t2:'#5FA474',i:'#FBF3DC'},
  {k:'#200809',f:'#741420',g:'#A82A2E',t:'#B83A3C',u:'#951E25',d:'#1D3352',a:'#F5DFB0',b:'#EBC16A',c:'#6FAEB8',s:'#C2B06A',t2:'#8FA66C',i:'#FCF3DE'},
  {k:'#1E1430',f:'#48326E',g:'#A996CE',t:'#B7A6D8',u:'#9A86C0',d:'#4A3478',a:'#FBEEDC',b:'#A82F5C',c:'#E5AE58',s:'#4E7A5E',t2:'#386A66',i:'#FFF8EA'}],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,z=max(.72,Z(o)),S=128*z;
  // grounds: the ruling colour and its near kin
  const G=[[p.g,'#D3DFDC',p.g,'#EBD0BC'],[p.g,T(p.g,-.07),p.g,'#E9E0BE'],[p.g,'#8E1E2A',p.g,'#1F3F5E'],[p.g,'#F0E4D8',p.g,'#8C78BC']][v],lt=c=>okl(c)[0]>.72,Q=c=>{const l=lt(c);return on(p,c,l?{a:v==1?'#B23A34':v==3?'#A82F5C':p.a,b:v==1?'#B23A34':v==2?'#A82A2E':p.b,c:v==1?'#C68A2E':v==2?'#2E7284':p.c,s:'#4F7B58',t2:'#2F6A62',...(v==1||v==3?{a:'#E9B45E'}:{})}:v==0?{s:'#A9C29A',t2:'#6FA396'}:{s:v==3?'#4E7A5E':p.s,t2:p.t2})};
  g.fillStyle=p.k;g.fillRect(0,0,w,h);const bars=(g,x,y,W,H,q,m)=>{// the frame of a panel
   for(const[i,c]of[[0,p.k],[.7,p.d],[m*.72,p.k],[m*.72+.7,tone(p.c).l],[m*.72+2.2,p.k]]){g.fillStyle=c;g.fillRect(x+i,y+i,W-2*i,H-2*i)}const e=m*.72+2.9;g.fillStyle=q.g;g.fillRect(x+e,y+e,W-2*e,H-2*e);under(g,x+e,y+e,W-2*e,H-2*e,q,4,.9);return e};
  const flowersOn=(g,x0,y0,x1,y1,n,r)=>{for(let i=0;i<n;i++){const t=(i+.5)/n,x=x0+(x1-x0)*t,y=y0+(y1-y0)*t,a=atan2(y1-y0,x1-x0);for(const s of[-1,1])leaf(g,x,y,r*2,s>0?a:a+PI,.4*s,p,v==0?'#A9C29A':p.s);rosette(g,x,y,r,6,{...p,a:p.i},0,i%2?0:2)}};
  if(v==0||v==3){const W=v?S*1.0:S,H=v?S*1.36:S,m=15*z,C=[];for(let k=0;k<6;k++){const q=Q(G[k%4]);C.push(cell(W+1,H+1,g=>{bars(g,-W/2-.5,-H/2-.5,W+1,H+1,q,m);for(const s of[-1,1]){flowersOn(g,-W/2+4,s*(H/2),W/2-4,s*(H/2),8,3.1*z);}
     if(!v){for(const s of[-1,1])flowersOn(g,s*W/2,-H/2+4,s*W/2,H/2-4,8,3.1*z);SCENE[k](g,S*.8,q);for(const a of[-1,1])for(const b of[-1,1])at(g,a*(S*.5-m*.72-3),b*(S*.5-m*.72-3),0,-a,-b,g=>{g.beginPath();g.moveTo(0,0);g.lineTo(13*z,0);g.quadraticCurveTo(10*z,5*z,5*z,5*z);g.quadraticCurveTo(5*z,10*z,0,13*z);ink(g,q.b,q.k,.9);dot(g,3.6*z,3.6*z,1.4*z,p.i)})}
     else{for(const s of[-1,1])flowersOn(g,s*W/2,-H/2+4,s*W/2,H/2-4,11,3.1*z);const a=W/2-m*.72-2.6,t=-H/2+m*.72+2.6,A=[...bez([-a,t+H*.36],[-a,t+H*.13],[-a*.35,t+H*.13],[0,t+H*.03],20),...bez([0,t+H*.03],[a*.35,t+H*.13],[a,t+H*.13],[a,t+H*.36],20)];
       g.beginPath();A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(a,t);g.lineTo(-a,t);g.closePath();ink(g,p.d,p.k,1);wire(g,A,[[4,p.k],[2.8,tone(p.c).l],[1,p.k]]);for(const s of[-1,1]){at(g,s*a*.68,t+H*.075,0,1,1,g=>{rosette(g,0,0,7*z,8,{...p,a:p.i},0,0);for(const e of[-1,1])leaf(g,0,0,14*z,e*s*.7+(s>0?PI:0)+(e>0?0:PI),.6,p,p.t2)})}
       at(g,0,H*.125,0,1,1,g=>SCENE[[0,1,3,4,2,0][k]](g,S*.8,q))}}));yield}
   for(const[i,j,x,y]of across(cx,cy,w,h,W,H))C[(((i+j*(v?1:4))%6)+6)%6].lay(g,x+(v&&0),y);yield}
  if(v==1){const a=92*z,C=[],D=g=>dia(g,a,a);for(let k=0;k<6;k++){const q=Q(G[[0,1,3,0,1,3][k]]);C.push(cell(a*2+2,a*2+2,g=>{dia(g,a+.8,a+.8);g.fillStyle=p.k;g.fill();dia(g,a-.6,a-.6);g.fillStyle=p.d;g.fill();for(const s of[-1,1])for(const e of[-1,1])flowersOn(g,s*(a-4*z),0,0,e*(a-4*z),9,3.1*z);dia(g,a*.875,a*.875);g.fillStyle=p.k;g.fill();dia(g,a*.862,a*.862);g.fillStyle=tone(p.c).l;g.fill();dia(g,a*.838,a*.838);g.fillStyle=p.k;g.fill();dia(g,a*.826,a*.826);g.fillStyle=q.g;g.fill();g.save();g.clip();under(g,-a,-a,2*a,2*a,q,4,.9);g.restore();
     at(g,0,[2,8,4,0,0,0][k]*z,0,1,1,g=>SCENE[[0,1,2,3,4,5][k]](g,S*.63,q));for(const s of[-1,1]){leaf(g,s*a*.52,0,14*z,s>0?0:PI,.2,q,q.s);rosette(g,s*a*.63,0,5*z,6,q,0,1);palmette(g,0,s*a*.63,9*z,s*PI/2,q,1)}}));yield}
   for(const[i,j,x,y]of nodes(cx,cy,w,h,a,a,a))if(!((i+j)&1))C[(((i+j)/2+j)%6+6)%6].lay(g,x,y);yield;for(const[i,j,x,y]of nodes(cx,cy,w,h,a,a,20))if((i+j)&1)rosette(g,x,y,7.5*z,8,{...p,a:p.i},0,1);yield}
  if(v==2){const A=S*1.12,b=A*.29,O=s=>{const r=A/2*s,c=b*s;return[[c-r,-r],[r-c,-r],[r,c-r],[r,r-c],[r-c,r],[c-r,r],[-r,r-c],[-r,c-r]]},C=[];for(let k=0;k<6;k++){const q=Q(G[[0,1,3,0,1,3][k]]);C.push(cell(A+1,A+1,g=>{trace(g,O(1));g.fillStyle=p.k;g.fill();trace(g,O(.985));g.fillStyle=tone(p.a).m;g.fill();trace(g,O(.955));g.fillStyle=p.k;g.fill();trace(g,O(.945));g.fillStyle=p.d;g.fill();const F=O(.895);for(let i=0;i<8;i++){const a=F[i],c=F[(i+1)%8];flowersOn(g,...a,...c,i%2?4:4,3*z)}trace(g,O(.845));g.fillStyle=p.k;g.fill();trace(g,O(.835));g.fillStyle=tone(p.b).l;g.fill();trace(g,O(.81));g.fillStyle=p.k;g.fill();trace(g,O(.8));g.fillStyle=q.g;g.fill();g.save();g.clip();under(g,-A,-A,2*A,2*A,q,4,.9);SCENE[k](g,S*.8,q);g.restore()}));yield}
   const c=cell(b*2+2,b*2+2,g=>{dia(g,b,b);g.fillStyle=p.k;g.fill();dia(g,b*.95,b*.95);g.fillStyle=tone(p.a).m;g.fill();dia(g,b*.87,b*.87);g.fillStyle=p.k;g.fill();dia(g,b*.84,b*.84);g.fillStyle='#D9A64E';g.fill();const q=on(p,'#D9A64E',{a:p.i,b:p.g,c:p.d,s:'#5E6A2E',t2:'#7A6A24'});for(let i=0;i<4;i++)palmette(g,cos(i*PI/2)*b*.36,sin(i*PI/2)*b*.36,b*.28,i*PI/2,q,0);rosette(g,0,0,b*.24,8,q,0,1)});yield;
   for(const[i,j,x,y]of across(cx,cy,w,h,A,A))C[((i+j*2)%6+6)%6].lay(g,x,y);yield;for(const[,,x,y]of across(cx,cy,w,h,A,A)){c.lay(g,x+A/2,y+A/2)}for(const[,,x,y]of across(cx,cy,w,h,A,A)){c.lay(g,x-A/2,y-A/2)}yield}
 }};

/* ================================================================ 7 Yazd and Kerman: bare open field, one rich rosette, a heavy border */
// the wide stripe: roses in acanthus cradles, great palmettes between
const roseband=(g,L,y,W,cy,q,gd,v)=>{plain(g,L,y,W,q,gd);const Q=on(q,gd),st=W*1.5,r=W*.2,c=kept(['rb',W|0,v,gd,q.k,q.b].join(),st*2,W*1.05,g=>{const R=W*.42;for(const e of[-1,1])at(g,0,0,0,e,1,g=>{for(const s of[-1,1]){sickle(g,W*.08,s*R*.92,W*.7,s*.12,s,Q,s>0?q.s:q.c,q.t2,.12);horn(g,bez([W*.3,s*R*.1],[W*.55,s*R*.1],[W*.62,s*R*.85],[W*.36,s*R*.72],24),W*.035,q.c,Q);leaf(g,W*.24,s*W*.05,W*.24,s*.5,-s*.8,Q,q.s);rosette(g,W*.5,s*R*.36,W*.062,8,Q,0,2)}rose(g,W*.33,0,W*.11,0,Q,q.c)});for(let i=0;i<6;i++)leaf(g,cos(i*TAU/6)*r*.7,sin(i*TAU/6)*r*.7,r*1.15,i*TAU/6,.5,Q,i%2?q.s:q.t2);v%2?great(g,0,W*.05,W*.27,-PI/2,Q,[q.b,q.a,q.b,q.c],0):rose(g,0,0,r*1.12,0,Q,q.b)}),d=kept(['rc',W|0,v,gd,q.k,q.b].join(),W,W*1.05,g=>{for(const s of[-1,1]){leaf(g,0,s*W*.12,W*.26,s*PI/2-.5,.7,Q,q.s);leaf(g,0,s*W*.12,W*.26,s*PI/2+.5,-.7,Q,q.t2);rosette(g,0,s*W*.37,W*.06,6,Q,0,1)}v%2?rose(g,0,0,W*.15,0,Q,q.b):great(g,0,W*.03,W*.2,-PI/2,Q,[q.a,q.b,q.a,q.c],1)});for(let x=centred(L,cy,st);x<L+st;x+=st){c.lay(g,x,y+W/2);d.lay(g,x+st/2,y+W/2)}};
const heavy=function*(g,L,D,cy,q,g1,g2,v,z=1){let y=0;for(let i=0;y<D;i++){guard(g,L,y,8*z,q,1,g2);guard(g,L,y+8*z,15*z,q,v%2?0:3,g2);yield;guard(g,L,y+23*z,6*z,q,2);roseband(g,L,y+29*z,92*z,cy,q,g1,v+i);yield;guard(g,L,y+121*z,6*z,q,2);guard(g,L,y+127*z,15*z,q,v%2?3:0,g2);yield;guard(g,L,y+142*z,8*z,q,1,g2);y+=150*z;if(y<D){plain(g,L,y,40*z,q,q.g);guard(g,L,y+3*z,34*z,q,3,g1)}y+=40*z;yield}};
designs['yazd-open-field']={fa:'کف‌ساده‌ی یزد و کرمان',en:'Yazd open field',from:'Yazd',tone:['rose','navy','pistachio','copper'],
 dyes:[{k:'#3A1420',f:'#7E2440',g:'#CB7484',t:'#D38391',u:'#C06777',d:'#6E1E3A',a:'#FBE8D4',b:'#A92846',c:'#EBB48E',s:'#5F8464',t2:'#86A07C',i:'#FFF6E8'},
  {k:'#060A1A',f:'#121F4A',g:'#182A60',t:'#22366F',u:'#12224F',d:'#0C173A',a:'#F2DFC0',b:'#C44A62',c:'#E3B070',s:'#7FA58A',t2:'#4F7F8E',i:'#FBF3E0'},
  {k:'#1C2414',f:'#3E5426',g:'#A9BC7C',t:'#B6C78C',u:'#9BAF6C',d:'#3C5A34',a:'#FBF2D8',b:'#B4405A',c:'#E0A65C',s:'#4F7A48',t2:'#6E9458',i:'#FFFBEA'},
  {k:'#2A1008',f:'#74301A',g:'#B9603A',t:'#C46E48',u:'#AC532E',d:'#4A1C14',a:'#FBE6C4',b:'#7E1F30',c:'#E9B878',s:'#5E7A50',t2:'#8A8A4E',i:'#FFF4DE'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),A=[302,316,322,296][v]*z,g1=[p.a,T(p.a,-.02),p.d,p.d][v],g2=[p.d,p.b,p.b,p.b][v],lt=v<2,q=on(p,p.g,lt?{a:v?'#C44A62':'#A92846',b:v?'#23407E':'#CB5A72',c:'#D08A48',s:'#4F7B58',t2:'#86A07C',d:p.d}:{});
  // the bare field, only the faintest shadow in the pile
  g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,{t:T(p.g,.02),u:T(p.g,-.02)},3,.7);yield;
  const zo=z;{const z=zo*[.86,.89,.89,.86][v]; // the medallion and its wreath stand free of the border
  g.save();g.translate(cx,cy);const H=max(cy,h-cy)+4;
  if(v==0){const O=scallop(178*z,20,.05),N=O.map(([x,y])=>[x*.8,y*.8]),B=on(p,p.a,q);bed(g,O,B);yield*wreath(g,O.map(([x,y])=>[x*.9,y*.9]),25*z,10.5*z,{...B,g:p.a});bed(g,N,on(p,p.d));arms(g,132*z,12,on(p,p.d),0);line3(g,N,p,1.1*z);line3(g,O,p,1.4*z,p.a,p.b);
   const R=[];along(O.map(([x,y])=>[x*1.045,y*1.045]),28*z,(x,y,a,i)=>R.push([x,y,a,i]));for(const[x,y,a,i]of R){for(const s of[-1,1])leaf(g,x,y,17*z,a-PI/2+s*.8,s*.7,p,s>0?p.s:p.t2);i%2?rose(g,x,y,9*z,0,p,p.b):pink(g,x,y,9*z,a-PI/2,p,p.a,p.c)}yield}
  if(v==1){yield*lotus(g,[{n:20,r:190*z,r0:120*z,w:30*z,f:p.b,e:p.a,m:1,in:140*z},{n:20,o:.5,r:166*z,r0:100*z,w:27*z,f:p.t2,e:p.c,m:1,in:112*z},{n:20,r:138*z,r0:70*z,w:23*z,f:p.a,e:p.b,m:2,in:86*z}],p);dot(g,0,0,86*z,p.d);arms(g,84*z,8,on(p,p.d),0);along(polar(204*z,()=>1),20*z,(x,y,a,i)=>i%2?rosette(g,x,y,3.4*z,6,p,0,1):dot(g,x,y,1.3*z,p.c));yield}
  if(v==2){const O=polar(182*z,t=>1),n=22;for(let i=0;i<n;i++)at(g,0,0,i*TAU/n,1,1,g=>{for(const s of[-1,1]){leaf(g,166*z,s*2*z,34*z,s*.95,-s*.7,p,p.s);leaf(g,168*z,s*2*z,27*z,s*.38,-s*.6,p,T(p.t2,-.08))}});for(let i=0;i<n;i++){const a=i*TAU/n;rosette(g,cos(a)*188*z,sin(a)*188*z,6*z,8,p,a,i%2?1:0)}yield;const B=on(p,p.b);bed(g,O.map(([x,y])=>[x*.96,y*.96]),B);const R=[];along(O.map(([x,y])=>[x*.87,y*.87]),27*z,(x,y,a,i)=>R.push([x,y,a,i]));for(const[x,y,a,i]of R)for(const e of[0,PI])leaf(g,x,y,19*z,a+e+.4,.6,p,p.t2);for(const[x,y,a,i]of R)i%2?rose(g,x,y,11*z,0,p,p.a):pink(g,x,y,12*z,a-PI/2,p,p.c,p.a);yield;const N=scallop(140*z,16,.05);bed(g,N,on(p,p.d));arms(g,128*z,8,on(p,p.d),0);line3(g,N,p,1.1*z);line3(g,O.map(([x,y])=>[x*.96,y*.96]),p,1.2*z);yield}
  if(v==3){const O=star(196*z,16,.17),N=star(160*z,16,.15),B=on(p,p.a,{a:p.b,b:'#C4643E',c:'#D9A04E',s:'#4F7B58',t2:'#8A8A4E'});bed(g,O,on(p,p.d));spin(g,16,g=>{palmette(g,166*z,0,15*z,0,p,0);for(const s of[-1,1])leaf(g,158*z,s*5*z,15*z,s*1.1,-s*.7,p,p.s)});bed(g,N,B);line3(g,O,p,1.4*z);spin(g,16,g=>{palmette(g,126*z,0,16*z,0,B,1);leaf(g,104*z,0,16*z,0,.2,B,B.s)});spin(g,16,g=>rosette(g,118*z,0,5.4*z,8,B,0,0),.5);line3(g,N,p,1.1*z);dot(g,0,0,100*z,p.b);arms(g,98*z,12,on(p,p.b,{b:p.d}),0);yield}
  g.restore()}
  // sprays that lean out of the border into the field
  yield*sides(g,cx,cy,w,h,A,(g,L,D)=>heavy(g,L,D,cy,q,g1,g2,v,z));
  const sp=on(p,p.g,{...(v==1?{}:{})}),S=cell(120*z,150*z,g=>{g.scale(z,z);g.translate(46,0);g.scale(-1,1);for(const s of[-1,1]){wire(g,bez([0,0],[18,s*8],[34,s*26],[30,s*46],22),[[2.8,p.k],[1.6,p.s]]);sickle(g,0,s*8,56,s*.95,s,p,p.s,p.t2,.14);leaf(g,8,s*3,26,s*.55,-s*.8,p,p.t2);leaf(g,24,s*20,18,s*.2,s*.8,p,p.s);pink(g,30,s*50,14,s*1.1,p,v==0?p.b:p.c,p.a);rosette(g,44,s*24,6,8,p,0,v==0?1:0)}wire(g,[[0,0],[42,0]],[[2.8,p.k],[1.6,p.s]]);leaf(g,20,2,18,.5,-.6,p,p.t2);leaf(g,20,-2,18,-.5,.6,p,p.t2);rose(g,14,0,17,0,p,p.b);pink(g,46,0,19,0,p,v==0?p.a:p.c,p.b)});
  const st=[1.5*92*z,1.5*92*z*.999,1.5*92*z,1.5*92*z][v];for(const s of[1,-1])for(const[,j,,y]of nodes(cx,cy,w,h,999,st,80)){if((s>0?w-cx:cx)<A-60*z)continue;S.lay(g,cx+s*(A-46*z+(46-14)*z*0+0),y,s,1)}yield})};

/* ================================================================ 8 Kashmar zir-khaki: what the earth gave back, set round a medallion */
// a bowl on a foot, a lamp, a drinking horn with a goat's head
const bowl=(g,x,y,H,q,c1,c2)=>at(g,x,y,0,1,1,g=>{const A=tone(c1);g.beginPath();g.moveTo(-H*.2,0);g.lineTo(-H*.12,-H*.2);g.bezierCurveTo(-H*.5,-H*.22,-H*.66,-H*.45,-H*.68,-H*.72);g.lineTo(H*.68,-H*.72);g.bezierCurveTo(H*.66,-H*.45,H*.5,-H*.22,H*.12,-H*.2);g.lineTo(H*.2,0);g.closePath();ink(g,A.m,q.k,1.6);g.save();g.clip();g.fillStyle=c2;g.fillRect(-H,-H*.64,H*2,H*.2);for(let i=-4;i<=4;i++)gul(g,i*H*.16,-H*.54,H*.075,{...q,a:q.i,b:c1},0);g.restore();g.beginPath();g.ellipse(0,-H*.72,H*.68,H*.09,0,0,TAU);ink(g,A.d,q.k,1.2);g.beginPath();g.ellipse(0,-H*.72,H*.56,H*.05,0,0,TAU);g.fillStyle=A.o;g.fill()});
const rhyton=(g,x,y,H,d,q,c1,c2)=>at(g,x,y,0,d,1,g=>{const P=bez([-H*.1,-H*.95],[-H*.12,-H*.4],[-H*.05,-H*.12],[H*.42,-H*.14],34),t=tone(c1);rib(g,P,u=>H*(.27-.15*u));ink(g,t.d,q.k,1.7);rib(g,P,u=>H*(.27-.15*u)*.84);g.fillStyle=t.m;g.fill();rib(g,P.slice(3,31),u=>H*.05);g.fillStyle=t.h;g.fill();for(const i of[3,6,14,17,25])wire(g,[0,1].map(e=>{const a=P[i],b=P[i+1],l=hypot(b[0]-a[0],b[1]-a[1]),w=H*(.27-.15*i/34)*.9*(e?1:-1);return[a[0]-(b[1]-a[1])/l*w,a[1]+(b[0]-a[0])/l*w]}),[[H*.055+1,q.k],[H*.055,c2]]);
 wire(g,bez([H*.46,-H*.28],[H*.4,-H*.6],[H*.16,-H*.62],[H*.14,-H*.42],20),[[H*.08+1.5,q.k],[H*.08,q.a]]);blob(g,[[.34,-.3],[.52,-.36],[.7,-.16],[.76,-.02],[.66,.03],[.48,-.02],[.34,-.04]],H);ink(g,t.l,q.k,1.3);dot(g,H*.55,-H*.2,H*.03+.3,q.k)});
// one find of the row: a number → a thing of height H standing on 0,0
const FIND=(g,n,H,q,C)=>{const[a,b,c]=C;n=n%10;n==0?vessel(g,0,0,H,0,q,a,b,c):n==1?beast(g,0,-H*.36,H*.86,1,q,b,0):n==2?vessel(g,0,0,H,1,q,b,a,c):n==3?bowl(g,0,0,H*.86,q,a,b):n==4?vessel(g,0,0,H,3,q,c,b,a):n==5?rhyton(g,-H*.12,0,H,1,q,b,c):n==6?vessel(g,0,0,H,5,q,a,c,b):n==7?bird(g,0,-H*.3,H*.95,1,q,b,a,1):n==8?vessel(g,0,0,H,4,q,b,c,a):beast(g,0,-H*.36,H*.84,1,q,a,1)};
designs['kashmar-zirkhaki']={fa:'زیرخاکی کاشمر',en:'Kashmar zir-khaki',from:'Kashmar',tone:['black','ivory','brown','turquoise'],
 dyes:[{k:'#080708',f:'#221C20',g:'#262126',t:'#353036',u:'#1C171B',d:'#6E1C20',a:'#E9CFA0',b:'#C0562E',c:'#5E9AA0',s:'#A8894E',t2:'#6F7F54',i:'#F7EDD8'},
  {k:'#2A1A12',f:'#5A2A1A',g:'#EBDFC6',t:'#F3EAD6',u:'#DFD0B2',d:'#27436A',a:'#A8462A',b:'#27436A',c:'#C8923E',s:'#6E7F4E',t2:'#8FA08A',i:'#FBF6E8'},
  {k:'#1C0E08',f:'#4A2818',g:'#7A4A2C',t:'#8A5838',u:'#6B3E23',d:'#2E1A12',a:'#F0DAB0',b:'#D08A3E',c:'#7FB0AC',s:'#C2A468',t2:'#94985E',i:'#FAF0DA'},
  {k:'#06242A',f:'#0E4C56',g:'#2C98A0',t:'#3CA7AE',u:'#22868F',d:'#123E58',a:'#FAEBCB',b:'#A83E2A',c:'#E4AA4E',s:'#0F5A5E',t2:'#1E6E68',i:'#FFF7E6'}],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),C=[[p.b,p.a,p.c],[p.a,p.b,p.c],[p.b,p.a,p.c],[p.b,p.a,p.c]][v],lt=v==1,soft={...p,a:T(p.g,lt?-.14:.16),b:T(p.g,lt?-.1:.1),c:T(p.g,lt?-.12:.13),s:T(p.g,lt?-.12:.1),t2:T(p.g,lt?-.08:.07),k:T(p.g,lt?-.2:-.12),i:T(p.g,lt?-.16:.2)};
  const H=62*z,things=[];const Q=v==3?{...p,a:p.i}:p;for(let n=0;n<10;n++){things.push(cell(H*2,H*1.9,g=>{g.translate(0,H*.62);FIND(g,n,H,Q,C)}));if(n%3==2)yield}const lay=(g,n,x,y,s=1,d=1,r=0)=>at(g,x,y,r,1,1,g=>things[n%10].lay(g,0,-H*.12*s,d*s,s));
  flood(g,w,h,p);
  // in the whole carpet the rows are spaced so that every find stands whole
  const Fd=room(o,w,h);
  if(v==0||v==3){// the finds stand in a circle, feet to the medallion
   const R=[158,150][v?1:0]*z,M=v?star(R*1.06,12,.13):scallop(R,20,.06),near=(x,y,r)=>hypot(x,y)<R*(v?1.04:1)+r;
   yield*grow(g,cx,cy,w,h,soft,null,[[M,8*z]],{seed:4+v,scale:.66*z,big:0});g.save();g.translate(cx,cy);
   if(v==0){// all upright on the bare earth, in quincunx, with small bushes between
    const a=(Fd?144:156)*z,b=(Fd?162:156)*z,out=(X,Y,m,n)=>Fd&&(abs(X)+m>Fd[0]||abs(Y)+n>Fd[1]);for(const[i,j,x,y]of nodes(cx,cy,w,h,a/2,b/2,60)){const X=x-cx,Y=y-cy;if((i+j)&1||near(X,Y,45*z)||out(X,Y,42,48))continue;lay(g,[[0,1,5,2,9,3],[4,7,8,1,6,0]][j&1][((((i-(j&1))/2+(j>>1)*2)%6)+6)%6],X,Y+4*z,1.05,X<0?-1:1)}yield;
    for(const[i,j,x,y]of nodes(cx,cy,w,h,a/2,b/2,60)){const X=x-cx,Y=y-cy;if(!((i+j)&1)||near(X,Y,20*z)||out(X,Y,18,12))continue;rosette(g,X,Y,6.4*z,8,p,0,i&2?1:0);for(const s of[-1,1])leaf(g,X+s*5*z,Y,12*z,s>0?-.3:PI+.3,s*.7,p,p.t2);for(const s of[-1,1])dot(g,X,Y+s*10*z,1.3*z,p.a)}yield}
   else{// every find in a window of its own, the windows tied in a net
    const a=(Fd?107.4:112)*z,b=118*z,O=tip(contour(43*z,48*z,3,.36,1.4),6*z,8*z,12*z),W=[p.i,p.d,'#F2D28C'],wn=[];for(let n=0;n<10;n++){const f=W[[0,1,0,2,1,2,1,0,2,0][n]],dk=f==p.d;wn.push(cell(a,b*1.02,g=>{const q=on(p,f,{t:T(f,dk?.05:-.03),u:T(f,dk?-.04:-.07),a:dk?p.i:p.b});bed(g,O,q);at(g,0,24*z,0,.86,.86,g=>FIND(g,n,H*.86,{...p,a:dk?p.i:p.b},dk?[p.i,p.b,p.c]:[p.b,'#1F6E78',p.i]));for(const s of[-1,1]){leaf(g,0,40*z,15*z,s>0?-.35:PI+.35,s*.7,p,dk?p.g:p.t2);rosette(g,s*30*z,-14*z,3*z,6,q,0,1)}rosette(g,0,38*z,4*z,8,q,0,0);line3(g,O,p,1*z,dk?p.c:p.d,dk?p.b:p.c)}));if(n%4==3)yield}
    for(const[i,j,x,y]of nodes(cx,cy,w,h,a/2,b/2,70)){const X=x-cx,Y=y-cy;if((i+j)&1){if(!near(X,Y,12*z)){for(let k=0;k<4;k++)palmette(g,X+cos(k*PI/2)*7*z,Y+sin(k*PI/2)*7*z,9*z,k*PI/2,p,1);rosette(g,X,Y,5*z,8,p,0,0)}}else if(Fd&&(abs(X)+50>Fd[0]||abs(Y)+57>Fd[1])){// no room for a window: a small bush at the edge
      const u=abs(Y)+57>Fd[1],q=u?[X,Math.sign(Y)*(Fd[1]-9)]:[Math.sign(X)*(Fd[0]-9),Y],t=u?-Math.sign(Y)*PI/2:X<0?0:PI;if(abs(q[0])+9>Fd[0]&&u)continue;for(const e of[-1,1]){leaf(g,q[0],q[1],24*z,t+e*1.15,-e*.7,p,p.s);palmette(g,q[0]+cos(t+e*.8)*13*z,q[1]+sin(t+e*.8)*13*z,7*z,t+e*.8,p,1)}palmette(g,q[0]+cos(t)*17*z,q[1]+sin(t)*17*z,12*z,t,p,0)}
    else if(!near(X,Y,54*z))wn[((i*3+j*2+1)%10+10)%10].lay(g,X,Y,X<0?-1:1)}yield}
   const D=on(p,p.d);bed(g,M,D);yield*wreath(g,M.map(([x,y])=>[x*.88,y*.88]),24*z,9*z,D);arms(g,118*z,v?6:10,D,0);line3(g,M,p,1.4*z);g.restore();yield}
  if(v==1){// shelves of a treasury: rows of finds under a line of flowers, a round medallion cut into them
   const b=Fd?Fd[1]/3:92*z,a=Fd?Fd[0]/6:82*z,sx=Fd?cx+a/2:cx,sy=Fd?cy+b/2:cy,M=scallop(172*z,16,.08);const l=cell(a,b,g=>{g.fillStyle=p.k;g.fillRect(-a/2-1,b/2-15*z,a+2,15*z);g.fillStyle=p.d;g.fillRect(-a/2-1,b/2-14*z,a+2,13*z);g.fillStyle=p.c;g.fillRect(-a/2-1,b/2-13*z,a+2,1.3*z);g.fillRect(-a/2-1,b/2-3.4*z,a+2,1.3*z);const q=on(p,p.d,{a:p.i,b:p.c,s:p.t2});for(let i=0;i<4;i++){const x=(i-1.5)*a/4;for(const s of[0,PI])leaf(g,x,b/2-7.6*z,9*z,s,.4,q,q.t2);rosette(g,x,b/2-7.6*z,4.3*z,6,q,0,i%2)}});
   yield*grow(g,cx,cy,w,h,soft,null,[[M,6]],{seed:9,scale:.6*z,big:0});for(const[i,j,x,y]of across(sx,sy,w,h,a,b))l.lay(g,x,y);yield;
   for(const[i,j,x,y]of across(sx,sy,w,h,a,b)){const hits=m=>hypot(max(0,abs(x-m-cx)-36*z),max(0,abs(y-cy)-34*z))<178*z;if(Fd&&(abs(x-cx)>Fd[0]||abs(y-cy)>Fd[1]))continue;if(!hits(0))lay(g,[0,1,2,7,3,5,6,9,8,4][(((i*3+j*7)%10)+10)%10],x,y+b/2-15*z-H*.62*.97,.97,x<cx?-1:1);for(const s of[-1])if(hypot(max(0,abs(x-a/2-cx)-12*z),max(0,abs(y-cy)-34*z))>178*z&&!(Fd&&x-a/2<cx-Fd[0]+20))spray(g,x+s*a/2,y+b/2-16*z,26*z,p,p.a,p.c,1)}yield;
   g.save();g.translate(cx,cy);const D=on(p,p.d,{a:p.i,b:p.a,c:p.c,s:'#9DB08A',t2:'#6F8F94'});bed(g,M,D);yield*wreath(g,M.map(([x,y])=>[x*.88,y*.88]),24*z,9.4*z,D);arms(g,130*z,12,D,1);line3(g,M,p,1.5*z);g.restore();yield}
  if(v==2){// a pointed medallion; the finds lie scattered and mirrored, corner pieces at the ends
   const up=h>w,tr=O=>up?O.map(([x,y])=>[y,x]).reverse():O,M=tr(tip(contour(176*z,150*z,5,.32,1.4),26*z,14*z,20*z)),I=M.map(([x,y])=>[x*.8,y*.8]),N=tr(contour(400*z,226*z,7,.32,1.75)),S=[[262,2,3,.72],[346,-2,0,.92],[244,-70,1,.88],[312,-84,2,.86],[196,-138,7,.72],[266,-146,8,.66],[232,82,8,.88],[308,76,9,.84],[182,142,5,.7],[258,150,6,.66]];
   yield*grow(g,cx,cy,w,h,soft,[N,10],[[M,8*z]],{seed:5,scale:.66*z,big:0});g.save();g.translate(cx,cy);for(const s of[-1,1])for(const[x,y,n,k]of S)up?lay(g,n,y*z,s*x*z,k,y<0?1:-1):lay(g,n,s*x*z,y*z,k,-s);yield;
   for(const s of[-1,1])for(const[x,y,r]of[[290,-36,5],[304,28,5],[206,-44,5],[204,44,5],[366,46,5],[346,-52,5],[270,112,5]])rosette(g,up?y*z:s*x*z,up?s*x*z:y*z,r*z,8,p,0,r%2);
   outside(g,N,-cx,-cy,w,h,on(p,p.d));g.restore();yield*grow(g,cx,cy,w,h,on(p,p.d),null,[[N,12*z]],{seed:6,scale:.85*z,big:.8});g.save();g.translate(cx,cy);line3(g,N,p,1.4*z);const D=on(p,p.d),E=on(p,'#1F5560',{c:p.b,b:'#B8452C'});bed(g,M,E);yield*wreath(g,M.map(([x,y])=>[x*.9,y*.89]),22*z,8*z,E);bed(g,I,D);arms(g,112*z,10,D,0);line3(g,I,p,z);line3(g,M,p,1.5*z);g.restore();yield}
 }};

/* ================================================================ 9 Tehran: a tall vase of flowers springing from the border */

/* ================================================================ 10 Sarouk of the old master: dense curling leaves, one scalloped medallion in another */
// an acanthus leaf rolled at its end: lobes along the outer side, a vein, the back of the leaf in a second dye
const curl=(g,x,y,an,L,s,q,c1,c2,wd=.2)=>{const n=34,d=L/n,P=run(x,y,an,n,s*.028,1.062,d),A=tone(c1),B=tone(c2),out=[],inn=[];for(let i=0;i<=n;i++){const u=i/n,a=P[max(0,i-1)],b=P[min(n,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l*s,ny=-(b[0]-a[0])/l*s,m=L*wd*(sin(PI*min(1,u*.94+.05))**.8),f=(u*7)%1;out.push([P[i][0]+nx*m*(.72+.5*sin(PI*f)**.7),P[i][1]+ny*m*(.72+.5*sin(PI*f)**.7)]);inn.push([P[i][0]-nx*m*.42,P[i][1]-ny*m*.42])}
 const F=(a,b)=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));[...b].reverse().forEach(([x,y])=>g.lineTo(x,y));g.closePath()};g.lineJoin='round';F(out,inn);ink(g,A.d,q.k,1.5);const mid=P.map((e,i)=>[e[0]*.32+out[i][0]*.68,e[1]*.32+out[i][1]*.68]);F(out,P);g.fillStyle=A.m;g.fill();F(mid,P);g.fillStyle=A.l;g.fill();F(P,inn);g.fillStyle=B.m;g.fill();
 g.lineWidth=.55;g.strokeStyle=A.o;for(let i=3;i<n-3;i+=2){g.beginPath();g.moveTo(...P[i]);const e=out[min(n,i+2)];g.lineTo(P[i][0]*.25+e[0]*.75,P[i][1]*.25+e[1]*.75);g.stroke()}wire(g,P,[[1.4,q.k],[.65,A.h]]);const E=P[n];dot(g,E[0],E[1],L*.045+.5,q.k);dot(g,E[0],E[1],L*.045-.2,B.l)};
// four curling leaves about a palmette: the repeat of the old master
const LEAFY=function*(g,cx,cy,w,h,q,c,z,ins,outs,seed,k){// leaves are thrown evenly in a quarter, each keeping clear of the last
 let X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));if(ins){const b=box(ins[0]);X=min(X,ceil(b[2]));Y=min(Y,ceil(b[3]))}
 const m=ctx(cnv(X,Y));plot(X,Y,ins,outs)(m);let D=m.getImageData(0,0,X,Y).data;const ok=(x,y,r)=>{for(let i=0;i<12;i++){const a=i*TAU/12;for(const e of[.55,1]){const u=floor(x+cos(a)*r*e),t=floor(y+sin(a)*r*e);if(u<2&&x>r*.0){if(u<0)return 0}if(t<0)return 0;if(u>=X||t>=Y)continue;if(D[(t*X+u)*4+3]<90)return 0}}return 1},R=rng(seed),S=[];
 for(let i=0;i<X*Y/42;i++){const r=(i<X*Y/110?25:16)*z*(k||1),x=R()*(X+r),y=R()*(Y+r);if(!ok(x,y,r)||S.some(e=>hypot(e[0]-x,e[1]-y)<(e[2]+r)*.98))continue;S.push([x,y,r,R()*TAU,R()<.5?-1:1,floor(R()*4)])}
 // flowers sit on both axes
 const ax=[];for(let x=30*z;x<X+30;x+=2){const r=17*z;if(x<X-2&&!(D[(2*X+floor(x))*4+3]>90))continue;let good=1;for(const e of[-r,r]){const u=floor(x+e);if(u<0||u>=X)continue;if(!(D[(2*X+u)*4+3]>90))good=0}if(!good||S.some(e=>hypot(e[0]-x,e[1])<e[2]+r*.75)||ax.some(e=>abs(e-x)<r*2.5))continue;ax.push(x)}yield;
 const l=field(X,Y,k=>{plot(X,Y,ins,outs)(k);k.globalCompositeOperation='destination-out';for(const[x,y,r]of S){k.beginPath();k.arc(x,y,r*.93,0,TAU);k.fill()}for(const x of ax){k.beginPath();k.arc(x,0,19*z,0,TAU);k.fill()}},q,{seed:seed+2,scale:.6*z,big:0});yield;yield*four(g,cx,cy,w,h,l);
 const L=S.map(([x,y,r,a,s,n])=>g=>{const p1=c[n%c.length],p2=c[(n+1)%c.length];// a rolled leaf, its small back leaf, a flower in the roll
   const px=x-cos(a)*r*.95+sin(a)*s*-r*.25,py=y-sin(a)*r*.95-cos(a)*s*-r*.25;leaf(g,px,py,r*1.1,a+s*.75,-s*.8,q,q.t2);curl(g,px,py,a-s*.75,r*2.35,s,q,p1[0],p1[1],.17);n%2?palmette(g,x+cos(a)*r*.12,y+sin(a)*r*.12,r*.36,a+s*1.2,q,1):rosette(g,x+cos(a)*r*.12,y+sin(a)*r*.12,r*.32,8,q,0,1);rosette(g,px,py,r*.14+.8,6,q,0,2)});yield;yield*four(g,cx,cy,w,h,L);
 g.save();g.translate(cx,cy);for(const s of[-1,1])for(const x of ax)if(s>0?x<w-cx+30:x<cx+30)palmette(g,s*x,0,17*z,s>0?0:PI,q,0);g.restore();yield};
designs['sarouk-master']={fa:'ساروق استاد کهن',en:'Old master Sarouk',from:'Sarouk',tone:['ivory','navy','green','copper'],
 dyes:[{k:'#25151A',f:'#6A2018',g:'#ECE1CA',t:'#F4ECDA',u:'#E0D2B6',d:'#1D315C',a:'#B5402E',b:'#27497A',c:'#D09A4C',s:'#5E7F58',t2:'#8AA08C',i:'#FCF7E8'},
  {k:'#060A18',f:'#12204A',g:'#182C5C',t:'#22386C',u:'#12234C',d:'#A8382C',a:'#F0D8AC',b:'#CC5A3C',c:'#7FAAC4',s:'#A9A062',t2:'#5E8E88',i:'#F9F0DC'},
  {k:'#0A1810',f:'#1C4630',g:'#2F6A48',t:'#3B7955',u:'#26593B',d:'#6E1A22',a:'#F2DDAE',b:'#C9503C',c:'#E2AC54',s:'#9CB878',t2:'#6A9C74',i:'#FBF2DC'},
  {k:'#260F08',f:'#74280F',g:'#B4502A',t:'#C26038',u:'#A04220',d:'#1C2F4C',a:'#F5DEB0',b:'#24466A',c:'#E8B25C',s:'#C9B676',t2:'#7E8E58',i:'#FCF2DC'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),lt=v==0;
  // the outer field with its leaves, then the great medallion, then the inner one under the centre
  const O=[tip(contour(296*z,212*z,8,.36,1.5),20*z,10*z,16*z),tip(contour(268*z,190*z,5,.4,1.3),30*z,10*z,20*z),scallop(262*z,16,.09),tip(contour(320*z,176*z,7,.36,1.45),24*z,12*z,18*z)][v],I=[tip(contour(176*z,146*z,6,.36,1.4),14*z,10*z,14*z),scallop(160*z,12,.1),tip(contour(172*z,150*z,4,.42,1.3),18*z,14*z,16*z),star(178*z,12,.17)][v];
  const N=[on(p,p.d,{a:'#F0DDB8',b:'#D2603C',c:'#E0B060',s:'#8AAE8A',t2:'#5F8FA4'}),on(p,p.i,{k:p.k,a:'#B23A2C',b:'#27497A',c:'#CF9440',s:'#5E7F58',t2:'#8AA08C',d:'#27497A',t:T(p.i,.02),u:T(p.i,-.05)}),on(p,'#EFE0BC',{a:'#A8303A',b:'#1F5A44',c:'#D0903C',s:'#4E7F58',t2:'#8FA878',d:'#1F5A44'}),on(p,p.d,{b:'#D8663C',c:'#7FAFC4',s:'#A9A86A',t2:'#5F8F84'})][v],M=[on(p,'#A83828',{a:'#F5E2B8',b:'#23406E',c:'#E2AE5C',s:'#C9B676',t2:'#8FA06C'}),on(p,p.d,{a:'#F5E2B8',b:'#1D315C',c:'#E8B25C',s:'#D0B676',t2:'#8FA06C'}),on(p,p.d,{a:'#F5E2B8',b:'#2F6A48',c:'#E2AC54',s:'#B9B676',t2:'#7E9C64'}),on(p,'#EBD9B0',{a:'#A8402A',b:'#24466A',c:'#C98B3A',s:'#5E7F58',t2:'#8FA08A'})][v];
  const pr=q=>okl(q.g)[0]>.72?[[q.a,q.c],[q.b,q.t2],[q.s,q.c],[q.a,q.b]]:[[q.a,q.b],[q.c,q.a],[q.s,q.c],[q.b,q.a]];
  flood(g,w,h,p);yield*LEAFY(g,cx,cy,w,h,p,pr(p),z,null,[[O,12*z]],11+v,1);
  g.save();g.translate(cx,cy);bed(g,O,N);g.restore();yield*LEAFY(g,cx,cy,w,h,N,pr(N),z,[O,16*z],[[I,11*z]],[5,9,14,7][v],[.86,.86,.86,.8][v]);
  g.save();g.translate(cx,cy);line3(g,O,p,1.6*z,N.a==p.a?p.a:v==0?p.c:p.a,v==0?p.a:p.b);crest(g,O,23*z,6.4*z,p,v==0?p.a:p.c,v==0?p.b:p.a);yield;bed(g,I,M);yield*wreath(g,I.map(([x,y])=>[x*.89,y*.88]),22*z,8.4*z,M);arms(g,116*z,[10,12,8,12][v],M,0);line3(g,I,p,1.4*z,M.c,p.k);g.restore();yield})};

}
}
export default designs;
