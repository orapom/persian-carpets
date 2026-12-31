/* designs of the school: classics
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  DYE, P, PI, T, TAU, abs, bands, beads, ceil, cell, contour, cord, cos, dia, dot, field, four, grid, gul, ink,
  leaf, max, ogee, okl, palmette, petal, pick, polar, rng, rosette, scroll, sin, tonal, tone, trace, under,
} from '../loom.js';

const designs = {};
{
/* whole carpets with one repeat or one medallion, in several dyes and measures. */
{
/* a dye brought to a lightness of its own, so that figures stand out from a dark ground */
const lift=(c,l,q=1)=>T(c,l-okl(c)[0],q);

/* 2 the garden of panels: every lozenge a bed with its own ground and its own bush */
designs['khesti-garden']={fa:'خشتی بختیاری',en:'Bakhtiari garden panels',from:'Bakhtiari',tone:["red", "navy", "green", "brown", "crimson"],
 dyes:[DYE.madder,DYE.ink,DYE.bottle,DYE.walnut,P.red],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,a=47,b=56,G=[p.g,T(p.b,-.06),p.g,p.d,T(p.t2,-.09),T(p.c,-.2,.8),T(p.b,-.02),T(p.a,-.33,.8)];g.fillStyle=p.k;g.fillRect(0,0,w,h);
  const shape=(g,s)=>{const A=a*s,B=b*s;g.beginPath();g.moveTo(0,-B);for(const[x,y]of[[1,1],[1,-1],[-1,-1],[-1,1]]){const v=x*y>0;if(v){g.bezierCurveTo(x*A*.18,-y*B*.62,x*A*.5,-y*B*.62,x*A*.55,-y*B*.42);g.bezierCurveTo(x*A*.62,-y*B*.2,x*A*.85,-y*B*.2,x*A,0)}else{g.bezierCurveTo(x*A*.85,-y*B*.2,x*A*.62,-y*B*.2,x*A*.55,-y*B*.42);g.bezierCurveTo(x*A*.5,-y*B*.62,x*A*.18,-y*B*.62,0,-y*B)}}g.closePath()};
  const beds=[];for(let n=0;n<8;n++){const f=G[n],P={...p,g:f,t:T(f,.06),u:T(f,-.05),d:T(f,-.05)};beds.push(cell(a*2+8,b*2+8,g=>{dia(g,a+1,b+1);g.fillStyle=T(p.g,-.03);g.fill();shape(g,.99);g.fillStyle=f;g.fill();g.save();g.clip();under(g,-a,-b,2*a,2*b,P,n+2,.8);g.restore();
     for(const[l,c]of[[4.6,p.k],[3.4,tone(p.a).d],[1.8,p.a],[.7,p.k]]){shape(g,.95);g.strokeStyle=c;g.lineWidth=l;g.stroke()}
     // the bush: a stem, three great flowers and what hangs from them
     const v=n%3;g.strokeStyle=P.s;g.lineWidth=1.1;for(const s of[-1,1]){g.beginPath();g.moveTo(0,b*.66);g.quadraticCurveTo(s*a*.06,b*.1,s*a*.42,-b*.02);g.moveTo(0,b*.4);g.quadraticCurveTo(s*a*.2,b*.34,s*a*.3,b*.26);g.moveTo(0,-b*.1);g.quadraticCurveTo(s*a*.14,-b*.4,s*a*.26,-b*.4);g.stroke()}
     g.beginPath();g.moveTo(0,b*.7);g.lineTo(0,-b*.6);g.stroke();
     for(const s of[-1,1]){leaf(g,0,b*.6,17,-PI/2+s*1.15,s*.8,P,P.s);leaf(g,0,b*.28,13,-PI/2+s*.95,s*.8,P,P.t2);leaf(g,0,-b*.26,11,-PI/2+s*.9,s*.8,P,P.s);rosette(g,s*a*.45,-b*.03,7.6,8,P,0,(v+1)%5);rosette(g,s*a*.28,b*.27,5.6,6,P,0,(v+3)%5);rosette(g,s*a*.27,-b*.4,5.4,6,P,0,(v+2)%5);leaf(g,s*a*.5,-b*.02,10,s>0?.5:PI-.5,s*.7,P,P.c)}
     palmette(g,0,-b*.02,15,-PI/2,P,v);palmette(g,0,-b*.56,8,-PI/2,P,(v+1)%3);rosette(g,0,b*.42,6.5,8,P,0,v)}));yield}
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))beds[pick(i,j,8)].lay(g,x,y);yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2){rosette(g,x,y,5.4,8,p,0,0)}yield}};

/* 4 the stepped medallion of Heris: night on a burning field */
designs['heris-star']={fa:'هریس ترنج پله‌ای',en:'Heris stepped medallion',from:'Heris',tone:["red", "turquoise", "brown", "navy", "black", "madder", "petrol blue", "walnut", "dark blue", "soot black"],
 dyes:[DYE.madder,DYE.petrol,DYE.walnut,DYE.ink,P.black,DYE.madder,DYE.petrol,DYE.walnut,DYE.ink,P.black],
 // 6 to 10 are drawn as 1 to 5, but tone on tone: everything in shades of the one dye of the field
 draw:function*(g,w,h,p,o){const quiet=o.v>4;if(quiet)o={...o,v:o.v-5};const{cx,cy}=o,hot=T(p.f,.13,1.35),q={...tonal(p,hot),a:T(hot,.1),b:T(p.f,-.12),s:T(p.f,-.1),t2:T(p.f,-.06),c:T(p.f,-.03),k:p.k,i:T(hot,.2,.7)},n={...tonal(p,T(p.k,.03,1.4)),a:T(hot,.02),b:T(hot,-.1),s:T(hot,-.06),c:T(hot,.1),t2:T(hot,-.14),i:T(hot,.2)},ivo=o.v==4?'#E6CFA0':lift(p.a,.82,.8),red=lift(o.v==0?'#C23A2E':p.b,.5,1.1);
  // the figures take the ivory and the clear dyes of the border
  if(!quiet){Object.assign(n,{a:T(ivo,-.06),b:red,c:lift(p.f,.6,1.2),s:T(hot,.08),t2:red,i:ivo});Object.assign(q,{a:ivo,c:o.v==0?T(p.c,.04):red,i:ivo});if(o.v==4)Object.assign(n,{c:'#B98A5A',s:'#B98A5A'})}
  g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,{t:T(hot,.05),u:T(hot,-.08)},3,1);
  const u=11,X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy)),st=(r,k)=>{const P=[];let x=0,y=r;for(let i=0;x<r*1.25&&y>0;i++){const dx=i%3==1?k:1,dy=i%3==1?1:k>1&&i%3==2?2:1;P.push([x*u,-y*u]);x+=dx;P.push([x*u,-y*u]);y-=dy}P.push([x*u,0]);const o=[...P],R=P.slice(0,-1).reverse();R.forEach(([a,b])=>o.push([a,-b]));P.slice(1).forEach(([a,b])=>o.push([-a,-b]));R.forEach(([a,b])=>o.push([-a,b]));return o};
  const[ra,rb,rc]=o.v==4?[18,11,7]:[28,17,12],A=st(ra,2),B=st(rb,2),C=st(rc,1); // the fifth is seen from nearer: a smaller medallion, the same flowers
  const flat=(O,f)=>{g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=f;g.fill();g.restore()},rim=(O,l)=>{g.save();g.translate(cx,cy);g.lineJoin='miter';for(const[z,c]of l){trace(g,O);g.strokeStyle=c;g.lineWidth=z;g.stroke()}g.restore()};
  // the corners are night again
  g.save();g.beginPath();g.rect(0,0,w,h);g.translate(cx,cy);A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=n.g;g.fill('evenodd');g.restore();yield;
  const ring=(I,O,P,s,S)=>field(X,Y,k=>{k.fillStyle='#000';if(O){trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[12,'#000']])}else k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';if(I){trace(k,I);k.fill();bands(k,I,[[12,'#000']])}},P,{seed:s,geo:1,scale:S,big:1.3});
  yield*four(g,cx,cy,w,h,ring(A,0,n,4,1.1));yield;yield*four(g,cx,cy,w,h,ring(B,A,q,9,1.25));yield;
  flat(B,n.g);yield*four(g,cx,cy,w,h,ring(C,B,n,3,1));flat(C,T(p.f,-.02));yield*four(g,cx,cy,w,h,ring(0,C,{...n,k:p.k},6,.9));
  rim(A,[[8,p.k],[6,q.a],[3.4,p.k],[1.6,hot]]);rim(B,[[9,p.k],[7,q.a],[4.6,p.k],[2.6,q.i]]);rim(C,[[6,p.k],[4,hot],[1.6,p.k]]);yield}};

/* 5 an old city carpet: a dark medallion in a fine, crowded field */
designs['old-city']={fa:'ترنج شهری',en:'Old city medallion',from:'Kashan',tone:["navy", "red", "green", "violet"],
 dyes:[DYE.ink,DYE.madder,DYE.bottle,P.aub],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,q=tonal(p,T(p.f,.04,1.1),1.6),n={...tonal(p,T(p.k,.02,1.3),1.6),...(o.v>1?{s:lift(p.s,.56),t2:lift(p.t2,.5),a:lift(p.a,.78),i:lift(p.a,.88,.6)}:{})},R=o.v==3?160:o.W,O=contour(R*.86,R*.8,6,.27,1.42),X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,q,3,1);
  const f=field(X,Y,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[16,'#000']])},{...q,b:T(p.b,.03),c:T(p.c,-.03)},{seed:8,scale:.92});yield;yield*four(g,cx,cy,w,h,f);
  g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=n.g;g.fill();g.restore();const f2=field(X,Y,k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[14,'#000']])},{...n,b:T(p.b,.02),c:T(p.c,-.08)},{seed:3,scale:.75});yield;yield*four(g,cx,cy,w,h,f2);
  g.save();g.translate(cx,cy);cord(g,O,{...p,a:q.a},1,.9);g.restore();yield}};

/* lozenges of key fret and cloud heads, two tones of one dye */
designs['khotan-fret']={fa:'شبکهٔ کلیددار ختن',en:'Fret lattice of Khotan',from:'Khotan',tone:['ash grey','smoke grey'],
 dyes:[{...P.ash,a:'#DDBB78',b:'#A63F38',c:'#84AABF',s:'#A79C86',t2:'#6E8F8C',i:'#EFE6D2'},P.ash],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,grey=o.v==1,q=tonal(p,T(p.f,.02),1.3),a=62,b=70,c1=q.a,c2=grey?q.s:p.a;if(!grey){q.b=p.b;q.c=p.c} // the second is all grey
  g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,q,3,.8);
  const fret=cell(a*2,b*2,g=>{const m=(s,f)=>{g.save();g.scale(s*a/b,s);f();g.restore()};dia(g,a*.93,b*.93);g.fillStyle=T(q.g,-.055);g.fill();g.strokeStyle=c1;g.lineWidth=1.3;g.stroke();
    // concentric keys: every second ring is broken where the next one turns in
    for(let r=0;r<6;r++){const s=.8-r*.125;g.lineWidth=2.5;g.lineJoin='miter';for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);g.beginPath();const A=a*s,B=b*s,u=r%2?.1:.18,v=r%2?.82:.92;g.moveTo(A*u,-B*(1-u));g.lineTo(A*v,-B*(1-v));if(r<5){const z=r%2?u:v,S=s-.125;r%2?(g.moveTo(A*u,-B*(1-u)),g.lineTo(a*S*u*1.4,-b*S*(1-u))):g.lineTo(a*S*v,-b*S*(1-v)-1)}g.stroke();g.restore()}}
    g.lineWidth=2.4;g.beginPath();g.moveTo(0,-b*.74);g.lineTo(0,b*.74);g.moveTo(-a*.74,0);g.lineTo(a*.74,0);g.stroke();gul(g,0,0,9,grey?q:{...q,a:p.a},0)});yield;
  const curls=cell(a*2,b*2,g=>{for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);
     scroll(g,1,-b*.18,-1.15,24,.05,c1,2.1);scroll(g,1,-b*.45,-.7,17,.085,c1,2);scroll(g,a*.18,-1,-.25,24,-.05,c1,2.1);scroll(g,a*.48,-1,-.5,15,-.09,c1,1.9);scroll(g,a*.2,-b*.2,-.85,15,.1,c2,1.9);scroll(g,a*.2,-b*.2,-.6,15,-.1,c2,1.9);g.restore()}
    for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);const l=i%2?b*.3:a*.32;leaf(g,0,0,l,-.35,-.6,q,c1);leaf(g,0,0,l,.35,.6,q,c1);const z=(i%2?b:a)*.8;dot(g,z,0,grey?3.2:3.4,grey?c1:p.b);dot(g,z-7,0,2,c2);g.restore()}if(grey)return rosette(g,0,0,9,8,q,0,0);for(let i=0;i<4;i++){g.save();g.rotate(PI/4+i*PI/2);leaf(g,4,0,15,.3,.5,q,p.c);g.restore()}rosette(g,0,0,10,8,{...q,a:p.b,b:p.a,c:p.c,i:p.i},0,0)});yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b)){if((i+j)%2)continue;(j%2?curls:fret).lay(g,x,y)}
  g.strokeStyle=q.u;g.lineWidth=1;yield}};

/* rows of lobed guls, all in one deep dye */
designs['salor-rows']={fa:'گل سالور',en:'Salor main carpet layout',from:'Merv',type:'salor',tone:['red'],
 dyes:[P.red],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,q=tonal(p,T(p.f,.015,1.1),1.6),a=80,b=92,Q=contour(56,64,4,.3,1.5),N=contour(25,29,3,.3,1.4);g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,q,3,1);
  const f=field(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+1,b+1);k.globalCompositeOperation='destination-out';for(const[x,y,O]of[[0,0,Q],[a,b,N],[a,0,N],[0,b,N]]){k.save();k.translate(x,y);trace(k,O);k.fill();bands(k,O,[[13,'#000']]);k.restore()}},q,{seed:5,scale:.62});yield;
  const bg=cell(a*2,b*2,g=>{for(const sx of[1,-1])for(const sy of[1,-1]){g.save();g.scale(sx,sy);f.forEach(z=>z(g));g.restore()}});yield;
  const big=cell(140,156,g=>{trace(g,Q);g.fillStyle=T(q.g,.04);g.fill();bands(g,Q,[[10,q.k],[8.6,q.a],[6.6,q.k],[5.4,q.b],[2,q.k]]);beads(g,Q,4.2,.95,q.i,0);trace(g,Q,.8);g.strokeStyle=q.k;g.lineWidth=1.6;g.stroke();
     for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);palmette(g,i%2?28:35,0,i%2?8:10,0,q,i%2);scroll(g,12,2,.5,16,.09,q.s,1.3);scroll(g,12,-2,-.5,16,-.09,q.s,1.3);leaf(g,16,0,13,.32,.6,q,q.a);leaf(g,16,0,13,-.32,-.6,q,q.a);g.restore()}
     dot(g,0,0,15,q.k);for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);petal(g,14,3.6);g.fillStyle=i%2?q.a:q.b;g.fill();g.restore()}rosette(g,0,0,7,8,q,0,0)});yield;
  const sm=cell(70,76,g=>{trace(g,N);g.fillStyle=q.d;g.fill();bands(g,N,[[5,q.k],[4,q.s],[2,q.k]]);for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);leaf(g,4,0,17,0,0,q,q.b);g.restore()}rosette(g,0,0,10,8,q,0,0)});yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))((i%2||j%2)&&!(i%2&&j%2)?sm:i%2?big:big).lay(g,x,y);yield}};

/* great leaves: light and dark of one dye, mirrored like damask */
designs['sickle-mirrored']={fa:'برگ‌داسی کرمان',en:'Sickle-leaf carpet of Kerman',from:'Kerman',type:'sickle-leaf',tone:['deep turquoise','petrol blue'],
 dyes:[P.turq,P.turq],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,q=tonal(p,T(p.f,-.03),1.2),a=66,b=88,I=T(p.f,.24,1.15),J=T(p.f,.16,1.1),M=T(p.f,.1,1.1);g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,q,4,.7);
  // a sickle leaf: a long smooth blade on a bow, one half in the light, with its ribs; dir is where it sets out, bow how far it turns
  const sickle=(g,x,y,l,dir,bow,wd,f)=>{const t=tone(f),N=28,S=[],A=[],B=[];let X=x,Y=y;for(let i=0;i<=N;i++){const u=i/N,d=dir+bow*u,m=wd*sin(PI*u**.72)**.9;S.push([X,Y]);A.push([X+sin(d)*m,Y-cos(d)*m]);B.push([X-sin(d)*m,Y+cos(d)*m]);X+=cos(d)*l/N;Y+=sin(d)*l/N}const way=q=>{g.beginPath();q.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath()};way([...A,...B.reverse()]);B.reverse();ink(g,t.m,q.k,1.5);way([...A,...[...S].reverse()]);g.fillStyle=t.h;g.fill();g.strokeStyle=t.o;g.lineWidth=.7;g.beginPath();S.forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));for(let i=4;i<N-3;i+=3)for(const E of[A,B]){const p=S[i],e=E[i+2];g.moveTo(p[0],p[1]);g.lineTo(p[0]+(e[0]-p[0])*.75,p[1]+(e[1]-p[1])*.75)}g.stroke()};
  // the second: no sickles, but broad leaves that cross over one another in bunches
  const plant=o.v==1?cell(a*2+30,b*2+30,g=>{g.lineCap='round';for(const s of[-1,1]){for(const[z,c]of[[3,q.k],[1.9,M]]){g.strokeStyle=c;g.lineWidth=z;g.beginPath();g.moveTo(0,b*.8);g.bezierCurveTo(s*a*.5,b*.7,s*a*.95,b*.35,s*a*.72,b*.02);g.bezierCurveTo(s*a*.55,-b*.2,s*a*.25,-b*.02,s*a*.42,b*.16);g.moveTo(0,b*.1);g.bezierCurveTo(s*a*.3,-b*.1,s*a*.3,-b*.6,s*a*.75,-b*.62);g.stroke()}
     leaf(g,0,b*.62,56,-PI/2+s*.98,s*1.1,q,J);leaf(g,0,b*.52,60,-PI/2+s*.55,s*1.2,q,I);leaf(g,0,b*.4,46,-PI/2+s*.2,s*.9,q,J);leaf(g,s*a*.74,b*.04,30,-PI/2+s*.5,s,q,J);leaf(g,s*a*.8,b*.24,26,s>0?-.2:PI+.2,s*.9,q,M);leaf(g,s*a*.28,-b*.36,28,-PI/2+s*1.1,s,q,M);leaf(g,s*a*.24,-b*.2,30,-PI/2-s*.25,-s,q,J);
     palmette(g,s*a*.42,b*.17,13,s>0?.9:PI-.9,{...q,a:I,b:J,s:M},0);palmette(g,s*a*.78,-b*.64,14,s>0?-.4:PI+.4,{...q,a:J,b:I,s:M},1);rosette(g,s*a*.34,b*.8,9,8,{...q,a:I},0,0);rosette(g,s*a*.52,-b*.3,6,6,{...q,a:J},0,2)}
     palmette(g,0,-b*.42,24,-PI/2,{...q,a:I,b:J,c:M,s:J},0);ogee(g,8,4,-8);ink(g,I,q.k,1);rosette(g,0,b*.72,9,8,{...q,a:I},0,0)}):cell(a*2+30,b*2+30,g=>{g.lineCap='round';for(const s of[-1,1]){const an=t=>s>0?t:PI-t;for(const[z,c]of[[3,q.k],[1.9,M]]){g.strokeStyle=c;g.lineWidth=z;g.beginPath();g.moveTo(0,b*.8);g.bezierCurveTo(s*a*.5,b*.74,s*a*.98,b*.4,s*a*.76,b*.04);g.stroke()}
     sickle(g,s*4,b*.7,80,an(-.45),s*-2,8.6,I);sickle(g,s*4,b*.4,50,an(-.5),s*-1.9,6.4,J);sickle(g,s*a*.8,b*.36,17,an(-1.1),s*1.1,3,M);
     palmette(g,s*a*.74,-b*.01,13,-PI/2,{...q,a:J,b:I,s:M},1);rosette(g,s*a*.34,b*.84,8,8,{...q,a:I},0,0);rosette(g,s*a*.5,-b*.36,6,6,{...q,a:J},0,2)}
     palmette(g,0,-b*.42,24,-PI/2,{...q,a:I,b:J,c:M,s:J},0);rosette(g,0,b*.72,9,8,{...q,a:I},0,0)});yield;
  const f=field(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+1,b+1)},{...q,a:M,b:q.t2,c:M,s:M,t2:q.t2,i:J},{seed:12,scale:.6,big:0});yield;const bg=cell(a*2,b*2,g=>{for(const sx of[1,-1])for(const sy of[1,-1]){g.save();g.scale(sx,sy);f.forEach(z=>z(g));g.restore()}});
  for(const[,,x,y]of grid(cx,cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))plant.lay(g,x,y);yield}};

/* flowering branches in ranks, with a small star between them */
designs['joshaqani-shrubs']={fa:'جوشقانی',en:'Joshaqani, angular flowering shrubs',from:'Joshaqan',type:'joshaqani',tone:['petrol blue'],
 dyes:[P.night],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,hot=T(p.f,.09,1.15),q={...tonal(p,hot),k:p.k,a:'#E9D9B8',b:T(p.b,.06),c:p.a,s:T(p.f,-.09),t2:T(p.f,-.07),d:p.k,i:'#F4E8CF'},a=74,b=80;g.fillStyle=hot;g.fillRect(0,0,w,h);under(g,0,0,w,h,{t:T(hot,.035),u:T(hot,-.04)},3,1);
  const tree=cell(a*2,b*2,g=>{const S=T(p.k,.02),F=[];g.strokeStyle=S;g.lineJoin='miter';g.lineCap='butt';const ln=(z,...P)=>{g.lineWidth=z;g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
     for(let e=0;e<4;e++){g.save();g.scale(e&1?-1:1,e&2?-1:1);ln(3.2,[0,0],[0,-56]);ln(3.2,[0,0],[44,0]);for(const[y,l]of[[-14,30],[-28,24],[-42,15]]){ln(2.4,[0,y],[l,y],[l,y-9]);if(y==-14)ln(1.4,[l,y],[l+9,y]);F.push([e,l,y-12,5]);if(y==-14)F.push([e,l+13,y,4.6]);if(l>15){ln(1.3,[l*.45,y],[l*.45,y-5]);F.push([e,l*.45,y-8,3.4])}}g.restore()}
     F.push([0,0,-61,6],[2,0,-61,6],[0,50,0,6],[1,50,0,6]);F.forEach(([e,x,y,r],i)=>rosette(g,x*(e&1?-1:1),y*(e&2?-1:1),r,r>5?8:6,q,0,i%4==1?3:0));gul(g,0,0,9,q,1)});yield;
  const star=cell(60,60,g=>{const O=polar(24,t=>.82+.18*abs(cos(t*4)));trace(g,O);g.fillStyle=p.k;g.fill();bands(g,O,[[3.2,p.k],[1.4,q.a]]);for(let i=0;i<8;i++)rosette(g,cos(i*TAU/8)*14,sin(i*TAU/8)*14,4.6,6,{...q,a:T(p.f,.3,.35)},0,0);g.save();g.rotate(PI/4);g.strokeStyle=q.a;g.lineWidth=.9;g.strokeRect(-8,-8,16,16);g.restore();rosette(g,0,0,6,8,q,0,0)});yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))((i+j)%2?star:tree).lay(g,x,y);
  const R=rng(9);for(let i=0;i<w*h/900;i++){const x=R()*w,y=R()*h,u=abs(((x-cx)/a%2+2)%2-1),v=abs(((y-cy)/b%2+2)%2-1);if(u+v>.8&&u+v<1.2)rosette(g,x,y,2.6,5,q,0,0)}yield}};

}
}
export default designs;
