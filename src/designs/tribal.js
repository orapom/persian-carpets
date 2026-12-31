/* designs of the school: tribal
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, atan2, beads, ceil, cell, cnv, cos, ctx, floor, grid, hex, hypot, ivory, max, min,
  okl, rng, round, sin, spr, tone,
} from '../loom.js';

const designs = {};
{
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
/* in a whole carpet: half the field inside the border, along and across; 0 in a piece of one. There rows end whole */
const room=(o,w,h)=>{const r=max(w,h)*42/1100;return o.e==1&&o.L>=140&&abs(o.cx-w/2)<1?[w/2-r,h/2-r]:0};
/* latch hooks along every side, turning away from its middle; level: 1 leaves out the slanting sides */
const hooks=(g,q,st,h,c,k,lw=1.5,from=0,level=0)=>{for(const[f,w]of[[k,lw+1.3],[c,lw]]){if(!f)continue;g.strokeStyle=f;g.lineWidth=w;g.lineJoin='miter';g.lineCap='butt';g.beginPath();q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1]),n=round(l/st);if(n<1)return;const tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,nx=ty,ny=-tx,flat=abs(tx)<.1||abs(ty)<.1;if(level&&!flat)return;for(let j=0;j<n;j++){const t=(j+.5)*l/n,s=flat?(t<l/2?-1:1):(abs(a[1])>abs(b[1])?-1:1),x=a[0]+tx*t,y=a[1]+ty*t,P=(d,e)=>[x+nx*d+tx*e*s,y+ny*d+ty*e*s];g.moveTo(...P(from,0));g.lineTo(...P(h,0));g.lineTo(...P(h,st*.5));g.lineTo(...P(h*.55,st*.5))}});g.stroke()}};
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

/* ---------- 1 Heris and Serapi: great broken leaves ---------- */
designs['heris-leaves']={fa:'هریس برگ‌درشت',en:'Heris great leaves',from:'Heris',tone:['red','ivory','blue','copper'],
 dyes:[dye('#5E1712','#A8321F','#15233F','#E3C08C','#1F3B63','#C98A3E','#5F7F6E','#7FA3B4','#F1E2C2','#1B0C0C'),
  dye('#5A2A1A','#E6D5B0','#A6452C','#B5482E','#3C6489','#D79A4C','#6E8557','#86A9B5','#F6EBD0','#2B1A14'),
  dye('#132C4C','#2A5580','#8E2C22','#E8CB95','#B8432C','#D9964A','#7FA68B','#A9C6CC','#F4E6C6','#0B1526'),
  dye('#5B2411','#C26A35','#2F4B4A','#F0D3A0','#7C1F1A','#2F5F72','#4B6B45','#94A05A','#F7E8C8','#251009')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h),q={...p,g:p.d,a:v==1?p.i:p.a};abrash(g,0,0,w,h,p.g,4+v,.035);
  const M=v==0?quad([[0,-215],[26,-186],[26,-168],[76,-168],[104,-140],[104,-112],[158,-112],[184,-86],[184,-52],[212,-52],[238,-24],[238,0]]):v==1?quad([[60,-205],[98,-168],[98,-138],[150,-138],[212,-76],[212,-46],[248,-46],[248,0]]):v==3?quad([[0,-250],[46,-188],[86,-188],[86,-148],[136,-148],[136,-104],[182,-104],[182,-62],[228,-62],[290,0]]):null;
  const F=v==0?quad([[0,-330],[180,-240],[268,-160],[268,-128],[320,-128],[356,-92],[356,-62],[396,-62],[430,-24],[430,0]]):v==1?quad([[0,-380],[300,-160],[300,-110],[348,-110],[410,-48],[410,0]]):v==3?quad([[170,-300],[250,-150],[330,-112],[330,-70],[392,-70],[424,0]]):null;
  const L=[[p.a,p.b],[p.b,p.a],[p.c,p.i],[p.s,p.t2],[p.t2,p.b]],Q=[[q.a,q.b],[q.c,q.a],[p.s,q.i],[p.t2,q.a]];
  const set=(P,C,s)=>[{n:7*s*s,gap:1.6,sp:34*s,node:1,off:1,body:z=>{const l=(z%2?52:44)*s,a=(z>>1)%8*PI/4+PI/8*(z%3?1:0),b=z%5<3?.5:-.5;return[.12,.34,.56,.78].map(t=>{const x=l*t,y=b*l*(t*t-.45*t);return[x*cos(a)-y*sin(a),x*sin(a)+y*cos(a),l*(t>.7?.12:.19)]})},fn:(g,x,y,z)=>{const l=(z%2?52:44)*s,a=(z>>1)%8*PI/4+PI/8*(z%3?1:0);saw(g,x,y,l,a,z%5<3?.5:-.5,P,...C[z%C.length])}},
   {r:15*s,n:20,gap:1.6,node:1,fn:(g,x,y,z,ax)=>fan(g,x,y,15*s,ax==1?PI/2:ax==2?0:floor(z/7)%4*PI/2,P,z)},{r:9*s,n:16,node:1,fn:(g,x,y,z)=>oct(g,x,y,9*s,P,z)},
   {n:14,gap:1,off:1,body:z=>{const a=z%8*PI/4;return[.25,.7].map(t=>[17*s*t*cos(a),17*s*t*sin(a),3.2*s])},fn:(g,x,y,z)=>saw(g,x,y,17*s,z%8*PI/4,0,P,...C[(z>>3)%C.length],.22)},
   {r:4.6*s,n:9,fn:(g,x,y,z)=>oct(g,x,y,4.6*s,P,z,8)},...small(P,P.k,[['bud',.95,8,[0,1,2,3],.9]]),specks(P,[P.a,P.s,P.i],10)];
  if(F){g.save();g.beginPath();g.rect(0,0,w,h);g.translate(cx,cy);F.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip('evenodd');g.translate(-cx,-cy);abrash(g,0,0,w,h,p.d,9,.03);g.restore();yield}
  const S=v==2?1.3:1.12;
  yield*quarters(g,cx,cy,w,h,strew(X,Y,only(M,F,8),set(p,L,S),{seed:[3,8,14,5][v],vine:p.s,k:p.k,reach:64}));yield;
  if(F){yield*quarters(g,cx,cy,w,h,strew(X,Y,only(F,0,8),set(q,Q,.8),{seed:6+v,vine:p.s,k:p.k}));g.save();g.translate(cx,cy);rim(g,F,[[2.2,p.i],[1,p.k],[3.2,p.b],[1,p.k]],1.2,p.k);g.restore();yield}
  if(M){const mg=v==1?p.b:p.d,ig=v==1?p.g:p.c;g.save();g.translate(cx,cy);for(const s of[1,-1]){const e=max(...M.map(a=>a[0])),t=max(...M.map(a=>a[1]));fan(g,s*(e+15),0,17,s>0?0:PI,p,1);fan(g,0,s*(t+15),17,s*PI/2,p,1)}
   const I=sc(M,.74);wash(g,M,-cx,-cy,w,h,mg,12);g.restore();yield;const P={...q,g:mg,b:v==1?p.d:p.b};yield*quarters(g,cx,cy,w,h,strew(min(X,300),min(Y,260),only(I,M,12.5,4),set(P,[[P.a,P.c],[P.c,P.a],[p.s,p.i]],.62),{seed:4+v,vine:p.s,k:p.k}));
   g.save();g.translate(cx,cy);rim(g,M,[[3.4,p.a],[1,p.k],[4.4,v==1?p.d:p.b],[1,p.k],[1.4,p.i],[.9,p.k]],1.4,p.k);beads(g,inset(M,6.7),7,1,p.i);wash(g,I,-cx,-cy,w,h,ig,5);rim(g,I,[[2,p.i],[.9,p.k],[3,p.b],[.9,p.k]],1.2,p.k);g.restore();yield*quarters(g,cx,cy,w,h,strew(min(X,240),min(Y,200),only(0,I,8),set({...p,g:ig},L,.7),{seed:2,vine:p.s,k:p.k}))}yield}};

/* ---------- 2 Bakhshayesh: a giant herati on open camel wool ---------- */
designs['bakhshayesh-herati']={fa:'بخشایش ماهی‌درهم',en:'Bakhshayesh giant herati',from:'Bakhshayesh',tone:['brown','turquoise','rose','navy'],
 dyes:[dye('#4A2E18','#B98A58','#7A2E22','#EBD3A6','#8F3324','#2C4A66','#4F6B52','#6F93A0','#F5E7C8','#20140D'),
  dye('#0F3D44','#5FA39B','#1D4C5C','#F1DDB0','#A63D2A','#D28C3C','#2B5F52','#1F4E66','#F8EDD2','#0B2126'),
  dye('#5C2028','#C77F6E','#74252C','#F3D9B4','#7A2230','#33566E','#5F7048','#8FA9A6','#FAEBD2','#2A0F13'),
  dye('#14223E','#22395F','#0F1B33','#D9B27C','#B5462E','#7FA0B4','#8C8A54','#4F7F86','#F0DDB8','#070D1A')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o;abrash(g,0,0,w,h,p.g,7+v,.055);
  const S=[1,.74,1.32,.88][v],a=118*S,b=104*S,ln=(g,q,c,l)=>{for(const[f,z]of[[p.k,l+1.8],[c,l]]){Pt(g,q);g.strokeStyle=f;g.lineWidth=z;g.lineJoin='miter';g.stroke()}};
  // one herati: a lozenge round a rosette, four great leaves bent about it, palmettes on its points
  const her=cell(a*2+20,b*2+20,g=>{const A=a*.5,B=b*.54,D=v==3?stair(Dm(A,B),7):Dm(A,B);if(v!=1)poly(g,D,T(p.g,v==3?.05:-.045));ln(g,D,p.b,3*S);ln(g,sc(D,.8),p.s,1.2*S);
    for(const s of[-1,1])for(const e of[-1,1]){g.save();g.scale(s,e);oct(g,a*.234,b*.158,a*.09,p,0);oct(g,a*.109,b*.331,a*.07,p,2);
      saw(g,a*.7,-b*.15,a*.68,-PI+.8,.26,p,v==2?p.c:p.t2,p.a,.125);g.restore()}
    oct(g,0,0,a*.17,p,v==1?1:0);for(const s of[-1,1]){fan(g,s*A*1.06,0,a*.15,s>0?0:PI,p,1);fan(g,0,s*B*1.06,a*.17,s*PI/2,p,2)}});yield;
  const mid=cell(a*1.1,b*1.1,g=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);saw(g,a*.1,0,a*.24,.5,0,p,p.s,p.t2);saw(g,a*.1,0,a*.24,-.5,0,p,p.s,p.t2);oct(g,a*.29,0,a*.055,p,1);g.restore()}oct(g,0,0,a*.17,p,3)});yield;
  // fillers lie only where the herati leaves the wool open
  const f=strew(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+2,b+2);k.globalCompositeOperation='destination-out';for(const[i,j]of[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]]){her.lay(k,i,j);her.lay(k,a+i,b+j);mid.lay(k,a+i,j);mid.lay(k,i,b+j)}},[{r:4.4*S,n:9,gap:2,sp:15*S,fn:(g,x,y,z)=>oct(g,x,y,4.4*S,p,z)},...small(p,p.k,[['bud',.9,12,[0,1,2],2,9]])],{seed:9+v});yield;
  const bg=cell(a*2,b*2,g=>quarterly(g,f));
  for(const[,,x,y]of grid(cx,cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)mid.lay(g,x,y);for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))her.lay(g,x,y);yield}};

/* ---------- 3 Karaja: three medallions in a row ---------- */
designs['karaja-row']={fa:'قراجه سه‌ترنج',en:'Karaja three medallions',from:'Karaja',tone:['navy','red','green','saffron'],
 dyes:[dye('#121D3A','#182B52','#8E2A20','#E7CB98','#A8351F','#5F93A6','#8C9A5E','#D0893B','#F4E6C6','#080C1A'),
  dye('#5D1418','#A02A22','#1C2F50','#EBCF9C','#1F3F62','#D59442','#7C9468','#6FA0A4','#F6E8C9','#1B090B'),
  dye('#12382B','#1F5A44','#7E2420','#EAD09A','#B24128','#D79A44','#8FB07A','#5F9CA0','#F5E8C8','#07160F'),
  dye('#5C3208','#D59A2E','#7C2318','#F6E2AE','#8E2A1C','#1F4B5E','#4E6B3A','#2F7476','#FBF0CF','#26140A')],
 draw:function*(G,W,HH,p,o){yield*turnd(G,W,HH,o,function*(w,h,o){const{cx,cy,v}=o,g=G,[X,Y]=EX(o,w,h),F=room(o,w,h);abrash(g,0,0,w,h,p.g,5+v,.03);
  const B=[[1.6,0,p.k],[5,'pole',p.k],[1.4,0,p.i],[19,['vine','star','leaf','turtle'][v],p.d,v],[1.4,0,p.i],[5,'teeth',p.b,3],[1.6,0,p.k]],bh=H0(B),mh=min(118,h/2-bh-8);
  // the hooked hexagon of the middle, the eight-pointed star beside it
  const mk=(R,H,k)=>{const O=k%2?(v==2?stair(Oc(R*.98,H,.46),8):Star(R)):v==1?Oc(R*1.02,H,.5):v==3?stair(Dm(R*1.12,H*1.12),9):v==2&&k==0?stair(Oc(R,H,.6),10):Hx(R*1.04,H,.56),D=[p.d,p.b,p.c][k%3],E=[p.a,p.d,p.i][k%3],F=[p.b,p.t2,p.d][k%3],s=min(R,H)/80;return[O,cell(R*2.3+30,H*2.3+30,g=>{if(!(k%2)&&v!=3)hooks(g,O,10*s,9*s,p.a,p.k,1.7);
     poly(g,O,D,p.k,1.4);rim(g,O,[[2.6,p.i],[1,p.k],[4.4*s,D],[1,p.k],[2,p.a]],1);beads(g,inset(O,3.6+2.2*s),6*s,1,p.i);
     const I=inset(O,14*s),J=sc(I,.66),P={...p,a:E==p.a?p.b:p.a,g:E};poly(g,I,E,p.k,.9);wash(g,I,-R*1.2,-H*1.2,2.4*R,2.4*H,E,k+2,.025);
     quarterly(g,strew(R*1.1,H*1.1,only(J,I,3.5),[{r:7*s,n:9,sp:20*s,fn:(g,x,y,z)=>oct(g,x,y,7*s,P,z)},{r:3.6*s,n:6,fn:(g,x,y,z)=>oct(g,x,y,3.6*s,P,z+1)},...small(P,p.k,[['bud',.8,6,[0,1,2],.8]]),specks(P,[p.b,p.k],8)],{seed:4+k}));
     hooks(g,J,7*s,5.6*s,p.b,p.k,1.3);poly(g,J,F,p.k,1.2);rim(g,J,[[1.8,p.i],[.9,p.k],[2.6,p.a],[.9,p.k]],1);
     if(R>H*1.3)quarterly(g,strew(R,H,b=>{only(0,J,10)(b);b.beginPath();b.arc(0,0,H*.5,0,TAU);b.fill()},[{r:7,n:10,fn:(g,x,y,z)=>oct(g,x,y,7,{...p,g:F},z)},...small(p,p.k,[['bud',.9,7,[0,2,3],1]])],{seed:3}));
     const Z=min(R,H)*.36;for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);fan(g,Z*.86,0,Z*.36,0,p,k+1);g.rotate(PI/4);saw(g,Z*.35,0,Z*.7,0,0,p,p.s,p.t2);g.restore()}oct(g,0,0,Z*.52,p,k)})]};
  const RB=[176,170,172,176][v],big=mk(RB,mh,0);yield;const s1=mk(64,64,1);yield;const s2=mk(v==2?70:66,68,2);yield;
  const half=m=>m==big?RB*(v==3?1.12:1.04)+12:m==s1?68:80,seq=[s1,s2,s1,big],place=[[0,big]];let x=half(big)+68;for(let i=0;x<X+190;i++){const m=seq[i%4];if(F&&x+half(m)-14>F[0])break;place.push([x,m]);x+=half(m)+half(seq[(i+1)%4])}
  const outs=place.map(([x,m])=>mv(m[0],x,0));
  const f=strew(X,Y,b=>{b.fillStyle=b.strokeStyle='#000';F?b.fillRect(0,0,F[0],F[1]):b.fillRect(0,0,X+2,Y-bh-2);b.globalCompositeOperation='destination-out';outs.forEach(q=>cutq(b,q,11))},[{r:12,n:14,sp:34,node:1,fn:(g,x,y,z,ax)=>ax==2?oct(g,x,y,12,p,z):fan(g,x,y,12,z%2?-PI/2:PI/2,p,z)},{n:12,gap:1,off:1,body:z=>{const a=z%8*PI/4;return[.2,.5,.8].map(t=>[24*t*cos(a),24*t*sin(a),t>.7?2.6:4.4])},fn:(g,x,y,z)=>saw(g,x,y,24,z%8*PI/4,0,p,...[[p.a,p.b],[p.s,p.t2],[p.b,p.a]][(z>>3)%3],.2)},{r:7,n:10,node:1,fn:(g,x,y,z)=>oct(g,x,y,7,p,z)},{r:4.2,n:8,fn:(g,x,y,z)=>oct(g,x,y,4.2,p,z+2)},...small(p,p.k,[['bud',.9,7,[0,1,2,3],.9]]),specks(p,[p.a,p.s],9)],{seed:11+v,vine:p.s,k:p.k,reach:46});yield;
  yield*quarters(g,cx,cy,w,h,f);for(const[x,m]of place)for(const s of x?[1,-1]:[1])m[1].lay(g,cx+s*x,cy,s);yield;
  yield*stripes(g,w,0,B,p,cx);yield*stripes(g,w,h,B,p,cx,1);yield})}};
/* ---------- 4 Qashqai: three hooked diamonds among a thousand small things ---------- */
designs['qashqai-diamonds']={fa:'قشقایی سه‌لوزی',en:'Qashqai hooked diamonds',from:'Fars',tone:['red','navy','green','saffron'],
 dyes:[dye('#5C0F16','#96202A','#13213F','#EBCB93','#1C3E66','#D88B32','#4F8068','#6FA1A8','#F5E6C6','#17070B'),
  dye('#111A38','#192A54','#8C1F24','#EBCB93','#A82C28','#D9953B','#5C917A','#7DA9BE','#F5E6C6','#070A18'),
  dye('#0F3A30','#1D6650','#6E1B22','#F0D49E','#A5302A','#E0A03E','#9DB86F','#7CC0B4','#F8EBCB','#061610'),
  dye('#643407','#DB9B2A','#8A2119','#F8E6B4','#16355A','#A62F1F','#3F6B47','#2C7478','#FCF2D2','#241206')],
 draw:function*(G,W,HH,p,o){yield*turnd(G,W,HH,o,function*(w,h,o){const{cx,cy,v}=o,g=G,[X,Y]=EX(o,w,h),F=room(o,w,h);abrash(g,0,0,w,h,p.g,15+v,.035);
  const B=v==2?[]:v==1?[[1.4,0,p.k],[7,'dog',p.d,0],[1.2,0,p.i],[13,'ess',p.d,1],[1.2,0,p.i],[1.4,0,p.k]]:[[1.4,0,p.k],[5,'dia',p.k],[1.2,0,p.i],[15,v?'star':'vine',p.d,v],[1.2,0,p.i],[4,'dot',p.b],[1.4,0,p.k]],bh=H0(B),in2=h/2-bh;
  const life=(P,s=1,big=1)=>[...(big?small(P,P.k,[[['goat','bird'],1.35*s,40,[0,2,3],2,40],[['bush','boteh'],1.3*s,22,[0,1,3],1.6,30],['kochak',1.15*s,22,[0,1,2],1.6,34]]):[]),...small(P,P.k,[[['esse','comb','star','rose','carn'],1.05*s,9,[0,1,2,3],1.2],['chick',.85*s,14,[0,3],1.2],['bud',.95*s,6,[0,1,2,3,4],.9],['cross',.95*s,5,[0,1,3],.8]]),specks(P,[P.a,P.s,P.b],7)];
  const gem=(R,H,k,n)=>{const st=v==1||v==2&&k%2,O=st?stair(Dm(R,H),8):Dm(R,H),dz=[[p.d,p.a,p.b],[p.b,p.d,p.a],[p.c,p.b,p.d]][k%3];return cell(R*2+36,H*2+36,g=>{if(!st&&v!=3)hooks(g,O,10,9,p.a,p.k,1.8);let q=O,s=1;for(let e=0;e<n;e++){const f=dz[e%3],lt=f==p.a,P={...p,g:f,a:lt?p.b:p.a,b:f==p.b?p.c:lt?p.d:p.b,i:lt?p.b:p.i};poly(g,q,f,p.k,1.3);wash(g,q,-R,-H,2*R,2*H,f,e+k,.025);
      const sn=e<n-1?s-[.3,.27,.2][e%3]*(n>3?.85:1):0,J=sn>.08?(st?stair(Dm(R*sn,H*sn),8):Dm(R*sn,H*sn)):null;
      quarterly(g,strew(R*s,H*s,only(J,q,J?6.5:7),life(P,.92,(s-sn)*H>46),{seed:7+e*3+k}));
      rim(g,q,[[1.8,lt?p.d:p.i],[.9,p.k],[2.4,e%2?p.c:p.b],[.9,p.k]],1);if(J&&!st)hooks(g,J,8,6,lt?p.b:p.a,p.k,1.4);if(!J)break;q=J;s=sn}
      const z=min(R,H)*.16;hooks(g,Dm(z*1.1),6,5,p.i,p.k,1.3);poly(g,Dm(z*1.1),p.b,p.k,1);knit(g,BM.kochak,z*.11,pots(p,3),p.k)})};
  let place=[],outs=[];if(v==3){const a=122,b=86,m=[0,1,2].map(k=>gem(a*.9,b*.88,k,3));yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))place.push([m[abs(j)%2?2:abs(i)%4?1:0],x-cx,y-cy]);outs=[[0,0],[a,b],[2*a,0],[3*a,b],[4*a,0],[5*a,b],[6*a,0],[7*a,b],[0,2*b],[2*a,2*b],[4*a,2*b],[a,3*b],[6*a,2*b]].map(([x,y])=>mv(Dm(a*.9,b*.88),x,y))}
  else if(v==2){const m=gem(330,250,0,5),s=gem(120,96,1,3);place=[[m,0,0]];outs=[Dm(330,250)];for(const e of[1,-1]){for(let i=0;i<4;i++){place.push([s,e*(462+i*250),0]);if(e>0)outs.push(mv(Dm(120,96),462+i*250,0))}}}
  else{const R=v?205:214,H=in2-9,r=v?112:118,m=gem(R,v?H+6:H,0,4);yield;const s=gem(r,H*.94,1,3),t=gem(r,H*.94,2,3);place=[[m,0,0]];outs=[Dm(R,H)];let x=R+r+14;for(let i=0;x<X+r&&!(F&&x+r-8>F[0]);i++){for(const e of[1,-1])place.push([i%2?t:s,e*x,0]);outs.push(mv(Dm(r,H*.94),x,0));x+=2*r+16}}yield;
  const f=v==3?[]:strew(X,Y,b=>{b.fillStyle=b.strokeStyle='#000';F?b.fillRect(0,0,F[0],F[1]):b.fillRect(0,0,X+2,Y-bh-2);b.globalCompositeOperation='destination-out';outs.forEach(q=>cutq(b,q,v==1?9:12))},life(p,1.05),{seed:21+v});yield;yield*quarters(g,cx,cy,w,h,f);
  // between two lozenges runs one row of hooks, turned towards the middle, and a star stands where the bands cross
  if(v==3){const a=122,b=86,hk=cell(a*2+36,b*2+36,g=>hooks(g,[[0,-b*.88],[a*.9,0],[0,b*.88]],10,9.5,p.a,p.k,1.8));for(const[,x,y]of place)if(abs(x)>1)hk.lay(g,cx+x,cy+y,x<0?1:-1);for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2){poly(g,mv(Star(8.4),x,y),p.i,p.k,.9);poly(g,mv(Star(5.6),x,y),p.b,p.k,.4);poly(g,mv(Dm(2.4),x,y),p.i)}}
  for(const[m,x,y]of place)m.lay(g,cx+x,cy+y);yield;if(bh){yield*stripes(g,w,0,B,p,cx);yield*stripes(g,w,h,B,p,cx,1)}yield})}};

/* ---------- 5 Khamseh: the bird carpet ---------- */
designs['khamseh-birds']={fa:'خمسه مرغی',en:'Khamseh bird carpet',from:'Fars',tone:['navy','ivory','turquoise','red'],
 dyes:[dye('#101B36','#16274A','#7A1D20','#EACB92','#B8352B','#D98F35','#5E8F6C','#74A6B8','#F6E8CA','#060A16'),
  dye('#54201A','#EADBB8','#9C2B24','#B23A2B','#25507A','#D58D33','#5C7F4E','#7DAFBE','#FBF3DC','#2A130F'),
  dye('#093F48','#1F8A8C','#8E2520','#F5DDA6','#B83A26','#E39A3A','#174C55','#9BD0BE','#FBF0D2','#04191E'),
  dye('#5E0F14','#B0272A','#152748','#F2D6A0','#1C4570','#E09A3C','#7BA07A','#8FC0C6','#F8EBCD','#1A070A')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,X=max(cx,w-cx);abrash(g,0,0,w,h,p.g,31+v,.03);
  const lt=v==1,bird=(P,u,n)=>[0,1,2,3].slice(0,n).map(k=>spr(BM.bird,u,{...pots(P,k),...(lt&&k==3?{A:P.t2,B:P.d}:{})},P.k));
  const tiny=P=>[...small(P,P.k,[[['chick'],1,16,[0,1,2,3],1.3,22],[['rose','star','comb','carn'],1.05,8,[0,1,2],1.2],['bud',.95,6,[0,1,2,4],.9],['cross',.95,5,[0,1,2],.8]]),specks(P,[P.a,P.s,P.b],7)];
  const Q=room(o,w,h);
  if(v==0){ // the flock: rank after rank, a bush between two birds
   const u=2.45,Na=Q&&floor((Q[0]-22)/60-.5)+.5,Nb=Q&&round((Q[1]-23)/52),a=Q?(Q[0]-22)/Na:60,b=Q?(Q[1]-23)/Nb:52,B=bird(p,u,4),T1=[0,1,3].map(k=>spr(BM.bush,1.75,pots(p,k),p.k)),Y0=ceil(cy/b),at=[];for(let j=-Y0;j*b<h-cy+b;j++)for(let i=0;i*a<X+a;i++){const e=abs(j)%2,x=i*a+(e?a/2:0);if(Q&&(x>Q[0]-20||abs(j)>Nb))continue;if(e?i%3==1:i%3==0)at.push([T1[(i+abs(j))%3],x,j*b,13]);else at.push([B[(i+abs(j)*2+(j<0?1:0))%4],x,j*b,17])}
   const f=strew(X,h,k=>{k.fillStyle='#000';Q?k.fillRect(0,cy-Q[1],Q[0],2*Q[1]):k.fillRect(0,0,X+2,h+2);k.globalCompositeOperation='destination-out';for(const[c,x,y]of at)for(const[i,j]of[[0,0],[3.4,0],[-3.4,0],[0,3.4],[0,-3.4]])c.lay(k,x+i,y+cy+j)},tiny(p),{seed:6,sym:1});yield;yield*halves(g,cx,f);for(const s of[1,-1]){for(const[c,x,y]of at)if(s>0||x)c.lay(g,cx+s*x,cy+y,s);yield}}
  if(v==1||v==3){ // cells, each with a pair of birds about a small tree
   const hex=v==1,a=hex?(Q?Q[0]/round(Q[0]/100):92):104,b=hex?(Q?Q[1]/3.46:84):96,G=hex?[p.g,p.a,p.g,p.b,T(p.g,-.06)]:[p.g,p.d,p.g,p.a,p.g],O=hex?quad([[a*.3,-b*.64],[a*.94,-b*.3]]):stair(Dm(a*.97,b*.95),9),cs=G.map((f,n)=>{const l=okl(f)[0]>.62,P={...p,g:f,a:l?(f==p.a?p.b:p.b):f==p.a?p.g:okl(p.a)[0]>.6?p.a:p.i,b:l?p.d:f==p.b?p.c:okl(p.b)[0]<.42?p.c:p.b,c:f==p.c?p.d:l?p.t2:p.t2,i:l?p.d:p.i};return cell(a*2+8,b*2+8,g=>{poly(g,O,f,p.k,1.3);wash(g,O,-a,-b,2*a,2*b,f,n+2,.03);const u=hex?1.95:2.05,bx=a*(hex?.45:.4),by=hex?0:2,B=bird(P,u,3)[n%3],t=spr(BM.tree,hex?1.75:2.2,pots(P,n%2?2:0),p.k);
      quarterly(g,[]);const f1=strew(a,b*2,k=>{k.translate(0,b);only(0,O,7)(k);k.globalCompositeOperation='destination-out';k.fillRect(bx-19,by-18,38,35);k.fillRect(-1,-t.h/2-2,t.w/2+3,t.h+4)},tiny(P),{seed:n+3,sym:1});for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,-b);f1.forEach(z=>z(g));g.restore();B.lay(g,s*bx,by,-s)}t.lay(g,0,0);rim(g,O,[[2,l?p.b:p.i],[.9,p.k],[2.4,n%2?p.a:p.c],[.9,p.k]],1)})});yield;
   const q=hex?[a,b*.94]:[a,b];if(hex){g.fillStyle=p.k;g.fillRect(0,0,w,h);const f=strew(X,max(cy,h-cy),0,[...small({...p,a:p.i},p.k,[['bud',.95,6,[0,1,2],1]])],{seed:2});yield*quarters(g,cx,cy,w,h,f)}else{yield*quarters(g,cx,cy,w,h,strew(X,max(cy,h-cy),0,tiny(p),{seed:2}))}
   for(const[i,j,x,y]of grid(cx,cy,w,h,q[0],q[1]))if(!((i+j)%2))cs[((abs(i)+abs(j))/2+abs(j))%5].lay(g,x,y);yield}
  if(v==2){ // great stepped lozenges on a pole, the birds fly round them
   const O=k=>stair(Dm(k?96:226,k?92:176),10),m=[0,1].map(k=>{const R=k?96:226,H=k?92:176;return cell(R*2+10,H*2+10,g=>{let s=1;[p.d,p.a,p.b,p.d].slice(0,k?3:4).forEach((f,e,L)=>{const q=stair(Dm(R*s,H*s),10),l=f==p.a,P={...p,a:l?p.b:p.a,b:f==p.b?p.c:p.b,i:l?p.d:p.i};poly(g,q,f,p.k,1.4);wash(g,q,-R,-H,2*R,2*H,f,e,.03);const n=e==L.length-1?0:s-(k?.33:.24);quarterly(g,strew(R*s,H*s,only(n?stair(Dm(R*n,H*n),10):0,q,7),tiny(P).slice(1),{seed:e+k+4}));rim(g,q,[[2,l?p.b:p.i],[.9,p.k],[2.4,p.c],[.9,p.k]],1);s=n});knit(g,BM.kochak,k?2:3,pots(p,3),p.k)})});yield;
   const B=bird(p,1.75,4),z1=Q?(Q[1]-184)/184:1,out=Q?[[0,0,0],[(Q[0]+226)/2,0,1],[0,Q[1]-3-92*z1,1]]:[[0,0,0],[330,0,1],[540,0,1],[750,0,1],[960,0,1],[0,270,1]];const f=strew(X,h,k=>{k.fillStyle='#000';Q?k.fillRect(0,cy-Q[1],Q[0],2*Q[1]):k.fillRect(0,0,X+2,h+2);k.globalCompositeOperation='destination-out';k.translate(0,cy);for(const[x,y,q]of out)for(const s of y?[1,-1]:[1])cutq(k,mv(y?sc(O(q),z1):O(q),x,y*s),4)},[{r:17,n:12,gap:1,sp:37,off:1,fn:(g,x,y,z)=>B[z%4].lay(g,x,y,z%8>5?-1:1)},...small(p,p.k,[['bush',1.4,20,[0,1,3],1.5,30]]),...tiny(p)],{seed:8,sym:1});yield;yield*halves(g,cx,f);for(const[x,y,q]of out)for(const s of x?[1,-1]:[1])for(const e of y?[1,-1]:[1])m[q].lay(g,cx+s*x,cy+y*e,y?z1:1,y?z1:1);yield}}};

/* ---------- 6 Afshar: roses and boteh in a lattice of lozenges ---------- */
const rose=(g,x,y,r,p,c)=>{g.save();g.translate(x,y);const L=[T(c,-.12),T(c,-.04),T(c,.05),T(c,.13,.85)];for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8+PI/8);poly(g,[[r*.5,-r*.36],[r*.86,-r*.33],[r,-r*.12],[r*.92,0],[r,r*.12],[r*.86,r*.33],[r*.5,r*.36]],L[i%2],p.k,.7);g.restore()}
 poly(g,Oc(r*.72),L[1],p.k,.4);for(const[a,s,f]of[[.2,.64,2],[.6,.52,0],[1,.42,3],[1.45,.32,1],[1.9,.22,0]]){g.save();g.translate(r*.05*(s-.4),-r*.06*(.7-s));g.rotate(a);poly(g,[[-r*s,-r*s*.35],[-r*s*.3,-r*s],[r*s*.55,-r*s*.85],[r*s,r*s*.1],[r*s*.35,r*s*.9],[-r*s*.6,r*s*.7]],L[f],T(c,-.2),.3);g.restore()}poly(g,Dm(r*.12),p.i);g.restore()};
designs['afshar-roses']={fa:'افشار گل‌سرخ',en:'Afshar roses',from:'Kerman',tone:['ivory','navy','green','copper'],
 dyes:[dye('#54231C','#EBDDBD','#22365A','#C9545A','#A83A34','#2F5A80','#64814E','#8FAE9C','#FBF4E0','#25120F'),
  dye('#141F42','#1C2E5E','#8A2430','#DE8A80','#B73A3E','#E4B765','#6F9A72','#7FA9C4','#F7E9CC','#080C1C'),
  dye('#0E3B2C','#2B6B4C','#7D1F2C','#EDA08E','#B2333E','#EBC476','#A9BF72','#174A3A','#F9EDD0','#05160F'),
  dye('#5A2210','#C8703F','#5A1A1C','#F3C9A2','#9A2430','#27506A','#4A6B40','#F0C878','#FAECD0','#220D08')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h),[a,b]=[[58,68],[50,56],[96,104],[64,60]][v],lt=v==0;g.fillStyle=p.g;g.fillRect(0,0,w,h);abrash(g,0,0,w,h,p.g,41+v,.03);
  const D=Dm(a*.985,b*.985),G=v==3?[p.g,p.d,p.c,p.b,p.g,p.t2]:v==1?[p.g,p.d]:v==2?[p.g,T(p.g,-.09),p.d]:[p.g,T(p.g,-.045,1.2)];
  // a spray: rose, buds and toothed leaves on straight stems
  const spray=(g,P,s,c)=>{const l=(q,f,z)=>{g.strokeStyle=f;g.lineWidth=z;g.lineJoin='miter';g.beginPath();for(const m of q)m.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()},Q=[[[0,34],[0,-30]],[[0,22],[13,9],[13,4]],[[0,22],[-13,9],[-13,4]],[[0,-8],[11,-19]],[[0,-8],[-11,-19]]];g.save();g.scale(s,s);l(Q,P.k,2.4);l(Q,P.s,1.2);for(const e of[-1,1]){saw(g,0,30,17,e>0?-.62:PI+.62,0,P,P.s,P.t2,.24);saw(g,e*7,16,12,e>0?.35:PI-.35,0,P,P.s,P.t2,.24);saw(g,e*13,8,11,e>0?-.9:PI+.9,0,P,P.t2,P.s,.24);saw(g,0,-14,12,-PI/2+e*1.05,0,P,P.s,P.t2,.24);rose(g,e*20,0,6,P,c[1]);rose(g,e*13,-22,4.8,P,c[2]);oct(g,e*8,26,2.6,P,1)}rose(g,0,-2,12.5,P,c[0]);rose(g,0,-33,5.6,P,c[1]);poly(g,Dm(2.4),P.b,P.k,.6);g.restore()};
  const beds=G.map((f,n)=>{const l=okl(f)[0]>.6,P={...p,g:f,s:l?T(p.s,-.06):p.s,a:l?p.b:p.a};return[0,1].map(m=>cell(a*2+4,b*2+4,g=>{poly(g,D,f);wash(g,D,-a,-b,2*a,2*b,f,n+m*5+2,.03);const c=f==p.b||f==p.d?[p.a,p.c,p.i]:[l||v==3?p.b:p.a,p.a,p.c];const S=v==2?1.42:v==1?.7:.92,bt=(v==1&&m)||(v==0&&m)||(v==3&&m);
     let F;if(bt){const u=v==1?2.3:2.75,t=spr(BM.boteh,u,{...pots(P,l?1:0),...(f==p.b?{A:p.a,B:p.d,C:p.c}:{})},p.k);F=strew(a*2,b*2,k=>{k.translate(a,b);only(0,D,7)(k);k.globalCompositeOperation='destination-out';k.fillRect(-t.w/2-1,-t.h/2-1,t.w+2,t.h+2)},[{r:3.6,n:4,fn:(g,x,y,z)=>oct(g,x,y,3.6,P,z)},...small(P,p.k,[['bud',.9,5,[0,1,2],1]]),specks(P,[P.s,P.a],6)],{seed:n+3,sym:0});g.save();g.translate(-a,-b);F.forEach(z=>z(g));g.restore();t.lay(g,0,0)}
     else{quarterly(g,strew(a,b,k=>{only(0,D,7)(k);for(const[i,j]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]]){k.save();k.translate(i,j);spray(k,P,S,c);k.restore()}},[...small(P,p.k,[['bud',.95,5,[0,1,2],1]]),{r:2.6,n:5,fn:(g,x,y,z)=>oct(g,x,y,2.6,P,z)},specks(P,[P.s,P.a],6)],{seed:n+9}));spray(g,P,S,c)}}))});yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b)){if((i+j)%2)continue;const k=v==3?(((i+j)/2%G.length)+G.length)%G.length:v==1?abs(j)%2:v==2?(abs(j)%2?1:abs(i)%4==2?2:0):(abs(i)%2),m=v==0?abs(i)%2:v==1?abs(j)%2:v==3?abs(j)%2:0;beds[k][m].lay(g,x,y,(v==1&&m&&x<cx)?-1:1)}yield;
  // the lattice: a toothed stem with a flower on each crossing
  const st=cell(a+8,b+8,g=>{for(const[f,z]of[[p.k,5],[v==0?p.d:v==2?p.a:p.i,3],[v==0?p.a:p.b,1.2]]){g.strokeStyle=f;g.lineWidth=z;g.beginPath();g.moveTo(-a/2-2,-b/2-2*b/a);g.lineTo(a/2+2,b/2+2*b/a);g.stroke()}const n=v==2?6:4,t=atan2(b,a);for(let i=0;i<n;i++)for(const s of[1,-1]){const q=(i+.7)/(n+.4)-.5;saw(g,q*a,q*b,v==2?11:8,t+s*(q<0?PI-.75:.75),0,p,p.s,p.t2,.26)}});
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))st.lay(g,x+a/2,y+b/2,(i+j)%2?1:-1,1);yield;const kn=v==2?11:7;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)oct(g,x,y,kn,p,v==0?1:abs(j)%2?1:3);yield}};

/* ---------- 7 Baluch: mina khani, plum dark ---------- */
designs['baluch-mina']={fa:'بلوچ مینا',en:'Baluch mina khani',from:'Khorasan',tone:['purple','brown','black','rose'],
 dyes:[dye('#32142C','#43193A','#1B1230','#E6CFA4','#A33A2C','#C97B3C','#7C6A55','#5C4A78','#F2E2C2','#10060F'),
  dye('#46301C','#B08A5C','#3A1C22','#5B2A20','#7A2A22','#1E2A44','#3E2C20','#6E4A2C','#F2E3C4','#1C110B'),
  dye('#1B1112','#291A1A','#5A1D1C','#D9A878','#9E3423','#3F5F86','#8C6B42','#6E2F28','#EFDFC0','#080405'),
  dye('#4E1828','#7C2A3E','#1E1A38','#EBCFAA','#C65A3C','#3E5488','#A9865C','#4F2A4A','#F6E7CB','#17070E')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,51+v,.035);
  const ln=(g,Q,c,z)=>{for(const[f,l]of[[p.k,z+1.8],[c,z]]){g.strokeStyle=f;g.lineWidth=l;g.lineJoin='miter';g.beginPath();for(const m of Q)m.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}};
  if(v==0||v==3){const a=v?72:50,b=v?66:48,S=v?1.4:1; // white daisies on a lattice of rings, red ones in their midst
   const ring=cell(a*2+4,b*2+4,g=>{const R=quad([[a*.28,-b*.98],[a*.72,-b*.62],[a*.98,-b*.2]]);ln(g,[[...sc(R,.98),sc(R,.98)[0]]],p.s,2*S);ln(g,[[...sc(R,.86),sc(R,.86)[0]]],v?p.c:p.t2,1*S);
     for(const s of[-1,1])for(const e of[-1,1]){saw(g,s*a*.5,e*b*.8,13*S,atan2(e*.42,s*.58)+s*e*PI*.62,0,p,p.s,p.t2,.22);saw(g,s*a*.86,e*b*.42,11*S,atan2(-e,-s*.5),0,p,p.t2,p.s,.22);oct(g,s*a*.42,e*b*.4,4.6*S,p,2);saw(g,s*a*.12,e*b*.14,16*S,atan2(e,s),0,p,p.s,p.t2,.18)}
     for(let i=0;i<4;i++){const x=[0,1,0,-1][i],y=[-1,0,1,0][i];oct(g,x*a*.52,y*b*.54,6.5*S,p,1)}oct(g,0,0,12*S,p,v?2:1);});yield;
   const f=strew(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+2,b+2);k.globalCompositeOperation='destination-out';for(const[i,j]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]]){ring.lay(k,i,j);ring.lay(k,a+i,b+j)}for(const[x,y]of[[a,0],[0,b]]){k.beginPath();k.arc(x,y,16*S,0,TAU);k.fill()}},[...(v?small(p,p.k,[['chick',1.05,16,[0,2],1.5,24],[['star','rose','carn'],1.05,8,[0,1,2],1.3]]):[]),...small(p,p.k,[['bud',.9,6,[0,1,2],1]]),specks(p,[p.s,p.a],7)],{seed:3});
   const bg=cell(a*2,b*2,g=>quarterly(g,f));for(const[,,x,y]of grid(cx,cy,w,h,a*2,b*2))bg.lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))ring.lay(g,x,y);yield;const P={...p,a:p.i},dz=[cell(44*S,44*S,g=>oct(g,0,0,15*S,{...P,b:p.b},0)),cell(44*S,44*S,g=>oct(g,0,0,15*S,{...P,a:p.a,b:p.c},0))];for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)dz[abs(j)%2&&v?1:0].lay(g,x,y);yield}
  if(v==1){ // camel ground with the tree of the prayer rugs: square boughs, each leaf a hand
   const a=88,b=66,Q={...p,a:p.b},tr=cell(a*2,b*2+4,g=>{const L=[[[0,-b-2],[0,b+2]]];for(const s of[-1,1])for(const e of[0,1])L.push([[0,-b/2+e*b+22],[s*(e?66:40),-b/2+e*b+22],[s*(e?66:40),-b/2+e*b+4]],[[s*22,-b/2+e*b+22],[s*22,-b/2+e*b+4]]);if(1)for(const s of[-1,1])L.push([[s*44,b/2+22],[s*44,b/2+4]]);ln(g,L,p.b,3.2);g.strokeStyle=p.i;g.setLineDash([2,3.4]);g.lineWidth=.9;g.beginPath();for(const m of L)m.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();g.setLineDash([]);
     const lf=(x,y,k,s=1)=>{const P=pots(p,k);for(let i=0;i<3;i++)for(const e of[-1,1])saw(g,x,y+7*s-i*6*s,(13-i*2)*s,e>0?-.55:PI+.55,0,p,i%2?p.c:p.b,i%2?p.t2:p.d,.24);poly(g,mv(Dm(5*s,7.5*s),x,y-10*s),k%2?p.c:p.d,p.k,.7);poly(g,mv(Dm(2.4*s,3.8*s),x,y-10*s),p.i)};
     for(const s of[-1,1]){lf(s*22,-b/2-5,0,.86);lf(s*40,-b/2-5,1,.86);lf(s*22,b/2-5,1,.86);lf(s*44,b/2-5,0,.86);lf(s*66,b/2-5,1,.86);for(const e of[0,1]){oct(g,s*(e?77:52),-b/2+e*b+25,5.4,{...p,a:p.i},0)}}for(const y of[-b/2+22,b/2+22])oct(g,0,y,8.5,{...p,a:p.i},0)});yield;
   const f=strew(a,b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+2,b+2);k.globalCompositeOperation='destination-out';for(const[i,j]of[[0,0],[1.5,0],[-1.5,0],[0,1.5],[0,-1.5]])for(const m of[1,-1])tr.lay(k,i,j,1,m)},[...small(p,p.k,[['star',.9,8,[1,2],1.4],['bud',.9,6,[0,1,3],1.4]]),specks(p,[p.b,p.s],9)],{seed:3});
   const bg=cell(a*2,b*2,g=>quarterly(g,f));for(const[i,j,x,y]of grid(cx,cy,w,h,a*2,b*2)){bg.lay(g,x,y);tr.lay(g,x,y)}yield;const bar=cell(12,b*2,g=>{g.fillStyle=p.d;g.fillRect(-6,-b,12,2*b);for(const s of[-1,1]){g.fillStyle=p.k;g.fillRect(s*5.4-.8,-b,1.6,2*b);g.fillStyle=p.i;g.fillRect(s*4.2-.4,-b,.9,2*b)}for(let i=0;i<12;i++)poly(g,mv(Dm(3,4.6),0,-b+(i+.5)*b/6),i%2?p.b:p.i,p.k,.5)});for(const[i,j,x,y]of grid(cx+a,cy,w,h,a*2,b*2))bar.lay(g,x,y);
   // the flowers of the border take the light wool, or they are lost on its dark ground
   if(room(o,w,h)){p.a='#C9A46E';p.b='#B5583C'}}
  if(v==2){ // turreted octagons in a net of hexagons
   const a=70,b=58,O=quad([[a*.36,-b*.98],[a*.62,-b*.62],[a*.62,-b*.5],[a*.98,-b*.36]]),gs=[p.d,p.g,p.b].map((f,n)=>cell(a*2+4,b*2+4,g=>{poly(g,O,f,p.k,1.2);wash(g,O,-a,-b,2*a,2*b,f,n+4,.03);const P={...p,b:f==p.b?p.d:p.b,g:f};quarterly(g,strew(a,b,k=>{only(0,O,7)(k);k.fillRect(0,0,36,31)},[{r:3.4,n:4,fn:(g,x,y,z)=>oct(g,x,y,3.4,P,z)},...small(P,p.k,[['bud',.9,5,[0,2,3],1]]),specks(P,[p.a,p.s],6)],{seed:n+2}));
      const R=quad([[8,-28],[8,-22],[20,-22],[20,-14],[32,-14],[32,-5]]);hooks(g,R,8,5,p.s,p.k,1.3);poly(g,R,n==1?p.d:p.c,p.k,1.1);rim(g,R,[[1.5,p.i],[.8,p.k],[2,p.a],[.8,p.k]]);for(const s of[-1,1])knit(g,BM.cross,1.2,pots(P,3),p.k);for(const s of[-1,1])poly(g,mv(Dm(3.4),s*23,0),p.i,p.k,.7);knit(g,BM.mem,2.3,{...pots(P,0),K:p.k},p.k);rim(g,O,[[1.8,p.a],[.8,p.k],[2.4,n==2?p.d:p.b],[.8,p.k],[.8,p.i]])}));yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))gs[((abs(j)+abs(i))/2+abs(j))%3|0].lay(g,x,y);const kn=cell(40,40,g=>{poly(g,Star(11),p.i,p.k,.9);poly(g,Star(7.4),p.b,p.k,.4);poly(g,Dm(3.4),p.i)});for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)kn.lay(g,x,y);yield}
  }};

/* ---------- 10 Gabbeh: glowing wool, a few small lives in it ---------- */

BM.fish=bm(`..A........ ..AA..AAA.. A..AAAABBA. AA.ABABABIA AAAABABABBA AA.ABABABBA A..AAAABBA. ..AA..AAA.. ..A........`);
BM.camel=bm(`............AA. ............AIA ............AAA ....A..A....A.. ...AA.AA...AA.. ..AAABAAAA.AA.. .AAABBBAAAAA... AAABCBCBAAA.... A.ABBBBBAA..... A.AAAAAAAA..... ..AA.A.AAA..... ..A..A.A.A..... ..A..A.A.A..... ..A..A.A.A.....`);

/* ---------- 11 Luri and Bakhtiari village octagons ---------- */
designs['luri-octagons']={fa:'لری هشت‌ضلعی',en:'Luri village octagons',from:'Luristan',tone:['navy','orange','gold','rose'],
 dyes:[dye('#15223F','#1F3558','#8E2620','#ECCF98','#B0402B','#5E9AA8','#5F8A5C','#D8913A','#F5E8C8','#080D1A'),
  dye('#662A12','#D9803F','#1F3A56','#F6DDA8','#8E2320','#2F6C74','#4F6E3E','#F0B65A','#FBEFD0','#260F08'),
  dye('#54390E','#C9A042','#6E1F1C','#F8EBC0','#9A2F22','#24506A','#4C6B38','#2C7A74','#FCF4D8','#1F1406'),
  dye('#58182C','#B24A58','#22264A','#F4D8AE','#7E1C34','#E0A04A','#4F7A66','#86B0B0','#F9ECD2','#220A14')],
 draw:function*(g,w,h,p,o){let{cx,cy,v}=o;const[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,91+v,.035);const L=c=>okl(c)[0]>.62;
  const pal=[[p.d,p.a,p.b],[p.a,p.b,p.c],[p.b,p.c,p.a],[p.c,p.i,p.d],[p.s,p.a,p.d],[p.t2,p.d,p.a]];
  const eight=(R,H,n,kind)=>{const[A,B,C]=pal[n%6],O=kind==2?stair(Oc(R,H,.44),6):kind==3?quad([[R*.3,-H],[R*.3,-H*.86],[R*.62,-H*.86],[R*.86,-H*.56],[R*.86,-H*.3],[R,-H*.3]]):Oc(R,H,.43);return cell(R*2+26,H*2+26,g=>{const s=min(R,H)/60,P={...p,g:A,a:L(A)?p.b==A?p.d:p.b:p.a,b:B==A?C:B,i:L(A)?p.d:p.i};if(v==2&&(kind==1||kind==3))hooks(g,O,9*s,8*s,p.a,p.k,1.6);poly(g,O,A,p.k,1.4);wash(g,O,-R,-H,2*R,2*H,A,n+3,.03);
     const q=min(R,H)*.62,S=kind==1?stair(Dm(q*1.15),5):kind==2?quad([[q*.34,-q*1.06],[q*.34,-q*.34],[q*1.06,-q*.34]]):kind==3?Oc(q*.95):Star(q*1.05);
     quarterly(g,strew(R,H,only(S,O,7.5*max(.8,s)),[{r:5*s,n:6,gap:1.2,sp:15*s,fn:(g,x,y,z)=>oct(g,x,y,5*s,P,z)},...small(P,p.k,[[['star','rose'],.95,7,[0,1,2],1.1],['bud',.9,5,[0,1,2],.9]]),specks(P,[P.a,p.s],6)],{seed:n+2}));
     rim(g,O,[[2,L(A)?p.d:p.i],[.9,p.k],[3*s,C],[.9,p.k]]);beads(g,inset(O,2.9+1.5*s),5,.75,L(C)?p.d:p.i);
     poly(g,S,B,p.k,1.2);rim(g,S,[[1.8*s,L(B)?p.b==B?p.d:p.b:p.i],[.8,p.k]]);if(kind!=2)for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2+(kind==1?0:PI/4));fan(g,q*.6,0,q*.2,0,{...p,g:B},n+i%2);g.restore()}else for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);oct(g,q*.72,0,q*.2,p,n+1);g.restore()}
     poly(g,Star(q*.42),C,p.k,.8);poly(g,Star(q*.28),L(C)?p.b:p.i,p.k,.4);poly(g,Dm(q*.12),L(C)?p.i:p.b)})};
  const F=room(o,w,h),[a,b,R,H]=[F?[F[0]/4,F[1]/2.5,58,59]:[126,122,58,56],[92,80,72,62],[96,96,43,43],[126,106,92,78]][v];if(F&&!v)cx+=a/2;
  if(v==2){ // Bakhtiari tiles: a square bed for each, octagons and trees by turns
   const box=[0,1,2,3,4].map(n=>cell(a,b,g=>{const f=[p.d,p.g,p.b,p.c,p.g][n],q=Sq(a/2-6),P={...p,g:f,a:L(f)||okl(f)[0]>.6?p.b:p.a,i:okl(f)[0]>.6?p.d:p.i};g.fillStyle=p.k;g.fillRect(-a/2,-b/2,a,b);g.fillStyle=p.a;g.fillRect(-a/2+1,-b/2+1,a-2,b-2);for(let i=0;i<12;i++)for(const s of[-1,1]){const t=-a/2+(i+.5)*a/12;poly(g,mv(Dm(2.3),t,s*(b/2-3.4)),i%2?p.b:p.c);poly(g,mv(Dm(2.3),s*(a/2-3.4),t),i%2?p.b:p.c)}poly(g,q,f,p.k,1);wash(g,q,-a,-b,2*a,2*b,f,n+3,.03);rim(g,q,[[1.4,P.i],[.8,p.k]]);
      if(n%2==0){eight(36,36,n==4?0:n==0?1:3,n/2|0).lay(g,0,0);quarterly(g,strew(a/2,b/2,only(Oc(36,36,.43),q,4),[...small(P,p.k,[['star',.95,5,[0,1,2],1],['bud',.9,4,[0,1,2],.9]]),specks(P,[P.a,P.s],5)],{seed:n+2}))}
      else{const t=spr(BM[n==1?'tree':'bush'],n==1?3.2:4.2,pots(P,n==1?1:0),p.k);const F=strew(a/2,b,k=>{k.translate(0,b/2);only(0,q,5)(k);for(const[i,j]of[[0,0],[2,0],[-2,0],[0,2],[0,-2]])t.lay(k,i,j)},[...small(P,p.k,[['chick',1.15,8,[0,1],1.5,24],[['star','rose'],.95,6,[0,1,2],1.2],['bud',.9,5,[0,1,2],1]]),specks(P,[P.a,P.s],6)],{seed:n+4,sym:1});for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,-b/2);F.forEach(z=>z(g));g.restore()}t.lay(g,0,0)}}));yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))box[(abs(i)+abs(j)*2)%5].lay(g,x,y);yield;return}
  const cs=[0,1,2,3,4,5].map(n=>eight(R,H,n,v));yield;const sq=v==0,on=(i,j)=>sq||!((i+j)%2);
  const kn=cell(80,80,g=>{const z=sq?26:v==1?0:15;if(!z)return;hooks(g,Dm(z),7,5,p.a,p.k,1.4);poly(g,Dm(z),p.b,p.k,1.1);rim(g,Dm(z),[[1.6,p.i],[.8,p.k]]);knit(g,sq?BM.kochak:BM.star,sq?1.7:1.1,pots(p,3),p.k)});
  const f=strew(sq?a/2:a,sq?b/2:b,k=>{k.fillStyle='#000';k.fillRect(0,0,a+2,b+2);k.globalCompositeOperation='destination-out';const O=v==3?quad([[R*.3,-H],[R*.3,-H*.86],[R*.62,-H*.86],[R*.86,-H*.56],[R*.86,-H*.3],[R,-H*.3]]):Oc(R,H,.43);cutq(k,O,v?10:4);if(!sq)cutq(k,mv(O,a,b),10);if(sq)cutq(k,mv(Dm(26),a/2,b/2),9);else for(const[x,y]of[[a,0],[0,b]])kn.lay(k,x,y)},[...(v==3?[{r:6,n:6,gap:1.4,sp:20,fn:(g,x,y,z)=>oct(g,x,y,6,p,z)}]:[]),...small(p,p.k,[['star',.9,6,[0,1,2],1.2],['bud',.85,4,[0,1,2],1]]),specks(p,[p.a,p.s],6)],{seed:5}),bg=cell(sq?a:a*2,sq?b:b*2,g=>quarterly(g,f));for(const[,,x,y]of grid(cx,cy,w,h,sq?a:a*2,sq?b:b*2))bg.lay(g,x,y);yield;
  if(sq){for(const[,,x,y]of grid(cx+a/2,cy+b/2,w,h,a,b))kn.lay(g,x,y)}else for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)kn.lay(g,x,y);yield;
  // hooks only where the ground is open: along the slanting sides the neighbour stands too near
  if(v==1||v==3){const s=min(R,H)/60,hk=cell(R*2+26,H*2+26,g=>hooks(g,v==1?Oc(R,H,.43):quad([[R*.3,-H],[R*.3,-H*.86],[R*.62,-H*.86],[R*.86,-H*.56],[R*.86,-H*.3],[R,-H*.3]]),9*s,8*s,p.a,p.k,1.6,0,1));for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(on(i,j))hk.lay(g,x,y);yield}
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(on(i,j)){const n=sq?(((i+j)%6)+6)%6:(((i-j)/2%6)+6)%6;cs[n].lay(g,x,y)}yield}};

/* ---------- 12 Shahsavan and Moghan: stars, crosses, hooked panels ---------- */
designs['shahsavan-panels']={fa:'شاهسون مغان',en:'Shahsavan panels',from:'Moghan',tone:['turquoise','red','brown','navy'],
 dyes:[dye('#0D4148','#2B8C90','#8E2A22','#F2DDAA','#B5452E','#1F3F66','#D9983E','#7CC4B8','#F8EDD0','#07191C'),
  dye('#601418','#A92E28','#1D3254','#EED4A0','#24557A','#DE9A3E','#4F7F62','#7FB4B8','#F7EACC','#1B080A'),
  dye('#40281A','#7A5232','#23304E','#EBD3A2','#A63A28','#5C9490','#D39A44','#3F6A58','#F5E8CA','#170D08'),
  dye('#16203C','#22345E','#7C2026','#EFD6A4','#C4502E','#6FA8B4','#DBA145','#3F7A66','#F7EBCE','#080C18')],
 draw:function*(g,w,h,p,o){let{cx,cy,v}=o;const[X,Y]=EX(o,w,h),F=room(o,w,h),L=c=>okl(c)[0]>.62;g.fillStyle=p.k;g.fillRect(0,0,w,h);
  const pal=[[p.d,p.a,p.b],[p.a,p.b,p.c],[p.b,p.a,p.g],[p.c,p.i,p.b],[p.s,p.d,p.i]],hook=(g,s,n)=>{const[A,B,C]=pal[n%5];const q=quad([[s*.3,-s*.8],[s*.3,-s*.55],[s*.55,-s*.55],[s*.55,-s*.3],[s*.8,-s*.3]]);
     // the hooked gol: a stepped lozenge with a crook on each step
     for(const[f,z]of[[p.k,s*.17],[A,s*.09]])for(const x of[-1,1])for(const y of[-1,1]){g.strokeStyle=f;g.lineWidth=z;g.lineJoin='miter';g.beginPath();g.moveTo(x*s*.16,y*s*.6);g.lineTo(x*s*.16,y*s);g.lineTo(x*s*.42,y*s);g.lineTo(x*s*.42,y*s*.82);g.moveTo(x*s*.45,y*s*.45);g.lineTo(x*s*.72,y*s*.72);g.lineTo(x*s*.9,y*s*.72);g.lineTo(x*s*.9,y*s*.54);g.moveTo(x*s*.6,y*s*.16);g.lineTo(x*s*1.0,y*s*.16);g.lineTo(x*s*1.0,y*s*.4);g.stroke()}
     poly(g,q,A,p.k,1);rim(g,q,[[s*.05,L(A)?p.d:p.i],[.7,p.k]]);poly(g,sc(q,.66),B,p.k,.7);poly(g,Dm(s*.34),C,p.k,.6);poly(g,Dm(s*.2),L(C)?p.b:p.i);poly(g,Dm(s*.09),p.k)};
  if(v==0||v==3){g.save(); // eight-pointed stars and the crosses between them
   // a whole carpet holds whole stars, so many across and so many down
   const[nx,ny]=v?[9,6]:[8,5],a=F?max(F[0]/nx,F[1]/ny):v?58:76,r=a*1.0,sx=F?1-nx%2:0,sy=F?1-ny%2:0,at=(i,s)=>(abs(i+s)-s)/2;if(F){g.translate(cx,cy);g.scale(F[0]/nx/a,F[1]/ny/a);g.translate(-cx,-cy);cx+=sx*a;cy+=sy*a}
   const S=Array.from({length:16},(_,i)=>{const t=i*TAU/16;return i%2?[r*.765*sin(t),-r*.765*cos(t)]:[r*sin(t),-r*cos(t)]}),q=a*.414,Cr=quad([[0,-a],[q*.707*1.0,-a+q*.707],[q*.707,-q*.707],[a-q*.707,-q*.707],[a,0]]);
   const st=[0,1,2,3,4].map(n=>cell(a*2+4,a*2+4,g=>{const[A,B]=pal[n],lt=L(A),P={...p,g:A,a:lt?(A==p.b?p.d:p.b):p.a,b:B==A?p.c:lt?p.d:B,i:lt?p.d:p.i};poly(g,S,A,p.k,1);wash(g,S,-a,-a,2*a,2*a,A,n+2,.03);const O=Oc(a*.6);quarterly(g,strew(a,a,only(O,S,7),[...small(P,p.k,[['star',.9,5,[0,1,2],1],['bud',.85,4,[0,1,2],.9]]),specks(P,[P.a,P.b],5)],{seed:n+1}));rim(g,S,[[2.2,P.i],[.9,p.k],[2.4,P.b],[.9,p.k]]);poly(g,O,lt?p.d:p.g==A?p.d:p.g,p.k,1);rim(g,O,[[1.6,p.i],[.8,p.k],[2,p.b==A?p.c:p.b],[.8,p.k]]);hook(g,a*.4,n+1)}));yield;
   const cr=[0,1].map(n=>cell(a*2+4,a*2+4,g=>{const A=n?p.g:T(p.g,-.05),P={...p,g:A};poly(g,Cr,A,p.k,1);wash(g,Cr,-a,-a,2*a,2*a,A,n+8,.04);rim(g,Cr,[[1.8,p.a],[.8,p.k],[1.6,p.b],[.7,p.k]]);for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);if(v)oct(g,a*.52,0,a*.13,P,n+1);else{fan(g,a*.6,0,a*.14,0,P,n+1);oct(g,a*.34,0,a*.09,P,0)}poly(g,mv(Dm(a*.045),a*.8,0),p.i,p.k,.5);g.restore()}knit(g,BM.star,a*.035,pots(P,n),p.k)}));yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,a)){if((i+j)%2)continue;if(i%2)cr[(abs(i+sx)+abs(j+sy)>>1)%2].lay(g,x,y)}for(const[i,j,x,y]of grid(cx,cy,w,h,a*2,a*2))0;yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,a))if(!(i%2)&&!(j%2))st[(at(i,sx)+at(j,sy)*2)%5].lay(g,x,y);g.restore();yield}
  if(v==1){ // Moghan: hooked gols in square panels, two by two
   const a=F?F[0]/5.5:88,b=F?F[1]/3.5:88,box=[0,1,2,3].map(n=>cell(a,b,g=>{const f=[p.g,p.d,p.g,p.a][n],lt=L(f),P={...p,g:f,a:lt?p.b:p.a,b:f==p.b?p.c:lt?p.d:p.b,i:lt?p.d:p.i},q=Sq(a/2-5.5),O=Oc(a/2-9);g.fillStyle=p.k;g.fillRect(-a/2,-b/2,a,b);g.fillStyle=p.i;g.fillRect(-a/2+.8,-b/2+.8,a-1.6,b-1.6);for(let i=0;i<14;i++)for(const s of[-1,1])for(const e of[0,1]){const t=-a/2+(i+.5)*a/14;const m=mv([[-2.6,-1.5],[1,-1.5],[2.6,1.5],[-1,1.5]],t*s,s*(b/2-3.2));poly(g,e?m.map(([x,y])=>[y,x]):m,[p.b,p.d,p.c,p.s][i%4])}poly(g,q,f==p.g?T(p.g,-.11):p.g,p.k,1);for(const x of[-1,1])for(const y of[-1,1]){poly(g,mv(Dm(5),x*(a/2-13),y*(b/2-13)),p.a,p.k,.7);poly(g,mv(Dm(2.2),x*(a/2-13),y*(b/2-13)),p.b)}poly(g,O,f,p.k,1.2);wash(g,O,-a,-b,2*a,2*b,f,n+1,.03);rim(g,O,[[2,P.i],[.8,p.k],[1.8,P.b],[.8,p.k]]);hook(g,a*.29,lt?0:n==2?2:1);for(let i=0;i<8;i++){const t=(i+.5)*PI/4;poly(g,mv(Dm(1.7),a*.355*cos(t),a*.355*sin(t)),i%2?P.a:p.c)}}));yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))box[(abs(i)+abs(j)*2)%4].lay(g,x,y);yield}
  if(v==2){ // the saddle-bag: bands of beasts, crooks and stars across the whole width
   const rows=[[58,0],[7,'pole'],[26,'star'],[7,'pole'],[44,1],[7,'teeth'],[22,'ess'],[7,'teeth']],per=H0(rows);let y=cy-29;while(y>0)y-=per;const beast=[['bird',1.9],['goat',2.1],['camel',2.1]].flatMap(([n,u])=>[0,1,3].map(k=>spr(BM[n],u,{...pots(p,k),...(n=='camel'?{C:p.i}:{})},p.k)));let m=0;
   for(;y<h;)for(const[H,k]of rows){if(y+H>0&&y<h){if(typeof k=='string')yield*stripes(g,w,y,[[H,k,[p.d,p.b,p.k][H>24?0:H>10?1:2],m%3]],p,cx);
      else if(k==0){const a=66,hs=[0,1,2,3,4].map(n=>cell(a,H,g=>{const f=[p.g,p.d][n%2];g.fillStyle=f;g.fillRect(-a/2,-H/2,a,H);wash(g,Sq(a/2,H/2),-a/2,-H/2,a,H,f,n+2,.03);hook(g,H*.4,[0,1,2,3,1][n]==0&&n%2?1:[1,1,2,3,3][n]);for(const s of[-1,1])for(const e of[-1,1])poly(g,mv(Dm(3.4),s*(a/2),e*H*.36),p.c,p.k,.6);for(const s of[-1,1]){poly(g,mv(Dm(4,6),s*(a/2),0),p.a,p.k,.6);poly(g,mv(Dm(1.7,2.6),s*(a/2),0),p.b)}}));for(let i=0;i*a<X+a;i++)for(const s of i?[1,-1]:[1])hs[i%5].lay(g,cx+s*i*a,y+H/2,s);yield}
      else{abrash(g,0,y,w,H,p.c,m+3,.04);const P={...p,g:p.c,a:p.i,b:p.d,c:p.b},t=[...beast.slice(0,0),...[['bird',1.9],['goat',2.1],['camel',2.1]].map(([n,u],e)=>spr(BM[n],u,{...pots(P,0),A:[p.i,p.d,p.b][e],B:[p.b,p.a,p.i][e],T:p.d},p.k))],at=[];for(let i=0;i*50<X+50;i++)at.push([t[(i+m)%3],26+i*50]);const F=strew(X,H,k=>{k.fillStyle='#000';k.fillRect(0,0,X+2,H+2);k.globalCompositeOperation='destination-out';for(const[c,x]of at)for(const[i,j]of[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])c.lay(k,x+i,H/2+j)},[...small(P,p.k,[[['star','carn'],1,6,[0,1,2],1.4],['bud',.9,5,[0,1,2],1]]),specks(P,[p.d,p.i],6)],{seed:m+3,sym:1});for(const s of[1,-1]){g.save();g.translate(cx,y);g.beginPath();g.rect(-3000,0,6000,H);g.clip();g.scale(s,1);yield*lots(g,F);for(const[c,x]of at)c.lay(g,x,H/2);g.restore()}yield}
      for(const e of[y,y+H]){g.fillStyle=p.k;g.fillRect(0,e-1.1,w,2.2);g.fillStyle=p.i;g.fillRect(0,e-.4,w,.8)}}y+=H;m++}}
  }};

/* the harshang of Bijar: great separate flowers on dark blue inside a border of turtles. Measures are those of the rug
   (field 716 across, warp upright), brought to size by S; a lying sheet shows the rug on its side */
const mir=q=>uniq([...q,...[...q].reverse().map(([x,y])=>[-x,y])]);
const flame=(a,b,n,d)=>{const q=[];for(let i=0;i<n;i++)for(const[e,r]of[[-.5,1-d],[-.32,1],[0,1.05],[.32,1]]){const t=-PI/2+(i+e)*TAU/n;q.push([a*r*cos(t),b*r*sin(t)])}return q};
const line=(g,Q,c,l,k,kl=2)=>{g.lineJoin='miter';g.lineCap='butt';for(const[f,z]of k?[[k,l+kl*2],[c,l]]:[[c,l]]){g.strokeStyle=f;g.lineWidth=z;g.beginPath();for(const m of Q)m.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}};
const harshang=function*(g,W,HH,p,o){g.save();const land=W>=HH,pv=o.full;if(land)g.transform(0,1,1,0,0,0);
 const w=land?HH:W,h=land?W:HH,cy=pv?h/2:land?o.cx:o.cy,cx=w/2,k=p.k,I=p.i,red=p.b,blue=p.c,gold=p.a,pink=p.t2,green=p.s,brick='#A2452F',steel='#4E7088',brown='#5B2820';
 const ST=[[16,'edge'],[5,'dots'],[40,'tulip'],[5,'dots'],[92,'turtle'],[5,'dots'],[40,'tulip'],[6,'dots']],FT=H0(ST),sb=pv?1:.58,S=w/(716+2*FT*sb),B=S*sb,b=FT*B;
 const C=(cw,ch,fn,z=S)=>cell(cw*z+3,ch*z+3,g=>{g.scale(z,z);fn(g)});
 /* --- the flowers --- */
 const fork=(g,x,y,r,c=red)=>{g.save();g.translate(x,y);g.rotate(r);poly(g,[[0,-4],[12,-15],[32,-15],[52,-23],[46,-8],[30,-2],[47,5],[40,14],[18,12],[0,4]],c,pink,2.4);poly(g,[[12,-6],[28,-10],[24,-2],[34,5],[16,5]],green,k,1.6);g.restore()};
 const great=(A,Bc,Cc,ed)=>C(200,150,g=>{poly(g,flame(88,64,18,.15),A,ed,3);for(let i=0;i<18;i++){const t=-PI/2+i*TAU/18;g.save();g.translate(78*cos(t),56*sin(t));g.rotate(t);g.fillStyle=k;g.fillRect(-4,-1.2,9,2.4);g.restore()}
  poly(g,flame(67,47,14,.17),Bc,k,2.4);for(const x of[-1,1]){for(const y of[-1,1])poly(g,[[24,28],[24,38],[38,38],[38,31],[49,31],[49,18],[40,18],[40,25],[31,25],[31,28]].map(([a,e])=>[a*x,e*y]),Cc,k,1.8);poly(g,[[42,-7],[52,-7],[60,0],[52,7],[42,7]].map(([a,e])=>[a*x,e]),Cc,k,1.8)}
  for(const y of[-1,1])poly(g,mir([[0,-45],[6,-39],[15,-39],[11,-31],[0,-31]]).map(([a,e])=>[a,e*y]),Cc,k,1.8);
  poly(g,flame(36,28,12,.16),brown,k,2.2);poly(g,Hx(26,20,.5),green,k,1.6);poly(g,Hx(20,15,.5),red,k,1.4);for(const x of[-1,1])poly(g,mv(Dm(6,5),x*9,0),Cc,k,1.2);poly(g,Dm(4,9),I,k,1.2)});
 const shield=C(256,200,g=>{const q=mir([[0,-50],[30,-50],[30,-57],[44,-57],[44,-46],[52,-46],[52,-38],[61,-38],[61,12],[53,12],[53,24],[42,24],[42,36],[28,36],[28,46],[14,46],[14,56],[0,60]]);
  for(const[P,x,y,r]of[[[[40,-50],[72,-50],[72,-30]],72,-30,.12],[[[-38,-50],[-38,-74],[-24,-74]],-26,-74,.02],[[[-54,8],[-74,8],[-74,-8]],-73,-6,PI+.12],[[[34,30],[34,74],[22,74]],24,74,PI+.02]]){line(g,[P],red,4.4,pink,1.8);fork(g,x,y,r)}
  poly(g,q,blue,pink,3);rim(g,q,[[2,k],[5,T(blue,.05)],[1.6,T(blue,-.16)]],0);oct(g,0,-3,33,{...p,a:red,b:green,d:gold,i:I},0);for(const x of[-1,1]){poly(g,mv(Dm(4),x*48,-30),pink,k,1.4);poly(g,mv(Dm(3.6),x*36,22),green,k,1.4)}});
 const loz=C(160,190,g=>{const q=quad([[8,-86],[8,-73],[24,-73],[24,-62],[34,-62],[38,-52],[50,-54],[46,-42],[54,-34],[66,-36],[60,-22],[60,-14],[72,-10],[72,0]]),r=quad([[5,-70],[14,-62],[22,-50],[34,-42],[38,-32],[48,-22],[50,-10],[58,0]]);poly(g,q,green,gold,2.4);rim(g,q,[[2,k]],0);poly(g,r,red,k,2.6);wash(g,r,-60,-75,120,150,red,6,.05);rim(g,r,[[2,pink]],0)});
 const jag=c=>C(140,160,g=>{const q=mir([[0,-66],[8,-66],[8,-52],[18,-52],[18,-62],[28,-62],[28,-42],[20,-42],[20,-34],[36,-34],[36,-44],[46,-44],[46,-22],[38,-22],[38,-12],[52,-12],[52,-20],[60,-20],[60,6],[46,6],[46,16],[58,16],[58,36],[42,36],[42,46],[30,46],[30,56],[16,56],[16,48],[7,48],[7,66],[0,66]]);poly(g,q,c,gold,2.6);rim(g,q,[[2,k],[2.6,T(c,.08)]],0);
  line(g,[[[0,-44],[0,44]],...[1,-1].flatMap(s=>[[[0,-18],[s*14,-30]],[[0,4],[s*20,-8],[s*30,-8]],[[s*20,-8],[s*20,-18]],[[0,28],[s*22,14],[s*36,14]],[[s*22,14],[s*22,26],[s*34,30]]])],k,3.6)});
 const fire=C(190,190,g=>{for(const x of[-13,0,13])poly(g,[[x-4,46],[x+4,46],[x+5,74],[x,x?82:88],[x-5,74]],red,pink,2);const q=mir([[0,-60],[10,-60],[10,-72],[30,-72],[38,-78],[52,-78],[46,-64],[40,-56],[56,-56],[62,-62],[74,-60],[68,-46],[60,-38],[74,-36],[86,-26],[74,-18],[66,-12],[78,-6],[86,8],[72,12],[62,14],[70,26],[66,40],[52,38],[44,34],[44,50],[32,60],[20,56],[20,48],[0,48]]);poly(g,q,brick,gold,2.6);rim(g,q,[[2,k]],0);
  line(g,[1,-1].flatMap(s=>[[[s*22,-38],[s*30,-52],[s*42,-52]],[[s*36,-26],[s*54,-34]],[[s*42,-4],[s*62,-4]],[[s*34,20],[s*50,26]],[[s*18,34],[s*28,46]]]),k,2.8);
  for(let i=0;i<10;i++){g.save();g.rotate(i*TAU/10);poly(g,[[10,0],[22,-9],[33,-9],[39,0],[33,9],[22,9]],i%2?blue:T(blue,-.06),k,1.6);g.restore()}poly(g,Oc(14),steel,k,1.8);poly(g,Oc(9),I,k,1.2);poly(g,Dm(5),red)});
 const rose1=(c,e,m)=>C(74,66,g=>{const q=mir([[0,-27],[8,-22],[18,-27],[24,-18],[22,-9],[30,-5],[28,8],[21,11],[21,22],[9,22],[0,26]]);poly(g,q,c,e,2.2);line(g,[1,-1].flatMap(s=>[[[0,-9],[s*7,-21]],[[s*9,-5],[s*22,-9]],[[s*9,4],[s*21,10]],[[s*4,9],[s*8,21]]]),k,2.2);poly(g,Oc(10.5),m,k,1.8);poly(g,Dm(5),gold)});
 const bud1=c=>C(52,54,g=>{const q=mir([[0,-21],[5,-14],[12,-17],[12,-8],[19,-6],[16,3],[19,10],[10,11],[7,18],[0,14]]);poly(g,q,c,c==green?gold:pink,1.8);line(g,[[[0,-9],[0,9]],[[-9,1],[0,8],[9,1]]],k,2)});
 const daisy=C(88,62,g=>{g.save();g.scale(1,.68);for(let i=0;i<10;i++){g.save();g.rotate((i+.5)*TAU/10);poly(g,[[9,0],[20,-9],[31,-9],[37,-3],[37,3],[31,9],[20,9]],i%2?I:T(I,-.045),pink,1.5);g.restore()}g.restore();for(let i=0;i<10;i++){const t=(i+.5)*TAU/10;line(g,[[[12*cos(t),8*sin(t)],[24*cos(t),16*sin(t)]]],T(I,-.3),1.2)}poly(g,Dm(14,12),green,k,1.8);poly(g,Dm(8,7),steel,k,1.2);poly(g,Dm(3.4),gold)});
 const snow=C(80,64,g=>{const q=quad([[4,-27],[4,-20],[12,-20],[12,-26],[19,-26],[19,-13],[27,-13],[27,-5],[34,-5],[34,0]]);poly(g,q,I,pink,1.5);poly(g,Dm(17,14),steel,k,1.8);poly(g,Dm(10,8),I,k,1);poly(g,Dm(5.4,4.4),red)});
 const lamp=C(86,140,g=>{line(g,[[[0,50],[0,-46]]],blue,5,pink,1.6);for(const s of[-1,1])line(g,[[[0,28],[s*16,28],[s*16,16]],[[0,2],[s*26,2],[s*26,-12]],[[0,-22],[s*13,-22],[s*13,-32]]],blue,3.6,pink,1.4);const u=(x,y,z,c)=>poly(g,mv(sc(mir([[0,-10],[5,-3],[8,-8],[8,4],[4,9],[0,9]]),z),x,y),c,k,1.2);for(const s of[-1,1]){u(s*17,8,.95,pink);u(s*27,-20,1.15,pink);u(s*13,-39,.9,gold)}poly(g,mir([[0,-64],[5,-58],[11,-60],[10,-48],[5,-44],[0,-46]]),I,pink,1.4);for(const s of[-1,1])poly(g,[[0,50],[s*8,40],[s*17,44],[s*15,54],[s*6,60],[0,56]],pink,k,1.2);poly(g,mv(Dm(5),0,51),I,k,1.2)},S*.85);
 yield;
 const PY=great(gold,pink,blue,pink),PR=great(red,blue,pink,pink),JB=jag(steel),JG=jag(green);yield;const RO=[rose1(red,pink,green),rose1('#8E3A2C',pink,brown)],BU=[blue,green,pink,gold,steel].map(bud1);yield;
 /* --- the ground and what stands on it --- */
 const Lf=pv?h/2-b:max(cy,h-cy)+30,L=Lf/S;abrash(g,0,0,w,h,p.g,104,.035);yield;
 const col=[],side=[],box=[],put=(x,y,l)=>l.forEach(([a,e,m,n])=>box.push([x+a,y+e,m,n])),clear=(x,y,m,n,q)=>!pv||abs(y)+n<L-6?box.every(([a,e,c,d])=>abs(x-a)>=m+c+q||abs(y-e)>=n+d+q):false;
 // a whole carpet, however long, ends between two flowers: the steps give way a little
 const SX=240,Nc=pv?max(1,floor((L-95)/177)):ceil(L/177)+1,cs=pv?max(177,(L-110)/Nc):177,Ns=pv?max(1,floor((L-201)/295+.55)):ceil(L/295)+1,ss=pv?(L-201)/(Ns-.5):295;
 for(let i=-Nc;i<=Nc;i++){const y=i*cs,m=((i%4)+4)%4;col.push([m%2?shield:m?PY:PR,0,y]);put(0,y,m%2?[[0,0,64,62],[100,-32,28,22],[100,-2,28,22],[0,-78,44,16],[0,78,44,16]]:[[0,0,94,34],[0,0,72,68]])}
 for(let i=-Ns;i<Ns;i++){const y=(i+.5)*ss,m=(((i+2)%3)+3)%3;side.push([[loz,loz],[JB,JG],[fire,fire]][m],SX,y);put(SX,y,[[[0,0,74,38],[0,0,40,74],[0,0,12,90]],[[0,0,63,40],[0,0,46,50],[0,0,28,69]],[[0,0,88,40],[0,-36,50,44],[0,30,48,32],[0,60,20,30]]][m])}
 const it=[],add=(c,x,y,m,n)=>{if(clear(x,y,m,n,2)){it.push([c,x,y]);box.push([x,y,m,n]);return 1}};
 // every gap between two great side flowers has its bed: rose, bud, rose, a white flower between buds, and roses again
 const bed=(y,i,rows)=>{for(const[dy,kind]of rows){const n=(abs(i)+(dy>0?1:0))%2;if(kind){add(daisy,SX,y+dy,38,24);for(const s of[-1,1])add(BU[[4,1,3][abs(i)%3]],SX+s*72,y+dy,20,20)}else{add(BU[[1,2,0,3][(abs(i)*2+(dy>0?1:0))%4]],SX,y+dy*.95,18,21);for(const s of[-1,1])add(RO[n],SX+s*82,y+dy,30,26)}}};
 const seek=(c,m,n,xs,gap,from=0)=>{const got=[];for(let y=from;y<L+80;y+=6)for(const e of y?[1,-1]:[1]){if(got.some(q=>abs(q-e*y)<gap))continue;for(const x of xs)if(add(c,x,e*y,m,n)){got.push(e*y);break}}};
 seek(lamp,29,53,[130,126,134,122,138],320,73);
 for(let i=-Ns;i<=Ns;i++)if(!pv||abs(i)<Ns)bed(i*ss,i,[[0,1],[-54,0],[54,0]]);
 if(pv)for(const e of[-1,1]){const y=e*(L-32);add(daisy,SX,y,38,24);for(const s of[-1,1])add(RO[0],SX+s*82,y-e*20,30,26)}
 seek(snow,37,34,[112,104,120,96,128,88,136,144],110);yield;
 const draw=(c,x,y,sx=1)=>{const Y=cy+y*S;if(Y>-120*S&&Y<h+120*S)c.lay(g,cx+x*S,Y,sx,1)};
 // small things in what is left of the blue; nothing touches
 const m=13*S,Y0=pv?b:0,Fh=pv?h-2*b:h,near=max(1,5*S),bits=[red,pink,gold,I,blue,green],star5=[0,1,2,3].map(n=>C(32,32,g=>oct(g,0,0,12.5,{...p,a:[pink,I,gold,red][n],d:[k,red,brown,gold][n],b:brown,i:I},0,6))),arrow=[pink,I,gold].map(c=>C(26,26,g=>poly(g,mir([[0,-9],[8,3],[4,3],[4,9],[0,6]]),c,k,1))),flag=[0,1].map(n=>C(36,36,g=>{line(g,[[[-12,-12],[-12,12],[12,12]]],pink,3);poly(g,[[-7,-11],[10,-8],[12,7],[-7,7]],n?blue:I,k,1);line(g,[[[-6,6],[5,-4]]],red,2)}));
 const F=strew(358*S,Fh,z=>{z.fillStyle='#000';z.fillRect(0,m,358*S-m,Fh-2*m);z.globalCompositeOperation='destination-out';z.translate(0,cy-Y0);const st=(c,x,y,s=1)=>{for(const[i,j]of[[0,0],[near,0],[-near,0],[0,near],[0,-near]])c.lay(z,x*S+i,y*S+j,s)};for(const[c,x,y]of col){st(c,x,y);st(c,x,y,-1)}for(let i=0;i<side.length;i+=3)st(side[i][0],side[i+1],side[i+2]);for(const[c,x,y]of it)st(c,x,y)},
  [{r:16*S,n:9,gap:near*.7,sp:75*S,off:1,fn:(g,x,y,z)=>flag[z%2].lay(g,x,y,z%4>1?-1:1)},{r:13*S,n:8,gap:near*.7,sp:44*S,off:1,fn:(g,x,y,z)=>star5[z%4].lay(g,x,y)},
   {n:5,gap:near*.6,sp:46*S,off:1,body:z=>{const a=[.7,-.7,2.4,0][z%4];return[-1,0,1].map(t=>[17*t*S*cos(a),17*t*S*sin(a),6*S])},fn:(g,x,y,z)=>{g.save();g.translate(x,y);g.scale(S,S);g.rotate([.7,-.7,2.4,0][z%4]);poly(g,[[-19,-5],[15,-5],[20,5],[-14,5]],bits[z%6],z%6==1?gold:pink,1.5);line(g,[[[-11,0],[12,0]]],k,1.8);g.restore()}},
   {n:4,gap:near*.6,sp:40*S,off:1,body:z=>[[0,-14,4],[0,0,4],[z%2?12:-12,8,4]].map(q=>q.map(e=>e*S)),fn:(g,x,y,z)=>{const s=z%2?1:-1;g.save();g.translate(x,y);g.scale(S,S);line(g,[[[0,-16],[0,4],[s*13,9]]],[pink,red,gold][z%3],3);poly(g,mv(Dm(4.6),s*14,9),bits[(z>>2)%5],k,.8);g.restore()}},
   {r:9*S,n:5,gap:near*.6,sp:26*S,off:1,fn:(g,x,y,z)=>arrow[z%3].lay(g,x,y,1,z%4>1?-1:1)},{r:4.4*S,n:7,gap:near*.6,sp:17*S,off:1,fn:(g,x,y,z)=>poly(g,mv(Dm(4.4*S),x,y),bits[z%5])}],{seed:7,sym:1});yield;
 g.save();g.translate(0,Y0);yield*halves(g,cx,F);g.restore();
 for(const[c,x,y]of it)for(const s of[1,-1])draw(c,s*x,y,s);yield;
 for(let i=0;i<side.length;i+=3)for(const s of[0,1])draw(side[i][s],(s?1:-1)*side[i+1],side[i+2],s?1:-1);for(const[c,x,y]of col)draw(c,x,y);yield;
 /* --- the frame --- */
 const D=(cw,ch,fn)=>C(cw,ch,fn,B),bed0={edge:k,dots:red,tulip:blue,turtle:red};let d=0;
 const turtle=(A,E)=>D(160,92,g=>{for(const x of[-1,1])for(const y of[-1,1])line(g,[[[28,24],[42,36],[60,36],[60,27],[52,27]].map(([a,e])=>[a*x,e*y])],A,5.4,k,1.5);const q=quad([[0,-36],[7,-30],[18,-30],[26,-34],[36,-30],[36,-20],[46,-16],[46,-8],[58,-8],[70,0]]);poly(g,q,A,k,2);poly(g,quad([[8,-24],[22,-18],[34,-7],[40,0]]),E,k,1.8);poly(g,Hx(27,17,.45),A==gold?steel:pink,k,1.6);poly(g,Hx(19,11.5,.45),red,k,1.4);poly(g,Hx(10,6,.45),I,k,1);poly(g,Dm(3.4),k);for(const x of[-1,1])poly(g,mv(Dm(4),x*53,0),red,k,1.2)});
 // the turtle that turns the corner looks the same from both sides
 const turn4=D(112,112,g=>{for(const q of[[[22,22],[33,31],[54,31]],[[22,-22],[33,-31],[54,-31]]])for(const e of[0,1])line(g,[q.map(([x,y])=>e?[y,x]:[x,y])],green,4.4,k,1.3);poly(g,quad([[0,-42],[6,-33],[14,-31],[22,-35],[35,-35],[35,-22],[31,-14],[33,-6],[42,0]]),blue,k,2);poly(g,quad([[7,-25],[19,-19],[25,-7],[25,0]]),T(blue,.12),k,1.8);poly(g,Oc(17),pink,k,1.6);poly(g,Oc(11.5),red,k,1.4);poly(g,Oc(6),I,k,1);poly(g,Dm(3.4),k);for(const x of[-1,1])for(const y of[-1,1])poly(g,mv(Dm(3.6),x*27,y*27),red,k,1.2)});
 const TU=[turtle(blue,T(blue,.12)),turtle(gold,pink)],link=D(130,92,g=>{for(const y of[-1,1])line(g,[[[-64,y*31],[-38,y*31],[-20,y*13],[20,-y*13],[38,-y*31],[64,-y*31]]],green,4.4,k,1.3);for(const x of[-1,1]){line(g,[[[x*24,0],[x*50,0]]],green,3,k,1.2);poly(g,[[x*34,-9],[x*47,-13],[x*44,0],[x*47,13],[x*34,9],[x*28,0]],x>0?steel:pink,k,1.5);line(g,[[[x*32,0],[x*43,0]]],I,2);for(const y of[-1,1])poly(g,mv(Dm(4.6),x*20,y*32),gold,k,1.2)}for(const y of[-1,1]){poly(g,mv(Sq(6),0,y*33),I,k,1.4);line(g,[[[-6,y*33],[6,y*33]],[[0,y*33-6],[0,y*33+6]]],k,1.6)}
  for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);poly(g,[[5,0],[10,-6],[18,-6],[21,0],[18,6],[10,6]],I,k,1.3);g.restore()}poly(g,Oc(7.5),steel,k,1.2);poly(g,Dm(3.6),red)});yield;
 const tul=D(104,40,g=>{line(g,[[[-54,12],[-42,12],[-24,-12],[10,-12],[28,12],[54,12]]],k,2.6);const bd=(x,y,e)=>{g.save();g.translate(x,y);g.scale(1,e);line(g,[[[0,-12],[0,-6]]],k,2.2);poly(g,mir([[0,-8],[8,-6],[13,2],[11,12],[6,8],[0,13]]),red,k,1.6);line(g,[[[-5,-3],[-5,7]],[[0,-4],[0,9]],[[5,-3],[5,7]]],pink,1.7);g.restore()};bd(-7,1,1);bd(38,-1,-1);poly(g,mv(Oc(5.4),-34,-10),gold,k,1.4);poly(g,mv(Dm(2),-34,-10),red);poly(g,mv(Oc(5.4),14,11),green,k,1.4);poly(g,mv(Dm(2),14,11),I)}),
  edg=D(14,16,g=>poly(g,[[-7,8],[0,-5],[7,8]],red,pink,1.2)),dot2=D(9,6,g=>{g.fillStyle=I;g.fillRect(-2.2,-1.8,4.4,3.6)}),knot=D(40,40,g=>{oct(g,0,0,14,{...p,a:red,b:pink,d:gold},0);for(const x of[-1,1])for(const y of[-1,1])poly(g,mv(Dm(3),x*14,y*14),green,k,1)});yield;
 const sides=pv?[[1,0,0,1,0,0,w],[1,0,0,-1,0,h,w],[0,1,1,0,0,0,h],[0,1,-1,0,w,0,h]]:[[0,1,1,0,0,0,h],[0,1,-1,0,w,0,h]];
 for(const[H,kind]of ST){const t=H*B,y=d+t/2;g.fillStyle=bed0[kind];for(const q of[0,1])g.fillRect(q?w-d-t:d,pv?d:0,t+.3,pv?h-2*d:h);if(pv)for(const q of[0,1])g.fillRect(d,q?h-d-t:d,w-2*d,t+.3);
  for(const[a,e,f,j,tx,ty,len]of sides){g.save();g.transform(a,e,f,j,tx,ty);const run=(c,per)=>{if(pv){const l=len-2*(d+t),n=max(1,round(l/(per*B))),s=l/n;for(let i=0;i<n;i++)c.lay(g,d+t+(i+.5)*s,y,s/(per*B),1)}else{const s=per*B;for(let i=-ceil(cy/s)-1;i*s<len-cy+s;i++)c.lay(g,cy+(i+.5)*s,y)}};
   if(kind=='edge')run(edg,14);if(kind=='dots')run(dot2,9);if(kind=='tulip')run(tul,104);
   if(kind=='turtle'){const l=pv?len-2*y:0,n=pv?2*round(l/(2*235*B)):0,s=pv?l/n:225*B,i0=pv?0:-ceil(cy/s)-1,i1=pv?n:ceil((len-cy)/s)+1,x0=pv?y:cy;for(let i=i0;i<i1;i++)link.lay(g,x0+(i+.5)*s,y,(s/B-104)/128,1);for(let i=pv?1:i0;i<i1;i++)TU[abs(i)%2].lay(g,x0+i*s,y)}
   if(kind!='dots'){const x0=pv?d:0,x1=pv?d+t:0;g.fillStyle=k;g.fillRect(x0,d-.35,len-2*x0,.7);g.fillRect(x1,d+t-.35,len-2*x1,.7)}g.restore()}
  if(pv)for(const x of[y,w-y])for(const e of[y,h-y]){if(kind=='tulip')knot.lay(g,x,e);if(kind=='turtle')turn4.lay(g,x,e,x<cx?1:-1,e<h/2?1:-1);if(kind=='edge')poly(g,mv(Dm(5*B),x,e),red)}
  d+=t;yield}
 g.restore();yield};

/* ---------- 13 Bijar: waves of herati round a hexagon ---------- */
designs['bijar-hexagon']={like:[null,null,null,null,'https://www.jozan.net/oriental-rugs-textiles/persian-rugs/bidjar-rugs/'],fa:'بیجار ماهی‌درهم',en:'Bijar herati hexagon',from:'Bijar',tone:['green','blue','red','black','navy'],
 dyes:[dye('#0F3B2A','#23694A','#7E2018','#EDD29C','#B5432C','#2B4F7C','#7FA66C','#D9953E','#F5E8C6','#061710'),
  dye('#123058','#2B69A0','#9A3520','#F0D7A4','#C2542F','#E2A548','#74A892','#9CCBD6','#F7EBCB','#071427'),
  dye('#64200F','#B24A24','#16284A','#F0D3A0','#1F4A72','#E0A045','#5E8258','#7FB0B8','#F8EACA','#210A06'),
  dye('#1A1616','#262024','#8E2C22','#E6C894','#B4492F','#4C8088','#8C8A52','#5B77A0','#F1E3C2','#060506'),
  dye('#141A2E','#1A2033','#74211D','#CE9A35','#B4322A','#7FA3A6','#6E7A3E','#D8705C','#E8DCC4','#0A0D18')],
 draw:function*(g,w,h,p,o){if(o.v==4)return yield*harshang(g,w,h,p,o); // the fifth is no medallion carpet
  const{cx,cy,v}=o,[X,Y]=EX(o,w,h),a=[34,40,30,37][v],b=[31,35,28,34][v];
  const M=[quad([[118,-150],[150,-150],[238,-34],[262,-34],[262,0]]),quad([[84,-190],[116,-152],[150,-152],[216,-66],[216,-40],[250,0]]),quad([[140,-190],[290,0]]),quad([[70,-176],[70,-150],[128,-150],[128,-118],[176,-118],[176,-80],[222,-80],[222,-36],[246,-36],[246,0]])][v],F=v==2?null:[quad([[190,-330],[430,0]]),stair(quad([[180,-330],[440,0]]),16),0,quad([[250,-240],[330,-150],[330,-100],[384,-100],[424,-48],[424,0]])][v];
  // the ground swells away from the medallion in waves of light and dark
  abrash(g,0,0,w,h,p.g,101+v,.03);g.save();g.translate(cx,cy);const wv=v==2?[1.9,1.75,1.6,1.45,1.3,1.15]:[1.66,1.5,1.34,1.18];wv.concat(v==2?[]:[]).forEach((s,i)=>{const q=v==1||v==2?stair(sc(M,s),v==2?13:9):sc(M,s);wash(g,q,-cx,-cy,w,h,T(p.g,(i%2?-1:1)*(v==3?.035:.04)),i+3,.02);rim(g,q,[[1,T(p.g,i%2?.12:-.1)]])});g.restore();yield;
  // the small herati of a fine village loom
  const her=(P)=>cell(a*2+12,b*2+12,g=>{const A=a*.56,B=b*.6,D=Dm(A,B);for(const[z,f]of[[2.4,p.k],[1.1,P.s]]){Pt(g,D);g.strokeStyle=f;g.lineWidth=z;g.stroke()}for(const s of[-1,1])for(const e of[-1,1]){g.save();g.scale(s,e);saw(g,a*.8,-b*.14,a*.72,-PI+.72,.5,P,P.t2,P.a,.17);oct(g,a*.26,-b*.24,a*.085,P,2);oct(g,a*.6,-b*.62,a*.075,P,1);g.restore()}oct(g,0,0,a*.24,P,0);for(const s of[-1,1]){fan(g,s*A,0,a*.16,s>0?0:PI,P,1);oct(g,0,s*B,a*.15,P,1)}});
  const lay=function*(P,q,out,off=0){const c=her(P),ro=cell(a,b,g=>oct(g,0,0,a*.2,P,3));yield;g.save();g.beginPath();if(out)g.rect(0,0,w,h);g.translate(cx,cy);if(q){q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()}g.translate(-cx,-cy);if(q)g.clip(out?'evenodd':'nonzero');for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)ro.lay(g,x,y);else c.lay(g,x,y);g.restore();yield};
  yield*lay(p,0);
  if(F){g.save();g.beginPath();g.rect(0,0,w,h);g.translate(cx,cy);F.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip('evenodd');g.translate(-cx,-cy);abrash(g,0,0,w,h,p.d,9,.03);g.restore();yield*lay({...p,g:p.d,b:p.c,c:p.b},F,1);g.save();g.translate(cx,cy);rim(g,F,[[2.4,p.i],[1,p.k],[4,p.c],[1,p.k],[1.2,p.a],[.8,p.k]],1.3,p.k);beads(g,inset(F,5.4),6,.9,p.i);g.restore();yield}
  g.save();g.translate(cx,cy);const ex=max(...M.map(e=>e[0]));for(const s of[1,-1]){g.save();g.scale(s,1); // the anchor at each end
   const q=v==1||v==3?stair(quad([[12,-34],[40,0]]),7):quad([[16,-32],[42,0]]),c0=ex+54;g.fillStyle=p.k;g.fillRect(ex-2,-5.4,24,10.8);g.fillStyle=p.i;g.fillRect(ex-2,-4,24,8);g.fillStyle=p.b;g.fillRect(ex-2,-2.6,24,5.2);for(const e of[-1,1])saw(g,ex+8,e*7,36,e*1.5,-e*.35,p,p.i,p.b,.2);
   fan(g,c0+54,0,14,0,p,1);poly(g,mv(q,c0,0),p.d,p.k,1.5);g.save();g.translate(c0,0);rim(g,q,[[2.4,p.i],[.9,p.k],[2.6,p.b==p.d?p.c:p.b],[.9,p.k]]);oct(g,0,0,14,{...p,g:p.d},0);for(const x of[-1,1]){oct(g,x*21,0,4.6,p,3);for(const y of[-1,1])poly(g,mv(Dm(2.6),x*13,y*17),p.a,p.k,.5)}g.restore();g.restore()}
  const mg=[p.d,p.d,p.d,p.d][v],I=sc(M,.74),J=sc(M,.5);wash(g,M,-cx,-cy,w,h,mg,4);g.restore();yield;
  const Q={...p,g:mg,b:v==1?p.c:p.b==mg?p.c:p.c,c:p.b};yield*quarters(g,cx,cy,w,h,strew(min(X,310),min(Y,210),only(I,M,12.5,3),[{r:11,n:7,sp:26,node:1,fn:(g,x,y,z,ax)=>ax?oct(g,x,y,11,Q,z):fan(g,x,y,11,atan2(y,x),Q,z)},{n:8,gap:1,off:1,body:z=>{const t=z%8*PI/4;return[.2,.55,.85].map(e=>[22*e*cos(t),22*e*sin(t),e>.7?2.2:3.8])},fn:(g,x,y,z)=>saw(g,x,y,22,z%8*PI/4,.2,Q,...[[p.a,p.s],[p.s,p.a],[p.t2,p.a]][(z>>3)%3],.19)},{r:5,n:7,node:1,fn:(g,x,y,z)=>oct(g,x,y,5,Q,z)},...small(Q,p.k,[['bud',.9,6,[0,1,2,3],.9]]),specks(Q,[p.a,p.s],7)],{seed:5+v,vine:p.s,k:p.k,reach:44}));
  g.save();g.translate(cx,cy);rim(g,M,[[3,p.a],[1,p.k],[4.4,p.g],[1,p.k],[1.6,p.i],[.9,p.k]],1.4,p.k);beads(g,inset(M,6.2),6.4,1,p.i);wash(g,I,-cx,-cy,w,h,v==3?p.b:p.g,6);g.restore();yield*lay({...p,g:p.g,b:v==3?p.d:p.b},I,0);g.save();g.translate(cx,cy);rim(g,I,[[2,p.i],[.9,p.k],[2.8,p.b],[.9,p.k]],1.2,p.k);wash(g,J,-cx,-cy,w,h,p.c,8);rim(g,J,[[1.8,p.i],[.8,p.k],[2,p.d],[.8,p.k]],1,p.k);g.restore();yield*quarters(g,cx,cy,w,h,strew(150,110,only(0,J,8),[{r:8,n:10,node:1,fn:(g,x,y,z)=>oct(g,x,y,8,{...p,c:p.d},z)},{r:4,n:7,fn:(g,x,y,z)=>oct(g,x,y,4,{...p,c:p.d},z)},...small({...p,c:p.d},p.k,[['bud',.9,6,[0,1,3],1]])],{seed:3,vine:p.d,k:p.k,reach:40}));yield}};

/* ---------- 14 Hamadan and Zanjan: lozenges on a pole, open camel ground ---------- */
designs['hamadan-pole']={fa:'همدان ترنج میله‌ای',en:'Hamadan pole medallion',from:'Hamadan',tone:['brown','blue','rose','pistachio'],
 dyes:[dye('#4A3018','#B8946A','#7C281E','#EFDCB4','#24406A','#C06A38','#5A6E4A','#7E9AA0','#F6EBD0','#1E130B'),
  dye('#17305A','#5B86AE','#1B2E58','#F0DEB6','#A23A2C','#D99A48','#3A5F62','#C9D9D8','#F8EFD6','#0A1426'),
  dye('#5C2030','#D59A8C','#6A2032','#F8E6C6','#9E3440','#2F5470','#6A7C50','#A9BEB4','#FCF2DC','#260C13'),
  dye('#304016','#A8B873','#56301A','#F7EDC6','#A8442A','#2B5F62','#4C6A2E','#E0A848','#FBF5DA','#141C08')],
 draw:function*(G,W,HH,p,o){yield*turnd(G,W,HH,o,function*(w,h,o){const{cx,cy,v}=o,g=G,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,111+v,.05);
  // camel wool, figured in its own colour
  const n=[9,11,8,12][v],lo=T(p.g,-.055),hi=T(p.g,.05),wk=cell(n*2,n*2,g=>{g.lineWidth=.9;for(const[x,y]of[[0,0]]){if(v==1){g.strokeStyle=lo;for(let i=-2;i<3;i++){g.beginPath();g.moveTo(-n,i*n/1.5);g.lineTo(0,i*n/1.5+n*.6);g.lineTo(n,i*n/1.5);g.stroke()}}else if(v==2){g.fillStyle=lo;for(const[a,b]of[[0,0],[n,n],[-n,n],[n,-n],[-n,-n]]){g.fillRect(a-3,b-.7,6,1.4);g.fillRect(a-.7,b-3,1.4,6)}g.fillStyle=hi;for(const[a,b]of[[n,0],[-n,0],[0,n],[0,-n]])g.fillRect(a-1,b-1,2,2)}else{g.strokeStyle=lo;Pt(g,Dm(n));g.stroke();g.strokeStyle=hi;Pt(g,Dm(n*.55));g.stroke();g.fillStyle=lo;g.fillRect(-1,-1,2,2)}}});for(const[,,x,y]of grid(cx,cy,w,h,n*2,n*2))wk.lay(g,x,y);yield;
  const B=[[1.5,0,p.k],[5,['teeth','pole','dog','dia'][v],p.b,3],[1.2,0,p.i],[1,0,p.k],[20,['turtle','leaf','vine','star'][v],p.d,v],[1,0,p.k],[1.2,0,p.i],[4.6,['pole','dot','teeth','pole'][v],p.b],[1.5,0,p.k]],bh=H0(B),H=h/2-bh-9;
  const life=(P,s=1)=>[{r:8*s,n:9,sp:25*s,node:1,fn:(g,x,y,z)=>oct(g,x,y,8*s,P,z)},{n:8,gap:1,off:1,body:z=>{const t=z%8*PI/4;return[.2,.55,.85].map(e=>[18*s*e*cos(t),18*s*e*sin(t),e>.7?1.9:3.2])},fn:(g,x,y,z)=>saw(g,x,y,18*s,z%8*PI/4,0,P,...[[P.a,P.b],[P.s,P.t2],[P.b,P.a]][(z>>3)%3],.2)},{r:4.2*s,n:7,node:1,fn:(g,x,y,z)=>oct(g,x,y,4.2*s,P,z)},...small(P,p.k,[['bud',.9,6,[0,1,2,3],.9]]),specks(P,[P.a,P.s],7)];
  const gem=(R,H,k)=>{const sh=s=>v==0?Hx(R*s,H*s,.34):v==1?stair(Dm(R*s,H*s),8):v==2?quad([[R*.2*s,-H*s],[R*.2*s,-H*.84*s],[R*.52*s,-H*.84*s],[R*.8*s,-H*.4*s],[R*.8*s,-H*.2*s],[R*s,0]]):Oc(R*s,H*s,.36),fs=k?[p.b,p.a,p.d]:[p.d,p.a,p.b,p.c],ss=k?[1,.66,.36]:[1,.72,.5,.28];return[sh,cell(R*2+30,H*2+30,g=>{if(v==0||v==3)hooks(g,sh(1),10,7.5,p.b,p.k,1.6);fs.forEach((f,e)=>{const q=sh(ss[e]),lt=f==p.a,P={...p,g:f,a:lt?p.b:p.a,b:lt?p.d:f==p.b?p.c:p.b,c:lt?p.c:p.c==f?p.d:p.c,i:lt?p.d:p.i};poly(g,q,f,p.k,1.4);wash(g,q,-R,-H,2*R,2*H,f,e+3,.03);const J=ss[e+1]?sh(ss[e+1]):0,room=(ss[e]-(ss[e+1]||0))*H;quarterly(g,strew(R*ss[e],H*ss[e],only(J,q,7),life(P,room>26?1:.72),{seed:e+k*3+4,vine:P.s,k:p.k,reach:34}));rim(g,q,[[2,lt?p.d:p.i],[.9,p.k],[2.6,P.b],[.9,p.k]],1)});knit(g,BM.kochak,k?1.4:2.4,pots(p,3),p.k)})]};
  const RB=[212,206,216,208][v],r=[62,74,58,52][v],big=gem(RB,H,0);yield;const s=gem(r,min(H,r*[.86,.8,1,1][v]),1);yield;
  // the pole
  const pole=function*(){g.fillStyle=p.k;g.fillRect(0,cy-5.6,w,11.2);g.fillStyle=p.i;g.fillRect(0,cy-4.4,w,8.8);g.fillStyle=p.b;g.fillRect(0,cy-3.2,w,6.4);const c=cell(12,7,g=>{poly(g,Dm(4.4,2.6),p.i,p.k,.5);poly(g,Dm(1.9,1.1),p.d)});for(let x=6;x<X;x+=12)for(const e of[1,-1])c.lay(g,cx+e*x,cy);yield};
  // spandrels: stepped triangles hanging from both long sides
  const gap=RB+18+r,step=2*r+[58,34,64,70][v],tri=[];for(let x=RB+4+(v==0?r*.1:0);x<X+step*2;x+=step)tri.push(x);const th=H*[.62,.56,.66,.5][v],tw=step*.5-3,TQ=stair([[-tw,0],[tw,0],[0,th]],v==1?7:v==3?5:9),tc=cell(tw*2+8,th*2+8,g=>{const f=p.d,P={...p,g:f};poly(g,TQ,f,p.k,1.3);wash(g,TQ,-tw,0,2*tw,th,f,3,.03);const F=strew(tw,th,k=>{k.fillStyle=k.strokeStyle='#000';Pt(k,TQ);k.fill();k.globalCompositeOperation='destination-out';k.lineWidth=11;k.stroke()},life(P,.8),{seed:4,sym:1,vine:p.s,k:p.k,reach:30});for(const e of[1,-1]){g.save();g.scale(e,1);F.forEach(z=>z(g));g.restore()}rim(g,TQ,[[1.8,p.i],[.8,p.k],[1.8,p.b],[.8,p.k]])});yield;yield*pole();
  for(let x=gap,i=0;x<X+r*2;x+=step,i++)if(!(o.e<0&&o.L<100&&x-r<X&&x+r>X))for(const e of[1,-1])s[1].lay(g,cx+e*x,cy,e);big[1].lay(g,cx,cy);yield;
  for(let x=gap-step/2,z=0;x<X+step;x+=step,z++)for(const e of[1,-1]){tc.lay(g,cx+e*x,bh-1);tc.lay(g,cx+e*x,h-bh+1,1,-1);if(z)for(const t of[1,-1]){fan(g,cx+e*x,cy+t*13,7.5,t*PI/2,p,1);if(v!=1)oct(g,cx+e*(x-step/2),cy+t*(min(H,r)*.95+ (H-min(H,r)*.95)*.5+3),min(9,max(4,(H-min(H,r)*.9)*.26)),p,1)}}yield;
  yield*stripes(g,w,0,B,p,cx);yield*stripes(g,w,h,B,p,cx,1);yield})}};
}
}
export default designs;
