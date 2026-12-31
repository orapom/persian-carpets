/* designs of the school: west
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, beads, ceil, cell, contour, cos, dot, field, heart, hypot,
  ink, leaf, main, max, min, ogee, okl, palmette, petal, play, polar, rng, rosette, round, scroll, sin, tone,
  trace, under, zoom,
} from '../loom.js';

const designs = {};
{
{ /* ================= north-west and west Persia: helpers of this file ================= */
/* the rug lies along the carpet: x runs its length from the centre, y its width, -135..135. On an upright sheet it is turned.
   up: the rug stands upright (for trees, birds, vases); y then runs to the real edges */
// what is drawn S times larger is also prepared S times larger, so that no motif is blurred by enlarging
const near=function*(S,it){for(;;){const k=K;zoom(k*S);let r;try{r=it.next()}finally{zoom(k)}if(r.done)return;yield}};
const lay=function*(g,w,h,o,up,fn){const v=h>w,S=(v?w:h)/270;g.save();
 if(up){g.translate(o.cx,v?o.cy:h/2);g.scale(S,S);yield*near(S,fn(-o.cx/S,(w-o.cx)/S,-(v?o.cy:h/2)/S,(h-(v?o.cy:h/2))/S))}
 else{if(v){g.translate(w/2,o.cy);g.rotate(PI/2)}else g.translate(o.cx,h/2);g.scale(S,S);yield*near(S,fn(-(v?o.cy:o.cx)/S,((v?h-o.cy:w-o.cx))/S,-135,135))}
 g.restore();yield};
/* lines and shapes */
const ln=(g,P,c,w=1,cap='butt')=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap;g.lineJoin='miter';g.stroke()};
const pg=(g,P,f,k,w=1)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();if(k){g.strokeStyle=k;g.lineWidth=w;g.lineJoin='miter';g.miterLimit=4;g.stroke()}if(f){g.fillStyle=f;g.fill()}};
const st=(p,u,v)=>{if(p.q)return full(st(p.q,u,v));const o=[p[0]];for(let i=1;i<p.length;i++){const[a,b]=p[i-1],[c,d]=p[i],n=round(min(abs(c-a),abs(d-b))/u);if(n<1){o.push([c,d]);continue}for(let k=0;k<n;k++){const X=a+(c-a)*(k+1)/n,Y=b+(d-b)*(k+1)/n;o.push(v?[a+(c-a)*k/n,Y]:[X,b+(d-b)*k/n],[X,Y])}}return o};
const full=q=>{const o=[...q],r=q.slice(0,-1).reverse();r.forEach(([x,y])=>o.push([-x,y]));q.slice(1).forEach(([x,y])=>o.push([-x,-y]));r.slice(0,-1).forEach(([x,y])=>o.push([x,-y]));o.q=q;return o}; // quarter from (W,0) round to (0,-H)
const half=q=>[...q,...q.slice(0,-1).reverse().map(([x,y])=>[x,-y])];                      // upper edge, mirrored below
const mv=(P,x,y,sx=1,sy=1)=>P.map(([a,b])=>[x+a*sx,y+b*sy]);
const inn=(g,P,f,fn)=>{g.save();trace(g,P);if(f){g.fillStyle=f;g.fill()}g.clip();fn&&fn(g);g.restore()};
const rim=(g,P,l)=>bands(g,P,l);
const at=(g,x,y,a,fn,sx=1,sy=1)=>{g.save();g.translate(x,y);if(a)g.rotate(a);if(sx!=1||sy!=1)g.scale(sx,sy);fn(g);g.restore()};
const tile=(g,c,A,B,x0,x1,y0,y1,ox=0,oy=0)=>{for(let j=ceil((y0-oy)/B-.5);j*B+oy<y1+B/2;j++)for(let i=ceil((x0-ox)/A-.5);i*A+ox<x1+A/2;i++)c.lay(g,i*A+ox,j*B+oy)};
const wrap=(A,B,fn)=>cell(A,B,g=>{for(const i of[-1,0,1])for(const j of[-1,0,1]){g.save();g.translate(i*A,j*B);fn(g);g.restore()}});
/* small figures knotted from a chart. mode 4: a quarter, 2: the left half, 0: whole */
const PX={};const def=(n,m,...r)=>{if(m)r=r.map(s=>s+[...s].slice(0,-1).reverse().join(''));if(m==4)r=[...r,...r.slice(0,-1).reverse()];PX[n]=r};
def('fl',4,'..1.','.11.','11.2','..23');def('st',4,'....1','.1.11','..112','.1122','11123');def('dm',4,'...1','..12','.123','1233');def('dd',4,'..1','.12','123');def('qr',4,'.11','122','123');
def('sn',4,'..1.1','.1..1','1.1.1','...12','11123');def('ro',4,'..11','.122','1223','1232');def('cr',4,'..1','..1','112');def('oc',4,'..111','.1122','11223','12233','12332');def('hx',4,'...11','.1122','11223','12233');
def('s',0,'1111..1','1..1..1','1..1..1','1..1..1','1..1111');def('hg',4,'1111','.122','..12','...1');
def('comb',2,'1.1.','1.1.','1111','...1','...1');def('bell',2,'1.1','111','.11','..2','.s.');def('tw',2,'..1','1.1','111','.11','s.s','.ss');
def('goat',0,'.........1.1','..........11','1........111','.1.......11.','.111111111..','..11221111..','..11111111..','..1.1..1.1..','..1.1..1.1..','..1.1..1.1..');
def('bird',0,'........11.','.......1113','1.......1..','11.....11..','.1111111...','..11221....','...111.....','...3.3.....','..33.33....');
def('camel',0,'...........11.','...........111','....11.....1..','...1111...11..','1.1111111.1...','.12222222211..','.11111111.....','.1.1..1.1.....','.1.1..1.1.....','.1.1..1.1.....');
def('pal',2,'.....1','.1..12','11.122','111223','.11233','1.1233','111223','.11122','s..s11','.ss.s1','...sss');
def('lily',2,'1....1','11..12','.1.112','.11122','..1123','...112','s...s1','ss.s.s','.sss.s','...sss');
def('tree',2,'.....1','...1.2','..11.s','.1...s','11.1.s','.sss.s','...sss','.1...s','11.1.s','.sss.s','...sss','.....s');
def('roo',0,'..............3.3.3.','..............33333.','.3...........1111...','33..3........1151222','.33.33.......111133.','3.33.33......111.33.','33.33.33....1111....','.33.33.33...1111....','3.33.33.33111111....','33.33.33.1111111....','.33.33.111111111....','..33.1111444441111..','...11111455554111...','....111114444411....','.....11111111111....','......111111111.....','........11111.......','.........2.2........','.........2.2........','........22.22.......');
def('cow',0,'...........1.1..','...........111..','1.........11113.','1..11111111111..','.1111222221111..','..111111111.....','..111111111.....','..1.1...1.1.....','..1.1...1.1.....','.11.1..11.1.....');
const bank=new Map();
const px=(g,n,x,y,u,q,sx=1,sy=1,a=0)=>{const key=[K,n,u,...Object.entries(q)].join();let s=bank.get(key);if(!s){const r=PX[n],W=r[0].length,H=r.length;s=cell(W*u+3,H*u+3,b=>{b.translate(-W*u/2,-H*u/2);const each=(e,f)=>r.forEach((t,j)=>{for(let i=0;i<W;i++){const c=t[i];if(c!='.'){b.fillStyle=f||q[c]||q[1];b.fillRect(i*u-e,j*u-e,u+2*e,u+2*e)}}});if(q.k)each(.8,q.k);each(.06)});if(bank.size>900)bank.clear();bank.set(key,s)}
 if(a){g.save();g.translate(x,y);g.rotate(a);s.lay(g,0,0,sx,sy);g.restore()}else s.lay(g,x,y,sx,sy)};
const C=(k,a,b,c,s,z)=>({k,1:a,2:b,3:c||a,s:s||b,...(z||{})});
/* a latch hook that stands on 0,0 and turns its head along +x */
const hook=(g,x,y,a,l,c,k,w=2.2,m=1)=>at(g,x,y,a,g=>{const P=[[0,0],[0,-l],[l*.72*m,-l],[l*.72*m,-l*.52]];if(k)ln(g,P,k,w+1.4,'square');ln(g,P,c,w,'square')});
/* a sawn leaf on its own midrib */
const saw=(g,x,y,l,a,wd,c,c2,k,n=5)=>at(g,x,y,a,g=>{const S=s=>{const P=[[0,0]];for(let i=0;i<n;i++){const t=(i+.9)/n,z=wd*sin(PI*min(1,t*.86+.12));P.push([l*(i+.75)/n,s*z],[l*(i+.8)/n,s*z*.52])}P.push([l,0]);return P};pg(g,[...S(-1),...S(1).reverse()],null,k,1.8);pg(g,S(-1),c);pg(g,S(1),c2);ln(g,[[0,0],[l*.9,0]],k,.7)});
/* angular city or village flowers */
const wheel=(g,x,y,r,n,c1,c2,c3,k)=>{for(let i=0;i<n;i++)at(g,x,y,i*TAU/n,g=>pg(g,[[r*.2,0],[r*.62,-r*1.15/n],[r*.95,-r*.9/n],[r,0],[r*.95,r*.9/n],[r*.62,r*1.15/n]],i%2?c2:c1,k,1.5));dot(g,x,y,r*.34,k);dot(g,x,y,r*.27,c3);dot(g,x,y,r*.1,k)};
const octo=(r,q=.42)=>[[r,-r*q],[r*q,-r],[-r*q,-r],[-r,-r*q],[-r,r*q],[-r*q,r],[r*q,r],[r,r*q]];
/* a broad angular palmette, sits on 0,0 and opens along -y */
const fan=(g,x,y,r,a,c1,c2,c3,k,s)=>at(g,x,y,a,g=>{if(s)for(const z of[-1,1]){saw(g,0,r*.55,r*.95,z>0?-.25:PI+.25,r*.17,s,T(s,-.06),k,3)}
 const O=st([[0,r*.72],[r*.42,r*.5],[r*.88,r*.12],[r*.72,-r*.02],[r*.95,-r*.34],[r*.6,-r*.4],[r*.62,-r*.78],[r*.26,-r*.68],[0,-r*1.08]],r*.1);const M=[...O,...O.slice(1,-1).reverse().map(([a,b])=>[-a,b])];pg(g,M,T(c1,-.05),k,2);trace(g,mv(M,0,0,.86,.86));g.fillStyle=c1;g.fill();
 const z=mv(M,0,r*.05,.56,.58);pg(g,z,c2,k,1);pg(g,mv(M,0,r*.09,.3,.32),c3,k,.8);dot(g,0,r*.1,r*.08,k);for(const z of[-1,1])ln(g,[[z*r*.5,-r*.1],[z*r*.78,-r*.28]],k,.7)});
/* the herati repeat, straight-lined: rosette in a lozenge, palmettes on its points, four sawn leaves outside. q: stem,ros1,ros2,pal1,pal2,leaf1,leaf2,small,k */
const herati=(A,B,q)=>wrap(A,B,g=>{const m=min(A,B),a=A*.3,b=B*.3;ln(g,[[a,0],[0,-b],[-a,0],[0,b],[a,0],[0,-b]],q.k,m*.045+1.2);ln(g,[[a,0],[0,-b],[-a,0],[0,b],[a,0],[0,-b]],q.st,m*.045);
 for(const s of[-1,1])for(const t of[-1,1]){ln(g,[[s*a*.5,t*b*.5],[s*A*.5,t*B*.5]],q.st,m*.022);const an=atan2(t*B*.5,s*A*.5)+PI/2;at(g,s*A*.29,t*B*.29,an,g=>{for(const z of[1]){const l=m*.2;saw(g,-l,-m*.02,l*2,0,m*.075,s*t>0?q.l1:q.l2,T(s*t>0?q.l1:q.l2,-.07),q.k,m>70?7:4)}})}
 wheel(g,0,0,m*.15,8,q.r1,q.r1,q.r2,q.k);wheel(g,A/2,B/2,m*.125,8,q.r2,q.r2,q.r1,q.k);
 const f=(x,y,an)=>fan(g,x,y,m*.105,an,q.p1,q.p2,q.r2,q.k);f(a,0,PI/2);f(-a,0,-PI/2);f(0,-b,0);f(0,b,PI);
 px(g,'dd',A/2,0,m*.024,C(q.k,q.sm,q.r1));px(g,'dd',0,B/2,m*.024,C(q.k,q.sm,q.r1));for(const s of[-1,1])for(const t of[-1,1]){dot(g,s*A*.42,t*B*.2,m*.02,q.sm);dot(g,s*A*.2,t*B*.42,m*.02,q.sm);dot(g,s*a*.45,t*b*.2,m*.016,q.sm)}});
/* ---------------- borders: a list of bands from the edge inwards: [width, ground, period, draw(g,period,width)] */
const strip=function*(g,x0,x1,l){let y=0;for(const[w,f,P,fn]of l){g.fillStyle=f;g.fillRect(x0-2,y-.2,x1-x0+4,w+.4);if(fn){const c=cell(P,w,g=>{for(const i of[-1,0,1]){g.save();g.translate(i*P,0);fn(g,P,w);g.restore()}});for(let i=ceil(x0/P-.5);i*P<x1+P/2;i++)c.lay(g,i*P,y+w/2);yield}y+=w}};
const wid=l=>l.reduce((a,b)=>a+b[0],0);
const edges=function*(g,x0,x1,y0,y1,l){g.save();g.translate(0,y0);yield*strip(g,x0,x1,l);g.restore();g.save();g.translate(0,y1);g.scale(1,-1);yield*strip(g,x0,x1,l);g.restore();yield};
/* the end of a rug: the same bands turned across at x=X, field on the side of the centre */
const li=(w,c)=>[w,c];
const teeth=(w,a,b,P=7,k)=>[w,a,P,(g,P,w)=>pg(g,[[-P/2,w/2],[0,-w/2],[P/2,w/2]],b,k,.8)];
const barber=(w,cs,P=6)=>[w,cs[0],P*cs.length,(g,L,w)=>cs.forEach((c,i)=>{const x=-L/2+i*P;pg(g,[[x,-w/2-.5],[x+P+.3,-w/2-.5],[x+P+.3+w,w/2+.5],[x+w,w/2+.5]],c)})];
const pearl=(w,f,c,P=4)=>[w,f,P,(g,P,w)=>dot(g,0,0,w*.3,c)];
const seeds=(w,f,cs,k,P=9,n='dd')=>[w,f,P*cs.length,(g,L,w)=>cs.forEach((c,i)=>px(g,n,-L/2+(i+.5)*P,0,(w-2)/PX[n].length,C(k,c,cs[(i+1)%cs.length])))];
const dogs=(w,a,b,P=14)=>[w,a,P,(g,P,w)=>{const u=w/6;pg(g,[[-P/2,w/2],[-P/2+u*3,-w/2+u],[-P/2+u*7,-w/2+u],[-P/2+u*7,-w/2+u*3],[-P/2+u*5.6,-w/2+u*3],[-P/2+u*5.6,-w/2+u*2.2],[-P/2+u*4.2,-w/2+u*2.2],[P/2,w/2]],b)}];
const vine=(w,f,s,cs,k,P=26)=>[w,f,P*2,(g,L,w)=>{const a=w*.26;ln(g,[[-L/2,a],[-L/4-3,a],[-L/4+3,-a],[L/4-3,-a],[L/4+3,a],[L/2,a]],k,2);ln(g,[[-L/2,a],[-L/4-3,a],[-L/4+3,-a],[L/4-3,-a],[L/4+3,a],[L/2,a]],s,1.1);px(g,'fl',0,a*.55,(w-3)/9.5,C(k,cs[0],cs[1],cs[2]||cs[1]));px(g,'fl',L/2,-a*.55,(w-3)/9.5,C(k,cs[1],cs[0],cs[2]||cs[0]));for(const z of[-1,1]){px(g,'dd',z*L*.17,a*.3,(w-3)/12,C(k,s,cs[0]));px(g,'dd',z*L*.33,-a*.3,(w-3)/12,C(k,s,cs[1]))}}];
const slant=(w,f,cs,k,P=16)=>[w,f,P*cs.length,(g,L,w)=>cs.forEach((c,i)=>{const x=-L/2+(i+.5)*P;saw(g,x-w*.36,w*.36,w*1.02,-PI/4,w*.17,c,T(c,-.08),k,4);px(g,'dd',x+P*.36,w*.26,w*.045,C(k,cs[(i+1)%cs.length],f));px(g,'dd',x-P*.3,-w*.28,w*.045,C(k,cs[(i+2)%cs.length],f))})];
/* slanting stepped bars and round rosettes */
const barros=(w,f,cs,k,P=34)=>[w,f,P*cs.length,(g,L,w)=>cs.forEach((c,i)=>{const x=-L/2+(i+.5)*P,u=w/9;for(let z=-1;z<=1;z++)for(let j=0;j<3;j++){}const B=[];for(let j=0;j<5;j++)B.push([x-P*.28-u*2.2+j*u*1.1,w*.36-j*w*.15]);B.forEach(([X,Y])=>{g.fillStyle=k;g.fillRect(X-1,Y-w*.15-1,u*2.6+2,w*.15+2)});B.forEach(([X,Y])=>{g.fillStyle=c;g.fillRect(X,Y-w*.15,u*2.6,w*.15+.3);g.fillStyle=f;g.fillRect(X+u*1.1,Y-w*.1,u*.5,w*.05)});wheel(g,x+P*.24,0,w*.33,8,cs[(i+1)%cs.length],T(cs[(i+1)%cs.length],.05),f,k);px(g,'dd',x-P*.04,w*.32,w*.036,C(k,cs[(i+2)%cs.length],f));px(g,'dd',x+P*.02-P*.5,-w*.32,w*.036,C(k,cs[(i+2)%cs.length],f))})];
/* the turtle border: palmettes up and down between forked leaves */
const turtle=(w,f,q,P=w*2.1)=>[w,f,P*2,(g,L,w)=>{for(const[x,s,c1,c2]of[[0,1,q.a,q.b],[-L/2,-1,q.b,q.a]]){at(g,x,0,s>0?0:PI,g=>{for(const z of[-1,1]){ln(g,[[0,w*.3],[z*w*.4,w*.36],[z*w*.62,w*.1],[z*w*1.05,-w*.1]],q.k,2.4);ln(g,[[0,w*.3],[z*w*.4,w*.36],[z*w*.62,w*.1],[z*w*1.05,-w*.1]],q.s,1.3);saw(g,z*w*.46,w*.2,w*.5,z>0?-1.05:PI+1.05,w*.09,q.s,T(q.s,-.07),q.k,3);saw(g,z*w*.6,w*.16,w*.36,z>0?.2:PI-.2,w*.08,q.c,T(q.c,-.07),q.k,3)}fan(g,0,0,w*.36,0,c1,c2,q.i,q.k)})}for(const x of[-L/4,L/4])px(g,'fl',x,0,w*.038,C(q.k,q.i,q.a,q.b))}];
/* round flowers with leaves, set apart */
const flowers=(w,f,cs,s,k,P=w*1.25,n=8)=>[w,f,P*cs.length,(g,L,w)=>cs.forEach((c,i)=>{const x=-L/2+(i+.5)*P;ln(g,[[x-P/2,(i%2?-1:1)*w*.22],[x,0],[x+P/2,(i%2?1:-1)*w*.22*(cs.length%2&&i==cs.length-1?-1:1)]],k,2);ln(g,[[x-P/2,(i%2?-1:1)*w*.22],[x,0],[x+P/2,(i%2?1:-1)*w*.22*(cs.length%2&&i==cs.length-1?-1:1)]],s,1.1);for(const z of[-1,1]){saw(g,x+z*w*.24,0,w*.4,z>0?-.75:PI+.75,w*.08,s,T(s,-.07),k,3);saw(g,x+z*w*.24,0,w*.36,z>0?.8:PI-.8,w*.075,T(s,.06),s,k,3)}wheel(g,x,0,w*.3,n,c,T(c,-.04),cs[(i+1)%cs.length],k)})];
/* tiny scattered things, in mirrored pairs */
const strew=(g,l)=>l.forEach(([n,x,y,u,q,a])=>{for(const sx of x?[1,-1]:[1])for(const sy of y?[1,-1]:[1])px(g,n,x*sx,y*sy,u,q,sx,1,0)});
const flip=(x1,fn)=>{fn(1);fn(-1)};

/* ================= Sarab ================= */
designs['sarab']={fa:'سراب',en:'Sarab',from:'Sarab',type:'sarab',like:['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/sarab-rugs/','https://www.jozan.net/auction-prices/persian-rugs/sarab/','https://www.jozan.net/oriental-rugs-textiles/persian-rugs/sarab-rugs/','https://www.jozan.net/oriental-rugs-textiles/persian-rugs/sarab-rugs/'],tone:['brown','camel','camel','straw'],
dyes:[{k:'#2A1A12',f:'#5A3A1C',g:'#A87F4C',t:'#B58D5A',u:'#9A7241',d:'#4A2C1C',a:'#A83A2B',b:'#2C4A72',c:'#CE8059',s:'#5C6B52',t2:'#7D8794',i:'#ECE6D6'},
{k:'#151525',f:'#5C3C20',g:'#D9C39A',t:'#E2CFAA',u:'#CDB588',d:'#1E2233',a:'#C4553F',b:'#6E8FB0',c:'#D59A86',s:'#7A5A78',t2:'#8A7A4A',i:'#EFE4C8'},
{k:'#2B1A14',f:'#6A4620',g:'#C9A468',t:'#D3B07A',u:'#BD9759',d:'#5A3826',a:'#8E2A24',b:'#7FA6B8',c:'#3A5A7C',s:'#6E7A5A',t2:'#8A6A4A',i:'#EAE1CB'},
{k:'#1E1614',f:'#66461A',g:'#D3B06E',t:'#DBBB7E',u:'#C8A35F',d:'#3E241C',a:'#A5262E',b:'#2E6F98',c:'#D98060',s:'#2F6F78',t2:'#6E3A5C',i:'#EFE3C6'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,0,[
 /* ivory hexagons with turtles */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.5);g.fillStyle=T(p.g,.07);g.fillRect(302,-135,26,270);
  const hexa=(col,q)=>cell(214,150,g=>{const O=[[92,0],[58,-62],[0,-62]],F=full(O);rim(g,mv(F,0,0,1.09,1.12),[[2.6,p.k],[1.4,p.a]]);pg(g,F,p.i,p.k,3);
   inn(g,F,0,g=>{for(const a of[-1,1])for(const b of[-1,1]){pg(g,st([[a*92,0],[a*58,b*62],[a*36,b*62],[a*58,b*34],[a*70,b*22],[a*84,0]],4),a*b>0?p.b:p.a,p.k,1.6);px(g,'dd',a*60,b*48,2,C(0,p.i,p.c))}});
   for(const s of[-1,1]){for(const b of[-1,1]){const P=st([[s*30,0],[s*38,b*8],[s*44,b*26],[s*60,b*20],[s*70,b*6],[s*62,b*10],[s*54,b*12],[s*50,b*4],[s*46,0]],2.2);pg(g,P,T(p.b,-.06),p.k,1.5)}px(g,'dm',s*64,0,1.8,C(p.k,p.a,p.i,p.b));for(const b of[-1,1]){pg(g,st([[s*12,b*30],[s*22,b*44],[s*32,b*44],[s*24,b*28]],3),col,p.k,1.5);px(g,'fl',s*3+s*3,b*48,1.7,C(p.k,q,p.i,col))}}
   const T1=st(full([[34,0],[34,-14],[20,-30],[0,-30]]),4);pg(g,T1,col,p.k,2.4);pg(g,mv(T1,0,0,.74,.74),T(col,.1),p.k,1);pg(g,mv(T1,0,0,.5,.5),p.i,p.k,1);px(g,'st',0,0,2.6,C(p.k,q,p.i,col))});
  const H=[hexa(p.a,p.b),hexa(p.b,p.a),hexa(p.t2,p.a)];yield;
  const cross=cell(70,110,g=>{const P=st(full([[13,0],[13,-20],[25,-20],[25,-34],[13,-34],[13,-50],[0,-50]]),4);pg(g,P,p.d,p.i,2.4);px(g,'st',0,0,2.2,C(p.k,p.a,p.i,p.c));for(const s of[-1,1])px(g,'dm',0,s*32,1.9,C(p.k,p.c,p.i,p.b))});
  for(let i=ceil(x0/236)-1;i*236<x1+120;i++){H[(i%3+3)%3].lay(g,i*236,0);cross.lay(g,i*236+118,0);
   for(const s of[-1,1])for(const b of[-1,1]){const X=i*236+118;px(g,'comb',X+s*46,b*66,2.1,C(p.k,p.b),1,b);px(g,'hx',X+s*26,b*80,1.9,C(p.k,p.c,p.i,p.a));px(g,'goat',X+s*60,b*84,1.35,C(p.k,b>0?p.a:p.b,p.i),s,1);px(g,'qr',X,b*66,2,C(p.k,p.i,p.a,p.b));px(g,'qr',X+s*90,b*82,1.7,C(p.k,p.a,p.i,p.b));px(g,'dd',X+s*45,b*46,1.7,C(p.k,p.i,p.a))}}yield;
  yield*edges(g,x0,x1,-135,135,[[13,p.g,46,(g)=>px(g,'dd',0,0,1.7,C(p.k,p.a,p.i,p.b))],li(1.2,p.k),li(1,p.i),dogs(8,p.a,p.k,14),pearl(3,p.k,p.i,3.6),slant(16,p.i,[p.a,p.b,p.c,p.s],p.k,17),li(1.6,p.k)])},
 /* sand hexagon, navy lozenge, anchors */
 function*(x0,x1){const hc=herati(46,46,{k:p.k,st:p.s,r1:p.a,r2:p.c,p1:p.a,p2:p.i,l1:p.b,l2:p.c,sm:p.i});yield;g.fillStyle=p.d;g.fillRect(x0,-135,x1-x0,270);tile(g,hc,46,46,x0,x1,-90,90);yield;
  const Hx=[];const q=[[418,0],[322,-82]];for(let x=322;x>0;x-=24)q.push([x,-82],[x-4,-76],[x-10,-76],[x-14,-82]);q.push([0,-82]);const S=full([q[0],...st([[418,0],[322,-82]],5).slice(1),...q.slice(2)]);
  trace(g,S);bands(g,S,[[13,p.k],[11,p.c],[7,p.k],[5,p.a],[2,p.k]]);
  const lt=cell(22,22,g=>{const c=T(p.g,-.06),e=T(p.g,-.09);for(const i of[-1,0,1])for(const j of[-1,0,1]){const x=i*22,y=j*22;ln(g,[[x-11,y],[x,y-11],[x+11,y],[x,y+11],[x-11,y]],c,1.4);px(g,'dd',x,y,1.6,{1:e,2:p.t})}for(const a of[-1,1])for(const b of[-1,1])ln(g,[[a*6,b*5],[a*6,b*8],[a*3,b*8]],e,1)});
  inn(g,S,p.g,g=>{under(g,x0,-90,x1-x0,180,p,2,.6);tile(g,lt,22,22,max(x0,-420),min(x1,420),-90,90)});yield;
  const L=st(full([[262,0],[0,-80]]),6.2);inn(g,L,p.d,g=>tile(g,hc,46,46,-270,270,-84,84));rim(g,L,[[13,p.k],[11,p.s],[7.5,p.k],[6,p.a],[2.6,p.k],[1.2,p.i]]);yield;
  flip(0,s=>at(g,0,0,0,g=>{ln(g,[[264,0],[330,0]],p.k,5);ln(g,[[264,0],[330,0]],p.a,2.6);pg(g,mv(octo(9),288,0),p.i,p.k,2);dot(g,288,0,4,p.a);dot(g,288,0,1.6,p.k);
   for(const b of[-1,1]){const A=st([[316,0],[326,b*10],[326,b*30],[314,b*42],[298,b*42],[298,b*28],[307,b*28],[307,b*33],[313,b*33],[317,b*27],[317,b*12],[308,b*4],[308,0]],2.4);pg(g,A,p.a,p.k,2.4);ln(g,st([[321,b*6],[321,b*30],[312,b*37],[302,b*37]],2.4),p.i,1.1);for(let i=0;i<3;i++)hook(g,327,b*(12+i*8),PI/2,7,p.d,0,1.8,b)}
   const D=st([[318,0],[340,-15],[366,0],[340,15],[318,0]],3);pg(g,D,p.d,p.k,3);pg(g,mv(D,341*.25,0,.75,.75),p.c,p.k,1);px(g,'dm',341,0,2,C(p.k,p.a,p.i,p.b))},s));yield;
  yield*edges(g,x0,x1,-135,135,[li(21,T(p.g,-.16)),li(1.4,p.k),[8,p.d,18,(g,P,w)=>px(g,'tw',0,0,1,C(0,p.b,p.c,p.a,p.b))],li(1,p.k),[15,p.i,64,(g,P,w)=>{for(const s of[1,-1]){ln(g,[[-32,s*5.5],[-16,s*5.5],[-4,-s*5.5],[4,-s*5.5],[16,s*5.5],[32,s*5.5]].map(([x,y])=>[x,y]),p.k,2.6);ln(g,[[-32,s*5.5],[-16,s*5.5],[-4,-s*5.5],[4,-s*5.5],[16,s*5.5],[32,s*5.5]],s>0?p.a:p.b,1.5)}px(g,'hx',-32,0,1.3,C(p.k,p.a,p.i,p.d));px(g,'hx',32,0,1.3,C(p.k,p.a,p.i,p.d));px(g,'hx',0,0,1.3,C(p.k,p.b,p.i,p.a));}],li(1,p.k),seeds(7,p.a,[p.i,p.c],p.k,10),li(1.4,p.k)])},
 /* a chain of seven lozenges in a camel frame */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);for(const[x,l,d]of[[-70,50,-.04],[150,34,-.05],[205,12,-.03],[330,60,-.045],[470,26,.03],[620,70,-.04]]){g.fillStyle=T(p.g,d);g.fillRect(x,-135,l,270)}under(g,x0,-135,x1-x0,270,p,3,.6);yield;
  const R=rng(4),fc=[C(p.k,p.d,p.i,p.a),C(p.k,p.a,p.i,p.k),C(p.k,p.c,p.i,p.a),C(p.k,p.i,p.a,p.c)];let n=0;for(let x=ceil(x0/22)*22;x<x1;x+=22)for(const b of[-1,1])for(let j=0;j<3;j++){const y=b*(80-j*20+((x/22)&1?5:-3));px(g,'st',x+(j&1?9:0),y,1.35,fc[(n++*7+j)%4])}
  const loz=k=>cell(160,170,g=>{const P=st(full([[74,0],[0,-74]]),5.3);pg(g,mv(P,0,0,1.02,1.02),k%2?T(p.g,-.05):T(p.t,.02),p.k,5);rim(g,P,[[8,p.k],[6.4,p.a],[3.2,p.g],[1.4,p.a]]);const I=st(full([[60,0],[0,-60]]),5.3);rim(g,I,[[3,p.k],[1.8,p.a]]);
   const B=p.b,w=3.6,d=(P)=>{ln(g,P,p.k,w+1.8,'square');ln(g,P,B,w,'square')};
   if(k==0){d([[-42,0],[42,0]]);for(const x of[-30,-18,-6,6,18,30])for(const b of[-1,1]){const l=(44-abs(x))*.72;d([[x,0],[x,b*l]]);d([[x,b*l],[x+(x<0?1:-1)*5,b*l]])}ln(g,[[-42,0],[42,0]],B,w)}
   else if(k==1){for(const a of[-1,1])for(const b of[-1,1]){d([[a*3,b*3],[a*3,b*36],[a*13,b*36],[a*13,b*28]]);d([[a*3,b*20],[a*13,b*20],[a*13,b*12],[a*26,b*12],[a*26,b*22],[a*20,b*22]]);d([[a*26,b*12],[a*38,b*12],[a*38,b*5]])}px(g,'st',0,0,2,C(p.k,p.a,p.i,p.c))}
   else for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(abs(i)+abs(j)<3)px(g,'st',i*18,j*18,1.5,fc[(abs(i)*2+abs(j))%4])});
  const Z=[loz(1),loz(0),loz(2)];yield;for(let i=ceil(x0/150)-1;i*150<x1+80;i++){Z[[1,0,1,2,0][abs(i)%5]].lay(g,i*150,0)}
  for(let i=ceil(x0/150)-1;i*150<x1+80;i++)px(g,'dm',i*150+75,0,2,C(p.k,p.c,p.i,p.a));yield;
  yield*edges(g,x0,x1,-135,135,[[23,T(p.g,.015),64,(g,P,w)=>{}],li(1.2,p.k),li(2.6,p.a),li(1,p.k),[13,p.k,24,(g,P,w)=>{const D=st([[-11,0],[0,-5.6],[11,0],[0,5.6],[-11,0]],1.6);pg(g,D,p.s,0);pg(g,mv(D,0,0,.5,.5),p.i);dot(g,-12,-4,1,p.b);dot(g,-12,4,1,p.b);dot(g,12,-4,1,p.b);dot(g,12,4,1,p.b)}],li(1,p.k),li(2.6,p.a),li(1.2,p.k)])},
 /* three hooked lozenges on plain straw */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);for(const[x,l,d]of[[40,90,.02],[180,40,-.025],[300,24,.03],[390,80,-.02],[560,50,.025]]){g.fillStyle=T(p.g,d);g.fillRect(x,-135,l,270)}under(g,x0,-135,x1-x0,270,{t:T(p.g,.03),u:T(p.g,-.035)},3,.9);yield;
  const loz=(f,hk,inn1,inn2)=>cell(236,190,g=>{const q=[[92,0],[0,-70]],P=st(full(q),5);for(const a of[-1,1])for(const b of[-1,1])for(let i=0;i<=8;i++){const t=(i+.5)/9,x=a*92*(1-t),y=b*70*t;at(g,x,y,0,g=>{const P=[[0,0],[a*9,b*9]];ln(g,[[0,0],[a*8,b*8]],p.s,2.6);ln(g,[[a*8,b*8],[a*14,b*8]],p.s,2.4,'square');ln(g,[[a*8,b*8],[a*8,b*13]],p.s,2.4,'square')})}
   pg(g,P,f,p.k,7);rim(g,P,[[5,p.a],[1.6,p.k]]);
   for(const a of[-1,1])for(const b of[-1,1])for(let i=0;i<=6;i++){const t=(i+.5)/7,x=a*58*(1-t),y=b*44*t;ln(g,[[x,y],[x+a*7,y+b*7],[x+a*12,y+b*7]],hk,2.2,'square');ln(g,[[x+a*7,y+b*7],[x+a*7,y+b*11]],hk,2.2,'square')}
   const I=st(full([[58,0],[0,-44]]),4.4);pg(g,I,inn1,p.k,2.4);pg(g,mv(I,0,0,.66,.66),inn2,p.k,1.6);const Q=mv(I,0,0,.36,.36);pg(g,Q,p.i,p.k,1.4);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){g.fillStyle=(i+j)&1?p.b:p.a;g.fillRect(i*5-2.5,j*5-2.5,5,5)}});
  const Z=[loz(p.s,p.i,p.i,p.c),loz(p.a,p.c,p.c,p.b),loz(p.d,p.t2,p.c,p.i)];yield;
  const N=250;for(let i=-2;i<=2;i++){if(i<2){const X=i*N+N/2;if(X>x0-40&&X<x1+40){ln(g,[[X-32,0],[X+32,0]],p.k,7);ln(g,[[X-32,0],[X+32,0]],p.a,4);ln(g,[[X-32,0],[X+32,0]],p.i,1);for(const a of[-1,1])for(const b of[-1,1]){const P=[[X+a*12,0],[X+a*12,b*22],[X+a*28,b*22],[X+a*28,b*11],[X+a*20,b*11]];ln(g,P,p.k,6,'square');ln(g,P,a>0?p.b:p.a,3.4,'square')}}}}
  Z[0].lay(g,0,0);for(const s of[-1,1]){Z[1].lay(g,s*N,0);Z[2].lay(g,s*2*N,0)}
  for(const s of[-1,1])at(g,s*(2*N+96),0,0,g=>{for(const b of[-1,1])for(let i=0;i<8;i++)ln(g,[[i*5,b*(3+i*i*.7)],[i*5,b*(13+i*i*.7)]],[p.a,p.i,p.b,p.k][i%4],5.2)},s,1);yield;
  yield*edges(g,x0,x1,-135,135,[li(3,p.k),[8,T(p.a,-.07),14,(g)=>px(g,'cr',0,0,1.1,{1:p.g,2:p.k})],li(1.2,p.k),[24,p.i,112,(g,P,w)=>{const cs=[p.a,p.b,p.c,p.s];for(let i=0;i<4;i++){const x=-56+i*28;pg(g,st([[x-2,12],[x+14,-12],[x+30,12]],3),cs[i],p.k,1.6);const c2=cs[(i+2)%4];for(let a=0;a<4;a++)for(let b=0;b<4-a;b++){for(const s of a?[-1,1]:[1]){g.fillStyle=(a+b)&1?p.i:c2;g.fillRect(x+14+s*a*3-1.5,9-b*4-1,3,4)}}saw(g,x+28,-11,13,PI/2,3.6,cs[(i+1)%4],p.k,p.k,3)}}],li(1.2,p.k),slant(10,p.b,[p.a],p.k,11),li(1.2,p.k),barber(2.6,[p.b,p.a],4)])}
][o.v])}};

/* ================= Qaradagh ================= */
designs['qaradagh']={fa:'قره‌داغ',en:'Qaradagh',from:'Arasbaran',type:'qaradagh',like:['https://peterpap.com/product/karadagh-runner-5/','https://www.steelmanrugs.com/runners/antique-persian-karadagh-runner-139295','https://peterpap.com/product/karadagh-rug/',null],tone:['navy','navy','yellow','red'],
dyes:[{k:'#0E1226',f:'#1E2C52',g:'#223460',t:'#2C4274',u:'#1A2950',d:'#7A2A25',a:'#B23A2E',b:'#D9A43A',c:'#8FB6C8',s:'#5E8571',t2:'#7A4A34',i:'#ECE3CE'},
{k:'#0D1322',f:'#1C2742',g:'#1C2742',t:'#2C3A58',u:'#151E36',d:'#6E2630',a:'#C5453C',b:'#5E8571',c:'#7FA8C8',s:'#C9B183',t2:'#8A9A7C',i:'#E9E0CB'},
{k:'#1A1418',f:'#4A2A14',g:'#D09A28',t:'#DAA840',u:'#C08A1C',d:'#1D2250',a:'#C04A35',b:'#3F7FBF',c:'#7E9A6A',s:'#6E7A3A',t2:'#4A2E20',i:'#EDE4CF'},
{k:'#1A1016',f:'#6E1E18',g:'#C04A35',t:'#CB5842',u:'#B03F2C',d:'#1D2A55',a:'#CF9A2F',b:'#1D2A55',c:'#5E93BC',s:'#5E8571',t2:'#7E9A6A',i:'#E9E0CB'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,0,[
 /* shields, crosses and a hooked lozenge on the pole */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.7);ln(g,[[x0,0],[x1,0]],p.k,7);for(let x=ceil(x0/8)*8;x<x1;x+=8)pg(g,[[x,-2.4],[x+4,-2.4],[x+8,2.4],[x+4,2.4]],(x/8)&1?p.a:p.i);
  // hooked lozenge
  const L=st(full([[96,0],[0,-72]]),6);for(const a of[-1,1])for(const b of[-1,1])for(let i=0;i<7;i++){const t=(i+.5)/7;ln(g,[[a*96*(1-t),b*72*t],[a*(96*(1-t)+10),b*(72*t+10)],[a*(96*(1-t)+17),b*(72*t+10)]],i&1?p.c:p.a,3,'square')}pg(g,L,p.a,p.k,5);pg(g,mv(L,0,0,.7,.7),p.s,p.k,3);rim(g,mv(L,0,0,.6,.6),[[1.6,p.i]]);for(let i=-5;i<=5;i++)for(let j=-5;j<=5;j++)if(abs(i)+abs(j)<6){g.fillStyle=(i+j)&1?p.k:abs(i)+abs(j)<3?p.b:p.i;g.fillRect(i*6-3,j*5-2.5,6.1,5.1)}for(const s of[-1,1])px(g,'st',s*46,0,1.5,C(p.k,p.a,p.i,p.b));
  const cross=cell(110,170,g=>{const w1=T(p.t2,.02);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,g=>{const l=i%2?46:52,a=i%2?6.5:11,P=[[6,-a*.6],[l*.55,-a*.6],[l*.62,-a],[l,-a],[l,a],[l*.62,a],[l*.55,a*.6],[6,a*.6]];pg(g,P,w1,p.i,3);pg(g,P,w1,p.k,1);saw(g,20,0,l-24,0,a*.6,i%2?p.c:p.i,i%2?p.b:p.a,p.k,4)});pg(g,octo(16),p.a,p.i,3);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){g.fillStyle=(i+j)&1?p.k:p.i;g.fillRect(i*4-2,j*4-2,4,4)}});
  const shield=cell(190,170,g=>{const O=st(full([[62,0],[62,-24],[30,-60],[0,-60]]),6);// stepped wings and brackets toward the centre
   for(const b of[-1,1]){const W=st([[-60,b*26],[-60,b*60],[-84,b*60],[-84,b*44],[-72,b*44],[-72,b*26]],5);pg(g,W,p.b,p.k,2.6);pg(g,mv([[-2,0],[2,0],[2,8],[-2,8]],-78,b*52-4),p.a);const R=[[72,b*8],[72,b*40],[60,b*52],[66,b*58],[80,b*44],[80,b*8]];pg(g,R,p.b,p.k,2.4)}
   pg(g,O,p.a,p.k,7);rim(g,O,[[5,p.i],[2.6,p.k]]);
   const B=st(full([[34,0],[34,-8],[24,-8],[24,-22],[36,-22],[36,-32],[14,-32],[14,-14],[8,-14],[8,-40],[0,-40]]),4);pg(g,B,p.k,p.b,1.6);px(g,'st',0,0,2.2,C(p.k,p.i,p.a,p.b));for(const a of[-1,1])px(g,'pal',a*48,0,1.7,C(p.k,p.i,p.a,p.b,p.c),1,1,a*PI/2);for(const b of[-1,1])px(g,'hx',0,b*49,1.6,C(p.k,p.i,p.a,p.k))});yield;
  const N=[];for(const s of[-1,1]){cross.lay(g,s*205,0);shield.lay(g,s*345,0,s,1);cross.lay(g,s*490,0);shield.lay(g,s*630,0,s,1);cross.lay(g,s*775,0);shield.lay(g,s*915,0,s,1)}yield;
  for(const X of[205,490,775])strew(g,[['sn',X-31,66,2.3,C(p.k,p.i,p.a,p.b)],['sn',X+31,66,2.3,C(p.k,p.i,p.a,p.b)],['goat',X,68,1.5,C(p.k,p.c,p.a)],['qr',X-54,46,1.8,C(p.k,p.b,p.a,p.i)],['qr',X+54,46,1.8,C(p.k,p.c,p.a,p.i)],['dd',X-60,18,1.7,C(p.k,p.b,p.a)],['dd',X+60,18,1.7,C(p.k,p.b,p.a)]]);yield;
  yield*edges(g,x0,x1,-135,135,[seeds(8,p.i,[p.a,p.g,p.s],p.k,10,'cr'),li(2,p.c),li(1,p.k),[25,p.d,120,(g,P,w)=>{[p.b,p.s,p.c,p.i].forEach((c,i)=>{const x=-45+i*30;for(const z of[-1,1]){const A=st([[x,z*0],[x+4,z*0],[x+4,z*4],[x+12,z*4],[x+7,z*11],[x-7,z*11],[x-12,z*4],[x-4,z*4],[x-4,0]],2);pg(g,A,c,p.k,1.8);px(g,'dd',x,z*7,1.1,{1:p.a,2:p.k})}px(g,'cr',x+15,0,1.4,C(p.k,p.a,p.i));dot(g,x+15,9,1.2,p.i);dot(g,x+15,-9,1.2,p.i)})}],li(1,p.k),li(2,p.c),seeds(8,p.i,[p.a,p.g,p.s],p.k,10,'cr'),li(1,p.k),teeth(4,p.g,p.a,8)])},
 /* offset squares and octagons */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);for(const[x,l,d]of[[-90,60,.05],[170,50,.06],[260,30,.09],[380,80,.05],[560,40,.08]]){g.fillStyle=T(p.g,d,.7);g.fillRect(x,-135,l,270)}
  const A=66,B=60,heart=(g,s)=>{const c=[p.c,p.i,p.b,p.i];for(let i=0;i<4;i++)at(g,0,0,i*PI/2,g=>{pg(g,[[0,0],[s,0],[0,s]],c[i],p.k,1);pg(g,[[1.5,1.5],[s*.45,1.5],[1.5,s*.45]],i&1?p.a:p.d)})};
  const sq=cell(A+14,B+14,g=>{for(const a of[-1,1])for(const b of[-1,1]){for(const z of[0,1]){const X=a*(z?16:23),Y=b*(z?23:16);ln(g,z?[[X,b*20],[X,b*28],[X-a*5,b*28]]:[[a*20,Y],[a*28,Y],[a*28,Y-b*5]],p.i,2,'square')}}pg(g,[[-22,-20],[22,-20],[22,20],[-22,20]],p.a,p.k,4);rim(g,[[-22,-20],[22,-20],[22,20],[-22,20]],[[1.2,p.i]]);for(const a of[-1,1])for(const b of[-1,1]){ln(g,[[a*18,b*3],[a*18,b*16],[a*3,b*16]],p.k,2.2);ln(g,[[a*13,b*3],[a*13,b*11.5],[a*8,b*11.5]],p.k,2)}heart(g,11)});
  const oc=cell(A+14,B+14,g=>{const O=full([[27,0],[27,-10],[12,-24],[0,-24]]);pg(g,O,p.b,p.k,5);rim(g,O,[[3.4,p.i],[.9,p.k]]);pg(g,mv(O,0,0,.7,.7),p.a,p.k,1.6);for(let i=0;i<8;i++)dot(g,cos(i*PI/4+.39)*21.5,sin(i*PI/4+.39)*19,1.3,p.i);heart(g,12)});
  const link=cell(20,20,g=>{for(let i=0;i<4;i++)at(g,0,0,i*PI/2,g=>pg(g,[[3,0],[9,-4.5],[9,4.5]],p.s,p.k,1.2));pg(g,[[-4,-4],[4,-4],[4,4],[-4,4]],p.c,p.k,1.4);dot(g,0,0,1.6,p.a)});yield;
  // sawn leaves make the great lozenges
  for(let i=ceil(x0/A)-1;i*A<x1+A;i++)for(let j=-2;j<=1;j++){const X=i*A+A/2,Y=j*B+B/2,s=(i+j)&1?1:-1;saw(g,X-11,Y-s*11,31,s*PI/4,5,((i>>1)+j)&1?p.s:p.t2,((i>>1)+j)&1?T(p.s,-.1):p.b,p.k,6)}yield;
  for(let i=ceil(x0/A)-1;i*A<x1+A;i++)for(let j=-1;j<=1;j++){(i+j)&1?sq.lay(g,i*A,j*B):oc.lay(g,i*A,j*B);link.lay(g,i*A+A/2,j*B)}
  for(let i=ceil(x0/A)-1;i*A<x1+A;i++)for(let j=-1;j<=0;j++){px(g,i&1?'s':'hg',i*A,j*B+B/2,1.15,C(0,p.i,p.a))}yield;
  yield*edges(g,x0,x1,-135,135,[[8,p.a,12,(g,P,w)=>{pg(g,[[-6,4],[-6,1],[-3,1],[-4,-2],[0,-4],[4,-2],[3,1],[6,1],[6,4]],p.c,p.k,.8)}],pearl(2.4,p.a,p.i,3.4),[21,p.k,150,(g,P,w)=>[p.a,p.c,p.b,p.d,p.s,p.i].forEach((c,i)=>{const x=-75+i*25;pg(g,[[x-10,10.5],[x+11,10.5],[x+32,-10.5],[x+11,-10.5]],c,p.k,1.6);for(let k=0;k<5;k++){const X=x+2+k*4.6,Y=8-k*4;ln(g,[[X-3,Y],[X+2,Y],[X+2,Y-2]],i>3?p.d:p.i,1.2);dot(g,X-3.4,Y-2,.8,i>3?p.a:p.k)}})],pearl(2.4,p.a,p.i,3.4),dogs(8,T(p.t2,-.25),p.s,14),li(1.2,p.k),li(1.6,p.a)])},
 /* five medallions, each on its own ground */
 function*(x0,x1){const N=196,G=[p.d,p.g,p.d,p.t2],M=[p.b,p.a,p.c,p.a];const bell=(g,x,b)=>{ln(g,[[x,b*92],[x,b*30]],p.s,1.5);for(const s of[-1,1]){ln(g,[[x,b*76],[x+s*15,b*62],[x+s*15,b*54]],p.s,1.3);ln(g,[[x,b*52],[x+s*11,b*42],[x+s*11,b*36]],p.s,1.3);px(g,'bell',x+s*15,b*50,1.8,C(p.k,p.i,p.a,0,p.s),1,1);px(g,'bell',x+s*11,b*30,1.6,C(p.k,p.i,p.a,0,p.s),1,1)}px(g,'bell',x,b*24,1.8,C(p.k,p.i,p.a,0,p.s));px(g,'fl',x,b*66,1.4,C(p.k,p.a,p.i,p.g))};
  for(let i=-6;i<=6;i++){const X=i*N;if(X<x0-N||X>x1+N)continue;const n=[0,1,2,1][abs(i)%4];g.fillStyle=G[n];g.fillRect(X-N/2-.5,-135,N+1,270);under(g,X-N/2,-135,N,270,{t:T(G[n],.05),u:T(G[n],-.05)},i+9,.8)}yield;
  for(let i=-6;i<=6;i++){const X=i*N+N/2;if(X<x0-40||X>x1+40)continue;g.fillStyle=p.t2;g.fillRect(X-19,-135,38,270);for(const s of[-1,1])at(g,X+s*19,0,PI/2,g=>{for(let y=-96;y<96;y+=8)pg(g,[[y,0],[y+4,-s*5],[y+8,0]],p.i,0)});for(let j=-2;j<=2;j++)px(g,'bell',X-9,j*36,1.8,C(p.k,p.i,p.a,0,p.s),1,1,-PI/2);for(let j=-2;j<=1;j++)px(g,'bell',X+9,j*36+18,1.8,C(p.k,p.i,p.a,0,p.s),1,1,PI/2);for(let j=-2;j<=1;j++)px(g,'dd',X-10,j*36+18,1.5,C(0,p.a,p.g));for(let j=-2;j<=2;j++)px(g,'dd',X+10,j*36,1.5,C(0,p.b,p.i))}yield;
  const med=n=>cell(180,180,g=>{const O=st([[74,0],[74,-22],[56,-40],[56,-58],[40,-58],[22,-76],[0,-76]],6),F=full(O),c=M[n];pg(g,F,c,p.k,9);rim(g,F,[[6.6,n==1?p.d:p.i],[3,p.k],[1.4,p.a]]);const I=mv(F,0,0,.72,.72);rim(g,I,[[2.6,p.k],[1.4,n==1?p.g:p.i]]);
   for(let i=0;i<4;i++)at(g,0,0,i*PI/2,g=>{px(g,'pal',61,0,1.35,C(p.k,n==1?p.i:p.a,p.g,p.d,p.i),1,1,PI/2);at(g,37,-37,0,g=>px(g,'st',0,0,1.7,C(p.k,n==1?p.g:p.a,p.i,p.k)));for(const s of[-1,1]){hook(g,26,s*8,s>0?PI/2:PI/2,12,n==1?p.d:T(c,-.16),0,2.4,s);px(g,'dd',46,s*20,1.4,C(p.k,p.i,p.a))}});
   const Q=[[24,-24],[24,24],[-24,24],[-24,-24]];pg(g,Q,p.i,p.k,3);if(n==1){px(g,'st',0,0,4,C(0,p.d,p.a,p.g))}else for(let i=0;i<4;i++)at(g,0,0,i*PI/2,g=>{pg(g,st([[2,2],[18,6],[18,18],[6,18],[2,2]],3),i&1?p.a:p.d,p.k,1.2);px(g,'dd',11,11,1.4,{1:p.i,2:p.g})});px(g,'dm',0,0,1.6,C(p.k,p.g,p.a,p.k))});
  const Z=[med(0),med(1),med(2)];yield;for(let i=-6;i<=6;i++){const X=i*N;if(X<x0-N||X>x1+N)continue;Z[[0,1,2,1][abs(i)%4]].lay(g,X,0);for(const a of[-1,1])for(const b of[-1,1]){px(g,i&1?'goat':'fl',X+a*64,b*80,i&1?1.5:1.8,C(p.k,i&1?p.d:p.i,p.a,p.g),a,1)}}yield;
  yield*edges(g,x0,x1,-135,135,[[11,p.i,48,(g,P,w)=>[p.s,p.a,p.b].forEach((c,i)=>px(g,'tw',-16+i*16,0,1.45,C(0,c,p.k,c,p.s),1,i&1?-1:1))],li(1.2,p.k),[19,T(p.a,-.04),72,(g,P,w)=>[p.b,p.i,p.g].forEach((c,i)=>{px(g,'cr',-24+i*24,0,2.4,C(p.k,c,p.k));px(g,'dd',-12+i*24,i&1?4:-4,1.2,C(0,p.k,p.g))})],li(1.2,p.k),[11,p.i,48,(g,P,w)=>[p.a,p.b,p.s].forEach((c,i)=>px(g,'tw',-16+i*16,0,1.45,C(0,c,p.k,c,p.s),1,i&1?-1:1))],li(1.4,p.k)])},
 /* a row of eight-pointed stars with latch hooks */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);for(const[x,l,d]of[[-60,40,.025],[150,46,-.03],[240,30,.03],[350,80,-.025],[520,60,.03]]){g.fillStyle=T(p.g,d);g.fillRect(x,-135,l,270)}under(g,x0,-135,x1-x0,270,p,3,.7);yield;const N=218;
  const star=(c1,c2,c3,hc)=>cell(230,196,g=>{const S=r=>{const P=[];for(let i=0;i<8;i++){const a=i*PI/4,m=a+PI/8,R=i%2?r*.98:r;P.push([R*cos(a),R*sin(a)],[r*.76*cos(m),r*.76*sin(m)])}return P};
   for(let i=0;i<8;i++)at(g,0,0,i*PI/4,g=>{for(const s of[-1,1])for(const r of[62,74])hook(g,r*1.02,s*(r==62?15:6),PI/2+s*.0,11,hc,p.k,2.2,s)});
   pg(g,S(80),c1,p.k,7);rim(g,S(80),[[4.6,p.i],[2,p.k]]);pg(g,S(62),c2,p.k,2.4);pg(g,S(46),c3,p.k,2.4);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,g=>{px(g,'dd',69,0,1.5,C(p.k,p.a,p.i));px(g,'dm',50,0,1.5,C(p.k,i&1?p.a:p.i,p.g,p.d))});pg(g,octo(24),p.i,p.k,2.4);for(let i=0;i<4;i++)at(g,0,0,i*PI/2,g=>pg(g,st([[3,0],[18,-7],[18,7],[3,0]],2.4),i&1?p.g:p.d,p.k,1.2));px(g,'dm',0,0,1.7,C(p.k,p.a,p.i,p.g))});
  const Z=[star(p.i,p.d,p.a,p.d),star(p.d,p.a,p.g,p.i),star(p.s,p.i,p.d,p.i)];yield;
  for(let i=-5;i<=5;i++){const X=i*N;if(X<x0-N||X>x1+N)continue;Z[[0,1,2,1][abs(i)%4]].lay(g,X,0);const Y=X+N/2;for(const b of[-1,1]){px(g,'tree',Y,b*52,2,C(p.k,p.i,p.a,p.a,p.d),1,1);for(const s of[-1,1]){px(g,'goat',Y+s*28,b*73,1.4,C(p.k,b>0?p.a:p.i,p.d),s,1);px(g,'s',Y+s*24,b*50,1.4,C(p.k,p.a,0),s,1);px(g,'bell',X+s*72,b*74,1.5,C(p.k,p.i,p.a,0,p.s));px(g,'dd',Y+s*22,b*22,1.5,C(p.k,p.c,p.i))}}px(g,'sn',Y,0,2.1,C(p.k,p.i,p.a,p.d))}yield;
  yield*edges(g,x0,x1,-135,135,[slant(11,p.i,[p.g,p.d,p.s,p.a],p.k,12),li(1.2,p.k),[23,T(p.g,-.11),102,(g,P,w)=>[p.i,p.a,p.c].forEach((c,i)=>{const x=-34+i*34;px(g,'st',x,0,2.1,C(p.k,c,p.d,p.g));for(const s of[-1,1])pg(g,[[x+17-s*2,-8],[x+17+s*5,0],[x+17-s*2,8]],s>0?p.d:p.s,p.k,1.2)})],li(1.2,p.k),slant(11,p.i,[p.d,p.g,p.a,p.s],p.k,12),li(1.2,p.k),barber(3.4,[p.a,p.k,p.i,p.k],4)])}
][o.v])}};
/* ---------------- more figures */
def('snk',0,'1111........','1..11.......','1...11......','2....11....2','2.....11...1','.......11..1','........1111');
def('twoh',2,'.1.1.......','.111.......','1131.......','11111......','..111......','...11......','...11......','...11111111','...11122222','...11122322','...11122222','...11111111','...11111111','...11..11..','...11..11..','...11..11..','..111.111..');
def('pea',0,'..................2.2.','...................1..','..................111.','..................1113','..................11..','.................11...','3.3..............11...','.3313..........1111...','3313311....11111111...','.331133111111111111...','..33133113311111111...','...3.3333111331111....','......3.3..11111......','............2.2.......','............2.2.......','...........22.22......');
const cleaf=(g,x,y,l,a,bend,w,c1,c2,k,tip)=>at(g,x,y,a,g=>{const N=11,U=[],D=[],M=[];for(let i=0;i<=N;i++){const t=i/N,X=l*t,Y=-bend*l*4*t*(1-t)*.5-bend*l*.12*t,z=w*sin(PI*t**.72)*(i%2&&i<N-1&&l>26?1.22:.92);U.push([X,Y-z]);D.push([X,Y+z]);M.push([X,Y])}const O=[...U,...D.reverse()];pg(g,O,c1,k,2);pg(g,[...M,...D.slice(0)],c2);ln(g,M,k,.7);if(tip){const e=[U[8],U[9],U[10],[l,U[11][1]],D[1],D[2],D[3]];pg(g,e,tip,k,.7)}});
const curve=(g,x0,y0,x1,y1,x2,y2,c,k,w=1.4)=>{for(const[a,b]of[[k,w+1.4],[c,w]]){g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(x1,y1,x2,y2);g.strokeStyle=a;g.lineWidth=b;g.lineCap='round';g.stroke()}};
const quarter=function*(g,x0,x1,y0,y1,X,Y,list){for(const a of[1,-1])for(const b of[1,-1]){if((a>0?x1:-x0)<=0)continue;g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();g.scale(a,b);let n=0;for(const f of list){f(g);if(++n%45==0)yield}g.restore();yield}};
/* small flowers for whatever ground a repeat leaves free: a quarter of the cell, its art cut out, then mirrored */
const filler=(A,B,art,q,o)=>field(A/2,B/2,k=>{k.fillStyle='#000';k.fillRect(0,0,A/2-1,B/2-1);k.globalCompositeOperation='destination-out';for(const i of[0,1])for(const j of[0,1]){k.save();k.translate(i*A,j*B);art(k);k.restore()}},q,o);
const four4=(A,B,l)=>cell(A,B,g=>{for(const s of[1,-1])for(const t of[1,-1]){g.save();g.scale(s,t);l.forEach(f=>f(g));g.restore()}});
/* the lightning line: every stroke overshoots and turns back */
const bolt=(A,n,d,e)=>{const o=[A[0]];for(let i=1;i<A.length;i++){const[a,b]=A[i-1],[c,q]=A[i],m=n[i-1]||1,X=(c-a)/m,Y=(q-b)/m,l=hypot(X,Y),nx=-Y/l,ny=X/l;for(let j=0;j<m;j++){const x=a+X*(j+1),y=b+Y*(j+1);if(j==m-1){o.push([x,y]);break}o.push([x+X/l*d+nx*e,y+Y/l*d+ny*e],[x-X/l*d-nx*e,y-Y/l*d-ny*e])}}return o};

/* ================= Verneh ================= */
designs['verneh']={fa:'ورنی',en:'Verneh',from:'Moghan and Arasbaran',type:'verneh',like:['https://academics.uma.ac.ir/Files/Publication/13853/13853.pdf','https://academics.uma.ac.ir/Files/Publication/13853/13853.pdf','https://academics.uma.ac.ir/Files/Publication/13853/13853.pdf',null],tone:['crimson','white','crimson','navy'],
dyes:[{k:'#1C0C14',f:'#6E1822',g:'#A02833',t:'#AE3640',u:'#8C1E2A',d:'#5E1620',a:'#C97B2E',b:'#222A46',c:'#D8999A',s:'#5E7F55',t2:'#8FB0C4',i:'#EDE6DA'},
{k:'#1E1018',f:'#5E1626',g:'#EDE6DA',t:'#F3EDE3',u:'#E0D7C8',d:'#7A1E30',a:'#C98088',b:'#3E5A80',c:'#8A8F94',s:'#7A7A48',t2:'#4A3024',i:'#EDE6DA'},
{k:'#200A12',f:'#72182A',g:'#A02838',t:'#B03A48',u:'#8C1E2E',d:'#222A46',a:'#C97B2E',b:'#2E4470',c:'#C87A84',s:'#5E7F55',t2:'#6E4A30',i:'#EDE6DA'},
{k:'#10101E',f:'#222A46',g:'#222A46',t:'#303A5A',u:'#1A2038',d:'#14182C',a:'#A02833',b:'#C97B2E',c:'#D8999A',s:'#5E7F55',t2:'#7FA0B8',i:'#EDE6DA'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,1,[
 /* rooster squares */
 function*(x0,x1,y0,y1){const N=90;g.fillStyle=T(p.g,-.05);g.fillRect(x0,y0,x1-x0,y1-y0);const G=[p.i,p.g,p.a,p.d],Bd=[[p.i,p.a,p.g],[p.t2,p.i,p.g],[p.c,p.g,p.i],[p.s,p.a,p.i],['#D9B04A',p.g,p.b]],Z={};
  const box=(a,b)=>Z[a+'.'+b]||(Z[a+'.'+b]=cell(84,84,g=>{const c=Bd[b],q=[[-39,-39],[39,-39],[39,39],[-39,39]];pg(g,q,G[a],p.k,3);rim(g,q,[[1.4,a?p.i:p.g]]);px(g,'roo',0,1,3.45,{k:p.k,1:c[0],2:p.b==G[a]?p.i:p.b,3:c[1],4:c[2],5:G[a]})}));
  const bd=[[1,2],[2,0],[0,3],[3,4],[0,1],[1,0],[2,1],[3,2],[0,4],[1,4],[2,2],[3,1]].filter(([a,b])=>!(a==0&&b==0)&&!(a==2&&b==4));
  const X0=ceil(x0/N)-1,Y0=ceil(y0/N)-1;const star=cell(N,12,g=>{for(let i=-3;i<=3;i++)px(g,i&1?'dd':'fl',i*12.8,0,i&1?1.6:1.15,C(p.k,[p.i,p.a,p.t2,p.c][(i+4)%4],p.b,p.a))}),stv=cell(12,N,g=>{for(let i=-3;i<=3;i++)px(g,i&1?'dd':'fl',0,i*12.8,i&1?1.6:1.15,C(p.k,[p.i,p.a,p.t2,p.c][(i+4)%4],p.b,p.a))});
  for(let i=X0;i*N<x1+N;i++){for(let j=Y0;j*N<y1+N;j++){const[a,b]=bd[((i*5+j*3)%bd.length+bd.length)%bd.length];star.lay(g,i*N,j*N+N/2);stv.lay(g,i*N+N/2,j*N);box(a,b).lay(g,i*N,j*N,(i+(j&1))&1?-1:1,1)}yield}
  for(let i=X0;i*N<x1+N;i++)for(let j=Y0;j*N<y1+N;j++)px(g,'st',i*N+N/2,j*N+N/2,1.3,C(p.k,p.i,p.g,p.b))},
 /* star medallions among animals */
 function*(x0,x1,y0,y1){g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.5);const yy=100;
  const med=cell(520,250,g=>{const beam=(l,wd)=>{pg(g,[[14,-wd],[l-10,-wd],[l,0],[l-10,wd],[14,wd]],p.d,p.k,2.6);for(let i=20;i<l-10;i+=8)for(const s of[-1,1]){pg(g,[[i,s*wd],[i+6,s*(wd+9)],[i+10,s*(wd+9)],[i+6,s*wd]],p.d,p.k,1);px(g,'dd',i+2,s*wd*.5,1.1,{1:[p.a,p.i,p.s,p.b][(i/8|0)%4],2:p.i})}};
   for(const a of[-1,1])for(const b of[-1,1])at(g,a*14,b*8,atan2(b*.62,a),g=>beam(178,11));
   for(const s of[-1,1])at(g,0,0,0,g=>{const P=half([...st([[156,0],[128,-28],[100,-28],[74,-46],[30,-46]],7),[30,0]]);pg(g,P,p.d,p.k,3);rim(g,mv(P,20,0,.84,.78),[[2.6,p.i],[1,p.k]]);for(let i=0;i<9;i++)for(const b of[-1,1]){const x=44+i*11,y=x<74?46:x<100?46-(x-74)*.69:x<128?28:28-(x-128);ln(g,[[x,b*(y-1)],[x,b*(y+9)]],p.d,4)}
     for(let i=0;i<4;i++){px(g,'st',56+i*25,0,1.7,C(p.k,[p.i,p.a,p.s][i%3],p.a,p.b));for(const b of[-1,1])if(i<3)px(g,'dd',69+i*25,b*(i<1?24:14),1.8,C(p.k,[p.s,p.i,p.b][i%3],p.a))}},s,1);
   pg(g,st(full([[50,0],[0,-50]]),6),p.s,p.k,3);pg(g,st(full([[34,0],[0,-34]]),5),p.d,p.i,2);px(g,'st',0,0,3,C(p.k,p.i,p.a,p.s))});yield;
  const N=760,cs=[p.a,p.b,p.c,p.s,p.t2,p.d];for(let j=ceil((y0+44)/37);j*37<y1-40;j++)for(let i=ceil(x0/47)-1;i*47<x1+47;i++){const x=i*47+(j&1?16:0),y=j*37,m=round(x/N),X=abs(x-m*N),Y=abs(y);const lim=Y<14?268:Y<45?236:Y<82?204:Y<105?230:0;if(X<lim&&!(abs(Y-74)<2&&X<60))continue;const c=cs[((i*7+j*4)%6+6)%6],k=((i*3+j)%7+7)%7,q=C(0,c,T(c,-.12),p.a);px(g,k<2?'camel':k<4?'bird':k<6?'goat':'cow',x,y,k<2?2.25:k<4?2.4:2.5,q,(j&1)?-1:1,1)}yield;
  for(let m=-2;m<=2;m++)if(m*N>x0-270&&m*N<x1+270)med.lay(g,m*N,0);yield;
  yield*edges(g,x0,x1,y0,y1,[li(1.5,p.k),[24,p.d,78,(g,P,w)=>[p.a,p.s,p.i].forEach((c,i)=>{const x=-26+i*26;wheel(g,x,0,9.5,8,c,T(c,-.06),i==2?p.d:p.i,p.k);for(const s of[-1,1])px(g,'dd',x+13,s*7.5,1.2,C(0,p.i,p.a))})],li(1.2,p.k),[8,p.i,24,(g)=>{px(g,'fl',-6,0,.95,C(0,p.d,p.s,p.a));px(g,'dd',6,0,1.1,C(0,p.b,p.a))}],li(1.6,p.d)])},
 /* the snake bands */
 function*(x0,x1,y0,y1){const pt=f=>[1.6,f,3.6,(g)=>{g.fillStyle=p.i;g.fillRect(-1,-.6,2,1.2)}],B=(wd,f,P,fn)=>[pt(p.k),[wd,f,P,fn]],rp=(cs,P,fn)=>[P*cs.length,(g,L,w)=>cs.forEach((c,i)=>fn(g,-L/2+(i+.5)*P,c,w,i))];
  const L1=[p.i,p.a,p.s],sn=(cs,P=20)=>rp(cs,P,(g,x,c)=>px(g,'snk',x,0,1.35,C(p.k,c,p.i))),lz=(cs,P=15)=>rp(cs,P,(g,x,c)=>px(g,'dm',x,0,1.3,C(p.k,c,p.k,p.i))),sq=(cs)=>rp(cs,14,(g,x,c)=>{g.fillStyle=c;g.fillRect(x-4,-4,8,8);g.fillStyle=p.k;g.fillRect(x-1.5,-1.5,3,3)}),zz=(a,b)=>[12,(g,P,w)=>{ln(g,[[-6,3.4],[0,-3.4],[6,3.4]],a,2.6);ln(g,[[-6,6],[0,-.8],[6,6]],b,1.2)}],ss=cs=>rp(cs,12,(g,x,c)=>px(g,'s',x,0,1.35,C(0,c)));
  const seq=[B(13,p.g,...sn([p.i,p.a])),B(11,p.d,...lz([p.c,p.i,p.a])),B(12,p.c,...ss([p.g,p.d])),B(11,p.g,...zz(p.i,p.d)),B(12,p.s,...sq([p.i,p.g])),
   B(31,T(p.c,-.02),76,(g,P,w)=>[p.g,p.s].forEach((c,i)=>{const x=-19+i*38,O=st(full([[18,0],[0,-13.5]]),2.6);pg(g,O,c,p.k,2.4);pg(g,mv(O,x*0,0,.66,.66),p.i,p.k,1);}).valueOf||0),
   B(12,p.g,...ss([p.i,p.a,p.i,p.c])),B(13,p.b,...sn([p.c,p.i])),B(11,p.g,...lz([p.i,p.s])),B(12,p.c,...zz(p.d,p.g)),B(12,p.g,...sq([p.a,p.i,p.c])),B(13,p.d,...sn([p.i,p.a,p.s]))];
  // the wide band again, drawn plainly
  seq[5]=B(31,T(p.c,-.02),76,(g,P,w)=>[p.g,p.s].forEach((c,i)=>{const x=-19+i*38,O=mv(st(full([[18,0],[0,-13]]),2.6),x,0),I=mv(st(full([[11,0],[0,-8]]),2.6),x,0);pg(g,O,c,p.k,2.6);pg(g,I,p.i,p.k,1);px(g,'dd',x,0,1.5,C(0,i?p.g:p.d,p.a));for(const b of[-1,1])px(g,'dd',x+19,b*10,1.3,C(0,p.d,p.i))}));
  let H=0;const L=[];for(let i=0;H<y1-y0-56;i++){const b=seq[i%12];L.push(...b);H+=wid(b)}g.save();g.translate(0,y0+33);yield*strip(g,x0,x1,L);g.restore();
  yield*edges(g,x0,x1,y0,y1,[[8,p.g,24,(g)=>{px(g,'dd',-6,0,1.2,C(0,p.i,p.k));px(g,'dd',6,0,1.2,C(0,p.a,p.k))}],li(1,p.k),[23,p.i,112,(g,P,w)=>[p.g,p.s,p.b,p.t2].forEach((c,i)=>{const x=-42+i*28;px(g,'snk',x,0,2.35,C(p.k,c,T(c,.1)));px(g,'dd',x+7,-7.5,1.3,C(0,p.a,p.g));px(g,'dd',x-7,7.5,1.3,C(0,p.a,p.g))})],li(1.2,p.k)])},
 /* two-headed animals in squares, camels in the border */
 function*(x0,x1,y0,y1){const N=99;g.fillStyle=p.a;g.fillRect(x0,y0,x1-x0,y1-y0);const G=[p.i,p.g,p.s,p.g,p.b,p.a],D=[[p.a,p.b],[p.i,p.a],[p.i,p.b],[p.b,p.i],[p.g,p.i],[p.i,p.t2]],Z=G.map((f,i)=>()=>cell(94,94,g=>{const q=[[-43,-43],[43,-43],[43,43],[-43,43]];pg(g,q,f,p.k,3);rim(g,mv(q,0,0,.93,.93),[[1.6,D[i][1]]]);px(g,'twoh',0,1,3.3,{k:p.k,1:D[i][0],2:D[i][1],3:p.k});for(const b of[-1,1])px(g,b<0?'st':'dm',0,b*(b<0?22:26),1.9,C(p.k,D[i][1],D[i][0],f));for(const s of[-1,1])px(g,'dd',s*36,34,1.6,C(0,D[i][1],f))})),M={};
  const v=y1-y0>400?0:N/2;for(let i=ceil(x0/N)-1;i*N<x1+N;i++){for(let j=-4;j<=4;j++){const y=j*N+v;if(y<y0-20||y>y1+20)continue;const n=((i+j*2)%6+6)%6;(M[n]=M[n]||Z[n]()).lay(g,i*N,y,j&1?-1:1,1);for(let k=-2;k<=2;k++){px(g,'dd',i*N+k*19.8,y+N/2,1.5,C(p.k,k&1?p.i:p.b,p.g));px(g,'dd',i*N+N/2,y+k*19.8,1.5,C(p.k,k&1?p.i:p.b,p.g))}}yield}
  const top=[teeth(5,p.g,p.a,8),li(1,p.k),[26,p.i,128,(g,P,w)=>[p.a,p.g,p.b,p.s].forEach((c,i)=>{const x=-48+i*32;px(g,'camel',x,.5,2.05,C(p.k,c,i==1?p.a:p.g))})],li(1,p.k),[5,p.g,12,(g)=>px(g,'dd',0,0,.9,C(0,p.b,p.i))],li(1.4,p.k)];
  g.save();g.translate(0,y0);yield*strip(g,x0,x1,top);g.restore();g.save();g.translate(0,y1-wid(top));yield*strip(g,x0,x1,[...top].reverse());g.restore()}
][o.v])}};

/* ================= Afshar of Takab ================= */
designs['takab-afshar']={fa:'افشار تکاب',en:'Afshar of Takab',from:'Takab',type:'takab-afshar',like:['https://bagface.co.uk/carpets/406-enchanting-antique-tekab-bijar-rug','https://www.bizsan.hu/en/product/bidjar-afshar-760000','https://www.bizsan.hu/en/product/bidjar-tekab-18026',null],tone:['navy','ivory','brick','crimson'],
dyes:[{k:'#12141F',f:'#27304C',g:'#27304C',t:'#33405F',u:'#1E263E',d:'#1A2036',a:'#B23A2C',b:'#D0803C',c:'#5F8C8C',s:'#4E7A74',t2:'#7E4438',i:'#DED3BC'},
{k:'#1C1418',f:'#542C22',g:'#E6DABB',t:'#EDE3C8',u:'#D9CBA8',d:'#1E2038',a:'#A5543C',b:'#7A1F22',c:'#7D8794',s:'#5F6B44',t2:'#8A5546',i:'#F0E7CF'},
{k:'#0E0D18',f:'#1C1A2E',g:'#1C1A2E',t:'#2A2840',u:'#141222',d:'#A8402F',a:'#A8402F',b:'#C98078',c:'#7D8794',s:'#6E7448',t2:'#4E3A5C',i:'#E6DABB'},
{k:'#12101C',f:'#6A1C1E',g:'#94262A',t:'#A23236',u:'#821E22',d:'#1C1A2E',a:'#C9604A',b:'#1C1A2E',c:'#7D8794',s:'#4E6A4A',t2:'#8A5546',i:'#E6DABB'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,o.v==1,[
 /* the white window with arrowheads */
 function*(x0,x1){const A=74,B=62,h1=herati(A,B,{k:p.k,st:p.t2,r1:p.a,r2:p.b,p1:p.a,p2:p.i,l1:p.c,l2:p.i,sm:p.i}),h2=herati(A,B,{k:p.k,st:p.t2,r1:p.a,r2:p.b,p1:p.a,p2:p.d,l1:p.c,l2:p.b,sm:p.a});yield;
  g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);tile(g,h1,A,B,x0,x1,-93,93);yield;
  const H=full([[250,0],[204,-66],[0,-66]]);inn(g,H,p.i,g=>{g.save();tile(g,h2,A,B,max(x0,-260),min(x1,260),-70,70);g.restore()});rim(g,H,[[12,p.k],[10,p.a],[3,p.k],[1.4,p.i]]);beads(g,H,7,1,p.i,3.4);yield;
  flip(0,s=>at(g,0,0,0,g=>{ln(g,[[252,0],[292,0]],p.k,10);for(let i=0;i<5;i++)ln(g,[[254+i*8,0],[262+i*8,0]],i&1?p.i:p.a,7);const n=octo(8);pg(g,mv(n,274,0),p.b,p.k,3);dot(g,274,0,3,p.i);
   const P=half(st([[372,0],[338,-22],[338,-34],[326,-34],[322,-46],[300,-46],[300,-34],[288,-28],[288,0]],4));pg(g,P,p.a,p.k,7);rim(g,P,[[4.6,p.a]]);pg(g,mv(P,33,0,.9,.84),p.i,p.k,2);fan(g,322,0,22,PI/2,p.a,p.b,p.i,p.k,p.c);for(const b of[-1,1]){px(g,'fl',304,b*27,1.7,C(p.k,p.c,p.a,p.i));px(g,'dd',342,b*12,1.6,C(p.k,p.a,p.i))}},s,1));
  yield*edges(g,x0,x1,-135,135,[li(2,p.k),vine(9,p.b,p.a,[p.g,p.a,p.i],p.k,18),li(1,p.k),turtle(23,p.i,{k:p.k,s:p.s,a:p.a,b:p.b,c:p.c,i:p.i}),li(1,p.k),vine(8,T(p.b,-.08),p.a,[p.g,p.a,p.i],p.k,18),li(1.4,p.k)])},
 /* vases and leaf cones on ivory */
 function*(x0,x1,y0,y1){g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.5);const A=150,B=156,q={...p,a:p.a,b:p.b,c:p.c,d:p.b,k:p.k,s:p.s,t2:p.t2,i:p.i};
  const art=g=>{for(const s of[-1,1]){curve(g,0,-26,s*30,-60,s*52,-44,p.s,p.k);curve(g,s*28,24,s*52,50,s*75,34,p.s,p.k);curve(g,s*10,-20,s*36,-14,s*40,12,p.s,p.k);cleaf(g,s*26,30,40,s>0?.5:PI-.5,s*.45,5,p.a,T(p.a,-.08),p.k);cleaf(g,s*14,-34,34,s>0?-.2:PI+.2,s*-.5,4.5,p.c,T(p.c,-.08),p.k);leaf(g,s*38,-2,16,s>0?-1.1:PI+1.1,s*.8,q,p.s);rosette(g,s*44,-42,12,10,q,0,0);rosette(g,s*42,14,7,8,q,0,1);rosette(g,s*24,-54,5,6,q,0,2);rosette(g,s*56,64,6,8,q,0,2);rosette(g,s*30,58,8,8,q,0,0);leaf(g,s*30,66,13,s>0?.9:PI-.9,s*.7,q,p.s);leaf(g,s*50,-56,14,s>0?-1.2:PI+1.2,s*.8,q,p.c)}
   // the flame over the vase
   for(let i=0;i<7;i++)at(g,0,-24,-PI/2+(i-3)*.33,g=>{ogee(g,40-abs(i-3)*3,6.5,0);ink(g,i&1?p.a:p.b,p.k,1.2)});palmette(g,0,-36,19,-PI/2,q,0);
   // bowl drawn like a heart
   for(const s of[-1,1]){curve(g,s*14,-8,s*46,-26,s*44,2,p.b,p.k,3);curve(g,s*44,2,s*42,16,s*32,14,p.b,p.k,3)}
   const bowl=(z,y)=>{g.beginPath();g.moveTo(-15*z,-12*z+y);g.bezierCurveTo(-14*z,-2+y,-37*z,0+y,-36*z,16*z+y);g.bezierCurveTo(-35*z,32*z+y,-16*z,36*z+y,-7*z,40*z+y);g.lineTo(7*z,40*z+y);g.bezierCurveTo(16*z,36*z+y,35*z,32*z+y,36*z,16*z+y);g.bezierCurveTo(37*z,0+y,14*z,-2+y,15*z,-12*z+y);g.closePath()};bowl(1,0);ink(g,p.a,p.k,3);bowl(.82,3);ink(g,T(p.a,-.07),p.i,1.4);
   pg(g,[[-20,-17],[20,-17],[15,-9],[-15,-9]],p.c,p.k,1.6);for(let i=-2;i<=2;i++)dot(g,i*6,-13,1.2,p.i);for(const s of[-1,1]){leaf(g,s*9,18,15,s>0?-.3:PI+.3,s*.7,q,p.c);leaf(g,s*7,24,11,s>0?.7:PI-.7,s*.7,q,p.s);dot(g,s*22,10,1.5,p.i)}rosette(g,0,17,10,8,q,0,3);pg(g,[[-6,40],[6,40],[13,48],[-13,48]],p.b,p.k,1.8);pg(g,[[-15,48],[15,48],[15,52],[-15,52]],p.c,p.k,1.4);
   // the cone of feathered leaves
   g.save();g.translate(A/2,B/2);const O=[];for(let i=0;i<=20;i++){const t=i/20,z=25*sin(PI*t**.8)**.8;O.push([z,44-t*98])}const P=[...O,...O.map(([a,b])=>[-a,b]).reverse()];pg(g,P,p.g,p.k,4);rim(g,P,[[2.2,p.t2]]);for(let r=0;r<8;r++)for(const s of[-1,1]){const y=36-r*10,l=20*sin(PI*((44-y)/98)**.8)+4;leaf(g,s*5,y,l,s>0?-.7:PI+.7,s*.6,q,[p.a,p.s,p.c,p.t2][r%4])}g.beginPath();g.moveTo(0,40);g.bezierCurveTo(12,24,8,-10,0,-40);g.bezierCurveTo(-8,-10,-12,24,0,40);ink(g,p.b,p.k,2);for(let i=0;i<6;i++)dot(g,0,28-i*10,1.7-.12*i,p.i);pg(g,[[-3,44],[3,44],[3,56],[-3,56]],p.t2,p.k,1.4);rosette(g,0,64,7,8,q,0,1);g.restore()};
  // whatever ground is left between them gets small flowers, one half mirrored
  const fl=field(A/2,B,k=>{k.fillStyle='#000';k.fillRect(2,2,A/2-4,B-4);k.globalCompositeOperation='destination-out';k.translate(0,B/2);for(const i of[0,1])for(const j of[-1,0,1]){k.save();k.translate(i*A,j*B);art(k);k.restore()}},q,{sym:0,seed:6,scale:.86,big:0});yield;
  const c=wrap(A,B,g=>{art(g)}),c2=cell(A,B,g=>{for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,-B/2);fl.forEach(f=>f(g));g.restore()}});yield;const z=.66;g.save();g.scale(z,z);tile(g,c2,A,B,x0/z,x1/z,y0/z,y1/z,0,B/2+4);yield;
  tile(g,c,A,B,x0/z,x1/z,y0/z,y1/z,0,B/2+4);g.restore();yield;
  yield*edges(g,x0,x1,y0,y1,[li(1.5,p.k),vine(8,p.a,p.i,[p.d,p.i,p.a],p.k,18),li(1,p.k),[24,p.d,92,(g,P,w)=>{for(const x of[-23]){for(let i=0;i<4;i++)at(g,x,0,i*PI/2,g=>{pg(g,st([[2,-3],[7,-6],[11,-3],[11,3],[7,6],[2,3]],1.5),p.a,p.k,1.4)});dot(g,x,0,3,p.i);dot(g,x,0,1.3,p.b)}for(const[a,b]of[[23,0],[17,-5],[29,-5],[17,5],[29,5]])px(g,'fl',a,b,.95,C(p.k,p.i,p.c,p.a));for(const s of[-1,1]){ln(g,[[-46,s*10],[-36,s*10],[-36,s*4]],p.a,1.8);ln(g,[[46,s*10],[0,s*10],[-10,s*10],[-10,s*4]],p.a,1.8)}}],li(1,p.k),vine(8,p.a,p.i,[p.d,p.i,p.a],p.k,18),li(1.5,p.k)])},
 /* hexagons floating on herati */
 function*(x0,x1){const f=herati(33,33,{k:p.k,st:p.s,r1:p.a,r2:p.b,p1:p.b,p2:p.i,l1:p.i,l2:p.s,sm:p.c}),r=herati(42,42,{k:T(p.a,-.2),st:p.k,r1:p.k,r2:p.i,p1:p.k,p2:p.b,l1:p.b,l2:p.k,sm:p.i}),v=herati(42,42,{k:p.k,st:p.a,r1:p.a,r2:p.k,p1:p.b,p2:p.k,l1:p.s,l2:p.t2,sm:p.a});yield;
  g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);tile(g,f,33,33,x0,x1,-95,95);yield;const N=214;
  const hx=(gd,t)=>cell(226,152,g=>{const H=full([[103,0],[58,-68],[0,-68]]);along(H,5,(x,y,a)=>at(g,x,y,a,g=>pg(g,[[-2.5,0],[0,-7],[2.5,0]],p.c)));inn(g,H,gd,g=>tile(g,t,42,42,-105,105,-70,70));rim(g,H,[[9,p.c],[6.6,p.k],[5,p.i],[2,p.k]]);along(H,6.5,(x,y,a,i)=>dot(g,x,y,1.4,i&1?p.a:p.t2))});const R=hx(p.a,r),I=hx(p.i,v);yield;
  for(let i=-2;i<=2;i++)if(abs(i*N)<900)(i&1?R:I).lay(g,i*N,0);
  for(const s of[-1,1])for(const m of[1,2.0])at(g,s*(N*(m+.5)-0),0,0,g=>{if(m==1)return;const c=polar(17,t=>.8+.2*abs(cos(t*2)));pg(g,mv(c,12,0),p.c,p.k,3);px(g,'dm',12,0,2,C(p.k,p.i,p.a,p.i))},s,1);
  for(let i=-3;i<=2;i++)px(g,'dm',i*N+N/2,0,2.1,C(p.k,p.c,p.i,p.a));yield;
  yield*edges(g,x0,x1,-135,135,[li(3,p.k),vine(8,p.c,p.t2,[p.t2,p.s,p.i],p.k,16),li(1,p.k),flowers(23,p.a,[p.i,p.b,p.s],p.s,p.k,27),li(1,p.k),vine(8,p.c,p.t2,[p.t2,p.s,p.i],p.k,16),li(1.4,p.k)])},
 /* grounds nested one in another */
 function*(x0,x1){const q=(a,b,c,l1,l2,s,k=p.k)=>herati(36,36,{k,st:s,r1:a,r2:b,p1:a,p2:c,l1,l2,sm:c}),h0=q(p.i,p.a,p.b,p.a,p.b,p.b),h1=q(p.a,p.b,p.g,p.s,p.g,p.g),h2=q(p.a,p.i,p.c,p.c,p.a,p.s),h3=q(p.i,p.b,p.a,p.b,p.i,p.b);yield;
  g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);tile(g,h0,36,36,x0,x1,-95,95);yield;
  const R=(W,F,H)=>st(full([[W,0],[F,-H],[0,-H]]),6);
  for(const[O,f,t,l]of[[R(352,262,84),p.i,h1,[[11,p.k],[8.6,p.c],[6,p.k],[4.4,p.g],[1.6,p.k]]],[R(276,206,64),p.d,h2,[[10,p.k],[8,p.a],[4.4,p.k],[3,p.i],[1,p.k]]],[R(196,150,42),p.g,h3,[[8,p.k],[6,p.i],[2,p.k]]]]){inn(g,O,f,g=>tile(g,t,36,36,max(x0,-360),min(x1,360),-86,86));rim(g,O,l);yield}
  for(const s of[-1,1])at(g,s*354,0,0,g=>{ln(g,[[0,0],[18,0]],p.k,7);ln(g,[[0,0],[18,0]],p.i,4);const D=mv(st(full([[34,0],[0,-28]]),5),48,0);pg(g,D,p.i,p.k,6);rim(g,D,[[3,p.c],[1,p.k]]);pg(g,mv(D,16.3,0,.66,.66),p.d,p.k,1.4);px(g,'st',48,0,2.2,C(p.k,p.a,p.i,p.g))},s,1);
  yield*edges(g,x0,x1,-135,135,[li(2,p.k),vine(8,p.i,p.s,[p.g,p.d,p.i],p.k,17),li(1,p.k),turtle(23,p.d,{k:p.k,s:p.s,a:p.a,b:p.c,c:p.a,i:p.i}),li(1,p.k),vine(8,p.i,p.s,[p.g,p.d,p.i],p.k,17),li(1.4,p.k)])}
][o.v])}};

/* ================= Mazlaghan ================= */
designs['mazlaghan']={fa:'مزلقان',en:'Mazlaghan',from:'Mazlaghan',type:'mazlaghan',like:['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/mazlaghan-rugs/','https://www.rossmemorialmuseum.ca/carpet%20brochure%20for%20website%20pdf.pdf','https://collections.vam.ac.uk/item/O117352/','https://www.jozan.net/oriental-rugs-textiles/persian-rugs/mazlaghan-rugs/'],tone:['red','navy','brick','red'],
dyes:[{k:'#120E16',f:'#6A1A12',g:'#B2301F',t:'#BE3D2B',u:'#A22818',d:'#1B1A24',a:'#E0BE6A',b:'#B5402E',c:'#8FB0C4',s:'#5C6B4C',t2:'#5A3424',i:'#E9DDBC'},
{k:'#0E101E',f:'#1F2338',g:'#B63A2E',t:'#C2483A',u:'#A63226',d:'#1F2338',a:'#E6D6A4',b:'#D07A60',c:'#7FA3C0',s:'#3E5A48',t2:'#4A2A24',i:'#EADFC4'},
{k:'#1E1A20',f:'#5E2820',g:'#A9493B',t:'#B45647',u:'#9A3F32',d:'#3E4A60',a:'#E3D7BC',b:'#B8663E',c:'#93A7B4',s:'#66705A',t2:'#5E2E2A',i:'#EAE2D0'},
{k:'#120F1A',f:'#74201A',g:'#C23A2C',t:'#CD4838',u:'#B23022',d:'#1E1B2A',a:'#E4CE8C',b:'#C64A34',c:'#86AAC2',s:'#5C6B4C',t2:'#6E1C20',i:'#ECE2C6'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,0,function*(x0,x1){const v=o.v,A=30,B=[15,19,14,18][v],u=[1.35,1.7,1.2,1.6][v];
 // strings of beads: a red lozenge, a pale star
 const str=wrap(A,B*2,g=>{for(const s of[0,1]){const y=-B/2+s*B,c=s?[p.c,p.i]:[p.i,p.c];ln(g,[[-A/2,y],[A/2,y]],T(v==3?p.b:p.s,.04),1.1);px(g,'dm',-A/4,y,u,C(0,s^(v==1)?p.b:T(p.b,.05),p.d,p.a));px(g,'fl',A/4,y,u*(v==1?1.15:1),C(0,c[0],p.d,p.b))}});
 const net=wrap(28,28,g=>{ln(g,[[-14,0],[0,-14],[14,0],[0,14],[-14,0]],T(p.b,-.02),1);px(g,'fl',0,0,1.45,C(0,p.i,p.d,p.b));px(g,'dm',14,0,1.2,C(0,p.b,p.a,p.d));px(g,'dm',0,14,1.2,C(0,p.c,p.i,p.d))});yield;
 g.fillStyle=p.d;g.fillRect(x0,-135,x1-x0,270);tile(g,str,A,B*2,x0,x1,-96,96);yield;
 // the red ground and its lightning edge, one quarter then mirrored
 const E=[[[0,-91],[90,-88],[430,-20],[430,0]],[[0,-97],[40,-97],[560,-14],[575,0]],[[0,-97],[150,-97],[455,-32],[455,0]],[[0,-97],[262,-97],[415,-34],[415,0]]][v],nz=[[1,5,1],[1,5,1],[1,4,1],[1,3,1]][v],dd=[16,17,17,13][v],ee=[4,5,6,8][v];
 const q=v==3?[[0,-97],[258,-97],[286,-62],[272,-72],[338,-66],[362,-40],[346,-50],[408,-44],[430,-16],[416,-24],[452,0]].map(e=>e):bolt(E,nz,dd,ee),Q=full([...q].reverse());
 inn(g,Q,p.g,g=>under(g,max(x0,-600),-98,min(x1,600)-max(x0,-600),196,p,3,.7));
 rim(g,Q,v==0?[[4,p.k]]:[[9,p.k],[6.4,p.a],[2.6,v==2?p.c:p.d],[1,v==2?p.k:p.a]]);
 if(v==0)for(const a of[-1,1])for(const b of[-1,1])at(g,0,0,0,g=>{const n=6,X=[70,-91],Y=[438,-18],dx=(Y[0]-X[0])/n,dy=(Y[1]-X[1])/n;for(let i=0;i<n;i++){const x=X[0]+dx*i,y=X[1]+dy*i,P=[[x-22,y-9],[x+20,y-5],[x+dx+22,y+dy+9],[x+dx-14,y+dy+5]];pg(g,P,p.a,p.k,4.6)}},a,b);
 if(v==2)for(const b of[-1,1])for(let x=max(-150,ceil(x0/9)*9);x<150;x+=9)pg(g,[[x,b*98],[x+4.5,b*88],[x+9,b*98]],p.a,p.k,1.2);yield;
 // the stem that runs round the medallion
 const W=[238,268,232,222][v],H=[57,60,54,54][v],zz=(P,c,w1)=>{ln(g,P,p.k,w1+1.4);ln(g,P,c,w1)};
 for(const a of[-1,1])for(const b of[-1,1])at(g,0,0,0,g=>{const c=v==3?p.s:p.c,P=v==1?[[60,78],[96,72],[110,80],[146,73],[160,81],[196,72],[210,78],[240,66],[252,70],[276,54],[288,57],[306,38],[318,40]]:v==3?[]:[[40,72],[84,72],[96,79],[128,72],[142,77],[168,64],[178,68],[202,48],[214,51],[234,32],[248,34],[262,16],[274,18]];if(P.length)zz(P,c,1.6);P.forEach(([x,y],i)=>{if(i%2)return px(g,'bell',x+3,y+9,1.35,C(p.k,i%4==1?p.i:p.a,p.b,0,c),1,-1);px(g,'dd',x,y-7,1.6,C(p.k,i%4?p.i:p.c,p.b))});
  if(v==3){for(const[x,y,s]of[[188,60,1],[246,46,1.1],[300,28,.9],[140,76,.9],[352,16,.7]]){zz([[x-26,y+8],[x-10,y+8],[x-4,y],[x+16,y],[x+22,y-8]],p.s,1.4);px(g,'fl',x,y,2.3*s,C(p.k,p.i,p.c,p.b));px(g,'fl',x+22,y-11,1.6*s,C(p.k,p.c,p.i,p.a));px(g,'fl',x-27,y+8,1.5*s,C(p.k,p.a,p.i,p.s));saw(g,x+8,y,14,.8,3,p.s,p.a,p.k,3);saw(g,x-14,y+8,13,-2.2,3,p.s,p.a,p.k,3)}}},a,b);
 // the medallion: a long hexagon whose slopes are barbed like a spear
 const m=[[0,-H],[W-98,-H],[W-84,-H-11],[W-78,-H+13],[W-62,-H+8],[W-50,-H+20],[W-56,-H+4],[W-44,-H+29],[W-28,-H+24],[W-20,-H+36],[W-26,-H+18],[W-16,-H+44],[W,0]],mm=v==1?st([[0,-H],[W-86,-H],[W-70,-H-14],[W-70,-H+14],[W-48,-H+12],[W-48,-H+30],[W-26,-H+28],[W-26,-H+44],[W,0]],7):m,M=full([...mm].reverse());
 inn(g,M,p.d,g=>v==0||v==3?tile(g,net,28,28,-W,W,-H-10,H+10):tile(g,str,A,B*2,-W,W,-H-10,H+10));rim(g,M,[[[11,p.k],[8.4,p.c],[5,p.k],[3.4,p.i],[1,p.k]],[[9,p.k],[7,p.i],[3.4,p.k],[1.6,p.c]],[[12,p.k],[10,p.c],[7,p.i],[3.4,p.t2],[1,p.k]],[[12,p.k],[10,p.i],[7,p.t2],[4.4,p.i],[1.6,p.k]]][v]);yield;
 for(const s of[-1,1])at(g,s*W,0,0,g=>{if(v==0){zz([[4,0],[34,0]],p.c,2);px(g,'dm',36,0,3,C(p.k,p.a,p.d,p.i));zz([[48,0],[84,0]],p.c,1.6);for(const b of[-1,1])px(g,'bell',74,b*9,1.5,C(p.k,p.i,p.a,0,p.c),1,b<0?1:-1);px(g,'dd',88,0,1.8,C(p.k,p.i,p.b))}
  if(v==1){zz([[4,0],[16,0]],p.i,2.4);const D=mv(st(full([[26,0],[0,-20]]),4),40,0);pg(g,D,p.i,p.k,3.4);pg(g,mv(D,40*.28,0,.72,.72),p.c,p.k,1.4);px(g,'dm',40,0,1.8,C(p.k,p.d,p.i,p.b));zz([[68,0],[210,0]],p.c,1.6);for(let i=0;i<6;i++)for(const b of[-1,1])if(b*(-1)**i>0||i<3)px(g,'fl',84+i*22,b*(12-i),1.5,C(p.k,i&1?p.i:p.c,p.b,p.a))}
  if(v==2){const D=mv(st(full([[30,0],[0,-22]]),4),52,0);pg(g,D,p.d,p.k,5);rim(g,D,[[3.4,p.i],[1,p.k]]);px(g,'dm',52,0,2.2,C(p.k,p.b,p.i,p.c));zz([[86,0],[170,0]],p.c,1.6);for(let i=0;i<4;i++)for(const b of[-1,1])px(g,'dd',96+i*20,b*8,1.7,C(p.k,i&1?p.i:p.c,p.b))}
  if(v==3){zz([[4,0],[64,0],[70,5],[92,5],[98,0],[150,0]],p.s,1.8);for(let i=0;i<4;i++)for(const b of[-1,1])saw(g,16+i*22,0,14,b*.8,3,p.s,p.a,p.k,3);px(g,'fl',66,0,2.2,C(p.k,p.i,p.c,p.b));px(g,'fl',152,0,2,C(p.k,p.a,p.i,p.b))}},s,1);yield;
 yield*edges(g,x0,x1,-135,135,[[li(1.5,p.k),vine(6.5,p.t2,p.a,[p.b,p.i,p.a],p.k,15),li(1,p.k),turtle(23,p.i,{k:p.k,s:p.s,a:p.b,b:p.g,c:p.s,i:p.i},40),li(1,p.k),vine(6.5,p.t2,p.a,[p.b,p.i,p.a],p.k,15),li(1.4,p.k)],
  [li(1.4,p.k),teeth(5.5,p.g,p.t2,7),li(1,p.k),barros(24,p.i,[p.s,p.g,p.c],p.k,40),li(1,p.k),teeth(5.5,p.t2,p.g,7),li(1.2,p.k)],
  [vine(7,p.t2,p.s,[p.a,p.b,p.c],p.k,16),li(1,p.k),barros(21,p.i,[p.g,p.t2,p.c],p.k,34),li(1,p.k),vine(7,p.t2,p.s,[p.a,p.b,p.c],p.k,16),li(1,p.k),vine(8,p.i,p.t2,[p.g,p.d,p.i],p.k,16),li(1.4,p.k)],
  [li(4,p.k),seeds(6,p.t2,[p.a,p.i],p.k,9),li(1,p.k),turtle(24,p.a,{k:p.k,s:p.s,a:p.g,b:p.s,c:p.b,i:p.i}),li(1,p.k),seeds(6,p.t2,[p.a,p.i],p.k,9),li(1.4,p.k)]][v])})}};
/* ================= Hamadan city weave ================= */
designs['hamadan-shahrbaf']={fa:'شهرباف همدان',en:'Hamadan city weave',from:'Hamadan',type:'hamadan-shahrbaf',like:[1,2,3,4].map(()=>'https://aaj.semnan.ac.ir/article_11095_ec5de3e8dc6bd121a79794021bf20cb1.pdf'),tone:['cream','blue','crimson','ivory'],
dyes:[{k:'#1A1826',f:'#2C3448',g:'#D9CBAE',t:'#E2D6BD',u:'#CDBE9E',d:'#343C54',a:'#2A3560',b:'#9A4434',c:'#8496A8',s:'#7A8468',t2:'#A8946A',i:'#F0E6CF'},
{k:'#0C0E22',f:'#1E2355',g:'#1E2355',t:'#2A3068',u:'#161A44',d:'#161A44',a:'#C8443A',b:'#D98A8A',c:'#E0793C',s:'#7FA084',t2:'#A8C4A4',i:'#EFE2CA'},
{k:'#200A12',f:'#8E0E22',g:'#B5122A',t:'#BF2036',u:'#A60E24',d:'#1E2A38',a:'#DDB9A6',b:'#CF8E88',c:'#B5122A',s:'#5F8482',t2:'#A8946A',i:'#EEE0C8'},
{k:'#1C1620',f:'#6E2A1E',g:'#E4DAC4',t:'#EBE3D1',u:'#D9CDB3',d:'#A3452F',a:'#A3322C',b:'#26315C',c:'#C9703A',s:'#4E6A4A',t2:'#6E8494',i:'#F0E8D6'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,o.v==1,[
 /* eight-petalled flowers in straight rows */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.5);const N=62;
  const c=wrap(N*2,N*2,g=>{for(const[i,j]of[[0,0],[1,1],[1,0],[0,1]]){const x=(i-.5)*N,y=(j-.5)*N,b=(i+j)&1;for(const[z,l]of[[3,p.k],[1.4,T(b?p.b:p.a,.08)]]){ln(g,[[x-N/2,y],[x,y-N/2],[x+N/2,y],[x,y+N/2],[x-N/2,y]],l,z);}
    ln(g,[[x-N/2,y],[x+N/2,y]],p.t2,1.1);ln(g,[[x,y-N/2],[x,y+N/2]],p.t2,1.1);
    wheel(g,x,y,22,8,b?p.b:p.a,b?p.b:p.a,p.i,p.k);for(let k=0;k<8;k++)at(g,x,y,k*PI/4,g=>{pg(g,[[9,0],[14,-2.4],[18.5,-1.6],[18.5,1.6],[14,2.4]],b?T(p.b,.13):p.c);dot(g,20,0,.9,p.i)});dot(g,x,y,3.4,b?p.a:p.b);dot(g,x,y,1.3,p.i);
    const X=x+N/2,Y=y+N/2;for(let k=0;k<4;k++)at(g,X,Y,k*PI/2+PI/4,g=>saw(g,3,0,11,0,3.2,p.s,T(p.s,.08),p.k,3));wheel(g,X,Y,6.4,6,b?p.c:p.b,b?p.c:p.b,p.i,p.k);px(g,'fl',X,y,1.35,C(p.k,b?p.a:p.b,p.i,p.t2));px(g,'fl',x,Y,1.35,C(p.k,b?p.a:p.b,p.i,p.t2))}});yield;
  tile(g,c,N*2,N*2,x0,x1,-95,95,N/2,N/2);yield;
  yield*edges(g,x0,x1,-135,135,[seeds(8,T(p.b,-.06),[p.i,p.c],p.k,11,'fl'),li(1.2,p.k),li(1.6,p.i),li(1,p.k),flowers(24,p.d,[p.b,p.t2,p.c,'#C99A8C'],p.s,p.k,30),li(1,p.k),li(1.6,p.i),li(1,p.k),seeds(5,p.k,[p.i,p.b],0,8),li(1.4,p.i)])},
 /* the hunting ground: branches and tall birds under an arch */
 function*(x0,x1,y0,y1){const q={...p,a:p.a,b:p.i,c:p.b,d:p.d},r={...p,g:p.a,a:p.i,b:p.d,c:p.b,s:p.k,t2:p.s};g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.7);
  // on a narrow sheet the whole scene is drawn smaller, below the centre
  const N0=[x0,x1,y0,y1],nar=x1-x0<300;g.save();if(nar){const z=.52,D=min(212,y1-88);g.translate(0,D);g.scale(z,z);x0/=z;x1/=z;y0=(y0-D)/z;y1=(y1-D)/z}
  const X=max(-x0,x1);
  const e=[[0,y0+20],[70,y0+30],[140,y0+36],[215,y0+42],[300,y0+58],[358,y0+92],[372,y0+130],[396,y0+150],[388,y0+186],[424,y0+212],[436,y1]];const c1=[];for(let i=0;i<e.length-1;i++){const[a,b]=e[i],[c,d]=e[i+1],l=hypot(c-a,d-b),n=max(1,round(l/24));for(let k=0;k<n;k++)for(let m=0;m<8;m++){const t=(k+m/8)/n,z=sin(PI*m/8)*6;c1.push([a+(c-a)*t+(d-b)/l*z,b+(d-b)*t-(c-a)/l*z])}}c1.push([436,y1+20]);
  const O=[...c1,...c1.slice(1).reverse().map(([a,b])=>[-a,b])];
  g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);O.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=p.a;g.fill('evenodd');g.restore();yield;
  const f=field(X,nar?150:y1-y0,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,y1-y0);k.globalCompositeOperation='destination-out';k.translate(0,-y0);trace(k,O);k.fill();bands(k,O,[[13,'#000']])},r,{sym:0,seed:5,scale:.95});yield;
  for(const s of[1,-1]){if(!nar&&(s>0?x1:-x0)<330)continue;g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();g.scale(s,1);g.translate(0,y0);yield*play(g,f,80);g.restore();yield}rim(g,O,[[7,p.k],[5,p.i],[2.4,p.k],[1,p.c]]);
  // the pavilion and its terrace, mostly behind the centre
  const pav=g=>{pg(g,[[-64,92],[64,92],[56,80],[-56,80]],p.c,p.k,2);pg(g,[[-46,80],[-46,16],[46,16],[46,80]],p.a,p.k,2.4);pg(g,[[-54,16],[54,16],[40,4],[-40,4]],p.i,p.k,2.4);const D=[];for(let i=0;i<=24;i++){const t=i/24;D.push([-32+64*t,4-46*sin(PI*t)**.62-(abs(t-.5)<.03?8:0)])}pg(g,D,p.a,p.k,2.4);for(const i of[-1,0,1]){g.beginPath();g.moveTo(i*28-9,80);g.lineTo(i*28-9,44);g.quadraticCurveTo(i*28-8,34,i*28,28);g.quadraticCurveTo(i*28+8,34,i*28+9,44);g.lineTo(i*28+9,80);g.closePath();ink(g,p.i,p.k,2);px(g,'tree',i*28,60,1.2,C(0,p.a,p.d,p.c,p.s))}for(let x=-44;x<50;x+=8)px(g,'dd',x,10,1,C(0,p.a,p.d));for(const i of[-1,0,1])rosette(g,i*14,-14+abs(i)*4,5,8,q,0,1)};
  // branches out to both sides
  const S9=[];const art=(g,plain)=>{const S=(...a)=>curve(g,...a,p.s,p.k,3);S(20,84,150,66,214,2);S(46,8,90,-76,160,-52);S(133,55,190,40,214,2);S(214,2,244,-34,296,-28);S(133,55,190,62,232,50);S(188,29,250,30,300,8);S(214,2,196,-34,160,-48);S(256,22,300,40,344,24);S(104,64,170,96,226,96);S(296,-28,322,-30,334,-8);
   const B=[[214,-4,22,-1,0],[294,-34,17,-.6,1],[304,4,19,.1,0],[160,-54,18,-2,0],[350,26,15,.3,1],[196,-62,11,0,1]];for(const[x,y,z,a,v]of B)if(z){v?rosette(g,x,y,z,10,q,0,0):palmette(g,x,y,z,a,q,v)}
   for(const[x,y,z]of[[182,28,11],[250,-26,11],[258,23,11],[184,-28,9],[320,38,8],[282,32,7],[336,-8,9],[240,-54,8],[148,-18,9],[262,-58,6]])rosette(g,x,y,z,8,q,0,z>7?1:2);
   for(const[x,y,l,a,b]of[[200,18,20,-.2,.7],[206,8,18,-2.7,-.7],[230,-22,17,-.1,.7],[236,-26,15,-2.2,-.7],[270,18,16,-1,.7],[282,14,15,1,-.6],[176,40,18,.9,-.7],[168,46,17,-1.9,.6],[274,-32,14,.9,.7],[310,34,14,1.1,-.6],[322,30,13,-1,.6],[200,-24,14,-.6,.6],[184,-42,13,.8,-.6],[150,80,15,-.7,.7],[196,94,13,.8,-.7]])leaf(g,x,y,l*1.3,a,b,p,l>15?p.s:p.t2);
   px(g,'pea',250,71,3.1,C(p.k,p.t2,p.i,p.a),-1,1);px(g,'tree',340,74,2.3,C(p.k,p.b,p.i,p.a,p.s));px(g,'goat',308,88,1.9,C(p.k,p.i,p.c),-1,1);px(g,'tw',190,84,2.4,C(p.k,p.b,p.i,p.a,p.s))};
  // quiet sprigs, blue on blue, in the ground that is left
  const fq={...p,a:T(p.g,.13),b:T(p.g,.17),c:T(p.g,.1),s:T(p.g,.12),t2:T(p.g,.09),i:T(p.g,.22),k:T(p.g,-.04)},Fx=min(440,X),fy=nar?-150:y0,fb=field(Fx,ceil(y1-fy),k=>{k.translate(0,-fy);trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[12,'#000']]);k.lineWidth=3;art(k);pav(k)},fq,{sym:0,seed:14,scale:1,big:.5});yield;
  if(nar){const H=ceil(y1-fy),c=cell(Fx,H,g=>{g.translate(-Fx/2,-H/2);fb.forEach(f=>f(g))});yield;for(const s of[1,-1])for(let k=0;fy-k*H>y0-H;k++)c.lay(g,s*Fx/2,fy-k*H+H/2,s,k&1?-1:1)}
  else for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,fy);yield*play(g,fb,45);g.restore();yield}pav(g);for(const s of[1,-1])at(g,0,0,0,art,s,1);g.restore();[x0,x1,y0,y1]=N0;yield;
  const fr=[li(1.4,p.k),li(5,p.d),[23,T(p.a,-.05),152,(g,P,w)=>[['goat',p.i],['tree',p.s],['cow',p.c],['camel',T(p.t2,.02)]].forEach(([n,c],i)=>{px(g,n,-57+i*38,0,n=='tree'?1.65:1.95,C(p.k,c,n=='tree'?p.b:T(c,-.12),p.i,p.t2))})],li(1,p.k),[5,p.d,7,(g)=>dot(g,0,0,1.1,p.i)],li(1.2,p.k),li(1.4,p.i)];
  g.save();g.translate(0,y0);yield*strip(g,x0,x1,fr);g.restore();g.save();g.translate(0,y1-wid(fr));yield*strip(g,x0,x1,[...fr].reverse());g.restore()},
 /* plain crimson, lace at the edges */
 function*(x0,x1){const X=max(x1,-x0),q={...p,g:p.d,a:p.a,b:p.b,c:p.g,s:p.s,t2:p.t2,d:p.k};g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,{t:T(p.g,.025),u:T(p.g,-.03)},3,.9);
  // the scalloped edge of the open ground
  const e=[[0,-82],[210,-80],[300,-62],[372,-34],[424,0]],c=[];for(let i=0;i<e.length-1;i++){const[a,b]=e[i],[C1,d]=e[i+1],l=hypot(C1-a,d-b),n=max(1,round(l/21));for(let k=0;k<n;k++)for(let m=0;m<8;m++){const t=(k+m/8)/n,z=sin(PI*m/8)*(k%2?4:6.5);c.push([a+(C1-a)*t+(d-b)/l*z,b+(d-b)*t-(C1-a)/l*z])}}c.push([428,0]);const O=full([...c].reverse());
  g.save();g.beginPath();g.rect(x0,-135,x1-x0,270);O.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=p.d;g.fill('evenodd');g.restore();yield;
  const f=field(X,98,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,99);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[11,'#000']])},q,{seed:4,scale:.9});yield;yield*quarter(g,x0,x1,-97,97,X,98,f);
  rim(g,O,[[8,p.k],[6,p.i],[3.2,p.k],[1.6,p.b]]);yield;
  const M=contour(236,60,5,.3,1.5),I=contour(208,42,4,.3,1.5);inn(g,M,p.i,0);rim(g,M,[[9,p.k],[7,p.b],[4,p.k],[2,p.i]]);const h=field(236,60,k=>{trace(k,M);k.fill();k.globalCompositeOperation='destination-out';bands(k,M,[[9,'#000']]);trace(k,I);k.fill();bands(k,I,[[6,'#000']])},{...p,a:p.g,b:p.b,c:p.d,s:p.s,k:p.k},{seed:3,scale:.6});yield*quarter(g,x0,x1,-97,97,236,60,h);
  inn(g,I,p.d,0);rim(g,I,[[5,p.k],[3,p.b]]);yield*quarter(g,x0,x1,-97,97,208,42,field(208,42,k=>{trace(k,I);k.fill();k.globalCompositeOperation='destination-out';bands(k,I,[[7,'#000']])},q,{seed:9,scale:.75}));
  for(const s of[1,-1])at(g,0,0,0,g=>{ln(g,[[236,0],[252,0]],p.k,5);ln(g,[[236,0],[252,0]],p.i,2.6);at(g,250,0,0,g=>{ogee(g,56,17,0);ink(g,p.i,p.k,4);ogee(g,50,12,4);ink(g,p.b,p.k,1.6);ogee(g,42,7,8);ink(g,p.d,p.k,1.2)});palmette(g,272,0,10,0,q,0);rosette(g,250,0,7,8,q,0,0);dot(g,310,0,2.4,p.i)},s,1);yield;
  yield*edges(g,x0,x1,-135,135,[li(3,T(p.g,-.14)),li(1,p.k),vine(7,p.g,p.a,[p.i,p.b,p.d],p.k,16),li(1,p.k),turtle(24,'#D9BFA6',{k:p.k,s:p.s,a:p.g,b:'#C4606A',c:p.s,i:p.i},44),li(1,p.k),vine(7,p.g,p.a,[p.i,p.b,p.d],p.k,16),li(1.4,p.k)])},
 /* the Joshaqan fence on ivory */
 function*(x0,x1){const A=76,B=64;g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.45);const bed=(c1,c2,c3)=>cell(A,B+4,g=>{const s=.7,O=st(full([[A/2*s,0],[0,-B/2*s]]),2.9);rim(g,mv(O,0,0,1.09,1.09),[[2.4,p.t2]]);
    for(const a of[-1,1]){at(g,0,0,0,g=>{pg(g,st([[8,0],[15,-5],[24,0],[15,5],[8,0]],1.7),c1,p.k,1.8);px(g,'dd',16,0,1.2,{1:p.i,2:c2});for(const b of[-1,1]){pg(g,st([[6,b*5],[13,b*8],[8,b*13],[3,b*9],[6,b*5]],1.6),p.s,p.k,1.4);px(g,'dd',9.5,b*9,1,{1:p.i,2:p.a})}},a,1);at(g,0,0,a*PI/2,g=>{pg(g,st([[8,0],[13,-5],[20.5,0],[13,5],[8,0]],1.7),c2,p.k,1.8);px(g,'dd',14,0,1.1,{1:p.i,2:c1})})}
    pg(g,st(full([[9,0],[0,-8]]),1.8),c1,p.k,2);px(g,'dm',0,0,1.35,C(0,c3,p.i,p.k))}),Z=[bed(p.a,p.b,p.c),bed(p.b,p.a,p.i),bed(p.a,p.s,p.c),bed(p.b,p.c,p.i)];yield;
  for(let j=-3;j<=3;j++)for(let i=ceil(x0/A)-1;i*A<x1+A;i++){const n=((i+(j>>1))%2+2)%2*1+((j%2)&&1)*2;Z[n].lay(g,i*A+(j&1?A/2:0),j*B/2)}yield;
  for(let j=-3;j<=3;j++)for(let i=ceil(x0/A)-1;i*A<x1+A;i++)px(g,'dd',i*A+(j&1?0:A/2),j*B/2,1.25,C(0,p.c,p.b));
  yield*edges(g,x0,x1,-135,135,[li(4,p.k),seeds(6,p.g,[p.a,p.b,p.s],0,10),li(1.4,p.k),vine(25,p.d,p.k,[p.i,p.t2,p.b],p.k,40),li(1.4,p.k),seeds(6,p.g,[p.a,p.b,p.s],0,10),li(3,p.k)])}
][o.v])}};

/* ================= Jozan ================= */
/* the Jozan twist: a chain of loops in long angular waves round single flowers */
const twist=(w,f,c1,c2,s,cs,k,P=52)=>[w,f,P*cs.length,(g,L,w)=>cs.forEach((c,i)=>{const x=-L/2+(i+.5)*P,b=i%2?-1:1,a=w*.33,R=[[x-P/2,0],[x-P*.42,-b*a],[x-P*.12,-b*a],[x+P*.12,-b*a],[x+P*.42,-b*a],[x+P/2,0]].map(e=>e);ln(g,R,k,4.4);ln(g,R,c1,2.8);for(let j=0;j<=16;j++){const t=j/16,X=x-P/2+P*t,Y=t<.08?-b*a*t/.08:t>.92?-b*a*(1-t)/.08:-b*a;dot(g,X,Y,.8,c2)}
  for(const z of[-1,1]){const Q=[[x+z*P*.42,-b*a],[x+z*P*.3,b*a*.1],[x+z*P*.36,b*a*.85],[x+z*P*.24,b*a*.95]];ln(g,Q,k,2.6);ln(g,Q,s,1.4);px(g,'bell',x+z*P*.21,b*a*.75,w*.036,C(k,cs[(i+1)%cs.length],c2,0,s),1,b);saw(g,x+z*P*.31,b*a*.2,w*.34,z>0?-.5*b:PI+.5*b,w*.07,s,T(s,.07),k,3)}
  i%2?px(g,'st',x,b*w*.1,w*.062,C(k,c,c2,k)):wheel(g,x,b*w*.1,w*.27,8,c,T(c,.03),c2,k)})];
designs['jozan']={fa:'جوزان',en:'Jozan',from:'Jozan',type:'jozan',like:[1,2,3,4].map(()=>'https://www.jozan.net/oriental-rugs-textiles/persian-rugs/jozan-rugs/'),tone:['yellow','blue','black','red'],
dyes:[{k:'#181426',f:'#7A1420',g:'#E0B96A',t:'#E7C57E',u:'#D6AC5A',d:'#1C2850',a:'#C4232B',b:'#DE6A4C',c:'#D9A0A0',s:'#5E86A8',t2:'#6E8A5C',i:'#F0E4CC'},
{k:'#0E1020',f:'#1C2444',g:'#50789C',t:'#5F87AA',u:'#446A8C',d:'#171B33',a:'#C23A38',b:'#DDB868',c:'#D9A0A0',s:'#6E8A5C',t2:'#7E5A3C',i:'#ECE2CA'},
{k:'#0A090E',f:'#17161F',g:'#17161F',t:'#26242F',u:'#0F0E15',d:'#B4693C',a:'#D0673A',b:'#B8343A',c:'#D99A94',s:'#6E7A54',t2:'#7D8A94',i:'#DCC7A0'},
{k:'#10101E',f:'#7E1F33',g:'#C8402C',t:'#D04E3A',u:'#B83622',d:'#141833',a:'#C4303A',b:'#DDB868',c:'#D99AA0',s:'#5E8A6C',t2:'#5E86A8',i:'#F0E8D4'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,o.v==0,[
 /* red flowers cut like paper on yellow, the red changing along a line */
 function*(x0,x1,y0,y1){g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.4);const A=104,B=116,Y=p.g;
  const pat=R=>wrap(A,B*1,g=>{const F=(P,l=1.1)=>pg(g,P,R,Y,l),lf=(x,y,l,a)=>at(g,x,y,a,g=>{const P=[[0,0],[l*.25,-l*.2],[l*.4,-l*.12],[l*.6,-l*.26],[l*.72,-l*.12],[l,0],[l*.72,l*.14],[l*.55,l*.1],[l*.35,l*.24],[l*.2,l*.1]];F(P);ln(g,[[l*.15,0],[l*.8,0]],Y,.9)});
    const W=(...P)=>ln(g,P,R,3.2);
    // twigs run upward, broken at every joint; each bears heavy leaves
    for(const s of[-1,1]){W([0,16],[0,30],[s*16,36],[s*16,46],[s*30,52],[s*A/2,44]);W([s*A/2,-32],[s*A/2,-24],[s*38,-14],[s*38,-4]);W([0,30],[0,B/2]);W([s*A/2,-B/2],[s*A/2,-B/2+4]);
     lf(s*4,26,24,s>0?-.12:PI+.12);lf(s*17,40,21,s>0?-.35:PI+.35);lf(s*14,47,20,s>0?1.25:PI-1.25);lf(s*3,42,17,s>0?.75:PI-.75);lf(s*38,-12,17,s>0?-2.5:-.64);lf(s*38,-6,22,PI/2-s*.25);lf(s*(A/2),-30,17,PI/2+s*1.1);lf(s*28,-40,16,s>0?-2.2:-.94);lf(s*8,-40,17,s>0?-.9:PI+.9)}
    // the peony seen from the side
    for(let r=2;r>=0;r--)for(let i=0;i<=4+r;i++){const n=4+r,a=-PI/2+(i-n/2)*(2.75/n)*1.08,l=[17,26,35][r];at(g,0,6,a,g=>{g.beginPath();g.moveTo(2,0);g.bezierCurveTo(l*.4,-l*.26,l*.9,-l*.3,l,-l*.1);g.lineTo(l*.93,0);g.lineTo(l,l*.1);g.bezierCurveTo(l*.9,l*.3,l*.4,l*.26,2,0);g.closePath();ink(g,R,Y,2.2);ln(g,[[l*.55,-l*.08],[l*.82,-l*.12]],Y,.8);ln(g,[[l*.55,l*.08],[l*.82,l*.12]],Y,.8)})}
    pg(g,[[-12,8],[12,8],[7,16],[-7,16]],R,Y,1.8);for(const s of[-1,0,1])dot(g,s*5,3,1.4,Y);
    // the square, stepped palmette between
    g.save();g.translate(A/2,-B/2);g.scale(1.25,1.2);const S=st(full([[21,0],[21,-9],[12,-19],[0,-19]]),4);F(S,1);rim(g,mv(S,0,0,.76,.76),[[1.3,Y]]);rim(g,mv(S,0,0,.48,.48),[[1.3,Y]]);ln(g,[[-15,0],[-10,0]],Y,1.2);ln(g,[[10,0],[15,0]],Y,1.2);px(g,'dm',0,0,1.5,{1:Y,2:R,3:Y});for(const s of[-1,1]){F([[s*4,-20],[s*9,-28],[s*2,-26]]);F([[s*22,-4],[s*27,-9],[s*27,2]])}g.restore();for(const s of[-1,1]){dot(g,s*30,20,2.6,R);dot(g,s*46,16,2.6,R);dot(g,s*46,30,2,R)}});
  const Yc=10,cs=[[p.a,y0,Yc],[T(p.b,-.03),Yc,Yc+34],[T(p.b,-.005),Yc+34,Yc+64],[T(p.b,-.06),Yc+64,y1]];for(const[c,a,b]of cs){if(b<=a)continue;const t=pat(c);yield;g.save();g.beginPath();g.rect(x0,a,x1-x0,b-a+.2);g.clip();for(let j=ceil((y0)/B)-1;j*B<y1+B;j++)for(let i=ceil(x0/A)-1;i*A<x1+A;i++)t.lay(g,i*A,j*B);g.restore();yield}
  yield*edges(g,x0,x1,y0,y1,[li(2,p.k),seeds(5.5,p.i,[p.a,p.s],0,8),li(1,p.k),twist(27,p.d,p.c,p.i,p.t2,[p.b,p.a,p.g,p.a],p.k),li(1,p.k),seeds(5.5,p.i,[p.a,p.s],0,8),li(1.4,p.k)])},
 /* the stepped red medallion with its bloom */
 function*(x0,x1){const z=(a,b,c)=>{g.fillStyle=c;g.fillRect(a,-135,b-a+.3,270)};g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);z(395,424,'#C9CDA8');z(424,x1+1,T('#8A9A84',-.03));z(-330,-300,'#C9CDA8');z(x0,-330,'#8A9A84');under(g,x0,-135,x1-x0,270,{t:'#FFFFFF22'.slice(0,7),u:p.u},3,.12);
  for(let x=ceil(x0/38)*38;x<x1;x+=38)for(const b of[-1,1]){const i=x/38;px(g,'tree',x,b*70,1.7,C(p.k,p.c,p.i,p.a,p.s),1,1,PI/2);px(g,i&1?'fl':'bird',x+19,b*82,i&1?1.5:1.3,C(p.k,i&1?p.a:p.i,p.b,p.c),1,1);px(g,'tree',x+19,b*36,1.7,C(p.k,p.a,p.i,p.b,p.s),1,1,PI/2)}for(let x=ceil(x0/38)*38;x<x1;x+=38)px(g,'tree',x,0,1.8,C(p.k,p.c,p.i,p.a,p.s),1,1,PI/2);yield;
  // the night-blue ground: rounded stairs to a dome one way, a straight slope the other
  const U=[[-392,0]];st([[-392,0],[-250,-92]],7).slice(1).forEach(e=>U.push(e));U.push([200,-92]);for(const[a,b,c,d]of[[200,-92,250,-74],[250,-74,300,-54],[300,-54,340,-32]]){U.push([a,b]);for(let i=1;i<=7;i++){const t=i/7*PI/2;U.push([a+(c-a)*sin(t),b+(d-b)*(1-cos(t))])}U.push([c+4,d])}for(let i=0;i<=9;i++){const t=i/9*PI/2;U.push([346+34*sin(t),-26*cos(t)])}const N=half(U.slice(0,-1).concat([[380,0]]));
  const q={...p,g:p.d,t:T(p.d,.05),u:T(p.d,-.03),a:p.a,b:p.b,c:p.i,s:p.t2,t2:p.s};inn(g,N,p.d,g=>under(g,-400,-95,800,190,q,3,.7));
  const M=st(full([[244,0],[244,-13],[222,-13],[222,-30],[190,-30],[190,-46],[150,-46],[150,-58],[0,-58]]),99);const f=field(400,96,k=>{k.fillStyle='#000';trace(k,N);k.fill();k.globalCompositeOperation='destination-out';bands(k,N,[[12,'#000']]);trace(k,M);k.fill();bands(k,M,[[13,'#000']]);k.fillRect(240,0,82,24)},q,{seed:7,scale:.86,big:.8});yield;yield*quarter(g,max(x0,-390),min(x1,378),-95,95,400,96,f);
  rim(g,N,[[9,p.k],[7,p.b],[4.6,p.a],[2,p.k]]);yield;
  pg(g,M,p.a,p.k,11);rim(g,M,[[8.6,p.b],[4.6,p.k],[2.4,p.b]]);inn(g,mv(M,0,0,.97,.9),p.a,g=>{under(g,-250,-60,500,120,{t:T(p.a,.05),u:T(p.a,-.05)},2,.7);for(const s of[1,-1]){ln(g,[[0,0],[200,0]].map(([a,b])=>[a*s,b]),p.k,2);at(g,0,0,0,g=>{for(const b of[-1,1]){cleaf(g,112,b*14,92,b*.16,-b*.3,6.5,p.d,T(p.d,.1),p.k);cleaf(g,120,b*5,62,b*.05,-b*.22,4.6,p.s,T(p.s,-.08),p.k);scroll(g,96,b*4,b*.9,30,b*.05,p.d,2.4);px(g,'fl',146,b*46,1.6,C(p.k,p.b,p.i,p.d));px(g,'fl',178,b*37,1.5,C(p.k,p.i,p.b,p.d));curve(g,186,b*2,204,b*4,212,b*15,p.d,p.k);px(g,'dd',214,b*17,1.5,C(p.k,p.i,p.b))}fan(g,205,0,17,PI/2,p.b,p.i,p.a,p.k,p.s)},s,1)}});yield;
  for(const s of[1,-1])at(g,0,0,0,g=>{ln(g,[[248,0],[262,0]],p.k,7);ln(g,[[248,0],[262,0]],p.b,4);const D=mv(st(full([[30,0],[0,-19]]),4),290,0);pg(g,D,T(p.a,-.1),p.k,5);rim(g,D,[[2.6,p.b]]);fan(g,288,0,11,PI/2,p.b,p.i,p.a,p.k)},s,1);
  yield*edges(g,x0,x1,-135,135,[li(2,p.k),seeds(5.5,p.i,[p.a,p.s],0,8),li(1,p.k),twist(26,p.d,p.s,p.i,p.s,[p.a,p.b,p.a,'#8A8A4A'],p.k),li(1,p.k),seeds(5.5,p.i,[p.a,p.s],0,8),li(1.4,p.k)])},
 /* a cream star in a meadow at night */
 function*(x0,x1){const X=max(x1,-x0);g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.7);
  const ogs=(e,z)=>{const o=[];for(let i=0;i<e.length-1;i++){const[a,b]=e[i],[c,d]=e[i+1],l=hypot(c-a,d-b);for(let m=0;m<9;m++){const t=m/9,k=sin(TAU*t)*z;o.push([a+(c-a)*t+(d-b)/l*k,b+(d-b)*t-(c-a)/l*k])}}o.push(e[e.length-1]);return o};
  const M=full(ogs([[254,0],[212,-20],[214,-44],[160,-46],[140,-70],[96,-62],[60,-84],[0,-84]],5)),I=full(ogs([[218,0],[184,-13],[178,-30],[130,-34],[104,-52],[50,-50],[0,-62]],3.4));
  const c=[];const e=[[150,-96],[200,-80],[236,-84],[278,-66],[312,-68],[344,-46],[376,-44],[402,-20],[430,-14],[446,0]];const Q=full(ogs([...e].reverse(),6)).filter(e=>1),E=ogs(e,5);
  const corner=[...E,[X+20,0],[X+20,-100],[150,-100]];
  const q={...p,a:p.a,b:p.b,c:p.c,d:p.k};const f=field(min(X,452),97,k=>{k.fillStyle='#000';k.fillRect(0,0,X,98);k.globalCompositeOperation='destination-out';trace(k,M);k.fill();bands(k,M,[[13,'#000']]);trace(k,mv(corner,0,0,1,-1));k.fill();bands(k,mv(corner,0,0,1,-1),[[11,'#000']]);k.fillRect(250,0,86,17)},q,{seed:11,scale:.95,big:0,fill:1.3});yield;
  yield*quarter(g,x0,x1,-97,97,X,97,f);for(const a of[1,-1])for(const b of[1,-1])if((a>0?x1:-x0)>150){const P=mv(corner,0,0,a,b);inn(g,P,p.d,g=>under(g,a>0?150:x0,-100,X,200,{t:T(p.d,.05),u:T(p.d,-.06)},3,.8))}yield;
  const r={...p,a:p.b,b:p.i,c:p.t2,s:p.s,t2:T(p.s,-.1),d:p.k},fc=field(X,97,k=>{k.fillStyle='#000';trace(k,mv(corner,0,0,1,-1));k.fill();k.globalCompositeOperation='destination-out';bands(k,mv(corner,0,0,1,-1),[[9,'#000']])},r,{seed:5,scale:1.15});yield;yield*quarter(g,x0,x1,-97,97,X,97,fc);for(const a of[1,-1])for(const b of[1,-1]){const P=mv(E,0,0,a,b);for(const[z,c]of[[8,p.k],[6,p.i],[3,p.k],[1.4,p.a]])ln(g,P,c,z)}yield;
  inn(g,M,p.i,g=>under(g,-260,-90,520,180,{t:T(p.i,.04),u:T(p.i,-.05)},2,.6));rim(g,M,[[9,p.k],[7,T(p.b,-.12)],[2.6,p.k],[1,p.i]]);rim(g,I,[[4.4,p.k],[2.8,p.b]]);
  const m={...p,g:p.i,a:p.b,b:p.a,c:p.t2,s:p.s,t2:T(p.s,-.08),d:p.g,i:'#F2E6C8'},f2=field(250,84,k=>{trace(k,M);k.fill();k.globalCompositeOperation='destination-out';bands(k,M,[[9,'#000']]);bands(k,I,[[8,'#000']])},m,{seed:4,scale:.8,big:.5});yield;yield*quarter(g,x0,x1,-97,97,250,84,f2);
  for(const s of[1,-1])at(g,0,0,0,g=>{ln(g,[[254,0],[278,0]],p.k,5.4);ln(g,[[254,0],[278,0]],p.i,3);at(g,276,0,0,g=>{ogee(g,58,13,0);ink(g,p.i,p.k,4);ogee(g,50,9,4);ink(g,p.b,p.k,1.6);ogee(g,40,5,8);ink(g,p.i,p.k,1)});rosette(g,276,0,7,8,q,0,0)},s,1);yield;
  yield*edges(g,x0,x1,-135,135,[li(1.5,p.k),vine(8,p.i,p.t2,[p.b,p.s,p.a],p.k,16),li(1,p.k),twist(25,p.g,'#8A4A30',p.i,p.s,[p.a,p.t2,p.a,'#D9B45E'],p.k,56),li(1,p.k),seeds(5,p.k,[p.i,p.c],0,8),li(1.4,p.i)])},
 /* a pistachio medallion in a night-blue diamond */
 function*(x0,x1){const X=max(x1,-x0),G='#AEBB86',Gb='#5E9A92',V='#7E1F33';g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);g.fillStyle=V;g.fillRect(452,-135,X,270);under(g,x0,-135,x1-x0,270,{t:T(p.g,.03),u:T(p.g,-.06)},3,.6);
  const D=full([[432,0],[250,-94],[0,-94]]);const D2=half([[-432,0],[-250,-94],[238,-94],[300,-62],[330,-64],[432,0]]);
  const r={...p,a:p.t2,b:p.b,c:p.i,s:p.d,t2:T(p.s,-.05),d:p.k},f=field(X,96,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,97);k.globalCompositeOperation='destination-out';trace(k,D2);k.fill();bands(k,D2,[[12,'#000']])},r,{seed:3,scale:.85,big:.35});yield;yield*quarter(g,x0,x1,-96,96,X,96,f);
  // the medallion narrows to small heads on its four sides
  const q=[];for(let i=0;i<=26;i++){const t=i/26*PI/2;q.push([205*cos(t)**.62,-62*sin(t)**.8])}const M=full([[258,0],[252,-8],[240,-12],[228,-9],[220,-10],[214,-16],...q.filter(e=>e[0]<203&&e[1]<-20)]);
  inn(g,D2,p.d,g=>under(g,-440,-95,880,190,{t:T(p.d,.05),u:T(p.d,-.03)},3,.8));const n={...p,g:p.d,a:p.c,b:p.a,c:p.i,s:p.s,t2:p.t2,d:p.k};const f1=field(432,95,k=>{trace(k,D);k.fill();k.globalCompositeOperation='destination-out';bands(k,D2,[[13,'#000']]);trace(k,M);k.fill();bands(k,M,[[14,'#000']]);k.fillRect(255,0,40,9)},n,{seed:12,scale:1,big:1.2});yield;yield*quarter(g,x0,x1,-95,95,432,95,f1);
  rim(g,D2,[[8,p.k],[6,p.c],[2,p.k]]);beads(g,D2,4.4,1.1,p.i,2.2);yield;
  inn(g,M,G,g=>{g.fillStyle=Gb;g.fillRect(-300,-70,170,140);g.fillRect(204,-70,60,140);under(g,-260,-70,520,140,{t:'#C4CEA0',u:'#98A874'},2,.45)});rim(g,M,[[9,p.k],[7,G],[4.4,p.k]]);beads(g,M,4.6,1.7,p.i,0);
  const m={...p,g:G,a:p.a,b:p.i,c:p.b,s:'#9A3A34',t2:'#4E7A54',d:p.d},f2=field(258,64,k=>{trace(k,M);k.fill();k.globalCompositeOperation='destination-out';bands(k,M,[[11,'#000']])},m,{seed:9,scale:.95,big:.7});yield;yield*quarter(g,x0,x1,-95,95,258,64,f2);
  for(const s of[1,-1])at(g,0,0,0,g=>{px(g,'dm',272,0,2.4,C(p.k,p.i,p.a,p.b));at(g,292,0,PI/2,g=>px(g,'lily',0,0,1.6,C(p.k,p.c,p.i,p.a,p.s)))},s,1);yield;
  yield*edges(g,x0,x1,-135,135,[li(1.5,p.k),[6,T(p.g,.06),20,(g)=>{px(g,'s',-5,0,.62,C(0,p.d));px(g,'dd',5,0,.9,C(0,p.d,p.i))}],li(1,p.k),twist(26,p.d,'#9A8FC0',p.i,p.t2,[p.a,p.b,p.a,p.b],p.k,46),li(1,p.k),[6,T(p.g,.06),20,(g)=>{px(g,'s',-5,0,.62,C(0,p.d));px(g,'dd',5,0,.9,C(0,p.d,p.i))}],li(1.4,p.k)])}
][o.v])}};
/* ================= Old Kurdistan ================= */
designs['kurdistan-old']={fa:'قالی کهن کردستان',en:'Old Kurdish carpet',from:'Kurdistan',type:'kurdistan-old',like:['https://collections.vam.ac.uk/item/O67131/','https://collections.vam.ac.uk/item/O139082/','https://collections.vam.ac.uk/item/O138619/','https://collections.vam.ac.uk/item/O117632/'],tone:['black','navy','grey','red'],
dyes:[{k:'#0A0B16',f:'#15172A',g:'#15172A',t:'#232640',u:'#0E1020',d:'#9C2A26',a:'#B5382E',b:'#7FA3B8',c:'#C79A3C',s:'#4F7C64',t2:'#6A4250',i:'#E8DDC2'},
{k:'#0A0A10',f:'#17171F',g:'#17171F',t:'#262632',u:'#101016',d:'#1C2440',a:'#A8332B',b:'#D08A3A',c:'#3A5A8C',s:'#3E6048',t2:'#7A5A3A',i:'#D9BD85'},
{k:'#1A1C18',f:'#33372F',g:'#3E423A',t:'#4A4E45',u:'#343830',d:'#1A2032',a:'#A8322A',b:'#CC6A50',c:'#D9A83F',s:'#6E9078',t2:'#D9A0A0',i:'#E3D9C0'},
{k:'#10131F',f:'#1F2743',g:'#1F2743',t:'#2B3454',u:'#171E36',d:'#7A2420',a:'#A8352B',b:'#C79A3C',c:'#6A7A4A',s:'#4F7C60',t2:'#7E5A40',i:'#E8DEC4'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,o.v==2,[
 /* the grand herati of 1860 */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.6);const A=184,B=116;
  const art=g=>{const a=58,b=42;for(const[z,l]of[[4.6,p.k],[3,p.t2],[1,p.a]])for(const n of[1])ln(g,[[a,0],[0,-b],[-a,0],[0,b],[a,0],[0,-b]],l,z);for(const s of[-1,1])for(const t of[-1,1]){curve(g,s*30,t*20,s*52,t*52,s*A/2,t*B/2,p.t2,p.k,1.8);
     // the great curved leaf beside every lozenge
     cleaf(g,s*24,t*46,72,s>0?(t>0?-.42:.42):PI+(t>0?.42:-.42),s*t*.42,8.5,p.a,p.b,p.k,p.c);
     for(const e of[0,1])px(g,'bell',s*(92-e*7),t*(13+e*9),1.5,C(p.k,p.i,p.a,0,p.s),s,t);saw(g,s*20,t*26,20,atan2(-t*.8,-s*.4),3.6,p.s,T(p.s,.07),p.k,3);dot(g,s*11,t*25,2.6,p.k);dot(g,s*11,t*25,1.8,p.a);px(g,'dd',s*42,t*4,1.3,C(p.k,p.c,p.a));}
   wheel(g,0,0,21,8,p.a,p.a,p.b,p.k);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,g=>pg(g,[[9,0],[14,-2],[17,0],[14,2]],p.i));dot(g,0,0,3,p.c);
   fan(g,A/2,B/2,20,0,p.b,p.a,p.i,p.k,p.s);fan(g,A/2,B/2,20,PI,p.b,p.a,p.i,p.k,0);wheel(g,A/2,B/2,9,8,p.c,p.c,p.a,p.k);
   for(const s of[-1,1]){fan(g,s*a,0,13,s*PI/2,p.a,p.b,p.i,p.k,p.s);fan(g,0,s*b,12,s>0?PI:0,p.i,p.a,p.b,p.k,p.s)}px(g,'fl',A/2,0,2,C(p.k,p.i,p.a,p.c));px(g,'fl',0,B/2,1.7,C(p.k,p.c,p.a,p.i))},c=wrap(A,B,art);yield;const fl=four4(A,B,filler(A,B,art,{...p,b:p.i,c:p.b},{seed:6,scale:.92,big:0}));yield;
  tile(g,fl,A,B,x0,x1,-92,92);tile(g,c,A,B,x0,x1,-92,92);yield;
  const wh=vine(12,p.i,p.t2,[p.a,p.b,p.s],p.k,19);
  yield*edges(g,x0,x1,-135,135,[li(1.4,p.k),wh,li(1.2,p.k),[27,p.d,148,(g,P,w)=>{for(const s of[-1,1])ln(g,[[-74,s*8],[-50,s*8],[-24,-s*8],[24,-s*8],[50,s*8],[74,s*8]],T(p.b,-.16),1.1);wheel(g,0,0,10.5,8,p.g,'#23402F',p.a,p.k);for(const s of[-1,1]){at(g,s*42,0,s*-.62,g=>{ln(g,[[-20,0],[20,0]],p.k,2);ln(g,[[-20,0],[20,0]],p.s,1.1);for(let i=-1;i<=1;i++){px(g,'st',i*14,i&1?-4:4,.95,C(p.k,p.i,p.a,p.c));leaf(g,i*14+6,0,7,i&1?.8:-.8,.6,p,p.s)}})}px(g,'fl',-74,0,1.5,C(p.k,p.c,p.g,p.i));px(g,'fl',74,0,1.5,C(p.k,p.c,p.g,p.i))}],li(1.2,p.k),wh,li(1.4,p.k)])},
 /* mina khani with three cream lozenges */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.5);const A=92,B=82;
  const lily=(g,x,y,r)=>{for(let i=0;i<8;i++)at(g,x,y,i*PI/4,g=>pg(g,[[2,0],[r*.5,-r*.2],[r*.74,-r*.24],[r,0],[r*.74,r*.24],[r*.5,r*.2]],p.c,T(p.c,.2),1.6));dot(g,x,y,r*.24,p.k);dot(g,x,y,r*.18,p.a)};
  const c=wrap(A,B,g=>{for(const[z,l]of[[2.6,p.k],[1.4,p.a]])ln(g,[[-A/2,-B/2],[A/2,B/2]],l,z),ln(g,[[-A/2,B/2],[A/2,-B/2]],l,z);
    wheel(g,0,0,17,10,p.a,T(p.a,.05),p.i,p.k);for(let i=0;i<10;i++)dot(g,cos((i+.5)*TAU/10)*19.5,sin((i+.5)*TAU/10)*19.5,1.7,p.s);
    at(g,A/2,B/2,0,g=>{const O=st(full([[18,0],[18,-10],[10,-17],[0,-17]]),3);pg(g,O,p.b,p.k,2.6);rim(g,mv(O,0,0,.74,.74),[[1.6,p.a]]);px(g,'st',0,0,1.7,C(p.k,p.c,p.i,p.a))});lily(g,A/2,0,14);lily(g,0,B/2,13);
    for(const s of[-1,1])for(const t of[-1,1]){px(g,'fl',s*23,t*20.5,1.25,C(p.k,p.i,p.a,p.b));px(g,'dd',s*27,t*6,1.3,C(0,p.i,p.a));px(g,'dd',s*10,t*30,1.3,C(0,p.i,p.b));saw(g,s*6,t*21,11,t*s>0?.7:-.7,2.3,p.s,T(p.s,.08),p.k,3)}
    px(g,'bird',30,-32,.9,C(0,p.i,p.a,p.b));px(g,'s',-31,31,1,C(0,p.i));px(g,'goat',-30,-33,.85,C(0,p.b,p.a))});yield;tile(g,c,A,B,x0,x1,-88,88);yield;
  const L=[];for(let i=0;i<=12;i++){const t=i/12,e=sin(PI*t)*7;L.push([92*(1-t)+e*.62,-(74*t+e*.8)])}const F=st(full(L),4);
  const med=cell(210,176,g=>{pg(g,F,p.i,p.k,12);rim(g,F,[[9.4,p.a],[6.4,p.k],[4.4,p.s],[1.8,p.k]]);for(const s of[-1,1]){ln(g,[[0,0],[s*62,0]],p.t2,1.8);ln(g,[[0,0],[0,s*52]],p.t2,1.8);for(const t of[-1,1]){ln(g,[[s*24,0],[s*40,t*22],[s*24,t*34]],p.t2,1.5);px(g,'st',s*40,t*20,1.7,C(p.k,p.c,p.i,p.a));px(g,'bell',s*22,t*38,1.6,C(p.k,p.b,p.a,0,p.s),1,-t);saw(g,s*30,t*9,14,t*s>0?.5:-.5,2.8,p.s,T(p.s,.08),p.k,3);px(g,'dd',s*58,t*12,1.5,C(p.k,p.a,p.i));px(g,'dd',s*12,t*54,1.4,C(p.k,p.a,p.i))}lily(g,0,s*42,12);px(g,'dm',s*70,0,2,C(p.k,p.b,p.a,p.i));lily(g,s*48,0,9)}
    pg(g,octo(20),p.a,p.k,3);rim(g,octo(14),[[1.2,p.i]]);wheel(g,0,0,10,8,p.i,p.b,p.a,p.k)});yield;
  for(const s of[-1,0,1])med.lay(g,s*236,0);if(x1>640)for(const s of[-1,1])med.lay(g,s*236*3,0);yield;
  yield*edges(g,x0,x1,-135,135,[li(1.4,p.k),vine(9,p.i,p.t2,[p.a,p.a,p.k],p.k,15),li(1.2,p.k),flowers(27,p.d,[p.a],p.s,p.k,44),li(1.2,p.k),vine(9,p.i,p.t2,[p.a,p.a,p.k],p.k,15),li(1.4,p.k)])},
 /* ranks of flowering shrubs on grey */
 function*(x0,x1,y0,y1){g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);const R=rng(6);for(let y=y0;y<y1;y+=4+R()*15){g.fillStyle=R()<.45?p.k:R()<.5?p.t:p.u;g.fillRect(x0,y,x1-x0,1.2+R()*4.5)}under(g,x0,y0,x1-x0,y1-y0,p,3,.4);yield;
  const cs=[p.a,p.b,p.c,p.t2,p.s,'#A9C0C8',p.i],N=52,M=46;
  const sh=(c,k,u=1)=>cell(N*1.3*u,M*1.45*u,g=>{g.scale(u,u);const S=T(p.i,-.25,1.3),e=k?p.k:T(p.s,-.02);for(const[z,l]of[[4.6,p.k],[2.6,k?p.s:S]]){ln(g,[[0,24],[0,-8]],l,z);ln(g,[[0,20],[-9,20],[-9,14],[-19,14],[-19,6]],l,z,'square');ln(g,[[0,20],[9,20],[9,14],[19,14],[19,6]],l,z,'square');ln(g,[[0,8],[-13,8],[-13,-1]],l,z*.8);ln(g,[[0,8],[13,8],[13,-1]],l,z*.8)}const f=(x,y,r)=>{const O=st(full([[r,0],[r,-r*.4],[r*.4,-r],[0,-r]]),r*.2);pg(g,mv(O,x,y),c,p.k,3);pg(g,mv(O,x,y,.55,.55),T(c,okl(c)[0]>.7?-.17:.13),null);dot(g,x,y,1.7,p.k)};f(0,-14,8.6);f(-13,-3,7.6);f(13,-3,7.6);for(const s of[-1,1])px(g,'dd',s*19,4,1.1,{1:c,2:p.k})});
  const Z=cs.map(c=>sh(c,0));yield;for(let j=ceil(y0/M)-1;j*M<y1+M;j++)for(let i=ceil(x0/N)-1;i*N<x1+N;i++)Z[(((i*3+j*5+((i*j)%3))%7)+7)%7].lay(g,i*N+(j&1?N/2:0),j*M+4);yield;
  const W=[p.a,p.s,p.c,p.d,p.b].map(c=>sh(c,1,.72)),top=[li(1.4,p.k),[8,p.d,36,(g)=>{for(const s of[-1,1]){leaf(g,s*4,0,9,s>0?0:PI,.3,p,p.s);px(g,'fl',s*18,0,.95,C(0,p.a,p.i,p.c))}px(g,'dd',0,0,1.2,C(0,p.b,p.i))}],li(1,p.k),[33,p.i,190,(g,P)=>{W.forEach((z,i)=>z.lay(g,-76+i*38,1.5))}],li(1,p.k),vine(8,p.a,p.k,[p.i,p.c,p.s],p.k,15),li(1.4,p.k)];
  g.save();g.translate(0,y0);yield*strip(g,x0,x1,top);g.restore();const bt=[...top].reverse();g.save();g.translate(0,y1-wid(top));yield*strip(g,x0,x1,bt);g.restore()},
 /* the red panel with its pole and hooks */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.8);const q=[[262,0],[212,-46],[242,-88],[242,-100],[0,-100]],F=full(q);
  pg(g,st(F,6),p.a,p.k,12);rim(g,st(F,6),[[9.4,p.i],[6.4,p.k],[4.4,p.b],[1.8,p.k]]);inn(g,st(F,6),0,g=>under(g,-270,-100,540,200,{t:T(p.a,.05),u:T(p.a,-.05)},3,.8));yield;
  for(const s of[-1,1])at(g,0,0,0,g=>{
   // the shield with its comb of rays
   const S=half(st([[232,0],[206,-20],[206,-34],[172,-34],[158,-22],[158,0]],5));pg(g,S,p.g,p.k,6);rim(g,S,[[3.4,p.i],[1,p.k]]);for(let i=-3;i<=3;i++){ln(g,[[164,i*6.4],[180,i*6.4]],p.t2,3);dot(g,184,i*6.4,1.6,p.b)}px(g,'lily',204,0,1.9,C(p.k,p.i,p.a,p.b,p.s),1,1,PI/2);
   for(const b of[-1,1]){px(g,'bird',186,b*56,2,C(p.k,p.s,p.b,p.i),1,1);px(g,'bird',150,b*62,2,C(p.k,p.s,p.b,p.i),-1,1);px(g,'s',216,b*66,2.1,C(p.k,p.c,0),1,b);px(g,'st',118,b*70,2,C(p.k,p.b,p.i,p.g));px(g,'dd',226,b*82,1.7,C(p.k,p.i,p.g));px(g,'dd',170,b*82,1.7,C(p.k,p.b,p.g));
    // bracket bands that end in animal heads
    const P=st([[-1,b*54],[96,b*54],[128,b*40],[140,b*22],[128,b*22],[128,b*30]],5);for(const[z,c]of[[13,p.k],[10.6,p.s],[6.4,p.k],[4,p.b]])ln(g,P,c,z)}
   // the pole, stiff arms, hooks and the white tulip
   const pole=(P,l=5)=>{ln(g,P,p.k,l+3,'square');ln(g,P,p.a,l,'square')};pole([[266,0],[384,0]],6);for(const[x,l]of[[296,40],[328,56],[360,34]])for(const b of[-1,1]){pole([[x,0],[x,b*l],[x+13,b*l],[x+13,b*(l-10)]],4.4);for(let k=14;k<l-8;k+=12)pole([[x,b*k],[x-8,b*k]],3);px(g,'dd',x+13,b*(l-18),1.6,C(p.k,p.b,p.i))}for(let x=270;x<384;x+=8)dot(g,x,0,1.5,p.i);px(g,'lily',398,0,2.4,C(p.k,p.i,p.a,p.b,p.s),1,1,PI/2);
   for(const b of[-1,1]){px(g,'st',282,b*76,2,C(p.k,p.i,p.a,p.b));px(g,'fl',312,b*80,1.9,C(p.k,p.b,p.a,p.i));px(g,'fl',276,b*30,1.7,C(p.k,p.i,p.a,p.b));px(g,'goat',344,b*80,1.6,C(p.k,p.i,p.a),1,1);px(g,'st',382,b*34,1.8,C(p.k,p.b,p.a,p.i))}
   for(const b of[-1,1]){const Q=mv(st(full([[50,0],[50,-14],[36,-14],[36,-32],[0,-32]]),99),462,b*58);pg(g,Q,p.s,p.k,5);rim(g,Q,[[2,p.b]]);const D=mv(st(full([[30,0],[0,-20]]),4),462,b*58);pg(g,D,p.a,p.k,3);pg(g,mv(D,462*.45,b*58*.45,.55,.55),p.i,p.k,1.4);px(g,'dm',462,b*58,1.3,C(0,p.g,p.b,p.a))}
   for(let i=0;i<14;i++)for(const b of[-1,1])px(g,i&1?'st':'fl',540+i*34,b*(i&1?58:22),1.9,C(p.k,[p.i,p.a,p.b][i%3],p.a,p.g))},s,1);yield;
  yield*edges(g,x0,x1,-135,135,[li(1.4,p.k),slant(10,p.a,[p.i,p.s,p.t2],p.k,14),li(1.2,p.k),[24,T(p.g,.03),120,(g,P,w)=>[p.a,p.s,p.t2].forEach((c,i)=>{const x=-40+i*40;wheel(g,x,0,9.6,10,c,T(c,.06),p.i,p.k);for(const s of[-1,1]){ln(g,[[x+s*20,-9],[x+s*14,-9],[x+s*14,9],[x+s*20,9]],p.k,4);ln(g,[[x+s*20,-9],[x+s*14,-9],[x+s*14,9],[x+s*20,9]],p.a,2.4)}px(g,'dd',x+20,0,1.3,C(p.k,p.b,p.i))})],li(1.2,p.k),[7,p.d,14,(g)=>px(g,'tw',0,0,.85,C(0,p.i,p.b,p.a,p.s))],li(1.4,p.k)])}
][o.v])}};

/* ================= Sauj Bulagh ================= */
designs['sauj-bulagh']={fa:'ساوجبلاغ مهاباد',en:'Sauj Bulagh',from:'Mahabad',type:'sauj-bulagh',like:[1,2,3,4].map(()=>'https://www.jozan.net/oriental-rugs-textiles/persian-rugs/sauj-bulag-rugs/'),tone:['coral','brown','red','navy'],
dyes:[{k:'#1E1010',f:'#6A1E1C',g:'#B5523F',t:'#C26350',u:'#A34636',d:'#7A2222',a:'#C93E3C',b:'#2C5C96',c:'#D59A44',s:'#5C8A78',t2:'#6E3A5C',i:'#EADFC8'},
{k:'#1C0E0A',f:'#4E2419',g:'#4E2419',t:'#5E3024',u:'#401B12',d:'#3C5A4A',a:'#C03A34',b:'#3A6496',c:'#D0A040',s:'#6E8E7A',t2:'#D9929A',i:'#EADFC8'},
{k:'#180C0A',f:'#4A1614',g:'#2E1A17',t:'#3E2420',u:'#22110F',d:'#7A1C20',a:'#D24545',b:'#3A78B8',c:'#D9A648',s:'#6E8A5A',t2:'#8E2430',i:'#EFE4CC'},
{k:'#120F1C',f:'#1F1B2B',g:'#1F1B2B',t:'#2E2940',u:'#161320',d:'#A03A2C',a:'#CC5638',b:'#7FA6C0',c:'#D0A548',s:'#4E7C74',t2:'#6E3A5C',i:'#EADFC8'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,o.v==3,[
 /* a net of hooked diamonds, no two the same */
 function*(x0,x1){const A=62,B=66,V='#8A2036',O2='#D9763A',PK='#DE9AA0',BR='#7A3A28',LB='#8DB4C8',NV='#22305C',Q=[[p.b,p.a],[BR,p.c],[NV,p.i],[p.s,PK],[V,LB],['#D88A84',p.t2],[O2,p.k],[p.i,p.a],[p.t2,p.c],[p.a,NV],[p.c,p.b],[LB,V]];g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);
  const Z=Q.map(([f,c],n)=>()=>cell(A*1.04,B*1.04,g=>{const D=[[A/2,0],[0,-B/2],[-A/2,0],[0,B/2]],e=Q[(n+5)%12][1];pg(g,D,f,p.k,1.6);rim(g,mv(D,0,0,.88,.88),[[1.7,e]]);const L=(P,w=3.6)=>{ln(g,P,p.k,w+1.6,'square');ln(g,P,c,w,'square')};
    for(const pass of[0,1])for(let i=0;i<4;i++)at(g,0,0,i*PI/2,g=>{const l=i%2?17:15.5,P=[[0,0],[l,0]],k=pass?c:p.k,z=pass?3.4:5.2;ln(g,P,k,z,'square');for(const s of[-1,1])ln(g,[[l-6,0],[l-6,s*7],[l,s*7]],k,z*.8,'square')});
    pg(g,st(full([[7,0],[0,-7]]),1.8),f,p.k,1.2);px(g,'dd',0,0,1.6,{1:e,2:c});for(const a of[-1,1])for(const b of[-1,1]){g.fillStyle=e;g.fillRect(a*11.5-1.5,b*12-1.5,3,3)}})),M={};
  let n=0;for(let j=-4;j<=4;j++){for(let i=ceil(x0/A)-1;i*A<x1+A;i++){const x=i*A+(j&1?A/2:0),y=j*B/2,k=(((i*5+j*7+((i*i+j*3)%4))%12)+12)%12;(M[k]=M[k]||Z[k]()).lay(g,x,y)}yield}
  yield*edges(g,x0,x1,-135,135,[li(1.4,p.k),[10,p.i,44,(g,P,w)=>{ln(g,[[-22,2.6],[-11,-2.6],[0,2.6],[11,-2.6],[22,2.6]],p.k,3.4);ln(g,[[-22,2.6],[-11,-2.6],[0,2.6]],p.a,2.1);ln(g,[[0,2.6],[11,-2.6],[22,2.6]],p.b,2.1);for(const x of[-11,11])dot(g,x,2.4,1.3,p.s)}],li(1.2,p.k),[24,p.d,168,(g,P,w)=>[p.b,p.s,p.c].forEach((c,i)=>{const x=-56+i*56;wheel(g,x,0,8.8,8,PK,T(PK,-.05),p.a,p.k);saw(g,x+14,9,22,-.75,4.6,c,T(c,-.08),p.k,4);px(g,'s',x+41,3,1.35,C(p.k,p.i,0));px(g,'dd',x+13,-7,1.3,C(p.k,p.i,p.a));px(g,'dd',x+30,8,1.3,C(p.k,p.c,p.a))})],li(1.2,p.k),[7,'#B5B45A',12,(g)=>ln(g,[[-6,1.8],[0,-1.8],[6,1.8]],p.a,1.8)],li(1.4,p.k)])},
 /* flowers in pairs, the garden in the border */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.8);ln(g,[[x0,0],[x1,0]],p.k,4);ln(g,[[x0,0],[x1,0]],p.b,2);for(let x=ceil(x0/9)*9;x<x1;x+=9)for(const b of[-1,1])ln(g,[[x,0],[x+5,b*5]],(x/9)&1?p.a:p.c,1.2);
  const N=62,fl=[g=>{wheel(g,0,0,19,8,p.b,p.a,p.i,p.k)},g=>{at(g,0,0,PI/2,g=>fan(g,0,0,20,0,p.i,p.a,p.b,p.k))},g=>{for(let i=0;i<8;i++)at(g,0,0,i*PI/4,g=>pg(g,[[3,-3],[20,0],[3,3]],[p.i,p.a,p.i,p.b][i%4],p.k,2));px(g,'dm',0,0,1.7,C(p.k,p.c,p.a,p.i))},g=>{const O=st(full([[21,0],[14,-14],[0,-16]]),3);pg(g,O,T(p.b,-.14),p.k,3);for(let i=0;i<12;i++)dot(g,cos(i*TAU/12)*13,sin(i*TAU/12)*10.5,1.5,p.i);px(g,'dm',0,0,1.7,C(0,p.a,p.i,p.c))}].map(f=>cell(52,52,f));yield;
  const seq=[0,1,2,3];for(let i=ceil(x0/N)-1;i*N<x1+N;i++)for(const b of[-1,1]){const k=((i%4)+4)%4;fl[seq[k]].lay(g,i*N+N/2,b*52,1,b);const x=i*N,c=[p.b,p.c,p.a][((i%3)+3)%3];ln(g,[[x-14,b*50],[x+16,b*50]],p.k,3);ln(g,[[x-14,b*50],[x+16,b*50]],c,1.6);for(let m=0;m<5;m++)for(const s of[-1,1]){ln(g,[[x-9+m*5,b*50],[x-6+m*5,b*50+s*(9-m*1.4)]],c,1.5)}px(g,'st',x,b*24,1.35,C(p.k,[p.i,p.t2,p.c][((i%3)+3)%3],p.a,p.b));px(g,'dd',x+N/2,b*23,1.5,C(p.k,p.c,p.a));px(g,'dd',x+16,b*32,1.2,{1:p.i,2:p.a});px(g,'dd',x-18,b*34,1.2,{1:p.s,2:p.i})}yield;
  const med=cell(150,104,g=>{const O=contour(56,38,4,.34,1.6);for(const a of[-1,1])for(const b of[-1,1]){ln(g,[[a*34,b*22],[a*56,b*42]],p.k,4);ln(g,[[a*34,b*22],[a*56,b*42]],p.a,2.2);px(g,'bell',a*60,b*44,1.6,C(p.k,p.i,p.a,0,p.s),1,-b)}pg(g,O,p.c,p.k,7);rim(g,O,[[4.4,p.a],[1.4,p.k]]);rim(g,mv(O,0,0,.76,.76),[[1,p.k]]);for(const s of[-1,1]){at(g,s*30,0,s*PI/2,g=>fan(g,0,0,11,0,p.a,p.i,p.b,p.k));for(const b of[-1,1]){cleaf(g,s*10,b*12,26,s>0?b*.25:PI-b*.25,-s*b*.4,3.6,p.s,T(p.s,-.07),p.k);px(g,'fl',s*12,b*23,1.2,C(p.k,p.b,p.i,p.a))}}wheel(g,0,0,13,8,p.a,p.i,p.b,p.k)});
  for(const s of[-1,1]){med.lay(g,s*222,0);med.lay(g,s*594,0)}yield;
  yield*edges(g,x0,x1,-135,135,[li(1.4,p.k),vine(8,p.b,p.d,[p.c,p.c,p.a],p.k,14),li(1.2,p.k),[36,p.d,216,(g,P,w)=>{for(const[i,c]of[[-1,p.a],[0,p.c],[1,'#6E9AC0']]){const x=i*72-18;at(g,x,0,0,g=>{const S=[];for(let k=0;k<16;k++)S.push([cos(k*TAU/16)*(k&1?10:15.5),sin(k*TAU/16)*(k&1?10:15.5)]);pg(g,S,c,p.k,2.6);dot(g,0,0,7,p.k);dot(g,0,0,5.8,p.i);px(g,'dd',0,0,1.5,{1:c,2:p.k})});
     const X=x+36;pg(g,[[X-15,-15],[X+15,-15],[X+15,15],[X-15,15]],T(p.d,-.07),T(p.d,.13),1.4);for(let a=0;a<4;a++)for(let b=0;b<4;b++){const u=X-10.5+a*7,v=-10.5+b*7;ln(g,[[u,v+3],[u,v]],p.s,1.1);dot(g,u,v-.6,1.9,(i+3)%2?p.i:p.t2)}for(const z of[-1,1]){ln(g,[[x+z*0+18.4,-17],[x+18.4,17]],T(p.d,.1),1)}}}],li(1.2,p.k),[10,p.i,52,(g)=>{px(g,'fl',-13,0,1.05,C(0,p.a,p.k,p.c));px(g,'bird',13,0,.86,C(0,p.a,p.b,p.k));px(g,'dd',0,0,1,C(0,p.b,p.a));px(g,'dd',26,0,1,C(0,p.b,p.a));px(g,'dd',-26,0,1,C(0,p.b,p.a))}],li(1.4,p.k)])},
 /* flaming palmettes over a rain of sparks */
 function*(x0,x1){g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);const sp=wrap(36,28,g=>{for(const[x,y]of[[-9,-7],[9,7],[0,0],[-9,7],[9,-7]]){const X=x*1,Y=y;ln(g,[[X-5,Y+3.2],[X+1,Y-1]],T(p.a,-.16),1.1);g.fillStyle=(x+y)%4?p.a:T(p.a,-.05);g.beginPath();g.ellipse(X+2.6,Y-2,2.9,1.8,-.6,0,TAU);g.fill()}});tile(g,sp,36,28,x0,x1,-95,95);yield;
  const flame=(g,r,c1,c2,c3)=>{const F=(z,c,k)=>{g.beginPath();g.moveTo(-r*.95*z,0);g.bezierCurveTo(-r*.7*z,-r*.2*z,-r*.62*z,-r*.86*z,r*.1*z,-r*.84*z);g.lineTo(r*.16*z,-r*.66*z);g.bezierCurveTo(r*.55*z,-r*.78*z,r*.62*z,-r*.4*z,r*.62*z,-r*.34*z);g.bezierCurveTo(r*.8*z,-r*.34*z,r*.88*z,-r*.12*z,r*1.1*z,0);g.bezierCurveTo(r*.88*z,r*.12*z,r*.8*z,r*.34*z,r*.62*z,r*.34*z);g.bezierCurveTo(r*.62*z,r*.4*z,r*.55*z,r*.78*z,r*.16*z,r*.66*z);g.lineTo(r*.1*z,r*.84*z);g.bezierCurveTo(-r*.62*z,r*.86*z,-r*.7*z,r*.2*z,-r*.95*z,0);g.closePath();ink(g,c,k,2.6)};
    F(1.16,p.g,p.g);F(1,c1,p.k);F(.72,c3,p.k);F(.52,c2,p.k);for(const s of[-1,1])ln(g,[[-r*.6,0],[-r*.86,s*r*.42]],p.s,2);dot(g,0,0,r*.12,p.i)};
  const cs=[[p.a,p.b,p.t2],[p.a,p.c,p.t2],[p.a,p.t2,p.i],[p.i,p.a,p.b],[p.s,p.c,p.a],[p.b,p.a,p.i]],Z=cs.map(c=>cell(62,62,g=>flame(g,21,...c)));yield;
  const N=58,ord=[0,1,2,0,3,1,0,2,5,1,0,4],clear=(x,y)=>![-190,178,362,546,730].some(X=>{const u=(x-X+y)*.7071,v=abs(x-X-y)*.7071;return u>18&&u<140&&v<34});for(let i=ceil(x0/N)-1;i*N<x1+N;i++)for(const b of[-1,1]){if(clear(i*N,72))Z[ord[((i%12)+12)%12]].lay(g,i*N,b*72,1,b);if(clear(i*N+N/2,36))Z[ord[((i*5+7)%12+12)%12]].lay(g,i*N+N/2,b*36,1,b)}yield;
  // the tree on the axis and its feathered arms
  ln(g,[[x0,0],[x1,0]],p.k,6);ln(g,[[x0,0],[x1,0]],p.b,3.6);ln(g,[[x0,0],[x1,0]],p.a,1.4);
  const arms=(X,c1,c2)=>{for(const b of[-1,1])at(g,X,0,b*PI/4,g=>{const n=11,l=112;for(let i=0;i<n;i++)for(const s of[-1,1]){const x=8+i*9.6,z=(17-i*.75);pg(g,[[x,0],[x+z*.55,s*z],[x+z*.55+7,s*z],[x+8,0]],i&1?c1:c2,p.k,1.8)}ln(g,[[0,0],[l+8,0]],p.k,5);ln(g,[[0,0],[l+8,0]],p.i,2.4);px(g,'dm',l+12,0,2,C(p.k,p.i,p.a,p.b))})};
  for(const[X,a,b]of[[178,p.s,p.c],[362,p.b,p.i],[546,p.s,p.c],[730,p.b,p.i],[-190,p.s,p.c]])if(X<x1&&X>x0-60)arms(X,a,b);
  const axis=[[p.a,p.b,p.i],[p.i,p.a,p.b],[p.a,p.c,p.b]];for(let i=-2;i<9;i++){const X=88+i*92;if(X>x1+40)break;at(g,X,0,0,g=>flame(g,i&1?21:27,...axis[(i+3)%3]))}
  for(let i=ceil(x0/92)-1;i*92<x1;i++)px(g,'st',i*92+134,0,1.5,C(p.k,p.i,p.a,p.b));yield;
  yield*edges(g,x0,x1,-135,135,[li(1.6,p.b),li(1,p.k),vine(8,'#A89A48',p.k,[p.a,p.b,p.i],p.k,16),li(1.2,p.k),[19,p.d,126,(g,P,w)=>[p.i,p.c,'#DE9AA0'].forEach((c,i)=>{const x=-42+i*42;saw(g,x-14,7,22,-.68,4.4,c,T(c,-.08),p.k,4);px(g,'s',x+14,0,1.35,C(p.k,p.b,0));px(g,'dd',x+4,6,1.2,C(0,p.c,p.a));px(g,'dd',x-12,-6,1.2,C(0,p.i,p.a))})],li(1.2,p.k),vine(8,p.i,p.k,[p.a,p.b,p.b],p.k,16),li(1.4,p.k)])},
 /* the grand herati under one yellow medallion */
 function*(x0,x1,y0,y1){const A=128,B=104,L=[p.a,p.c,p.s,p.i];g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.6);
  const c=n=>wrap(A,B,g=>{const a=40,b=33;for(const[z,l]of[[3.8,p.k],[2.2,p.t2]]){ln(g,[[a,0],[0,-b],[-a,0],[0,b],[a,0],[0,-b]],l,z);ln(g,[[-A/2,-B/2],[-a*.5,-b*.5]],l,z*.8);ln(g,[[A/2,-B/2],[a*.5,-b*.5]],l,z*.8);ln(g,[[-A/2,B/2],[-a*.5,b*.5]],l,z*.8);ln(g,[[A/2,B/2],[a*.5,b*.5]],l,z*.8)}let m=n;
    for(const s of[-1,1])for(const t of[-1,1]){const f=L[m++%4];cleaf(g,s*17,t*40,50,s>0?(t>0?-.5:.5):PI+(t>0?.5:-.5),s*t*.48,6.4,f,T(f,-.09),p.k);px(g,'dd',s*24,t*6,1.3,C(p.k,p.i,p.a));px(g,'fl',s*14,t*18,1,C(p.k,p.c,p.a,p.i));px(g,'bell',s*56,t*17,1.4,C(p.k,p.i,p.a,0,p.s),1,t);px(g,'dd',s*40,t*44,1.4,C(p.k,p.b,p.i))}
    px(g,'st',0,0,2.6,C(p.k,p.i,p.a,p.b));fan(g,A/2,B/2,15,0,p.a,p.b,p.i,p.k,p.s);for(const s of[-1,1]){fan(g,s*a,0,10.5,s*PI/2,p.a,p.i,p.b,p.k,p.s);fan(g,0,s*b,10,s>0?PI:0,p.b,p.a,p.i,p.k)}wheel(g,A/2,0,8,8,p.a,p.a,p.i,p.k);wheel(g,0,B/2,8,8,p.b,p.b,p.a,p.k)});const Z=[c(0),c(1),c(3)];yield;
  for(let j=ceil(y0/B)-1;j*B<y1+B;j++)for(let i=ceil(x0/A)-1;i*A<x1+A;i++)Z[((i+j*2)%3+3)%3].lay(g,i*A,j*B);yield;
  const y=max(-240,min(0,0)),R=228,M=polar(R,t=>.93+.07*abs(cos(t*8))**.7),q={...p,g:p.c,a:p.a,b:p.i,c:p.s,s:p.t2,t2:p.s,d:p.g};inn(g,M,p.c,g=>under(g,-R,-R,2*R,2*R,{t:T(p.c,.04),u:T(p.c,-.06)},3,.9));
  const S=r=>{const P=[];for(let i=0;i<16;i++){const a=i*PI/8+PI/8*0,z=i&1?r*.765:r;P.push([z*cos(a),z*sin(a)])}return P},I=S(170);const Y=min(R,ceil(max(-y0,y1)));const f=field(R,Y,k=>{trace(k,M);k.fill();k.globalCompositeOperation='destination-out';bands(k,M,[[14,'#000']]);trace(k,I);k.fill();bands(k,I,[[12,'#000']])},q,{seed:4,scale:1,big:.9});yield;yield*quarter(g,x0,x1,y0,y1,R,Y,f);
  rim(g,M,[[10,p.k],[7.6,p.b],[3.6,p.k],[2,p.i]]);pg(g,I,p.a,p.k,8);rim(g,I,[[5,p.i],[2,p.k]]);inn(g,I,0,g=>{under(g,-170,-170,340,340,{t:T(p.a,.05),u:T(p.a,-.06)},2,.8);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,g=>{fan(g,142,0,14,PI/2,p.i,p.g,p.c,p.k,p.s);wheel(g,108,0,10,8,p.g,p.g,p.i,p.k)});wheel(g,0,0,80,16,p.i,p.k,p.a,p.k)});yield;
  // the four corners answer in the same yellow
  const e=polar(1,t=>1),cr=[];for(let i=0;i<=60;i++){const t=i/60*PI/2,z=.93+.07*abs(sin(t*7))**.7;cr.push([-150*cos(t)*z,76*sin(t)*z])}
  const Cx=520,X9=max(x1,-x0);let cf=0;for(const s of[-1,1])for(const b of[-1,1]){const by=b<0?y0+31:y1-31;if((s>0?x1:-x0)<Cx-150)continue;const P=[...cr.map(([a,d])=>[s*(Cx+a),by-b*d]),[s*(Cx+600),by-b*76],[s*(Cx+600),by]];inn(g,P,p.c,g=>under(g,x0,y0,x1-x0,y1-y0,{t:T(p.c,.04),u:T(p.c,-.06)},3,.9));rim(g,P,[[8,p.k],[6,p.b],[3,p.k],[1.4,p.i]]);g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();g.translate(s*(Cx-150),by);g.scale(s,-b);const w=min(620,ceil(X9-Cx+150));if(!cf)cf=field(max(20,w),97,k=>{k.fillStyle='#000';trace(k,[...cr.map(([a,d])=>[a+150,d]),[750,76],[750,0]]);k.fill();k.globalCompositeOperation='destination-out';bands(k,cr.map(([a,d])=>[a+150,d]).concat([[750,76],[750,140],[-90,140],[-90,0]]),[[13,'#000']])},q,{sym:0,seed:3,scale:1.15});yield;for(let i=0;i<cf.length;i++){cf[i](g);if(i%90==89)yield}g.restore()}yield;
  yield*edges(g,x0,x1,y0,y1,[li(2,p.a),li(1,p.k),seeds(6,p.i,[p.g,p.a],0,9,'fl'),li(1,p.k),vine(13,p.d,p.k,[p.b,p.c,p.i],p.k,22),li(1,p.k),seeds(6,p.i,[p.g,p.a],0,9,'fl'),li(1.4,p.k)])}
][o.v])}};

/* ================= Silk Heriz ================= */
designs['silk-heriz']={fa:'هریس ابریشمی',en:'Silk Heriz',from:'Heris',type:'silk-heriz',like:['https://www.azerbaijanrugs.com/guide/heriz/antique_heriz_rug47.htm',null,'https://www.azerbaijanrugs.com/guide/heriz/antique_heriz_rug34.htm','https://www.claremontrug.com/antique-oriental-rugs-carpets/persian/neutral/heriz-silk-northwest-persian-6383'],tone:['gold',null,'ivory','copper'],
dyes:[{k:'#1E1418',f:'#6E2A22',g:'#D3A85A',t:'#DDB76E',u:'#C79B4C',d:'#24304A',a:'#B23C2E',b:'#24304A',c:'#EADBB4',s:'#4E5A44',t2:'#7E8A62',i:'#F0E4C2'},null,
{k:'#22161A',f:'#7A3420',g:'#E7DCC1',t:'#EEE5CE',u:'#DACDAE',d:'#A65636',a:'#A9472F',b:'#1F5672',c:'#C9A05A',s:'#5E7A5A',t2:'#7FA3AE',i:'#F2E9D2'},
{k:'#1E1014',f:'#742A1C',g:'#A9472F',t:'#B5563E',u:'#9A3E28',d:'#1F5672',a:'#C2A263',b:'#22304A',c:'#E0A08A',s:'#6E7A4E',t2:'#8A6A3A',i:'#EFE2C4'}],
draw:function*(g,w,h,p,o){yield*lay(g,w,h,o,o.v==0||o.v==1,[
 /* vase-carpet blossoms on a thin black lattice */
 function*(x0,x1,y0,y1){g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.7);const A=212,B=152,q={...p,a:p.a,b:p.c,c:p.b,d:p.b,s:p.s};
  const leafy=(g,x,y)=>{const S=st(full([[25,0],[25,-12],[13,-24],[0,-24]]),4);for(let i=0;i<8;i++)leaf(g,x+cos(i*PI/4)*18,y+sin(i*PI/4)*18,17,i*PI/4,.4,q,p.s);pg(g,mv(S,x,y,.86,.86),p.b,p.k,2.6);rim(g,mv(S,x,y,.68,.68),[[1.2,p.c]]);wheel(g,x,y,11,8,p.a,p.a,p.c,p.k)};
  const sunf=(g,x,y,r)=>{for(let i=0;i<16;i++)at(g,x,y,i*TAU/16,g=>{petal(g,r,r*.17,r*.5);ink(g,i&1?p.a:p.c,p.k,1.4)});dot(g,x,y,r*.66,p.k);for(let i=0;i<12;i++){const t=i*TAU/12;g.beginPath();g.arc(x+cos(t)*r*.52,y+sin(t)*r*.52,r*.11,0,TAU);g.fillStyle=p.g;g.fill()}rosette(g,x,y,r*.4,8,q,0,0)};
  const big=(g,x,y,r,v,a=-PI/2)=>{for(let i=0;i<9;i++)at(g,x,y+r*.12,a+(i-4)*.52,g=>{heart(g,r*1.12,r*.21,r*.2);ink(g,v?p.c:p.a,p.k,2)});palmette(g,x,y,r*.86,a,v?{...q,a:p.b,b:p.a}:{...q,a:p.c,b:p.a},0)};
  const S=(g,P)=>{ln(g,P,p.k,1.7)};
  const art=g=>{S(g,[[0,-B/2],[0,B/2]]);S(g,[[A/2,-B/2],[A/2,B/2]]);S(g,[[-A/2,0],[A/2,0]]);S(g,[[-A/2,B/2],[A/2,B/2]]);S(g,[[0,B/2],[A/2,0],[0,-B/2],[-A/2,0],[0,B/2]]);
    for(const s of[-1,1])for(const t of[-1,1]){const X=s*A/4,Y=t*B/4;rosette(g,X,Y,11,10,q,0,t>0?0:2);for(const z of[-1,1]){leaf(g,X+z*9,Y-z*s*t*8,15,atan2(-z*s*t*B/2,z*A/2),.6,q,p.s)}rosette(g,s*A*.12,t*B*.36,6,8,q,0,1);rosette(g,s*A*.38,t*B*.13,6.4,8,q,0,0);rosette(g,s*A*.38,t*B*.38,5,6,q,0,2);leaf(g,s*A*.12,t*B*.12,13,s>0?-.6*t:PI+.6*t,.6,q,p.t2);rosette(g,s*A*.13,t*B*.13,5,6,q,0,1);leaf(g,s*A*.3,t*B*.4,13,s>0?.5*t:PI-.5*t,-.6,q,p.t2);leaf(g,s*4,t*B*.3,14,-PI/2+s*.8,s*.7,q,p.s);leaf(g,s*(A/2-4),t*B*.3,14,-PI/2-s*.8,-s*.7,q,p.s)}
    big(g,A/2,4,30,0);sunf(g,0,0,25);leafy(g,A/2,B/2);big(g,0,B/2+3,25,1)},c=wrap(A,B,art);yield;const fl=four4(A,B,filler(A,B,art,{...q,a:T(p.g,-.17),b:T(p.g,.09),c:T(p.a,.03)},{seed:9,scale:.8,big:0,fill:.5}));yield;
  tile(g,fl,A,B,x0,x1,y0,y1,106,0);tile(g,c,A,B,x0,x1,y0,y1,106,0);yield;
  const car=(g,x,W,H)=>{const O=mv(contour(W,H,3,.36,1.5),x,0);pg(g,O,p.c,p.k,2.6);rim(g,O,[[1,p.g]]);for(const s of[-1,1]){scroll(g,x,0,s>0?-.5:PI-.5,22,s*.1,p.k,1.3);scroll(g,x,0,s>0?.5:PI+.5,22,-s*.1,p.k,1.3);px(g,'dd',x+s*W*.72,0,1,C(0,p.a,p.g))}px(g,'dd',x,0,1.2,C(0,p.a,p.g))};
  const st1=[6,p.k,14,(g)=>{px(g,'fl',-3.5,0,.6,C(0,p.c,p.a));px(g,'fl',3.5,0,.6,C(0,p.a,p.c))}];
  yield*edges(g,x0,x1,y0,y1,[li(2,p.a),st1,li(1,p.g),[26,'#6E2A22',118,(g,P,w)=>{car(g,0,37,9.6);for(const x of[-59,59]){wheel(g,x,0,10,8,p.g,T(p.g,-.06),p.a,p.k)}for(const s of[-1,1])for(const t of[-1,1])leaf(g,s*42,t*7,9,s>0?0:PI,.5,q,p.t2)}],li(1,p.g),st1,li(1.4,p.k)])},
 /* the red tree between columns */
 function*(x0,x1,y0,y1){const Lb='#7FA3AE',q={...p,a:p.b,b:p.i,c:p.a,d:p.d};g.fillStyle=p.g;g.fillRect(x0,y0,x1-x0,y1-y0);under(g,x0,y0,x1-x0,y1-y0,p,3,.8);
  // on a narrow sheet the tree stands smaller, below the centre
  const N0=[x0,x1,y0,y1],nar=x1-x0<300;g.save();if(nar){const z=.56,D=y1-92;g.translate(0,D);g.scale(z,z);x0/=z;x1/=z;y0=-215;y1=(y1-D)/z}const X=max(x1,-x0);
  const br=(P,w0,w1,c=p.a)=>{const n=P.length-1,U=[],D=[];for(let i=0;i<=n;i++){const a=P[max(0,i-1)],b=P[min(n,i+1)],t=atan2(b[1]-a[1],b[0]-a[0]),z=(w0+(w1-w0)*i/n)/2;U.push([P[i][0]-sin(t)*z,P[i][1]+cos(t)*z]);D.push([P[i][0]+sin(t)*z,P[i][1]-cos(t)*z])}const O=[...U,...D.reverse()];pg(g,O,c,p.k,2.6);ln(g,P,T(c,-.09),max(.8,w1*.4))},bez=(a,b,c,d)=>Array.from({length:19},(_,i)=>{const t=i/18,u=1-t;return[0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k])});
  // light blue shoulders outside a scalloped frame
  const e=[[258,y0],[312,y0+44],[372,y0+58],[402,-24],[402,24],[372,y1-58],[312,y1-44],[258,y1]],sc=[];for(let i=0;i<e.length-1;i++){const[a,b]=e[i],[c,d]=e[i+1],l=hypot(c-a,d-b),n=max(1,round(l/15));for(let k=0;k<n;k++)for(let m=0;m<6;m++){const t=(k+m/6)/n,z=-sin(PI*m/6)*4;sc.push([a+(c-a)*t-(d-b)/l*z,b+(d-b)*t+(c-a)/l*z])}}sc.push(e[7]);
  for(const s of[1,-1]){if(nar||(s>0?x1:-x0)<260)continue;g.save();g.scale(s,1);const P=[...sc,[X+30,y1],[X+30,y0]];inn(g,P,Lb,g=>under(g,250,y0,X,y1-y0,{t:T(Lb,.05),u:T(Lb,-.05)},4,.8));yield;const v=field(X-250,ceil(y1-y0),k=>{k.translate(-250,-y0);trace(k,P);k.fill();k.globalCompositeOperation='destination-out';bands(k,P,[[12,'#000']])},{...p,g:Lb,a:p.a,b:p.i,c:p.c,s:p.a,t2:T(p.a,-.05),d:p.d},{sym:0,seed:6,scale:1.05,big:.5,fill:.4});yield;g.save();g.translate(250,y0);yield*play(g,v,45);g.restore();yield;for(const[z,c]of[[7,p.k],[5,p.a],[2.6,p.k],[1.2,p.i]])ln(g,sc,c,z);g.restore();yield}
  for(const s of[1,-1])at(g,0,0,0,g=>{
   // boughs: two heavy, two thinner, two at the top
   const T1=[];const tw=(x,y,a,l,v)=>{const P=bez([x,y],[x+cos(a)*l*.4,y+sin(a)*l*.4],[x+cos(a+.4)*l*.8,y+sin(a+.4)*l*.8],[x+cos(a+.2)*l,y+sin(a+.2)*l]);br(P,3,1.6);const E=P[18];for(const[i,k]of[[6,1],[10,-1],[14,1]])leaf(g,P[i][0],P[i][1],14,a+k*.9,k*.7,q,k>0?p.s:p.c);v==2?plume(E[0],E[1],a):palmette(g,E[0],E[1],v?11:13,a,v?{...q,a:p.b}:{...q,a:p.b,b:p.a},v)},plume=(x,y,a)=>{for(let i=-3;i<=3;i++)for(const[z,c]of[[3,p.k],[1.7,p.t2]]){g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+cos(a)*10+i*5,y-6,x+i*8,y+26-abs(i)*3);g.strokeStyle=c;g.lineWidth=z;g.stroke()}};
   const b1=bez([8,96],[130,110],[196,104],[266,-30]),b2=bez([8,10],[90,16],[150,-6],[206,-86]),b3=bez([4,-60],[40,-70],[60,-90],[40,-130]);
   br(b3,14,6);br(b2,17,5);
   tw(...b2[9],-1.6,40,0);tw(...b2[13],-.1,34,1);tw(...b2[16],-1.9,24,1);
   // the pale column stands across the lower bough
   br(b1,30,7);tw(...b1[7],-1.5,38,0);tw(...b1[10],-1.75,46,1);tw(...b1[11],.1,56,0);tw(...b1[13],-.35,46,1);tw(...b1[15],-2.4,40,2);tw(...b1[17],-.7,34,0);palmette(g,268,-36,16,-PI/2,{...q,a:p.b,b:p.a},0);palmette(g,208,-90,12,-PI/2,{...q,a:p.b,b:p.a},0);
   const cx=342;pg(g,[[cx-8,-46],[cx+8,-46],[cx+8,84],[cx-8,84]],p.i,p.k,2.6);for(const x of[-3,2.5])ln(g,[[cx+x,-42],[cx+x,80]],p.u,1.6);for(const[y,w]of[[-46,13],[-52,17],[-58,12],[66,11],[84,13],[92,17],[99,21]]){pg(g,[[cx-w,y-3],[cx+w,y-3],[cx+w,y+3],[cx-w,y+3]],y%4?p.c:p.i,p.k,2)}
   for(const z of[-1,1]){curve(g,cx,-60,cx+z*30,-74,cx+z*10,-88,p.a,p.k,2.2);curve(g,cx,-60,cx-z*14,-76,cx+z*22,-94,p.a,p.k,1.8);rosette(g,cx+z*24,-92,6,8,{...q,a:p.a},0,0)}
   for(const[x,y]of[[300,40],[304,84],[232,96],[180,-40],[238,-58],[296,-70]])rosette(g,x,y,6,8,q,0,0)},s,1);yield;
  const tr=Array.from({length:19},(_,i)=>{const t=i/18;return[0,112-t*190]});br(tr,96,26);pg(g,[[-15,112],[15,112],[15,92],[-15,92]],p.i,p.k,2);g.restore();[x0,x1,y0,y1]=N0;
  yield*edges(g,x0,x1,y0,y1,[li(1.4,p.k),[5,p.a,12,(g)=>px(g,'fl',0,0,.55,C(0,p.i,p.g))],li(1,p.k),[19,p.d,84,(g,P,w)=>{[p.c,p.i].forEach((c,i)=>{const x=-21+i*42;wheel(g,x,0,8,10,c,T(c,-.07),p.a,p.k);saw(g,x+11,6.5,24,-.55,3.6,p.a,T(p.a,.08),p.k,5)})}],li(1,p.k),[5,p.a,12,(g)=>px(g,'fl',0,0,.55,C(0,p.i,p.g))],li(1.4,p.k)])},
 /* the garden seen from above */
 function*(x0,x1){const N=236,Y=94,W=p.t2,cols=[[p.a,p.i],[p.b,p.c],[p.c,p.a],[p.s,p.i],[p.i,p.a],['#22304A',p.c],['#8A3A34',p.t2],[p.t2,p.a]];g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);
  const PW=N-30,PH=Y-13,bw=PW/2-5,bh=PH/2-5;
  const bed=([f,c],n)=>cell(bw+4,bh+4,g=>{const q={...p,g:f,a:c,b:n%2?p.i:p.c,c:p.a==f?p.c:p.a,s:okl(f)[0]>.6?p.s:T(p.s,.14),t2:T(p.s,.05),d:p.k};pg(g,[[-bw/2,-bh/2],[bw/2,-bh/2],[bw/2,bh/2],[-bw/2,bh/2]],f,p.k,2);rim(g,[[-bw/2+3,-bh/2+3],[bw/2-3,-bh/2+3],[bw/2-3,bh/2-3],[-bw/2+3,bh/2-3]],[[.9,c]]);
    for(const s of[-1,1]){ln(g,[[0,0],[s*bw*.36,0]],q.s,1.4);for(const t of[-1,1]){curve(g,s*8,0,s*bw*.2,t*2,s*bw*.24,t*bh*.27,q.s,p.k,1.1);rosette(g,s*bw*.25,t*bh*.27,5,8,q,0,(n+(t>0?1:0))%3);leaf(g,s*bw*.13,0,11,s>0?t*.7:PI-t*.7,.6,q,q.s);leaf(g,s*bw*.4,t*bh*.24,10,s>0?t*.5:PI-t*.5,.6,q,q.t2);rosette(g,s*6,t*bh*.33,3.4,6,q,0,2)}if(n%2)palmette(g,s*bw*.38,0,8,s>0?0:PI,q,0);else at(g,s*bw*.38,0,s*PI/2,g=>{g.beginPath();g.moveTo(0,8);g.bezierCurveTo(6,3,4,-6,0,-11);g.bezierCurveTo(-4,-6,-6,3,0,8);ink(g,q.s,p.k,1.6);ln(g,[[0,6],[0,-7]],q.a,.9)})}wheel(g,0,0,8.4,8,c,q.b,q.c,p.k)});
  const Z=cols.map(bed);yield;
  // channels: water in fine waves, with small cartouches laid across
  const wav=(vert)=>{const L=48,H=17,c=cell(L,H,g=>{g.fillStyle=p.b;g.fillRect(-L/2,-H/2,L,H);for(let j=-1;j<=1;j++)for(const[z,l,d]of[[1.7,W,0],[.8,p.i,1.7]]){g.beginPath();for(let x=-L/2;x<=L/2;x+=1.5){const y=j*5.2+d*.5+sin((x/12+j*.33)*TAU)*1.9;x==-L/2?g.moveTo(x,y):g.lineTo(x,y)}g.strokeStyle=l;g.lineWidth=z;g.stroke()}g.fillStyle=p.k;g.fillRect(-L/2,-H/2,L,1.3);g.fillRect(-L/2,H/2-1.3,L,1.3);g.fillStyle=p.i;g.fillRect(-L/2,-H/2+1.3,L,1);g.fillRect(-L/2,H/2-2.3,L,1)});return c},w1=wav();
  const car=(g,x,y,a,n)=>at(g,x,y,a,g=>{const O=contour(29,10.5,3,.36,1.6);pg(g,O,n?p.i:p.a,p.k,3);rim(g,O,[[1.1,n?p.a:p.c]]);if(n){for(const s of[-1,1]){scroll(g,0,0,s>0?-.5:PI-.5,17,s*.12,p.b,1.2);scroll(g,0,0,s>0?.5:PI+.5,17,-s*.12,p.b,1.2)}px(g,'dd',0,0,1.2,C(0,p.a,p.c))}else{rosette(g,0,0,6,8,{...p,a:p.i,b:p.c},0,0);for(const s of[-1,1])leaf(g,s*6,0,13,s>0?0:PI,.3,p,T(p.s,.1))}});
  for(let x=ceil(x0/48)-1;x*48<x1+48;x++){w1.lay(g,x*48,0)}const V0=N/2+92;const vs=[];for(let i=-6;i<6;i++){const X=V0+i*N;if(X>x0-20&&X<x1+20)vs.push(X)}
  for(const X of vs){g.save();g.beginPath();g.rect(X-9,-Y,18,2*Y);g.clip();for(let i=-3;i<=3;i++)at(g,X,i*48,PI/2,g=>w1.lay(g,0,0));g.restore();for(const b of[-1,1])car(g,X,b*50,PI/2,1)}yield;
  for(const X of vs){const P=mv(octo(21),X,0);pg(g,P,p.i,p.k,4);rim(g,P,[[2,p.a]]);wheel(g,X,0,14,8,p.a,p.c,p.b,p.k);for(const s of[-1,1])car(g,X+s*64,0,0,s>0?1:0);car(g,X+N/2,0,0,1)}
  for(let i=-6;i<=6;i++){const X=V0+N/2+i*N;if(X<x0-N||X>x1+N)continue;for(const b of[-1,1]){const yc=b*(8.5+PH/2+2);pg(g,[[X-PW/2-2,yc-PH/2],[X+PW/2+2,yc-PH/2],[X+PW/2+2,yc+PH/2],[X-PW/2-2,yc+PH/2]],p.g,p.k,1.4);for(const s of[-1,1])for(const t of[-1,1]){const n=(((i*3+(s>0?1:0)*2+(t>0?1:0)*5+(b>0?3:0))%8)+8)%8;Z[n].lay(g,X+s*(bw/2+2.5),yc+t*(bh/2+2.2))}px(g,'fl',X,yc,1.5,C(p.k,p.i,p.a,p.c))}}yield;
  yield*edges(g,x0,x1,-135,135,[li(2,p.a),barber(3.6,[p.a,p.i,p.b,p.i],5),li(1,p.k),vine(6,p.i,p.t2,[p.a,p.b,p.c],p.k,14),li(1,p.k),[21,p.d,148,(g,P,w)=>{const q={...p,a:p.i,b:p.c,c:p.b,s:'#4E5E44'};for(const s of[-1,1]){curve(g,s*8,0,s*30,-14,s*44,0,q.s,p.k,1.4);curve(g,s*8,0,s*30,14,s*44,0,q.s,p.k,1.4);rosette(g,s*30,-6.5,3.6,6,q,0,0);rosette(g,s*30,6.5,3.6,6,q,0,1)}for(const x of[0])palmette(g,x-1,0,9,-PI/2,q,0);for(const s of[-1,1]){const O=mv(contour(25,8,3,.36,1.6),s*74,0);pg(g,O,p.i,p.k,2);for(const z of[-1,1]){scroll(g,s*74,0,z>0?-.4:PI-.4,14,z*.13,p.b,1.1);scroll(g,s*74,0,z>0?.4:PI+.4,14,-z*.13,p.b,1.1)}}}],li(1,p.k),vine(5.6,'#C98A68',p.t2,[p.i,p.a,p.b],p.k,14),li(1.4,p.k)])},
 /* the turquoise oval */
 function*(x0,x1){const q={...p,a:p.i,b:p.c,c:p.a,s:p.s,t2:p.t2,d:p.b};g.fillStyle=p.g;g.fillRect(x0,-135,x1-x0,270);under(g,x0,-135,x1-x0,270,p,3,.9);const N=660;
  const ov=(W,H)=>Array.from({length:200},(_,i)=>{const t=i/200*TAU,c=cos(t),s=sin(t);return[W*sign(c)*abs(c)**.86,H*sign(s)*abs(s)**.86]}),sign=v=>v<0?-1:1;
  const O=ov(232,78);
  const oval=(g,F)=>{along(F,13,(x,y,a,i)=>{leaf(g,x,y,17,a-.75,.6,q,p.a);leaf(g,x,y,17,a+PI*.0+.75,-.6,q,T(p.a,-.05))});rim(g,F,[[12,p.k],[10,T(p.a,-.08)],[8,p.a],[3.4,p.k],[1.6,p.i]]);along(F,9,(x,y,a)=>dot(g,x+sin(a)*3.4,y-cos(a)*3.4,.9,p.k))};
  const main=g=>{pg(g,O,p.d,p.k,3);inn(g,O,0,g=>under(g,-240,-80,480,160,{t:T(p.d,.06),u:T(p.d,-.06)},3,.9));oval(g,O);const I=ov(203,56);ln(g,[...I,I[0]],p.s,1.6);along(I,17,(x,y,a,i)=>{leaf(g,x,y,11,a+.9,.7,q,T(p.s,.1));leaf(g,x,y,11,a-.9,-.7,q,T(p.s,.1));rosette(g,x,y,i&1?5.4:7,8,q,0,0)});
   const S=contour(165,38,4,.32,1.6);pg(g,S,p.g,p.k,6);rim(g,S,[[3.6,p.a],[1,p.k]]);for(const s of[-1,1]){palmette(g,s*120,0,16,s>0?0:PI,q,0);palmette(g,s*184,0,10,s>0?0:PI,q,1)}};
  const lob=(W,H)=>{const P=[];for(let i=0;i<64;i++){const t=i/64*TAU,z=1+.16*abs(cos(t*2))**1.4;P.push([W*cos(t)*z,H*sin(t)*z])}return P};
  // halves of the same oval run in under the border; gold shields stand between
  const side=g=>{const F=ov(112,58);for(const b of[-1,1]){at(g,N/2,b*104,0,g=>{pg(g,F,p.d,p.k,3);inn(g,F,0,g=>under(g,-120,-60,240,120,{t:T(p.d,.06),u:T(p.d,-.06)},3,.9));oval(g,F);const I=ov(88,38);ln(g,[...I,I[0]],p.s,1.4);along(I,16,(x,y,a,i)=>{leaf(g,x,y,10,a+.9,.7,q,T(p.s,.1));rosette(g,x,y,6,8,q,0,0)});const S=contour(56,18,3,.3,1.6);pg(g,S,p.g,p.k,4);rim(g,S,[[2,p.a]]);palmette(g,0,-b*4,9,-b*PI/2,q,0)})}};
  const shield=(g,x,y,b,n)=>at(g,x,y,0,g=>{const S=[];for(let i=0;i<=40;i++){const t=i/40*TAU;S.push([31*cos(t)*(1-.12*cos(t*4)),25*sin(t)*(1-.12*cos(t*4))])}pg(g,S,p.a,p.k,5);rim(g,S,[[2.6,p.i],[1,p.k]]);if(n){for(const[r,c]of[[13,p.k],[11.5,p.g],[7.5,p.k],[6.3,p.d]])dot(g,0,0,r,c);for(let i=0;i<8;i++)dot(g,cos(i*PI/4)*9.4,sin(i*PI/4)*9.4,1.2,p.i);dot(g,0,0,2.2,p.i)}else{pg(g,[[-11,13],[11,13],[11,-3],[-11,-3]],p.g,p.k,2);pg(g,[[-14,-3],[14,-3],[9,-9],[-9,-9]],p.b,p.k,2);pg(g,[[-5,-9],[5,-9],[0,-17]],p.g,p.k,1.8);for(const s of[-1,0,1]){g.beginPath();g.arc(s*6.6,4,2.5,PI,0);g.lineTo(s*6.6+2.5,13);g.lineTo(s*6.6-2.5,13);g.closePath();ink(g,p.i,p.k,1)}for(const s of[-1,1])leaf(g,s*14,12,10,s>0?-1.1:PI+1.1,s*.7,q,p.s)}for(const s of[-1,1])rosette(g,s*22,0,4,6,{...q,a:p.g},0,0)});
  const axis=(g,x,s)=>at(g,x,0,0,g=>{ln(g,[[-60,0],[70,0]],p.k,3);ln(g,[[-60,0],[70,0]],p.a,1.6);at(g,-20,0,PI/2,g=>{for(const z of[-1,1]){curve(g,z*3,-14,z*18,-26,z*20,-36,p.s,p.k);rosette(g,z*20,-38,7,8,{...q,a:p.c},0,0);leaf(g,z*10,-20,13,z>0?-.4:PI+.4,z*.7,q,p.s)}g.beginPath();g.moveTo(-6,-13);g.bezierCurveTo(-4,-4,-17,-2,-14,8);g.bezierCurveTo(-12,16,-5,16,-5,20);g.lineTo(5,20);g.bezierCurveTo(5,16,12,16,14,8);g.bezierCurveTo(17,-2,4,-4,6,-13);g.closePath();ink(g,p.a,p.k,2.6);ln(g,[[-12,4],[12,4]],p.g,2);rosette(g,0,5,5,8,{...q,a:p.i},0,0);pg(g,[[-9,20],[9,20],[9,24],[-9,24]],p.d,p.k,1.6)});rosette(g,32,0,17,12,{...q,a:p.c,b:p.i},0,0);for(const b of[-1,1]){leaf(g,18,b*8,18,PI-b*.6,.6,q,p.s);leaf(g,44,b*10,16,b*.6,.6,q,p.s)}},s,1);
  const f=field(N/2,97,k=>{k.fillStyle='#000';k.fillRect(0,0,N/2+1,98);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[32,'#000']]);for(const[W,H,x,y]of[[130,76,N/2,104],[36,30,268,48],[66,22,N/2-10,0]]){k.beginPath();k.ellipse(x,y,W,H,0,0,TAU);k.fill()}},{...q,b:p.c,c:p.a},{seed:8,scale:.72,big:0});yield;
  for(const m of[-1,0,1]){if(m*N>x1+N/2||m*N<x0-N/2)continue;at(g,m*N,0,0,main);yield;for(const a of[1,-1])for(const b of[1,-1]){if(m*N+a*N/4<x0-N/4||m*N+a*N/4>x1+N/4)continue;at(g,m*N,0,0,g=>f.forEach(z=>z(g)),a,b);yield}}
  for(const m of[-2,-1,0,1]){const X=m*N;if(X+N/2<x0-200||X+N/2>x1+200)continue;at(g,X,0,0,side);yield;for(const b of[-1,1]){shield(g,X+N/2-62,b*38,b,b>0);shield(g,X+N/2+62,b*38,b,b>0)}axis(g,X+N/2,1);yield}
  const gs=[9,p.a,24,(g)=>{px(g,'tw',-6,0,.95,C(0,p.g,p.k,p.i,p.s));px(g,'tw',6,0,.95,C(0,p.g,p.k,p.i,p.s),1,-1)}],nv=vine(5.4,p.b,p.i,[p.i,p.c,p.a],p.k,12);
  yield*edges(g,x0,x1,-135,135,[li(3,p.g),li(1,p.k),nv,gs,nv,li(1,p.k),[21,p.g,40,(g,P,w)=>{const O=lob(12,8);pg(g,O,p.a,p.k,2.4);rim(g,O,[[1,p.i]]);rosette(g,0,0,5,8,{...q,a:p.g},0,0);for(const s of[-1,1]){dot(g,20,s*6,1.6,p.i);px(g,'fl',20,0,.8,C(p.k,p.i,p.a,p.d))}}],li(1,p.k),nv,li(1.4,p.k)])}
][o.v])}};
}
}
export default designs;
