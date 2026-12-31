/* designs of the school: weaves
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  K, P, PI, T, TAU, abs, ceil, cnv, ctx, floor, main, max, min, okl, pick, round, tone, trace, under,
} from '../loom.js';

const designs = {};
{
/* flat weaves, tiles and geometry turned to carpet: 14 designs in four variants each */
{
const dy=(k,f,g,d,a,b,c,s,t2,i)=>({k,f,g,t:T(g,.04),u:T(g,-.045),d,a,b,c,s,t2,i});
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
/* a motif on squared paper: whatever fn draws is set in steps of u, every step one clean dye out of pal */
const knit=(w,h,u,pal,fn,ux=u)=>{const nx=max(1,round(w/ux)),ny=max(1,round(h/u)),c=cnv(nx,ny),b=ctx(c);b.setTransform(1/ux,0,0,1/u,nx/2,ny/2);fn(b);
  const im=b.getImageData(0,0,nx,ny),d=im.data,P=[...new Set(pal)].map(rgb);
  for(let q=0;q<d.length;q+=4){if(d[q+3]<128){d[q+3]=0;continue}let e=1e9,m=P[0];for(const z of P){const v=(z[0]-d[q])**2+(z[1]-d[q+1])**2+(z[2]-d[q+2])**2;if(v<e){e=v;m=z}}d[q]=m[0];d[q+1]=m[1];d[q+2]=m[2];d[q+3]=255}
  b.setTransform(1,0,0,1,0,0);b.putImageData(im,0,0);const z=max(1,round(ux*K)),y=max(1,round(u*K)),C=cnv(nx*z,ny*y),B=ctx(C);B.imageSmoothingEnabled=false;B.drawImage(c,0,0,C.width,C.height);const W=nx*ux,H=ny*u;
  return{w:W,h:H,lay:(g,x,y,sx=1,sy=1,o=0)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.drawImage(C,-W/2-o,-H/2-o,W+2*o,H+2*o);g.restore()}}};
/* letters to squares. '.' is empty, every row may be half of the figure (mirrored on its last column) */
const chart=(g,rows,u,col,mir)=>{const R=mir?rows.map(r=>r+[...r].reverse().slice(1).join('')):rows,n=R[0].length,m=R.length;R.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='.'){g.fillStyle=col[c]||'#000';g.fillRect((i-n/2)*u,(j-m/2)*u,u+.02,u+.02)}}))};
const motifOf=(rows,u,col,mir)=>{const n=mir?rows[0].length*2-1:rows[0].length;return knit(n*u,rows.length*u,u,Object.values(col),g=>chart(g,rows,u,col,mir))};
const di=(g,a,b,f,x=0,y=0)=>{g.beginPath();g.moveTo(x,y-b);g.lineTo(x+a,y);g.lineTo(x,y+b);g.lineTo(x-a,y);g.closePath();if(f){g.fillStyle=f;g.fill()}};
const box=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x-w/2,y-h/2,w,h)};
/* a quarter, from the top to the right, mirrored to the whole */
const whole=q=>{const o=[...q],r=q.slice(0,-1).reverse();r.forEach(([x,y])=>o.push([x,-y]));q.slice(1).forEach(([x,y])=>o.push([-x,-y]));r.slice(0,-1).forEach(([x,y])=>o.push([-x,y]));return o};
/* slanting lines become stairs */
const stair=(q,s)=>{const o=[q[0]];for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[c,d]=q[i],n=abs(c-a)<1||abs(d-b)<1?1:max(1,round(min(abs(c-a),abs(d-b))/s));for(let j=1;j<=n;j++){const X=a+(c-a)*j/n,Y=b+(d-b)*j/n;if(n>1)o.push([X,b+(d-b)*(j-1)/n]);o.push([X,Y])}}return o};
const rim=(g,P,l)=>{g.lineJoin='miter';g.miterLimit=3;for(const[z,c]of l){trace(g,P);g.strokeStyle=c;g.lineWidth=z;g.stroke()}};
const inside=(g,P,f,fn)=>{g.save();trace(g,P);g.fillStyle=f;g.fill();g.clip();fn();g.restore()};
/* lay a cell over the whole piece; drop: every second column hangs half a step lower */
const all=(g,o,w,h,a,b,drop,fn)=>{const{cx,cy}=o,n=ceil(max(cx,w-cx)/a)+1,m=ceil(max(cy,h-cy)/b)+1;for(let i=-n;i<=n;i++)for(let j=-m;j<=m;j++){const x=cx+i*a,y=cy+(j+(drop&&i&1?.5:0))*b;if(x>-a&&x<w+a&&y>-b&&y<h+b)fn(x,y,i,j)}};
/* upright stripes from x on, going s; [width, ground, cell, step, off] */
const stripes=(g,x,s,cy,h,p,l)=>{for(const[z,f,c,b,off=0]of l){const X=s>0?x:x-z;g.fillStyle=f;g.fillRect(X-.2,0,z+.4,h);if(c){const n=ceil(h/b)+2;g.save();g.beginPath();g.rect(X,0,z,h);g.clip();for(let j=-n;j<=n;j++){const y=cy+(j+off)*b;if(y>-b&&y<h+b)c.lay(g,X+z/2,y,s,1)}g.restore()}g.fillStyle=p.k;g.fillRect(X-.35,0,.7,h);x+=s*z}g.fillStyle=p.k;g.fillRect(x-.35,0,.7,h);return x};
const far=(o,w)=>o.cx<w/2?1:-1;
/* half the field of a whole carpet, inside its frame of width b (compose.js); nothing where only a piece is shown */
const room=(o,w,h,b=31)=>o.e==1&&o.L>=140&&abs(o.cx-w/2)<1?[w/2-b*w/1100,h/2-b*w/1100]:null;
/* does a figure of half size a, b stand whole in that field? */
const fits=(F,o,x,y,a,b)=>!F||abs(x-o.cx)+a<=F[0]&&abs(y-o.cy)+b<=F[1];
/* bands of the widths l laid from half on, to both sides: how much they must be drawn out so that one ends at X */
const drawn=(l,half,X)=>{let s=half,b=half;for(let i=0;s<X*1.1;i++){s+=l[i%l.length][0];if(abs(s-X)<abs(b-X))b=s}return X/b};

/* ============================================================ 1 Senneh kilim: tiny herati in nested hexagons */
{
const hera=(q,f,u=1,A=34,B=38)=>knit(A,B,u,[q.k,q.a,q.b,q.c,q.s,q.t2,q.i],g=>{
  const lf=(x,y,r,m,c)=>{g.save();g.translate(x,y);g.scale(m,y>0?-1:1);g.rotate(r);g.beginPath();g.moveTo(-7,2.6);g.quadraticCurveTo(-2,-7.4,7,.8);g.quadraticCurveTo(.6,.4,-7,2.6);g.closePath();g.fillStyle=c;g.fill();g.restore()};
  g.lineWidth=1.25;di(g,10.5,12.5);g.strokeStyle=q.s;g.stroke();
  for(const m of[1,-1]){lf(m*11.2,-9.4,.85,m,q.b);lf(m*11.2,9.4,.85,m,q.c);box(g,m*10.5,0,3.4,3.4,q.a);box(g,m*10.5,0,1.2,1.2,q.b);box(g,0,m*12.5,3.4,3.4,q.a);box(g,0,m*12.5,1.2,1.2,q.k);box(g,m*5,m*4,1.4,1.4,q.t2);box(g,m*5,-m*4,1.4,1.4,q.t2)}
  di(g,6.8,7.6,q.k);di(g,5.8,6.6,q.b);box(g,0,0,7,1.6,q.a);box(g,0,0,1.6,7,q.a);box(g,0,0,1.6,1.6,q.k);
  for(const x of[-17,17])for(const y of[-19,19]){di(g,6.8,6.8,q.k,x,y);di(g,5.8,5.8,q.a,x,y);di(g,3.2,3.2,q.c,x,y);box(g,x,y,1,1,q.i);for(const s of[1,-1]){box(g,x+s*7.6,y,3,1.1,q.s);box(g,x,y+s*7.4,1.1,2.6,q.s);box(g,x+s*10,y,1.6,2.8,q.b)}}
});
const tinyBoteh=q=>knit(22,27,1,[q.k,q.a,q.b,q.c,q.s,q.i],g=>{g.save();g.rotate(.12);g.beginPath();g.moveTo(4.5,-9.8);g.bezierCurveTo(-1,-10.5,-6.2,-2,-5.8,3.5);g.bezierCurveTo(-5.4,10,5.4,10,5.8,3.5);g.bezierCurveTo(6,-.5,1.2,-3,2.2,-6.2);g.bezierCurveTo(2.6,-7.4,4,-7.4,4.5,-9.8);g.closePath();g.lineWidth=2.2;g.strokeStyle=q.k;g.stroke();g.fillStyle=q.a;g.fill();g.restore();di(g,3.4,3.8,q.b,0,3.4);box(g,0,3.4,1.4,1.4,q.i);box(g,0,-3,1.2,3,q.c);for(const[x,y]of[[-11,-12],[11,-12],[-11,12],[11,12]])di(g,2.6,2.6,q.s,x,y);box(g,8.6,3,1.2,1.2,q.s);box(g,-8.8,-2,1.2,1.2,q.b)});
const flowerBand=(q,z,b)=>knit(z,b,1,[q.k,q.a,q.b,q.c,q.s,q.i],g=>{const e=z*.36;di(g,e,e*1.15,q.k);di(g,e-1.2,e*1.15-1.4,q.a);di(g,e*.62,e*.7,q.b);di(g,e*.3,e*.34,q.i);for(const s of[1,-1]){g.strokeStyle=q.s;g.lineWidth=2.4;g.beginPath();g.moveTo(0,s*e*1.02);g.lineTo(s*z*.2,s*b*.36);g.lineTo(0,s*b*.5);g.stroke();di(g,3,3,q.c,-s*z*.24,s*b*.42);di(g,3,3,q.c,s*z*.3,s*b*.42);box(g,-s*z*.34,s*b*.24,1.6,3,q.s)}});
const comb=(q,z,b,m,n)=>knit(z,b,1,[m,n],g=>{g.fillStyle=n;g.fillRect(-z,-b,2*z,2*b);g.fillStyle=m;g.beginPath();g.moveTo(-z/2,-b/2);g.lineTo(z*.35,0);g.lineTo(-z/2,b/2);g.fill()});
const hexa=(A,B)=>whole(stair([[0,-B],[A*.1,-B],[A*.38,-B*.52],[A*.62,-B*.52],[A*.62,-B*.36],[A*.92,-B*.1],[A,-B*.1],[A,0]],3));
const loz=(A,B,s=4)=>whole(stair([[0,-B],[A,0]],s));
designs['senneh-kilim']={fa:'گلیم سنه',en:'Senneh kilim',from:'Sanandaj',tone:['red','saffron','blue','turquoise'],
 dyes:[
  dy('#1B1020','#5E1220','#B3202E','#1C2348','#E9C98F','#B8232F','#2F6C95','#6F8C6A','#C77A3C','#F5E8CE'),
  dy('#2B140C','#70350C','#DD9A24','#7A1D22','#F6E3B8','#A8232A','#1F5C77','#4E7340','#8A4A18','#FBF0D6'),
  dy('#0A1230','#142C66','#2A5CA6','#0F1C4A','#F0DDB4','#CE4634','#58B0BC','#8FB3CF','#E2A04A','#F8EFDC'),
  dy('#08242C','#08505A','#1FA39F','#0E3A58','#F7E6C0','#D24E44','#174F86','#0E5F62','#E8B04A','#FFF6E2')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,tall=h>w*1.2,s=far(o,w),R=o.W,X=[...Array(1)];
  const on=(gr,a,b,c,sx,t2)=>({...p,g:gr,a,b,c,s:sx,t2:t2||p.t2}),cover=(c,A,B)=>all(g,o,w,h,A,B,0,(x,y)=>c.lay(g,x,y));
  const iv=p.i,Q={night:on(p.d,p.a,T(p.b,.05),p.t2,T(p.c,.04)),light:on(iv,p.t2,p.b,p.c,T(p.s,-.06),p.d),main:on(p.g,p.i,v==1?p.b:v==3?p.d:p.d,v==0?p.a:p.c,T(p.g,v==1?-.2:v==0?.17:-.17),p.a)};
  const P=(pts)=>pts.map(([x,y])=>tall?[cx+y,cy+x]:[cx+x,cy+y]);
  if(v==0){g.fillStyle=p.d;g.fillRect(0,0,w,h);cover(hera(Q.night),34,38);yield;
   const A=P(hexa(R*.98,R*.72)),B=P(hexa(R*.7,R*.5));inside(g,A,iv,()=>cover(hera(Q.light),34,38));rim(g,A,[[7,p.k],[5.4,p.b],[2.2,p.a]]);yield;inside(g,B,p.g,()=>cover(hera(Q.main),34,38));rim(g,B,[[6,p.k],[4.6,p.c],[1.8,iv]]);yield}
  else if(v==1){g.fillStyle=p.g;g.fillRect(0,0,w,h);cover(hera(Q.main),34,38);yield;const c1=hera(Q.night),c2=hera(Q.light),c3=hera(on(p.c,p.i,p.a,T(p.g,.05),T(p.c,.17)));yield;
   // three linked lozenges on a pole, the field stepped back round them
   const L=R*.56,n=ceil(max(w,h)/L/1.9);for(let i=-n;i<=n;i++){const O=whole(stair([[0,-L*.86],[L*.14,-L*.86],[L*.95,-L*.06],[L*.95,0]],3)).map(([x,y])=>[x+i*L*1.9,y]);const q=P(O);if(!q.some(([x,y])=>x>0&&x<w))continue;const f=i&1?[iv,c2]:[p.d,c1];inside(g,q,f[0],()=>cover(f[1],34,38));rim(g,q,[[7,p.k],[5.2,i&1?p.b:p.a],[2,i&1?p.a:p.b]]);const I=P(loz(L*.5,L*.45,3).map(([x,y])=>[x+i*L*1.9,y]));inside(g,I,p.c,()=>cover(c3,34,38));rim(g,I,[[5,p.k],[3.4,p.a],[1.2,p.b]]);yield}}
  else if(v==2){const cs=[hera(Q.main),hera(Q.night),hera(Q.light),hera(on(p.b,p.i,p.d,p.a,T(p.b,.17))),hera(on(p.c,p.i,p.b,p.d,T(p.c,-.2)))],gr=[p.g,p.d,iv,p.b,p.c],sq=[1,0,3,1,2,0,4,1,2,3];yield;
   const st=R*.19;for(let i=ceil((w+h*1.2)/st);i>0;i--){const q=P(loz(i*st,i*st*.92,5));if(i*st>max(cx,w-cx)+max(cy,h-cy)*1.1+st*1.3)continue;const n=sq[i%sq.length];inside(g,q,gr[n],()=>cover(cs[n],34,38));rim(g,q,[[5,p.k],[3.4,n==2?p.b:p.i],[1.2,p.k]]);if(i%3==0)yield}}
  else{g.fillStyle=p.g;g.fillRect(0,0,w,h);const b1=tinyBoteh({...p,a:p.i,s:T(p.g,-.16)}),b2=tinyBoteh({...p,a:p.t2,b:p.i,s:T(p.d,.2),c:p.b}),b3=tinyBoteh({...p,a:p.b,c:p.t2,s:p.g});yield;
   all(g,o,w,h,22,27,1,(x,y,i)=>b1.lay(g,x,y,i&1?-1:1,1));yield;const A=P(whole(stair([[0,-R*.58],[R*.3,-R*.58],[R*.3,-R*.46],[R*.5,-R*.46],[R*.8,-R*.12],[R*.8,0]],3.4)));
   inside(g,A,p.d,()=>all(g,o,w,h,22,27,1,(x,y,i)=>b2.lay(g,x,y,i&1?-1:1,1)));rim(g,A,[[8,p.k],[6.4,p.b],[3,p.i],[1,p.k]]);yield;const B=P(loz(R*.6,R*.4,4));inside(g,B,p.i,()=>all(g,o,w,h,22,27,1,(x,y,i)=>b3.lay(g,x,y,i&1?-1:1,1)));rim(g,B,[[6,p.k],[4.4,p.t2],[1.6,p.b]]);yield;
   if(!tall){const x0=cx+s*R*.98;stripes(g,x0,s,cy,h,p,[[4,p.i],[10,p.b,comb(p,10,9,p.i,p.b),9],[34,p.d,flowerBand({...p,b:p.b,s:p.g,c:p.t2},34,42),42],[10,p.b,comb(p,10,9,p.i,p.b),9],[4,p.i],[16,p.t2,flowerBand({...p,s:p.d,a:p.i},16,22),22]]);const x1=x0+s*78;g.save();g.beginPath();g.rect(s>0?x1:0,0,s>0?w:x1,h);g.clip();g.fillStyle=p.b;g.fillRect(0,0,w,h);const b4=tinyBoteh({...p,a:p.i,b:p.d,c:p.g,s:p.t2});all(g,o,w,h,22,27,1,(x,y,i)=>b4.lay(g,x,y,i&1?-1:1,1));g.restore()}yield}}};
}

/* ============================================================ 2 Qashqai kilim: brilliant stepped lozenges */
{
const pots=p=>[p.b,p.c,p.a,p.t2,p.d,p.s,p.i,p.g];

/* one lozenge: rings of dye, toothed, a hooked star in the heart */
const lozenge=(A,B,u,p,n)=>{const C=pots(p),c=i=>i==0&&n%2==0?p.g:C[(n*3+i*(n%2?1:3))%7],pal=[...C,p.k];return knit(A,B,u,pal,g=>{const a=A/2,b=B/2,r=(t,f)=>di(g,a*t,b*t,f);
  g.beginPath();g.rect(-a,-b,A,B);r(1.03,p.k);r(.97,c(0));
  // teeth between the first two rings
  r(.84,p.k);r(.8,p.i);for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);for(let i=0;i<5;i++){const t=(i+.5)/5;di(g,a*.075,b*.085,p.k,a*.8*t,-b*.8*(1-t))}g.restore()}
  r(.66,p.k);r(.62,c(1));r(.47,p.k);r(.43,c(2));
  g.fillStyle=p.k;for(const s of[1,-1]){box(g,s*a*.2,0,a*.05,b*.24,p.k);box(g,0,s*b*.2,a*.24,b*.05,p.k)}
  r(.25,p.k);r(.2,p.i);box(g,0,0,a*.2,b*.05,c(4));box(g,0,0,a*.05,b*.2,c(4));
  // four small signs in the wide first ring
  for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);for(const t of[.2,.5,.8])di(g,a*.035,b*.035,p.i,a*.905*t,-b*.905*(1-t));g.restore()}})};
const comb2=(z,b,p,x,y)=>knit(z,b,1.6,[x,y,p.k,p.i],g=>{g.fillStyle=y;g.fillRect(-z,-b,2*z,2*b);g.fillStyle=x;g.beginPath();g.moveTo(-z/2,-b/2);g.lineTo(z/2,0);g.lineTo(-z/2,b/2);g.fill()});
designs['qashqai-kilim']={fa:'گلیم قشقایی',en:'Qashqai kilim',from:'Fars',tone:['coral','green','purple','saffron'],
 dyes:[
  dy('#24100F','#7A2018','#D9502E','#1B3766','#F0B233','#C22A35','#1E8C93','#4F8A4C','#1F3F7A','#FBEBCB'),
  dy('#0C1D16','#0E4632','#1F7F55','#17324C','#F2C04A','#D6402F','#2C78A8','#8DB255','#E98A3A','#FAF0D4'),
  dy('#190C26','#46195A','#7D3A94','#2A1750','#F0A73C','#CE2F62','#3AA3A6','#C08AD0','#E46A3C','#F9EAD2'),
  dy('#2A150A','#743A08','#E8A41F','#7D1E27','#F6DC8E','#C93327','#1A7E8C','#2D5B3A','#2C4C8C','#FFF4DA')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,s=far(o,w),C=pots(p);g.fillStyle=p.k;g.fillRect(0,0,w,h);
  if(v==0){const A=105.6,B=115.2,c=[];for(let n=0;n<7;n++){c.push(lozenge(A,B,2.4,p,n));if(n%2)yield}yield;all(g,o,w,h,A/2,B,1,(x,y,i,j)=>c[(abs(i)*2+abs(i&1?j+.5:j)*2*3)%7|0].lay(g,x,y,1,1,.3));yield}
  else if(v==1){ // columns of six-sided fields between toothed stripes
   const F=room(o,w,h),Z=84,B=F?96:99,hx=n=>{const f=C[[0,2,1,4,3][n]],e=C[[6,4,6,2,6][n]],q=C[[1,0,3,0,1][n]];return knit(Z,B,2.4,[...C,p.k],g=>{const P=(t)=>[[0,-B/2*t],[Z/2*t*.94,-B*.27*t],[Z/2*t*.94,B*.27*t],[0,B/2*t],[-Z/2*t*.94,B*.27*t],[-Z/2*t*.94,-B*.27*t]],r=(t,c)=>{trace(g,P(t));g.fillStyle=c;g.fill()};g.fillStyle=p.g;g.fillRect(-Z,-B,2*Z,2*B);for(const x of[-1,1])for(const y of[-1,1]){di(g,Z*.2,B*.2,p.k,x*Z/2,y*B/2);di(g,Z*.15,B*.15,p.a,x*Z/2,y*B/2);di(g,Z*.07,B*.07,p.b,x*Z/2,y*B/2)}
      r(.98,p.k);r(.92,e);r(.82,p.k);r(.77,f);di(g,Z*.29,B*.3,p.k);di(g,Z*.255,B*.265,q);di(g,Z*.17,B*.18,p.i);di(g,Z*.1,B*.11,p.k);di(g,Z*.05,B*.06,p.a);
      for(const x of[-1,1])for(const y of[-1,1]){box(g,x*Z*.25,y*B*.25,7.2,2.4,p.i);box(g,x*Z*.25,y*B*.25,2.4,7.2,p.i)}})};
   const H=[];for(let n=0;n<5;n++){H.push(hx(n));yield}const t1=comb2(14.4,14.4,p,p.i,p.b),t2=comb2(14.4,14.4,p,p.a,p.d),zz=motifOf(['a..','ba.','cba','ba.','a..'],3.2,{a:p.i,b:p.k,c:p.a},0),W=Z+14.4*2+16;yield;
   const n=ceil(w/W)+1;for(let i=-n;i<=n;i++){const x=cx+i*W+(F?W/2:0),I=F&&i<0?-i-1:abs(i);if(x<-W||x>w+W)continue;for(let j=-ceil(h/B)-1;j<=ceil(h/B)+1;j++)H[(I*2+abs(j))%5].lay(g,x,cy+j*B,1,1,.3);stripes(g,x+Z/2,1,cy,h,p,[[14.4,p.b,t1,14.4],[16,p.c,zz,16],[14.4,p.d,t2,14.4]])}yield}
  else if(v==2){ // one great hooked lozenge about the centre, ring in ring
   g.fillStyle=p.g;g.fillRect(0,0,w,h);const u=3,sm=['..k..','.kik.','kibik','.kik.','..k..'],S=[p.a,p.b,p.c,p.t2].map(c=>motifOf(sm,u,{k:p.k,i:c,b:p.i})),bird=motifOf(['..kk......','..ki......','...kk..k..','...kaakkk.','...kaaaak.','....kkkk..','....k.k...'],2.4,{k:p.k,i:p.i,a:p.i});
   const rg=[[1.34,p.d,p.a],[1.1,p.b,p.i],[.92,p.c,p.i],[.74,p.a,p.d],[.6,p.d,p.i],[.46,p.t2,p.i],[.32,p.g,p.a],[.18,p.b,p.i]];const tn=[p.i,p.d].map(c=>motifOf(['.k.','kik','.k.'],2.2,{k:T(p.g,-.13),i:c}));const F=room(o,w,h),kb=F?(F[1]-23)/(o.W*rg[0][0]):.84;all(g,o,w,h,24,28,1,(x,y,i,j)=>{if(fits(F,o,x,y,11,9))(i%4==0&&!(j&1)?bird:S[pick(i,j,4)]).lay(g,x,y,x<cx?-1:1,1);if(fits(F,o,x,y+14,4,4))tn[i&1].lay(g,x,y+14)});yield;
   for(const[t,f,e]of rg){const A=o.W*t*.98,B=o.W*t*kb,P=whole(stair([[0,-B],[A,0]],9)).map(([x,y])=>[x+cx,y+cy]);
     // latch hooks stand out from each edge
     g.strokeStyle=p.k;for(const[z,c]of[[5.4,p.k],[3,e]]){g.strokeStyle=c;g.lineWidth=z;g.lineJoin='miter';g.lineCap='butt';g.beginPath();const n=round(B/18);for(let q=0;q<4;q++)for(let i=0;i<n;i++){const T0=(i+.5)/n,X=A*T0,Y=-B*(1-T0),sx=q&1?-1:1,sy=q&2?-1:1,m=(a,b)=>[cx+sx*(X+a),cy+sy*(Y+b)];g.moveTo(...m(-2,2));g.lineTo(...m(9,-9));g.lineTo(...m(16,-3));g.lineTo(...m(11.5,2))}g.stroke()}
     trace(g,P);g.fillStyle=f;g.fill();rim(g,P,[[5,p.k],[3,e]]);
     const kk=motifOf(['.k.','kik','.k.'],2.2,{k:p.k,i:e}),r2=t-.045,n2=round(B/11);for(let q=0;q<4;q++)for(let i=0;i<=n2;i++){if((i==0&&q&1)||(i==n2&&q&2))continue;const X=o.W*r2*.98*i/n2,Y=-o.W*r2*kb*(1-i/n2);kk.lay(g,cx+(q&1?-X:X),cy+(q&2?-Y:Y))}
     const n=max(2,round(B/14)),k=S[(rg.findIndex(r=>r[0]==t)+1)%4],R=(t-.0)-.09;for(let q=0;q<4;q++)for(let i=0;i<=n;i++){if((i==0&&q&1)||(i==n&&q&2))continue;const X=o.W*R*.98*i/n,Y=-o.W*R*kb*(1-i/n);k.lay(g,cx+(q&1?-X:X),cy+(q&2?-Y:Y),.82,.82)}yield}}
  else{ // interlocking flames in upright ranks, each rank answering the last
   const Z=62,B=72,f=(c1,c2,c3,c4)=>knit(Z,B,3,[...C,p.k],g=>{g.fillStyle=c1;g.fillRect(-Z,-B,2*Z,2*B);const z=(t,c)=>{g.beginPath();for(const y of[-B,0,B]){g.moveTo(-Z/2,y-B/2*t);g.lineTo(-Z/2+Z*t,y);g.lineTo(-Z/2,y+B/2*t);g.closePath()}g.fillStyle=c;g.fill()};z(1,p.k);z(.93,c2);z(.7,p.k);z(.64,p.i);z(.54,c3);z(.36,p.k);z(.3,c4);z(.14,p.i);
     g.save();g.translate(0,B/2);g.scale(-1,1);for(const y of[-B,0])for(const[t,c]of[[.6,p.k],[.52,c3],[.32,p.k],[.25,p.i]]){g.beginPath();g.moveTo(-Z/2,y-B/2*t);g.lineTo(-Z/2+Z*t,y);g.lineTo(-Z/2,y+B/2*t);g.closePath();g.fillStyle=c;g.fill()}g.restore()});
   const c=[f(p.g,p.b,p.d,p.c),f(p.i,p.c,p.b,p.a),f(p.d,p.g,p.c,p.b),f(p.c,p.t2,p.g,p.b)];yield;const e=motifOf(['.a.','aba','.a.'],3,{a:p.i,b:p.b}),n=ceil(max(cx,w-cx)/(Z+14))+1;
   for(const d of[1,-1])for(let i=0;i<n;i++){const x=cx+d*(7+i*(Z+14)+Z/2);if(x<-Z||x>w+Z)continue;for(let j=-ceil(h/B)-1;j<=ceil(h/B)+1;j++)c[i%4].lay(g,x,cy+(j+(i&1)/2)*B,d,1,.3);stripes(g,x+d*Z/2,d,cy,h,p,[[2.5,p.b],[9,p.d,e,12],[2.5,p.b]])}stripes(g,cx-7,1,cy,h,p,[[2.5,p.b],[9,p.d,e,12],[2.5,p.b]]);yield}}};
}

/* ============================================================ 3 Varamin kilim: eye-dazzlers built of small lozenges */
{
designs['varamin-kilim']={fa:'گلیم ورامین',en:'Varamin kilim',from:'Varamin',tone:['red','turquoise','pink','brown'],
 dyes:[
  dy('#170C14','#6B1420','#B5242C','#182A52','#EDB24A','#D8552F','#2C7C8E','#4C7A55','#7C1C46','#F6E6C6'),
  dy('#06222A','#0A4A56','#1C9A9C','#123A5E','#F3C65C','#DE5A3C','#7CCBBE','#1F6C6E','#A62C48','#FBF2DA'),
  dy('#240C1E','#6E1846','#D2467E','#4B1440','#F6C27A','#E9703E','#6E4AA0','#F19AB4','#1F7E86','#FDEEDC'),
  dy('#180D08','#4A2412','#8A4A22','#2A1610','#E3B06A','#B0401F','#3E7480','#C98142','#6B6A32','#F3E3C4')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,seq=[[p.b,p.a,p.i,p.c,p.d,p.g,p.b,p.a,p.d,p.i,p.t2,p.g],[p.g,p.i,p.d,p.b,p.a,p.g,p.c,p.d,p.i,p.t2,p.a,p.d],[p.g,p.s,p.i,p.a,p.b,p.d,p.c,p.g,p.i,p.t2,p.d,p.b],[p.g,p.s,p.a,p.i,p.d,p.b,p.c,p.d,p.a,p.b,p.g,p.t2]][v],N=seq.length;g.fillStyle=p.k;g.fillRect(0,0,w,h);
  const a=v==3?11.2:v==2?8:9.6,b=v==3?12.6:v==2?12:11.2,u=v==3?1.4:v==2?1.33:1.6,st=seq.map((f,i)=>{const l=okl(f)[0]>.6,e=seq[(i+5)%N];return knit(a*2,b*2,u,[p.k,...seq,T(f,.09),T(f,-.09)],g=>{di(g,a+.2,b+.2,p.k);di(g,a-u*.75,b-u*.75,f);di(g,a*.56,b*.56,T(f,l?-.09:.09));di(g,a*.36,b*.36,okl(e)[0]>.6==l?(l?p.k:p.i):e);box(g,0,0,u,u,f)})});yield;
  const C={cx,cy},ring=v==0?(i,j)=>(i+j)/2:v==1?(i,j)=>{const P=18,Q=14,m=(n,q)=>{n=((n%(2*q))+2*q)%(2*q);return min(n,2*q-n)};const x=m(i,P),y=m(j,Q),d=min((x+y)/2,(P-x+Q-y)/2);return d}:v==2?(i,j)=>{const P=12;const m=abs(((j%P)+P)%P-P/2);return(i+m)/2+3}:(i,j)=>{const P=14,m=((j%(2*P))+2*P)%(2*P);const z=min(m,2*P-m);return max((i+z)/2,0)};
  const X=ceil(w/a)+2,Y=ceil(h/b)+2;let n=0;for(let j=-Y;j<=Y;j++){const y=cy+j*b;if(y<-b||y>h+b)continue;for(let i=-X;i<=X;i++){if((i+j)&1)continue;const x=cx+i*a;if(x<-a||x>w+a)continue;const r=floor(ring(abs(i),abs(j))+.01);st[r%N].lay(g,x,y,1,1,.2)}if(++n%6==0)yield}
  // here and there a small star of the weaver
  if(v==1||v==3){const s=motifOf(['..k..','.kik.','kibik','.kik.','..k..'],2.6,{k:p.k,i:p.i,b:p.b}),A=v==1?18*a:0;if(v==1)for(let j=-3;j<=3;j++)for(let i=-6;i<=6;i++)if(!((i+j)&1))s.lay(g,cx+i*A,cy+j*14*b);}
  yield}};
}

/* ============================================================ 4 Shahsavan soumak: stars and mythical animals */
{
const Z={ // beasts on squared paper
 deer:['k.k...........','.kk.k.........','..kkk.........','.kkkk.........','kk.kk.........','....kk.......k','....kkkkkkkkkk','....kaakaakkk.','....kkkkkkkkk.','.....k.k..k.k.','.....k.k..k.k.','....kk.kk.kkkk'],
 cock:['..k.k.k......','...kkk.......','..kkkk.......','.kk.kk....k.k','....kk...kkkk','....kkk.kkak.','....kkkkkaak.','....kaaakkk..','.....kkkkk...','......k.k....','.....kk.kk...'],
 lion:['.kk...........k.','kkkk.........kkk','kakkk........k..','kkkkkkkkkkkkkk..','..kkkaakkaakkk..','..kkkkkkkkkkkk..','...kk.......kk..','...kk.......kk..','..kk.......kk...'],
 drag:['.k.k............','.kkkk.....k..kkk','kkakkk...kkk.k.k','kkkkkk..kakak..k','...kkk.kakakk.kk','...kkkkkkkkkkkk.','....kaakaakkkk..','....kkkkkkkkk...','....kk.....kk...','...kkk....kkk...']};
/* hl: a rim in the colour of the ground keeps the beast clear of the small signs */
const beast=(n,u,c,e,hl)=>{const R=Z[n],W=R[0].length+2,H=R.length+2;return knit(W*u,H*u,u,hl?[c,e,hl]:[c,e],g=>{if(hl)for(const x of[-1,0,1])for(const y of[-1,0,1]){g.save();g.translate(x*u,y*u);chart(g,R,u,{k:hl,a:hl});g.restore()}chart(g,R,u,{k:c,a:e})})};
const seed=(a,b,c)=>knit(20,20,1.67,[a,b,c],g=>{for(const[x,y,f]of[[-5,-5,a],[5,5,b]]){box(g,x,y,5,1.67,f);box(g,x,y,1.67,5,f)}box(g,5,-5,1.7,1.7,c);box(g,-5,5,1.7,1.7,c)});
const star=(S,u,p,f,q,e)=>knit(S,S,u,[p.k,p.i,f,q,e,p.a,p.b,p.c],g=>{const r=S/2,sq=(t,c)=>{g.fillStyle=c;g.beginPath();g.rect(-r*t*.707,-r*t*.707,r*t*1.414,r*t*1.414);g.fill();di(g,r*t,r*t,c)};
  sq(.99,p.k);sq(.92,p.i);sq(.84,p.k);sq(.78,f);for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.fillStyle=i&1?p.a:q;g.beginPath();g.moveTo(0,0);g.lineTo(r*.64,0);g.lineTo(r*.34,r*.15);g.closePath();g.fill();g.fillStyle=i&1?q:p.i;g.beginPath();g.moveTo(0,0);g.lineTo(r*.64,0);g.lineTo(r*.34,-r*.15);g.closePath();g.fill();g.restore()}
  sq(.26,p.k);sq(.2,e);box(g,0,0,u*1.1,u*1.1,p.i)});
const ess=['aaaaa..','a...a..','a.a.a..','a.aaa..','a......','aaaaaaa','......a','..aaa.a','..a.a.a','..a...a','..aaaaa'];
designs['shahsavan-soumak']={fa:'سوماک شاهسون',en:'Shahsavan soumak',from:'Moghan',tone:['navy','red','ivory','teal'],
 dyes:[
  dy('#0B0E1E','#172850','#22407A','#101C3E','#E7B45A','#BE3A2C','#4D9AA8','#6C8E5C','#D9804A','#F4E6C8'),
  dy('#1C0B0D','#6D1719','#B2342A','#23315A','#EBB95C','#D9762F','#2D7F86','#5F7F4B','#1E4C78','#F8EBCF'),
  dy('#1E1411','#5A2417','#EFDDB8','#1F3E66','#D99A35','#B7332B','#2B7D8B','#5B7A45','#8A3A5A','#FFF6E0'),
  dy('#07201F','#0B4646','#17706C','#0C3145','#EFC05A','#CE4A33','#9CCFB8','#3FA08E','#E98E54','#F7EDD2')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,s=far(o,w),lt=v==2,ln=lt?p.k:p.i;g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,3,.35);
  const F=room(o,w,h); // whole beasts and stars only, where the carpet ends
  const S=(c,u=1.8)=>motifOf(ess,u,{a:c}),flo=c=>motifOf(['.a.','aba','.a.'],1.8,{a:c,b:p.b}),mt=[p.a,p.b,p.c,p.t2];
  if(v==0||v==2){ // rows of stars in octagons, beasts in what is left
   const A=v?92:112,Ax=F&&!v?F[0]/4.5:A,Ay=F&&!v?F[1]/3:A,oo=F&&!v?{...o,cy:cy+Ay/2}:o,sz=v?62:86,sd=lt?seed(p.a,p.c,p.b):seed(T(p.g,.15),p.a,p.c);all(g,o,w,h,20,20,0,(x,y)=>sd.lay(g,x,y));const st=[[p.b,p.d,p.c],[p.c,p.b,p.a],[p.d,p.a,p.b],[p.t2,p.d,p.i]].map(([f,q,e])=>star(sz,1.7,p,f,q,e));yield;
   const an=['deer','cock','lion','drag'].map((n,i)=>beast(n,v?2.2:2.6,lt?[p.d,p.b,p.c,p.t2][i]:[p.i,p.a,p.c,p.i][i],lt?p.a:p.b,p.g)),e1=S(lt?p.c:p.c,1.5);yield;
   all(g,oo,w,h,Ax,Ay,0,(x,y,i,j)=>{if(F&&oo!=o&&j<0)j=-j-1;const O=v?[]:[[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4],[-1,-.4],[-.4,-1]].map(([a,b])=>[x+a*A*.46,y+b*A*.46]);if(!v){trace(g,O);g.fillStyle=[p.d,T(p.b,-.1),p.d,T(p.c,-.22)][(abs(i)+abs(j)*2)%4];g.fill();rim(g,O,[[4.6,p.k],[3.2,p.a],[1.2,p.k]])}
     st[(abs(i)*1+abs(j)*2)%4].lay(g,x,y,v?1:.94,v?1:.94);const d=x<cx?-1:1;
     if(v){for(const[q,X,Y]of[[(abs(i)+abs(j))%4,.5,0],[(abs(i)+abs(j)+2)%4,0,.5]])if(fits(F,o,x+X*A,y+Y*A,18,14))an[q].lay(g,x+X*A,y+Y*A,d,1);if(fits(F,o,x+A/2,y+A/2,7,10))e1.lay(g,x+A/2,y+A/2)}
     else if(fits(F,o,x+Ax/2,y+Ay/2,18,14))an[(abs(i)+abs(j)*3)%4].lay(g,x+Ax/2,y+Ay/2,d,1)});yield}
  else if(v==1){ // a great hooked medallion with dragons in its arms
   const u=11,R=o.W,M=(t,c1,c2,c3)=>{const P=whole(stair([[0,-R*.8*t],[R*.22*t,-R*.8*t],[R*.82*t,-R*.22*t],[R*.82*t,0]],8)).map(([x,y])=>[x+cx,y+cy]);trace(g,P);g.fillStyle=c1;g.fill();rim(g,P,[[9,p.k],[7,c2],[3.6,p.k],[2,c3]]);return P};
   const an=[['deer',p.i],['cock',p.a],['lion',p.c],['drag',p.i]].map(([n,c])=>beast(n,2.5,c,p.b,p.g)),dn=beast('drag',2.5,p.i,p.b,p.d),sa=seed(T(p.g,.13),p.a,p.d),sb=seed(T(p.d,.18),p.a,p.b),sc=seed(p.c,p.a,p.b),se=seed(p.i,p.k,p.d),st=star(50,1.7,p,p.d,p.a,p.b),s2=star(37.5,1.5,p,p.c,p.d,p.b);yield;
   const sow=(P,c)=>{g.save();trace(g,P);g.clip();all(g,o,w,h,20,20,0,(x,y)=>c.lay(g,x,y));g.restore()};
   all(g,o,w,h,20,20,0,(x,y)=>sa.lay(g,x,y));all(g,o,w,h,48,46,1,(x,y,i,j)=>{const k=pick(i,j,5);if(!fits(F,o,x,y,k<4?21:19,k<4?16:19))return;k<4?an[k].lay(g,x,y,x<cx?-1:1,1):s2.lay(g,x,y)});yield;
   sow(M(1.12,p.d,p.a,p.b),sb);const ringed=(t,fn,n)=>{const X=R*.82*t,Y=R*.8*t,q=[[R*.22*t,-Y],[X,-R*.22*t]];for(let e=0;e<4;e++)for(let i=0;i<=n;i++){const a=i/n,x=q[0][0]+(q[1][0]-q[0][0])*a,y=q[0][1]+(q[1][1]-q[0][1])*a;fn(cx+(e&1?-x:x),cy+(e&2?-y:y),i,e&1?-1:1)}for(const e of[-1,1]){fn(cx+e*X,cy,0,e);fn(cx,cy+e*Y,0,1)}};
   ringed(1.0,(x,y,i,d)=>(i&1?dn:s2).lay(g,x,y,d,1),5);yield;sow(M(.88,p.i,p.b,p.c),sc);const da=[beast('lion',2.4,p.d,p.a,p.i),beast('cock',2.4,p.b,p.a,p.i)];ringed(.765,(x,y,i,d)=>da[i&1].lay(g,x,y,d,1),5);yield;sow(M(.64,p.b,p.k,p.i),se);ringed(.5,(x,y,i,d)=>s2.lay(g,x,y),3);sow(M(.36,p.d,p.a,p.c),sb);for(const e of[1,-1]){dn.lay(g,cx+e*R*.2,cy,e,1);dn.lay(g,cx,cy+e*R*.185,e,1)}st.lay(g,cx,cy);yield}
  else{ // the panel of a bedding bag: upright bands, each with its own creatures
   const an=(n,c,e)=>beast(n,2.2,c,e),st=star(48,1.7,p,p.b,p.a,p.d),s3=star(48,1.7,p,p.d,p.t2,p.b),zz=motifOf(['a..b','.ab.','.ba.','b..a'],2.4,{a:p.a,b:p.i}),es=S(p.i,2),e2=S(p.a,1.7),two=(a,b)=>({lay:(g,x,y,sx)=>{a.lay(g,x,y-15,sx,1);b.lay(g,x,y+15,-sx,1)}}),even=l=>F?l.map(q=>{if(!q[2])return q;const n=max(1,floor(2*F[1]/q[3]+.05));return[q[0],q[1],q[2],2*F[1]/n,n&1?0:.5]}):l;yield;
   const L=even([[11,p.b,zz,9.6],[40,p.i,two(an('deer',p.d,p.b),an('deer',p.b,p.a)),60],[11,p.b,zz,9.6],[30,p.d,es,27],[4,p.a],[58,p.g,st,58],[4,p.a],[30,p.d,e2,25],[11,p.b,zz,9.6],[40,p.c,two(an('cock',p.d,p.a),an('cock',p.b,p.i)),60],[11,p.b,zz,9.6],[36,p.t2,two(an('lion',p.d,p.i),an('drag',p.k,p.i)),58],[4,p.i],[58,p.d,s3,58],[4,p.i]]);
   for(const d of[1,-1]){let x=cx+d*29,k=5;stripes(g,cx-29,1,cy,h,p,even([[58,p.g,st,58]]));while(d>0?x<w:x>0){x=stripes(g,x,d,cy,h,p,[L[++k%L.length]]);if(k%5==0)yield}}yield}}};
}

/* ============================================================ 5 Jajim: fine warp stripes with small signs */
{
const SG={ess:['.aaaa.','.a....','.a.bb.','.aaaa.','.bb.a.','....a.','.aaaa.','......'],ex:['a.....a','.a...a.','..aba..','...b...','..aba..','.a...a.','a.....a','.......'],loz:['...a...','..aaa..','.aabaa.','aabbbaa','.aabaa.','..aaa..','...a...'],comb:['aaaaaaa','a.a.a.a','a.a.a.a','.......','bbbbbbb','.......'],
 tree:['...a...','a..a..a','.a.a.a.','..aaa..','b..a..b','.b.a.b.','..bab..','...a...','.......'],hook:['aa....a','.a....a','.a.bb.a','.a..b.a','.aaaa.a','......a','aaaaaaa','.......'],chev:['a.....a','aa...aa','.aa.aa.','b.aaa.b','bb.a.bb','.bb.bb.','..bbb..','...b...'],dots:['.a.','aba','.a.','...'],saw:['a....','aa...','aaa..','aaaa.','aaa..','aa...'],chk:['ab','ba'],bird:['.a.....','aa.....','.a...a.','.aaaaa.','.aabaa.','..aaa..','...a...','..aa...','.......']};
const sg=(n,z,a,b)=>{const R=SG[n],u=z*.82/R[0].length;return motifOf(R,u,{a,b:b||a})};
designs['jajim-stripes']={fa:'جاجیم',en:'Jajim',from:'Azerbaijan',tone:['purple','pistachio','copper','white'],
 dyes:[
  dy('#1C0A1C','#561235','#8E1F55','#20264F','#EFB23E','#D9483A','#2A8F93','#C679A4','#5A7F3C','#F8EAD0'),
  dy('#17200F','#33481F','#A9C078','#3F5E35','#F3E6B4','#C2557E','#5E8E8A','#7E9C52','#B7A3D0','#FBF7E2'),
  dy('#1E0D07','#6A2A10','#C06A30','#3B1A14','#F0C27C','#97241F','#2B6A78','#E29150','#7B3B1E','#F9E6CB'),
  dy('#1B1D2A','#2B3760','#F1EADA','#27407E','#D94F45','#2B9AA0','#E8AE3C','#8FA6C8','#7C4C8E','#FFFFFF')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,k=p.k,th=(...c)=>c.map((f,i)=>[i%2?1.6:2.6,f]),wide=(L,half,y)=>{if(!F)return;const c=y?cy:cx;g.translate(c,0);g.scale(drawn(L,half,F[y?1:0]),1);g.translate(-c,0)};g.fillStyle=p.g;g.fillRect(0,0,w,h);
  const st=(n,z,f,a,b)=>{const c=sg(n,z,a,b);return[z,f,c,c.h+(n=='chk'||n=='saw'?0:z*.1)]};
  // the outermost stripe ends whole at the cord
  const F=room(o,w,h,13),run=function*(G,H,x0,X,Y,L,half){for(const d of[1,-1]){let x=X+d*half,i=0;while(d>0?x<H:x>0){x=stripes(G,x,d,Y,x0,p,[L[i++%L.length]]);if(i%12==0)yield}}};
  if(v==0){const L=[...th(p.i,k,p.a),st('ex',15,p.d,p.i,p.a),...th(p.a,k,p.i),st('chk',5,p.b,p.b,p.i),[7,p.c],st('loz',19,p.g,p.a,p.i),[7,p.c],st('chk',5,p.b,p.b,p.i),...th(p.i,p.b),st('hook',17,p.i,p.d,p.b),...th(p.b,p.i),[4,p.t2],st('tree',19,p.d,p.s,p.a),[4,p.t2],...th(p.a,k,p.a),st('ess',14,p.b,p.i,p.a),...th(p.a,k,p.a),[9,p.g],st('saw',8,p.c,p.i),st('chev',20,p.a,p.g,p.d),st('saw',8,p.c,p.i),[9,p.g]];yield;wide(L,9.5);
   stripes(g,cx-9.5,1,cy,h,p,[st('loz',19,p.g,p.a,p.i)]);yield*run(g,w,h,cx,cy,L,9.5)}
  else if(v==1){ // very fine, close in tone, a sign only now and then
   const G=[p.g,T(p.g,-.07),T(p.g,.05),p.t2],pin=(...c)=>c.map((f,i)=>[[3.4,1.5,5.2,1.5][i%4],f]);
   const L=[...pin(p.i,p.t2,p.g,p.d,T(p.g,-.07),p.i),st('dots',7,p.g,p.d,p.i),...pin(p.i,p.d,p.s,p.i,p.t2,p.d),st('ex',11,p.d,p.i,p.s),...pin(G[2],p.d,G[1],p.i,p.b,p.i),st('chev',14,p.i,p.t2,p.b),...pin(p.b,p.i,G[0],p.d,G[2],p.t2),st('saw',6,p.t2,p.i),...pin(p.i,p.c,p.g,p.c,p.i,p.d),st('ess',11,p.s,p.d,p.i),...pin(p.i,p.d,G[3],p.i,G[0],p.d),st('dots',7,p.c,p.i,p.g)];yield;wide(L,7);
   stripes(g,cx-7,1,cy,h,p,[st('chev',14,p.i,p.t2,p.b)]);yield*run(g,w,h,cx,cy,L,7)}
  else if(v==2){ // laid across: broad bands of signs between threads
   g.save();g.transform(0,1,1,0,0,0);const L=[...th(p.i,k,p.a),st('saw',9,p.b,p.i),st('hook',24,p.d,p.a,p.i),st('saw',9,p.b,p.i),...th(p.a,k,p.i),[6,p.g],st('loz',22,p.s,p.d,p.i),[6,p.g],...th(p.c,p.i,p.c),st('ess',22,p.i,p.b,p.a),...th(p.c,p.i,p.c),[6,p.t2],st('tree',24,p.c,p.i,p.a),[6,p.t2],...th(p.a,k,p.a),st('comb',15,p.g,p.i,p.d),st('ex',22,p.b,p.a,p.i),st('comb',15,p.g,p.i,p.d)];yield;wide(L,12,1);
   stripes(g,cy-12,1,cx,w,p,[st('ex',24,p.d,p.a,p.i)]);yield*run(g,h,w,cy,cx,L,12);g.restore()}
  else{ // white ground, clear bright signs, stripes answering in pairs
   const L=[[3,p.d],st('tree',26,p.g,p.d,p.a),[3,p.d],st('chk',5,p.g,p.a,p.i),[12,p.b],st('chk',5,p.g,p.a,p.i),st('loz',23,p.g,p.b,p.c),...th(p.c,p.i,p.c),st('ess',18,p.a,p.i,p.c),...th(p.c,p.i,p.c),st('hook',22,p.g,p.t2,p.a),[3,p.t2],st('saw',9,p.c,p.i),[3,p.t2],st('ex',21,p.g,p.d,p.a),[4,p.s],[10,p.d],st('dots',9,p.i,p.a,p.d),[10,p.d],[4,p.s],st('chev',24,p.g,p.a,p.b),...th(p.b,p.i,p.b),st('comb',13,p.s,p.d,p.i),...th(p.b,p.i,p.b)];yield;wide(L,13);
   stripes(g,cx-13,1,cy,h,p,[st('bird',26,p.g,p.b,p.a)]);yield*run(g,w,h,cx,cy,L,13)}yield}};
}

/* ============================================================ 6 Meybod zilu: two cottons, one drawing in both */
{
const sq8=(g,r,c)=>{g.fillStyle=c;g.fillRect(-r*.707,-r*.707,r*1.414,r*1.414);di(g,r,r,c)};
designs['meybod-zilu']={fa:'زیلوی میبد',en:'Meybod zilu',from:'Meybod',tone:['turquoise','cobalt','orange','green'],
 dyes:[
  dy('#06303A','#07525F','#EFEBDD','#0E8C9C','#0E8C9C','#EFEBDD','#0E8C9C','#EFEBDD','#0E8C9C','#EFEBDD'),
  dy('#101B4A','#182C78','#2143A4','#2143A4','#E8DFC9','#2143A4','#E8DFC9','#2143A4','#E8DFC9','#E8DFC9'),
  dy('#4A1609','#7E2A12','#F5E3C6','#D8602F','#D8602F','#F5E3C6','#D8602F','#F5E3C6','#D8602F','#F5E3C6'),
  dy('#16261A','#24452C','#4F7E42','#4F7E42','#F0D489','#4F7E42','#F0D489','#4F7E42','#F0D489','#F0D489')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,s=far(o,w),lt=okl(p.g)[0]>.6,B=lt?p.d:p.g,A=lt?p.g:p.a,u=2; // A light, B dark
  g.fillStyle=A;g.fillRect(0,0,w,h);
  if(v==0){ // the star and the cross
   const Z=104,c=knit(Z,Z,u,[A,B],g=>{g.fillStyle=B;g.fillRect(-Z,-Z,2*Z,2*Z);const S=()=>{sq8(g,54,A);sq8(g,49,B);sq8(g,44,A);for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);g.beginPath();g.moveTo(6,0);g.lineTo(22,-7);g.lineTo(38,0);g.lineTo(22,7);g.fillStyle=B;g.fill();di(g,6,2.6,A,22,0);g.restore()}sq8(g,11,A);sq8(g,8,B);box(g,0,0,4,4,A)};
     S();for(const x of[-1,1])for(const y of[-1,1]){g.save();g.translate(x*Z/2,y*Z/2);// the heart of the cross
      di(g,19,19,A);di(g,14,14,B);di(g,9,9,A);di(g,4,4,B);for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);di(g,7,5,A,29,0);di(g,2.6,2,B,29,0);di(g,4,3,A,41,0);box(g,20,8,3,3,A);box(g,20,-8,3,3,A);g.restore()}g.restore()}});yield;
   all(g,o,w,h,Z,Z,0,(x,y)=>c.lay(g,x,y,1,1,.3));yield;
   if(h<=w){const e=knit(24,16,u,[A,B],g=>{g.fillStyle=B;g.fillRect(-20,-20,40,40);g.fillStyle=A;g.beginPath();g.moveTo(-12,-8);g.lineTo(6,0);g.lineTo(-12,8);g.fill();box(g,8,-8,4,4,A);box(g,8,8,4,4,A)}),x=cx+s*(Z*3-Z/2+54);}}
  else if(v==1){ // a lattice of toothed lozenges, a cypress and a lamp by turns
   const X=92,Y=132,c=[0,1].map(n=>knit(X,Y,u,[A,B],g=>{const a=X/2,b=Y/2;di(g,a+2,b+2,A);di(g,a*.92,b*.92,B);for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);for(let i=0;i<8;i++){const t=(i+.5)/8;di(g,3.2,3.6,A,a*.84*t,-b*.84*(1-t))}g.restore()}di(g,a*.72,b*.72,A);di(g,a*.65,b*.65,B);
     if(n){g.fillStyle=A;g.beginPath();g.moveTo(0,-34);g.quadraticCurveTo(15,-6,11,14);g.quadraticCurveTo(8,22,0,22);g.quadraticCurveTo(-8,22,-11,14);g.quadraticCurveTo(-15,-6,0,-34);g.fill();for(let i=0;i<5;i++){const z=[2,4,6,6,4][i],y=-18+i*8;g.strokeStyle=B;g.lineWidth=2;g.beginPath();g.moveTo(-z,y+3);g.lineTo(0,y-3);g.lineTo(z,y+3);g.stroke()}box(g,0,27,4,10,A);box(g,0,31,14,3,A);for(const s of[1,-1]){di(g,4,5,A,s*17,20);box(g,s*17,28,2,8,A)}}
     else{sq8(g,25,A);sq8(g,20,B);sq8(g,14,A);di(g,7,7,B);box(g,0,0,3,3,A);for(const s of[1,-1]){di(g,5,6,A,0,s*34);di(g,2,2,B,0,s*34)}}}));yield;
   all(g,o,w,h,X/2,Y,1,(x,y,i)=>c[i&1].lay(g,x,y,1,1,.3));yield}
  else if(v==2){ // keys that change hands on the middle line
   const X=112,Y=128,c=[0,1].map(n=>knit(X,Y,2,[A,B],g=>{for(let j=0;j<16;j++)for(let i=0;i<16;i++){const d=i+j;if(d>16)continue;for(let e=0;e<4;e++){const z=n?e==1||e==2:e&1,r=floor(d/2);g.fillStyle=(r+(z&&r>1&&r<7?1:0))%2?B:A;const x=i*3.5,y=j*4;g.fillRect(e&1?-x-3.6:x,e&2?-y-4.1:y,3.6,4.1)}}
     // where the keys meet, a small star; the middle a rose of eight
     sq8(g,15,A);sq8(g,12,B);sq8(g,7,A);di(g,3,3,B)}));yield;
   all(g,o,w,h,X/2,Y,1,(x,y,i)=>c[abs(i)&1].lay(g,x,y,1,1,.3));yield}
  else{ // the prayer row: niche beside niche, a lamp and two columns in each
   const F=room(o,w,h),X=F?92:96,Y=F?168:162,cy=F?o.cy+Y/2:o.cy+14,c=knit(X,Y,u,[A,B],g=>{g.fillStyle=B;g.fillRect(-X,-Y,2*X,2*Y);const ar=(i,c)=>{const a=X/2-7-i,y0=Y/2-8-i;g.beginPath();g.moveTo(-a,y0);g.lineTo(-a,-24+i*.4);g.quadraticCurveTo(-a+2,-46+i*.6,-a*.45,-54+i);g.quadraticCurveTo(-8,-62+i,0,-74+i*1.3);g.quadraticCurveTo(8,-62+i,a*.45,-54+i);g.quadraticCurveTo(a-2,-46+i*.6,a,-24+i*.4);g.lineTo(a,y0);g.closePath();g.fillStyle=c;g.fill()};
     ar(0,A);ar(4,B);ar(8,A);ar(19,B);for(let i=0;i<12;i++)for(const s of[1,-1]){const y=-22+i*8;di(g,3.4,3.6,B,s*(X/2-20.5),y)}
     for(let i=0;i<8;i++)di(g,3.4,3.6,B,-28+i*8,Y/2-21.5);
     g.fillStyle=A;box(g,0,-40,2,18,A);di(g,5,4,A,0,-30);g.beginPath();g.moveTo(-4,-24);g.lineTo(4,-24);g.lineTo(8,-14);g.lineTo(12,-6);g.lineTo(6,4);g.lineTo(-6,4);g.lineTo(-12,-6);g.lineTo(-8,-14);g.fillStyle=A;g.fill();di(g,4,5,B,0,-8);box(g,0,7,14,3,A);
     sq8(g,.1,A);g.save();g.translate(0,33);sq8(g,17,A);sq8(g,13,B);sq8(g,9,A);di(g,4,4,B);g.restore();for(const s of[1,-1]){di(g,3,4,A,s*17,14);di(g,3,4,A,s*17,52);di(g,2,3,A,s*15,-20)}
     for(const s of[1,-1]){g.save();g.translate(s*X/2,-Y/2+14);di(g,17,14,A);di(g,12,10,B);di(g,7,6,A);di(g,3,3,B);g.restore();di(g,4,4,A,s*24,-Y/2+9)}box(g,0,Y/2-1,2*X,2,A);box(g,0,-Y/2+1,2*X,2,A)});yield;
   const e=knit(24,Y/9,u,[A,B],g=>{g.fillStyle=A;g.fillRect(-20,-20,40,40);di(g,9,8,B);di(g,4,4,A)}),W=X*2+28;const n=ceil(w/W)+1,m=ceil(h/Y)+1;
   for(let i=-n;i<=n;i++){const x=cx+i*W;if(x<-W||x>w+W)continue;for(let j=-m;j<=m;j++)for(const q of[-1,1])c.lay(g,x+q*X/2,cy+j*Y,1,1,.3);stripes(g,x+X,1,cy,h,p,[[2,A],[24,A,e,Y/9],[2,A]]);g.fillStyle=B;g.fillRect(x+X,0,2,h);g.fillRect(x+X+26,0,2,h)}yield}
  }};
}

{

}

const ring=(g,r,l)=>{g.beginPath();g.arc(0,0,r,0,TAU);for(const[z,c]of l){g.strokeStyle=c;g.lineWidth=z;g.stroke()}};

const run=it=>{for(const _ of it);};

{

}

/* ============================================================ 9 Girih: strapwork from polygons in contact */
{

}

/* ============================================================ 10 Shamseh: sun rosettes held by an interlace */
{

}

/* ============================================================ 11 Haft-rang: a Qajar garden on painted tiles */

{

}

{

}

/* ============================================================ 13 patchwork of old carpets in one dye bath */
{

}

/* ============================================================ 14 Moaragh: cut-tile cartouches on interlaced bands */
{

}
}
}
export default designs;
