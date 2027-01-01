/* ============================================================================================ the loom
   Persian carpets, drawn in code and tied knot by knot on a canvas.

   A carpet is first drawn as a cartoon, as the designers of the old workshops drew theirs on squared paper; then
   `weave` ties the whole sheet: every knot takes its colour from the cartoon, a little out of place, and gets its
   own light. All sizes are in units; K is the number of pixels in one unit, set anew for every carpet.

   Most pieces are generators. They stop often (`yield`), so that a page drawing a large carpet stays alive.

     import { now } from './loom.js';
     import { plan } from './compose.js';
     import city from './designs/city.js';
     const id = 'kashan-medallion', v = 1;
     document.body.append(now(city[id], { ...plan(id, 'city', v), v, width: 1920, height: 1280 }));

   The letters of a dye pot p, the same in every design:
     k outline   g ground   t lighter and u darker ground   d deep second ground   f deep quiet tone of the pot
     a, b, c the three chief colours of the motifs   s stems and leaves   t2 a second leaf   i ivory, for highlights */

export const TAU = Math.PI * 2;
export const { sin, cos, abs, min, max, hypot, atan2, floor, ceil, round, sqrt, PI } = Math;
export let K = 2;
/* a design that draws a part of itself at another scale sets K with this, and sets it back */
export const zoom = k => { K = k; };
export const rng=s=>()=>{
  s=s+0x6D2B79F5|0;
  let t=Math.imul(s^s>>>15,1|s);
  t=t+Math.imul(t^t>>>7,61|t)^t;
  return((t^t>>>14)>>>0)/4294967296
};
/* a part woven by itself, much larger than the rest, may ask for sheets that no browser holds, and an empty one would be drawn in silence:
   while `room(n, f)` is set, a sheet of more than n pixels is refused aloud. f: how many times larger than the sheet it is laid over; room(0) lifts it */
let most=0;
export let finer=1;
export const room=(n,f=1)=>{most=n;finer=f};
/* a measure that has to be whole pixels, u units or nearly. In a finer part it stays as large as it is on the sheet */
export const whole=u=>max(1,round(u*K/finer))*finer/K;
export const cnv=(w,h)=>{if(most&&(w*h>most||w>32e3||h>32e3))throw new RangeError('sheet too large');const c=document.createElement('canvas');c.width=w;c.height=h;return c},ctx=c=>c.getContext('2d',{willReadFrequently:true});
export const hex=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));

/* --- dyes are mixed in OKLCH --- */
export const lin=c=>(c/=255)<=.04045?c/12.92:((c+.055)/1.055)**2.4,gam=c=>255*(c<=.0031308?12.92*c:1.055*c**(1/2.4)-.055);
export const okl=h=>{
  const[r,g,b]=hex(h).map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b),A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;
  return[.2104542553*l+.793617785*m-.0040720468*s,hypot(A,B),atan2(B,A)]
};
export const lch=(L,C,H)=>{
  L=min(.98,max(.03,L));
  for(let i=0;;i++){
    const A=C*cos(H),B=C*sin(H),l=(L+.3963377774*A+.2158037573*B)**3,m=(L-.1055613458*A-.0638541728*B)**3,s=(L-.0894841775*A-1.291485548*B)**3,q=[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s];
    if(i>40||q.every(v=>v>-.0005&&v<1.0005))return'#'+q.map(v=>round(min(255,max(0,gam(max(0,v))))).toString(16).padStart(2,'0')).join('');
    C*=.94
  }
};
export const lum=h=>{const[r,g,b]=hex(h).map(lin);return .2126*r+.7152*g+.0722*b},contrast=(a,b)=>{const x=lum(a)+.05,y=lum(b)+.05;return max(x,y)/min(x,y)};
export const memo=new Map(),T=(c,dl,dc=1)=>{
  const k=c+dl+'/'+dc;
  let v=memo.get(k);
  if(!v){const[l,q,h]=okl(c);memo.set(k,v=lch(l+dl,q*dc,h))}return v
};
export const tones=new Map(),tone=c=>{
  let t=tones.get(c);
  if(!t){
    const e=okl(c)[0]<.3?.8:1;
    tones.set(c,t={o:T(c,-.17*e),d:T(c,-.075*e),m:c,l:T(c,.06),h:T(c,.13,.85)})
  }
  return t
};
export const ivory=p=>p.i||(p.i=T(p.a,.15,.55));
export const ids=new WeakMap();
export let idn=0;
export const pid=p=>{let i=ids.get(p);if(!i)ids.set(p,i=++idn);return i};

/* --- motifs: each is outlined, then shaded in three tones of its dye, as in a real cartoon --- */
export const ink=(g,f,k,lw=.9)=>{if(k){g.strokeStyle=k;g.lineWidth=lw;g.stroke()}g.fillStyle=f;g.fill()};
export const dot=(g,x,y,r,f)=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fillStyle=f;g.fill()};
export function petal(g,l,w,r0=0){
  g.beginPath();
  g.moveTo(r0,0);
  g.bezierCurveTo(r0+(l-r0)*.25,-w,l*.86,-w*1.1,l,0);
  g.bezierCurveTo(l*.86,w*1.1,r0+(l-r0)*.25,w,r0,0)
}
export function heart(g,l,w,r0=0){
  const d=l-r0;
  g.beginPath();
  g.moveTo(r0,0);
  g.bezierCurveTo(r0+d*.2,-w*.8,r0+d*.62,-w*1.5,r0+d*.95,-w*.72);
  g.quadraticCurveTo(l*1.03,-w*.2,l*.88,0);
  g.quadraticCurveTo(l*1.03,w*.2,r0+d*.95,w*.72);
  g.bezierCurveTo(r0+d*.62,w*1.5,r0+d*.2,w*.8,r0,0)
}
export function ogee(g,l,w,r0=0){
  const d=l-r0;
  g.beginPath();
  g.moveTo(r0,0);
  g.bezierCurveTo(r0+d*.08,-w*.9,r0+d*.5,-w*1.3,r0+d*.76,-w*.72);
  g.bezierCurveTo(r0+d*.88,-w*.42,r0+d*.92,-w*.2,l,0);
  g.bezierCurveTo(r0+d*.92,w*.2,r0+d*.88,w*.42,r0+d*.76,w*.72);
  g.bezierCurveTo(r0+d*.5,w*1.3,r0+d*.08,w*.9,r0,0)
}
export function shaded(g,sh,l,w,r0,c,k,lw=.9){
  const t=tone(c);
  sh(g,l,w,r0);
  ink(g,t.d,k,lw);
  const q=l*K;
  if(q<9)return;
  sh(g,l-.05*(l-r0),w*.74,r0+.12*(l-r0));
  g.fillStyle=t.m;
  g.fill();
  if(q<15)return;
  sh(g,l-.13*(l-r0),w*.4,r0+.34*(l-r0));
  g.fillStyle=t.h;
  g.fill();
  if(q>24){
    g.beginPath();
    g.moveTo(r0+(l-r0)*.12,0);
    g.lineTo(r0+(l-r0)*.72,0);
    g.strokeStyle=t.o;
    g.lineWidth=max(.3,l*.018);
    g.stroke()
  }
}
export const spr=new Map();
export function flower(g,r,n,p,v){
  const I=ivory(p),[A,B,C,D]=[[p.a,p.b,p.c,p.d],[p.b,p.a,p.s,p.k],[p.c,p.a,p.b,p.k],[p.a,p.c,p.b,p.d],[p.t2,p.a,p.s,p.k]][v%5],q=r*K,a=TAU/n;
  if(q<8.5){
    for(const[f,z]of[[p.k,.5],[A,0]])for(let i=0;i<5;i++)dot(g,cos(i*TAU/5)*r*.55,sin(i*TAU/5)*r*.55,r*.4+z,f);
    dot(g,0,0,r*.27,B);
    return
  }
  const sh=[heart,ogee,petal,ogee,heart][v%5];
  for(let i=0;i<n;i++){g.save();g.rotate((i+.5)*a);shaded(g,petal,r,r*1.15/n+.25,r*.3,C,p.k,.8);g.restore()}
  for(let i=0;i<n;i++){g.save();g.rotate(i*a);shaded(g,sh,r*.97,r*(sh==petal?2.5:1.95)/n,r*.12,A,p.k,.8);g.restore()}
  if(q>17)for(let i=0;i<n;i++){g.save();g.rotate((i+.5)*a);shaded(g,ogee,r*.57,r*1.35/n,r*.1,B,p.k,.65);g.restore()}
  dot(g,0,0,r*.27+.2,p.k);
  dot(g,0,0,r*.25,q>17?A:B);
  if(q>12){
    const m=q>26?10:6;
    for(let i=0;i<m;i++)dot(g,cos(i*TAU/m)*r*.17,sin(i*TAU/m)*r*.17,r*.045,D);
    dot(g,0,0,r*.09,q>17?B:I)
  }
  if(q>26)for(let i=0;i<n;i++){const t=(i+.5)*a;dot(g,cos(t)*r*.36,sin(t)*r*.36,r*.03,I)}
}
export function rosette(g,x,y,r,n,p,rot=0,v=0){
  r=r<9?round(r*3)/3:round(r);
  const a=TAU/n,z=round(((rot%a+a)%a)/a*4)%4,key=[K,pid(p),r,n,v,z].join();
  let s=spr.get(key);
  if(!s){
    const q=ceil((r+1)*K),c=cnv(q*2,q*2),b=ctx(c);
    b.translate(q,q);
    b.scale(K,K);
    b.rotate(z*a/4);
    flower(b,r,n,p,v);
    if(spr.size>2500)spr.clear();
    spr.set(key,s=[c,q/K])
  }
  g.drawImage(s[0],x-s[1],y-s[1],s[1]*2,s[1]*2)
}
/* a leaf on a bent spine, toothed when there is room for it, one half in the light */
export function leaf(g,x,y,l,rot,bend,p,f){
  f=f||p.s;
  const t=tone(f),q=l*K,b=bend*l*.42,w=l*.2+.3,N=q<16?5:q<34?8:13,tee=q<30?0:q<60?3:4,A=[],B=[];
  for(let i=0;i<=N;i++){
    const u=i/N,e=tee?.74+.42*((u*tee+.15)%1):1,m=w*sin(PI*u**.78)*e,X=l*u,Y=b*u*u-b*.55*u;
    A.push([X,Y-m]);
    B.push([X+(tee?0:0),Y+m])
  }
  const S=i=>[l*i/N,b*(i/N)**2-b*.55*i/N];
  g.save();
  g.translate(x,y);
  g.rotate(rot);
  g.beginPath();
  g.moveTo(0,0);
  A.forEach(c=>g.lineTo(c[0],c[1]));
  for(let i=N;i>=0;i--)g.lineTo(B[i][0],B[i][1]);
  g.closePath();
  ink(g,t.d,p.k,.8);
  if(q>9){
    g.beginPath();
    g.moveTo(0,0);
    for(const c of bend<0?B:A)g.lineTo(c[0],(c[1]));
    for(let i=N;i>=0;i--){const c=S(i);g.lineTo(c[0],c[1])}g.closePath();
    g.fillStyle=t.l;
    g.fill()
  }
  if(q>20){
    g.beginPath();
    g.moveTo(0,0);
    for(let i=1;i<N;i++){const c=S(i);g.lineTo(c[0],c[1])}g.strokeStyle=t.o;
    g.lineWidth=.45;
    g.stroke()
  }
  g.restore()
}
export function palmette(g,x,y,r,rot,p,v=0){
  // the Shah Abbasi flower, faces along rot
  const[A,B,C,D,E]=[[p.a,p.b,p.d,p.a,p.c],[p.b,p.a,p.k,p.c,p.s],[p.c,p.a,p.b,p.a,p.s]][v%3],I=ivory(p),m=r*K>44?6:r*K>22?4:3;
  g.save();
  g.translate(x,y);
  g.rotate(rot);
  g.translate(-r*.25,0);
  for(const s of[-1,1]){leaf(g,0,s*r*.06,r*.8,s*2.35,-s*1.1,p,p.t2);leaf(g,0,s*r*.05,r*.92,s*1.86,-s*.9,p,p.s)}
  for(let i=m-1;i>=0;i--)for(const s of[-1,1]){
    g.save();
    g.rotate(s*(i+.5)*1.5/m);
    shaded(g,petal,r*(1.16-.36*(i+.5)/m),r*(.3/m+.035),r*.4,E,p.k,.75);
    g.restore()
  }
  for(let i=m;i>=0;i--)for(const s of i?[-1,1]:[1]){g.save();g.rotate(s*i*1.5/m);shaded(g,ogee,r*(1.1-.36*i/m),r*(.5/m+.045),0,A,p.k,.8);g.restore()}
  for(let i=2;i>=0;i--)for(const s of i?[-1,1]:[1]){g.save();g.rotate(s*i*.48);shaded(g,ogee,r*(.72-.08*i),r*.13,0,B,p.k,.7);g.restore()}
  ogee(g,r*.5,r*.17,-r*.06);
  ink(g,tone(C).m,p.k,.7);
  if(r*K>20){
    ogee(g,r*.38,r*.09,r*.04);
    g.fillStyle=D;
    g.fill();
    for(const s of[-1,0,1])dot(g,r*(s?.5:.58),s*r*.12,r*.028+.1,I)
  }
  dot(g,-r*.03,0,r*.1,p.k);
  dot(g,-r*.03,0,r*.07,A);
  g.restore()
}
/* the star of village looms: straight lines only */
export function gul(g,x,y,r,p,v=0){
  const[A,B,C]=[[p.a,p.b,p.d],[p.b,p.a,p.k],[p.c,p.a,p.b],[p.s,p.t2,p.a]][v%4];
  g.save();
  g.translate(x,y);
  const dm=(s,f,k)=>{
    g.beginPath();
    g.moveTo(0,-s);
    g.lineTo(s,0);
    g.lineTo(0,s);
    g.lineTo(-s,0);
    g.closePath();
    ink(g,f,k,.8)
  },sq=s=>{g.beginPath();g.rect(-s,-s,2*s,2*s)};
  if(r*K>16){
    for(const q of[p.k,A]){
      g.lineWidth=q==p.k?r*.15+.8:r*.15;
      g.strokeStyle=q;
      g.lineJoin='miter';
      for(let i=0;i<4;i++){
        g.save();
        g.rotate(i*PI/2);
        for(const s of[-1,1]){
          g.beginPath();
          g.moveTo(r*.3,0);
          g.lineTo(r*.92,0);
          g.lineTo(r*.92,s*r*.34);
          g.lineTo(r*.68,s*r*.34);
          g.stroke()
        }
        g.restore()
      }
    }
    sq(r*.46);
    ink(g,tone(A).d,p.k,.9);
    sq(r*.37);
    g.fillStyle=A;
    g.fill()
  }
  dm(r*(r*K>16?.6:.98),tone(B).d,p.k);
  dm(r*(r*K>16?.5:.72),B);
  dm(r*(r*K>16?.33:.42),C);
  dm(r*.16,A);
  g.restore()
}

/* --- lobed contour of medallions and corner pieces, as points --- */
export function contour(W,H,m=4,b=.34,e=1.55){
  const q=[],P=t=>[W*sin(t)**(2/e),-H*cos(t)**(2/e)],cub=(a,c,d,z)=>{
    for(let i=0;i<14;i++){const t=i/14,u=1-t;q.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*c[j]+3*u*t*t*d[j]+t*t*t*z[j]))}
  };
  const c=[];
  for(let i=0;i<=m;i++)c.push(P(PI/2*(i==0?0:i==m?1:.12+.76*i/m)));
  for(let i=0;i<m;i++){
    const A=c[i],Z=c[i+1],dx=Z[0]-A[0],dy=Z[1]-A[1],n=[dy,-dx];
    if(i==0)cub(A,[A[0]+dx*.14,A[1]+max(dy*.6,abs(dx)*.2)],[A[0]+dx*.42+n[0]*.3,A[1]+dy*.52+n[1]*.3],Z);
    else if(i==m-1)cub(A,[A[0]+dx*.5+n[0]*.3,A[1]+dy*.58+n[1]*.3],[Z[0]-max(dx*.6,abs(dy)*.2),A[1]+dy*.86],Z);
    else cub(A,[A[0]+dx*.12+n[0]*b*1.2,A[1]+dy*.12+n[1]*b*1.2],[A[0]+dx*.88+n[0]*b*1.2,A[1]+dy*.88+n[1]*b*1.2],Z)
  }
  q.push([W,0]);
  const o=[...q],r=q.slice(0,-1).reverse();
  r.forEach(([x,y])=>o.push([x,-y]));
  q.slice(1).forEach(([x,y])=>o.push([-x,-y]));
  r.slice(0,-1).forEach(([x,y])=>o.push([-x,y]));
  return o
}
export const polar=(R,f,n=288)=>Array.from({length:n},(_,i)=>{const t=i/n*TAU,r=R*f(t);return[r*sin(t),-r*cos(t)]});
export const outline=(v,R)=>v==0?contour(R,R,5,.27,1.38):v==1?contour(R,R,4,.34,1.6):v==2?polar(R,t=>.93+.07*abs(cos(t*8))**.6):v==3?polar(R,t=>.87+.07*abs(cos(t*6))**.6+.06*max(0,cos(t*4))**6):v==4?polar(R,t=>.84+.16*(1-abs(sin(t*4)))**1.6):polar(R,t=>.86+.06*abs(cos(t*10))**.6+.08*(1-abs(sin(t*2)))**4);
export const trace=(g,o,s=1)=>{g.beginPath();o.forEach(([x,y],i)=>i?g.lineTo(x*s,y*s):g.moveTo(x*s,y*s));g.closePath()};
export const girth=(o,s=1)=>{
  let l=0;
  for(let i=0;i<o.length;i++){const a=o[i],z=o[(i+1)%o.length];l+=hypot(z[0]-a[0],z[1]-a[1])}return l*s
};
/* walk along a line; the step is stretched so that an even number fits and the pattern closes on itself */
export function along(o,step,fn,s=1){
  const G=girth(o,s),n=max(2,2*round(G/step/2));
  step=G/n;
  let d=step/2,i=0;
  for(let k=0;k<o.length;k++){
    const a=o[k],z=o[(k+1)%o.length],l=hypot(z[0]-a[0],z[1]-a[1])*s,an=atan2(z[1]-a[1],z[0]-a[0]);
    while(d<l&&i<n){fn((a[0]+(z[0]-a[0])*d/l)*s,(a[1]+(z[1]-a[1])*d/l)*s,an,i++,n);d+=step}d-=l
  }
}
export function bands(g,o,list,s=1){
  g.lineJoin='miter';
  g.miterLimit=4;
  trace(g,o,s);
  for(const[w,c]of list){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
}
export const beads=(g,o,step,r,c,off=0,s=1)=>{
  g.fillStyle=c;
  g.beginPath();
  along(o,step,(x,y,a)=>{
    for(const q of off?[-1,1]:[0]){
      const X=x-sin(a)*off*q,Y=y+cos(a)*off*q;
      if(off&&o.some(e=>(e[0]*s-X)**2+(e[1]*s-Y)**2<off*off*.86))continue;
      g.moveTo(X+r,Y);
      g.arc(X,Y,r,0,TAU)
    }
  },s);
  g.fill()
};

/* the patterned hem that follows a lobed edge: seven fine lines and a vine. kind 1 is woven on the second dye */
export const turned=new WeakMap(),turn=p=>{let q=turned.get(p);if(!q)turned.set(p,q={...p,b:T(p.g,.05),d:T(p.b,-.07),i:0});return q};
export function*hem(g,o,p,s=1,kind=0){
  const later=[];
  if(kind)p=turn(p);
  const A=tone(p.a),gd=p.d,q=p;
  bands(g,o,[[29,p.k],[28,A.d],[27.2,A.l],[26.2,p.k],[25.4,tone(p.b).d],[24.7,p.b],[22.7,p.k],[21.9,A.m],[21,p.k],[20.2,gd]],s);
  // the same shadowy sprigs in the ground of the hem
  trace(g,o,s);
  {
    const c=under(0,0,0,0,0,{t:tone(p.d).h,u:p.k},3);
    g.save();
    g.globalAlpha=.8;
    g.strokeStyle=c;
    g.lineWidth=20.2;
    g.stroke();
    g.restore()
  }
  beads(g,o,3.1,.5,ivory(p),11.8,s);
  const v=[[],[]];
  along(o,2,(x,y,a,i,n)=>{
    const m=round(n/17),z=sin(i/n*m*TAU*1)*4.6;
    v[0].push([x-sin(a)*z,y+cos(a)*z]);
    v[1].push([x+sin(a)*z,y-cos(a)*z])
  },s);
  v.forEach((l,i)=>bands(g,l,[[1.5,q.k],[.75,i?q.t2:q.s]]));
  yield;
  along(o,17,(x,y,a,i)=>later.push(g=>{
    for(const z of[0,PI])for(const e of[-1,1])leaf(g,x+cos(a+z)*4.5,y+sin(a+z)*4.5,7.4,a+z+e*.8,e*.8,q,e>0?q.s:q.t2)
  }),s);
  along(o,17,(x,y,a,i)=>later.push(g=>i%2?palmette(g,x,y,7.4,a-PI/2,q,1):rosette(g,x,y,6.2,8,q,a,0)),s);
  yield*play(g,later,30);
  yield
}
/* a narrower one */
export function cord(g,o,p,s=1,z=1){
  const A=tone(p.a);
  bands(g,o,[[11,p.k],[10.2,A.d],[9.5,A.l],[8.6,p.k],[7.9,p.b],[6.4,tone(p.b).d],[2.6,p.k],[1.9,A.m],[1,A.h]].map(([w,c])=>[w*z,c]),s);
  beads(g,o,3.4*z,.55*z,ivory(p),2.7*z,s)
}

/* --- a field: flowers set evenly, tied by arching stems, then leaves, buds and seeds in what is left --- */
export function field(w,h,block,p,o={}){
  w=ceil(w);
  h=ceil(h);
  const R=rng(o.seed||7),a=new Uint8Array(w*h),low=[],top=[],sym=o.sym!==0,S=o.scale||1,gap=(o.gap??1.4);
  if(block){
    const g=ctx(cnv(w,h));
    block(g);
    const d=g.getImageData(0,0,w,h).data;
    for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>90?0:1
  }
  const a0=a.slice(),at=(x,y,A=a)=>{if(sym){x=abs(x);y=abs(y)}x=floor(x);y=floor(y);return x<0||y<0?0:x>=w||y>=h?0:A[y*w+x]};
  const free=(x,y,r)=>{
    if(at(x,y))return 0;
    const s=r>7?2:1.4;
    for(let q=s;q<=r+s;q+=s*1.5){
      const Q=min(q,r),n=max(6,floor(Q*2.4));
      for(let i=0;i<n;i++)if(at(x+Q*cos(i*TAU/n),y+Q*sin(i*TAU/n)))return 0
    }
    return 1
  };
  const mark=(x,y,r)=>{
    for(let j=max(0,floor(y-r));j<=min(h-1,y+r);j++)for(let i=max(0,floor(x-r));i<=min(w-1,x+r);i++)if((i-x)**2+(j-y)**2<=r*r)a[j*w+i]=1
  };
  const area=w*h,fl=[];
  // on an axis of the carpet a flower either sits square on it or stays clear of it
  const drop=(tries,r0,r1,sp,fn)=>{
    for(let i=0;i<tries;i++){
      let x=R()*w,y=R()*h,ax=0;
      const r=r0+(r1-r0)*R();
      if(sym){const e=r+(sp?r*.8:0)+gap;if(x<e){if(x>r)continue;x=0;ax=1}if(y<e){if(y>r)continue;y=0;ax|=2}}
      if(!free(x,y,r+gap))continue;
      if(sp&&fl.some(f=>hypot(f[0]-x,f[1]-y)<f[2]+r+sp))continue;
      mark(x,y,r+gap*.4);
      if(sp)fl.push([x,y,r]);
      fn(x,y,r,ax)
    }
  };
  const geo=o.geo;
  if(o.big!==0)drop(area/24*(o.big||1),10*S,14.5*S,17*S,(x,y,r,ax)=>{
    const v=floor(R()*3),rot=ax?(ax&1?PI/2:0):atan2(y-(o.oy||0),x-(o.ox||0))+(R()-.5)*.6,pal=!ax||ax<3?R()<.6:0;
    top.push(g=>geo?gul(g,x,y,r,p,v):pal?palmette(g,x,y,r,rot,p,v):rosette(g,x,y,r,[8,10,12][v],p,ax?0:rot,v))
  });
  drop(area/8,4.6*S,7*S,7*S,(x,y,r,ax)=>{
    const v=floor(R()*5),q=ax?0:R()*TAU;
    top.push(g=>geo?gul(g,x,y,r,p,v):rosette(g,x,y,r,[6,8,8][v%3],p,q,v))
  });
  const vine=(q,c)=>{
    for(const[x,y]of q)mark(x,y,.9);
    low.push(g=>{
      g.beginPath();
      q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
      g.strokeStyle=p.k;
      g.lineWidth=1.5;
      g.stroke();
      g.strokeStyle=c;
      g.lineWidth=.75;
      g.stroke()
    })
  };
  const leaves=(q,e)=>{
    let sd=R()<.5?1:-1;
    for(let i=3;i<q.length-e;i+=3+floor(R()*2)){
      sd=-sd;
      const[X,Y]=q[i],A=atan2(q[i][1]-q[i-1][1],q[i][0]-q[i-1][0]),l=(5+R()*4.5)*S,b=A+sd*.85,mx=X+cos(b)*l*.6,my=Y+sin(b)*l*.6;
      if((!sym||(mx>l*.4&&my>l*.4))&&free(mx,my,l*.26)){
        mark(mx,my,l*.33);
        const f=[p.s,p.s,p.t2||p.b,p.c][floor(R()*4)];
        top.push(g=>leaf(g,X,Y,l,b,-sd*.9,p,f))
      }
    }
  };
  if(!geo){
    const done=new Set();
    fl.forEach((f,i)=>{
      const nb=fl.map((e,j)=>[hypot(e[0]-f[0],e[1]-f[1]),j]).filter(e=>e[1]!=i&&e[0]<64*S).sort((a,b)=>a[0]-b[0]).slice(0,4);
      let c=0;
      for(const[d,j]of nb){
        if(c>1)break;
        const id=min(i,j)*999+max(i,j);
        if(done.has(id))continue;
        const e=fl[j],dx=e[0]-f[0],dy=e[1]-f[1];
        for(const s of R()<.5?[1,-1]:[-1,1]){
          const B=.24*s,X=f[0]+dx/2-dy*B*2,Y=f[1]+dy/2+dx*B*2,n=ceil(d/1.7),q=[];
          let ok=1;
          for(let k=0;k<=n;k++){
            const t=k/n,u=1-t,x=u*u*f[0]+2*u*t*X+t*t*e[0],y=u*u*f[1]+2*u*t*Y+t*t*e[1];
            if(hypot(x-f[0],y-f[1])<f[2]+gap||hypot(x-e[0],y-e[1])<e[2]+gap){q.push([x,y]);continue}if(at(x,y,a)||(sym&&(x<0||y<0))){ok=0;break}q.push([x,y])
          }
          if(ok&&q.length>3){done.add(id);c++;vine(q,R()<.7?p.s:p.t2||p.s);leaves(q,1);break}
        }
      }
    })
  }
  const curl=(x,y,an,c,L)=>{
    const q=[];
    for(let i=0;i<L;i++){
      x+=cos(an)*1.5;
      y+=sin(an)*1.5;
      an+=c;
      c*=1.03;
      if(at(x+cos(an)*2,y+sin(an)*2)||(sym&&(x<1||y<1))||x>w+9||y>h+9)break;
      q.push([x,y])
    }
    if(q.length<7)return;
    const e=q[q.length-1],r=3*S;
    if(!free(e[0]+cos(an)*r,e[1]+sin(an)*r,r*.8))return;
    vine(q,p.s);
    {
      mark(e[0]+cos(an)*r,e[1]+sin(an)*r,r);
      const v=floor(R()*5);
      top.push(g=>rosette(g,e[0]+cos(an)*r*.8,e[1]+sin(an)*r*.8,r,5,p,an,v))
    }
    leaves(q,2)
  };
  if(!geo)for(let i=0;i<area/70;i++){const x=R()*w,y=R()*h;if(free(x,y,2.6))curl(x,y,R()*TAU,(R()<.5?-1:1)*(.05+R()*.06)/S,34)}
  const D=o.fill??1;
  drop(area/16*D,2.7*S,3.7*S,0,(x,y,r,ax)=>{const v=floor(R()*5),q=ax?0:R()*TAU;top.push(g=>geo?gul(g,x,y,r,p,v):rosette(g,x,y,r,5,p,q,v))});
  if(!geo)drop(area/16*D,1.9*S,2.7*S,0,(x,y,r)=>{
    const q=R()*TAU,f=[p.s,p.t2||p.t,p.b,p.c][floor(R()*4)];
    top.push(g=>leaf(g,x-cos(q)*r*1.2,y-sin(q)*r*1.2,r*2.4,q,.7,p,f))
  });
  drop(area/18*D,.6,.9,0,(x,y,r)=>{const f=[p.t,p.t2||p.t,p.s][floor(R()*3)];low.push(g=>dot(g,x,y,r,f))});
  return[...low,...top]
}
/* shadowy sprigs in the ground, close in tone: one sheet, closed on itself, laid at a new place each time */
export const sheets=new Map();
export function under(g,x0,y0,w,h,p,seed=3,d=1){
  const U=150,key=[K,p.t,p.u||p.d].join();
  let c=sheets.get(key);
  if(!c){
    c=cnv(round(U*K),round(U*K));
    const b=ctx(c),R=rng(5);
    b.scale(c.width/U,c.width/U);
    for(let i=0;i<460;i++){
      const x=R()*U,y=R()*U,q=R()*TAU,l=2.6+R()*4.6,f=R()<.5?p.t:p.u||p.d,al=.4+R()*.55,m=R()<.6?3:1;
      for(const X of[x-U,x,x+U])for(const Y of[y-U,y,y+U]){
        if(X<-9||Y<-9||X>U+9||Y>U+9)continue;
        b.save();
        b.translate(X,Y);
        b.rotate(q);
        b.fillStyle=f;
        b.globalAlpha=al;
        for(let k=0;k<m;k++){b.save();b.rotate((k-(m-1)/2)*.8);petal(b,l,l*.25);b.fill();b.restore()}b.restore()
      }
    }
    if(sheets.size>40)sheets.clear();
    sheets.set(key,c)
  }
  const t=ctx(c).createPattern(c,'repeat');
  if(!g){t.setTransform(new DOMMatrix([1/K,0,0,1/K,0,0]));return t}t.setTransform(new DOMMatrix([1/K,0,0,1/K,seed*37%U,seed*71%U]));
  g.save();
  g.globalAlpha*=min(1,d);
  g.fillStyle=t;
  g.fillRect(x0,y0,w,h);
  g.restore()
}
export function*play(g,l,n=70){for(let i=0;i<l.length;i++){l[i](g);if(i%n==n-1)yield}}
export function*four(g,cx,cy,w,h,l){
  for(const sx of[1,-1])for(const sy of[1,-1]){
    if((sx>0?w-cx:cx)<=0||(sy>0?h-cy:cy)<=0)continue;
    g.save();
    g.translate(cx,cy);
    g.scale(sx,sy);
    yield*play(g,l);
    g.restore();
    yield
  }
}

/* --- rings of lotus petals round a centre; one petal is drawn, then turned --- */
export function*lotus(g,rings,p){
  for(const q of rings){
    const mk=k=>{
      const l=q.r,wd=q.w||q.r*2.35/q.n,z=q.r0??l*.42,F=tone(q.f),E=tone(q.e||p.a);
      const c=cnv(ceil((l-z+4)*K),ceil((wd*2.3+6)*K)),b=ctx(c),ox=z-2,oy=wd*1.15+3;
      b.scale(K,K);
      b.translate(-ox,oy);
      ogee(b,l,wd,z);
      ink(b,E.d,p.k,1.8);
      ogee(b,l-.7,wd-.6,z);
      b.fillStyle=E.l;
      b.fill();
      const i1=max(1.5,wd*.1),i2=i1+max(.9,wd*.07);
      ogee(b,l-i1*1.4,wd-i1,z);
      ink(b,F.d,p.k,.7);
      ogee(b,l-i2*1.5,wd-i2,z);
      b.fillStyle=F.m;
      b.fill();
      if(wd>7){
        b.save();
        b.clip();
        under(b,z,-wd*1.3,l-z,wd*2.6,{t:F.h,u:F.o},k+5,.75);
        b.restore();
        ogee(b,l-i2*2.3,wd-i2*1.55,z+1);
        b.strokeStyle=F.h;
        b.lineWidth=.45;
        b.stroke()
      }
      if(q.m){
        const h=l-(q.in||l*.55),mx=(q.in||l*.55)+h*.42;
        palmette(b,mx-h*.05,0,min(h*.36,wd*.7),0,p,q.m-1);
        if(wd>13)for(const s of[-1,1]){
          leaf(b,mx-h*.25,s*wd*.42,h*.3,s*.25,-s*.8,p,p.s);
          leaf(b,mx-h*.32,s*wd*.3,h*.22,s*1.2,-s*.8,p,p.t2);
          rosette(b,mx+h*.02,s*wd*.64,wd*.12,6,p,0,1)
        }
      }
      return[c,ox,-oy,c.width/K,c.height/K]
    };
    const c=mk(0);
    for(let k=0;k<q.n;k++){g.save();g.rotate((k+(q.o||0))*TAU/q.n);g.drawImage(c[0],c[1],c[2],c[3],c[4]);g.restore()}yield
  }
}

/* --- borders: drawn along +x from 0, width downwards --- */
export function guard(g,L,y,w,p,v,dark,turn){
  // narrow stripe between two fine threads. turn: it goes round a corner at 0; the figures are set out from the middle of the corner, where `nook` puts one, to L, the middle of the side
  const A=tone(p.a),gd=dark||p.b,G=tone(gd),x0=turn?y+w/2:0,fit=s=>(L-x0)/max(1,round((L-x0)/s)),N=(s,fn)=>{s=fit(s);for(let x=x0+(turn?s:s/2),i=turn?1:0;x<L+w;x+=s,i++)fn(x,i)},R0=(y,h,f)=>{g.fillStyle=f;g.fillRect(-w*2,y,L+w*4,h)};
  R0(y-.3,w+.6,p.k);
  R0(y+.4,w-.8,A.d);
  R0(y+.4,.6,A.l);
  const e=w>9?1.7:1.1;
  R0(y+e-.5,w-2*e+1,p.k);
  R0(y+e,w-2*e,gd);
  if(w>9)under(g,-w,y+e,L+2*w,w-2*e,{t:G.l,u:G.d},v+2,.7);
  const c=y+w/2,R=w/2-e-.5;
  if(v==0){
    N(w*1.5,(x,i)=>rosette(g,x,c,R,w>9?8:6,p,0,i%2?0:dark?1:3));
    const z=fit(w*1.5);
    for(let x=turn?x0+z/2:0;x<L+w;x+=z){for(const s of[-1,1])leaf(g,x,c,w*.26,s>0?0:PI,0,p,p.s);dot(g,x,c,w*.06,ivory(p))}
  }
  if(v==1){
    const s0=turn?y+w-e:0,z=turn?(L-s0)/round((L-s0)/5):5;
    for(let x=s0;x<L+w;x+=z){
      g.beginPath();
      g.moveTo(x,y+e);
      g.lineTo(x+z*.5,y+w-e-.6);
      g.lineTo(x+z,y+e);
      ink(g,A.m,p.k,.6);
      g.beginPath();
      g.moveTo(x+z*.26,y+e);
      g.lineTo(x+z*.5,y+w*.55);
      g.lineTo(x+z*.74,y+e);
      g.fillStyle=p.b==gd?p.d:p.b;
      g.fill();
      dot(g,x+z,y+w-e-1,.55,A.h)
    }
  }
  if(v==2)for(let x=0,i=0;x<L+w;x+=3.2,i++){
    g.fillStyle=[A.m,p.b,p.k,p.c][i%4];
    g.beginPath();
    g.moveTo(x,y+e);
    g.lineTo(x+2.6,y+e);
    g.lineTo(x+5.2,y+w-e);
    g.lineTo(x+2.6,y+w-e);
    g.fill()
  }
  if(v==3){
    // at a corner the stem comes over the diagonal at a right angle, inside the corner flower, and swings out to its first crest at x1
    const d=c+R*.45,n=max(1,round((L-d)/w/1.5-.75)),z=turn?(L-d)/(n+.75):fit(w*3)/2,q=[],x1=d+z*.75;
    if(turn){
      const P=[[d,d],[d+R*.55,d-R*.55],[x1-z*.4,c-R*.6],[x1,c-R*.6]];
      for(let i=0;i<24;i++){const t=i/24,u=1-t;q.push([0,1].map(j=>u*u*u*P[0][j]+3*u*u*t*P[1][j]+3*u*t*t*P[2][j]+t*t*t*P[3][j]))}
      q.unshift([d-1,d+1])
    }
    for(let x=turn?x1:0;x<L+w;x+=.8)q.push([x,turn?c-cos((x-x1)*PI/z)*R*.6:c+sin(x*PI/z)*R*.6]);
    for(const[k,l]of[[p.k,1.4],[A.m,.7]]){
      g.beginPath();
      q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
      g.strokeStyle=k;
      g.lineWidth=l;
      g.stroke()
    }
    for(let x=turn?x1:z/2,i=turn?1:0;x<L+w;x+=z,i++){
      const s=i%2?-1:1;
      for(const t of[-1,1])leaf(g,x+t*w*.36,c+s*R*.2,w*.3,t>0?-s*.5:PI+s*.5,s*t*.6,p,t>0?p.s:p.c);
      rosette(g,x,c-s*R*.32,R*.62,6,p,0,i%2?1:2)
    }
  }
  if(v==4){
    // where the second dye is lost on the ground, the hooks of every other cross take a clearer one
    const q=turn&&contrast(p.b,gd)<1.6?{...p,b:[p.c,p.s,p.t2].find(d=>contrast(d,gd)>=1.9)||ivory(p)}:p;
    N(w,(x,i)=>gul(g,x,c,R*.95,i%2?q:p,i%2))
  }
  if(v==5){
    const u=R*2/5;
    g.lineJoin='miter';
    for(const[k,l]of[[p.k,u*1.5],[A.m,u]]){
      g.beginPath();
      for(let x=0;x<L+w;x+=u*8){
        const X=a=>x+a*u,Y=b=>c+R-u/2-b*u;
        g.moveTo(X(-.5),Y(0));
        g.lineTo(X(1),Y(0));
        g.lineTo(X(1),Y(4));
        g.lineTo(X(6),Y(4));
        g.lineTo(X(6),Y(1.2));
        g.lineTo(X(3.2),Y(1.2));
        g.lineTo(X(3.2),Y(2.5));
        g.lineTo(X(4.4),Y(2.5));
        g.moveTo(X(1),Y(0));
        g.lineTo(X(8),Y(0))
      }
      g.strokeStyle=k;
      g.lineWidth=l;
      g.stroke()
    }
  }
}
export function*main(g,L,y,w,p,ground,o={}){
  // the wide stripe: palmettes and rosettes on a wandering stem
  g.fillStyle=p.k;
  g.fillRect(-w,y-.5,L+2*w,w+1);
  g.fillStyle=ground;
  g.fillRect(-w,y+.4,L+2*w,w-.8);
  const c=y+w/2,st=w*(o.step||1.25),A=w*.3,G=tone(ground);
  g.save();
  g.beginPath();
  g.rect(-w,y+.4,L+2*w,w-.8);
  g.clip();
  under(g,-w,y,L+2*w,w,ground==p.g?p:{t:G.h,u:G.o},5,.9);
  const wave=x=>c+sin((x-(o.off||0))*PI/st)*A;
  for(const s of[1,-1]){
    const q=[];
    for(let x=-w;x<L+w;x+=1.2)q.push([x,c+s*(wave(x)-c)]);
    for(const[k,l]of[[p.k,2],[s>0?p.s:p.c,1.1],[tone(s>0?p.s:p.c).h,.4]]){
      g.beginPath();
      q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));
      g.strokeStyle=k;
      g.lineWidth=l;
      g.stroke()
    }
    for(let x=(o.off||0)-st*3+st*.12,i=0;x<L+w;x+=st*.125,i++){
      if(i%4==1||(o.turn&&x<o.off+w*.3))continue;
      const yy=c+s*(wave(x)-c),z=atan2(s*(wave(x+1)-wave(x-1)),2),e=i%2?1:-1;
      leaf(g,x,yy,w*.13,z+e*.9,-e*.8,p,[p.s,p.t2,p.c][i%3])
    }
    yield
  }
  const back=ceil((o.off||0)/st/2);
  for(let i=-1-4*back,x=(o.off||0)-st-2*st*back;x<L+w;x+=st/2,i++){
    if(x<(o.turn?o.off+st/4:-w))continue;
    if(i%5==4)yield;
    const m=(i+1)%2;
    if(m){
      const s=((i+1)>>1)%2?1:-1;
      for(const q of[1,-1]){
        const yy=c+q*A*1.12;
        leaf(g,x-w*.08,yy,w*.24,PI+.6*q,.8*q,p,p.s);
        leaf(g,x+w*.08,yy,w*.24,-.6*q,-.8*q,p,p.t2||p.c);
        rosette(g,x,yy,w*.115,8,p,0,q*s>0?1:2)
      }
      rosette(g,x,c,w*.055,5,p,0,0)
    }
    else{
      const e=((i+1)/2)%2;
      for(const q of[1,-1])for(const s of[1,-1]){
        leaf(g,x+s*w*.2,c+q*w*.2,w*.27,(s>0?0:PI)+q*s*.7,.8*q*s,p,p.s);
        leaf(g,x+s*w*.27,c+q*w*.06,w*.17,(s>0?0:PI)+q*s*.2,.8*q*s,p,p.t2)
      }
      e?palmette(g,x,c,w*.36,o.flip?PI/2:-PI/2,p,o.v??0):rosette(g,x,c,w*.31,12,p,0,3)
    }
  }
  g.restore()
}
/* the figure in the corner of a stripe that turns, whole and set on the diagonal: guard and main leave its place free.
   y, w, p, v, dark as in guard; v 'main' is the wide stripe */
export function nook(g,y,w,p,v,dark){
  const c=y+w/2,e=w>9?1.7:1.1,R=w/2-e-.5,A=tone(p.a),gd=dark||p.b;
  if(v=='main'){
    for(const s of[1,-1]){
      // the leaves towards both sides, and those in the elbow
      g.save();
      if(s<0)g.transform(0,1,1,0,0,0);
      leaf(g,c+w*.2,c-w*.2,w*.27,-.7,-.8,p,p.s);
      leaf(g,c+w*.27,c-w*.06,w*.17,-.2,-.8,p,p.t2);
      leaf(g,c+w*.2,c+w*.14,w*.25,.35,.8,p,p.s);
      g.restore()
    }
    leaf(g,c+w*.17,c+w*.17,w*.24,PI/4,0,p,p.t2);
    palmette(g,c,c,w*.36,-PI*.75,p,0)
  }
  if(v==0)rosette(g,c,c,R,w>9?8:6,p,w>9?0:PI/4,dark?1:3);
  if(v==1){
    const dm=(r,f,k)=>{g.beginPath();g.moveTo(c,c-r);g.lineTo(c+r,c);g.lineTo(c,c+r);g.lineTo(c-r,c);g.closePath();ink(g,f,k,.6)};
    dm(R*.98,A.m,p.k);
    dm(R*.56,p.b==gd?p.d:p.b);
    dm(R*.2,A.h)
  }
  if(v==3)rosette(g,c-R*.2,c-R*.2,R*.74,8,p,0,1);
  if(v==4)gul(g,c,c,R*.95,p,0)
}
/* both sides of a frame, mitred. Corner is at 0,0; x runs along the top, y down the side */
export function*frame(g,L,H,fn,w){
  // the two sides part along whole pixels: a slanting edge would let the lower layers shine through as a thin line
  const m=g.getTransform(),z=abs(m.a),fine=!m.b&&!m.c&&z&&abs(abs(m.d)-z)<1e-6;
  for(const side of[0,1]){
    g.save();
    g.beginPath();
    if(fine){
      const n=ceil(w*z),X=round(m.e),Y=round(m.f),sx=m.a>0?1:-1,sy=m.d>0?1:-1,to=(x,y)=>g.lineTo(X+sx*x,Y+sy*y);
      g.setTransform(1,0,0,1,0,0);
      if(!side){to(ceil((L+9)*z),0);for(let i=0;i<n;i++){to(i,i);to(i,i+1)}to(ceil((L+9)*z),n)}
      else{to(0,ceil((H+9)*z));to(0,1);for(let i=0;i<n;i++){to(i,i+1);to(i+1,i+1)}to(n,ceil((H+9)*z))}
      g.closePath();
      g.clip();
      g.setTransform(m)
    }else if(!side){g.moveTo(0,0);g.lineTo(L+9,0);g.lineTo(L+9,w);g.lineTo(w,w)}else{g.moveTo(0,0);g.lineTo(0,H+9);g.lineTo(w,H+9);g.lineTo(w,w)}
    if(!fine){g.closePath();g.clip()}
    if(side)g.transform(0,1,1,0,0,0);
    yield*fn(g,side?H:L);
    g.restore();
    yield
  }
}

/* ------------------------------------------------ distances, and lines of equal distance */
export function sdf(n,paint){
  const g=ctx(cnv(n,n));
  paint(g);
  const d=g.getImageData(0,0,n,n).data,O=new Float32Array(n*n),I=new Float32Array(n*n),f=new Float32Array(n),v=new Int32Array(n),z=new Float32Array(n+1);
  for(let k=0;k<n*n;k++){const a=d[k*4+3]/255;O[k]=a>=1?0:a<=0?1e9:max(0,.5-a)**2;I[k]=a<=0?0:a>=1?1e9:max(0,a-.5)**2}
  const one=(G,o,s)=>{
    for(let q=0;q<n;q++)f[q]=G[o+q*s];
    v[0]=0;
    z[0]=-1e20;
    z[1]=1e20;
    for(let q=1,k=0,e=0;q<n;q++){do{const r=v[k];e=(f[q]-f[r]+q*q-r*r)/(q-r)/2}while(e<=z[k]&&--k>-1);k++;v[k]=q;z[k]=e;z[k+1]=1e20}for(let q=0,k=0;q<n;q++){while(z[k+1]<q)k++;const r=v[k];G[o+q*s]=f[r]+(q-r)**2}
  };
  for(const G of[O,I]){for(let x=0;x<n;x++)one(G,x,n);for(let y=0;y<n;y++)one(G,y*n,1)}
  for(let k=0;k<n*n;k++)O[k]=sqrt(O[k])-sqrt(I[k]);
  return O
}
export const LINK=[[],['TL'],['RT'],['RL'],['BR'],['TL','BR'],['BT'],['BL'],['LB'],['TB'],['RT','LB'],['RB'],['LR'],['TR'],['LT'],[]];
export function iso(F,n,lv,st=2){
  const seg=new Map(),pt=k=>{
    const e=k&1,q=k>>1,x=q%n,y=q/n|0,a=F[q],b=F[e?q+n*st:q+st],t=(lv-a)/(b-a||1);
    return e?[x,y+t*st]:[x+t*st,y]
  };
  for(let y=0;y<n-st;y+=st)for(let x=0;x<n-st;x+=st){
    const q=y*n+x,m=(F[q]>lv?1:0)|(F[q+st]>lv?2:0)|(F[q+st+n*st]>lv?4:0)|(F[q+n*st]>lv?8:0);
    if(!m||m==15)continue;
    const E={T:q*2,B:(q+n*st)*2,L:q*2+1,R:(q+st)*2+1};
    for(const l of LINK[m])seg.set(E[l[0]],E[l[1]])
  }
  const out=[];
  while(seg.size){
    const s=seg.keys().next().value,l=[];
    let k=s;
    while(seg.has(k)){const z=seg.get(k);seg.delete(k);l.push(pt(k));k=z}if(k==s&&l.length>7){
      const m=l.length;
      out.push(l.map((c,i)=>{const a=l[(i+m-1)%m],b=l[(i+1)%m];return[(a[0]+2*c[0]+b[0])/4,(a[1]+2*c[1]+b[1])/4]}))
    }
  }
  return out
}

/* ------------------------------------------------ tie the knots */
export function*weave(c,o={}){
  const w=c.width,h=c.height,g=ctx(c),d=o.d||1,kn=o.knot||max(2,round(1.35*d)),im=g.getImageData(0,0,w,h),src=new Uint32Array(im.data.buffer);
  yield;
  const o2=g.createImageData(w,h),out=new Uint32Array(o2.data.buffer),nx=ceil(w/kn)+2,ny=ceil(h/kn)+2,R=rng(o.seed||11),N=new Float32Array(nx),W0=new Float32Array(nx),J=new Int32Array(nx),fz=o.fuzz||max(1,round(d*.6));
  // one knot: light on its head, shade where the next row begins, a parting between neighbours; mesh below 1: a pile so dense and soft that single knots hardly show
  const sh=[],ms=o.mesh??1;
  for(let y=0;y<kn;y++)for(let x=0;x<kn;x++)sh.push(ms==1?1.045-.105*(y+.5)/kn*(y+.5)/kn*1.3-(x==kn-1?.035:0):1+ms*(.045-.1365*(y+.5)/kn*(y+.5)/kn));
  const wave=(n,f)=>{
    const a=Array.from({length:n+3},()=>R()*2-1);
    return t=>{t*=f;const i=floor(t)%n,q=t-floor(t),s=q*q*(3-2*q);return a[i]*(1-s)+a[i+1]*s}
  };
  const u=kn/d,ab=wave(60,.03*u),ab2=wave(400,.24*u),wm=wave(60,.021*u),am=o.abrash??1,grain=.00016*(o.grain??1);
  // the lie of the pile: broad soft patches, longer than high
  const gx=170*d,gy=62*d,mx=ceil(w/gx)+3,L=Float32Array.from({length:mx*(ceil(h/gy)+4)},()=>R()*2-1),sm=t=>t*t*(3-2*t),lay=(x,y)=>{
    x/=gx;
    y=y/gy+.5+.45*sin(x*1.7);
    const i=floor(x),j=min(floor(y),floor(L.length/mx)-2),s=sm(x-i),t=sm(min(1,y-j)),q=j*mx+i;
    return(L[q]*(1-s)+L[q+1]*s)*(1-t)+(L[q+mx]*(1-s)+L[q+mx+1]*s)*t
  };
  let Z=(o.seed||11)*2654435761|1,r0=1,ww=0;
  const worn=o.worn||0,g2=22*d,wa=worn?Float32Array.from({length:512},()=>R()):0;
  for(let y=0;y<h;y++){
    const yy=y%kn;
    if(!yy){
      const j=y/kn;
      r0=1+am*(ab(j)*.06+ab2(j)*.028+(R()-.5)*.03);
      ww=wm(j)*.03*am;
      for(let i=0;i<nx;i++){
        Z^=Z<<13;
        Z^=Z>>>17;
        Z^=Z<<5;
        const e=(Z&1023)/1023;
        N[i]=r0*(1+am*.065*lay(i*kn,y))*(ms==1?.94+.12*e:1+ms*(.12*e-.06));
        J[i]=((Z>>>10&3)==0?fz:(Z>>>10&3)==1?-fz:0)+((Z>>>12&3)==0&&y>2*fz&&y<h-kn-2*fz?w*fz:(Z>>>12&3)==1&&y>2*fz&&y<h-kn-2*fz?-w*fz:0);
        if(worn){
          const X=i*kn/g2/3.2,Y=y/g2,a=floor(X),b=floor(Y),s=sm(X-a),t=sm(Y-b),H=(a,b)=>wa[(a*73+b*151)&511];
          W0[i]=min(.62,max(0,((H(a,b)*(1-s)+H(a+1,b)*s)*(1-t)+(H(a,b+1)*(1-s)+H(a+1,b+1)*s)*t)*.8+wa[j*37&511]*.25+e*.3-.62)*2.2*worn)*((i*kn-o.at[0])**2+(y-o.at[1])**2<o.at[2]**2?1:.12)
        }
      }
    }
    let t=y*w;
    const rel=y>1?w*max(1,round(d*.8))+1:0;
    for(let x=0,i=0,xx=0;x<w;x++,t++){
      let s=src[t];
      const al=s>>>24;
      if(al>7){
        const n=x>fz&&x<w-kn-fz?src[t+J[i]]:s,j=n>>>24>250?n:s;
        s=(s&0xfefefefe)/2+(j&0xfefefefe)/2>>>0;
        // half its own colour, half a neighbour's: soft fuzz where two dyes meet
        let r=s&255,gg=s>>8&255,b=s>>16&255;
        const q=rel&&t>rel?src[t-rel]:s;
        let e=(q>>>24)<8?.05:(r+gg*2+b-(q&255)-(q>>7&510)-(q>>16&255))*.00022;
        e=e>.07?.07:e<-.1?-.1:e;
        Z^=Z<<13;
        Z^=Z>>>17;
        Z^=Z<<5;
        const m=N[i]*sh[yy*kn+xx]+e+((Z&255)-128)*grain;
        if(worn){const k=W0[i];r+=(118-r)*k;gg+=(110-gg)*k;b+=(108-b)*k}
        r*=m*(1+ww);
        gg*=m;
        b*=m*(1-ww);
        out[t]=al<<24|(b>255?255:b)<<16|(gg>255?255:gg)<<8|(r>255?255:r)
      }
      if(++xx==kn){xx=0;i++}
    }
    if(y%160==159)yield
  }
  yield;
  g.setTransform(1,0,0,1,0,0);
  g.putImageData(o2,0,0)
}

/* ------------------------------------------------ dyes: pots ready for use */
export const P={
  red:   {k:'#1C0A0E',g:'#7E0B19',t:'#981728',u:'#5A0711',d:'#3E060E',a:'#C79A5B',b:'#B8142A',c:'#1E3A52',s:'#A87A44',t2:'#7C4A2C'},
  blue:  {k:'#070B20',g:'#12236F',t:'#1C3590',u:'#0D1952',d:'#0A1138',a:'#BC9458',b:'#95182B',c:'#3B83A6',s:'#7489B8',t2:'#2F4FA6'},
  turq:  {k:'#06202E',g:'#04738A',t:'#0B8FA1',u:'#055A73',d:'#0A3A5C',a:'#C99B45',b:'#8D2138',c:'#3FC3C4',s:'#8CCFC6',t2:'#0FA3AE'},
  green: {k:'#04140E',g:'#0A4230',t:'#11573D',u:'#07301F',d:'#062418',a:'#C48F58',b:'#9A1B25',c:'#4E8B4A',s:'#A2854B',t2:'#2C7450'},
  black: {k:'#0A0406',g:'#A3101C',t:'#BC1A24',u:'#7E0A14',d:'#16080B',a:'#B4181E',b:'#6A0B14',c:'#2A0B10',s:'#7E1118',t2:'#54101A'},
  aub:   {k:'#0F0616',g:'#3B1250',t:'#4E1C68',u:'#2A0C3B',d:'#1D0829',a:'#A87FB4',b:'#8C1D5C',c:'#5B4BA8',s:'#7D4F96',t2:'#63308A'},
  gold:  {k:'#33200C',g:'#B27A12',t:'#C48D1F',u:'#96640C',d:'#6B4509',a:'#E0B24A',b:'#7E1F1B',c:'#1F4B4E',s:'#5F3C0C',t2:'#8A5A10'},
  pink:  {k:'#120A1E',g:'#0D4A33',t:'#14603F',u:'#0A3826',d:'#141637',a:'#E0531F',b:'#C70F56',c:'#8F0F3E',s:'#D6A84C',t2:'#1C7A4E'},
  night: {k:'#100809',g:'#14090B',t:'#241216',u:'#0C0506',d:'#0F5F78',a:'#C08A3C',b:'#B3162E',c:'#1A7C95',s:'#B98A45',t2:'#6E1322'},
  navy:  {k:'#050A18',g:'#0B1D4C',t:'#14306E',u:'#081538',d:'#4A0D1B',a:'#C98F62',b:'#A5243A',c:'#4C78AE',s:'#8C7A52',t2:'#28508C'},
  ash:   {k:'#17141B',g:'#3A3540',t:'#46404D',u:'#2E2A34',d:'#25212A',a:'#8E8494',b:'#5A4E60',c:'#564F78',s:'#756C7C',t2:'#5F5768'},
};
/* f: the deep quiet tone of each */
Object.entries({red:'#840A18',blue:'#101F63',turq:'#07485C',green:'#093B2B',black:'#1B0A0D',aub:'#2E0E40',gold:'#74420A',pink:'#0B4430',night:'#0B4356',navy:'#0B1D4C',ash:'#38333E'}).forEach(([k,f])=>P[k].f=f);
P.black.g='#8E0E18';
/* deeper pots with a dark bed of their own */
export const DYE={
  ink:   {k:'#060A18',f:'#101E48',g:'#142A60',t:'#1E3C7E',u:'#0C1838',d:'#0A1230',a:'#C9A06A',b:'#7E2230',c:'#4B7BA4',s:'#988A62',t2:'#31588C'},
  madder:{k:'#19060B',f:'#620D1A',g:'#7C1122',t:'#94202F',u:'#560913',d:'#3A0710',a:'#CFA468',b:'#1D3556',c:'#B4643C',s:'#AE8650',t2:'#7E4428'},
  aub:   {k:'#0E0614',f:'#2D1039',g:'#3E194C',t:'#532563',u:'#230B2D',d:'#1C0A28',a:'#C6A07C',b:'#84204A',c:'#6C5CA6',s:'#9C7C84',t2:'#6B3C7C'},
  bottle:{k:'#04130D',f:'#0A3529',g:'#0F4837',t:'#185E47',u:'#072A20',d:'#062019',a:'#CBA067',b:'#8A2630',c:'#5E9468',s:'#A58E55',t2:'#2C7450'},
  petrol:{k:'#04161D',f:'#083A47',g:'#0B4F5E',t:'#136878',u:'#062E39',d:'#06232E',a:'#CFA75F',b:'#8A2A3C',c:'#53A0A4',s:'#93AE98',t2:'#1B7682'},
  walnut:{k:'#120805',f:'#3B2013',g:'#4E2B1B',t:'#643A27',u:'#2E170C',d:'#24110A',a:'#D0A46C',b:'#8A2C24',c:'#4E787E',s:'#A3824F',t2:'#7C4D2F'},
  wine:  {k:'#13040B',f:'#450B24',g:'#5B1232',t:'#721D42',u:'#380819',d:'#2A0614',a:'#CFA176',b:'#1D4456',c:'#AE566A',s:'#A6845E',t2:'#7E3450'},
  night: {k:'#070507',f:'#181418',g:'#241D23',t:'#383036',u:'#120E11',d:'#0F0B0E',a:'#C29A62',b:'#7E1C2A',c:'#2F6674',s:'#9C7E4E',t2:'#5C3A40'},
};

/* ------------------------------------------------ helpers of the designs */
export const tonal=(p,f,d=1)=>({k:T(f,-.13),f,g:f,t:T(f,.045),u:T(f,-.05),d:T(f,-.09),a:T(f,.2*d,.95),b:T(f,.09*d),c:T(f,.14*d),s:T(f,.15*d,.95),t2:T(f,.08*d),i:T(f,.29*d,.7)});
export const cell=(w,h,fn)=>{
  const c=cnv(ceil(w*K),ceil(h*K)),b=ctx(c);
  b.scale(K,K);
  b.translate(w/2,h/2);
  fn(b);
  return{lay:(g,x,y,sx=1,sy=1)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.drawImage(c,-w/2,-h/2,c.width/K,c.height/K);g.restore()}}
};
export const dia=(g,a,b)=>{g.beginPath();g.moveTo(0,-b);g.lineTo(a,0);g.lineTo(0,b);g.lineTo(-a,0);g.closePath()};
/* a scroll: a thread that winds in on itself and ends in a bud */
export const scroll=(g,x,y,an,L,c,col,lw)=>{
  g.beginPath();
  g.moveTo(x,y);
  for(let i=0;i<L;i++){x+=cos(an)*1.2;y+=sin(an)*1.2;an+=c;c*=1.055;g.lineTo(x,y)}g.strokeStyle=col;
  g.lineWidth=lw;
  g.lineCap='round';
  g.stroke();
  dot(g,x,y,lw*.95,col)
};
export const grid=function*(cx,cy,w,h,a,b){
  const x0=-ceil(cx/a)-1,x1=ceil((w-cx)/a)+1,y0=-ceil(cy/b)-1,y1=ceil((h-cy)/b)+1;
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++)yield[i,j,cx+i*a,cy+j*b]
};
export const pick=(i,j,n)=>{let v=Math.imul(abs(i)*73+abs(j)*151+17,2654435761)>>>0;return(v>>>13)%n};
export const stroke=(g,l)=>{for(const[w,c]of l){g.strokeStyle=c;g.lineWidth=w;g.stroke()}};

/* ------------------------------------------------ great pieces */
export const D={
  /* a medallion cut out along its own lobed edge. cx,cy: centre; W,H: half axes */
  *medallion(g,w,h,p,o){
    const{cx,cy,W,H}=o,O=contour(W,H,o.lobes||5,.27,o.e||1.38),I=contour(W*(o.bed||.6),H*(o.bed||.6),4,.27,1.42),C=min(W,H)*(o.core||.42);
    g.save();
    g.translate(cx,cy);
    trace(g,O);
    g.fillStyle=p.g;
    g.fill();
    g.save();
    g.clip();
    under(g,-cx,-cy,w,h,p,o.seed,1);
    g.restore();
    g.restore();
    const qw=min(ceil(W),max(cx,w-cx))|0,qh=min(ceil(H),max(cy,h-cy))|0;
    const f1=field(qw,qh,b=>{
      trace(b,O);
      b.fill();
      b.globalCompositeOperation='destination-out';
      bands(b,O,[[37,'#000']]);
      trace(b,I,1);
      b.fill();
      bands(b,I,[[16,'#000']])
    },p,{seed:o.seed||4,scale:o.s||1});
    yield;
    yield*four(g,cx,cy,w,h,f1);
    g.save();
    g.translate(cx,cy);
    bands(g,O,[[33.4,p.k],[32.6,p.s],[31.8,p.k]]);
    trace(g,O);
    yield*hem(g,O,p,1,o.hem||0);
    yield;
    trace(g,I);
    g.fillStyle=p.d;
    g.fill();
    g.save();
    g.clip();
    under(g,-W,-H,2*W,2*H,{t:p.d==p.k?p.t:tone(p.d).h,u:p.k},6,.6);
    g.restore();
    g.restore();
    const f2=field(W*.63|0,H*.6|0,b=>{
      trace(b,I);
      b.fill();
      b.globalCompositeOperation='destination-out';
      bands(b,I,[[19,'#000']]);
      b.beginPath();
      b.arc(0,0,C,0,TAU);
      b.fill()
    },p,{seed:(o.seed||4)+9,scale:.85*(o.s||1)});
    yield;
    yield*four(g,cx,cy,w,h,f2);
    g.save();
    g.translate(cx,cy);
    cord(g,I,p);
    yield*lotus(g,[{n:16,o:.5,r:C*1.14,f:p.u,e:p.s,w:C*.15,r0:C*.7},{n:8,r:C*1.06,f:p.g,m:1,in:C*.72,w:C*.31},{n:8,o:.5,r:C*.93,f:p.u,e:p.s,m:3,in:C*.66,w:C*.25},{n:8,r:C*.74,f:p.b,e:p.a,m:1,in:C*.44,w:C*.22},{n:8,o:.5,r:C*.6,f:p.d,e:p.s,m:3,in:C*.34,w:C*.17},{n:8,r:C*.42,f:p.a,e:p.k,m:2,in:C*.2,w:C*.13}],p);
    rosette(g,0,0,C*.22,12,p,0,1);
    g.restore()
  },
  /* two borders turning a corner at 0,0, and the corner piece inside them */
  *corner(g,w,h,p,o){
    g.save();
    g.beginPath();
    g.rect(0,0,w,h);
    g.clip();
    const W=o.W,H=o.H,m=o.m||46,B=13+m+11+5,O=contour((W||9)+21,(H||9)+21,o.lobes||5,.36,1.7);
    // its ends run in under the border
    if(W){
      g.save();
      g.beginPath();
      g.rect(B-1,B-1,W+1,H+1);
      g.clip();
      g.fillStyle=p.g2||p.d;
      g.fillRect(0,0,w,h);
      under(g,B,B,W,H,{t:p.t,u:p.g,d:p.d},3,.6);
      yield*play(g,field(min(w,B+W)|0,min(h,B+H)|0,b=>{
        b.fillStyle='#000';
        b.fillRect(B+1,B+1,W,H);
        b.globalCompositeOperation='destination-out';
        b.translate(B+W,B+H);
        trace(b,O);
        b.fill();
        bands(b,O,[[32,'#000']])
      },p,{sym:0,seed:o.seed||5,scale:o.s||1,ox:B+W,oy:B+H}));
      g.translate(B+W,B+H);
      if(!o.ground){
        g.globalCompositeOperation='destination-out';
        trace(g,O);
        g.fill();
        g.globalCompositeOperation='source-over'
      }
      yield*hem(g,O,p);
      g.restore();
      yield
    }
    if(o.bare)return g.restore();
    yield*frame(g,w,h,function*(g,L){
      g.fillStyle=p.k;
      g.fillRect(0,0,L+9,B);
      guard(g,L,0,13,p,o.v1??3,p.b);
      yield;
      const e=L-13-m/2,st=e/max(1,round(e/m/1.25))/m;
      yield*main(g,L,13,m,p,p.g,{off:13+m/2,v:o.v||0,step:st});
      yield;
      guard(g,L,13+m,11,p,o.v2??0,p.d);
      guard(g,L,24+m,5,p,2)
    },B+1);
    rosette(g,13+m/2,13+m/2,m*.42,12,p,0,3);
    g.restore()
  },
  /* the dome: cells growing outward from a sun, cut along the last ring of cells */
  *dome(g,w,h,p,o){
    const N=o.N||16,q=o.q||1.27,r0=o.r0||30,J=o.J||8,a=PI/N,tan=Math.tan,A=tone(p.a);
    g.save();
    g.translate(o.cx,o.cy);
    const vis=(r,t,m)=>{const x=o.cx+r*cos(t),y=o.cy+r*sin(t);return x>-m&&y>-m&&x<w+m&&y<h+m};
    const cell=(g,r,s)=>{
      const i=r/q,z=r*q,W=r*tan(a);
      g.beginPath();
      const E=[i,0],Z=[z,0],U=[r,-W],V=[r,W],e=(z-i);
      const m=(P)=>[r+(P[0]-r)*s,P[1]*s];
      const M=(f,...ps)=>g[f](...ps.flatMap(m));
      M('moveTo',E);
      M('bezierCurveTo',[i+e*.2,-W*.12],[r-e*.13,-W*.98],U);
      M('bezierCurveTo',[r+e*.22,-W*1.02],[z-e*.16,-W*.2],Z);
      M('bezierCurveTo',[z-e*.16,W*.2],[r+e*.22,W*1.02],V);
      M('bezierCurveTo',[r-e*.13,W*.98],[i+e*.2,W*.12],E);
      g.closePath()
    };
    for(let j=J;j>=0;j--){
      const r=r0*q**j,W=r*tan(a),th=min(1.5,.6+j*.15),e=r*q-r/q,f=[p.g,p.u,p.t][j%3],F=tone(f),pd=th*4+2,c=cnv(ceil((e+pd*2)*K),ceil((W+pd)*2*K)),b=ctx(c);
      b.scale(K,K);
      b.translate(pd-r/q,W+pd);
      // one cell, then turned round the ring
      cell(b,r,1);
      b.lineJoin='round';
      stroke(b,[[th*4.2,p.k],[th*3.3,A.d],[th*2.5,A.l],[th*1.5,p.k]]);
      b.fillStyle=f;
      b.fill();
      b.save();
      b.clip();
      if(W>8)under(b,r/q,-W,e,W*2,{t:F.h,u:F.o},j*7+1,.8);
      cell(b,r,1);
      stroke(b,[[th*1.6,p.k]]);
      cell(b,r,1-3.4/max(9,W));
      if(W>12)stroke(b,[[.5,F.h]]);
      b.restore();
      if(W<9)rosette(b,r,0,W*.5,5,p,0,j%2);
      else{
        for(const s of[-1,1]){
          const cur=(x0,y0,x1,y1,x2,y2,x3,y3)=>{
            b.beginPath();
            b.moveTo(x0,y0*s);
            b.bezierCurveTo(x1,y1*s,x2,y2*s,x3,y3*s);
            stroke(b,[[1.6,p.k],[.8,p.s]])
          };
          cur(r-e*.3,0,r-e*.12,W*.2,r-e*.12,W*.75,r+e*.03,W*.68);
          cur(r+e*.03,W*.68,r+e*.14,W*.6,r+e*.12,W*.34,r+e*.05,W*.38);
          cur(r+e*.1,W*.1,r+e*.16,W*.5,r+e*.27,W*.4,r+e*.28,W*.2);
          const lf=min(12,W*.28);
          for(const[x,y,an,f]of[[-.2,.16,.9,p.s],[-.13,.42,.4,p.c],[-.02,.7,-.5,p.s],[.1,.5,.2,p.c],[.2,.45,-.2,p.t2],[.28,.2,.1,p.s],[-.1,.5,2.2,p.t2]])leaf(b,r+e*x,W*y*s,lf,an*s,.8*s,p,f);
          if(W>17){
            rosette(b,r+e*.06,W*.4*s,W*.1+1.5,8,p,0,1);
            rosette(b,r-e*.17,W*.32*s,W*.09+1,6,p,0,2);
            rosette(b,r+e*.2,W*.3*s,W*.08+1,6,p,0,0);
            for(const[x,y]of[[-.06,.24],[.14,.2],[.02,.84],[-.24,.3]])dot(b,r+e*x,W*y*s,.7,ivory(p))
          }
        }
        palmette(b,r-e*.02,0,min(W*.36,e*.2),0,p,j%3);
        if(W>16)rosette(b,r+e*.3,0,W*.09+1.4,8,p,0,1);
        if(W>13)rosette(b,r-e*.28,0,W*.08+1.4,6,p,0,0)
      }
      for(let k=0;k<N;k++){
        const t=(2*k+j%2)*a;
        if(!vis(r,t,W*1.6))continue;
        g.save();
        g.rotate(t);
        g.drawImage(c,r/q-pd,-W-pd,c.width/K,c.height/K);
        g.restore()
      }
      yield
    }
    yield*lotus(g,[{n:N,r:r0*1.22,f:p.a,e:p.k,m:2,in:r0*.8},{n:N,o:.5,r:r0*1.02,f:p.b,m:1,in:r0*.6},{n:N/2,r:r0*.72,f:p.d,m:1,in:r0*.35},{n:N/2,o:.5,r:r0*.5,f:p.a,e:p.k}],p);
    rosette(g,0,0,r0*.26,12,p,0,1);
    g.restore()
  },
  /* a sun of petals, nothing but rings */
  *sun(g,w,h,p,o){
    const R=o.R,n=o.n||24;
    g.save();
    g.translate(o.cx,o.cy);
    const f=[p.g,p.d,p.b,p.u,p.g,p.d,p.b],m=[1,3,2,1,3,1,2];
    yield*lotus(g,Array.from({length:o.J||7},(_,i)=>{
      const r=R*(o.q||.8)**i;
      return{n,o:i%2/2,r,r0:r*.5,w:r*2.75/n,f:f[i%7],e:i%2?p.s:p.a,m:m[i%7],in:r*.74}
    }),p);
    const c0=R*(o.q||.8)**(o.J||7);
    dot(g,0,0,c0*.95,p.k);
    yield*lotus(g,[{n:n/2,r:c0*1.08,f:p.a,e:p.k,m:2,in:c0*.5}],p);
    rosette(g,0,0,c0*.55,12,p,0,3);
    g.restore()
  },
  /* the stepped medallion of village looms: straight lines only */
  *steps(g,w,h,p,o){
    const{cx,cy,u}=o,n=o.n||9,R=rng(5),A=tone(p.a),B=tone(p.b);
    // a stair from the top to the side; k = size in steps
    const st=(k,wd=1)=>{
      const q=[];
      for(let i=0;i<=k;i++){const x=(i+1)*u*wd,y=-(k+1-i)*u;q.push([x,y]);if(i<k)q.push([x,y+u])}const a=[[0,-(k+2)*u],...q,[(k+2)*u*wd,0]],o=[...a];
      [...a].reverse().slice(1).forEach(([x,y])=>o.push([x,-y]));
      a.slice(1).forEach(([x,y])=>o.push([-x,-y]));
      [...a].reverse().slice(1,-1).forEach(([x,y])=>o.push([-x,y]));
      return o
    };
    g.save();
    g.translate(cx,cy);
    const fs=[p.g,p.d,p.g,p.u,p.d,p.b];
    const lay=(k,i)=>{
      const s=st(k,o.wd||1),e=i%2?B:A;
      trace(g,s);
      g.fillStyle=fs[i%6];
      g.fill();
      g.save();
      g.clip();
      under(g,-cx,-cy,w,h,{t:tone(fs[i%6]).h,u:tone(fs[i%6]).o},i+3,.75);
      g.restore();
      bands(g,s,[[12,p.k],[11,e.d],[10,e.l],[8.6,p.k],[7.6,i%2?p.a:p.b],[4.8,p.k],[3.8,e.m],[2.8,p.k],[2,fs[i%6]]]);
      beads(g,s,3.4,.55,ivory(p),3.1);
      const z=(k+1.45)/(k+2);
      bands(g,s,[[.5,e.l]],z);
      return s
    };
    const P2={...p,i:undefined,a:T(p.a,.02),c:p.t2,d:p.k};
    const ring=(k0,k1)=>{
      const b=ctx(cnv(ceil(w),ceil(h)));
      b.translate(cx,cy);
      trace(b,st(k1,o.wd||1));
      b.fill();
      b.globalCompositeOperation='destination-out';
      b.lineWidth=17;
      b.stroke();
      if(k0>=0){trace(b,st(k0,o.wd||1));b.fill();b.lineWidth=16;b.stroke()}
      const W=b.canvas.width,H=b.canvas.height,d=b.getImageData(0,0,W,H).data,ok=(x,y,r)=>{
        for(const[a,z]of[[0,0],[r,0],[-r,0],[0,r],[0,-r],[r*.6,r*.6],[-r*.6,r*.6],[r*.6,-r*.6],[-r*.6,-r*.6]]){const X=round(cx+x+a),Y=round(cy+y+z);if(X>=0&&Y>=0&&X<W&&Y<H&&d[(Y*W+X)*4+3]<128)return 0}return 1
      },vx=cx>w/2?-1:1,vy=cy>h/2?-1:1;
      const kill=(x,y,r)=>{
        for(let Y=max(0,round(cy+y-r));Y<=min(H-1,cy+y+r);Y++)for(let X=max(0,round(cx+x-r));X<=min(W-1,cx+x+r);X++)if(abs(X-cx-x)+abs(Y-cy-y)<r*1.35)d[(Y*W+X)*4+3]=0
      };
      const put=(tries,r,fn)=>{
        for(let t=0;t<tries;t++){
          const x=round(R()*(k1+2)*u*(o.wd||1)/2)*2,y=round(R()*(k1+2)*u/2)*2;
          if((x&&x<r)||(y&&y<r)||!ok(vx*x,vy*y,r))continue;
          for(const sx of x?[1,-1]:[1])for(const sy of y?[1,-1]:[1]){kill(sx*x,sy*y,r-.5);if(cx+sx*x<-r||cx+sx*x>w+r||cy+sy*y<-r||cy+sy*y>h+r)continue;fn(sx*x,sy*y,t)}
        }
      };
      const Q=((k1+2)*u)**2;
      put(Q/14,14,(x,y,t)=>gul(g,x,y,13,P2,t%4));
      put(Q/14,9,(x,y,t)=>gul(g,x,y,8.4,P2,(t+1)%4));
      put(Q/10,5.4,(x,y,t)=>gul(g,x,y,5,P2,t%4));
      put(Q/9,3.2,(x,y,t)=>gul(g,x,y,2.8,P2,t%4));
      put(Q/14,1.7,(x,y,t)=>gul(g,x,y,1.2,P2,3))
    };
    const ks=o.ks||[n,n*.66|0,n*.4|0,n*.2|0];
    for(let i=0;i<ks.length;i++){lay(ks[i],i);yield;ring(ks[i+1]??-1,ks[i]);yield}
    gul(g,0,0,min(26,u*1.7),P2,1);
    g.restore()
  },
  /* a lattice of small lozenges; its free edge is cut lozenge by lozenge */
  *lattice(g,w,h,p,o){
    const a=o.a||34,b=o.b||42,A=tone(p.a);
    for(let j=-1;j*b/2<h+b;j++){
      for(let i=-1;i*a<w+a;i++){
        const x=i*a+(j&1?a/2:0),y=j*b/2;
        if(o.keep&&!o.keep(x,y))continue;
        g.save();
        g.translate(x,y);
        const dm=s=>{
          g.beginPath();
          g.moveTo(0,-b/2*s);
          g.lineTo(a/2*s,0);
          g.lineTo(0,b/2*s);
          g.lineTo(-a/2*s,0);
          g.closePath()
        };
        const v=((i*2+(j&1))+j*3+400)%4;
        dm(1);
        ink(g,A.d,p.k,2);
        dm(.975);
        g.fillStyle=A.l;
        g.fill();
        const q=o.ring?o.ring(x,y):-1,dye=q<0?p.g:[p.g,p.b,p.g,p.t,p.c,p.t,p.g,p.d][q%8],F=tone(dye);
        dm(.93);
        ink(g,F.d,p.k,.6);
        dm(.87);
        g.fillStyle=dye;
        g.fill();
        g.save();
        dm(.86);
        g.clip();
        under(g,-a/2,-b/2,a,b,{t:F.h,u:F.o},i*7+j+40,.6);
        g.restore();
        dm(.8);
        stroke(g,[[.45,F.h]]);
        const dk=dye==p.b||dye==p.c||dye==p.d,l1=dk?p.g:p.s,l2=dk?p.a:p.t2;
        for(const s of[-1,1]){
          leaf(g,0,0,b*.35,PI/2*s,.2,p,l1);
          leaf(g,s*a*.1,0,a*.27,s>0?0:PI,.2,p,l1);
          for(const z of[-1,1]){leaf(g,0,0,a*.29,z>0?s*.75:PI-s*.75,.5*s*z,p,l2);rosette(g,s*a*.215,z*b*.215,2,5,p,0,1)}
        }
        rosette(g,0,0,a*.2,8,p,0,dk?0:[1,0,1,2][v]);
        for(const[X,Y]of[[0,-.37],[0,.37],[-.36,0],[.36,0]])dot(g,X*a,Y*b,.8,dk?A.l:p.b);
        g.restore()
      }
      yield
    }
    // a tiny flower ties every crossing
    for(let j=-1;j*b/2<h+b;j++)for(let i=-1;i*a<w+a;i++){
      const x=i*a+(j&1?a/2:0),y=j*b/2+b/2;
      if(o.keep&&!(o.keep(x,y-b/2)&&o.keep(x,y+b/2)))continue;
      rosette(g,x,y,3.6,6,p,0,1)
    }
  },
  /* one long border, running down */
  *border(g,w,h,p){
    g.save();
    g.transform(0,1,1,0,0,0);
    let y=0;
    const s=w/150;
    for(const[t,z,v,f]of[['g',7,1],['g',13,0,p.g],['g',7,2],['m',58],['g',7,2],['g',13,3,p.d],['g',7,1],['m2',38]]){
      const W=round(z*s);
      if(t=='g')guard(g,h,y,W,p,v,f);
      else yield*main(g,h,y,W,p,t=='m'?p.g:p.d,{off:t=='m'?40:70,v:t=='m'?1:0,step:t=='m'?1.15:1.3});
      y+=W;
      yield
    }
    g.restore()
  },
};

/* ------------------------------------------------ making a carpet */
/* design: one entry of a file in designs/. v: which of its variants. width, height: pixels.
   units: length of the longer side in units; fewer units bring you nearer to the same drawing.
   frame, L, W, heart, shift, fold: see compose.js, which knows the best values for every design.
   inset: the drawing brings its own border on four sides; it is laid inside the overcast edge, which would cover its rim.
   bare: no cord and no hem from here: the drawing has the true outline of its carpet, with its own selvages; what it leaves empty
   stays clear, and `edge` of the design draws the fringes there after the pile is made.
   knot: pixels to a knot; left out, it follows from the size, about 960 knots along the longer side at any size.
   fuzz: how many pixels a dye may run into its neighbour; left out, one at 3840, so that edges are equally fine from near and far.
   view: [x, y, w, h] in pixels: only this part of the sheet is drawn, and left without a pile; page/near.js gives it one.
   The finished canvas is the last value of the generator. */
export function* carpet(design, o = {}) {
  if (o.set) return yield* composed(design, o);
  const v = o.v || 0, width = o.width || 3840, height = o.height || 2560;
  const units = o.units || o.exact || 1100, k = max(width, height) / units, z = o.exact ? 1 : units / 1100, hem = o.inset && !o.bare ? HEM * z : 0;
  const c = o.view ? cnv(o.view[2], o.view[3]) : cnv(width, height), g = ctx(c), W = width / k, H = height / k, w = W - 2 * hem, h = H - 2 * hem, p = { ...design.dyes[v] };
  // the centre, and the measures a design is set out from: L the heart of the carpet, W half of its medallion; full says that the whole carpet is shown, not a piece
  const at = { cx: w / 2 + (o.shift || 0), cy: h / 2, L: o.L || 165, W: o.W || 350, R: 264, seed: 4 + v, v, e: 1, full: o.full };
  K = k;
  if (o.view) g.translate(-o.view[0], -o.view[1]);
  g.scale(k, k);
  g.fillStyle = p.g;
  if (!o.bare) g.fillRect(0, 0, W, H);
  for (const side of o.fold ? [0, 1] : [0]) {
    g.save();
    if (hem) {
      g.translate(hem, hem);
      g.beginPath();
      g.rect(0, 0, w, h);
      g.clip();
    }
    if (side) {
      g.beginPath();
      g.rect(w / 2, 0, w / 2, h);
      g.clip();
    }
    for (const _ of design.draw(g, w, h, p, { ...at, cx: at.cx - side * .001 })) { yield; K = k; }
    g.restore();
  }
  if (o.heart) {
    const r = o.heart;
    g.save();
    g.translate(W / 2, H / 2);
    yield* lotus(g, [{ n: 12, r, f: p.b, m: 1, in: r * .66 }, { n: 12, o: .5, r: r * .76, f: p.a, e: p.k }, { n: 8, r: r * .55, f: p.c, e: p.i || p.a }], p);
    rosette(g, 0, 0, r * .3, 12, p, 0, 1);
    g.restore();
  }
  if (!o.bare) yield* surround(g, W, H, p, o.frame || 0, z, o.as ?? v);
  const ends = function* () { if (!o.bare || !design.edge) return; K = k; g.save(); g.setTransform(k, 0, 0, k, o.view ? -o.view[0] : 0, o.view ? -o.view[1] : 0); yield* design.edge(g, W, H, p, at); g.restore(); };      // fringes, cords and ends, thread by thread, without the pile
  if (o.view) { yield* ends(); return c; }
  let shape;
  if (o.bare) {                                   // what the drawing leaves empty stays empty: the ground under the wool is only lent
    shape = cnv(width, height);
    ctx(shape).drawImage(c, 0, 0);
    g.globalCompositeOperation = 'destination-over';
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'source-over';
    yield;
  }
  yield* weave(c, { grain: o.grain, mesh: o.mesh, abrash: o.abrash, d: k / 2, seed: 11 + v * 7 + round(units), knot: o.knot || max(1, round(max(width, height) / 960)), fuzz: o.fuzz || max(1, round(max(width, height) / 3840)) });
  if (o.bare) {
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.globalCompositeOperation = 'destination-in';
    g.drawImage(shape, 0, 0);
    g.restore();
    yield* ends();
  }
  return c;
}
/* A design that is drawn as an endless length of carpet, made into a whole one: its field in the middle, its own border turned
   round all four sides and mitred at the corners. o.set says where in the drawing the two are found, in units; see compose.js. */
const HEM = 11;                                   // room for the overcast edge
function* composed(design, o) {
  const v = o.v || 0, W0 = o.width || 3840, H0 = o.height || 2560, up = H0 > W0, width = max(W0, H0), height = min(W0, H0), s = o.set;
  const f = s.frame && FRAMES[s.frame], z = s.z || 1, side = s.side != null, b = f ? f.wide : s.b, B = b * z;
  const run = side || f && !s.R ? s.h || 733 : 0, half = s.f || run / 2 - (f ? 0 : b), rh = run || 2 * half + (s.trim || 0) + (s.foot ?? (s.trim || 0));
  const h = 2 * (half + B + HEM), k = height / h, w = width / k, dx = s.dx || 0, tail = s.end ? s.end[1] * z : 0, X = w / 2 - B - HEM - tail, Y = half;
  const e = s.e || (s.R ? s.R - dx : X), q = X / e, c = o.view ? cnv(o.view[2], o.view[3]) : cnv(width, height), g = ctx(c), p = { ...design.dyes[v] };
  const at = { L: o.L || 165, W: o.W || 350, R: 264, seed: 4 + v, v, e: 1, whole: s.whole, out: s.out, wide: s.wide };
  K = k;
  if (o.view) g.translate(-o.view[0], -o.view[1]);
  g.scale(k, k);
  g.fillStyle = p.g;
  g.fillRect(0, 0, w, h);
  // the field
  const rw = max(2 * (e + abs(dx) + (s.b || 0) + 20), rh + 2), cy = rh / 2 + (run ? s.dy || 0 : ((s.trim || 0) - (s.foot ?? (s.trim || 0))) / 2);
  const half0 = floor(width / 2) / k;             // the two halves of a folded field meet on a whole pixel, or a pale seam shows
  for (const m of s.fold ? [1, -1] : [0]) {
    g.save();
    g.beginPath();
    g.rect(m > 0 ? half0 : w / 2 - X, h / 2 - Y, m > 0 ? X : m ? half0 - w / 2 + X : 2 * X, 2 * Y);
    g.clip();
    g.translate(w / 2, h / 2);
    g.scale(q * (m ? m * s.fold : 1), 1);
    g.translate(-rw / 2 - dx, -cy);
    for (const _ of design.draw(g, rw, rh, p, { ...at, cx: rw / 2, cy: rh / 2 })) { yield; K = k; }
    g.restore();
  }
  // the border: one long strip, its outer edge on top, laid along every side
  if (!f) {
    const kz = k * z, G = max(45, ...(s.turn || []).map(q => q.per * .8)) * z, n = s.per || (w - 2 * HEM - 2 * tail + 2 * G) / z, t = cnv(ceil((w - 2 * HEM - 2 * tail + 2 * G) * k), ceil(B * k)), tg = ctx(t), one = s.per ? cnv(round(n * kz), ceil(B * k)) : t, og = ctx(one);
    K = kz;
    og.save();
    og.scale(kz, kz);
    if (side) {
      const sh = s.h || 733, sw = max(n, sh + 2);
      og.translate(-(sw - n) / 2, -s.side);
      for (const _ of design.draw(og, sw, sh, p, { ...at, cx: sw / 2, cy: sh / 2 })) { yield; K = kz; }
    } else {
      const sw = max(n + 4, 2 * (s.R + s.b + 30));
      og.transform(0, -1, 1, 0, 0, sw / 2 + s.R + s.b);
      for (const _ of design.draw(og, sw, n, p, { ...at, cx: sw / 2, cy: n / 2 })) { yield; K = kz; }
    }
    og.restore();
    if (s.per) for (let x = t.width / 2 - one.width / 2 - ceil(t.width / 2 / one.width) * one.width; x < t.width; x += one.width) tg.drawImage(one, round(x), 0);
    K = k;
    const L = h - 2 * HEM, M = w - 2 * HEM - 2 * tail, a0 = turning(t, (G + B / 2) * k, k, 38 * z * k) / k - B / 2, d0 = turning(t, (a0 + L / 2) * k, k, L * .035 * k) / k;
    g.save();
    g.translate(HEM + tail, HEM);
    g.scale(1 / k, 1 / k);
    const P = x => x * k, wd = t.width, ht = t.height;
    for (const sx of [1, -1]) for (const sy of [1, -1]) {
      g.save();
      g.translate(sx > 0 ? 0 : P(M), sy > 0 ? 0 : P(L));
      g.scale(sx, sy);
      const lay = pts => { g.save(); g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(P(x), P(y)) : g.moveTo(P(x), P(y))); g.closePath(); g.clip(); };
      const strip = (a, n, x, l) => { if (sx > 0) g.drawImage(t, a, 0, n, ht, x, 0, l, ht); else { g.save(); g.translate(2 * x + l, 0); g.scale(-1, 1); g.drawImage(t, wd - a - n, 0, n, ht, x, 0, l, ht); g.restore(); } };
      lay([[0, 0], [M / 2 + .5 / k, 0], [M / 2 + .5 / k, B + 1 / k], ...s.turn ? [[B - 1, B + 1 / k], [0, 1]] : [[B, B + 1 / k], [B, B]]]);
      strip(P(a0), P(B), 0, P(B));
      strip(P(a0 + B), wd / 2 - P(a0 + B), P(B), P(M / 2 - B) + 1);
      g.restore();
      lay([[0, 0], [B, B], [B + 1 / k, B], [B + 1 / k, L / 2 + .5 / k], [0, L / 2 + .5 / k]]);
      g.transform(0, 1, 1, 0, 0, 0);
      strip(P(a0), P(B), 0, P(B));
      strip(P(a0 + B), P(d0 - a0 - B), P(B), P(L / 2 - B) + 1);
      g.restore();
      g.restore();
      yield;
    }
    for (const q of s.turn || []) { lead(g, t, kz, P(M), P(L), q); yield; }
    g.restore();
  }
  if (f) {
    g.save();
    g.translate(HEM, HEM);
    yield* surround(g, w - 2 * HEM, h - 2 * HEM, p, s.frame, z, o.as ?? v, 1);
    g.restore();
    K = k;
  }
  // a strip beyond the border at both ends, with the weaver's name: turned round for the other end, never mirrored
  if (tail) {
    const [from, wide] = s.end, eh = (h - 2 * HEM) / z, ew = 2 * (from + wide + 30);
    K = k * z;
    for (const turn of [0, 1]) {
      g.save();
      g.translate(w / 2, h / 2);
      if (turn) g.rotate(Math.PI);
      g.beginPath();
      g.rect(w / 2 - HEM - tail, -h / 2, tail + HEM, h);
      g.clip();
      g.translate(w / 2 - HEM - tail, 0);
      g.scale(z, z);
      g.translate(-ew / 2 - from, -eh / 2);
      for (const _ of design.draw(g, ew, eh, p, { ...at, cx: ew / 2, cy: eh / 2 })) { yield; K = k * z; }
      g.restore();
    }
    K = k;
  }
  yield* surround(g, w, h, p, 0, 1, v);
  if (o.view) return c;
  yield* weave(c, { grain: o.grain, mesh: o.mesh, abrash: o.abrash, d: k / 2, seed: 11 + v * 7 + round(w), knot: o.knot || max(1, round(width / 960)), fuzz: o.fuzz || max(1, round(width / 3840)) });
  if (!up) return c;
  const r = cnv(height, width), rg = ctx(r);      // a standing sheet: the same carpet, turned
  rg.transform(0, 1, -1, 0, height, 0);
  rg.drawImage(c, 0, 0);
  return r;
}
/* One stripe of a border cut from the strip t, led round the carpet so that every side ends with whole figures and every corner
   holds one. Measures are units of the strip; places are counted from the middle of the strip to the left.
     y      from which depth to which the stripe lies
     at     a figure that may stand in a corner          per  how far it is to the next that may
     c      the stripe is mitred, and the figure stands on the diagonal at this depth; without c each corner is a square of its own
     r      half the size of the figure: it is laid whole over the corner, from depth d (or c) to depth p (or c), cut round if there is d or round: 1; f: half of the ground wiped for it; bare: 1 leaves out what the mitre cuts off beyond it
     alt    { at, c, r … } a second figure, half of per away, for a corner that the first does not reach
     w      without c: how much of the strip the corner square holds, made smaller if the square is; r and d give a single round figure instead
     go     without c: where the sides begin and end, counted from the figures; left out, half of per
     row    1: the long sides run through from edge to edge, the short ones stand between them; more: how far the last figure reaches over the next one,
            tail: like wipe, counted from the end
     flex   parts of a length, counted from `at`, that hold nothing but lines along the stripe: they alone give way when a side is fitted
     wipe   [from, to, depth, depth] what is left of a cut figure at the end of a side, counted from `at`; trim: the same beside the figure in the corner square */
function lead(g, t, z, M, L, q) {
  const [y0, y1] = q.y.map(v => v * z), S = y1 - y0, per = q.per, H = q.alt ? per / 2 : per, X = u => t.width / 2 + u * z;
  const kind = i => q.alt && i % 2 ? { ...q, ...q.alt } : q, [m, n] = q.go || [per / 2, -per / 2];
  // the ground: the dye met most often along the stripe
  const met = new Map(), d = ctx(t).getImageData(floor(X(-q.at)), ceil(y0 + 1), ceil(per * z), floor(S - 2)).data;
  let ground = 0, top = 0;
  for (let i = 0; i < d.length; i += 28) {
    const c = d[i] << 16 | d[i + 1] << 8 | d[i + 2], e = (met.get(c) || 0) + 1;
    met.set(c, e);
    if (e > top) { top = e; ground = c; }
  }
  ground = '#' + ground.toString(16).padStart(6, '0');
  // the strip from a to b, laid from x0 to x1
  const lay = (a, b, x0, x1) => {
    const cut = [a, b], soft = [];
    if (q.flex) for (let i = floor((a + q.at) / per) - 1; i * per - q.at < b; i++) for (const e of q.flex) {
      const [u, v] = e.map(o => min(b, max(a, i * per - q.at + o)));
      if (v > u) { cut.push(u, v); soft.push([u, v]); }
    }
    cut.sort((u, v) => u - v);
    const free = soft.reduce((l, [u, v]) => l + v - u, 0), long = (x1 - x0) / z, over = long - (b - a);
    let x = x0;
    for (let i = 1; i < cut.length; i++) {
      const u = cut[i - 1], l = cut[i] - u;
      if (l < 1e-6) continue;
      const to = x + l * z * (!free ? long / (b - a) : soft.some(e => u >= e[0] && u < e[1]) ? 1 + over / free : 1);
      g.drawImage(t, X(u), y0, l * z, S, x, y0, to - x + (to < x1 - 1 ? .5 : 0), S);
      x = to;
    }
  };
  // from which figure to set out, so that the length lies about the middle of the strip
  const start = (len, at) => -at + round((at - len / 2) / per) * per;
  const side = (D, N, i, j) => {
    const a = start(N * H, kind(i).at), b = a + N * H;
    if (q.c != null) {
      const c = kind(i).c * z, e = kind(j).c * z;
      if (!q.bare) { lay(a - (c - y0) / z, a, y0, c); lay(b, b + (e - y0) / z, D - e, D - y0); }
      return lay(a, b, c, D - e);
    }
    lay(a + m, b + n, y1, D - y1);
    g.fillStyle = ground;
    const f = (D - 2 * y1) / (b + n - a - m);
    for (const [u, v, h, l] of q.wipe || []) for (const x of [y1 + (u - m) * f, D - y1 - (v - m) * f]) g.fillRect(x, h * z, (v - u) * f, (l - h) * z);
  };
  const across = fn => { for (const s of [0, 1]) { g.save(); if (s) { g.translate(0, L); g.scale(1, -1); } fn(s); g.restore(); } };
  const down = fn => { for (const s of [0, 1]) { g.save(); if (s) { g.translate(M, 0); g.scale(-1, 1); } fn(s); g.restore(); } };
  if (q.c == null || q.bare) {
    // ground under all of it, so that nothing of the plain mitre looks out between the parts
    g.fillStyle = ground;
    g.beginPath();
    g.rect(y0, y0, M - 2 * y0, L - 2 * y0);
    g.rect(y1, y1, M - 2 * y1, L - 2 * y1);
    g.fill('evenodd');
  }
  if (q.row) {
    const more = q.more || 0, run = (x0, x1) => {
      const n = max(1, round(((x1 - x0) / z - more) / per)) * per, a = start(n, q.at), f = (x1 - x0) / (n + more);
      lay(a, a + n + more, x0, x1);
      g.fillStyle = ground;
      for (const [o, l] of [[x0, q.wipe], [x1, q.tail]]) for (const [u, v, h, d] of l || []) g.fillRect(o + u * f, h * z, (v - u) * f, (d - h) * z);
    };
    across(() => run(y0, M - y0));
    return down(() => { g.transform(0, 1, 1, 0, 0, 0); run(y1, L - y1); });
  }
  const [nl, ns] = [M, L].map(D => max(1, round((q.c != null ? D / z - 2 * (q.alt ? (q.c + q.alt.c) / 2 : q.c) : (D - 2 * y1) / z + m - n) / H)));
  across(s => side(M, nl, s * ns, s * ns + nl));
  down(s => {
    if (q.c != null) {
      g.beginPath();
      [[y0, y0], [y1, y1], [y1, L - y1], [y0, L - y0]].forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y));
      g.closePath();
      g.clip();
    }
    g.transform(0, 1, 1, 0, 0, 0);
    side(L, ns, s * nl, s * nl + ns);
  });
  // the corners: a figure is never turned to the other hand, as it is not in the rows either
  across(s => {
    for (const e of [0, 1]) {
      const o = kind(s * ns + e * nl), a = X(-o.at), own = o.c == null, y = (o.p ?? o.c ?? (o.y[0] + o.y[1]) / 2) * z, x = e ? M - y : y;
      g.save();
      g.beginPath();
      g.rect(e ? M - y1 : y0, y0, S, S);
      g.clip();
      g.fillStyle = ground;
      if (o.f) g.fillRect(x - o.f * z, y - o.f * z, 2 * o.f * z, 2 * o.f * z);
      if (o.r) {
        const r = o.r * z, h = (o.d ?? o.c) * z;
        g.beginPath();
        g.arc(x, y, r, 0, TAU);
        if (o.d != null || o.round) g.clip();
        g.drawImage(t, a - r, h - r, 2 * r, 2 * r, x - r, y - r, 2 * r, 2 * r);
      } else if (own) {
        const w = (o.w || min(per, S / z)) * z, f = min(1, S / w);
        g.drawImage(t, a - w / 2, y0, w, S, x - w * f / 2, y - S * f / 2, w * f, S * f);
        for (const [u, v, h, l] of o.trim || []) for (const m of [u, -v]) g.fillRect(x + m * z * f, y + ((h - (o.y[0] + o.y[1]) / 2) * f) * z, (v - u) * z * f, (l - h) * z * f);
      }
      g.restore();
    }
  });
}
/* near which point, close to x, does a strip mirror itself best? There the two halves of a short side may meet */
function turning(t, x, k, far) {
  const z = 1.5 / k, w = ceil(t.width / 2 * z), h = max(8, ceil(t.height * z)), c = cnv(w, h), g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(t, 0, 0, w / z, t.height, 0, 0, w, h);
  const d = g.getImageData(0, 0, w, h).data, R = 36, m = x * z, top = h * .22 | 0;
  let best = 1e18, at = m;
  for (let c2 = ceil(2 * (m - far * z)); c2 <= 2 * (m + far * z); c2++) {
    let e = 0, n = 0;
    for (let i = 1; i <= R; i++) {
      const a = Math.floor(c2 / 2 - i + .5), q = c2 - a;
      if (a < 0 || q >= w) continue;
      for (let y = top; y < h - top; y += 2) { const A = (y * w + a) * 4, B = (y * w + q) * 4; e += abs(d[A] - d[B]) + abs(d[A + 1] - d[B + 1]) + abs(d[A + 2] - d[B + 2]); n++; }
    }
    e = e / max(1, n) * (1 + .35 * abs(c2 / 2 - m) / (far * z));
    if (e < best) { best = e; at = c2 / 2; }
  }
  return at / z;
}
/* the border of the finished carpet, a quarter drawn four times so that it meets itself, and its overcast edge.
   z enlarges it, so that a carpet seen from farther away keeps a border of the same weight.
   The stripes of a frame from its outer edge: where one begins, how wide it is, its kind (see guard; 'main' is the wide one) and the letter of its ground */
export const FRAMES = {
  city: { wide: 70, stripes: () => [[3, 11, 3, 'b'], [13, 38, 'main', 'd'], [51, 12, 0, 'b'], [63, 6, 2]] },
  village: { wide: 42, stripes: v => [[3, 9, 1], [12, 21, [4, 0, 4, 3][v % 4], 'd'], [33, 9, 1]] },
  flat: { wide: 31, stripes: v => [[3, 8, 2], [11, 14, v % 2 ? 4 : 1, 'd'], [25, 6, 2]] },
  slim: { wide: 26, stripes: v => [[3, 5, 2], [8, 13, v % 2 ? 0 : 3, 'd'], [21, 5, 2]] },
};
function* surround(g, w, h, p, kind, z, v, bare) {
  const f = FRAMES[kind], A = tone(p.a), k = K;
  g.save();
  g.scale(z, z);
  w /= z;
  h /= z;
  K = k * z;
  if (f) for (const sx of [1, -1]) for (const sy of [1, -1]) {
    g.save();
    g.translate(sx > 0 ? 0 : w, sy > 0 ? 0 : h);
    g.scale(sx, sy);
    g.beginPath();
    g.rect(0, 0, w / 2, h / 2);
    g.clip();
    const S = f.stripes(v);
    yield* frame(g, w / 2, h / 2, function* (g, L) {
      for (const [y, m, kind, gd] of S) {
        if (kind == 'main') { const o = y + m / 2, st = (L - o) / max(1, round((L - o) / m / 1.25)) / m; yield* main(g, L, y, m, p, p[gd], { off: o, step: st, v: 0, turn: 1 }); }
        else guard(g, L, y, m, p, kind, p[gd], 1);
        yield;
      }
    }, f.wide);
    for (const [y, m, kind, gd] of S) nook(g, y, m, p, kind, p[gd]);
    g.restore();
  }
  if (bare) { g.restore(); K = k; return; }
  g.lineJoin = 'miter';
  // two fine threads, then a cord of dark wool
  for (const [l, c] of f ? [[4.4, p.k], [3.2, tone(p.d).m], [.8, p.k]] : [[13, p.k], [11, A.d], [9.6, A.l], [8.2, p.k], [6.4, tone(p.d).m], [1.6, p.k]]) {
    g.strokeStyle = c;
    g.lineWidth = l * 2;
    g.strokeRect(0, 0, w, h);
  }
  g.restore();
  K = k;
  yield;
}
/* the same, all at once */
export const now = (design, o) => {
  const it = carpet(design, o);
  let r;
  while (!(r = it.next()).done);
  return r.value;
};
