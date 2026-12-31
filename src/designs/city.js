/* designs of the school: city
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, ceil, cell, contour, cord, cos, dia, dot, field, floor, four,
  guard, heart, hem, hypot, ink, leaf, lotus, main, max, min, ogee, okl, palmette, polar, rosette, round,
  shaded, sin, tone, trace, under,
} from '../loom.js';

const designs = {};
{
/* ================================================================ the court and city workshops */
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
const plot=(X,Y,ins,outs)=>k=>{k.fillStyle='#000';if(ins){trace(k,ins[0]);k.fill();k.globalCompositeOperation='destination-out';bands(k,ins[0],[[ins[1]*2,'#000']])}else k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';for(const[O,m]of outs||[]){trace(k,O);k.fill();bands(k,O,[[m*2,'#000']])}};
const grow=function*(g,cx,cy,w,h,q,ins,outs,o){let X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));if(ins){const b=box(ins[0]);X=min(X,ceil(b[2]));Y=min(Y,ceil(b[3]))}const l=field(X,Y,plot(X,Y,ins,outs),q,o);yield;yield*four(g,cx,cy,w,h,l)};
// one tile, turned over at every seam
const mirror=(g,cx,cy,w,h,a,b,c)=>{for(let j=-ceil(cy/b)-1;j*b<h-cy;j++)for(let i=-ceil(cx/a)-1;i*a<w-cx;i++)c.lay(g,cx+(i+.5)*a,cy+(j+.5)*b,i&1?-1:1,j&1?-1:1)};
const nodes=function*(cx,cy,w,h,a,b,m=40){for(let j=-ceil((cy+m)/b);j*b<h-cy+m;j++)for(let i=-ceil((cx+m)/a);i*a<w-cx+m;i++)yield[i,j,cx+i*a,cy+j*b]};
// a carpet lying along the longer side of the carpet
const lie=fn=>function*(g,w,h,p,o){if(h<=w)return yield*fn(g,w,h,p,o);g.save();g.transform(0,1,1,0,0,0);yield*fn(g,h,w,p,{...o,cx:o.cy,cy:o.cx});g.restore()};
const Z=o=>min(1,max(.62,o.L/150));

/* --- eslimi: the split leaves and ribbons of the court --- */
const run=(x,y,an,n,c,k=1,d=1.5)=>{const P=[[x,y]];for(let i=0;i<n;i++){x+=cos(an)*d;y+=sin(an)*d;an+=c;c*=k;P.push([x,y])}P.an=an;return P};
const bez=(a,b,c,d,n=40)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[0,1].map(j=>u*u*u*a[j]+3*u*u*t*b[j]+3*u*t*t*c[j]+t*t*t*d[j])});
const rib=(g,P,W,e=0)=>{const A=[],B=[],n=P.length-1;for(let i=0;i<=n;i++){const a=P[max(0,i-1)],b=P[min(n,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,m=W(i/n);A.push([P[i][0]+nx*m*(1+e),P[i][1]+ny*m*(1+e)]);B.push([P[i][0]-nx*m*(1-e),P[i][1]-ny*m*(1-e)])}g.beginPath();A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));B.reverse().forEach(([x,y])=>g.lineTo(x,y));g.closePath()};
const wire=(g,P,l)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineCap='round';g.lineJoin='round';for(const[w,c]of l){g.lineWidth=w;g.strokeStyle=c;g.stroke()}};
const horn=(g,P,w,c,q,lw=.9)=>{const t=tone(c),W=u=>w*(sin(PI*(.05+.95*u)**.72)**1.15*(1+.28*cos(u*TAU*2.5))+.07);rib(g,P,W);ink(g,t.d,q.k,lw);rib(g,P,u=>W(u)*.68);g.fillStyle=t.m;g.fill();rib(g,P,u=>W(u)*.26);g.fillStyle=t.h;g.fill()};
const split=(g,x,y,an,L,w,c,q,b=.03)=>{const n=L/1.5,k=1+1.7/n;horn(g,run(x,y,an+.35,n*.62,-b*1.5,1+2.4/n),w*.7,c,q);const P=run(x,y,an-.1,n,b,k),m=P[floor(n*.45)];wire(g,run(m[0],m[1],an+b*n*.5-1,n*.2,-b*4),[[1.7,q.k],[.8,tone(c).l]]);horn(g,P,w,c,q);dot(g,x,y,w*.55,q.k);dot(g,x,y,w*.38,tone(c).l)};
const ribbon=(g,P,w,c,q)=>{const t=tone(c),W=u=>w*min(1,.35+u*8,.35+(1-u)*8);rib(g,P,W);ink(g,t.d,q.k,1.1);rib(g,P,u=>W(u)-.7);g.fillStyle=t.l;g.fill();rib(g,P,u=>W(u)*.45);g.fillStyle=t.d;g.fill()};
/* a great serrated sickle leaf, two dyes, small flowers on its spine */
const sickle=(g,x,y,l,r,s,q,c1,c2,wd=.17)=>at(g,x,y,r,1,s,g=>{const N=26,b=l*.34,S=u=>[l*u,-b*sin(PI*u)**1.1],up=[],dn=[],mid=[];for(let i=0;i<=N;i++){const u=i/N,[X,Y]=S(u),e=.8+.45*((u*8)%1),m=l*wd*sin(PI*u**.8);up.push([X+l*.02*((u*8)%1),Y-m*e]);dn.push([X,Y+m*.72]);mid.push([X,Y])}
 const T1=tone(c1),T2=tone(c2),P=(a,b)=>{g.beginPath();a.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));[...b].reverse().forEach(([x,y])=>g.lineTo(x,y));g.closePath()};
 P(up,dn);ink(g,T1.d,q.k,1.3);P(up,mid);g.fillStyle=T1.l;g.fill();P(mid,dn);g.fillStyle=T2.m;g.fill();
 g.lineWidth=.5;g.strokeStyle=T1.d;for(let i=3;i<N-1;i+=2){g.beginPath();g.moveTo(...mid[i]);g.lineTo(up[i+1][0]*.35+mid[i+1][0]*.65,up[i+1][1]*.72+mid[i+1][1]*.28);g.stroke()}
 wire(g,mid,[[1.3,q.k],[.6,T1.h]]);for(let i=5;i<N-3;i+=4)dot(g,mid[i][0],mid[i][1]+l*.05*sin(PI*i/N),l*.017+.25,T1.h)});
/* spirals of the Shah Abbasi carpets */
const coil=(x,y,R,d,a0,n)=>{const N=ceil(R*n*2.6);return Array.from({length:N+1},(_,i)=>{const t=i/N,r=R*(1-t*.84),a=a0+d*t*n*TAU;return[x+cos(a)*r,y+sin(a)*r]})};
const spiral=(g,x,y,R,d,a0,n,q,o={})=>{const P=coil(x,y,R,d,a0,n),c=o.c||q.s,lw=o.lw||1.25;wire(g,P,[[lw+1,q.k],[lw,c],[lw*.35,tone(c).h]]);let s=0,i0=0,k=0,top=[];const gap=R*.84/n,st=o.st||8.5;
 for(let i=2;i<P.length-6;i++){s+=hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);if(s<st)continue;s=0;const[X,Y]=P[i],A=atan2(Y-P[i-1][1],X-P[i-1][0]),m=k++%6,e=k%2?1:-1;
  if(m==2||m==5){const b=A-d*(m==2?1.1:-1.1),l=gap*.34,r=min(gap*.21,o.r||7);wire(g,run(X,Y,b,l/1.5,e*.06),[[1.6,q.k],[.8,c]]);top.push(()=>rosette(g,X+cos(b)*l,Y+sin(b)*l,r,8,q,A,(k0+m)%5))}
  else top.push(()=>leaf(g,X,Y,min(gap*.42,o.l||12),A+e*.75,-e*.85,q,[q.s,q.t2,q.c,q.s][m%4]));const k0=k}
 top.forEach(f=>f());return P[P.length-1]};
/* roses, tulips and carnations of the nineteenth century; each is drawn once */
const pots=new Map(),kept=(key,w,h,fn)=>{key=K+'|'+key;let c=pots.get(key);if(!c){if(pots.size>400)pots.clear();pots.set(key,c=cell(w,h,fn))}return c};
const lobe=(g,x,y,rx,ry,rot,c,k,lw)=>at(g,x,y,rot,1,1,g=>{const t=tone(c);g.beginPath();g.ellipse(0,0,rx,ry,0,0,TAU);ink(g,t.d,k,lw);g.beginPath();g.ellipse(rx*.14,0,rx*.78,ry*.8,0,0,TAU);g.fillStyle=t.m;g.fill();g.beginPath();g.ellipse(rx*.42,0,rx*.4,ry*.56,0,0,TAU);g.fillStyle=t.h;g.fill()});
const rose=(g,x,y,r,rot,q,c)=>kept(['rose',r|0,q.k,c].join(),r*2.5,r*2.5,g=>{for(let i=0;i<7;i++)lobe(g,cos(i*TAU/7)*r*.6,sin(i*TAU/7)*r*.6,r*.42,r*.4,i*TAU/7,c,q.k,.9);const D=T(c,-.07,1.1);for(let i=0;i<5;i++){const a=(i+.4)*TAU/5;lobe(g,cos(a)*r*.34,sin(a)*r*.34,r*.32,r*.3,a,i%2?c:D,T(c,-.22),.7)}for(let i=0;i<3;i++){const a=i*TAU/3+.9;lobe(g,cos(a)*r*.13,sin(a)*r*.13,r*.2,r*.17,a,D,T(c,-.24),.6)}dot(g,0,0,r*.09,T(c,-.2))}).lay(g,x,y,1,1);
const pink=(g,x,y,r,rot,q,c,c2)=>at(g,x,y,rot,1,1,g=>kept(['pink',r|0,q.k,c,c2].join(),r*2.6,r*2.6,g=>{for(let i=-3;i<=3;i++)at(g,0,0,i*.3,1,1,g=>shaded(g,heart,r*(1.12-abs(i)*.05),r*.17,0,i%2?c2:c,q.k,.8));for(let i=-1;i<=1;i++)at(g,0,0,i*.36,1,1,g=>shaded(g,ogee,r*.62,r*.15,0,i?c:c2,q.k,.7));for(const s of[-1,1])leaf(g,-r*.1,0,r*.6,s*.95,s*.8,q,q.s);ogee(g,r*.32,r*.17,-r*.26);ink(g,tone(q.s).l,q.k,.8)}).lay(g,0,0));
const tulip=(g,x,y,r,rot,q,c,c2)=>at(g,x,y,rot,1,1,g=>kept(['tul',r|0,q.k,c,c2].join(),r*2.6,r*2,g=>{for(const s of[-1,1])at(g,-r*.1,0,s*.42,1,1,g=>shaded(g,ogee,r*1.05,r*.22,-r*.15,c2,q.k,.8));shaded(g,ogee,r*1.1,r*.26,-r*.3,c,q.k,.8);for(const s of[-1,1])leaf(g,-r*.3,0,r*.6,s*1.1,s*.9,q,q.s)}).lay(g,0,0));

/* --- edges --- */
const line3=(g,O,q,z=1,c=q.a,m=q.b)=>{const t=tone(c);bands(g,O,[[7,q.k],[6,t.d],[5.2,t.l],[3.9,q.k],[3,m],[1,q.k]].map(([w,c])=>[w*z,c]))};
// a crest of small split leaves standing on a contour
const crest=(g,O,st,r,q,c1,c2,side=1)=>{const c=kept(['crest',r,q.k,c1,c2].join(),r*3.2,r*3.2,g=>{g.rotate(-PI/2);for(const s of[-1,1])horn(g,run(0,0,s*.75,r*.62,-s*.13),r*.17,c2,q,.8);shaded(g,ogee,r*1.25,r*.3,-r*.1,c1,q.k,.8);dot(g,0,0,r*.16,c2)});along(O,st,(x,y,a)=>at(g,x,y,a+(side>0?0:PI),1,1,g=>c.lay(g,0,0)))};
// a ring of flowers and leaves along a contour
const wreath=function*(g,O,st,r,q,o={}){const L=[];along(O,st,(x,y,a,i)=>L.push([x,y,a,i]));let n=0;for(const[x,y,a,i]of L){for(const e of[-1,1])for(const s of[-1,1])leaf(g,x+cos(a)*e*r*.6,y+sin(a)*e*r*.6,st*.42,(e>0?a:a+PI)+s*e*.5,s*e*.7,q,s>0?q.s:q.t2);if(++n%40==39)yield}for(const[x,y,a,i]of L){i%2?palmette(g,x,y,r*1.06,a-PI/2*(o.in?-1:1),q,o.v??0):rosette(g,x,y,r*.86,8,q,a,o.w??1);if(++n%40==39)yield}};
/* a pendant and its cartouche on the axis, pointing to +x from x0 */
const drops=(g,x0,q,z=1,o={})=>{const c=kept(['drop',z,o.v|0,q.g,q.k,q.a,q.b].join(),150*z,130*z,g=>{g.scale(z,z);g.translate(-72,0);const B=o.v==1?contour(11,44,3,.34,1.5):o.v==2?shift(contour(17,30,4,.36,1.5),2,0):tip(contour(12,38,3,.3,1.35),0,7,9),D=o.v==1?tip(contour(24,21,3,.34,1.4),12,0,10):o.v==2?tip(contour(30,24,4,.34,1.35),10,0,10):tip(contour(26,18,3,.33,1.3),14,0,9);
 wire(g,[[0,0],[118,0]],[[2.4,q.k],[1.2,q.a]]);const b=shift(B,18,0),d=shift(D,66,0);for(const s of[-1,1]){horn(g,run(36,0,s*.9,22,-s*.1),2.6,q.c,q);horn(g,run(98,0,s*1.25,16,-s*.13),2.2,q.c,q);leaf(g,8,s*3,14,s*2.1,-s*.8,q,q.s)}
 for(const[O,x]of[[b,18],[d,66]]){bed(g,O,q,3,.8);line3(g,O,q,.72)}
 palmette(g,68,0,13,0,q,1);for(const s of[-1,1]){leaf(g,58,s*3,13,PI-s*.5,s*.8,q,q.s);rosette(g,54,s*8,3,5,q,0,2);rosette(g,18,s*(o.v==2?15:20),4,6,q,0,2);leaf(g,18,s*8,9,s*PI/2,0,q,q.s)}rosette(g,18,0,6.5,8,q,0,1);palmette(g,106,0,8,0,q,0)});for(const s of[1,-1])at(g,0,0,0,s,1,g=>c.lay(g,x0+72*z,0))};

/* --- borders across the carpet, at the distance A on both sides of the centre. Inner edge first --- */
/* not on a near piece: there only a strip of them would show at both ends */
const sides=function*(g,cx,cy,w,h,A,fn){if(w<700&&abs(cx-w/2)<1)return;for(const s of[1,-1]){const L=s>0?w-cx-A:cx-A;if(L<=0)continue;g.save();g.translate(cx,0);g.scale(s,1);g.translate(A,0);g.beginPath();g.rect(-1,0,L+2,h);g.clip();g.transform(0,1,1,0,0,0);yield*fn(g,h,L);g.restore();yield}};
const centred=(L,cy,st)=>cy-st*(ceil(cy/st)+1);
// strapwork border: palmettes held in pairs of split leaves
const strap=(g,L,y,W,cy,q,gd,o={})=>{const Q=on(q,gd),st=W*(o.st||1.5);g.fillStyle=q.k;g.fillRect(-9,y-.6,L+18,W+1.2);g.fillStyle=gd;g.fillRect(-9,y+.4,L+18,W-.8);under(g,-9,y,L+18,W,Q,4,.9);
 const c=cell(st*2,W*1.1,g=>{const R=W*.4;for(const e of[-1,1])at(g,0,0,0,e,1,g=>{for(const s of[-1,1]){horn(g,bez([1,s*R*1.12],[st*.32,s*R*1.1],[st*.52,s*R*.6],[st*.36,s*R*.1]),W*.055,q.a,q);horn(g,bez([st*.3,s*R*.8],[st*.5,s*R*1.2],[st*.72,s*R*1.1],[st*.74,s*R*.66]),W*.035,q.c,q);leaf(g,st*.42,s*R*.55,W*.2,s*.2,-s*.8,q,q.s);rosette(g,st*.72,s*R*.98,W*.055,5,q,0,2)}});
  palmette(g,0,W*.06,W*.27,-PI/2,q,0)});
 const d=cell(st,W,g=>{rosette(g,0,0,W*.17,10,q,0,o.v||1);for(const s of[-1,1]){leaf(g,0,s*W*.17,W*.2,s*PI/2-.6,.7,q,q.s);leaf(g,0,s*W*.17,W*.2,s*PI/2+.6,-.7,q,q.t2)}});
 for(let x=centred(L,cy,st);x<L+st;x+=st){d.lay(g,x+st/2,y+W/2);c.lay(g,x,y+W/2)}};
// cartouche border: long and short panels in turn
const panels=(g,L,y,W,cy,q,gd,d1,d2)=>{const st=W*2.5;g.fillStyle=q.k;g.fillRect(-9,y-.6,L+18,W+1.2);g.fillStyle=gd;g.fillRect(-9,y+.4,L+18,W-.8);under(g,-9,y,L+18,W,on(q,gd),4,.9);
 const O=tip(contour(W*.66,W*.36,4,.3,1.7),6,0,7),S=contour(W*.32,W*.38,3,.34,1.6),a=on(q,d1),b=on(q,d2),A=cell(W*1.7,W,g=>{bed(g,O,a);line3(g,O,a,.6);palmette(g,0,W*.05,W*.24,-PI/2,a,1);for(const e of[-1,1]){rosette(g,e*W*.38,0,W*.09,8,a,0,0);for(const s of[-1,1]){leaf(g,e*W*.2,s*2,W*.2,(e>0?0:PI)+s*e*.6,s*e*.8,a,a.s);leaf(g,e*W*.44,0,W*.14,(e>0?0:PI)+s*e*.4,s*e*.5,a,a.t2)}}}),B=cell(W,W,g=>{bed(g,S,b);line3(g,S,b,.6);rosette(g,0,0,W*.2,8,b,0,0);for(let i=0;i<4;i++)leaf(g,cos(i*PI/2)*W*.17,sin(i*PI/2)*W*.17,W*.13,i*PI/2,0,b,b.s)});
 for(let x=centred(L,cy,st);x<L+st;x+=st){A.lay(g,x,y+W/2);B.lay(g,x+st/2,y+W/2);for(const e of[-1,1])for(const s of[-1,1])rosette(g,x+e*st*.31,y+W/2+s*W*.35,W*.06,5,q,0,1)}};

// and band after band to the edge of the carpet
const beyond=function*(g,L,y,D,cy,q,g1,g2,g3){for(let i=0;y<D;i++){guard(g,L,y,8,q,1,g3);guard(g,L,y+8,14,q,i%2?3:0,g2);yield;guard(g,L,y+22,6,q,2);if(y+28<D)i%2?panels(g,L,y+28,48,cy,q,g1,g2,g3):strap(g,L,y+28,48,cy,q,g1,{v:2});y+=76;yield}};
/* great motifs set by hand in one quarter, turned over into the other three; the fine field grows round them
   [kind, x, y, size, turn, …] ; w = a stem through points */
const DRAW={p:(g,q,[,x,y,r,a,v=0])=>palmette(g,x,y,r,a||0,q,v),r:(g,q,[,x,y,r,n,v=0])=>rosette(g,x,y,r,n||8,q,0,v),k:(g,q,[,x,y,l,a,s,c1,c2])=>{const X=x+cos(a)*l*.04,Y=y+sin(a)*l*.04;leaf(g,X,Y,l*.3,a-s*2.1,s*.8,q,q.t2);leaf(g,X,Y,l*.36,a+s*.25,s*.7,q,q.t2);sickle(g,x,y,l,a,s,q,c1||q.s,c2||q.c,.115);rosette(g,X,Y,l*.075+1,6,q,0,1)},l:(g,q,[,x,y,l,a,b,c])=>leaf(g,x,y,l,a,b,q,c||q.s),
 w:(g,q,[,P,c,z=1])=>wire(g,P,[[2.6*z,q.k],[1.5*z,c||q.s],[.5*z,tone(c||q.s).h]]),e:(g,q,[,x,y,L,a,w,c,b])=>split(g,x,y,a,L,w,c||q.a,q,b),h:(g,q,[,P,w,c])=>horn(g,P,w,c||q.a,q),o:(g,q,[,x,y,r,a,c])=>rose(g,x,y,r,a||0,q,c||q.b),c:(g,q,[,x,y,r,a,c,d])=>pink(g,x,y,r,a||0,q,c||q.b,d||q.a),t:(g,q,[,x,y,r,a,c,d])=>tulip(g,x,y,r,a||0,q,c||q.b,d||q.a)};
const veil=(k,L)=>{k.globalCompositeOperation='destination-out';k.lineCap='round';const c=(x,y,r)=>{k.beginPath();k.arc(x,y,r,0,TAU);k.fill()},path=(P,w)=>{k.beginPath();P.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.lineWidth=w;k.strokeStyle='#000';k.stroke()};
 for(const m of L){const[t,x,y,r,a]=m;if(t=='w')path(x,3.4);else if(t=='h')path(x,y*2+3);else if(t=='k')path(Array.from({length:14},(_,i)=>{const u=i/13,X=r*u,Y=-m[5]*r*.34*sin(PI*u)**1.1;return[x+X*cos(a)-Y*sin(a),y+X*sin(a)+Y*cos(a)]}),r*.3);else if(t=='l')path([[x,y],[x+cos(a)*r,y+sin(a)*r]],r*.45);else if(t=='e')path(run(x,y,a-.1,r/1.5,m[7]||.03,1+2.55/r),m[5]*2+4);else c(x,y,r*(t=='p'?1.02:1.06)+1.5)}};
const scene=function*(g,cx,cy,w,h,q,ins,outs,L,o){let X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));if(ins){const b=box(ins[0]);X=min(X,ceil(b[2]));Y=min(Y,ceil(b[3]))}const m=plot(X,Y,ins,outs),l=field(X,Y,k=>{m(k);veil(k,L)},q,o);yield;yield*four(g,cx,cy,w,h,l);yield*four(g,cx,cy,w,h,L.map(e=>g=>DRAW[e[0]](g,q,e)))};
/* grounds one inside the other: {O contour, q dyes, m margin, n gap to the next, s scale, e edge, w wreath, L motifs} */
const nest=function*(g,cx,cy,w,h,L,z=1){for(let i=0;i<L.length;i++){const e=L[i],n=L[i+1];g.save();g.translate(cx,cy);bed(g,e.O,e.q,i+2);g.restore();if(e.s)yield*scene(g,cx,cy,w,h,e.q,[e.O,e.m??9],n?[[n.O,e.n??6]]:null,e.L||[],{seed:e.seed||i*5+3,scale:e.s*z,big:e.big});g.save();g.translate(cx,cy);if(e.w)yield*wreath(g,shift(e.O,0,0,e.w[0]),e.w[1]*z,e.w[2]*z,e.q,e.w[3]);if(e.e)yield*e.e(g,e.O,e.q);g.restore();yield}};
const E={cord:z=>function*(g,O,q){cord(g,O,q,1,z)},line:(z,c,m)=>function*(g,O,q){line3(g,O,q,z,c,m)},hem:q=>function*(g,O){yield*hem(g,O,q)}};
const dropOut=(x0,z,v)=>[[shift(contour((v==2?19:13)*z,(v==1?46:v==2?32:46)*z,3,.3,1.4),x0+18*z,0),3],[shift(contour((v==2?34:28)*z,(v==2?25:21)*z,3,.3,1.3),x0+66*z,0),4],[shift(contour(15*z,13*z,3,.3,1.6),x0+106*z,0),2]];

/* ================================================================ 1 Isfahan: spirals of Shah Abbas */
designs['isfahan-spirals']={fa:'شاه‌عباسی اصفهان',en:'Isfahan Shah Abbasi',from:'Isfahan',tone:['ivory','blue','rose','turquoise','rose pink'],
 dyes:[{k:'#2A1A1C',f:'#6B1A22',g:'#E9DCC0',t:'#F2E8D2',u:'#DCCBA8',d:'#16294F',a:'#A8202E',b:'#1D3B70',c:'#C98B3A',s:'#4C6E55',t2:'#6E93AE',i:'#FBF4E2'},
  {k:'#070C22',f:'#13245E',g:'#17307A',t:'#213F93',u:'#102462',d:'#7A1424',a:'#E8CFA0',b:'#C23A3C',c:'#5FA5C4',s:'#C39A54',t2:'#4F8F7C',i:'#F6EBD2'},
  {k:'#2B0A14',f:'#7A1B33',g:'#B8405A',t:'#C95570',u:'#A2334C',d:'#1C2C52',a:'#F2DDB4',b:'#23406F',c:'#E8A25C',s:'#EBC98A',t2:'#5F8E78',i:'#FFF3DC'},
  {k:'#06262C',f:'#0B4B55',g:'#1B8C92',t:'#2AA0A4',u:'#137A80',d:'#0D2F4E',a:'#F4E3BC',b:'#B4373B',c:'#E5AE4E',s:'#C9DDB4',t2:'#0E4F63',i:'#FFF6DE'},
  {k:'#2B0A14',f:'#7A1B33',g:'#B8405A',t:'#C95570',u:'#A2334C',d:'#1C2C52',a:'#F2DDB4',b:'#23406F',c:'#E8A25C',s:'#EBC98A',t2:'#5F8E78',i:'#FFF3DC'}],
 draw:lie(function*(g,w,h,p,o){const pink=o.v==4;if(pink)o={...o,v:2,seed:6};const{cx,cy,v}=o,z=Z(o),a=[104,86,124,96][v]*z,b=[104,92,112,96][v]*z,R=min(a,b)*.47;flood(g,w,h,p);yield;
  const TN=[1.7,1.5,1.9,1.55][v];
  const fil=field(ceil(a),ceil(b),k=>{k.fillStyle='#000';k.fillRect(0,0,a-1.5,b-1.5);k.globalCompositeOperation='destination-out';const c=(x,y,r)=>{k.beginPath();k.arc(x,y,r,0,TAU);k.fill()};
   for(const[x,y]of[[0,0],[a,b],[a,0],[0,b]]){c(x,y,R*.42);for(let i=0;i<8;i++){k.beginPath();k.moveTo(x,y);k.lineTo(x+cos(i*TAU/8)*R*.66,y+sin(i*TAU/8)*R*.66);k.lineWidth=R*.16;k.stroke()}}
   if(v==1)for(const y of[0,b])c(a/2,y,17*z);c(a/2,b/2,R*.34);k.beginPath();coil(a/2,b/2,R,1,PI*1.25,TN).forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.lineWidth=R*.2;k.stroke()},p,{seed:5+v,scale:.55,big:0,gap:.9});yield;
  const tile=cell(a,b,g=>{g.translate(-a/2,-b/2);fil.forEach(f=>f(g));
   spiral(g,a/2,b/2,R,1,PI*1.25,TN,p,{c:p.s,st:8.5*z,l:12*z});palmette(g,a/2,b/2,R*.3,-PI/4,p,v%3)});yield;
  mirror(g,cx,cy,w,h,a,b,tile);yield;
  // where the spirals meet: great palmettes and star flowers in turn
  const A=cell(R*2,R*2,g=>{for(const s of[-1,1]){leaf(g,0,R*.2,R*.7,-PI/2+s*1.9,s,p,p.s);leaf(g,0,R*.1,R*.62,-PI/2+s*1.3,s,p,p.t2)}palmette(g,0,0,R*.5,-PI/2,p,0)}),B=cell(R*2,R*2,g=>{for(let i=0;i<8;i++)leaf(g,0,0,R*(i%2?.56:.7),i*TAU/8,i%2?.5:-.5,p,i%2?p.c:p.s);rosette(g,0,0,R*.4,12,p,0,v%2?2:1)});yield;
  // split leaves, or sickle leaves, between them
  if(v==1){const c=cell(50*z,44*z,g=>{g.scale(z,z);quad(g,g=>horn(g,run(1,0,-1.15,13,.12),2.1,p.a,p));for(const s of[-1,1]){leaf(g,0,s*3,12,s*PI/2,.2,p,p.c);leaf(g,s*4,0,9,s>0?0:PI,.2,p,p.s)}rosette(g,0,0,5.6,8,p,0,1)});for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,R))c.lay(g,x+a/2,y,1,(i+j)&1?-1:1)}
  if(v==3){const c=cell(R*2.6,R*2.6,g=>quad(g,g=>sickle(g,R*.3,-R*.72,R*.72,PI*.3,1,p,p.c,p.b,.13)));for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,R))if(!((i+j)&1))c.lay(g,x,y)}yield;
  for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,R))((i+j)&1?A:B).lay(g,x,y,1,j<0?-1:1);yield;
  if(v==0||v==2){const r=o.L*1.36,O=v?polar(r,t=>.86+.14*(1-abs(sin(t*4)))**1.3):polar(r,t=>.9+.1*abs(cos(t*8))**.7),I=v?polar(r*.86,t=>.9+.1*abs(cos(t*8))**.7):polar(r*.84,t=>.9+.1*abs(cos(t*6))**.7),q=on(p,p.d,{a:v?p.a:'#E9CE96',b:v?p.g:'#B8303A',s:p.c,t2:p.t2}),q2=on(p,pink?T(p.g,-.05):v?'#6E142E':'#A8202E',{a:'#F0DDB6',b:p.d,s:'#D9B06A',t2:'#6E93AE'});
   g.save();g.translate(cx,cy);crest(g,O,17*z,9*z,p,p.b,p.c);bed(g,O,q);yield*wreath(g,shift(O,0,0,.925),15*z,5.4*z,q);line3(g,O,q,.9);bed(g,I,q2);g.restore();yield*grow(g,cx,cy,w,h,q2,[I,5],null,{seed:4,scale:.75*z});g.save();g.translate(cx,cy);cord(g,I,q,1,.7);g.restore();yield}
 })};

/* ================================================================ 2 Kashan: corner and medallion */
designs['kashan-medallion']={fa:'لچک‌ترنج کاشان',en:'Kashan medallion',from:'Kashan',tone:['red','blue','ivory','green'],
 dyes:[{k:'#19070C',f:'#6E0C1C',g:'#A01426',t:'#B52638',u:'#860E1E',d:'#111F4A',a:'#E3BF85',b:'#1D3A74',c:'#5E93B4',s:'#B9A05E',t2:'#4E7A62',i:'#F6E8CB'},
  {k:'#060B1E',f:'#142B66',g:'#1D449A',t:'#2B57B0',u:'#16377F',d:'#EBDDBD',a:'#EBCF97',b:'#A8202E',c:'#7FB7CE',s:'#D0AB62',t2:'#3F8C86',i:'#FBF1DA'},
  {k:'#22151A',f:'#22315E',g:'#EBDFC4',t:'#F3EAD5',u:'#DECFAD',d:'#A51E2C',a:'#B9283A',b:'#24457F',c:'#D59A48',s:'#5B7F5C',t2:'#7BA3BC',i:'#FFF8E8'},
  {k:'#07180F',f:'#134230',g:'#1F6A49',t:'#2D7E59',u:'#17573B',d:'#7C1230',a:'#EED6A2',b:'#B32A3E',c:'#8FBF8A',s:'#CFAE62',t2:'#5BA08C',i:'#F9EFD6'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),A=[392,420,372,405][v]*z,
   F=[contour(A,175*z,6,.3,1.75),contour(A,186*z,5,.34,1.55),contour(A,170*z,8,.32,1.9),contour(A,196*z,4,.36,1.45)][v],
   M=[tip(contour(236*z,150*z,5,.3,1.32),22,0),tip(contour(228*z,176*z,4,.36,1.3),26,0),contour(226*z,142*z,5,.3,1.5),tip(contour(246*z,142*z,6,.3,1.25),18,0)][v],
   lit=v==1,dk=on(p,p.d,lit?{a:p.b,b:p.g,s:'#5E7F5C',c:'#C98F42',t2:'#6E9BB4'}:v==2?{a:'#F0DDB4',b:'#22417A',s:'#DDB368',c:'#E6A957',t2:'#8FB6C6'}:{a:p.a,b:v?p.g:'#B32133',s:p.s}),
   cr=[dk,on(p,T(p.b,-.03),{a:p.a,b:p.g}),on(p,p.b,{a:'#EBD3A0',b:p.d,s:'#C9A45C'}),on(p,'#D9BE86',{a:p.d,b:p.g,s:'#4C7A56',c:'#B8573A',t2:'#6F9A8C'})][v];
  flood(g,w,h,p);yield;g.save();g.translate(cx,cy);outside(g,F,-cx,-cy,w,h,cr);g.restore();
  yield*grow(g,cx,cy,w,h,cr,null,[[F,9]],{seed:6+v,scale:.8*z});
  yield*grow(g,cx,cy,w,h,p,[F,8],[[M,9],...dropOut(box(M)[2]-4,z,[0,1,2,0][v])],{seed:[8,3,12,21][v],scale:[.95,1,.8,1.05][v]*z});
  g.save();g.translate(cx,cy);v==1||v==3?(crest(g,F,16*z,7,cr,cr.a,cr.b,1),line3(g,F,p,1)):cord(g,F,p,1,.8);yield;
  drops(g,box(M)[2]-4,dk,z,{v:[0,1,2,0][v]});bed(g,M,dk);g.restore();yield;
  const I=v%2?shift(M,0,0,.64):contour(150*z,(v?92:104)*z,4,.34,1.35);
  yield*grow(g,cx,cy,w,h,dk,[M,17],[[I,6]],{seed:[3,9,5,14][v],scale:.82*z});
  g.save();g.translate(cx,cy);if(v==0||v==2){yield*hem(g,M,{...p,g:p.b,d:v?p.b:p.g,a:p.a,s:v?'#D8B468':p.s,...(v?{a:'#EFDDB2',b:p.d}:{b:p.b})},.985)}else{crest(g,shift(M,0,0,.955),15*z,7,dk,dk.b,dk.c,-1);cord(g,M,{...p,b:p.b},1,1)}
  const q=on(p,v==1?p.b:v==3?p.b:p.g,v==1?{a:p.a,b:p.g}:v==3?{b:p.g}:{});bed(g,I,q);g.restore();yield;yield*grow(g,cx,cy,w,h,q,[I,6],null,{seed:7,scale:.72*z});g.save();g.translate(cx,cy);cord(g,I,p,1,.62);g.restore();
  const B=A+[8,0,10,4][v]*z;if(max(cx,w-cx)>B)yield*sides(g,cx,cy,w,h,B,function*(g,L,D){guard(g,L,0,7,p,1,p.d);guard(g,L,7,13,p,3,cr.g);yield;v%2?panels(g,L,20,56,cy,cr,cr.g,p.g,p.b):strap(g,L,20,56,cy,cr,cr.g);yield;guard(g,L,76,13,p,0,p.g);guard(g,L,89,7,p,2);yield*beyond(g,L,96,D,cy,p,p.g,p.b,p.d)})
 })};

/* ================================================================ 3 Kashan of Mohtasham: open salmon ground, slender branches */
designs['kashan-mohtasham']={fa:'محتشم کاشان',en:'Mohtasham Kashan',from:'Kashan',tone:['rose','brown','purple','green'],
 dyes:[{k:'#2A1218',f:'#7A2B2A',g:'#D98A72',t:'#E29A84',u:'#CB7A63',d:'#1E2B4E',a:'#F3E2C2',b:'#8E2030',c:'#3E6588',s:'#4F6B4A',t2:'#7E9C94',i:'#FFF5E2'},
  {k:'#2B1B12',f:'#5B3A20',g:'#C9A06A',t:'#D4AF7D',u:'#B98E57',d:'#6E1A2A',a:'#F2E4C4',b:'#A32E33',c:'#2F5474',s:'#4E6B48',t2:'#88A08C',i:'#FFF6E0'},
  {k:'#14080F',f:'#4A1A34',g:'#5E2442',t:'#733253',u:'#4D1A35',d:'#E6D3AC',a:'#EFD4A4',b:'#C8584C',c:'#7E9FB8',s:'#B79B62',t2:'#6E8C6E',i:'#FBEFD8'},
  {k:'#1C2018',f:'#3A4C38',g:'#9DB094',t:'#ACBDA3',u:'#8A9E81',d:'#7C2434',a:'#F5E8CA',b:'#A8383C',c:'#D08A58',s:'#3E5C40',t2:'#5E8296',i:'#FFF8E8'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),
   M=[tip(contour(214*z,146*z,4,.44,1.12),30,24,34),tip(contour(196*z,196*z,5,.42,1.2),34,0,30),contour(232*z,150*z,3,.5,1.3),tip(contour(224*z,132*z,5,.36,1.05),36,0,36)][v],
   F=[tip(contour(410*z,196*z,5,.4,1.15),24,0,30),contour(400*z,230*z,4,.46,1.05),tip(contour(420*z,186*z,6,.36,1.3),0,0),tip(contour(400*z,210*z,3,.5,1.12),30,0,34)][v],
   lt=v==2,d=on(p,p.d,lt?{a:'#8E2438',b:'#2C4A6E',s:'#5E7A52',c:'#C8744A',t2:'#88A2A4'}:{a:'#EFD9AE',b:'#C8604E',s:'#B79E66',c:'#7FA0B6',t2:'#6E947E'}),iv=on(p,v==2?'#C8584C':'#EFE2C6',v==2?{a:'#F6E6C4',b:'#5E2442',s:'#E2C084',c:'#2C4A6E'}:{a:'#A8323A',b:'#27426C',s:'#587A56',c:'#C98A4C',t2:'#7E9FB0'}),
   cr=[d,iv,on(p,'#22365C',{a:'#EFD9AE',b:'#C8604E',s:'#B79E66',c:'#7FA0B6'}),d][v];
  flood(g,w,h,p);yield;g.save();g.translate(cx,cy);outside(g,F,-cx,-cy,w,h,cr);g.restore();yield*grow(g,cx,cy,w,h,cr,null,[[F,8]],{seed:4+v,scale:.72*z});
  // branches on open ground: long stems from the axis, each ending in a great flower
  const x0=box(M)[2],B=(x,y,a,n,c,r,k,i)=>{const P=run(x,y,a,n*z,c/z,1.004),e=P[P.length-1],A=atan2(e[1]-P[P.length-3][1],e[0]-P[P.length-3][0]),L=[['w',P]];for(let j=8;j<P.length-9;j+=9){const s=j/9&1?1:-1,b=atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0]);if((j/9|0)%3==2)L.push(['r',P[j][0]+cos(b+s*1.3)*9*z,P[j][1]+sin(b+s*1.3)*9*z,5*z,6,(i+j)%5]);else L.push(['l',P[j][0],P[j][1],12*z,b+s*.8,-s*.8,j%2?p.s:p.t2])}L.push([k,e[0]+cos(A)*r*.3*z,e[1]+sin(A)*r*.3*z,r*z,k=='r'?10:A,k=='c'?p.b:i%3,p.a]);return L};
  const X=x0+118*z,items=[[...B(X,0,-.0+1.25,46,-.035,13,'p',0),...B(x0+20*z,30*z,.5,44,.02,12,'c',1),...B(150*z,118*z,.2,60,-.012,14,'p',1),...B(x0+40*z,64*z,.9,34,-.05,11,'r',2)],
   [...B(178*z,104*z,-.35,60,.011,14,'p',0),...B(x0+20*z,24*z,.95,42,-.03,12,'r',0),...B(X,0,.9,34,.03,11,'c',1),...B(196*z,132*z,.1,40,.03,12,'c',2)],
   [...B(X-8*z,4,1.4,40,-.03,13,'p',2),...B(190*z,112*z,-.1,58,-.014,13,'p',0),...B(x0+12*z,38*z,.7,40,.018,11,'c',1)],
   [...B(X+6*z,3,1.1,38,-.04,12,'c',0),...B(170*z,96*z,-.1,64,.004,14,'p',0),...B(x0+16*z,26*z,.75,40,-.02,12,'r',1),...B(120*z,124*z,.15,46,-.015,12,'c',2)]][v];
  yield*scene(g,cx,cy,w,h,p,[F,9],[[M,10],...dropOut(x0-4,z,v%3)],items,{seed:9+v,scale:.72*z,big:.25,fill:.75});
  g.save();g.translate(cx,cy);crest(g,F,14*z,6*z,p,p.b,p.c,-1);cord(g,F,p,1,.8);drops(g,x0-4,d,z,{v:v%3});crest(g,M,15*z,7*z,p,p.b,p.s,1);g.restore();yield;
  // the medallion holds a cross of flowers on ivory, and a dark star in that
  const I=v==1?shift(contour(130*z,130*z,3,.55,1.35),0,0):v==2?shift(M,0,0,.68):polar(132*z,t=>.74+.26*abs(cos(t*2))**.8).map(([x,y])=>[x*1.12,y*.8]),C=shift(I,0,0,.56);
  yield*nest(g,cx,cy,w,h,[{O:M,q:d,m:12,s:.78,e:E.cord(1),seed:6+v},{O:I,q:iv,m:9,s:.7,e:E.line(.9,p.b,p.g)},{O:C,q:on(p,p.g),m:7,s:.62,e:E.cord(.6)}],z);
  const A=[402,418,424,398][v]*z;if(max(cx,w-cx)>A)yield*sides(g,cx,cy,w,h,A,function*(g,L,D){const q=v==1?iv:cr;guard(g,L,0,10,p,0,p.b);guard(g,L,10,5,p,2);yield*main(g,L,15,52,p,q.g,{off:cy%(65)+0,v:v%3});yield;yield*beyond(g,L,67,D,cy,p,p.g,p.d,p.b)})
 })};

/* ================================================================ 4 Nain: ivory and pale blue, drawn in white silk */
designs['nain-silk']={fa:'نائین گل‌ابریشم',en:'Nain, silk outlines',from:'Nain',tone:['ivory','blue','navy','beige','sky blue'],
 dyes:[{k:'#33475F',f:'#2B4668',g:'#EFE8D6',t:'#F7F2E5',u:'#E2D9C3',d:'#2F5580',a:'#6F9CC0',b:'#2C4C78',c:'#C3A67C',s:'#8FA8A4',t2:'#B7CBD6',i:'#FFFFFF'},
  {k:'#F2ECDC',f:'#2F5876',g:'#8FB6CC',t:'#A0C3D6',u:'#7FA8C0',d:'#F1EADA',a:'#264A74',b:'#5C88AC',c:'#C9A877',s:'#3E6A8A',t2:'#5F8E92',i:'#FFFFFF'},
  {k:'#E8DCC0',f:'#14264A',g:'#1A3260',t:'#254174',u:'#132750',d:'#8FB3CA',a:'#F2EAD8',b:'#A8896A',c:'#33588A',s:'#6E8FA8',t2:'#41688E',i:'#FFFFFF'},
  {k:'#4A3A30',f:'#54432F',g:'#CDB896',t:'#D9C7A9',u:'#BDA67F',d:'#7FA6BC',a:'#F3EAD6',b:'#4B7391',c:'#8E5B45',s:'#6E7F6C',t2:'#93AEB6',i:'#FFFFFF'},
  {k:'#F2ECDC',f:'#2F5876',g:'#8FB6CC',t:'#A0C3D6',u:'#7FA8C0',d:'#F1EADA',a:'#264A74',b:'#5C88AC',c:'#C9A877',s:'#3E6A8A',t2:'#5F8E92',i:'#FFFFFF'}],
 draw:lie(function*(g,w,h,p,o){const pale=o.v==4;if(pale)o={...o,v:1,seed:5}; // the blue one with an almost bare field: light vines and few flowers
  if(o.v==2)p={...p,a:'#7FA9C8'}; // the ivory of this pot is for the border
  const{cx,cy,v}=o,z=Z(o),L=o.L,R=[L*1.52,L*1.3,L*1.72,L*1.35][v],
   dk=[on(p,p.d,{k:'#F2EBDA',a:'#A9C8DA',b:'#D2B88C',c:'#5C88AC',s:'#8FB2C0',t2:'#6E9AB6'}),on(p,p.d,{k:'#3A5470',a:'#6F9CC0',b:'#264A74',s:'#8FA8A4',c:'#C9A877',t2:'#A8C2CE'}),on(p,p.d,{k:'#1A3260',a:'#F0E8D6',b:'#2B4F80',s:'#33588A',c:'#C6A880',t2:'#5E88A6'}),on(p,p.d,{k:'#F4ECDA',a:'#2F587A',b:'#EADFC6',s:'#4B7391',c:'#A8714E',t2:'#A9C4CE'})][v],
   lt=on(p,['#D9E4E6','#5F8DAE','#EDE5D2','#EFE6D2'][v],v==1?{k:'#F2ECDC',a:'#EFE6D2',b:'#264A74',s:'#A9C8DA',c:'#D2B88C'}:{k:'#3A5068',a:'#6F9CC0',b:'#2C4C78',s:'#8FA8A4',c:'#C3A67C',t2:'#A9C2CE'});
  flood(g,w,h,p);yield;
  const N=[16,12,24,8][v],O=[polar(R,t=>.9+.1*abs(cos(t*8))**.6),polar(R,t=>.86+.14*(1-abs(sin(t*6)))**1.3),polar(R,t=>.93+.07*abs(cos(t*12))**.6),tip(contour(L*1.75,L*1.12,6,.32,1.28),22,0,26)][v],sc=s=>shift(O,0,0,s);
  // slender eslimi scrolls over the finest flowers
  const items=[],x0=box(O)[2],e=[p.b,pale?p.b:p.i,p.a,p.b][v],S=(x,y,a,n,b,c)=>{const P=run(x,y,a,n*z,b/z,1.008);items.push(['w',P,c||e,.9]);for(let i=9;i<P.length-8;i+=11){const m=P[i],q=atan2(P[i+1][1]-m[1],P[i+1][0]-m[0]),s=i/11&1?1:-1;items.push(['e',m[0],m[1],17*z,q+s*.35,1.7*z,c||e,s*.05])}const E1=P[P.length-1];items.push(['p',E1[0],E1[1],9.5*z,P.an,(items.length)%3])};
  const step=[112,96,128,104][v]*z;for(let k=0,x=x0+16*z;k<6;k++,x+=step){S(x,0,1.25,62,k&1?-.05:.05,k&1?p.c:e);S(x+step*.5,18*z,-.1+PI/2,46,k&1?.055:-.055,k&1?e:p.c);if(v!=1)S(x-step*.2,96*z,-.5,40,.05,p.b)}
  // on light blue the lines are dark, the vines and petals ivory
  yield*scene(g,cx,cy,w,h,v==1&&!pale?on(p,p.g,{k:'#2A4C74',a:'#FBF4E4',b:'#264A74',s:'#F6EFDF',t2:'#3E6A8A'}):p,null,[[O,12]],items,{seed:5+v,scale:[.62,.7,.66,.74][v]*z,big:.5});
  g.save();g.translate(cx,cy);crest(g,O,[13,17,11,16][v]*z,[7,9,6,8][v]*z,p,e,p.c);g.restore();
  const w1=[.93,14,4.8,{v:0,w:1}];
  yield*nest(g,cx,cy,w,h,v==3?[{O,q:dk,m:9,s:.62,e:E.line(1,p.a,p.b)},{O:sc(.76),q:lt,m:8,s:.6,e:E.cord(.7)},{O:sc(.5),q:dk,m:7,s:.55,e:E.cord(.6)}]
   :[{O,q:dk,s:0,w:w1,e:E.line(1,v==1?p.d:p.i,p.b)},{O:sc(.86),q:lt,m:7,s:.58,e:E.line(.7,dk.k,p.c)},{O:sc(v==1?.6:.66),q:p,m:7,s:.56,e:E.cord(.7)},{O:sc(.36),q:dk,m:6,s:.5,e:E.cord(.6)}],z);
  if(v==2||v==0){const A=[430,0,436][v]*z;if(max(cx,w-cx)>A)yield*sides(g,cx,cy,w,h,A,function*(g,L,D){guard(g,L,0,9,p,1,dk.g);guard(g,L,9,12,lt,3,lt.g);yield;panels(g,L,21,52,cy,p,dk.g,p.g,lt.g);guard(g,L,73,12,lt,0,lt.g);yield*beyond(g,L,85,D,cy,p,p.g,lt.g,dk.g)})}
 })};

/* ================================================================ 5 Qom: jewels one inside the other, all silk */
designs['qom-silk']={fa:'ابریشم قم',en:'Qom silk medallion',from:'Qom',tone:['green','red','blue','saffron'],
 dyes:[{k:'#04140F',f:'#074437',g:'#0B7A5E',t:'#138C6D',u:'#07664D',d:'#5B1140',a:'#F2D58E',b:'#D2354E',c:'#57C1C9',s:'#C7D98A',t2:'#2FA8A0',i:'#FFF6D8'},
  {k:'#1C0410',f:'#7A0A2C',g:'#B80F3C',t:'#CC2450',u:'#9B0A30',d:'#0F2E6E',a:'#FBD98E',b:'#1C4FA6',c:'#F08A5C',s:'#E3B35A',t2:'#2F9C8C',i:'#FFF3D6'},
  {k:'#05081F',f:'#132078',g:'#1D35B4',t:'#2F49C8',u:'#152894',d:'#7A0F46',a:'#F7DC96',b:'#E2486A',c:'#5FD0D8',s:'#8FB4F0',t2:'#C99A3C',i:'#FFF8E0'},
  {k:'#2A0E04',f:'#7A3208',g:'#E08A1E',t:'#EA9C36',u:'#CC7711',d:'#0E5A5C',a:'#FFF0C4',b:'#A3123A',c:'#166F78',s:'#7A2C10',t2:'#4E7A34',i:'#FFFBE4'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),
   J=[['#0B7A5E','#C21F47','#F0D898','#1C3FA0','#0FA0A0','#7A1A5C'],['#B80F3C','#143A92','#F4DDA0','#0E8C7A','#E0792C','#5E1450'],['#1D35B4','#E6B84C','#A5164E','#7FD0D6','#4A1C86','#F2E4BC'],['#E08A1E','#A3123A','#F6E6B6','#0E6A70','#D9566A','#2E2A7A']][v].map(c=>okl(c)[0]>.72?on(p,c,{a:'#B3183C',b:'#1C3F94',s:'#2F7A56',c:'#D0742C',t2:'#2F9AA0'}):on(p,c,{a:'#FBE3A6',b:okl(c)[2]<1&&okl(c)[2]>-.6?'#2A57B0':'#E0455C',s:'#E2BC62',c:'#6FD0CC',t2:'#A9CE86'})),
   shape=s=>v==0?tip(contour(s,s*.62,5,.32,1.25),s*.09,0,s*.11):v==1?polar(s,t=>.84+.16*(1-abs(sin(t*4)))**1.35).map(([x,y])=>[x,y*low(s/z)]):v==2?tip(contour(s,s*.7,3,.46,1.2),s*.12,s*.04,s*.13):polar(s,t=>.88+.08*abs(cos(t*5+PI/2*0))**.6+.04*abs(cos(t*10))),
   S=[[620,500,398,318,238,150],[560,452,356,282,206,130],[640,512,404,320,234,146],[540,446,362,284,210,136]][v];
  // the red star is laid wide: each layer closes above and below inside the field
  function low(s){const X=[0,130,206,282,356,452,560,900],Y=[0,110,160,202,243,285,340,540];let i=1;while(i<7&&s>X[i])i++;return(Y[i-1]+(Y[i]-Y[i-1])*(s-X[i-1])/(X[i]-X[i-1]))/s}
  flood(g,w,h,J[0]);yield;const far=hypot(max(cx,w-cx),max(cy,h-cy)),L=[];
  S.forEach((s,i)=>L.push({O:shape(s*z),q:J[i%6],m:i%2?22:10,n:7,s:[1,.72,.95,.7,.8,.66][i],seed:3+i*4+v,e:null,w:i%2?[.955,15,5.2,{v:i%3,w:(i+v)%3}]:0}));
  // beyond the last frame the first jewel begins again
  g.save();g.translate(cx,cy);outside(g,L[0].O,-cx,-cy,w,h,J[5]);g.restore();yield*grow(g,cx,cy,w,h,J[5],null,[[L[0].O,9]],{seed:2,scale:.9*z});
  L.forEach((e,i)=>e.e=i%2?function*(g,O,q){crest(g,O,15*z,7*z,q,J[(i+2)%6].g,q.a);line3(g,O,q,1.05,'#EBC46A',J[(i+4)%6].g);yield}:function*(g,O,q){cord(g,O,{...q,a:'#EBC46A',b:J[(i+3)%6].g},1,1.05)});
  yield*nest(g,cx,cy,w,h,L,z)})};

/* ================================================================ 8 Mashhad: cochineal, great flowers and sickle leaves */
designs['mashhad-cochineal']={fa:'مشهد قرمزدانه',en:'Mashhad cochineal',from:'Mashhad',tone:['red','navy','purple','copper'],
 dyes:[{k:'#16060E',f:'#6B0B26',g:'#97123A',t:'#AC2249',u:'#7E0C2E',d:'#141A3E',a:'#EBC9A0',b:'#2A3F78',c:'#D9794E',s:'#C59A66',t2:'#5F86A4',i:'#F8E8D2'},
  {k:'#05081A',f:'#141E4A',g:'#18265C',t:'#233472',u:'#101C48',d:'#8E1238',a:'#EFD0A4',b:'#C02A4C',c:'#6E9AC0',s:'#BE9A62',t2:'#4F7F7C',i:'#FAEEDA'},
  {k:'#13051A',f:'#4C0F44',g:'#6E1A62',t:'#832A76',u:'#5A124F',d:'#E9DAB8',a:'#F1CFA2',b:'#D0406A',c:'#7FA0D0',s:'#CFA468',t2:'#5E9A8E',i:'#FBEEDC'},
  {k:'#1F0B06',f:'#74290F',g:'#B5522A',t:'#C5643B',u:'#9F421D',d:'#2A1440',a:'#F6DFB4',b:'#6A1636',c:'#3E6E8C',s:'#E8BC76',t2:'#6E8C5A',i:'#FFF4DC'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),R=o.L*[1.17,1.12,1.12,1.16][v],lt=v==2,
   d=on(p,p.d,lt?{a:'#9A1F4C',b:'#2F4F8C',s:'#5E7F58',c:'#C98A4A',t2:'#8AA6B4'}:{a:p.a,b:v==1?'#1A2A66':p.g,s:p.s,c:v==3?'#D98A50':p.c}),
   F=[contour(412*z,224*z,6,.34,1.7),contour(390*z,216*z,4,.42,1.5),contour(430*z,205*z,8,.3,1.6),contour(400*z,222*z,5,.38,1.85)][v],
   T=[polar(R,t=>.8+.13*(1-abs(sin(t*8)))**1.2+.07*abs(cos(t*16))),polar(R,t=>.8+.2*(1-abs(sin(t*4)))**1.1),polar(R,t=>.86+.14*abs(cos(t*6))**.7),polar(R,t=>.78+.14*(1-abs(sin(t*6)))**1.3+.08*abs(cos(t*12)))][v];
  flood(g,w,h,p);yield;g.save();g.translate(cx,cy);outside(g,F,-cx,-cy,w,h,d);g.restore();
  yield*scene(g,cx,cy,w,h,d,null,[[F,9]],[],{seed:4+v,scale:1.02*z});
  // the great flowers of the field, held by sickle leaves
  const q=(...a)=>a.map((e,i)=>i==0||typeof e!='number'||i>3?e:e*z),I=[
   [q('p',278,0,26,0,0),q('k',246,26,62,.05,-1),q('k',330,26,44,.75,-1),q('p',330,70,21,.6,1),q('r',258,86,17,12,0),q('k',196,122,54,-.55,1),q('p',208,88,17,.9,2),q('p',366,24,13,.3,2),q('r',312,112,13,10,3)],
   [q('p',306,44,26,.3,0),q('p',250,98,21,1.1,1),q('k',276,82,62,-.12,-1),q('k',240,58,50,-1.05,-1),q('r',352,0,17,12,0),q('k',330,16,40,.75,-1),q('r',262,0,15,12,3),q('k',176,112,44,-.75,1)],
   [q('p',252,42,23,.6,0),q('r',300,0,20,12,0),q('p',340,58,22,.5,1),q('k',272,92,60,-.35,-1),q('k',324,14,48,.35,-1),q('p',222,110,18,1,2),q('k',212,78,42,-.9,-1),q('r',394,0,13,10,1),q('p',372,96,15,.9,0)],
   [q('p',330,0,24,0,1),q('k',290,28,64,.02,-1),q('k',246,28,52,.95,1),q('p',262,112,20,1.2,0),q('p',330,78,20,.6,2),q('r',222,82,15,10,0),q('k',350,40,42,1.1,-1),q('r',278,0,13,10,3)]][v];
  yield*scene(g,cx,cy,w,h,p,[F,9],[[T,12]],I,{seed:[7,2,13,5][v],scale:1.05*z,big:.5});
  g.save();g.translate(cx,cy);crest(g,F,17*z,8*z,d,d.a,p.g,1);cord(g,F,p,1,.85);yield;
  crest(g,T,[13,18,14,14][v]*z,9*z,p,p.b,p.a);g.restore();
  const m=on(p,lt?'#C23A66':v==1?'#E9D3AA':v==0?'#C96A44':'#E5C07E',v==1||v==3?{a:'#97123A',b:'#22366E',s:'#56754E',c:'#C97A48'}:{a:'#F6E2BC',b:d.g,s:'#EBC68C',c:'#7E9FC0'});
  yield*nest(g,cx,cy,w,h,[{O:T,q:d,m:10,s:.8,e:E.line(1)},{O:shift(T,0,0,.7),q:p,m:8,s:.68,e:E.line(.8,d.a,d.b)},{O:polar(R*.46,t=>.88+.12*abs(cos(t*8))),q:m,m:7,s:.62,e:E.cord(.65)}],z);
  const A=[420,398,444,408][v]*z;if(max(cx,w-cx)>A)yield*sides(g,cx,cy,w,h,A,function*(g,L,D){guard(g,L,0,6,p,2);const iv=on(p,'#EBDCBC',{a:'#A8203C',b:'#2A3F78',s:'#5E7F58',c:'#C97A48'});guard(g,L,6,15,iv,3,iv.g);yield;if(v%2)strap(g,L,21,58,cy,d,d.g,{st:1.3});else yield*main(g,L,21,58,d,d.g,{off:cy%72,v:0});guard(g,L,79,15,iv,3,iv.g);yield;yield*beyond(g,L,94,D,cy,p,p.g,p.b,p.d)})
 })};

/* ================================================================ 6 Ardabil: the sun and its ring of lamps */
designs['ardabil-sun']={fa:'خورشید اردبیل',en:'Ardabil sunburst',from:'Tabriz',tone:['navy','gold','purple','pistachio'],
 dyes:[{k:'#060B1C',f:'#111F4E',g:'#152A66',t:'#1F3A80',u:'#0E2050',d:'#0D3A3E',a:'#EBC878',b:'#B23A2E',c:'#7FA98C',s:'#8FA36A',t2:'#4E7FA4',i:'#F7EBCB'},
  {k:'#2B1908',f:'#6A4110',g:'#D9A63C',t:'#E5B852',u:'#C8932C',d:'#173F55',a:'#7A1F24',b:'#1C4A66',c:'#F2E2B4',s:'#3F6B48',t2:'#8E5A1C',i:'#FFF4D4'},
  {k:'#12071B',f:'#3A1546',g:'#4C2060',t:'#613076',u:'#3C164D',d:'#1B2558',a:'#EDC98E',b:'#C23F62',c:'#8FA9D6',s:'#B79AC4',t2:'#5E8C82',i:'#F9E9D8'},
  {k:'#1B2412',f:'#38502A',g:'#A9BE7C',t:'#B9CC90',u:'#97AD69',d:'#5A1F38',a:'#8C2A44',b:'#2E5560',c:'#F1E3B8',s:'#3F6636',t2:'#D8A24A',i:'#FFF7DD'}],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),L=o.L,N=[16,12,20,8][v],lt=v==1||v==3,R=L*[1.12,1.02,1.2,1.05][v];flood(g,w,h,p);yield;
  // two orders of spirals behind the lamps
  const X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy)),r1=R*1.02,O=polar(R,[t=>.84+.16*(1-abs(sin(t*N/2)))**1.25,t=>.86+.14*abs(cos(t*N/2))**.75,t=>.88+.12*(1-abs(sin(t*N/2)))**1.1,t=>.8+.13*(1-abs(sin(t*4)))**1.4+.07*abs(cos(t*8))**.7][v]);
  const pl=[34,42,30,56][v]*z,pw=[13,21,12,27][v]*z,Pr=R+pl*.95,lamp=v==1?contour(pl,pw,3,.34,1.6):v==3?tip(contour(pl,pw,4,.34,1.4),10,0,9):tip(contour(pl,pw,3,.33,1.3),7,0,7);
  const fl=field(X,Y,plot(X,Y,null,[[O,8],...Array.from({length:N},(_,i)=>{const t=i*TAU/N,c=cos(t),s=sin(t);return[shift(lamp,Pr+4,0).map(([x,y])=>[x*c-y*s,x*s+y*c]),4]})]),p,{seed:4+v,scale:.88*z});yield;yield*four(g,cx,cy,w,h,fl);
  // golden arabesques on top
  const e=v==1?p.b:lt?p.t2:p.a;g.save();g.translate(cx,cy);for(const s of[1,-1])for(let i=0;i<N;i++){const t=i*TAU/N;at(g,0,0,t,1,s,g=>{const r=Pr+pl+4;split(g,r+2,0,.5,46*z,2.6*z,e,p,.035)})}yield;
  // the lamps
  const mk=q=>cell(pl*2.9,pw*3.2,g=>{for(const s of[-1,1])horn(g,run(-pl,0,s*1.2,pl*.5,-s*.09),2.2*z,q.b,p);bed(g,lamp,q);line3(g,lamp,q,.62);palmette(g,-pl*.1,0,pw*.62,0,q,0);rosette(g,pl*.5,0,pw*.24,6,q,0,1);rosette(g,-pl*.6,0,pw*.2,6,q,0,2);for(const s of[-1,1])leaf(g,pl*.2,0,pl*.34,s*.5,s*.7,q,q.s)});
  const G=[[p.d,'#8E2B26','#B9862E','#2E5E50'],[p.d,'#8A2A28','#F0DFB0'],['#1B2558','#A8385A','#C28A4C','#2F6A66'],[p.d,'#EFE0B4','#2E5560','#C98F3C']][v].map(f=>on(p,f,okl(f)[0]>.7?{a:p.d,b:'#A8323C',s:'#4F7350',c:p.b,t2:'#C08A3A'}:{a:'#F0D9A2',b:'#C8543E',s:'#CDB06A',c:'#8FB4A6',t2:'#7FA08C'})),cs=G.map(mk);yield;
  for(let i=0;i<N;i++)at(g,0,0,i*TAU/N,1,1,g=>cs[i%cs.length].lay(g,Pr+4,0));yield;
  // the sun, in rings
  const q=on(p,v==0?'#D9A740':v==1?'#8A2328':v==2?'#D8A35A':'#F0E2BA',v==0||v==2?{a:'#8E2B26',b:p.g,s:'#4A6B46',c:'#F6E7C0',t2:'#7A4E1C'}:v==1?{a:'#F0D796',b:p.d,s:'#D9A63C',c:'#8FB0A6',t2:'#C98A5A'}:{a:p.d,b:'#2E5560',s:'#5B8048',c:'#C98F3C',t2:'#A8BE7C'});
  crest(g,O,14*z,6.5*z,p,e,p.b);bed(g,O,q);yield*lotus(g,[{n:N*(N<13?2:1),r:R*.83,w:R*2.1/(N*(N<13?2:1)),r0:R*.5,f:v==1?p.g:T(q.g,-.06),e:q.a,m:1,in:R*.6}],q);line3(g,O,q,.85);for(let i=0;i<N;i++){const t=i*TAU/N;if(v==1){const X=sin(t)*R*.86,Y=-cos(t)*R*.86;for(const s of[-1,1]){leaf(g,X,Y,17*z,t-PI/2+s*1.75,s*.8,q,q.s);leaf(g,X,Y,12*z,t-PI/2+s*1.1,s*.8,q,q.c)}palmette(g,X,Y,10*z,t-PI/2,q,0)}else rosette(g,sin(t)*R*.885,-cos(t)*R*.885,3.4*z,6,q,0,1)}yield;
  const C=polar(R*.6,t=>.93+.07*abs(cos(t*N/2)));bed(g,C,on(p,p.d));g.restore();yield*grow(g,cx,cy,w,h,on(p,p.d,{a:'#EBCB86',s:'#C9A860',b:'#C24A3C'}),[C,6],null,{seed:5,scale:.7*z});g.save();g.translate(cx,cy);cord(g,C,q,1,.7);g.restore();yield}};

/* ================================================================ 7 Tabriz: mahi, the fish in the pond */
designs['tabriz-mahi']={fa:'ماهی تبریز',en:'Tabriz mahi',from:'Tabriz',tone:['beige','navy','turquoise','brown','sand','indigo','teal','nut brown'],
 dyes:[...Array(2)].flatMap(()=>[{k:'#2A1C18',f:'#5E2C26',g:'#DCC9A6',t:'#E6D7BA',u:'#CDB88F',d:'#22355E',a:'#A5443C',b:'#2C4A78',c:'#C08A5A',s:'#6C7F5E',t2:'#8AA3AE',i:'#FAF0DC'},
  {k:'#070B1B',f:'#17244C',g:'#1B2E60',t:'#263D78',u:'#13234C',d:'#8C2A32',a:'#E2C89C',b:'#B8504A',c:'#7D9FC0',s:'#9C9468',t2:'#5B7FA6',i:'#F5EAD4'},
  {k:'#04191B',f:'#0D4244',g:'#17605E',t:'#227472',u:'#104E4D',d:'#D9C6A0',a:'#EFD9AE',b:'#C46A4A',c:'#8FC2B4',s:'#C2A660',t2:'#4E9A90',i:'#FBF2DC'},
  {k:'#1D0F0A',f:'#4E2A1C',g:'#7A4A30',t:'#8D5B3E',u:'#673B25',d:'#1F3A4C',a:'#EFD5A6',b:'#A23230',c:'#D79A5C',s:'#B7AE78',t2:'#6E94A0',i:'#FBF0D8'}]),
 // 5 to 8 are laid out as 1 to 4, but closer: four toothed leaves fold over every rosette, and leaves fill the ground between
 draw:lie(function*(g,w,h,p,o){const close=o.v>3;if(close)o={...o,v:o.v-4};const{cx,cy,v}=o,z=max(.8,Z(o)),n=[1,.86,1.2,.95][v]*z;
  const her=(q,s)=>{const a=45*s,b=45*s,big=cell(a*2.5,b*2.5,g=>{ // the lozenge, its rosette and four fish
     const A=a*.62,B=b*.62;for(const e of[0,1,2,3])at(g,0,0,e*PI/2+PI/4,1,1,g=>{close?sickle(g,a*.63,-a*.36,a*.72,PI/2,-1,q,q.a,q.b,.12):horn(g,bez([a*.5,-a*.3],[a*.65,-a*.13],[a*.65,a*.13],[a*.5,a*.3],24),a*.052,q.a,q,.8)});
     for(const[l,c]of[[2.6,q.k],[1.3,q.s]]){dia(g,A,B);g.lineWidth=l;g.strokeStyle=c;g.stroke()}
     for(let e=0;e<4;e++)at(g,0,0,e*PI/2,1,1,g=>{palmette(g,A*.98,0,a*.165,0,q,1);if(close)for(const s of[-1,1])leaf(g,A*.72,0,a*.2,PI-s*.6,s*.7,q,q.t2);at(g,0,0,PI/4,1,1,g=>rosette(g,A*.707,0,a*.07,6,q,0,2))});rosette(g,0,0,a*.24,8,q,0,0);for(let i=0;i<4;i++){const t=PI/4+i*PI/2;leaf(g,cos(t)*a*.24,sin(t)*a*.24,a*.15,t,0,q,q.s)}}),
    kn=cell(a*1.4,b*1.4,g=>{for(let i=0;i<4;i++){const t=i*PI/2+PI/4;if(close){leaf(g,0,0,a*.4,t+.35,.6,q,q.s);leaf(g,0,0,a*.4,t-.35,-.6,q,q.t2)}else leaf(g,0,0,a*.33,t,.3,q,i&1?q.s:q.t2)}rosette(g,0,0,a*.17,8,q,0,1)});
    // what swims between two fish: a flower with a leaf at either end
    const eye=cell(a,a,g=>{g.rotate(-PI/4);for(const s of[0,1])at(g,0,0,s*PI,1,1,g=>{if(!close)return dot(g,a*.1,0,a*.022,q.c);leaf(g,a*.05,0,a*.2,0,.25,q,q.c);for(const e of[-1,1])leaf(g,a*.03,e*a*.03,a*.13,e*.9,e*.6,q,q.s)});close?rosette(g,0,0,a*.085,6,q,0,1):rosette(g,0,0,a*.05,5,q,0,1)});
    return(g,x0,y0,x1,y1)=>{for(let j=floor(y0/b)-1;j*b<y1+b;j++)for(let i=floor(x0/a)-1;i*a<x1+a;i++)eye.lay(g,(i+.5)*a,(j+.5)*b,(i+j)&1?-1:1);for(let j=floor(y0/b)-1;j*b<y1+b;j++)for(let i=floor(x0/a)-1;i*a<x1+a;i++)if((i+j)&1)kn.lay(g,i*a,j*b);for(let j=floor(y0/b)-1;j*b<y1+b;j++)for(let i=floor(x0/a)-1;i*a<x1+a;i++)if(!((i+j)&1)&&!(i&1))big.lay(g,i*a,j*b);else if(!((i+j)&1))big.lay(g,i*a,j*b)}};
  const hx=(a,b,c)=>[[a,0],[c,b],[-c,b],[-a,0],[-c,-b],[c,-b]],lz=(a,b)=>[[a,0],[0,b],[-a,0],[0,-b]],put=function*(O,q,s,sd){g.save();g.translate(cx,cy);if(O){bed(g,O,q,sd);trace(g,O);g.clip()}const f=her(q,s);yield;const b=O?box(O):[-cx,-cy,w-cx,h-cy];f(g,max(-cx,b[0]),max(-cy,b[1]),min(w-cx,b[2]),min(h-cy,b[3]));g.restore();yield};
  flood(g,w,h,p);yield*put(0,p,n);
  const lt=v==2,q1=on(p,p.d,lt?{a:'#A8402E',b:'#1F6A6A',s:'#7F7440',c:'#C48A4C',t2:'#5C8E86'}:v==0?{a:'#E9D3A6',b:'#B65548',s:'#A79A6A',c:'#8AA9C2'}:v==1?{a:'#EDD6A8',b:'#1B2E60',s:'#C6A266',c:'#D8947A'}:{a:'#EBCB98',b:'#B0453A',s:'#8FA08A'}),q2=on(p,[p.a,p.g,p.b,'#DDC498'][v],v==3?{a:'#97352E',b:'#1F3A4C',s:'#7C7C4C',c:'#B8743C',t2:'#5E8894'}:v==0?{a:'#EED9B0',b:p.d,s:'#D9B67E',c:'#E2A47C'}:{}),q3=on(p,p.g);
  const u=z,big=[hx(330*u,176*u,190*u),hx(300*u,190*u,120*u),lz(372*u,215*u),hx(352*u,160*u,232*u)][v],mid=[hx(270*u,138*u,154*u),hx(238*u,146*u,92*u),lz(292*u,166*u),hx(286*u,116*u,184*u)][v],sm=[hx(190*u,88*u,106*u),0,lz(200*u,112*u),hx(196*u,72*u,124*u)][v];
  const edge=(O,q,s)=>{bands(g,O,[[15*s,p.k],[14*s,tone(q.a).d],[13*s,q.a],[11.4*s,p.k],[10.4*s,q.g],[2.4,p.k],[1.4,q.a]]);const F=[];along(O,9*s,(x,y,a,i)=>F.push([x,y,a,i]));F.forEach(([x,y,a,i])=>i%2?rosette(g,x,y,3.4*s,6,q,0,0):leaf(g,x-cos(a)*3*s,y-sin(a)*3*s,6*s,a,.4,q,q.s))};
  // hooked ends of the hexagon
  const anc=(x,q)=>{for(const s of[1,-1])at(g,0,0,0,s,1,g=>{for(const e of[-1,1]){horn(g,run(x+8,0,e*.8,20*u,-e*.11),3.4*u,q.a,p);horn(g,run(x+8,0,e*1.7,15*u,-e*.14),2.8*u,q.c,p)}palmette(g,x+24*u,0,14*u,0,q,0)})};
  for(const[O,q,s,sd]of[[big,q1,n*.86,5],[mid,q2,n*.8,8],[sm,q3,n*.72,2]]){if(!O)continue;if(O==big){g.save();g.translate(cx,cy);anc(box(O)[2],p);g.restore()}yield*put(O,q,s,sd);g.save();g.translate(cx,cy);edge(O,q==q1?q2:q1,O==sm?.7:.95);g.restore();yield}
 })};

/* --- flowers of the later workshops: a spray grows up from 0,0 --- */
const HEAD={o:(g,x,y,r,a,q,c)=>rose(g,x,y,r,a,q,c),c:(g,x,y,r,a,q,c,d)=>pink(g,x,y,r,a,q,c,d),t:(g,x,y,r,a,q,c,d)=>tulip(g,x,y,r,a,q,c,d),r:(g,x,y,r,a,q,c,d,i)=>rosette(g,x,y,r,8,q,a,i%5),p:(g,x,y,r,a,q,c,d,i)=>palmette(g,x,y,r,a,q,i%3)};
const POSY=[[[0,58,0,'o',13],[-.55,50,.012,'c',10],[.55,50,-.012,'t',10],[-1.05,38,-.03,'r',7],[1.05,38,.03,'r',7],[-.28,34,.02,'r',5.5],[.3,36,-.02,'r',5.5],[-1.5,30,.05,'t',7],[1.5,30,-.05,'c',7.5]],
 [[-.1,64,.012,'c',12],[-.6,46,-.03,'o',10.5],[.5,52,.026,'t',10.5],[.95,40,-.045,'o',8.5],[-1.2,36,.05,'r',6.5],[.15,38,-.02,'r',6],[1.45,28,.02,'r',5.5],[-.35,30,.03,'t',7]],
 [[.25,60,-.03,'t',12],[-.35,56,.03,'o',12],[.85,46,.03,'c',10],[-.95,42,-.03,'c',9.5],[0,34,0,'o',8.5],[1.35,32,-.04,'r',6],[-1.45,32,.04,'r',6],[.55,30,.03,'r',5]]];
const posy=(g,q,t,cs,s=1)=>{const L=POSY[t%3],top=[];g.save();g.scale(s,s);L.forEach(([a,l,c,k,r],i)=>{const P=run(0,0,-PI/2+a,l/1.5,c),e=P[P.length-1];wire(g,P,[[2.1,q.k],[1.1,q.s]]);for(let j=7;j<P.length-5;j+=6){const s=((j-7)/6+i)&1?1:-1,b=atan2(P[j+1][1]-P[j][1],P[j+1][0]-P[j][0]);top.push(()=>leaf(g,P[j][0],P[j][1],9+r*.45,b+s*.85,-s*.9,q,(j+i)%3?q.s:q.t2))}top.push(()=>HEAD[k](g,e[0]+cos(P.an)*r*.35,e[1]+sin(P.an)*r*.35,r,P.an,q,cs[i%cs.length],cs[(i+1)%cs.length],i))});
 for(const e of[-1,1]){leaf(g,0,1,17,-PI/2+e*2.3,e*.9,q,q.t2);leaf(g,0,0,22,-PI/2+e*1.75,e*1.1,q,q.s);leaf(g,0,-1,19,-PI/2+e*1.25,e*.9,q,q.t2)}top.reverse().forEach(f=>f());for(const e of[-1,1])horn(g,run(0,-2,PI/2+e*.5,9,e*.11),1.7,q.c,q);dot(g,0,0,2.4,q.k);dot(g,0,0,1.7,q.a);g.restore()};
// keeps small flowers out of the very shape of a spray, a little widened; turf = a patch of them round one spray
const stamp=(k,c,x,y,r=0,sx=1,sy=1,m=2.6)=>{k.globalCompositeOperation='destination-out';for(const[a,b]of[[0,0],[m,0],[-m,0],[0,m],[0,-m]])at(k,x+a,y+b,r,sx,sy,k=>c.lay(k,0,0))};
const turf=(q,a,b,s,sd,mask,o={})=>{const A=ceil(a),B=ceil(b),f=field(A,B,k=>{k.fillStyle='#000';k.fillRect(1.3,1.3,a-2.6,b-2.6);k.save();k.translate(a/2,b/2);mask(k);k.restore()},q,{seed:sd,sym:0,scale:s,gap:.9,big:0,fill:1.4,...o});return cell(a,b,g=>{g.translate(-a/2,-b/2);f.forEach(d=>d(g))})};
// a garland: roses, pinks and small flowers wound along a line
const garland=function*(g,O,st,r,q,cs){const L=[];along(O,st,(x,y,a,i,n)=>L.push([x,y,a,i,n]));let k=0;for(const[x,y,a,i]of L){for(const e of[-1,1])for(const s of[-1,1])leaf(g,x+cos(a)*e*r*.4,y+sin(a)*e*r*.4,r*(1.35+.25*((i+(s>0))&1)),a+(e>0?0:PI)+s*e*.85,s*e*.8,q,s>0?q.s:q.t2);if(++k%30==29)yield}
 for(const[x,y,a,i]of L){const nx=cos(a+PI/2),ny=sin(a+PI/2),s=i&1?1:-1;rosette(g,x+nx*s*r*1.1+cos(a)*st*.42,y+ny*s*r*1.1+sin(a)*st*.42,r*.4,6,q,a,i%4);rosette(g,x-nx*s*r*1.25,y-ny*s*r*1.25,r*.34,6,q,a,(i+2)%4);if(++k%30==29)yield}
 for(const[x,y,a,i]of L){const s=i&1?1:-1,X=x+cos(a+PI/2)*s*r*.22,Y=y+sin(a+PI/2)*s*r*.22,m=i%4;m==1?pink(g,X,Y,r*.95,a+s*PI/2,q,cs[1],cs[2]):m==3?tulip(g,X,Y,r*.9,a+s*PI/2,q,cs[2],cs[0]):rose(g,X,Y,r*(m?.82:1),a,q,cs[m?1:0]);if(++k%30==29)yield}};
const cypress=(g,H,W,q,c)=>{const P=[],n=24;for(let i=0;i<=n;i++){const u=i/n;P.push([W*sin(PI*u**.55)**.8*(1-.25*u)+(i%2?.8:0),-H*u])}const O=[...P,...[...P].reverse().map(([x,y])=>[-x,y])],t=tone(c);for(const e of[-1,1])leaf(g,0,5,20,PI/2+e*1.9,e*.8,q,q.s);g.fillStyle=tone(q.c).d;g.fillRect(-2,-2,4,9);trace(g,O);ink(g,t.d,q.k,2);g.save();g.clip();for(let j=0;j<H/6;j++){const y=-j*6-3;for(let i=-4;i<=4;i++){const x=(i+(j&1)/2)*6.4;leaf(g,x,y+2,7.4,-PI/2+x*.022,.2,{...q,k:t.o},(i+j)&1?t.m:t.l)}}g.restore();for(let y=14,i=0;y<H*.86;y+=15,i++){rosette(g,0,-y,3.6*(1-y/H*.35),6,q,0,i%3);const x=W*.52*sin(PI*((y+7)/H)**.55);for(const e of[-1,1])if(y<H*.7)rosette(g,e*x,-y-7,2.7,5,q,0,(i+1)%3)}trace(g,O);g.strokeStyle=q.k;g.lineWidth=1.1;g.stroke()};

/* ================================================================ 9 Kerman: a thousand flowers */
{const inner=function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o);flood(g,w,h,p);yield;
  const mf=function*(q,a,b,s,sd,mask){const f=field(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a-1.2,b-1.2);if(mask){k.globalCompositeOperation='destination-out';mask(k)}},q,{seed:sd,scale:s,gap:.8,big:1.3,fill:1.6});yield;const n=ceil(f.length/3),c=cell(a,b,()=>{});for(let i=0;i<f.length;i+=n){const l=f.slice(i,i+n),t=cell(a,b,g=>{g.translate(-a/2,-b/2);l.forEach(d=>d(g))});mirror(g,cx,cy,w,h,a,b,t);yield}};
  if(v==0){ // a lobed mirror of ivory in a dark meadow, and a rose wreath between
   const O=contour(300*z,170*z,7,.34,1.5);yield*grow(g,cx,cy,w,h,p,null,[[O,8]],{seed:4,scale:.56,gap:.9,big:1.3,fill:1.4});const I=shift(O,0,0,.72),q=on(p,'#EADFC6',{a:'#B23A52',b:'#2D4B78',s:'#5D8058',c:'#D08A54',t2:'#8FB0AE'}),q2=on(p,'#A83248',{a:'#F1DDB4',b:'#22335E',s:'#D2B070',c:'#8FB4C4',t2:'#E09A7C'});
   g.save();g.translate(cx,cy);crest(g,O,13*z,7*z,p,p.a,p.s);g.restore();
   yield*nest(g,cx,cy,w,h,[{O,q,m:8,s:.5,big:1.3,e:E.line(1,p.a,p.b)},{O:I,q:q2,m:8,s:.5,big:1.2,e:E.cord(.8)},{O:shift(O,0,0,.42),q:p,m:7,s:.5,e:E.cord(.6)}],z)}
  if(v==1){ // cypresses and bushes in ranks on ivory
   const a=132,b=150,near=o.L<140&&abs((w/2/a)%1-.5)<.25?a/2:0,cs=['#C24A62','#E0A86A','#3F6A9C','#8E2440'],tr=cell(74,b,g=>{g.translate(0,58);cypress(g,118,17,p,'#4F7A5A')}),bu=[0,1,2].map(t=>cell(140,120,g=>{g.translate(0,38);posy(g,p,t,cs,.92)}));yield;
   const tf=[];for(const t of[0,1,2]){tf.push(turf(p,a,b,.52,t*7+2,k=>{stamp(k,bu[t],0,0);stamp(k,tr,-a/2,0);stamp(k,tr,a/2,0)}));yield}
   for(const[i,j,x,y]of nodes(cx+a/2+near,cy,w,h,a,b,80)){const t=(abs(j)*2+abs(i-(i<0)))%3;tf[t].lay(g,x+a/2,y+b/2,i&1?-1:1);bu[t].lay(g,x+a/2,y+b/2,i&1?-1:1)}yield;
   // a bank of small flowers under every rank
   const bk=cell(a,16,g=>{for(let k=-6;k<6;k++){const x=(k+.5)*11;for(const e of[-1,1])leaf(g,x,1,8.5,(e>0?0:PI)-e*.45,-e*.6,p,e>0?p.s:p.t2)}for(let k=-6;k<6;k++)rosette(g,(k+.5)*11,k&1?-1:1.5,k&1?3.8:3,6,p,0,(k+6)%4)});for(const[,,x,y]of nodes(cx+a/2+near,cy,w,h,a,b,80))bk.lay(g,x+a/2,y+b);
   for(const[,,x,y]of nodes(cx+a/2+near,cy,w,h,a,b,80))tr.lay(g,x,y+b/2);yield}
  if(v==2){ // flowering stems cross into pointed windows
   const a=98,b=88,O=tip(contour(a-5,b-5,3,.12,1.22),5,5,16),N=2,dy=[on(p,'#F0D9C6',{a:'#B8375A',b:'#3E5E92',s:'#5F8A62',c:'#D99254'}),on(p,'#8E2145',{a:'#F6DDBC',b:'#E08A8E',s:'#C9B070',c:'#8FB4CC'}),on(p,'#2E5C66',{a:'#F6DDBC',b:'#D8607A',s:'#B8C088',c:'#E2A860'})];
   yield*mf(p,a,b,.5,5);for(const[n,q]of dy.entries()){const I=shift(O,0,0,.8),f=field(ceil(a*.8),ceil(b*.8),plot(a,b,[I,5],[[polar(15,()=>1),0]]),q,{seed:n+3,scale:.5,gap:.8,big:1.2,fill:1.5});yield;const c=cell(a*2+8,b*2+8,g=>{bed(g,I,q);quad(g,g=>f.forEach(d=>d(g)));line3(g,I,q,.75);rose(g,0,0,12,0,q,q.a);for(let i=0;i<4;i++)leaf(g,cos(i*PI/2+PI/4)*9,sin(i*PI/2+PI/4)*9,11,i*PI/2+PI/4,.2,q,q.s)});yield;
    for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,100))if(!((i+j)&1)&&((abs(j)%3)+(i&1?0:0))%3==n)c.lay(g,x,y);yield}
   for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,20))if((i+j)&1){for(let e=0;e<4;e++)leaf(g,x,y,13,e*PI/2+PI/4,.3,p,p.s);rose(g,x,y,8.5,0,p,p.a)}}
  if(v==3){ // stripes, each its own meadow
   const c=['#EADCBC','#7C2038','#C98A3C','#24466A','#D9B7A6','#3E6B54'].map(f=>okl(f)[0]>.65?on(p,f,{a:'#A8324A',b:'#2C4C7C',s:'#5A7C50',c:'#7A3A1E',t2:'#6E97A4'}):on(p,f,{a:'#F4DFB4',b:'#DB6E6C',s:'#C8AE6C',c:'#8FBACB',t2:'#9DB68A'})),W=46*z,H=94;
   const T=[];for(const q of c){const f=field(H,ceil(W/2),k=>{k.fillStyle='#000';k.fillRect(0,0,H-1.2,W/2-5)},q,{seed:T.length*3+2,scale:.56,gap:.8,big:1.6,fill:1.5});T.push(cell(H,W,g=>quad(g,()=>0)||(g.translate(-H/2,0),f.forEach(d=>d(g)),g.scale(1,-1),f.forEach(d=>d(g)))));yield}
   g.save();g.translate(cx,cy);g.rotate(PI/2);const X=ceil(max(cx,w-cx)/W)+1;for(let i=-X;i<=X;i++){const n=abs(i)%6,y=i*W,L=h;if(cx-y<-W||cx-y>w+W)continue;g.fillStyle=c[n].g;g.fillRect(-cy-2,y-W/2,h+4,W);under(g,-cy-2,y-W/2,h+4,W,c[n],n+2,.9);for(let k=-ceil(cy/H)-1;k*H<h;k++)T[n].lay(g,(k+.5)*H,y,k&1?-1:1,1);
    g.save();g.translate(-cy-6,y+W/2-2.6);guard(g,h+12,0,5.2,p,i&1?1:2);g.restore();if(!(i%3))yield}g.restore()}
 };
designs['kerman-millefleur']={fa:'هزارگل کرمان',en:'Kerman millefleur',from:'Kerman',tone:['navy','ivory','rose','red'],
 dyes:[{k:'#0A0D1E',f:'#1A2448',g:'#1E2C58',t:'#2A3A6C',u:'#162146',d:'#7C2038',a:'#F0D5B0',b:'#C5455C',c:'#7FB2C4',s:'#A9A56A',t2:'#5F9A80',i:'#FBF0DC'},
  {k:'#2C1E1E',f:'#5E2B3C',g:'#EDE2CB',t:'#F5EDDB',u:'#E0D2B4',d:'#2E4A6E',a:'#B93A58',b:'#33588E',c:'#D9954F',s:'#5C8258',t2:'#8FB4A4',i:'#FFF9EC'},
  {k:'#33101E',f:'#742643',g:'#C9708A',t:'#D5859C',u:'#B95E78',d:'#2E5C66',a:'#F8E4C8',b:'#7A1838',c:'#F0B878',s:'#3F6E54',t2:'#8EC0B0',i:'#FFF6E6'},
  {k:'#1E1212',f:'#4E1C2C',g:'#7C2038',t:'#8E304A',u:'#6A182E',d:'#24466A',a:'#EFD6A6',b:'#C8584C',c:'#5F90AC',s:'#A89C62',t2:'#6E9474',i:'#FBEFD6'}],
 draw:function*(g,w,h,p,o){yield*(o.v==1?inner:lie(inner))(g,w,h,p,o)}};}

/* ================================================================ 10 Kerman Lavar: pastel, garlands of roses round an open centre */
designs['kerman-lavar']={fa:'لاور کرمان',en:'Kerman Lavar',from:'Kerman',tone:['ivory','blue','pistachio','purple'],
 dyes:[{k:'#4A2C30',f:'#7A3346',g:'#F1E6D0',t:'#F8F0E0',u:'#E6D8BC',d:'#E3AFA6',a:'#D8707E',b:'#A83A54',c:'#E2B26C',s:'#7E9C72',t2:'#A9C4AE',i:'#FFFDF4'},
  {k:'#26384C',f:'#35566E',g:'#B4D0D8',t:'#C4DCE2',u:'#A2C1CB',d:'#F1E4CC',a:'#FBEFDC',b:'#D06C80',c:'#E9BE7E',s:'#54806E',t2:'#7FA894',i:'#FFFFFF'},
  {k:'#22382E',f:'#2F5A4A',g:'#BAD6BE',t:'#CAE1CD',u:'#A8C8AD',d:'#F4E2D0',a:'#FFF1DE',b:'#C8566E',c:'#EDB48A',s:'#4C7E5C',t2:'#7B9FB4',i:'#FFFFFF'},
  {k:'#33283E',f:'#574468',g:'#C6B6D4',t:'#D4C7DF',u:'#B5A3C6',d:'#F0E6D6',a:'#FBF0E0',b:'#A04A78',c:'#EBC07E',s:'#5E7F68',t2:'#8FAE9C',i:'#FFFFFF'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),cs=[['#D8707E','#E9A9A0','#A83A54'],['#D06C80','#F4C6BE','#B0405E'],['#C8566E','#F2B7A8','#F6DFA8'],['#A04A78','#E3A9C0','#F3D49A']][v],
   lt=on(p,p.d,{a:'#D8707E',b:'#6F8FB0',s:'#7E9C72',c:'#E2B26C',t2:'#A9C4AE'}),M=[contour(232*z,158*z,4,.36,1.6),polar(204*z,t=>.93+.07*abs(cos(t*5))**.6),tip(contour(226*z,140*z,3,.44,1.25),18,0,28),contour(246*z,132*z,6,.32,1.85)][v],
   F=[contour(424*z,196*z,5,.38,1.9),contour(398*z,210*z,7,.34,1.75),contour(410*z,186*z,4,.42,1.6),contour(436*z,200*z,8,.32,2)][v],cr=on(p,['#A9C6C4','#D9A0A0','#E7B79E','#8FA9C0'][v],v==2?{k:'#5A3A34',a:'#FFF6E6',b:'#C2486A',s:'#7F9E78',c:'#F6DFA8',t2:'#8CAAB2'}:{a:'#FFF2DE',b:cs[2],s:'#4F7A66',c:'#F0C98A',t2:'#5F8A9C'});
  flood(g,w,h,p);yield;g.save();g.translate(cx,cy);outside(g,F,-cx,-cy,w,h,cr);g.restore();yield*grow(g,cx,cy,w,h,cr,null,[[F,20]],{seed:4+v,scale:(v==2?.92:.8)*z});
  // the open field: tiny sprigs in ranks, and great bouquets from the medallion's ends and out of the corners
  const sp=cell(30*z,30*z,g=>{g.scale(z,z);const c=T(p.g,-.12,1.5),k={...p,k:T(p.g,-.17)};for(const e of[-1,0,1])leaf(g,0,5,7.5,-PI/2+e*.95,e*.5,k,c);rosette(g,0,-4.6,2.7,5,p,0,v?1:0);for(const e of[-1,1]){rosette(g,e*5.6,-1.6,1.9,5,p,0,2);leaf(g,e*9,8,5,-PI/2+e*.6,e*.5,k,c)}}),x0=box(M)[2],big=[0,1,2].map(t=>cell(170*z,160*z,g=>{g.translate(0,50*z);posy(g,p,t,cs,1.15*z)}));yield;
  g.save();g.translate(cx,cy);trace(g,F);g.clip();const a=25*z,b=19*z,spots=[[x0+24*z,0,PI/2,v%3,1],[(x0+box(F)[2])/2+6*z,82*z,PI/2+.5,(v+1)%3,.84],[(x0*.62),box(M)[3]+4*z,PI*.75,(v+2)%3,.8]];
  const hit=(x,y)=>spots.some(([X,Y,r,t,s])=>{const u=X+sin(r)*36*z*s,q=Y-cos(r)*36*z*s;const X1=X+sin(r)*66*z*s,Y1=Y-cos(r)*66*z*s;return hypot(x-u,y-q)<40*z*s||hypot(x-X1,y-Y1)<21*z*s});
  const X=ceil(max(cx,w-cx)/a)+1,Y=ceil(max(cy,h-cy)/b)+1;for(let j=-Y;j<=Y;j++)for(let i=-X;i<=X;i++){const x=(i+(j&1)/2)*a,y=j*b;if(hit(abs(x),abs(y))||hypot(x/(x0+16*z),y/(box(M)[3]+16*z))<1)continue;sp.lay(g,x,y)}yield;
  for(const[n,[x,y,r,t,s]]of spots.entries())for(const e of[1,-1])for(const f of y?[1,-1]:[1])at(g,0,0,0,e,f,g=>at(g,x,y,r,1,1,g=>big[t].lay(g,0,0,s,s)));g.restore();yield;
  g.save();g.translate(cx,cy);line3(g,F,cr,.8,'#F3DFB2',cs[2]);yield*garland(g,F,19*z,9.5*z,p,cs);g.restore();
  yield*nest(g,cx,cy,w,h,[{O:M,q:lt,m:22,n:22,s:.68,e:E.line(1,p.c,cs[2]),seed:3+v},{O:shift(M,0,0,.6),q:on(p,cr.g,{a:'#FFF2DE',b:cs[2],s:'#4F7A66',c:'#F0C98A'}),m:18,s:.66,e:E.cord(.7)}],z);
  g.save();g.translate(cx,cy);yield*garland(g,shift(M,0,0,.985),21*z,[12,10,11,12][v]*z,p,cs);yield*garland(g,shift(M,0,0,.6),15*z,7*z,p,cs);g.restore();yield})};

/* ================================================================ 11 Polonaise: silk and metal thread, faded */
designs['polonaise-silk']={fa:'پولونز صفوی',en:'Safavid Polonaise silk',from:'Isfahan',tone:['gold','pistachio','rose','grey'],
 dyes:[{k:'#5A3D22',f:'#6E4A1C',g:'#D9BC78',t:'#E3CB90',u:'#CBAA62',d:'#A9BE94',a:'#F6EAC8',b:'#C4685A',c:'#6E98A6',s:'#7F8F56',t2:'#B98A4A',i:'#FFF8E2'},
  {k:'#3C4428',f:'#475A2E',g:'#B9CB92',t:'#C8D7A6',u:'#A8BC7F',d:'#E3C987',a:'#F8EFD0',b:'#C97870',c:'#D9A24E',s:'#6A8654',t2:'#7FA8A0',i:'#FFFBE8'},
  {k:'#5A2E30',f:'#7E3E44',g:'#DDA598',t:'#E7B7AB',u:'#CF9084',d:'#E6CF98',a:'#FBF0D8',b:'#A84858',c:'#7C9CA8',s:'#7E9468',t2:'#C99A56',i:'#FFF9E8'},
  {k:'#39424A',f:'#46545E',g:'#B8C2BE',t:'#C7CFCB',u:'#A7B2AF',d:'#DFC68A',a:'#F7F0DC',b:'#BE6E5E',c:'#5F86A0',s:'#7C8E66',t2:'#C49A56',i:'#FFFFFF'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=max(.75,Z(o)),a=[124,112,140,118][v]*z,b=[100,96,112,104][v]*z;
   const lg=(f,x={})=>on(p,f,x),C=[[p.d,'#D99A86','#9DB9BE'],[p.d,'#E2A99A','#F0E2BC'],[p.d,'#B4C79A','#A9C2C8'],[p.d,'#C9D3AC','#DDA898']][v];
   const A=[tip(contour(a*.8,b*.72,3,.42,1.2),a*.1,b*.12,20*z),contour(a*.74,b*.74,2,.55,1.5),tip(contour(a*.7,b*.84,4,.36,1.3),a*.08,b*.1,22*z),tip(contour(a*.88,b*.6,3,.4,1.35),a*.08,0,16*z)][v],
    B=[contour(a*.4,b*.44,2,.5,1.5),tip(contour(a*.52,b*.5,3,.36,1.2),0,b*.1,16*z),contour(a*.46,b*.36,3,.4,1.5),tip(contour(a*.36,b*.5,3,.4,1.3),0,b*.12,14*z)][v],qA=lg(C[0]),qB=lg(C[1]),qC=lg(C[2]);
  flood(g,w,h,p);yield;
  // the ground between the compartments
  const Bs=shift(B,a,b),near=[[shift(A,0,0),6],[Bs,6]],items=[['k',a*.72,b*.12,a*.42,1.05,1,p.t2,p.a],['p',a*.95,b*.16,11*z,-PI/2,1],['p',a*.1,b*.93,12*z,0,2],['k',a*.18,b*.86,a*.36,.1,1,p.s,p.a]].slice(0,v==1?2:4);
  const f=field(ceil(a),ceil(b),k=>{plot(a-1.2,b-1.2,null,near)(k);veil(k,items)},p,{seed:4+v,scale:.7*z,big:.6});yield;
  const bg=cell(a,b,g=>{g.translate(-a/2,-b/2);f.forEach(d=>d(g));items.forEach(e=>DRAW[e[0]](g,p,e))});yield;mirror(g,cx,cy,w,h,a,b,bg);yield;
  const mk=(O,q,R,seed,sick)=>{const bx=box(O),L=sick?[['k',R*1.15,R*.75,bx[2]*.5,-.35,1,q.c,q.a],['k',R*.2,R*1.55,bx[2]*.44,.35,-1,q.b,q.a],['r',bx[2]*.7,0,R*.42,8,2],['r',0,bx[3]*.72,R*.4,8,1]]:[],fl=field(ceil(bx[2]),ceil(bx[3]),k=>{plot(ceil(bx[2]),ceil(bx[3]),[O,8],[[polar(R*1.25,()=>1),0]])(k);veil(k,L)},q,{seed,scale:.66*z,big:sick?.4:0});
    return cell(bx[2]*2+22,bx[3]*2+22,g=>{crest(g,O,12*z,5.5*z,p,p.a,p.b);bed(g,O,q);quad(g,g=>{fl.forEach(d=>d(g));L.forEach(e=>DRAW[e[0]](g,q,e))});line3(g,O,q,.95,'#EBD08A',p.b);for(const s of[-1,1])for(const e of[-1,1])leaf(g,s*R*.3,0,R*1.05,(s>0?0:PI)+s*e*.8,s*e*.9,q,e>0?q.s:q.t2);if(sick){palmette(g,0,-R*.1,R*.95,-PI/2,q,v%3);palmette(g,0,R*.3,R*.5,PI/2,q,1)}else rosette(g,0,0,R*.85,10,q,0,1)})};
  const cA=mk(A,qA,19*z,5+v,1);yield;const cA2=mk(A,qC,19*z,8+v,1);yield;const cB=mk(B,qB,13*z,3+v,0);yield;
  for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,a*1.1))if((i&1)&&(j&1))cB.lay(g,x,y);else if(!(i&1)&&!(j&1))((i+j)>>1&1?cA2:cA).lay(g,x,y,1,j<0?-1:1);yield;
  // arabesque ribbons tie them
  const tie=cell(a*2+40,b*2+40,g=>quad(g,g=>{const P=v==3?bez([a*.3,b*.98],[a*.5,b*.7],[a*.86,b*.78],[a*.98,b*.36]):bez([a*.98,b*.4],[a*.7,b*.5],[a*.86,b*.84],[a*.42,b*.98]);ribbon(g,P,2.4*z,'#E9CF8E',p);const m=P[20],n=P[22];split(g,m[0],m[1],atan2(n[1]-m[1],n[0]-m[0])-.7,24*z,2.5*z,p.b,p);split(g,m[0],m[1],atan2(n[1]-m[1],n[0]-m[0])+PI+.7,20*z,2.2*z,p.c,p,-.03);rosette(g,m[0],m[1],4*z,6,p,0,1)}));yield;
  for(const[i,j,x,y]of nodes(cx,cy,w,h,a,b,a))if(!(i&1)&&!(j&1))tie.lay(g,x,y);yield})};

/* ================================================================ 12 the vase carpets: three lattices one over the other */
designs['vase-lattice']={fa:'گلدانی صفوی',en:'Safavid vase carpet',from:'Kerman',tone:['red','blue','saffron','green'],
 dyes:[{k:'#1C0A0E',f:'#6E1220',g:'#A8242E',t:'#B8353E',u:'#931B25',d:'#1D3560',a:'#F0D8A4',b:'#24487E',c:'#E08A54',s:'#7FA5B8',t2:'#7E9A5E',i:'#FBEFD2'},
  {k:'#081026',f:'#17305E',g:'#26508E',t:'#34609E',u:'#1D437A',d:'#8E2132',a:'#F3DEAE',b:'#C2453E',c:'#E6A35A',s:'#8FC0B4',t2:'#C8B26A',i:'#FCF2DA'},
  {k:'#2E1608',f:'#74400F',g:'#DDA03A',t:'#E8B050',u:'#CC8D2A',d:'#8A2430',a:'#FBEECB',b:'#A32A34',c:'#28587E',s:'#3E6E58',t2:'#8A5A1E',i:'#FFF9E4'},
  {k:'#0B1A14',f:'#17433A',g:'#2F7565',t:'#3E8676',u:'#256254',d:'#6E1C38',a:'#F4E0B0',b:'#B83A48',c:'#E9A862',s:'#B9CC90',t2:'#7FB4C4',i:'#FCF3DC'}],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,z=max(.8,Z(o)),P=[216,184,250,200][v]*z,Q=[178,164,196,150][v]*z,H=P/2;flood(g,w,h,p);yield;
  const w0=y=>P/4*(1-cos(TAU*y/Q)),Y=[0,Q/3,2*Q/3],S=[p.a,v==2?p.c:p.s,v==0?'#1D2C50':v==1?p.b:v==2?p.b:p.c],R=[[25,20],[17,15],[15,13]].map(r=>r.map(x=>x*z*[1,.88,1.12,.92][v]));
  // half a repeat, from axis to axis: the three stems, then all that grows from them
  const cur=(s,n=70)=>Array.from({length:n+1},(_,i)=>{const y=Q*(i/n*1.2-.1);return[w0(y-Y[s]),y]}),pals=[];for(let s=0;s<3;s++)for(const k of[-1,0,1])pals.push([0,Y[s]+k*Q,R[s][0],s,0],[H,Y[s]+Q/2+k*Q,R[s][1],s,1]);
  const big=[];for(let s=0;s<3;s++)for(const u of[.25,.75]){const y=((Y[s]+Q*u)%Q),x=w0(y-Y[s]),k=u<.5?1:-1;if(v==1&&s==1)continue;big.push(['k',x-k*3*z,y-17*z,[40,34,48,36][v]*z,PI/2-k*.55+(s==1?.3*k:0),-k,s==1?p.b:s==2?p.c:p.a,s==0?p.b:p.t2])}
  const bk=[];for(const e of big)for(const d of[-Q,0,Q])bk.push(['k',e[1],e[2]+d,...e.slice(3)]);const HH=ceil(H),QQ=ceil(Q);
  const f=field(HH,QQ,k=>{k.fillStyle='#000';k.fillRect(1.2,1.2,H-2.6,Q-2.6);k.globalCompositeOperation='destination-out';for(let s=0;s<3;s++){k.beginPath();cur(s).forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.lineWidth=4;k.stroke()}for(const[x,y,r]of pals){k.beginPath();k.arc(x,y,r*1.12,0,TAU);k.fill()}veil(k,bk)},p,{seed:6+v,sym:0,scale:.72*z,big:.5});yield;
  const tile=cell(H,Q,g=>{g.translate(-H/2,-Q/2);for(const s of[2,1,0]){const C=cur(s);wire(g,C,[[3*z,p.k],[1.9*z,S[s]],[.6*z,tone(S[s]).h]]);for(let i=3;i<C.length-3;i+=5){const[x,y]=C[i],A=atan2(C[i+1][1]-y,C[i+1][0]-x),e=i/5&1?1:-1;if(x<9||x>H-9)continue;s==1?leaf(g,x,y,10*z,A+e*.9,-e*.8,p,S[s]):s==0?dot(g,x+cos(A+PI/2)*e*3.4*z,y+sin(A+PI/2)*e*3.4*z,1.3*z,S[0]):leaf(g,x,y,8*z,A+e*1.1,-e*.7,p,p.t2)}}f.forEach(d=>d(g));bk.forEach(e=>DRAW.k(g,p,e))});yield;
  const X=ceil(max(cx,w-cx)/H)+1;for(let j=-ceil(cy/Q)-1;j*Q<h-cy;j++)for(let i=-X;i<X;i++)tile.lay(g,cx+(i+.5)*H,cy+(j+.5)*Q,i&1?-1:1,1);yield;
  // palmettes and vases on the axes, each of its own drawing
  const Dq=[p,{...p,a:p.b,b:p.a,c:p.c,d:p.d},{...p,a:p.c,b:p.a,c:p.b}];const big2=[0,1,2].map(s=>[0,1].map(k=>{const r=R[s][k],q=Dq[(s+k*(v+1))%3];return cell(r*3.4,r*3.4,g=>{
    if((s+k+v)%4==3){const O=tip(contour(r*1.02,r*1.05,3,.34,1.35),0,r*.14,r*.4);crest(g,O,r*.36,r*.2,p,q.b,q.a);bed(g,O,on(p,q.b));line3(g,O,q,.7);palmette(g,0,r*.12,r*.62,-PI/2,{...q,a:p.a==q.b?p.b:p.a},0)}
    else if(s==1&&k==0&&v!=2){for(const e of[-1,1])horn(g,run(r*.2*e,r*.3,-PI/2+e*1.2,r*.9/1.5,-e*.09),r*.09,p.a,p);const O=contour(r*.5,r*.62,2,.4,1.8);g.save();g.translate(0,r*.35);bed(g,O,on(p,p.d));line3(g,O,q,.55);rosette(g,0,0,r*.27,8,p,0,0);g.restore();for(const e of[-1,0,1])at(g,e*r*.14,-r*.2,e*.6,1,1,g=>palmette(g,0,-r*.42,r*(e?.36:.5),-PI/2,q,e?1:0))}
    else{for(const e of[-1,1]){leaf(g,0,r*.4,r*1.15,-PI/2+e*2.1,e,p,p.s);leaf(g,0,r*.2,r*1.2,-PI/2+e*1.45,e*.9,p,p.t2)}s==2?rosette(g,0,0,r,12,q,0,k):(palmette(g,0,0,r,-PI/2,q,(s+k+v)%3),s==0&&palmette(g,0,r*.62,r*.5,PI/2,q,1))}})}));yield;
  for(let s=2;s>=0;s--){for(let j=-ceil(cy/Q)-2;j*Q<h-cy+Q;j++)for(let i=-X;i<=X;i++){const k=i&1;big2[s][k].lay(g,cx+i*H,cy+j*Q+Y[s]+k*Q/2)}yield}}};

/* ================================================================ 13 Farahan Sarouk: stepped lobes, anchors, corroded green */
{const steps=(O,u)=>{const o=[];let l=null;for(const[x,y]of O){const q=[round(x/u)*u,round(y/u)*u];if(l&&q[0]==l[0]&&q[1]==l[1])continue;if(l&&q[0]!=l[0]&&q[1]!=l[1])o.push(abs(q[0])+abs(l[1])>abs(l[0])+abs(q[1])?[q[0],l[1]]:[l[0],q[1]]);o.push(q);l=q}return o};
designs['farahan-sarouk']={fa:'ساروق فراهان',en:'Farahan Sarouk',from:'Farahan',tone:['green','copper','navy','ivory'],
 dyes:[{k:'#1A1712',f:'#3E4A28',g:'#94A468',t:'#A2B178',u:'#839457',d:'#1E2A4A',a:'#F0DFB8',b:'#A33A2C',c:'#D08A54',s:'#36543C',t2:'#5E86A0',i:'#FAF0D6'},
  {k:'#200E0A',f:'#74301C',g:'#B85A3C',t:'#C66B4C',u:'#A64B2F',d:'#1E2B4C',a:'#F1DCB2',b:'#7E1C28',c:'#9BB07A',s:'#D8B878',t2:'#6E93A8',i:'#FBEFD4'},
  {k:'#0A0C18',f:'#1C2440',g:'#22305A',t:'#2E3E6C',u:'#1A2649',d:'#A5442F',a:'#EFD9AE',b:'#BC5A40',c:'#93A86C',s:'#A79F6C',t2:'#6C94AC',i:'#F9EDD2'},
  {k:'#241814',f:'#6A2A1E',g:'#EADDC0',t:'#F2E8D0',u:'#DDCDA9',d:'#8E9E62',a:'#A83C2C',b:'#243560',c:'#CF8C50',s:'#6E8250',t2:'#7E9EB0',i:'#FFF8E6'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),u=3.6*z,st=(...a)=>steps(contour(...a),u),
   M=[steps(tip(contour(222*z,152*z,3,.42,1.15),18,0,22),u),steps(tip(contour(238*z,140*z,4,.4,1.2),0,0),u),steps(tip(contour(206*z,176*z,3,.46,1.05),26,18,24),u),st(230*z,158*z,5,.36,1.35)][v],
   F=[st(396*z,200*z,4,.4,1.35),st(410*z,184*z,5,.36,1.25),st(388*z,216*z,3,.44,1.2),st(416*z,190*z,6,.34,1.4)][v],
   d=on(p,p.d,v==3?{a:'#F6EAC8',b:'#8E2E22',s:'#33503A',c:'#243560',t2:'#C98A50'}:v==2?{a:'#F1DCB2',b:'#22305A',s:'#D9B87A',c:'#9BB07A',t2:'#7FA2B4'}:{a:'#EFD9AE',b:'#B64A36',s:'#A8A468',c:'#94A468',t2:'#6E93A8'}),
   r=on(p,['#B0482F','#EADDC0','#94A468','#A5402C'][v],v==1?{a:'#A33A2C',b:'#22305A',s:'#6E8250',c:'#CF8C50',t2:'#7E9EB0'}:v==2?{a:'#F4E6C2',b:'#8E2E22',s:'#33503A',c:'#22305A',t2:'#C98A50'}:{a:'#F3E0B4',b:'#22305A',s:'#D8B878',c:'#9BB07A',t2:'#86A6B4'}),
   cr=[r,d,d,on(p,'#22305A',{a:'#EFD9AE',b:'#B64A36',s:'#A8A468',c:'#94A468'})][v];
  const rim=(g,O,q,c1,c2,s=1)=>{const A=tone(c1);bands(g,O,[[13,p.k],[12,A.d],[11,A.l],[9.4,p.k],[8.4,c2],[3.4,p.k],[2.4,A.l],[1,p.k]].map(([w,c])=>[w*s,c]));let n=0;along(O,7.6*s,(x,y,a)=>{for(const e of[-1,1])dot(g,x-sin(a)*3*e*s,y+cos(a)*3*e*s,.75*s,n++%4<2?p.i:A.h)})};
  flood(g,w,h,p);yield;g.save();g.translate(cx,cy);outside(g,F,-cx,-cy,w,h,cr);g.restore();yield*grow(g,cx,cy,w,h,cr,null,[[F,11]],{seed:3+v,scale:.88*z,gap:1.8});
  // angular stems with a broad flower at each turn
  const x0=box(M)[2],B=(P,k,a)=>{const Q=P.map(([x,y])=>[x*z+x0,y*z]),L=[['w',Q,p.s,1.15]];Q.forEach(([x,y],i)=>{if(!i)return;const e=i==Q.length-1;if(!e)for(const s of[-1,1])L.push(['l',x,y,15*z,a+s*1.1,s*.4,s>0?p.s:p.t2]);L.push(e?['p',x,y,17*z,a,k]:['r',x,y,8.5*z,8,(i+k)%4])});return L};
  const I=[[...B([[60,0],[60,34],[88,34],[88,62]],0,PI/2),...B([[8,26],[-26,60],[4,60],[4,96]],1,.4)],[...B([[74,0],[100,26],[100,54]],1,PI/2),...B([[10,20],[34,44],[34,78],[0,78],[-34,104]],0,2.4),...B([[70,72],[70,98]],2,PI/2)],[...B([[62,0],[62,28],[96,28],[96,58]],2,.9),...B([[16,34],[16,72],[48,72],[48,104]],0,PI/2)],[...B([[70,0],[92,22],[70,44],[70,72]],1,PI/2),...B([[6,28],[28,50],[6,72],[-20,98]],0,2.2)]][v];
  // the anchor at either end
  const anchor=q=>{const c=cell(150*z,130*z,g=>{g.scale(z,z);g.translate(-66,0);const O1=steps(shift(contour(17,33,2,.42,1.3),20,0),3),O2=steps(tip(shift(contour(24,19,3,.36,1.2),66,0),0,0),3);wire(g,[[0,0],[104,0]],[[4,p.k],[2.4,p.a],[.8,p.b]]);for(const s of[-1,1]){leaf(g,98,s*2,17,s*1.9,s*.8,p,p.s);horn(g,run(97,s*2,s*.35,30,s*.075),4.2,p.a,p);rosette(g,92,s*20,3.6,6,p,0,1)}for(const O of[O1,O2]){bed(g,O,q);bands(g,O,[[5.6,p.k],[4.6,q.a],[2.8,p.k],[1.8,r.g]])}rosette(g,20,0,8,8,q,0,0);for(const s of[-1,1])rosette(g,20,s*18,5,6,q,0,2);palmette(g,66,0,12,0,q,1);rosette(g,48,0,4,6,q,0,2);palmette(g,112,0,9,0,p,0)});for(const s of[1,-1])at(g,0,0,0,s,1,g=>c.lay(g,x0+62*z,0))};
  yield*scene(g,cx,cy,w,h,p,[F,11],[[M,11],...dropOut(x0-2,z*1.02,0)],I,{seed:[9,4,8,6][v],scale:.84*z,big:.35});
  g.save();g.translate(cx,cy);rim(g,F,p,'#E9D2A0',[p.b,p.d,p.b,'#A5402C'][v],.72);anchor(d);g.restore();yield;
  const c=s=>steps(shift(M,0,0,s),u),pl=(O,q,m,s,c1,c2,k,seed)=>({O,q,m:m,s,seed,e:function*(g,O){rim(g,O,q,c1,c2,k)}}),iv=on(p,'#EFE2C4',{a:'#A83C2C',b:'#243560',s:'#6E8250',c:'#CF8C50',t2:'#7E9EB0'});
  yield*nest(g,cx,cy,w,h,v==2?[pl(M,d,13,.84,'#EBD5A4',p.g,1,4),pl(c(.62),iv,10,.74,'#22305A',p.c,.75,9),pl(c(.34),p,8,.62,'#EBD5A4',p.b,.6,2)]:[pl(M,d,13,.84,'#EBD5A4',[p.g,p.b,0,'#A5402C'][v],1,5+v),pl(c(.72),v==1?p:iv,11,.76,'#EBD5A4',d.g,.8,8),pl(c(.44),v==3?r:v==1?r:r,9,.66,'#EBD5A4',p.d,.65,3)],z);
  const A=[400,412,396,420][v]*z;if(max(cx,w-cx)>A)yield*sides(g,cx,cy,w,h,A,function*(g,L,D){const q=v==3?d:cr;guard(g,L,0,6,p,1,p.b);guard(g,L,6,13,iv,4,iv.g);yield;yield*main(g,L,19,54,q,q.g,{off:cy%67,v:(v+1)%3,step:1.1});guard(g,L,73,13,iv,4,iv.g);guard(g,L,86,6,p,1,p.b);yield;yield*beyond(g,L,92,D,cy,p,p.g,p.d,p.b)})
 })};}

/* ================================================================ 14 Mohajeran Sarouk: loose sprays on deep rose */
designs['mohajeran-sarouk']={fa:'ساروق مهاجران',en:'Mohajeran Sarouk',from:'Arak',tone:['red','navy','rose','green'],
 dyes:[{k:'#1E0711',f:'#6A1230',g:'#9A2146',t:'#AC3156',u:'#841A3B',d:'#141C3E',a:'#F0CFA8',b:'#23356A',c:'#E08A78',s:'#93A46C',t2:'#5F93A4',i:'#FBE9D2'},
  {k:'#070A18',f:'#161D3E',g:'#1B2450',t:'#273262',u:'#141B3F',d:'#7E1838',a:'#EFCBA8',b:'#C0405C',c:'#E0A060',s:'#7F9A6E',t2:'#5F8CAE',i:'#FAEBD6'},
  {k:'#3A141C',f:'#7C3444',g:'#DB9A94',t:'#E6ACA5',u:'#CC8781',d:'#5E1A34',a:'#FBEAD2',b:'#8E2442',c:'#34527E',s:'#54754E',t2:'#6E9C9C',i:'#FFF6E6'},
  {k:'#07150F',f:'#143A2C',g:'#1C4C3A',t:'#285E49',u:'#163E2F',d:'#6A1634',a:'#F2D2AC',b:'#C84A60',c:'#E8A966',s:'#8FAE70',t2:'#6FA6AE',i:'#FBEDD8'}],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),L=o.L,cs=[['#F0CFA8','#E08A78','#23356A','#D85C6E'],['#E0788A','#F0CFA8','#C0405C','#E0A060'],['#8E2442','#FBEAD2','#34527E','#C2566A'],['#F2D2AC','#D8607A','#E8A966','#B83A58']][v];flood(g,w,h,p);yield;
  const T3=[0,1,2].map(t=>cell(180*z,170*z,g=>{g.translate(0,52*z);posy(g,p,t,cs,1.22*z)}));yield;
  // where the sprays stand, in one quarter: x, y, turn, size, kind
  if(v&1){ // upright in ranks, or head to foot by turns: each spray in its own patch of small flowers
   const a=[0,140,0,150][v]*z,b=[0,146,0,140][v]*z,cyS=cy+b/2,dy=-13*z,XF=o.e==1&&o.L>=140&&abs(cx-w/2)<1?w/2-70*w/1100:0,tf=[];for(const t of[0,1,2,3]){tf.push(t==3?turf(p,a,b,.66*z,17+v,()=>{}):turf(p,a,b,.66*z,t*5+v,k=>stamp(k,T3[t],0,dy)));yield}
   for(const[i,j,x,y]of nodes(cx,cyS,w,h,a,b,130)){const X=v==1&&j&1?x+a/2:v==3?x+a/2:x;if(XF&&(abs(X-cx)>XF-50*z||abs(y-cy)>b*1.6)){tf[3].lay(g,X,y,X<cx?-1:1,1);continue}const l=v==3||j&1?(i<0?-i-1:i):abs(i),t=(l+abs(j)*2)%3,s=(X<cx-1)?-1:1,e=v==3&&(l+j)&1?-1:1;for(const c of[tf[t],T3[t]])c.lay(g,X,y+(c==tf[t]?0:dy*e),s,e)}yield;return}
  const ring=(R,n,t,o=0)=>{const l=[];for(let i=0;i<=n/4;i++){const a=(i+o)*TAU/n;if(a<PI/2+.01)l.push([cos(a)*R,sin(a)*R,a+PI/2,(i&1)+t])}return l},
   A=v==0?[...ring(L*1.2,8,0),...ring(L*1.92,12,1,.5),...ring(L*2.62,20,0),...ring(L*3.3,28,1,.5),...ring(L*4,32,0),...ring(L*4.7,40,1,.5),...ring(L*5.4,44,0),...ring(L*6.1,52,1,.5)]
    :[...ring(L*1.32,8,2,.5),...ring(L*1.86,8,0),...ring(L*2.5,20,1,.5),...ring(L*3.14,24,0),...ring(L*3.8,32,2,.5),...ring(L*4.46,36,1),...ring(L*5.12,44,0,.5),...ring(L*5.8,48,2)],
   X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy)),S=A.filter(([x,y])=>x<X+95&&y<Y+95),med=v==0?polar(L*1.02,t=>.86+.14*abs(cos(t*4))**.7):polar(L*1.16,t=>.84+.16*(1-abs(sin(t*4)))**1.3),
   put=(g,[x,y,r,t],ex,ey,fn)=>at(g,0,0,0,ex,ey,g=>at(g,x,y,r,1,1,g=>fn(g,T3[t%3])));
  const fl=field(X,Y,k=>{plot(X,Y,null,[[med,9]])(k);for(const e of S)for(const ex of e[0]<70?[1,-1]:[1])for(const ey of e[1]<70?[1,-1]:[1])put(k,e,ex,ey,(k,c)=>stamp(k,c,0,0))},p,{seed:5+v,scale:.7*z,big:0,gap:1,fill:1.3});yield;yield*four(g,cx,cy,w,h,fl);
  let n=0;for(const e of S)for(const ex of e[0]<1?[1]:[1,-1])for(const ey of e[1]<1?[1]:[1,-1]){if(cx+e[0]*ex<-95||cx+e[0]*ex>w+95)continue;at(g,cx,cy,0,1,1,g=>put(g,e,ex,ey,(g,c)=>c.lay(g,0,0)));if(++n%8==7)yield}yield;
  {const d=on(p,p.d,{a:'#F0CFA8',b:'#D85C6E',s:'#A9A86C',c:'#7FA2BC',t2:'#6F9880'}),i=on(p,v?'#F0E0C2':'#C9566A',v?{a:'#A83052',b:'#34527E',s:'#5F8052',c:'#D0884E'}:{a:'#FBE3BE',b:'#23356A',s:'#E8C58A',c:'#8FB2C6'});g.save();g.translate(cx,cy);crest(g,med,15*z,8*z,p,p.a,p.c);g.restore();yield*nest(g,cx,cy,w,h,[{O:med,q:d,m:10,s:.74,e:E.line(1.1)},{O:shift(med,0,0,.64),q:i,m:8,s:.66,e:E.cord(.75)}],z)}
 }};
}
}
export default designs;
