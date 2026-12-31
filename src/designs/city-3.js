/* designs of the school: city-3
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, beads, ceil, cell, cnv, contour, cord, cos, ctx, dia, dot,
  field, floor, four, grid, guard, heart, hem, hypot, ink, leaf, max, min, ogee, okl, palmette, petal, polar,
  rng, rosette, round, shaded, sin, tone, trace, under,
} from '../loom.js';

const designs = {};
{
/* court3: city workshops, third set. Ten designs, four variants each. */
{
/* ---------- dyes: k f g d a b c s t2 i; the two close tones of the ground are mixed */
const dy=(k,f,g,d,a,b,c,s,t2,i,x={})=>({k,f,g,t:T(g,.045),u:T(g,-.05),d,a,b,c,s,t2,i,...x});
const bed=(p,g,x={})=>({...p,g,t:T(g,.045),u:T(g,-.05),d:T(g,-.08),...x});
/* ---------- lines */
const spl=(P,n=8)=>{const o=[],q=[P[0],...P,P[P.length-1]];for(let i=1;i<q.length-2;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,c,d]=[q[i-1],q[i],q[i+1],q[i+2]];o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}o.push(P[P.length-1]);return o};
const line=(g,q,l)=>{g.lineCap='round';g.lineJoin='round';g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));for(const[w,c]of l){g.strokeStyle=c;g.lineWidth=w;g.stroke()}};
const stem=(g,q,c,p,w=1.1)=>line(g,q,[[w+1,p.k],[w,c]]);
/* a branch that grows thinner */
const limb=(g,q,w0,w1,c,p)=>{const n=q.length-1,L=[],R=[];q.forEach(([x,y],i)=>{const a=q[max(0,i-1)],b=q[min(n,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,w=(w0+(w1-w0)*(i/n)**.8)/2,X=-(b[1]-a[1])/l*w,Y=(b[0]-a[0])/l*w;L.push([x+X,y+Y]);R.push([x-X,y-Y])});
 const t=tone(c),B=R.slice().reverse();trace(g,[...L,...B]);g.lineJoin='round';ink(g,t.m,p.k,1.2);trace(g,[...q,...B]);g.fillStyle=t.d;g.fill()};
const at=(q,t)=>{const i=min(q.length-2,max(0,floor(t*(q.length-1)))),a=q[i],b=q[i+1];return[a[0],a[1],atan2(b[1]-a[1],b[0]-a[0])]};
const mir=(g,fn,y)=>{for(const s of[1,-1]){g.save();y?g.scale(1,s):g.scale(s,1);fn(g,s);g.restore()}};
const quad=(g,fn)=>{for(const x of[1,-1])for(const y of[1,-1]){g.save();g.scale(x,y);fn(g);g.restore()}};
/* ---------- the split arabesque leaf */
const isl=(g,x,y,l,rot,s,f,p)=>{const t=tone(f);g.save();g.translate(x,y);g.rotate(rot);g.save();g.scale(l,l*s);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(.1,-.34,.52,-.52,1.02,-.3);g.bezierCurveTo(.78,-.24,.64,-.12,.6,.02);g.bezierCurveTo(.58,.12,.74,.22,.6,.36);g.bezierCurveTo(.4,.5,.1,.28,0,0);g.closePath();g.restore();ink(g,t.m,p.k,1);
 if(l*K>13){g.scale(l,l*s);g.beginPath();g.moveTo(.1,-.04);g.bezierCurveTo(.25,-.3,.5,-.36,.8,-.29);g.bezierCurveTo(.6,-.24,.5,-.06,.44,.06);g.bezierCurveTo(.4,.18,.2,.12,.1,-.04);g.fillStyle=t.h;g.fill()}g.restore()};
/* a stem that winds in on itself, set with leaves, a flower in its eye */
const coil=(g,x,y,r,dir,an,p,o={})=>{const n=o.n||1.45,N=ceil(r*n*2.6),q=[];for(let i=0;i<=N;i++){const t=i/N,z=r*(.14+.86*(1-t)**.92),a=an+dir*t*n*TAU;q.push([x+z*cos(a),y+z*sin(a),z])}
 stem(g,q,o.c||p.s,p,o.w||1);let d=0,sd=o.sd||1,k=0;const L=o.l||.3;for(let i=2;i<N-3;i++){d+=hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);const z=q[i][2],st=(r*.1+z*.2)*(o.st||1);if(d<st)continue;d=0;sd=-sd;k++;const A=atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0]),l=min(z,r*.75)*L+r*.06;
  if(k%4==3)rosette(g,q[i][0]+cos(A+sd*1.2)*l*.62,q[i][1]+sin(A+sd*1.2)*l*.62,max(1.7,l*.36),6,p,0,k%5);
  else if(o.kh?k%2:1)isl(g,q[i][0],q[i][1],l*1.05,A+sd*.42,-sd,o.f?(k%2?o.f:o.f2||o.f):p.a,p);else leaf(g,q[i][0],q[i][1],l,A+sd*.75,-sd*.9,p,k%4?p.s:p.t2)}
 if(o.eye)o.eye(g,x,y);else rosette(g,x,y,r*.24,8,p,0,o.v||0)};
/* ---------- the rose of the last century: pale outside, deep at heart */
const RS=new Map();
const rose=(g,x,y,r,c,p,rot=0)=>{r=round(r*2)/2;const key=[K,r,c,p.k].join();let s=RS.get(key);if(!s){const q=ceil((r*1.15+1)*K),cv=cnv(2*q,2*q),b=ctx(cv);b.translate(q,q);b.scale(K,K);const C=[T(c,.13,.62),T(c,.06,.85),c,T(c,-.09),T(c,-.17)];
  const ring=(n,R,w,o,f,h)=>{for(let i=0;i<n;i++){b.save();b.rotate((i+o)*TAU/n);heart(b,R,w,0);ink(b,f,p.k,.7);petal(b,R*.72,w*.62,0);b.fillStyle=h;b.fill();if(R*K>16)for(const e of[-.28,.28]){b.beginPath();b.moveTo(R*.4,e*w);b.lineTo(R*.82,e*w*2.2);b.strokeStyle=h;b.lineWidth=.45;b.stroke()}b.restore()}};
  ring(6,r,r*.44,0,C[0],C[1]);if(r*K>9)ring(5,r*.74,r*.36,.5,C[1],C[2]);ring(5,r*.52,r*.28,.1,C[2],C[3]);dot(b,0,0,r*.24,p.k);dot(b,0,0,r*.21,C[3]);if(r*K>12)for(let i=0;i<3;i++){b.beginPath();b.arc(cos(i*2.1)*r*.07,sin(i*2.1)*r*.07,r*.12,i*2.1,i*2.1+2.4);b.strokeStyle=C[i==1?0:1];b.lineWidth=max(.4,r*.04);b.stroke()}
  if(RS.size>600)RS.clear();RS.set(key,s=[cv,q/K])}
 g.save();g.translate(x,y);g.rotate(rot);g.drawImage(s[0],-s[1],-s[1],2*s[1],2*s[1]);g.restore()};
const bud=(g,x,y,r,rot,c,p)=>{g.save();g.translate(x,y);g.rotate(rot);for(const s of[-1,1]){g.save();g.rotate(s*.42);shaded(g,ogee,r*1.1,r*.3,0,T(c,.05),p.k,.7);g.restore()}shaded(g,ogee,r*1.3,r*.34,0,c,p.k,.7);for(const s of[-.7,0,.7]){g.save();g.rotate(s);petal(g,r*.62,r*.14);ink(g,p.s,p.k,.5);g.restore()}g.restore()};
/* a rose in its leaves */
const posy=(g,x,y,r,c,p,a=0,n=5)=>{for(let i=0;i<n;i++){const t=a+i*TAU/n;leaf(g,x+cos(t)*r*.6,y+sin(t)*r*.6,r*1.05,t+.25,i%2?.8:-.8,p,i%2?p.s:p.t2)}rose(g,x,y,r,c,p,a)};
/* where flowers of a given size may stand */
const scat=(w,h,block,r0,r1,sp,seed,tries=900)=>{const W=ceil(w),H=ceil(h),g=ctx(cnv(W,H));block(g);const d=g.getImageData(0,0,W,H).data,R=rng(seed),o=[],ok=(x,y)=>{x=abs(x)|0;y=abs(y)|0;return x>=W||y>=H||d[(y*W+x)*4+3]>90};
 for(let i=0;i<tries;i++){let x=R()*w,y=R()*h;const r=r0+(r1-r0)*R()**1.5;if(x<r*1.3){if(x>r*.7)continue;x=0}if(y<r*1.3){if(y>r*.7)continue;y=0}if(o.some(e=>hypot(e[0]-x,e[1]-y)<e[2]+r+sp))continue;let f=ok(x,y);for(let k=0;k<12&&f;k++)f=ok(x+cos(k*TAU/12)*(r+2),y+sin(k*TAU/12)*(r+2));if(f)o.push([x,y,r])}return o};
/* small growth in what a drawing leaves free: a tile, mirrored on both axes, its edges kept whole */
const tile=(a,b,back,big,p,o={})=>{const f=field(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+1,b+1);k.globalCompositeOperation='destination-out';k.fillRect(a-.5,0,9,b+1);k.fillRect(0,b-.5,a+1,9);if(big)big.lay(k,0,0);o.cut&&o.cut(k)},p,{seed:4,scale:.6,big:0,gap:1,...o});
 return cell(a*2,b*2,g=>{back&&back(g);quad(g,g=>f.forEach(z=>z(g)));if(big)big.lay(g,0,0)})};
/* the same with one upright axis: inside an outline of A by B */
const half=(g,A,B,shape,big,p,o={})=>{const f=field(A,B*2,k=>{k.translate(0,B);k.fillStyle='#000';k.beginPath();shape(k);k.fill();k.globalCompositeOperation='destination-out';k.beginPath();shape(k);k.lineWidth=o.rim||9;k.stroke();k.fillRect(-5,-B,6.4,2*B);big&&big.lay(k,0,0);o.cut&&o.cut(k)},p,{sym:0,seed:4,scale:.55,big:0,gap:1,...o});
 for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,-B);f.forEach(z=>z(g));g.restore()}};
/* half the field of a whole carpet, inside its frame of width b (compose.js); nothing where only a piece is shown */
const room=(o,w,h,b=70)=>o.e==1&&o.L>=140&&abs(o.cx-w/2)<1?[w/2-b*w/1100,h/2-b*w/1100]:null;
const poly=O=>g=>{O.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
const wash=(g,w,h,p,s=3)=>{g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,s,.9)};
const flat=(g,O,p,s=3)=>{trace(g,O);g.fillStyle=p.g;g.fill();g.save();g.clip();let x=0,y=0;for(const[a,b]of O){x=max(x,abs(a));y=max(y,abs(b))}under(g,-x,-y,2*x,2*y,p,s,.9);g.restore()};
/* a fine edging of several lines */
const rim=(g,O,p,z=1,c=p.a,c2=p.b)=>{const A=tone(c);bands(g,O,[[7*z,p.k],[6*z,A.d],[5.2*z,A.l],[4*z,p.k],[3*z,c2],[1.5*z,p.k],[.8*z,A.h]]);if(z>.7)beads(g,O,3.6*z,.5*z,p.i,2.3*z)};
/* ---------- trees */
const BARK='#8A5A34';
const cypress=(g,x,y,h,w,p,c=p.s)=>{const t=tone(c);g.save();g.translate(x,y);limb(g,[[0,0],[0,-h*.05],[0,-h*.12]],w*.24,w*.16,BARK,p);
 g.beginPath();g.moveTo(0,-h*.055);g.bezierCurveTo(w*.75,-h*.05,w*1.02,-h*.3,w*.68,-h*.56);g.bezierCurveTo(w*.42,-h*.78,w*.1,-h*.86,0,-h);g.bezierCurveTo(-w*.1,-h*.86,-w*.42,-h*.78,-w*.68,-h*.56);g.bezierCurveTo(-w*1.02,-h*.3,-w*.75,-h*.05,0,-h*.055);g.closePath();
 ink(g,t.d,p.k,1.6);g.save();g.clip();const s=max(4,h/26);for(let j=0,yy=-h;yy<0;yy+=s*.8,j++)for(let xx=(j%2)*s*.5;xx<w;xx+=s)for(const e of xx?[1,-1]:[1]){g.save();g.translate(e*xx,yy+s*1.3);g.rotate(-PI/2+e*xx/w*.75);petal(g,s*1.25,s*.42);ink(g,xx<w*.36?t.l:t.m,t.o,.7);if(s*K>9){g.beginPath();g.moveTo(s*.2,0);g.lineTo(s*.9,0);g.strokeStyle=t.h;g.lineWidth=.45;g.stroke()}g.restore()}g.restore();
 for(let k=0;k<5;k++)rosette(g,0,-h*(.14+k*.145),max(1.8,w*(.17-.018*k)),6,p,0,[0,1,2,0,1][k]);
 for(let k=0;k<4;k++)for(const e of[-1,1])rosette(g,e*w*(.42-.075*k),-h*(.21+k*.145),max(1.5,w*(.105-.012*k)),5,p,0,k%2);g.restore()};
const pine=(g,x,y,h,w,p,c=p.s,c2=p.t2)=>{g.save();g.translate(x,y);limb(g,[[0,0],[0,-h*.3],[0,-h*.6],[0,-h*.95]],w*.17,w*.05,BARK,p);const n=max(5,round(h/17));
 for(let i=0;i<n;i++){const u=i/(n-1),Y=-h*(.24+.68*u),W=w*(1-.8*u)*(.96+.04*(i%2)),dr=.32-.2*u;for(const s of[1,-1]){const q=spl([[0,Y],[s*W*.4,Y-W*.07],[s*W*.75,Y+W*dr*.25],[s*W,Y+W*dr]],5);stem(g,q,BARK,p,.8);for(let k=1;k<6;k++){const[a,b]=at(q,k/6),l=(h/n)*(1-.35*u)*.98;leaf(g,a,b,l,PI/2-s*.35,s*.3,p,k%2?c:c2);leaf(g,a,b-.6,l*.55,-PI/2+s*.75,s*.3,p,k%2?c2:c)}
   leaf(g,s*W*.94,Y+W*dr,h/n*.7,s>0?.5:PI-.5,s*.4,p,c);if(i%2==0&&u<.85){g.save();g.translate(s*W*.52,Y+h/n*.35);g.rotate(PI/2);ogee(g,h/n*.62,h/n*.2);ink(g,p.b,p.k,.7);dot(g,h/n*.25,0,h/n*.09,p.a);g.restore()}}}
 for(const r of[-.5,0,.5])leaf(g,0,-h*.9,h*.1,-PI/2+r,r,p,r?c2:c);g.restore()};
/* a flowering bush, foot at x,y */
const bush=(g,x,y,h,p,v=0,fl)=>{g.save();g.translate(x,y);const F=fl||((x,y,r,k)=>rosette(g,x,y,r,8,p,0,(v+k)%4));mir(g,g=>{for(const[e,u]of[[.62,.42],[.42,.72]]){const q=spl([[0,0],[h*e*.25,-h*u*.6],[h*e,-h*u]],6);stem(g,q,p.s,p,.8);for(let i=2;i<6;i++){const[a,b,r]=at(q,i/6.5);leaf(g,a,b,h*.17,r+(i%2?.8:-.8),i%2?-.8:.8,p,i%2?p.s:p.t2)}}leaf(g,0,-h*.02,h*.34,-.35,-.8,p,p.s)});stem(g,[[0,0],[0,-h*.9]],p.s,p,.9);for(const s of[-1,1])for(let i=1;i<4;i++)leaf(g,0,-h*i*.22,h*.2,-PI/2+s*.8,s*.8,p,i%2?p.t2:p.s);
 for(const s of[-1,1]){F(s*h*.62,-h*.44,h*.13,1);F(s*h*.43,-h*.74,h*.12,2)}F(0,-h*.95,h*.16,0);F(0,-h*.45,h*.1,3);g.restore()};
/* the cloud band of the court */
const cloud=(g,x,y,s,rot,c,p,v=0)=>{const t=tone(c),h=v?[[0,-.16],[.16,-.1],[.3,.14],[.48,.16],[.6,-.08],[.76,-.2],[.95,-.05],[.96,.18],[.8,.26],[.7,.14],[.78,.05]]:[[0,.1],[.16,.02],[.34,-.1],[.54,-.08],[.7,.06],[.88,.1],[1.06,-.02],[1.08,-.2],[.94,-.27],[.84,-.17],[.91,-.1]];g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);const q=spl(h,7),Q=[...q.slice().reverse().map(([x,y])=>[-x,y]),...q];
 line(g,Q,[[.17+1.6/s,p.k],[.17,t.d],[.12,t.m],[.045,t.h]]);const puff=(a,b,r)=>{dot(g,a,b,r+.8/s,p.k);dot(g,a,b,r,t.m);dot(g,a,b,r*.45,t.h)};for(const e of[-1,1])for(const[a,b,r]of v?[[.3,.24,.07],[.6,-.2,.06],[.47,.28,.05]]:[[.38,-.22,.07],[.52,-.2,.05],[.27,-.17,.05],[.8,.2,.055]])puff(e*a,b,r);
 const z=v?-.16:.1,e=v?-.08:.08;puff(-.1,z+e,.09);puff(.1,z+e,.09);puff(0,z,.12);g.restore()};

/* a picture made for a broad sheet, on a narrow one: smaller, its axis under the centre, a whole row just below it */
const narrow=(g,w,h,o,B,z)=>{if(w>=300)return{cx:o.cx,cy:o.cy,w,h,ph:false};g.scale(z,z);return{cx:o.cx/z,cy:(o.cy+(o.L||85))/z+B,w:w/z,h:h/z,ph:true}};

/* ============================================================ 1 sarv o kaj */
designs['tabriz-sarv-kaj']={fa:'سرو و کاج تبریز',en:'Tabriz cypress and pine',from:'Tabriz',tone:['navy','ivory','copper','green'],
 dyes:[dy('#0B1020','#13244C','#1B3263','#0D1938','#F0DFBC','#B5303A','#D99A45','#4E8A5A','#2F6A58','#F6EBD0'),
  dy('#22160F','#5A2A1C','#EADCBD','#7A2B22','#FAF1DC','#A8342E','#2F5C86','#3F7748','#7C9A54','#FFF8E6'),
  dy('#22100A','#6A2A14','#B4562C','#4A1C10','#F6E3BE','#8E1F22','#1F5A66','#3C7A50','#8FA050','#FBEFD2'),
  dy('#08160F','#0F3B2C','#1C5A43','#0A2A20','#F1E2BA','#C2473A','#E0A84A','#6FA356','#2E7F62','#F8EED2')],
 draw:function*(g,w,h,p,o){const v=o.v,{A,B,X,Y,off,y0}=[{A:58,B:121,X:142,Y:268,off:0,y0:0},{A:52,B:58,X:122,Y:134,off:1,y0:67},{A:76,B:108,X:196,Y:154,off:1,y0:0},{A:66,B:66,X:154,Y:142,off:1,y0:0}][v];
  const O=v==0?contour(A,B,5,.3,2.3):v==1?(()=>{const q=[];for(const[sx,sy]of[[1,-1],[1,1],[-1,1],[-1,-1]]){const c=spl([[0,-B],[A*.18,-B*.93],[A*.42,-B*.9],[A*.6,-B*.72],[A*.8,-B*.66],[A,-B*.42],[A,0]],6).map(([x,y])=>[x*sx,-y*sy]);q.push(...(sx*sy<0?c:c.slice().reverse()))}return q})():v==2?contour(A,B,5,.27,1.42):polar(A,t=>.9+.1*abs(cos(t*6))**.6);
  const G=v==0?[p.i,p.b]:v==1?[T(p.c,-.04),p.b]:v==2?[p.i,T(p.c,-.06)]:[T(p.b,-.06),p.i];
  const pans=[];for(let n=0;n<2;n++){const lt=okl(G[n])[0]>.7,q=bed(p,G[n],lt?{a:p.b,b:p.c,c:T(p.c,.02),s:T(p.s,-.06),t2:p.t2}:{b:p.c==G[n]?p.b:T(p.a,-.12,1.6),s:T(p.s,.06),t2:T(p.t2,.1)});
   const big=cell(A*2+4,B*2+4,g=>{const sm=v==3||v==1,f=B*(sm?.66:.76),H=(sm?1.4:1.54)*B,W=A*(sm?.34:.4);
     (n?pine:cypress)(g,0,f,H,n?W*1.25:W,q);mir(g,g=>bush(g,A*(sm?.5:.54),f-2,B*(sm?.5:.36),q,n));
     // the ground they stand on
     mir(g,g=>{for(let k=0;k<4;k++){const x=A*.15*k,y=f+B*.03*k;leaf(g,x,y+3,A*.17,-.3,-.6,q,k%2?q.s:q.t2);leaf(g,x,y+4,A*.15,PI-.5,.6,q,q.t2)}});rosette(g,0,f+4,A*.1,8,q,0,0)});yield;
   pans.push(cell(A*2+14,B*2+14,g=>{flat(g,O,q,n+2);half(g,A,B,poly(O),big,q,{seed:5+n,rim:15,scale:.56});big.lay(g,0,0);rim(g,O,{...p,b:lt?p.b:p.c},1.15,p.a);bands(g,O,[[.7,lt?q.a:p.a]],1-6/A)}));yield}
  const m=off?2:1,R=[20,0,0,17][v],st=cell(60,60,g=>{if(!R)return;const Q=polar(R,t=>.8+.2*abs(cos(t*4)));flat(g,Q,bed(p,v==3?p.c:p.d));for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);palmette(g,R*.56,0,R*.3,0,bed(p,p.d),i%2);g.restore()}rosette(g,0,0,R*.32,8,p,0,0);rim(g,Q,p,.6)});
  const P0=[];for(let j=-1;j<=m;j++)for(let i=-2;i<=2;i++)P0.push([i*X+(off&&(j&1)?X/2:0),j*Y]);
  const bg=tile(X/2,Y*m/2,0,0,p,{seed:8,scale:v==1?.6:.7,big:v==2?.8:0,cut:k=>{for(const[x,y]of P0){k.save();k.translate(x,y);trace(k,O);k.fill();bands(k,O,[[10,'#000']]);k.restore()}}});yield;
  wash(g,w,h,p);for(const[,,x,y]of grid(o.cx,o.cy+y0,w,h,X,Y*m))bg.lay(g,x,y);yield;
  for(const[i,j,x,y]of grid(o.cx,o.cy+y0,w,h,X,Y)){const e=off&&(j&1)?X/2:0;if(v==0)st.lay(g,x+X/2,y+Y/2);if(v==3)st.lay(g,x+X/2+e,y,.7,.7);pans[(v==2?j:i+(j>>1))&1].lay(g,x+e,y)}yield}};

/* ============================================================ 2 Khatibi roses */
designs['tabriz-khatibi-rose']={fa:'گل‌سرخ پنجاه‌رج تبریز',en:'Tabriz fifty-raj roses',from:'Tabriz',tone:['ivory','blue','rose','grey'],
 dyes:[dy('#2A1A1C','#6B2F3A','#EFE4CC','#3C5878','#FBF3E2','#D4788A','#E9A79C','#6F8A5C','#9AA66E','#FFF9EA'),
  dy('#0C1428','#1A3566','#2E5890','#14294F','#F4E4D0','#DE8A98','#F0B9A8','#83A57E','#5F8AA0','#FBF2E0'),
  dy('#2C141C','#74283F','#E3A9A4','#7E2C46','#FBEFE0','#C04A66','#F2CDBE','#5F7F58','#8E9C68','#FFF7E8'),
  dy('#16191C','#3A444C','#A9B4B4','#36454F','#F7EEDF','#CC6E80','#E8AC9C','#56745C','#7E9478','#FCF6E8')],
 draw:function*(g,w,h,p,o){const v=o.v,X=ceil(max(o.cx,w-o.cx)),Y=ceil(max(o.cy,h-o.cy)),R=[236,212,250,205][v];
  const M=v==0?polar(R,t=>.9+.1*abs(cos(t*8))**.55):v==1?contour(R*1.22,R*.9,6,.3,1.5):v==2?polar(R,t=>.83+.09*abs(cos(t*8))**.6+.08*abs(cos(t*4))**5):contour(R*1.25,R*1.1,4,.3,1.35),I=.77,mx=[R,R*1.22,R,R*1.25][v];
  // corner pieces: a great lobed line, everything outside it is another ground
  const C=v==2?null:contour(mx+[196,170,0,190][v],[250,205,0,230][v],v==1?8:7,.3,v==3?1.7:1.5);
  const q1=v==0?bed(p,p.d):v==1?bed(p,p.i,{a:p.b,b:T(p.b,-.1),c:T(p.d,.15),s:T(p.s,-.12)}):v==2?bed(p,p.d):bed(p,p.i,{a:p.b,b:p.c,c:T(p.d,.1),s:T(p.s,-.04)}),q2=v==0?bed(p,T(p.c,.03,.9)):v==1?bed(p,p.c,{b:T(p.b,-.08)}):v==2?bed(p,p.i,{a:p.b,b:p.c,c:T(p.s,.05)}):bed(p,T(p.b,.02));
  const pale=v==0?{...p,a:p.b,b:p.c,c:T(p.d,.18)}:p;
  // pendants: one long drop along the axis, then a small one
  const L=[92,84,96,86][v],pc=cell((mx+150)*2,90,g=>mir(g,g=>{const O=contour(L/2,v==2?24:30,3,.33,1.3);g.save();g.translate(mx+L/2-3,0);flat(g,O,q1);rim(g,O,p,.9);posy(g,-2,0,11,p.b,q1,0,6);for(const e of[-1,1]){bud(g,e*19,0,6,e>0?0:PI,p.c,q1);for(const z of[-1,1]){leaf(g,e*12,z*6,14,e>0?z*.4:PI-z*.4,z*e*.7,q1,q1.s);rose(g,e*4,z*17,3.6,p.c,q1)}}g.restore();
    const x=mx+L-2;g.save();g.translate(x+15,0);const O2=polar(14,t=>.84+.16*abs(cos(t*3)));flat(g,O2,q2);rim(g,O2,p,.6);rose(g,0,0,8.5,p.b,q2);g.restore();for(const z of[-1,1]){leaf(g,x+31,0,17,z*.75,z*.8,p,p.s);leaf(g,x+30,0,13,z*1.4,z*.8,p,p.t2)}bud(g,x+30,0,10,0,p.b,p)}));yield;
  const F=k=>{k.fillStyle='#000';if(C){trace(k,C);k.fill();k.globalCompositeOperation='destination-out';bands(k,C,[[20,'#000']])}else k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';trace(k,M);k.fill();bands(k,M,[[20,'#000']]);pc.lay(k,0,0)};
  const put=function*(blk,q,seed,r0,r1,sp,sc,cols){const f=scat(X,Y,blk,r0,r1,sp,seed);yield;const l=field(X,Y,k=>{blk(k);k.globalCompositeOperation='destination-out';for(const[x,y,r]of f)dot(k,x,y,r*1.32,'#000')},q,{seed,scale:sc*1.08,big:0,gap:1.4,fill:.7});yield;yield*four(g,o.cx,o.cy,w,h,l);
    yield*four(g,o.cx,o.cy,w,h,f.map(([x,y,r],i)=>g=>posy(g,x,y,r,cols[i%cols.length],q,x&&y?i*1.7:0,r>8?6:5)))};
  wash(g,w,h,p);yield;yield*put(F,pale,5+v,9,[18,16,17,19][v],[22,20,17,26][v],.74,v==2?[p.b,p.i,p.b]:v==1?[p.b,p.c,p.a]:[p.b,p.c,T(p.b,-.05)]);
  if(C){g.save();g.beginPath();g.rect(0,0,w,h);g.translate(o.cx,o.cy);poly(C)(g);g.clip('evenodd');g.translate(-o.cx,-o.cy);wash(g,w,h,q1,4);g.restore();yield;
   yield*put(k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';trace(k,C);k.fill();bands(k,C,[[16,'#000']])},q1,9,8,16,10,.72,[p.b,p.c]);g.save();g.translate(o.cx,o.cy);yield*hem(g,C,p,1,0);g.restore()}
  // the medallion: outer wreath of roses, inner ground
  const N=M.map(([x,y])=>[x*I,y*I]),J=(1+I)/2,V=M.map(([x,y])=>[x*J,y*J]);g.save();g.translate(o.cx,o.cy);pc.lay(g,0,0);flat(g,M,q1);yield;g.restore();
  yield*four(g,o.cx,o.cy,w,h,field(X,Y,k=>{k.fillStyle='#000';trace(k,M);k.fill();k.globalCompositeOperation='destination-out';bands(k,M,[[16,'#000']]);trace(k,N);k.fill();bands(k,N,[[12,'#000']]);along(V,30,(x,y)=>dot(k,x,y,13,'#000'))},q1,{seed:3,scale:.7,big:0}));
  g.save();g.translate(o.cx,o.cy);along(V,30,(x,y,a,i)=>{const r=i%2?10.5:8;for(const e of[0,PI])for(const z of[-1,1])leaf(g,x+cos(a+e)*r*.7,y+sin(a+e)*r*.7,13,a+e+z*.45,z*.8,q1,z>0?q1.s:q1.t2);posy(g,x,y,r,i%2?p.b:p.c,q1,a,5)});yield;
  flat(g,N,q2);g.restore();yield*put(k=>{k.fillStyle='#000';trace(k,N);k.fill();k.globalCompositeOperation='destination-out';bands(k,N,[[14,'#000']])},q2,11,9,17,13,.66,v==3?[p.i,p.c]:[p.b,T(p.b,-.07)]);
  g.save();g.translate(o.cx,o.cy);cord(g,N,p,1,.85);yield;if(v==0||v==3)cord(g,M,p,1,1.2);else yield*hem(g,M,v==1?p:{...p,d:p.s},1,0);g.restore();yield}};

/* ============================================================ 3 Seirafian dome */
designs['isfahan-seirafian']={fa:'گنبدی صیرفیان اصفهان',en:'Seirafian dome of Isfahan',from:'Isfahan',tone:['red','ivory','turquoise','saffron'],
 dyes:[dy('#160A12','#6E1322','#A32232','#14264C','#F0DDB6','#D8A24A','#3E78A8','#C9A873','#5C8E88','#F9EED4'),
  dy('#161A2C','#1D3762','#EFE5CE','#1E3C6E','#FAF3E2','#A93A3C','#5E93BC','#8C7F56','#5F8A78','#FFFAEC'),
  dy('#06202A','#0A4A58','#1F8C97','#0D3350','#F5E6C2','#E0A548','#C2483E','#BFD8B4','#6CC0B4','#FBF1D8'),
  dy('#2A1608','#6E3A0C','#D9992E','#6B1A22','#FBEDC8','#A62A2C','#1F5F78','#5C6B34','#8A5A1C','#FFF5DA')],
 draw:function*(g,w,h,p,o){const v=o.v,R=[262,272,250,268][v],n=16,A=TAU/n,lt=v==1||v==3,fp=lt?{...p,a:v==1?p.c:p.b,b:v==1?p.b:p.c,c:p.d}:p;
  // field: islimi winding in pairs
  const a=[66,58,72,54][v],b=[67.5,67.5,67.5,54][v];
  const big=cell(a*2,b*2,g=>{quad(g,g=>coil(g,a*.5,b*.5,min(a,b)*.47,1,PI*.75,fp,{c:v==3?p.d:fp.a,f:v==3?p.d:fp.a,f2:fp.b,n:1.7,w:1.2,l:.38,st:1.15,v:1}));palmette(g,0,0,13,v%2?0:PI/2,fp,0);for(const[x,y]of[[a,b],[-a,b],[a,-b],[-a,-b]])rosette(g,x,y,11,12,fp,0,3);for(const s of[-1,1]){rosette(g,s*a,0,7,8,fp,0,1);rosette(g,0,s*b,7,8,fp,0,2)}});yield;
  const bg=tile(a,b,0,big,fp,{seed:6,scale:.42});wash(g,w,h,p);for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;
  // one sixteenth of the dome, pointing right; drawn once and turned
  const sector=(r0,r1,wd,q,f1,f2)=>{const W=r1-r0+16,H=wd*2.7+8,E=tone(p.a),c=cell(W,H,g=>{g.translate(-W/2+8-r0,0);const F=(z,e=0)=>ogee(g,r1-e,wd*z,r0);F(1);ink(g,E.d,p.k,2);F(.98,.7);g.fillStyle=E.l;g.fill();F(.94,2.2);ink(g,p.b,p.k,.8);F(.88,4);ink(g,q.g,p.k,.9);g.save();g.clip();under(g,r0,-wd*1.4,r1-r0,wd*2.8,q,4,.9);g.restore();F(.74,8);g.strokeStyle=T(q.g,.12);g.lineWidth=.5;g.stroke();
    const m=(r0+r1)/2+(r1-r0)*.12,c=wd*.44,z=m-wd*.86,mid=(r0+r1)/2,fine=cell(W,H,g=>{g.translate(-mid,0);mir(g,g=>{coil(g,m,c,wd*.42,1,-PI*.6,q,{f:f1,f2,n:1.7,w:1,l:.36});coil(g,z,c*.68,wd*.3,-1,PI*.6,q,{f:f2,f2:f1,n:1.4,w:.9,l:.36})},1);palmette(g,r1-wd*.8,0,wd*.27,0,q,0);palmette(g,m-wd*.3,0,wd*.16,0,q,1);rosette(g,m+wd*.2,0,wd*.12,8,q,0,2);rosette(g,z-wd*.35,0,wd*.12,8,q,0,1)}),l=field(r1-r0,wd*1.3,k=>{k.translate(-r0,0);ogee(k,r1-9,wd*.72,r0);k.fillStyle='#000';k.fill();k.globalCompositeOperation='destination-out';fine.lay(k,mid,0);k.fillRect(r0,-1,r1,2.2)},q,{sym:0,seed:5,scale:.44,big:0,gap:.9});
    for(const y of[1,-1]){g.save();g.scale(1,y);g.translate(r0,0);l.forEach(f=>f(g));g.restore()}g.save();F(.76,7);g.clip();fine.lay(g,mid,0);g.restore()});return(g,k)=>{g.save();g.rotate(k*A);c.lay(g,(r0+r1)/2,0);g.restore()}};
  const dq=bed(p,p.d),lq=v==1?bed(p,p.i,{a:p.c,b:p.b,c:p.d}):v==3?bed(p,p.g,{a:p.d,b:p.b,c:p.c}):bed(p,p.g),wO=R*.215;
  g.save();g.translate(o.cx,o.cy);
  // light rays between the points, outermost
  // a small palmette on a ground of its own, so that it is told from the busy field
  const fin=cell(68,32,g=>{g.translate(-32,0);const O=polar(12.6,t=>.88+.12*abs(cos(t*4))).map(([x,y])=>[x+17,y]),q=bed(p,p.d,v==1||v==3?{a:p.i,b:p.b,c:p.c}:{});stem(g,[[0,0],[42,0]],fp.s,p,1.4);for(const s of[-1,1])leaf(g,28,0,14,s*.5,s*.8,fp,fp.s);bands(g,O,[[4,p.k],[2.8,tone(p.a).l],[.8,p.k]]);flat(g,O,q);palmette(g,16,0,8.6,0,q,0);bud(g,36,0,8,0,fp.b,p)});
  if(v!=1)for(let k=0;k<n;k++)if(v!=3||k%2==0){g.save();g.rotate(k*A);fin.lay(g,R+26,0);g.restore()}yield;
  const ring=function*(s,k0,st=1){for(const e of[0,1])for(let k=k0+e*st;k<n;k+=st*2)s(g,k);yield};// every second petal lies under its neighbours
  if(v==0){yield*ring(sector(R*.5,R*.97,wO*.9,lq,p.a,p.b),.5);yield*ring(sector(R*.42,R,wO*.92,dq,p.a,p.b),0)}
  if(v==1){yield*ring(sector(R*.6,R*1.12,wO*1.02,bed(p,p.b,{b:p.c}),p.a,p.i),0,2);yield*ring(sector(R*.45,R,wO*.98,dq,p.a,p.c),1,2);yield*ring(sector(R*.4,R*.8,wO*.82,lq,p.c,p.b),0)}
  if(v==2)for(const[r,z,q,e,x,y]of[[1,.96,dq,0,p.a,p.b],[.83,.86,bed(p,p.c,{c:p.t2}),.5,p.a,p.i],[.69,.72,bed(p,p.i,{a:p.c,b:p.b,c:p.d}),0,T(p.g,-.05),p.c]])yield*ring(sector(R*r*.55,R*r,wO*z,q,x,y),e);
  if(v==3){const D=polar(R*.98,t=>.95+.05*abs(cos(t*16))**.7);flat(g,D,dq);cord(g,D,p,1,1);yield;yield*ring(sector(R*.56,R*.93,wO*.86,bed(p,p.i,{a:p.b,b:p.c,c:p.d}),p.b,p.c),.5);for(let k=0;k<n;k++){g.save();g.rotate(k*A);palmette(g,R*.86,0,9,0,dq,0);g.restore()}yield*ring(sector(R*.38,R*.76,wO*.76,bed(p,p.c),p.a,p.g),0)}
  const c0=R*.44,cir=polar(c0,t=>.95+.05*abs(cos(t*8)));flat(g,cir,lq);cord(g,cir,p,1,.9);for(let k=0;k<n;k++){g.save();g.rotate(k*A);palmette(g,c0*.8,0,c0*.11,0,lq,k%2);coil(g,c0*.52,c0*.1,c0*.09,1,0,lq,{f:lq.a});g.restore()}rosette(g,0,0,c0*.36,16,lq,0,3);g.restore();yield}};
/* ============================================================ 4 Kerman Ravar, sabzikar */
/* a scrolled acanthus: the great serrated leaf that frames French-minded Kermans */
const acan=(g,x,y,l,rot,s,p,c)=>{const t=tone(c);g.save();g.translate(x,y);g.rotate(rot);g.scale(1,s);const q=spl([[0,0],[l*.35,-l*.16],[l*.72,-l*.12],[l*.92,l*.12],[l*.8,l*.32],[l*.62,l*.26],[l*.66,l*.14]],7),n=q.length-1;for(let i=2;i<n-2;i+=3){const[a,b,r]=at(q,i/n),u=i/n,z=l*(.36-.2*u);leaf(g,a,b,z,r-.85,-.7,p,c);leaf(g,a,b,z*.72,r+.95,.7,p,T(c,-.04))}
 line(g,q,[[l*.085+1.4,p.k],[l*.085,t.m],[l*.03,t.h]]);dot(g,q[n][0],q[n][1],l*.06+.7,p.k);dot(g,q[n][0],q[n][1],l*.06,t.h);g.restore()};
/* a garland along a line; nx: which side is the open one */
const garland=(g,O,p,cols,{st=30,r=11,side=1,lf=p.s,ac=p.t2,z=1}={})=>{const S=[];along(O,st,(x,y,a,i)=>S.push([x,y,a,i]));
 for(const[x,y,a,i]of S)if(i%2)for(const s of[1,-1])acan(g,x+cos(a)*s*2,y+sin(a)*s*2,r*2.9*z,s>0?a-side*.35:a+PI+side*.35,s*side,p,ac);
 for(const[x,y,a,i]of S)if(i%2==0)for(const s of[-1,0,1]){const b=a-side*PI/2+s*.62,L=r*(s?2.3:2.9),q=spl([[x,y],[x+cos(b)*L*.5+cos(a)*s*3,y+sin(b)*L*.5+sin(a)*s*3],[x+cos(b)*L,y+sin(b)*L]],4);stem(g,q,lf,p,.8);for(const e of[-1,1])leaf(g,q[5][0],q[5][1],r*.7,b+e*.7,e*.8,p,e>0?lf:p.t2);s?rosette(g,x+cos(b)*L,y+sin(b)*L,r*.3,6,p,0,1):bud(g,x+cos(b)*L*.9,y+sin(b)*L*.9,r*.55,b,cols[1],p)}
 for(const[x,y,a,i]of S){const R=i%2?r:r*.72;for(let k=0;k<6;k++)leaf(g,x,y,R*1.75,a+k*TAU/6+.3,k%2?.8:-.8,p,k%2?lf:p.t2);if(i%2)for(const s of[-1,1])rose(g,x+cos(a)*s*R*1.05,y+sin(a)*s*R*1.05,R*.5,cols[2],p);rose(g,x,y,R,cols[i%2?0:1],p,a)}};
/* a bouquet, seen from above */
const bouquet=(g,x,y,r,p,cols,seed=1)=>{g.save();g.translate(x,y);mir(g,g=>{for(const[a,l]of[[-1.25,1.5],[-.75,1.65],[-.2,1.55],[.4,1.45],[1,1.5],[1.4,1.6]]){const q=spl([[0,0],[cos(a+.2)*r*l*.55,sin(a+.2)*r*l*.55],[cos(a)*r*l,sin(a)*r*l]],5);stem(g,q,p.s,p,.9);for(let k=2;k<7;k++){const[X,Y,b]=at(q,k/7);leaf(g,X,Y,r*.42,b+(k%2?.7:-.7),k%2?.8:-.8,p,k%2?p.s:p.t2)}bud(g,q[q.length-1][0],q[q.length-1][1],r*.22,a,cols[1],p)}
  for(const[a,d,z,c]of[[-.7,.95,.42,1],[.25,.98,.46,2],[1.1,.92,.38,1]]){posy(g,cos(a)*r*d,sin(a)*r*d,r*z,cols[c],p,a,5)}});for(const s of[-1,1])posy(g,0,s*r*.95,r*.4,cols[s>0?2:1],p,0,5);posy(g,0,0,r*.68,cols[0],p,.3,7);g.restore()};
designs['kerman-ravar-sabzikar']={fa:'سبزی‌کار راور کرمان',en:'Ravar garlands of Kerman',from:'Kerman',tone:['rose','ivory','green','navy'],
 dyes:[dy('#2A0E18','#6E1B34','#B23A56','#F0E2C8','#FBEFE0','#D86A80','#F0BFA6','#6E8E56','#3F6A50','#FFF6E4'),
  dy('#241A18','#4A3A52','#EFE6D2','#9DB8C4','#FBF4E6','#CE6076','#E6A884','#6C8C58','#9AA468','#FFFBF0'),
  dy('#08170F','#17442F','#2F6E4C','#F1E4C6','#F8ECD2','#D65A70','#F0B79A','#9DBB72','#5E9468','#FFF6E0'),
  dy('#070B18','#141F48','#1A2A5A','#0F1838','#F6E8D0','#DC6A84','#EEB18C','#7FA468','#4A7A6C','#FFF4DE')],
 draw:function*(g,w,h,p,o){const v=o.v,X=ceil(max(o.cx,w-o.cx)),Y=ceil(max(o.cy,h-o.cy)),cols=[p.b,p.c,p.a];wash(g,w,h,p);yield;
  if(v<2){const O=v?polar(318,t=>.93+.07*cos(t*8)-.03*cos(t*16)):polar(1,t=>1).map(([x,y])=>{const e=.62,c=z=>Math.sign(z)*abs(z)**e,a=atan2(x,-y),k=1+.035*cos(a*14);return[c(x)*316*k,c(y)*168*k]}),q=bed(p,p.d,v?{a:p.i,b:p.b,c:p.c,t2:T(p.t2,-.12),s:T(p.s,-.08)}:{a:p.b,b:p.c,c:T(p.b,-.12),s:p.s});
   // the plain field is only breathed upon; the border breaks into it
   yield*four(g,o.cx,o.cy,w,h,field(X,Y,k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[70,'#000']])},v?{...p,a:p.c,b:p.b,c:p.d}:{...p,a:T(p.g,.12),b:T(p.g,.08),c:T(p.g,.16),s:T(p.g,-.09),t2:T(p.g,-.07),k:T(p.g,-.12)},{seed:3,scale:.62,big:0,fill:.6}));
   g.save();g.beginPath();g.rect(0,0,w,h);g.translate(o.cx,o.cy);poly(O)(g);g.clip('evenodd');g.translate(-o.cx,-o.cy);wash(g,w,h,q,5);g.restore();yield;
   const B=k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[52,'#000']])},f=scat(X,Y,B,11,19,16,4+v);yield;
   yield*four(g,o.cx,o.cy,w,h,field(X,Y,k=>{B(k);k.globalCompositeOperation='destination-out';for(const[x,y,r]of f)dot(k,x,y,r*1.4,'#000')},q,{seed:7,scale:.74,big:0}));yield*four(g,o.cx,o.cy,w,h,f.map(([x,y,r],i)=>g=>posy(g,x,y,r,cols[i%2],q,i,6)));
   g.save();g.translate(o.cx,o.cy);bands(g,O,[[5,p.k],[3.6,tone(p.s).m],[1.2,tone(p.s).h]]);garland(g,O,q,cols,{st:v?29:31,r:v?12:13.5,side:-1});yield;
   if(v){const M=polar(172,t=>.92+.08*cos(t*8)),q2=bed(p,T(p.b,-.06),{b:p.c,s:p.s});flat(g,M,q2);g.restore();yield*four(g,o.cx,o.cy,w,h,field(X,Y,k=>{trace(k,M);k.fill();k.globalCompositeOperation='destination-out';bands(k,M,[[34,'#000']])},{...q2,b:p.a},{seed:9,scale:.8}));g.save();g.translate(o.cx,o.cy);bands(g,M,[[5,p.k],[3.6,p.a],[1.2,p.k]]);garland(g,M,p,cols,{st:27,r:9.5,side:-1});}else{g.beginPath();bouquet(g,0,0,70,p,cols)}g.restore();yield}
  if(v==2){ // festoons hung in rows, a bouquet under each
   const a=112,b=room(o,w,h)?72:67.5,big=cell(a*2,b*4,g=>{for(const[ox,oy]of[[0,-b],[-a,b],[a,b]]){g.save();g.translate(ox,oy);const L=spl([[-a,-b*.52],[-a*.72,b*.1],[-a*.36,b*.42],[0,b*.52],[a*.36,b*.42],[a*.72,b*.1],[a,-b*.52]],10);for(let k=0;k<=16;k++){const t=k/16,[x,y,r]=at(L,t),m=1-abs(t-.5)*1.1,R=5+6.5*m;for(const e of[-1,1]){leaf(g,x,y,R*2.1,r+e*1.1,e*.8,p,e>0?p.s:p.t2);leaf(g,x,y,R*2,r+PI+e*.9,-e*.8,p,e>0?p.t2:p.s)}if(k%2==0&&k>1&&k<15)bud(g,x,y+R*1.9,R*.5,PI/2,p.c,p)}for(let k=0;k<=16;k++){const[x,y]=at(L,k/16),m=1-abs(k/16-.5)*1.1;rose(g,x,y,(k%2?4:6.4)+5.4*m,cols[k%4==0?0:k%2?2:1],p,k)}
      // the knot it hangs from, with falling ribbons
      for(const s of[-1,1]){mir({save(){g.save()},restore(){g.restore()},scale(z){g.translate(s*a,-b*.52);g.scale(z,1)}},()=>{line(g,spl([[0,0],[9,8],[5,20],[11,32]],6),[[4.4,p.k],[3.2,p.b],[1,T(p.b,.12)]]);g.save();g.rotate(-.35);petal(g,20,6);ink(g,p.b,p.k,1);petal(g,14,3);g.fillStyle=T(p.b,-.1);g.fill();g.restore()});posy(g,s*a,-b*.52,8,p.a,p,0,5)}
      g.restore()}for(const[x,y]of[[0,-b*1.12],[-a,b*.88],[a,b*.88]]){bouquet(g,x,y,21,p,cols)}});yield;
   const bg=cell(a*2,b*4,g=>{half(g,a,b*2,k=>k.rect(-a,-b*2,a*2,b*4),big,{...p,k:T(p.g,-.12),a:T(p.g,.17),b:T(p.g,.13),c:T(p.g,.21),s:T(p.g,.1),t2:T(p.g,-.07),i:T(p.g,.25)},{seed:2,rim:1,scale:.66,fill:.7});big.lay(g,0,0)});yield;for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*4))bg.lay(g,x,y);yield}
  if(v==3){ // a net of garlands, a bouquet in every mesh
   const a=104,b=135,big=cell(a*2,b*2,g=>{const S=(t,s)=>{const e=(t-.5)*2;return[s*a*(.5+.5*Math.sin(e*PI/2)*1),-b*(1-t)]};for(const z of[1,-1]){g.save();g.scale(1,z);mir(g,g=>{for(let k=0;k<=8;k++){const[x,y]=S(k/8,1),[X,Y]=S(min(1,k/8+.02),1),[U,V]=S(max(0,k/8-.02),1),r=atan2(Y-V,X-U);if(k%2)for(const e of[0,PI])acan(g,x,y,30,r+e-.3,1,p,p.t2);for(let z=0;z<6;z++)leaf(g,x,y,k%2?18:14,r+z*TAU/6+.3,z%2?.8:-.8,p,z%2?p.s:p.t2)}for(let k=0;k<=8;k++){const[x,y]=S(k/8,1);rose(g,x,y,k==0||k==8?13:k%2?10.5:7.5,cols[k%8==0?2:k%2?0:1],p,k)}});g.restore()}
     bouquet(g,0,0,25,p,cols);for(const x of[-a,a])for(const y of[-b,b])bouquet(g,x,y,25,p,[p.a,p.b,p.c])});yield;
   const bg=tile(a,b,0,big,{...p,b:p.t2,c:p.b},{seed:2,scale:.6,fill:.7});yield;for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*2))bg.lay(g,x,y);yield}}};

/* ============================================================ 5 Amoghli */
/* the great Shah Abbasi: a collar of leaves round the engine's palmette */
const shah=(g,x,y,r,rot,p,v=0)=>{g.save();g.translate(x,y);g.rotate(rot);const c=[p.b,p.c,p.a][v%3];for(let i=5;i>=0;i--)for(const s of i?[-1,1]:[1]){g.save();g.translate(-r*.2,0);g.rotate(s*i*.36);shaded(g,ogee,r*(1.18-.045*i),r*.2,r*.2,i%2?p.s:c,p.k,.9);g.restore()}palmette(g,-r*.06,0,r*.82,0,p,v);g.restore()};

/* ============================================================ 7 Nain shesh-la */
designs['nain-shesh-la']={fa:'شش‌لا نایین',en:'Nain shesh-la rosace',from:'Nain',tone:['ivory','navy','brown','blue'],
 dyes:[dy('#101A30','#1C3560','#EEE6D4','#1F3F72','#FAF5E8','#5C8FBC','#A8885E','#6F8FA8','#9A9A7C','#FFFCF2'),
  dy('#060C1C','#13244E','#182E60','#0E1C42','#F4EDDC','#7FB0D4','#C4A478','#8FA8BC','#5F84A8','#FFFAEC'),
  dy('#1C140E','#4E3622','#B79A72','#22406A','#FAF3E2','#6C9CC4','#7A4E30','#EADFC6','#5C7488','#FFFAEE'),
  dy('#0A1A2A','#1E4668','#7FB2CE','#1C3F6C','#FAF5E6','#2F6698','#B4946A','#EFE8D6','#4E86A8','#FFFDF4')],
 draw:function*(g,w,h,p,o){const v=o.v,n=[12,16,8,20][v],R=[232,216,240,224][v],lt=v!=1,q=v==0?{...p,a:p.b,b:p.d,c:p.c}:v==1?p:{...p,a:p.i,b:p.d,c:p.c},X=ceil(max(o.cx,w-o.cx)),Y=ceil(max(o.cy,h-o.cy));
  const ros=(R,n,e=0,d=.13)=>polar(R,t=>1-d+d*abs(cos((t+e*TAU/n)*n/2))**.55,576);
  // everything wears an ivory outline: the mark of Nain
  const edge=(g,O,z=1)=>bands(g,O,[[8*z,p.k],[7*z,p.i],[4.4*z,p.k],[3.2*z,p.c],[1.7*z,p.k],[1*z,p.i]]);
  // field: open islimi, ivory-outlined
  const a=[88,68,96,76][v],b=[67.5,67.5,90,67.5][v],big=cell(a*2,b*2,g=>{quad(g,g=>{const co={c:v==0?p.b:p.i,f:v==0?p.b:p.i,f2:v==0?p.d:v==1?p.b:p.d,n:1.6,w:1.5,l:.34,st:1.25};coil(g,a*.5,b*.5,min(a,b)*.45,v%2?-1:1,PI*.75,q,co);if(v==2)coil(g,a*.93,b*.12,9,-1,0,q,{...co,w:1})});const m=polar(17,t=>.84+.16*abs(cos(t*4)));flat(g,m,bed(p,v==1?p.b:p.d));bands(g,m,[[3.4,p.k],[2.4,p.i],[.6,p.k]]);rosette(g,0,0,10,8,q,0,v==1?1:0);for(const x of[-a,a])for(const y of[-b,b])rosette(g,x,y,12,12,q,0,3);for(const s of[-1,1]){palmette(g,s*a,0,10,s>0?PI:0,q,1);palmette(g,0,s*b,10,s>0?-PI/2:PI/2,q,0)}});yield;
  const bg=tile(a,b,0,big,q,{seed:5,scale:.46,fill:.7});wash(g,w,h,p);for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;
  // six layers, each ring of petals turned half a petal from the last
  const G=v==0?[p.d,p.i,p.b,p.d,p.i]:v==1?[p.i,p.b,p.d,p.i,p.b]:v==2?[p.i,p.d,p.g,p.i,p.d]:[p.d,p.i,p.g,p.d,p.i],L=[1,.815,.65,.5,.36],O=L.map((l,i)=>ros(R*l,n,i%2/2,[.12,.14,.13,.14,.15][i]));
  const dyes=G.map(c=>{const l=okl(c)[0];return l>.85?bed(p,c,{a:p.b,b:p.d,c:p.c,s:v==2?p.t2:p.s}):l>.55?bed(p,c,{a:p.i,b:p.d,c:p.c}):bed(p,c,{a:p.i,b:p.b,c:p.c,s:v>1?T(p.b,.12):p.s,t2:p.b})});
  const sat=function*(){ // small rosettes round the great one, on ivory threads
   const c=cell(60,40,g=>{g.translate(-30,0);const m=polar(12,t=>.82+.18*abs(cos(t*3)));line(g,[[0,0],[16,0]],[[3.4,p.k],[2.2,p.i]]);g.save();g.translate(26,0);flat(g,m,dyes[0]);bands(g,m,[[3.4,p.k],[2.4,p.i],[.6,p.k]]);rosette(g,0,0,7,8,dyes[0],0,1);g.restore();for(const s of[-1,1])isl(g,2,s*2,17,s*.75,-s,p.i,p);palmette(g,46,0,8,0,q,0)});for(let k=0;k<n;k++){if(n>12&&k%2)continue;g.save();g.rotate((k+(v==2?.5:0))*TAU/n);c.lay(g,R*(v==2?.9:1)+30,0);g.restore()}yield};
  // the quarter rosace of the corners, far out
  for(const s of[1,-1]){const x=o.cx+s*[560,520,590,540][v];if(x-190>w||x+190<0)continue;g.save();g.translate(x,o.cy);const C=[ros(170,n,0,.12),ros(138,n,.5,.14)];flat(g,C[0],dyes[0]);edge(g,C[0]);for(let k=0;k<n;k++){g.save();g.rotate(k*TAU/n);palmette(g,151,0,8.5,0,dyes[0],k%2);g.restore()}flat(g,C[1],dyes[1]);edge(g,C[1],.8);for(let k=0;k<n;k++){g.save();g.rotate((k+.5)*TAU/n);palmette(g,112,0,13,0,dyes[1],k%2);g.restore()}const C2=[ros(92,n,0,.15),ros(60,n,.5,.16)];for(const i of[0,1]){flat(g,C2[i],dyes[2+i]);edge(g,C2[i],.75);for(let k=0;k<n;k++){g.save();g.rotate((k+i/2)*TAU/n);palmette(g,i?45:73,0,i?7:9,0,dyes[2+i],k%2);g.restore()}}rosette(g,0,0,30,16,dyes[3],0,3);g.restore();yield}
  g.save();g.translate(o.cx,o.cy);yield*sat();g.restore();
  for(let i=0;i<5;i++){const D=dyes[i],In=O[i+1],mid=R*(i<4?(L[i]+L[i+1])/2:L[i]*.55)-1,th=R*(i<4?L[i]-L[i+1]:.2),k0=i%2/2;g.save();g.translate(o.cx,o.cy);flat(g,O[i],D,i+2);g.restore();
   if(i<3){const m=cell(th*1.5,th*1.5,g=>palmette(g,-th*.1,0,th*.34,0,D,i%2)),s2=th*.16;const f=field(min(X,ceil(R)+2),min(Y,ceil(R)+2),k=>{k.fillStyle='#000';trace(k,O[i]);k.fill();k.globalCompositeOperation='destination-out';bands(k,O[i],[[11,'#000']]);trace(k,In);k.fill();bands(k,In,[[10,'#000']]);for(let j=0;j<n;j++){for(const[e,r,z]of[[k0,mid+2,th*.44],[k0+.5,mid-3,s2+1]]){const t=(j+e)*TAU/n;dot(k,cos(t)*r,sin(t)*r,z,'#000')}}},D,{seed:3+i,scale:.46,big:0,gap:1});yield;yield*four(g,o.cx,o.cy,w,h,f);g.save();g.translate(o.cx,o.cy);for(let j=0;j<n;j++){g.save();g.rotate((j+k0)*TAU/n);m.lay(g,mid+2,0);g.rotate(PI/n);rosette(g,mid-3,0,s2,8,D,0,2);g.restore()}g.restore()}
   else{g.save();g.translate(o.cx,o.cy);for(let j=0;j<n;j++){g.save();g.rotate((j+k0)*TAU/n);n>12&&j%2?rosette(g,mid+(i==4?th*.12:0),0,th*(i==4?.075:.1),6,D,0,1):palmette(g,mid,0,th*(n>12&&i==4?.24:.3),0,D,n>12?0:j%2);g.restore()}if(i==4)rosette(g,0,0,R*.16,16,D,0,3);g.restore()}
   g.save();g.translate(o.cx,o.cy);edge(g,O[i],[1.25,1,.95,.85,.8][i]);g.restore();yield}yield}};
/* ============================================================ 8 Qom derakhti */
designs['qom-derakhti']={fa:'درختی ابریشم قم',en:'Qom silk of paired trees',from:'Qom',tone:['pistachio','turquoise','purple','gold'],
 dyes:[dy('#1E1A14','#34502E','#CBD3A2','#5A7A48','#FBF3E2','#D66A86','#EFA9A8','#5E8A4A','#8AA452','#FFFAEA'),
  dy('#041C24','#07505A','#14848E','#0A4854','#F6EACC','#D23C48','#F0B058','#A9CF90','#54B09A','#FCF4DC'),
  dy('#140820','#3A1650','#5A2A74','#2C1040','#F4E4D4','#E08AA8','#E8B45C','#A4B878','#6C9C86','#FAF0E0'),
  dy('#2A1806','#6A420C','#CFA040','#4A5A28','#FFF4D6','#B83240','#E6764A','#4C7034','#7A8A30','#FFF8E0')],
 draw:function*(g,w,h,p,o){const v=o.v,F=room(o,w,h),A=F?F[0]/(v==3?4:3):[205,190,215,175][v],B=135,wood=[ '#8A5838','#B98A54','#C49A6A','#7A4A28'][v],y0=B*.8;
  // a flowering twig: leaves in pairs, blossom in turn
  const deck=(g,q,z,n,k0=0,hang=0)=>{for(let i=1;i<=n;i++){const u=i/n,[x,y,r]=at(q,u*.99),l=z*(1.15-.35*u);for(const s of[-1,1]){leaf(g,x,y,l*1.25,r+s*.9,s*.7,p,(i+s)%3?p.s:p.t2);if(v!=2&&i%2)leaf(g,x,y,l*.9,r+s*1.9,s*.7,p,p.t2)}
     if((i+k0)%2){const s=(i>>1)%2?1:-1,X=x+cos(r+s*1.4)*l*.75,Y=y+sin(r+s*1.4)*l*.75;if(v==1&&i%3==0){dot(g,X,Y,l*.52+.8,p.k);dot(g,X,Y,l*.52,p.b);dot(g,X-l*.12,Y-l*.14,l*.24,T(p.b,.12));for(const e of[-.5,0,.5]){g.save();g.translate(X,Y+l*.5);g.rotate(PI/2+e);petal(g,l*.34,l*.09);ink(g,p.c,p.k,.6);g.restore()}}else rosette(g,X,Y,l*.56,[5,6,5,8][v],p,i,[1,0,1,1][v]===1?(i+k0)%4==1?1:2:(i+k0)%4==1?0:1)}}
    const[x,y,r]=at(q,.995);bud(g,x,y,z*.7,r,p.b,p)};
  const tree=(g)=>{const T0=v==3?11:15,fork=[-.02,.08,-.06,.1][v]*B;
    mir(g,g=>{// the great limb that leans over to its neighbour
      const L=v==2?spl([[2,fork+8],[16,fork-36],[62,-B*.72],[A*.62,-B*.86],[A-3,-B*.62]],10):spl([[2,fork+8],[14,fork-24],[52,-B*.42],[A*.55,-B*.72],[A-3,-B*.86]],10);
      const M=spl([[1,fork+14],[26,fork-12],[70,-B*.16],[A*.56,-B*.3],[A*.72,-B*.2]],8),N=spl([[1,fork+26],[24,fork+6],[56,fork-4],[82,fork+16]],7),U=spl([[2,fork-20],[8,-B*.45],[26,-B*.72],[20,-B*.93]],7);
      const sub=(q,u,a,l,c)=>{const[x,y,r]=at(q,u),t=r+a;return spl([[x,y],[x+cos(r+a*.5)*l*.45,y+sin(r+a*.5)*l*.45],[x+cos(t)*l*.85,y+sin(t)*l*.85],[x+cos(t+c)*l*1.1,y+sin(t+c)*l*1.1]],5)};
      const tw=v==2?[]:[[L,.3,-.9,30,.5],[L,.42,1,34,.6],[L,.5,-.9,34,.5],[L,.6,1,40,.5],[L,.68,-.8,26,.6],[L,.76,1,36,.4],[L,.88,1.1,26,.4],[M,.4,-.8,26,.5],[M,.55,.95,28,.4],[M,.7,-.9,30,.4],[U,.45,-.9,24,-.5],[U,.5,1,24,.5],[U,.72,1,20,.5]];
      const all=tw.map(e=>sub(...e));for(const q of all)limb(g,q,3,1,wood,p);if(v!=2)limb(g,N,5,1.2,wood,p);limb(g,M,7,1.4,wood,p);limb(g,U,6,1.4,wood,p);limb(g,L,T0*.8,2,wood,p);
      if(v==2){// willow: long falling threads of leaf and blossom
        for(let k=0;k<8;k++){const u=.4+k*.08,[x,y]=at(M,u),l=[44,60,38,52][k%4],q=[];for(let i=0;i<=8;i++)q.push([x+sin(i*.4+k)*2,y+l*i/8]);stem(g,q,p.s,p,.7);for(let i=1;i<=8;i++)for(const s of[-1,1])leaf(g,q[i][0],q[i][1],8.5,PI/2-s*.55,s*.3,p,(i+k)%4?p.t2:p.s);rosette(g,q[8][0],q[8][1]+3,4,6,p,0,(k+1)%3)}deck(g,M.slice(8),7,9);
        for(let k=0;k<15;k++){const u=.2+k*.056,[x,y]=at(L,u),l=[62,84,54,74,92][k%5]*(1-.2*u),q=[];for(let i=0;i<=12;i++)q.push([x+sin(i*.35+k)*2+i*.35,y+l*i/12]);stem(g,q,p.s,p,.7);for(let i=1;i<=12;i++)for(const s of[-1,1])leaf(g,q[i][0],q[i][1],8.5,PI/2-s*.55,s*.3,p,(i+k)%4?p.s:p.t2);rosette(g,q[12][0],q[12][1]+3,3.8,6,p,0,k%3);if(k%2)rosette(g,q[6][0],q[6][1],3.4,5,p,0,1)}
        deck(g,U,8,9);deck(g,L.slice(8),7,14,1)}
      else{all.forEach((q,i)=>deck(g,q.slice(2),9.5,6,i));deck(g,L.slice(9),11.5,18,1);deck(g,M.slice(6),10,12);deck(g,N.slice(4),9.5,9,1);deck(g,U.slice(5),10,9,1)}
      // where two trees meet, one flower holds both
      });
    // trunk
    if(v==3){for(const s of[-1,1])limb(g,spl(Array.from({length:12},(_,i)=>[s*8*cos(i*PI/3.6),y0-(y0-fork+14)*i/11]),5),T0,T0*.6,wood,p)}
    else limb(g,spl([[-1,y0],[3,y0-26],[-3,(y0+fork)/2],[0,fork-26]],8),T0*1.2,T0*.7,wood,p);
    // the crotch of the tree is hidden in leaf and blossom
    for(const[x,y,z]of[[0,fork-30,1],[-9,fork-17,.75],[9,fork-17,.75],[0,fork-44,.8]]){for(let i=0;i<8;i++)leaf(g,x,y,17*z,i*TAU/8+.2,i%2?.7:-.7,p,i%2?p.s:p.t2);v==0||v==3?rose(g,x,y,7.5*z,z==1?p.b:p.c,p,z):rosette(g,x,y,7.5*z,8,p,0,z==1?1:2)}
    for(const s of[-1,1])limb(g,spl([[0,y0-8],[s*9,y0-2],[s*20,y0+3]],5),6,1.5,wood,p);
    // meadow
    mir(g,g=>{const n=9;for(let k=0;k<n;k++){const x=16+k*(A-14)/n,H=[42,28,50,32][k%4];if(k%4==2&&v!=2){cypress(g,x+4,y0+6,v==3?74:58,v==3?12:10,p,v==0?T(p.s,-.1):p.t2)}else bush(g,x,y0+8,H,p,k)}for(let k=0;k<A/7;k++){const x=k*7+3,y=y0+7+3*sin(k*.9);leaf(g,x,y,12,-.5,-.7,p,k%2?p.s:p.t2);leaf(g,x,y+3,11,PI+.4,.7,p,k%3?p.t2:p.s)}for(let k=0;k<A/15;k++)rosette(g,k*15+7,y0+15+2*sin(k*2),3.4,6,p,0,k%4)});
    // a water course under the grass, closing the row
    const S=v==0||v==3?p.d:p.b;g.fillStyle=p.k;g.fillRect(-A,y0+20,2*A,B-y0-20);};
  const row=B-y0-20,pk=[p.b,p.b,p.c,p.b][v];
  const big=cell(A*2,B*2,g=>{tree(g);for(const s of[-1,1]){const y=v==2?-B*.62:-B*.86;for(const e of[-1,1])leaf(g,s*A,y+4,20,PI/2-e*.7,e*.8,p,p.s);shah(g,s*A,y+2,v==2?15:14,PI/2,p,0)}});yield;
  const e1=okl(p.g)[0]>.7?-1:1,soft={...p,k:T(p.g,-.12),a:T(p.g,.17*(e1>0?1:.6)),b:T(p.g,.13*e1,1.2),c:T(p.g,.15*e1),s:T(p.g,.12*e1),t2:T(p.g,.09*e1),i:T(p.g,.14)};
  const bg=cell(A*2,B*2,g=>{half(g,A,B,k=>k.rect(-A,-B,2*A,2*B-row),big,soft,{seed:7,rim:1,scale:.52,gap:1.1,fill:.9});big.lay(g,0,0);g.save();g.translate(-A,y0+20);guard(g,2*A,0,row,{...p,b:p.d},v==1||v==2?0:3,v==1?p.b:p.d);g.restore()});yield;
  wash(g,w,h,p);g.save();const n=narrow(g,w,h,o,B,.62);if(F&&v!=3)n.ph=true;for(const[i,j,x,y]of grid(n.cx,n.cy,n.w,n.h,A,B*2))if(!(i%2)==n.ph)bg.lay(g,x,y);g.restore();yield}};

/* ============================================================ 9 Safavid cartouches and stars */
designs['safavid-sanguszko']={fa:'قاب و ستارهٔ صفوی',en:'Safavid cartouches and stars',from:'Kerman',tone:['red','green','saffron','black'],
 dyes:[dy('#160810','#6C1224','#A3203A','#15305A','#F2E2BE','#DBA047','#3C8296','#A9AE68','#5C8E72','#FBF1D6'),
  dy('#06160F','#0E4232','#1C6A52','#7A1C2A','#F4E6C2','#E2A63E','#C64A3C','#B2C486','#64A488','#FBF2D8'),
  dy('#241206','#6C3A0A','#DB9F34','#12405A','#FCF0D0','#A6242E','#2E7C7E','#5A7434','#8E7A26','#FFF7DE'),
  dy('#0A0708','#231A1C','#2C2226','#8A1E2C','#F2E0B8','#D9983C','#4C90A2','#A3A468','#6A8C74','#FAEFD2')],
 draw:function*(g,w,h,p,o){const v=o.v,star=(R,n=8,d=.24)=>polar(R,t=>{const u=abs(((t*n/TAU+.5)%1+1)%1-.5)*2;return 1-d*(1-(1-u)**1.35)+.0*u}),capsule=(A,B)=>{const q=spl([[0,-B],[A*.5,-B],[A*.66,-B*.98],[A*.7,-B*.7],[A*.84,-B*.62],[A*.9,-B*.3],[A,0]],6),l=[...q,...q.slice(0,-1).reverse().map(([x,y])=>[x,-y])];return[...l,...l.slice(1,-1).reverse().map(([x,y])=>[-x,y])]},four4=R=>polar(R,t=>.74+.26*abs(cos(t*2))**.5);
  const lt=c=>okl(c)[0]>.7,Q=c=>lt(c)?bed(p,c,{a:p.b==c?p.d:p.b,b:p.d==p.g?p.c:p.d,c:p.c,s:T(p.t2,-.06),t2:T(p.s,-.08)}):bed(p,c,{b:c==p.b?p.i:p.b,c:c==p.c?p.a:p.c});
  // a panel: ground, drawing, small growth round it, edging
  const panel=(O,A,B,c,fn,z=1)=>{const q=Q(c),big=cell(A*2+2,B*2+2,g=>fn(g,q)),m=cell(A*2+12,B*2+12,g=>{flat(g,O,q,4);const f=field(A+1,B+1,k=>{k.fillStyle='#000';trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[12*z,'#000']]);big.lay(k,0,0)},q,{seed:5,scale:.46,big:0,gap:1});quad(g,g=>f.forEach(e=>e(g)));big.lay(g,0,0);rim(g,O,{...p,b:c==p.b?p.d:p.b},z,lt(c)?p.b:p.a);bands(g,O,[[.6,lt(c)?p.d:p.a]],1-5.2*z/min(A,B))});return m};
  const Star=(R,n=8)=>(g,q)=>{for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n);palmette(g,R*.62,0,R*.2,0,q,i%2);for(const s of[-1,1])leaf(g,R*.3,0,R*.26,s*.4,s*.8,q,i%2?q.s:q.t2);g.rotate(PI/n);rosette(g,R*.5,0,R*.075,6,q,0,2);g.restore()}rosette(g,0,0,R*.27,12,q,0,3)};
  const Cart=(A,B)=>(g,q)=>{for(const s of[-1,1]){cloud(g,0,s*B*.5,A*.36,s>0?PI:0,q.c,q,0);palmette(g,s*A*.58,0,B*.34,s>0?0:PI,q,0);for(const e of[-1,1]){leaf(g,s*A*.4,0,B*.4,(s>0?0:PI)+e*.8,e*.8,q,q.s);rosette(g,s*A*.5,e*B*.5,B*.13,6,q,0,1)}}rosette(g,0,0,B*.27,10,q,0,3);for(const s of[-1,1])leaf(g,0,0,A*.36,s>0?0:PI,0,q,q.t2)};
  const Quat=R=>(g,q)=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);cloud(g,0,-R*.5,R*.3,0,q.a,q,1);shah(g,R*.78,0,R*.12,0,q,2);g.rotate(PI/4);palmette(g,R*.42,0,R*.17,0,q,i%2);g.restore()}rosette(g,0,0,R*.24,12,q,0,0)};
  wash(g,w,h,p);yield;let a,b,items=[],bigg;const add=(c,x,y,r=0)=>items.push([c,x,y,r]);  if(v==3){// one great star with a ring of cartouches; more rings beyond
   const n=8,X=ceil(max(o.cx,w-o.cx)),Y=ceil(max(o.cy,h-o.cy)),st=panel(star(164,16,.13),164,164,p.d,Star(164,16),1.2);yield;const c1=panel(capsule(52,38),52,38,p.a,Cart(52,38));yield;const s2=panel(star(33),33,33,p.b,Star(33),.8);yield;const c2=panel(capsule(66,34),66,34,p.d,Cart(66,34));yield;
   const F=room(o,w,h),size=new Map([[c1,[52,38]],[s2,[34,34]],[c2,[27,52]]]);let put=[];for(let k=0;k<n*2;k++){const t=k*TAU/n/2;put.push(k%2?[s2,216,t]:[c1,226,t]);}for(let k=0;k<16;k++){const t=(k+.5)*TAU/16;put.push([k%2?c2:c2,340,t,k])}for(let k=0;k<16;k++)put.push([s2,308,k*TAU/16]);for(let k=0;k<24;k++)put.push([k%2?s2:c1,F&&k%12==0?424:446,k*TAU/24]);for(let k=0;k<28;k++)put.push([k%2?c2:s2,560,k*TAU/28]);
   // in the whole carpet only those that stand whole inside the border
   if(F)put=put.filter(([c,r,t,z])=>{const[A,B]=z!=null?size.get(c):c==c2?[66,34]:size.get(c),R=r+(z!=null?14:0),C=abs(cos(t)),S=abs(sin(t));return R*C+A*C+B*S*.8<=F[0]&&R*S+A*S+B*C*.8<=F[1]});
   const lay=(g)=>{for(const[c,r,t,z]of put){g.save();g.rotate(t);if(z!=null){g.translate(r+14,0);g.rotate(PI/2);c.lay(g,0,0,.78,.78)}else c.lay(g,r,0);g.restore()}};
   yield*four(g,o.cx,o.cy,w,h,field(X,Y,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';lay(k);dot(k,0,0,170,'#000')},p,{seed:4,scale:.62}));g.save();g.translate(o.cx,o.cy);lay(g);st.lay(g,0,0);g.restore();yield;return}
  if(v==0){a=122;b=124;const S=panel(star(61),61,61,p.i,Star(61)),C=panel(capsule(57,37),57,37,p.d,Cart(57,37));yield;add(S,0,0);add(S,a,b);add(C,a,0);add(C,0,b);const t=atan2(b,-a);bigg=g=>{for(const s of[-1,1]){leaf(g,a/2,b/2,17,t+(s>0?0:PI)+.3,.7,p,p.s);leaf(g,a/2,b/2,17,t+(s>0?0:PI)-.3,-.7,p,p.t2);bud(g,a/2+cos(t)*15*s,b/2+sin(t)*15*s,6,t+(s>0?0:PI),p.b,p)}rosette(g,a/2,b/2,9,10,p,0,3)}}
  if(v==1){a=148;b=135;const S=panel(star(66,8,.2),66,66,p.d,Star(66)),C=panel(capsule(76,27),76,27,p.i,Cart(76,27),.9),D=panel(capsule(62,27),62,27,p.i,Cart(62,27),.9);yield;const F=panel(four4(84),84,84,p.b,Quat(84));yield;add(S,0,0);add(C,a,0);add(D,0,b,PI/2);add(F,a,b);bigg=()=>{}}
  if(v==2){a=136;b=135;const S=panel(four4(70),70,70,p.d,Quat(70)),C=panel(capsule(50,23),50,23,p.i,Cart(50,23),.85),F=panel(star(50,12,.2),50,50,p.b,Star(50,12));yield;add(S,0,0);add(S,a,b);add(F,a,0);add(F,0,b);add(C,a/2,b/2,atan2(b,a)-PI/2+.0);bigg=()=>{}}
  const lay=(g,all)=>{for(const[c,x,y,r]of items)for(const s of x?(all?[1,-1]:[1]):[1])for(const e of y?(all?[1,-1]:[1]):[1]){g.save();g.translate(s*x,e*y);g.rotate(r*s*e);c.lay(g,0,0);g.restore()}};
  const cl=cell(a*2,b*2,g=>{lay(g,1);quad(g,bigg)});yield;const bg=tile(a,b,0,cl,p,{seed:6,scale:.6,big:0});yield;for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*2))bg.lay(g,x,y);yield}};

/* ============================================================ 10 the Portuguese carpets */
designs['portuguese-flames']={fa:'پرتغالی لوزی‌های شعله‌ای',en:'Portuguese flame lozenges',from:'Khorasan',tone:['copper','blue','ivory','rose'],
 dyes:[dy('#1C0C0C','#6E2414','#B8502C','#16365C','#F4E4C0','#DFA440','#2E7E84','#8E9A54','#4E7A5A','#FBF2D6'),
  dy('#081022','#17376A','#2A5C98','#7A1C38','#F2E6CC','#E0A24C','#5FAFB4','#A2B07A','#4C8C7C','#FBF3DE'),
  dy('#1C1418','#5C2238','#EDE0C4','#8C2434','#FAF3E0','#D98C3A','#2F6E86','#7E9058','#4C7A68','#FFFAEA'),
  dy('#220C16','#7A2040','#C6526C','#2C2A60','#F8E8D0','#E8B056','#4E9C94','#9CB070','#5C7E9A','#FFF4E0')],
 draw:function*(g,w,h,p,o){const v=o.v;
  // one serrated lozenge: flames lean up every side; e bends the sides in or out
  const flame=(A,B,s,d,e=1)=>{const L=hypot(A,B),n=max(3,round(L/s)),P=t=>[A*sin(t*PI/2)**(2/e),-B*cos(t*PI/2)**(2/e)],q=[];
    const base=[];for(let i=0;i<=200;i++)base.push(P(i/200));const len=[0];for(let i=1;i<=200;i++)len.push(len[i-1]+hypot(base[i][0]-base[i-1][0],base[i][1]-base[i-1][1]));const G=len[200];let j=0;const pos=l=>{while(j<199&&len[j+1]<l)j++;while(j>0&&len[j]>l)j--;const u=(l-len[j])/(len[j+1]-len[j]||1),a=base[j],b=base[j+1],m=hypot(b[0]-a[0],b[1]-a[1])||1;return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,(b[0]-a[0])/m,(b[1]-a[1])/m]};
    const st=G/n;for(let k=0;k<n;k++)for(let i=0;i<7;i++){const t=i/7,out=d*sin(PI*t**.75)**1.4,[x,y,tx,ty]=pos((k+t)*st),X=x+ty*out-tx*out*.55,Y=y-tx*out-ty*out*.55;q.push([max(0,X),min(0,Y)])}q.push([A,0]);
    const o=[...q],r=q.slice(0,-1).reverse();r.forEach(([x,y])=>o.push([x,-y]));q.slice(1).forEach(([x,y])=>o.push([-x,-y]));r.slice(0,-1).forEach(([x,y])=>o.push([-x,y]));return o};
  const D=[[p.d,p.a,p.b,p.g,p.c,p.i,p.d,p.b],[p.g,p.i,p.d,p.c,p.b,p.g,p.a,p.d],[p.d,p.g,p.c,p.b,p.g,p.d,p.i,p.c],[p.d,p.b,p.i,p.g,p.c,p.a,p.d,p.g]][v];
  const lt=c=>okl(c)[0]>.72,Q=new Map(),qq=(c,n)=>{const k=c+n;if(!Q.has(k)){const l=lt(c),x=[p.a,p.b,p.c,p.d,T(p.g,okl(p.g)[0]>.8?-.3:0,1.2)].filter(e=>abs(okl(e)[0]-okl(c)[0])>.13||abs(okl(e)[2]-okl(c)[2])>.9);Q.set(k,bed(p,c,{a:l?p.d:p.i,b:x[(n+1)%x.length],c:x[(n+2)%x.length],s:l?T(p.t2,-.05):T(p.s,.03),t2:l?p.s:T(p.t2,.08)}))}return Q.get(k)};
  // the band between two lozenges: ground, then flowers on their stem
  const motif=new Map(),band=(g,A,B,wd,c,n,e,vis)=>{const q=qq(c,n%5),d=min(8,wd*.26),O=flame(A,B,d*1.55,d,e);bands(g,O,[[3.6,p.k],[2.4,tone(lt(c)?p.d:p.a).m]]);trace(g,O);g.fillStyle=q.g;g.fill();const M=flame(A-wd*.62*hypot(1,A/B)*.72,B-wd*.62*hypot(1,B/A)*.72,1e9,0,e);if(M.some(e=>!isFinite(e[0]))||A<wd*1.2)return;
    const M0=(()=>{const f=(A-wd*.62*hypot(1,A/B)*.74)/A,m=[];for(let i=0;i<=60;i++){const t=i/60*PI/2;m.push([A*f*sin(t)**(2/e),-B*f*cos(t)**(2/e)])}const r=m.slice(0,-1).reverse();return[...m,...r.map(([x,y])=>[x,-y]),...m.slice(1).map(([x,y])=>[-x,-y]),...r.slice(0,-1).map(([x,y])=>[-x,y])]})();
    line(g,[...M0,M0[0]],[[2,p.k],[1,q.s]]);const z=wd*.3,key=c+n%5+'/'+round(wd);if(!motif.has(key))motif.set(key,[0,1,2].map(k=>cell(z*4.6,z*3.4,g=>{for(const s of[0,PI])for(const e of[-1,1])leaf(g,cos(s)*z*.3,0,z*1.75,s+e*.62,e*.9,q,e>0?q.s:q.t2);k==0?palmette(g,0,z*.1,z*1.12,-PI/2,q,0):k==1?rosette(g,0,0,z*.86,8,q,0,1):rosette(g,0,0,z*.7,6,q,0,2)})));const m=motif.get(key);
    along(M0,z*3.1,(x,y,a,i)=>{if(!vis(x,y))return;g.save();g.translate(x,y);g.rotate(a);m[i%2?0:1+(i>>1)%2].lay(g,0,0);g.restore()})};
  if(v==1){// a net of small nested lozenges
   const a=122,b=135,c=[0,1].map(z=>cell(a*2+24,b*2+24,g=>{g.save();const R=[1,.8,.61,.43,.26];R.forEach((r,i)=>{const n=(i+z*3)%8;band(g,(a-7)*r,(b-7)*r,i==0?24:23,[[p.d,p.i,p.g,p.b,p.d],[p.c,p.d,p.b,p.d,p.i]][z][i],i+z,1,()=>1)});const q=qq(z?p.i:p.d,1);rosette(g,0,0,14,12,q,0,3);g.restore()}));yield;wash(g,w,h,p);
   const bg=tile(a,b,0,0,{...p,b:p.d},{seed:3,scale:.6,cut:k=>{for(const[x,y]of[[0,0],[a,b]]){k.save();k.translate(x,y);dia(k,a+9,b+9);k.fill();k.restore()}}});for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;for(const[i,j,x,y]of grid(o.cx,o.cy,w,h,a,b))if(!((i+j)%2))c[j&1].lay(g,x,y);yield;return}
  const k=[1.46,1,1.5,1.05][v],e=[1,1,1.38,.86][v],wd=[33,0,38,30][v],far=max(o.cx,w-o.cx)+h*k*.6,R0=v==0?408:v==2?430:min(far,900);
  wash(g,w,h,p);yield;
  {// the open ground round the figure, sown with flowers; a second lozenge stands at each far end
   const X=ceil(max(o.cx,w-o.cx)),Y=ceil(max(o.cy,h-o.cy)),q=v==2?{...p,a:p.d,b:p.b,c:p.c}:p,E=flame((v==3?330:R0)+14,((v==3?330:R0)+14)/k,1e9,0,e).filter(c=>isFinite(c[0]));yield*four(g,o.cx,o.cy,w,h,field(X,Y,b=>{b.fillStyle='#000';b.fillRect(0,0,X+1,Y+1);b.globalCompositeOperation='destination-out';for(let i=0;i<(v==3?4:1);i++){b.save();b.translate(i*430,0);trace(b,E);b.fill();bands(b,E,[[14,'#000']]);b.restore()}},q,{seed:5,scale:.9}))}
  const cs=v==3?[-2,-1,0,1,2].map(i=>o.cx+i*430):[o.cx],top=v==3?330:R0;let n=0;
  for(let A=top;A>wd*.9;A-=wd*(v==2?(n%2?1.05:1.3):hypot(1,k)*.78)){for(const x of cs){if(x-A>w+20||x+A<-20)continue;g.save();g.translate(x,o.cy);band(g,A,A/k,wd*(v==2&&n%2?.85:1),D[n%8],n,e,(X,Y)=>X+x>-20&&X+x<w+20&&Y+o.cy>-20&&Y+o.cy<h+20);g.restore()}n++;yield}
  for(const x of cs)rosette(g,x,o.cy,24,12,qq(p.d,1),0,3);yield}};
}
}
export default designs;
