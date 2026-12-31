/* designs of the school: iran-3
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, atan2, bands, ceil, cell, cnv, contour, cos, ctx, dot, field, floor, flower, four, gul,
  heart, hypot, ink, ivory, leaf, max, min, ogee, okl, palmette, petal, play, rng, rosette, round, scroll, sin, sqrt,
  tone, tones, trace, turn, under, zoom,
} from '../loom.js';

const designs = {};
{
/* ten types of Azerbaijan and Hamadan. A design draws one whole carpet round 0,0 in a space about 680×453.
   The first part, down to `more tools`, is taken over from workshops.js. */
const Q=PI/2;let nich;
/* ---- plain drawing ---- */
const st=(g,w,c)=>{g.lineWidth=w;g.strokeStyle=c;g.stroke()};
const at=(g,x,y,r,s,fn)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(s!==1)Array.isArray(s)?g.scale(s[0],s[1]):g.scale(s,s);fn(g);g.restore()};
const two=(g,fn)=>{for(const s of[1,-1]){g.save();g.scale(s,1);fn(s);g.restore()}};
const lay4=(g,fn)=>{for(const a of[1,-1])for(const b of[1,-1]){g.save();g.scale(a,b);fn(a,b);g.restore()}};
const poly=(g,P)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};
const line=(g,P)=>{g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y))};
const circ=(g,x,y,r)=>{g.beginPath();g.arc(x,y,r,0,TAU)};
const on=(p,f,x)=>({...p,g:f,t:T(f,.05),u:T(f,-.045),d:T(f,-.08),...x});
/* a smooth line through points that carry a thickness, and the shape it makes */
const smp=(P,n=6)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[max(0,i-1)],b=P[i],c=P[i+1],d=P[min(P.length-1,i+2)];for(let j=0;j<n;j++){const t=j/n,u=t*t,v=u*t;o.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*u+(3*b[k]-a[k]-3*c[k]+d[k])*v)))}}o.push(P[P.length-1]);return o};
const bone=(g,P)=>{const q=smp(P),L=[],R=[],D=[];q.forEach(([x,y,r],i)=>{const a=q[max(0,i-1)],b=q[min(q.length-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1,X=(b[0]-a[0])/d,Y=(b[1]-a[1])/d;r=max(.05,r);D.push(atan2(Y,X));L.push([x-Y*r,y+X*r]);R.push([x+Y*r,y-X*r])});
 const n=q.length-1,z=q[n],a=q[0];g.beginPath();L.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.arc(z[0],z[1],max(.05,z[2]),D[n]+Q,D[n]-Q,true);for(let i=n;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.arc(a[0],a[1],max(.05,a[2]),D[0]-Q,D[0]+Q,true);g.closePath()};
const body=(g,B,c,k,o=.9)=>{g.lineJoin='round';if(k)for(const b of B){bone(g,b);st(g,o*2,k);g.fillStyle=k;g.fill()}for(const b of B){bone(g,b);g.fillStyle=c;g.fill()}};
const spline=(g,P,cl)=>{const q=smp((cl?[...P,P[0]]:P).map(([x,y])=>[x,y,0]),8);line(g,q);if(cl)g.closePath()};

/* ---- beasts, all facing right, about 50 long ---- */
const hearts=(g,c,L,r=1.1)=>{for(const[x,y]of L){dot(g,x-r*.5,y,r*.75,c);dot(g,x+r*.5,y,r*.75,c);dot(g,x,y+r*.6,r*.6,c)}};
const eye=(g,x,y,k)=>{dot(g,x,y,1.05,'#F3E9D2');dot(g,x+.2,y,.55,k)};
const BEAST={
 lion(g,c,k,m,sp){body(g,[[[-19,-4,2],[-27,-7,1.4],[-31,-14,1.3],[-27,-19,1.3],[-23,-17,2]],[[-13,2,4.6],[-10,9,2.8],[-6,12,2],[-8,17,1.6],[-4,18,1.7]],[[9,2,4],[12,9,2.5],[17,13,1.8],[21,13,1.9]]],T(c,-.06),k);
  body(g,[[[-16,-1,6.4],[-7,1,4.7],[3,-.6,6.2],[11,-3,7]],[[-16,0,5.8],[-22,7,3],[-18,12.4,2],[-23,17,1.5],[-19,18.4,1.7]],[[12,0,4.6],[18,6,2.8],[24,8,1.9],[28,8,2]],[[12,-4,6.4],[18,-10,5.4],[23,-10,4.2],[26.4,-8,2.9]],[[15,-16,1.7],[17,-13.4,1.9]],[[21,-16,1.4],[21,-13.4,1.6]]],c,k);
  if(m){for(const[R,n,z]of[[9.4,15,2.7],[6.6,12,2.2]])for(let i=0;i<n;i++){const a=.95+i*(R>8?.3:.36),x=16.6+cos(a)*R*.86,y=-8.6+sin(a)*R;dot(g,x,y,z+.7,k);dot(g,x,y,z,R>8?m:T(m,.07))}for(const q of[[[17,-10,4.6],[22,-10,4.1],[26.4,-8,2.8]],[[17,-15.6,1.5],[18,-13.6,1.6]]]){bone(g,q);g.fillStyle=c;g.fill()}}
  if(sp)hearts(g,sp,[[-19,-2],[-13,-3.4],[-14,2],[-8,-2.6],[-7,2.4],[-1,-3.4],[-1,1.6],[5,-4],[5,1.6],[10,-5],[11,.4],[-21,3.4],[15,-3]]);
  line(g,smp([[8,-6,0],[11,-1,0],[9,4,0]]));st(g,.7,k);line(g,smp([[-13,-5,0],[-12,0,0],[-15,5,0]]));st(g,.7,k);eye(g,21.8,-11,k);dot(g,28.6,-9,.9,k);line(g,[[24.4,-6.6],[28.6,-6.6]]);st(g,.7,k)},
 deer(g,c,k,h,sp,goat){if(goat)body(g,[[[19,-19,1.4],[15,-25,1.4],[8,-26,1.2],[3,-22,.6]]],h,k,.8);else{body(g,[[[18,-18,1],[15,-25,1],[17,-31,.7]],[[16,-23,.9],[11,-26,.7],[10,-31,.5]],[[20,-18,1],[23,-24,.9],[28,-28,.6]],[[22,-22,.8],[22,-29,.5]]],h,k,.7)}
  body(g,[[[-13,2,3.6],[-9,8,2],[-13,14,1.1],[-10,19,.9]],[[9,2,3],[13,9,1.6],[10,14,1.1],[13,18,.9]]],T(c,-.06),k);
  body(g,[[[-18,-3,1.6],[-23,-6,1.5],[-25,-4,.7]],[[-14,0,5.2],[-5,.4,4.4],[5,-.6,4.8],[10,-2,4.8]],[[-15,1,4.6],[-20,8,2.2],[-25,11,1.2],[-29,16,1]],[[10,-1,3.6],[18,5,1.7],[24,3,1.1],[28,6,.9]],[[10,-4,4],[15,-11,2.8],[18,-16,2.6],[25,-14.4,1.4]],[[15,-17,.8],[11,-19,.9]]],c,k);
  if(sp)hearts(g,sp,[[-15,-2],[-10,1.6],[-9,-2.4],[-4,.6],[1,-2.4],[2,1.6],[7,-3],[8,1.4],[12,-7],[-17,3]],.95);eye(g,19.6,-16.8,k)},
 hare(g,c,k){body(g,[[[-9,1,4.6],[0,-1,4.2],[7,-2,3.4]],[[-9,3,3.6],[-15,7,1.3],[-19,8,1]],[[6,1,2],[12,5,1],[15,5,.9]],[[7,-3,3],[12,-6,2.8],[15,-5,1.6]],[[10,-8,1],[6,-13,1.2],[2,-15,.6]],[[-13,-1,1.6],[-16,-2,1.5]]],c,k,.8);eye(g,12.4,-6.6,k)},
 bird(g,c,k,w,b){body(g,[[[-6,2,2.2],[-15,5,1.8],[-24,6,.8]],[[-6,1,2],[-15,1,1.6],[-22,0,.7]],[[1,4,.6],[1,10,.5],[4,11,.4]]],b,k,.7);body(g,[[[-6,1.6,3],[0,1,5],[5,-3,3.4],[7,-8,2.7],[9,-9,1.7]],[[10,-8.6,1],[14,-7.6,.3]]],c,k,.8);
  body(g,[[[2,-1,2.4],[-5,-1,3],[-13,-4,.6]]],w,k,.7);for(let i=0;i<3;i++){line(g,[[-1-i*3,-2.4],[-3-i*3,1]]);st(g,.6,k)}eye(g,7.4,-8.8,k)},
 pheasant(g,c,k,w,b){body(g,[[[-6,2,2.4],[-18,-2,1.9],[-30,2,1.5],[-42,-3,.5]],[[-6,1,2],[-17,-7,1.6],[-28,-6,1.2],[-37,-11,.4]],[[1,4,.6],[1,11,.5],[4,12,.4]],[[7,-11,.7],[4,-16,.8],[1,-16,.5]]],b,k,.7);BEAST.bird(g,c,k,w,b);for(let i=0;i<5;i++)dot(g,-14-i*5.4,-1.6+sin(i)*1.2,.8,w)},
 phoenix(g,c,k,w,b){for(const[i,q]of[[0,b],[1,w],[2,b]]){body(g,[[[-4,3,2],[-14,8-i*9,2.4],[-26,2-i*9,2.2],[-37,8-i*11,1.8],[-46,1-i*10,.5]]],q,k,.8);for(let j=1;j<5;j++)dot(g,-6-j*8,5-i*8+(j%2?1:-2),1,j%2?c:k)}
  body(g,[[[-1,-2,3],[-7,-13,3.6],[-4,-24,2.4],[2,-29,.6]],[[1,-2,2.6],[-1,-12,2.8],[4,-21,1.6],[9,-23,.5]]],w,k,.8);for(let i=0;i<4;i++){line(g,[[-8+i,-9-i*5],[-1+i*.6,-7-i*5]]);st(g,.7,k)}
  body(g,[[[8,2,2],[15,-3,1.4],[22,-1,.6]],[[2,4,1],[5,11,.8],[10,12,.5]],[[-3,5,1],[-3,13,.8],[1,15,.5]],[[12,-17,.9],[8,-22,1],[4,-22,.5]],[[13,-17,.8],[12,-23,.8],[9,-26,.4]]],b,k,.7);body(g,[[[-6,2,3.6],[1,1,5.4],[7,-4,3.4],[9,-10,2.3],[13,-15,2.7],[17,-15,1.6]],[[17,-15,1.2],[21,-13,.4]]],c,k,.9);hearts(g,w,[[-3,1],[1,3],[2,-1],[6,-3]],.9);eye(g,13.6,-15.6,k)},
 dragon(g,c,k,w,b){body(g,[[[-30,8,1],[-34,2,2],[-30,-4,3],[-20,-3,4.4],[-11,5,5.4],[0,6,5.6],[7,-2,5.2],[9,-12,4],[16,-18,3.6],[23,-15,3],[29,-15,1.4]],[[23,-13,2],[27,-10,1.1]]],c,k);
  body(g,[[[-12,8,3],[-17,14,1.8],[-13,18,1.2],[-9,17,.6]],[[3,8,3],[9,13,1.8],[15,11,1.3],[19,13,.6]],[[9,-6,2.6],[18,-6,1.8],[22,-2,1.2],[27,-3,.6]]],c,k);
  for(const[x,y,a]of[[-29,-8,-1.9],[-20,-8,-1.6],[-11,-1,-1.4],[-1,-1,-2],[3,-9,-2.6],[7,-18,-2.4]])at(g,x,y,a,1,g=>{petal(g,7,1.7);ink(g,b,k,.7)});body(g,[[[15,-20,1.4],[9,-25,1.1],[4,-24,.4]],[[18,-21,1.3],[15,-28,1],[11,-30,.4]]],b,k,.7);
  hearts(g,w,[[-29,-3],[-23,-2],[-17,1],[-11,5],[-5,7],[1,6],[6,1],[8,-6],[10,-12]],1);eye(g,20.6,-17.4,k)},
 fish(g,c,k,w){body(g,[[[-11,0,1],[-17,-4,1.6],[-20,-5,.5]],[[-11,0,1],[-17,4,1.6],[-20,5,.5]],[[-12,0,1.2],[-4,-1,4],[5,0,4],[12,1,1.4]]],c,k,.8);for(let i=0;i<4;i++){g.beginPath();g.arc(-7+i*3.4,0,2.6,-.9,.9);st(g,.6,w)}eye(g,8.4,-.8,k)},
 peacock(g,c,k,w,b,e){for(let r=2;r>=0;r--)for(let i=-6+r%2*.5;i<=6;i++)at(g,-2,3,-Q+i*.235,1,g=>{const l=33-r*8;petal(g,l,3.4);ink(g,r%2?T(b,-.05):b,k,.7);dot(g,l-3.6,0,2.2,e);dot(g,l-3.6,0,1.1,w)});body(g,[[[-1,10,.7],[-2,17,.6],[1,18,.4]],[[3,10,.7],[3,17,.6],[6,18,.4]]],w,k,.6);body(g,[[[-3,7,4],[2,5,5.4],[5,-3,3],[4,-11,2.3],[7,-15,2.2],[10,-15,1]]],c,k);for(const a of[-2,-1.6,-1.2])at(g,6,-17,a,1,g=>{line(g,[[0,0],[5,0]]);st(g,.6,k);dot(g,5.4,0,1,e)});eye(g,7.4,-15.4,k);hearts(g,w,[[0,6],[4,4],[4,-2]],.9)}};
const beast=(n,w,h,z,...a)=>cell(w*z,h*z,g=>{g.scale(z,z);BEAST[n](g,...a)});



/* ---- people. A figure is set out from the middle of the face: face 20 wide, neck at 13, shoulders at 24, feet at about 150.
   lw keeps the outlines visible when a figure is woven small ---- */
let lw=1;
const SKIN='#DDB088';
const face=(g,k,o)=>{const S=tone(o.skin||SKIN),t=o.t||0,H=o.hair||'#2B1D1A',hl=T(H,.13),fine=lw<2.1;
 for(const s of[-1,1])if(t*s<.5){g.beginPath();g.ellipse(s*9.7,-.4,1.8,3.3,0,0,TAU);ink(g,S.m,k,1.1*lw)}
 const F=()=>{g.beginPath();g.moveTo(-9.6,-5);g.bezierCurveTo(-10.3,4,-6.6,11.2,t*1.2,13.4);g.bezierCurveTo(6.6,11.2,10.3,4,9.6,-5);g.bezierCurveTo(9.8,-16.5,-9.8,-16.5,-9.6,-5);g.closePath()};
 F();ink(g,S.m,k,1.6*lw);g.save();F();g.clip();
 g.fillStyle=S.d;g.globalAlpha=.5;g.beginPath();g.moveTo(11,-16);g.bezierCurveTo(5.4,-6,8.2,3,2.4,14);g.lineTo(12,15);g.closePath();g.fill();
 if(fine){g.globalAlpha=.55;g.fillStyle=S.l;g.beginPath();g.ellipse(-5+t,2.6,3,2.4,0,0,TAU);g.fill();g.beginPath();g.ellipse(-1.5+t,-9.4,5.4,2.6,0,0,TAU);g.fill();g.globalAlpha=.4;g.fillStyle='#C4705A';for(const s of[-1,1]){g.beginPath();g.ellipse(s*5.8+t,3.4,2.2,1.6,0,0,TAU);g.fill()}g.globalAlpha=.4;g.fillStyle=S.d;for(const s of[-1,1]){g.beginPath();g.ellipse(s*4.2+t*1.5,-2.8,3.3,2,0,0,TAU);g.fill()}}
 g.globalAlpha=1;g.restore();
 // hair at the temples
 if(!o.bald&&!o.lady)for(const s of[-1,1]){g.beginPath();g.moveTo(s*9.9,-9);g.quadraticCurveTo(s*8,-5,s*9,1.4);g.lineTo(s*10.2,1);g.closePath();g.fillStyle=H;g.fill()}
 // beard, then moustache
 if(o.beard!=null){const L=o.beard;g.beginPath();g.moveTo(-10,-1);g.bezierCurveTo(-10.6,8,-8.4-L*.1,12+L*.5,-1.2,14.4+L);g.lineTo(1.2,14.4+L);g.bezierCurveTo(8.4+L*.1,12+L*.5,10.6,8,10,-1);g.bezierCurveTo(8.8,4.2,6.6,5.4,3.6+t,4.9);g.lineTo(-3.6+t,4.9);g.bezierCurveTo(-6.6,5.4,-8.8,4.2,-10,-1);g.closePath();ink(g,H,k,1.1*lw);if(fine)for(let i=-3;i<=3;i++){line(g,smp([[i*2.2,9.6-abs(i)*.5,0],[i*2.1,11.6+L*.45-abs(i),0],[i*1.2,13+L*.86-abs(i)*(1+L*.05),0]],4));st(g,.55,hl)}}
 // eyes
 for(const s of[-1,1]){const x=s*4.2+t*1.5,y=-1.8;if(fine){g.beginPath();g.moveTo(x-2.7,y+.2);g.quadraticCurveTo(x,y-2.4,x+2.7,y+.1);g.quadraticCurveTo(x,y+1.9,x-2.7,y+.2);g.closePath();g.fillStyle='#F6EEDC';g.fill();dot(g,x+t*.5,y-.05,1.25,o.eye||'#3A2418');dot(g,x+t*.5-.35,y-.45,.36,'#FFF8E8');g.beginPath();g.moveTo(x-3,y+.3);g.quadraticCurveTo(x,y-2.7,x+3,y+.1);st(g,.95*lw,k);g.beginPath();g.moveTo(x-2.3,y+1);g.quadraticCurveTo(x,y+2,x+2.3,y+.9);st(g,.45,S.o)}else{g.beginPath();g.ellipse(x,y,2,1.15,0,0,TAU);g.fillStyle=k;g.fill()}
  g.beginPath();g.moveTo(x-s*2.9,y-2.9);g.quadraticCurveTo(x+s*.4,y-5.6,x+s*3.7,y-2.7);st(g,fine?(o.lady?.8:1.35):.8*lw,o.brow||H)}
 // nose and mouth
 g.beginPath();g.moveTo(-1.5+t*1.6,-3);g.quadraticCurveTo(-1+t*1.8,1,-2.1+t*2,3);g.quadraticCurveTo(t*2,4.8,2.1+t*1.8,3);st(g,fine?.8:.6*lw,S.o);if(fine){g.beginPath();g.moveTo(1.4+t*1.6,-2.6);g.quadraticCurveTo(1.2+t*1.8,.6,2.3+t*1.8,2.6);st(g,.9,S.d);for(const s of[-1,1])dot(g,s*1.1+t*1.9,3.4,.34,S.o)}
 g.beginPath();g.moveTo(-2.8+t*1.6,7.4);g.quadraticCurveTo(t*1.6,6.1,2.8+t*1.6,7.4);g.quadraticCurveTo(t*1.6,9.5,-2.8+t*1.6,7.4);g.closePath();g.fillStyle='#A84A3E';g.fill();if(fine){line(g,[[-2.8+t*1.6,7.4],[2.8+t*1.6,7.4]]);st(g,.45,k);if(o.beard==null){g.beginPath();g.moveTo(-1.5+t,10.6);g.quadraticCurveTo(t,11.2,1.5+t,10.6);st(g,.5,S.d)}}
 if(o.mous||o.beard!=null){const m=o.mous||1;for(const s of[-1,1]){g.beginPath();g.moveTo(t*1.7,4.9);g.bezierCurveTo(s*2.6+t*1.6,4.6,s*(4+m)+t,6,s*(5+m*1.4)+t,o.curl?4:8.6);g.bezierCurveTo(s*(3.6+m)+t,8.4,s*2.4+t*1.6,7.2,t*1.7,6.4);g.closePath();ink(g,H,k,.4*lw)}}};
/* long hair, behind the head and down on the shoulders */
const mane=(g,k,H,l=26)=>{for(const s of[-1,1]){g.beginPath();g.moveTo(0,-14);g.bezierCurveTo(s*12,-15,s*13,-2,s*13,8);g.bezierCurveTo(s*15,l*.6,s*18,l*.8,s*15,l);g.bezierCurveTo(s*10,l+3,s*6,l*.7,s*4,8);g.closePath();ink(g,H,k,1.5*lw);if(lw<2.1)for(let i=0;i<3;i++){line(g,smp([[s*(9+i),-2,0],[s*(9.6+i*1.4),l*.45,0],[s*(10+i*1.7),l*.9,0]],4));st(g,.55,T(H,.13))}}};
const HAT={
 /* the tall black lambskin hat with its badge */
 qajar(g,k,o){const c='#1C1A22',h=o.hh||27;g.beginPath();g.moveTo(-10.6,-6);g.bezierCurveTo(-11.4,-14,-12.2,-20,-11.6,-h+3);g.bezierCurveTo(-8,-h-3.4,8,-h-3.4,11.6,-h+3);g.bezierCurveTo(12.2,-20,11.4,-14,10.6,-6);g.quadraticCurveTo(0,-10.4,-10.6,-6);g.closePath();ink(g,c,k,1.6*lw);if(lw<2.1){g.save();g.clip();for(let i=0;i<5;i++){g.beginPath();g.moveTo(-9+i*1.6,-7);g.quadraticCurveTo(-10.4+i*1.7,-16,-9.6+i*1.7,-h+2);st(g,.8,i%2?'#383644':'#2A2834')}g.beginPath();g.ellipse(0,-h+1.4,10.6,2.2,0,0,TAU);st(g,.8,'#4A4858');g.restore()}
  const y=-h*.62;if(o.badge){for(let i=0;i<12;i++)at(g,0,y,i*TAU/12,1,g=>{petal(g,5.2,1.1);g.fillStyle=i%2?'#F1E6CC':'#C9A04C';g.fill()});circ(g,0,y,2.5);ink(g,'#C9A04C',k,.6);dot(g,0,y,1.1,'#A3202B')}
  if(o.plume){for(const q of[-.34,-.17,0,.17,.34])at(g,0,y-3,-Q+q,1,g=>{leaf(g,0,0,17-abs(q)*8,0,q*2,{k,s:'#F1E6CC'},'#F1E6CC')})}},
 /* the felt cap of the dervishes, in twelve gores, a narrow cloth round it */
 taj(g,k,o){const c=o.hc||'#E8DCC0',C=tone(c),h=o.hh||32;g.beginPath();g.moveTo(-10.6,-6);g.bezierCurveTo(-11,-15,-8.4,-h+6,-3.4,-h);g.quadraticCurveTo(0,-h-2.6,3.4,-h);g.bezierCurveTo(8.4,-h+6,11,-15,10.6,-6);g.quadraticCurveTo(0,-9.6,-10.6,-6);g.closePath();ink(g,c,k,1.6*lw);if(lw<2.6)for(const q of[-.66,-.3,.1,.5]){g.beginPath();g.moveTo(q*10.6,-8);g.quadraticCurveTo(q*11,-19,q*2.6,-h);st(g,.7*min(lw,1.4),C.d)}dot(g,0,-h-1.6,1.5,k);
  g.beginPath();g.moveTo(-11.4,-4.6);g.quadraticCurveTo(0,-9.4,11.4,-4.6);g.lineTo(11,-9.4);g.quadraticCurveTo(0,-14,-11,-9.4);g.closePath();ink(g,o.hb||'#5E7548',k,1.1*lw);if(lw<2.1)for(let i=-3;i<=3;i++){line(g,[[i*3.1-1,-7.6+abs(i)*.55],[i*3.1+1,-11.2+abs(i)*.45]]);st(g,.6,'rgba(20,10,10,.45)')}},
 /* wound cloth over a small cap */
 turban(g,k,o){const c=o.hc||'#F1E6CC',C=tone(c);g.beginPath();g.moveTo(-4,-17);g.quadraticCurveTo(-3.6,-27,0,-28);g.quadraticCurveTo(3.6,-27,4,-17);g.closePath();ink(g,o.hb||'#A3402F',k,1.2*lw);g.beginPath();g.moveTo(-11,-5.4);g.bezierCurveTo(-18,-9,-15,-20,-4,-21);g.bezierCurveTo(5,-23,17,-19,14.6,-10);g.bezierCurveTo(14,-7,12.4,-5.8,11,-5.4);g.quadraticCurveTo(0,-10.6,-11,-5.4);g.closePath();ink(g,c,k,1.6*lw);g.beginPath();g.moveTo(-13,-9);g.quadraticCurveTo(0,-15,12,-17);g.moveTo(-12,-15);g.quadraticCurveTo(0,-14,13.6,-9);st(g,.8*min(lw,1.8),C.d);if(lw<2.1){g.beginPath();g.moveTo(-14.6,-12);g.quadraticCurveTo(-2,-19.4,9,-20.2);g.moveTo(-8,-19);g.quadraticCurveTo(2,-15.6,14,-13);st(g,.6,C.d)}},
 crown(g,k,o){const c=o.hc||'#D0A345';g.beginPath();g.moveTo(-10.8,-6);g.lineTo(-12.6,-20);g.lineTo(-7,-14.6);g.lineTo(-4.4,-23);g.lineTo(0,-15.4);g.lineTo(4.4,-23);g.lineTo(7,-14.6);g.lineTo(12.6,-20);g.lineTo(10.8,-6);g.quadraticCurveTo(0,-10.4,-10.8,-6);g.closePath();ink(g,c,k,1.5*lw);for(const[x,y]of[[-12.6,-21],[-4.4,-24],[4.4,-24],[12.6,-21]])dot(g,x,y,1.5,'#F1E6CC');for(const x of[-6,0,6])dot(g,x,-11+abs(x)*.12,1.4,x?'#3F6A8C':'#A3202B')},
 /* helmet with a point, neck mail and two feathers */
 helm(g,k,o){const c=o.hc||'#B8BFC0',C=tone(c);for(const s of[-1,1]){g.beginPath();g.moveTo(s*9.6,-8);g.lineTo(s*13,6);g.lineTo(s*8.6,5);g.closePath();ink(g,C.d,k,1*lw)}g.beginPath();g.moveTo(-11,-5.6);g.bezierCurveTo(-12,-18,-5,-22,0,-29);g.bezierCurveTo(5,-22,12,-18,11,-5.6);g.quadraticCurveTo(0,-10,-11,-5.6);g.closePath();ink(g,c,k,1.5*lw);g.beginPath();g.moveTo(-10.6,-9.4);g.quadraticCurveTo(0,-13.6,10.6,-9.4);st(g,1.5*min(lw,1.8),'#C9A04C');for(const s of[-1,1])body(g,[[[s*2,-24,.9],[s*7,-31,1.5],[s*12,-30,.5]]],o.hb||'#A3402F',k,.6*lw)},
 /* the head of a leopard, worn by Rostam */
 leopard(g,k){body(g,[[[-9,-17,2.4],[-10,-21,1.2]],[[9,-17,2.4],[10,-21,1.2]]],'#D9A33E',k,.8*lw);g.beginPath();g.moveTo(-11.4,-4.6);g.bezierCurveTo(-14,-20,-6,-23,0,-23);g.bezierCurveTo(6,-23,14,-20,11.4,-4.6);g.quadraticCurveTo(0,-9.6,-11.4,-4.6);g.closePath();ink(g,'#D9A33E',k,1.5*lw);for(const[x,y]of[[-7,-11],[-3,-19],[3,-19],[7,-11],[0,-11.6]])dot(g,x,y,1.2,k);for(const s of[-1,1])dot(g,s*3.8,-15.4,1.3,k)},
 wreath(g,k,o){g.beginPath();g.moveTo(-10,-5);g.bezierCurveTo(-11,-17,11,-17,10,-5);g.quadraticCurveTo(0,-12,-10,-5);g.closePath();ink(g,o.hair||'#2B1D1A',k,1.3*lw);for(const s of[-1,1])for(let i=0;i<4;i++)leaf(g,s*(10-i*2.6),-6-i*2.5,6,s>0?-2.3-i*.12:-.84+i*.12,.4,{k,s:'#7C9A5C'},'#7C9A5C')},
 /* a cocked hat, worn across */
 bicorne(g,k){g.beginPath();g.moveTo(-17,-7);g.bezierCurveTo(-11,-10,-10,-21,0,-21);g.bezierCurveTo(10,-21,11,-10,17,-7);g.quadraticCurveTo(0,-12,-17,-7);g.closePath();ink(g,'#26222C',k,1.5*lw);g.beginPath();g.moveTo(-15,-8);g.quadraticCurveTo(0,-13,15,-8);st(g,1*min(lw,1.8),'#C9A04C');dot(g,4,-15,1.8,'#A3402F')},
 wig(g,k,o){const c=o.hc||'#D9CDB4',C=tone(c);for(const s of[-1,1]){g.beginPath();g.moveTo(0,-13);g.bezierCurveTo(s*13,-15,s*15,-4,s*13,4);g.bezierCurveTo(s*17,12,s*15,20,s*10,20);g.bezierCurveTo(s*8,12,s*9,2,s*8.8,-3);g.quadraticCurveTo(s*6,-8.6,0,-9);g.closePath();ink(g,c,k,1.3*lw);for(const y of[-2,5,12]){g.beginPath();g.arc(s*12,y,2.4,0,PI);st(g,.7*min(lw,1.6),C.d)}}},
 cap(g,k,o){const c=o.hc||'#7E2230';g.beginPath();g.moveTo(-13,-7);g.bezierCurveTo(-15,-14,-8,-18,1,-17.4);g.bezierCurveTo(11,-18,16,-12,12,-7);g.quadraticCurveTo(0,-11.6,-13,-7);g.closePath();ink(g,c,k,1.4*lw);body(g,[[[8,-14,1],[14,-19,1.8],[19,-17,.5]]],o.hb||'#F1E6CC',k,.6*lw)},
 bare(g,k,o){const H=o.hair||'#2B1D1A';g.beginPath();g.moveTo(-10,-3);g.bezierCurveTo(-12.6,-18,12.6,-18,10,-3);g.bezierCurveTo(8.6,-9.6,3,-10.6,-2,-10);g.bezierCurveTo(-6,-9.6,-8.8,-7,-10,-3);g.closePath();ink(g,H,k,1.3*lw)},
 veil(g,k,o){const c=o.hc||'#F1E6CC',C=tone(c);for(const s of[-1,1]){g.beginPath();g.moveTo(0,-17);g.bezierCurveTo(s*14,-18,s*13,0,s*14,12);g.bezierCurveTo(s*18,26,s*20,34,s*17,44);g.lineTo(s*9,40);g.bezierCurveTo(s*11,20,s*9.6,8,s*9.4,-4);g.quadraticCurveTo(s*7,-10,0,-11);g.closePath();ink(g,c,k,1.3*lw);line(g,smp([[s*11,-4,0],[s*12,14,0],[s*15,36,0]],4));st(g,.7*min(lw,1.6),C.d)}for(let i=-3;i<=3;i++)dot(g,i*2.7,-10.6+abs(i)*.75,.9,'#D0A345')}
};
const head=(g,k,o)=>{face(g,k,o);(HAT[o.hat||'bare'])(g,k,o)};
const hand=(g,k,[x,y,r=0,s=1],sk)=>{const S=tone(sk||SKIN);at(g,x,y,r,[1,s],g=>{g.beginPath();g.moveTo(-4.4,-3.2);g.bezierCurveTo(0,-4.8,5,-4.2,8.6,-2);g.bezierCurveTo(10.6,-.6,10,1.6,7.4,2.6);g.bezierCurveTo(3,4.4,-1.6,4.2,-4.4,3.2);g.closePath();ink(g,S.m,k,1.3*lw);if(lw<2.1){for(const[y0,y1]of[[-1.7,-1.5],[.1,.2],[1.7,1.6]]){line(g,[[2.6,y0],[8.8,y1]]);st(g,.5,S.o)}body(g,[[[-1.6,-2.6,1.3],[2.4,-4.4,1.2],[5.6,-4,.8]]],S.l,S.o,.4)}})};
/* sleeve: the arm in one piece, a fold at the elbow, a cuff, the hand */
const arm=(g,k,c,A,o)=>{const C=tone(c),[P,H]=A,e=P[P.length-1],q=P[P.length-2];if(H)hand(g,k,H,o.skin);body(g,[P],c,k,1.1*lw);if(lw<2.6){const m=P[1];line(g,smp([[P[0][0]*.5+m[0]*.5+m[2]*.4,P[0][1]*.5+m[1]*.5,0],[m[0]+m[2]*.2,m[1]-1,0],[m[0]*.6+e[0]*.4,m[1]*.6+e[1]*.4,0]],4));st(g,.9*min(lw,1.5),C.d);line(g,smp([[P[0][0]-m[2]*.4,P[0][1]+6,0],[m[0]-m[2]*.5,m[1]-3,0]],4));st(g,.9*min(lw,1.5),C.l)}
 const a=atan2(e[1]-q[1],e[0]-q[0]);at(g,e[0],e[1],a,1,g=>{g.beginPath();g.rect(-1.8,-e[2]-.4,3.6,e[2]*2+.8);ink(g,o.cuff||C.l,k,.9*lw)})};
const flip=A=>[A[0].map(([x,y,r])=>[-x,y,r]),A[1]&&[-A[1][0],A[1][1],PI-(A[1][2]||0),-(A[1][3]||1)]];
const neck=(g,k,o)=>{const S=tone(o.skin||SKIN);poly(g,[[-5,7],[5,7],[6.4,19],[0,25],[-6.4,19]]);ink(g,S.m,k,1.2*lw);if(lw<2.1){poly(g,[[-5,9],[5,9],[2,14],[-3,14]]);g.fillStyle=S.d;g.fill()}};
/* folds of cloth: dark and light lines that follow the fall */
const folds=(g,C,L)=>{for(const[P,d]of L){line(g,smp(P.map(([x,y])=>[x,y,0]),5));st(g,(d?1.5:1.1)*min(lw,1.7),d?C.d:C.l)}};
const chest=(g,k,o,C,D,y1)=>{const N=()=>{g.beginPath();g.moveTo(-7,13);g.bezierCurveTo(-16,17,-24,18,-24.6,30);g.bezierCurveTo(-21,42,-19,52,-19,y1);g.lineTo(19,y1);g.bezierCurveTo(19,52,21,42,24.6,30);g.bezierCurveTo(24,18,16,17,7,13);g.quadraticCurveTo(0,17,-7,13);g.closePath()};N();ink(g,C.m,k,1.8*lw);g.save();N();g.clip();g.fillStyle=C.d;g.globalAlpha=.55;g.beginPath();g.moveTo(9,12);g.quadraticCurveTo(12,40,8,y1);g.lineTo(26,y1);g.lineTo(27,12);g.closePath();g.fill();g.globalAlpha=1;folds(g,C,[[[[-14,22],[-13,36],[-9,y1]],1],[[[-17,24],[-16.6,38],[-14,y1]],0],[[[14,24],[14,38],[11,y1]],1]]);
 // the under-robe shows between the lapels
 if(o.c2){poly(g,[[-6.4,13],[-7.4,18],[2.4,y1],[6,y1],[7.4,18],[6.4,13],[0,24]]);ink(g,D.m,k,1.1*lw);line(g,[[-7,13],[-7.4,18],[2,y1]]);st(g,2*min(lw,1.6),o.trim||C.l);line(g,[[7,13],[7.4,18],[5.6,y1]]);st(g,2*min(lw,1.6),o.trim||C.l)}
 if(o.dots&&lw<3)for(let y=22;y<y1;y+=9)for(let x=-20;x<21;x+=8)if(abs(x)>6)rosette(g,x+(y%2?3:0),y,1.9,5,{k:C.d,a:o.dots,b:o.dots,c:o.dots,s:o.dots,t2:o.dots,i:C.l,g:C.m,d:C.d,t:C.l,u:C.d},0,0);g.restore()};
const sash=(g,k,o,y,w)=>{const c=o.sash;if(!c)return;const C=tone(c);g.beginPath();g.moveTo(-w,y-3.6);g.quadraticCurveTo(0,y-1,w,y-3.6);g.lineTo(w,y+3.4);g.quadraticCurveTo(0,y+6.4,-w,y+3.4);g.closePath();ink(g,c,k,1.2*lw);if(lw<2.6){g.beginPath();g.moveTo(-w,y);g.quadraticCurveTo(0,y+2.8,w,y);st(g,.8*min(lw,1.5),C.d)}};
const REST=[[[-20,25,6.4],[-28,45,6.8],[-15,60,5.4]],[-8,61,.12,1]];
const MAN={
 stand(g,o,k){const C=tone(o.c),D=tone(o.c2||o.c),L=o.len||144;if(o.long)mane(g,k,o.hair||'#2B1D1A',o.long);
  for(const s of[-1,1]){g.beginPath();g.moveTo(s*3,L+1);g.bezierCurveTo(s*4,L+8,s*16,L+8,s*22,L+3);g.bezierCurveTo(s*17,L+1,s*12,L-4,s*3,L-3);g.closePath();ink(g,o.shoe||'#5A3324',k,1.3*lw)}
  const R=()=>{g.beginPath();g.moveTo(-18,50);g.bezierCurveTo(-21,80,-29,118,-28,L-3);g.quadraticCurveTo(0,L+5,28,L-3);g.bezierCurveTo(29,118,21,80,18,50);g.closePath()};R();ink(g,C.m,k,1.8*lw);g.save();R();g.clip();g.fillStyle=C.d;g.globalAlpha=.5;poly(g,[[9,50],[13,L+6],[32,L+6],[24,50]]);g.fill();g.globalAlpha=1;
  poly(g,[[-2,56],[-9,L+6],[9,L+6],[3,56]]);ink(g,D.m,k,1.1*lw);if(lw<2.6)folds(g,D,[[[[0,66],[-3,110],[-4,L]],1],[[[2,70],[3,110],[4,L]],1]]);
  folds(g,C,[[[[-9,60],[-14,100],[-17,L]],1],[[[-13,62],[-20,104],[-23,L]],0],[[[-5,62],[-10,100],[-12.5,L]],0],[[[8,60],[13,100],[15,L]],1],[[[12,64],[19,104],[22,L]],1]]);
  g.beginPath();g.moveTo(-32,L-7);g.quadraticCurveTo(0,L+1,32,L-7);st(g,3.2*min(lw,1.3),o.trim||C.l);if(o.dots&&lw<3)for(let y=70;y<L-8;y+=11)for(let x=-24;x<25;x+=9)if(abs(x)>8)rosette(g,x+(y%2?3:-1),y,2,5,{k:C.d,a:o.dots,b:o.dots,c:o.dots,s:o.dots,t2:o.dots,i:C.l,g:C.m,d:C.d,t:C.l,u:C.d},0,0);g.restore();
  neck(g,k,o);chest(g,k,o,C,D,58);sash(g,k,o,56,19.6);if(o.sash){const S=tone(o.sash);poly(g,[[3,59],[10,60],[12,88],[5,90]]);ink(g,o.sash,k,1*lw);line(g,[[7,62],[8.4,87]]);st(g,.7*min(lw,1.5),S.d)}if(o.back)o.back(g,k);
  const A=o.A||[REST,flip(REST)];arm(g,k,o.sl||o.c,A[0],o);arm(g,k,o.sl||o.c,A[1],o);if(o.hold)o.hold(g,k);head(g,k,o)},
 /* cross-legged on the ground, knees wide: the lap ends at 98 */
 sit(g,o,k){const C=tone(o.c),D=tone(o.c2||o.c);if(o.long)mane(g,k,o.hair||'#2B1D1A',o.long);
  const R=()=>{g.beginPath();g.moveTo(-17,52);g.bezierCurveTo(-30,60,-52,72,-52,87);g.bezierCurveTo(-52,99,-30,99,0,98);g.bezierCurveTo(30,99,52,99,52,87);g.bezierCurveTo(52,72,30,60,17,52);g.closePath()};R();ink(g,C.m,k,1.8*lw);g.save();R();g.clip();g.fillStyle=C.d;g.globalAlpha=.45;poly(g,[[12,50],[24,100],[56,102],[56,60]]);g.fill();g.globalAlpha=1;
  g.beginPath();g.moveTo(-3,54);g.bezierCurveTo(-12,72,-22,86,-20,102);g.lineTo(20,102);g.bezierCurveTo(22,86,12,72,5,54);g.closePath();ink(g,D.m,k,1.1*lw);
  folds(g,C,[[[[-18,60],[-34,72],[-45,88]],1],[[[-14,62],[-27,76],[-34,94]],0],[[[-10,64],[-20,80],[-24,97]],1],[[[18,60],[34,72],[45,88]],1],[[[14,62],[27,76],[34,94]],1],[[[-50,84],[-36,92],[-22,94]],0]]);if(lw<2.6)folds(g,D,[[[[-2,62],[-7,80],[-8,97]],1],[[[3,62],[7,80],[9,97]],1]]);if(o.dots&&lw<3)for(let y=62;y<96;y+=10)for(let x=-46;x<47;x+=9)if(abs(x)>20)rosette(g,x+(y%4?3:-1),y,2,5,{k:C.d,a:o.dots,b:o.dots,c:o.dots,s:o.dots,t2:o.dots,i:C.l,g:C.m,d:C.d,t:C.l,u:C.d},0,0);g.restore();
  neck(g,k,o);chest(g,k,o,C,D,60);sash(g,k,o,57,19.6);const K=[[[-20,25,6.4],[-31,46,6.8],[-33,66,5.4]],[-35,74,1.35,1]],A=o.A||[K,flip(K)];if(o.back)o.back(g,k);arm(g,k,o.sl||o.c,A[0],o);arm(g,k,o.sl||o.c,A[1],o);if(o.hold)o.hold(g,k);head(g,k,o)},
 /* in the saddle, seen from the side: the seat is at 0,62 */
 ride(g,o,k){const C=tone(o.c),D=tone(o.c2||o.c);body(g,[[[0,58,9],[13,72,8],[10,94,5]]],o.leg||T(o.c,-.08),k,1.2*lw);body(g,[[[9,97,4],[18,101,3]]],o.shoe||'#5A3324',k,1.1*lw);if(o.back)o.back(g,k);neck(g,k,o);chest(g,k,o,C,D,64);sash(g,k,o,58,19.4);const A=o.A||[[[[-20,25,6.4],[-20,46,6.6],[2,54,5]],[8,54,0,1]],[[[20,25,6.2],[28,42,6],[34,50,4.8]],[39,52,.2,1]]];arm(g,k,o.sl||o.c,A[0],o);arm(g,k,o.sl||o.c,A[1],o);if(o.hold)o.hold(g,k);head(g,k,o)},
 /* officer to the waist, as in a studio photograph: high collar, epaulettes, broad ribbon, belt with tassels */
 bust(g,o,k){const C=tone(o.c),G='#C9A04C',GL=tone(G),S=tone(o.skin||SKIN),Y=o.y1||130;neck(g,k,o);
  const R=()=>{g.beginPath();g.moveTo(-9,17);g.bezierCurveTo(-18,24,-34,23,-41,32);g.bezierCurveTo(-46,44,-40,60,-35,78);g.bezierCurveTo(-34,92,-38,106,-42,Y);g.lineTo(42,Y);g.bezierCurveTo(38,106,34,92,35,78);g.bezierCurveTo(40,60,46,44,41,32);g.bezierCurveTo(34,23,18,24,9,17);g.closePath()};R();ink(g,C.m,k,2);g.save();R();g.clip();g.fillStyle=C.d;g.globalAlpha=.6;g.beginPath();g.moveTo(16,16);g.bezierCurveTo(26,50,14,90,24,Y);g.lineTo(50,Y);g.lineTo(50,16);g.closePath();g.fill();g.globalAlpha=1;
  for(const[P,d]of[[[[-30,30],[-26,50],[-29,72]],0],[[[-34,34],[-31,54],[-33,74]],1],[[[30,30],[27,50],[29,72]],1],[[[-20,90],[-25,108],[-27,Y]],0],[[[-8,90],[-11,108],[-12,Y]],1],[[[10,92],[13,110],[14,Y]],1],[[[22,90],[27,108],[29,Y]],0]]){line(g,smp(P.map(([x,y])=>[x,y,0]),6));st(g,1.5,d?C.d:C.l)}
  line(g,smp([[-1,24,0],[-2,60,0],[-1,Y,0]]));st(g,1,k);for(let y=30;y<Y;y+=10)for(const x of o.row||[-10]){dot(g,x-.4,y+.5,2.1,k);dot(g,x-.4,y,1.7,G);dot(g,x-.9,y-.5,.6,GL.h)}
  if(o.rib){const[a,b,c]=o.rib,bd=(w0,w1,q)=>{poly(g,[[-31+w0,20],[-31+w1,20],[29+w1-4,80],[29+w0-4,80]]);g.fillStyle=q;g.fill()};bd(-1.2,16.2,k);bd(0,15,a);bd(4.4,10.8,b);if(c)for(const x of[1.4,13.2])bd(x,x+.8,c)}g.restore();
  // epaulettes with their fringe
  for(const s of[-1,1])at(g,s*32,26.4,s*.3,1,g=>{for(let i=-6;i<=6;i++){line(g,[[i*1.7,1],[i*1.9+s*1.6,7.4]]);st(g,1.5,i%2?GL.d:GL.l)}g.beginPath();g.ellipse(0,0,12,4.4,0,0,TAU);ink(g,G,k,1.3);g.beginPath();g.ellipse(0,0,8.6,2.5,0,0,TAU);st(g,.9,GL.o)});
  // collar
  g.beginPath();g.moveTo(-8.8,11.4);g.quadraticCurveTo(0,17.4,8.8,11.4);g.lineTo(10.4,19);g.quadraticCurveTo(0,25.4,-10.4,19);g.closePath();ink(g,o.col||G,k,1.3);g.beginPath();g.moveTo(-9.2,14.6);g.quadraticCurveTo(0,20.8,9.2,14.6);st(g,.9,GL.o);for(const s of[-1,1])for(let i=0;i<3;i++)dot(g,s*(3+i*2.6),18.2-i*1.1,.7,GL.h);
  for(const[x,y,r,t]of o.med||[])at(g,x,y,0,1,g=>{for(let i=0;i<10;i++)at(g,0,0,i*TAU/10,1,g=>{petal(g,r,r*.24);ink(g,t?'#F1E6CC':G,k,.5)});circ(g,0,0,r*.42);ink(g,t?'#A3202B':'#F1E6CC',k,.6);dot(g,0,0,r*.2,G)});
  if(o.belt){g.beginPath();g.moveTo(-35,82);g.quadraticCurveTo(0,89,35,82);g.lineTo(35.6,91);g.quadraticCurveTo(0,98,-35.6,91);g.closePath();ink(g,G,k,1.4);for(const q of[2.9,5.8]){g.beginPath();g.moveTo(-35,82+q);g.quadraticCurveTo(0,89+q,35,82+q);st(g,.8,GL.o)}rosette(g,0,89.4,5,8,{k,a:'#F1E6CC',b:'#A3202B',c:G,s:G,t2:G,i:'#FFF6DE',g:G,d:GL.d,t:G,u:G},0,0);for(const[x,l]of[[9,14],[16,18]]){line(g,smp([[4,93,0],[x-1,99,0],[x,93+l,0]]));st(g,2.2,k);st(g,1.2,G);at(g,x,93+l,0,1,g=>{poly(g,[[-3,0],[3,0],[4.6,14],[-4.6,14]]);ink(g,G,k,1);for(let i=-3;i<=3;i++){line(g,[[i*.8,2],[i*1.3,13.6]]);st(g,.6,GL.o)}circ(g,0,0,2.6);ink(g,GL.l,k,.8)})}}
  if(o.back)o.back(g,k);
  for(const s of[-1,1]){const P=[[s*35,36,8.4],[s*42.6,64,9],[s*35.6,92,7.6]];hand(g,k,s<0?[-30,101,.9,1]:[30,101,PI-.9,-1],o.skin);body(g,[P],o.c,k,1.3);line(g,smp([[s*32,42,0],[s*40,66,0],[s*35,84,0]]));st(g,1.3,C.d);line(g,smp([[s*41,40,0],[s*51,62,0],[s*46,78,0]]));st(g,1.3,s<0?C.l:C.d);for(const q of[-6,0,6]){line(g,smp([[s*42+q*.6,64+q,0],[s*47,66+q*.8,0]]));st(g,.9,C.d)}at(g,s*36.4,93,s>0?2.1:1.04,1,g=>{g.beginPath();g.rect(-6,-8.6,9,17.2);ink(g,G,k,1.2);for(const x of[-3.4,-.6]){line(g,[[x,-8.4],[x,8.4]]);st(g,.8,GL.o)}for(let i=-2;i<=2;i++)dot(g,1.2,i*3.2,.7,GL.h)})}
  if(o.hold)o.hold(g,k);head(g,k,o)}
};
const man=(g,x,y,z,o)=>{const l0=lw;lw=max(1,.42/z);g.save();g.translate(x,y);g.scale((o.flip?-1:1)*z,z);MAN[o.pose||'stand'](g,o,o.k||'#1A1014');g.restore();lw=l0};

/* ---- plants and things ---- */
/* a split arabesque leaf from 0,0 along +x, l long */
const split=(g,l,c,k,i,f=1)=>{const z=l/31;g.save();g.scale(z,z*f);body(g,[[[0,0,.8],[8,-3,2.6],[18,-3,4.3],[27,1,3],[31,7,1.1],[28,10,.5]],[[9,-2,2.2],[12,4,2.6],[9,8,1.7],[6,7,.7]],[[15,-5,3],[20,-11,2],[26,-12,.6]]],c,k,1/z*.8);if(i){g.beginPath();g.moveTo(3,-1);g.bezierCurveTo(12,-6,24,-4,28,5);st(g,1/z*.7,i);dot(g,19,-2,1.2,i);dot(g,13,-1.5,1,i)}g.restore()};
const cypress=(g,h,p,c,b)=>{const w=h*.15,F=tone(c);body(g,[[[0,0,h*.02],[0,-h*.12,h*.016]]],b||p.c,p.k,.7);at(g,0,-h*.06,-Q,1,g=>{g.beginPath();g.moveTo(0,0);g.bezierCurveTo(h*.02,-w*1.25,h*.4,-w*1.3,h*.94,0);g.bezierCurveTo(h*.4,w*1.3,h*.02,w*1.25,0,0);ink(g,F.d,p.k,1.4);g.save();g.clip();for(let i=0;i<11;i++){const x=h*(.02+i*.082);for(let j=-3;j<=3;j++)at(g,x,(j+(i%2)*.5)*w*.36,j*.09,1,g=>{petal(g,h*.1,h*.022);g.fillStyle=(i+j)%2?F.l:F.m;g.fill()})}for(let i=0;i<5;i++)rosette(g,h*(.12+i*.15),(i%2?1:-1)*w*.22*(1-i*.13),h*.022+.5,5,p,0,i%3);g.restore()})};
/* a tree in blossom: S-shaped stem, boughs to both sides */
const tree=(g,h,p,o={})=>{const c=o.c||p.s,R=rng(o.seed||3),B=[],F=[],n=o.n||7,X=t=>sin(t*5.2)*h*.05*(o.sway??1);B.push(Array.from({length:8},(_,i)=>[X(i/7),-h*.9*i/7,h*(.026-.02*i/7)]));
 for(let i=0;i<n;i++){const t=.2+.62*i/n,s=i%2?1:-1,l=h*(.34-.2*t+(i%3)*.035)*(o.wide||1),x=X(t),y=-h*.9*t,u=h*(.1+R()*.08);B.push([[x,y,h*.012],[x+s*l*.45,y-u*.15,h*.009],[x+s*l,y-u,h*.006],[x+s*l*.86,y-u-h*.075,h*.003]],[[x+s*l*.5,y-u*.2,h*.007],[x+s*l*.62,y+h*.02,h*.005],[x+s*l*.82,y+h*.035,h*.003]]);F.push([x+s*l*.86,y-u-h*.075,1],[x+s*l*.82,y+h*.035,2]);if(i%2)F.push([x+s*l*.4,y-u*.15-h*.045,0])}
 F.push([X(1),-h*.93,1]);if(!o.bare)body(g,[[[0,0,h*.026],[-h*.03,h*.012,h*.016],[-h*.09,h*.016,h*.004]],[[0,0,h*.026],[h*.03,h*.012,h*.016],[h*.09,h*.016,h*.004]]],c,p.k,.7);body(g,B,c,p.k,.6);
 for(const q of B.slice(1))for(const k of[1,2]){const[x,y]=q[k],s=q[2][0]>q[0][0]?1:-1,e=k==1?-1:1;leaf(g,x,y,h*.085,(s>0?-.4:PI+.4)+e*s*(.7+R()*.5),e*s*.7,p,R()<.5?p.s:p.t2)}for(const s of[-1,1])for(const t of[.3,.55,.8])leaf(g,X(t),-h*.9*t,h*.075,-Q+s*.8,s*.8,p,p.t2);
 F.forEach(([x,y,b],i)=>{if(o.pom&&b!=0){pom(g,x,y,h*.04+1,-Q+(R()-.5),p,o.pom)}else rosette(g,x,y,h*(b==1?.047:.036)+.7,b==1?8:6,o.P||p,R()*3,o.v??[0,0,2][i%3])})};
const pom=(g,x,y,r,rot,p,c)=>at(g,x,y,rot,1,g=>{for(const s of[-1,1,0])at(g,r*.7,0,s*.55,1,g=>{ogee(g,r*(s?.82:.92),r*.2,0);ink(g,T(c,.09),p.k,.9)});circ(g,0,0,r);ink(g,tone(c).d,p.k,1);circ(g,-r*.05,0,r*.78);g.fillStyle=c;g.fill();ogee(g,r*.6,r*.42,-r*.6);ink(g,ivory(p),p.k,.5);for(let i=0;i<5;i++)dot(g,-r*.35+i*r*.17,(i%2-.5)*r*.3,r*.1,c)});
/* the shawl leaf: a drop with a bent tip */
const boteh=(g,x,y,z,rot,s,p,c,i,o={})=>at(g,x,y,rot,[z/30*s,z/30],g=>{const sh=f=>{g.beginPath();g.moveTo(0,17*f);g.bezierCurveTo(-13*f,17*f,-15*f,3*f,-9*f,-6*f);g.bezierCurveTo(-5*f,-13*f,1*f,-17*f,9*f,-16*f);g.bezierCurveTo(14*f,-15*f,13*f,-9*f,8*f,-10*f);g.bezierCurveTo(4*f,-10*f,6*f,-5*f,10*f,0);g.bezierCurveTo(16*f,9*f,10*f,17*f,0,17*f)};
 sh(1);ink(g,tone(c).d,p.k,2);sh(.93);g.fillStyle=c;g.fill();for(let k=0;k<15;k++){const a=k/15*TAU;dot(g,cos(a)*10.3-.3,sin(a)*(sin(a)<0?8.5:10.6)+4,.9,ivory(p))}sh(.66);ink(g,i,p.k,.8);rosette(g,0,5,5.2,8,o.P||p,0,o.v||0);rosette(g,-1.5,-3.6,2.9,6,o.P||p,0,1);leaf(g,1,-6,7,-1,.6,p,p.s)});
const VASE=[[0,18],[7,18],[8,16],[5,13],[9,9],[14,1],[12,-7],[6,-12],[5,-16],[8,-20],[0,-20]];
const vase=(g,z,p,c,c2)=>{g.save();g.scale(z,z);body(g,[-1,1].map(s=>[[s*6,-14,1.2],[s*15,-15,1.5],[s*18,-7,1.6],[s*13,0,1.2]]),c2,p.k,.8);spline(g,[...VASE,...VASE.slice(1,-1).reverse().map(([x,y])=>[-x,y])],1);ink(g,tone(c).d,p.k,1.8);g.save();g.clip();g.fillStyle=c;g.fillRect(-13,-18,20,40);g.fillStyle=c2;g.fillRect(-20,-6,40,1.6);g.fillRect(-20,6,40,1.6);g.fillRect(-20,-14,40,1.4);for(let i=-2;i<=2;i++)rosette(g,i*5.6,.4,2.7,6,p,0,i%2?1:0);for(let i=-3;i<=3;i++)dot(g,i*3,10,.8,ivory(p));g.restore();g.restore()};

/* ---- borders: each stripe is one cell, laid a whole number of times, with its own corner piece ---- */
/* b: {w, u, f ground, fn(g,u,w,i,e), kinds, cor(g,w), e:[edge colours]} ; the outside of the carpet is up.
   e tells fn which end of the cell lies at a corner (-1 left, 1 right, 2 both): there `end(e,s)` leaves out the figure that two cells share, which would be cut in half.
   mid: 1  the sides run from the middle of one corner figure to the middle of the next, so that the corner figure takes the place of the shared one;
   without it they run between the corner squares, and tie: [colour] leads the stem on into the corner */
const end=(e,s)=>e==2||e==s;
const band=function*(g,c,X,Y,b,p){const w=b.w,vis=(x,y,r)=>abs(x)<c.vx+r&&abs(y)<c.vy+r;g.fillStyle=b.f;g.fillRect(-X,-Y,2*X,w);g.fillRect(-X,Y-w,2*X,w);g.fillRect(-X,-Y,w,2*Y);g.fillRect(X-w,-Y,w,2*Y);
 const cq=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,d])=>[a*(X-w/2),d*(Y-w/2)]),sq=(g,x,y)=>under(g,x-w/2,y-w/2,w,w,{t:T(b.f,.05),u:T(b.f,-.05)},1,.9);
 if(b.fn){const N=b.kinds||1,old=[2*(X-w),2*(Y-w)],lens=b.mid?[2*X-w,2*Y-w]:old,num=s=>{const l=(b.tx?old:lens)[s%2];let n=max(1,round(l/b.u));if(N==2&&n%2==0)n+=n*b.u>l?-1:1;return max(1,n)},made=new Map(),at0=[X,Y];
  // every length has its own cells: the figures keep their shape, only the way between them gives
  const mk=(s,i,e)=>{const k=[s%2,i,e].join();let q=made.get(k);if(!q){const u=lens[s%2]/num(s);made.set(k,q=cell(u+.6/K,w,g=>{if(b.un)under(g,-u/2,-w/2,u+1,w,{t:T(b.f,.05),u:T(b.f,-.05)},i+2,.9);b.fn(g,u,w,i,e)}))}return q};
  if(b.mid&&b.un)for(const[x,y]of cq)if(vis(x,y,w))sq(g,x,y);
  for(const s of b.mid?[0,2,1,3]:[0,1,2,3]){const l=lens[s%2],D=(s%2?X:Y)-w/2,n=num(s);g.save();
   if(b.mid&&s%2){/* the short sides are laid over the long ones up to the diagonal */const h=at0[1],d=(s==1?1:-1);g.beginPath();g.moveTo(d*X,-h);g.lineTo(d*X,h);g.lineTo(d*(X-w),h-w);g.lineTo(d*(X-w),w-h);g.closePath();g.clip();g.fillStyle=b.f;g.fillRect(d>0?X-w-1:-X-1,-h,w+2,2*h);if(b.un)for(const[x,y]of cq)if(x*d>0&&vis(x,y,w))sq(g,x,y)}
   for(let i=0;i<n;i++){const t=-l/2+(i+.5)*l/n,[x,y]=[[t,-D],[D,t],[-t,D],[-D,-t]][s];if(!vis(x,y,b.u))continue;g.save();g.translate(x,y);g.rotate(s*Q);mk(s,i%N,n==1?2:i==0?-1:i==n-1?1:0).lay(g,0,0);g.restore()}g.restore();if(w>20)yield}
  /* writing is laid apart: panels are counted from the right end of the upper side, round to the left, below from the right again */
  if(b.tx){let q=0;for(const s of[0,3,2,1]){const l=lens[s%2],D=(s%2?X:Y)-w/2,n=num(s);for(let i=0;i<n;i++,q++){const t=l/2-(i+.5)*l/n,[x,y]=[[t,-D],[D,t],[t,D],[-D,-t]][s];if(!vis(x,y,b.u))continue;g.save();g.translate(x,y);g.rotate([0,Q,0,-Q][s]);b.tx(g,q,s,i,n);g.restore()}yield}}
  if(b.cor){const k=cell(w,w,g=>{if(b.un&&!b.mid)sq(g,0,0);if(b.tie)for(const P of[[[0,0],[w/2+1,0]],[[0,0],[0,w/2+1]]]){line(g,P);st(g,b.tie[1]||1.9,p.k);st(g,b.tie[2]||1,b.tie[0])}b.cor(g,w)});cq.forEach(([x,y],s)=>{if(!vis(x,y,w))return;g.save();g.translate(x,y);g.rotate(s*Q);k.lay(g,0,0);g.restore()})}}
 g.lineJoin='miter';for(const[d,l,q]of[[0,1.5,p.k],[w,1.5,p.k],...(b.e?[[1.3,.9,b.e],[w-1.3,.9,b.e]]:[])]){g.beginPath();g.rect(-X+d,-Y+d,2*(X-d),2*(Y-d));st(g,l,q)}yield};
const inner=(c,L)=>{const s=L.reduce((a,b)=>a+b.w,0);return{...c,x:c.X-s,y:c.Y-s,fx:min(c.X-s,c.vx),fy:min(c.Y-s,c.vy)}};
const rim=function*(g,c,L,p){let X=c.X,Y=c.Y;for(const b of L){if(X-b.w<c.vx||Y-b.w<c.vy)yield*band(g,c,X,Y,b,p);X-=b.w;Y-=b.w}};
const B={
 line:(w,f)=>({w,f}),
 ros:(w,f,p,v=0,e)=>({w,f,e,u:w*1.7,kinds:2,fn(g,u,w,i,e){for(const s of[-1,1]){leaf(g,s*u*.5,0,w*.42,s>0?PI:0,.3*s,p,p.s)}for(const s of[-1,1])if(!end(e,s))dot(g,s*u*.5,0,w*.08,ivory(p));rosette(g,0,0,w*.36,w>10?8:6,p,0,i?(v+1)%3:v)},cor(g,w){rosette(g,0,0,w*.38,8,p,0,v)}}),
 dots:(w,f,p,c)=>({w,f,u:w*1.1,fn(g,u,w){dot(g,0,0,w*.24,c)},cor(g,w){dot(g,0,0,w*.24,c)}}),
 tooth:(w,f,c,p)=>({w,f,u:w*1.1,fn(g,u,w){poly(g,[[-u/2,-w/2],[-u*.24,-w/2],[-u*.24,-w*.12],[-u*.1,-w*.12],[0,w*.34],[u*.1,-w*.12],[u*.24,-w*.12],[u*.24,-w/2],[u/2,-w/2]]);ink(g,c,p.k,.7)},cor(g,w){dot(g,0,0,w*.22,c)}}),
 bar:(w,A,p)=>({w,f:A[0],u:w*2.2,fn(g,u,w){A.forEach((c,i)=>{g.fillStyle=c;const z=u/A.length;poly(g,[[-u/2+i*z,-w/2],[-u/2+i*z+z,-w/2],[-u/2+i*z+z,w/2],[-u/2+i*z,w/2]]);g.fill()})}}),
 /* small winding vine */
 vine:(w,f,p,v=0,e)=>({w,f,e,tie:[p.s],u:w*2.6,fn(g,u,w){const q=[];for(let i=0;i<=24;i++)q.push([(i/24-.5)*u,sin(i/24*TAU)*w*.2]);line(g,q);st(g,1.9,p.k);st(g,1,p.s);for(const s of[-1,1]){for(const e of[-1,1])leaf(g,s*u*.25+e*w*.3,-s*w*.12*-1,w*.36,(e>0?0:PI)-s*e*.6,.7*s*e,p,e>0?p.s:p.t2);rosette(g,s*u*.25,-s*w*.08,w*.26,8,p,0,s>0?v:(v+1)%3);dot(g,s*u*.47,-s*w*.28,w*.06,ivory(p))}},cor(g,w){rosette(g,0,0,w*.34,8,p,0,v)}}),
 /* the wide border: palmette and rosette on two stems that cross */
 main:(w,f,p,o={})=>({w,f,e:o.e,un:1,mid:1,u:w*(o.u||2.3),fn(g,u,w,i,z){for(const s of[1,-1]){const q=[];for(let i=0;i<=30;i++)q.push([(i/30-.5)*u,s*cos(i/30*TAU)*w*.29]);line(g,q);st(g,2.2,p.k);st(g,1.2,s>0?p.s:p.t2);for(let i=2;i<29;i+=3){if(i%15<2||(i>12&&i<18)||(end(z,-1)&&i<6)||(end(z,1)&&i>24))continue;const[x,y]=q[i],a=atan2(q[i+1][1]-q[i-1][1],q[i+1][0]-q[i-1][0]),e=i%2?1:-1;leaf(g,x,y,w*.15,a+e*.9,-e*.8,p,[p.s,p.t2,p.c][i%3])}}
   for(const s of[-1,1]){for(const e of[-1,1]){leaf(g,s*w*.1,e*w*.06,w*.34,(s>0?0:PI)+e*s*.75,.8*e*s,p,p.s);if(!end(z,s))rosette(g,s*u*.5,e*w*.31,w*.13,8,p,0,e>0?1:2);rosette(g,s*u*.25,e*w*.02-e*w*.36,w*.075,6,p,0,2)}if(!end(z,s))rosette(g,s*u*.5,0,w*.17,10,p,0,o.v2??1)}
   palmette(g,0,w*.05,w*.37,-Q,p,o.v||0);dot(g,0,w*.38,w*.045,ivory(p))},cor(g,w){for(let i=0;i<4;i++)leaf(g,0,0,w*.5,PI/4+i*Q,.4,p,i%2?p.s:p.t2);rosette(g,0,0,w*.32,12,p,0,o.v2??0)}}),
 /* long cartouches and rounds */
 cart:(w,f,c1,c2,p,o={})=>{const O=(q,u)=>{const a=u*.36-(1-q)*w*.9,b=q*w*.34;return[[-a,0],[-a*.93,-b*.55],[-a*.8,-b*.6],[-a*.74,-b],[a*.74,-b],[a*.8,-b*.6],[a*.93,-b*.55],[a,0],[a*.93,b*.55],[a*.8,b*.6],[a*.74,b],[-a*.74,b],[-a*.8,b*.6],[-a*.93,b*.55]]};
  return{w,f,e:o.e,tx:o.tx,un:1,mid:1,u:w*(o.u||3.2),fn(g,u,w,i,z){poly(g,O(1,u));ink(g,p.k,p.k,2.4);g.fillStyle=o.r||p.a;g.fill();poly(g,O(.91,u));ink(g,c1,p.k,.9);const P=o.P||p;
   if(!o.tx)for(const s of[-1,1]){const l=u*.3;scroll(g,s*2,0,s>0?-.7:PI+.7,20*w/30,s*.11,P.s,1.5);scroll(g,s*l*.42,w*.1,s>0?-.6:PI+.6,20*w/30,s*.13,P.s,1.4);scroll(g,s*l*.5,-w*.12,s>0?.7:PI-.7,15*w/30,-s*.13,P.t2,1.3);rosette(g,s*l*.52,0,w*.12,8,P,0,1);rosette(g,s*l*.92,0,w*.08,6,P,0,2);leaf(g,s*l*.2,0,w*.22,s>0?-.5:PI+.5,s*.7,P,P.s);leaf(g,s*l*.2,0,w*.22,s>0?.5:PI-.5,-s*.7,P,P.t2)}if(!o.tx)rosette(g,0,0,w*.17,8,P,0,0);
   for(const s of[-1,1])if(!end(z,s))at(g,s*u/2,0,0,1,g=>{circ(g,0,0,w*.3);ink(g,o.r||p.a,p.k,1.2);circ(g,0,0,w*.26);ink(g,c2,p.k,.7);rosette(g,0,0,w*.19,8,p,0,o.v||0)});for(const s of[-1,1])for(const e of[-1,1])leaf(g,s*u*.42,e*w*.35,w*.24,s*e>0?PI*(s>0?1:0)+.2:PI*(s>0?1:0)-.2,.6,p,p.s)},cor(g,w){circ(g,0,0,w*.4);ink(g,o.r||p.a,p.k,1.4);circ(g,0,0,w*.35);ink(g,c2,p.k,.7);for(let i=0;i<8;i++)leaf(g,0,0,w*.33,i*PI/4,.3,p,i%2?p.s:p.t2);rosette(g,0,0,w*.2,10,p,0,0)}}},
 /* gold split leaves closing round palmettes, head up and head down (silk Kashan) */
 frames:(w,f,p,c,o={})=>({w,f,e:o.e,un:1,u:w*1.05,kinds:2,fn(g,u,w,i,z){const e=i?1:-1;g.save();g.scale(1,-e);for(const s of[-1,1]){g.beginPath();g.moveTo(s*u*.5,w*.02);g.quadraticCurveTo(s*u*.42,w*.42,0,w*.34);st(g,1.6,p.k);st(g,.8,p.s);body(g,[[[0,-w*.42,.6],[s*w*.12,-w*.34,w*.05],[s*w*.32,-w*.16,w*.075],[s*w*.33,w*.12,w*.07],[s*w*.2,w*.29,w*.045],[s*w*.1,w*.25,w*.02]],[[s*w*.35,-w*.02,w*.05],[s*w*.43,w*.1,w*.03],[s*w*.4,w*.2,w*.01]]],c,p.k,.9);line(g,smp([[s*w*.1,-w*.33,0],[s*w*.3,-w*.14,0],[s*w*.31,w*.12,0],[s*w*.2,w*.27,0]]));st(g,.7,tone(c).o);if(!end(z,s)){rosette(g,s*u*.5,-w*.34,w*.085,6,p,0,1);rosette(g,s*u*.5,w*.34,w*.09,6,p,0,2);rosette(g,s*u*.5,0,w*.11,8,p,0,0)}}palmette(g,0,w*.08,w*.27,-Q,p,o.v??i);g.restore()},cor(g,w){for(let i=0;i<4;i++)at(g,0,0,PI/4+i*Q,1,g=>{leaf(g,0,0,w*.52,0,0,p,c)});rosette(g,0,0,w*.3,12,p,0,0)}}),
};
/* ---- fields ---- */
const cut=(k,O,gap=8)=>{trace(k,O);k.fill();if(gap)bands(k,O,[[gap*2,'#000']])};
const fld=(c,P,o,allow,deny)=>field(ceil(c.fx)+3,ceil(c.fy)+3,k=>{k.fillStyle='#000';if(allow)allow(k);else k.fillRect(0,0,c.fx+3,c.fy+3);k.globalCompositeOperation='destination-out';k.fillRect(c.x-2,0,999,999);k.fillRect(0,c.y-2,999,999);if(deny)deny(k)},P,o);
const quad=function*(g,l){for(const a of[1,-1])for(const b of[1,-1]){g.save();g.scale(a,b);yield*play(g,l,90);g.restore();yield}};
const fill=(g,O,f,s=5,d=1)=>{trace(g,O);g.fillStyle=f;g.fill();g.save();g.clip();let a=0,b=0;for(const[x,y]of O){a=max(a,abs(x));b=max(b,abs(y))}under(g,-a,-b,2*a,2*b,{t:T(f,.05),u:T(f,-.05)},s,d);g.restore()};
const ground=(g,c,f,s=3,d=1)=>{g.fillStyle=f;g.fillRect(-c.fx-1,-c.fy-1,2*c.fx+2,2*c.fy+2);under(g,-c.fx-1,-c.fy-1,2*c.fx+2,2*c.fy+2,{t:T(f,.045),u:T(f,-.045)},s,d)};
const shift=(O,x,y,z=1)=>O.map(([a,b])=>[a*z+x,b*z+y]);
const lobed=(a,b,n,d,e=.6)=>Array.from({length:288},(_,i)=>{const t=i/288*TAU,r=1-d+d*abs(cos(t*n/2))**e;return[a*r*sin(t),-b*r*cos(t)]});
const eight=(r,q=.41421)=>[[-r*q,-r],[r*q,-r],[r,-r*q],[r,r*q],[r*q,r],[-r*q,r],[-r,r*q],[-r,-r*q]];
/* every carpet is woven through here. turn: it may lie on its side where the picture stands upright */
const weave2=(id,fa,en,from,like,tones,dyes,draw,turn=1)=>{designs[id]={fa,en,from,type:id,like,tone:tones,dyes,draw:function*(g,w,h,p,o){const{cx,cy}=o,whole=!!o.full&&abs(cx-w/2)<3&&abs(cy-h/2)<3&&w>h,S=whole?h/453:max(.75,o.L/100),c={v:o.v,whole,vx:max(cx,w-cx)/S,vy:max(cy,h-cy)/S,dir:w-cx>=cx?1:-1};
  c.X=whole?c.vx:max(226,c.vx);c.Y=whole?c.vy:max(226,c.vy);g.fillStyle=p.g;g.fillRect(0,0,w,h);g.save();g.translate(cx,cy);g.scale(S,S);if((typeof turn=='function'?turn(o.v):turn)&&c.Y>c.X){g.rotate(Q);[c.X,c.Y,c.vx,c.vy]=[c.Y,c.X,c.vy,c.vx]}
  const it=draw(g,p,c);for(;;){const k0=K;zoom(k0*S);let r;try{r=it.next()}finally{zoom(k0)}if(r.done)break;yield}g.restore();yield}}};
/* a field drawn z times larger, its cells prepared at that size: so whole rows and columns fill the frame. The field is measured in its own units */
const near=function*(g,z,c,fn){g.save();g.scale(z,z);const it=fn({...c,x:c.x/z,y:c.y/z,fx:c.fx/z,fy:c.fy/z,vx:c.vx/z,vy:c.vy/z});for(;;){const k0=K;zoom(k0*z);let r;try{r=it.next()}finally{zoom(k0)}if(r.done)break;yield}g.restore()};
/* field first, clipped to its place; the borders are laid over its edge */
const clipIn=(g,c)=>{g.beginPath();g.rect(-c.x,-c.y,2*c.x,2*c.y);g.clip()};
const sickle=(g,l,c,k,p,s=1)=>{const A=[],Z=[],n=11,X=t=>l*.5*(1-cos(t*2.5))*.9,Y=t=>-s*l*.62*sin(t*2.5)*.9;for(let i=0;i<=n;i++){const t=i/n,x=X(t),y=Y(t),d=.01,a=atan2(Y(t+d)-Y(t-d),X(t+d)-X(t-d)),w=l*.078*sin(PI*t**.7)+.2,m=w*1.5;A.push([x+sin(a)*w*.7*s*-1*-1,y-cos(a)*w*.7*s]);if(i<n){A.push([X(t+.07)+sin(a)*m*s,Y(t+.07)-cos(a)*m*s])}Z.push([x-sin(a)*w*s,y+cos(a)*w*s])}
 poly(g,[...A,...Z.reverse()]);g.lineJoin='round';ink(g,c,k,2);line(g,Array.from({length:12},(_,i)=>[X(.06+i/12.6),Y(.06+i/12.6)]));st(g,.9,k);for(let i=1;i<8;i++){const t=i/8.4+.03;rosette(g,X(t),Y(t),l*.028+(i%2?.6:0),i%2?6:5,p,0,i%3)}};
const fight=(g,p,c1,m,c2,sp)=>{at(g,-2,12,.14,[-1.05,1.05],g=>BEAST.deer(g,c2,p.k,'#D9A89A',sp,1));at(g,2,-10,.2,1,g=>BEAST.lion(g,c1,p.k,m,m?0:sp))};
const zoo=(p,A)=>({lion:beast('lion',74,48,.85,A[0],p.k,A[3]),leo:beast('lion',74,48,.85,A[1],p.k,0,p.k),deer:beast('deer',74,66,.8,A[1],p.k,A[3],p.b),goat:beast('deer',74,66,.8,A[2],p.k,A[0],p.g,1),hare:beast('hare',44,34,.9,A[1],p.k),bird:beast('bird',52,34,.72,A[2],p.k,A[0],A[1]),fight:cell(84,74,g=>at(g,0,2,0,.98,g=>fight(g,p,A[0],A[3],A[1],p.b))),fight2:cell(84,74,g=>at(g,0,2,0,.98,g=>fight(g,p,A[1],0,A[2],p.g))),phoe:beast('phoenix',96,76,.85,A[2],p.k,A[1],A[0]),drag:beast('dragon',84,64,.9,A[2],p.k,A[1],A[3])});
const corners=function*(g,c,O,f,P,rm,sd=3){lay4(g,(a,b)=>{g.save();g.translate(c.x,c.y);trace(g,O);g.restore();g.fillStyle=f;g.fill();g.save();g.clip();under(g,c.x-200,c.y-200,200,200,{t:T(f,.05),u:T(f,-.05)},3);g.restore()});if(c.x-90<c.vx&&c.y-90<c.vy){const w=130,h=112,F=field(w,h,k=>{k.save();k.fillStyle='#000';k.translate(w,h);trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[14,'#000']]);k.restore()},P,{sym:0,seed:sd,scale:.62,ox:w,oy:h});yield;lay4(g,()=>{g.save();g.translate(c.x-w,c.y-h);F.forEach(z=>z(g));g.restore()});yield}lay4(g,()=>{g.save();g.translate(c.x,c.y);bands(g,O,rm);g.restore()});yield};
const saw=(g,l,w,c,c2,k,p,n=7)=>{const S=(z,x0,x1)=>{const A=[[x0,0]];for(let i=0;i<n;i++){const t=(i+.5)/n,m=w*z*(1-abs(t*2-.85)**1.7*.8),X=x0+(x1-x0)*t,d=(x1-x0)/n;A.push([X-d*.35,-m*.62],[X+d*.42,-m],[X+d*.42,-m*.62])}A.push([x1,0]);return[...A,...A.slice(1,-1).reverse().map(([x,y])=>[x,-y])]};g.lineJoin='miter';poly(g,S(1,0,l));ink(g,c,k,2);poly(g,S(.52,l*.1,l*.88));ink(g,c2,k,.9);line(g,[[l*.05,0],[l*.9,0]]);st(g,1,k);for(let i=1;i<n-1;i++)gul(g,l*(.08+i/n*.86),0,w*.16+.6,p,i%3)};
const apal=(g,r,p,C)=>{const Z=(z,n,q)=>{const P=[];for(let i=0;i<=n*2;i++){const a=-Q+(-1+i/n)*2.25,R=r*z*(i%2?q:1)*(1-.16*abs(i/n-1));P.push([cos(a)*R,sin(a)*R+r*.12])}P.push([r*.2*z,r*.62*z+r*.12],[-r*.2*z,r*.62*z+r*.12]);return P};g.lineJoin='miter';for(const s of[-1,1])at(g,s*r*.16,r*.62,0,[s,1],g=>at(g,0,0,-.15,1,g=>saw(g,r*.85,r*.2,C[3],C[2],p.k,p,5)));
 /* claws: angular petals, longest at the head, each with a second dye and a stem inside */
 poly(g,Z(.8,9,.9));ink(g,C[0],p.k,2);for(let i=5;i>=0;i--)for(const s of i?[-1,1]:[1])at(g,0,r*.2,-Q+s*i*.42,1,g=>{const l=r*(1.16-.055*i-(i==5?.12:0)),w=r*.155;poly(g,[[r*.2,-w*.5],[l*.62,-w],[l*.8,-w*1.05],[l,0],[l*.8,w*1.05],[l*.62,w],[r*.2,w*.5]]);ink(g,i%2?C[2]:C[0],p.k,1.6);poly(g,[[r*.3,-w*.2],[l*.68,-w*.5],[l*.86,0],[l*.68,w*.5],[r*.3,w*.2]]);ink(g,i%2?C[0]:C[1],p.k,.8)});
 poly(g,Z(.6,6,.8));ink(g,C[1],p.k,1.6);poly(g,Z(.5,6,.8));ink(g,C[2],p.k,1);for(const s of[-1,1])astem(g,[[0,r*.36],[s*r*.2,r*.12],[s*r*.2,-r*.08]],C[3],p.k,1);poly(g,[[0,-r*.3],[r*.13,-r*.06],[r*.08,r*.26],[-r*.08,r*.26],[-r*.13,-r*.06]]);ink(g,C[0],p.k,1);gul(g,0,0,r*.1,p,1);for(const s of[-1,1])gul(g,s*r*.2,-r*.12,r*.07+.4,p,0)};
const astem=(g,P,c,k,w=1.8)=>{line(g,P);g.lineJoin='miter';st(g,w+1.6,k);st(g,w,c)};
const arch=(w,y0,y1,n=3)=>{const P=[[w,y0]],h=y0-y1;for(let i=0;i<n;i++){const t0=i/n,t1=(i+1)/n,x0=w*(1-t0**1.35),x1=w*(1-t1**1.35)+(i==n-1?0:0),a=y0-h*(1-(1-t0)**1.25)*.86,b=y0-h*(1-(1-t1)**1.25)*.86;for(let k=1;k<=8;k++){const t=k/8,u=1-t,mx=(x0+x1)/2+w*.12,my=(a+b)/2-h*.11;P.push([u*u*x0+2*u*t*mx+t*t*x1,u*u*a+2*u*t*my+t*t*b])}}P.push([w*.05,y1+h*.07],[0,y1]);return P};
nich=(w,yb,y0,y1,n)=>{const A=arch(w,y0,y1,n);return[[-w,yb],...A.map(([x,y])=>[-x,y]),...A.slice(0,-1).reverse(),[w,yb]]};
const herati=(a,b,f,p,o={})=>cell(2*a,2*b,g=>{g.fillStyle=f;g.fillRect(-a-1,-b-1,2*a+2,2*b+2);if(a>20)under(g,-a,-b,2*a,2*b,{t:T(f,.045),u:T(f,-.045)},3,.7);const z=a/24,A=a*.66,E=b*.66;
 for(const s of[1,.78]){poly(g,[[0,-E*s],[A*s,0],[0,E*s],[-A*s,0]]);g.lineJoin='miter';if(s==1)st(g,2*z+.6,p.k);st(g,(s==1?1.2:.7)*z,s==1?p.s:p.t2)}
 lay4(g,()=>{if(o.geo){at(g,a*.2,b*.94,-.62,1,g=>saw(g,a*.86,a*.15,p.a,p.b,p.k,p,5))}else{const c=o.l||p.a;leaf(g,a*.16,b*.9,a*.84,-.72,.95,p,c);if(!o.few)leaf(g,a*.3,b*.66,a*.4,-.7,.8,p,p.t2)}const F=(x,y,r,v)=>o.geo?gul(g,x,y,r*1.05,p,v):rosette(g,x,y,r,r*K>7?8:6,p,0,v);F(a,b,a*.27,0);F(a*.36,b*.2,a*.09+.3,2);F(a*.18,b*.38,a*.08+.3,1);F(a*.52,b*.18,a*.07+.3,0);F(a*.84,b*.62,a*.08+.3,2);F(a*.62,b*.9,a*.09+.3,1)});
 for(const s of[-1,1]){if(o.geo){gul(g,s*A,0,a*.17,p,2);gul(g,0,s*E,a*.17,p,2);gul(g,s*a,0,a*.15,p,1);gul(g,0,s*b,a*.15,p,1)}else{palmette(g,s*A,0,a*.19+.5,s>0?0:PI,p,2);palmette(g,0,s*E,a*.19+.5,s*Q,p,2);rosette(g,s*a,0,a*.14,8,p,0,1);rosette(g,0,s*b,a*.14,8,p,0,1)}}
 o.geo?gul(g,0,0,a*.29,p,o.v||0):rosette(g,0,0,a*.27,10,p,0,o.v||0)});
const tileIn=(g,c,R,C,a,b,ox=0,oy=0,half)=>{const[x0,y0,x1,y1]=R;g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();const mx=(x0+x1)/2+ox,my=(y0+y1)/2+oy,ni=ceil((x1-x0)/2/a)+1,nj=ceil((y1-y0)/2/b)+1;for(let j=-nj;j<=nj;j++)for(let i=-ni;i<=ni;i++){const x=mx+i*a,y=my+j*b;if(abs(x)>c.vx+a||abs(y)>c.vy+b)continue;if(half&&(i+j)%2)continue;(Array.isArray(C)?C[((half?(abs(i)+abs(j)*3):(i+j*2))%C.length+C.length)%C.length]:C).lay(g,x,y,1.002,1.002)}g.restore()};
const boxed=function*(g,c,R,L,p){const[x0,y0,x1,y1]=R;g.save();g.translate((x0+x1)/2,(y0+y1)/2);yield*rim(g,{X:(x1-x0)/2,Y:(y1-y0)/2,vx:1e4,vy:1e4},L,p);g.restore()};
const wave=(g,P,f,k)=>{g.beginPath();smp(P.map(([x,y])=>[x,y,0]),8).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(P[P.length-1][0],400);g.lineTo(P[0][0],400);g.closePath();ink(g,f,k,1.8)};
const hill=(g,x0,x1,y,h,f,p,sd,n=5)=>{const R=rng(sd),P=[];for(let i=0;i<=n*2;i++)P.push([x0+(x1-x0)*i/n/2,y-(i%2?h*(.6+R()*.5):h*(.1+R()*.2))]);wave(g,P,f,p.k);g.save();g.clip();for(let j=1;j<4;j++){g.beginPath();smp(P.map(([x,q])=>[x,q+j*5+2,0]),6).forEach(([x,q],i)=>i?g.lineTo(x,q):g.moveTo(x,q));st(g,1.1,T(f,j%2?.07:-.06))}for(let i=0;i<(x1-x0)/11;i++){const x=x0+R()*(x1-x0),q=y+10+R()*70;for(const s of[-1,0,1])leaf(g,x,q,5,-Q+s*.6,s*.5,p,p.s);if(R()<.6)rosette(g,x,q-6,2.4,5,p,0,i%3)}g.restore()};
const pav=(g,w,h,p,o={})=>{const f=o.f||'#3F9AA0';g.fillStyle=p.k;g.fillRect(-w/2-1,-h-1,w+2,h+2);g.fillStyle=f;g.fillRect(-w/2,-h,w,h);const P=on(p,f,{b:'#27407C',c:'#D0A345',s:'#F1E6CE'});for(let y=-h+7,j=0;y<0;y+=12,j++)for(let x=-w/2+7;x<w/2;x+=12)at(g,x,y,0,1,g=>{poly(g,[[0,-5],[5,0],[0,5],[-5,0]]);ink(g,(j+round(x/12))%2?'#27407C':'#D0A345',p.k,.7);rosette(g,0,0,2.6,6,P,0,0)});
 const A=nich(w*.28,0,-h*.45,-h*.84,3);trace(g,A);ink(g,'#F1E6CE',p.k,4);trace(g,A.map(([x,y])=>[x*.84,y*.93]));ink(g,o.d||'#862B2B',p.k,1.4);g.fillStyle=p.k;g.fillRect(-w/2-4,-h-6,w+8,7);g.fillStyle='#B98A45';g.fillRect(-w/2-3,-h-5,w+6,5)};
/* ------------------------------------------------ more tools */
/* a pot of dyes; the lighter and darker ground are mixed from the ground */
const pot=(k,f,g,d,a,b,c,s,t2,i)=>({k,f,g,t:T(g,.045),u:T(g,-.045),d,a,b,c,s,t2,i});
/* the same quarter four times, or, for a picture that stands upright, a half twice */
const halves=function*(g,c,P,o,deny){const w=ceil(c.fx)+3,h=2*ceil(c.fy)+4,F=field(w,h,k=>{k.fillStyle='#000';k.fillRect(0,0,w,h);k.globalCompositeOperation='destination-out';k.translate(0,h/2);k.fillRect(0,-h/2,.8,h);k.fillRect(c.x-2,-h/2,99,h);k.fillRect(0,c.y-2,w,99);k.fillRect(0,-c.y-97,w,99);if(deny)deny(k)},P,{sym:0,ox:0,oy:h/2,...o});yield;for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,-h/2);yield*play(g,F,120);g.restore()}};
const holes=(k,L)=>{for(const[x,y,a,b=a]of L){k.beginPath();k.ellipse(x,y,a,b,0,0,TAU);k.fill()}};
/* figures that stand upright on both sides of the middle, above and below it: [cell, x, y, size] */
const stand=(g,L)=>{for(const[q,x,y,s=1,both=1]of L)for(const a of x?[1,-1]:[1])for(const b of y&&both?[1,-1]:[1])q.lay(g,a*x,b*y,a*s,s)};
/* a pointed leaf standing on x, y; a scalloped oval; arms resting on the knees */
const ogeeUp=(g,x,y,l,w,c,k)=>at(g,x,y,-Q,1,g=>{ogee(g,l,w,0);ink(g,c,k,.8)});
const polar2=(a,b,n)=>Array.from({length:288},(_,i)=>{const t=i/288*TAU,r=.93+.07*abs(cos(t*n/2))**.6;return[a*r*sin(t),-b*r*cos(t)]});
const K0=[[[-20,25,6.4],[-31,46,6.8],[-33,66,5.4]],[-35,74,1.35,1]];
const quadDo=(g,fn)=>{for(const a of[1,-1])for(const b of[1,-1]){g.save();g.scale(a,b);fn(a,b);g.restore()}};
const bandsOpen=(g,P,L)=>{line(g,P);g.lineJoin='miter';g.miterLimit=4;for(const[w,c]of L)st(g,w,c)};
/* a row of shawl leaves, all leaning one way */
const botehB=(w,f,p,c,i,o={})=>({w,f,e:o.e,un:1,u:w*.92,fn(g,u,w,n){boteh(g,0,w*.02,w*.74,0,1,p,Array.isArray(c)?c[n%c.length]:c,i,{v:o.v||0});dot(g,-u/2,-w*.3,w*.05,p.s);dot(g,u/2,-w*.3,w*.05,p.s)},kinds:o.kinds||1,cor(g,w){rosette(g,0,0,w*.36,12,p,0,0)}});
/* great flowers and palmettes standing by themselves on a winding stem with bent leaves between them */
const flora=(w,f,p,o={})=>({w,f,e:o.e,un:1,mid:1,u:w*(o.u||2.7),fn(g,u,w,i,z){const q=[];for(let j=0;j<=30;j++)q.push([(j/30-.5)*u,sin(j/30*TAU)*w*.24]);line(g,q);st(g,2.4,p.k);st(g,1.3,p.s);
  for(const s of[-1,1]){leaf(g,s*u*.4,s*w*.12,w*.5,s>0?-2.5:.65,-.9,p,o.l||p.t2);leaf(g,s*u*.13,s*w*.18,w*.36,s>0?-.9:2.2,.9,p,p.s);leaf(g,s*u*.33,s*w*.22,w*.26,s>0?.4:PI+.4,.8,p,p.s);if(!end(z,s))rosette(g,s*u*.5,0,w*.3,12,p,0,o.v2??0);rosette(g,s*u*.3,-s*w*.34,w*.085,6,p,0,2);rosette(g,s*u*.16,-s*w*.37,w*.07,6,p,0,1)}palmette(g,0,w*.04,w*.36,-Q,p,o.v||0)},cor(g,w){for(let i=0;i<4;i++)leaf(g,0,0,w*.5,PI/4+i*Q,.4,p,i%2?p.s:p.t2);rosette(g,0,0,w*.33,12,p,0,o.v2??0)}});
/* ------------------------------------------------ the angular drawing of the villages */
/* a quarter of an outline, from the right tip to the lowest point, made whole; and a slanting line turned into stairs */
const full4=q=>[...q,...q.slice(0,-1).reverse().map(([x,y])=>[-x,y]),...q.slice(1).map(([x,y])=>[-x,-y]),...q.slice(1,-1).reverse().map(([x,y])=>[x,-y])];
const stair=(q,u=4,first=1)=>{const o=[q[0]];for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[c,d]=q[i];if(abs(a-c)<u*1.2||abs(b-d)<u*1.2){o.push([c,d]);continue}const n=max(1,round(min(abs(a-c),abs(b-d))/u));for(let j=0;j<n;j++){const x0=a+(c-a)*j/n,y0=b+(d-b)*j/n,x1=a+(c-a)*(j+1)/n,y1=b+(d-b)*(j+1)/n;o.push(first?[x1,y0]:[x0,y1],[x1,y1])}}return o};
/* a star of eight points in one line */
const starPoly=(g,r,f,k)=>{poly(g,Array.from({length:16},(_,i)=>{const a=i*PI/8,R=r*(i%2?.765:1);return[cos(a)*R,sin(a)*R]}));g.lineJoin='miter';ink(g,f,k,1.5)};
/* the points of a lozenge with stepped sides round x, 0 */
const stairLoz=(x,a,b,u)=>full4(stair([[a,0],[0,b]],u)).map(([X,Y])=>[X+x,Y]);
/* small figures set evenly along an outline, turned with it */
const along2=(g,O,step,fn)=>{const l=O.map((a,i)=>{const b=O[(i+1)%O.length];return hypot(b[0]-a[0],b[1]-a[1])}),G=l.reduce((a,b)=>a+b,0),n=2*round(G/step/2),d=G/n;let q=d/2,i=0;O.forEach((a,j)=>{const b=O[(j+1)%O.length],r=atan2(b[1]-a[1],b[0]-a[0]);while(q<l[j]&&i<n){const f=q/l[j];at(g,a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,r,1,g=>fn(g,i));i++;q+=d}q-=l[j]})};
const lines=(g,O,L)=>{trace(g,O);g.lineJoin='miter';g.miterLimit=4;for(const[w,c]of L)st(g,w,c)};
/* a flower with corners: eight blunt petals round an eight-sided heart */
const vrose=(g,x,y,r,p,C)=>at(g,x,y,0,1,g=>{g.lineJoin='miter';for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{poly(g,[[r*.3,-r*.14],[r*.72,-r*.3],[r,-r*.2],[r,r*.2],[r*.72,r*.3],[r*.3,r*.14]]);ink(g,i%2?C[1]:C[0],p.k,min(1.2,r*.14))});if(r>5){poly(g,eight(r*.52));ink(g,C[2]||p.g,p.k,min(1.1,r*.12))}if(r>8)for(let i=0;i<4;i++)at(g,0,0,i*Q,1,g=>{poly(g,[[r*.14,0],[r*.28,-r*.09],[r*.44,0],[r*.28,r*.09]]);g.fillStyle=C[0];g.fill()});poly(g,eight(r*.2));g.fillStyle=C[3]||C[0];g.fill()});
/* a bent leaf in three straight cuts, and a sprig with a bud */
const vleaf=(g,x,y,l,a,s,c,k)=>at(g,x,y,a,[1,s],g=>{poly(g,[[0,0],[l*.28,-l*.2],[l*.62,-l*.24],[l*.7,-l*.36],[l*.82,-l*.2],[l,-l*.26],[l*.92,0],[l*.6,l*.06],[l*.3,l*.04]]);g.lineJoin='miter';ink(g,c,k,min(1.1,l*.09));line(g,[[l*.1,-l*.03],[l*.45,-l*.1],[l*.84,-l*.12]]);st(g,min(.7,l*.05),T(c,okl(c)[0]>.6?-.2:.16))});
/* flowers sown evenly over a quarter and tied with stems that turn at angles.
   kinds, from large to small: { r, n tries, sp distance, node: tied with stems, gap, off: never on an axis, fn(g,x,y,i,angle,axis) } */
const sow=(W,H,mask,kinds,o={})=>{W=ceil(W);H=ceil(H);const R=rng(o.seed||3),g=ctx(cnv(W,H));mask(g);const d=g.getImageData(0,0,W,H).data,a=new Uint8Array(W*H),low=[],top=[],N=[],sym=o.sym!==0;for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>90?0:1;const base=a.slice();
 const at1=(x,y,A=a)=>{if(sym){x=abs(x);y=abs(y)}x=floor(x);y=floor(y);return x<0||y<0||x>=W||y>=H?1:A[y*W+x]},free=(x,y,r)=>{if(at1(x,y))return 0;for(const q of[r*.5,r])for(let i=0;i<14;i++)if(at1(x+q*cos(i*TAU/14),y+q*sin(i*TAU/14)))return 0;return 1},mark=(x,y,r)=>{for(let j=max(0,floor(y-r));j<=min(H-1,y+r);j++)for(let i=max(0,floor(x-r));i<=min(W-1,x+r);i++)if((i-x)**2+(j-y)**2<=r*r)a[j*W+i]=1};
 const way=(A,B)=>{const dx=B[0]-A[0],dy=B[1]-A[1],m=min(abs(dx),abs(dy)),sx=dx<0?-1:1,sy=dy<0?-1:1;return R()<.5?[A,[A[0]+sx*m,A[1]+sy*m],B]:[A,[B[0]-sx*m,B[1]-sy*m],B]};
 kinds.forEach((k,z)=>{const mine=[];for(let t=0,m=k.n*W*H/4500;t<m;t++){let x=R()*W,y=R()*H,ax=0;const e=k.r+(k.gap??2);if(sym){if(x<e){if(x>e*.7||k.off)continue;x=0;ax=1}if(y<e){if(y>e*.7||k.off)continue;y=0;ax|=2}}if(!free(x,y,e)||mine.some(q=>hypot(q[0]-x,q[1]-y)<(k.sp||0)))continue;mark(x,y,k.r+(k.gap??2)*.5);mine.push([x,y]);const i=mine.length+floor(R()*2),an=ax==1?Q:ax==2?0:floor(R()*8)*PI/4;top.push(g=>k.fn(g,x,y,i,an,ax));if(k.node)N.push([x,y,k.r])}
  if(k.node&&!(kinds[z+1]&&kinds[z+1].node)){const done=new Set();N.forEach((A,i)=>{const nb=N.map((B,j)=>[hypot(B[0]-A[0],B[1]-A[1]),j]).filter(q=>q[1]!=i&&q[0]<(o.reach||70)).sort((a,b)=>a[0]-b[0]).slice(0,3);let c=0;for(const[,j]of nb){const id=min(i,j)*999+max(i,j);if(done.has(id)||c>1)continue;const P=way(A,N[j]);let ok=1;const S=[];for(let e=1;e<P.length&&ok;e++){const n=ceil(hypot(P[e][0]-P[e-1][0],P[e][1]-P[e-1][1])/2)||1;for(let q=0;q<=n;q++){const x=P[e-1][0]+(P[e][0]-P[e-1][0])*q/n,y=P[e-1][1]+(P[e][1]-P[e-1][1])*q/n;if(at1(x,y,base)||N.some((M,m)=>m!=i&&m!=j&&hypot(M[0]-x,M[1]-y)<M[2]+1)){ok=0;break}S.push([x,y])}}if(!ok)continue;done.add(id);c++;S.forEach(([x,y])=>mark(x,y,1.6));low.push(g=>astem(g,P,o.stem||'#6E6A3A',o.k||'#1A1014',o.lw||1.1))}})}});return[...low,...top]};
/* the narrow stripes: a stem that turns at angles with a bud in every bend; small blocks */
const vguard=(w,f,p,C)=>({w,f,kinds:2,u:w*1.8,fn(g,u,w,i){const e=i?-1:1;astem(g,[[-u/2,e*w*.24],[-u*.3,e*w*.24],[u*.02,-e*w*.24],[u/2,-e*w*.24]],p.s,p.k,w*.09);poly(g,[[-u*.16,-e*w*.3],[-u*.02,-e*w*.12],[-u*.16,e*w*.06],[-u*.3,-e*w*.12]]);g.lineJoin='miter';ink(g,C[i],p.k,.9);poly(g,[[u*.2,e*w*.3],[u*.34,e*w*.12],[u*.42,e*w*.34]]);ink(g,C[2]||p.t2,p.k,.7)},cor(g,w){vrose(g,0,0,w*.34,p,[C[0],C[1],f])}});
const blocks=(w,A,p)=>({w,f:A[0],u:w*2.4*A.length/2,fn(g,u,w){A.forEach((c,i)=>{const z=u/A.length;g.fillStyle=c;g.fillRect(-u/2+i*z,-w/2,z+.3,w);g.fillStyle=p.k;g.fillRect(-u/2+i*z-.35,-w/2,.7,w)})},cor(g,w){g.fillStyle=A[1];g.fillRect(-w/2,-w/2,w,w)}});
/* the usual seeds between large flowers, for `sow` */
const seeds=(p,C,z=1)=>[{r:6.6*z,n:150,sp:22*z,node:1,gap:2,fn:(g,x,y,i)=>vrose(g,x,y,6.4*z,p,[C[i%C.length],C[(i+1)%C.length],p.g])},{r:5.6*z,n:260,sp:11.5*z,gap:1,off:1,fn:(g,x,y,i,a)=>vleaf(g,x-cos(a)*6*z,y-sin(a)*6*z,12.5*z,a,i%2?1:-1,[p.s,p.t2,C[2%C.length]][i%3],p.k)},{r:3.4*z,n:300,sp:8*z,gap:1,fn:(g,x,y,i)=>{g.lineJoin='miter';if(i%3){for(let e=0;e<4;e++)at(g,x,y,e*Q+(i%2?PI/4:0),1,g=>{poly(g,[[.6*z,-1*z],[3.4*z,-1.5*z],[3.4*z,1.5*z],[.6*z,1*z]]);ink(g,C[i%C.length],p.k,.6)})}else{poly(g,[[x,y-3*z],[x+3*z,y],[x,y+3*z],[x-3*z,y]]);ink(g,C[(i+1)%C.length],p.k,.8)}}},{r:1.5*z,n:300,sp:5.4*z,gap:.9,fn:(g,x,y,i)=>{g.fillStyle=C[i%C.length];g.fillRect(x-1.1*z,y-1.1*z,2.2*z,2.2*z)}}];
const sowAll=function*(g,c,mask,kinds,o){const l=sow(c.fx+3,c.fy+3,mask,kinds,o);yield;yield*quad(g,l)};
/* everything black, then what `fn` draws is taken out */
const except=(c,fn)=>k=>{k.fillStyle='#000';k.fillRect(0,0,min(c.fx+3,c.x-1.5),min(c.fy+3,c.y-1.5));k.globalCompositeOperation='destination-out';fn(k)};
const inside=(O,fn,gap=10)=>k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';lines(k,O,[[gap*2,'#000']]);if(fn)fn(k)};
const clear=(k,O,gap=6)=>{trace(k,O);k.fill();lines(k,O,[[gap*2,'#000']])};
/* ============================================================ 1 · Haji Jalili of Tabriz */
weave2('haji-jalili','حاجی جلیلی تبریز','Haji Jalili Tabriz','Tabriz',['https://www.jozan.net/auction-prices/persian-rugs/tabriz/','https://commons.wikimedia.org/wiki/File:Hadji_Jallili_Tabriz_%E2%80%9CTree_of_Life%E2%80%9D,_11ft_7in_x_15ft_0in._Dated_1875.jpg'],['copper','navy'],
 [pot('#21171A','#4A2A22','#A8644B','#2B2832','#E8D8B8','#2B2B3A','#D9A78B','#85805A','#8FA3AB','#F3E9D3'),
  pot('#12141F','#1E2538','#212B45','#171D30','#D9A98A','#A9523A','#E2CFA8','#8E8A62','#7F97A2','#F0E5CC')],
 function*(g,p,c0){const v=c0.v;
 const CU='#B5745C',PALE='#D8B49C',CR='#E6D6B4',DK='#2B2832',cp=on(p,CU,{a:CR,b:DK,c:'#E0B49A',s:'#6E6A4C',t2:'#8FA3AB'}),pp=on(p,PALE,{a:'#A9523A',b:DK,c:CR,s:'#7C7850',t2:'#7F97A2'}),kp=on(p,CR,{a:'#A9523A',b:DK,c:'#D49A7E',s:'#7C7850',t2:'#7F97A2'}),dp=on(p,DK,{a:CR,b:'#C0694A',c:'#D9A78B',s:'#99936A',t2:'#8FA3AB'});
 if(v==0){
  const L=[B.line(3,'#9A4B33'),B.vine(9,PALE,pp,0),B.ros(7,CU,cp,0),B.line(1.6,CR),B.main(32,CU,cp,{u:1.75,v2:0}),B.line(1.6,CR),B.ros(7,DK,dp,0),B.vine(10,PALE,pp,2),B.ros(6,CU,cp,0),B.line(2,DK)],c=inner(c0,L);
  g.save();clipIn(g,c);ground(g,c,DK);yield;
  // the copper field with its scalloped edge, and the dark medallion in it
  const O=contour(c.x-1.5,c.y-1.5,7,.3,1.95),M=contour(118,88,6,.33,1.32),I=contour(50,40,4,.32,1.45),Pt=shift(contour(13,17,3,.3,1.4),0,0),x0=141,sm=c.x/267;
  const Z=zoo(cp,['#E3C79C','#E8D8B8','#9FB0B2','#6E3424']),Z2=zoo(dp,['#D9A78B','#E8D8B8','#8FA3AB','#C0694A']);yield;
  const ph=cell(90,64,g=>BEAST.pheasant(g,'#E8D8B8',p.k,'#D9A78B','#C0694A')),pz=cell(70,60,g=>{g.scale(.8,.8);BEAST.phoenix(g,'#E8D8B8',p.k,'#9FB0B2','#D9A78B')}),tr=cell(70,80,g=>at(g,0,36,0,1,g=>tree(g,68,{...cp,a:CR,b:'#E3C79C'},{c:'#5E3A2A',n:7,seed:6}))),cy=cell(34,70,g=>at(g,0,32,0,1,g=>cypress(g,64,cp,'#4E5648','#5E3A2A')));yield;
  const A=[[Z.fight,172*sm,62,.74,30,23],[Z.lion,96*sm,108,.7,24,16],[Z.deer,34,118,.66,22,19],[Z.goat,204*sm,22,.62,20,17],[Z.hare,66*sm,98,.72,13,9],[tr,214*sm,-1e3,1]].filter(e=>e[2]>-999);
  const T0=[[cy,134*sm,116,.72,10,24]];
  // the dark corners, full of blossom, birds and beasts
  const E=[[Z2.leo,c.x-46,c.y-26,.62,22,15],[Z2.bird,c.x-22,c.y-56,.75,15,11],[Z2.bird,c.x-92,c.y-13,.7,14,10]];
  yield*quad(g,fld(c,dp,{seed:9,scale:.5,big:.6,gap:1.1},null,k=>{cut(k,O,8);holes(k,E.map(([,x,y,,a,b])=>[x,y,a,b]))}));stand(g,E.map(([q,x,y,s])=>[q,x,y,s]));yield;
  fill(g,O,p.g);bands(g,O,[[8,p.k],[6.6,CR],[4.6,p.k],[3.6,'#A9523A'],[1.2,'#E0B49A']]);
  yield*quad(g,fld(c,p,{seed:21,scale:.5,big:.55,gap:1},k=>{trace(k,O);k.fill()},k=>{bands(k,O,[[16,'#000']]);cut(k,M,9);k.save();k.translate(x0,0);cut(k,Pt,5);k.restore();holes(k,[...A,...T0].map(([,x,y,,a,b])=>[x,y,a,b]))}));
  stand(g,T0.map(([q,x,y,s])=>[q,x,y,s]));stand(g,A.map(([q,x,y,s])=>[q,x,y,s]));yield;
  for(const s of[1,-1])at(g,s*x0,0,0,1,g=>{fill(g,Pt,DK);bands(g,Pt,[[4,p.k],[2.6,CR],[.9,p.k]]);palmette(g,-s*2,0,8,s>0?0:PI,dp,0)});
  fill(g,M,DK);bands(g,M,[[9,p.k],[7.4,CR],[5,p.k],[3.8,CU],[1.2,CR]]);
  const N=[[ph,66,27,.62,27,13],[pz,34,62,.66,25,20]];
  yield*quad(g,fld(c,dp,{seed:4,scale:.42,big:0,gap:.7,fill:2},k=>{trace(k,M);k.fill()},k=>{bands(k,M,[[15,'#000']]);cut(k,I,6);holes(k,N.map(([,x,y,,a,b])=>[x,y,a,b]))}));stand(g,N.map(([q,x,y,s])=>[q,x,y,s]));yield;
  fill(g,I,CU);bands(g,I,[[5.4,p.k],[4,CR],[1.5,p.k]]);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{leaf(g,9,0,14,.5,.7,cp,cp.s);palmette(g,i%2?20:27,0,i%2?6:8.5,0,cp,i%2?1:0)});rosette(g,0,0,12,12,cp,0,0);
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){
  // the carpet lies on its side: the arch looks to the right. In here up is up
  const L=[B.line(3,'#A9523A'),B.vine(8,PALE,pp,0),B.ros(7,CU,cp,0),B.vine(8,CR,kp,0),B.ros(7,CU,cp,0),B.main(24,PALE,pp,{u:1.8,v2:1}),B.ros(7,CU,cp,0),B.vine(8,CR,kp,2),B.line(1.6,p.g),botehB(16,p.g,p,'#C98A6C','#E6D6B4'),B.line(1.6,CR)],c=inner(c0,L);
  g.save();clipIn(g,c);ground(g,c,p.g);g.rotate(Q);const W=c.y,H=c.x,q={...c,x:W,y:H,fx:min(W,c.vy),fy:min(H,c.vx)};yield;
  const N0=[...arch(W+2,-H*.1,-H+14,3).slice(0,-5),[W*.035,-H+24],[0,-H+10]],N=[[-W-2,H+30],...N0.map(([x,y])=>[-x,y]),...N0.slice(0,-1).reverse(),[W+2,H+30]],up=k=>{k.beginPath();k.rect(0,-H-20,W+20,2*H+40)};
  const va=cell(64,80,g=>{g.scale(1.15,1.15);vase(g,1.25,p,'#A9523A','#E2CFA8')}),bird=cell(96,60,g=>BEAST.pheasant(g,'#D08A5C',p.k,'#E2CFA8','#A9523A')),b2=cell(52,34,g=>BEAST.bird(g,'#E2CFA8',p.k,'#C98A6C','#A9523A'));yield;
  // the great almond-shaped flower in the middle
  const Al=contour(21,34,5,.24,1.25),big=cell(70,96,g=>{for(let i=0;i<14;i++)at(g,0,4,i*TAU/14,1,g=>{ogee(g,33+8*abs(cos(i*TAU/14-Q)),5,14);ink(g,i%2?'#D9A98A':'#E2CFA8',p.k,1)});fill(g,Al,'#C98A6C');bands(g,Al,[[4.4,p.k],[3,CR],[1.2,p.k]]);const F=field(21,34,k=>{trace(k,shift(Al,0,0));k.fill();k.globalCompositeOperation='destination-out';bands(k,Al,[[8,'#000']])},on(p,'#C98A6C',{a:CR,b:'#A9523A',c:DK,s:'#5E5A3E',t2:'#6E8590'}),{scale:.42,big:0,seed:3,gap:.8});lay4(g,()=>F.forEach(z=>z(g)))});yield;
  const fy=H-8,by=-14,T1=[[W*.36,H*.3],[W*.72,H*.62]];
  // stems that rise from the ground on both sides, winding, with boughs to each side
  const G=[];const grow=(P,w0,n,sd)=>{const q=smp(P.map(([x,y],i)=>[x,y,w0*(1-.8*i/(P.length-1))]),8),R=rng(sd);G.push([P.map(([x,y],i)=>[x,y,w0*(1-.8*i/(P.length-1))])]);for(let i=1;i<=n;i++){const e=floor(q.length*(.16+.8*i/(n+1))),[x,y]=q[e],[X,Y]=q[min(q.length-1,e+1)],a=atan2(Y-y,X-x),s=i%2?1:-1,l=(34-16*i/n)*(.8+R()*.4),b=a+s*(.85+R()*.3),E=[x+cos(b)*l,y+sin(b)*l],m=[x+cos(b-s*.35)*l*.55,y+sin(b-s*.35)*l*.55];if(E[0]<3||E[0]>W-5)continue;G.push([[[x,y,w0*.42*(1-.6*i/n)],[m[0],m[1],w0*.3*(1-.6*i/n)],[E[0],E[1],.5]]]);tips.push([E[0],E[1],4+R()*2.6,i%4,b])}};const tips=[];
  grow([[16,fy],[20,H*.62],[34,H*.36],[22,H*.1],[36,-H*.18],[14,-H*.46],[9,-H*.62]],2.9,13,4);grow([[W*.55,fy],[W*.5,H*.66],[W*.7,H*.4],[W*.52,H*.12],[W*.7,-H*.14],[W*.46,-H*.36]],3,13,9);grow([[W*.88,fy],[W*.86,H*.66],[W*.93,H*.4],[W*.82,H*.12],[W*.92,-H*.06]],2.4,9,13);
  const B0=[[bird,W*.46,by+44,.62,28,13],[b2,W*.3,-H*.36,.8,16,11],[b2,W*.72,H*.3,.72,15,10]];
  yield*halves(g,q,{...p,s:'#8E8A62',t2:'#7F97A2'},{seed:31,scale:.5,big:.35,gap:1},k=>{const h0=0;k.save();k.beginPath();k.rect(0,-H-40,W+60,2*H+80);N.forEach(([x,y],i)=>i?k.lineTo(x,y):k.moveTo(x,y));k.closePath();k.fill('evenodd');k.restore();trace(k,N);k.lineWidth=10;k.strokeStyle='#000';k.stroke();for(const q of G)for(const b of q){bone(k,b);k.lineWidth=2.6;k.stroke();k.fill()}holes(k,[...tips.map(([x,y,r])=>[x,y,r+1.4]),[0,by,31,46],[0,H-34,25,34],...B0.map(([,x,y,,a,b])=>[x,y,a,b])])});yield;
  for(const s of[1,-1]){g.save();g.scale(s,1);body(g,G.flat(),'#C58E68',p.k,.8);for(const[x,y,r,i,b]of tips)i==3?palmette(g,x,y,r*1.25,b,p,1):rosette(g,x,y,r,8,p,0,[0,2,1][i]);for(const[x,w0]of[[16,1],[W*.55,1],[W*.88,.8]]){for(let i=-2;i<=2;i++)leaf(g,x,fy+4,13*w0,-Q+i*.55,i*.3,p,i%2?p.t2:p.s)}g.restore();yield}
  va.lay(g,0,H-28);big.lay(g,0,by);body(g,[[[0,H-52,1.6],[0,H*.4,1.3],[0,by+42,1]]],'#C58E68',p.k,.8);for(const s of[1,-1])for(let i=0;i<4;i++)leaf(g,0,by+54+i*20,15,s>0?-.6:PI+.6,s*.7,p,i%2?p.t2:p.s);
  palmette(g,0,-H*.52,15,-Q,p,0);rosette(g,0,-H*.68,6,8,p,0,2);rosette(g,0,-H*.39,6,8,p,0,0);stand(g,B0.map(([q,x,y,s])=>[q,x,y,-s,0]));yield;
  // the cream spandrels with copper arabesques
  const S=()=>{g.beginPath();g.rect(-W-2,-H-2,2*W+4,H*1.4);N.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()};g.save();S();g.clip('evenodd');g.fillStyle=CR;g.fillRect(-W-2,-H-2,2*W+4,H*1.4);under(g,-W,-H,2*W,H*1.4,{t:T(CR,.03),u:T(CR,-.04)},4,.8);
  const wv=ceil(W)+2,hv=ceil(H*.95),oy=-H,FS=field(wv,hv,k=>{k.fillStyle='#000';k.fillRect(0,0,wv,hv);k.globalCompositeOperation='destination-out';k.fillRect(W-2,0,99,hv);k.fillRect(0,0,wv,2);k.save();k.translate(0,H);trace(k,N);k.fill();k.lineWidth=12;k.stroke();k.restore();for(const[x,y,r]of[[W*.72,26,19],[W*.36,15,12],[W*.86,70,13]]){k.beginPath();k.arc(x,y,r,0,TAU);k.fill()}},kp,{sym:0,seed:12,scale:.5,big:0,gap:1,ox:wv,oy:0});yield;
  for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,oy);FS.forEach(z=>z(g));for(const[x,y,r]of[[W*.72,26,15],[W*.36,15,9],[W*.86,70,10]]){for(const e of[1,-1])for(const f of[0,1])at(g,x+(f?-1:1)*r*.3,y,f?PI-e*.5:e*.5,[1,e*(f?-1:1)],g=>split(g,r*1.5,'#B8694A',p.k,CR));palmette(g,x,y,r*.8,Q*1.4,kp,0)}g.restore()}g.restore();
  trace(g,N);bandsOpen(g,N,[[7,p.k],[5.6,'#A9523A'],[3.6,p.k],[2.6,CR],[.8,p.k]]);
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 2 · Benlian of Tabriz */
/* the small ivory star with which the workshop marked its carpets; what stood in it could not be read, so here it holds a small flower */
const mark=(g,x,y,r,k)=>at(g,x,y,0,1,g=>{poly(g,Array.from({length:16},(_,i)=>{const a=i*PI/8,R=r*(i%2?.74:1);return[cos(a)*R,sin(a)*R]}));ink(g,'#F1E6CE',k,1.2);circ(g,0,0,r*.6);st(g,r*.09,'#2A3F7A');for(let i=0;i<6;i++)at(g,0,0,i*TAU/6+Q,1,g=>{petal(g,r*.46,r*.12,r*.08);g.fillStyle='#2A3F7A';g.fill()});dot(g,0,0,r*.11,'#C6405C')});
/* the flaming palmette of these carpets: a serrated crown round a small calm flower */
const flame=(g,r,p,C,n=11)=>{for(const s of[-1,1]){leaf(g,0,r*.3,r*.95,s>0?.35:PI-.35,-s*.8,p,p.s);leaf(g,0,r*.34,r*.75,s>0?.9:PI-.9,s*.7,p,p.t2)}g.lineJoin='miter';for(const[z,c]of[[1,C[0]],[.7,C[1]]]){const P=[];for(let i=0;i<=n*2;i++){const a=-Q+(i/n-1)*2.3,R=r*z*(i%2?1.08:.72)*(1-.2*abs(i/n-1));P.push([cos(a)*R,sin(a)*R*1.05+r*.1])}P.push([0,r*.52*z+r*.1]);poly(g,P);ink(g,c,p.k,1.3)}ogee2(g,r*.44,C[2],p.k);rosette(g,0,r*.06,r*.2,8,p,0,1)};
const ogee2=(g,r,c,k)=>{at(g,0,r*.7,-Q,1,g=>{ogee(g,r*1.75,r*.62,0);ink(g,c,k,1)})};
weave2('tabriz-benlian','بن‌لیان تبریز','Benlian Tabriz','Tabriz',['https://www.jozan.net/auction-prices/persian-rugs/tabriz/','https://www.farnhamantiquecarpets.com/carpet/9096-antique-benlian-tabriz-carpet/'],['many colours','ivory and rose'],
 [pot('#1B1420','#7A2C34','#C6605C','#1F4A7C','#EFE2C6','#1F4F86','#D9B23E','#6E7E3A','#7DB2BC','#F6ECD6'),
  pot('#1A1836','#2A3F7A','#EFE8D8','#2C3F8C','#D9818F','#C6303C','#8FA6DA','#8C8A2E','#7C8FA6','#FAF4E6')],
 function*(g,p,c0){const v=c0.v;
 if(v==0){const RB='#C75F5E',YE='#D9B23E',bp=on(p,RB,{a:'#F1E3C6',b:'#1F4F86',c:YE,s:'#5E7A3A',t2:'#4F8F78'}),yp=on(p,YE,{a:'#C04A50',b:'#1F4F86',c:'#F1E3C6',s:'#5E6E30',t2:'#4F8F78'});
  // groups of small flowers in rows, and between them the great flower, by turns green and blue
  const bor={w:44,f:RB,un:1,mid:1,kinds:2,u:92,fn(g,u,w,i,z){const col=['#1F4F86','#F1E3C6'];const m=floor((u/2-23)/9.6);for(let a=-m;a<=m;a++)for(let b=-1;b<=1;b++){const x=a*9.6,y=b*11.5;for(let e=0;e<4;e++)at(g,x,y,e*Q+PI/4,1,g=>{petal(g,5,1.8);ink(g,(a+b)&1?col[0]:col[1],p.k,.6)});dot(g,x,y,1.3,YE)}for(const s of[-1,1])if(!end(z,s))at(g,s*u/2,0,0,1,g=>{if((s>0)==(i%2==0)){flame(g,17,{...bp,s:'#2F7A62'},['#4FA088','#D7D38A','#C6405C']);}else{rosette(g,0,0,17,12,{...bp,a:YE,b:'#2F6FA8'},0,0);rosette(g,0,0,8.5,8,{...bp,a:'#F1E3C6'},0,1)}});},cor(g,w){rosette(g,0,0,18,12,{...bp,a:YE,b:'#2F6FA8'},0,0);rosette(g,0,0,9,8,{...bp,a:'#F1E3C6'},0,1)}};
  const L=[B.line(3,'#A8443E'),B.vine(8,YE,yp,1),bor,B.vine(8,YE,yp,1),B.line(2,'#A8443E')],c=inner(c0,L);
  // ogival compartments: every edge turns over at its middle, so that the cells lock into each other
  const ny=3,nx=2*max(2,round(c.x/88)),A=2*c.x/nx,H=2*c.y/ny,N=36,E=[];
  for(let i=0;i<=N;i++){const t=i/N,X=A/2*t,Y=-H/2*(1-t),d=9.5*sin(t*TAU)+2.4*sin(t*TAU*4),l=hypot(A/2,H/2);E.push([X+d*(H/2)/l,Y-d*(A/2)/l])}
  const O=[...E,...E.slice(0,-1).reverse().map(([x,y])=>[x,-y]),...E.slice(1).map(([x,y])=>[-x,-y]),...E.slice(1,-1).reverse().map(([x,y])=>[-x,y])];
  const G=[['#1F4F86',1],['#E0868C',0],['#D7B23C',0],['#EFE2C6',0],['#4A1521',1],['#7DB2BC',0],['#B3B24A',0],['#C9586A',1]],pal=G.map(([f,d])=>on(p,f,d?{a:'#F1E3C6',b:'#E0868C',c:YE,s:'#A9B45A',t2:'#7DB2BC'}:{a:f=='#EFE2C6'?'#E0868C':'#F6ECD6',b:'#1F4F86',c:'#B8323F',s:'#5E7A3A',t2:'#2F7A82'}));
  const kinds=[
   // rows of single blossoms
   (g,q)=>{for(let j=-4;j<=4;j++)for(let i=-6;i<=6;i++){const x=(i+(j&1)/2)*13.5,y=j*12;if(abs(x)/(A/2)+abs(y)/(H/2)>.9)continue;leaf(g,x,y+5,6,-Q-.7,-.5,q,q.s);leaf(g,x,y+5,6,-Q+.7,.5,q,q.s);rosette(g,x,y,4.2,6,q,0,(i+j)&1?0:2)}},
   // a flaming palmette in its leaves
   (g,q,i)=>{for(const s of[-1,1])at(g,s*2,H*.24,0,[s,1],g=>{line(g,smp([[0,0,0],[A*.2,-4,0],[A*.27,-H*.17,0],[A*.13,-H*.33,0]]));st(g,2.2,p.k);st(g,1.2,q.s);leaf(g,A*.17,-1,17,.1,.7,q,q.s);leaf(g,A*.26,-H*.1,15,-.5,-.8,q,q.t2);leaf(g,A*.2,-H*.25,14,-2.8,.8,q,q.s);rosette(g,A*.29,-H*.17,5.4,8,q,0,1);rosette(g,A*.12,-H*.35,5,8,q,0,2);rosette(g,A*.13,H*.05,4,6,q,0,0)});at(g,0,2,0,1,g=>flame(g,23,q,i%2?['#B8323F','#F1E3C6','#1F4F86']:['#4FA088','#F1E3C6','#C6405C']));rosette(g,0,-H*.34,5,8,q,0,0);rosette(g,0,H*.41,3.4,6,q,0,0)},
   // the vase with its bouquet
   (g,q)=>{for(const s of[-1,1])at(g,0,8,0,[s,1],g=>{for(const[x,y,r,k]of[[11,-20,.2,0],[24,-12,.6,1],[19,-32,-.2,2],[33,-25,.2,0],[9,-41,-.4,1]]){line(g,smp([[1,4,0],[x*.45,y*.5,0],[x,y,0]]));st(g,1.9,p.k);st(g,1,q.s);leaf(g,x*.6,y*.6,11,-.6+r,.7,q,k%2?q.t2:q.s);rosette(g,x,y,k==1?6.4:5.4,8,q,0,k)}leaf(g,3,3,19,.1,-.6,q,q.s)});palmette(g,0,-32,10,-Q,q,0);at(g,0,21,0,1,g=>vase(g,.92,q,okl(q.g)[0]>.6?'#1F4F86':'#D7B23C','#C6405C'));for(const s of[-1,1]){leaf(g,s*14,H*.33,9,s>0?-.9:PI+.9,s*.6,q,q.s);rosette(g,s*21,H*.2,3.6,6,q,0,2)}},
   // the round wreath of palmettes
   (g,q)=>{for(let i=0;i<8;i++){const a=i*PI/4;at(g,0,0,a,[.86,.86],g=>{line(g,[[6,0],[22,0]]);st(g,2,p.k);st(g,1,q.s);i%2?rosette(g,27,0,6,8,q,0,2):palmette(g,27,0,9.5,0,q,1);leaf(g,14,0,13,.7,.7,q,q.s);leaf(g,14,0,13,-.7,-.7,q,q.t2)})}rosette(g,0,0,12.5,12,q,0,0);for(const s of[-1,1])rosette(g,s*A*.37,0,4.4,8,q,0,1)},
   // the pineapple, its skin a net
   (g,q,i)=>{for(const s of[-1,1])at(g,0,H*.2,0,[s,1],g=>{for(const[a,l,f]of[[-.1,34,q.s],[-.55,40,q.t2],[-1.05,38,q.s]])leaf(g,2,0,l,a,-.9,q,f)});const O1=contour(17,25,4,.2,1.35);at(g,0,-3,0,1,g=>{fill(g,O1,i%2?'#8FA6DA':'#EFE2C6');g.save();trace(g,O1);g.clip();for(let a=-6;a<=6;a++)for(let b=-7;b<=7;b++){const x=(a+(b&1)/2)*6.4,y=b*5;poly(g,[[x,y-4],[x+2.7,y],[x,y+4],[x-2.7,y]]);ink(g,(a+b)&1?'#C6405C':'#1F4F86',p.k,.6)}g.restore();bands(g,O1,[[3.6,p.k],[2.2,YE]])});for(const r of[-.7,-.35,0,.35,.7])leaf(g,0,-27,15,-Q+r,r,q,r?q.t2:q.s);for(const s of[-1,1]){rosette(g,s*A*.27,-6,5,8,q,0,1);rosette(g,s*A*.19,-H*.22,4.4,8,q,0,2);leaf(g,s*A*.2,-H*.12,12,s>0?-1:PI+1,s*.6,q,q.s)}}];
  const cs=new Map(),rowsOf=[[0,3],[1,0],[5,2],[7,1],[3,4],[6,1],[1,3],[4,0],[2,2],[0,1],[3,0],[5,3],[1,2],[6,4],[0,2]];
  const mk=n=>{let q=cs.get(n);if(!q){const[f,k]=n<100?rowsOf[n]:[[4,0],[1,3],[5,0],[0,3]][n-100];cs.set(n,q=cell(A+34,H+34,g=>{fill(g,O,G[f][0],n%5+2);bands(g,O,[[5.2,p.k],[3.9,'#F1E3C6'],[1.5,p.k]]);kinds[k](g,pal[f],n)}))}return q};
  g.save();clipIn(g,c);ground(g,c,p.g);yield;
  for(let j=0;j<=2*ny;j++)for(let i=-nx/2-1;i<=nx/2+1;i++){const x=(i+(j&1?.5:0))*A,y=-c.y+j*H/2;if(abs(x)>c.vx+A/2)continue;const m=abs(j&1?i+.5:i),n=((j&1)?floor(m)*2+1+j*4:m*2+j*4+(j>ny?1:0))%rowsOf.length;const ed=j==0||j==2*ny||(!(j&1)&&abs(i)==nx/2);mk(ed?100+(abs(i)*2+j+(i<0?1:0))%4:n).lay(g,x,y);if(i==0)yield}
  // small knots where four compartments meet
  const kn=cell(26,26,g=>{for(let i=0;i<4;i++)leaf(g,0,0,11,i*Q,.3,p,i%2?p.t2:p.s);rosette(g,0,0,5,8,p,0,1)});for(let j=0;j<=2*ny+1;j++)for(let i=-nx/2-1;i<=nx/2+1;i++)kn.lay(g,(i+(j&1?0:.5))*A,-c.y+j*H/2);
  g.restore();yield*rim(g,c0,L,p);mark(g,-c.x+11,c.y-11,8.4,p.k)}
 if(v==1){const TE='#4F7C8C',RO='#DE8A98',SK='#BFDCE2',NV='#27367E',OL='#8C8A2E',bp=on(p,TE,{a:'#D9CCE6',b:'#C6303C',c:'#8FA6DA',s:'#B7B24A',t2:'#27367E'}),wp=on(p,'#EFE8D8',{a:'#C6303C',b:NV,c:RO,s:OL,t2:TE}),rp=on(p,RO,{a:'#F6ECD6',b:NV,c:'#C6303C',s:OL,t2:TE}),sp=on(p,SK,{a:'#C6303C',b:NV,c:'#F6ECD6',s:OL,t2:TE});
  const bor={w:42,f:TE,un:1,mid:1,kinds:1,u:84,fn(g,u,w,i,z){for(const s of[-1,1]){line(g,smp([[0,w*.34,0],[s*u*.18,w*.36,0],[s*u*.3,0,0],[s*u*.4,-w*.3,0],[s*u*.5,-w*.1,0]]));st(g,2.4,p.k);st(g,1.3,'#B7B24A');at(g,s*u*.28,w*.1,s>0?-.9:PI+.9,[1,s],g=>split(g,21,'#B7B24A',p.k,'#5E5A1E'));leaf(g,s*u*.35,-w*.18,13,s>0?.3:PI-.3,s*.8,bp,'#27367E');rosette(g,s*u*.3,w*.33,4.4,8,bp,0,2);rosette(g,s*u*.24,-w*.32,4.2,6,bp,0,1);if(!end(z,s)){rosette(g,s*u*.5,0,13,12,{...bp,a:'#D9CCE6',b:'#C6303C'},0,0);rosette(g,s*u*.5,w*.38,3.6,6,bp,0,2);rosette(g,s*u*.5,-w*.38,3.6,6,bp,0,2)}}at(g,0,1,0,1,g=>flame(g,15.5,bp,i%2?['#C6303C','#F6ECD6',NV]:['#D9CCE6','#8FA6DA','#C6303C']))},cor(g,w){for(let i=0;i<4;i++)leaf(g,0,0,w*.52,PI/4+i*Q,.4,bp,i%2?'#B7B24A':NV);rosette(g,0,0,14,12,{...bp,a:'#D9CCE6',b:'#C6303C'},0,0)}};
  const L=[B.line(3,RO),B.vine(9,'#EFE8D8',wp,0),bor,B.vine(9,RO,rp,0),B.line(2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/278;
  g.save();clipIn(g,c);ground(g,c,RO);yield;
  // three grounds one behind the other: rose at the ends, ivory in a great pointed shape, sky blue where they cross
  const Oq=smp([[X-1,0,0],[X*.83,Y*.09,0],[X*.69,Y*.28,0],[X*.6,Y*.58,0],[X*.4,Y*.83,0],[X*.15,Y*.88,0],[0,Y-1,0]],9),Of=[...Oq,...Oq.slice(0,-1).reverse().map(([x,y])=>[-x,y]),...Oq.slice(1).map(([x,y])=>[-x,-y]),...Oq.slice(1,-1).reverse().map(([x,y])=>[x,-y])];
  // the corners: sky-blue shapes with flaming flowers, on rose
  const corner=[X,Y],CS=shift(contour(80*kx,62,4,.32,1.6),X,Y);for(const a of[1,-1])for(const b of[1,-1]){g.save();g.scale(a,b);fill(g,CS,SK);bands(g,CS,[[5.4,p.k],[4,NV],[1.4,'#F6ECD6']]);g.restore()}
  const cf=[[X-33*kx,Y-28,16,-2.4],[X-104*kx,Y-20,12,-1.7],[X-22,Y-74,11,-2.9]];
  yield*quad(g,fld(c,rp,{seed:15,scale:.62,big:.3,gap:1.2},null,k=>{cut(k,Of,9);cut(k,CS,6);holes(k,cf.map(([x,y,r])=>[x,y,r*1.4]))}));
  yield*quad(g,fld(c,sp,{seed:6,scale:.55,big:0,gap:1.1},k=>{trace(k,CS);k.fill()},k=>{bands(k,CS,[[14,'#000']]);holes(k,[[X-33*kx,Y-28,24],[X-11,Y-11,9]])}));
  quadDo(g,()=>{for(const[x,y,r,a]of cf)at(g,x,y,a+Q,1,g=>flame(g,r,r>15?sp:rp,r>15?['#B0305E','#F6ECD6',NV]:['#C6303C','#8FA6DA','#F6ECD6']))});yield;
  fill(g,Of,'#EFE8D8');bands(g,Of,[[9,p.k],[7.4,'#B0305E'],[4,p.k],[2.8,SK],[1,p.k]]);
  // broad blue bands that swing round the middle and carry split leaves
  const M=lobed(92*kx,72,4,.36,.8),bandsOf=[[[X*.93,0,1],[X*.74,Y*.13,2.2],[X*.57,Y*.4,3],[X*.37,Y*.68,2.8],[X*.14,Y*.75,2.3],[0,Y*.66,1.8]],[[X*.4,0,1.4],[X*.47,Y*.13,2.3],[X*.58,Y*.2,2.5],[X*.57,Y*.43,2.4],[X*.43,Y*.42,1.9],[X*.37,Y*.29,1]]],on2=(n,t)=>{const q=smp(bandsOf[n]),i=min(q.length-2,floor(t*(q.length-1)));return[q[i][0],q[i][1],atan2(q[i+1][1]-q[i][1],q[i+1][0]-q[i][0])]};
  const bg=[[X*.665,0,23,Q],[X*.27,Y*.56,14,2.4],[X*.47,Y*.29,9,1]],isl=[[0,.2,.5,36,1,OL],[0,.42,-.55,44,-1,'#C6303C'],[0,.62,.5,38,1,'#7C8FA6'],[0,.8,-.5,32,-1,OL],[1,.3,.6,30,1,'#C6303C'],[1,.55,-.6,28,-1,'#7C8FA6']].map(([n,t,da,l,s,f])=>{const[x,y,a]=on2(n,t);return[x,y,a+da,l,s,f]});
  yield*quad(g,fld(c,wp,{seed:27,scale:.6,big:.15,gap:1.1},k=>{trace(k,Of);k.fill()},k=>{bands(k,Of,[[17,'#000']]);cut(k,M,9);for(const b of bandsOf){bone(k,b);k.lineWidth=7;k.stroke();k.fill()}holes(k,bg.map(([x,y,r])=>[x,y,r*1.35]));for(const[x,y,a,l,s]of isl){k.save();k.translate(x,y);k.rotate(a);k.scale(1,s);k.beginPath();k.ellipse(l*.5,-1,l*.58,l*.27,0,0,TAU);k.fill();k.restore()}}));yield;
  quadDo(g,()=>{body(g,bandsOf,NV,p.k,1);for(const b of bandsOf){line(g,smp(b));st(g,1,'#8FA6DA')}for(const[x,y,a,l,s,f]of isl)at(g,x,y,a,[1,s],g=>split(g,l,f,p.k,'#F6ECD6'))});yield;
  quadDo(g,()=>{for(const[x,y,r,a]of bg)at(g,x,y,a,1,g=>flame(g,r,wp,r>20?['#C6303C','#D9CCE6','#F6ECD6']:r>13?['#B0305E','#F6ECD6',NV]:['#8FA6DA','#F6ECD6','#C6303C']))});yield;
  // the four-lobed rose medallion
  fill(g,M,RO);bands(g,M,[[10,p.k],[8,NV],[3,p.k],[1.8,'#F6ECD6']]);const mf=[[56*kx,0,17,Q],[0,44,14,PI]];yield*quad(g,fld(c,rp,{seed:8,scale:.5,big:0,gap:1},k=>{trace(k,M);k.fill()},k=>{bands(k,M,[[16,'#000']]);holes(k,[[0,0,29],...mf.map(([x,y,r])=>[x,y,r*1.4])])}));
  for(const s of[1,-1]){at(g,s*56*kx,0,s*Q,1,g=>flame(g,17,rp,['#F6ECD6','#D7D38A','#C6303C']));at(g,0,s*44,s>0?PI:0,1,g=>flame(g,15,rp,['#B0305E','#F6ECD6',NV]))}
  for(let i=0;i<4;i++)at(g,0,0,i*Q+PI/4,1,g=>{for(const e of[-1,1])at(g,3,0,e*.34,[1,e],g=>split(g,25,'#6F8AD0',p.k,'#F6ECD6'))});rosette(g,0,0,11,12,{...rp,a:'#8FA6DA',b:NV},0,0);rosette(g,0,0,5,8,rp,0,0);
  g.restore();yield*rim(g,c0,L,p);mark(g,-X+11,Y-11,7.8,p.k)}
},0);
/* ============================================================ 3 · Tabriz, the four seasons and other pictures */
/* spring, summer, autumn, winter */
const YEAR=[{sky:'#A9CBD6',low:'#EFE6CC',far:'#8FA3AE',mid:'#A9B07C',near:'#86A05C',leaf:'#E3A3AE',l2:'#F4DAD2',bark:'#6A4A34'},{sky:'#86B4CC',low:'#EDE7C6',far:'#7E98A2',mid:'#8E9E58',near:'#BFA94E',leaf:'#4F7A48',l2:'#7E9C54',bark:'#5E4630'},{sky:'#D9B987',low:'#F3E6C6',far:'#A08C80',mid:'#B98A48',near:'#C79C54',leaf:'#C2562C',l2:'#DE9A3C',bark:'#54382A'},{sky:'#9FB0C0',low:'#E6E6E0',far:'#A9B4C0',mid:'#D3DADF',near:'#EEEEE8',leaf:null,l2:'#F4F4F0',bark:'#4E4038'}];
const mixs=(a,b,t)=>{const A=[1,3,5].map(i=>parseInt(a.slice(i,i+2),16)),B=[1,3,5].map(i=>parseInt(b.slice(i,i+2),16));return'#'+A.map((x,i)=>round(x+(B[i]-x)*t).toString(16).padStart(2,'0')).join('')};
/* a tree with its crown set in dabs of several close tones, as a weaver shades it; without leaves in winter */
const crown=(g,x,y,h,S,k,sd=1,snow)=>{const R=rng(sd),B=[[[0,0,h*.045],[h*.02,-h*.25,h*.032],[-h*.01,-h*.52,h*.02],[h*.01,-h*.8,h*.006]]],E=[];for(let i=0;i<8;i++){const t=.3+i*.075,s=i%2?1:-1,l=h*(.36-.24*(t-.3))*(.8+R()*.4),X=h*.01,Y=-h*t,u=h*(.14+R()*.12);B.push([[X,Y,h*.017],[X+s*l*.5,Y-u*.5,h*.011],[X+s*l,Y-u,h*.003]],[[X+s*l*.5,Y-u*.5,h*.009],[X+s*l*.62,Y-u*1.3,h*.003]]);E.push([X+s*l,Y-u],[X+s*l*.62,Y-u*1.3])}
 at(g,x,y,0,1,g=>{body(g,B,S.bark,k,.55);if(S.leaf){for(let i=0;i<64;i++){const e=E[i%E.length],a=R()*TAU,r=R()*h*.14,z=h*(.028+R()*.026)+.35,X=e[0]*.86+cos(a)*r,Y=e[1]+sin(a)*r;dot(g,X,Y,z+.5,mixs(k,S.leaf,.42))}for(let i=0;i<120;i++){const e=E[i%E.length],a=R()*TAU,r=R()*h*.14,z=h*(.02+R()*.024)+.35,X=e[0]*.86+cos(a)*r,Y=e[1]+sin(a)*r;dot(g,X,Y,z,[S.leaf,T(S.leaf,-.09),S.l2,T(S.leaf,.06)][floor(R()*4)])}}else if(snow!==0)for(const[X,Y]of E){dot(g,X,Y,h*.02+.4,'#F6F6F2')}})};
const fir=(g,x,y,h,c,k,snow)=>at(g,x,y,0,1,g=>{body(g,[[[0,0,h*.03],[0,-h*.2,h*.025]]],'#5A4030',k,.5);for(let i=0;i<5;i++){const w=h*(.24-.038*i),Y=-h*(.12+.17*i);poly(g,[[-w,Y],[-w*.5,Y-h*.05],[0,Y-h*.29],[w*.5,Y-h*.05],[w,Y],[w*.4,Y+h*.025],[0,Y-h*.01],[-w*.4,Y+h*.025]]);ink(g,T(c,i%2?.03:-.02),k,.9);if(snow){poly(g,[[-w*.62,Y-h*.05],[0,Y-h*.27],[w*.3,Y-h*.12],[0,Y-h*.13],[-w*.3,Y-h*.05]]);g.fillStyle='#F3F4F0';g.fill()}}});
const puff=(g,x,y,z,c='#F6F1E2')=>{for(const[a,b,r]of[[-9,0,4],[-4,-2.6,5],[2,-3.6,5.4],[8,-1,4.4],[13,1,3]]){dot(g,x+a*z,y+b*z+.8*z,r*z,T(c,-.07))}for(const[a,b,r]of[[-9,0,3.4],[-4,-2.8,4.5],[2,-4,4.8],[8,-1.4,3.8]])dot(g,x+a*z,y+b*z,r*z,c)};
const house=(g,x,y,z,k,wall='#D9BE93',roof='#8E4A34',snow)=>at(g,x,y,0,z,g=>{poly(g,[[-13,0],[-13,-12],[13,-12],[13,0]]);ink(g,wall,k,1.2);poly(g,[[-13,-12],[-6,-22],[18,-22],[13,-12]]);ink(g,snow?'#F1F2EE':roof,k,1.2);poly(g,[[13,0],[13,-12],[18,-22],[21,-12],[21,-1]]);ink(g,T(wall,-.1),k,1.2);g.beginPath();g.rect(-3,-8.4,5.4,8.4);ink(g,'#5A3A2A',k,.8);for(const s of[-9,7]){g.beginPath();g.rect(s-2,-8,4,4);ink(g,'#E9C76A',k,.7)}g.beginPath();g.rect(2,-27,4,7);ink(g,'#A06A50',k,.8)});
/* a tiled mosque: dome, two minarets, the great arch */
const mosque=(g,x,y,z,k,c='#3E8C9E',b='#D9BE93')=>at(g,x,y,0,z,g=>{for(const s of[-1,1]){g.beginPath();g.rect(s*27-3,-44,6,44);ink(g,b,k,1.1);for(let j=0;j<6;j++){g.fillStyle=j%2?c:'#27497A';g.fillRect(s*27-2.4,-40+j*6.6,4.8,2)}g.beginPath();g.rect(s*27-4.4,-48,8.8,4);ink(g,c,k,1);at(g,s*27,-48,-Q,1,g=>{ogee(g,9,3.2,0);ink(g,c,k,1)})}
 at(g,0,-27,-Q,1,g=>{g.beginPath();g.moveTo(0,-14);g.bezierCurveTo(7,-19,20,-13,29,0);g.bezierCurveTo(20,13,7,19,0,14);g.closePath();ink(g,c,k,1.4);for(const q of[-9,-3,3,9]){line(g,smp([[0,q,0],[12,q*1.05,0],[25,q*.2,0]]));st(g,.8,'#BFE0DE')}});g.beginPath();g.rect(-13,-31,26,5);ink(g,'#27497A',k,1);for(let i=-2;i<=2;i++)dot(g,i*5,-28.5,1.1,'#F1E6CE');g.beginPath();g.rect(-23,-26,46,26);ink(g,b,k,1.4);g.beginPath();g.rect(-12,-34+8,24,26);ink(g,c,k,1);const A=nich(8,0,-11,-23,2);trace(g,A);ink(g,'#27497A',k,1.2);trace(g,A.map(([a,b])=>[a*.62,b*.78]));ink(g,'#F1E6CE',k,.8);for(const s of[-1,1]){const N=shift(nich(3.6,0,-8,-15,2),s*17.4,0);trace(g,N);ink(g,'#27497A',k,.8)}for(let i=-4;i<=4;i++)dot(g,i*5,-24.2,.9,'#F1E6CE')});
/* standing columns of Persepolis */
const ruins=(g,x,y,z,k)=>at(g,x,y,0,z,g=>{g.beginPath();g.rect(-30,-4,60,5);ink(g,'#B8A98C',k,1);for(const[a,h]of[[-24,34],[-12,34],[0,24],[12,34],[24,19]]){g.beginPath();g.rect(a-2,-4-h,4,h);ink(g,'#D6C7A6',k,1);line(g,[[a-.6,-6],[a-.6,-3-h]]);st(g,.6,'#A9987A');g.beginPath();g.rect(a-3,-6,6,3);ink(g,'#B8A98C',k,.7);if(h>30){poly(g,[[a-5.4,-h-10],[a-3.4,-h-4],[a+3.4,-h-4],[a+5.4,-h-10],[a+1.6,-h-8],[a-1.6,-h-8]]);ink(g,'#C9B68E',k,.8)}}});
const ox=(g,c,k)=>{body(g,[[[-19,3,3.6],[-21,12,2],[-19,20,1.7]],[[13,4,3.4],[14,12,2],[12,20,1.7]]],T(c,-.07),k);body(g,[[[-24,-4,1.2],[-28,4,1],[-27,12,1.6]],[[-19,-2,7],[-6,0,7.6],[8,-2,7.8],[16,-6,6.6]],[[-14,3,3.8],[-13,12,2.1],[-15,20,1.8]],[[17,4,3.4],[20,12,2],[19,20,1.7]],[[17,-7,5.6],[24,-10,4.6],[30,-5,3.2],[33,-2,2.6]]],c,k);body(g,[[[24,-14,1.3],[27,-20,1.1],[24,-24,.5]],[[27,-13,1.3],[32,-18,1.1],[30,-23,.5]]],'#EADFC4',k,.7);eye(g,27,-8.6,k)};
const sheep=(g,c,k)=>{body(g,[[[-8,3,1.3],[-8,12,1]],[[-3,4,1.2],[-4,12,1]],[[6,4,1.3],[6,12,1]],[[10,3,1.2],[11,12,1]]],'#4A3A30',k,.7);body(g,[[[-9,-1,6],[0,-2,6.6],[9,-1,6]],[[-14,-1,1.6],[-17,3,1.8]]],c,k);for(let i=0;i<9;i++){g.beginPath();g.arc(-9+(i%5)*4.6,-4+floor(i/5)*4.4,2,.2,PI);st(g,.7,T(c,-.13))}body(g,[[[13,-5,3],[18,-2,2]]],T(c,-.16),k,.8);eye(g,15.6,-4.4,k)};
const ass=(g,c,k)=>{body(g,[[[-14,2,3],[-16,11,1.6],[-14,19,1.5]],[[11,2,2.8],[12,11,1.6],[10,19,1.5]]],T(c,-.07),k);body(g,[[[-20,-4,1],[-24,4,.8],[-23,10,1.4]],[[-14,-2,5.6],[-3,0,5.4],[9,-2,5.4]],[[-11,2,3],[-10,11,1.7],[-12,19,1.6]],[[13,1,3],[16,11,1.7],[15,19,1.6]],[[11,-4,4.4],[18,-12,3.4],[24,-12,2.8],[29,-7,2.2]],[[18,-15,1.3],[16,-22,1.2],[15,-25,.5]],[[21,-15,1.3],[22,-22,1.2],[22,-26,.5]]],c,k);eye(g,23,-12.6,k)};
/* a view in a panel of w by h round 0,0 */
const vista=(g,w,h,s,n,k)=>{const S=YEAR[s],R=rng(n*31+s*7+3),X=w/2,Y=h/2,hz=-h*.06,win=s==3;g.save();g.beginPath();g.rect(-X,-Y,w,h);g.clip();for(let i=0;i<9;i++){g.fillStyle=mixs(S.sky,S.low,i/8);g.fillRect(-X,-Y+(hz+Y)*i/9,w,(hz+Y)/9+1)}
 if(s==1||s==2){dot(g,X*(n%2?.5:-.45),-h*.32,h*.058,'#F2DC9A');dot(g,X*(n%2?.5:-.45),-h*.32,h*.04,'#F7EBC0')}for(let i=0;i<2;i++)puff(g,X*(-.7+R()*1.3),-h*(.42-.12*i),w/95*(.55+R()*.35),win?'#E9ECEE':'#F8F4E8');
 // mountains with snow on their heads
 for(let i=0;i<4;i++){const x=-X+w*(i+.2+R()*.5)/3.6,H=h*(.2+R()*.18),W=w*.24;poly(g,[[x-W,hz+3],[x-W*.4,hz-H*.55],[x-W*.12,hz-H*.86],[x,hz-H],[x+W*.2,hz-H*.7],[x+W*.5,hz-H*.45],[x+W,hz+3]]);ink(g,T(S.far,i%2?.03:-.03),k,.8);poly(g,[[x-W*.2,hz-H*.78],[x,hz-H],[x+W*.16,hz-H*.76],[x+W*.05,hz-H*.68],[x-W*.03,hz-H*.78],[x-W*.1,hz-H*.66]]);g.fillStyle='#F3F2EA';g.fill();poly(g,[[x,hz-H],[x+W*.2,hz-H*.7],[x+W*.5,hz-H*.45],[x+W,hz+3],[x+W*.3,hz+3]]);g.fillStyle='rgba(30,30,60,.13)';g.fill()}
 const roll=(y,a,c,q)=>{const P=[];for(let i=0;i<=8;i++)P.push([-X-4+(w+8)*i/8,y+a*sin(i*1.3+q*2.1),0]);g.beginPath();smp(P,6).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(X+4,Y+4);g.lineTo(-X-4,Y+4);g.closePath();ink(g,c,k,.8);for(let j=1;j<4;j++){g.beginPath();smp(P.map(([x,y])=>[x,y+j*h*.035,0]),5).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));st(g,h*.012,T(c,j%2?.045:-.045))}};
 roll(hz+2,h*.03,S.mid,n);const kind=n%6;
 if(kind==0||kind==3){/* water: a lake, or a stream that comes nearer */g.beginPath();if(kind==0)g.ellipse(X*.1,h*.2,w*.36,h*.085,0,0,TAU);else{smp([[-w*.02,hz+h*.07,0],[w*.08,h*.12,0],[-w*.1,h*.24,0],[-w*.02,h*.52,0]],8).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));smp([[w*.26,h*.52,0],[w*.08,h*.26,0],[w*.18,h*.12,0],[w*.02,hz+h*.07,0]],8).forEach(([x,y])=>g.lineTo(x,y));g.closePath()}ink(g,win?'#B9CBD6':'#5F9AB0',k,.9);g.save();g.clip();for(let j=0;j<9;j++){const y=hz+h*.1+j*h*.05,x=(R()-.5)*w*.4;line(g,[[x-w*.09,y],[x+w*.09,y]]);st(g,.7,'#DCEBEA')}g.restore()}
 if(kind==0)for(const[x,y,z]of[[-.72,.2,.5],[-.45,.13,.4],[.66,.16,.46],[.86,.24,.56]])fir(g,X*x,Y*y+h*.05,h*z,win?'#4E6A62':'#3E6A4C',k,win);
 if(kind==1){house(g,X*.16,h*.17,h/78,k,'#DCC49A','#93503A',win);crown(g,-X*.55,h*.3,h*.56,S,k,n+2);crown(g,X*.78,h*.26,h*.42,S,k,n+5)}
 if(kind==2){crown(g,X*.05,h*.36,h*.72,S,k,n+3);crown(g,-X*.7,h*.17,h*.36,S,k,n+8);crown(g,X*.72,h*.14,h*.34,S,k,n+4)}
 if(kind==3){crown(g,-X*.62,h*.22,h*.54,S,k,n+1);crown(g,X*.68,h*.2,h*.5,S,k,n+6);g.beginPath();g.moveTo(-w*.14,h*.21);g.quadraticCurveTo(w*.04,h*.02,w*.24,h*.21);g.lineTo(w*.24,h*.27);g.quadraticCurveTo(w*.04,h*.1,-w*.14,h*.27);g.closePath();ink(g,'#C6A77C',k,1.1)}
 if(kind==4){mosque(g,X*.12,h*.2,h/84,k);crown(g,-X*.72,h*.28,h*.46,S,k,n+2);fir(g,X*.82,h*.26,h*.44,'#3E6A4C',k,win)}
 if(kind==5){ruins(g,X*.05,h*.16,h/72,k);crown(g,-X*.78,h*.3,h*.44,S,k,n+7);crown(g,X*.82,h*.32,h*.4,S,k,n+3)}
 // the foreground, with tufts and flowers, or snow
 roll(h*.38,h*.014,S.near,n+2);for(let i=0;i<13;i++){const x=(R()-.5)*w*.96,y=h*(.4+R()*.085);if(win){dot(g,x,y,h*.008+.3,'#C9D2DA')}else{for(const a of[-.5,0,.5])line(g,[[x,y],[x+sin(a)*h*.03,y-h*.035]]),st(g,.8,T(S.leaf||S.mid,-.12));if(i%2)dot(g,x,y-h*.04,h*.013+.3,['#D9525A','#F4E7C4','#E0A63E'][i%3])}}g.restore()};
/* roses and other flowers of the last century, set in dabs, on a quiet ground */
const nosegay=(g,w,h,n,p,k)=>{const f=['#2A2C46','#5A2230','#D9C49A','#33504A'][n%4],R=rng(n+5);g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.clip();g.fillStyle=f;g.fillRect(-w/2,-h/2,w,h);for(let i=0;i<8;i++){g.globalAlpha=.09;dot(g,0,-h*.02,h*(.56-.05*i),T(f,.16))}g.globalAlpha=1;const q=on(p,f,{s:'#5F7F4E',t2:'#8AA05C'}),r1=h*.13;at(g,0,h*.31,0,h/98,g=>vase(g,1,q,['#C58A5A','#D9B65C','#3E6F8E','#C9A05A'][n%4],'#8E3A34'));
 const F=[[0,-.3,1.15,0],[-.27,-.17,1,1],[.27,-.17,1,2],[-.14,-.02,.95,2],[.15,-.01,.95,1],[-.4,-.02,.72,0],[.4,-.02,.72,0],[-.2,-.37,.7,2],[.21,-.37,.7,1]];for(const[x,y]of F){line(g,smp([[0,h*.16,0],[x*h*.4,y*h*.4+h*.06,0],[x*h,y*h,0]]));st(g,1.6,q.s)}for(const[x,y,z]of F)for(let i=0;i<5;i++)leaf(g,x*h,y*h,r1*z*1.75,i*TAU/5+R(),i%2?.7:-.7,q,i%2?q.s:q.t2);for(const[x,y,z,c]of F)rosa(g,x*h,y*h,r1*z,[['#C9485A','#F0E2D0','#DE8E8A'],['#D9525A','#F2D9A0','#E8A6A8'],['#A8324A','#8A5F9A','#D9737A'],['#E0A24A','#F3E8D4','#C9485A']][n%4][c],k,R()*3);g.restore()};
const rosa=(g,x,y,r,c,k,a=0)=>at(g,x,y,a,1,g=>{for(const[n,R,w,d,o]of[[6,1,.5,.07,0],[5,.78,.42,.02,.5],[5,.56,.34,-.05,.2],[4,.36,.26,-.11,.6]])for(let i=0;i<n;i++)at(g,0,0,(i+o)*TAU/n,1,g=>{g.beginPath();g.ellipse(r*R*.58,0,r*R*.46,r*w,0,0,TAU);ink(g,T(c,d),T(c,-.2),.6)});dot(g,0,0,r*.13,T(c,-.18))});
weave2('tabriz-pictorial','چهارفصل و تصویری تبریز','Tabriz four seasons','Tabriz',['https://commons.wikimedia.org/wiki/File:Tabriz_Four_Seasons_carpet_ca_1900.jpg','https://commons.wikimedia.org/wiki/File:Four_Season_Tabriz_7x10_70_Raj.jpg'],['straw','navy'],
 [pot('#1A1720','#1E2036','#CDB681','#1E2036','#EADCC0','#A8413F','#3E7F9E','#6E7A46','#8FA070','#F3E9D3'),
  pot('#171624','#23273F','#23273F','#6E2A34','#E6CE98','#A8413F','#7FA6B8','#7C8A54','#A3AE74','#F3E9D3')],
 function*(g,p,c0){const v=c0.v,k=p.k,NV='#1E2036',GO='#C9A25A',np=on(p,NV,{a:'#E6CFA0',b:'#B9525A',c:'#7FA6B8',s:'#8A9458',t2:'#5E8A8C'}),gp=on(p,GO,{a:'#8E3A3A',b:NV,c:'#F1E6CE',s:'#5E6438',t2:'#3E6F7E'});
 if(v==0){
  const L=[B.line(2.6,GO),B.ros(8,NV,{...np,a:'#D9A08C'},0),B.line(2,GO)],o1=inner(c0,L),bh=43,cw=43,c={...o1,X:o1.x-cw,Y:o1.y-bh},ci={...c,x:c.X,y:c.Y,fx:min(c.X,c0.vx),fy:min(c.Y,c0.vy)},X=ci.x,Y=ci.y;
  // the field: sky above, then the land of the four seasons
  g.save();g.beginPath();g.rect(-X,-Y,2*X,2*Y);g.clip();const gr=['#C9B878','#D9BE76','#C99F62','#E3DFD0'],qd=[[-1,-1],[1,-1],[-1,1],[1,1]];
  qd.forEach(([a,b],i)=>{g.save();g.beginPath();g.rect(a<0?-X:0,b<0?-Y:0,X,Y);g.clip();g.fillStyle=gr[i];g.fillRect(-X,-Y,2*X,2*Y);under(g,-X,-Y,2*X,2*Y,{t:T(gr[i],.035),u:T(gr[i],-.035)},4+i,.9);const S=YEAR[i],top=b<0?-Y:0,H=Y*(b<0?.27:.2);for(let j=0;j<7;j++){g.fillStyle=mixs(i==3?'#9FB0C0':i==2?'#C9A27A':'#4E8FAC',S.low,j/6);g.fillRect(-X,top+H*j/7,2*X,H/7+.6)}
   const M=X/2*a;for(let j=0;j<4;j++){const x=M+(j-1.5)*X*.27,h=17+(j*7+i*5)%11;poly(g,[[x-X*.2,top+H+2],[x-X*.07,top+H-h*.6],[x,top+H-h],[x+X*.09,top+H-h*.5],[x+X*.2,top+H+2]]);ink(g,T(S.far,j%2?.03:-.02),k,.8);poly(g,[[x-X*.035,top+H-h*.78],[x,top+H-h],[x+X*.035,top+H-h*.78],[x,top+H-h*.7]]);g.fillStyle='#F3F2EA';g.fill()}
   const hillY=(y,f,q)=>{const P=[];for(let e=0;e<=6;e++)P.push([a<0?-X-4+(X+8)*e/6:-4+(X+8)*e/6,y+3.4*sin(e*1.7+q),0]);g.beginPath();smp(P,6).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.lineTo(P[6][0],top+Y+9);g.lineTo(P[0][0],top+Y+9);g.closePath();ink(g,f,k,.9)};hillY(top+H,T(gr[i],i==3?.02:-.03),i);hillY(top+Y*.52,gr[i],i+2);hillY(top+Y*.83,T(gr[i],i==3?-.02:.03),i+4);
   const R=rng(i+3);for(let e=0;e<46;e++){const x=a*(8+R()*(X-14)),y=top+H+8+R()*(Y-H-12);if(i==3){dot(g,x,y,.8,'#FFFFFF');dot(g,x+3,y-2,.6,'#C3CBD2')}else for(const s of[-1,0,1])leaf(g,x,y,5,-Q+s*.6,s*.5,p,[p.s,'#8C8A4A','#9A6A36'][i])}g.restore()});yield;
  const fe=(x,y,z,o)=>man(g,x,y-151*z,z,{k,t:.6,...o}),se=(x,y,z,o)=>man(g,x,y-98.5*z,z,{pose:'sit',k,t:.6,...o}),peas={c2:'#EADCC0',hat:'cap',hc:'#5A3A2A',mous:.5},stick=(x0,y0,x1,y1,w=2.6,c='#7A5232')=>(g,k)=>body(g,[[[x0,y0,w],[x1,y1,w*.8]]],c,k,lw),OUT=[[[20,25,6.4],[34,40,6.6],[46,36,5]],[50,35,-.2,1]],OUTL=[[[-20,25,6.4],[4,44,6.6],[36,44,5]],[41,43,0,1]];
  const mx=X/2+20,kx=X/286;
  // spring: ploughing between trees in blossom, before the blue mosque
  mosque(g,-X*.74,-Y*.42,.98,k);crown(g,-X*.55,-Y*.46,46,YEAR[0],k,11);crown(g,-X*.895,-Y*.2,70,YEAR[0],k,4);crown(g,-X*.36,-Y*.36,64,YEAR[0],k,7);for(const[x,y,f]of[[.25,.56,1],[.17,.5,-1],[.21,.42,1],[.12,.6,1]])at(g,-X*x,-Y*y,0,[.62*f,.62],g=>sheep(g,x==.17?'#8A7A66':'#F1E8D4',k));yield;
  {const y=-Y*.09;for(let i=0;i<4;i++){g.beginPath();smp([[-X*.86,y+3+i*4,0],[-X*.6,y+1+i*4,0],[-X*.36,y+4+i*4,0]],8).forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));st(g,1.6,'#9A7E4A')}line(g,[[-X*.7+16,y-13],[-X*.5,y-17]]);st(g,3,k);line(g,[[-X*.7+16,y-13],[-X*.5,y-17]]);st(g,1.7,'#7A5232');at(g,-X*.47,y-16.4,0,.78,g=>ox(g,'#A9683E',k));at(g,-X*.47+9,y-12,0,.78,g=>ox(g,'#D8C09A',k));fe(-X*.72,y+3,.29,{...peas,c:'#3E6F8E',sash:'#A8413F',A:[OUTL,OUT]});poly(g,[[-X*.7+15,y+3],[-X*.7+24,y-12],[-X*.7+29,y+4]]);ink(g,'#6A5A4A',k,1)}
  {at(g,-X*.33,-Y*.12-0,0,.01,g=>BEAST.deer(g,'#D9A06A',k,'#7A4E30','#F3E9D3'));at(g,-X*.3,-Y*.63,0,.42,g=>BEAST.bird(g,'#A8413F',k,'#3E7F9E','#E6CFA0'));at(g,-X*.17,-Y*.74,0,.34,g=>BEAST.bird(g,'#EADCC0',k,'#3E7F9E','#A8413F'))}yield;
  // summer: the harvest by the pavilion
  at(g,X*.75,-Y*.4,0,.86,g=>pav(g,74,64,p,{f:'#3E7F9E',d:'#8E3A3A'}));crown(g,X*.34,-Y*.44,56,YEAR[1],k,5);crown(g,X*.55,-Y*.42,44,YEAR[1],k,14);crown(g,X*.895,-Y*.2,72,YEAR[1],k,9);{const y=-Y*.34;poly(g,[[X*.43,y-3],[X*.62,y-3],[X*.64,y+9],[X*.41,y+9]]);ink(g,'#8E3A3A',k,1.2);for(let i=0;i<5;i++)dot(g,X*.44+i*X*.045,y+3,1.5,GO);se(X*.475,y+4,.23,{...peas,c:'#3E7F9E',hat:'turban',hc:'#F1E6CE',beard:5});se(X*.575,y+4,.23,{...peas,c:'#B9525A',hat:'veil',hc:'#EADCC0',lady:1,mous:0});at(g,X*.525,y+1,0,.3,g=>vase(g,1,np,GO,'#8E3A3A'))}yield;
  {const y=-Y*.07,wh=(x,y,h)=>{for(let i=0;i<5;i++){line(g,[[x+i*2.4,y],[x+i*2.4+1,y-h]]);st(g,1.6,k);line(g,[[x+i*2.4,y],[x+i*2.4+1,y-h]]);st(g,.9,'#C98F2E');ogeeUp(g,x+i*2.4+1,y-h+1,5.4,1.6,'#E3B04A',k)}};for(let i=0;i<7;i++)wh(X*.6+i*15*kx,y+(i%2)*4+2,21);fe(X*.5,y+4,.29,{...peas,c:'#A8413F',hat:'turban',hc:'#EADCC0',sash:'#3E7F9E',A:[OUTL,OUT],hold:(g,k)=>{g.beginPath();g.arc(62,24,17,-2.2,1.2);st(g,8,k);st(g,4.6,'#C9CDD0')}});fe(X*.365,y+3,.27,{...peas,c:'#6E7A46',hat:'veil',hc:'#EADCC0',mous:0,lady:1,len:146,A:[[[[-20,25,6.4],[-26,42,6.6],[-6,46,5]],[0,46,0,1]],[[[20,25,6.4],[26,42,6.6],[8,46,5]],[2,46,PI,1]]],hold:(g,k)=>{for(let i=-3;i<=3;i++){line(g,[[i*2,64],[i*6,14]]);st(g,5,k);st(g,3,'#E3B04A')}g.beginPath();g.rect(-8,44,16,6);ink(g,'#8E3A3A',k,3)}});at(g,X*.13,-Y*.6,0,[-.55,.55],g=>BEAST.bird(g,'#EADCC0',k,'#3E7F9E','#A8413F'))}yield;
  // autumn: fruit gathered under red trees, a loaded ass
  house(g,-X*.76,Y*.44,1.15,k);crown(g,-X*.56,Y*.42,46,YEAR[2],k,13);crown(g,-X*.89,Y*.62,74,YEAR[2],k,3);crown(g,-X*.4,Y*.6,66,YEAR[2],k,8);crown(g,-X*.17,Y*.78,46,YEAR[2],k,21);yield;
  {const y=Y*.9;at(g,-X*.8,y-15,0,.86,g=>{ass(g,'#8F8A80',k);poly(g,[[-10,-8],[8,-8],[10,4],[-12,4]]);ink(g,'#A8413F',k,1.4);line(g,[[-11,-1],[9,-1]]);st(g,1.4,GO);for(const x of[-7,-1,5])dot(g,x,-10,3,'#D98A3A')});fe(-X*.6,y+2,.29,{...peas,c:'#6E5A86',c2:'#E6CFA0',sash:'#C9A25A',flip:1});se(-X*.36,y+3,.29,{...peas,c:'#8E3A3A',hat:'veil',hc:'#E6CFA0',mous:0,lady:1});at(g,-X*.25,y-1,0,1.2,g=>{poly(g,[[-8,-6],[8,-6],[6,3],[-6,3]]);ink(g,'#B98A48',k,1.1);for(const[x,y]of[[-5,-7],[0,-8],[5,-7],[-2,-11],[3,-11]]){dot(g,x,y,2.9,k);dot(g,x,y,2.2,'#C2452F')}});for(let i=0;i<9;i++)dot(g,-X*(.94-.075*i),Y*(.66+.04*(i%3)),1.3,i%2?'#C2562C':'#DE9A3C')}yield;
  // winter: snow, bare trees, a hunter and his dog, ruins on the hill
  ruins(g,X*.75,Y*.4,.95,k);g.beginPath();g.ellipse(X*.4,Y*.62,34,8,0,0,TAU);ink(g,'#AFC4D2',k,1);for(let i=0;i<5;i++){line(g,[[X*.4-22+i*8,Y*.62-4+i%3*3],[X*.4-12+i*8,Y*.62-4+i%3*3]]);st(g,.8,'#E9F0F2')}house(g,X*.5,Y*.44,1.05,k,'#D9BE93','#8E4A34',1);fir(g,X*.37,Y*.42,34,'#4E6A62',k,1);crown(g,X*.885,Y*.72,72,YEAR[3],k,2);crown(g,X*.2,Y*.74,52,YEAR[3],k,17);crown(g,X*.61,Y*.66,50,YEAR[3],k,6);yield;
  {const y=Y*.9;fe(X*.53,y+2,.29,{...peas,c:'#7A4A34',c2:'#D9C49A',hat:'qajar',beard:4,sash:'#A8413F',A:[OUTL,OUT],hold:stick(4,66,70,4,3.4)});at(g,X*.67,y-7,0,.7,g=>BEAST.hare(g,'#A98A64',k));at(g,X*.82,y-12,0,.74,g=>BEAST.deer(g,'#A97A52',k,'#6A4A34','#EDE6D4'));se(X*.36,y+3,.28,{...peas,c:'#3E6F8E',hat:'taj',beard:9,hair:'#8A7F78'});at(g,X*.27,y,0,1.3,g=>{for(const s of[-1,1]){body(g,[[[-6*s,2,1.3],[5*s,-1,1.1]]],'#6A4A34',k,.7)}for(const[x,h,c]of[[-2.6,9,'#D9672E'],[2.6,8,'#D9672E'],[0,13,'#E9A53C']])ogeeUp(g,x,0,h,2.6,c,k)});for(let i=0;i<34;i++)dot(g,X*(.06+.92*((i*37)%34)/34),Y*(.06+.88*((i*13)%34)/34),.75,'#FFFFFF')}yield;
  // the upright of flowers between the seasons
  for(const s of[1,-1]){const L0=Y-3,l1=76;for(let i=0;i<2;i++){const y=s*(l1+(L0-l1)*(i+.5)/2);at(g,0,y,0,1,g=>{const O=contour(10,(L0-l1)/4+1,4,.3,1.3);fill(g,O,NV);bands(g,O,[[3.4,k],[2.2,GO]]);palmette(g,0,2,8.4,-Q,np,0);rosette(g,0,-13,3,6,np,0,2);rosette(g,0,13,3,6,np,0,2)})}for(let i=0;i<4;i++){const x=s*(88+i*13);}}
  for(const s of[1,-1]){const l0=90,l1=X-4,n=max(2,round((l1-l0)/52));for(let i=0;i<n;i++){const x=s*(l0+(l1-l0)*(i+.5)/n);at(g,x,0,0,1,g=>{for(const e of[-1,1]){leaf(g,e*4,0,19,e>0?0:PI,.3,np,p.s);leaf(g,e*2,0,12,e>0?-.6:PI+.6,.6,np,p.t2);leaf(g,e*2,0,12,e>0?.6:PI-.6,-.6,np,p.t2)}rosa(g,0,0,6.4,'#C9525A',k,i)})}}
  // the poet and the cup-bearer in the round of roses
  const M=polar2(77,65,14);for(let i=0;i<28;i++){const a=i/28*TAU;leaf(g,cos(a)*76,sin(a)*64,13,a+1.2,.7,np,i%2?p.s:p.t2);}fill(g,M,'#3E7F9E');g.save();trace(g,M);g.clip();
  // a wall of blue tiles, a carpet, cushions
  for(let j=0;j<8;j++)for(let i=-8;i<=8;i++){const x=(i+(j&1)/2)*10,y=-62+j*9;poly(g,[[x,y-5],[x+5,y],[x,y+5],[x-5,y]]);ink(g,(i+j)&1?'#2F6A8A':'#5E9DB4',k,.7);dot(g,x,y,1.2,'#E6CFA0')}g.fillStyle='#8E3A3A';g.fillRect(-90,16,180,60);line(g,[[-90,16],[90,16]]);st(g,1.4,k);for(let j=0;j<5;j++)for(let i=-7;i<=7;i++)rosette(g,(i+(j&1)/2)*13,24+j*10,3,6,{...p,a:'#E6CFA0',b:NV},0,(i+j)&1?1:0);
  for(const s of[-1,1]){g.beginPath();g.ellipse(s*52,14,17,12,s*.3,0,TAU);ink(g,s>0?'#C9A25A':'#6E7A46',k,1.4);g.beginPath();g.ellipse(s*52,14,11,7,s*.3,0,TAU);st(g,1,'#F1E6CE')}
  man(g,18,-34,.76,{pose:'sit',k,c:'#C9A25A',c2:'#EADCC0',hat:'turban',hc:'#F1E6CE',hb:'#A8413F',beard:17,hair:'#6E625A',sash:'#A8413F',trim:'#8E3A3A',t:-.9,dots:'#8E3A3A',A:[[[[-20,25,6.4],[-34,44,6.8],[-44,34,5.2]],[-49,33,PI,-1]],flip(K0)]});man(g,-30,-26,.7,{pose:'sit',k,c:'#3A6F9A',c2:'#D9A08C',hat:'veil',hc:'#F1E6CE',lady:1,long:30,sash:'#C9A25A',trim:'#E6CFA0',t:.9,dots:'#E6CFA0',A:[K0,[[[20,25,6.4],[32,44,6.6],[44,32,5]],[48,30,-.3,1]]],hold:(g,k)=>{g.beginPath();g.moveTo(47,14);g.quadraticCurveTo(48,28,54,28);g.quadraticCurveTo(60,28,61,14);g.closePath();ink(g,'#E3B04A',k,1.6);line(g,[[54,28],[54,35]]);st(g,2.4,k);line(g,[[49,35],[59,35]]);st(g,2.4,k)}});
  at(g,0,51,0,.62,g=>{g.beginPath();g.ellipse(0,8,30,7,0,0,TAU);ink(g,GO,k,1.8);for(const[x,c]of[[-14,'#C2452F'],[-5,'#DE9A3C'],[4,'#C2452F'],[-9,'#8A9A4A']]){dot(g,x,2,5,k);dot(g,x,2,4,c)}at(g,16,-6,0,.72,g=>vase(g,.9,np,'#3E7F9E','#E3B04A'))});g.restore();bands(g,M,[[7,k],[5.4,GO],[2,k],[.9,'#F1E6CE']]);for(let i=0;i<28;i++){const a=i/28*TAU,q=1+(i%2?.035:.05);rosa(g,cos(a)*77*q,sin(a)*65*q,i%2?4.4:6.6,i%2?'#EBC7A8':'#C9525A',k,i)}yield;
  g.restore();
  // columns on both sides, panels with views above and below, old kings in the corners
  const ox0=X+cw/2,oy0=Y+bh/2;g.fillStyle=NV;g.fillRect(-X-cw,-Y-bh,2*(X+cw),bh);g.fillRect(-X-cw,Y,2*(X+cw),bh);g.fillRect(-X-cw,-Y-1,cw,2*Y+2);g.fillRect(X,-Y-1,cw,2*Y+2);under(g,-X-cw,-Y-bh,2*(X+cw),bh,{t:np.t,u:np.u},3,1);under(g,-X-cw,Y,2*(X+cw),bh,{t:np.t,u:np.u},5,1);
  for(const s of[1,-1])at(g,s*ox0,0,0,1,g=>{const h=Y-3,w=11.5;under(g,-cw/2,-Y,cw,2*Y,{t:np.t,u:np.u},7,1);g.beginPath();g.rect(-w,-h+34,2*w,2*h-62);ink(g,'#CFA58F',k,1.6);for(let i=-3;i<=3;i++){line(g,[[i*3,-h+35],[i*3,h-29]]);st(g,1.7,i%2?'#B58470':'#E6C9B2')}
   for(const y of[-h*.34,h*.3]){g.beginPath();g.rect(-w-1.4,y-5,2*w+2.8,10);ink(g,GO,k,1.3);for(let i=-2;i<=2;i++)rosette(g,i*5.2,y,2.4,6,gp,0,i%2?1:0)}
   // the capital with two bulls' heads, the base like a bell
   poly(g,[[-w-1,-h+34],[-w-5,-h+22],[w+5,-h+22],[w+1,-h+34]]);ink(g,'#E6C9B2',k,1.4);for(let i=-3;i<=3;i++)at(g,i*4.2,-h+34,-Q+i*.09,1,g=>{petal(g,11.5,2);ink(g,i%2?GO:'#CFA58F',k,.7)});for(const e of[-1,1])at(g,e*2,-h+12,0,[e,1],g=>{body(g,[[[0,8,5],[6,5,5],[11,-1,3.8],[15,3,2.4]],[[9,-5,1.2],[13,-10,1],[10,-12,.5]]],'#CFA58F',k,1);eye(g,11.6,-1.4,k)});g.beginPath();g.rect(-5,-h+3,10,11);ink(g,'#E6C9B2',k,1.1);rosette(g,0,-h+8,3.2,6,gp,0,1);g.beginPath();g.rect(-w-6,-h,2*w+12,4);ink(g,GO,k,1.2);
   poly(g,[[-w,h-28],[-w-7,h-8],[w+7,h-8],[w,h-28]]);ink(g,'#E6C9B2',k,1.4);for(let i=-3;i<=3;i++)at(g,i*2.6,h-28,Q-i*.1,1,g=>{petal(g,18,2.4);ink(g,i%2?GO:'#CFA58F',k,.7)});g.beginPath();g.rect(-w-8,h-8,2*w+16,8);ink(g,GO,k,1.3);for(let i=-3;i<=3;i++)dot(g,i*5,h-4,1.5,NV);for(const e of[-1,1])for(let y=-h+48;y<h-40;y+=17){leaf(g,e*(w+5),y,8.4,e>0?-1:PI+1,e*.7,np,np.s);dot(g,e*(w+5),y+6,1.3,'#B9525A')}});yield;
  const nP=2*max(1,round((X-40)/110)),pw=2*X/nP;for(const s of[1,-1])for(let i=0;i<nP;i++){const x=-X+(i+.5)*pw;at(g,x,s*oy0,0,1,g=>{const w=pw-38,h=29;g.fillStyle=k;g.fillRect(-w/2-3.4,-h/2-3.4,w+6.8,h+6.8);g.fillStyle=GO;g.fillRect(-w/2-2.6,-h/2-2.6,w+5.2,h+5.2);vista(g,w,h,(i+(s>0?2:0))%4,[4,1,0,5,3,2][(i+(s>0?3:0))%6],k);g.beginPath();g.rect(-w/2,-h/2,w,h);st(g,1.1,k);for(const e of[-1,1]){if(e>0&&i<nP-1)for(const q of[-1,1])leaf(g,e*pw/2,q*3,14,q*Q,.5,np,np.s);if(e>0&&i<nP-1){rosa(g,e*pw/2,0,7.6,'#C9525A',k);for(const q of[-1,1])rosa(g,e*pw/2,q*13,4.2,q>0?'#EBC7A8':'#D98A86',k,2)}}})}yield;
  for(const a of[1,-1])for(const b of[1,-1])at(g,a*ox0,b*oy0,0,1,g=>{const r=18.4;circ(g,0,0,r);ink(g,GO,k,1.6);circ(g,0,0,r-2.4);ink(g,b<0?'#3E7F9E':'#8E3A3A',k,1);g.save();circ(g,0,0,r-2.6);g.clip();man(g,0,-2.6,.5,{k,c:b<0?'#8E3A3A':'#3E6F8E',c2:'#E6CFA0',hat:'crown',beard:13,hair:'#3A2A26',long:24,trim:GO,t:-a*.7,sash:GO});g.restore();for(let i=0;i<4;i++)leaf(g,cos(i*Q+Q/2)*17,sin(i*Q+Q/2)*17,9,i*Q+Q/2,.3,np,np.s)});
  g.save();g.lineJoin='miter';g.beginPath();g.rect(-X,-Y,2*X,2*Y);st(g,4.6,k);st(g,3,GO);st(g,1,k);g.restore();yield*rim(g,c0,L,p)}
 if(v==1){const RD='#7A2C36',rp=on(p,RD,{a:'#E6CE98',b:'#E3A3A0',c:'#7FA6B8',s:'#9A9A5C',t2:'#6E8E88'}),ip=on(p,'#E6D3AC',{a:'#A8413F',b:'#23273F',c:'#C58A4A',s:'#6E7A46',t2:'#5E8A98'});
  const wreath={w:34,f:'#23273F',un:1,mid:1,u:60,kinds:2,fn(g,u,w,i,z){const q=on(p,'#23273F',{s:'#7C8A54',t2:'#A3AE74'});for(const s of[-1,1]){line(g,smp([[0,0,0],[s*u*.25,(i?-1:1)*s*w*.2,0],[s*u*.5,0,0]]));st(g,2,k);st(g,1.1,'#9A8A54');for(const[a,r,l]of[[.17,.9,14],[.3,-.8,13],[.38,.8,12]])leaf(g,s*u*a,(i?-1:1)*s*w*.16,l,s>0?r:PI-r,s*.7,q,a==.3?q.t2:q.s);rosa(g,s*u*.27,-(i?-1:1)*s*w*.27,3.7,'#E9D2A8',k,s);if(!end(z,s))rosa(g,s*u*.5,0,6.6,'#E3A3A0',k,1)}for(let e=0;e<5;e++)leaf(g,0,0,15,e*TAU/5+.4,.6,q,e%2?q.s:q.t2);rosa(g,0,0,9,i?'#C9525A':'#D98A4A',k,.4)},cor(g,w){const q=on(p,'#23273F',{s:'#7C8A54',t2:'#A3AE74'});for(let i=0;i<8;i++)leaf(g,0,0,w*.5,i*Q/2+Q/4,.4,q,i%2?q.s:q.t2);rosa(g,0,0,w*.33,'#C9525A',k,.3)}};
  const L=[B.line(3,'#C9A25A'),B.ros(8,RD,rp,0),wreath,B.vine(9,'#E6D3AC',ip,0),B.line(2.4,'#C9A25A')],c=inner(c0,L),nx=2*round((c.x/43-1)/2)+1,ny=5,W=2*c.x/nx,H=2*c.y/ny,b=3.6;
  g.save();clipIn(g,c);ground(g,c,'#23273F');yield;
  // every panel has its own season and its own view; in a net of five, one holds a bouquet
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=-c.x+(i+.5)*W,y=-c.y+(j+.5)*H,a=i-(nx-1)/2,d=j-2,w=W-2*b,h=H-2*b,fl=(((a+2*d)%5)+5)%5==0;if(abs(x)>c.vx+W||abs(y)>c.vy+H)continue;at(g,x,y,0,1,g=>{g.fillStyle=k;g.fillRect(-w/2-2.5,-h/2-2.5,w+5,h+5);g.fillStyle='#C9A25A';g.fillRect(-w/2-1.8,-h/2-1.8,w+3.6,h+3.6);fl?nosegay(g,w,h,abs(a*3+d*5+20)%4,p,k):vista(g,w,h,(((a+d*3)%4)+4)%4,(i+2*j+(j>2?1:0))%6+6*((i*3+j)%9),k);g.beginPath();g.rect(-w/2,-h/2,w,h);st(g,1.2,k)});if(i%3==2)yield}
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++)at(g,-c.x+i*W,-c.y+j*H,0,1,g=>{poly(g,[[0,-5],[5,0],[0,5],[-5,0]]);ink(g,RD,k,1.2);rosette(g,0,0,2.8,6,rp,0,0)});
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 4 · Ahar */
weave2('ahar','اهر','Ahar','Ahar',['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/ahar-rugs/','https://rugtherock.com/blogs/magazine/ahar-village-rugs-six-designs'],['brick rose','rose red'],
 [pot('#1A1218','#25253F','#B5533F','#25253F','#E0D2B8','#25253F','#C98A5A','#7A7448','#6F7F92','#EDE2CB'),
  pot('#17111A','#1F2340','#A8453F','#1F2340','#E6D7B6','#1F2340','#C39A55','#6E6A40','#6E8299','#F0E5CC')],
 function*(g,p,c0){const v=c0.v,NV='#25253F',IV='#E0D2B8',GO='#B98E52',BL='#6F7F92',np=on(p,v?'#1F2340':NV,{a:IV,b:'#C0604A',c:GO,s:'#8F8A56',t2:BL}),ip=on(p,IV,{a:'#B5533F',b:NV,c:GO,s:'#7A7448',t2:BL}),gp=on(p,GO,{a:'#8E2F2C',b:NV,c:IV,s:'#5E5A34',t2:BL});
 if(v==0){
  const L=[B.line(3,'#8E3A30'),B.vine(9,GO,gp,0),flora(47,NV,np,{u:2.5,l:'#C0604A',v2:0}),B.vine(9,GO,gp,1),B.line(2.2,IV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/279;
  g.save();clipIn(g,c);ground(g,c,p.g);yield;
  const C=shift(contour(98*kx,74,4,.34,1.75),X,Y),ra=a=>1/sqrt((cos(a)/(112*kx))**2+(sin(a)/97)**2),n=16;
  // the sixteen petals of the medallion, long and short by turns
  const Mo=Array.from({length:320},(_,i)=>{const t=i/320*TAU,q=abs(cos(t*n/4)),r=ra(t)*(.80+.2*q**1.5);return[cos(t)*r,sin(t)*r]});
  // palmettes in a bracket of split leaves, on the long axis
  const px=178*kx,big=[[px,0,24],[232*kx,0,12],[0,Y-24,14],[122*kx,Y-27,13],[X-24,46,12],[150*kx,66,12],[208*kx,62,11]];
  const sk=[[116*kx,20,-.12,62,1],[96*kx,60,.35,56,1],[52*kx,92,.05,50,1],[X-70*kx,26,.5,44,-1]];
  yield*quad(g,fld(c,{...p,s:'#6E6A40',a:IV,b:NV,c:'#D9A06A'},{seed:14,scale:.72,big:.25,gap:1.4},null,k=>{cut(k,C,8);cut(k,Mo,7);holes(k,big.map(([x,y,r])=>[x,y,r*1.35]));for(const[x,y,a,l,s]of sk){k.save();k.translate(x,y);k.rotate(a);k.beginPath();k.ellipse(l*.42,-s*l*.3,l*.5,l*.24,-s*.2,0,TAU);k.fill();k.restore()}}));yield;
  quadDo(g,()=>{for(const[x,y,a,l,s]of sk)at(g,x,y,a,1,g=>sickle(g,l,s>0?NV:'#8E3A30',p.k,s>0?np:p,s))});yield;
  for(const s of[1,-1])at(g,0,0,0,[s,1],g=>{for(const e of[1,-1]){at(g,px-30,e*6,e*.75,[1,e],g=>split(g,46,NV,p.k,IV));at(g,px+30,e*8,PI-e*.7,[1,-e],g=>split(g,38,NV,p.k,IV))}at(g,px+2,0,0,1,g=>{palmette(g,0,0,24,0,{...p,a:IV,b:NV,c:GO},0)});palmette(g,232*kx,0,11,0,{...p,a:GO,b:NV,c:IV},0)});
  quadDo(g,()=>{for(const[x,y,r]of big.slice(2))if(x)palmette(g,x,y,r,atan2(y,x),{...p,a:r>12?IV:GO,b:NV,c:BL},r>12?0:2)});for(const s of[1,-1])palmette(g,0,s*(Y-24),14,s*Q,{...p,a:IV,b:NV,c:GO},0);yield;
  // ivory corners with scrolls and flowers
  quadDo(g,()=>{fill(g,C,IV);bands(g,C,[[8,p.k],[6.6,NV],[3.4,p.k],[2.2,GO]])});
  yield*quad(g,fld(c,ip,{seed:5,scale:.6,big:.2,gap:1.2},k=>{trace(k,C);k.fill()},k=>{bands(k,C,[[17,'#000']]);holes(k,[[X-39*kx,Y-32,27,24],[X-82*kx,Y-14,14,12],[X-13,Y-62,13,14]])}));
  quadDo(g,()=>{at(g,X-39*kx,Y-32,-2.45,.92,g=>{for(const e of[1,-1])at(g,-14,e*3,e*.85,[1,e],g=>split(g,31,NV,p.k,'#C98A5A'));palmette(g,2,0,14,0,ip,0)});palmette(g,X-82*kx,Y-13,9,-1.7,{...ip,a:NV,b:GO},0);palmette(g,X-12,Y-62,9,-2.9,{...ip,a:NV,b:GO},0)});yield;
  // the great flower
  const petalAt=(a,l,w,f,rm)=>at(g,0,0,a,1,g=>{ogee(g,l,w,18);ink(g,rm,p.k,2.2);ogee(g,l-3.4,w-2.4,20);ink(g,f,p.k,1);const q=f==NV?np:f==IV?ip:{...p,a:IV,b:NV,c:GO};line(g,[[24,0],[l*.6,0]]);st(g,1.8,p.k);st(g,1,q.s);for(const e of[1,-1]){leaf(g,l*.42,0,l*.2,e*.7,e*.8,q,q.s);leaf(g,l*.56,0,l*.16,e*.8,e*.8,q,q.t2)}palmette(g,l*.72,0,min(9.5,w*.62),0,q,0);if(w>12)for(const e of[1,-1])rosette(g,l*.6,e*w*.62,2.8,6,q,0,2)});
  for(let i=1;i<n;i+=2){const a=i*TAU/n;petalAt(a,ra(a)*1.02,17,NV,IV)}yield;for(let i=0;i<n;i+=2){const a=i*TAU/n;petalAt(a,ra(a)*1.0,17.5,i%4?'#B5533F':IV,i%4?IV:NV)}yield;
  for(let i=0;i<n;i++){const a=(i+.5)*TAU/n;at(g,0,0,a,1,g=>{ogee(g,ra(a)*.6,9.4,14);ink(g,GO,p.k,1.6);ogee(g,ra(a)*.6-3,6.6,16);ink(g,i%2?'#8E3A30':NV,p.k,.8);leaf(g,24,0,ra(a)*.6-32,0,0,{k:p.k,s:IV},IV)})}
  rosette(g,0,0,31,16,{...p,a:IV,b:NV,c:'#B5533F',k:p.k},0,0);rosette(g,0,0,15,10,{...p,a:GO,b:NV,c:IV},0,1);
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){const RO='#A8453F',N2='#1F2340',IV2='#E6D7B6',G2='#C39A55',B2='#6E8299',C=[IV2,'#C98A78',G2,B2],rp={...p,a:IV2,b:N2,c:G2,g:RO},iq=on(p,IV2,{a:RO,b:N2,c:G2,s:'#6E6A40',t2:B2});
  // the border of melon and fish: the melon in a lozenge, the fish a toothed leaf
  const melon={w:46,f:N2,un:1,mid:1,kinds:2,u:92,fn(g,u,w,i,z){const e=i?-1:1;for(const s of[-1,1]){at(g,s*u*.25,s*e*4,s*e*.62+(s>0?0:PI),1,g=>{poly(g,[[-19,-3],[-10,-8],[-4,-5.4],[3,-9],[9,-6],[16,-9],[21,-2],[16,3],[9,.6],[2,5],[-6,2],[-13,5],[-20,2]]);g.lineJoin='miter';ink(g,s>0?B2:'#8E4A5A',p.k,1.4);line(g,[[-15,-1],[-4,-1.6],[6,-3.4],[16,-3.6]]);st(g,1,IV2)});for(const q of[1,-1])vrose(g,s*u*.25+q*8,q*-s*e*15,4.2,np,[q>0?G2:'#C0604A',IV2,N2]);astem(g,[[s*u*.42,-s*e*13],[s*u*.36,-s*e*13],[s*u*.32,-s*e*9]],'#8F8A56',p.k,1.2)}
    const lz=(x,A,D)=>{for(const[q,c]of[[1,G2],[.8,D]]){poly(g,stairLoz(x,19*q,20*q,3.2));g.lineJoin='miter';ink(g,c,p.k,1.4)}vrose(g,x,0,8.6,np,[A,D==N2?RO:N2,D,G2])};lz(0,i?'#C98A78':IV2,i?N2:RO);for(const s of[-1,1])if(!end(z,s))vrose(g,s*u*.5,0,12.5,np,[IV2,'#C0604A',N2,G2])},cor(g,w){vrose(g,0,0,14.5,np,[IV2,'#C0604A',N2,G2])}};
  const L=[B.line(3,G2),vguard(9,RO,rp,[G2,IV2,N2]),melon,vguard(9,G2,gp,['#8E2F2C',N2,IV2]),B.line(2.2,N2)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/280;
  g.save();clipIn(g,c);ground(g,c,RO);yield;
  const M=full4([[126*kx,0],[100*kx,26],[100*kx,34],[88*kx,34],[88*kx,86],[36*kx,86],[36*kx,96],[27*kx,96],[0,122]]),I=full4([[104*kx,0],[86*kx,18],[86*kx,30],[72*kx,30],[72*kx,44],[44*kx,44],[44*kx,70],[30*kx,70],[30*kx,82],[20*kx,82],[0,102]]);
  // small ivory corners in seven steps
  const cr=[[X-122*kx,Y+2],[X-122*kx,Y-12]];for(let i=1;i<=7;i++){cr.push([X-(122-15.4*i+15.4)*kx,Y-12-(i-1)*11.6],[X-(122-15.4*i)*kx,Y-12-(i-1)*11.6])}cr.push([X-14*kx,Y-92],[X+2,Y-92],[X+2,Y+2]);
  quadDo(g,()=>{trace(g,cr);g.fillStyle=IV2;g.fill();g.save();g.clip();under(g,X-150,Y-120,150,120,{t:T(IV2,.03),u:T(IV2,-.04)},3,.8);g.restore();lines(g,cr,[[7,p.k],[5.4,N2],[2,G2]])});yield;
  // the hanging figure: a six-sided shield with combs on both sides, and a palmette above it
  const X1=177*kx,hang=g=>{astem(g,[[-50,0],[44,0]],G2,p.k,2);for(const e of[-1,1])for(let i=0;i<7;i++){const x=-21+i*7;poly(g,[[x-1.4,e*15],[x+1.4,e*15],[x+4.4,e*(27-abs(i-3)*1.6)],[x+.6,e*(29-abs(i-3)*1.6)]]);g.lineJoin='miter';ink(g,i%2?N2:G2,p.k,1)}for(const[q,f]of[[1,N2],[.82,G2],[.7,'#8E2F2C']]){poly(g,[[-30*q,0],[-21*q,-17*q],[21*q,-17*q],[30*q,0],[21*q,17*q],[-21*q,17*q]]);ink(g,f,p.k,1.4)}for(let i=-2;i<=2;i++)vrose(g,i*7.2,0,3.4,rp,[i%2?G2:IV2,N2,RO]);for(const e of[-1,1]){astem(g,[[30,e*4],[38,e*12],[38,e*22],[28,e*30],[14,e*32]],N2,p.k,4);poly(g,[[14,e*28],[4,e*33],[14,e*37]]);ink(g,G2,p.k,1)}};
  const big=[{r:13,n:60,sp:58,node:1,gap:4,fn:(g,x,y,i,a,ax)=>i%2?at(g,x,y,ax==1?PI:ax==2?Q:atan2(y,x)+Q,1,g=>apal(g,10.5,rp,[IV2,N2,G2,'#6E6A40'])):vrose(g,x,y,12,rp,[N2,IV2,RO,G2])}];
  yield*sowAll(g,c,except(c,k=>{clear(k,M,8);clear(k,cr,8);holes(k,[[X1,0,54,40]]);k.fillRect(244*kx,0,60,24)}),[...big,...seeds(rp,[IV2,N2,G2,'#D9A08C'])],{seed:8,stem:'#8E8A50',k:p.k,reach:80});yield;
  // three branches that leave the medallion at right angles
  for(const s of[1,-1]){at(g,s*X1,0,0,[s,1],hang);at(g,s*248*kx,0,s*Q,1,g=>apal(g,14,rp,[IV2,N2,G2,'#6E6A40']))}yield;
  yield*sowAll(g,c,k=>{k.save();trace(k,cr);k.fill();k.globalCompositeOperation='destination-out';lines(k,cr,[[17,'#000']]);holes(k,[[X-30*kx,Y-24,14,14],[X-60*kx,Y-20,8,20],[X-32*kx,Y-52,18,7],[X-46*kx,Y-40,9,9]]);k.restore()},seeds(iq,[RO,N2,G2,B2],.82),{seed:6,stem:'#6E6A40',k:p.k,reach:50});
  // in the corners bold hooks round a flower
  quadDo(g,()=>{at(g,X-30*kx,Y-24,0,1,g=>{for(const e of[0,1]){g.save();if(e)g.transform(0,1,1,0,0,0);astem(g,[[-17,-17],[-28,-6],[-28,18]],RO,p.k,3.2);astem(g,[[-28,6],[-36,-2],[-36,-10],[-31,-10]],N2,p.k,2.4);astem(g,[[-28,16],[-22,10],[-22,3]],G2,p.k,2);g.restore()}at(g,-17,-17,-PI/4,1,g=>apal(g,8,iq,[RO,N2,G2,'#6E6A40']));vrose(g,0,0,12.5,iq,[RO,N2,IV2,G2])})});yield;
  // the eight-pointed star
  fill(g,M,N2);lines(g,M,[[9,p.k],[7.2,IV2],[4.4,p.k],[3,RO]]);lines(g,I,[[8,p.k],[6.4,G2],[3.4,p.k]]);fill(g,I,RO);lines(g,I,[[2.4,p.k],[1.2,IV2]]);yield;
  // a square with a palmette in every shoulder
  quadDo(g,()=>{const x=66*kx,y=64;for(const[q,f]of[[17,IV2],[14.4,'#C98A78']]){poly(g,[[x-q*kx,y-q*.7],[x-q*.7*kx,y-q],[x+q*kx,y-q],[x+q*kx,y+q],[x-q*kx,y+q]]);g.lineJoin='miter';ink(g,f,p.k,1.6)}at(g,x+1,y+1,atan2(y,x)+Q,1,g=>apal(g,9.4,rp,[N2,IV2,G2,'#6E6A40']))});
  for(const s of[1,-1]){at(g,s*108*kx,0,s*Q,1,g=>apal(g,9.5,np,[G2,'#C0604A',IV2,'#8F8A56']));at(g,0,s*104,s>0?PI:0,1,g=>apal(g,8.6,np,[G2,'#C0604A',IV2,'#8F8A56']))}
  yield*sowAll(g,c,inside(I,k=>{k.fillRect(0,0,45*kx,23);k.fillRect(0,0,9,62);k.fillRect(0,0,82*kx,9);k.fillRect(38*kx,8,28*kx,16);k.save();k.translate(38*kx,24);k.rotate(.9);k.fillRect(0,-7,34,14);k.restore()},8),seeds(rp,[IV2,N2,G2,'#D9A08C'],.86),{seed:4,stem:'#8E8A50',k:p.k,reach:44});
  // the lying rectangle in its heart, with arms like feathers
  for(let i=0;i<4;i++)at(g,0,0,i*Q,1,g=>{const l=i%2?[24,60]:[42*kx,80*kx];saw(g,l[1],7.6,N2,G2,p.k,rp,7)});quadDo(g,()=>{at(g,34*kx,19,.9,1,g=>saw(g,29,6.2,IV2,'#C98A78',p.k,rp,6));astem(g,[[40*kx,18],[50*kx,18],[56*kx,13]],G2,p.k,2)});
  for(const[a,b,f]of[[42*kx,20,G2],[39*kx,17.4,N2],[31*kx,12.4,IV2],[28.6*kx,10,RO]]){g.beginPath();g.rect(-a,-b,2*a,2*b);g.lineJoin='miter';ink(g,f,p.k,1.6)}for(const s of[1,-1])for(let i=-3;i<=3;i++){poly(g,[[i*9.5*kx-2,s*13.4],[i*9.5*kx+2,s*13.4],[i*9.5*kx+2,s*16.4],[i*9.5*kx-2,s*16.4]]);g.fillStyle=i%2?IV2:G2;g.fill()}for(const x of[-17,0,17])vrose(g,x*kx,0,x?6:8.4,rp,[IV2,N2,G2,RO]);
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 5 · Mehraban of Sarab */
/* the samovar border made simple: an eight-sided flower, from it two arms that turn up or down and end in a hook */
const kettle=(w,f,p,C,o={})=>({w,f,e:o.e,un:1,mid:1,kinds:2,u:w*(o.u||1.9),fn(g,u,w,i,z){const e=i?-1:1,y=q=>e*q*w;for(const s of[-1,1]){const x=q=>s*q*u;astem(g,[[x(.14),y(.2)],[x(.25),y(.34)],[x(.38),y(.34)],[x(.38),0],[x(.5),0]],C[0],p.k,w*.052);if(!end(z,s))astem(g,[[x(.16),y(-.2)],[x(.24),y(-.34)],[x(.36),y(-.34)],[x(.36),y(-.2)],[x(.29),y(-.2)]],C[0],p.k,w*.052);poly(g,[[x(.38),y(.2)],[x(.46),y(.28)],[x(.44),y(.4)],[x(.38),y(.34)]]);g.lineJoin='miter';ink(g,C[3],p.k,.9);if(!end(z,s))vrose(g,x(.3),0,w*.085,p,[C[1],C[0],f]);if(!end(z,s)){vrose(g,s*u*.5,0,w*.16,p,[C[2],C[0],f,C[1]]);for(const q of[-1,1]){poly(g,[[s*u*.5-w*.05,q*w*.42],[s*u*.5+w*.05,q*w*.42],[s*u*.5,q*w*.28]]);ink(g,C[3],p.k,.8)}}}for(const[q,c]of[[.31,C[0]],[.255,i?C[2]:C[1]]]){poly(g,eight(w*q));g.lineJoin='miter';ink(g,c,p.k,1.4)}for(let j=0;j<8;j++)at(g,0,0,j*PI/4,1,g=>{poly(g,[[w*.05,0],[w*.12,-w*.042],[w*.2,0],[w*.12,w*.042]]);ink(g,j%2?C[3]:C[0],p.k,.7)});for(const s of[-1,1]){poly(g,[[-w*.05,s*w*.31],[w*.05,s*w*.31],[w*.09,s*w*.42],[-w*.09,s*w*.42]]);ink(g,C[3],p.k,.9)}},cor(g,w){for(const[q,c]of[[.36,C[0]],[.3,C[1]]]){poly(g,eight(w*q));g.lineJoin='miter';ink(g,c,p.k,1.4)}vrose(g,0,0,w*.22,p,[C[0],C[3],f,C[2]])}});
/* a tree lying on its side, its boughs like the teeth of a comb */
const comb=(g,l,n,h,c,k,w=2)=>{for(let i=0;i<n;i++){const x=l*(.12+.76*i/(n-1)),q=h*(1-.62*i/(n-1));for(const s of[-1,1])astem(g,[[x,0],[x+q*.5,s*q*.5],[x+q*.5,s*q]],c,k,w*.8)}astem(g,[[0,0],[l,0]],c,k,w)};
weave2('mehraban','مهربان','Mehraban','Mehraban',['https://shahabrug.com/magnificent-mehraban-carpet/',null],['crimson','deep red'],
 [pot('#140D10','#1C1618','#A0223A','#1C1618','#E9DDBF','#24305A','#A07C4D','#7A5A3A','#5E7A8C','#F2E8D0'),
  pot('#120D10','#1F1A1E','#96243A','#1F1A1E','#E9DDBF','#24305A','#B58A52','#7E7A4A','#6886A0','#F2E8D0')],
 function*(g,p,c0){const v=c0.v,RD='#A0223A',BK='#1F181B',IV='#E9DDBF',NV='#24305A',TN='#A87F4E',GR='#6E6C48',BL='#6886A0',rp=on(p,RD,{a:IV,b:BK,c:TN,s:GR,t2:NV}),kp=on(p,BK,{a:IV,b:RD,c:TN,s:'#8E8450',t2:BL}),ip=on(p,IV,{a:RD,b:BK,c:TN,s:GR,t2:NV}),tp=on(p,'#A8604A',{a:IV,b:BK,c:TN,s:'#3A2A26',t2:NV});
 if(v==0){
  const L=[B.line(3,TN),vguard(9,'#A8604A',tp,[BK,IV,NV]),kettle(44,BK,kp,[IV,'#C9455A',NV,TN]),vguard(9,'#A8604A',tp,[BK,IV,NV]),B.line(2.2,BK)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/281;
  g.save();clipIn(g,c);ground(g,c,RD);yield;
  // the ivory lozenge: its edge goes in broad steps, a tooth on every step
  const E=[[228*kx,0]],N=11;for(let i=0;i<N;i++){const x=t=>228*kx*(1-t/N)+0,y=t=>(Y-4)*t/N;E.push([x(i),y(i)+5],[x(i)-6*kx,y(i+1)-2],[x(i+1)+5*kx,y(i+1)-2],[x(i+1)+5*kx,y(i+1)+2.6])}E.push([0,Y-2]);const Lz=full4(E),
   S=full4([[136*kx,0],[106*kx,27],[88*kx,27],[88*kx,74],[33*kx,74],[33*kx,90],[0,120]]),D=full4([[72*kx,0],[0,62]]);
  // dark blue blocks in the corners, a small red one in each
  const bl=[[X-86*kx,Y+2],[X-86*kx,Y-20],[X-70*kx,Y-20],[X-70*kx,Y-38],[X-52*kx,Y-38],[X-52*kx,Y-56],[X-28*kx,Y-56],[X-28*kx,Y-68],[X+2,Y-68],[X+2,Y+2]],hk=[[X-96*kx,Y-52,26],[X-134*kx,Y-20,22],[X-34*kx,Y-88,16]];
  const leafy=(q,C,z=1)=>[{r:8*z,n:120,sp:31*z,gap:2.2,fn:(g,x,y,i,a)=>{const s=i%2?1:-1;at(g,x,y,a,[1,s],g=>{astem(g,[[-9*z,3*z],[-3*z,3*z],[2*z,-2*z],[8*z,-2*z]],q.s,p.k,1);vleaf(g,-3*z,2*z,8*z,.5,1,C[i%3],p.k);vleaf(g,1*z,-1*z,8*z,-.9,-1,C[(i+1)%3],p.k);poly(g,[[7*z,-5*z],[11*z,-2*z],[7*z,1*z]]);ink(g,C[(i+2)%3],p.k,.9)})}},...seeds(q,C,z)];
  yield*sowAll(g,c,except(c,k=>{clear(k,Lz,7);clear(k,bl,7);holes(k,hk.map(([x,y,r])=>[x,y,r*.92,r*.8]))}),leafy(rp,[IV,BK,'#D9808A',TN],1),{seed:5,stem:'#3A1218',k:p.k,reach:40});
  // the great ivory hooks beside the corners
  quadDo(g,()=>{for(const[P,w]of[[[[X-72*kx,Y-46],[X-88*kx,Y-46],[X-98*kx,Y-56],[X-116*kx,Y-56],[X-116*kx,Y-42],[X-104*kx,Y-42]],5],[[[X-94*kx,Y-13],[X-122*kx,Y-13],[X-132*kx,Y-23],[X-150*kx,Y-23],[X-150*kx,Y-10],[X-141*kx,Y-10]],4.4],[[[X-20*kx,Y-76],[X-34*kx,Y-84],[X-34*kx,Y-99],[X-22*kx,Y-99],[X-22*kx,Y-92]],4]])astem(g,P,IV,p.k,w);
   trace(g,bl);g.fillStyle=NV;g.fill();lines(g,bl,[[6,p.k],[4.4,IV],[1.4,p.k]]);for(const[x,y,r]of[[X-24*kx,Y-24,20]]){for(const[q,f]of[[1,p.k],[.93,'#B3283E'],[.62,BK],[.52,'#B3283E']]){g.fillStyle=f;g.fillRect(x-r*q*kx,y-r*q,2*r*q*kx,2*r*q)}vrose(g,x,y,7.4,rp,[IV,TN,BK])}for(const[x,y]of[[X-60*kx,Y-14],[X-38*kx,Y-54+4],[X-14*kx,Y-56]])vrose(g,x,y,6,kp,[IV,'#C9455A',NV]);for(const[x,y,q]of[[X-76*kx,Y-9,0],[X-60*kx,Y-28,1],[X-50*kx,Y-28,0],[X-48*kx,Y-8,1],[X-14*kx,Y-46,0],[X-36*kx,Y-49-9,1],[X-20*kx,Y-62,0],[X-4*kx,Y-52,1]]){poly(g,[[x-2.8,y],[x,y-2.8],[x+2.8,y],[x,y+2.8]]);ink(g,q?TN:IV,p.k,.8)}});yield;
  // the lozenge and what stands in it: a claw-footed palmette at each end, combs, birds' heads
  fill(g,Lz,IV);lines(g,Lz,[[5,p.k],[3.4,'#6A3A2C'],[1.2,p.k]]);
  const cb=[[104*kx,48,-.72],[56*kx,96,-.9]];
  yield*sowAll(g,c,inside(Lz,k=>{clear(k,S,6);holes(k,[[170*kx,0,33,26],[128*kx,44,20,16],[56*kx,106,17,17]])},7),leafy(ip,[BK,RD,TN,NV],.84),{seed:9,stem:'#4A3A2C',k:p.k,reach:36});
  for(const s of[1,-1])at(g,s*166*kx,0,s*Q,1,g=>{for(const e of[-1,1])for(let i=0;i<3;i++)astem(g,[[e*(4+i*2),10-i*9],[e*(15+i*3),4-i*9],[e*(15+i*3),-6-i*9],[e*(21+i*2),-11-i*9]],BK,p.k,3);apal(g,18,ip,[BK,RD,TN,GR])});
  quadDo(g,()=>{at(g,124*kx,42,.74,1,g=>comb(g,24,5,13,RD,p.k,2));at(g,52*kx,100,1.05,1,g=>comb(g,26,5,13,BK,p.k,2))});yield;
  // the black star and its camel-coloured leaves
  fill(g,S,BK);lines(g,S,[[8,p.k],[6.4,TN],[3,p.k],[1.6,'#C9455A']]);
  quadDo(g,()=>{at(g,34*kx,31,atan2(37,44*kx),1,g=>{const l=hypot(44*kx,37);for(const[q,f]of[[1,TN],[.8,'#C49A66']]){poly(g,[[l*(1-q)*.5,-11*q],[l*.62,-17*q],[l*.86*q+l*.07,-13*q],[l*(.5+.52*q),0],[l*.86*q+l*.07,13*q],[l*.62,17*q],[l*(1-q)*.5,11*q]]);g.lineJoin='miter';ink(g,f,p.k,1.3)}at(g,l*.2,0,0,1,g=>comb(g,l*.62,4,10,BK,p.k,1.6))});vrose(g,24*kx,82-10,5.4,kp,[IV,'#C9455A',BK]);vrose(g,100*kx,18,4.6,kp,[IV,TN,BK])});
  for(const s of[1,-1]){at(g,s*103*kx,0,s*Q,1,g=>apal(g,14,kp,['#C9455A',IV,TN,'#8E8450']));at(g,0,s*90,s>0?PI:0,1,g=>apal(g,13,kp,['#C9455A',IV,TN,'#8E8450']))}yield;
  // the red diamond with a dark cross and a flower
  lines(g,D,[[8,p.k],[6.4,TN],[3,p.k]]);fill(g,D,'#B3283E');lines(g,D,[[2.6,p.k],[1.3,IV]]);const db=full4([[72*kx,0],[0,62]]);yield*sowAll(g,c,inside(db,k=>{k.fillRect(0,0,64*kx,10);k.fillRect(0,0,10,54)},5),seeds(rp,[IV,BK,TN,NV],.62),{seed:3,stem:'#3A1218',k:p.k,reach:22});
  for(let i=0;i<4;i++)at(g,0,0,i*Q,1,g=>saw(g,i%2?55:64*kx,9,NV,i%2?TN:IV,p.k,rp,6));for(const[q,c1]of[[17,p.k],[15.6,TN],[13,NV]]){poly(g,eight(q));g.fillStyle=c1;g.fill()}vrose(g,0,0,11.5,rp,[IV,RD,BK,TN]);
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){
  const L=[B.line(3,IV),vguard(9,IV,ip,[RD,BK,NV]),kettle(42,NV,on(p,NV,{a:IV,b:RD,c:TN,s:GR,t2:BL}),[IV,'#B3283E',BK,TN],{u:2.05}),vguard(9,IV,ip,[RD,NV,BK]),B.line(2.2,BK)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/283,C=[IV,BK,TN,'#D9808A'];const FR='#96243A',fp=on(p,FR,{a:IV,b:BK,c:TN,s:'#8E8450',t2:BL});
  g.save();clipIn(g,c);ground(g,c,FR);yield;
  // the scattered design: great flowers hold their places, stems with corners go round them, the same in all four quarters
  const P=[['p',0,0,0,0],['p',118*kx,0,26,Q],['p',226*kx,0,27,-Q],['p',0,86,25,PI],['r',64*kx,46,19,0],['p',150*kx,76,26,Q*1.6],['r',224*kx,66,20,0],['p',252*kx,122,22,-2.3],['r',80*kx,118,20,0],['p',170*kx,136,19,PI],['r',14*kx+0,140,0,0]].filter(e=>e[3]),
   ST=[[[118*kx,0],[96*kx,22],[64*kx,46],[30*kx,46],[0,76]],[[64*kx,46],[64*kx,84],[80*kx,118],[112*kx,118],[150*kx,86]],[[118*kx,0],[150*kx,32],[150*kx,62]],[[150*kx,76],[190*kx,76],[200*kx,66],[224*kx,66]],[[224*kx,66],[224*kx,30],[226*kx,12]],[[224*kx,76],[224*kx,100],[240*kx,116]],[[80*kx,124],[96*kx,140],[150*kx,140],[170*kx,136]],[[0,96],[34*kx,130],[66*kx,130]]],
   LF=[[96*kx,22,34,-.3,1],[36*kx,46,30,2.7,1],[64*kx,74,32,.55,-1],[116*kx,118,30,-.7,-1],[150*kx,36,36,-.35,1],[192*kx,74,30,-.9,-1],[224*kx,38,30,.5,1],[224*kx,92,32,2.5,1],[120*kx,140,30,-2.7,1],[34*kx,128,30,-1.2,1],[186*kx,20,34,.15,1],[268*kx,70,30,-1.9,1]];
  yield*sowAll(g,c,except(c,k=>{holes(k,[[0,0,34],...P.map(([,x,y,r])=>[x,y,r*1.14])]);for(const q of ST){line(k,q);k.lineJoin='miter';k.lineWidth=7;k.stroke()}for(const[x,y,l,a]of LF){k.save();k.translate(x,y);k.rotate(a);k.fillRect(-2,-7,l+4,14);k.restore()}}),seeds(fp,C,.95),{seed:12,stem:'#7E7440',k:p.k,reach:46});
  quadDo(g,()=>{for(const q of ST)astem(g,q,'#A8925A',p.k,1.9);for(const[x,y,l,a]of LF)at(g,x,y,a,1,g=>saw(g,l,8,l>31?NV:GR,IV,p.k,fp,6))});yield;
  quadDo(g,()=>{P.forEach(([t,x,y,r,a],i)=>t=='r'?vrose(g,x,y,r*.96,fp,i%3?[IV,NV,FR,TN]:[TN,BK,IV,NV]):at(g,x,y,a,1,g=>apal(g,r*.86,fp,i%2?[NV,IV,TN,GR]:[IV,BK,'#D9808A',GR])))});yield;
  // the flower with eight petals in the middle, in a star
  for(const[q,f]of[[37,TN],[33.6,BK]])starPoly(g,q,f,p.k);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{poly(g,[[8,-3],[17,-6.6],[25,0],[17,6.6],[8,3]]);g.lineJoin='miter';ink(g,i%2?IV:'#B3283E',p.k,1.3);poly(g,[[12,0],[17,-2.6],[21,0],[17,2.6]]);g.fillStyle=i%2?NV:TN;g.fill()});vrose(g,0,0,9,rp,[IV,TN,BK]);
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 6 · Ardabil */
const octa=(a,b,c)=>[[-a+c,-b],[a-c,-b],[a,-b+c],[a,b-c],[a-c,b],[-a+c,b],[-a,b-c],[-a,-b+c]];
const slab=(g,O,x,y,f,k,w=1.4)=>{poly(g,O.map(([a,b])=>[a+x,b+y]));g.lineJoin='miter';ink(g,f,k,w)};
/* the star of Shirvan: eight rays, each half light and half dark */
const rays=(g,x,y,r,C,k)=>at(g,x,y,0,1,g=>{g.lineJoin='miter';for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{const w=r*.21;poly(g,[[0,0],[r*.5,-w],[r,0],[r*.5,w]]);ink(g,C[0],k,1.1);poly(g,[[0,0],[r*.5,w],[r,0]]);g.fillStyle=C[1];g.fill()});poly(g,eight(r*.2));ink(g,C[2],k,.8)});
/* ram's horns on a staff, four or two */
const ram=(g,x,y,z,a,c,k,n=2,c2)=>at(g,x,y,a,z,g=>{for(let i=0;i<n;i++)at(g,0,0,i*(n==4?Q:PI),1,g=>{astem(g,[[0,0],[0,-15]],c,k,3.4);for(const s of[-1,1])astem(g,[[0,-13],[s*9,-13],[s*9,-5],[s*5,-5]],c,k,2.6)});poly(g,[[0,-5],[5,0],[0,5],[-5,0]]);g.lineJoin='miter';ink(g,c2||c,k,1.1)});
/* a small stepped tree with straight boughs */
const pineS=(g,x,y,z,c,k,n=3)=>at(g,x,y,0,z,g=>{const O=[];for(const s of[1,-1])for(let i=0;i<n*2+1;i++){const q=s>0?i:n*2-i,t=(q-n)/n;O.push([s*(8-abs(t)*5),(q-.5)*6-n*6],[s*(8-abs(t)*5),(q+.1)*6-n*6],[s*2.4,(q+.1)*6-n*6],[s*2.4,(q+.5)*6-n*6]);if(s<0){const l=O.splice(-4);O.push(...l.reverse())}}poly(g,O);g.lineJoin='miter';ink(g,c,k,1.1/z)});
const essB=(w,f,p,C)=>({w,f,kinds:2,u:w*1.7,fn(g,u,w,i,E){const z=w/12;at(g,0,0,.5,z,g=>{astem(g,[[-5,-3],[-1,-3],[-1,3],[4,3]],C[i],p.k,2.3)});for(const s of[-1,1])if(!end(E,s))gul(g,s*u/2,0,w*.13,p,0)},cor(g,w){poly(g,[[0,-w*.34],[w*.34,0],[0,w*.34],[-w*.34,0]]);ink(g,C[0],p.k,1)}});
const chainB=(w,f,p,C)=>({w,f,kinds:2,u:w*1.35,fn(g,u,w,i){g.lineJoin='miter';poly(g,[[-u*.46,0],[0,-w*.42],[u*.46,0],[0,w*.42]]);ink(g,C[i],p.k,1);poly(g,[[-u*.2,0],[0,-w*.18],[u*.2,0],[0,w*.18]]);ink(g,C[2],p.k,.7)},cor(g,w){poly(g,[[0,-w*.4],[w*.4,0],[0,w*.4],[-w*.4,0]]);ink(g,C[0],p.k,1);poly(g,[[0,-w*.17],[w*.17,0],[0,w*.17],[-w*.17,0]]);ink(g,C[2],p.k,.7)}});
weave2('ardabil','اردبیل','Ardabil','Ardabil',['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/ardebil-rugs/','https://www.jozan.net/oriental-rugs-textiles/persian-rugs/ardebil-rugs/'],['ivory, red and navy','ivory, green and rose'],
 [pot('#17131C','#1E2145','#EADDBD','#1E2145','#A8323A','#1E2145','#6C9CC0','#4E6B3E','#5E8F5A','#F4EAD2'),
  pot('#17151A','#4E5F34','#ECDCAE','#1E2145','#B34B4D','#6F7F43','#D0B040','#1E2145','#8FA4C0','#F6ECD0')],
 function*(g,p,c0){const v=c0.v,k=p.k,IV=p.g,RD=v?'#B34B4D':'#A8323A',NV='#1E2145',BL=v?'#8FA4C0':'#6C9CC0',GN=v?'#6F7F43':'#4E7A4E',YE='#D0B040',rp=on(p,RD,{a:IV,b:NV,c:BL,s:IV,t2:GN}),np=on(p,NV,{a:IV,b:RD,c:BL,s:BL,t2:GN}),ip=on(p,IV,{a:RD,b:NV,c:BL,s:GN,t2:NV});
 if(v==0){
  // the boxed border: by turns a blue box full of little squares and an ivory one with a dark red star-cross
  const box={w:38,f:RD,kinds:2,u:39,fn(g,u,w,i,z){const q=15.4,B0=(x,i)=>at(g,x,0,0,1,g=>{g.lineJoin='miter';g.beginPath();g.rect(-q,-q,2*q,2*q);ink(g,i?IV:'#4F80AC',k,2);if(i){for(let e=0;e<4;e++)at(g,0,0,e*Q,1,g=>{poly(g,[[-3,-2],[-3,-5],[-8,-9],[-8,-12],[-3,-12],[-3,-9],[3,-9],[3,-12],[8,-12],[8,-9],[3,-5],[3,-2]]);ink(g,e%2?RD:'#6E1C28',k,1)});poly(g,[[0,-4],[4,0],[0,4],[-4,0]]);ink(g,IV,k,.9)}else{for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const x=a*9.6,y=b*9.6;g.beginPath();g.rect(x-3.9,y-3.9,7.8,7.8);ink(g,(a+b)%2?NV:RD,k,1);poly(g,[[x,y-2.7],[x+2.7,y],[x,y+2.7],[x-2.7,y]]);g.fillStyle=IV;g.fill()}}});B0(0,i);for(const s of[-1,1]){g.fillStyle=IV;for(let e=-2;e<=2;e++)g.fillRect(s*(u/2)-1.1,e*6.4-1.6,2.2,3.2)}},cor(g,w){g.beginPath();g.rect(-w/2+2,-w/2+2,w-4,w-4);g.fillStyle=RD;g.fill();rays(g,0,0,15.5,[IV,BL,NV],k)}};
  const L=[B.line(3,NV),essB(11,RD,rp,[IV,BL]),box,essB(11,RD,rp,[IV,BL]),B.line(2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/278;
  g.save();clipIn(g,c);ground(g,c,IV,3,.7);yield;
  const signs=(C,q=1)=>[{r:4.6*q,n:900,sp:12.5*q,gap:1.5*q,fn:(g,x,y,i)=>{g.lineJoin='miter';if(i%3==0){poly(g,[[x-5.4*q,y],[x,y-4.2*q],[x+5.4*q,y],[x,y+4.2*q]]);ink(g,C[i%C.length],k,.9);poly(g,[[x-2.2*q,y],[x,y-1.7*q],[x+2.2*q,y],[x,y+1.7*q]]);ink(g,C[(i+1)%C.length],k,.5)}else if(i%3==1)vrose(g,x,y,4.8*q,ip,[C[i%C.length],C[(i+1)%C.length],IV]);else at(g,x,y,.5,.62*q,g=>astem(g,[[-6,-4],[0,-4],[0,4],[6,4]],C[i%C.length],k,2.6))}}];
  // poles between the medallions, horns at their ends
  const mx=172*kx,H=104,med=(g,f,a,mid)=>{slab(g,octa(47,H,24),0,0,RD==f?NV:RD,k,1.8);slab(g,octa(43.4,H-3.6,22),0,0,IV,k,1);slab(g,octa(41.6,H-5.4,21),0,0,f,k,1.2);const q=on(p,f,{a:IV,b:f==RD?NV:RD,c:BL});lines(g,octa(36,H-11,18),[[2.6,k],[1.2,f==RD?BL:RD]]);
   if(mid){// the red one in the middle: a round flower and rows of small combs
     slab(g,octa(17,19,8),0,0,NV,k);slab(g,octa(13.4,15.4,6.4),0,0,BL,k);slab(g,octa(10,12,5),0,0,RD,k);for(let i=0;i<4;i++)at(g,0,0,i*Q,1,g=>{poly(g,[[-2.4,-2],[-2.4,-7],[0,-9.4],[2.4,-7],[2.4,-2]]);g.fillStyle=IV;g.fill()});
     for(const s of[1,-1])for(let j=0;j<4;j++)for(const e of[1,-1]){const y=s*(32+j*14);astem(g,[[e*5,y],[e*13,y],[e*13,y+s*5],[e*20,y+s*5]],j%2?IV:GN,k,2.2);poly(g,[[e*24,y+s*2],[e*28,y+s*6],[e*24,y+s*10]]);g.lineJoin='miter';ink(g,j%2?BL:IV,k,.9)}for(const s of[1,-1])for(let j=0;j<4;j++){poly(g,[[0,s*(29+j*14)-3],[3,s*(29+j*14)],[0,s*(29+j*14)+3],[-3,s*(29+j*14)]]);ink(g,NV,k,.8)}
   }else{for(const s of[1,-1]){slab(g,octa(27,20,10),0,s*62,IV,k);slab(g,octa(24.4,17.4,9),0,s*62,f==NV?RD:NV,k,1);slab(g,octa(21,14,8),0,s*62,IV,k,1);at(g,0,s*62,Q,1,g=>pineS(g,0,0,.92,GN,k,3));}
     // a red oblong with a flower, hooks at its corners
     g.lineJoin='miter';g.beginPath();g.rect(-25,-23,50,46);ink(g,BL,k,1.4);g.beginPath();g.rect(-21.6,-19.6,43.2,39.2);ink(g,RD,k,1.2);rays(g,0,0,14,[IV,NV,RD],k);for(const a of[1,-1])for(const b of[1,-1]){astem(g,[[a*14,b*17],[a*18,b*17],[a*18,b*10]],IV,k,1.4);astem(g,[[a*28,b*29],[a*28,b*36],[a*19,b*36]],BL,k,2)}for(const s of[1,-1]){poly(g,[[s*33,-5],[s*37-s*1,0],[s*33,5],[s*29,0]]);ink(g,IV,k,.9)}for(const s of[1,-1])for(const x of[-14,0,14]){poly(g,[[x,s*86-3],[x+3,s*86],[x,s*86+3],[x-3,s*86]]);ink(g,x?BL:IV,k,.8)}}};
  const cells=[cell(104,220,g=>med(g,RD,0,1)),cell(104,220,g=>med(g,NV,0,0))],n=ceil((X+50)/mx);yield;
  for(let i=-1;i<=1;i++)cells[i?1:0].lay(g,i*mx,0);
  yield*sowAll(g,c,except(c,q=>{q.fillRect(0,0,50,H+3);q.fillRect(mx-50,0,100,H+3);q.fillRect(0,H+2,mx/2+22,Y);q.fillRect(mx/2,H+2,X,Y);q.fillRect(mx/2-6,0,12,Y);q.fillRect(X-46*kx,0,60,Y);for(const y of[0,44])q.fillRect(mx/2-34*kx,y-15,28*kx,30);q.fillRect(mx/2,8,34*kx,28);q.fillRect(mx/2-14,56,28,22)}),signs([RD,NV,GN,BL],.9),{seed:5});
  for(const s of[1,-1]){const x=s*mx/2;astem(g,[[x,-Y+26],[x,Y-26]],GN,k,3.2);for(const e of[1,-1]){ram(g,x,e*(Y-24),1.05,0,NV,k,4,RD);ram(g,s*(mx/2+0),e*66,0.62,0,RD,k,2,BL);}for(const e of[-88,-44,0,44,88]){if(abs(e)>50)continue;rays(g,x-s*20*kx,e,12.5,[BL,NV,RD],k)}for(const e of[-22,22])rays(g,x+s*20*kx,e,10.5,[RD,NV,IV],k)}yield;
  // above and below every medallion a star between two horns, small lozenges
  for(let i=-1;i<=1;i++)for(const e of[1,-1]){const y=e*(H+(Y-H)/2+1),x=i*mx;rays(g,x,y,14,i?[RD,BL,NV]:[BL,NV,RD],k);for(const s of[1,-1]){ram(g,x+s*33*kx,y,.86,Q,s>0?RD:RD,k,2,NV);poly(g,[[x+s*53*kx,y-5],[x+s*53*kx+5,y],[x+s*53*kx,y+5],[x+s*53*kx-5,y]]);g.lineJoin='miter';ink(g,GN,k,1)}}
  // at both ends half of a red shield with trees, as if the row went on
  for(const s of[1,-1]){const x=s*(X-25*kx);at(g,x,0,0,[s,1],g=>{slab(g,[[25*kx+2,-27],[0,-27],[-13,-14],[-13,14],[0,27],[25*kx+2,27]],0,0,NV,k,1.6);slab(g,[[25*kx+2,-23],[2,-23],[-9,-12],[-9,12],[2,23],[25*kx+2,23]],0,0,RD,k,1.2);rays(g,9,0,12,[IV,NV,BL],k);for(const e of[1,-1]){pineS(g,8,e*56,1,GN,k,3);rays(g,8,e*94,11,[BL,NV,RD],k);ram(g,8,e*(Y-22),.84,0,RD,k,4,NV);poly(g,[[-13,e*76-4],[-9,e*76],[-13,e*76+4],[-17,e*76]]);ink(g,RD,k,1)}})}
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){
  const gp=on(p,GN,{a:IV,b:RD,c:YE,s:NV,t2:BL}),
   // star flowers in a red stripe, small upright bars between them
   starry={w:32,f:RD,un:1,kinds:3,u:42,fn(g,u,w,i,z){const C=[[IV,GN,NV],[YE,NV,IV],[BL,IV,NV]][i];rays(g,0,0,12.6,C,k);for(const s of[-1,1])if(!end(z,s)){const x=s*u/2;g.lineJoin='miter';for(const y of[-9,0,9]){poly(g,[[x,y-4],[x+4,y],[x,y+4],[x-4,y]]);ink(g,y?GN:NV,k,.9)}}},cor(g,w){slab(g,octa(13.5,13.5,6),0,0,NV,k);rays(g,0,0,11.5,[YE,IV,RD],k)}};
  const L=[B.line(2.6,NV),chainB(10,NV,np,[IV,BL,RD]),essB(9,YE,on(p,YE,{a:NV,b:RD}),[NV,RD]),starry,essB(9,YE,on(p,YE,{a:NV,b:RD}),[NV,RD]),chainB(10,NV,np,[IV,RD,GN]),B.line(2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/271;
  g.save();clipIn(g,c);ground(g,c,IV,3,.6);yield;
  const H=min(118,Y-28),mx=113*kx,W=62,
   med=(g,f,f2)=>{const q=on(p,f,{a:IV,b:f2,c:YE,s:NV,t2:BL});slab(g,octa(W,H,30),0,0,f2,k,1.8);lines(g,octa(W-4,H-4,28.4),[[3,k],[1.6,IV]]);// a belt of small forks round the rim
     slab(g,octa(W-15,H-15,23),0,0,f,k,1.6);{const rr=ceil(W),hh=ceil(H),F=sow(rr,hh,q=>{poly(q,octa(W-19,H-19,21));q.fill();q.globalCompositeOperation='destination-out';q.fillRect(0,0,38,44);for(const y of[34+(H-49)/2]){q.fillRect(0,y-20,39,40)}},[{r:3.6,n:900,sp:8.6,gap:.9,off:1,fn:(g,x,y,i)=>{g.lineJoin='miter';if(i%2){poly(g,[[x,y-3.4],[x+3.4,y],[x,y+3.4],[x-3.4,y]]);ink(g,[YE,IV,BL][i%3],k,.8)}else for(let e=0;e<4;e++)at(g,x,y,e*Q,1,g=>{g.beginPath();g.rect(.8,-1.1,2.8,2.2);ink(g,[IV,NV,YE][i%3],k,.6)})}},{r:1.4,n:900,sp:4.6,gap:.8,fn:(g,x,y,i)=>{g.fillStyle=i%2?IV:YE;g.fillRect(x-1,y-1,2,2)}}],{seed:7});quadDo(g,()=>F.forEach(z=>z(g)))}const O=octa(W-9.6,H-9.6,25.6);O.forEach((a,i)=>{const b=O[(i+1)%8],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(2,round(l/9));for(let j=0;j<n;j++){const t=(j+.5)/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;at(g,x,y,atan2(b[1]-a[1],b[0]-a[0]),1,g=>{poly(g,[[-2.6,-2.6],[2.6,-2.6],[2.6,2.6],[-2.6,2.6]]);g.lineJoin='miter';ink(g,j%2?YE:NV,k,.8);g.fillStyle=IV;g.fillRect(-.9,-.9,1.8,1.8)})}});
     // the dark oblong in the middle, a star in it and hooks about it
     const m=34;slab(g,[[-26,-m],[26,-m],[26,-m+9],[34,-m+9],[34,m-9],[26,m-9],[26,m],[-26,m],[-26,m-9],[-34,m-9],[-34,-m+9],[-26,-m+9]],0,0,f2,k);slab(g,octa(27,25,8),0,0,NV,k);lines(g,octa(23.4,21.4,7),[[2.6,k],[1.3,YE]]);rays(g,0,0,17,[IV,BL,RD],k);
     for(const s of[1,-1]){// a small house of two storeys at each end, a tree in it
      const y=s*(m+(H-15-m)/2+0);slab(g,octa(23,17,9),0,y,IV,k);slab(g,octa(20,14,8),0,y,f2,k,1);at(g,0,y,Q,1,g=>pineS(g,0,0,.8,IV,k,3));for(const e of[1,-1]){astem(g,[[e*29,y-10],[e*36,y-10],[e*36,y],[e*30,y]],YE,k,2);astem(g,[[e*29,y+11],[e*36,y+11],[e*36,y+5]],IV,k,1.6);poly(g,[[e*41,s*22-4],[e*45-e*1,s*22],[e*41,s*22+4],[e*37,s*22]]);g.lineJoin='miter';ink(g,YE,k,.9)}}
     for(const e of[1,-1]){poly(g,[[e*41,-5],[e*45,0],[e*41,5],[e*37,0]]);ink(g,NV,k,.9)}};
  const cs=[cell(140,250,g=>med(g,RD,GN)),cell(140,250,g=>med(g,GN,RD))];yield;cs[0].lay(g,-mx,0);cs[1].lay(g,mx,0);yield;
  // broad bars set with zigzag, and double combs of horns at their ends
  const bar=(x,f,h)=>{g.lineJoin='miter';g.beginPath();g.rect(x-6.5,-h,13,2*h);ink(g,f,k,1.6);const n=2*round(h/7),d=2*h/n;for(const[c,w]of[[k,3.6],[YE,2]]){g.beginPath();for(let i=0;i<=n;i++)g.lineTo(x+(i%2?3.4:-3.4),-h+i*d);st(g,w,c)}for(const e of[1,-1]){const y=e*(h+3);for(let i=0;i<4;i++)for(const s of[1,-1])astem(g,[[x,y+e*i*5],[x+s*(9+i*3.4),y+e*i*5],[x+s*(9+i*3.4),y+e*(i*5-4)]],i%2?NV:GN,k,1.9);astem(g,[[x,y-e*2],[x,y+e*17]],NV,k,2.6)}};
  for(const x of[0,-226*kx,226*kx])bar(x,x?NV:RD,Y-39);yield;
  // stars, crosses and lozenges on what is left of the ivory
  const S0=[[56*kx,0,12],[56*kx,0,0]],put=[];for(const s of[1,-1])for(const e of[1,-1]){for(const[x,y,r,q]of[[26*kx,30,13,0],[26*kx,88,12,2],[200*kx,30,13,2],[200*kx,88,12,0],[252*kx,46,12.5,1],[252*kx,104,12,2]])put.push([s*x,e*y,r,q]);}for(const s of[1,-1])put.push([s*252*kx,0,11,0]);
  const free=k0=>{for(const s of[mx]){clear(k0,octa(W,H,30).map(([a,b])=>[a+s,b]),4)}for(const x of[0,226*kx]){k0.fillRect(x-10,0,20,Y-36);k0.fillRect(x-25,Y-41,50,41)}k0.fillRect(mx-46,Y-34,92,40);holes(k0,put.filter(([x,y])=>x>0&&y>=0).map(([x,y,r])=>[x,y,r+1]))};
  yield*sowAll(g,c,except(c,free),[{r:6.4,n:160,sp:17,gap:1.6,fn:(g,x,y,i)=>{g.lineJoin='miter';const C=[[RD,NV],[GN,YE],[BL,NV],[YE,RD]][i%4];poly(g,[[x-7,y],[x,y-5.4],[x+7,y],[x,y+5.4]]);ink(g,C[0],k,1);poly(g,[[x-3,y],[x,y-2.4],[x+3,y],[x,y+2.4]]);ink(g,C[1],k,.6)}},{r:4,n:240,sp:9,gap:1.4,fn:(g,x,y,i)=>{g.lineJoin='miter';if(i%2){for(let e=0;e<4;e++)at(g,x,y,e*Q,1,g=>{g.beginPath();g.rect(1,-1.2,2.8,2.4);ink(g,[RD,NV,GN][i%3],k,.6)})}else{poly(g,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]]);ink(g,[NV,RD,GN][i%3],k,.7)}}}],{seed:4});
  for(const[x,y,r,q]of put)rays(g,x,y,r,[[BL,NV,RD],[RD,YE,NV],[GN,NV,YE]][q],k);
  for(const s of[1,-1])for(const e of[1,-1])for(const x of[mx-30,mx+30])ram(g,s*x,e*(H+(Y-H)/2+1),.72,Q,RD,k,2,NV);for(const s of[1,-1])for(const e of[1,-1])rays(g,s*mx,e*(H+(Y-H)/2+1),11,[GN,YE,RD],k);
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 7 · Hamadan */
/* the shawl leaf in straight cuts: a broad body on a small foot, its tip bent to one side; w half its width */
const ABOT=[[-.16,.5],[-.58,.46],[-.92,.24],[-1,0],[-.82,-.26],[-.5,-.46],[-.22,-.66],[-.04,-.92],[.28,-1.06],[.64,-1],[.76,-.78],[.62,-.62],[.5,-.76],[.32,-.72],[.34,-.56],[.56,-.4],[.84,-.2],[1,.04],[.92,.26],[.58,.46],[.16,.5]];
const ABIN=[[-.5,.32],[-.74,.1],[-.6,-.16],[-.26,-.36],[.02,-.6],[.12,-.36],[.44,-.18],[.72,.08],[.5,.32]];
const abot=(g,x,y,w,p,C,s=1,h=.72)=>at(g,x,y,0,[s,1],g=>{const S=(O,z=1)=>{poly(g,O.map(([a,b])=>[a*w*z,b*w*h*z]));g.lineJoin='miter'};astem(g,[[0,w*h*.46],[0,w*h*.8]],C[2],p.k,w*.08);for(const e of[-1,1]){poly(g,[[0,w*h*.78],[e*w*.42,w*h*.6],[e*w*.3,w*h*.82]]);g.lineJoin='miter';ink(g,C[2],p.k,1)}S(ABOT);ink(g,C[0],p.k,1.5);S(ABIN);ink(g,C[1],p.k,1);
 // a little tree inside: a flower, two boughs, a bud
 astem(g,[[0,w*h*.28],[0,-w*h*.3]],C[0],p.k,w*.045);for(const e of[-1,1])astem(g,[[0,w*h*.2],[e*w*.34,w*h*.2],[e*w*.44,w*h*.06]],C[0],p.k,w*.045);for(const e of[-1,1])vrose(g,e*w*.44,w*h*.05,w*.09,p,[C[3]||C[2],C[0],C[1]]);vrose(g,0,-w*h*.02,w*.17,p,[C[0],C[2],C[1]]);poly(g,[[w*.01,-w*h*.46],[w*.08,-w*h*.34],[w*.01,-w*h*.22],[-w*.06,-w*h*.34]]);ink(g,C[3]||C[2],p.k,.7)});
/* the wide stripe of Hamadan: broken leaves and flowers on a stem with corners */
const vflow=(w,f,p,C,o={})=>({w,f,e:o.e,un:1,mid:1,kinds:2,u:w*(o.u||2.1),fn(g,u,w,i,z){const e=i?-1:1;astem(g,[[-u/2,0],[-u*.36,e*w*.26],[-u*.12,e*w*.26],[u*.12,-e*w*.26],[u*.36,-e*w*.26],[u/2,0]],p.s,p.k,1.6);for(const s of[-1,1]){vleaf(g,s*u*.13,-s*e*w*.16,w*.5,(s>0?e*.55:PI+e*.55),s*e>0?1:-1,C[3],p.k);vleaf(g,s*u*.27,-s*e*w*.27,w*.24,s>0?-e*.5:PI-e*.5,s*e>0?1:-1,p.t2,p.k);vrose(g,s*u*.31,s*e*w*.24,w*.09,p,[C[1],C[2],f]);if(!end(z,s))vrose(g,s*u*.5,0,w*.29,p,[C[0],C[1],f,C[2]])}vrose(g,0,0,w*.26,p,i?[C[2],C[0],f,C[1]]:[C[1],C[0],f,C[2]])},cor(g,w){vrose(g,0,0,w*.3,p,[C[0],C[1],f,C[2]])}});
/* a twisted ribbon in many dyes */
const ribbon=(w,f,p,C)=>({w,f,kinds:C.length,u:w*1.5,fn(g,u,w,i){g.lineJoin='miter';poly(g,[[-u*.5,w*.3],[-u*.2,w*.3],[u*.5,-w*.3],[u*.2,-w*.3]]);ink(g,C[i],p.k,.9);poly(g,[[-u*.3,-w*.34],[-u*.06,-w*.34],[-u*.18,-w*.06]]);ink(g,C[(i+1)%C.length],p.k,.6)},cor(g,w){poly(g,[[0,-w*.34],[w*.34,0],[0,w*.34],[-w*.34,0]]);ink(g,C[0],p.k,1)}});
/* the small herati in one place: O the outline, H the tile, a, b half its size */
const fillTile=function*(g,c,O,H,a,b){g.save();trace(g,O);g.clip();const x=O.map(q=>q[0]),y=O.map(q=>q[1]);for(let j=floor(min(...y)/b/2)-1;j<=max(...y)/b/2+1;j++)for(let i=floor(min(...x)/a/2)-1;i<=max(...x)/a/2+1;i++)if(abs(i*2*a)<c.vx+2*a&&abs(j*2*b)<c.vy+2*b)H.lay(g,i*2*a,j*2*b,1.002,1.002);g.restore();yield};
weave2('hamadan','همدان','Hamadan','Hamadan',['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/hamadan-rugs/','https://collections.vam.ac.uk/item/O138885/'],['cream and dark blue','red and camel'],
 [pot('#16141E','#232A45','#E2D5BA','#232A45','#A8382C','#232A45','#CDA24E','#5F7060','#5E7FA6','#EFE5CF'),
  pot('#17131A','#5E4A2E','#A5362C','#9A7E54','#E6DCC2','#2A3558','#CDA24E','#56705A','#7F9CB4','#F0E8D4')],
 function*(g,p,c0){const v=c0.v,k=p.k,RD=v?'#A5362C':'#A8382C',NV=v?'#2A3558':'#232A45',IV=v?'#E6DCC2':'#E2D5BA',YE='#CDA24E',GN='#5F7F66',BL='#7F9CB4';
 if(v==0){const BB='#2C3E6A',bp=on(p,BB,{a:IV,b:RD,c:YE,s:'#C98A6A',t2:'#8FA3C0'}),np=on(p,NV,{a:'#D9785C',b:IV,c:YE,s:'#8A9A6A',t2:'#7C9CC0'}),ip=on(p,IV,{a:'#C4604A',b:NV,c:YE,s:'#5F7060',t2:'#7C94B4'}),rp=on(p,RD,{a:IV,b:NV,c:YE,s:'#E0C08A',t2:GN});
  const L=[B.line(3,RD),vguard(9,RD,rp,[IV,NV,YE]),vflow(37,BB,bp,[IV,'#C9503C','#E0A88A','#D9785C']),vguard(9,RD,rp,[IV,NV,YE]),B.line(2.2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/286;
  g.save();clipIn(g,c);ground(g,c,NV);yield;const a=16.5,b=17.5,H1=herati(a,b,NV,np,{geo:1}),H2=herati(a,b,IV,{...ip,k:'#5A2A2A'},{geo:1}),H3=herati(a,b,NV,{...np,a:IV,b:'#C9503C'},{geo:1});yield;
  tileIn(g,c,[-X,-Y,X,Y],H1,2*a,2*b);yield;
  // three hexagons that run into each other; their waists leave dark wedges at the sides
  const O=full4(stair([[X+3,Y*.5],[X-62*kx,Y+3]],4).slice(0,-1).concat([[X-62*kx,Y+3],[178*kx,Y+3]],stair([[178*kx,Y+3],[116*kx,44]],4),[[106*kx,44]],stair([[106*kx,44],[16*kx,Y+3]],4,0),[[0,Y+3]]).map(q=>q)).filter((q,i,A)=>i==0||hypot(q[0]-A[i-1][0],q[1]-A[i-1][1])>.01),
   hx=full4([[82*kx,0],...stair([[82*kx,26],[34*kx,92]],4),[0,92]]);
  yield*fillTile(g,c,O,H2,a,b);lines(g,O,[[9,k],[7.4,RD],[5,k],[3.8,IV],[1.4,NV]]);yield;
  // an ivory zone round the middle hexagon, set with a comb
  const zone=full4([[94*kx,0],...stair([[94*kx,31],[41*kx,104]],4),[0,104]]);fill(g,zone,IV);lines(g,zone,[[5,k],[3.6,BL],[1.4,k]]);
  yield*fillTile(g,c,hx,H3,a,b);lines(g,hx,[[8,k],[6.4,RD],[3.4,k],[2.2,YE]]);
  {const Z=full4([[88*kx,0],[88*kx,28.5],[37.5*kx,98],[0,98]]);along2(g,Z,5.2,(g,i)=>{poly(g,[[-1.5,-2.2],[1.5,-2.2],[0,2.4]]);g.fillStyle=i%2?NV:RD;g.fill()})}yield;
  // the pole on the long axis, knots on it, a double bird's head at each end
  for(const s of[1,-1])at(g,0,0,0,[s,1],g=>{const x0=94*kx,x1=X-34*kx;g.lineJoin='miter';for(const[w,f]of[[17,k],[15,IV],[11,k],[9.4,NV]]){g.fillStyle=f;g.fillRect(x0-2,-w/2,x1-x0,w)}for(let i=0,n=round((x1-x0-14)/9);i<n;i++){const x=x0+9+i*(x1-x0-14)/n;poly(g,[[x-3,0],[x,-3],[x+3,0],[x,3]]);ink(g,i%2?YE:'#D9785C',k,.7)}
   for(const x of[(x0+x1)/2-32*kx,(x0+x1)/2+30*kx])for(const[r,f]of[[14,k],[12.4,IV],[9.6,RD],[4.4,NV]]){poly(g,[[x-r,0],[x,-r],[x+r,0],[x,r]]);g.fillStyle=f;g.fill()}
   at(g,x1,0,0,1,g=>{for(const e of[1,-1]){poly(g,[[-6,e*3],[4,e*11],[-3,e*20],[3,e*27],[14,e*26],[20,e*17],[14,e*13],[11,e*18],[7,e*17],[12,e*8],[12,e*2]]);ink(g,NV,k,1.4);astem(g,[[1,e*15],[7,e*22]],YE,k,1.2)}for(const[r,f]of[[15,k],[13.4,RD],[9.6,IV]]){poly(g,[[-r,0],[0,-r*.86],[r*1.2,0],[0,r*.86]]);g.fillStyle=f;g.fill()}vrose(g,0,0,6.4,ip,[RD,NV,YE])})});
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){const CM='#A08258',cp=on(p,CM,{a:IV,b:NV,c:RD,s:'#4E4430',t2:GN}),rp=on(p,RD,{a:IV,b:NV,c:YE,s:'#D9B06A',t2:GN}),yp=on(p,YE,{a:RD,b:NV,c:GN,s:'#4E4430',t2:GN}),kp=on(p,'#3E5876',{a:IV,b:RD,c:YE,s:IV,t2:GN}),ML=[IV,'#D9785C',YE,GN,'#8FB0C4'];
  const L=[B.line(3,RD),vguard(10,YE,yp,[RD,NV,GN]),ribbon(9,'#3E5876',kp,ML),B.line(43,CM),ribbon(9,'#C0604A',on(p,'#C0604A',{}),[NV,IV,YE,GN]),B.line(2.4,RD)],c=inner(c0,L);yield*rim(g,c0,L,p);
  // the carpet lies on its side; in here its upper end is up
  g.save();g.rotate(Q);const W=c.y,H=c.x;g.save();g.beginPath();g.rect(-W,-H,2*W,2*H);g.clip();g.fillStyle=RD;g.fillRect(-W,-H,2*W,2*H);under(g,-W,-H,2*W,2*H,{t:T(RD,.03),u:T(RD,-.03)},3,.7);
  const n=2*round(H/26),d=2*H/n,m=4,u=2*W/(m+.5),C=[[IV,'#8E3A34',NV,YE],['#8FB0C4',NV,IV,'#D9785C'],[IV,NV,'#D9785C',YE],['#8FB0C4','#8E3A34',NV,IV],[YE,'#3E5876',IV,RD]],cs=C.map(q=>cell(u+2,d*1.3,g=>abot(g,0,d*.06,u*.385,p,q,1,.64)));yield;
  // the rows are set off by half a leaf; white and light blue run through them on the slant
  for(let j=0;j<n;j++)for(let i=0;i<m;i++){const x=-W+(j%2?u*.98:u*.52)+i*u,y=-H+(j+.5)*d,q=(i+(j+1>>1))%4;cs[(j*3+i*5)%13==4?4:[0,1,2,3][q]].lay(g,x,y);if(i==0&&j%4==0)yield}
  for(let j=0;j<n;j++){const x=(j%2?-1:1)*(W-u*.2),y=-H+(j+.5)*d;at(g,x,y,0,1,g=>{vrose(g,0,-1,4.4,rp,[IV,YE,NV]);for(const e of[-1,1])poly(g,[[e*2,8],[e*7,6],[e*6,10]]),ink(g,GN,k,.7)})}g.restore();
  // the leaves in the camel border all stand upright, on every side
  const D=W+11.4+21.5+1,E=H+11.4+21.5+1,cb=[[NV,'#8FB0C4',RD,IV],[RD,IV,NV,YE],[GN,YE,NV,RD],[NV,'#C0604A',IV,YE],[IV,NV,RD,YE]].map(q=>cell(46,40,g=>abot(g,0,1.4,17,p,q,1,.78)));yield;
  const put=[],nx=max(3,round(2*D/50)),ny=round(2*E/42);for(let i=0;i<=nx;i++)for(const s of[1,-1])put.push([-D+2*D*i/nx,s*E]);for(let j=1;j<ny;j++)for(const s of[1,-1])put.push([s*D,-E+2*E*j/ny]);
  put.forEach(([x,y],i)=>cb[(i*3+(i>>2))%5].lay(g,x,y));
  // little marks between them: a comb, a four-footed beast, as weavers put in what came to mind
  const beastS=(x,y,s,f)=>at(g,x,y,0,[s,1],g=>{g.lineJoin='miter';poly(g,[[-7,-2],[3,-2],[5,-7],[9,-7],[9,-4.6],[6.4,-4],[5,2],[5,6],[3,6],[2.4,2],[-4,2],[-4.6,6],[-6.6,6],[-7,1],[-9,-4]]);ink(g,f,k,.9)});for(let j=0;j<ny;j++)for(const s of[1,-1]){const y=-E+2*E*(j+.5)/ny,q=(j*3+(s>0?1:0))%7;if(q==2)beastS(s*D,y,s,NV);else at(g,s*D+(j%2?9:-9),y,0,1,g=>{poly(g,[[0,-3],[3,0],[0,3],[-3,0]]);g.lineJoin='miter';ink(g,[RD,NV,IV,GN][q%4],k,.8)})}
  g.restore()}
},0);
/* ============================================================ 8 · Bibikabad */
/* rosettes in a row, one dye after the other */
const roseRow=(w,f,p,C,o={})=>({w,f,un:1,kinds:C.length,u:w*(o.u||1.25),fn(g,u,w,i,z){vrose(g,0,0,w*.36,p,C[i]);for(const s of[-1,1])if(!end(z,s)){poly(g,[[s*u*.5-w*.1,0],[s*u*.5,-w*.16],[s*u*.5+w*.1,0],[s*u*.5,w*.16]]);g.lineJoin='miter';ink(g,o.c||p.c,p.k,.8);for(const e of[-1,1]){poly(g,[[s*u*.5-w*.08,e*w*.42],[s*u*.5+w*.08,e*w*.42],[s*u*.5,e*w*.27]]);ink(g,p.s,p.k,.7)}}},cor(g,w){vrose(g,0,0,w*.38,p,C[0])}});
/* the shawl leaves of a border all lean one way and stand on the inner edge */
const abotB=(w,f,p,C)=>({w,f,un:1,kinds:C.length,u:w*1.02,fn(g,u,w,i,z){abot(g,0,w*.04,w*.4,p,C[i],1,.86);for(const s of[-1,1])if(!end(z,s)){poly(g,[[s*u*.5-w*.06,w*.32],[s*u*.5,w*.24],[s*u*.5+w*.06,w*.32],[s*u*.5,w*.4]]);g.lineJoin='miter';ink(g,p.s,p.k,.7)}},cor(g,w){vrose(g,0,0,w*.36,p,[C[0][0],C[1][0],f,C[0][2]])}});
weave2('bibikabad','بی‌بیک‌آباد','Bibikabad','Bibikabad',['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/bibikabad-rugs/','https://thepersianknot.com/bibikabad-1084/'],['pale yellow','red'],
 [pot('#15131F','#22264A','#E3D7A2','#22264A','#B0463C','#22264A','#C99A4A','#64765A','#6C92B4','#F0E8C8'),
  pot('#17111A','#6E2420','#A03A2C','#22264A','#E6DCB8','#22264A','#CDA04C','#64765A','#7C9CBC','#F0E8CC')],
 function*(g,p,c0){const v=c0.v,k=p.k,NV='#22264A',CR=v?'#E6DCB8':'#E3D7A2',RD='#A8332E',BL='#6C92B4',GN='#64765A',YE='#C99A4A',np=on(p,NV,{a:CR,b:'#B0463C',c:YE,s:'#8A9468',t2:BL}),rp=on(p,RD,{a:CR,b:NV,c:YE,s:'#C9A868',t2:GN});
 if(v==0){const LB='#5E86AA',lp=on(p,LB,{a:CR,b:RD,c:NV,s:NV,t2:GN});
  // many narrow stripes one after the other, red and blue
  const L=[B.line(3,LB),vguard(9,NV,np,[CR,'#B0463C',BL]),roseRow(17,RD,rp,[[CR,NV,YE],[BL,CR,NV],[YE,NV,CR]]),vguard(8,LB,lp,[CR,RD,NV]),roseRow(24,LB,lp,[[CR,RD,NV],[RD,CR,YE],[NV,CR,RD]]),vguard(8,NV,np,[CR,'#B0463C',YE]),B.line(2.2,RD)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/270;
  g.save();clipIn(g,c);ground(g,c,CR,3,.45);
  // the open field is woven with a faint net of tiny crosses
  {const q=T(CR,-.075);g.fillStyle=q;for(let j=-ceil(c.fy/11);j<=c.fy/11;j++)for(let i=-ceil(c.fx/13);i<=c.fx/13;i++){const x=(i+(j&1)/2)*13,y=j*11;g.fillRect(x-1.7,y-.55,3.4,1.1);g.fillRect(x-.55,y-1.7,1.1,3.4)}}yield;
  // the corners hang down on both sides like curtains drawn to a point, a small half lozenge in the middle of each side
  const a=13,b=13.5,H=herati(a,b,NV,np,{geo:1}),edge=[...stair([[X+3,11],[X-26*kx,24]],3.4),...stair([[X-26*kx,24],[132*kx,Y-13]],3.6).slice(1),[62*kx,Y-13],[62*kx,Y-7],[20*kx,Y-7]],tip=stair([[20*kx,Y-7],[0,Y-24]],3.4).slice(1),E=[...edge,...tip,[0,Y+3],[X+3,Y+3]];
  for(const s of[1,-1])for(const e of[1,-1])yield*fillTile(g,c,E.map(([x,y])=>[s*x,e*y]),H,a,b);
  const top=[...edge,...tip],whole=[...top,...top.slice(0,-1).reverse().map(([x,y])=>[-x,y])];for(const e of[1,-1]){g.save();g.scale(1,e);bandsOpen(g,whole,[[9,k],[7.4,RD],[4.6,k],[3.4,LB],[1.2,CR]]);g.restore()}yield;
  // a stepped lozenge, long as a spindle, flowers standing on its axis
  const M=full4(stair([[148*kx,0],[0,Y*.68]],3.3)),mp=on(p,NV,{a:CR,b:'#B0463C',c:YE,s:'#8A9468',t2:BL});fill(g,M,NV);lines(g,M,[[9,k],[7.4,RD],[4.4,k],[3.2,CR],[1.2,k]]);
  const ax=[[0,0,17],[38*kx,0,12.5],[70*kx,0,12],[99*kx,0,9],[0,44,13],[0,72,8],[33*kx,31,10],[62*kx,26,7]].filter(([x,y])=>y<Y*.6);
  yield*sowAll(g,c,inside(M,q=>holes(q,ax.map(([x,y,r])=>[x,y,r+2.4])),8),seeds(mp,[CR,'#B0463C',BL,YE],.74),{seed:6,stem:'#8A9468',k,reach:32});
  quadDo(g,()=>{for(const[x,y,r]of ax.slice(1))x&&y?vrose(g,x,y,r,mp,[BL,CR,'#B0463C',YE]):at(g,x,y,x?Q:PI,1,g=>apal(g,r*.86,mp,x>80*kx?['#B0463C',CR,YE,GN]:x>50*kx?[CR,'#B0463C',BL,GN]:x?[YE,CR,RD,GN]:['#C9705C',CR,NV,GN]))});
  // the bright flower in the heart, a square rose on each side
  poly(g,eight(20));g.lineJoin='miter';ink(g,YE,k,1.6);poly(g,eight(17.4));ink(g,'#C9705C',k,1.2);vrose(g,0,0,15,rp,[CR,YE,RD,NV]);yield;
  // anchors on long shanks
  for(const s of[1,-1])at(g,s*148*kx,0,0,[s,1],g=>{const l=70*kx;astem(g,[[-3,0],[l,0]],NV,k,5);astem(g,[[0,0],[l,0]],'#C9705C',k,1.4);for(const[r,f]of[[9,NV],[6.4,RD],[3,CR]]){poly(g,[[l*.34-r,0],[l*.34,-r],[l*.34+r,0],[l*.34,r]]);g.lineJoin='miter';ink(g,f,k,1)}
   for(const e of[1,-1]){poly(g,[[l+3,0],[l+3,e*7],[l-2,e*14],[l-12,e*18],[l-19,e*17],[l-15,e*22],[l-5,e*23.5],[l+6,e*18],[l+12,e*8],[l+12,0]]);ink(g,NV,k,1.4);astem(g,[[l+7,e*6],[l+2,e*14],[l-7,e*19.4]],'#C9705C',k,1)}poly(g,[[l+10,-5],[l+18,0],[l+10,5]]);ink(g,RD,k,1.1);poly(g,[[l-1,0],[l+5,-5],[l+11,0],[l+5,5]]);ink(g,YE,k,1)});
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){const R2='#A03A2C',fp=on(p,R2,{a:CR,b:NV,c:BL,s:'#D9B878',t2:'#8FA9C4'}),ip=on(p,CR,{a:R2,b:NV,c:YE,s:GN,t2:BL}),gp=on(p,'#5C7258',{a:CR,b:'#8E2F26',c:'#D9A9A0',s:YE,t2:'#A9C0C9'}),yp=on(p,YE,{a:R2,b:NV,c:GN,s:'#4E4A30',t2:GN});
  const L=[B.line(3,NV),vguard(9,YE,yp,[R2,NV,GN]),abotB(34,NV,np,[[CR,'#8E2F26',YE,BL],['#C0604A',NV,CR,YE],[BL,CR,'#8E2F26',YE],[YE,'#5C7258',CR,NV]]),vguard(9,YE,yp,[R2,NV,GN]),B.line(2.2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/281;
  g.save();clipIn(g,c);yield;const a=29,b=28,H=[herati(a,b,R2,fp,{geo:1}),herati(a,b,R2,{...fp,a:'#D9907C',b:CR},{geo:1})];yield;
  tileIn(g,c,[-X,-Y,X,Y],H,2*a,2*b);yield;
  // green corners in steps
  const E=[[X-104*kx,Y+3],...stair([[X-104*kx,Y-9],[X-10*kx,Y-84]],5),[X+3,Y-84],[X+3,Y+3]];quadDo(g,()=>{trace(g,E);g.fillStyle='#5C7258';g.fill();lines(g,E,[[8,k],[6.4,CR],[3.4,k],[2.2,R2]])});
  yield*sowAll(g,c,q=>{trace(q,E);q.fill();q.globalCompositeOperation='destination-out';lines(q,E,[[16,'#000']]);q.fillRect(c.x-1.5,0,99,999);q.fillRect(0,c.y-1.5,999,99);holes(q,[[X-26*kx,Y-23,17]])},seeds(gp,[CR,'#D9A9A0',YE,BL],.86),{seed:4,stem:YE,k,reach:40});quadDo(g,()=>at(g,X-26*kx,Y-23,2.4+Q+PI,1,g=>apal(g,14,gp,[CR,'#8E2F26','#D9A9A0',YE])));yield;
  // the long ivory medallion, six-sided, with rays of straight arms and a red heart
  const M=full4([[158*kx,0],[158*kx,9],...stair([[150*kx,9],[62*kx,84]],4.4),[62*kx,90],[0,90]]),I=full4([[96*kx,0],...stair([[96*kx,8],[40*kx,54]],4),[0,54]]);
  fill(g,M,CR);lines(g,M,[[10,k],[8.2,NV],[4.6,k],[3.2,YE],[1.2,k]]);
  yield*sowAll(g,c,inside(M,q=>{clear(q,I,6);q.fillRect(90*kx,0,60*kx,15);q.fillRect(0,50,13,30)},8),seeds(ip,[R2,NV,YE,BL],.9),{seed:9,stem:GN,k,reach:40});
  for(const s of[1,-1]){at(g,s*122*kx,0,s*Q,1,g=>apal(g,16,ip,[R2,NV,YE,GN]));at(g,0,s*70,s>0?PI:0,1,g=>apal(g,10,ip,[NV,R2,YE,GN]))}yield;
  fill(g,I,'#8E2F26');lines(g,I,[[8,k],[6.2,NV],[3,k],[1.8,CR]]);const hp=on(p,'#8E2F26',{a:CR,b:NV,c:YE,s:'#D9B878',t2:BL});
  yield*sowAll(g,c,inside(I,q=>{q.fillRect(0,0,74*kx,9);q.fillRect(0,0,9,46);holes(q,[[0,0,24]])},7),seeds(hp,[CR,'#D9A9A0',YE,BL],.72),{seed:3,stem:'#D9B878',k,reach:30});
  for(let i=0;i<4;i++)at(g,0,0,i*Q,1,g=>saw(g,i%2?46:80*kx,8.4,i%2?BL:NV,CR,k,hp,i%2?5:8));for(const[r,f]of[[22,YE],[19,NV]]){poly(g,eight(r));g.lineJoin='miter';ink(g,f,k,1.5)}vrose(g,0,0,16,hp,[CR,'#C0604A',NV,YE]);
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 9 · Dargazin */
/* a detached spray that grows along +x from 0,0, about 60 long: a middle stem and two bent ones, a flower on every tip */
const spray=(g,x,y,z,a,p,F,s=1)=>at(g,x,y,a,[z,z*s],g=>{const w=1/z,B=[[[0,0],[16,1],[32,-2],[50,0],9.4,0],[[7,0],[16,-9],[27,-17],[42,-18],7,1],[[7,0],[17,9],[29,16],[44,15],7,2],[[20,0],[27,-7],[34,-9],[39,-6],4,2],[[13,-6],[15,-15],[14,-23],[20,-28],5,2],[[14,7],[16,15],[16,22],[23,26],5,1]];
 for(const q of B){line(g,smp(q.slice(0,4).map(([x,y])=>[x,y,0])));st(g,1+1.1*w,p.k);st(g,1.05,p.s)}for(const[x,y,l,r,c]of[[10,0,13,-.75,0],[10,0,13,.7,1],[24,0,13,.6,0],[25,-1,12,-.4,1],[20,-12,11,-.1,0],[22,12,11,.15,1],[33,-18,9,-1.1,1],[35,16,9,1.1,0],[14,-14,9,-2.4,1],[15,15,9,2.4,0],[40,-1,9,-.8,1],[40,0,9,.8,0]])leaf(g,x,y,l,r,r>0?.7:-.7,p,c?p.t2:p.s);
 for(const q of B){const[X,Y]=q[3];rosette(g,X,Y,q[4],q[4]>6?10:6,F||p,0,q[5])}});
/* a round bush: a flower in the middle, a wreath of small ones on short stems about it */
const orb=(g,x,y,R,p,o={})=>at(g,x,y,0,1,g=>{const n=o.n||12;for(let i=0;i<n;i++)at(g,0,0,(i+.5)*TAU/n,1,g=>{line(g,smp([[R*.28,0,0],[R*.55,R*.07,0],[R*.86,0,0]]));st(g,1.9,p.k);st(g,1,p.s);leaf(g,R*.42,R*.04,R*.3,.65,.7,p,p.s);leaf(g,R*.52,R*.05,R*.26,-.7,-.7,p,p.t2)});for(let i=0;i<n;i++){const a=(i+.5)*TAU/n;rosette(g,cos(a)*R*.88,sin(a)*R*.88,R*.15,8,o.P||p,0,i%2?(o.v1??0):(o.v2??1))}for(let i=0;i<8;i++)leaf(g,0,0,R*.46,i*TAU/8+.2,.4,p,i%2?p.s:p.t2);rosette(g,0,0,R*.29,12,o.C||p,0,0);rosette(g,0,0,R*.13,8,p,0,1)});
/* small loose flowers with two leaves, on an open ground */
const loose=(p,z=1,m=1)=>[{r:7*z,n:70*m,sp:27*z,gap:2.4,off:1,fn:(g,x,y,i,a)=>{for(const s of[-1,1])leaf(g,x,y,9*z,a+s*.9,s*.7,p,s>0?p.s:p.t2);line(g,[[x,y],[x-cos(a)*7*z,y-sin(a)*7*z]]);st(g,1.9,p.k);st(g,1,p.s);rosette(g,x,y,4.4*z,8,p,0,i%3)}},{r:4.6*z,n:130*m,sp:15*z,gap:1.8,off:1,fn:(g,x,y,i,a)=>{leaf(g,x-cos(a)*4*z,y-sin(a)*4*z,8.6*z,a,i%2?.8:-.8,p,[p.s,p.t2,p.c][i%3])}},{r:2.6*z,n:130*m,sp:11*z,gap:1.6,fn:(g,x,y,i)=>rosette(g,x,y,2.6*z,5,p,0,i%3)}];
weave2('dargazin','درگزین','Dargazin','Dargazin',['https://www.puffinrugsmedia.com/product-page/antique-fine-persian-hamadan-dergazine-size-2-8-x6-7','https://www.hafezruggallery.com/product-page/persian-darjazin-runner-1'],['rose red','bright red'],
 [pot('#170E1A','#1F2442','#A8213A','#1F2442','#E0A79C','#1F2442','#7E93A8','#8C7C48','#6E8296','#EBD6C0'),
  pot('#190D16','#1F2446','#B3243C','#1F2446','#EADCB8','#2F5F86','#D9A05A','#6E7A3E','#4F7F9C','#F3E8CC')],
 function*(g,p,c0){const v=c0.v,k=p.k,NV=v?'#1F2446':'#1F2442',PK=v?'#D98A92':'#DBA49C',np=on(p,NV,{a:v?'#C9A98C':'#DBA49C',b:'#B3243C',c:v?'#E0B0A4':'#C9B27A',s:v?'#8A84A8':'#8E8A58',t2:'#7E93A8'});
 if(v==0){const pp=on(p,'#D3A79A',{a:'#A8213A',b:NV,c:'#6E8296',s:'#6E6A3E',t2:'#6E8296'}),L=[B.line(3,'#A8213A'),B.vine(9,'#D3A79A',pp,0),flora(39,NV,np,{u:2.2,l:'#7E93A8',v2:0}),B.vine(9,'#D3A79A',pp,1),B.line(2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/284;
  g.save();clipIn(g,c);ground(g,c,p.g);yield;const DK={...p,a:NV,b:'#DBA49C',c:'#C9B27A'},W=[[96*kx,0,45],[0,0,31],[246*kx,0,42,48]],
   S=[[150*kx,20,1.02,.62],[34*kx,Y-14,.95,-.85],[30*kx,46,.9,.95],[122*kx,Y-22,1.05,-.5],[236*kx,Y-22,.98,-2.5],[194*kx,96,.84,.25],[X-12,72,.86,-2.7]];
  yield*sowAll(g,c,except(c,q=>{holes(q,W);for(const[x,y,z,a]of S){q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.ellipse(29*z,0,35*z,27*z,0,0,TAU);q.fill();q.restore()}}),loose(p,1.02,1.5),{seed:4});
  quadDo(g,()=>{S.forEach(([x,y,z,a],i)=>spray(g,x,y,z,a,p,i%2?DK:p))});yield;
  for(const s of[1,-1]){orb(g,s*96*kx,0,42,p,{P:DK,C:p,v1:0,v2:0,n:14});
   // at the ends a vase of flowers between two shawl leaves, growing towards the middle
   at(g,s*(X-8*kx),0,-s*Q,1.22,g=>{for(const e of[-1,1]){boteh(g,e*20,-13,29,0,-e,p,'#DBA49C','#7E93A8',{v:0});leaf(g,e*4,-4,17,e>0?.2:PI-.2,-e*.6,p,p.s)}palmette(g,0,-22,15,-Q,p,0);line(g,smp([[0,-30,0],[0,-52,0]]));st(g,2,k);st(g,1,p.s);rosette(g,0,-54,7,8,DK,0,0);for(const e of[-1,1]){line(g,smp([[0,-34,0],[e*10,-46,0],[e*20,-50,0]]));st(g,2,k);st(g,1,p.s);rosette(g,e*21,-50,5.4,8,p,0,0);leaf(g,e*8,-44,10,e>0?-1.3:PI+1.3,e*.7,p,p.t2)}})}
  // the blue star in the middle with four arms of buds
  for(let i=0;i<4;i++)at(g,0,0,i*Q,1,g=>{line(g,[[14,0],[i%2?34:46*kx,0]]);st(g,2.2,k);st(g,1.1,p.s);for(const s of[-1,1]){leaf(g,18,0,13,s*.7,s*.8,p,p.s);leaf(g,27,0,10,s*.7,s*.8,p,p.t2)}rosette(g,i%2?35:47*kx,0,5.4,8,p,0,0)});for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{ogee(g,24,7.6,6);ink(g,i%2?'#A9BBC9':'#7E93A8',k,1.4);ogee(g,18,4,8);g.fillStyle=NV;g.fill()});rosette(g,0,0,11,12,p,0,0);
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){const GO='#E0C27A',op=on(p,'#7E8456',{a:'#E0B0A4',b:NV,c:'#B3243C',s:NV,t2:NV}),bl={...p,a:'#EADCB8',b:'#2F6A92',c:'#D98A92'},bl2={...p,a:'#3F7C9E',b:'#EADCB8',c:'#D98A92'},L=[B.line(5,'#B3243C'),B.vine(8,'#7E8456',op,0),flora(33,NV,np,{u:2.5,l:'#4F7F9C',v:1,v2:1}),B.vine(8,'#7E8456',op,0),B.line(2,NV)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/289,ky=Y/178;
  g.save();clipIn(g,c);ground(g,c,p.g);yield;
  // gold branches that swing round the medallion and part again beyond a great flower
  const Mq=smp([[88*kx,0,0],[70*kx,11,0],[58*kx,14,0],[62*kx,30,0],[50*kx,46,0],[30*kx,46,0],[17*kx,52,0],[13*kx,62,0],[0,80,0]],6).map(([x,y])=>[max(0,x),max(0,y)]),M=full4(Mq),
   G=[[[150*kx,0,2],[134*kx,17*ky,1.8],[112*kx,62*ky,1.7],[72*kx,104*ky,1.6],[0,126*ky,1.4]],[[164*kx,0,2],[182*kx,18*ky,1.8],[206*kx,58*ky,1.6],[236*kx,96*ky,1.5],[X+4,122*ky,1.3]]],
   P=[[158*kx,0,21,0,1],[122*kx,56*ky,15,1.9,0],[60*kx,110*ky,15,.6,0],[212*kx,68*ky,16,.9,0],[262*kx,0,19,0,1],[262*kx,112*ky,13,2.4,0],[0,Y-20,14,Q,1],[140*kx,Y-22,12,1.8,1],[206*kx,Y-20,12,1.2,1],[X-18,58*ky,12,2.7,1]],
   sub=(q)=>{for(const b of G){bone(q,b);q.lineWidth=7;q.stroke();q.fill()}holes(q,P.map(([x,y,r])=>[x,y,r*1.32]));clear(q,M,8)},ring=[...smp(G[0],8).map(([x,y])=>[x,y]),[0,0],[150*kx,0]];
  // outside the branches many small sprays, inside them the red is left open
  yield*quad(g,fld(c,{...p,b:'#2F6A92',a:'#EADCB8',c:'#D98A92'},{seed:19,scale:.82,big:.3,gap:1.6,fill:.6},null,q=>{sub(q);trace(q,ring);q.fill()}));
  yield*sowAll(g,c,q=>{trace(q,ring);q.fill();q.globalCompositeOperation='destination-out';sub(q)},loose({...p,s:'#5A2A2A',t2:'#4F7F9C',b:'#2F6A92'},.9,.8),{seed:6});yield;
  quadDo(g,()=>{body(g,G,GO,k,.8);for(const b of G){const q=smp(b,6);for(let i=4;i<q.length-3;i+=5){const[x,y]=q[i],a=atan2(q[i+1][1]-y,q[i+1][0]-x),s=i%2?1:-1;leaf(g,x,y,11,a+s*.9,s*.7,p,i%3?GO:p.t2)}}});
  quadDo(g,()=>P.forEach(([x,y,r,a,t],i)=>t?palmette(g,x,y,r,x?(y?a:0):Q,i%2?bl:bl2,0):(rosette(g,x,y,r,12,bl,a,0),rosette(g,x,y,r*.5,8,bl2,0,0))));yield;
  // the navy medallion, light blue about its rim, four roses and split leaves in it
  bands(g,M,[[13,k],[11.4,'#7E93A8'],[7,k],[5.4,'#EADCB8'],[2,k]]);fill(g,M,NV);for(const s of[1,-1]){palmette(g,s*103*kx,0,11,s>0?0:PI,bl,0);palmette(g,0,s*92,10,s*Q,bl,0)}
  const mp=on(p,NV,{a:'#D9707C',b:'#EADCB8',c:'#7E93A8',s:'#A9B0A0',t2:'#7E93A8'});yield*quad(g,fld(c,mp,{seed:3,scale:.45,big:0,gap:1},q=>{trace(q,M);q.fill()},q=>{bands(q,M,[[13,'#000']]);holes(q,[[0,0,14],[33*kx,0,14],[0,34,13],[64*kx,0,11,9],[0,60,8,10],[34*kx,28,15]])}));
  quadDo(g,()=>{at(g,20*kx,20,.75,1,g=>split(g,27,'#7E93A8',k,'#EADCB8'))});for(const s of[1,-1]){rosette(g,s*33*kx,0,11.5,10,mp,0,0);rosette(g,0,s*34,11,10,mp,0,0);palmette(g,s*64*kx,0,8,s>0?0:PI,mp,0);palmette(g,0,s*60,8,s*Q,mp,0)}rosette(g,0,0,10,8,bl2,0,0);
  g.restore();yield*rim(g,c0,L,p)}
},0);
/* ============================================================ 10 · Borchalu */
/* a chain of buds and flowers with bent leaves on a light stripe */
const budsB=(w,f,p,o={})=>({w,f,un:1,mid:1,kinds:2,u:w*(o.u||1.7),fn(g,u,w,i,z){const e=i?-1:1,q=[];for(let j=0;j<=24;j++)q.push([(j/24-.5)*u,-e*sin(j/24*PI)*w*.2]);line(g,q);st(g,2.3,p.k);st(g,1.2,p.s);for(const s of[-1,1]){leaf(g,s*u*.3,-e*w*.02,w*.36,s>0?-e*1.1:PI+e*1.1,s*e*-.8,p,p.s);leaf(g,s*u*.18,e*w*.1,w*.34,s>0?e*.7:PI-e*.7,s*e*.8,p,p.t2);at(g,s*u*.29,e*w*.3,s>0?e*.2:PI-e*.2,1,g=>{ogee(g,w*.2,w*.075,0);ink(g,p.c,p.k,.9)});if(!end(z,s)){palmette(g,s*u*.5,0,w*.27,0,p,0);for(const y of[-1,1])rosette(g,s*u*.5,y*w*.36,w*.07,6,p,0,2)}}rosette(g,0,-e*w*.12,w*.27,10,p,0,i?1:0);rosette(g,0,-e*w*.12,w*.12,8,p,0,2);rosette(g,0,e*w*.33,w*.08,6,p,0,1)},cor(g,w){for(let i=0;i<4;i++)leaf(g,0,0,w*.48,PI/4+i*Q,.4,p,i%2?p.s:p.t2);rosette(g,0,0,w*.32,12,p,0,0)}});
weave2('borchalu','بزچلو','Borchalu','Borchalu',['https://www.jozan.net/oriental-rugs-textiles/persian-rugs/borchalu-rugs/','https://www.jozan.net/oriental-rugs-textiles/persian-rugs/borchalu-rugs/'],['red and cream','red and dark green-blue'],
 [pot('#170E16','#252A45','#A8303A','#252A45','#E6D3A6','#252A45','#D08445','#6E7A46','#8A9A5E','#F1E4C2'),
  pot('#160E14','#1F3A48','#B0352F','#1F3A48','#E2BE8E','#1F3A48','#D98A3E','#5D7A4C','#6E8E9C','#F0E8D4')],
 function*(g,p,c0){const v=c0.v,k=p.k;
 if(v==0){const CR='#DCCB9E',NV='#252A45',RD='#A8303A',DR='#5E1C28',cp=on(p,CR,{a:RD,b:NV,c:'#D08445',s:'#5D6E48',t2:'#7E3A34'}),np=on(p,NV,{a:'#E6D3A6',b:'#C24A48',c:'#D08445',s:'#A9A066',t2:'#7C8E66'}),dp=on(p,DR,{a:'#E6D3A6',b:NV,c:'#D08445',s:'#D0A060',t2:'#8A9A5E'});
  const L=[B.line(3,DR),B.vine(8,DR,dp,0),budsB(40,CR,cp),B.vine(8,DR,dp,1),B.bar(4,['#DCCB9E',DR],p)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/284;
  g.save();clipIn(g,c);ground(g,c,p.g);yield;
  const M=contour(92*kx,76,5,.36,1.42),I=contour(50*kx,42,4,.32,1.4),Cn=contour(120*kx,88,5,.34,1.75),C=shift(Cn,X,Y);
  // bouquets that reach towards the medallion from every side
  const S=[[196*kx,16,1.06,PI-.28],[172*kx,96,1,-2.5],[70*kx,Y-10,1.02,-1.35],[128*kx,Y-14,.86,-2.1],[X-14,42,.92,-2.95]];
  yield*quad(g,fld(c,p,{seed:23,scale:.74,big:.25,gap:1.4,fill:.8},null,q=>{cut(q,M,9);cut(q,C,8);holes(q,[[250*kx,0,34,27],[122*kx,0,17,14],[0,Y-26,16,24]]);for(const[x,y,z,a]of S){q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.ellipse(28*z,0,33*z,24*z,0,0,TAU);q.fill();q.restore()}}));
  const DK={...p,a:NV,b:'#E6D3A6',c:'#D08445'};quadDo(g,()=>S.forEach(([x,y,z,a],i)=>spray(g,x,y,z,a,p,i%2?DK:p)));yield;
  for(const s of[1,-1]){at(g,s*252*kx,0,-s*Q,1,g=>{at(g,0,9,0,.95,g=>vase(g,.95,p,NV,'#D08445'));palmette(g,0,-15,13,-Q,p,0);for(const e of[-1,1]){line(g,smp([[0,-8,0],[e*10,-15,0],[e*18,-12,0]]));st(g,2,k);st(g,1,p.s);rosette(g,e*19,-12,5.4,8,DK,0,0);leaf(g,e*3,-9,12,e>0?-.9:PI+.9,e*.7,p,p.t2)}});palmette(g,s*122*kx,0,13,s>0?0:PI,DK,0);palmette(g,0,s*(Y-28),13,-s*Q,DK,0);rosette(g,0,s*(Y-10),5.4,8,p,0,0)}yield;
  // dark corners with long feathery leaves
  quadDo(g,()=>{fill(g,C,DR);bands(g,C,[[7,k],[5.4,'#DCCB9E'],[1.6,k]])});yield*quad(g,fld(c,dp,{seed:8,scale:.5,big:0,gap:1},q=>{trace(q,C);q.fill()},q=>{bands(q,C,[[14,'#000']]);holes(q,[[X-44*kx,Y-32,44*kx,31]])}));
  quadDo(g,()=>{at(g,X-6,Y-5,0,1,g=>{for(let i=0;i<7;i++){const a=-PI+.1+i*.228,l=[72,66,62,60,58,58,60][i];const e=i<3?1:i>3?-1:0,m=a+e*.13;body(g,[[[0,0,1.6],[cos(m)*l*.45,sin(m)*l*.45,4.4],[cos(m)*l*.78,sin(m)*l*.78,3.6],[cos(a-e*.05)*l,sin(a-e*.05)*l,.6]]],i%2?'#B9764A':'#DCCB9E',k,1);line(g,smp([[cos(a)*14,sin(a)*14,0],[cos(m)*l*.45,sin(m)*l*.45,0],[cos(m)*l*.8,sin(m)*l*.8,0]]));st(g,.9,i%2?DR:'#A8303A')}for(let i=0;i<6;i++){const a=-PI+.21+i*.228;rosette(g,cos(a)*(i%2?48:54),sin(a)*(i%2?48:54),4.6,8,dp,0,i%2?0:2)}rosette(g,-9,-10,12,12,dp,0,0)})});yield;
  // the light medallion, and the dark flower in its heart
  fill(g,M,CR);bands(g,M,[[9,k],[7.2,NV],[4,k],[2.8,'#D08445'],[1,k]]);yield*quad(g,fld(c,cp,{seed:5,scale:.5,big:.2,gap:1},q=>{trace(q,M);q.fill()},q=>{bands(q,M,[[16,'#000']]);cut(q,I,6);holes(q,[[69*kx,0,12],[0,57,11],[50*kx,38,10]])}));for(const s of[1,-1]){palmette(g,s*68*kx,0,12,s>0?0:PI,cp,0);palmette(g,0,s*56,11,s*Q,cp,0)}quadDo(g,()=>palmette(g,48*kx,38,9.4,.72,{...cp,a:NV,b:'#D08445'},0));
  fill(g,I,NV);bands(g,I,[[7,k],[5.2,RD],[2.4,k],[1.2,'#E6D3A6']]);for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{leaf(g,12,0,17,.55,.7,np,np.s);palmette(g,i%2?28:33*kx,0,i%2?8:10,0,np,0)});rosette(g,0,0,17,14,np,0,0);rosette(g,0,0,8,8,np,0,1);
  g.restore();yield*rim(g,c0,L,p)}
 if(v==1){const GB='#1F3A48',IV='#F0E8D4',RD='#B0352F',OR='#D98A3E',np=on(p,GB,{a:'#D2523E',b:'#E9D3A6',c:OR,s:'#9AA070',t2:'#6E8E9C'}),ip=on(p,IV,{a:RD,b:GB,c:OR,s:'#5D7A4C',t2:'#8E4A3A'}),rp=on(p,RD,{a:'#E9D3A6',b:GB,c:OR,s:'#B9A060',t2:'#6E8E9C'});
  const L=[B.line(3,GB),B.ros(9,RD,{...rp},0),flora(38,GB,np,{u:2.05,l:'#6E8E9C',v:0,v2:0}),B.ros(9,RD,{...rp},0),B.line(2.2,OR)],c=inner(c0,L),X=c.x,Y=c.y,kx=X/283;
  g.save();clipIn(g,c);ground(g,c,RD);yield;
  // white fans in the corners, a little tree spread out in each
  const Fn=[[X+3,Y+3],[X-96*kx,Y+3]];for(let i=0;i<=24;i++){const a=i/24*Q,q=.93+.07*abs(cos(a*6))**.6;Fn.push([X-cos(a)*92*kx*q,Y-sin(a)*82*q])}Fn.push([X+3,Y-86]);
  const an=cell(60,54,g=>BEAST.deer(g,'#6E8E9C',k,'#E9D3A6','#E9D3A6')),bi=cell(52,34,g=>BEAST.bird(g,OR,k,GB,'#E9D3A6'));yield;
  const big=[[62*kx,0,21,0],[118*kx,0,17,1],[176*kx,0,24,0],[236*kx,0,19,1],[0,58,19,1],[0,112,20,0],[96*kx,66,17,0],[150*kx,112,15,1],[66*kx,Y-20,13,1],[214*kx,58,15,0]],SP=[[30*kx,30,.82,.75],[128*kx,28,.86,.5],[60*kx,92,.8,.85],[196*kx,30,.74,.15],[118*kx,Y-22,.7,-.4]],A=[[150*kx,62,.62],[X-30,86-20,.0]].slice(0,1);
  yield*quad(g,fld(c,{...rp,a:'#E9B27A'},{seed:17,scale:.66,big:.1,gap:1.2,fill:.8},null,q=>{cut(q,Fn,8);holes(q,big.map(([x,y,r])=>[x,y,r*1.32]));holes(q,[[150*kx,64,23,17],[34*kx,82,14,10]]);q.save();q.beginPath();q.ellipse(0,0,36,30,0,0,TAU);q.fill();q.restore();for(const[x,y,z,a]of SP){q.save();q.translate(x,y);q.rotate(a);q.beginPath();q.ellipse(28*z,0,33*z,24*z,0,0,TAU);q.fill();q.restore()}}));
  const DK={...rp,a:GB,b:'#E9D3A6'},OG={...rp,a:OR,b:GB,c:'#E9D3A6'};quadDo(g,()=>SP.forEach(([x,y,z,a],i)=>spray(g,x,y,z,a,rp,[rp,OG,DK][i%3])));yield;
  quadDo(g,()=>big.forEach(([x,y,r,t],i)=>t?rosette(g,x,y,r,12,[DK,rp,OG][i%3],0,0):palmette(g,x,y,r,x?(y?atan2(y,x):0):Q,[rp,OG,rp][i%3],0)));stand(g,[[an,150*kx,64,.7],[bi,34*kx,82,.52]]);yield;
  // the green-blue flower in the middle, buds on four arms
  for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,g=>{leaf(g,10,0,24,.5,.6,rp,i%2?'#6E8E9C':GB);palmette(g,i%2?25:30,0,8.6,0,i%2?OG:rp,0)});rosette(g,0,0,18,14,DK,0,0);rosette(g,0,0,9,8,OG,0,0);yield;
  quadDo(g,()=>{fill(g,Fn,IV);lines(g,Fn,[[7,k],[5.4,GB],[2.4,k],[1.2,OR]]);at(g,X-5,Y-4,0,1,g=>{const B=[],T1=[];for(let i=0;i<5;i++){const a=-PI+.2+i*(Q-.4)/4,l=[72,66,64,64,66][i],x=cos(a)*l,y=sin(a)*l;B.push([[-8,-8,1.5],[x*.42-sin(a)*3,y*.42+cos(a)*3,1.1],[x,y,.6]]);T1.push([x,y,i]);for(const s of[-1,1]){const b=a+s*.75,q=s>0?.56:.68,X1=x*q,Y1=y*q;B.push([[X1,Y1,.9],[X1+cos(b)*8,Y1+sin(b)*8,.5]]);T1.push([X1+cos(b)*8,Y1+sin(b)*8,9+s])}}body(g,B,'#5E3A2A',k,.8);for(const[x,y,i]of T1){const a=atan2(y,x);if(i<8){for(const s of[-1,1])leaf(g,x*.86,y*.86,11,a+s*.8,s*.7,ip,s>0?ip.s:'#8E4A3A');i%2?palmette(g,x,y,7.6,a,ip,0):rosette(g,x,y,6.6,8,ip,0,i%3?0:1)}else rosette(g,x,y,3.4,6,ip,0,i>9?0:1)}rosette(g,-9,-10,10,10,ip,0,0)})});
  g.restore();yield*rim(g,c0,L,p)}
},0);
}
export default designs;
