/* designs of the school: classics
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  DYE, P, PI, T, bands, ceil, cell, contour, cord, dia, field, four, grid, leaf, max, palmette, pick, rosette,
  tonal, tone, trace, under,
} from '../loom.js';

const designs = {};
{
/* the seven first designs: whole carpets with one repeat or one medallion, each in four dyes and four measures. */
{

/* 2 the garden of panels: every lozenge a bed with its own ground and its own bush */
designs['khesti-garden']={fa:'خشتی بختیاری',en:'Bakhtiari garden panels',from:'Bakhtiari',tone:["red", "navy", "green", "brown"],
 dyes:[DYE.madder,DYE.ink,DYE.bottle,DYE.walnut],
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
designs['heris-star']={fa:'هریس ترنج پله‌ای',en:'Heris stepped medallion',from:'Heris',tone:["red", "turquoise", "brown", "navy"],
 dyes:[DYE.madder,DYE.petrol,DYE.walnut,DYE.ink],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,hot=T(p.f,.13,1.35),q={...tonal(p,hot),a:T(hot,.1),b:T(p.f,-.12),s:T(p.f,-.1),t2:T(p.f,-.06),c:T(p.f,-.03),k:p.k,i:T(hot,.2,.7)},n={...tonal(p,T(p.k,.03,1.4)),a:T(hot,.02),b:T(hot,-.1),s:T(hot,-.06),c:T(hot,.1),t2:T(hot,-.14),i:T(hot,.2)};
  g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,{t:T(hot,.05),u:T(hot,-.08)},3,1);
  const u=11,X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy)),st=(r,k)=>{const P=[];let x=0,y=r;for(let i=0;x<r*1.25&&y>0;i++){const dx=i%3==1?k:1,dy=i%3==1?1:k>1&&i%3==2?2:1;P.push([x*u,-y*u]);x+=dx;P.push([x*u,-y*u]);y-=dy}P.push([x*u,0]);const o=[...P],R=P.slice(0,-1).reverse();R.forEach(([a,b])=>o.push([a,-b]));P.slice(1).forEach(([a,b])=>o.push([-a,-b]));R.forEach(([a,b])=>o.push([-a,b]));return o};
  const A=st(28,2),B=st(17,2),C=st(12,1);
  const flat=(O,f)=>{g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=f;g.fill();g.restore()},rim=(O,l)=>{g.save();g.translate(cx,cy);g.lineJoin='miter';for(const[z,c]of l){trace(g,O);g.strokeStyle=c;g.lineWidth=z;g.stroke()}g.restore()};
  // the corners are night again
  g.save();g.beginPath();g.rect(0,0,w,h);g.translate(cx,cy);A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=n.g;g.fill('evenodd');g.restore();yield;
  const ring=(I,O,P,s,S)=>field(X,Y,k=>{k.fillStyle='#000';if(O){trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[12,'#000']])}else k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';if(I){trace(k,I);k.fill();bands(k,I,[[12,'#000']])}},P,{seed:s,geo:1,scale:S,big:1.3});
  yield*four(g,cx,cy,w,h,ring(A,0,n,4,1.1));yield;yield*four(g,cx,cy,w,h,ring(B,A,q,9,1.25));yield;
  flat(B,n.g);yield*four(g,cx,cy,w,h,ring(C,B,n,3,1));flat(C,T(p.f,-.02));yield*four(g,cx,cy,w,h,ring(0,C,{...n,k:p.k},6,.9));
  rim(A,[[8,p.k],[6,q.a],[3.4,p.k],[1.6,hot]]);rim(B,[[9,p.k],[7,q.a],[4.6,p.k],[2.6,q.i]]);rim(C,[[6,p.k],[4,hot],[1.6,p.k]]);yield}};

/* 5 an old city carpet: a dark medallion in a fine, crowded field */
designs['old-city']={fa:'ترنج شهری',en:'Old city medallion',from:'Kashan',tone:["navy", "red", "green",null],
 dyes:[DYE.ink,DYE.madder,DYE.bottle,null],
 draw:function*(g,w,h,p,o){const{cx,cy}=o,q=tonal(p,T(p.f,.04,1.1),1.6),n=tonal(p,T(p.k,.02,1.3),1.6),O=contour(o.W*.86,o.W*.8,6,.27,1.42),X=ceil(max(cx,w-cx)),Y=ceil(max(cy,h-cy));g.fillStyle=q.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,q,3,1);
  const f=field(X,Y,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[16,'#000']])},{...q,b:T(p.b,.03),c:T(p.c,-.03)},{seed:8,scale:.92});yield;yield*four(g,cx,cy,w,h,f);
  g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=n.g;g.fill();g.restore();const f2=field(X,Y,k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[14,'#000']])},{...n,b:T(p.b,.02),c:T(p.c,-.08)},{seed:3,scale:.75});yield;yield*four(g,cx,cy,w,h,f2);
  g.save();g.translate(cx,cy);cord(g,O,{...p,a:q.a},1,.9);g.restore();yield}};

}
}
export default designs;
