/* designs of the school: tradition
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, beads, ceil, cell, cnv, contour, cord, cos, ctx, dot, field,
  floor, four, frame, girth, grid, guard, heart, hex, hypot, ink, ivory, lch, leaf, lotus, max, min, ogee, okl,
  palmette, petal, polar, rng, rosette, round, shaded, sin, spr, sqrt, tonal, tone, trace, turn, under,
} from '../loom.js';

const designs = {};
{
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
/* a border running down both sides, its inner edge X from the centre; fn draws one repeat R long, W wide, x outwards */
const sides=function*(g,w,h,o,X,W,R,p,ground,fn,gu=[[7,1],[12,0],[6,2]]){const c=cell(W,R,g=>{g.fillStyle=ground.g;g.fillRect(-W/2,-R/2-1,W,R+2);under(g,-W/2,-R/2-1,W,R+2,ground,5,.9);fn(g)});yield;
 for(const s of[1,-1]){if(s>0?o.cx+X>w:o.cx-X<0)continue;g.save();g.translate(o.cx,0);g.scale(s,1);g.translate(X,0);let x=0;const stripe=(ww,v,dk)=>{g.save();g.translate(x,0);g.transform(0,1,1,0,0,0);guard(g,h,0,ww,p,v,dk);g.restore();x+=ww};for(const[a,b,c]of gu){stripe(a,b,c);yield}
  for(let k=-ceil(o.cy/R)-1;o.cy+(k-.5)*R<h;k++)c.lay(g,x+W/2,o.cy+k*R);x+=W;yield;for(const[a,b,c]of[...gu].reverse()){stripe(a,b,c);yield}g.fillStyle=p.k;g.fillRect(x,0,w+h,h);g.fillStyle=p.f;g.fillRect(x+1,0,w+h,h);under(g,x+1,0,w+h,h,{t:T(p.f,.05),u:T(p.f,-.05)},3,.8);
  // beyond the frame the outer band is woven tone on tone
  const F=tonal(p,p.f,.62),z=54,m=cell(z,z*2,g=>{for(const k of[-1,1]){coil(g,-z*.2,k*z*.5,z*.27,k,0,F,{f:F.a,f2:F.b,n:1.5,w:1,l:.36});palmette(g,z*.28,k*z*.5,9,0,F,0)}rosette(g,z*.24,0,8,8,F,0,3);for(const k of[-1,1])rosette(g,z*.24,k*z,8,8,F,0,3)});for(let X2=x+8;o.cx*(s<0)+(w-o.cx)*(s>0)>X+X2;X2+=z)for(let k=-ceil(o.cy/z/2)-1;o.cy+(k-.5)*z*2<h;k++)m.lay(g,X2+z/2,o.cy+k*z*2);g.restore()}};

/* a picture made for a broad sheet, on a narrow one: smaller, its axis on the origin, a whole row just below it */
const narrow=(g,w,h,o,B,z)=>{if(w>=300)return{cx:o.cx,cy:o.cy,w,h,ph:false};g.scale(z,z);return{cx:o.cx/z,cy:(o.cy+(o.L||85))/z+B,w:w/z,h:h/z,ph:true}};

/* ============================================================ 5 Amoghli */
/* the great Shah Abbasi: a collar of leaves round the engine's palmette */
const shah=(g,x,y,r,rot,p,v=0)=>{g.save();g.translate(x,y);g.rotate(rot);const c=[p.b,p.c,p.a][v%3];for(let i=5;i>=0;i--)for(const s of i?[-1,1]:[1]){g.save();g.translate(-r*.2,0);g.rotate(s*i*.36);shaded(g,ogee,r*(1.18-.045*i),r*.2,r*.2,i%2?p.s:c,p.k,.9);g.restore()}palmette(g,-r*.06,0,r*.82,0,p,v);g.restore()};
designs['mashhad-amoghli']={fa:'شاه‌عباسی عمواوغلی مشهد',en:'Amoghli palmettes of Mashhad',from:'Mashhad',tone:['red','navy','ivory','green'],
 dyes:[dy('#14070C','#6A0F22','#98182F','#13203F','#F0DCB4','#D98A3E','#3F7FA0','#C2A266','#5E8E72','#F8ECCE'),
  dy('#060A16','#12204A','#182B5E','#7A1428','#F0E0BC','#C23A3E','#5C9CB8','#C9A45E','#6A9A70','#FAF0D6'),
  dy('#1E120E','#5C1A22','#EEE2C6','#8E1C2C','#FAF2DE','#B02A36','#2C6286','#7C8A4C','#4A7E6C','#FFFAEA'),
  dy('#06140E','#0F3E2E','#175542','#6E1626','#F2E2B8','#D04838','#E2A848','#B9C486','#5FA082','#FAF0D0')],
 draw:function*(g,w,h,p,o){const v=o.v,a=[125,100,92,125][v],b=[135,90,67.5,90][v],lt=v==2,q=lt?{...p,a:p.b,b:p.c,c:p.d}:p,ox=v==1?0:0;
  const big=cell(a*2,b*2,g=>{quad(g,g=>{const co={kh:1,f:q.a,f2:q.b,n:1.55,w:1.5,l:.3,st:1.2};
     if(v==0){coil(g,a*.5,b*.32,b*.29,1,PI*.9,q,{...co,eye:(g,x,y)=>shah(g,x,y,17,-.6,q,1)});coil(g,a*.52,b*.76,b*.2,-1,-PI*.5,q,{...co,eye:(g,x,y)=>rosette(g,x,y,10,10,q,0,3)});shah(g,a*.12,b*.56,13,1.1,q,2);shah(g,a*.9,b*.56,12,PI*.75,q,0)}
     else if(v==1){coil(g,a*.5,b*.5,b*.43,-1,PI*.25,q,{...co,eye:(g,x,y)=>shah(g,x,y,18,PI*.25,q,2)});rosette(g,a*.1,b*.52,6,8,q,0,1);rosette(g,a*.9,b*.48,6,8,q,0,2)}
     else if(v==2){coil(g,a*.5,b*.5,b*.42,1,PI*1.2,q,{...co,w:1.3,eye:(g,x,y)=>shah(g,x,y,12,-.7,q,1)});}
     else{coil(g,a*.36,b*.5,b*.38,1,PI*.9,q,{...co,eye:(g,x,y)=>shah(g,x,y,14,.8,q,0)});coil(g,a*.78,b*.62,b*.24,-1,0,q,{...co,eye:(g,x,y)=>rosette(g,x,y,9,8,q,0,2)});shah(g,a*.76,b*.2,10,PI/2,q,2)}});
    const V=[26,24,19,22][v];shah(g,0,0,V,PI/2,q,0);for(const x of[-a,a])for(const y of[-b,b])shah(g,x,y,V,-PI/2,q,1);for(const s of[-1,1]){shah(g,s*a,0,V*.72,s>0?PI:0,q,2);shah(g,0,s*b,V*.72,s>0?-PI/2:PI/2,q,2)}
    if(v==3)for(const s of[-1,1])cloud(g,s*a*.5,0,26,0,q.i,q,0)});yield;
  const bg=tile(a,b,0,big,q,{seed:3,scale:[.62,.6,.46,.58][v],gap:[1.2,1.2,.8,1.2][v],fill:v==2?1.5:1});yield;wash(g,w,h,p);for(const[,,x,y]of grid(o.cx,o.cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;
  const e=bed(p,p.d,{b:v==0?p.b:p.c,c:v==2?p.b:p.c}),W=[84,72,70,76][v],R=[135,90,67.5,67.5][v];
  yield*sides(g,w,h,o,o.out||[338,300,372,320][v],W,R,p,e,g=>{if(v==0||v==2){// a wandering stem with great palmettes facing in and out
      const wv=s=>{const q=[];for(let i=-2;i<=62;i++){const t=i/60;q.push([s*sin(t*TAU)*W*.26,(t-.5)*R])}return q};for(const s of[1,-1]){const q=wv(s);stem(g,q,s>0?e.s:e.t2,e,1.5);for(let i=3;i<62;i+=5){const[x,y,r]=[q[i][0],q[i][1],atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0])];leaf(g,x,y,W*.13,r+(i%2?.9:-.9),i%2?-.8:.8,e,i%2?e.s:e.t2)}}
      for(const s of[-1,1]){shah(g,W*.02*s,s*R*.25,W*.24,s>0?0:PI,e,s>0?0:1);rosette(g,s*W*.36,0,W*.09,8,e,0,2);rosette(g,-s*W*.36,s*R*.25,W*.075,8,e,0,1);rosette(g,s*W*.3,s*R*.42,W*.05,6,e,0,2);rosette(g,s*W*.3,-s*R*.42,W*.05,6,e,0,1)}rosette(g,0,0,W*.12,10,e,0,3);for(const s of[-1,1])rosette(g,0,s*R/2,W*.12,10,e,0,3)}
     else{// cartouches and stars in turn
      const O=contour(W*.4,R*.33,4,.3,v==1?2.2:1.7);flat(g,O,p);rim(g,O,p,.8);shah(g,0,0,W*.2,0,p,0);for(const s of[-1,1]){rosette(g,0,s*R*.22,W*.09,8,p,0,1);for(const z of[-1,1]){leaf(g,z*W*.08,s*R*.13,W*.2,s*PI/2-z*s*.7,z*s*.8,p,p.s);leaf(g,z*W*.05,s*R*.2,W*.18,-s*PI/2+z*s*1,z*s*.8,p,p.t2)}
       const S=polar(W*.17,t=>.8+.2*abs(cos(t*4)));g.save();g.translate(0,s*R/2);flat(g,S,bed(p,e.b));rim(g,S,p,.5);rosette(g,0,0,W*.1,8,e,0,0);g.restore();for(const z of[-1,1]){isl(g,z*W*.44,s*R*.48,W*.2,z>0?PI-.3*s:.3*s,z*s,e.a,e);palmette(g,z*W*.4,s*R*.4,W*.08,z>0?PI:0,e,2)}}}});yield}};

/* ============================================================ 6 goldan */
const vase=(g,x,y,s,p,v=0)=>{g.save();g.translate(x,y);const H=74*s,prof=v==0?[[8,0],[9,-3],[5,-7],[5,-10],[17,-20],[24,-34],[20,-48],[10,-56],[8,-63],[14,-72],[15,-74]]:v==1?[[14,0],[15,-4],[8,-8],[18,-16],[29,-28],[30,-40],[20,-50],[11,-54],[12,-62],[22,-72],[23,-74]]:[[11,0],[12,-3],[7,-6],[14,-18],[17,-34],[15,-48],[9,-55],[7,-64],[11,-72],[12,-74]];
  const q=spl(prof.map(([a,b])=>[a*s,b*s]),6),O=[...q,...q.slice().reverse().map(([a,b])=>[-a,b])];
  for(const e of[-1,1]){const M=v==1?30:24;line(g,spl([[e*10*s,-62*s],[e*(M+4)*s,-66*s],[e*(M+7)*s,-50*s],[e*(M-1)*s,-36*s]],7),[[5*s+1.4,p.k],[5*s,tone(p.c).d],[3*s,tone(p.c).l]]);dot(g,e*(M+5)*s,-62*s,2.6*s+.8,p.k);dot(g,e*(M+5)*s,-62*s,2.6*s,p.a)}
  trace(g,O);ink(g,tone(p.b).m,p.k,2);g.save();g.clip();const bd=(a,b,c)=>{g.fillStyle=p.k;g.fillRect(-40*s,-b*s-.6,80*s,(b-a)*s+1.2);g.fillStyle=c;g.fillRect(-40*s,-b*s,80*s,(b-a)*s)};under(g,-40*s,-H,80*s,H,{t:tone(p.b).h,u:tone(p.b).o},4,.9);
  bd(27,44,p.d);bd(24.6,26.4,p.a);bd(44.6,46.4,p.a);bd(55,57,p.a);bd(8,11,p.a);bd(67,70,p.c);for(let i=-3;i<=3;i++){const X=i*11*s;i%2?palmette(g,X,-33*s,7.5*s,-PI/2,{...p,g:p.d},1):rosette(g,X,-35.5*s,6.4*s,8,p,0,0);petal(g,1,1);g.save();g.translate(i*7*s,-11.5*s);g.rotate(-PI/2);petal(g,12*s,2.6*s);ink(g,i%2?p.a:p.c,p.k,.7);g.restore();dot(g,i*4.5*s,-61*s,1.6*s,p.a)}
  g.fillStyle='rgba(0,0,0,.16)';g.fillRect(-40*s,-H,14*s,H);g.restore();trace(g,O);g.strokeStyle=p.k;g.lineWidth=1;g.stroke();g.restore()};
designs['kashan-goldan']={fa:'گلدانی کاشان',en:'Kashan great vase',from:'Kashan',tone:['blue','red','ivory','saffron'],
 dyes:[dy('#081024','#132C58','#1D4379','#7A1626','#F4E4C0','#C93A40','#E0A24A','#78A868','#4C8C88','#FCF2D8'),
  dy('#18070C','#6C1020','#A11C2E','#152A50','#F4E0B8','#E09A40','#4C8CB0','#9AA860','#4F8468','#FAF0D0'),
  dy('#1E1412','#3E2E54','#F0E6CE','#22426E','#FBF3E0','#B4303C','#D8923C','#54804C','#8AA05C','#FFFBEC'),
  dy('#261408','#6A3410','#D79A32','#14404C','#FCEFCC','#A82430','#1F6A78','#4C6A30','#7C7A28','#FFF6DC')],
 draw:function*(g,w,h,p,o){const v=o.v,P=[480,440,232,520][v],A=P/2,B=[135,135,135,135][v],lt=v>1,q=lt?{...p,a:p.b,b:p.c,c:p.d}:p,y0=B*[.88,.93,.95,.88][v],S=[.92,.98,.62,1][v];
  const F=[(g,x,y,r,a,k)=>shah(g,x,y,r,a,q,k%3),(g,x,y,r,a,k)=>k%3==1?posy(g,x,y,r,[q.a,q.b,q.c][k%2],q,a,6):shah(g,x,y,r,a,q,k%3),(g,x,y,r,a,k)=>k%2?rosette(g,x,y,r,10,q,0,k%3):shah(g,x,y,r,a,q,k%3),(g,x,y,r,a,k)=>k%2?posy(g,x,y,r*1.05,[p.b,p.a,p.c][k%3],q,a,6):shah(g,x,y,r,a,q,k%3)][v];
  const plant=(g,f)=>{const W=A*.9,H=v==2?B*.84:y0-68*S+B-[34,24,0,36][v];g.save();g.scale(1,f);const m=y0-68*S,z0=v==2?.56:1;
     // two tiers: great flowers on long arching stems, lesser ones on short stems between them; tip x, tip y (shares of W and H), size
     const T1=v==2?[[.36,.98,24],[.8,.74,24],[.86,.26,20]]:v==1?[[.25,.76,24],[.53,.68,24],[.78,.42,24],[.84,.04,22],[.7,-.3,17]]:[[.21,.97,24],[.47,.9,27],[.7,.72,25],[.9,.46,26],[.86,.1,24],[.64,-.2,19]],
      T2=v==2?[[.34,.5,17]]:v==1?[[.16,.42,17],[.36,.32,18],[.52,.08,17]]:[[.16,.52,17],[.35,.5,18],[.54,.35,19],[.6,.1,17],[.36,.12,14]],all=[...T1.map(e=>[...e,0]),...T2.map(e=>[...e,1])],done=[];
     mir(g,g=>{all.forEach(([a,b,r,lo],k)=>{const ex=a*W,ey=m-b*H,st=spl([[2,m],[ex*.16+3,m-H*.16-b*H*.18],[ex*.55,m-b*H*.72-H*.07],[ex*.86,ey-4*(b<.6)+8*(b>.6)],[ex,ey]],9);stem(g,st,k%2?q.t2:q.s,q,(lo?1.3:2)*z0**.5);for(let i=3;i<12;i++){const[x,y,t]=at(st,i/13);leaf(g,x,y,(lo?12:18)*(1.1-i*.03)*z0**.7,t+(i%2?.8:-.8),i%2?-.8:.8,q,i%3?q.s:q.t2)}
        if(!lo)for(const[u,e]of[[.62,1],[.78,-1]]){const[x,y,t]=at(st,u),c=t+e*1.05,L=r*1.2*z0,X=x+cos(c)*L,Y=y+sin(c)*L;stem(g,[[x,y],[X,Y]],q.s,q,.9);bud(g,X,Y,r*.36*z0**.5,c,(k+(e>0))%2?q.b:q.c,q);leaf(g,x+cos(c)*L*.4,y+sin(c)*L*.4,r*.5*z0,c+.8,.8,q,q.t2)}done.push([ex,ey,r*z0,atan2(ey-m+H*.12,ex),k,lo])});});
     stem(g,[[0,m],[0,m-H*.96]],q.s,q,2*z0**.5);for(const s of[-1,1])for(let i=1;i<7;i++)leaf(g,0,m-H*i*.13,18*z0,-PI/2+s*.75,s*.8,q,i%2?q.t2:q.s);
     mir(g,g=>{for(const[x,y,r,t,k,lo]of done.slice(0,all.length))lo?(k%2?(v==1||v==3?posy(g,x,y,r*.8,k%4==1?p.b:p.i,q,t,6):rosette(g,x,y,r*.85,10,q,0,3)):F(g,x,y,r*.8,t,k+1)):F(g,x,y,r,t,k)});
     shah(g,0,m-H*(v==1?.86:.93),26*z0,-PI/2,q,0);shah(g,0,m-H*.62,19*z0,-PI/2,q,1);rosette(g,0,m-H*.3,14*z0,12,q,0,3);
     // drooping leaves at the mouth, and what lies at the foot
     mir(g,g=>{for(const[r,l]of[[-1.2,24],[-.7,28],[-.15,30],[.4,26]])leaf(g,3*S,m-1,l*S*1.15,r,.9,q,l%4?q.s:q.t2);for(let k=0;k<(v==2?2:4);k++){const x=(34+k*24)*S,r=(8-k)*S;leaf(g,x-12*S,y0-3,19*S,-.4,-.7,q,q.s);leaf(g,x,y0-3,17*S,PI+.5,.7,q,q.t2);v%2?rose(g,x,y0-7*S,r,k%2?q.c:q.b,q):rosette(g,x,y0-7*S,r,8,q,0,k%4)}});vase(g,0,y0,S,{...p,b:v==0?p.b:v==1?p.c:p.b,c:v==1?p.b:p.c},[0,1,2,1][v]);g.restore()};
  // the niche of the second: a lobed arch, its shoulders in another dye
  const arch=v==1?(()=>{const q=spl([[A-14,B+30],[A-14,-B*.2],[A*.8,-B*.52],[A*.56,-B*.66],[A*.3,-B*.86],[0,-B*.985]],9),L=q.map(([x,y],i)=>[x-3*abs(sin(i*.7)),y]);return[...L,...L.slice(0,-1).reverse().map(([x,y])=>[-x,y])]})():0;
  // the small growth behind stays close to the ground, so the bouquet stands alone
  const e1=lt?-1:1,soft={...p,k:T(p.g,-.11),a:T(p.g,.16*e1,1.1),b:T(p.g,.11*e1,1.2),c:T(p.g,.2*e1),s:T(p.g,.1*e1),t2:T(p.g,.07*e1),i:T(p.g,lt?.05:.25)};if(v==2)Object.assign(soft,{k:'#9C9078',a:'#D8A79A',b:'#E2C08C',c:'#9FB4C4',s:'#AEBB92',t2:'#C3C8A0'});if(v==3)Object.assign(soft,{k:T(p.g,-.1),a:T(p.g,.09,.8),b:T(p.g,-.06),c:T(p.g,.12,.7),s:T(p.g,-.05),t2:T(p.g,.05)});
  const big=cell(P,B*2,g=>{plant(g,1);if(v==2){plant(g,-1)}});yield;
  const bg=cell(P,B*2,g=>{const box=k=>k.rect(-A,-B,2*A,2*B);if(v==2){const t=field(A,B,k=>{k.fillStyle='#000';k.fillRect(0,0,A+1,B+1);k.globalCompositeOperation='destination-out';k.fillRect(A-1.2,0,9,B+1);k.fillRect(0,B-1.2,A+1,9);big.lay(k,0,0)},soft,{seed:6,scale:.5,big:0,gap:1.1,fill:.8});quad(g,g=>t.forEach(f=>f(g)))}else half(g,A,B,arch?poly(arch):box,big,soft,{seed:6,rim:arch?14:2.4,scale:.62,gap:1.2,fill:.8});big.lay(g,0,0)});yield;
  let top=0;if(arch){const e=bed(p,p.d,{b:p.b,c:p.c});top=cell(P,B*2,g=>{g.beginPath();g.rect(-A,-B,P,2*B);poly(arch)(g);g.clip('evenodd');g.fillStyle=e.g;g.fillRect(-A,-B,P,2*B);under(g,-A,-B,P,2*B,e,3,.9);mir(g,g=>{coil(g,A*.62,-B*.8,B*.17,1,2,e,{f:e.a,f2:e.b,w:1.2,l:.38});coil(g,A*.86,-B*.62,B*.17,-1,-1,e,{f:e.b,f2:e.a,w:1.2,l:.38});coil(g,A*.4,-B*.92,B*.08,-1,0,e,{f:e.a,w:1,l:.4});for(let k=0;k<7;k++)rosette(g,A-1,B*(-.25+k*.2),5,8,e,0,k%3)});half(g,A,B,k=>{k.rect(-A,-B,P,2*B)},0,e,{seed:4,scale:.4,rim:3,cut:k=>{trace(k,arch);k.fill();bands(k,arch,[[10,'#000']]);dot(k,A*.62,-B*.8,B*.2,'#000');dot(k,A*.86,-B*.62,B*.2,'#000')}})});yield}
  wash(g,w,h,p);g.save();const n=narrow(g,w,h,o,B,v==2?.75:.52);for(const[i,j,x,y]of grid(n.cx,n.cy,n.w,n.h,A,B*2))if(!(i%2)==(v==2||n.ph)){bg.lay(g,x,y);if(top){top.lay(g,x,y);g.save();g.translate(x,y);g.beginPath();g.rect(-A,-B,P,2*B);g.clip();cord(g,arch,p,1,1);g.restore()}}g.restore();yield}};

}
{ /* villages and tribes: straight lines, steps and hooks */
/* ---------- helpers of this file ---------- */
const Pt=(g,q)=>{g.beginPath();for(let i=0;i<q.length;i++)i?g.lineTo(q[i][0],q[i][1]):g.moveTo(q[i][0],q[i][1]);g.closePath()};
const uniq=q=>q.filter((a,i)=>{const b=q[(i+q.length-1)%q.length];return hypot(a[0]-b[0],a[1]-b[1])>.01});
const quad=q=>{const o=[...q],r=[...q].reverse();r.forEach(([x,y])=>o.push([x,-y]));q.forEach(([x,y])=>o.push([-x,-y]));r.forEach(([x,y])=>o.push([-x,y]));return uniq(o)};
/* slanting lines become stairs, as they must on a coarse loom */
const stair=(q,u)=>{const o=[];q.forEach((a,i)=>{const b=q[(i+1)%q.length];o.push(a);const dx=b[0]-a[0],dy=b[1]-a[1];if(abs(dx)<.5||abs(dy)<.5)return;const n=max(1,round(min(abs(dx),abs(dy))/u)),hx=dx*dy>0;for(let k=0;k<n;k++){const x0=a[0]+dx*k/n,y0=a[1]+dy*k/n,x1=a[0]+dx*(k+1)/n,y1=a[1]+dy*(k+1)/n;o.push(hx?[x1,y0]:[x0,y1]);if(k<n-1)o.push([x1,y1])}});return uniq(o)};
const sc=(q,s,t=s)=>q.map(([x,y])=>[x*s,y*t]),mv=(q,x,y)=>q.map(a=>[a[0]+x,a[1]+y]);
const inset=(q,d)=>q.map((b,i)=>{const n=q.length,a=q[(i+n-1)%n],c=q[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1]),m=hypot(c[0]-b[0],c[1]-b[1]),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,vx=(c[0]-b[0])/m,vy=(c[1]-b[1])/m,nx=-uy-vy,ny=ux+vx,k=max(.35,(nx*nx+ny*ny)/2);return[b[0]+nx*d/k,b[1]+ny*d/k]});
/* coloured lines following a shape inwards, listed from the edge: [thickness,dye] */
const rim=(g,q,l,out=1.3,k)=>{g.lineJoin='miter';g.miterLimit=6;if(k){Pt(g,q);g.strokeStyle=k;g.lineWidth=out*2;g.stroke()}g.save();Pt(g,q);g.clip();let s=0;const c=l.map(([w,f])=>[s+=w,f]).reverse();for(const[w,f]of c){Pt(g,q);g.strokeStyle=f;g.lineWidth=w*2;g.stroke()}g.restore()};
const poly=(g,q,f,k,lw=1)=>{Pt(g,q);if(k){g.lineJoin='miter';g.miterLimit=4;g.strokeStyle=k;g.lineWidth=lw*2;g.stroke()}g.fillStyle=f;g.fill()};
const Dm=(a,b=a)=>[[0,-b],[a,0],[0,b],[-a,0]],Oc=(a,b=a,c=.42)=>quad([[a*c,-b],[a,-b*c]]),Hx=(a,b,c=.5)=>quad([[a*c,-b],[a,0]]);
const Sq=(a,b=a)=>[[-a,-b],[a,-b],[a,b],[-a,b]],Star=r=>Array.from({length:16},(_,i)=>{const z=r*(i%2?.765:1),t=i*TAU/16;return[z*sin(t),-z*cos(t)]});
/* latch hooks along every side, turning away from its middle */
const hooks=(g,q,st,h,c,k,lw=1.5,from=0)=>{for(const[f,w]of[[k,lw+1.3],[c,lw]]){if(!f)continue;g.strokeStyle=f;g.lineWidth=w;g.lineJoin='miter';g.lineCap='butt';g.beginPath();q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1]),n=round(l/st);if(n<1)return;const tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,nx=ty,ny=-tx,flat=abs(tx)<.1||abs(ty)<.1;for(let j=0;j<n;j++){const t=(j+.5)*l/n,s=flat?(t<l/2?-1:1):(abs(a[1])>abs(b[1])?-1:1),x=a[0]+tx*t,y=a[1]+ty*t,P=(d,e)=>[x+nx*d+tx*e*s,y+ny*d+ty*e*s];g.moveTo(...P(from,0));g.lineTo(...P(h,0));g.lineTo(...P(h,st*.5));g.lineTo(...P(h*.55,st*.5))}});g.stroke()}};
/* small motifs written knot by knot. m: h mirrors left-right, q both ways (last column/row is the axis) */
const bm=(s,m)=>{let r=s.trim().split(/\s+/);if(m)r=r.map(l=>l+[...l].slice(0,-1).reverse().join(''));if(m=='q')r=[...r,...r.slice(0,-1).reverse()];return r};
const pots=(p,n=0)=>{const i=ivory(p),[A,B,C]=[[p.a,p.b,p.c],[p.b,p.a,p.c],[p.c,p.a,p.b],[i,p.b,p.c],[p.s,p.a,p.b],[p.t2,i,p.a]][n%6];return{A,B,C,S:p.s,T:p.t2,I:i,K:p.k,D:p.d,G:p.g}};
const knit=(g,r,u,P,k)=>{const W=r[0].length,H=r.length;g.save();g.translate(-W*u/2,-H*u/2);const run=(e,f)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=r[y][x];if(c=='.')continue;let n=1;while(r[y][x+n]==c)n++;g.fillStyle=f||P[c];g.fillRect(x*u-e,y*u-e,n*u+2*e,u+2*e);x+=n-1}};if(k)run(min(.8,u*.55),k);run(.05);g.restore()};
const spr=(r,u,P,k)=>{const W=r[0].length*u,H=r.length*u,c=cell(W+4,H+4,g=>knit(g,r,u,P,k));c.r=max(W,H)/2;c.w=W;c.h=H;return c};
const BM={
 bird:bm(`...........T.T... ...........TTT... ...........AAA... T..........AIAAC. TT.........AAA... ATT........AA.... BATT......AAA.... ABATT....AAAA.... .ABATTTAAABAAA... ..ABAAAABCBAAA... ...AABBBCICBA.... ....AABBBCBA..... ......AAAAA...... .......S.S....... ......SS.SS......`),
 chick:bm(`........CC.. .......AAA.. .......AIAC. A......AA... BA....AAA... ABAAAABAA... .ABBBBBA.... ..AABBA..... ....S.S.....`),
 goat:bm(`........A..A.. .........A.AA. ..........AIA. A........AAAA. AA.......AA... .AAAAAAAAAA... .ABABABABAA... .AABABABAAA... .AAAAAAAAAA... .AA.AA.A.AA... .A...A.A..A... .A...A.A..A...`),
 boteh:bm(`.....AA.. ....ABBA. .....A.BA ......ABA ...AAAABA ..ABBBBBA .ABCCCBBA ABCIICCBA ABCICCCBA ABCCCCBA. .ABBBBA.. ..ABBA... ...AA....`),
 bush:bm(`.....A ....AB .....A ..A..S .AB..S ..AS.S ....SS A....S BA...S .AS..S ...SSS .....S ....SS`,'h'),
 carn:bm(`A.A.A .AAAA ..BAB ...BB ....S .T..S ..T.S ...TS ....S`,'h'),
 esse:bm(`AAAAAA.. A....A.. A.BB.... A.B..... AAAAAAAA .....B.A ....BB.A ..A....A ..AAAAAA`),
 star:bm(`....A .A.AB ..AAB .AABC ABBCI`,'q'),
 rose:bm(`...AA .AABB .ABBC ABBCC ABCCI`,'q'),
 cross:bm(`.A. ABA .A.`),
 bud:bm(`..A.. .ABA. ABIBA .ABA. ..A..`),
 comb:bm(`A.A.A.A AAAAAAA ...B... ..BBB.. ...B...`),
 kochak:bm(`AAA...A A.A...A A.....A AAAAA.B ....A.B ....ABC`,'q'),
 mem:bm(`...AAAA ...A... ...A.AA AAAA..B A....BB A.A.BBC A.ABBCI`,'q'),
 tree:bm(`......A .....AB ......A ...A..S ..AB..S ...AS.S .....SS .A....S ABA...S .AS...S ...SS.S .....SS A.....S BA....S AS....S ..SS..S ....SSS ......S .....SS`,'h'),
};
/* uneven dye: every few rows of knots a little lighter or darker */
const abrash=(g,x,y,w,h,c,s=3,amp=.03)=>{const R=rng(s);let d=0,to=0;for(let Y=y;Y<y+h;){const e=1.2+R()*3.4;if(R()<.12)to=(R()*2-1)*amp;d+=(to-d)*.3;g.fillStyle=T(c,round((d+(R()-.5)*amp*.35)*250)/250);g.fillRect(x,Y,w,e+.3);Y+=e}};
/* strew motifs of falling size over all that `block` leaves open; the shape of each is a few circles */
const strew=(X,Y,block,kinds,o={})=>{X=ceil(X)+1;Y=ceil(Y)+1;const R=rng(o.seed||5),sym=o.sym??2,a=new Uint8Array(X*Y),low=[],top=[],nodes=[];
 if(block){const b=ctx(cnv(X,Y));block(b);const d=b.getImageData(0,0,X,Y).data;for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>90?0:1}
 const at=(x,y)=>{if(sym)x=abs(x);if(sym>1)y=abs(y);x=floor(x);y=floor(y);return x<0||y<0||x>=X||y>=Y?0:a[y*X+x]};
 const free=(x,y,r)=>{if(at(x,y))return 0;for(const[q,n]of r>5?[[1,16],[.55,8]]:r>1.6?[[1,8]]:[[1,4]])for(let i=0;i<n;i++)if(at(x+r*q*cos(i*TAU/n),y+r*q*sin(i*TAU/n)))return 0;return 1};
 const mark=(x,y,r)=>{for(let j=max(0,floor(y-r));j<=min(Y-1,y+r);j++)for(let i=max(0,floor(x-r));i<=min(X-1,x+r);i++)if((i-x)**2+(j-y)**2<=r*r)a[j*X+i]=1};
 for(const k of kinds){const N=X*Y/k.n,G=k.gap??1.2,mine=[];for(let i=0;i<N;i++){let x=R()*X,y=R()*Y,ax=0;const z=floor(R()*840),B=k.body?k.body(z):[[0,0,k.r]],rr=k.body?max(...B.map(b=>hypot(b[0],b[1])+b[2])):k.r;
   if(sym&&x<rr+G){if(k.off||x>rr*.6)continue;x=0;ax=1}if(sym>1&&y<rr+G){if(k.off||y>rr*.6)continue;y=0;ax|=2}if(ax&&k.body)continue;
   if(!B.every(b=>free(x+b[0],y+b[1],b[2]+G)))continue;if(k.sp&&mine.some(m=>hypot(m[0]-x,m[1]-y)<k.sp))continue;B.forEach(b=>mark(x+b[0],y+b[1],b[2]+G*.4));mine.push([x,y]);if(k.node)nodes.push([x,y,rr]);top.push(g=>k.fn(g,x,y,z,ax))}}
 // broken stems, straight and at 45 degrees, run under the flowers
 if(o.vine)nodes.forEach((m,i)=>{nodes.map((n,j)=>[hypot(n[0]-m[0],n[1]-m[1]),j]).filter(e=>e[1]!=i&&e[0]<(o.reach||70)).sort((a,b)=>a[0]-b[0]).slice(0,2).forEach(([,j])=>{const n=nodes[j],dx=n[0]-m[0],dy=n[1]-m[1],s=min(abs(dx),abs(dy)),x=m[0]+Math.sign(dx)*s,y=m[1]+Math.sign(dy)*s;low.push(g=>{g.lineJoin='miter';g.beginPath();g.moveTo(m[0],m[1]);g.lineTo(x,y);g.lineTo(n[0],n[1]);g.strokeStyle=o.k||'#000';g.lineWidth=2.6;g.stroke();g.strokeStyle=o.vine;g.lineWidth=1.3;g.stroke()})})});
 return[...low,...top]};
function*lots(g,l,n=160){for(let i=0;i<l.length;i++){l[i](g);if(i%n==n-1)yield}}
function*quarters(g,cx,cy,w,h,l){for(const sx of[1,-1])for(const sy of[1,-1]){if((sx>0?w-cx:cx)<=0||(sy>0?h-cy:cy)<=0)continue;g.save();g.translate(cx,cy);g.scale(sx,sy);yield*lots(g,l);g.restore();yield}}
function*halves(g,cx,l){for(const s of[1,-1]){g.save();g.translate(cx,0);g.scale(s,1);yield*lots(g,l);g.restore();yield}}
const quarterly=(g,l)=>{for(const x of[1,-1])for(const y of[1,-1]){g.save();g.scale(x,y);l.forEach(f=>f(g));g.restore()}};
/* one drawing for lying and standing sheets: the long way of the carpet is always x, its axis midway between the two borders */
function*turnd(g,w,h,o,fn){g.save();if(h>w){g.transform(0,1,1,0,0,0);yield*fn(h,w,{...o,cx:o.cy,cy:w/2})}else yield*fn(w,h,{...o,cy:h/2});g.restore()}
/* the great toothed leaf of Heris: a spine in straight pieces, teeth like a saw */
const saw=(g,x,y,l,rot,bend,p,c,c2,w=.2)=>{const N=l>26?7:l>15?5:4,S=t=>[l*t,bend*l*(t*t-.45*t)],mk=(m,t0,t1)=>{const U=[],D=[];for(let i=0;i<N;i++){const t=t0+(t1-t0)*i/N,e=t0+(t1-t0)*(i+.86)/N,W=t=>l*w*m*(sin(PI*min(1,t+.06)**.75)**.8||0);const a=S(t),b=S(e);U.push([a[0],a[1]-W(t)*.62],[b[0],b[1]-W(e)*1.12]);D.push([a[0],a[1]+W(t)*.62],[b[0],b[1]+W(e)*1.12])}return[S(t0),...U,S(t1),...D.reverse()]};
 g.save();g.translate(x,y);g.rotate(rot);poly(g,mk(1,0,1),c,p.k,.9);if(l>9){poly(g,mk(.56,.1,.86),c2);if(l>16)poly(g,mk(.24,.16,.72),T(c2,.09))}g.beginPath();for(let i=0;i<=5;i++){const s=S(i*.17);i?g.lineTo(s[0],s[1]):g.moveTo(s[0]-l*.07,s[1])}g.strokeStyle=p.k;g.lineWidth=max(.5,l*.026);g.stroke();g.restore()};
/* the angular palmette, looking along rot */
const FAN=[[0,-1],[.2,-.7],[.44,-.88],[.5,-.52],[.88,-.52],[.72,-.16],[.98,.1],[.56,.3],[.34,.62],[0,.5]],FA=[...FAN,...FAN.slice(1,-1).reverse().map(([x,y])=>[-x,y])];
const fan=(g,x,y,r,rot,p,v=0)=>{const i=ivory(p),[A,B,C,D]=[[p.a,p.b,i,p.c],[p.b,p.a,p.d,i],[p.c,i,p.b,p.a],[i,p.c,p.a,p.b]][v%4];g.save();g.translate(x,y);g.rotate(rot+PI/2);
 for(const s of[-1,1])saw(g,s*r*.1,r*.5,r*.95,s>0?-.42:PI+.42,-s*.7,p,p.s,T(p.s,.07));poly(g,sc(FA,r),A,p.k,1);g.translate(0,r*.02);poly(g,sc(FA,r*.76),T(A,-.09));poly(g,sc(FA,r*.68),B);if(r>8){poly(g,mv(sc(FA,r*.42),0,r*.06),C,p.k,.5);poly(g,mv(Dm(r*.13,r*.2),0,r*.02),D);g.fillStyle=i;for(const[X,Y]of[[-.62,-.3],[.62,-.3],[0,-.68],[-.32,-.58],[.32,-.58]])g.fillRect(X*r-r*.035,Y*r-r*.035,r*.08,r*.08)}
 poly(g,[[-r*.3,r*.62],[-r*.16,r*.36],[r*.16,r*.36],[r*.3,r*.62],[0,r*.86]],p.s,p.k,.7);g.restore()};
/* the eight-petalled village rosette */
const oct=(g,x,y,r,p,v=0,n=8)=>{const i=ivory(p),[A,B,C]=[[p.a,p.b,p.d],[p.b,i,p.k],[p.c,p.a,p.b],[i,p.c,p.b],[p.s,p.a,p.d]][v%5];g.save();g.translate(x,y);poly(g,Oc(r*.8),p.k,p.k,r*.05);for(let e=0;e<n;e++){g.save();g.rotate(e*TAU/n);const w=8/n,c=e%2&&r>7?T(A,-.08):A;poly(g,[[r*.2,0],[r*.52,-r*.27*w],[r*.9,-r*.25*w],[r*1,-r*.08],[r*1,r*.08],[r*.9,r*.25*w],[r*.52,r*.27*w]],c,p.k,.45);if(r>6.5)poly(g,[[r*.34,0],[r*.6,-r*.12],[r*.8,-r*.1],[r*.8,r*.1],[r*.6,r*.12]],B);g.restore()}poly(g,Oc(r*.34),C,p.k,.5);if(r>5)poly(g,Dm(r*.2),i);if(r>9)poly(g,Dm(r*.09),p.b);g.restore()};
const dye=(f,g,d,a,b,c,s,t2,i,k)=>({k:k||T(f,-.2,.7),f,g,t:T(g,.04),u:T(g,-.05),d,a,b,c,s,t2,i});
/* border stripes along x, set out from cx so that both halves mirror */
function*stripes(g,w,y,list,p,cx,flip){g.save();if(flip){g.translate(0,y);g.scale(1,-1);y=0}for(const[H,kind,bg,n=0]of list){const c=bg||p.k;g.fillStyle=c;g.fillRect(-1,y,w+2,H+.3);const P=pots(p,n),i=P.I,m=y+H/2,rep=(per,fn,sn=1)=>{const t=Array.from({length:sn},(_,z)=>cell(per+2,H,g=>fn(g,z))),N=ceil(max(cx,w-cx)/per)+1;for(let e=0;e<N;e++){t[e%sn].lay(g,cx+(e+.5)*per,m);t[e%sn].lay(g,cx-(e+.5)*per,m,-1)}};
  if(kind=='pole')rep(H*2.4,g=>{const q=H*.6;[P.A,p.k,P.B,p.k,P.A].forEach((f,e)=>{const x=-H*1.2+(e-1)*q-q*.4;poly(g,[[x+q*.8,-H/2],[x+q*1.8,-H/2],[x+q*2.6,H/2],[x+q*1.6,H/2]],[p.k,P.A,p.k,P.B,p.k][e])})});
  if(kind=='teeth')rep(H*1.1,g=>{const e=H*.55;poly(g,[[-e-1,-H/2],[e+1,-H/2],[e+1,-H*.3],[e*.5,-H*.3],[e*.5,0],[e*.2,0],[e*.2,H*.34],[-e*.2,H*.34],[-e*.2,0],[-e*.5,0],[-e*.5,-H*.3],[-e-1,-H*.3]],P.A);g.fillStyle=P.B;g.fillRect(-e*.14,-H*.32,e*.28,H*.4)});
  if(kind=='dog')rep(H*1.15,g=>{g.lineJoin='miter';const e=H*.575,u=H/7;g.strokeStyle=P.A;g.lineWidth=u*1.35;g.beginPath();g.moveTo(-e-1,H/2-u*.7);g.lineTo(e+1,H/2-u*.7);g.moveTo(-e*.5,H/2-u);g.lineTo(-e*.5,-H/2+u*1.4);g.lineTo(e*.62,-H/2+u*1.4);g.lineTo(e*.62,u*.7);g.lineTo(-e*.02,u*.7);g.stroke()});
  if(kind=='ess')rep(H*1.15,(g,z)=>knit(g,BM.esse,H/11,pots(p,z+n),p.k),3);
  if(kind=='dia')rep(H*1.1,(g,z)=>{poly(g,Dm(H*.53,H*.46),z?P.A:P.C,p.k,.6);poly(g,Dm(H*.34,H*.3),z?P.B:i,p.k,.4);poly(g,Dm(H*.15,H*.13),z?i:P.B)},2);
  if(kind=='dot')rep(H*1.1,(g,z)=>poly(g,Sq(H*.26),z?P.A:i),2);
  if(kind=='star')rep(H*1.5,(g,z)=>{const q=pots(p,n+z);if(z%2==0){poly(g,Oc(H*.42),q.A,p.k,.7);poly(g,Star(H*.36),q.B,p.k,.5);poly(g,Star(H*.2),i,p.k,.4);poly(g,Dm(H*.08),q.B)}else knit(g,BM.kochak,H*.074,q,p.k);for(const s of[-1,1])for(const e of[-1,1])poly(g,mv(Dm(H*.06),s*H*.72,e*H*.3),i)},4);
  if(kind=='leaf')rep(H*1.7,(g,z)=>{const q=pots(p,n+z);saw(g,-H*.62,H*.3,H*1.05,-.62,0,p,q.A,q.B,.17);poly(g,[[H*.42,-H*.3],[H*.8,-H*.3],[H*.68,0],[H*.8,H*.32],[H*.42,H*.32],[H*.54,0]],q.C,p.k,.6);poly(g,mv(Dm(H*.1),H*.61,-H*.12),i);poly(g,mv(Dm(H*.09),-H*.5,-H*.25),q.B);poly(g,mv(Dm(H*.09),H*.18,H*.28),q.B)},3);
  if(kind=='vine')rep(H*2.2,(g,z)=>{const e=H*1.1;for(const[f,l]of[[p.k,H*.13],[p.s,H*.065]]){g.strokeStyle=f;g.lineWidth=l;g.lineJoin='miter';g.beginPath();g.moveTo(-e-1,H*.3);g.lineTo(-e*.75,H*.3);g.lineTo(-e*.3,-H*.3);g.lineTo(e*.3,-H*.3);g.lineTo(e*.75,H*.3);g.lineTo(e+1,H*.3);g.stroke()}oct(g,0,H*.06,H*.27,p,z+n);for(const s of[-1,1]){saw(g,s*e*.55,0,H*.42,s>0?-.4:PI+.4,0,p,p.s,p.t2);oct(g,s*e*.94,-H*.12,H*.17,p,z+n+1)}},2);
  if(kind=='turtle')rep(H*2.7,(g,z)=>{const e=H*1.35;fan(g,0,0,H*.33,z?PI/2:-PI/2,p,z+n);for(const s of[-1,1]){saw(g,s*H*.36,H*.26*(z?-1:1),H*.75,s>0?(z?.45:-.45):PI-(z?.45:-.45),0,p,p.s,p.t2,.16);oct(g,s*e*.93,0,H*.24,p,z+n+1);poly(g,mv(Dm(H*.07),s*H*.62,H*.3*(z?1:-1)),i)}},2);
  y+=H;yield}g.restore()}
const H0=list=>list.reduce((s,l)=>s+l[0],0);
const EX=(o,w,h)=>[max(o.cx,w-o.cx),max(o.cy,h-o.cy)];
const cutq=(b,q,w=0)=>{Pt(b,q);b.fill();if(w){b.lineWidth=w*2;b.lineJoin='miter';b.stroke()}};
const only=(I,O,m=6,n=m)=>b=>{b.fillStyle=b.strokeStyle='#000';if(O){Pt(b,O);b.fill();b.globalCompositeOperation='destination-out';b.lineWidth=m*2;b.stroke()}else b.fillRect(0,0,3000,3000);b.globalCompositeOperation='destination-out';if(I)(I[0][0].length?I:[I]).forEach(q=>cutq(b,q,n))};
const small=(p,k,l)=>l.map(([r,u,n,ns,gap,sp])=>{const L=[].concat(r),s=L.flatMap(r=>ns.map(c=>spr(BM[r],u,pots(p,c),k)));return{r:max(...s.map(e=>e.r))*.86,n,gap,sp,off:/goat|bird|chick|boteh|esse/.test(L.join()),fn:(g,x,y,z)=>s[z%s.length].lay(g,x,y)}});
const specks=(p,cs,n=14)=>({r:.9,n,gap:.7,fn:(g,x,y,z)=>{g.fillStyle=cs[z%cs.length];g.fillRect(x-.8,y-.8,1.6,1.6)}});
const wash=(g,q,x,y,w,h,c,s,a=.03)=>{Pt(g,q);g.save();g.clip();abrash(g,x,y,w,h,c,s,a);g.restore()};

/* ---------- 10 Gabbeh: glowing wool, a few small lives in it ---------- */
const glow=(g,w,h,st,seed,jit=.05)=>{const R=rng(seed),L=st.map(okl).map(([l,c,H])=>[l,c*cos(H),c*sin(H)]),at=t=>{t=min(.9999,max(0,t))*(L.length-1);const i=floor(t),f=t-i,[a,b]=[L[i],L[i+1]],q=[0,1,2].map(k=>a[k]+(b[k]-a[k])*f);return lch(q[0]+(R()-.5)*.028,hypot(q[1],q[2]),atan2(q[2],q[1]))};for(let y=0;y<h;){const e=1.8+R()*2.2,o=(R()-.5)*jit;let x=-R()*90;while(x<w){const l=26+R()*R()*230;g.fillStyle=at(y/h+o+(R()-.5)*jit*1.1);g.fillRect(x,y,l+.5,e+.4);x+=l}y+=e}};
BM.fish=bm(`..A........ ..AA..AAA.. A..AAAABBA. AA.ABABABIA AAAABABABBA AA.ABABABBA A..AAAABBA. ..AA..AAA.. ..A........`);
BM.camel=bm(`............AA. ............AIA ............AAA ....A..A....A.. ...AA.AA...AA.. ..AAABAAAA.AA.. .AAABBBAAAAA... AAABCBCBAAA.... A.ABBBBBAA..... A.AAAAAAAA..... ..AA.A.AAA..... ..A..A.A.A..... ..A..A.A.A..... ..A..A.A.A.....`);
designs['gabbeh-abrash']={fa:'گبه',en:'Gabbeh',from:'Fars',tone:['saffron','green','blue','ivory'],
 dyes:[dye('#5E1F14','#DB8327','#4A1530','#F6D98C','#8E1F2A','#2A3560','#5B2A2E','#F0B04A','#FBEBC0','#260B10'),
  dye('#1F3D1C','#6F9A3E','#2A5230','#F6E3A0','#C23A2E','#F0B93C','#2B4F26','#B9C95A','#FAF0CF','#0E1E0D'),
  dye('#0E2F52','#2E7FA8','#123A66','#F2E4BE','#E07A3A','#7FD0CC','#0F4A72','#A9E0D8','#FAF3DC','#06162A'),
  dye('#3D3A48','#E9E2D2','#7E8CA0','#3A2A26','#A8322A','#3C6284','#5C4A3C','#B9C4CE','#FFFBEF','#2A201E')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,X=max(cx,w-cx),st=[['#F4C552','#EE9F33','#DF7328','#C24427','#8E2434','#54183A','#3A1638'],['#B9C85C','#8FB04A','#6B9A42','#4E8440','#3D7440','#6A9A48','#A5BC55'],['#8ED2CB','#4FA9BC','#2E86AE','#22679A','#1B4F86','#15396C'],['#F4EFE2','#E9E2D2','#DDDAD2','#CDD3D8','#E4DED0','#F2EDDF']][v];glow(g,w,h,st,81+v,v==3?.22:.1);yield;
  const S=(n,u,k,q)=>spr(BM[n],u,{...pots(p,k),...q},p.k),both=(c,x,y)=>{for(const s of[1,-1])c.lay(g,cx+s*x,y,s)},R=rng(v+5),
   path=(f,c,z,y0)=>{g.lineJoin='miter';for(const[l,q]of[[z+1.6,p.k],[z,c]]){if(!q)continue;g.strokeStyle=q;g.lineWidth=l;g.beginPath();for(let x=-ceil(cx/8)*8-8;x<=w-cx+8;x+=8){const y=y0+f(abs(x)),y2=y0+f(abs(x+(x<0?0:8)));x==-ceil(cx/8)*8-8?g.moveTo(cx+x,y):g.lineTo(cx+x,y);g.lineTo(cx+x+8,y)}g.stroke()}};
  // tiny signs, sown thinly but never by accident: mirrored about the middle
  const sow=(list,seed,block)=>halves(g,cx,strew(X,h,block,list,{seed,sym:1}));
  if(v==0){ // sunset: a great stepped sun, hills, the caravan going home
   const sun=cell(190,190,g=>{for(let i=0;i<24;i++){g.save();g.rotate(i*TAU/24);poly(g,[[60,-3.4],[i%2?78:88,0],[60,3.4]],i%2?'#F8DC86':'#F2A93A',T('#C24427',-.02),.7);g.restore()}['#C8452A','#DD6A2C','#EC8E34','#F4AE46','#F8CB66','#FBE39A'].forEach((f,i)=>{poly(g,stair(Oc(60-i*9.4),4),f,i?0:'#8E2434',1);if(i<5)for(let e=0;e<16;e++){const t=(e+.5)*TAU/16,r=55-i*9.4;g.fillStyle=T(f,.07);g.fillRect(r*.97*cos(t)-1.2,r*.97*sin(t)-1.2,2.4,2.4)}});knit(g,BM.star,1.5,{A:'#C8452A',B:'#F8DC86',C:'#8E2434',I:'#FBEBC0'})});
   const hy=min(h*.72,cy+96);both(sun,250,hy-86);
   const hills=[[hy-34,52,.021,'#8E2434'],[hy-6,34,.03,'#6E1C38'],[hy+24,20,.045,'#47173A'],[hy+52,12,.03,'#2E1233']];hills.forEach(([y,A,k,f],n)=>{const H=x=>-round(A*abs(sin((x+n*70)*k*.8))/5)*5;for(let x=-ceil(cx/6)*6;x<w-cx;x+=6){const yy=y+H(abs(x+3));g.fillStyle=T(f,.1);g.fillRect(cx+x,yy-1.6,6.2,1.8);for(let q=yy;q<h;q+=5){g.fillStyle=T(f,round((R()-.55)*8)/200);g.fillRect(cx+x,q,6.2,5.2)}for(let e=1;e<4;e++){g.fillStyle=T(f,.085-e*.014);g.fillRect(cx+x,yy+e*9,6.2,1.3)}}});yield;
   yield*sow([...small({...p,a:'#D0604A',b:'#E8A550',c:'#A83A52',s:'#B04A48',i:'#EDB565'},'#47173A',[['bush',1.15,20,[0,2],3,27],[['star','rose','cross'],1,14,[0,2],3,14]])],9,k=>{k.fillStyle='#000';k.fillRect(0,hy-8,X+2,40);k.globalCompositeOperation='destination-out';for(let i=0;i*58<X+60;i++)k.fillRect(30+i*58-19,hy+8,38,50)});
   const cm=[0,3,5].map(k=>S('camel',2,k,{B:p.b,C:p.i})),tr=S('tree',1.9,3,{A:'#E9A63C',S:'#F0B04A',B:p.b});for(let i=0;i*58<X+60;i++){const x=30+i*58;if(i%4==2)both(tr,x,hy+22);else both(cm[i%3],x,hy+30)}yield;
   yield*sow([...small({...p,a:'#F6D98C',b:'#E07A2E',s:'#B4452F'},'#260B10',[[['bush','goat'],1.2,40,[0,1],3,40],[['star','cross','rose'],1.1,26,[0,1],3,19]]),{r:1,n:30,gap:3,fn:(g,x,y,z)=>{g.fillStyle=z%2?'#F0B04A':'#E07A2E';g.fillRect(x-1,y-1,2,2)}}],4,k=>{k.fillStyle='#000';k.fillRect(0,hy+58,X+2,h);});
   yield*sow([...small({...p,a:'#F9E3A0',b:'#B8402A'},'#8E3A20',[['chick',1.25,60,[0],5,46],['cross',1.1,30,[0,1],4,24]]),{r:1,n:34,gap:4,fn:(g,x,y,z)=>{g.fillStyle=z%2?'#FBEBC0':'#B8402A';g.fillRect(x-1,y-1,2,2)}}],7,k=>{k.fillStyle='#000';k.fillRect(0,0,X+2,hy-92);k.globalCompositeOperation='destination-out';k.beginPath();k.arc(250,hy-86,96,0,TAU);k.fill()})}
  if(v==1){ // meadow: goats among poppies, three trees
   for(let n=0;n*30<h+30;n++)path(x=>round(8*sin(x*.032+n*1.9)/4)*4,0,1.1,n*30+8),0;
   for(let n=0;n*30<h+30;n++){g.globalAlpha=.55;const y0=n*30+8;g.strokeStyle='#DDE28A';g.lineWidth=1;g.beginPath();for(let x=0;x<=X+8;x+=8)for(const s of[1,-1]){const y=y0+round(8*sin(x*.032+n*1.9)/4)*4;g.moveTo(cx+s*x,y);g.lineTo(cx+s*(x+8),y)}g.stroke();g.globalAlpha=1}yield;
   const gs=[[1,3],[0,1],[3,1]].map(([a])=>S('goat',2,a,{B:p.d})),T1=S('tree',3.1,0,{A:p.b,B:p.c,S:p.s,T:p.s}),T2=S('tree',2.6,1,{A:p.c,B:p.b,S:p.s});
   const F=strew(X,h,0,[{r:32,n:60,sp:118,gap:2,fn:(g,x,y,z)=>(z%2?T1:T2).lay(g,x,y)},{r:15,n:40,sp:52,gap:2,off:1,fn:(g,x,y,z)=>gs[z%3].lay(g,x,y,z%4>1?-1:1)},...small(p,p.k,[['carn',1.6,16,[1,0,2,3],2,22],[['rose','star'],1.25,14,[0,1,2],2,15]]),{r:3.6,n:12,gap:2,fn:(g,x,y,z)=>{g.fillStyle=p.s;g.fillRect(x-.6,y,1.2,5);oct(g,x,y-1,3.2,p,[1,0,2,3][z%4])}},{r:1.2,n:12,gap:2,fn:(g,x,y,z)=>{g.fillStyle=[p.s,p.t2,p.a][z%3];g.fillRect(x-.7,y-2,1.4,4)}}],{seed:12,sym:1});yield;yield*halves(g,cx,F)}
  if(v==2){ // sea: stepped waves, fish in shoals, sails
   const col=['#D8F2E6','#A5E0D8','#6CC4C8','#4AA6C0','#3C8FB4','#3079A6','#2A6A9A'];const N=ceil(h/21)+1;for(let n=0;n<N;n++){const y=n*21+6,c=col[min(6,floor(n*7/N))];path(x=>{const m=((x+(n%2?26:0))%52)/52;return -round((m<.5?m*2:2-m*2)*3)*3.4},0,0,y);g.strokeStyle=c;g.lineWidth=1.5;g.beginPath();for(const s of[1,-1])for(let x=0;x<X+52;x+=52){const x0=x+(n%2?26:0)-26,P=[[0,0],[8,0],[8,-4],[16,-4],[16,-8],[24,-8],[24,-12],[36,-12],[36,-6],[30,-6]];P.forEach(([a,b],i)=>i?g.lineTo(cx+s*(x0+a),y+b):g.moveTo(cx+s*(x0+a),y+b));g.moveTo(cx+s*(x0+24),y-8);g.lineTo(cx+s*(x0+44),y-8+4);g.lineTo(cx+s*(x0+44),y);g.lineTo(cx+s*(x0+52),y)}g.stroke()}yield;
   const fs=[[0,p.b],[1,p.a],[3,p.c],[0,p.t2]].map(([k,b])=>S('fish',1.9,k,{B:b})),boat=cell(60,64,g=>{poly(g,[[-22,14],[22,14],[16,22],[-16,22]],p.b,p.k,1);g.fillStyle=p.a;g.fillRect(-17,16,34,1.6);g.fillStyle=p.k;g.fillRect(-1,-26,2,40);poly(g,stair([[3,-24],[20,10],[3,10]],5),p.i,p.k,1);poly(g,stair([[-3,-16],[-3,10],[-16,10]],5),p.a,p.k,1);for(const[x,y]of[[8,2],[13,7],[-8,5]])poly(g,mv(Dm(2.2),x,y),p.b)});
   const F=strew(X,h,0,[{r:27,n:70,sp:150,gap:1,off:1,fn:(g,x,y)=>boat.lay(g,x,y)},{r:11,n:14,sp:32,gap:2,off:1,fn:(g,x,y,z)=>fs[z%4].lay(g,x,y,z%5>3?-1:1)},...small(p,p.k,[['cross',1.1,24,[0,1],3,18]]),{r:1,n:20,gap:3,fn:(g,x,y,z)=>{g.fillStyle=z%2?p.i:p.c;g.fillRect(x-1,y-1,2,2)}}],{seed:10,sym:1});yield;yield*halves(g,cx,F)}
  if(v==3){ // snow: bare trees, a red lozenge fence, tracks
   const a=104,b=84,ln=cell(a*2+8,b*2+8,g=>{const D=stair(Dm(a,b),6);for(const[z,c]of[[3.2,p.t2],[1.4,p.d]]){Pt(g,D);g.strokeStyle=c;g.lineWidth=z;g.stroke()}rim(g,inset(D,7),[[1.1,p.t2]]);});yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))ln.lay(g,x,y);yield;
   const tr=S('tree',3,0,{A:p.a,B:p.t2,S:p.s}),gt=[S('goat',2.1,0,{B:p.i}),S('goat',2.1,1,{B:p.a})],bd=S('bird',1.7,1,{T:p.a,B:p.c});for(const[i,j,x,y]of grid(cx,cy,w,h,a,b)){const s=x<cx-1?-1:1;if((i+j)%2){poly(g,mv(stair(Dm(14,14),3.5),x,y),p.b,p.k,1);poly(g,mv(stair(Dm(8.4,8.4),2.8),x,y),p.i);poly(g,mv(Dm(3.6),x,y),p.c);continue}if(abs(j)%2){for(const e of[-1,1])gt[abs(i)%4==1?0:1].lay(g,x+e*24,y+6,e);bd.lay(g,x,y-26,s)}else{tr.lay(g,x,y-2);for(const e of[-1,1])gt[abs(i)%4?0:1].lay(g,x+e*42,y+10,-e)}}yield;
   const F=strew(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+2,b+2);k.globalCompositeOperation='destination-out';k.lineWidth=16;k.beginPath();k.moveTo(0,b);k.lineTo(a,0);k.stroke();k.fillRect(0,0,64,36);k.fillRect(a-46,b-42,60,60);for(const[x,y]of[[a,0],[0,b]]){k.beginPath();k.arc(x,y,19,0,TAU);k.fill()}},[...small(p,p.k,[[['star','cross'],1.1,10,[1,2,0],2.4,13]]),{r:1.1,n:9,gap:2.4,fn:(g,x,y,z)=>{g.fillStyle=[p.d,p.t2,p.b][z%3];g.fillRect(x-1,y-1,2,2)}}],{seed:6});const bg=cell(a*2,b*2,g=>quarterly(g,F));for(const[,,x,y]of grid(cx,cy,w,h,a*2,b*2))bg.lay(g,x,y);yield}
  }};

}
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
/* ================================================================ 3 the hall carpet: two round medallions, a pool between them */
const ripple=(g,O,q,z,n=5)=>{const b=box(O),m=[(b[0]+b[2])/2,(b[1]+b[3])/2];for(let i=1;i<=n;i++){const s=1-i*.15;bands(g,O.map(([x,y])=>[m[0]+(x-m[0])*s,m[1]+(y-m[1])*s]),[[1.6*z,T(q.g,-.05)],[.7*z,T(q.g,i%2?.1:.05)]])}};
const fish=(g,x,y,l,r,s,q,c)=>at(g,x,y,r,1,s,g=>{const t=tone(c),P=bez([0,0],[l*.35,-l*.2],[l*.7,l*.12],[l,0],20);rib(g,P,u=>l*.15*sin(PI*u**.65)**.8*(u>.86?.6:1)+.2);ink(g,t.m,q.k,.9);for(const e of[-1,1]){g.beginPath();g.moveTo(l*.95,0);g.quadraticCurveTo(l*1.1,e*l*.04,l*1.24,e*l*.17);g.quadraticCurveTo(l*1.1,e*l*.15,l*.95,0);ink(g,t.d,q.k,.7)}rib(g,P.slice(3,15),u=>l*.05*sin(PI*u));g.fillStyle=t.h;g.fill();dot(g,l*.11,-l*.035,l*.022+.2,q.k)});
const sunring=function*(g,R,q,v,z){const n=[24,16,20,16][v];yield*lotus(g,[{n,r:R,r0:R*.6,w:R*2.5/n,f:q.b,e:q.a,m:2,in:R*.72},{n,o:.5,r:R*.86,r0:R*.5,w:R*2.2/n,f:q.d,e:q.c,m:1,in:R*.6},{n:n/2,r:R*.68,r0:R*.3,w:R*3.4/n,f:q.b,e:q.a,m:1,in:R*.42}],q);dot(g,0,0,R*.42,q.d);arms(g,R*.42,8,q,0)};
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
/* ================================================================ 5 Kashan souf: flat shining ground, the pattern standing up in silk pile */
const relief=function*(g,w,h,p,deep,fn){const c=cnv(g.canvas.width,g.canvas.height),b=ctx(c);b.setTransform(g.getTransform());yield*fn(b);yield;g.save();g.setTransform(1,0,0,1,0,0);
 g.shadowColor=T(p.g,.13,.8);g.shadowOffsetX=-1.1*K;g.shadowOffsetY=-1.2*K;g.shadowBlur=.6*K;g.drawImage(c,0,0);yield;g.shadowColor=deep;g.shadowOffsetX=1.7*K;g.shadowOffsetY=2.1*K;g.shadowBlur=1.6*K;g.drawImage(c,0,0);g.restore();yield};
designs['kashan-souf']={fa:'صوف ابریشم کاشان',en:'Kashan souf silk',from:'Kashan',tone:['gold','rose','blue','ivory'],
 dyes:[{k:'#5A3A0C',f:'#6E4A12',g:'#C79A3C',t:'#D2A84C',u:'#BA8C2E',d:'#A67A22',a:'#F3DC9C',b:'#A8541E',c:'#E6BE62',s:'#8E7A2C',t2:'#A98E3A',i:'#FFF3CE'},
  {k:'#5E1E34',f:'#7C2744',g:'#D08A98',t:'#DA9AA6',u:'#C47A8A',d:'#A4506A',a:'#FBE6DA',b:'#A8304E',c:'#EDB6B4',s:'#7E8A5E',t2:'#9AA274',i:'#FFF6EC'},
  {k:'#0A1A3C',f:'#17336E',g:'#2F62A6',t:'#3C71B4',u:'#265593',d:'#1B417A',a:'#DCE6EA',b:'#D7B36A',c:'#8FB6DC',s:'#7FA6C4',t2:'#5C8CBC',i:'#F8F6EA'},
  {k:'#6E5A44',f:'#5C4A3A',g:'#E9E0CC',t:'#F1EADA',u:'#DDD2BA',d:'#C9BA9C',a:'#C4707A',b:'#5E87A6',c:'#DDB06A',s:'#7F946C',t2:'#A3AE86',i:'#FFFBF0'}],
 draw:lie(function*(g,w,h,p,o){const{cx,cy,v}=o,z=Z(o),X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));
  // the flat ground: silver-gilt thread that catches the light
  g.fillStyle=p.g;g.fillRect(0,0,w,h);const L=g.createRadialGradient(cx+150*z,cy-60*z,20,cx+150*z,cy,480*z);L.addColorStop(0,T(p.g,.05));L.addColorStop(.6,p.g);L.addColorStop(1,p.u);g.fillStyle=L;g.fillRect(0,0,w,h);g.fillStyle=T(p.g,.035);for(let y=0;y<h;y+=2.7)g.fillRect(0,y,w,.7);g.fillStyle=T(p.g,-.03);for(let y=1.4;y<h;y+=2.7)g.fillRect(0,y,w,.5);yield;
  const dk=T(p.g,-.2,1.1),four4=function*(b,L){yield*four(b,cx,cy,w,h,L)},mid=(b,fn)=>{b.save();b.translate(cx,cy);fn(b);b.restore()};
  if(v==0){const M=tip(contour(186*z,176*z,6,.3,1.35),16*z,16*z,18*z),I=M.map(([x,y])=>[x*.84,y*.84]),C=shift(contour(210*z,190*z,5,.34,1.5),400*z,-0);
   const N=contour(330*z,215*z,7,.3,1.7);
   yield*relief(g,w,h,p,dk,function*(b){// corner pieces first
    b.save();b.translate(cx,cy);b.beginPath();b.rect(-cx,-cy,w,h);N.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));b.closePath();b.fillStyle=p.c;b.fill('evenodd');b.restore();
    yield*grow(b,cx,cy,w,h,{...p,g:p.c,d:p.b},null,[[N,14*z]],{seed:7,scale:.85*z,big:.8});mid(b,b=>{line3(b,N,p,1.4*z,p.a,p.b);crest(b,N.map(([x,y])=>[x*.985,y*.98]),24*z,6*z,p,p.a,p.b,-1)});yield;
    mid(b,b=>{trace(b,M);b.fillStyle=p.d;b.fill()});yield*grow(b,cx,cy,w,h,{...p,c:p.i},[M,14*z],[[I,-1]],{seed:3,scale:.6*z,big:0});b.save();b.translate(cx,cy);yield*wreath(b,M.map(([x,y])=>[x*.92,y*.92]),21*z,7.6*z,p);trace(b,I);b.fillStyle=p.c;b.fill();arms(b,140*z,12,p,0);line3(b,I,p,z);line3(b,M,p,1.5*z);crest(b,M,20*z,6.5*z,p,p.a,p.b);
    for(const s of[-1,1])at(b,0,0,0,s,1,b=>{wire(b,[[200*z,0],[300*z,0]],[[3*z,p.k],[1.8*z,p.a]]);const D=shift(oblong(15*z,34*z),226*z,0),E=tip(contour(32*z,25*z,4,.34,1.35),12*z,0,10*z).map(([x,y])=>[x+272*z,y]);for(const O of[D,E]){trace(b,O);b.fillStyle=p.d;b.fill();line3(b,O,p,.9*z)}palmette(b,274*z,0,17*z,0,p,0);for(const e of[-1,1]){rosette(b,226*z,e*17*z,5*z,6,p,0,1);leaf(b,262*z,e*4*z,16*z,PI-e*.5,e*.8,p,p.s)}rosette(b,226*z,0,8*z,8,p,0,0)});b.restore();yield})}
  if(v==1){// one long vine with great flowers, much ground left bare
   const a=196*z,bb=150*z,S=bez([0,bb],[a*.05,bb*.45],[a*.55,bb*.95],[a*.6,bb*.5],44),U=bez([a*.6,bb*.5],[a*.62,bb*.1],[a*.9,bb*.3],[a,0],36),Q=[...S,...U.slice(1)];
   const d=cell(a*2+50*z,bb*2+50*z,b=>quad(b,b=>{wire(b,Q,[[4*z,p.k],[2.6*z,p.s],[1*z,T(p.s,.12)]]);DR.V(b,p,[0,Q,15*z]);for(const[t,s,l]of[[.24,-1,40],[.42,1,36],[.62,-1,44],[.84,1,34]]){const k=Q[floor(Q.length*t)],n=Q[floor(Q.length*t)+1],A=atan2(n[1]-k[1],n[0]-k[0])+s*.9,R=run(k[0],k[1],A,l*z/1.5,-s*.03);wire(b,R,[[2.6*z,p.k],[1.5*z,p.s]]);const E=R[R.length-1];leaf(b,R[8][0],R[8][1],13*z,A+s*.7,-s*.8,p,p.t2);t<.5?pink(b,E[0],E[1],17*z,R.an,p,p.b,p.a):rosette(b,E[0],E[1],11*z,8,p,0,0)}
     const m=S[S.length-1];great(b,m[0],m[1],36*z,-.5,p,[p.a,p.b,p.c,p.i],0)}));yield;
   yield*relief(g,w,h,p,dk,function*(b){for(const[,,x,y]of across(cx,cy,w,h,a*2,bb*2))d.lay(b,x,y);yield;for(const[i,j,x,y]of nodes(cx,cy,w,h,a,bb,60)){if(!((i+j)&1)){for(let n=0;n<8;n++)leaf(b,x+cos(n*TAU/8)*10*z,y+sin(n*TAU/8)*10*z,24*z,n*TAU/8,n%2?.5:-.5,p,n%2?p.s:p.t2);rose(b,x,y,20*z,0,p,p.b)}else{for(const s of[-1,1])palmette(b,x,y+s*17*z,24*z,s*PI/2,p,1);rosette(b,x,y,10*z,8,p,0,0)}}yield})}
  if(v==2){const a=78*z,bb=104*z;// a net of twin ribs, a carnation standing in every mesh
   const d=cell(a*2,bb*2,b=>{b.save();b.translate(0,0);const s1=s=>bez([0,-bb],[s*a*.12,-bb*.55],[s*a*.98,-bb*.52],[s*a,0],40),s2=s=>bez([s*a,0],[s*a*.98,bb*.52],[s*a*.12,bb*.55],[0,bb],40);for(const s of[-1,1])for(const P of[s1(s),s2(s)]){wire(b,P,[[6*z,p.k],[5*z,p.c],[3*z,p.d],[1.2*z,p.b]])}
     for(const s of[-1,1]){wire(b,bez([0,bb*.6],[s*a*.1,bb*.2],[s*a*.5,bb*.1],[s*a*.44,-bb*.14],20),[[2.2*z,p.k],[1.2*z,p.t2]]);pink(b,s*a*.44,-bb*.15,13*z,-PI/2+s*.25,p,p.a,p.c);leaf(b,0,bb*.55,32*z,-PI/2+s*1.05,s*.9,p,p.t2);leaf(b,0,bb*.35,28*z,-PI/2+s*.6,s*.9,p,p.s);leaf(b,s*a*.3,bb*.17,14*z,s>0?.3:PI-.3,s*.7,p,p.t2);rosette(b,s*a*.2,-bb*.42,5*z,6,p,0,1)}
     wire(b,[[0,bb*.68],[0,-bb*.2]],[[2.6*z,p.k],[1.5*z,p.t2]]);pink(b,0,-bb*.2,24*z,-PI/2,p,p.a,p.b);for(const s of[-1,1])horn(b,run(0,bb*.68,-PI/2+s*1.7,17*z,-s*.1),3.2*z,p.b,p);rosette(b,0,bb*.68,5*z,8,p,0,1);b.restore()});yield;
   yield*relief(g,w,h,p,dk,function*(b){for(const[i,j,x,y]of nodes(cx,cy,w,h,a,bb,bb))if(!((i+j)&1))d.lay(b,x,y);yield;for(const[i,j,x,y]of nodes(cx,cy,w,h,a,bb,bb))if((i+j)&1){for(let n=0;n<4;n++)palmette(b,x+cos(n*PI/2)*9*z,y+sin(n*PI/2)*9*z,13*z,n*PI/2,p,1);rosette(b,x,y,8*z,8,p,0,0)}yield})}
  if(v==3){// a wreath round the middle, bouquets thrown on bare ivory
   const q=p,bq=(k,s)=>kept(['souf',k,q.k].join(),150*z,150*z,b=>{b.scale(z,z);for(const m of[-1,0,1]){wire(b,bez([0,46],[m*4,20],[m*26,6],[m*30,-14-(m?0:18)],20),[[2.6,q.k],[1.5,q.s]])}for(const m of[-1,1]){leaf(b,0,40,38,-PI/2+m*1.0,m*.9,q,q.s);leaf(b,0,30,34,-PI/2+m*.55,m*.8,q,q.t2);leaf(b,m*14,8,20,m>0?.2:PI-.2,m*.8,q,q.s);k?tulip(b,m*31,-20,18,-PI/2+m*.35,q,q.b,q.c):pink(b,m*31,-20,17,-PI/2+m*.35,q,q.b,q.i);rosette(b,m*22,22,6,6,q,0,2)}k?rose(b,0,-34,21,0,q,q.c):rose(b,0,-32,22,0,q,q.a);for(const m of[-1,1])horn(b,run(0,46,PI/2+m*.7,14,m*.14),3,q.a,q)});
   yield*relief(g,w,h,p,dk,function*(b){b.save();b.translate(cx,cy);const O=polar(188*z,t=>1+.02*cos(t*8));wire(b,[...O,O[0]],[[4*z,q.k],[2.6*z,q.s]]);const Q=[];along(O,46*z,(x,y,a,i,n)=>Q.push([x,y,a,i]));for(const[x,y,a,i]of Q)for(const s of[-1,1])for(const e of[-1,1])leaf(b,x+cos(a)*e*6*z,y+sin(a)*e*6*z,26*z,(e>0?a:a+PI)+s*e*.55,s*e*.8,q,s>0?q.s:q.t2);yield;
    for(const[x,y,a,i]of Q){if(i%2)rose(b,x,y,17*z,a,q,i%4==1?q.a:q.c);else pink(b,x+sin(a)*-2*z,y,16*z,a-PI/2,q,q.b,q.i)}yield;along(polar(214*z,t=>1),23*z,(x,y,a,i)=>i%2?rosette(b,x,y,4*z,6,q,0,2):leaf(b,x-sin(a)*-3*z,y-cos(a)*3*z,11*z,a-PI/2,.3,q,q.t2));arms(b,130*z,8,{...q,d:q.b},0);
    for(let j=-2;j<=2;j++)for(let i=-9;i<=9;i++){const x=(i*92)*z,y=((j)*150+(i&1?75:0))*z;if(hypot(x,y)<275*z||cx+x<-70||cx+x>w+70||cy+y<-70||cy+y>h+70)continue;bq(((i>>1)+j)&1).lay(b,x,y)}b.restore();yield})}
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
/* ================================================================ 7 Yazd and Kerman: bare open field, one rich rosette, a heavy border */
// the wide stripe: roses in acanthus cradles, great palmettes between
const roseband=(g,L,y,W,cy,q,gd,v)=>{plain(g,L,y,W,q,gd);const Q=on(q,gd),st=W*1.5,r=W*.2,c=kept(['rb',W|0,v,gd,q.k,q.b].join(),st*2,W*1.05,g=>{const R=W*.42;for(const e of[-1,1])at(g,0,0,0,e,1,g=>{for(const s of[-1,1]){sickle(g,W*.08,s*R*.92,W*.7,s*.12,s,Q,s>0?q.s:q.c,q.t2,.12);horn(g,bez([W*.3,s*R*.1],[W*.55,s*R*.1],[W*.62,s*R*.85],[W*.36,s*R*.72],24),W*.035,q.c,Q);leaf(g,W*.24,s*W*.05,W*.24,s*.5,-s*.8,Q,q.s);rosette(g,W*.5,s*R*.36,W*.062,8,Q,0,2)}rose(g,W*.33,0,W*.11,0,Q,q.c)});for(let i=0;i<6;i++)leaf(g,cos(i*TAU/6)*r*.7,sin(i*TAU/6)*r*.7,r*1.15,i*TAU/6,.5,Q,i%2?q.s:q.t2);v%2?great(g,0,W*.05,W*.27,-PI/2,Q,[q.b,q.a,q.b,q.c],0):rose(g,0,0,r*1.12,0,Q,q.b)}),d=kept(['rc',W|0,v,gd,q.k,q.b].join(),W,W*1.05,g=>{for(const s of[-1,1]){leaf(g,0,s*W*.12,W*.26,s*PI/2-.5,.7,Q,q.s);leaf(g,0,s*W*.12,W*.26,s*PI/2+.5,-.7,Q,q.t2);rosette(g,0,s*W*.37,W*.06,6,Q,0,1)}v%2?rose(g,0,0,W*.15,0,Q,q.b):great(g,0,W*.03,W*.2,-PI/2,Q,[q.a,q.b,q.a,q.c],1)});for(let x=centred(L,cy,st);x<L+st;x+=st){c.lay(g,x,y+W/2);d.lay(g,x+st/2,y+W/2)}};
const heavy=function*(g,L,D,cy,q,g1,g2,v,z=1){let y=0;for(let i=0;y<D;i++){guard(g,L,y,8*z,q,1,g2);guard(g,L,y+8*z,15*z,q,v%2?0:3,g2);yield;guard(g,L,y+23*z,6*z,q,2);roseband(g,L,y+29*z,92*z,cy,q,g1,v+i);yield;guard(g,L,y+121*z,6*z,q,2);guard(g,L,y+127*z,15*z,q,v%2?3:0,g2);yield;guard(g,L,y+142*z,8*z,q,1,g2);y+=150*z;if(y<D){plain(g,L,y,40*z,q,q.g);guard(g,L,y+3*z,34*z,q,3,g1)}y+=40*z;yield}};
/* ================================================================ 9 Tehran: a tall vase of flowers springing from the border */
// the whole bouquet with its vase: foot at 0,0, growing up to -H; W half its spread
const bouquet=(g,H,W,q,v,C)=>{const[c1,c2,c3]=C,V=H*.3,k=[0,5,4,2][v],top=-V*.98,z=H/250;
 const L=v==1?[[0,-.99,0],[.3,-.9,1],[.62,-.76,2],[.93,-.58,1],[.36,-.66,3],[.72,-.44,0],[0,-.74,2],[.98,-.3,3]]:v==2?[[0,-.98,3],[.42,-.86,0],[.82,-.7,1],[.3,-.62,2],[.68,-.48,3],[.98,-.42,2],[0,-.7,0],[.9,-.2,1]]:v==3?[[0,-.97,1],[.34,-.84,3],[.7,-.86,2],[.96,-.62,0],[.44,-.58,1],[.8,-.38,3],[0,-.68,0],[1,-.2,2]]:[[0,-.98,0],[.38,-.9,3],[.7,-.74,1],[.98,-.52,3],[.34,-.64,2],[.72,-.46,0],[0,-.72,1],[.96,-.24,2]];
 for(const s of[-1,1])for(const[x,y,t]of L){if(!x&&s<0)continue;const X=s*x*W,Y=y*H,P=bez([s*x*W*.05,top],[s*x*W*.12,top-(top-Y)*.5-H*.06],[X*.72,Y+(x>.6?-H*.09:H*.16)],[X,Y],30);wire(g,P,[[3.6*z,q.k],[2.3*z,q.s],[.8*z,tone(q.s).h]]);for(let i=5;i<27;i+=4){const e=P[i],f=P[i+1],a=atan2(f[1]-e[1],f[0]-e[0]),m=i%8==5?1:-1;leaf(g,e[0],e[1],H*(.085-.0012*i),a+m*.75,-m*.8,q,i%3?q.s:q.t2)}}
 for(const s of[-1,1]){leaf(g,s*V*.08,top,H*.3,-PI/2+s*1.45,s*1.1,q,q.s);leaf(g,s*V*.06,top,H*.27,-PI/2+s*.85,s*.9,q,q.t2);leaf(g,s*V*.03,top,H*.24,-PI/2+s*.35,s*.8,q,q.s)}
 for(const s of[-1,1])for(const[x,y,t]of L){if(!x&&s<0)continue;const X=s*x*W,Y=y*H,a=x?atan2(Y-top*1.3,X)*.6-PI/2*.4+(s<0?-PI*.0:0):-PI/2,A=x?-PI/2+s*x*1.05:-PI/2,r=H*(x>.9?.052:.074);for(let i=-1;i<=1;i++)leaf(g,X,Y,r*1.7,A+PI+i*.9,i*.6,q,i?q.s:q.t2);
  t==0?rose(g,X,Y,r*1.12,0,q,c1):t==1?pink(g,X,Y,r*1.12,A,q,c2,q.a):t==2?great(g,X,Y,r*1.08,A,q,[c3,q.i,c1,c2],0):rose(g,X,Y,r*1.0,0,q,c3)}
 for(const s of[-1,1])for(const[x,y]of[[.2,-.8],[.52,-.56],[.16,-.52],[.5,-.98],[.86,-.86],[.52,-.34]]){rosette(g,s*x*W,y*H,H*.021+.6,8,q,0,x>.4?1:2)}
 vessel(g,0,0,V,k,q,v==3?c3:c1,v==3?c1:q.d,q.a);rosette(g,0,top-H*.02,H*.035,8,q,0,0)};
// a flowered plinth: the border the vase stands on, along x, upper edge at 0
const plinth=(g,L,W,cx,q,gd,v,z)=>{guard(g,L,0,7*z,q,1,q.d);const m=W-7*z,Q=on(q,gd),st=m*1.7;plain(g,L,7*z,m,q,gd);const c=cell(st,m,g=>{for(const s of[-1,1]){horn(g,bez([s*m*.24,m*.1],[s*m*.5,m*.55],[s*m*.85,m*.3],[s*m*.72,-m*.18],22),m*.055,q.a,Q);leaf(g,s*m*.14,0,m*.4,s>0?-.3:PI+.3,s*.7,Q,q.s);rosette(g,s*st/2,0,m*.14,8,Q,0,2)}v%2?great(g,0,m*.02,m*.36,-PI/2,Q,[q.a,q.b,q.a,q.c],1):palmette(g,0,m*.06,m*.36,-PI/2,Q,0)});for(let x=cx-st*ceil(cx/st+1);x<L+st;x+=st)c.lay(g,x,7*z+m/2)};
designs['tehran-vase']={fa:'گلدانی تهران',en:'Tehran vase',from:'Tehran',tone:['ivory','navy','red','olive'],
 dyes:[{k:'#24151A',f:'#5C1828',g:'#EDE2CA',t:'#F4ECDA',u:'#E2D4B8',d:'#7A1E34',a:'#F6E4C2',b:'#B02C46',c:'#2F5E8A',s:'#4E7F56',t2:'#7E9E6A',i:'#FDF8EA'},
  {k:'#050917',f:'#111E46',g:'#152858',t:'#1E3468',u:'#101F48',d:'#5E1428',a:'#F2DDB4',b:'#C8405A',c:'#E3A750',s:'#6FA276',t2:'#4A8A86',i:'#FAF1DE'},
  {k:'#1E0609',f:'#6C0F1C',g:'#A01C2C',t:'#B02A38',u:'#8C1422',d:'#16294E',a:'#F4DCAC',b:'#EFC4A4',c:'#5FA0B4',s:'#B5B070',t2:'#7E9A62',i:'#FBF0DA'},
  {k:'#17190A',f:'#3E431C',g:'#7E8440',t:'#8C924E',u:'#707634',d:'#3A2A18',a:'#F8EBC8',b:'#A62E3A',c:'#E2A64A',s:'#38502A',t2:'#4E6A34',i:'#FFF8E4'}],
 draw:function*vases(g,w,h,p,o){// on an upright sheet the arches stand in two rows, one above the other
  if(o.v==3&&h>w){for(const y of[0,h/2]){g.save();g.translate(0,y);g.beginPath();g.rect(0,0,w,h/2+1);g.clip();yield*vases(g,max(w,h/2),h/2,p,{...o,cy:min(o.cy,h/2)});g.restore();yield}return}
  const{cx,cy,v}=o,z=Z(o),C=[['#B02C46','#C98A34','#2F5E8A'],['#D8506A','#E3A750','#F0D8B8'],['#F2C9A8','#E8AE4C','#5FA0B4'],['#B8343E','#E2A64A','#F6E4C6']][v],lt=v==0,soft={...p,a:T(p.g,lt?-.13:.14),b:T(p.g,lt?-.09:.1),c:T(p.g,lt?-.11:.12),s:T(p.g,lt?-.11:.1),t2:T(p.g,lt?-.07:.07),k:T(p.g,lt?-.18:-.11),i:T(p.g,lt?-.15:.18)};
  flood(g,w,h,p);const tall=h>w;yield*grow(g,cx,cy,w,h,soft,null,null,{seed:3+v,scale:.7*z,big:0});yield;
  const vase=(H,W)=>cell(W*2.5,H*1.24,g=>{g.translate(0,H*.55);bouquet(g,H,W,p,v,C)}),set=(c,H,x,y,d=1)=>c.lay(g,x,y-d*H*.55,1,d);
  if(v==0){// one row of tall vases on the lower border, a hanging garland above
   const B=34*z,H=min(h-B-16*z,232*z),W=96*z,st=246*z,c=vase(H,W);yield;const x0=tall?0:st;for(let i=-ceil(cx/st)-2;i*st<w-cx+st;i++)set(c,H,cx+(i+1)*st+(tall?0:0),h-B+2);yield;at(g,0,h-B,0,1,1,g=>plinth(g,w,B+1,cx,p,p.d,0,z));
   const sw=cell(st+2,60*z,g=>{const P=bez([-st/2,-24*z],[-st*.25,24*z],[st*.25,24*z],[st/2,-24*z],50);wire(g,P,[[3.4*z,p.k],[2.2*z,p.s]]);DR.V(g,p,[0,P,11*z]);for(const i of[8,17,25,33,42])i==25?rose(g,...P[i],10*z,0,p,C[0]):rosette(g,...P[i],6*z,8,p,0,i%2)});for(let i=-ceil(cx/st)-2;i*st<w-cx+st;i++){sw.lay(g,cx+(i+.5)*st,20*z);palmette(g,cx+(i)*st,4*z,15*z,PI/2,p,1)}
   if(tall){const c2=c;for(let y=h-B-H-70*z;y>-20;y-=H+40*z)set(c2,H,cx,y)}yield}
  if(v==1){// two vases foot to border, crown to crown
   const B=22*z,one=o.whole,H=tall?min(150*z*1.5,h/3):(h-2*B)/2+(one?-8:16)*z,W=H*.62,st=W*2.36,c=vase(H,W);yield;const ys=tall?[[h-B,1],[h-B-2*H-6*z,-1],[h-B-2*H-6*z-4*z,1]]:[[h-B+1,1],[B-1,-1]];for(let i=-ceil(cx/st)-1;i*st<w-cx+st;i++)for(const[y,d]of ys)set(c,H,cx+(one?i+.5:i+(d<0?.5:0)+.02)*st,y,d);yield;at(g,0,h-B,0,1,1,g=>plinth(g,w,B+1,cx,p,p.d,1,z));at(g,0,B,0,1,-1,g=>plinth(g,w,B+1,cx+st/2,p,p.d,1,z));yield}
  if(v==2){// the great vase lies along the carpet: it springs from the end border towards the middle, and once more mirrored
   const go=function*(w,h,cx,cy){const A=418*z,H=258*z,W=(o.wide||124)*z,c=vase(H,W);yield;for(const s of[1,-1]){if((s>0?w-cx:cx)<150*z)continue;at(g,cx+s*A,cy,s>0?-PI/2:PI/2,1,1,g=>c.lay(g,0,-H*.55));yield}
     yield*sides(g,cx,cy,w,h,A,function*(g,L,D){let y=0;for(let i=0;y<D;i++){guard(g,L,y,8*z,p,1,p.d);roseband(g,L,y+8*z,62*z,cy,on(p,p.g,{a:p.a,b:'#C8404E',c:'#E2A64A'}),i%2?p.a:p.d,i);guard(g,L,y+70*z,8*z,p,1,p.d);guard(g,L,y+78*z,14*z,p,3,T(p.g,-.05));y+=92*z;yield}});
     g.save();g.translate(cx,cy);const M=scallop(142*z,16,.07),E=on(p,p.d);bed(g,M,E);arms(g,130*z,12,E,0);line3(g,M,p,1.4*z);g.restore();yield};
   if(tall){g.save();g.transform(0,1,1,0,0,0);yield*go(h,w,cy,cx);g.restore()}else yield*go(w,h,cx,cy)}
  if(v==3){// every vase stands in its own arch between slender columns
   const B=26*z,st=252*z,H=min(h-B-34*z,208*z),W=88*z,c=vase(H,W),D=on(p,'#4A1A20',{a:p.a,b:'#D0564E',c:p.c,s:'#A6A860',t2:'#7E8A4A'}),top=max(4,h-B-H-34*z);yield;const a=st/2-9*z,P=[...bez([-a,h*.0+top+92*z],[-a,top+34*z],[-a*.42,top+40*z],[0,top],30),...bez([0,top],[a*.42,top+40*z],[a,top+34*z],[a,top+92*z],30)];
   const f=cell(st+2,top+100*z,g=>{const Y=top+100*z;g.translate(0,-Y/2);g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(st/2+1,Y-8*z);g.lineTo(st/2+1,-2);g.lineTo(-st/2-1,-2);g.lineTo(-st/2-1,Y-8*z);g.closePath();g.fillStyle=D.g;g.fill();g.save();g.clip();under(g,-st/2,0,st,Y,D,4,1);for(const s of[-1,1]){const E=run(s*a*.98,top+44*z,s>0?PI+.5:-.5,70*z,s*-.012,1,1.5);wire(g,E,[[2.6,D.k],[1.5,D.s]]);DR.V(g,D,[0,E,10*z]);rose(g,s*a*.86,top+20*z,13*z,0,D,D.b);pink(g,s*a*.5,top-4*z+6*z,12*z,-PI/2+s*.3,D,D.c,D.a);rosette(g,s*a*.68,top+38*z,6*z,8,D,0,0)}for(let y=top-24*z;y>-20;y-=34*z)for(let x=-3;x<=3;x++)rosette(g,x*st/6,y,7*z,8,D,0,abs(x)%2);g.restore();wire(g,P,[[8*z,p.k],[6.4*z,tone(p.c).d],[5*z,tone(p.c).l],[2.4*z,p.k]]);along([...P,[a,top+94*z],[-a,top+94*z]],6,()=>0)});yield;
   const col=cell(20*z,h,g=>{const x=8*z,y1=top+90*z-h/2,y2=h/2;g.fillStyle=p.k;g.fillRect(-x,y1,2*x,y2-y1);g.fillStyle=D.g;g.fillRect(-x+1.2,y1,2*x-2.4,y2-y1);for(let y=y1;y<y2;y+=12*z){g.beginPath();g.moveTo(-x+1.2,y);g.lineTo(x-1.2,y+9*z);g.lineTo(x-1.2,y+13*z);g.lineTo(-x+1.2,y+4*z);ink(g,p.c,p.k,.8);rosette(g,0,y+11*z-1,2.6*z,6,D,0,0)}for(const[y,l]of[[y1,13],[y2-B,12]]){g.fillStyle=p.k;g.fillRect(-x-2*z,y-1,2*x+4*z,l*z+2);g.fillStyle=p.a;g.fillRect(-x-1*z,y,2*x+2*z,l*z);rosette(g,0,y+l*z/2,5*z,8,p,0,1)}});yield;
   for(let i=-ceil(cx/st)-1;i*st<w-cx+st;i++){const x=cx+(i)*st;set(c,H,x+(tall?0:0),h-B+2);f.lay(g,x,(top+100*z)/2);col.lay(g,x+st/2,h/2)}yield;at(g,0,h-B,0,1,1,g=>plinth(g,w,B+1,cx,p,D.g,0,z));yield}
 }};


/* ================================================================ helpers of the designs below */
const whole=(w,h,o)=>abs(w/h-1.5)<.07&&abs(o.cx-w/2)<3;
const dye=(k,f,g,d,a,b,c,s,t2,i)=>({k,f,g,t:T(g,.04),u:T(g,-.045),d,a,b,c,s,t2,i});
/* a design may hold variants of two drawings: own[v] where there is one, else the first */
const mend=(key,o,own)=>{const old=designs[key],m=designs[key]={...old,...o},d=old&&old.draw,D=old?[...old.dyes]:[];if(o.dyes)o.dyes.forEach((e,i)=>{if(e)D[i]=e});m.dyes=D;m.draw=function*(g,w,h,p,q){const f=own[q.v];f?yield*f(g,w,h,p,q):yield*d(g,w,h,p,q)}};
/* a figure tied knot by knot: drawn five times too large, then every knot takes the one dye that lies at its middle.
   Whole numbers are the middles of the knots, W and H are odd, 0,0 is the middle */
const rgb=new Map(),RGB=c=>{let v=rgb.get(c);if(!v)rgb.set(c,v=hex(c));return v};
const knots=(W,H,u,pal,fn)=>{const S=5,c=cnv(W*S,H*S),b=ctx(c);b.scale(S,S);b.translate(W/2,H/2);b.lineJoin='miter';fn(b);const d=b.getImageData(0,0,W*S,H*S).data,e=cnv(W,H),z=ctx(e),I=z.createImageData(W,H),P=[...new Set(pal)].map(RGB),M=new Map();
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=((j*S+2)*W*S+i*S+2)*4;if(d[q+3]<120)continue;const key=d[q]<<16|d[q+1]<<8|d[q+2];let m=M.get(key);if(!m){let D=1e9;for(const r of P){const s=(r[0]-d[q])**2+(r[1]-d[q+1])**2+(r[2]-d[q+2])**2;if(s<D){D=s;m=r}}M.set(key,m)}const n=(j*W+i)*4;I.data[n]=m[0];I.data[n+1]=m[1];I.data[n+2]=m[2];I.data[n+3]=255}
 z.putImageData(I,0,0);const f=cnv(W*4,H*4),y=ctx(f);y.imageSmoothingEnabled=false;y.drawImage(e,0,0,W*4,H*4);
 return{w:W*u,h:H*u,lay:(g,x,y,sx=1,sy=1)=>{g.save();g.translate(x,y);g.scale(sx*u,sy*u);g.drawImage(f,-W/2,-H/2,W,H);g.restore()}}};
const pg=(g,q,f)=>{g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=f;g.fill()};
const ln=(g,c,w,...L)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='butt';g.lineJoin='miter';for(const P of L){g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}};
const Dm=(a,b=a,x=0,y=0)=>[[x,y-b],[x+a,y],[x,y+b],[x-a,y]],Oc=(a,b,c=.45,x=0,y=0)=>[[a*c,-b],[a,-b*c],[a,b*c],[a*c,b],[-a*c,b],[-a,b*c],[-a,-b*c],[-a*c,-b]].map(e=>[e[0]+x,e[1]+y]);
const bx=(g,x,y,a,b,f)=>{g.fillStyle=f;g.fillRect(x-a-.5,y-b-.5,2*a+1,2*b+1)};// a+b+1 knots each way about x,y
/* uneven dye in rows of knots */
const abr=(g,x,y,w,h,c,s=3,amp=.03,st=1.5)=>{const R=rng(s);let d=0,to=0;for(let Y=y;Y<y+h;Y+=st){if(R()<.08)to=(R()*2-1)*amp;d+=(to-d)*.22;g.fillStyle=T(c,round((d+(R()-.5)*amp*.4)*200)/200);g.fillRect(x,Y,w,min(st+.4,y+h-Y))}};
/* a frame of borders. B, from outside in: {W width, bg, c:[cells W high, their outside up], st step, k corner cell, odd}.
   The whole carpet has it on four sides with corner squares; a wide strip shows only its upper and lower run (tb) */
const frame=function*(g,w,h,o,B,tb=1){const all=whole(w,h,o);let d=0;for(const b of B){const W=b.W;if(all||tb){g.fillStyle=b.bg;if(all){g.fillRect(d,d,w-2*d,W+.3);g.fillRect(d,h-d-W-.3,w-2*d,W+.3);g.fillRect(d,d,W+.3,h-2*d);g.fillRect(w-d-W-.3,d,W+.3,h-2*d)}else{g.fillRect(0,d,w,W+.3);g.fillRect(0,h-d-W-.3,w,W+.3)}}
  if(b.c&&all){const m=b.c.length;for(const[L,V]of[[w-2*d-2*W,0],[h-2*d-2*W,1]]){let n=max(1,round(L/b.st));if((m>1||b.odd)&&n%2==0)n+=L/b.st>n?1:-1;const s=L/n,z=s/b.st;for(const e of[0,1]){g.save();if(V){g.translate(e?w:0,0);g.transform(0,1,e?-1:1,0,0,0);g.scale(1,1)}else if(e){g.translate(0,h);g.scale(1,-1)}
     for(let i=0;i<n;i++){const j=abs(i-(n-1)/2)|0;b.c[j%m].lay(g,d+W+(i+.5)*s,d+W/2,(b.mir&&i<(n-1)/2?-1:1)*z,1);if(b.sep&&i<n-1)b.sep.lay(g,d+W+(i+1)*s,d+W/2)}g.restore()}}
   if(b.k)for(const x of[1,-1])for(const y of[1,-1])b.k.lay(g,w/2+x*(w/2-d-W/2),h/2+y*(h/2-d-W/2),-x,-y)}
  else if(b.c&&tb){const m=b.c.length;for(let i=-ceil(o.cx/b.st)-1;o.cx+(i-1)*b.st<w;i++)for(const e of[1,-1]){b.c[abs(i)%m].lay(g,o.cx+i*b.st,e>0?d+W/2:h-d-W/2,b.mir&&i<0?-1:1,e);if(b.sep)b.sep.lay(g,o.cx+(i+.5)*b.st,e>0?d+W/2:h-d-W/2)}}
  d+=W;yield}return all?[d,d,w-2*d,h-2*d]:tb?[0,d,w,h-2*d]:[0,0,w,h]};
/* places of a repeat: whole numbers of it in a whole carpet, else set out from the origin */
const spots=(w,h,o,[X,Y,W,H],a,b,pad)=>{const L=[];if(pad&&whole(w,h,o)){const[px,py]=pad,n=1+max(1,round((W-2*px)/a)),m=1+2*max(1,round((H-2*py)/b/2)),A=(W-2*px)/(n-1),B=(H-2*py)/(m-1);for(let j=0;j<m;j++)for(let i=0;i<n;i++)L.push([X+px+i*A,Y+py+j*B,i-(n>>1),j-2*(m>>2)]);L.a=A;L.b=B}else if(whole(w,h,o)){const n=max(1,round(W/a)),m=max(1,round(H/b)),A=W/n,B=H/m;for(let j=0;j<m;j++)for(let i=0;i<n;i++)L.push([X+(i+.5)*A,Y+(j+.5)*B,i-(n>>1),j-(m>>1)]);L.a=A;L.b=B}else{for(let j=-ceil(o.cy/b)-1;o.cy+(j-1)*b<Y+H;j++)for(let i=-ceil(o.cx/a)-1;o.cx+(i-1)*a<w;i++)L.push([o.cx+i*a,o.cy+j*b,i,j]);L.a=a;L.b=b}return L};
const inside=(g,[x,y,w,h],fn)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn(g);g.restore()};

/* ================================================================ Tekke */
const trefoil=(g,x,y,c,s=1,dx=0,dy=-1)=>{for(const[a,b]of[[dx,dy],[dy,dx],[-dy,-dx]])pg(g,Dm(1.9*s,1.9*s,x+a*3*s,y+b*3*s),c);bx(g,x,y,.5,.5,c)};
const tekkeGul=(A,B,u,q,v)=>{const{k,iv,or,rd,bl,gr}=q,C=(a,b)=>Array.from({length:240},(_,i)=>{const t=i/240*TAU,c=cos(t),s=sin(t),e=2/2.75,z=1-(v?.06:.085)*(1-abs(cos(t*(v?8:6)))**.55);return[a*z*Math.sign(c)*abs(c)**e,b*z*Math.sign(s)*abs(s)**e]});
 return knots(2*A+3,2*B+3,u,Object.values(q),g=>{pg(g,C(A+.4,B+.4),k);g.save();g.beginPath();C(A-1.1,B-1.1).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=x*y>0?iv:or;g.fillRect(x>0?0:-A-2,y>0?0:-B-2,A+2,B+2)}bx(g,0,0,A,0,k);bx(g,0,0,0,B,k);g.restore();
  for(const x of[-1,1])for(const y of[-1,1]){const c=x*y>0?rd:iv,e=x*y>0?bl:k,X=A*.55,Y=B*.64;g.save();g.scale(x,y);
   if(v){// curling leaves that follow the rim
     ln(g,c,1.2,[[A*.42,B*.3],[A*.5,B*.52],[A*.36,B*.72]],[[A*.5,B*.42],[A*.72,B*.34]]);trefoil(g,A*.3,B*.72,c,.95,0,1);trefoil(g,A*.74,B*.3,c,.95,1,0);trefoil(g,A*.56,B*.66,e,.95,0,1);bx(g,A*.17,B*.72,1,0,e)}
   else{ln(g,c,1,[[X,B*.24],[X,Y+1]],[[A*.32,Y-1],[A*.32,B*.5],[A*.74,B*.5]],[[A*.74,B*.5],[A*.74,B*.38]]);trefoil(g,X,Y,c,1,0,1);trefoil(g,A*.31,Y,e,1,0,1);trefoil(g,A*.76,B*.33,e,1,1,0);bx(g,X,B*.24,1,0,c);pg(g,Dm(1.5,1.5,A*.14,B*.6),c)}g.restore()}
  const a=v?A*.34:A*.35,b=v?B*.4:B*.4;pg(g,Oc(a+1,b+1,.5),k);pg(g,Oc(a,b,.5),v?or:iv);pg(g,Oc(a-1.6,b-1.6,.5),k);g.save();g.beginPath();Oc(a-2.4,b-2.4,.5).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=x*y>0?(v?bl:gr):(v?bl:rd);g.fillRect(x>0?0:-A,y>0?0:-B,A,B)}g.restore();
  if(v){for(const[x,y]of[[1,0],[0,1]]){pg(g,Dm(x?6.6:2.6,y?6.6:2.6),iv)}pg(g,[[-4.4,-4.4],[4.4,-4.4],[4.4,4.4],[-4.4,4.4]],iv);pg(g,Oc(3.4,3.4),k);pg(g,Dm(2.6),or);bx(g,0,0,0,0,iv)}
  else{pg(g,Dm(6.4,4.6),k);pg(g,Dm(5.2,3.6),iv);pg(g,Dm(3.2,2.3),rd);bx(g,0,0,0,0,iv)}})};
const chemche=(u,q)=>knots(43,35,u,Object.values(q),g=>{const{bl,k,iv,rd,or}=q,c=bl;ln(g,c,1,[[-18,0],[18,0]],[[0,-14],[0,14]],[[-9,-8],[9,8]],[[-9,8],[9,-8]]);for(const s of[-1,1]){ln(g,c,1,[[s*14,-4],[s*18,-4],[s*18,4],[s*14,4]],[[-5,s*11],[-5,s*14],[5,s*14],[5,s*11]]);bx(g,s*21,0,0,0,iv);bx(g,0,s*17,0,0,iv);for(const t of[-1,1]){pg(g,Dm(2,2,s*10,t*9),c);bx(g,s*10,t*9,0,0,iv)}pg(g,Dm(2,2,s*11,0),or)}pg(g,Oc(7,6.4),k);pg(g,Oc(5.8,5.2),iv);pg(g,Oc(4,3.6),rd);pg(g,Dm(1.9),iv)});
const lozMinor=(u,q)=>knots(45,23,u,Object.values(q),g=>{const{k,iv,or,bl,rd}=q;pg(g,Dm(22,11),k);g.save();g.beginPath();Dm(20,9.8).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();g.fillStyle=iv;g.fillRect(-23,-12,23,24);g.fillStyle=or;g.fillRect(0,-12,23,24);g.restore();pg(g,Dm(8,7.4),k);pg(g,Dm(6.4,6),bl);pg(g,Dm(4,3.8),iv);pg(g,Dm(2.2),rd);for(const s of[-1,1]){pg(g,Dm(2,2,s*13,0),s>0?k:rd);bx(g,s*17,0,0,0,s>0?iv:bl)}});
/* border figures of the Turkmen loom: octagons with stars, set apart by bundles of zigzag lines */
const octBand=(u,q,cols,bg,W=35)=>cols.map(([a,b,c])=>knots(W,W>26?27:25,u,[...Object.values(q),a,b,c,bg],g=>{const k=q.k;pg(g,Oc(12,12),k);pg(g,Oc(11,11),a);pg(g,Oc(8.4,8.4),k);pg(g,Oc(7.4,7.4),b);for(const[x,y]of[[1,0],[0,1]])bx(g,0,0,x*6,y*6,c);ln(g,c,1.4,[[-4,-4],[4,4]],[[-4,4],[4,-4]]);pg(g,Dm(2.6),a);bx(g,0,0,0,0,k);
  for(const s of[-1,1]){for(const[x,f]of[[14.5,a]]){const L=[];for(let i=0;i<=8;i++)L.push([s*(x+(i%2?1.2:-1.2)),-12+i*3]);ln(g,q.iv,1.2,L)}bx(g,s*17,0,0,12,k)}}));
const tooth=(u,H,a,b,bg)=>[knots(H+1,H,u,[a,b,bg],g=>{const m=(H-1)/2;pg(g,[[-m-1,m+.6],[0,-m-.4],[m+1,m+.6]],a);pg(g,[[-m*.5,m+.6],[0,0],[m*.5,m+.6]],b)})];
const ess=(u,cols,bg)=>cols.map(c=>knots(11,9,u,[c,bg],g=>ln(g,c,1.1,[[-3,-1],[-3,-3],[3,-3],[3,0],[-3,0],[-3,3],[3,3],[3,1]])));
const sprig=(u,q,a,b)=>knots(17,21,u,Object.values(q),g=>{ln(g,q.gr,1,[[0,10],[0,-5]],[[-5,1],[-5,4],[5,4],[5,1]]);pg(g,Dm(3.4,3.4,0,-6),a);pg(g,Dm(1.6,1.6,0,-6),b);for(const s of[-1,1]){pg(g,Dm(2,2,s*5,-1),b);ln(g,q.gr,1,[[0,8],[s*3,8]])}});
designs['tekke-gol']={fa:'ترکمن تکه',en:'Tekke main göl',from:'Turkmen Sahra',type:'tekke',tone:['red','brown','red','ivory'],
 like:['https://www.metmuseum.org/art/collection/search/447504','https://www.rugrabbit.com/content/turkmen-rugs-metropolitan-museum-art-new-york','https://www.rugrabbit.com/content/turkmen-rugs-metropolitan-museum-art-new-york','https://www.rugrabbit.com/content/turkmen-rugs-metropolitan-museum-art-new-york'],
 dyes:[dye('#1A1220','#6E1F14','#A2351F','#1F2D46','#E8D7A8','#C4562F','#2F6670','#1F2D46','#2F6670','#F2E4BE'),
  dye('#150B10','#471410','#64201A','#17243A','#D9B85C','#C4562F','#2F6670','#1F2D46','#2F6670','#EBD9A6'),
  dye('#1A0F16','#651518','#92251F','#1F2D46','#E8D7A8','#C4562F','#2F6670','#1F2D46','#2F6670','#F2E4BE'),
  dye('#2A1418','#7A1B26','#EFE3D0','#B02A35','#B02A35','#C9707A','#33503F','#33503F','#6E7F5A','#FFF8EA')],
 draw:function*(g,w,h,p,o){const v=o.v,wh=whole(w,h,o),ph=w<300,q={k:p.k,iv:p.a,or:p.b,rd:T(p.g,-.02),bl:p.d,gr:p.c};
  if(v<2){const u0=ph?1.15:1.42,A=v?31:34,B=v?23:24,gx=v?72:82,gy=v?56:63,bu=1.25,bg=T(p.g,-.03);
   const F=wh?[{W:5,bg:p.g},{W:9*bu,bg:p.k,c:tooth(bu,9,p.a,p.b,p.k),st:10*bu},{W:27*bu,bg:v?T(p.g,-.05):p.g,c:octBand(bu,q,v?[[p.c,p.a,p.b],[p.a,p.g,p.d],[p.b,p.d,p.a]]:[[p.a,p.b,p.d],[p.d,p.a,p.b],[p.b,p.d,p.a]],p.g),st:35*bu,k:octBand(bu,q,[[p.a,p.d,p.b]],p.g,25)[0]},{W:9*bu,bg:p.k,c:ess(bu,[p.a,p.b],p.k),st:12*bu},{W:2,bg:p.a}]:[];yield;
   abr(g,0,0,w,h,p.g,61+v,.028);const R=wh?yield*frame(g,w,h,o,F):[0,0,w,h],S=spots(w,h,o,R,gx*u0,gy*u0),u=min(S.a/gx,S.b/gy);if(wh)abr(g,...R,p.g,61+v,.028);yield;const G=tekkeGul(A,B,u,q,v);yield;const M=v?lozMinor(u,q):chemche(u,q);yield;
   inside(g,R,g=>{for(const[x,y]of S){g.fillStyle=p.d;g.fillRect(x-S.a/2,y-u/2,S.a+.5,u);g.fillRect(x-u/2,y-S.b/2,u,S.b+.5)}for(const[x,y]of S)for(const s of wh?[[-1,-1]]:[[-1,-1]]){const X=x+s[0]*S.a/2,Y=y+s[1]*S.b/2;if(wh&&(X<R[0]+9||Y<R[1]+9))continue;M.lay(g,X,Y)}for(const[x,y]of S)G.lay(g,x,y)});yield;return}
  if(v==2){// the face of a storage bag: a strict grid of mirrors over a quiet panel of sprigs
   const u0=ph?1.2:1.5,gx=47,gy=39,bu=1.25,F=wh?[{W:5,bg:p.g},{W:9*bu,bg:p.k,c:tooth(bu,9,p.a,p.b,p.k),st:10*bu},{W:19*bu,bg:p.g,c:[0,1].map(i=>knots(25,19,bu,Object.values(q).concat(p.g),g=>{const c=i?p.a:p.d;ln(g,c,1.2,[[-8,-6],[-8,6]],[[8,-6],[8,6]],[[-8,0],[8,0]],[[-11,-6],[-5,-6]],[[-11,6],[-5,6]],[[11,-6],[5,-6]],[[11,6],[5,6]]);pg(g,Dm(4.4),i?p.c:p.a);pg(g,Dm(2.2),p.g)})),st:25*bu,k:knots(19,19,bu,Object.values(q),g=>{pg(g,Oc(7,7),q.k);pg(g,Oc(5.8,5.8),q.iv);pg(g,Dm(3.4),q.or)})},{W:2,bg:p.a}]:[];
   abr(g,0,0,w,h,p.g,64,.028);const R0=wh?yield*frame(g,w,h,o,F):[0,0,w,h],EH=R0[3]*(ph?.18:.22),R=[R0[0],R0[1],R0[2],R0[3]-EH];if(wh)abr(g,...R0,p.g,64,.028);yield;
   const lay=wh?spots(w,h,o,R,gx*u0,gy*u0):null,S=lay||(()=>{const n=max(2,round(R[3]/(gy*u0))),b=R[3]/n,a=gx*b/gy,L=[];for(let j=0;j<n;j++)for(let i=-ceil(o.cx/a)-1;o.cx+(i-1)*a<w;i++)L.push([o.cx+i*a,(j+.5)*b,i,j]);L.a=a;L.b=b;return L})(),ux=S.a/gx,uy=S.b/gy;
   const mk=n=>knots(gx,gy,1,[...Object.values(q),p.g,T(p.g,-.05)],g=>{const X=23,Y=19,a=17,b=15,L=n?p.b:p.a,D=p.d;bx(g,0,0,X,Y,p.g);
     bx(g,0,-Y,X,0,p.k);for(const s of[-1,1]){bx(g,s*(a+3),0,2,Y,p.k);const Z=[];for(let i=0;i<=13;i++)Z.push([s*(a+3)+(i%2?1:-1),-19.5+i*3]);ln(g,s*(n?-1:1)>0?p.a:p.b,1.2,Z)}
     bx(g,0,0,a,b+1,L);pg(g,[[-a-1,-b-2],[a*.62,-b-2],[-a-1,b*.62]],D);pg(g,[[a+1,b+2],[-a*.62,b+2],[a+1,-b*.62]],D);ln(g,p.k,1,[[a*.62,-b-2],[-a-1,b*.62]],[[-a*.62,b+2],[a+1,-b*.62]]);
     for(const s of[-1,1]){pg(g,Dm(2,2,s*12,s*10),p.a);bx(g,s*12,s*10,0,0,p.b);bx(g,s*5,s*13,1,0,p.b);bx(g,s*15,s*3,0,1,p.b);pg(g,Dm(2.4,2.4,s*12,-s*10),n?p.d:p.g);bx(g,s*12,-s*10,0,0,p.a)}
     pg(g,Dm(13,11.5),p.k);pg(g,Dm(11.6,10.2),n?p.a:p.g);pg(g,Dm(9,7.8),p.k);pg(g,Dm(7.8,6.6),p.c);g.fillStyle=p.a;g.fillRect(-3.5,-2.5,4,5);g.fillStyle=p.b;g.fillRect(.5,-2.5,3,5);bx(g,0,0,3,0,p.k)});const C=[mk(0),mk(1)];yield;
   inside(g,R,g=>{for(const[x,y,i,j]of S)C[abs(i+j)%2].lay(g,x,y,ux*1.004,uy*1.004)});yield;
   const y0=R[1]+R[3];g.fillStyle=p.k;g.fillRect(R[0],y0,R[2],2.4);g.fillStyle=p.a;g.fillRect(R[0],y0+2.4,R[2],1.4);g.fillStyle=p.k;g.fillRect(R[0],y0+3.8,R[2],1.2);const n=2,sh=(EH-6)/n,su=min(1.5,sh/26),sp=[sprig(su,q,p.a,p.b),sprig(su,q,p.b,p.a),sprig(su,q,p.c,p.a)];inside(g,R0,g=>{const a=S.a/2;for(let j=0;j<n;j++)for(const[x,,i,r]of S)if(!r||(wh&&r==S[0][3]))for(const e of[0,1])sp[abs((wh&&x<w/2?-1:1)*0+i*2+e+j)%3].lay(g,x-a/2+e*a,y0+6+sh*(j+.5))});if(R[0]==0&&!wh){g.fillStyle=p.k;g.fillRect(0,h-3,w,3)}yield;return}
  // the embroidered trapping: rows of small arches like scales, fountains of flowers over them
  const F=[{W:wh?20:12,bg:p.d},{W:1.4,bg:p.k},{W:wh?34:24,bg:p.g,st:wh?36:27,k:0},{W:1.4,bg:p.k},{W:4,bg:p.d},{W:1.2,bg:p.k}],bw=F[2].W,qq={...p,a:p.d,b:p.b,c:p.c};F[2].c=[cell(F[2].st,bw,g=>{for(let i=0;i<4;i++)at(g,0,0,i*PI/2+PI/4,1,1,g=>{shaded(g,heart,bw*.4,bw*.15,0,i%2?p.a:p.b,p.k,1)});for(let i=0;i<4;i++)at(g,0,0,i*PI/2,1,1,g=>leaf(g,bw*.1,0,bw*.3,0,.2,p,p.s));dot(g,0,0,bw*.09,p.k);dot(g,0,0,bw*.06,p.i)}),cell(F[2].st,bw,g=>{wire(g,[[0,bw*.38],[0,-bw*.1]],[[2,p.k],[1,p.s]]);for(const s of[-1,1]){leaf(g,0,bw*.3,bw*.4,-PI/2+s*1,s*.8,p,p.s);leaf(g,0,bw*.1,bw*.34,-PI/2+s*1,s*.8,p,p.t2);rosette(g,s*bw*.24,-bw*.2,bw*.09,5,qq,0,1)}pink(g,0,-bw*.1,bw*.26,-PI/2,qq,p.a,p.b)})];F[2].k=F[2].c[0];
  g.fillStyle=p.g;g.fillRect(0,0,w,h);const R=yield*frame(g,w,h,o,F);const a0=ph?22:27,n=wh?round(R[2]/a0/2)*2+1:0,a=wh?R[2]/n:a0,rows=max(3,round(R[3]/(a*.74))),b=R[3]/rows,ox=wh?w/2:o.cx;
  const ar=cell(a+2,b*2.1,g=>{const A=(s,y)=>{g.beginPath();g.moveTo(-a/2*s,b*1.05);g.lineTo(-a/2*s,b*.35);g.bezierCurveTo(-a/2*s,-b*.12*s+y,-a*.16*s,-b*.2*s+y,0,-b*.62*s+y);g.bezierCurveTo(a*.16*s,-b*.2*s+y,a/2*s,-b*.12*s+y,a/2*s,b*.35);g.lineTo(a/2*s,b*1.05);g.closePath()};
    for(const[s,f]of[[1,p.k],[.94,p.g],[.76,T(p.d,.12,.8)],[.7,p.g],[.52,p.k],[.45,p.d]]){A(s,(1-s)*b*.1);g.fillStyle=f;g.fill()}dot(g,0,-b*.02,a*.055,p.k);dot(g,0,-b*.02,a*.03,p.i)});
  const ft=cell(a*3.6,a*3.4,g=>{for(const s of[-1,1]){for(const[l,r,c]of[[1.25,.95,p.s],[1.05,1.5,p.t2],[.9,2.0,p.s]]){leaf(g,0,a*.42,a*l,-PI/2+s*r,s*1.15,p,c)}wire(g,bez([0,a*.6],[s*a*.4,a*.2],[s*a*1.1,-a*.1],[s*a*1.2,a*.5],18),[[2.4,p.k],[1.3,p.s]]);rosette(g,s*a*1.2,a*.56,a*.17,6,qq,0,1)}wire(g,[[0,a*1.2],[0,0]],[[2.8,p.k],[1.6,p.s]]);great(g,0,-a*.2,a*.86,-PI/2,qq,[p.b,p.d,p.g,p.b],1)});yield;
  inside(g,R,g=>{for(let j=0;j<=rows;j++)for(let i=-ceil(ox/a)-2;ox+(i-1)*a<w;i++)ar.lay(g,ox+(i+(j%2?.5:0))*a,R[1]+(j+.42)*b);const A=a*4,Bq=b*4;const rr=wh?max(1,round((rows-1)/4)*1):ceil(rows/4)+1;
   for(let j=-6;j<=6;j++)for(let i=-ceil(ox/A)-2;ox+(i-1)*A<w;i++){const x=ox+(i+(abs(j)%2?.5:0))*A,y=R[1]+R[3]/2+j*Bq*.98;if(y<R[1]+a*1.5||y>R[1]+R[3]-a*1.25)continue;if(wh&&(x<R[0]+a*1.7||x>R[0]+R[2]-a*1.7))continue;ft.lay(g,x,y)}});yield}};

/* ================================================================ Yomut */
/* the kepse: a sheaf of upright bars, tallest in the middle, tied at the waist */
const kepse=(u,q,cs,H=[25,23,19,15,10,5])=>{const n=H.length-1,W=n*10+7;return knots(W+4,2*H[0]+7,u,[...Object.values(q),...cs],g=>{
  const bar=(i,e,f)=>{const x=i*5,y=H[abs(i)];for(const s of[-1,1]){g.fillStyle=f;g.fillRect(x-1.5-e,s>0?.5:-y-.5-e+0,3+2*e,y+e);// fingers at the end
     for(const t of[-1,0,1])bx(g,x+t*(e?1.6:1.5)*1,s*(y+(t?1:2)),e?.9:0,e?1:.5,f)}};
  for(let i=-n;i<=n;i++)bar(i,1,q.k);for(let i=-n;i<=n;i++){const c=cs[abs(i)%cs.length];bar(i,0,c);const y=H[abs(i)],m=c==q.iv?q.rd:c==q.k?q.iv:q.iv;for(const s of[-1,1])for(let Y=5;Y<y-1;Y+=4)bx(g,i*5,s*Y,0,.5,abs(i)%2?m:c==q.iv?q.bl:q.k)}
  bx(g,0,0,W/2-1.5,1,q.k);for(let x=8;x<W/2-1;x+=3)for(const s of[-1,1])bx(g,s*x,0,.5,0,q.iv);
  pg(g,Dm(9,9),q.k);pg(g,Dm(7.6,7.6),q.iv);pg(g,Dm(5.4,5.4),q.k);pg(g,Dm(4.4,4.4),cs[1]);pg(g,Dm(1.8,1.8),q.iv)})};
/* the dyrnak: low and wide, hooks along every side */
const dyrnak=(u,q,light)=>knots(87,43,u,Object.values(q),g=>{const{k,iv,or,bl,rd,gr}=q,hk=light?iv:or;
  ln(g,hk,1,[[-42,0],[42,0]]);for(const s of[-1,1])for(const t of[-1,1]){for(const[x,y]of[[8,17],[14,13.6],[20,10.4],[26,7],[32,3.4]]){ln(g,hk,1,[[s*x,t*(y-4)],[s*x,t*(y+3)],[s*(x+4),t*(y+3)],[s*(x+4),t*(y+1)]])}ln(g,hk,1,[[s*37,0],[s*37,t*3],[s*41,t*3]])}
  pg(g,Dm(34,18.5),k);pg(g,Dm(31.6,17),light?gr:bl);pg(g,Dm(26,13.8),k);pg(g,Dm(24.4,12.8),rd);
  for(const s of[-1,1]){for(const[a,b,f]of[[6,4,k],[5,3,light?iv:or]])bx(g,0,s*14,a,b,f);ln(g,k,1,[[0,s*12],[0,s*16]],[[-3,s*16],[-3,s*13],[3,s*13],[3,s*16]]);for(const t of[-1,1]){bx(g,s*17,t*1.5,2,0,iv);pg(g,Dm(1.8,1.8,s*20,0),or)}ln(g,iv,1,[[s*14,-3],[s*14,3]])}
  pg(g,Oc(12,9.4,.5),k);pg(g,Oc(10.8,8.2,.5),iv);pg(g,Oc(9,6.4,.5),k);g.save();g.beginPath();Oc(8,5.6,.5).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=x*y>0?or:gr;g.fillRect(x>0?0:-12,y>0?0:-10,12,10)}g.restore();pg(g,Dm(3.8,3.2),k);pg(g,Dm(2.4,2),iv)});
/* the stepped gul in straight columns: ivory on two opposite sides, red on the others */
const cgul=(u,q)=>knots(71,49,u,Object.values(q),g=>{const{k,iv,or,bl,rd,gr,ye}=q,St=[[7,-23],[7,-20],[13,-20],[13,-17],[19,-17],[19,-13],[25,-13],[25,-9],[30,-9],[30,-4],[34,-4]],O=e=>{const a=St.map(([x,y])=>[x-e,y+e]),b=a.slice().reverse().map(([x,y])=>[x,-y]);return[...a,...b,...[...a,...b].map(([x,y])=>[-x,-y])]};
  pg(g,O(0),k);g.save();g.beginPath();O(1).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=x*y>0?iv:or;g.fillRect(x>0?0:-40,y>0?0:-30,40,30)}g.restore();pg(g,O(3),k);g.save();g.beginPath();O(4).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=x*y>0?bl:gr;g.fillRect(x>0?0:-40,y>0?0:-30,40,30)}g.restore();
  for(const s of[-1,1])for(const t of[-1,1]){const c=s*t>0?ye:iv;ln(g,c,1,[[s*8,t*15],[s*8,t*9],[s*12,t*9],[s*12,t*12]],[[s*16,t*3],[s*16,t*8],[s*21,t*8],[s*21,t*5],[s*19,t*5]],[[s*25,t*2],[s*25,t*5]]);bx(g,s*4,t*14,0,0,c);bx(g,s*16,t*12,0,0,or);bx(g,s*28,t*1,0,0,c)}
  pg(g,Dm(12,10),k);pg(g,Dm(10.6,8.8),iv);pg(g,Dm(8.6,7),k);pg(g,Dm(7.4,6),or);pg(g,Dm(4,3.4),bl);pg(g,Dm(1.8),iv)});
const thinCross=(u,a,b)=>knots(21,25,u,[a,b],g=>{ln(g,a,1,[[0,-12.5],[0,12.5]],[[-6,-3],[-6,3]],[[6,-3],[6,3]],[[-6,0],[6,0]],[[-3,-7],[3,-7]],[[-3,7],[3,7]]);pg(g,Dm(3),b);bx(g,0,0,0,0,a);bx(g,-9,0,0,0,b);bx(g,9,0,0,0,b)});
/* the flat dark octagon of today's looms */
const flatOct=(u,q)=>knots(63,41,u,Object.values(q),g=>{const{k,iv,rd,wi,br}=q;const e=[];for(let i=0;i<=120;i++){const t=i/120*TAU,c=cos(t),s=sin(t),z=1-.035*(i%5<2);e.push([31*z*Math.sign(c)*abs(c)**.68,20*z*Math.sign(s)*abs(s)**.68])}pg(g,e,k);pg(g,Oc(28,17,.52),iv);pg(g,Oc(26.6,15.8,.52),k);pg(g,Oc(25,14.4,.52),rd);pg(g,Oc(19,12.6,.55),k);g.save();g.beginPath();Oc(17.6,11.4,.55).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=x*y>0?br:wi;g.fillRect(x>0?0:-32,y>0?0:-20,32,20)}g.restore();
  bx(g,0,0,17,0,iv);bx(g,0,0,0,11,iv);pg(g,Dm(6,5),k);pg(g,Dm(4.6,3.8),rd);pg(g,Dm(2.6,2.2),iv);for(const s of[-1,1])for(const t of[-1,1]){trefoil(g,s*10,t*6,s*t>0?rd:iv,.7,0,-t);bx(g,s*22,t*4,0,1,iv)}for(const s of[-1,1])ln(g,k,1,[[s*21,0],[s*25,0]])});
/* borders: a broken vine with curled leaves and stars; boats; double anchors */
const curled=(u,q,bg,cs)=>cs.map(c=>knots(29,25,u,[...Object.values(q),bg,c],g=>{const k=q.k;ln(g,k,4,[[-15,10],[-7,10],[7,-10],[15,-10]].map(([x,y])=>[x,y]));ln(g,c,2,[[-15,10],[-7,10],[7,-10],[15,-10]]);for(const s of[-1,1]){ln(g,k,3.6,[[s*5,s*-1],[s*11,s*-1],[s*11,s*7],[s*6,s*7],[s*6,s*4]]);ln(g,c,1.6,[[s*5,s*-1],[s*11,s*-1],[s*11,s*7],[s*6,s*7],[s*6,s*4]]);pg(g,Dm(2,2,-s*8,-s*(-1)*4),q.or)}}));
const vineStar=(u,q,cs)=>[...cs.map(c=>knots(33,25,u,[...Object.values(q),c],g=>{const s0=[[-17,9],[-9,9],[-5,3],[5,-3],[9,-9],[17,-9]];ln(g,q.k,4.4,s0);ln(g,q.rd,2.2,s0);for(const s of[-1,1]){const x=s*8,y=s*4;pg(g,Oc(5.6,5.6,.45,x,y),q.k);pg(g,Oc(4.5,4.5,.45,x,y),c);bx(g,x,y,3,0,q.iv);bx(g,x,y,0,3,q.iv);bx(g,x,y,0,0,q.k);bx(g,s*13,-s*2,0,1,q.gr);bx(g,-s*13,s*2,1,0,q.gr)}}))];
const anchor=(u,q,cs)=>cs.map(c=>knots(27,23,u,[...Object.values(q),c],g=>{for(const[f,z]of[[q.k,3.4],[c,1.3]])for(const s of[-1,1])ln(g,f,z,[[s*8,-7],[s*8,7]],[[-8,0],[8,0]],[[s*4,-7],[s*11,-7],[s*11,-4]],[[s*4,7],[s*11,7],[s*11,4]]);pg(g,Dm(3.6),q.k);pg(g,Dm(2.2),q.iv)}));
/* the elem: upright trees with slanting feathered twigs */
const elemTree=(u,q,c,d)=>knots(41,43,u,[...Object.values(q),c,d],g=>{ln(g,c,1,[[0,20],[0,-14]]);for(const s of[-1,1])for(let i=0;i<4;i++){const y=14-i*8,l=17-i*3;ln(g,i%2?d:c,1.3,[[0,y],[s*l,y-l*.55]]);for(let j=1;j<4;j++)ln(g,i%2?d:c,1,[[s*l*j/4,y-l*.55*j/4],[s*l*j/4,y-l*.55*j/4-3]]);pg(g,Dm(1.8,1.8,s*(l+1),y-l*.55-1),i%2?c:d)}pg(g,Dm(3.4,3.8,0,-16),d);pg(g,Dm(1.6,1.8,0,-16),c);bx(g,0,20,3,0,c)});
designs['yomut-kepse']={fa:'ترکمن یموت',en:'Yomut kepse and dyrnak göls',from:'Turkmen Sahra',type:'yomut',tone:['red','red','brown','ivory'],
 like:['https://www.rugrabbit.com/content/turkmen-rugs-metropolitan-museum-art-new-york','https://www.metmuseum.org/art/collection/search/447506','https://clevelandart.org/art/2010.190','https://yourcarpet.com/en/shop/carpets/persian-turkoman-105x165-beige-and-brown-with-red-wool-rug-ref-4889'],
 dyes:[dye('#1A0D12','#571510','#7E2018','#20283F','#E8D9B0','#CC6A34','#2F6660','#2F6660','#20283F','#F3E8C8'),
  dye('#1A0C12','#701215','#9A1C1E','#20283F','#E8D9B0','#D07838','#2F6660','#2F6660','#20283F','#F3E8C8'),
  dye('#12080C','#38141A','#4A1C22','#24305A','#E8D9B0','#A8302A','#2F6660','#2F6660','#D9A640','#F3E8C8'),
  dye('#1E1210','#5A1A22','#EFD6A2','#A3142A','#5A3422','#A3142A','#3A2A24','#5A3422','#6A1A28','#FFF6DE')],
 draw:function*(g,w,h,p,o){const v=o.v,wh=whole(w,h,o),ph=w<300,q={k:p.k,iv:p.a,or:p.b,rd:p.g,bl:p.d,gr:p.c},bu=1.2;
  if(v==3)Object.assign(q,{iv:'#F6E6BE',rd:p.d,wi:'#6A1A28',br:'#5A3422',or:p.d,bl:p.k,gr:p.k});if(v==2)q.ye=p.t2;
  const F=!wh?[]:v==0?[{W:3,bg:p.k},{W:9*bu,bg:p.g,c:tooth(bu,9,p.a,p.d,p.g),st:10*bu},{W:25*bu,bg:p.a,c:vineStar(bu,q,[p.b,p.d]),st:33*bu,mir:1,k:octBand(bu,q,[[p.d,p.a,p.g]],p.a,25)[0]},{W:9*bu,bg:p.k,c:ess(bu,[p.a,p.b],p.k),st:12*bu},{W:1.6,bg:p.a}]
   :v==1?[{W:3,bg:p.k},{W:7*bu,bg:p.g,c:[knots(7,7,bu,[p.a,p.g],g=>pg(g,Dm(2),p.a))],st:8*bu},{W:25*bu,bg:p.a,c:vineStar(bu,q,[p.g,p.d]),st:33*bu,mir:1,k:octBand(bu,q,[[p.g,p.a,p.d]],p.a,25)[0]},{W:7*bu,bg:p.g,c:[knots(7,7,bu,[p.a,p.g],g=>pg(g,Dm(2),p.a))],st:8*bu},{W:1.6,bg:p.k}]
   :v==2?[{W:3,bg:p.k},{W:9*bu,bg:p.b,c:ess(bu,[p.a,p.k],p.b),st:12*bu},{W:25*bu,bg:p.a,c:curled(bu,q,p.a,['#6A3424',p.c]),st:29*bu,k:octBand(bu,q,[[p.b,p.a,p.d]],p.a,25)[0]},{W:9*bu,bg:p.b,c:ess(bu,[p.k,p.a],p.b),st:12*bu},{W:1.6,bg:p.k}]
   :[{W:3,bg:p.d},{W:7*bu,bg:p.k,c:tooth(bu,7,'#F6E6BE',p.k,p.k),st:8*bu},{W:23*bu,bg:p.d,c:anchor(bu,q,['#F6E6BE',p.d]),st:29*bu,k:anchor(bu,q,['#F6E6BE'])[0]},{W:7*bu,bg:p.k,c:tooth(bu,7,'#F6E6BE',p.k,p.k),st:8*bu},{W:1.6,bg:p.d}];
  abr(g,0,0,w,h,p.g,71+v,v==3?.018:.03);let R=wh?yield*frame(g,w,h,o,F):[0,0,w,h];if(wh)abr(g,...R,p.g,71+v,v==3?.018:.03);yield;
  const u0=ph?1.15:[1.6,1.5,1.5,1.4][v],[gx,gy]=[[65,39],[91,36],[88,58],[70,48]][v];
  if(wh&&(v==1||v==0||v==2)){// the panels at both ends: on this lying carpet they stand left and right
   const E=46,c1=v==0?[p.a,p.b]:v==1?[p.a,p.b]:[p.a,p.b],eg=v==0?p.k:v==1?T(p.g,-.06):T(p.g,-.04),t=elemTree(E/45,q,...c1),t2=elemTree(E/45,q,v==2?p.c:p.b,p.a),n=round(R[3]/(E*.96)),s=R[3]/n;for(const e of[0,1]){const x=e?R[0]+R[2]-E:R[0];abr(g,x,R[1],E,R[3],eg,5,.02);g.fillStyle=p.a;g.fillRect(e?x-1.6:x+E,R[1],1.6,R[3]);g.fillStyle=p.k;g.fillRect(e?x-2.8:x+E+1.6,R[1],1.2,R[3]);g.save();g.translate(x+E/2,0);g.rotate(e?-PI/2:PI/2);for(let i=0;i<n;i++)(i%2?t2:t).lay(g,(e?-1:1)*(R[1]+(i+.5)*s),0);g.restore()}R=[R[0]+E+3,R[1],R[2]-2*E-6,R[3]];yield}
  // staggered rows: half steps; columns in straight lines for the aubergine one
  const st=v==2?0:1,S=spots(w,h,o,R,gx*u0,gy*u0,v==0?[52,51]:v==1?[66,36]:0),a=S.a,b=S.b,u=min(a/gx,b/gy)*(wh?1:[.85,.93,1,1][v]);
  const G=v==0?[[p.a,p.b,p.d,p.a,p.c,p.b],[p.c,p.a,p.b,p.c,p.d,p.a],[p.b,p.d,p.a,p.b,p.d,p.c],[p.d,p.a,p.c,p.d,p.a,p.b]].map(c=>kepse(u,q,c)):v==1?[dyrnak(u,q,0),dyrnak(u,q,1)]:v==2?[cgul(u,q)]:[flatOct(u,q)];yield;
  inside(g,R,g=>{
   if(v==2){const m=thinCross(u*.96,p.c,p.b),n=ceil(b/(25*u*.96));for(const[x,y]of S){if(wh&&x-a<R[0])continue;for(let i=0;i<2;i++)m.lay(g,x-a/2,y-b/2+(i+.5)*b/2,1,b/2/(25*u*.96))}for(const[x,y]of S)G[0].lay(g,x,y);return}
   // whole gols everywhere: rows of n and n-1 in turn
   const dt=knots(7,7,u,Object.values(q),g=>{pg(g,Dm(2.9),v==3?p.d:p.a);bx(g,0,0,0,0,v==3?q.iv:p.b)});for(const[x,y,i,j]of S){const od=abs(j)%2,X=x+(od?a/2:0);if(wh&&od&&X+a/2>R[0]+R[2]+2)continue;const D=v==1?(((i-(j-od)/2)%3)+3)%3:(((i-(j-od)/2)%4)+4)%4;G[v==1?(D==0?1:0):v==0?D:0].lay(g,X,y);if(v==0||v==1){const xx=x+(od?0:a/2);if(!(wh&&(xx<R[0]+8||xx>R[0]+R[2]-8)))dt.lay(g,xx,y)}}
   if(wh&&v==3)for(const[x,y,i,j]of S)if(abs(j)%2)for(const X of[R[0],R[0]+R[2]])G[0].lay(g,X,y)});yield}};

/* where the great figure of a carpet stands: in the middle of a whole one, beside the origin on a wide strip, in the middle of an upright sheet */
const beside=(w,h,o)=>whole(w,h,o)||w<300?w/2:o.cx+(w-o.cx>=o.cx?1:-1)*o.L*1.78;
/* bays side by side: three in a whole carpet, else P wide with one of them beside the origin */
const bays=(w,h,o,R,P)=>{if(whole(w,h,o))return[0,1,2].map(i=>[R[0]+(i+.5)*R[2]/3,i-1]);if(w<300)return[[w/2,0]];const c=beside(w,h,o),L=[];for(let i=-ceil(c/P)-1;c+(i-1)*P<w;i++)L.push([c+i*P,i]);return L};
const bits=(g,s,x,y,D)=>{const r=s.trim().split(/\s+/),W=r[0].length,H=r.length;r.forEach((l,j)=>[...l].forEach((c,i)=>{if(D[c]){g.fillStyle=D[c];g.fillRect(x-(W-1)/2+i-.5,y-(H-1)/2+j-.5,1,1)}}))};
const BUSH=`.....A..... ....AAA.... ...AABAA... ....AAA.... ..AAABAAA.. .AAABBBAAA. ...AABAA... .AAABBBAAA. ..AAABAAA.. ....AAA.... .....S..... ...SSSSS...`,
 POT=`.....A..... ....ABA.... ...ABBBA... .A..ABA..A. ABA.ABA.ABA .ABAABAABA. ..ABBBBBA.. ...ABBBA... ..ABBBBBA.. ...ABBBA... ....AAA.... ...AAAAA...`,
 HAND=`..A.A.A.... ..A.A.A.A.. ..A.A.A.A.. A.A.A.A.A.. A.AAAAAAA.. AAAAABAAA.. .AAABBBAA.. ..AAABAAA.. ..AAAAAAA.. ...AAAAA... ...AAAAA...`,
 SIDELEAF=`A..A..A.. AA.AA.AA. AAAAAAAAA AA.AA.AA. A..A..A..`;
designs['dokhtar-qazi']={fa:'سجادهٔ دختر قاضی',en:'Dokhtar-e Qazi prayer rug',from:'Baluch',type:'dokhtar-qazi',tone:['navy','purple','brown','blue'],
 like:['https://www.hajjibaba.org/rugs/baluch-prayer-rug/','https://collections.vam.ac.uk/item/O65870/',null,null],
 dyes:[dye('#0E0B18','#221E40','#221E40','#4A2C20','#C0503A','#B8402E','#2F5578','#4A2C20','#8A3A2A','#E6E0D0'),
  dye('#0F080A','#331C20','#3A2126','#4A6CA6','#6C94C4','#A8443A','#8A5A3A','#5E3A28','#B8646A','#E6E0D0'),
  dye('#120A08','#4A2C20','#4A2C20','#221E40','#C45A3C','#B8402E','#3A6288','#221E40','#8A3A2A','#E6E0D0'),
  dye('#0A0E1A','#1B2B49','#1F3456','#3A2028','#D8C9A6','#B8402E','#3E6E96','#3A2028','#8A3A2A','#E6E0D0')],
 draw:function*(g,w,h,p,o){const v=o.v,wh=whole(w,h,o),ph=w<300,bu=1.3,I=p.i,k=p.k,Q=[k,I,p.a,p.b,p.c,p.d,p.g,p.s,p.t2];
  // many narrow borders: a chequer, a honeycomb of small lozenges, broken stepped figures
  const chq=(a,b)=>[knots(9,7,bu,[k,a,b,I],g=>{for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)if((((i+4)/3|0)+((j+3)/3|0))%2==0)bx(g,i,j,0,0,((i+4)/3|0)==1?a:b)})],
   honey=(bg,a,b)=>[knots(13,11,bu,[bg,a,b],g=>{pg(g,Dm(4.8),a);pg(g,Dm(2.9),bg);pg(g,Dm(1.5),b);for(const s of[-1,1])for(const t of[-1,1])pg(g,Dm(2,2,s*6.5,t*5.5),b)})],
   step=cs=>cs.map(c=>knots(19,13,bu,[k,c,I],g=>{ln(g,c,1.6,[[-8,4],[-4,4],[-4,0],[0,0],[0,-4],[4,-4],[4,0],[8,0]]);pg(g,Dm(2,2,-6,-3),I);pg(g,Dm(2,2,5,4),c)})),
   horns=(a,b)=>[knots(15,11,bu,[k,a,b],g=>{ln(g,a,1.2,[[-6,5],[-6,0],[-2,0],[-2,3]],[[6,5],[6,0],[2,0],[2,3]]);ln(g,b,1.2,[[0,-5],[0,-2]],[[-4,-2],[4,-2]],[[-4,-5],[-4,-2]],[[4,-5],[4,-2]])})];
  let F=v==1?[{W:3,bg:k},{W:7*bu,bg:p.b,c:[knots(9,7,bu,[k,I,p.b],g=>{pg(g,Dm(2.6),k);bx(g,0,0,0,0,I)})],st:9*bu},{W:15*bu,bg:'#1C1012',c:horns('#4A2C24','#33201E'),st:15*bu},{W:5*bu,bg:p.b,c:[knots(7,5,bu,[k,I],g=>{bx(g,-1,0,1,0,k);bx(g,2,0,0,0,I)})],st:7*bu},{W:1.5,bg:k}]
   :[{W:3,bg:k},{W:9*bu,bg:v==3?p.d:p.b,c:chq(p.c,v==3?p.b:p.d),st:9*bu},{W:13*bu,bg:v==2?p.d:v==3?'#2A1720':p.g,c:honey(v==2?p.d:v==3?'#2A1720':p.g,p.a,p.b),st:13*bu},{W:13*bu,bg:k,c:step([p.b,p.c,p.t2]),st:19*bu},{W:1.6,bg:I},{W:1.2,bg:k}];if(!wh)F=v==1?[F[0],F[1],F[4]]:[F[0],F[2],F[4],F[5]];
  g.fillStyle=p.g;g.fillRect(0,0,w,h);const R=yield*frame(g,w,h,o,F),P=wh?R[2]/3:ph?w:min(238,R[3]*.98),B=bays(w,h,o,R,P),u0=1.36,W=2*round(P/u0/2)+1,H=2*round(R[3]/u0/2)+1,ux=P/W,uy=R[3]/H;yield;
  const E=round(H*(v==1?.12:.085)),top=-H/2,yb=H/2-E,HH=H-E,Y=t=>top+HH*t,a=W/2-8,nk=v==1?a*.44:round(W*.095);
  const N=v==1?[[a,yb],[a,Y(.66)],[nk,Y(.36)],[nk,Y(.2)],[0,Y(.07)]]:v==2?[[a,yb],[a,Y(.42)],[a*.55,Y(.31)],[nk+5,Y(.31)],[nk+5,Y(.35)],[nk,Y(.35)],[nk,Y(.16)],[nk+4,Y(.16)],[0,Y(.05)]]:[[a,yb],[a,Y(.47)],[a*.62,Y(.33)],[a*.5,Y(.38)],[nk,Y(.38)],[nk,Y(.17)],[0,Y(.05)]];
  const O=[...N,...N.slice(0,-1).reverse().map(([x,y])=>[-x,y])];
  const T0=knots(W,H,1,[...Q,T(p.g,.05),'#5A3626'],g=>{const sp=[p.b,'#5A3626',p.d,p.b][v],path=O=>{g.beginPath();O.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
   bx(g,0,0,W/2,H/2,sp);
   // what fills the corners
   const inN=(x,y)=>{path(O);return g.isPointInPath((x+W/2)*5,(y+H/2)*5)},clr=(x,y,r)=>{for(const[i,j]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])if(inN(x+i*r,y+j*r))return 0;return 1};
   const PX=round(W*.31),PY=round(Y(.15)),pan=v>1;// panels with hands beside the neck
   for(let j=0;j<40;j++)for(let i=-20;i<=20;i++){const sx=v==1?12:7,sy=v==1?7:5,x=(i+(j%2?.5:0))*sx,y=top+5+j*sy;if(y>yb-4||abs(x)>a-3||!clr(x,y,v==1?6.4:4.4))continue;if(pan&&abs(abs(x)-PX)<14&&abs(y-PY)<13)continue;v==1?bits(g,SIDELEAF.split(' ').map(l=>x<0?[...l].reverse().join(''):l).join(' '),x,y,{A:(j%3)?p.d:p.a}):(bits(g,`.A. ABA .A.`,round(x),y,{A:v==2?p.a:p.c,B:I}))}
   if(pan)for(const s of[-1,1]){bx(g,s*PX,PY,11,10,k);bx(g,s*PX,PY,10,9,I);bx(g,s*PX,PY,9,8,k);bx(g,s*PX,PY,8,7,v==2?p.b:p.d);bits(g,s>0?HAND:HAND.split(' ').map(l=>[...l].reverse().join('')).join(' '),s*PX-s*0,PY+0,{A:v==2?p.d:p.b,B:I})}
   // the niche and the line round it
   path(O);g.lineWidth=7;g.lineJoin='miter';g.strokeStyle=k;g.stroke();if(v==1){for(const z of[5.4,1.6]){g.save();g.setLineDash([1.6,1.6]);path(O);g.lineWidth=z;g.strokeStyle=I;g.stroke();g.restore();path(O);g.lineWidth=z-2.2;if(z>3){g.strokeStyle=k;g.stroke()}}}else{path(O);g.lineWidth=3.4;g.strokeStyle=I;g.stroke();g.save();g.setLineDash([2,2]);path(O);g.lineWidth=6.2;g.stroke();g.restore();path(O);g.lineWidth=1.2;g.strokeStyle=k;g.stroke()}
   path(O);g.fillStyle=p.g;g.fill();
   // rows of small shrubs, only whole ones
   const sx=v==1?19:13,sy=v==1?13:8,y1=yb-(v==1?20:10);for(let j=0;j<60;j++){const y=round(y1-j*sy);if(y<top+8)break;for(let i=-12;i<=12;i++){const x=(i+(j%2?.5:0))*sx;let ok=1;for(const[c,d]of[[0,-7],[6.4,0],[-6.4,0],[4,5],[-4,5],[3,-4],[-3,-4]])if(!inN(x+c,y+d)){ok=0;break}if(!ok)continue;const n=(((i-(j>>1))%4)+4)%4,C=v==0?(n%2?p.a:p.t2):v==1?p.b:v==2?(n==1?p.c:n==3?'#D8C9A6':p.a):(n%2?p.a:p.b);bits(g,v==1?POT:BUSH,x,y,{A:C,B:v==0?(n%2?p.t2:p.a):v==1?p.d:v==2?(n==1?I:p.d):(n%2?p.b:I),S:v==3?p.c:p.c})}}
   if(v==1){for(let i=-9;i<=9;i++){const x=i*9;if(abs(x)>a-6)continue;pg(g,[[x-4.5,yb-2],[x,yb-10],[x+4.5,yb-2]],p.c);bx(g,x,yb-4,0,0,I)}}
   // between two niches a narrow band of lozenges
   for(const s of[-1,1]){const X=s*(W/2-3);bx(g,X,0,4,H/2,k);for(let y=top+4;y<yb;y+=8){pg(g,Dm(2.6,3.4,s*(W/2-1),y),(round((y-top)/8)%2)?p.b:v==1?p.a:p.c)}bx(g,s*(W/2-6),0,0,H/2,v==1?p.b:I)}
   // the brocaded panel at the lower end
   const ym=yb+E/2;bx(g,0,ym,W/2,E/2,k);bx(g,0,yb,W/2,0,I);if(v==1){for(let x=-W;x<=W;x+=12)for(const s of[-1,1])ln(g,s>0?I:'#9A8E80',1,[[x*1,ym+s*4],[x+4,ym+s*4],[x+4,ym-s*1],[x+9,ym-s*1],[x+9,ym+s*2],[x+7,ym+s*2]]);for(let x=-W;x<W;x+=4){bx(g,x,yb+2,1,0,p.b);bx(g,x,H/2-2,1,0,p.b)}}else{const n=round(W/12),s=W/n;for(let i=-n;i<=n;i++){const x=i*s;pg(g,[[x-s*.5,yb+2],[x-s*.05,yb+2],[x+s*.45,H/2-1],[x,H/2-1]].map(([X,y])=>[i*s+(X-x)*1,y]),i%2?p.c:p.b);pg(g,Dm(1.2,1.2,x+s*.45,yb+4),I)}}});yield;
  inside(g,R,g=>{for(const[x]of B)T0.lay(g,x,R[1]+R[3]/2,ux*1.002,uy)});
  // the dark old wool is never quite even
  const Z=rng(21+v);for(let y=0;y<h;y+=2.7){g.fillStyle=Z()<.5?'rgba(0,0,0,.07)':'rgba(255,220,180,.035)';if(Z()<.6)g.fillRect(0,y,w,2.7)}yield}};

/* ================================================================ Gabbeh: two of old wool */
const uneven=(g,w,h,u,sd,A=.09)=>{const R=rng(sd);let d=0,to=0;for(let y=0;y<h;y+=u){if(R()<.16)to=(R()*2-1)*A;d+=(to-d)*.3;for(let x=-R()*80;x<w;){const l=40+R()*200,z=d+(R()-.5)*A*.5;g.fillStyle=z>0?`rgba(255,226,180,${z.toFixed(3)})`:`rgba(14,4,8,${(-z*1.3).toFixed(3)})`;g.fillRect(x,y,l,u);x+=l}}};
const gab=[function*(g,w,h,p,o){const u=2.7,W=2*round(w/u/2)+1,H=2*round(h/u/2)+1,wh=whole(w,h,o),R=rng(5),j=()=>(R()-.5)*2.4,X0=beside(w,h,o)/u-W/2,C={cr:p.a,br:p.s,pk:'#B98A6C',bg:'#24403F',bk:'#2B2220',ye:p.b,g:p.g,d:'#8E2A1C'};
  const bT=wh?11:8,Hf=H/2-bT-1,n=wh?4:5,DW=wh?(W-2*bT-2)/4:78;
  const pic=knots(W,H,1,Object.values(C),g=>{bx(g,0,0,W/2,H/2,C.g);
   const xs=[];let x=wh?-W/2+bT+1:X0-DW/2-DW*4;const ww=wh?[1.05,.96,1.03,.96]:[1,.95,1.06,.97];for(let i=0;x<W/2+DW&&i<14;i++){const l=DW*ww[i%4]*(wh?1:1);xs.push([x+l/2,l/2,i]);x+=l;if(wh&&i==3)break}
   // half lozenges in black in the open triangles, with a few signs
   for(const[c,l,i]of xs)for(const s of[-1,1]){if(wh&&i==3)continue;const X=c+l,Y=s*Hf;pg(g,[[X-l*.42+j(),Y+s],[X+j(),Y*.56+j()],[X+l*.42+j(),Y+s]],C.bk);pg(g,[[X-l*.24,Y+s],[X,Y*.74],[X+l*.24,Y+s]],[C.pk,C.bg][i%2]);for(const t of[-1,1]){const a=X+t*l*.5,b=Y*.66;if(i%2)ln(g,C.cr,1,[[a-2,b],[a+2,b]],[[a,b-2],[a,b+2]]);else{bx(g,a-2,b,0,1,C.cr);bx(g,a,b,0,1,C.ye);bx(g,a+2,b,0,1,C.cr)}}}
   for(const[c,l,i]of xs){const D=(s,f,q=1.4)=>pg(g,[[c+j()*.5*q,-Hf*s],[c+l*s,j()*q],[c+j()*.5*q,Hf*s],[c-l*s,j()*q]],f),k=wh?i:((i%4)+4)%4;
    D(1.01,C.bk);D(.95,C.cr);D(.9,[C.pk,C.g,C.bg,C.bk][k]);
    if(k==1){g.save();g.beginPath();[[c,-Hf*.88],[c+l*.88,0],[c,Hf*.88],[c-l*.88,0]].forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.clip();for(let a=-60;a<60;a+=6)for(let b=-60;b<60;b+=6)if(((a+b)/6)%2==0){pg(g,Dm(3.3,3.3,round(c)+a,b),C.cr);bx(g,round(c)+a,b,0,0,C.bk)}g.restore();D(.42,C.bk);D(.36,C.ye);D(.2,C.g)}
    if(k==0){D(.6,C.br);D(.54,C.g);D(.44,C.cr);D(.38,C.bk);D(.2,C.pk);for(const s of[-1,1]){bx(g,round(c+s*l*.72),0,1,1,C.br);bx(g,round(c),round(s*Hf*.74),1,1,C.br)}}
    if(k==2){D(.58,C.cr);D(.53,C.bk);D(.46,C.ye);D(.34,C.bg);for(const s of[-1,1]){ln(g,C.cr,1,[[c-3,s*8],[c+3,s*8]],[[c,s*8-3],[c,s*8+3]]);pg(g,Dm(3,3,c+s*l*.72,0),C.ye);pg(g,Dm(3,3,c,s*Hf*.74),C.ye)}}
    if(k==3){for(const[s,f]of[[.76,C.g],[.68,C.bk],[.52,C.pk],[.45,C.bk],[.28,C.cr],[.2,C.g]])D(s,f)}}
   // the edge: a zigzag of triangles in cream and brown
   const edge=(L,fn)=>{const m=round(L/9),s=L/m;for(let i=0;i<m;i++)fn(i*s-L/2,s)};for(const s of[-1,1]){bx(g,0,s*(H/2-bT/2),W/2,bT/2,C.br);edge(W,(x,l)=>pg(g,[[x,s*(H/2-1.6)],[x+l,s*(H/2-1.6)],[x+l/2+j()*.3,s*(H/2-bT+1)]],C.cr))}if(wh)for(const s of[-1,1]){bx(g,s*(W/2-bT/2),0,bT/2,H/2-bT,C.br);edge(H-2*bT,(y,l)=>pg(g,[[s*(W/2-1.6),y],[s*(W/2-1.6),y+l],[s*(W/2-bT+1),y+l/2]],C.cr))}
   for(const s of[-1,1]){bx(g,0,s*(H/2),W/2,1,C.bk);bx(g,0,s*(H/2-bT),W/2-(wh?bT:0),.4,C.bk);if(wh){bx(g,s*W/2,0,1,H/2,C.bk);bx(g,s*(W/2-bT),0,.4,H/2-bT,C.bk)}}});yield;pic.lay(g,w/2,h/2,w/W,h/H);uneven(g,w,h,h/H,9,.11);yield},
 0,function*(g,w,h,p,o){const u=2.7,W=2*round(w/u/2)+1,H=2*round(h/u/2)+1,wh=whole(w,h,o),ph=w<300,R=rng(8),X0=beside(w,h,o)/u-W/2,C={g:p.g,r:p.b,r2:T(p.b,-.06),gn:p.s,ye:p.c,iv:p.a,lb:p.t2,k:p.k},b=wh?9:7;
  const Hf=H/2-b-2,HL=wh?W/2-b-5:ph?W*.44:76,HH=Hf*.86;
  const pic=knots(W,H,1,[...Object.values(C),T(p.g,.035),T(p.s,-.06)],g=>{bx(g,0,0,W/2,H/2,C.g);const j=q=>(R()-.5)*q;
   for(const c of wh||ph?[X0]:[X0-HL*2.16,X0,X0+HL*2.16]){const Z=(s,t,f,e=0)=>{const a=HL*s,d=HH*t;pg(g,[[c-a,-d*.16],[c-a*.93,-d*.34],[c-a*.62+e,-d],[c+a*.6,-d+1],[c+a*.94,-d*.3],[c+a,-d*.1],[c+a*.99,d*.2],[c+a*.62,d],[c-a*.6-e,d*.98],[c-a*.95,d*.28]],f)};
     Z(1,1,C.k,1);Z(.985,.965,C.iv,1);Z(.965,.93,C.k,1);Z(.95,.9,C.r,1);Z(.8,.7,C.r2,-1);Z(.775,.66,C.r,-1);
     const A=HL*.46,B=HH*.52,q=(s,f)=>pg(g,[[c-A*s,1],[c-A*.1*s,-B*s],[c-3*s,-B*s-5*s],[c+3*s,-B*s-5*s],[c+A*.12*s,-B*s],[c+A*s,-1],[c+A*.1*s,B*s],[c+3*s,B*s+5*s],[c-3*s,B*s+5*s],[c-A*.12*s,B*s]],f);
     q(1.06,C.k);q(1.0,C.ye);q(.94,C.k);q(.89,C.gn);q(.6,T(p.s,-.06));q(.55,C.gn);q(.26,C.k);q(.2,C.iv)}
   // small blocks, one after another in no order
   const col=[C.r,C.ye,C.iv,C.lb,C.gn,C.r,C.iv];let last=-1;const next=()=>{let n;do n=floor(R()*7);while(col[n]==col[last]);last=n;return col[n]};
   const run=(L,fn)=>{for(let x=-L/2;x<L/2;){let l=4+floor(R()*4);if(L/2-x-l<4)l=L/2-x;fn(x,l,next());x+=l+0}};
   for(const s of[-1,1]){bx(g,0,s*(H/2-b/2),W/2,b/2,C.k);run(W-2,(x,l,f)=>{g.fillStyle=f;const y=s*(H/2-b/2-.5);g.fillRect(x,y-(b-4)/2,l-1,b-4)})}
   if(wh)for(const s of[-1,1]){bx(g,s*(W/2-b/2),0,b/2,H/2-b,C.k);run(H-2*b,(y,l,f)=>{g.fillStyle=f;const x=s*(W/2-b/2-.5);g.fillRect(x-(b-4)/2,y,b-4,l-1)})}});yield;pic.lay(g,w/2,h/2,w/W,h/H);uneven(g,w,h,h/H,14,.12);yield}];
mend('gabbeh-abrash',{type:'gabbeh',tone:['red','green','blue','ivory'],like:['https://rajshomar.birjand.ac.ir/article_1781_f54f5fe97b4881dca328067eeacb9281.pdf',null,'https://rajshomar.birjand.ac.ir/article_1781_f54f5fe97b4881dca328067eeacb9281.pdf',null],
 dyes:[dye('#2B2220','#7A2417','#C2452F','#24403F','#E6DAC1','#D8A33F','#24403F','#5A4131','#B98A6C','#F2E8D2'),0,dye('#141A30','#23315A','#23315A','#141F40','#E6DAC1','#B9342E','#D8A33F','#6B7D4F','#7FA3B8','#F2E8D2')]},gab);

/* ================================================================ city borders */
/* a waving stem with a palmette in every bend; one wave to a cell */
const vineBand=(W,q,bg,o={})=>{const st=W*(o.st||2.5),Q=on(q,bg,o.q||{}),A=W*.2,Y=x=>A*cos(x/st*TAU),P=(a,b)=>Array.from({length:33},(_,i)=>{const x=a+(b-a)*i/32;return[x,Y(x)]}),r=W*.3;
 const one=n=>cell(st*1.4,W*1.02,g=>{const C=(s)=>{wire(g,P(-st/2-.4,st/2+.4),[[W*.075+1.1,Q.k],[W*.075,Q.s]]);for(let i=0;i<10;i++){const x=(i-4.5)*st/10,e=i%2?1:-1,a=atan2(-A*TAU/st*sin(x/st*TAU),1);if(abs(x)<r*.75)continue;leaf(g,x,Y(x),W*.22,a+e*.95,-e*.8,Q,i%3?Q.s:Q.t2)}};C();
   for(const s of[-1,1]){const a=run(s*st*.13,Y(st*.13)*.8,s>0?-.5:PI+.5,W*.36/1.5,s*-.16*20/W,1,1.5);wire(g,a,[[W*.05+1,Q.k],[W*.05,Q.t2]]);const e=a[a.length-1];rosette(g,e[0],e[1],W*.085+.4,6,Q,0,1);rosette(g,s*st*.27,W*.3*(1),W*.07+.4,5,Q,0,2)}
   o.rose?rose(g,0,A*.75,r*.92,0,Q,n?Q.b:Q.a):n?rosette(g,0,A*.8,r*.9,10,Q,0,1):palmette(g,0,A*.55+r*.1,r*1.12,-PI/2,Q,o.v||0);for(const s of[-1,1])rosette(g,s*st/2,-A,W*.13+.5,8,Q,0,o.w??1)});
 return{W,bg,st,c:o.alt?[one(0),one(1)]:[one(0)],odd:1,k:cell(W,W,g=>{for(let i=0;i<4;i++){leaf(g,0,0,W*.42,i*PI/2+PI/4,.3,Q,Q.s);leaf(g,0,0,W*.36,i*PI/2,.3,Q,Q.t2)}rosette(g,0,0,W*.25,10,Q,0,1)})}};
/* small flowers on a thread between two fine lines */
const guardBand=(W,q,bg,ln2,o={})=>{const Q=on(q,bg,o.q||{}),st=W*2.2;return{W,bg,st,odd:1,c:[cell(st*1.2,W,g=>{for(const y of[-1,1]){g.fillStyle=q.k;g.fillRect(-st,y*W*.42-.35,st*2,.7);g.fillStyle=ln2;g.fillRect(-st,y*(W*.42+.8)-.45,st*2,.9)}wire(g,Array.from({length:21},(_,i)=>{const x=(i/20-.5)*st*1.02;return[x,W*.15*sin(x/st*TAU)]}),[[1.5,Q.k],[.7,Q.s]]);rosette(g,0,0,W*.23,6,Q,0,o.v||0);for(const s of[-1,1]){leaf(g,s*st*.17,0,W*.34,s>0?-.35:PI+.35,s*.7,Q,Q.s);leaf(g,s*st*.17,0,W*.3,s>0?.5:PI-.5,-s*.7,Q,Q.t2);dot(g,s*st/2,0,W*.1+.4,Q.k);dot(g,s*st/2,0,W*.1,Q.b)}})]}};
const plainBand=(W,bg)=>({W,bg});
/* long cartouches and roundels in turn */
const cartBand=(W,q,bg,c1,c2,o={})=>{const st=W*3.1,Q=on(q,bg),A=on(q,c1,o.qa||{}),B=on(q,c2,o.qb||{});return{W,bg,st,odd:1,sep:cell(W,W,g=>{const O=scallop(W*.31,8,.12);trace(g,O);g.fillStyle=c2;g.fill();for(let i=0;i<4;i++)leaf(g,0,0,W*.25,i*PI/2+PI/4,.3,B,B.s);rosette(g,0,0,W*.17,8,B,0,1);bands(g,O,[[2.4,q.k],[1.1,q.a]])}),c:[cell(st*1.02,W,g=>{const l=W*1.02,b=W*.36;for(const s of[-1,1])for(const e of[-1,1])leaf(g,s*st*.355,e*W*.36,W*.2,s>0?-e*.4:PI+e*.4,.5,Q,Q.s);
   const O=oblong(l,b);trace(g,O);g.fillStyle=c1;g.fill();g.save();g.clip();longIn(g,l,b*.98,A,0);g.restore();bands(g,O,[[2.6,q.k],[1.2,q.a]])})],k:cell(W,W,g=>{const O=star(W*.4,8,.2);trace(g,O);g.fillStyle=c2;g.fill();rosette(g,0,0,W*.24,8,B,0,1);bands(g,O,[[2.4,q.k],[1.1,q.a]])})}};

/* ================================================================ trees: a trunk and boughs drawn by hand, twigs that grow
   until they have found every flower; wood is as thick as the twigs it carries */
const treeOf=function*(q,t){// t: L [limb curves, x>=0 if sym], ok(x,y) where the crown may go, box [x0,y0,x1,y1], gap, seed, sym, stay [[x,y,r]] kept free, big [every,r]
 const R=rng(t.seed||3),N=[],S=3.6,[x0,y0,x1,y1]=t.box,put=(x,y,p)=>{N.push([x,y,p,0]);return N.length-1},ends=[];
 t.L.forEach((P,li)=>{let par=-1,D=1e9;if(li)N.forEach((n,i)=>{const d=hypot(n[0]-P[0][0],n[1]-P[0][1]);if(d<D){D=d;par=i}});let a=P[0],d=0;if(!li||P.root)par=put(...a,-1);for(let i=1;i<P.length;i++){let b=P[i],l=hypot(b[0]-a[0],b[1]-a[1]);while(l>=S){a=[a[0]+(b[0]-a[0])*S/l,a[1]+(b[1]-a[1])*S/l];par=put(a[0],a[1],par);N[par][4]=1;l=hypot(b[0]-a[0],b[1]-a[1])}}N[par][3]+=li?6:3;ends.push(par)});
 // buds: large ones far apart, small ones in between
 const F=[],free=(x,y,r)=>t.ok(x,y,r)&&!(t.stay||[]).some(s=>hypot(s[0]-x,s[1]-y)<s[2]+r)&&(!t.sym||x>r+1.5)&&F.every(f=>hypot(f[0]-x,f[1]-y)>(f[2]+r)*1.05+t.gap*(f[3]&&r>6?2.4:.42)),A=(x1-x0)*(y1-y0);
 for(let i=0;i<A/40;i++){const x=x0+R()*(x1-x0),y=y0+R()*(y1-y0),r=t.big*(.85+.3*R());if(N.some(n=>hypot(n[0]-x,n[1]-y)<r+7))continue;if(free(x,y,r))F.push([x,y,r,1])}
 for(let i=0;i<A/9;i++){const x=x0+R()*(x1-x0),y=y0+R()*(y1-y0),r=t.small*(.75+.5*R());if(!free(x,y,r)||N.some(n=>(n[0]-x)**2+(n[1]-y)**2<(r+5)**2))continue;F.push([x,y,r,0])}yield;
 const near=F.map(()=>[0,1e9]);let from=0,live=F.map(()=>1);for(let it=0;it<170;it++){for(let n=from;n<N.length;n++){const a=N[n][0],b=N[n][1];for(let i=0;i<F.length;i++)if(live[i]){const d=(F[i][0]-a)**2+(F[i][1]-b)**2;if(d<near[i][1])near[i]=[n,d]}}from=N.length;const pull=new Map();for(let i=0;i<F.length;i++)if(live[i]){const[n,d]=near[i];if(d<(S+1.4)**2){live[i]=0;F[i][4]=n;continue}const e=pull.get(n)||[0,0],l=sqrt(d);e[0]+=(F[i][0]-N[n][0])/l;e[1]+=(F[i][1]-N[n][1])/l;pull.set(n,e)}
  if(!pull.size)break;let ad=0;for(const[n,e]of pull){const l=hypot(...e)||1,m=N[N[n][2]]||[N[n][0],N[n][1]+1],pl=hypot(N[n][0]-m[0],N[n][1]-m[1])||1,k=.55;let X=e[0]/l+(N[n][0]-m[0])/pl*k,Y=e[1]/l+(N[n][1]-m[1])/pl*k-.12;const L=hypot(X,Y)||1,tw=.55*sin(n*.61+it*.33),ct=cos(tw),sn=sin(tw),X9=(X*ct-Y*sn)/L,Y9=(Y*ct+X*sn)/L;X=N[n][0]+X9*S;Y=N[n][1]+Y9*S;if(N[n][5]&&hypot(N[n][5][0]-X,N[n][5][1]-Y)<1)continue;N[n][5]=[X,Y];put(X,Y,n);ad++}if(!ad)break;if(it%14==13)yield}
 for(const f of F)if(f[4]!=null)N[f[4]][3]+=f[3]?2:1;for(let n=N.length-1;n>0;n--)if(N[n][2]>=0)N[N[n][2]][3]+=N[n][3];
 // soften the bends of the twigs
 for(let k=0;k<3;k++){const kid=new Map();N.forEach((n,i)=>{if(n[2]>=0)kid.set(n[2],i)});N.forEach((n,i)=>{const c=kid.get(i);if(n[4]||c==null||n[2]<0)return;const a=N[n[2]],b=N[c];n[0]=n[0]*.4+(a[0]+b[0])*.3;n[1]=n[1]*.4+(a[1]+b[1])*.3})}
 return{N,F:F.filter(f=>f[4]!=null),ends}};
const treeDraw=function*(g,q,tr,t,dress){const{N,F}=tr,bark=t.bark,wd=n=>min(t.max||15,.55+(t.k||.5)*N[n][3]**.56)*(n<9?1+.09*(9-n):1),by=new Map();g.lineCap='round';g.lineJoin='round';
 for(let n=1;n<N.length;n++){if(N[n][2]<0||!N[n][3])continue;const z=round(wd(n)*4)/4;by.has(z)?by.get(z).push(n):by.set(z,[n])}
 const pass=(dw,f,c,s=0,mn=0)=>{g.strokeStyle=c;for(const[z,l]of by){if(z<mn)continue;g.lineWidth=max(.35,z*f+dw);g.beginPath();for(const n of l){const m=N[N[n][2]];g.moveTo(m[0]+s*z,m[1]);g.lineTo(N[n][0]+s*z,N[n][1])}g.stroke()}};pass(1.5,1,q.k);yield;pass(0,1,T(bark,-.07));pass(0,.62,bark,-.13,1.4);pass(0,.2,T(bark,.12),-.2,2.4);yield;
 // the bark: short strokes across the thick wood
 g.strokeStyle=T(bark,-.17);g.lineWidth=.6;g.beginPath();for(let n=4;n<N.length;n+=2){const z=wd(n);if(z<5||N[n][2]<0)continue;const m=N[N[n][2]],a=atan2(N[n][1]-m[1],N[n][0]-m[0])+PI/2,e=n%4?1:-1;g.moveTo(N[n][0]+cos(a)*z*.42*e,N[n][1]+sin(a)*z*.42*e);g.lineTo(N[n][0]+cos(a)*z*.02*e+cos(a+PI/2)*1.6,N[n][1]+sin(a)*z*.02*e+sin(a+PI/2)*1.6)}g.stroke();
 const R=rng(17);let i=0,sd=1;for(let n=6;n<N.length;n++){if(N[n][2]<0||N[n][3]>14||!N[n][3]||n%(t.lf||2))continue;const m=N[N[n][2]],a=atan2(N[n][1]-m[1],N[n][0]-m[0]),l=(t.leaf||7)*(.8+R()*.45);sd=-sd;leaf(g,N[n][0],N[n][1],l,a+sd*.85,-sd*.7,q,[q.s,q.t2,q.s,t.lc||q.t2][n%4]);if(++i%150==149)yield}yield;
 for(const f of F){const n=N[f[4]],m=N[n[2]]||n,a=atan2(f[1]-m[1],f[0]-m[0]);dress(g,f[0],f[1],f[2],a,f[3],floor(R()*60),f);if(++i%150==149)yield}yield};
/* a tree with two equal halves: one half is drawn and turned over */
const twin=function*(g,W,H,q,t,dress){const tr=yield*treeOf(q,{...t,sym:1}),c=cnv(ceil((W/2+8)*K),ceil(H*K)),b=ctx(c);b.scale(K,K);b.translate(6,H-(t.foot||0));yield*treeDraw(b,q,tr,t,dress);t.more&&t.more(b,tr);for(const s of[1,-1]){g.save();g.scale(s,1);g.beginPath();g.rect(-.25,-H,W/2+9,H+(t.foot||0)+2);g.clip();g.drawImage(c,-6,-H+(t.foot||0),c.width/K,c.height/K);g.restore()}yield};
/* the head of a beast at the end of a twig, as in the tale of the talking tree */
const beastHead=(g,x,y,s,a,q,c,k)=>at(g,x,y,cos(a)<0?a+PI:a,cos(a)<0?-1:1,1,g=>{const t=tone(c);if(k%3==0)for(const e of[0,.12])wire(g,bez([s*.2,-s*.3],[s*(.0-e),-s*.8],[-s*(.4+e),-s*.8],[-s*(.35+e),-s*.4],10),[[s*.1+1,q.k],[s*.1,q.a]]);if(k%3==1)for(let i=0;i<7;i++)at(g,s*.15,-s*.1,PI*.45+i*.36,1,1,g=>shaded(g,petal,s*.62,s*.13,0,T(c,-.1),q.k,.6));at(g,s*.05,-s*.28,-2.3,1,1,g=>shaded(g,petal,s*.42,s*.12,0,c,q.k,.7));blob(g,k%3==2?[[-.1,.2],[-.05,-.25],[.25,-.42],[.5,-.3],[.55,-.12],[.4,.1],[.15,.25]]:[[-.15,.2],[-.05,-.25],[.25,-.42],[.55,-.25],[.95,-.02],[.9,.16],[.5,.16],[.2,.26]],s);ink(g,t.l,q.k,1);if(k%3==2){g.beginPath();g.moveTo(s*.5,-s*.28);g.lineTo(s*.85,-s*.12);g.lineTo(s*.48,-s*.06);ink(g,q.c,q.k,.6)}dot(g,s*.33,-s*.18,s*.07+.2,q.k);if(k%3!=2)wire(g,[[s*.9,s*.04],[s*.6,s*.02]],[[.5,q.k]])});
/* plants along the foot of the field, alike on both sides of the middle */
const meadow=(g,W,q,H,o={})=>{const n=round(W/2/(H*.95)),s=W/2/n;for(let i=0;i<n;i++)for(const e of[-1,1]){const x=e*(i+.5)*s;if(abs(x)<(o.from||0)||(o.skip&&o.skip(abs(x))))continue;const k=(i+(o.ph||0))%3;k==1?tuft(g,x-s*.42,x+s*.42,0,q,5):spray(g,x,0,H*(k?.86:1),q,k?q.b:q.c,k?q.c:q.b,k?1:0)}};
/* a mound of overlapping scales */
const mound=(g,W,H,q,cs)=>{const O=[];for(let i=0;i<=30;i++){const u=i/30*2-1;O.push([W/2*u,-H*cos(u*PI/2)**.7])}O.push([W/2,4],[-W/2,4]);trace(g,O);ink(g,cs[0],q.k,1.8);g.save();g.clip();const r=H*.42;for(let j=0;j<6;j++)for(let i=-ceil(W/r/2)-1;i<=ceil(W/r/2)+1;i++){const x=(i+(j%2?.5:0))*r*1.5,y=-H+r*.9+j*r*.62,f=cs[(((abs(i+(j%2&&i<0?1:0))+j)%cs.length)+cs.length)%cs.length];for(const[z,c]of[[1,q.k],[.92,T(f,.07)],[.78,f],[.5,T(f,-.06)],[.4,T(f,.05)]]){g.beginPath();g.ellipse(x,y+r*.4,r*.8*z,r*.75*z,0,PI,TAU);g.fillStyle=c;g.fill()}}g.restore()};
/* the pool: rings of water in a lobed kerb, ducks on it */
const pool=(g,W,H,q)=>{const O=polar(1,t=>.93+.07*abs(cos(t*7))**.6).map(([x,y])=>[x*W/2,y*H/2]),w='#5F93AE';trace(g,O);ink(g,w,q.k,2);g.save();g.clip();for(let j=-8;j<=8;j++){const P=[];for(let x=-W/2;x<=W/2;x+=2)P.push([x,j*H*.075+sin(x*.55+j*1.7)*.9]);wire(g,P,[[.8,j%2?T(w,.13):T(w,-.1)]])}g.restore();bands(g,O,[[5.4,q.k],[4,q.a],[1.4,q.b]])};

/* the scene of a carpet: one tile per tree, laid beside the origin and turned over again and again */
const scene=function*(g,w,h,o,R,TW,fn){const c=cell(TW+2,R[3],()=>{}),C=cnv(ceil(TW*K),ceil(R[3]*K)),b=ctx(C);b.scale(K,K);b.translate(TW/2,R[3]);yield*fn(b,TW,R[3]);const X=whole(w,h,o)?R[0]+R[2]/2:beside(w,h,o);inside(g,R,g=>{for(let i=-6;i<=6;i++){const x=X+i*TW;if(x+TW/2<R[0]||x-TW/2>R[0]+R[2]+1)continue;g.save();g.translate(x,R[1]);g.scale(i%2?-1:1,1);g.drawImage(C,-TW/2,0,C.width/K,C.height/K);g.restore()}});yield};
const crown=(W,H,m=5)=>(x,y,r)=>abs(x)+r<W/2-m&&y-r>-H+m;

designs['tree-of-life']={fa:'درخت زندگی',en:'Tree of life',from:'Khorasan',type:'derakhti',tone:['green','ivory','brown','navy'],
 like:['https://collections.vam.ac.uk/item/O117367/','https://collections.vam.ac.uk/item/O117370/','https://collections.vam.ac.uk/item/O152497/',null],
 dyes:[{...dye('#26180F','#6B2A22','#B9C3A0','#23314F','#F1E6C8','#A23C38','#D8AE4A','#46663F','#6E8A54','#FBF5E2')},
  {...dye('#2E1D2C','#5A3A58','#E9DEC7','#6A4A66','#F7EFDC','#7C4F76','#6F9BB4','#5E7B54','#86A06C','#FFFAEC')},
  {...dye('#24140C','#5C3322','#BFA077','#5C402F','#F0E4C8','#A23C38','#5F8CA6','#4C6B44','#74854C','#FAF2DC')},
  {...dye('#0A1020','#1B2844','#23314F','#5C402F','#F0E2C2','#C2524A','#94B2C2','#6F9A66','#4C7F6E','#FAF2DC')}],
 draw:function*(g,w,h,p,o){const v=o.v,wh=whole(w,h,o),ph=w<300,M=wh?40:22,e=wh?1:.72;
  const F=v==0?[plainBand(2,p.k),guardBand(11*e,p,p.b,p.a,{q:{a:p.c,b:p.a,c:p.a,s:p.a,t2:p.c}}),cartBand(M,{...p,s:p.a,t2:p.c},p.b,p.d,'#E4D7B2',{qa:{a:p.a,b:'#D0605A',c:p.c,s:'#9DB38A',t2:p.c},qb:{a:p.b,b:p.d,c:p.c,s:p.s}}),guardBand(12*e,p,p.a,p.b,{q:{a:p.b,b:p.d,c:p.c}}),plainBand(1.6,p.k)]
   :v==1?[plainBand(2,p.k),guardBand(10*e,p,p.d,p.a,{q:{a:p.a,b:'#C9A2C0',c:p.c,s:'#A3B88C',t2:'#A3B88C'}}),vineBand(M,p,'#F1E8D2',{q:{a:p.b,b:p.c,c:'#C9A2C0'},v:0,st:2.1}),guardBand(10*e,p,p.d,p.a,{q:{a:p.a,b:'#C9A2C0',c:p.c,s:'#A3B88C',t2:'#A3B88C'},v:1}),plainBand(1.4,p.k)]
   :v==2?[plainBand(3,'#3E5F7E'),guardBand(10*e,p,p.a,p.b,{q:{a:p.b,b:p.c,c:p.b}}),vineBand(M,p,'#7E2C2A',{q:{a:p.a,b:'#D8A860',c:p.c,s:'#A9B07A',t2:'#8FA06A'},v:0}),guardBand(10*e,p,p.a,p.b,{q:{a:p.b,b:p.c,c:p.b}}),plainBand(1.6,p.k)]
   :[plainBand(2,p.k),guardBand(10*e,p,p.a,p.b,{q:{a:p.b,b:'#3E5F8E',c:p.b,s:'#4C6B44',t2:'#74854C'}}),vineBand(M,p,'#8E2F30',{q:{a:p.a,b:'#D9A85A',c:p.c,s:'#A9B98A',t2:'#7E9A72'},v:0}),guardBand(10*e,p,p.a,p.b,{q:{a:p.b,b:'#3E5F8E',c:p.b,s:'#4C6B44',t2:'#74854C'}}),plainBand(1.6,p.k)];
  flood(g,w,h,p,3,.55);const R=yield*frame(g,w,h,o,F);
  if(v==1){// a niche with two trees, one above the other, two vases at the foot
   const P=ph?w:min(R[3]*1.12,260),B=bays(w,h,o,R,P),PW=wh?R[2]/3:P;const H=R[3],C=cnv(ceil((PW+1)*K),ceil(H*K)),b=ctx(C);b.scale(K,K);b.translate(PW/2,H);const S=on(p,'#94B2C2',{a:p.a,b:p.d,c:'#C9A2C0',s:'#5E7B54',t2:'#4E7486'});
   b.fillStyle=S.g;b.fillRect(-PW/2,-H,PW,H);under(b,-PW/2,-H,PW,H,S,5,.8);const a=PW/2-5,ys=-H*.66,yt=-H+9;const q1=[];for(let i=0;i<=48;i++){const u=i/48,x=a*(1-u)**.9*(1),y=ys+(yt-ys)*sin(u*PI/2)**.85;q1.push([x+2.6*abs(sin(u*PI*6))-1,y])}q1[48][0]=0;const O=[[a,9],...q1,...q1.slice(0,-1).reverse().map(([x,y])=>[-x,y]),[-a,9]];
   // three pointed ogees in every corner, filled with arabesques
   for(const s of[-1,1])for(const[x,y,l,r]of[[.84,.915,.19,-2.2],[.53,.965,.085,-2.75],[.95,.785,.1,-1.75]])at(b,s*x*a,-H*y,0,s,1,b=>at(b,0,0,r+PI/2,1,1,b=>{const L=min(PW,H*.55)*l,O2=tip(contour(L*.42,L*.55,3,.3,1.4),0,L*.1,L*.15);trace(b,O2);b.fillStyle=p.d;b.fill();for(const e of[-1,1]){horn(b,run(0,L*.3,-PI/2+e*.9,L*.42,-e*.1*20/L),L*.05,p.a,p,.7);leaf(b,0,L*.1,L*.3,-PI/2+e*.5,e*.6,S,'#A3B88C')}rosette(b,0,-L*.12,L*.12,8,{...S,b:'#C9A2C0'},0,1);bands(b,O2,[[2.6,p.k],[1.2,p.a]])}));yield;
   trace(b,O);b.save();b.fillStyle=p.g;b.fill();b.clip();under(b,-PW/2,-H,PW,H,p,3,.5);b.restore();
   for(const s of[1,-1])for(let i=2;i<46;i+=3)leaf(b,s*q1[i][0],q1[i][1],9,s>0?-PI*.75-(i/46)*.5:-PI*.25+(i/46)*.5,s*.5,p,i%2?p.d:p.b);b.lineJoin='round';bands(b,O,[[5,p.k],[3.6,p.d],[1.6,p.a]]);yield;
   const dress=(g,x,y,r,A,big,n)=>big?(n%2?palmette(g,x,y,r,A,p,n%3):rosette(g,x,y,r,8,p,0,[1,2,0][n%3])):rosette(g,x,y,r,n%2?6:5,p,0,[1,2,1,3,2][n%5]);
   const inN=(x,y,r)=>{if(abs(x)+r>a-8)return 0;let yy=ys;for(let i=1;i<49;i++)if(q1[i][0]<=abs(x)+r){yy=q1[i][1];break}return y-r>yy+17};
   const mk=function*(y0,H1,W1,sd){b.save();b.translate(0,y0);const L=[[[0,0],[0,-H1*.62]],bez([0,-H1*.26],[W1*.14,-H1*.36],[W1*.28,-H1*.3],[W1*.42,-H1*.5],24),bez([0,-H1*.44],[W1*.1,-H1*.6],[W1*.2,-H1*.58],[W1*.27,-H1*.82],24)],bs=PW*.115,k=bez([0,-H1*.26],[W1*.14,-H1*.36],[W1*.28,-H1*.3],[W1*.42,-H1*.5],24)[13];
     yield*twin(b,W1+8,H1+10,p,{L,box:[0,-H1,W1/2,-H1*.2],ok:(x,y,r)=>x+r<W1/2&&y-r>-H1&&y<-H1*.22-(x<W1*.12?H1*.1:0)&&inN(x,y0+y,r),gap:9,big:6.6,small:2.9,seed:sd,stay:[[k[0],k[1]-bs*.24,bs*.56]],bark:'#8A6248',k:.42,max:9,leaf:6.4,foot:4},dress);for(const s of[-1,1])bird(b,s*k[0],k[1]-bs*.3,bs,-s,p,p.c,p.d,0);b.restore();yield};
   const hU=H*.45,y2=-H*.475;yield*mk(y2,hU*1.02,PW*.8,5);mound(b,PW*.2,H*.035,p,['#86A06C','#5E7B54','#94B2C2']);b.save();b.translate(0,y2+2);mound(b,PW*.26,H*.03,p,['#86A06C','#5E7B54','#94B2C2']);for(const s of[-1,1]){spray(b,s*PW*.17,2,H*.09,p,p.b,p.c,0);tuft(b,s*PW*.08-6,s*PW*.08+6,0,p,3)}b.restore();yield*mk(-6,H*.42,PW*.52,8);
   b.save();b.translate(0,-3);mound(b,PW*.3,H*.045,p,['#5E7B54','#86A06C','#94B2C2']);for(const s of[-1,1]){const V=min(H*.15,PW*.2),vx=s*PW*.315;for(const m of[-1,0,1]){const e=[vx+m*PW*.07,-V-H*(m?.1:.15)];wire(b,bez([vx,-V],[vx,-V-H*.05],[e[0],e[1]+H*.06],e,14),[[2.2,p.k],[1.2,'#5B86A2']]);leaf(b,vx+m*3,-V-H*.05,9,-PI/2+m*.9,m*.6,p,p.s);tulip(b,e[0],e[1],m?8:10,-PI/2+m*.4,p,m?p.c:p.b,p.a)}for(const m of[-1,1])leaf(b,vx,-V,13,-PI/2+m*1.25,m*.8,p,p.t2);vessel(b,vx,0,V,0,p,'#5B86A2',p.a,p.b);tuft(b,s*PW*.2-7,s*PW*.2+7,0,p,3)}b.restore();yield;
   inside(g,R,g=>{for(const[x]of B)g.drawImage(C,x-PW/2,R[1],C.width/K,C.height/K)});yield;return}
  const TW=wh?R[2]:ph?w:R[3]*1.75;
  yield*scene(g,w,h,o,R,TW,function*(b,W,H){const z=min(1,H/330)*.25+.75;
   if(v==0){// one tree out of a great palmette; red buds and beasts' heads below, red flowers above
    const L1=bez([0,-H*.2],[W*.1,-H*.36],[W*.22,-H*.16],[W*.42,-H*.36],40),L2=bez([0,-H*.33],[W*.08,-H*.56],[W*.2,-H*.46],[W*.33,-H*.78],40),L3=bez([0,-H*.5],[W*.04,-H*.66],[W*.1,-H*.68],[W*.13,-H*.9],30),L4=bez([0,-H*.13],[W*.08,-H*.2],[W*.2,-H*.02],[W*.36,-H*.14],30),cs=['#C9AD7D','#C4655C','#D8AE4A','#8FB0BE'];
    yield*twin(b,W,H,p,{L:[[[0,-H*.05],[0,-H*.7]],L1,L2,L3,L4],box:[0,-H,W/2,-H*.05],ok:(x,y,r)=>x+r<W/2-4&&y-r>-H+5&&y+r<-4&&hypot(x,y+H*.06)>H*.2+r,gap:11.5,big:8.6*z,small:3.4*z,seed:4,bark:'#8B5E3A',k:.5,max:13,leaf:8*z,foot:0},(g,x,y,r,A,big,n)=>{const low=y>-H*.5;if(big){low?beastHead(g,x-cos(A)*4,y-sin(A)*4,r*1.55,A,p,cs[n%4],n%3):n%3?rosette(g,x,y,r*1.1,8,p,0,1):palmette(g,x,y,r*1.15,A,p,1)}else if(low)n%5==4?beastHead(g,x-cos(A)*2,y-sin(A)*2,r*2.1,A,p,cs[n%4],n%3):at(g,x,y,A,1,1,g=>{for(const s of[-1,1])at(g,-r*.6,0,s*.45,1,1,g=>shaded(g,ogee,r*1.9,r*.5,0,T(p.b,.06),p.k,.7));shaded(g,ogee,r*2.2,r*.55,-r*.6,p.b,p.k,.7)});else rosette(g,x,y,r*1.15,n%2?6:5,p,0,[1,1,2,1,0][n%5])});
    const r=H*.115;for(const s of[-1,1])for(const[x,y,k]of[[.95,-.15,.34],[1.5,-.05,.3],[1.0,-.95,.3],[1.45,-.55,.26]]){rosette(b,s*r*x*1.05,-r*.5+r*y*.8,r*k,8,{...p,a:p.d,b:p.a},0,0);leaf(b,s*r*x*.6,-r*.4+r*y*.6,r*.5,s>0?-.4:PI+.4,s*.6,p,p.s)}great(b,0,-r*.75,r*1.05,-PI/2,{...p,s:'#46663F',t2:'#6E8A54'},[p.c,p.b,'#46663F',p.a],0);rosette(b,0,-r*2.15,r*.22,8,{...p,a:p.i,b:p.c},0,0);
    const n=round(W/2/34);for(let i=2;i<n;i++)for(const s of[-1,1])tuft(b,s*i*W/2/n-13,s*i*W/2/n+13,-1,p,4);yield}
   if(v==2){// one great leaning tree, birds in it, the game running below
    const t0=bez([W*.0,-2],[-W*.03,-H*.22],[W*.035,-H*.34],[-W*.005,-H*.6],50),X=(a,b2,c,d)=>bez(a,b2,c,d,40),L=[t0,X([W*.004,-H*.3],[W*.1,-H*.5],[W*.24,-H*.3],[W*.43,-H*.55]),X([-W*.004,-H*.25],[-W*.12,-H*.42],[-W*.25,-H*.26],[-W*.43,-H*.47]),X([W*.01,-H*.42],[W*.1,-H*.66],[W*.2,-H*.62],[W*.3,-H*.88]),X([W*.004,-H*.46],[-W*.08,-H*.68],[-W*.2,-H*.6],[-W*.33,-H*.84]),X([0,-H*.6],[-W*.02,-H*.74],[-W*.08,-H*.78],[-W*.09,-H*.93])],bs=min(H,W*.72)*.13,
     sp=[[L[1],22,1],[L[2],20,-1],[L[3],26,-1],[L[4],24,1],[L[1],36,-1],[L[2],34,1]],P=sp.map(([l,i,d])=>[l[i][0],l[i][1],d]),fly=[[W*.075,-H*.8,1],[W*.18,-H*.2-8,-1]];
    const t={L,box:[-W/2,-H,W/2,-H*.24],ok:(x,y,r)=>abs(x)+r<W/2-4&&y-r>-H+5&&y+r<-H*.27+(abs(x)<W*.1?-H*.12:0),gap:11.5,big:8.4*z,small:3.3*z,seed:9,bark:'#6B4630',k:.46,max:15,leaf:8.4*z,lc:'#8A7A3A',stay:P.map(([x,y])=>[x,y-bs*.25,bs*.52]).concat([[fly[0][0],fly[0][1],bs*.55]])},tr=yield*treeOf(p,t);yield*treeDraw(b,p,tr,t,(g,x,y,r,A,big,n)=>big?(n%3==0?palmette(g,x,y,r*1.1,A,p,n%2):n%3==1?pink(g,x,y,r*1.05,A,p,p.b,p.a):rosette(g,x,y,r,8,p,0,[0,1,2][n%3])):rosette(g,x,y,r,n%2?6:5,p,0,[1,0,2,1,3][n%5]));
    P.forEach(([x,y,d],i)=>bird(b,x,y-bs*.31,bs,d,p,[p.c,p.b,'#D8B45C'][i%3],[p.a,p.d,p.b][i%3],i%2));bird(b,fly[0][0],fly[0][1],bs*.95,1,p,p.a,p.c,2);yield;
    // game in full run, all one way, between small bushes
    const s=min(H,W*.72)*.125,bk=[['#8C5A34',1],['#E3CDA0',2],['#A23C38',2],['#6E4A30',0],['#D8B45C',2]];const xs=[-.41,-.27,-.14,.13,.27,.41];xs.forEach((x,i)=>{const[c,k]=bk[i%5];beast(b,x*W,-H*.05-(i%2?H*.105:0)-s*.2,s*(i%2?.82:1),1,p,c,k,1)});for(const x of[-.47,-.34,-.205,-.075,.07,.2,.34,.47])spray(b,x*W,-1,H*.085,p,p.b,p.c,0);const n=round(W/26);for(let i=0;i<n;i++)tuft(b,-W/2+i*W/n,-W/2+(i+1)*W/n,-1,p,3);yield}
   if(v==3){// night blue: a blossoming tree by a pool, deer lying down to drink
    const L1=bez([0,-H*.28],[W*.1,-H*.46],[W*.24,-H*.26],[W*.44,-H*.5],40),L2=bez([0,-H*.42],[W*.07,-H*.62],[W*.2,-H*.54],[W*.31,-H*.86],40),L3=bez([0,-H*.55],[W*.03,-H*.7],[W*.09,-H*.72],[W*.12,-H*.92],30),U=min(H,W*.72),bs=U*.14,k1=L1[19],k2=L2[25],s=U*.158;
    yield*twin(b,W,H,p,{L:[[[0,-H*.05],[0,-H*.72]],L1,L2,L3],box:[0,-H,W/2,-H*.26],ok:(x,y,r)=>x+r<W/2-4&&y-r>-H+5&&y+r<-H*(x<W*.12?.42:.29),gap:11.5,big:9*z,small:3.6*z,seed:12,stay:[[k1[0],k1[1]-bs*.25,bs*.54],[k2[0],k2[1]-bs*.25,bs*.54]],bark:'#A87A4E',k:.5,max:14,leaf:8*z,foot:0},(g,x,y,r,A,big,n)=>big?(n%3==0?palmette(g,x,y,r*1.1,A,p,0):n%3==1?rosette(g,x,y,r,10,p,0,0):rose(g,x,y,r*.95,0,p,p.b)):rosette(g,x,y,r,n%2?6:5,p,0,[0,1,0,2,0][n%5]));
    for(const e of[-1,1]){bird(b,e*k1[0],k1[1]-bs*.31,bs,-e,p,p.c,p.b,0);bird(b,e*k2[0],k2[1]-bs*.31,bs*.9,e,p,'#D9A85A',p.b,1)}mound(b,W*.24,H*.1,p,['#4C7F6E','#6F9A66','#3E5F8E']);b.save();b.translate(0,-H*.045);pool(b,W*.2,H*.075,p);b.restore();
    for(const e of[-1,1]){beast(b,e*W*.17,-1-s*.4,s,-e,p,'#C98E56',1,0);beast(b,e*W*.31,-1-s*.32,s*.8,-e,p,'#E6CFA0',2,0);spray(b,e*W*.24,-1,H*.17,p,p.b,p.c,0);spray(b,e*W*.385,-1,H*.19,p,p.a,p.b,1);spray(b,e*W*.455,-1,H*.13,p,p.b,p.c,0);for(let x=.1;x<.48;x+=.065)tuft(b,e*x*W-8,e*x*W+8,-1,p,3)}yield}})}};

/* ================================================================ Mehrabi */
/* one bay is drawn once, foot at 0 and the head at -H, and laid in every bay */
const bayOf=function*(g,w,h,o,R,P,fn,m=0,mw=0){const R1=whole(w,h,o)?[R[0]+mw,R[1],R[2]-2*mw,R[3]]:R,B=bays(w,h,o,R1,P),PW=whole(w,h,o)?R1[2]/3:P,C=cnv(ceil((PW+.6+2*m)*K),ceil(R[3]*K)),b=ctx(C);b.scale(K,K);b.translate(PW/2+m,R[3]);yield*fn(b,PW,R[3]);inside(g,R,g=>{for(const[x]of B)g.drawImage(C,x-PW/2-m,R[1],C.width/K,C.height/K)});yield};
/* lobed arch: right half from the shoulder to the point */
const lobes=(a,ys,yt,n,d,pw=.85)=>{const q=[];for(let i=0;i<=60;i++){const u=i/60,x=a*(1-u)**pw,y=ys+(yt-ys)*sin(u*PI/2)**.9,k=d*(abs(sin(u*PI*n))**.7-.3)*(1-u*.4);q.push([max(0,x+k*(1-u*.6)),y-k*u*.7])}q[60]=[0,yt-d*.5];return q};
const closeArch=(q,yb)=>[[q[0][0],yb],...q,...q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),[-q[0][0],yb]];
/* a slender column with turned base and leafy capital */
const pillar=(g,x,y0,y1,W,q,c,c2)=>{const t=tone(c);g.save();g.translate(x,0);g.fillStyle=q.k;g.fillRect(-W/2-.9,y0,W+1.8,y1-y0);g.fillStyle=t.d;g.fillRect(-W/2,y0,W,y1-y0);g.fillStyle=t.l;g.fillRect(-W*.32,y0,W*.42,y1-y0);const n=round((y1-y0)/(W*1.7)),s=(y1-y0)/n;for(let i=0;i<n;i++){const y=y0+(i+.5)*s;g.beginPath();g.moveTo(-W/2,y+W*.4);g.lineTo(W/2,y-W*.4);g.lineTo(W/2,y+W*.05);g.lineTo(-W/2,y+W*.85);ink(g,c2,q.k,.7);dot(g,0,y-W*.62,W*.13+.2,c2)}
 let y=y1;for(const[z,l,f]of[[3.6,.9,c2],[2.7,.7,c],[3.1,.6,q.a],[1.9,1,c]]){const H=l*W*.8;g.fillStyle=q.k;g.fillRect(-W*z/2-.8,y-H-.4,W*z+1.6,H+.8);g.fillStyle=f;g.fillRect(-W*z/2,y-H+.4,W*z,H-.8);for(let i=-2;i<=2;i++)dot(g,i*W*z/5.5,y-H/2,W*.13,f==c2?q.a:c2);y-=H}
 g.restore()};
const lampOf=(g,y0,H,q,c1,c2,c3)=>{// hangs from 0,y0; H high in all
 const V=H*.42,y=y0+H*.8;for(const s of[-1,1])wire(g,[[0,y0],[s*V*.44,y-V*.8]],[[2.2,q.k],[1.1,q.a]]);wire(g,[[0,y0],[0,y-V]],[[2.2,q.k],[1.1,q.a]]);for(let i=1;i<5;i++)dot(g,0,y0+(y-V-y0)*i/5,1.7,q.a);palmette(g,0,y+V*.24,V*.42,PI/2,q,0);for(const s of[-1,1])leaf(g,0,y+2,V*.6,PI/2+s*1.05,s*.7,q,q.s);vessel(g,0,y,V,0,q,c1,c2,c3);for(const s of[-1,0,1])at(g,s*V*.12,y-V,-PI/2+s*.4,1,1,g=>shaded(g,ogee,V*(s?.3:.42),V*.07,0,s?c3:c2,q.k,.8));rosette(g,0,y0,V*.13+1,8,q,0,0)};
const BOTEH=[[0,13],[-6,12],[-9,7],[-8.5,1],[-5,-5],[-1,-10],[3,-13],[8,-12.5],[10,-9],[8.5,-6],[6,-7.4],[4,-7],[4,-4],[7,0],[8.6,5],[6,11]];
const EWER=`...AAA.... ....A..... ...AAA..A. AA..A..AA. A.A.A.AA.. A..AAAAA.. A.AAAAA... .AAABAA... ..ABIBA... ..AABAA... ...AAA.... ...A.A.... ..AAAAA...`,JAR=`...A... ..AAA.. ...B... .BBBBB. ..AAA.. .AAAAA. AABIBAA AAIBIAA AABIBAA .AAAAA. ..AAA.. .BBBBB.`,BOOK=`AAAAAAA AIIIIIA AIBIBIA AIIBIIA AIBIBIA AIIIIIA AAAAAAA .S...S. SSSSSSS`,TWIG=`...A... ..ABA.. .A.A.A. ABA.ABA .A.S.A. ..SSS.. ...S...`;
designs['mihrab']={fa:'محرابی',en:'Mehrabi niches',from:'Tabriz',type:'mehrabi',tone:['red','ivory','navy','purple'],
 like:['https://collections.vam.ac.uk/item/O117368/','https://collections.vam.ac.uk/item/O68174/','https://collections.vam.ac.uk/item/O117632/','https://collections.vam.ac.uk/item/O65870/'],
 dyes:[dye('#1C1016','#5E2A20','#9A4B3C','#22304D','#EBD9B4','#C0603F','#5F83A6','#7E8C58','#A8A06A','#F6EBD2'),
  dye('#1C1420','#22304D','#E9DFCA','#22304D','#C98F3C','#A8383A','#4E76A0','#4F7350','#7F9A66','#FBF5E4'),
  dye('#10131C','#1C2842','#22304D','#5A3A28','#E9DFCA','#9C3A32','#C98A80','#3C6A50','#CDA24A','#F4EBD6'),
  dye('#160D16','#43293A','#43293A','#22304D','#5E84B4','#A4525A','#4A3327','#4F3528','#6E4460','#E9DFCA')],
 draw:function*(g,w,h,p,o){const v=o.v,wh=whole(w,h,o),ph=w<300,bu=1.3,Q=[p.k,p.a,p.b,p.c,p.d,p.g,p.s,p.t2,p.i];g.fillStyle=p.g;g.fillRect(0,0,w,h);
  if(v==0){// slender columns, lamps in calm red bays, a band of dark blue tracery above
   const M=wh?36:18,buff=on(p,'#D2BB95',{a:p.b,b:p.d,c:'#8E3A30',s:'#6E7A4A',t2:'#8A8A56'}),R=yield*frame(g,w,h,o,[plainBand(3,'#7E3428'),guardBand(wh?11:8,p,p.d,p.a,{q:{a:'#C8503C',b:p.c,c:p.a,s:p.c}}),...(wh?[guardBand(9,buff,'#D2BB95',p.k,{q:{a:p.b,b:p.d}})]:[]),vineBand(M,p,'#8E3A2E',{q:{a:'#5F83A6',b:p.a,c:'#D2BB95',s:'#7FA0B8',t2:'#A8B07A'},v:0}),guardBand(wh?9:7,buff,'#D2BB95',p.k,{q:{a:p.b,b:p.d}}),plainBand(1.4,p.k)]);
   abr(g,...R,p.g,5,.02);if(wh){g.fillStyle=p.d;g.fillRect(R[0],R[1],R[2],R[3]*.4)}yield*bayOf(g,w,h,o,R,ph?w:min(210,R[3]*1.02),function*(b,W,H){const S=on(p,p.d,{a:p.a,b:'#C8503C',c:p.c,s:'#8FA07A',t2:'#5F83A6'}),cw=min(9,W*.05),a=W/2-cw*.5,ys=-H*.6,yt=-H*.83,q=lobes(a,ys,yt,5,5,.62),A=closeArch(q,8);
     b.save();trace(b,A);b.clip();abr(b,-W/2,-H,W,H,p.g,5,.02);b.restore();b.save();b.beginPath();b.rect(-W/2,-H,W,H);A.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));b.closePath();b.clip('evenodd');b.fillStyle=S.g;b.fillRect(-W/2,-H,W,H);under(b,-W/2,-H,W,H,S,4,.8);b.restore();
     const f=field(W/2,H*.42,k=>{k.fillStyle='#000';k.fillRect(0,0,W/2-3,H*.42);k.globalCompositeOperation='destination-out';k.translate(0,H);trace(k,A);k.fill();bands(k,A,[[15,'#000']]);k.beginPath();k.arc(W/2,-H,W*.17,0,TAU);k.arc(W/2,ys-W*.05,W*.12,0,TAU);k.fill();k.beginPath();k.arc(0,-H,W*.15,0,TAU);k.fill();k.fillRect(0,-H,W,3)},S,{seed:6,scale:.55,big:.8,sym:0});yield;for(const s of[1,-1])at(b,0,-H,0,s,1,b=>f.forEach(e=>e(b)));yield;
     // half palmettes close the top; leafy forms where a column passes into the arch
     b.lineJoin='round';bands(b,A,[[10,p.k],[8.4,'#D2BB95'],[4.6,p.k],[3.4,'#B4553F'],[1,p.k]]);beads(b,A,5,.7,p.k,3.2);
     great(b,0,-H-2,W*.13,PI/2,S,[p.a,'#C8503C',p.d,p.c],0);for(const s of[-1,1])great(b,s*W/2,-H-2,W*.13,PI/2,S,[p.a,p.c,'#8E3A30',p.a],0);
     // feet of the columns stand among flowers
     for(const s of[-1,1]){spray(b,s*W*.33,-2,H*.21,p,p.a,p.d,0);spray(b,s*W*.17,-2,H*.13,p,p.d,p.a,1)}spray(b,0,-2,H*(H>300?.25:.165),p,p.d,p.a,0);
     for(const s of[-1,1]){pillar(b,s*W/2,ys-2,0,cw,p,'#D2BB95','#8E3A30');for(const e of[-1,1]){leaf(b,s*W/2,ys+2,W*.12,-PI/2+e*1.15,e*.9,S,'#D2BB95');leaf(b,s*W/2,ys+6,W*.1,PI/2-e*1.2,-e*.8,S,'#B8A070')}palmette(b,s*W/2,ys-W*.03,W*.075,-PI/2,S,1)}
     lampOf(b,yt+5,min(H*.52,W*.92),{...p,s:'#A8A06A'},p.d,'#D2BB95','#C8503C');yield},18,17);return}
  if(v==1){// a cream niche planted in rows, framed by a dark blue band; green border
   const M=wh?36:20,gr=on(p,'#5B7A57',{a:'#D9807A',b:p.i,c:'#E0B85C',s:'#2F4A34',t2:'#A9B98A'}),lb=on(p,'#B99B6E',{a:'#A8383A',b:p.d,c:p.i,s:'#5A4A30',t2:'#5A4A30'}),R=yield*frame(g,w,h,o,[plainBand(2,p.k),guardBand(wh?12:8,lb,'#B99B6E',p.d,{q:lb}),vineBand(M,gr,'#5B7A57',{q:gr,alt:1}),guardBand(wh?9:7,lb,'#B99B6E',p.d,{q:lb}),plainBand(1.4,p.k)]);
   flood(g,w,h,p,3,.4);const R2=yield*frame(g,w,h,o,[plainBand(2,p.k),guardBand(wh?12:8,lb,'#B99B6E',p.d,{q:lb}),vineBand(M,gr,'#5B7A57',{q:gr,alt:1}),guardBand(wh?9:7,lb,'#B99B6E',p.d,{q:lb}),plainBand(1.4,p.k)]);
   yield*bayOf(g,w,h,o,R2,ph?w:min(220,R[3]*1.08),function*(b,W,H){const bw=min(17,W*.085),N=on(p,p.d,{a:'#D9A54A',b:'#C0504A',c:p.i,s:'#7F9A66',t2:'#5B8A6A'}),a=W/2-bw/2-1,ys=-H*.68,yt=-H*.955,q=[...bez([a,ys],[a-1,ys-H*.1],[a*.74,ys-H*.1],[a*.5,ys-H*.15],26),...bez([a*.5,ys-H*.15],[a*.26,ys-H*.19],[a*.1,ys-H*.21],[0,yt+bw*.5],26).slice(1)],A=closeArch(q,-bw*.5);
     // spandrels: three dark red rosettes on green stems in each corner
     for(const s of[-1,1])at(b,0,0,0,s,1,b=>{const pts=[[.84,-.93,.066],[.5,-.945,.05],[.93,-.815,.046]].map(([x,y,r])=>[x*a,y*H,r*W]);wire(b,bez([a*.99,-H*.76],[a*.98,-H*.9],[a*.8,-H*.97],[a*.34,-H*.965],30),[[2,p.k],[1,p.s]]);for(const[x,y,r]of pts){for(let i=0;i<6;i++)leaf(b,x,y,r*1.55,i*TAU/6+.4,i%2?.6:-.6,p,i%2?p.s:p.t2);rosette(b,x,y,r,10,{...p,a:'#8B2F31',b:p.a,c:p.b},0,0)}for(const[x,y,k]of[[.68,-.965,0],[.67,-.895,1],[.97,-.88,2],[.97,-.955,1],[.33,-.968,2]])rosette(b,x*a,y*H,W*.018+.6,6,p,0,[0,2,1][k])});
     // the band with its own meander
     b.lineJoin='miter';b.lineCap='butt';bands(b,A,[[bw+3.4,p.k],[bw+1.8,'#D9A54A'],[bw+.4,p.k],[bw-.8,p.d]]);{const m=max(1,round(girth(A)/(bw*2.1)/2))*2,st=girth(A)/m,V=[];along(A,1.5,(x,y,t,i,n)=>{const z=sin(i/n*m*PI)*bw*.2;V.push([x-sin(t)*z,y+cos(t)*z])});bands(b,V,[[2,p.k],[1,'#7F9A66']]);along(A,st,(x,y,t,i)=>{for(const e of[-1,1])for(const z of[-1,1])leaf(b,x+cos(t)*z*3,y+sin(t)*z*3,bw*.5,t+(z>0?0:PI)+e*.75,e*.7,N,e>0?N.s:N.t2);rosette(b,x,y,bw*.27,8,N,0,i%2)})}yield;
     // planting: three bands of paired rosettes in turn with two of flowers with long stamens
     const y0=-bw-4,yT=ys-H*.085,rows=H/W>1.35?5:3,s=(y0-yT)/rows,I=a-bw*.5,r=min(s*.27,I*.15);wire(b,[[0,y0+3],[0,yT-s*.35]],[[3,p.k],[1.8,p.s]]);
     for(let j=0;j<rows;j++){const y=y0-(j+.62)*s,k=j%2;for(const e of[-1,1]){const x=e*I*(k?.4:.5);wire(b,bez([0,y+s*.42],[x*.5,y+s*.5],[x,y+s*.4],[x,y],18),[[2.4,p.k],[1.3,p.s]]);wire(b,bez([x*.6,y+s*.44],[e*I*.7,y+s*.55],[e*I*.86,y+s*.25],[e*I*(k?.82:.87),y-s*.02],18),[[2,p.k],[1,p.s]]);for(const m of[-1,1]){leaf(b,x,y+r*.9,r*1.25,PI/2+m*1.1,m*.7,p,m*e>0?p.c:p.t2);leaf(b,e*I*.8,y+s*.33,r*.9,-PI/2+m*.9,m*.6,p,m>0?p.c:p.s)}
        if(k){for(let i=-2;i<=2;i++){const A2=-PI/2+i*.33,l=r*1.75;wire(b,[[x,y],[x+cos(A2)*l,y+sin(A2)*l]],[[1.5,p.k],[.7,p.a]]);dot(b,x+cos(A2)*l,y+sin(A2)*l,1.5,p.k);dot(b,x+cos(A2)*l,y+sin(A2)*l,1,p.a)}pink(b,x,y+r*.3,r*1.15,-PI/2,p,p.b,'#D9807A')}else rosette(b,x,y,r*1.08,10,{...p,a:p.b,b:p.a,c:'#D9807A'},0,0);
        rosette(b,e*I*(k?.82:.87),y-s*.05,r*.52,8,{...p,a:k?p.a:p.d,b:p.b},0,0)}
       for(const m of[-1,1])leaf(b,0,y+s*.36,r*1.1,-PI/2+m*.85,m*.7,p,m>0?p.s:p.t2);rosette(b,0,y+(k?0:-s*.02),r*.62,8,{...p,a:k?p.d:p.a,b:p.b},0,0)}
     palmette(b,0,yT-s*.36,r*1.05,-PI/2,{...p,a:p.b,b:p.a},0);yield});return}
  if(v==2){// a holy house seen from both its ends, drawn as on a plan
   const F=wh?[{W:3,bg:p.k},{W:11*bu,bg:p.b,c:[knots(15,11,bu,Q,g=>bits(g,TWIG,0,0,{A:p.a,B:p.t2,S:p.s})),knots(15,11,bu,Q,g=>{pg(g,Oc(4,4),p.k);pg(g,Oc(3,3),p.c);bx(g,0,0,1,0,p.a);bx(g,0,0,0,1,p.a)})],st:15*bu},{W:23*bu,bg:p.d,c:[p.s,p.b].map(c=>knots(31,23,bu,Q,g=>{ln(g,p.k,3.6,[[-16,7],[-9,7],[9,-7],[16,-7]]);ln(g,p.a,1.4,[[-16,7],[-9,7],[9,-7],[16,-7]]);pg(g,Oc(7.4,7.4),p.k);pg(g,Oc(6.2,6.2),c);pg(g,Dm(4.4),p.a);pg(g,Dm(2.4),c==p.b?p.s:p.b);for(const s of[-1,1]){pg(g,Dm(2.6,2.6,s*11,s*4),p.c);bx(g,-s*0+s*12,-s*0+s*-2,1,0,p.t2)}})),st:31*bu,k:octBand(bu,{k:p.k,iv:p.a},[[p.b,p.s,p.a]],p.d,25)[0]},{W:11*bu,bg:p.b,c:[knots(15,11,bu,Q,g=>bits(g,TWIG,0,0,{A:p.a,B:p.t2,S:p.s}))],st:15*bu},{W:2,bg:p.k}]:[{W:2,bg:p.k},{W:11*bu,bg:p.b,c:[knots(15,11,bu,Q,g=>bits(g,TWIG,0,0,{A:p.a,B:p.t2,S:p.s})),knots(15,11,bu,Q,g=>{pg(g,Oc(4,4),p.k);pg(g,Oc(3,3),p.c);bx(g,0,0,1,0,p.a)})],st:15*bu},{W:2,bg:p.k}];
   const R=yield*frame(g,w,h,o,F),u=wh?2.1:1.42,X0=wh?w/2:beside(w,h,o),ly=wh?R[2]/2:ph?R[3]/2:260,sh=ph?R[2]/2:R[3]/2,HX=round(ly/u),HY=round(sh/u),B=HY-7;yield;
   // a quarter: x runs from the bar to the point of the niches, y from the axis to the long side
   const L=HX-10,n1=B*.36,wall=round(L*.62),OUT=[[0,0],[L,0],[L-n1*.8,n1*.8],[L-n1*.8,n1],[wall,n1],[wall,n1+5],[wall+B*.2,n1+5+B*.24],[wall,B],[0,B]];
   const GL='#79AE88',qd=knots(2*HX+1,2*HY+1,1,[...Q,GL],g=>{g.save();const mir=fn=>{for(const x of[1,-1])for(const y of[1,-1]){g.save();g.scale(x,y);fn(g,x,y);g.restore()}};bx(g,0,0,HX,HY,p.g);
     // dark green triangles beyond the niches, little signs in the blue
     mir((g,sx,sy)=>{pg(g,[[wall+B*.46,B+3],[HX-3,B+3],[HX-3,n1*.95+4]],p.k);pg(g,[[wall+B*.46+5,B+1.6],[HX-4.4,B+1.6],[HX-4.4,n1*.95+10]],p.s);const c=[HX-10,B-7];pg(g,Oc(5,5,.45,...c),p.k);pg(g,Oc(3.9,3.9,.45,...c),p.c);pg(g,Dm(2.4,2.4,...c),p.a);bits(g,TWIG,wall+B*.22,B*.92,{A:p.t2,B:p.b,S:p.s})});
     for(const[d,f]of[[4.6,p.k],[3.6,p.s],[2,p.a],[.8,p.k]]){mir(g=>{g.beginPath();OUT.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.lineJoin='miter';g.miterLimit=3;g.lineWidth=d*2;g.strokeStyle=f;g.save();g.beginPath();g.rect(0,0,HX+2,HY+2);g.clip();g.beginPath();OUT.slice(1).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.restore()})}
     mir(g=>{pg(g,[[-1,-1],...OUT.slice(1,-1).map(([x,y])=>[x,y]),[-1,B]],p.b)});
     mir((g,sx,sy)=>{const I=e=>[[wall+1-e,-1],[L-10+e*1.2,-1],[L-10-n1*.5+e*.7,n1*.55+e],[wall+1-e,n1*.55+e]];pg(g,I(4),p.k);pg(g,I(3),p.t2);pg(g,I(1),p.k);pg(g,I(0),p.g);for(const[x,y]of[[wall+9,n1*.32],[L-n1*.5-15,n1*.32]]){pg(g,Dm(3.4,3.4,x,y),p.b);pg(g,Dm(1.6,1.6,x,y),p.a)}});
     // the brown bar with sprigs, rosettes, saw-toothed leaves
     bx(g,0,0,12,B,p.k);bx(g,0,0,11,B,p.t2);bx(g,0,0,10,B,p.g==p.d?'#5A3A28':p.d);bx(g,0,0,9,B,'#5A3A28');
     const m=round(B/14);for(let j=-m;j<=m;j++){const y=round(j*B/(m+.45));if(j%2)bits(g,TWIG,0,y,{A:j%4==1||j%4==-3?p.a:p.c,B:p.b,S:p.s});else{pg(g,Oc(5.4,5.4,.45,0,y),p.k);pg(g,Oc(4.2,4.2,.45,0,y),j%4?p.s:p.c);pg(g,Dm(2.4,2.4,0,y),p.a)}}
     // books on their brackets, vessels under five-sided arches, ewers in pairs
     const bk=7,by=j=>round((j-3)*B/3.72);for(const s of[-1,1])for(let j=0;j<bk;j++){const x=s*21,y=by(j);bx(g,x,y,5,6,p.k);bits(g,BOOK,x,y,{A:j%2?p.t2:p.a,I:j%2?p.d:p.s,B:p.a,S:'#5A3A28'})}
     const X1=round(wall*.5+7),X2=round(wall*.83);for(const s of[-1,1]){for(const y of[-.62,0,.62]){const Y=round(y*B),H1=11,W1=9;const five=(e,f)=>pg(g,[[s*X1-W1-e,Y+H1+e],[s*X1-W1-e,Y-H1*.3],[s*X1,Y-H1-2-e*1.4],[s*X1+W1+e,Y-H1*.3],[s*X1+W1+e,Y+H1+e]],f);five(2.6,p.k);five(1.6,p.a);five(.4,p.k);five(-.6,p.g);bits(g,JAR,s*X1,Y+3,{A:GL,B:p.t2,I:p.a})}
      for(const y of[-.31,.31]){const Y=round(y*B);bits(g,s>0?EWER:EWER.split(' ').map(l=>[...l].reverse().join('')).join(' '),s*X1,Y,{A:GL,B:p.t2,I:p.a})}
      for(const y of[-.72,-.47,.47,.72]){const Y=round(y*B);bits(g,(y>0)==(s>0)?EWER:EWER.split(' ').map(l=>[...l].reverse().join('')).join(' '),s*X2,Y,{A:GL,B:p.a,I:p.t2})}
      for(const y of[0]){bits(g,JAR,s*(wall+round((L-wall)*.3)),0,{A:p.t2,B:p.a,I:p.b})}
      // small flowers in what is left of the red
      const nx=round(X1-(X1-26)/2+2);for(const y of[-.84,-.47,-.16,.16,.47,.84]){const Y=round(y*B);bits(g,`.A. ABA .A.`,s*(nx-2),Y,{A:p.c,B:p.a});bits(g,`.A. ABA .A.`,s*round((X1+X2)/2+3),Y+3,{A:p.t2,B:p.k})}for(const y of[-.9,-.31,.31,.9])bits(g,`.A. ABA .A.`,s*X1,round(y*1.0*B)+(abs(y)>.8?0:13),{A:p.c,B:p.a});for(const y of[-.2,0,.2,-.95,.95])bits(g,`.A. ABA .A.`,s*X2,round(y*B*.93),{A:p.a,B:p.d})}g.restore()});yield;
   inside(g,R,g=>{const lay=x=>{if(ph){g.save();g.translate(x,R[1]+R[3]/2);g.rotate(PI/2);qd.lay(g,0,0,R[3]/qd.w,R[2]/qd.h);g.restore()}else qd.lay(g,x,R[1]+R[3]/2,2*ly/qd.w*1.002,R[3]/qd.h)};if(wh||ph)lay(ph?w/2:X0);else for(const i of[-2,-1,0,1,2])lay(X0+i*2*ly)});uneven(g,w,h,1.5,31,.045);yield;return}
  // the Baluch niche: rows of small blue shrubs with an arrowhead, each outlined in dark pink, glowing in dark purple
  const zig=[knots(23,15,bu,Q,g=>{ln(g,p.k,3.4,[[-12,5],[-6,5],[0,-5],[6,-5],[12,5]].map(([x,y])=>[x,y]));ln(g,p.i,1,[[-12,5],[-8,5],[-2,-5],[2,-5],[8,5],[12,5]]);pg(g,[[-5,7],[0,-1],[5,7]],p.g);pg(g,[[-2,6],[0,2],[2,6]],p.a);for(const s of[-1,1]){pg(g,[[s*12,-7],[s*7,-7],[s*12,1]],p.g);bx(g,s*11,-6,0,0,p.a)}})],
   hornB=[0,1].map(n=>knots(19,23,bu,Q,g=>{const f=e=>{const c=e>0?p.t2:p.s;for(const[z,k]of[[4.6,p.a],[2.6,c]])ln(g,k,z,[[0,e*12],[0,e*1]],[[-6,e*-3],[-6,e*2],[6,e*2],[6,e*-3]],[[-6,e*-2],[-3,e*-2]],[[6,e*-2],[3,e*-2]])};g.save();g.translate(n?0:0,0);f(n?1:-1);g.restore();bx(g,0,(n?-1:1)*8,1,1,p.b)}));
  const F=wh?[{W:3,bg:p.k},{W:15*bu,bg:p.b,c:zig,st:22*bu},{W:5,bg:p.k,c:[knots(5,3,bu,Q,g=>bx(g,0,0,0,0,p.i))],st:6*bu},{W:23*bu,bg:p.k,c:hornB,st:18*bu,k:knots(23,23,bu,Q,g=>{pg(g,Oc(9,9),p.a);pg(g,Oc(7.6,7.6),p.t2);pg(g,Dm(5.4),p.b);pg(g,Dm(2.4),p.i)})},{W:5,bg:p.k,c:[knots(5,3,bu,Q,g=>bx(g,0,0,0,0,p.i))],st:6*bu},{W:2,bg:p.b}]:[{W:2,bg:p.k},{W:15*bu,bg:p.b,c:zig,st:22*bu},{W:5,bg:p.k,c:[knots(5,3,bu,Q,g=>bx(g,0,0,0,0,p.i))],st:6*bu}];
  const R=yield*frame(g,w,h,o,F);yield*bayOf(g,w,h,o,R,ph?w:min(232,R[3]*1.08),function*(b,PW,PH){const u=1.36,W=2*round(PW/u/2)+1,H=2*round(PH/u/2)+1,Y=t=>-H/2+H*t,yb=H/2-3,a=W/2-10,O=[[a,yb+6],[a,Y(.4)],[a*.62,Y(.27)],[a*.3,Y(.135)],[0,Y(.06)],[-a*.3,Y(.135)],[-a*.62,Y(.27)],[-a,Y(.4)],[-a,yb+6]];
   const t=knots(W,H,1,[...Q,'#2A1A20'],g=>{const path=()=>{g.beginPath();O.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()},inN=(x,y)=>{path();return g.isPointInPath((x+W/2)*5,(y+H/2)*5)};bx(g,0,0,W/2,H/2,p.s);
    // brown corners: a row of little rectangles with dots, then rows of stiff blue leaves
    const n=8,s0=(W-18)/n;for(let i=0;i<n;i++){const x=(i-3.5)*s0,y=Y(0)+8;if(inN(x-s0*.4,y+6)||inN(x+s0*.4,y+6))continue;bx(g,x,y,s0*.36,4,p.b);bx(g,x,y,s0*.36-1,3,p.t2);for(let k=-1;k<=1;k++)bx(g,x+k*3,y,0,0,k?p.i:p.a)}
    for(let j=0;j<16;j++)for(let i=-8;i<=8;i++){const x=(i+(j%2?.5:0))*15,y=Y(0)+21+j*10;if(!x||abs(x)>a-3||y>Y(.42))continue;let k=1;for(const[c,d]of[[9,0],[-9,0],[0,6],[0,-6],[7,5],[-7,5]])if(inN(x+c,y+d)){k=0;break}if(!k)continue;const L=SIDELEAF.split(' ').map(l=>x<0?[...l].reverse().join(''):l).join(' ');for(const[c,d]of[[1,0],[-1,0],[0,1],[0,-1]])bits(g,L,round(x)+c,y+d,{A:p.b});bits(g,L,round(x),y,{A:p.a})}
    // the line of the niche: slanting blocks, white knots where the colour turns
    g.lineJoin='miter';for(const[z,f]of[[11,p.k],[8.4,p.b],[6.4,p.g]]){path();g.lineWidth=z;g.strokeStyle=f;g.stroke()}g.save();for(const[d,f]of[[0,p.a],[7,p.s],[14,p.t2]]){path();g.setLineDash([6,15]);g.lineDashOffset=-d;g.lineWidth=5;g.strokeStyle=f;g.stroke()}path();g.setLineDash([1.4,5.6]);g.lineDashOffset=.8;g.lineWidth=5;g.strokeStyle=p.i;g.stroke();g.restore();
    path();g.save();g.clip();bx(g,0,0,W/2,H/2,p.g);path();for(const[z,f]of[[9,p.k]]){g.lineWidth=z;g.strokeStyle=f;g.stroke()}g.restore();
    // ten rows of shrubs
    const sx=19,sy=18,y1=yb-31;for(let j=0;j<14;j++){const y=round(y1-j*sy);if(y<Y(.06))break;for(let i=-6;i<=6;i++){const x=(i+(j%2?.5:0))*sx;let k=1;for(const[c,d]of[[0,-14],[11,0],[-11,0],[9,8],[-9,8],[6,-9],[-6,-9]])if(!inN(x+c,y+d)){k=0;break}if(!k)continue;const S=[[[x,y+8],[x,y-4]],[[x,y+2],[x-5,y-1],[x-5,y-4]],[[x,y+2],[x+5,y-1],[x+5,y-4]],[[x,y+7],[x-6,y+4]],[[x,y+7],[x+6,y+4]]];ln(g,p.b,3.4,...S);pg(g,[[x,y-11.6],[x+6.4,y-3],[x-6.4,y-3]],p.b);ln(g,p.a,1.2,...S);pg(g,[[x,y-9],[x+4.2,y-4],[x-4.2,y-4]],p.a);bx(g,x,y-5,0,0,p.i)}}
    // seven triangles at the foot, a pair of pink rings about each, meeting in an arrowhead
    const m=7,s1=(2*a-10)/m;for(let i=0;i<m;i++){const x=(i-3)*s1,r=s1*.46;pg(g,[[x-r,yb-1],[x,yb-17],[x+r,yb-1]],p.b);pg(g,[[x-r+2.4,yb-2],[x,yb-13.6],[x+r-2.4,yb-2]],p.s);pg(g,Dm(2.4,2.4,x,yb-6),p.a);pg(g,[[x,yb-21],[x+2.6,yb-16.4],[x-2.6,yb-16.4]],p.a)}
    for(const e of[-1,1]){bx(g,e*(W/2-3),0,4,H/2,p.k);bx(g,e*(W/2-7),0,0,H/2,p.b);const q=round(H/12);for(let j=0;j<q;j++){const y=-H/2+(j+.5)*H/q;pg(g,Dm(4.4,4.6,e*W/2,y),j%2?p.b:p.t2);pg(g,Dm(1.8,1.8,e*W/2,y),j%2?p.a:p.i)}}});yield;
   t.lay(b,0,-PH/2,PW/W*1.003,PH/H);yield});uneven(g,w,h,1.4,8,.05);yield}};

/* ================================================================ Tehran: columns of palmettes on ivory; a tree in a niche */
const tehranV0=function*(g,w,h,p,o){const wh=whole(w,h,o),M=wh?34:18,W1=on(p,'#8E3A40',{a:'#F1E6CE',b:'#D98A7A',c:'#E8D9B0',s:'#2A3560',t2:'#3E5A86'}),N=on(p,'#1E2338',{a:'#C0504A',b:'#E0CDA0',c:'#8FA0B8',s:'#6E7A5A',t2:'#8A8A60'});
 flood(g,w,h,p,3,.35);const R=yield*frame(g,w,h,o,[plainBand(3,p.f),guardBand(wh?9:6,N,'#1E2338',p.a,{q:N}),vineBand(M,W1,'#8E3A40',{q:W1,rose:0,v:0,st:2.3}),guardBand(wh?9:6,p,p.g,p.b,{q:{a:p.b,b:p.c}}),guardBand(wh?16:9,N,'#1E2338','#8E3A40',{q:N}),plainBand(1.4,p.k)]);
 const S=spots(w,h,o,R,wh?66:58,wh?60:R[3]/round(R[3]/52)),a=S.a,b=S.b,r=min(a,b)*.31;const tri=[['#EBD7A8','#8E2238','#2F5E8A','#F6E4C2'],['#C9DCE4','#2F5E8A','#F0E2C2','#B02C46'],['#F2D9A0','#CB5A3C','#5A3424','#F6E4C2']].map(c=>cell(a,b*1.2,g=>great(g,0,r*.28,r*1.02,-PI/2,p,c,0)));yield;
 // the lace between them: a diamond of fine stems, a rosette in every crossing
 const lace=cell(a*1.2,b*1.2,g=>{for(const x of[-1,1])for(const y of[-1,1])at(g,0,0,0,x,y,g=>{const P=bez([a*.5,0],[a*.42,b*.24],[a*.2,b*.2],[0,b*.5],30);wire(g,P,[[2.3,p.k],[1.2,p.s]]);for(let i=4;i<28;i+=4)leaf(g,P[i][0],P[i][1],r*.42,atan2(P[i+1][1]-P[i][1],P[i+1][0]-P[i][0])+(i%8?.9:-.9),i%8?-.7:.7,p,i%8?p.s:p.t2);const E=run(P[15][0],P[15][1],.5,15,.12,1.03,1.5),e=E[E.length-1];wire(g,E,[[1.9,p.k],[.9,p.s]]);rosette(g,e[0],e[1],r*.17+.4,6,p,0,2)})}),kn1=cell(a*.6,b*.6,g=>{for(let i=0;i<4;i++){leaf(g,0,0,r*.72,i*PI/2+PI/4,.2,p,'#22304E');leaf(g,0,0,r*.6,i*PI/2,.2,p,p.s)}rosette(g,0,0,r*.34,8,p,0,0)}),kn2=cell(a*.6,b*.6,g=>{for(let i=0;i<4;i++)leaf(g,0,0,r*.6,i*PI/2+PI/4,.2,p,p.t2);rosette(g,0,0,r*.3,8,{...p,a:p.c,b:p.a},0,0)});yield;
 inside(g,R,g=>{for(const[x,y]of S)lace.lay(g,x,y);for(const[x,y,i,j]of S){if(!wh||x-a/2>R[0]+4)kn1.lay(g,x-a/2,y);if(!wh||y-b/2>R[1]+4)kn2.lay(g,x,y-b/2)}});yield;inside(g,R,g=>{for(const[x,y,i,j]of S)tri[(((i+j)%3)+3)%3].lay(g,x,y)});
 if(wh)for(const x of[1,-1])for(const y of[1,-1])at(g,w/2+x*R[2]/2,h/2+y*R[3]/2,0,-x,-y,g=>{g.fillStyle=p.k;g.fillRect(0,0,13,13);g.fillStyle='#A8283A';g.fillRect(0,0,11.6,11.6);rosette(g,5.6,5.6,4,8,p,0,3)});yield};
const tehranV3=function*(g,w,h,p,o){const wh=whole(w,h,o),ph=w<300,M=wh?34:18,OL=on(p,'#6E6A35',{a:p.i,b:'#C0444A',c:'#8FB4C8',s:'#C2B878',t2:'#A8A860'}),C=on(p,'#9A1F33',{a:'#F0C4B8',b:'#8FB0CC',c:'#E8A498',s:'#E0A090',t2:'#D88A84'}),N=on(p,'#1F2C50',{a:'#E0C080',b:'#C0444A',c:p.i,s:'#8FA07A',t2:'#8FA07A'});g.fillStyle=p.g;g.fillRect(0,0,w,h);
 const R=yield*frame(g,w,h,o,[plainBand(2,p.k),guardBand(wh?9:6,C,'#9A1F33',N.g,{q:C}),guardBand(wh?8:0.01,N,'#1F2C50',p.i,{q:N}),vineBand(M,OL,'#6E6A35',{q:OL,alt:1,st:2}),guardBand(wh?8:6,N,'#1F2C50',p.i,{q:N}),guardBand(wh?9:0.01,C,'#9A1F33',N.g,{q:C}),plainBand(1.4,p.k)].filter(b=>b.W>.1));
 yield*bayOf(g,w,h,o,R,ph?w:min(250,R[3]*1.2),function*(b,W,H){flood0(b,W,H,p);const a=W/2-4,ys=-H*.62,q=lobes(a*.97,ys,-H*.95,6,6,.72),O=[[a,6],[a,ys+H*.1],[a*.985,ys+H*.04],...q,...q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),[-a*.985,ys+H*.04],[-a,ys+H*.1],[-a,6]];
  b.save();b.beginPath();b.rect(-W/2,-H,W,H);O.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));b.closePath();b.clip('evenodd');b.fillStyle=C.g;b.fillRect(-W/2,-H,W,H);under(b,-W/2,-H,W,H,C,4,.8);b.restore();const f=field(W/2,H*.45,k=>{k.fillStyle='#000';k.fillRect(0,0,W/2-2,H*.45);k.globalCompositeOperation='destination-out';k.fillRect(0,0,W,2);k.translate(0,H);trace(k,O);k.fill();bands(k,O,[[11,'#000']])},C,{seed:8,scale:.56,big:.7,sym:0});yield;for(const s of[1,-1])at(b,0,-H,0,s,1,b=>f.forEach(e=>e(b)));
  b.lineJoin='round';bands(b,O,[[6.6,p.k],[5.2,'#1F2C50'],[2.6,'#E0A49A'],[.8,p.k]]);yield;
  const at0=x=>{x=abs(x);if(x>=q[0][0])return ys;for(let i=1;i<61;i++)if(q[i][0]<=x)return q[i][1];return -H},z=min(1,H/330)*.3+.72,cl=['#9A1F33','#2B4A86','#C8707A','#6A4A86'];
  const t0=bez([0,-H*.03],[W*.05,-H*.2],[-W*.05,-H*.3],[W*.015,-H*.55],40),X=(...e)=>bez(...e,34),L=[t0,X([W*.012,-H*.24],[W*.1,-H*.42],[W*.24,-H*.32],[W*.4,-H*.52]),X([-W*.002,-H*.3],[-W*.1,-H*.46],[-W*.24,-H*.36],[-W*.4,-H*.54]),X([-W*.004,-H*.42],[W*.06,-H*.6],[W*.18,-H*.58],[W*.26,-H*.74]),X([W*.002,-H*.46],[-W*.06,-H*.64],[-W*.17,-H*.6],[-W*.25,-H*.75]),X([W*.015,-H*.55],[W*.03,-H*.66],[-W*.02,-H*.72],[0,-H*.84])];
  const t={L,box:[-a,-H*.93,a,-H*.3],ok:(x,y,r)=>abs(x)+r<a-6&&y+r<-H*(.33+(abs(x)<W*.1?.1:0))&&y-r>max(at0(x-r),at0(x+r))+8,gap:8.5,big:9.4*z,small:3.6*z,seed:21,bark:'#A27848',k:.4,max:9,leaf:8*z},tr=yield*treeOf(p,t);yield*treeDraw(b,p,tr,t,(g,x,y,r,A,big,n)=>{const c=cl[n%4],qq={...p,a:c,b:n%2?'#F1DDB0':'#E8B8A8',c:T(c,.1),d:'#E2A64A'};big?(n%5==0?rose(g,x,y,r,0,p,c):rosette(g,x,y,r*1.08,n%2?8:10,qq,0,n%3==0?0:2)):rosette(g,x,y,r,n%2?6:5,qq,0,0)});
  // the turquoise mound; arched sprays, blue stars on the right, red tulips
  mound(b,W*.3,H*.075,p,['#3F8E92','#5FA8A4','#2F7480']);for(const s of[-1,1]){for(const[x,l,k]of[[.44,.27,0],[.33,.2,1],[.2,.15,2]]){const X=s*x*W,Y=-2,S=H*l;for(const m of[-1,-.35,.35,1]){const e=[X+m*W*.055,Y-S*(1-abs(m)*.22)],P=bez([X,Y],[X,Y-S*.4],[X+m*W*.02,Y-S*.8],e,16);wire(b,P,[[2,p.k],[1,'#6E7F56']]);for(let i=3;i<15;i+=3)leaf(b,P[i][0],P[i][1],S*.13+2,-PI/2+(i%2?1:-1)*.9,.5,p,i%2?'#8A9A76':'#6E7F56');k==1?rosette(b,e[0],e[1],3.4*z,6,{...p,a:s>0?'#2B4A86':'#9A1F33',b:p.i},0,0):tulip(b,e[0],e[1],9*z,-PI/2+m*.25,p,k?'#2B4A86':'#B8303E',p.i)}for(const m of[-1,1])leaf(b,X,Y,S*.42,-PI/2+m*1.05,m*.9,p,'#6E7F56')}for(let x=.13;x<.5;x+=.075)tuft(b,s*x*W-7,s*x*W+7,-1,p,3)}yield})};
const flood0=(b,W,H,p)=>{b.fillStyle=p.g;b.fillRect(-W/2,-H,W,H);under(b,-W/2,-H,W,H,p,3,.5)};
{const D=designs['tehran-vase'].dyes;mend('tehran-vase',{fa:'گلدانی و درختی تهران',en:'Tehran vases, palmettes and tree',type:'tehran',tone:['ivory','navy','red','gold'],like:['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/tehran-rugs/',null,null,'https://www.jozan.net/oriental-rugs-textiles/persian-rugs/tehran-rugs/'],
 dyes:[dye('#24151A','#5C1F2A','#E8D9B0','#22304E','#F6E8C8','#A8283A','#2F5E8A','#4E6F4E','#8A8A50','#FDF8EA'),0,0,dye('#22160C','#5A4418','#D3B565','#3A2A18','#F4E4BC','#9A1F33','#2B4A86','#4C6B3E','#6E7F44','#FBF2DA')]},[tehranV0,0,0,tehranV3])}

/* ================================================================ Kashan souf: the upright tree on grey beige, goats, pheasants, a cartouche border */
mend('kashan-souf',{type:'kashan-souf',tone:['gold','rose','blue','grey'],like:[null,null,null,'https://www.jozan.net/oriental-rugs-textiles/persian-rugs/kashan-rugs/kashan-souf/'],
 dyes:[0,0,0,dye('#33241A','#4E4334','#B4A68A','#2C3E6E','#F1E3C0','#7E2338','#3F6C9A','#6A6A34','#A08A3C','#FBF3DC')]},[0,0,0,function*(g,w,h,p,o){const wh=whole(w,h,o),M=wh?38:21,air='rgba(0,0,0,0)';
 g.fillStyle=p.g;g.fillRect(0,0,w,h);g.fillStyle=T(p.g,.035);for(let y=0;y<h;y+=2.7)g.fillRect(0,y,w,.7);g.fillStyle=T(p.g,-.03);for(let y=1.4;y<h;y+=2.7)g.fillRect(0,y,w,.5);yield;
 const st=M*3.2,wine=on(p,'#7E2338',{a:'#E0B458',b:'#C98A34',c:p.a,s:'#C9A85A',t2:'#A88A44'}),rd=on(p,'#34568A',{a:p.a,b:'#E0B458',c:p.a,s:'#A9BBC8'});
 const cart=[0,1].map(n=>cell(st*1.02,M,b=>{const l=M*1.08,O=oblong(l,M*.39);trace(b,O);b.fillStyle=wine.g;b.fill();b.save();b.clip();under(b,-l,-M/2,2*l,M,wine,3,.8);for(const s of[-1,1]){beast(b,s*M*.4+(n?0:0),M*.02,M*.44,n?s:-s,wine,s>0?'#D9A84A':'#E6C77E',n?0:2,1);rosette(b,s*M*.86,0,M*.07,6,wine,0,0);leaf(b,s*M*.76,M*.1,M*.2,s>0?-2.2:-1,.5,wine,wine.s)}spray(b,0,M*.33,M*.5,wine,'#E0B458',p.a,1);b.restore();bands(b,O,[[3,p.k],[1.6,'#D9A84A']])})),round1=cell(M,M,b=>{const O=scallop(M*.36,10,.08);trace(b,O);b.fillStyle=rd.g;b.fill();b.save();b.clip();bird(b,0,M*.03,M*.44,1,rd,p.a,'#E0B458',0);b.restore();bands(b,O,[[2.8,p.k],[1.5,'#D9A84A']])});yield;
 yield*relief(g,w,h,p,T(p.g,-.2,1.1),function*(b){const R=yield*frame(b,w,h,o,[plainBand(2,'#34568A'),guardBand(wh?10:7,wine,'#9A4454','#D9A84A',{q:{a:p.a,b:'#E0B458',c:p.a,s:'#E0C48A',t2:'#C9A85A'}}),{W:M,bg:air,st,odd:1,c:cart,sep:round1,k:round1},guardBand(wh?10:7,wine,'#9A4454','#D9A84A',{q:{a:p.a,b:'#E0B458',c:p.a,s:'#E0C48A',t2:'#C9A85A'}}),plainBand(1.4,p.k)]);
  const TW=wh?R[2]:w<300?w:R[3]*1.62;yield*scene(b,w,h,o,R,TW,function*(b,W,H){const a=W/2-3,ys=-H*.56,yt=-H*.965,q=lobes(a,ys,yt,3,H*.055,.8),S=on(p,'#8E7E36',{a:p.a,b:'#6A2A4A',c:'#E0B458',s:'#6A2A4A',t2:'#5A5A26'}),O=closeArch(q,9);
    b.save();b.beginPath();b.rect(-W/2,-H,W,H);O.forEach(([x,y],i)=>i?b.lineTo(x,y):b.moveTo(x,y));b.closePath();b.clip('evenodd');b.fillStyle=S.g;b.fillRect(-W/2,-H,W,H);under(b,-W/2,-H,W,H,S,4,.8);b.restore();const f=field(W/2,H*.5,k=>{k.fillStyle='#000';k.fillRect(0,0,W/2-2,H*.5);k.globalCompositeOperation='destination-out';k.fillRect(0,0,W,2);k.translate(0,H);trace(k,O);k.fill();bands(k,O,[[13,'#000']])},S,{seed:3,scale:.8,big:1,sym:0});yield;for(const s of[1,-1])at(b,0,-H,0,s,1,b=>f.forEach(e=>e(b)));b.lineJoin='round';bands(b,O,[[8,p.k],[6.4,'#34568A'],[3.4,p.a],[1.4,p.k]]);yield;
    const z=min(1,H/330)*.28+.72,top=x=>{x=abs(x);if(x>=q[0][0])return ys;for(let i=1;i<61;i++)if(q[i][0]<=x)return q[i][1];return -H},X=(...e)=>bez(...e,34),L1=X([0,-H*.34],[W*.07,-H*.5],[W*.16,-H*.42],[W*.27,-H*.6]),L2=X([0,-H*.5],[W*.05,-H*.66],[W*.1,-H*.62],[W*.17,-H*.8]),U=min(H,W*.72),bs=U*.13,k1=L1[20],k2=L2[20];
    const dress=(g,x,y,r,A,big,n)=>{const c=[p.b,p.c,p.i,'#C98A34'][n%4],qq={...p,a:c,b:n%4==2?p.b:p.i,c:'#E0B458'};big?(n%3?rosette(g,x,y,r*1.05,8,qq,0,0):palmette(g,x,y,r*1.15,A,qq,0)):rosette(g,x,y,r,6,qq,0,0)};
    const bound=(x,y,r)=>y-r>max(top(x-r),top(x+r))+9;yield*twin(b,W,H,p,{L:[[[0,-H*.08],[0,-H*.8]],L1,L2],box:[0,-H*.94,W*.3,-H*.34],ok:(x,y,r)=>x+r<W*.3&&y+r<-H*(x<W*.08?.46:.36)&&bound(x,y,r),gap:11,big:8.6*z,small:3.4*z,seed:6,stay:[[k1[0],k1[1]-bs*.25,bs*.55],[k2[0],k2[1]-bs*.25,bs*.5]],bark:'#A87C2F',k:.44,max:12,leaf:7.6*z,lc:'#B8963E',foot:0},dress);
    for(const s of[-1,1]){// the two lesser trees with gold leaves
      const x0=W*.37,l=[X([0,-H*.05],[s*4,-H*.2],[-s*4,-H*.3],[0,-H*.44]),X([0,-H*.22],[W*.02,-H*.32],[W*.05,-H*.3],[W*.085,-H*.42]),X([0,-H*.26],[-W*.02,-H*.36],[-W*.04,-H*.34],[-W*.06,-H*.46])];if(s<0)continue;const t={L:l,box:[-W*.075,-H*.62,W*.115,-H*.22],ok:(x,y,r)=>x-r>-W*.068&&x+r<W*.115&&y+r<-H*(abs(x)<W*.02?.3:.24)&&bound(x+x0,y,r)&&x+x0+r<a-7,gap:8,big:6.4*z,small:2.9*z,seed:14,bark:'#8A6428',k:.42,max:7,leaf:7.4*z,lc:'#C49A3C'},Q={...p,s:'#B8923A',t2:'#8E7E36'},tr=yield*treeOf(Q,t);for(const m of[-1,1]){b.save();b.scale(m,1);b.translate(x0,0);yield*treeDraw(b,Q,tr,t,dress);b.restore()}}
    for(const s of[-1,1]){bird(b,s*k1[0],k1[1]-bs*.31,bs,-s,p,'#34568A','#D9A84A',1);bird(b,s*k2[0],k2[1]-bs*.31,bs*.85,s,p,p.i,p.b,0);b.save();b.translate(s*W*.37,-1);mound(b,W*.15,H*.07,p,['#8E7E36','#B8A060','#6A6A34']);b.restore();const g1=U*.15;beast(b,s*W*.235,-2-g1*.38,g1,-s,p,'#3A302C',0,1);for(const x of[.17,.3,.455])spray(b,s*x*W,-1,H*.12,p,x==.3?p.c:p.b,p.i,x==.3?1:0);for(let x=.14;x<.48;x+=.07)tuft(b,s*x*W-8,s*x*W+8,-1,p,3)}
    mound(b,W*.24,H*.1,p,['#EFE3C4','#5F86B0','#C9D4DA','#34568A']);for(const s of[-1,1])beast(b,s*W*.085,-H*.085-U*.028,U*.1,-s,p,'#C98A34',2,1);yield});});
 }]);

/* ================================================================ Goldani: ten rows of little pots on white, like seedlings on a shelf */
const potOf=(u,q,c,c2,c3,v)=>knots(45,45,u,[...Object.values(q),c,c2,c3],g=>{const k=q.k,s=q.gr;
 ln(g,k,3,[[0,10],[0,-14]],[[-1,6],[-11,-4],[-11,-10]],[[1,6],[11,-4],[11,-10]],[[-1,1],[-6,-4]],[[1,1],[6,-4]],[[-4,8],[-15,4]],[[4,8],[15,4]]);ln(g,s,1.2,[[0,10],[0,-14]],[[-1,6],[-11,-4],[-11,-10]],[[1,6],[11,-4],[11,-10]],[[-1,1],[-6,-4]],[[1,1],[6,-4]],[[-4,8],[-15,4]],[[4,8],[15,4]]);
 const fl=(x,y,r,a,b)=>{if(v%2){pg(g,Oc(r+1,r+1,.42,x,y),k);pg(g,Oc(r,r,.42,x,y),a);bx(g,x,y,r-2,0,b);bx(g,x,y,0,r-2,b);bx(g,x,y,0,0,q.iv)}else{pg(g,Dm(r+2.4,r+2.4,x,y),k);pg(g,Dm(r+1,r+1,x,y),a);pg(g,Dm(r*.55,r*.55,x,y),b);bx(g,x,y,0,0,q.iv)}};fl(0,-16,4.6,c2,c3);for(const e of[-1,1]){fl(e*11,-10,3.8,c3,c2);fl(e*16,3,2.8,c2,c3);pg(g,Dm(2.6,2.6,e*6,-6),k);pg(g,Dm(1.6,1.6,e*6,-6),c3);pg(g,[[e*2,8],[e*9,4],[e*7,9]],s)}
 // the cup on its foot
 pg(g,[[-9,8.4],[9,8.4],[7.6,15],[2.6,17.6],[6.4,21.6],[-6.4,21.6],[-2.6,17.6],[-7.6,15]],k);pg(g,[[-7.4,9.6],[7.4,9.6],[6.4,14.4],[1.2,17],[-1.2,17],[-6.4,14.4]],c);bx(g,0,20,4,.5,c);bx(g,0,12,6,0,c3);bx(g,0,12,0,1,c2);for(const e of[-1,1])bx(g,e*4,12,0,1,c2)});
const redMeander=(u,q)=>[0,1].map(n=>knots(41,27,u,Object.values(q),g=>{const P=[[-21,9],[-13,9],[-13,3],[-7,3],[-7,-7],[7,-7],[7,3],[13,3],[13,9],[21,9]];ln(g,q.k,3.6,P);ln(g,q.iv,1.3,P);pg(g,Oc(7,7,.45,0,3.4),q.k);pg(g,Oc(5.8,5.8,.45,0,3.4),n?q.pk:q.bl);pg(g,Dm(4,4,0,3.4),q.iv);pg(g,Dm(1.9,1.9,0,3.4),q.rd);for(const s of[-1,1]){pg(g,Oc(4.6,4.6,.45,s*20,-2),q.k);pg(g,Oc(3.4,3.4,.45,s*20,-2),q.ye);pg(g,[[s*8,-4],[s*15,-9],[s*13,-2]],q.k);pg(g,[[s*9,-4.6],[s*13.6,-7.8],[s*12.4,-3]],q.gr);bx(g,s*7,10,1,0,q.gr)}}));
mend('kashan-goldan',{type:'goldani',like:[null,null,'https://collections.vam.ac.uk/item/O362694/',null],dyes:[0,0,dye('#241818','#6A2424','#E9DFCA','#9A3733','#CF938B','#9A3733','#5B7FA6','#3F5C46','#BF9544','#F8F2E2')]},[0,0,function*(g,w,h,p,o){const wh=whole(w,h,o),ph=w<300,bu=1.3,q={k:p.k,iv:'#F4ECD8',rd:p.b,bl:p.c,gr:p.s,ye:p.t2,pk:p.a},dr='#6E1F22',F=wh?[{W:3,bg:p.k},{W:11*bu,bg:dr,c:[p.t2,p.c].map(c=>knots(15,11,bu,[...Object.values(q),c],g=>{ln(g,q.gr,1,[[-8,2],[-3,2],[-3,-2],[3,-2],[3,2],[8,2]]);pg(g,Dm(2.6,2.6,0,2),c);bx(g,0,2,0,0,q.iv);pg(g,Dm(1.8,1.8,-6,-2),q.pk);pg(g,Dm(1.8,1.8,6,-2),q.pk)})),st:15*bu},{W:27*bu,bg:p.b,c:redMeander(bu,q),st:41*bu,k:octBand(bu,q,[[p.c,'#F4ECD8',p.b]],p.b,25)[0]},{W:11*bu,bg:dr,c:[p.t2,p.c].map(c=>knots(15,11,bu,[...Object.values(q),c],g=>{ln(g,q.gr,1,[[-8,2],[-3,2],[-3,-2],[3,-2],[3,2],[8,2]]);pg(g,Dm(2.6,2.6,0,2),c);bx(g,0,2,0,0,q.iv);pg(g,Dm(1.8,1.8,-6,-2),q.pk);pg(g,Dm(1.8,1.8,6,-2),q.pk)})),st:15*bu},{W:2,bg:p.k}]:[];
 abr(g,0,0,w,h,p.g,7,.016);const R=wh?yield*frame(g,w,h,o,F):[0,0,w,h];if(wh)abr(g,...R,p.g,7,.016);yield;const u0=ph?1.1:1.4,S=wh?spots(w,h,o,R,50*1.08,50*1.08):(()=>{const m=max(3,round(h/(52*u0))),b=h/m,a=50*u0,L=[];for(let j=0;j<m;j++)for(let i=-ceil(o.cx/a)-1;o.cx+(i-1)*a<w;i++)L.push([o.cx+i*a,(j+.5)*b,i,j]);L.a=a;L.b=b;return L})(),u=min(S.a/49,S.b/51);
 const cs=[[p.c,p.b,p.t2],['#CF938B','#8E2C34',p.c],['#2A2224',p.a,p.t2],['#5A3A2A','#C2602E',p.a],[p.t2,p.b,p.c],[p.s,'#CF938B',p.b],['#7E2226',p.t2,p.c],['#C2602E',p.c,'#7E2226']],G=[];for(let i=0;i<8;i++){G.push(potOf(u,q,...cs[i],i));if(i%3==2)yield}
 const sg=[knots(9,9,u,Object.values(q),g=>{pg(g,Dm(3.9),q.k);pg(g,Dm(2.8),q.rd);bx(g,0,0,0,0,q.iv)}),knots(9,9,u,Object.values(q),g=>{ln(g,q.bl,1,[[-3,0],[3,0]],[[0,-3],[0,3]]);bx(g,0,0,0,0,q.k);for(const s of[-1,1]){bx(g,s*3,s*3,0,0,q.gr);bx(g,-s*3,s*3,0,0,q.gr)}})];
 inside(g,R,g=>{for(const[x,y,i,j]of S)G[(((i-j)%8)+8)%8].lay(g,x,y);for(const[x,y,i,j]of S){if(!wh||x-S.a/2>R[0]+9)for(const[d,n]of[[-.36,0],[.3,1],[.1,0]])sg[(n+abs(i+j))%2].lay(g,x-S.a/2,y+d*S.b+(d==.1?-0*S.b:0))}});yield},0]);

/* ================================================================ Amoghli: flowering trees and vases on warm cream */
mend('mashhad-amoghli',{type:'amoghli',like:[null,null,'https://percarin.com/bignames/amoghli-family',null],dyes:[0,0,dye('#2A1414','#5E1A2A','#EAD9A8','#8E2038','#F6E6C0','#B23A3E','#2C4672','#4E6E4C','#8A8E4E','#FCF3DA')]},[0,0,function*(g,w,h,p,o){const wh=whole(w,h,o),M=wh?40:22,CR=on(p,'#8E2038',{a:'#F1E2B8',b:'#C9A85A',c:'#D98A8A',s:'#A89A4E',t2:'#8A8A44'}),SL=on(p,'#56688F',{a:'#F1E2B8',b:'#C97E45',c:'#E8C88A',s:'#C9D0C0',t2:'#A9B8C0'});flood(g,w,h,p,3,.45);
 // golden lines make small pointed arches, a pair of split leaves round a flower in each, upright and turned
 const st=M*1.36,ar=[0,1].map(n=>cell(st*1.2,M,g=>{if(n)g.scale(1,-1);const P=bez([-st/2,M*.42],[-st*.44,-M*.1],[-st*.16,-M*.12],[0,-M*.42],24);for(const s of[-1,1])at(g,0,0,0,s,1,g=>{wire(g,P,[[M*.1+1.4,p.k],[M*.1,'#B09A4C'],[M*.035,'#E0CC86']]);horn(g,bez([0,M*.36],[-st*.2,M*.34],[-st*.27,M*.06],[-st*.1,-M*.06],22),M*.055,'#F1E2B8',CR);leaf(g,-st*.32,M*.24,M*.2,-.7,.5,CR,CR.t2)});palmette(g,0,M*.1,M*.19,-PI/2,{...CR,a:n?'#8FA8C8':'#E0A0A0',b:'#F1E2B8'},0);rosette(g,0,-M*.17,M*.06+.4,6,CR,0,0)}));yield;
 const R=yield*frame(g,w,h,o,[plainBand(3,p.f),guardBand(wh?9:6,CR,p.g,p.d,{q:{...p,a:p.b,b:p.c}}),{W:M,bg:'#8E2038',st,odd:1,c:ar,k:cell(M,M,g=>{for(let i=0;i<4;i++)leaf(g,0,0,M*.42,i*PI/2+PI/4,.3,CR,'#B09A4C');rosette(g,0,0,M*.26,10,CR,0,0)})},plainBand(1.4,p.i),cartBand(wh?18:11,SL,'#56688F','#C97E45','#2A3454',{qa:{a:'#F1E2B8',b:'#8E2038',c:'#F6E6C0',s:'#6A3A24'},qb:{a:'#F1E2B8',b:'#C97E45'}}),plainBand(1.4,p.k)]);
 const TW=wh?R[2]:w<300?w:R[3]*1.7;yield*scene(g,w,h,o,R,TW,function*(b,W,H){const z=min(1,H/330)*.28+.72,root=q=>{q.root=1;return q},X=(...e)=>bez(...e,40),U=min(H,W*.72),vx=W*.27,vH=min(H*.2,W*.28),cl=['#2C4672','#C98A3E','#D98A94','#B23A3E','#5E8EB4','#7A5A96'];
   const T1=X([0,-2],[0,-H*.3],[0,-H*.5],[0,-H*.8]),L=[T1,X([0,-H*.2],[W*.05,-H*.36],[W*.09,-H*.3],[W*.14,-H*.46]),X([0,-H*.42],[W*.06,-H*.62],[W*.14,-H*.58],[W*.2,-H*.78]),X([0,-H*.62],[W*.02,-H*.78],[W*.07,-H*.8],[W*.09,-H*.93]),root(X([W*.445,-2],[W*.47,-H*.2],[W*.42,-H*.36],[W*.45,-H*.56])),X([W*.445,-H*.3],[W*.4,-H*.48],[W*.42,-H*.6],[W*.33,-H*.72]),X([W*.45,-H*.52],[W*.46,-H*.7],[W*.4,-H*.8],[W*.43,-H*.93]),X([W*.36,-H*.68],[W*.3,-H*.8],[W*.27,-H*.84],[W*.25,-H*.94])];
   const wr=W*.105,wy=-H*.3,near=(x,y,r)=>((x-vx)/(wr+r+4))**2+((y-wy)/(H*.27+r))**2<1;
   yield*twin(b,W,H,p,{L,box:[0,-H,W/2,-H*.02],ok:(x,y,r)=>x+r<W/2-4&&y-r>-H+5&&!near(x,y,r)&&y+r<-H*(x>W*.05&&x<W*.42?.17:.1),gap:9.5,big:10*z,small:3.7*z,seed:31,bark:'#6E2C24',k:.36,max:8,leaf:8*z,foot:0},(g,x,y,r,A,big,n)=>{const c=cl[n%6],qq={...p,a:c,b:n%6==1?'#8E2038':'#F6E6C0',c:cl[(n+1)%6],d:'#8E2038'};big?(n%4==0?rosette(g,x,y,r*1.05,12,qq,0,3):n%4==1?rose(g,x,y,r*.98,0,p,'#D07C88'):n%4==2?great(g,x,y,r*1.02,A,p,['#8FB4D0','#2C4672','#8E2038','#F1E2B8'],1):rosette(g,x,y,r,10,qq,0,0)):rosette(g,x,y,r,n%2?6:5,qq,0,0)});
   for(const s of[-1,1]){// the slim red vase with its weeping willow
     at(b,s*vx,-1,0,s,1,b=>{wire(b,[[0,-vH],[0,-H*.5]],[[4,p.k],[2.8,'#6E2C24']]);const F=[];for(const m of[-1,1])for(let i=0;i<6;i++){const y=-H*(.4+.018*(5-i)),rx=wr*(.17+.165*i)*m,P=bez([0,y],[rx*.35,-H*(.66-.012*i)],[rx*1.02,-H*(.62-.022*i)],[rx*1.03,-H*(i%2?.235:.265)],34);F.push(P)}for(const P of F)wire(b,P,[[1.9,p.k],[.9,'#6E8A4E']]);for(const P of F)for(let i=9;i<35;i+=3)for(const m of[-1,1])leaf(b,P[i][0],P[i][1],H*.015+2.2,atan2(P[min(34,i+1)][1]-P[i-1][1],P[min(34,i+1)][0]-P[i-1][0])+m*.42,m*.4,p,i%2?'#5E7E48':'#8EA45E');vessel(b,0,0,vH,5,p,'#8E2038','#2C4672','#E0B45C')});
     beast(b,s*W*.135,-2-U*.05,U*.125,-s,p,'#D07C88',2,1);beast(b,s*W*.375,-2-U*.045,U*.11,-s,p,'#7E9A6A',1,1);for(const x of[.065,.2,.335,.475])spray(b,s*x*W,-1,H*.095,p,x==.2?p.c:p.b,'#D98A94',x==.335?1:0);for(let x=.03;x<.49;x+=.07)tuft(b,s*x*W-8,s*x*W+8,-1,p,3)}yield})},0]);
}
}
export default designs;
