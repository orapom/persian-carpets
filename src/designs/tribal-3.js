/* designs of the school: tribal-3
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, P, PI, T, TAU, abs, atan2, bands, ceil, cell, cnv, contour, cord, cos, ctx, dot, floor, grid, gul, hypot,
  ivory, leaf, max, min, palmette, polar, rng, rosette, round, sin, tone, trace, under,
} from '../loom.js';

const designs = {};
{
{ /* villages and tribes, third set: broken lines, steps and hooks */
/* ================= the helpers of this file ================= */
/* the whole carpet, with a frame of the loom to come round it (compose.js); RIM is the width of the village frame */
const entire=(o,w)=>o.e==1&&o.L>=140&&abs(o.cx-w/2)<1,RIM=42;
const way=(g,q)=>{g.beginPath();q.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.closePath()};
const po=(g,q,f,k,lw=.9)=>{way(g,q);if(k){g.lineJoin='miter';g.miterLimit=3;g.strokeStyle=k;g.lineWidth=lw*2;g.stroke()}g.fillStyle=f;g.fill()};
const clean=q=>q.filter((a,i)=>{const b=q[(i+q.length-1)%q.length];return hypot(a[0]-b[0],a[1]-b[1])>.05});
/* a quarter, listed from the top to the right-hand tip with y counted upwards, becomes the whole figure */
const whole=q=>{const r=[...q].reverse();return clean([...q.map(([x,y])=>[x,-y]),...r.map(([x,y])=>[x,y]),...q.map(([x,y])=>[-x,y]),...r.map(([x,y])=>[-x,-y])])};
/* slanting lines of a quarter climb in steps */
const steps=(q,u)=>{const o=[q[0]];for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i],dx=b[0]-a[0],dy=b[1]-a[1];if(abs(dx)>1&&abs(dy)>1){const n=max(1,round(min(abs(dx),abs(dy))/u));for(let j=0;j<n;j++){o.push([a[0]+dx*(j+1)/n,a[1]+dy*j/n]);o.push([a[0]+dx*(j+1)/n,a[1]+dy*(j+1)/n])}}else o.push(b)}return clean(o)};
const siz=(q,s,t=s)=>q.map(([x,y])=>[x*s,y*t]),mov=(q,x,y)=>q.map(([a,b])=>[a+x,b+y]);
const rhomb=(a,b=a)=>[[0,-b],[a,0],[0,b],[-a,0]],octa=(a,b=a,c=.41)=>whole([[a*c,b],[a,b*c]]),hexa=(a,b,c=.5)=>whole([[a*c,b],[a,0]]);
/* lines laid inside an outline, one after another from the edge */
const lines=(g,q,l,k,out=1.4)=>{g.lineJoin='miter';g.miterLimit=4;if(k){way(g,q);g.strokeStyle=k;g.lineWidth=out*2;g.stroke()}g.save();way(g,q);g.clip();let s=0;l.map(([w,c])=>[s+=w,c]).reverse().forEach(([w,c])=>{way(g,q);g.strokeStyle=c;g.lineWidth=w*2;g.stroke()});g.restore()};
/* small lozenges or squares, set in a row d inside an outline */
const pearls=(g,q,d,st,r,cs)=>{const n=q.length;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1]),m=max(1,round(l/st)),tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l;for(let j=0;j<m;j++){const t=(j+.5)*l/m,x=a[0]+tx*t-ty*d,y=a[1]+ty*t+tx*d;g.fillStyle=cs[j%cs.length];g.beginPath();g.moveTo(x,y-r);g.lineTo(x+r,y);g.lineTo(x,y+r);g.lineTo(x-r,y);g.fill()}}};
/* latch hooks standing on the sides of an outline; a side with a point in its middle counts as one */
const latch=(g,q,st,h,c,k,lw=2,open=.52)=>{q=q.filter((b,i)=>{const a=q[(i+q.length-1)%q.length],c=q[(i+1)%q.length];return abs((b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]))>.5});for(const[f,w]of[[k,lw+1.7],[c,lw]]){g.strokeStyle=f;g.lineWidth=w;g.lineJoin='miter';g.lineCap='butt';g.beginPath();const n=q.length;for(let i=0;i<n;i++){const a=q[i],b=q[(i+1)%n],l=hypot(b[0]-a[0],b[1]-a[1]),m=round(l/st);if(!m||(l<36&&n>8))continue;const tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l;for(let j=0;j<m;j++){const t=(j+.5)*l/m,x=a[0]+tx*t,y=a[1]+ty*t,mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,flat=abs(tx)<.05||abs(ty)<.05,e=flat?(t<l/2?-1:1):(abs(ty)*0+(b[1]*b[1]>a[1]*a[1]?1:-1)),Q=(u,v)=>[x+ty*u+tx*v*e,y-tx*u+ty*v*e];g.moveTo(...Q(-1,0));g.lineTo(...Q(h,0));g.lineTo(...Q(h,st*open));g.lineTo(...Q(h*.5,st*open))}}g.stroke()}};
const stem=(g,q,c,k,w=1.5)=>{g.lineJoin='miter';g.lineCap='butt';for(const[f,z]of[[k,w+1.5],[c,w]]){g.strokeStyle=f;g.lineWidth=z;g.beginPath();q.forEach((a,i)=>i?g.lineTo(a[0],a[1]):g.moveTo(a[0],a[1]));g.stroke()}};
/* dyes in the roles a flower needs */
const role=(p,v)=>{const i=ivory(p);return[[p.a,p.b,i],[p.b,p.a,p.d],[p.c,i,p.b],[i,p.b,p.c],[p.a,p.c,p.b],[p.b,i,p.c],[p.c,p.a,p.d]][v%7]};
/* ---- flowers, all of straight lines; they look up, or along rot when it is given (0 = to the right) ---- */
const FAN=(n,R,r0,sp,b)=>{const o=[];for(let i=-n;i<=n;i++){const z=R*(1-.13*(i/n)**2),s=sp/n,a=i*s,e=(t,q)=>[sin(t)*q,-cos(t)*q];if(i>-n)o.push(e(a-s/2,r0*(1-.1*(i/n)**2)));o.push(e(a-s*.3,z*.93),e(a,z),e(a+s*.3,z*.93))}return[...o,[b*.55,b*.6],[0,b],[-b*.55,b*.6]]};
const F1=FAN(4,1,.8,1.86,.5),F2=FAN(3,.66,.5,1.5,.34),F3=FAN(1,.36,.2,.8,.22),F0=FAN(2,1,.62,1.25,.5),FB=FAN(1,1,.55,.75,.55);
const lily=(g,x,y,r,rot,p,v=0)=>{const[A,B,C]=role(p,v),I=ivory(p);g.save();g.translate(x,y);g.rotate(rot+PI/2);
 for(const s of[-1,1])po(g,[[0,.42],[.5,.66],[.95,.5],[1.24,.12],[1.2,-.2],[1.02,.06],[.74,.24],[.3,.26]].map(([a,b])=>[a*r*s,b*r]),p.s,p.k,.8);
 if(r>11)for(const s of[-1,1])po(g,[[.24,.45],[.55,.55],[.86,.42],[1.08,.12],[.7,.35]].map(([a,b])=>[a*r*s,b*r]),T(p.s,.08));
 po(g,siz(F1,r),T(A,-.09),p.k,.9);po(g,siz(F1,r*.88),A);po(g,siz(F2,r),T(B,-.05),p.k,.7);if(r>9)po(g,siz(F2,r*.8),T(B,.05));po(g,siz(F3,r*1.05),C,p.k,.6);if(r>9)po(g,mov(rhomb(r*.085,r*.13),0,-r*.08),I===C?p.b:I);
 if(r>12)for(const a of[-1.32,-.86,-.44,0,.44,.86,1.32])po(g,mov(rhomb(r*.04),sin(a)*r*.765,-cos(a)*r*.765),B===I?p.k:I);
 po(g,[[-.3,.34],[0,.2],[.3,.34],[.16,.62],[0,.78],[-.16,.62]].map(([a,b])=>[a*r,b*r]),p.t2,p.k,.7);g.restore()};
const rose=(g,x,y,r,p,v=0,n=8,rot=0)=>{const[A,B,C]=role(p,v),I=ivory(p),w=PI/n;g.save();g.translate(x,y);g.rotate(rot);const at=(a,q)=>[sin(a)*q*r,-cos(a)*q*r];
 const ring=(R,r0,off)=>{const q=[];for(let i=0;i<n;i++){const a=(2*i+off)*w;q.push(at(a-w,r0),at(a-w*.62,R*.95),at(a-w*.2,R),at(a+w*.2,R),at(a+w*.62,R*.95))}return q};
 po(g,ring(1,.74,0),T(A,-.08),p.k,.9);if(r>5)po(g,ring(.9,.66,0),A);if(r>8){po(g,ring(.62,.44,1),T(B,-.05),p.k,.6);po(g,ring(.52,.36,1),B)}else po(g,ring(.5,.4,0),B,p.k,.4);
 po(g,octa(r*.27),C,p.k,.6);if(r>6)po(g,rhomb(r*.14),I===C?B:I);if(r>10)for(let i=0;i<n;i++)po(g,mov(rhomb(r*.045),...at(2*i*w,.76)),B);g.restore()};
/* a small open flower of four or five blunt petals */
const daisy=(g,x,y,r,c,m,k,n=5,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);for(const[e,f]of[[.8,k],[0,c]]){g.fillStyle=f;for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n);const w=r*2/n+.15*r;g.beginPath();g.moveTo(-w*.35-e*.6,0);g.lineTo(-w*.75-e,-r*.72);g.lineTo(-w*.3-e*.4,-r-e);g.lineTo(w*.3+e*.4,-r-e);g.lineTo(w*.75+e,-r*.72);g.lineTo(w*.35+e*.6,0);g.fill();g.restore()}}po(g,octa(r*.32),m,k,r>4?.45:.2);g.restore()};
/* a toothed leaf on a bent spine */
const blade=(g,x,y,l,rot,bd,c,k,c2)=>{const N=l>30?6:l>16?4:3,w=l*.17+.5,S=t=>[l*t,bd*l*(t*t-.5*t)],U=[],D=[];for(let i=0;i<N;i++){const t=i/N,e=(i+.82)/N,W=t=>w*(.35+sin(PI*min(1,t*.86+.08))),a=S(t),b=S(e);U.push([a[0],a[1]-W(t)*.6],[b[0],b[1]-W(e)]);D.push([a[0],a[1]+W(t)*.6],[b[0],b[1]+W(e)])}
 g.save();g.translate(x,y);g.rotate(rot);const q=[...U,S(1.08),...D.reverse()];po(g,q,c,k,.8);if(l>9){const m=l>18?.5:.42,R=[];for(let i=0;i<=5;i++)R.push([i/5*.86+.07]);po(g,[...R.map(([t])=>{const s=S(t);return[s[0],s[1]-w*m*sin(PI*t)]}),...R.reverse().map(([t])=>{const s=S(t);return[s[0],s[1]+w*m*sin(PI*t)]})],c2||T(c,.08));g.beginPath();for(let i=0;i<=4;i++){const s=S(i*.22);i?g.lineTo(s[0],s[1]):g.moveTo(s[0]-1,s[1])}g.strokeStyle=k;g.lineWidth=max(.5,l*.022);g.stroke()}g.restore()};
/* a bud, or a tulip */
const bud=(g,x,y,r,rot,p,c,c2)=>{g.save();g.translate(x,y);g.rotate(rot+PI/2);po(g,siz(FB,r),c,p.k,.7);if(r>4)po(g,siz(FB,r*.52),c2||ivory(p));po(g,[[-.42,.2],[0,.05],[.42,.2],[.2,.62],[-.2,.62]].map(([a,b])=>[a*r,b*r]),p.s,p.k,.5);g.restore()};

/* ---- sow motifs over what a block leaves open, in one quarter; first those placed by hand ---- */
const sow=(X,Y,block,put,kinds,o={})=>{X=ceil(X)+1;Y=ceil(Y)+1;const R=rng(o.seed||4),a=new Uint8Array(X*Y),low=[],top=[],nod=[],b=ctx(cnv(X,Y));if(block){block(b);const d=b.getImageData(0,0,X,Y).data;for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>90?0:1}
 const a0=a.slice(),at=(x,y,A=a)=>{x=floor(abs(x));y=floor(abs(y));return x>=X||y>=Y?0:A[y*X+x]},mark=(x,y,r)=>{for(let j=max(0,floor(y-r));j<=min(Y-1,y+r);j++)for(let i=max(0,floor(x-r));i<=min(X-1,x+r);i++)if((i-x)**2+(j-y)**2<=r*r)a[j*X+i]=1};
 const free=(x,y,r)=>{if(at(x,y))return 0;for(const[q,n]of r>6?[[1,18],[.55,9]]:[[1,9]])for(let i=0;i<n;i++)if(at(x+r*q*cos(i*TAU/n),y+r*q*sin(i*TAU/n)))return 0;return 1};
 for(const[x,y,r,f,node]of put||[]){mark(x,y,r);if(node!==0)nod.push([x,y,r]);top.push(f)}
 for(const k of kinds){const m={};for(let i=0,N=X*Y/(k.n||60);i<N;i++){let x=R()*X,y=R()*Y,ax=0;const z=floor(R()*840),G=k.gap??1.5;if(x<k.r+G){if(x>k.r*.5||k.off)continue;x=0;ax=1}if(y<k.r+G){if(y>k.r*.5||k.off)continue;y=0;ax|=2}if(!free(x,y,k.r+G))continue;if(k.sp){const I=floor(x/k.sp)+1,J=floor(y/k.sp)+1;let bad=0;for(let c=-1;c<2&&!bad;c++)for(let d=-1;d<2&&!bad;d++){const l=m[(J+d)*999+I+c];if(l&&l.some(e=>hypot(e[0]-x,e[1]-y)<k.sp))bad=1}if(bad)continue;(m[J*999+I]||(m[J*999+I]=[])).push([x,y])}mark(x,y,k.r+G*.4);if(k.node)nod.push([x,y,k.r]);(k.low?low:top).push(g=>k.fn(g,x,y,z,ax))}}
 if(o.vine){const done=new Set();nod.forEach((m,i)=>{nod.map((n,j)=>[hypot(n[0]-m[0],n[1]-m[1]),j]).filter(e=>e[1]!=i&&e[0]<(o.reach||80)).sort((p,q)=>p[0]-q[0]).slice(0,o.arms||2).forEach(([,j])=>{const id=min(i,j)*999+max(i,j);if(done.has(id))return;const n=nod[j],dx=n[0]-m[0],dy=n[1]-m[1],s=min(abs(dx),abs(dy)),e=[m[0]+Math.sign(dx)*s,m[1]+Math.sign(dy)*s],q=[m,e,n];for(let t=0;t<=12;t++){const[c,d,f]=t<6?[m,e,t/6]:[e,n,(t-6)/6];if(at(c[0]+(d[0]-c[0])*f,c[1]+(d[1]-c[1])*f,a0))return}done.add(id);low.push(g=>stem(g,q,o.vine,o.k,o.vw||1.3))})})}
 return[...low,...top]};
const ring=(I,O,pad=8)=>b=>{b.fillStyle='#000';b.strokeStyle='#000';b.lineJoin='miter';if(O){way(b,O);b.fill();b.globalCompositeOperation='destination-out';b.lineWidth=pad*2;b.stroke()}else b.fillRect(0,0,3000,3000);b.globalCompositeOperation='destination-out';if(I&&I.length)for(const q of I[0][0].length?I:[I]){way(b,q);b.fill();b.lineWidth=pad*2;b.stroke()}};
function*run(g,l,n=90){for(let i=0;i<l.length;i++){l[i](g);if(i%n==n-1)yield}}
function*quarters(g,cx,cy,w,h,l){for(const sx of[1,-1])for(const sy of[1,-1]){if((sx>0?w-cx:cx)<=0||(sy>0?h-cy:cy)<=0)continue;g.save();g.translate(cx,cy);g.scale(sx,sy);yield*run(g,l);g.restore();yield}}
/* the long way of the carpet lies along the long side of the sheet, in the measure of the centre */
function*lay(g,w,h,o,fn){const s=o.L<140?max(.55,o.L/162):1;g.save();g.scale(s,s);w/=s;h/=s;let cx=o.cx/s,cy=o.cy/s;const all=entire(o,w),r=all?RIM:0;if(h>w){g.transform(0,1,1,0,0,0);[w,h,cx,cy]=[h,w,cy,cx]}yield*fn(w,h,cx,cy,max(cx,w-cx)-r,max(cy,h-cy)-r,all);g.restore();yield}
/* uneven dye */
const abrash=(g,w,h,c,sd=3,am=.03,big=.1)=>{const R=rng(sd);let d=0,to=0;for(let y=0;y<h;){const e=1.3+R()*3.6;if(R()<big)to=(R()*2-1)*am;d+=(to-d)*.35;g.fillStyle=T(c,round((d+(R()-.5)*am*.3)*250)/250);g.fillRect(-2,y,w+4,e+.4);y+=e}};
const floorOf=(g,w,h,c,d=.8,sd=3)=>{g.fillStyle=c;g.fillRect(0,0,w,h);under(g,0,0,w,h,{t:T(c,.03),u:T(c,-.03)},sd,d)};
const lay1=(g,cx,cy,w,h,q,c,sd=5,d=.8)=>{g.save();g.translate(cx,cy);way(g,q);g.fillStyle=c;g.fill();g.clip();under(g,-cx,-cy,w,h,{t:T(c,.035),u:T(c,-.035)},sd,d);g.restore()};
/* everything outside an outline */
const beyond=(g,cx,cy,w,h,q,c)=>{g.save();g.beginPath();g.rect(0,0,w,h);q.forEach(([x,y],i)=>i?g.lineTo(cx+x,cy+y):g.moveTo(cx+x,cy+y));g.closePath();g.fillStyle=c;g.fill('evenodd');g.clip('evenodd');under(g,0,0,w,h,{t:T(c,.035),u:T(c,-.035)},7,.8);g.restore()};
/* ---- border stripes across the end of the carpet: [width,kind,ground,colours] from the field outwards; only where a carpet is seen
   from its side: in the whole carpet and in the near piece they would stand on two sides only ---- */
const stripe=(kind,W,bg,v,p)=>{const[A,B,C]=role(p,v),I=ivory(p),k=p.k,H=kind=='main'?W*2.3:kind=='star'?W*1.1:kind=='bud'?W*1.5:kind=='pole'?W*2:W*1.05;
 return[H,cell(W+1,H+1,g=>{const a=W/2,b=H/2;g.fillStyle=bg;g.fillRect(-a-1,-b-1,W+2,H+2);
 if(kind=='main'){under(g,-a,-b,W,H,{t:T(bg,.04),u:T(bg,-.04)},3,.8);for(const s of[-1,1])stem(g,[[0,-b-1],[s*a*.62,-b+a*.62],[s*a*.62,-a*.5],[s*a*.2,0],[s*a*.62,a*.5],[s*a*.62,b-a*.62],[0,b+1]],p.s,k,1.5);for(const s of[-1,1])for(const t of[-1,1]){blade(g,s*a*.62,t*b*.56,a*.5,t>0?-PI/2+s*2.5:PI/2-s*2.5,.4,p.t2,k);bud(g,s*a*.78,t*a*.42,a*.15,t*PI/2,p,B,A)}
  lily(g,0,a*.08,a*.56,-PI/2,p,v);for(const t of[-1,1])rose(g,0,t*b,a*.46,p,v+2,8)}
 if(kind=='star')rose(g,0,0,a*.74,p,v,8);
 if(kind=='bud'){stem(g,[[-a*.5,-b-1],[-a*.5,-b*.6],[a*.5,b*.6],[a*.5,b+1]],p.s,k,.9);stem(g,[[-a*.5,b],[a*.5,b]],p.s,k,.9);rose(g,-a*.34,b*.5,a*.36,p,v,6);rose(g,a*.34,-b*.5,a*.36,p,v+1,6)}
 if(kind=='pole')for(let i=-3;i<4;i++)po(g,[[-a,i*b*.5],[a,(i-1.4)*b*.5],[a,(i-.9)*b*.5],[-a,(i+.5)*b*.5]],[A,B][abs(i)%2]);
 if(kind=='tooth'){po(g,[[-a-1,-b-1],[-a*.4,-b-1],[-a*.4,-b*.5],[a*.5,-b*.5],[a*.5,b*.5],[-a*.4,b*.5],[-a*.4,b+1],[-a-1,b+1]],A);po(g,[[-a*.7,-b*.2],[a*.1,-b*.2],[a*.1,b*.2],[-a*.7,b*.2]],B)}
 if(kind=='dot')po(g,rhomb(a*.62,b*.62),A)})]};
function*ends(g,w,h,cx,cy,D,list,p,from=0){if(abs(cx-w/2)<1)return;for(const s of[1,-1]){if(s>0?w-cx<D:cx<D)continue;let x=D;const lim=s>0?w-cx:cx;for(let n=0;x<lim;n++){const[W,kind,bg,v]=list[n%list.length];if(!kind){g.fillStyle=bg;g.fillRect(cx+s*x-(s<0?W:0),0,W+.3,h)}else{const[H,c]=stripe(kind,W,bg||p.d,v||0,p),y1=max(cy,h-cy);for(let y=kind=='main'?0:H/2;y<y1+H;y+=H){c.lay(g,cx+s*(x+W/2),cy+y,s);if(y)c.lay(g,cx+s*(x+W/2),cy-y,s,-1)}}x+=W;if(kind)yield}}}
/* the usual set: threads, guard, great stripe, guard */
const suite=(p,bg,g2,m=44,v=0)=>[[1.4,0,p.k],[6,'tooth',p.k,v],[1.2,0,p.k],[13,'bud',g2,v+1],[1.2,0,p.k],[3.6,'pole',p.k,v],[1.4,0,p.k],[m,'main',bg,v],[1.4,0,p.k],[3.6,'pole',p.k,v],[1.2,0,p.k],[13,'bud',g2,v+1],[1.2,0,p.k],[6,'tooth',p.k,v]];
const wool=(f,g,d,a,b,c,s,t2,i,k)=>({k:k||T(f,-.16,.7),f,g,t:T(g,.04),u:T(g,-.05),d,a,b,c,s,t2,i});
const NIL=o=>()=>{};

/* ================= 1. Gorevan: the great stepped star ================= */
{const OCTO=[[0,236],[34,236],[62,208],[98,208],[98,176],[128,176],[152,152],[152,132],[186,132],[214,104],[214,66],[194,66],[194,44],[226,44],[258,12],[258,0]],
 SUN=[[0,250],[58,176],[142,176],[142,142],[176,142],[176,62],[252,0]],
 LONG=[[0,220],[50,220],[80,190],[80,166],[134,166],[166,134],[166,104],[198,104],[198,62],[236,62],[236,36],[266,36],[286,16],[286,0]],
 SQ=[[0,200],[40,200],[40,176],[104,176],[136,144],[136,112],[176,112],[176,70],[206,40],[206,0]];
designs['gorevan-star']={fa:'ستاره گوراوان',en:'Gorevan great star',from:'Heris',tone:['red','ivory','blue','copper'],
dyes:[wool('#7A1712','#A92A1E','#14264A','#E2B36A','#1F3A66','#5E93A8','#7E8A4A','#C97A3A','#F3E4C4','#1A0C10'),
 wool('#5C1A14','#EADBB8','#17305A','#C4452B','#A32A20','#3F7C96','#5F7A45','#C98B3E','#F6EBD0','#22130F'),
 wool('#143A5E','#3D7FA8','#9E2B20','#EBC67E','#A32C22','#17325A','#22536E','#8FC0C6','#F4E8CC','#0E1826'),
 wool('#70300F','#BE6428','#20303F','#F0D29A','#8E2318','#2C6672','#5C5A2A','#E39A4C','#F7E8C8','#20110A')],
draw:function*(g,w,h,p,o){const v=o.v;yield*lay(g,w,h,o,function*(w,h,cx,cy,X,Y,all){const I=ivory(p),Q=whole(steps([OCTO,SUN,LONG,SQ][v],[7,8,6,7][v])),tip=[258,252,286,206][v],star=p.d,cor=[I,p.d,p.d,0][v],sp={...p,s:v==1?p.t2:p.s};
 const inP=v==0||v==2||v==3?{...p,a:I,b:p.a,c:p.c}:{...p,a:I,b:p.a,c:p.t2};
 floorOf(g,w,h,p.g);const B=v==3?abs(cx-w/2)<1?X+6:300:max(470,X-104);
 const C=cor?whole(steps(v==1?[[0,310],[250,310],[250,210],[318,210],[318,150],[B-88,90],[B-34,36],[B-8,36],[B-8,0]]:[[0,300],[210,300],[300,210],[300,170],[338,170],[B-60,70],[B-60,40],[B-8,40],[B-8,0]],9)):null;
 // the open field with a few great flowers on broken stems
 const pen=v==3?272:tip+46;
 const put=v==3?[[250,96,26,g=>lily(g,250,96,21,.7,p,2)],[258,46,13,g=>rose(g,258,46,11,p,3)]]:[[tip+38,0,34,g=>{po(g,mov(octa(33,27),tip+34,0),p.k);po(g,mov(octa(31,25),tip+34,0),p.a);po(g,mov(octa(28.5,22.5),tip+34,0),p.k);po(g,mov(octa(27.5,21.5),tip+34,0),v==1?p.b:p.d);lily(g,tip+31,0,14,0,inP,1)}],[tip+30,72,24,g=>lily(g,tip+30,72,21,.55,p,v==1?0:2)],[tip+78,40,14,g=>rose(g,tip+78,40,12,p,1)],[tip-10,118,15,g=>rose(g,tip-10,118,14,p,3)],[tip+110,0,24,g=>lily(g,tip+108,0,20,0,p,v==1?1:0)]];
 yield;const kinds=[{r:17,n:90,sp:70,gap:5,node:1,fn:(g,x,y,z)=>z%2?lily(g,x,y,15,atan2(y,x),p,z%3):rose(g,x,y,14,p,z%4)},{r:8,n:50,sp:34,gap:3.5,node:1,fn:(g,x,y,z)=>rose(g,x,y,7.4,p,z%4,6)},{r:6.5,n:22,sp:15,gap:2.4,off:1,fn:(g,x,y,z)=>{const a=atan2(y,x)+(z%5-2)*.5;blade(g,x-cos(a)*7,y-sin(a)*7,13,a,z%2?.7:-.7,[p.s,p.t2,p.s][z%3],p.k)}},{r:3,n:16,sp:11,gap:2.4,fn:(g,x,y,z)=>daisy(g,x,y,2.9,[p.a,p.c,I][z%3],p.b,p.k,4)}];
 yield*quarters(g,cx,cy,w,h,sow(min(X,B),Y,b=>{ring([Q],C,7)(b);if(v==3)b.clearRect(B-6,0,999,999)},put,kinds,{seed:5+v,vine:p.s,k:p.k,reach:84}));yield;
 if(C){beyond(g,cx,cy,w,h,C,cor);const cp=v==0?{...p,a:p.g,b:p.d,c:p.c,i:p.i}:inP;yield*quarters(g,cx,cy,w,h,sow(X,Y,ring([C],0,8),[],[{...kinds[0],sp:52,n:40,fn:(g,x,y,z)=>z%2?lily(g,x,y,15,atan2(-y,-x),cp,z%3):rose(g,x,y,14,cp,z%4)},{...kinds[1],fn:(g,x,y,z)=>rose(g,x,y,7.4,cp,z%3,6)},{...kinds[2],fn:(g,x,y,z)=>blade(g,x-5,y-5,13,.8,z%2?.7:-.7,z%3?p.s:p.t2,p.k)},{...kinds[3],fn:(g,x,y,z)=>daisy(g,x,y,2.9,z%2?cp.a:cp.b,cp.c,p.k,4)}],{seed:9,vine:p.s,k:p.k}));
  g.save();g.translate(cx,cy);lines(g,C,[[2.6,p.a],[1.1,p.k],[3.4,v==0?p.d:v==1?p.b:I],[1.1,p.k]],p.k);g.restore();yield}
 // the star
 lay1(g,cx,cy,w,h,Q,star,4);const core=whole(steps(v==1?[[0,142],[52,142],[96,98],[134,60],[154,34],[154,0]]:v==3?[[0,128],[44,128],[72,100],[100,100],[100,66],[128,38],[128,0]]:[[0,148],[46,148],[72,122],[110,122],[110,76],[146,40],[146,0]],7));
 const lob=v==0?[[206,0,28,0],[172,92,23,.5],[112,152,22,1.1],[0,196,22,PI/2]]:v==1?[[204,0,25,0],[140,108,22,.75],[0,196,26,PI/2],[78,134,13,1]]:v==2?[[222,0,29,0],[186,40,13,.4],[164,82,19,.6],[118,142,19,.8],[0,186,20,PI/2]]:[[168,0,19,0],[140,82,19,.6],[76,140,19,1],[0,164,18,PI/2]];
 yield*quarters(g,cx,cy,w,h,sow(X,Y,ring([core],Q,13),lob.map(([x,y,r,a],i)=>[x,y,r+3,g=>i%2&&r<18?rose(g,x,y,r,inP,3):lily(g,x,y,r,a,inP,i%2?2:0)]),[{...kinds[1],r:6,sp:24,fn:(g,x,y,z)=>rose(g,x,y,5.6,inP,z%4,6)},{...kinds[2],sp:12,fn:(g,x,y,z)=>blade(g,x-4,y-4,11,.8,z%2?.7:-.7,z%2?p.s:p.t2,p.k)},{...kinds[3],fn:(g,x,y,z)=>daisy(g,x,y,2.7,z%2?p.a:p.c,I,p.k,4)}],{seed:3,vine:p.t2,k:p.k,reach:70}));
 g.save();g.translate(cx,cy);lines(g,Q,[[1,p.k],[3.4,v==1?p.a:p.a],[1.2,p.k],[4.4,v==1?I:p.b],[1.2,p.k],[1.2,v==1?p.t2:I],[.8,p.k]],p.k,2);pearls(g,Q,8.2-.3,7,1.2,[v==1?p.b:I]);
 g.restore();lay1(g,cx,cy,w,h,core,v==1?p.g:p.b,6);yield*quarters(g,cx,cy,w,h,sow(180,170,ring([],core,8),[],kinds.map(k=>({...k,sp:(k.sp||0)*.8})),{seed:2,vine:p.s,k:p.k}));g.save();g.translate(cx,cy);lines(g,core,[[2.4,p.a],[1,p.k],[1.6,I],[1,p.k]],p.k);g.restore();yield;
 yield*ends(g,w,h,cx,cy,B,suite(p,v==1?p.d:v==3?p.d:v==2?p.d:p.d,v==1?p.b:v==3?I:p.b,v==3?60:46,0),v==3?{...p,a:I,b:p.b,c:p.t2}:inP)})}}}

/* ================= 2. Serapi: an open ground, a medallion on a pole with anchor pendants ================= */
{const Q0=[[0,196],[30,196],[30,176],[74,176],[112,138],[150,138],[150,98],[178,70],[204,70],[204,34],[224,14],[224,0]],
 Q1=[[0,150],[118,150],[176,92],[196,92],[196,60],[232,24],[232,0]],
 Q2=[[0,228],[48,180],[92,180],[92,152],[132,152],[160,124],[160,86],[190,86],[190,46],[214,46],[214,0]],
 Q3=[[0,176],[60,176],[60,154],[108,154],[142,120],[142,92],[178,92],[198,72],[198,36],[212,36],[212,0]];
/* the anchor looks to the right, its foot at 0,0; k is its size */
const ANC=[[0,5],[30,5],[30,20],[20,30],[2,30],[-8,40],[-8,52],[24,52],[50,26],[50,16],[62,16],[62,8],[72,0]];
const anchor=(g,x,y,k,rot,p,f,e,v)=>{const q=[...ANC,...[...ANC].reverse().map(([a,b])=>[a,-b])].map(([a,b])=>[a*k,b*k]);g.save();g.translate(x,y);g.rotate(rot);way(g,q);g.fillStyle=f;g.fill();lines(g,clean(q),[[2,e],[1,p.k]],p.k,1.8);lily(g,46*k,0,11*k,0,p,v);for(const s of[-1,1]){daisy(g,30*k,s*36*k,3.6*k,e,p.b,p.k,5);daisy(g,10*k,s*43*k,2.8*k,e,p.b,p.k,4);rose(g,14*k,s*-0,0.01,p)}g.restore()};
designs['serapi-anchor']={fa:'لنگر سراپی',en:'Serapi anchor medallion',from:'Heris',tone:['gold','turquoise','copper','green'],
dyes:[wool('#5A3414','#CFA469','#1C3155','#F1DFB6','#A23A22','#3F6F88','#6C6B38','#8A4A26','#F6E9CB','#1E130E'),
 wool('#0F4650','#3F9AA0','#A33A24','#F0DDB2','#1C3F5C','#D98A3C','#1F5F62','#A6CFC0','#F7EBCD','#0D1E24'),
 wool('#74301C','#C4674A','#F0E0BC','#22395C','#8E2A1C','#4E8A94','#5D5C34','#EBC48C','#F8ECD2','#22100D'),
 wool('#30431F','#8C9C62','#4A1C30','#F0E1B8','#A33F2A','#2E5670','#4C5A2C','#D9A24E','#F6EBCE','#16190E')],
draw:function*(g,w,h,p,o){const v=o.v;yield*lay(g,w,h,o,function*(w,h,cx,cy,X,Y,all){const I=ivory(p),Q=whole(steps([Q0,Q1,Q2,Q3][v],[6,5,7,6][v])),tip=[224,232,214,212][v],bed=p.d,ip=v==2?{...p,a:p.b,b:I,c:p.a}:{...p,a:I,b:p.b,c:p.c};
 abrash(g,w,h,p.g,4+v,.022,.12);under(g,0,0,w,h,p,3,.55);yield;
 const B=v==3?abs(cx-w/2)<1?X+7:322:max(476,X-100),C=v==3?null:whole(steps(v==1?[[0,280],[264,280],[264,150],[B-120,150],[B-60,90],[B-60,48],[B-8,48],[B-8,0]]:v==2?[[0,310],[246,310],[246,196],[290,152],[330,152],[330,112],[400,112],[B-46,58],[B-8,58],[B-8,0]]:[[0,330],[220,330],[B-86,70],[B-40,70],[B-40,32],[B-8,32],[B-8,0]],8));
 const L=(x,y,r,a,c)=>[x,y,r*1.15,g=>lily(g,x,y,r,a,p,c)],S=(x,y,r,c)=>[x,y,r+2,g=>rose(g,x,y,r,p,c)],Bl=(x,y,l,a,b,f)=>[x+cos(a)*l/2,y+sin(a)*l/2,l*.34,g=>blade(g,x,y,l,a,b,f,p.k),0];
 const keep=[tip+48,0,54,NIL(),0],far=[[tip+116,0,30,g=>lily(g,tip+112,0,25,0,p,0)],[tip+168,0,14,g=>rose(g,tip+168,0,12,p,1)]];
 const put=[keep,...(v==0?[L(262,92,25,.5,2),S(316,52,15,1),L(204,132,20,1.1,0),S(356,34,11,3),Bl(236,60,24,.5,.7,p.s),Bl(292,86,24,-.5,-.7,p.t2),...far]:v==1?[L(276,84,24,.2,1),S(236,112,15,0),S(330,60,13,3),L(212,150,18,1.2,2),Bl(300,112,26,-.3,.7,p.s),Bl(330,86,24,.9,-.7,p.t2),...far]:v==2?[S(248,62,15,1),L(284,104,24,.6,2),S(228,110,12,3),L(196,140,20,1,0),Bl(300,64,24,-.1,.8,p.s),Bl(248,136,22,-.4,.7,p.t2),...far]:[S(244,72,15,1),L(272,120,24,.7,2),S(206,132,13,0)])];
 yield*quarters(g,cx,cy,w,h,sow(min(X,B),Y,b=>{ring(Q,C,9)(b);if(v==3)b.clearRect(B-7,0,999,999)},put,[{r:18,n:200,sp:96,gap:10,node:1,fn:(g,x,y,z)=>lily(g,x,y,17,atan2(y,x),p,z%3)},{r:9,n:120,sp:62,gap:9,node:1,fn:(g,x,y,z)=>rose(g,x,y,8.4,p,z%4,6)},{r:7,n:60,sp:34,gap:6,off:1,fn:(g,x,y,z)=>{const a=atan2(y,x)+(z%5-2)*.5;blade(g,x-cos(a)*8,y-sin(a)*8,16,a,z%2?.8:-.8,z%3?p.s:p.t2,p.k)}},{r:3,n:60,sp:27,gap:6,fn:(g,x,y,z)=>daisy(g,x,y,3,z%2?p.a:p.b,p.c,p.k,4)}],{seed:7+v,vine:p.s,k:p.k,reach:92,vw:1.7}));yield;
 if(C){const cc=v==1?p.b:v==2?p.a:p.b;beyond(g,cx,cy,w,h,C,cc);const cp={...p,a:I,b:v==0?p.d:p.d===I?p.b:p.d,c:p.c};if(v==2)cp.b=p.g;yield*quarters(g,cx,cy,w,h,sow(X,Y,ring(0,0),[],[],{seed:1}).concat(sow(X,Y,ring(C,0,9),[],[{r:17,n:40,sp:58,gap:5,node:1,fn:(g,x,y,z)=>lily(g,x,y,15,atan2(-y,-x),cp,z%2?0:2)},{r:8,n:40,sp:36,gap:4,node:1,fn:(g,x,y,z)=>rose(g,x,y,7.6,cp,z%3,6)},{r:6,n:30,sp:20,gap:3,off:1,fn:(g,x,y,z)=>blade(g,x-5,y-5,14,.8,z%2?.8:-.8,z%3?p.s:p.t2,p.k)}],{seed:12,vine:p.s,k:p.k})));g.save();g.translate(cx,cy);lines(g,C,[[3,I],[1.1,p.k],[2.4,v==0?p.d:v==1?p.c:p.b],[1,p.k]],p.k,1.8);g.restore();yield}
 // pole and anchors
 g.save();g.translate(cx,cy);const f=v==0?p.d:v==1?p.d:v==2?p.b:p.d,fe=v==2?I:p.a;for(const s of[0,PI]){anchor(g,cos(s)*(tip-4),0,1.02,s,ip,f,fe,0);const c=cos(s);po(g,rhomb(7,9).map(([a,b])=>[a+c*(tip+16),b]),v==2?p.a:p.b,p.k,1);}
 if(v==2)for(const a of[PI/2,-PI/2])anchor(g,0,sin(a)*224,1,a,ip,f,fe,0);g.restore();
 lay1(g,cx,cy,w,h,Q,bed,4);
 const core=whole(steps(v==1?[[0,112],[92,112],[140,64],[164,40],[164,0]]:[[0,138],[56,138],[100,94],[118,94],[118,60],[150,28],[150,0]],6));
 const lb=v==1?[[190,0,22,0],[161,73,10.5,.6],[60,132,14,1.2]]:v==0?[[184,0,24,0],[150,66,15,.5],[112,112,18,.8],[40,158,18,1.3]]:v==2?[[180,0,22,0],[164,64,14,.4],[124,122,19,.8],[0,184,24,PI/2]]:[[180,0,20,0],[164,56,14,.3],[106,126,18,.9],[0,156,16,PI/2]];
 yield*quarters(g,cx,cy,w,h,sow(X,Y,ring(core,Q,11),lb.map(([x,y,r,a],i)=>[x,y,r*1.1,g=>i==1&&v?rose(g,x,y,r*.94,ip,v==2?1:3):lily(g,x,y,r,a,ip,0)]),[{r:5,n:16,sp:22,gap:3,node:1,fn:(g,x,y,z)=>rose(g,x,y,5,ip,z%3,6)},{r:4.5,n:14,sp:13,gap:2,off:1,fn:(g,x,y,z)=>blade(g,x-4,y-3,10,.7,z%2?.8:-.8,z%2?p.s:p.t2,p.k)}],{seed:3,vine:v==2?p.s:p.t2,k:p.k,reach:80}));
 g.save();g.translate(cx,cy);lines(g,Q,[[1,p.k],[3.6,v==2?p.b:I],[1.1,p.k],[2.6,v==2?p.g:v==1?p.c:p.b],[1,p.k]],p.k,2);g.restore();
 lay1(g,cx,cy,w,h,core,v==1?p.b:v==2?p.b:p.b,6);const co={...p,a:I,b:v==1?p.d:p.g,c:p.c};yield*quarters(g,cx,cy,w,h,sow(170,150,ring(0,core,7),[[0,0,30,g=>lily(g,0,0,.1,0,p)],[84,0,22,g=>lily(g,82,0,20,0,co,0)],[0,82,22,g=>lily(g,0,80,20,PI/2,co,0)],[66,58,18,g=>rose(g,66,58,16,co,1)]],[{r:7,n:20,sp:30,gap:3,node:1,fn:(g,x,y,z)=>rose(g,x,y,6.6,co,z%3,6)},{r:5,n:14,sp:14,gap:2.4,off:1,fn:(g,x,y,z)=>blade(g,x-4,y-4,12,.8,z%2?.8:-.8,z%2?p.s:p.t2,p.k)}],{seed:5,vine:p.s,k:p.k}));
 g.save();g.translate(cx,cy);rose(g,0,0,30,co,0,8);lines(g,core,[[2.6,p.a],[1,p.k]],p.k);g.restore();yield;
 yield*ends(g,w,h,cx,cy,B,suite(p,v==2?p.b:p.d,v==0?p.g:v==3?p.b:p.b,v==3?64:46,0),v==2?{...p,a:I,b:p.c,c:p.g}:v==3?{...p,a:I,b:p.b,c:p.t2}:ip)})}}}

/* ================= 3. Zanjan and Khamseh villages: a trellis with one small bush in every opening ================= */
{const bush=(g,s,p,v,gr)=>{const I=ivory(p),[A,B,C]=role(p,v),k=p.k,S=p.s;g.save();g.scale(s,s);stem(g,[[0,30],[0,-20]],S,k,1.8);
 for(const e of[-1,1]){stem(g,[[0,20],[e*13,7],[e*13,0]],S,k,1.3);stem(g,[[0,5],[e*10,-6],[e*10,-12]],S,k,1.2);blade(g,0,26,13,-PI/2+e*1.35,e*.7,S,k);blade(g,0,12,10,-PI/2+e*.75,e*.7,p.t2,k);blade(g,0,-6,9,-PI/2+e*.7,e*.7,S,k);blade(g,e*13,5,8,-PI/2+e*1.2,e*.6,p.t2,k);rose(g,e*14,-4,5.4,p,v+1,6);bud(g,e*10.5,-15.5,4.4,-PI/2+e*.35,p,B,A)}
 po(g,[[-9,34],[-6,30],[6,30],[9,34],[4,37],[-4,37]],p.t2,k,.7);rose(g,0,-25,8.4,p,v,8);rose(g,0,4,3.6,p,v+3,6);g.restore()};
/* a stepped lath from node to node, with a light thread and pearls */
const lath=(g,a,b,p,c,c2,n=9)=>{for(const[f,z]of[[p.k,5.6],[c,4],[c2,1.3]]){g.strokeStyle=f;g.lineWidth=z;g.lineJoin='miter';g.beginPath();for(const s of[1,-1])for(const t of[1,-1]){g.moveTo(0,t*b);for(let i=0;i<n;i++){g.lineTo(s*a*(i+.5)/n,t*b*(1-i/n));g.lineTo(s*a*(i+.5)/n,t*b*(1-(i+1)/n));g.lineTo(s*a*(i+1)/n,t*b*(1-(i+1)/n))}}g.stroke()}};
designs['zanjan-bushes']={fa:'بته‌گل زنجان',en:'Zanjan trellis of bushes',from:'Zanjan',tone:['navy','saffron','pistachio','rose'],
dyes:[wool('#101B3E','#172A58','#0E1938','#E9D3A0','#B03A2C','#5E93B4','#6F8C5A','#C98A44','#F4E8CC','#080D1C'),
 wool('#6E3A08','#DE9A22','#B4701A','#8E2018','#F3DFA8','#1F4A5C','#4E6426','#B5481E','#F9EDCB','#2A1608'),
 wool('#2F4A20','#B9CB8C','#8DA862','#B0342E','#F4E9C4','#2F5B78','#4A7038','#D98C3A','#FAF1D6','#1A2612'),
 wool('#6A1F34','#D9909A','#7E1E38','#F6E5CC','#9C2440','#2F5E6A','#4F7048','#C97A6A','#FBEFDC','#2A0E18')],
draw:function*(g,w,h,p,o){const v=o.v,I=ivory(p),s=o.L<140?max(.6,o.L/162):1,{cx,cy}=o,all=entire(o,w),Xw=w/2-RIM,Yw=h/2-RIM;floorOf(g,w,h,p.g,.7);yield;
 // in the whole carpet a bush that would lose its crown or its pot leaves its place to one flower
 const fits=(x,y,k)=>!all||abs(x-cx)+20*k<=Xw&&y+36*k<=cy+Yw&&y-33*k>=cy-Yw,one=(x,y)=>{const X=max(cx-Xw+9,min(cx+Xw-9,x)),Y=max(cy-Yw+10,min(cy+Yw-10,y));if(abs(X-x)<30&&abs(Y-y)<30)rose(g,X,Y,6.4,p,1,8)};
 if(v==0||v==3){const a=(v?40:46)*s,b=(v?48:54)*s,big=v==3,G=whole(steps([[0,b*5],[a*3,b*5],[a*3,b*3.98],[a*6,b*.98],[a*6,0]],12*s)),M=[0,1,2,3].map(n=>cell(a*2+8,b*2+8,g=>{bush(g,(v?.86:1)*s,big?p:{...p},[0,1,2,3][n])}));
  if(big){// a great stepped lozenge on a dark ground, cut along the trellis itself
   const H=[];for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2==0){const d=abs(i)+abs(j);if(d<=6&&abs(j)<=5){dia2(g,x,y,a+.3,b+.3);g.fillStyle=d<=2?p.b:p.d;g.fill();H.push(1)}}yield}
  const L=cell(a*2+8,b*2+8,g=>lath(g,a,b,p,big?p.c:T(p.g,.12),big?I:p.a,8)),D=big?[0,1,2,3].map(n=>cell(a*2+8,b*2+8,g=>bush(g,.86*s,{...p,a:I,b:T(p.g,.02),c:p.t2,s:T(p.s,.12),t2:T(p.t2,-.02)},[0,1,3,2][n]))):0;yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2==0){L.lay(g,x,y);const d=abs(i)+abs(j),n=big?d/2%4|0:((i+j)/2%4+4)%4;if(fits(x,y,big?.86:1))(big&&d<=6&&abs(j)<=5?D:M)[n].lay(g,x,y);else one(x,y)}yield;
  const N=cell(24*s,24*s,g=>{po(g,octa(8*s),p.k);po(g,octa(6.8*s),big?p.c:T(p.g,.12));rose(g,0,0,5.6*s,p,3,6)});for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)N.lay(g,x,y);
  if(big){// a pearled line round the lozenge
   const q=[];const t=[[0,5]];const pts=[];for(let i=0;i<=6;i++)pts.push(i);const E=[];for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2==0&&abs(i)+abs(j)<=6&&abs(j)<=5)for(const[u,z]of[[1,1],[1,-1],[-1,1],[-1,-1]])if(abs(i+u)+abs(j+z)>6||abs(j+z)>5)E.push([x+u*a,y,x,y+z*b]);for(const[f,z]of[[p.k,11],[p.a,8.6],[p.k,5.6],[p.b,4.2],[I,1.2]]){g.strokeStyle=f;g.lineWidth=z*s;g.lineCap='square';g.lineJoin='miter';g.beginPath();for(const[x0,y0,x1,y1]of E){g.moveTo(x0,y0);g.lineTo(x1,y1)}g.stroke()}for(const[x0,y0,x1,y1]of E){N.lay(g,x0,y0);N.lay(g,x1,y1)}}
 }else if(v==1){// long hexagons, one large bush in each
  const s=o.L<140?max(.6,o.L/162):all?.955:1,a=(all?50.7:52)*s,b=88*s,X6=whole([[0,60*s],[a,34*s]]),M=[0,1,2].map(n=>cell(a*2+10,124*s+6,g=>{way(g,X6);g.fillStyle=n==1?T(p.g,.04):n==2?T(p.g,-.03):p.g;g.fill();g.save();g.clip();under(g,-a-9,-70*s,a*2+18,140*s,{t:T(p.g,.075),u:T(p.g,-.07)},n+3,1);g.restore();lines(g,siz(X6,.93),[[1,p.d]],0);g.save();g.translate(0,2*s);bush(g,1.22*s,p,[0,2,0][n]);g.restore();for(const e of[-1,1]){daisy(g,e*38*s,-24*s,3.6*s,p.a,p.b,p.k,5);daisy(g,e*38*s,28*s,3.6*s,p.c,p.b,p.k,5)}lines(g,X6,[[1.9*s,p.a],[1*s,p.k],[1.4*s,p.b]],p.k,.8)}));yield;
  const W=a*2,Hh=94*s;for(const[i,j,x,y]of grid(cx,cy,w,h,W,Hh)){const e=((j%2)+2)%2;M[(((i-(j-e)/2-0)%3)+3)%3].lay(g,x+e*a,y)}yield;const N=cell(18*s,18*s,g=>{po(g,rhomb(7.6*s),p.k);po(g,rhomb(6.2*s),p.b);po(g,rhomb(3*s),p.a)});for(const[i,j,x,y]of grid(cx,cy,w,h,W,Hh)){const e=((j%2)+2)%2;N.lay(g,x+e*a,y-60*s);N.lay(g,x+e*a+a,y-34*s)}}
 else{// upright rows: a trellis of toothed leaves
  const a=all?Xw/7.5:66*s,b=all?Yw/4.5:76*s,M=[0,1,2,3].map(n=>cell(a*2,b+10,g=>{if(all)g.translate(0,-2);bush(g,(all?.95:1.02)*s,p,[0,2,4,1][n])})),K1=cell(a+30,b+30,g=>{for(const t of[-1,1]){for(const e of[-1,1]){blade(g,e*3*s,t*b*.5,30*s,e>0?-t*.62:PI+t*.62,e*t*-.5,p.s,p.k,p.t2===p.s?0:T(p.s,.1));}}});yield;
  const N=cell(40*s,40*s,g=>{for(let i=0;i<4;i++)blade(g,0,0,17*s,PI/4+i*PI/2,.3,p.s,p.k);rose(g,0,0,9.6*s,p,1,8)});
  const dg=g=>{for(const[f,z]of[[p.k,4.4],[T(p.g,-.16),2.8],[p.b,.9]]){g.strokeStyle=f;g.lineWidth=z*s;g.beginPath();for(const[i,j,x,y]of grid(cx,cy,w,h,a,b)){if((i+j)%2)continue;for(const u of[1,-1]){g.moveTo(x-u*a/2,y-b/2);g.lineTo(x-u*a*.2,y-b/2);}g.moveTo(x-a/2,y-b/2);g.lineTo(x+a/2,y-b/2);g.moveTo(x-a/2,y-b/2);g.lineTo(x-a/2,y+b/2);g.moveTo(x+a/2,y-b/2);g.lineTo(x+a/2,y+b/2);g.moveTo(x-a/2,y+b/2);g.lineTo(x+a/2,y+b/2)}g.stroke()}};
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2){g.fillStyle=T(p.g,-.055,1.05);g.fillRect(x-a/2,y-b/2,a,b)}yield;dg(g);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))M[((i+j)%2?1:0)+(((i-j)%4+4)%4>1?2:0)].lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))N.lay(g,x+a/2,y+b/2)}
 yield}};
function dia2(g,x,y,a,b){g.beginPath();g.moveTo(x,y-b);g.lineTo(x+a,y);g.lineTo(x,y+b);g.lineTo(x-a,y);g.closePath()}}

/* ================= 4. Farahan: gol-mina under a full round medallion ================= */
{/* daisies on a net of fine round stems, without a ground */
const net=(U,p,s,big=0)=>cell(U,U,g=>{const h=U/2,I=ivory(p);g.lineCap='round';for(const[c,z]of[[p.k,1.9*s],[p.s,1*s]]){g.strokeStyle=c;g.lineWidth=z;g.beginPath();for(const x of[-1,1])for(const y of[-1,1]){g.moveTo(0,0);g.quadraticCurveTo(x*h*.72,y*h*.12,x*h,y*h);g.moveTo(0,0);g.quadraticCurveTo(x*h*.12,y*h*.72,x*h,y*h)}g.stroke()}
 for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);for(const e of[-1,1]){leaf(g,h*.36,e*h*.13,h*.36,e*.75,e*.7,p,p.t2);leaf(g,h*.6,e*h*.33,h*.24,e*-.35,-e*.6,p,p.s)}rosette(g,h,0,(big?3.8:4.6)*s,6,p,0,i%2?1:2);g.restore()}
 for(const x of[-1,1])for(const y of[-1,1])rosette(g,x*h,y*h,(big?8.6:7)*s,8,{...p,a:p.b,b:p.a},0,0);rosette(g,0,0,(big?9.6:7.8)*s,big?10:8,{...p,a:I,b:p.c},0,0)});
const moon=(R,n,d)=>polar(R,t=>1-d+d*abs(cos(t*n/2))**.65,360);
designs['farahan-moon']={fa:'گل‌مینای فراهان',en:'Farahan full-moon gol-mina',from:'Farahan',tone:['green','ivory','navy','rose'],
dyes:[wool('#1E4632','#7FA67A','#F0E3C0','#E8D09A','#A83428','#2A4C74','#2F6248','#C98A46','#F8EED4','#10231A'),
 wool('#1C2F54','#EFE4C8','#1E3560','#B23A2E','#C98A3E','#3F7A98','#5D7F50','#7FA0A8','#FAF2DE','#141C2E'),
 wool('#141E46','#1D2F66','#A02A2A','#EAD29C','#C2452F','#5F97BC','#6E9468','#C99048','#F6EBCF','#080C20'),
 wool('#7A2438','#D88C90','#2C5A4C','#F7E8CE','#A02A40','#2F5E78','#4C7A54','#B8505C','#FDF3E2','#2C0F1A')],
draw:function*(g,w,h,p,o){const v=o.v,I=ivory(p),s=o.L<140?max(.55,o.L/162):1,{cx,cy}=o,X=max(cx,w-cx),Y=max(cy,h-cy),R=[232,206,196,224][v]*s;floorOf(g,w,h,p.g,.8);yield;
 const U=[50,44,54,46][v]*s,fp=v==1?{...p,a:p.b,b:p.a}:p,N=net(U,v==1?{...fp,i:'#C98A3E'}:fp,s*(v==2?1.08:1),v==2);yield;for(const[,,x,y]of grid(cx,cy,w,h,U,U))N.lay(g,x,y);yield;
 const disc=(x,y,r,n,dp,f,ls)=>{const O=moon(r,n,dp).map(([a,b])=>[a+x,b+y]);trace(g,O);g.fillStyle=f;g.fill();return O};
 const ip={0:{...p,a:p.b,b:p.g,c:p.c,s:p.s,i:'#C98A46'},1:{...p,a:I,b:p.b,c:p.c,s:p.t2,t2:p.s},2:{...p,a:p.a,b:p.g,c:p.c,s:p.t2,t2:p.a},3:{...p,a:p.a,b:p.b,c:p.t2,s:T(p.s,.14),t2:p.g}}[v];
 const halo=(x,y,r,n,dp,f,P0,wd,m)=>{// scalloped edge, a wreath of flowers, then the full moon
  const O=moon(r,n,dp);g.save();g.translate(x,y);trace(g,O);g.fillStyle=f[2];g.fill();bands(g,O,[[7*s,p.k],[5.4*s,m],[2.6*s,p.k],[1.2*s,I]]);const c1=r*(1-dp)-3*s;for(let i=0;i<n;i++){g.save();g.rotate(i*TAU/n);const q=r*TAU/n;for(const e of[-1,1]){leaf(g,e*2*s,-c1-2*s,q*.34,e>0?-.24:PI+.24,e*.5,P0,p.s);leaf(g,0,-c1-1*s,q*.2,-PI/2+e*.9,e*.6,P0,T(p.s,.08))}rosette(g,0,-c1-1.5*s,min(q*.13,r*dp*.62),6,{...p,a:I,b:p.a},0,0);g.restore()}for(const[z,c]of[[0,p.k],[1.2,f[0]],[wd,p.k],[wd+1.3,m],[wd+3.6,p.k],[wd+4.8,f[1]]])dot(g,0,0,c1-z*s,c);under(0,0,0,0,0,{t:T(f[1],.03),u:T(f[1],-.03)});g.save();g.beginPath();g.arc(0,0,c1-(wd+4.8)*s,0,TAU);g.clip();under(g,-r,-r,2*r,2*r,{t:T(f[1],.035),u:T(f[1],-.035)},5,.8);g.restore();
  const rm=c1-(wd/2+.6)*s,k=2*round(rm*PI/(wd*1.15*s)/1);for(let i=0;i<k;i++){g.save();g.rotate(i*TAU/k);g.translate(0,-rm);if(i%2){for(const e of[-1,1]){leaf(g,e*2*s,0,wd*.55*s,e>0?-.5:PI+.5,e*.8,P0,P0.s);leaf(g,e*2*s,0,wd*.45*s,e>0?.6:PI-.6,-e*.8,P0,P0.t2)}rosette(g,0,0,wd*.24*s,6,P0,0,1)}else{palmette(g,0,wd*.05*s,wd*.38*s,-PI/2,P0,0)}g.restore()}g.restore();return c1-(wd+4.8)*s};
 const wp=v==0?{...p,a:p.a,b:p.b,c:p.d}:v==1?{...p,a:p.b,b:p.d,c:p.c}:v==2?{...p,a:p.d,b:p.a,c:p.g,s:p.t2}:{...p,a:p.b,b:p.a,c:p.c};
 const fill=function*(x,y,r,P,u){const c=net(u,P,s*.96);g.save();g.beginPath();g.arc(x,y,r-1*s,0,TAU);g.clip();for(const[i,j,a,b]of grid(cx,cy,w,h,u,u))if(hypot(a-x,b-y)<r+u)c.lay(g,a,b);g.restore();yield};
 if(v==3){// smaller moons in the corners, whole
  for(const sx of[1,-1])for(const sy of[1,-1]){const x=cx+sx*376*s,y=cy+sy*192*s;if(x<-200*s||x>w+200*s)continue;const r=halo(x,y,118*s,20,.05,[p.a,p.b,p.d],wp,18,p.t2);yield*fill(x,y,r,{...p,a:I,b:p.a,c:p.c,s:T(p.g,-.03),t2:p.t2},46*s)}}
 if(v==2)for(const sx of[1,-1]){for(let n=1;n<4;n++){const x=cx+sx*n*330*s;if(x<-130*s||x>w+130*s)continue;const r=halo(x,cy,112*s,16,.06,[p.a,p.d,T(p.b,-.12)],wp,17,p.t2);yield*fill(x,cy,r,ip,54*s)}}
 const wd=[24,30,20,26][v],r=halo(cx,cy,R,[24,16,32,12][v],[.045,.07,.035,.09][v],v==1?[I,p.d,p.b]:v==3?[p.a,p.d,p.b]:v==0?[p.b,p.d,p.c]:[p.a,p.d,T(p.b,-.12)],v==1?wp:v==0?{...p,a:I,b:p.d===I?p.c:p.a,c:p.c,s:p.a,t2:p.t2}:wp,wd,v==1?p.c:p.a);yield*fill(cx,cy,r,ip,U);
 // pendants on the long axis and rays
 if(v!=2){const n=v==1?8:v==3?4:4;for(let i=0;i<n;i++){g.save();g.translate(cx,cy);g.rotate(i*TAU/n);const q=contour(13*s,17*s,3,.3,1.4).map(([a,b])=>[-b,a]);g.translate(R+22*s,0);trace(g,q);g.fillStyle=v==1?p.b:v==0?p.b:p.d;g.fill();bands(g,q,[[4*s,p.k],[2.6*s,v==1?I:p.a],[1,p.k]]);palmette(g,1*s,0,8.4*s,0,{...ip,a:I,b:v==1?p.c:p.a},0);g.restore()}}yield;
 if(v==0||v==1){const D=max(452*s,X-100*s),L2=suite(p,p.d,p.b,46,0).map(([a,b,c,d])=>[a*s,b,c,d]);yield*ends(g,w,h,cx,cy,D,L2,v==0?{...p,a:p.b,b:p.g,c:p.c}:{...p,a:I,b:p.b,c:p.c})}}}}

/* ================= 5. Kolyai: three latch-hook medallions on an uneven blue ================= */
{const comb=(g,s,c,k)=>{for(const[e,f]of[[.8,k],[0,c]]){g.fillStyle=f;for(let i=-2;i<3;i++)g.fillRect((i*3-1)*s-e,-6*s-e,2*s+2*e,7*s+2*e);g.fillRect(-7*s-e,-e,14*s+2*e,2.4*s+2*e);g.fillRect(-1*s-e,2*s-e,2*s+2*e,5*s+2*e)}};
designs['kolyai-hooks']={fa:'سه‌ترنج کلیایی',en:'Kolyai latch-hook medallions',from:'Kolyai',tone:['blue','turquoise','copper','purple'],
dyes:[wool('#123A6B','#2F6FB0','#8E2119','#F0DDB0','#C23A26','#16284E','#5F8C78','#DE9A3A','#F7EACB','#0B1428'),
 wool('#0C4A4C','#1F8583','#7A1C2A','#F1DCAC','#D0662C','#143A52','#8FB08A','#E0A83E','#F8EBCC','#08201F'),
 wool('#6E300C','#D2742A','#1C3560','#F4DFB2','#96241A','#2F7C84','#5E5A24','#F0B24A','#FAEDCF','#220F08'),
 wool('#381A4E','#6B3F86','#B0521E','#F0DAB0','#8E1D3E','#2A6A8A','#8E9A6A','#E6A93C','#F8EACC','#150A20')],
draw:function*(g,w,h,p,o){const v=o.v;yield*lay(g,w,h,o,function*(w,h,cx,cy,X,Y,all){const I=ivory(p);abrash(g,w,h,p.g,11+v,v==0?.055:.045,.16);under(g,0,0,w,h,p,3,.4);yield;
 const P0=[330,312,336,206][v],A=[whole([[0,112],[78,112],[146,18],[146,0]]),whole([[0,130],[20,130],[134,18],[134,0]]),whole([[0,108],[84,108],[84,84],[118,84],[118,54],[148,24],[148,0]]),whole([[0,92],[42,92],[86,48],[86,0]])][v],hk=[15,15,14,11][v],st=[17,17,16,13][v];
 const med=n=>cell(330,290,g=>{const c1=[p.d,p.c,p.b][n%3],c2=[p.a,I,p.a][n%3],c3=[p.b,p.d,p.c][n%3],c4=[p.c,p.b,p.d][n%3],q=A;latch(g,q,st,hk,n%2?p.a:v==2?p.d:I,p.k,2.3);way(g,q);g.fillStyle=c1;g.fill();lines(g,q,[[3.4,I],[1.2,p.k],[5,c3],[1.2,p.k],[2,p.t2],[1.1,p.k]],p.k,1.7);pearls(g,q,7,9,1.5,[I,p.t2]);
   const s=v==3?.62:1,q2=v==1?whole(steps([[0,82],[14,82],[88,8],[88,0]],10)):v==2?whole([[0,66],[62,66],[98,30],[98,0]]):siz(whole([[0,72],[40,72],[88,24],[88,0]]),s*(v==3?1:1));latch(g,q2,13*(v==3?.85:1),9.5*(v==3?.8:1),c2,p.k,1.8);way(g,q2);g.fillStyle=c2;g.fill();lines(g,q2,[[1.4,p.k],[3.2,c4],[1.1,p.k],[1.6,c2],[1,p.k]],p.k,1.2);if(v==1){const l=whole([[0,68.5],[8,68.5],[73.5,8],[73.5,0]]);pearls(g,l,0,9,3.2,[p.k,p.k]);pearls(g,l,0,9,2.4,[c3,c4])}else pearls(g,siz(q2,.835),v==3?.3:.6,v==3?7:9.5,v==3?2.3:3.6,[p.k,p.k]);if(v!=1)pearls(g,siz(q2,.835),v==3?.3:.6,v==3?7:9.5,v==3?1.5:2.7,[c3,c4===c3?p.t2:c4]);
   const q3=siz(q2,.72);way(g,q3);g.fillStyle=c4;g.fill();lines(g,q3,[[1.8,p.t2],[1,p.k]],p.k,1.1);const ip={...p,a:c2,b:c3===c4?p.t2:c3,c:p.t2};
   const z=s*(v==1?.92:1);rose(g,0,0,21*z,ip,0,8);for(const e of[-1,1]){lily(g,e*42*z,0,13*z,e>0?0:PI,ip,0);if(v!=1){for(const t of[-1,1])daisy(g,e*25*z,t*(v==2?30:33)*z,5.5*z,I,p.b,p.k,6)}else for(const t of[-1,1])daisy(g,e*20,t*24,4.6,I,p.b,p.k,5);daisy(g,0,e*(v==1?38:35)*z,5.5*z,p.t2,p.d,p.k,6)}
   // between the outer and the inner figure
   const mid=v==0?[[111,0,11],[98,42,7],[66,86,9],[30,92,6]]:v==1?[[108,0,9],[78,44,7],[46,76,7],[0,102,9]]:v==2?[[120,0,10],[100,56,9],[58,86,9],[20,86,7]]:[[66,0,6],[52,44,5.6],[22,70,5.6]];for(const sx of[-1,1])for(const sy of[-1,1])for(const[x,y,r]of mid){if((!x&&sx<0)||(!y&&sy<0))continue;rose(g,x*sx,y*sy,r,{...p,a:I,b:c3,c:p.t2},r>8?0:3,r>7?8:6)}});
 const M=[med(0),0,0];yield;M[1]=med(1);yield;M[2]=med(2);yield;
 // sparse village things in the open blue
 const cs=[];for(let n=0;all?n*P0+P0*.42<X:n*P0<X+200;n++)cs.push(n);const put=[]; const blk=b=>{b.fillStyle='#000';b.fillRect(0,0,3000,3000);b.globalCompositeOperation='destination-out';b.lineJoin='miter';for(const n of cs){way(b,mov(A,n*P0,0));b.fill();b.lineWidth=hk*2+7;b.stroke()}};
 yield*quarters(g,cx,cy,w,h,sow(X,Y,blk,put,[{r:12,n:70,sp:60,gap:4,fn:(g,x,y,z)=>rose(g,x,y,10.6,p,[0,1,3][z%3],8)},{r:8.5,n:40,sp:36,gap:4,fn:(g,x,y,z,ax)=>{g.save();g.translate(x,y);if(z%2)comb(g,1.05,[p.a,p.t2,p.b][z%3],p.k);else{po(g,rhomb(8.4),p.k);po(g,rhomb(7),[p.b,p.a,p.d][z%3]);po(g,rhomb(3.6),[p.a,p.b,p.t2][z%3])}g.restore()}},{r:3.4,n:34,sp:24,gap:4,fn:(g,x,y,z)=>daisy(g,x,y,3.4,z%2?p.a:p.t2,p.b,p.k,4)}],{seed:21+v}));yield;
 for(const n of cs)for(const e of n?[1,-1]:[1]){const x=cx+e*n*P0;if(x<-170||x>w+170)continue;M[n%3].lay(g,x,cy,e)}yield})}}}

/* ================= 6. Veramin: Shah-Abbasi sarrow, angular palmettes standing in columns ================= */
{const G1=FAN(6,1,.86,2,.55),G2=FAN(5,.8,.68,1.8,.42);
/* the great palmette of Veramin: a flaming shell, a pearled band, a lily in its heart and three buds over it */
const grand=(g,x,y,r,rot,p,v)=>{const I=ivory(p),k=p.k,[A,B,C]=[[I,p.b,p.d],[p.b,I,p.d],[p.a,p.d,p.b],[p.c,p.a,p.b],[p.d,p.a,p.b]][v%5];g.save();g.translate(x,y);g.rotate(rot+PI/2);
 for(const s of[-1,1]){stem(g,[[0,r*.9],[s*r*.5,r*1.1],[s*r*1.02,r*.72]],p.s,k,1.3);blade(g,s*r*.18,r*.84,r*1.25,s>0?-.32:PI+.32,-s*1.25,p.s,k);blade(g,s*r*.12,r*.98,r*.8,s>0?.42:PI-.42,s*.8,p.t2,k);bud(g,s*r*.5,-r*1.02,r*.17,-PI/2+s*.45,p,B,A)}
 bud(g,0,-r*1.2,r*.24,-PI/2,p,A===I?p.a:I,B);
 po(g,siz(G1,r),T(A,-.1),k,1);po(g,siz(G1,r*.92),A);po(g,siz(G2,r),k);po(g,siz(G2,r*.965),B);po(g,siz(G2,r*.86),T(B,-.05));for(let i=-5;i<=5;i++){const a=i*.345;po(g,mov(rhomb(r*.045,r*.06),sin(a)*r*.87,-cos(a)*r*.87),B===I?p.b:B)}
 po(g,siz(F1,r*.56),A,k,.8);po(g,siz(F1,r*.47),T(A,-.045));po(g,siz(F2,r*.6),C,k,.6);po(g,siz(F3,r*.72),A===I?p.a:I,k,.5);po(g,mov(rhomb(r*.05,r*.08),0,-r*.06),B);
 po(g,[[-.34,.6],[-.16,.42],[0,.56],[.16,.42],[.34,.6],[.2,.9],[0,1.04],[-.2,.9]].map(([a,b])=>[a*r,b*r]),p.t2,k,.8);g.restore()};
designs['varamin-sarrow']={fa:'شاه‌عباسی سرو ورامین',en:'Varamin Shah-Abbasi columns',from:'Varamin',tone:['red','navy','gold','brown'],
dyes:[wool('#6E0F18','#9E1B22','#1A2B55','#E8BE78','#C8472F','#5C97AE','#7C8C52','#C9853E','#F5E7CA','#1B070B'),
 wool('#0E1B40','#14265A','#0B1636','#E6C184','#B2322C','#6AA0C2','#5F8A6A','#A98B4C','#F3E7CC','#060A1A'),
 wool('#6B4208','#CF9526','#7E1E1C','#F6E3B0','#A42A22','#22485F','#5E6A28','#A8611C','#FBF0D0','#27150A'),
 wool('#3E2212','#6A402A','#2A1A18','#E3B981','#B4502E','#7FA3A0','#97935A','#C98E4C','#F3E3C6','#150A06')],
draw:function*(g,w,h,p,o){const v=o.v,I=ivory(p),s=o.L<140?max(.55,o.L/162):1,{cx,cy}=o;abrash(g,w,h,p.g,5+v,.014,.1);under(g,0,0,w,h,p,3,.8);yield;
 // in the whole carpet columns and rows are spaced so that the outermost palmettes stand whole
 const all=entire(o,w),Xw=w/2-RIM,Yw=h/2-RIM,r=[29,22.5,40,26][v]*s,a=all?[(Xw-14)/5.5,(Xw-14)/6.5,(Xw-14)/4.5,(Yw-12)/3.5][v]:[92,74,122,88][v]*s,b=all?[(Yw-5-r*1.36)/2,(Yw-5-r*1.36)/2.5,(Yw-5-r*1.45)/1.5,(Xw-5-r*1.5)/3.5][v]:[134,112,170,124][v]*s,q=a/2,n0=r*1.06;
 const net=cell(a*2,b*3.4,g=>{const y1=n0+q*.72,y2=b-r*1.55-q*.2,lw=v==2?2:1.5;for(const e of[-1,1]){stem(g,[[0,n0-4],[0,n0+q*.2],[e*q*.55,n0+q*.72],[e*q,y1+q*.3],[e*q,y1+q*.3+b/2+1]],p.s,p.k,lw)}},1);
 const kd=n=>v==1?[0,2,1,2][n]:v==2?[1,0,4,0][n]:v==3?[0,1,3,1][n]:[0,4,2,0][n];
 const plant=[0,1,2,3].map(n=>cell(a*2.6,b*3,g=>{const k=p.k;for(const e of[-1,1]){const y=n0+q*1.02;for(const[t,l,z,f]of[[.12,.3,.9,p.t2],[.3,.34,-.8,p.s]])blade(g,e*q,y+b*t*.62,a*l*.72,-PI/2+e*z*1.2,e*z,f,k);rose(g,e*q,y+b*.02,a*.088,p,[3,1,2,0][n],8);rose(g,e*q*.55,n0+q*.72,a*.06,p,[1,3,0,2][n],6);blade(g,e*q*.2,n0+q*.36,a*.17,e>0?.5:PI-.5,e*.7,p.t2,k);
    for(const[X,Y]of[[.3,.98],[.72,.5],[.16,.72]])daisy(g,e*q*X,n0+q*Y+(X<.2?q*.3:0),a*.026+.8,X<.5?p.a:p.c,p.b,k,X>.5?4:5)}
   grand(g,0,0,r,-PI/2,p,kd(n))}));yield;
 // where half a palmette would be left at the edge, a small lily
 const small=(x,y,t)=>{for(const e of[-1,1]){blade(g,x+cos(t)*r*.42*-1,y+sin(t)*r*.42*-1,r*.95,t+e*1.05,e*.8,p.s,p.k)}lily(g,x,y,r*.42,t,p,v==1?1:2)};
 const cy0=cy+(all&&(v==1||v==2)?b/2:0);
 for(const l of[net,0])for(const[i,j,x,y0]of grid(cx,cy0,w,h,a,b)){const odd=abs(i)%2,y=y0+(odd?b/2:0),up=v==1&&odd?-1:1;if(v==3)continue;if(l){if(v==1){g.save();g.translate(x,y+(up<0?0:0));g.restore()}l.lay(g,x,y,1,up)}else if(all&&abs(y-cy)+r*1.3>Yw){if(abs(y-cy)<Yw+b*.4&&abs(x-cx)<Xw)small(x,cy+Math.sign(y-cy)*(Yw-r*.8),up*-PI/2)}else plant[(odd?1:0)+(((j%2)+2)%2?2:0)].lay(g,x,y,1,up)}
 if(v==3){// columns lying down: they grow away from the middle, to both sides
  // in every second row the first two stand back to back on one flower
  const go=l=>{for(const e of[1,-1]){g.save();g.beginPath();g.rect(e>0?cx:-9,-9,(e>0?w-cx:cx)+9,h+18);g.clip();for(const[i,j,,y]of grid(0,cy,w,h,b,a)){const odd=abs(j)%2,d=i*b+(odd?b:b/2),x=cx+e*d,n=odd+(i%2)*2;if(i<0||x<-b||x>w+b)continue;if(all&&d+r*1.3>Xw){if(l!=net){if(d<Xw+b*.4&&abs(y-cy)<Yw)small(cx+e*(Xw-r*.8),y,e>0?0:PI);continue}}
    g.save();g.translate(x,y);g.rotate(e*PI/2);if(!i&&odd&&l==net)stem(g,[[0,n0+q*.15],[0,b+2]],p.s,p.k,1.5);if(i||odd)(l==net?net:plant[n]).lay(g,0,0);else if(l==net){stem(g,[[0,n0-4],[0,b/2+2]],p.s,p.k,1.5);for(const t of[-1,1])stem(g,[[t*q,n0+q],[t*q,b/2+1]],p.s,p.k,1.5)}else grand(g,0,0,r,-PI/2,p,kd(n));g.restore()}g.restore()}};go(net);yield;go(0);
  for(const[,j,,y]of grid(cx,cy,w,h,b,a)){const z=j%2?1.5:1;for(let i=0;i<4;i++)blade(g,cx,y,r*.95*z,PI/4+i*PI/2,.3,i%2?p.s:p.t2,p.k);if(j%2)for(const e of[-1,1])bud(g,cx+e*r*1.35,y,r*.26,e>0?0:PI,p,p.b,I);rose(g,cx,y,r*.5*z,{...p,a:I},j%2?1:0,8)}}
 yield}}}

/* ================= 7. Bibibaff of the Bakhtiari: a great shield with sprays of flowers ================= */
{const cb=(l)=>{const o=[];for(const[a,c,d,z]of l)for(let i=0;i<16;i++){const t=i/16,u=1-t;o.push([0,1].map(j=>u*u*u*a[j]+3*u*u*t*c[j]+3*u*t*t*d[j]+t*t*t*z[j]))}o.push(l[l.length-1][3]);return whole(o)};
const SH=[()=>cb([[[0,252],[14,214],[40,196],[74,188]],[[74,188],[108,180],[112,166],[118,150]],[[118,150],[150,150],[196,132],[196,86]],[[196,86],[196,58],[214,52],[226,44]],[[226,44],[246,32],[262,14],[288,0]]]),
 ()=>cb([[[0,210],[24,176],[60,176],[88,176]],[[88,176],[92,150],[126,146],[140,146]],[[140,146],[140,118],[178,118],[182,92]],[[182,92],[168,64],[204,48],[226,58]],[[226,58],[228,26],[250,14],[278,0]]]),
 ()=>cb([[[0,268],[30,180],[112,196],[168,128]],[[168,128],[206,82],[176,48],[204,34]],[[204,34],[232,28],[246,10],[262,0]]]),
 ()=>cb([[[0,190],[40,190],[52,172],[56,158]],[[56,158],[100,176],[140,150],[142,118]],[[142,118],[178,126],[206,96],[190,62]],[[190,62],[224,62],[236,34],[232,22]],[[232,22],[250,20],[262,8],[274,0]]])];
/* a loose bunch on curved stems, root at 0,0, growing along rot */
const bunch=(g,x,y,l,rot,p,v,fl=1)=>{const I=ivory(p),u=l/60,V=[0,1,2,3];g.save();g.translate(x,y);g.rotate(rot);g.scale(1,fl);const st=(...q)=>{for(const[c,z]of[[p.k,2.2*u+.5],[p.s,1.2*u+.2]]){g.strokeStyle=c;g.lineWidth=z;g.lineCap='round';g.beginPath();g.moveTo(0,0);g.bezierCurveTo(...q.map(t=>t*u));g.stroke()}};
 st(16,0,30,3,46,0);st(14,-3,20,-16,36,-22);st(14,3,18,17,32,24);st(8,-4,8,-16,16,-26);st(8,4,6,15,12,24);
 for(const[X,Y,L,a,b,f]of[[6,0,20,.95,.8,0],[6,0,20,-.95,-.8,0],[20,1,17,.62,.7,1],[20,-1,17,-.62,-.7,1],[28,-19,13,-1.3,-.8,0],[24,20,13,1.3,.8,0],[40,-23,14,.25,.7,1],[35,25,14,-.2,-.7,1],[14,-24,10,-2.3,-.7,1],[10,22,10,2.3,.7,1]])leaf(g,X*u,Y*u,L*u,a,b,p,f?p.t2:p.s);
 rosette(g,38*u,-23*u,8*u,8,p,.3,(v+1)%4);rosette(g,33*u,25*u,8*u,8,p,.1,(v+1)%4);rosette(g,16*u,-28*u,5*u,6,p,0,(v+2)%4);rosette(g,12*u,26*u,5*u,6,p,0,(v+2)%4);palmette(g,49*u,0,13*u,0,p,v%3);g.restore()};
designs['bibibaff-shield']={fa:'سپر بی‌بی‌باف',en:'Bibibaff shield medallion',from:'Bakhtiari',tone:['red','ivory','blue','green'],
dyes:[wool('#7A0E1C','#B01F2C','#16254E','#EBC98C','#B3202E','#4C86A8','#6E8A4E','#C98A44','#F7EBD0','#1C070C'),
 wool('#1B2C54','#F0E5CB','#1D3464','#B72E36','#C08A46','#4E86A4','#4F7650','#8FA870','#FAF3E1','#131A2C'),
 wool('#133A78','#2C66B8','#A81F2C','#F3DDAE','#C23440','#142A5A','#8DB08C','#E0A84C','#FAEFD4','#081226'),
 wool('#113E2C','#1F6A48','#EBD9A6','#F0CB7A','#B4283A','#23507A','#6FA05A','#D58E3E','#FAF0D4','#071A12')],
draw:function*(g,w,h,p,o){const v=o.v;yield*lay(g,w,h,o,function*(w,h,cx,cy,X,Y,all){const I=ivory(p),Q=SH[v](),tip=[288,278,262,274][v],B=max(474,X-100);floorOf(g,w,h,p.g,1);
 const gr=v==0?I:p.d,ip=v==0?{...p,a:p.b,b:p.d,c:p.c,s:'#5F7A42',t2:'#8A9A58'}:v==1?{...p,a:I,b:p.a,c:p.b,s:p.t2,t2:p.s}:v==2?{...p,a:p.a,b:p.d,c:p.c,s:p.s,t2:p.t2}:{...p,a:p.b,b:p.a,c:p.c,s:'#3F7A4C',t2:'#7E9A4E'},fp=v==0?{...p,a:I,b:p.d,c:p.a}:v==1?{...p,a:p.a,b:p.d,c:p.b}:v==2?{...p,a:I,b:p.b,c:p.a}:{...p,a:I,b:p.b,c:p.a};
 // corner pieces answer the shield
 const crn=v==3?null:cb(v==0?[[[0,300],[120,300],[190,250],[226,196]],[[226,196],[250,150],[300,170],[330,132]],[[330,132],[352,96],[400,110],[B-44,56]],[[B-44,56],[B-24,40],[B-10,20],[B-6,0]]]:v==1?[[[0,330],[150,300],[230,250],[262,184]],[[262,184],[282,140],[330,150],[350,112]],[[350,112],[366,78],[B-60,86],[B-40,50]],[[B-40,50],[B-34,24],[B-14,20],[B-6,0]]]:[[[0,340],[200,320],[300,240],[318,150]],[[318,150],[330,96],[B-70,110],[B-50,60]],[[B-50,60],[B-40,30],[B-20,20],[B-6,0]]]);
 const cc=v==0?p.d:v==1?p.a:v==2?p.b:0,cp=v==0?{...p,a:I,b:p.b,c:p.c}:v==1?{...p,a:I,b:p.d,c:p.b,s:T(p.t2,.02)}:{...p,a:p.a,b:p.c,c:I};
 // the field: a few bunches, wide apart
 const R=(x,y,r,k,z=0)=>[x,y,r+1,g=>rosette(g,x,y,r,r>8?10:8,fp,0,z)],BU=(x,y,l,a,k,f)=>[x+cos(a)*l*.52,y+sin(a)*l*.52,l*.5,g=>bunch(g,x,y,l,a,fp,k,f)];
 const put=v==0?[BU(246,70,72,.52,0),BU(tip+38,0,64,0,1),R(tip+18,46,9,0,1),BU(150,166,70,.35,1),R(388,46,8,0,1)]:v==1?[BU(262,72,70,.42,1),BU(tip+38,0,66,0,0),BU(196,128,62,.75,0),R(tip+26,44,8,0,0)]:v==2?[BU(224,62,78,.6,0),BU(tip+38,0,70,0,1),R(tip+16,48,10,0,0),R(tip+90,56,10,0,1),BU(150,170,64,.3,1)]:[BU(238,68,76,.5,0),BU(tip+38,0,70,0,1),BU(170,136,64,.7,1),R(tip+20,50,9,0,1),BU(372,62,64,.35,0)];
 yield*quarters(g,cx,cy,w,h,sow(min(X,B),Y,b=>{ring(Q,crn,10)(b);b.clearRect(tip-8,0,42,16);if(!crn)b.clearRect(B-6,0,999,999)},put,[{r:27,n:260,sp:96,gap:4,off:1,fn:(g,x,y,z)=>{const a=atan2(y,x);bunch(g,x-cos(a)*26,y-sin(a)*26,54,a,fp,z%3)}},{r:7,n:60,sp:44,gap:3.5,fn:(g,x,y,z)=>rosette(g,x,y,6.6,8,fp,0,z%4)},{r:4.6,n:26,sp:19,gap:3,off:1,fn:(g,x,y,z)=>{const a=z*.7;leaf(g,x-cos(a)*4.5,y-sin(a)*4.5,9.5,a,z%2?.8:-.8,p,z%3?p.s:p.t2)}},{r:2.8,n:18,sp:13,gap:2.6,fn:(g,x,y,z)=>rosette(g,x,y,2.8,5,fp,0,z%4)}],{seed:31+v}));yield;
 if(crn){beyond(g,cx,cy,w,h,crn,cc);yield*quarters(g,cx,cy,w,h,sow(X,Y,ring(crn,0,10),[],[{r:24,n:60,sp:74,gap:3,off:1,fn:(g,x,y,z)=>{const a=atan2(-y,-x)+.2;bunch(g,x-cos(a)*24,y-sin(a)*24,48,a,cp,z%3)}},{r:8,n:30,sp:34,gap:3,off:1,fn:(g,x,y,z)=>rosette(g,x,y,7.6,8,cp,0,z%4)},{r:4.6,n:16,sp:14,gap:2,off:1,fn:(g,x,y,z)=>leaf(g,x-4,y-3,10,.6+z%3,z%2?.8:-.8,p,z%2?cp.s:cp.t2)},{r:2.6,n:14,sp:10,gap:2,fn:(g,x,y,z)=>rosette(g,x,y,2.6,5,cp,0,z%4)}],{seed:41+v}));g.save();g.translate(cx,cy);cord(g,crn,{...p,a:v==1?p.a:p.a,b:v==0?p.b:v==1?p.d:p.d},1,.82);g.restore();yield}
 // finials
 g.save();g.translate(cx,cy);for(const e of[1,-1]){g.save();g.scale(e,1);const q=contour(14,19,3,.32,1.5).map(([a,b])=>[tip+17-b,a]);trace(g,q);g.fillStyle=v==0?p.d:v==1?p.a:v==2?p.a:p.b;g.fill();bands(g,q,[[4,p.k],[2.7,v==1?p.d:v==2?p.b:I],[1,p.k]]);palmette(g,tip+17,0,8.4,0,v==2?{...p,a:p.b,b:I,c:p.d}:{...p,a:I,b:p.a,c:p.c},0);g.restore()}g.restore();
 // the shield
 lay1(g,cx,cy,w,h,Q,gr,5,1);const kk=[.63,.6,.6,.6][v],N=siz(Q,kk,kk*.98);
 const pi=v==0?[[214,0,58,PI,0],[168,74,54,.05+PI,0]]:0;
 const mid=v==0?[[196,0,21,g=>palmette(g,214,0,21,0,ip,0)],[168,72,20,g=>palmette(g,163,80,15,.6,ip,1)],[64,150,20,g=>palmette(g,62,152,18,1.2,ip,1)],[0,186,20,g=>palmette(g,0,186,21,PI/2,ip,0)],[232,0,18,NIL(),0]]:v==1?[[208,0,22,g=>palmette(g,206,0,21,0,ip,0)],[146,86,20,g=>palmette(g,144,82,12.5,.7,ip,1)],[92,128,14,g=>rosette(g,92,132,12,10,ip,0,0)],[0,150,18,g=>palmette(g,0,150,18,PI/2,ip,0)]]:v==2?[[198,0,18,g=>palmette(g,196,0,18,0,ip,0)],[158,84,22,g=>palmette(g,152,88,20,.7,ip,1)],[74,150,20,g=>palmette(g,72,152,18,1.1,ip,0)],[0,196,20,g=>palmette(g,0,194,21,PI/2,ip,0)]]:[[204,0,21,g=>palmette(g,202,0,20,0,ip,0)],[164,76,19,g=>palmette(g,158,72,13.5,.5,ip,1)],[100,126,18,g=>palmette(g,98,128,16,.9,ip,0)],[0,152,18,g=>palmette(g,0,152,18,PI/2,ip,1)]];
 const mf=sow(X,Y,ring(N,Q,13),mid,[{r:6.5,n:20,sp:26,gap:2.4,fn:(g,x,y,z)=>rosette(g,x,y,6.2,8,ip,0,z%4)},{r:5,n:10,sp:12,gap:1.8,off:1,fn:(g,x,y,z)=>{const a=z*.7;leaf(g,x-cos(a)*5,y-sin(a)*5,10.5,a,z%2?.8:-.8,ip,z%3?ip.s:ip.t2)}},{r:2.6,n:9,sp:8,gap:1.8,fn:(g,x,y,z)=>rosette(g,x,y,2.6,5,ip,0,z%4)}],{seed:51+v});yield*quarters(g,cx,cy,w,h,mf);
 g.save();g.translate(cx,cy);cord(g,Q,{...p,a:v==1?p.b:p.a,b:v==0?p.d:v==1?p.a:v==2?p.c:p.b},1,1);g.restore();
 const nc=v==0?p.b:v==1?p.a:v==2?I:p.b,np=v==0?fp:v==1?{...p,a:I,b:p.d,c:p.b,s:p.t2}:v==2?{...p,a:p.d,b:p.c,c:p.t2,s:'#5F8A5C'}:fp;lay1(g,cx,cy,w,h,N,nc,6,1);
 yield*quarters(g,cx,cy,w,h,sow(180,170,ring(N,0,0).length?b=>{way(b,N);b.fill();b.globalCompositeOperation='destination-out';b.lineWidth=20;b.stroke()}:0,[[34,0,22,NIL(),0],[88,0,30,g=>bunch(g,30,0,84,0,np,0)],[0,70,28,g=>bunch(g,0,24,72,PI/2,np,1)],[62,54,24,g=>bunch(g,34,34,58,.8,np,1)]],[{r:6,n:20,sp:24,gap:2.4,fn:(g,x,y,z)=>rosette(g,x,y,6,8,np,0,z%4)},{r:4.6,n:12,sp:13,gap:2,off:1,fn:(g,x,y,z)=>leaf(g,x-4,y-3,9.5,z,z%2?.8:-.8,p,z%3?np.s:np.t2)},{r:2.6,n:10,sp:9,gap:2,fn:(g,x,y,z)=>rosette(g,x,y,2.6,5,np,0,z%4)}],{seed:61}));
 g.save();g.translate(cx,cy);cord(g,N,{...p,a:p.a,b:v==0?p.d:v==2?p.b:p.d},1,.7);rosette(g,0,0,26,12,np,0,0);g.restore();yield;
 yield*ends(g,w,h,cx,cy,B,suite(p,v==0?p.d:v==1?p.d:v==2?p.d:p.d,v==1?p.a:p.b,46,0),v==3?{...p,a:p.b,b:p.a,c:p.c}:{...p,a:I,b:v==2?p.d:p.b,c:p.c})})}}}

/* ================= 8. Kashkuli: a thousand small flowers round a small medallion ================= */
{const A0=[[0,132],[16,132],[34,114],[58,114],[58,96],[92,96],[92,74],[128,74],[150,52],[176,52],[176,34],[200,22],[216,0]],A1=[[0,100],[40,76],[62,76],[62,54],[96,54],[112,34],[134,0]],A2=[[0,150],[70,150],[104,116],[136,116],[136,88],[178,88],[178,56],[206,28],[206,0]],A3=[[0,118],[28,118],[52,94],[52,82],[96,82],[96,62],[146,62],[164,44],[190,44],[190,22],[226,0]];
designs['kashkuli-hezargol']={fa:'هزارگل کشکولی',en:'Kashkuli thousand flowers',from:'Qashqai',tone:['ivory','navy','pink','turquoise'],
dyes:[wool('#1C2C52','#EDE0C2','#1B2E58','#C1392E','#C98E3E','#4B7FA0','#5F7E4A','#8E6A3A','#F8F0DA','#161522'),
 wool('#0F1A3C','#152350','#8E1F28','#EBCB92','#C8432F','#6CA2C0','#6F9466','#C98E48','#F5EACD','#070B1A'),
 wool('#7A2442','#E0A3A6','#1F4A52','#8E1F3E','#FBEEDB','#2E5F7C','#4E7A54','#C25A5E','#FDF5E6','#2A0E1A'),
 wool('#0B4C58','#2E9DA6','#8E2430','#F4DFAE','#C8402F','#133E5E','#A5C98C','#E3AE4C','#FAF0D4','#08222A')],
draw:function*(g,w,h,p,o){const v=o.v;yield*lay(g,w,h,o,function*(w,h,cx,cy,X,Y,all){const I=ivory(p);floorOf(g,w,h,p.g,.8);
 const Q=whole(steps([A0,A1,A2,A3][v],[6,6,7,5][v])),P0=v==1?316:0,cen=v==1?(all?[0,1]:[0,1,2,3,4]).map(n=>n*P0):[0],tip=[216,134,206,226][v],fp=p;
 const meds=v==1?cen.map(c=>mov(Q,c,0)):[Q],cq=v==3?[whole(steps([[0,92],[34,92],[34,72],[66,72],[84,54],[84,34],[112,34],[112,0]],6)).map(([a,b])=>[a+392,b+196])]:[];
 const hx=v==2?whole(steps([[0,400],[206,400],[206,250],[250,206],[290,140],[352,84],[420,48],[420,0]],9)):null;
 yield;const put=[];for(const c of cen)for(const e of c?[-1,1]:[1])if(v!=1)put.push([c+e*(tip+17),0,17,NIL(),0]);
 const cols=[p.a,p.b,p.c,p.a,p.t2];
 // rows of little plants, each a stem with leaves and a flower; then loose blossoms
 const sh=[0,1,2,3,4].map(n=>cell(26,34,g=>{const c=cols[n];stem(g,[[0,13],[0,-5]],p.s,p.k,.9);for(const e of[-1,1]){blade(g,0,10,8.4,-PI/2+e*1.05,e*.7,p.s,p.k);stem(g,[[0,4],[e*5,-1],[e*5,-3]],p.s,p.k,.6);daisy(g,e*5.6,-4.6,2.7,n==1?p.a:n==3?p.c:p.b,I,p.k,5)}rose(g,0,-8.6,5.4,{...p,a:c,b:c==p.b?I:p.b},0,6)}));yield;
 const fl=sow(X,Y,b=>{ring(meds.concat(cq),hx,6)(b)},put,[{r:12,n:16,sp:v==1?34:31,gap:.6,off:1,fn:(g,x,y,z)=>sh[z%5].lay(g,x,y,1,1)},{r:5,n:11,sp:17,gap:1.3,fn:(g,x,y,z)=>rose(g,x,y,5,p,z%4,6)},{r:3.3,n:5,sp:8.4,gap:1.2,fn:(g,x,y,z)=>daisy(g,x,y,3.2,cols[z%5],z%5==1?p.a:p.b,p.k,5,z)},{r:3,n:6,sp:6,gap:1,off:1,fn:(g,x,y,z)=>blade(g,x-2.6,y-1.6,6.4,z,z%2?.8:-.8,z%3?p.s:p.t2,p.k)},{r:1.6,n:6,sp:4.5,gap:.9,fn:(g,x,y,z)=>po(g,mov(rhomb(1.5),x,y),cols[z%5])}],{seed:71+v});yield;
 yield*quarters(g,cx,cy,w,h,fl);yield;
 if(hx){beyond(g,cx,cy,w,h,hx,p.d);const cp={...p,a:p.g,b:I,c:p.t2,s:p.s};yield*quarters(g,cx,cy,w,h,sow(X,Y,ring(hx,0,9),[],[{r:15,n:40,sp:48,gap:3,fn:(g,x,y,z)=>lily(g,x,y,13,atan2(-y,-x),cp,z%2)},{r:7,n:24,sp:25,gap:2.5,fn:(g,x,y,z)=>rose(g,x,y,6.6,cp,z%3,8)},{r:5,n:14,sp:14,gap:2,off:1,fn:(g,x,y,z)=>blade(g,x-4,y-3,11,z,z%2?.8:-.8,z%2?p.s:p.t2,p.k)},{r:2.6,n:12,sp:9,gap:2,fn:(g,x,y,z)=>daisy(g,x,y,2.6,z%2?cp.a:I,p.a,p.k,4)}],{seed:5,vine:p.s,k:p.k,reach:60}));g.save();g.translate(cx,cy);lines(g,hx,[[3,I],[1.1,p.k],[3,p.a],[1,p.k]],p.k,1.8);g.restore();yield}
 const med=function*(x,y,q,z,n,sx=1){const d=n%2&&v==1?p.b:p.d,q2=siz(q.map(([a,b])=>[a-x+cx,b-y+cy]),1);const ip={...p,a:v==0?I:p.a===p.b?I:(v==2?p.g:p.a),b:v==2?p.b:d==p.b?p.c:p.b,c:p.t2,s:p.s};g.save();g.translate(x,y);g.scale(sx,1);const M=siz(z,1);way(g,M);g.fillStyle=d;g.fill();const W=max(...M.map(a=>a[0])),H=max(...M.map(a=>a[1])),core=siz(M,.6);
  const S=sow(W+4,H+4,b=>{ring(core,M,8)(b)},v==1?[[W*.72,0,11,g=>lily(g,W*.7,0,10.5,0,ip,0)],[W*.42,H*.5,7,g=>rose(g,W*.42,H*.53,6.4,ip,0,8)],[0,H*.73,8,g=>rose(g,0,H*.72,7.4,ip,0,8)]]:v==0||v==3?[[W*.77,0,16,g=>lily(g,W*.76,0,14.5,0,ip,0)],[W*.56,H*.4,10,g=>rose(g,W*.57,H*.42,9,ip,0,8)],[W*.24,H*.66,11,g=>lily(g,W*.23,H*.69,10,1.1,ip,2)],[0,H*.76,9,g=>rose(g,0,H*.76,8,ip,1,8)]]:[[W*.79,0,18,g=>lily(g,W*.78,0,16.5,0,ip,0)],[W*.68,H*.42,14,g=>lily(g,W*.68,H*.44,12,.6,ip,2)],[W*.38,H*.73,14,g=>lily(g,W*.38,H*.73,12.5,1,ip,0)],[0,H*.78,12,g=>rose(g,0,H*.78,11,ip,0,8)]],[{r:4,n:14,sp:12,gap:1.8,fn:(g,x,y,z)=>daisy(g,x,y,3.8,z%2?ip.a:ip.b,ip.c,p.k,5)},{r:3.6,n:8,sp:9,gap:1.5,off:1,fn:(g,x,y,z)=>blade(g,x-3,y-2,8,z,z%2?.8:-.8,z%2?p.s:p.t2,p.k)}],{seed:3});
  for(const e of[1,-1])for(const f of[1,-1]){g.save();g.scale(e,f);yield*run(g,S);g.restore()}
  lines(g,M,[[2.6,I],[1,p.k],[3.4,v==2?p.b===I?p.a:p.b:p.a],[1,p.k],[1.2,p.t2],[.8,p.k]],p.k,1.9);way(g,core);g.fillStyle=v==1&&n%2?p.d:v==2?p.a:p.b;g.fill();const cp={...ip,a:I,b:d,c:p.a};{const cf=v==1&&n%2?p.d:v==2?p.a:p.b,R=[[0,0,H*.22],[W*.34,0,H*.2],[0,H*.4,H*.11],[W*.2,H*.3,H*.1],[W*.46,H*.13,H*.05],[W*.33,H*.26,H*.05]];g.save();g.clip();under(g,-W,-H,2*W,2*H,{t:T(cf,.045),u:T(cf,-.05)},4,1);g.restore();const F=sow(W*.62,H*.62,b=>{b.fillStyle='#000';way(b,core);b.fill();b.globalCompositeOperation='destination-out';b.lineWidth=11;b.stroke();for(const[x,y,r]of R){b.beginPath();b.arc(x,y,r,0,TAU);b.fill()}},[],[{r:3.2,n:8,sp:11,gap:1.6,fn:(g,x,y,z)=>daisy(g,x,y,3,z%2?I:p.t2,d,p.k,5)},{r:3.4,n:6,sp:8,gap:1.4,off:1,fn:(g,x,y,z)=>blade(g,x-3,y-2,7.6,z,z%2?.8:-.8,z%2?p.s:p.t2,p.k)}],{seed:8});for(const e of[1,-1])for(const f of[1,-1]){g.save();g.scale(e,f);F.forEach(z=>z(g));g.restore()}}lines(g,core,[[1.8,p.a===p.b?I:v==2?p.g:p.a],[1,p.k]],p.k,1.3);rose(g,0,0,H*.2,cp,0,8);for(const e of[1,-1]){lily(g,e*W*.34,0,H*.15,e>0?0:PI,cp,0);rose(g,0,e*H*.4,H*.09,cp,0,8);for(const f of[1,-1]){rose(g,e*W*.2,f*H*.3,H*.085,cp,2,6);daisy(g,e*W*.46,f*H*.13,H*.04,I,d,p.k,5);daisy(g,e*W*.33,f*H*.26,H*.035,p.a,d,p.k,5)}}
  if(v!=1&&x==cx)for(const e of[1,-1]){g.save();g.scale(e,1);po(g,mov(octa(14,11.5),W+15,0),d,p.k,1.4);lines(g,mov(octa(14,11.5),W+15,0),[[1.8,I],[.9,p.k]]);rose(g,W+15,0,7.2,ip,0,8);g.restore()}g.restore();yield};
 for(const c of cen)for(const e of c?[1,-1]:[1]){const x=cx+e*c;if(x<-140||x>w+140)continue;yield*med(x,cy,Q,Q,c/ (P0||1))}
 if(v==3){const z=cq[0].map(([a,b])=>[a-392,b-196]);for(const e of[1,-1])for(const f of[1,-1]){const x=cx+e*392,y=cy+f*196;if(x<-120||x>w+120||y<-100||y>h+100)continue;yield*med(x,y,z,z,0)}}
 if(v==0||v==2)yield*ends(g,w,h,cx,cy,max(478,X-98),suite(p,p.d,v==0?p.a:p.a,44,0),v==0?{...p,a:I,b:p.a,c:p.b}:{...p,a:p.g,b:I,c:p.t2})})}}}

/* ================= 9. Ersari: gulli-gul, quartered, with clover sprays ================= */
{/* three clover heads on one forked stem, growing up */
const clover=(g,x,y,s,rot,c,c2,k)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(s,s);stem(g,[[0,8],[0,-4]],c2,k,1.1);for(const e of[-1,1])stem(g,[[0,3],[e*6,-1],[e*6,-3]],c2,k,1);for(const[X,Y,z]of[[-6.4,-5.4,.82],[6.4,-5.4,.82],[0,-8.4,1]]){for(const[f,d]of[[k,.7],[c,0]])for(const[a,b]of[[-2.1,1],[2.1,1],[0,-2]])po(g,mov(octa(2*z+d,2*z+d),X+a*z,Y+b*z),f);po(g,mov(rhomb(1*z),X,Y),c2)}g.restore()};
const GU=(a,b)=>whole([[a*.12,b],[a*.12,b*.92],[a*.42,b*.92],[a*.42,b*.8],[a*.66,b*.8],[a*.84,b*.56],[a*.84,b*.38],[a*.94,b*.38],[a*.94,b*.12],[a,b*.12]]);
designs['ersari-gulligul']={fa:'گلی‌گل ارساری',en:'Ersari gulli-gul',from:'Turkmen',tone:['red','gold','purple','copper'],
dyes:[wool('#5E1016','#8E1D1F','#18264A','#E9C48A','#D1602C','#2E6470','#C9A25C','#E8A24A','#F5E6C6','#170709'),
 wool('#6A4208','#D9A02C','#7A1A1E','#F7E4B0','#B8431F','#1D4658','#6A4E14','#A8611C','#FBF0D2','#261308'),
 wool('#33163E','#5A2A68','#1C1232','#EBC890','#C04A36','#4E86A6','#B98A6A','#E0A044','#F6E7CB','#100716'),
 wool('#6E2C12','#B4552A','#2A1A20','#F1D7A2','#7E1A1C','#2C6A6A','#E0B068','#F0BE62','#F9ECCF','#1D0C09')],
draw:function*(g,w,h,p,o){const v=o.v;yield*lay(g,w,h,o,function*(w,h,cx,cy,X,Y,all){const I=ivory(p);abrash(g,w,h,p.g,8+v,.02,.12);under(g,0,0,w,h,p,3,.5);yield;
 // in the whole carpet the rows end with whole guls
 const a=[90,112,70,84][v],b=[70,86,56,70][v],PX=all?[203,262,172,208][v]:[222,284,166,214][v],PY=all?[208,272,128,155][v]:[178,250,136,184][v];
 const gul=n=>cell(a*2+12,b*2+12,g=>{const q=GU(a,b),k=p.k,c=[[p.d,p.b],[p.b,p.d],[p.d,p.c],[p.c,p.b]][n%4],J=v==1?p.a:I;way(g,q);g.fillStyle=k;g.fill();g.save();g.clip();for(const x of[-1,1])for(const y of[-1,1]){g.fillStyle=c[x*y>0?0:1];g.fillRect(x>0?0:-a-2,y>0?0:-b-2,a+2,b+2)}g.fillStyle=k;g.fillRect(-.6,-b,1.2,2*b);g.fillRect(-a,-.6,2*a,1.2);g.restore();
   lines(g,q,[[2.6,J],[1.1,k],[2.4,p.b],[1.1,k]],k,1.7);
   for(const x of[-1,1])for(const y of[-1,1]){const d=x*y>0,q0=c[d?0:1],f=d?I:p.a,f2=q0==p.d?p.t2:p.d,z=a/90;g.save();g.scale(x,y);way(g,[[a*.38,-0],[a*.38,b*.2],[a*.2,b*.42],[0,b*.42],[0,0]]);g.fillStyle=T(q0,q0==p.d?.05:-.05);g.fill();g.restore();const up=(X,Y,s,t)=>clover(g,x*a*X,y*b*Y,s*z,y>0?PI-x*t:x*t,f,f2,k);up(.475,.475,1.2,.8);up(.7,.17,.82,PI/2);up(.165,.68,.82,0);daisy(g,x*a*.31,y*b*.74,2.2*z,f,f2,k,4);daisy(g,x*a*.72,y*b*.38,2.2*z,f,f2,k,4);daisy(g,x*a*.44,y*b*.13,2.2*z,f,f2,k,4)}
   // the heart: an octagon with a star
   const m=octa(a*.3,b*.36,.5);way(g,m);g.fillStyle=I;g.fill();lines(g,m,[[1.6,p.b],[1,k]],k,1.4);const m2=octa(a*.2,b*.245,.45);way(g,m2);g.fillStyle=[p.b,p.c,p.b,p.d][n%4];g.fill();lines(g,m2,[[1,p.t2]],k,1);rose(g,0,0,b*.17,{...p,a:I,b:p.d,c:p.t2},0,8);for(const e of[-1,1]){daisy(g,e*a*.245,0,2.4,p.b,p.d,k,4);daisy(g,0,e*b*.3,2.4,p.b,p.d,k,4)}});
 const G=[gul(0)];yield;G.push(gul(1));yield;G.push(gul(2));yield;
 // the lesser gul between them
 const mr=[36,44,27,34][v],minor=cell(mr*2.6,mr*2.4,g=>{const k=p.k,q=v==1?whole([[0,mr*.94],[mr*.3,mr*.64],[mr*.64,mr*.64],[mr*.64,mr*.3],[mr,0]]):rhomb(mr*.98,mr*.82);if(v!=1)latch(g,q,9,6,p.a,k,1.4);way(g,q);g.fillStyle=v==1?p.c:v==3?p.b:p.d;g.fill();lines(g,q,[[1.8,v==1?p.a:p.t2],[1,k]],k,1.3);for(let i=0;i<4;i++){const t=i*PI/2;clover(g,sin(t)*mr*.48,-cos(t)*mr*.42,mr/60,t,I,p.t2,k)}rose(g,0,0,mr*.2,{...p,a:I,b:p.b},0,8)});yield;
 const off=v==1||v==3,mn=[],mj=[];for(const[i,j,x,y]of grid(cx,cy,w,h,PX,PY)){if(off){mj.push([x+(j%2?PX/2:0),y*1+(j)*-PY*(v==1?.22:.2),i*2+j]);}else{mj.push([x,y,i+j]);mn.push([x+PX/2,y+PY/2])}}
 if(off){const q=PY*(v==1?.78:.8);mj.length=0;for(let j=-4;j<5;j++)for(let i=-6;i<7;i++){const x=cx+(i+(j%2?.5:0))*PX,y=cy+j*q;mj.push([x,y,abs(i)+abs(j)]);mn.push([x+PX/2,y])}}
 if(v==2&&all)for(const l of[mj,mn])for(const m of l)m[0]+=PX/2;
 if(all){const fit=(l,W,H)=>l.filter(([x,y])=>abs(x-cx)+W<=X+3&&abs(y-cy)+H<=Y+3);const A=fit(mj,a+4,b+4),B=fit(mn,mr*1.05,mr*.95);mj.length=mn.length=0;mj.push(...A);mn.push(...B)}
 // calm ground between: thin clover rows
 const S=[];const near=(x,y)=>mj.some(([a1,b1])=>abs(x-a1)/(a+10)+abs(y-b1)/(b+10)<1.42&&abs(x-a1)<a+9&&abs(y-b1)<b+9)||mn.some(([a1,b1])=>abs(x-a1)/(mr*1.5)+abs(y-b1)/(mr*1.4)<1);const sp=v==2?24:28;const bit=[cell(20,20,g=>clover(g,0,1.5,.74,0,v==1?p.b:p.a,v==1?p.s:p.t2,p.k)),cell(12,12,g=>{po(g,rhomb(3.6),v==1?p.b:p.t2,p.k,.7);po(g,rhomb(1.5),p.d)})];
 for(const[i,j,x,y]of grid(cx,cy,w,h,sp/2,sp/2)){if((i+j)%2||near(x,y))continue;const c=i%2==0&&j%2==0;if(near(x-(c?6:3),y)||near(x+(c?6:3),y)||near(x,y+5)||near(x,y-(c?7:4)))continue;bit[c?0:1].lay(g,x,y)}yield;
 if(v==2){g.lineJoin='miter';for(const[c,z]of[[p.k,3.6],[p.t2,2],[p.k,.6]]){g.strokeStyle=c;g.lineWidth=z;g.beginPath();for(const[x,y]of mj){g.moveTo(x-PX/2,y);g.lineTo(x+PX/2,y);g.moveTo(x,y-PY/2);g.lineTo(x,y+PY/2)}g.stroke()}}
 for(const[x,y]of mn)if(x>-60&&x<w+60&&y>-60&&y<h+60)minor.lay(g,x,y);yield;for(const[x,y,n]of mj)if(x>-a&&x<w+a&&y>-b&&y<h+b)G[v==0?abs(n)%2:abs(n)%3].lay(g,x,y);yield})}}}

/* ================= 10. Baluch, Dokhtar-e-Qazi: a fine dark net with ivory star flowers ================= */
{/* the ivory star: eight points, a red heart, a dark eye */
const star=(g,r,c,c2,c3,k)=>{const q=Array.from({length:16},(_,i)=>{const z=r*(i%2?.6:1)*(i%4==2?.9:1),t=i*TAU/16;return[z*sin(t),-z*cos(t)]});po(g,q,T(c,-.1),k,1);po(g,siz(q,.88),c);for(let i=0;i<8;i++){const t=i*TAU/8;po(g,[[sin(t-.24)*r*.36,-cos(t-.24)*r*.36],[sin(t)*r*.7,-cos(t)*r*.7],[sin(t+.24)*r*.36,-cos(t+.24)*r*.36]],T(c,-.17))}po(g,octa(r*.4),c2,k,.6);po(g,rhomb(r*.2),c3)};
}
}
}
export default designs;
