/* designs of the school: tribal-2
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, atan2, beads, ceil, cell, cnv, cos, ctx, dot, floor, grid, heart, hypot, ivory,
  leaf, max, min, okl, palmette, pick, polar, rng, round, sin, tone, turned,
} from '../loom.js';

const designs = {};
{
{ /* villages and tribes, the second set */
/* ---------- straight-line helpers, as in the first set ---------- */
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
/* latch hooks along every side, turning away from its middle; a negative h turns them inwards */
const hooks=(g,q,st,h,c,k,lw=1.5,from=0)=>{for(const[f,w]of[[k,lw+1.3],[c,lw]]){if(!f)continue;g.strokeStyle=f;g.lineWidth=w;g.lineJoin='miter';g.lineCap='butt';g.beginPath();q.forEach((a,i)=>{const b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1]),n=round(l/st);if(n<1)return;const tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,nx=ty,ny=-tx,flat=abs(tx)<.1||abs(ty)<.1;for(let j=0;j<n;j++){const t=(j+.5)*l/n,s=flat?(t<l/2?-1:1):(abs(a[1])>abs(b[1])?-1:1),x=a[0]+tx*t,y=a[1]+ty*t,P=(d,e)=>[x+nx*d+tx*e*s,y+ny*d+ty*e*s];g.moveTo(...P(from,0));g.lineTo(...P(h,0));g.lineTo(...P(h,st*.5));g.lineTo(...P(h*.55,st*.5))}});g.stroke()}};
/* small motifs written knot by knot. m: h mirrors left-right, q both ways */
const bm=(s,m)=>{let r=s.trim().split(/\s+/);if(m)r=r.map(l=>l+[...l].slice(0,-1).reverse().join(''));if(m=='q')r=[...r,...r.slice(0,-1).reverse()];return r};
const pots=(p,n=0)=>{const i=ivory(p),[A,B,C]=[[p.a,p.b,p.c],[p.b,p.a,p.c],[p.c,p.a,p.b],[i,p.b,p.c],[p.s,p.a,p.b],[p.t2,i,p.a]][n%6];return{A,B,C,S:p.s,T:p.t2,I:i,K:p.k,D:p.d,G:p.g}};
const knit=(g,r,u,P,k)=>{const W=r[0].length,H=r.length;g.save();g.translate(-W*u/2,-H*u/2);const run=(e,f)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=r[y][x];if(c=='.')continue;let n=1;while(r[y][x+n]==c)n++;g.fillStyle=f||P[c];g.fillRect(x*u-e,y*u-e,n*u+2*e,u+2*e);x+=n-1}};if(k)run(min(.8,u*.55),k);run(.05);g.restore()};
const knot=(r,u,P,k)=>{const W=r[0].length*u,H=r.length*u,c=cell(W+4,H+4,g=>knit(g,r,u,P,k));c.r=max(W,H)/2;c.w=W;c.h=H;return c};
const BM={
 bird:bm(`...........T.T... ...........TTT... ...........AAA... T..........AIAAC. TT.........AAA... ATT........AA.... BATT......AAA.... ABATT....AAAA.... .ABATTTAAABAAA... ..ABAAAABCBAAA... ...AABBBCICBA.... ....AABBBCBA..... ......AAAAA...... .......S.S....... ......SS.SS......`),
 goat:bm(`..........A..A.. .........A..A... ..........AAAA.. .A........AAIAA. .AA......AAAAA.. ..AAAAAAAAAA.... ..ABABABABAA.... ..AABABABAAA.... ..AAAAAAAAA..... ..AA.A..AA.A.... ..A..A..A..A.... ..A..A..A..A.... .AA.AA.AA.AA....`),
 camel:bm(`..AAA........... .AIAAA.......... AAAAAA..AAA..... ....AA.AABAA.... ....AA.ABBBAA... ....AAAABCBAAA.. ....AAAAABAAAAA. .....AAAAAAAAA.A .....BABABABAA.A .....AAAAAAAAA.. .....AA.A..AA.A. .....A..A..A..A. .....A..A..A..A. ....AA.AA.AA.AA.`),
 dog:bm(`A..........AA. AA.........AIA .A.........AAAA .AA.......AAA. ..AAAAAAAAAA.. ..ABAABAABAA.. ..AAAAAAAAAA.. ..AA.AA.AA.AA. ..A...A.A...A. .AA..AA.AA..AA`),
 peacock:bm(`..A.A........... ...A......A.A.A. ..AAA....ABABAB. .AIAA...ABCBCBCA AAAAA..ABCBCBCBA ...AA..ABCBCBCA. ...AAAABCBCBCA.. ...AAAAABBBBA... ....AAAAAAAA.... .....AAAAA...... ......S.S....... .....SS.SS......`),
 esse:bm(`AAAAAA.. A....A.. A.BB.... A.B..... AAAAAAAA .....B.A ....BB.A ..A....A ..AAAAAA`),
 bud:bm(`..A.. .ABA. ABIBA .ABA. ..A..`),
 comb:bm(`A.A.A.A AAAAAAA ...B... ..BBB.. ...B...`),
 kochak:bm(`AAA...A A.A...A A.....A AAAAA.B ....A.B ....ABC`,'q'),
 cross:bm(`.A. ABA .A.`),
 trefoil:bm(`...A ..AB A.AB AAAB ABBB .AAB ...A ...S ..SS`,'h'),
 shrub:bm(`.....A ....AB .....A ..A..S .AB..S ..AS.S ....SS A....S BA...S .AS..S ...SSS .....S ....SS`,'h'),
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
const quarterly=(g,l)=>{for(const x of[1,-1])for(const y of[1,-1]){g.save();g.scale(x,y);l.forEach(f=>f(g));g.restore()}};
/* one drawing for lying and standing sheets: the long way of the carpet is always x */
function*turnd(g,w,h,o,fn){g.save();if(h>w){g.transform(0,1,1,0,0,0);yield*fn(h,w,{...o,cx:o.cy,cy:w/2})}else yield*fn(w,h,{...o,cy:h/2});g.restore()}
/* a toothed leaf: a spine in straight pieces, teeth like a saw */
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
  if(kind=='teeth')rep(H*1.1,g=>{const e=H*.55;poly(g,[[-e-1,-H/2],[e+1,-H/2],[e+1,-H*.3],[e*.5,-H*.3],[e*.5,0],[e*.2,0],[e*.2,H*.34],[-e*.2,H*.34],[-e*.2,0],[-e*.5,0],[-e*.5,-H*.3],[-e-1,-H*.3]],P.A);g.fillStyle=P.B;g.fillRect(-e*.14,-H*.32,e*.28,H*.4)});
  if(kind=='ess')rep(H*1.15,(g,z)=>knit(g,BM.esse,H/11,pots(p,z+n),p.k),3);
  if(kind=='dia')rep(H*1.1,(g,z)=>{poly(g,Dm(H*.53,H*.46),z?P.A:P.C,p.k,.6);poly(g,Dm(H*.34,H*.3),z?P.B:i,p.k,.4);poly(g,Dm(H*.15,H*.13),z?i:P.B)},2);
  if(kind=='dot')rep(H*1.1,(g,z)=>poly(g,Sq(H*.26),z?P.A:i),2);
  if(kind=='vine')rep(H*2.2,(g,z)=>{const e=H*1.1;for(const[f,l]of[[p.k,H*.13],[p.s,H*.065]]){g.strokeStyle=f;g.lineWidth=l;g.lineJoin='miter';g.beginPath();g.moveTo(-e-1,H*.3);g.lineTo(-e*.75,H*.3);g.lineTo(-e*.3,-H*.3);g.lineTo(e*.3,-H*.3);g.lineTo(e*.75,H*.3);g.lineTo(e+1,H*.3);g.stroke()}oct(g,0,H*.06,H*.27,p,z+n);for(const s of[-1,1]){saw(g,s*e*.55,0,H*.42,s>0?-.4:PI+.4,0,p,p.s,p.t2);oct(g,s*e*.94,-H*.12,H*.17,p,z+n+1)}},2);
  y+=H;yield}g.restore()}
const H0=list=>list.reduce((s,l)=>s+l[0],0);
const EX=(o,w,h)=>[max(o.cx,w-o.cx),max(o.cy,h-o.cy)];
const cutq=(b,q,w=0)=>{Pt(b,q);b.fill();if(w){b.lineWidth=w*2;b.lineJoin='miter';b.stroke()}};
/* may be filled: inside O and outside I, with a margin */
const only=(I,O,m=6,n=m)=>b=>{b.fillStyle=b.strokeStyle='#000';if(O){Pt(b,O);b.fill();b.globalCompositeOperation='destination-out';b.lineWidth=m*2;b.stroke()}else b.fillRect(0,0,3000,3000);b.globalCompositeOperation='destination-out';if(I)(I[0][0].length?I:[I]).forEach(q=>cutq(b,q,n))};
const small=(p,k,l)=>l.map(([r,u,n,ns,gap,sp])=>{const L=[].concat(r),s=L.flatMap(r=>ns.map(c=>knot(BM[r],u,pots(p,c),k)));return{r:max(...s.map(e=>e.r))*.86,n,gap,sp,off:/goat|bird|dog|camel|peacock|esse/.test(L.join()),fn:(g,x,y,z)=>s[z%s.length].lay(g,x,y)}});
const specks=(p,cs,n=14)=>({r:.9,n,gap:.7,fn:(g,x,y,z)=>{g.fillStyle=cs[z%cs.length];g.fillRect(x-.8,y-.8,1.6,1.6)}});
const wash=(g,q,x,y,w,h,c,s,a=.03)=>{Pt(g,q);g.save();g.clip();abrash(g,x,y,w,h,c,s,a);g.restore()};

/* ---------- helpers of this second set ---------- */
const spl=(q,n=10)=>{const o=[],G=i=>q[max(0,min(q.length-1,i))];for(let i=0;i<q.length-1;i++){const[a,b,c,d]=[G(i-1),G(i),G(i+1),G(i+2)];for(let k=0;k<n;k++){const t=k/n,f=e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*t*t+(3*b[e]-a[e]-3*c[e]+d[e])*t*t*t);o.push([f(0),f(1)])}}o.push(q[q.length-1]);return o};
const ribbon=(s,W)=>{const N=s.length-1,U=[],D=[];s.forEach(([x,y],i)=>{const a=s[max(0,i-1)],b=s[min(N,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/l,ny=(b[0]-a[0])/l,w=W(i/N);U.push([x+nx*w,y+ny*w]);D.push([x-nx*w,y-ny*w])});return[...U,...D.reverse()]};
/* arabesque bodies: s stem (even, swelling), h horn (full at the root, to a point), l leaf, c cloud */
const PRO={s:t=>.62+.38*sin(PI*t),h:t=>(1-t)**.7*(.55+.9*sin(PI*min(1,t*1.25))**1.2)+.02,l:t=>max(0,sin(PI*t**.62))**.85+.02,c:t=>.35+.65*max(0,sin(PI*t))**.6};
const body=(q,w,kind='s')=>({s:spl(q),w,W:PRO[kind],kind});
const flip4=l=>[1,-1].flatMap(x=>[1,-1].flatMap(y=>l.map(b=>({...b,s:b.s.map(e=>[e[0]*x,e[1]*y])}))));
/* all bodies are laid one layer at a time, so that forks flow into one another */
const arab=(g,l,k,A,B,C,i)=>{const L=tone(A);g.lineJoin='round';for(const b of l){Pt(g,ribbon(b.s,t=>b.W(t)*b.w));g.strokeStyle=k;g.lineWidth=3.4;g.stroke()}
 for(const b of l){Pt(g,ribbon(b.s,t=>b.W(t)*b.w));g.strokeStyle=L.h;g.lineWidth=1.3;g.stroke();g.fillStyle=A;g.fill()}
 for(const b of l){Pt(g,ribbon(b.s,t=>max(.1,b.W(t)*b.w-1.9)));g.fillStyle=L.d;g.fill()}
 for(const b of l){Pt(g,ribbon(b.s,t=>max(.1,b.W(t)*b.w-2.7)));g.fillStyle=B;g.fill()}
 for(const b of l){Pt(g,ribbon(b.s,t=>max(.05,b.W(t)*b.w*.42-1)));g.fillStyle=C;g.fill()}
 g.fillStyle=i;g.beginPath();for(const b of l){let d=0;for(let e=1;e<b.s.length-2;e++){d+=hypot(b.s[e][0]-b.s[e-1][0],b.s[e][1]-b.s[e-1][1]);if(d>6.5&&b.W(e/(b.s.length-1))*b.w>3.4){d=0;g.moveTo(b.s[e][0]+.9,b.s[e][1]);g.arc(b.s[e][0],b.s[e][1],.9,0,TAU)}}}g.fill()};
/* a volute: a stem winding in on itself, its end split in two leaves, other leaves thrown off outwards at the given places */
const horn=(x,y,H,c,L,w)=>{const q=[[x,y]];for(let i=0;i<5;i++){x+=cos(H)*L/5;y+=sin(H)*L/5;H+=c;q.push([x,y])}return body(q,w,'h')};
const volute=(x,y,R,th,dir,turns,w,off,pre=[])=>{const n=ceil(turns*11),q=[...pre],P=t=>{const r=R*(1-.74*t**1.15),a=th+dir*t*turns*TAU;return[x+r*cos(a),y+r*sin(a),a+dir*PI/2]};for(let k=0;k<=n;k++)q.push(P(k/n).slice(0,2));const E=P(1),L=[body(q,w)];
 L.push(horn(E[0],E[1],E[2],dir*.62,R*.5,w*1.05),horn(E[0],E[1],E[2]-dir*.5,-dir*.5,R*.42,w*.9));for(const[t,l,c=-.34,k=.9]of off){const e=P(t);L.push(horn(e[0],e[1],e[2]-dir*.25,dir*c,R*l,w*k))}return L};
const cutb=(k,l,m)=>{for(const b of l){Pt(k,ribbon(b.s,t=>b.W(t)*b.w));k.fill();k.lineWidth=m*2;k.stroke()}};
const all=k=>{k.fillStyle=k.strokeStyle='#000';k.fillRect(0,0,3000,3000);k.globalCompositeOperation='destination-out'};
/* a full rose, seen from above */
const roz=(g,x,y,r,c,k,i)=>{const t=tone(c),R=(n,q,s,f,o,e)=>{for(const[d,F]of[[e,o],[0,f]])for(let j=0;j<n;j++){const a=(j+(n%2?.25:.5))*TAU/n-PI/2;dot(g,x+cos(a)*q,y+sin(a)*q,s+d,F)}};R(7,r*.62,r*.36,t.d,k,.8);dot(g,x,y,r*.7,t.d);R(6,r*.46,r*.3,t.m,t.o,.45);dot(g,x,y,r*.5,t.m);if(r>5){R(5,r*.27,r*.23,t.l,t.o,.45);dot(g,x,y,r*.24,t.h);R(3,r*.11,r*.1,i,t.d,.35)}else dot(g,x,y,r*.3,i)};
const stem=(g,q,c,k,l=1.2)=>{const s=spl(q,8);for(const[f,z]of[[k,l+1.2],[c,l]]){g.beginPath();s.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=f;g.lineWidth=z;g.lineCap='round';g.lineJoin='round';g.stroke()}g.lineCap='butt'};
const place=(g,x,y,fn,s=1,r=0)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(s!=1)g.scale(s,s);fn(g);g.restore()};
/* everything outside a figure, or inside it */
const outside=(g,w,h,cx,cy,q,fn)=>{g.save();g.beginPath();g.rect(0,0,w,h);q.forEach(([x,y],i)=>i?g.lineTo(x+cx,y+cy):g.moveTo(x+cx,y+cy));g.closePath();g.clip('evenodd');fn(g);g.restore()};
const inside=(g,cx,cy,q,fn)=>{g.save();Pt(g,mv(q,cx,cy));g.clip();fn(g);g.restore()};
const octs=(p,l)=>l.map(([r,n,sp,vs,node])=>({r,n,sp,node,fn:(g,x,y,z)=>oct(g,x,y,r,p,vs[z%vs.length])}));
const twigs=(p,L,n,cs)=>({n,gap:1,off:1,body:z=>{const a=z%8*PI/4;return[.25,.7].map(t=>[L*t*cos(a),L*t*sin(a),L*.19])},fn:(g,x,y,z)=>{const c=cs[(z>>3)%cs.length];saw(g,x,y,L,z%8*PI/4,0,p,c,T(c,.08),.22)}});

/* ---------- 1 Garrus (Bidjar): giant split arabesques ---------- */
designs['garrus-arabesque']={fa:'اسلیمی گروس',en:'Garrus arabesque',from:'Garrus',tone:['navy','red','ivory','green'],
 dyes:[dye('#101C3C','#172850','#0D1730','#E9CF9E','#C2452F','#5E93AE','#8C9A62','#4F7C86','#F6E8CA','#070B18'),
  dye('#5E1016','#A3242A','#6C141C','#F0D6A4','#1E3A60','#D9963F','#7FA07C','#7FB0BC','#F8EBCF','#1C070A'),
  dye('#4C2616','#EADBB8','#D8C396','#B23A2C','#20406A','#C98B34','#64804E','#7DA3AC','#FBF3DD','#2A1610'),
  dye('#0F3A33','#2C7565','#1A5348','#F2DBA6','#B63C2B','#E0A445','#A9C08A','#164A5C','#F9EDCF','#08201C')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,3+v,.035);
  const Fd=room(o,w,h),[a,b]=[[176,150],[146,146],[112,Fd?(Fd[1]-33)/2:158],[X+1,Y+1]][v];
  const sets=[
   // v0: one great curl in each quarter, its horn meeting that of the neighbour
   ()=>[body([[0,b*.63],[a*.2,b*.8],[a*.5,b*.8],[a*.74,b*.58],[a*.72,b*.3],[a*.52,b*.18],[a*.33,b*.29],[a*.36,b*.48]],10),body([[a*.36,b*.48],[a*.42,b*.58],[a*.56,b*.55],[a*.58,b*.42]],9,'h'),body([[a*.35,b*.4],[a*.27,b*.52],[a*.12,b*.46],[a*.08,b*.3]],9,'h'),
     body([[a*.74,b*.54],[a*.84,b*.42],[a*.86,b*.22],[a*1,b*.06]],11,'h'),body([[a*.62,b*.72],[a*.76,b*.72],[a*.86,b*.8],[a*.84,b*.95]],10,'h'),body([[a*.58,b*.2],[a*.54,b*.08],[a*.4,b*.05],[a*.26,b*.1]],8,'h'),body([[a*.2,b*.8],[a*.28,b*.92],[a*.42,b*.95],[a*.54,b*.92]],7,'h')],
   // v1: long lying waves, forked at every crest
   // where two arms meet they end in one pointed leaf
   ()=>[...volute(a*.5,b*.5,a*.47,2.75,-1,1.3,10.5,[[.17,.62,-.42],[.4,.62,-.42],[.61,.66,-.42],[.33,.3,.5,.7],[.52,.34,.5,.7]],[[0,b*.37],[a*.03,b*.48]]),body([[0,b*.42],[0,b*.35],[0,b*.27],[0,b*.18]],11.6,'h')],
   // v2: pairs of scrolls rolling away from one another, tied where the mirrored halves meet
   ()=>[...volute(a*.56,b*.27,a*.37,.75,-1,1.25,8,[[.2,.6,-.4],[.47,.62,-.4],[.34,.32,.5,.7]],[[a,b*.52]]),...volute(a*.56,b*.77,a*.37,-.75,1,1.25,8,[[.2,.55,-.4],[.47,.62,-.4],[.34,.32,.5,.7]],[[a,b*.52]])],
   ()=>[]];
  let L=sets[v](),wd=[1.18,1.1,1.05,1][v];L.forEach(e=>e.w*=wd);
  const cols=[[p.b,T(p.b,.03),p.a],[p.a,T(p.a,-.02),p.b],[p.b,T(p.b,.02),p.d],[p.a,p.i,p.b]][v];
  if(v<3){const D=flip4(L);
   const f=strew(a,b,k=>{all(k);cutb(k,D,5);for(const[x,y,r]of[[0,0,29],[a,b,v==2?0:29],[0,b,v==2?29:17]]){k.beginPath();k.arc(x,y,r,0,TAU);k.fill()}},[...octs(p,[[7.6,9,30,[0,2,1],1],[5,8,17,[2,0,4,1],1]]),twigs(p,11,16,[p.s,p.t2,p.c]),...octs(p,[[3.2,8,0,[0,1,2]]]),specks(p,[p.s,p.a,p.t2],12)],{seed:4+v,vine:p.s,k:p.k,reach:52});yield;
   const t1=cell(2*a,2*b,g=>quarterly(g,f));yield;const t2=cell(2*a,2*b,g=>arab(g,D,p.k,...cols,p.i));yield;
   const F1=cell(80,80,g=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);palmette(g,14,0,13,0,p,1);g.rotate(PI/4);saw(g,8,0,20,0,0,p,p.s,p.t2);g.restore()}oct(g,0,0,11,p,v==1?1:3)}),F2=cell(80,80,g=>{for(const s of[-1,1])palmette(g,0,s*9,20,s*PI/2,p,v==2?1:0);oct(g,0,0,8,p,2)}),F3=cell(40,40,g=>oct(g,0,0,11,p,2));yield;
   for(const[,,x,y]of grid(cx,cy,w,h,2*a,2*b)){t1.lay(g,x,y)}yield;for(const[,,x,y]of grid(cx,cy,w,h,2*a,2*b))t2.lay(g,x,y);yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,b)){const s=(i%2?1:0)+(j%2?2:0);(s==0?F1:s==(v==2?2:3)?F2:null)?.lay(g,x,y);if(s==2&&v!=2)F3.lay(g,x,y)}yield;return}
  // v3: a scalloped medallion; outside it a wreath of split arabesques turned about the centre
  const M=polar(205,t=>.9+.1*abs(cos(t*5))**.7,360),N=8,wr=[];for(let i=0;i<N;i++)for(const s of[-1,1]){const A=i*TAU/N,ca=cos(A),sa=sin(A);for(const rc of[264,398,600,906].slice(0,X>620?4:3)){const u=PI/N/2,R=rc*sin(u)*.95;
   for(const e of volute(rc*cos(u),rc*sin(u),R,-2.1,1,1.28,min(15,8.2*(R/50)**.8),[[.2,.6,-.42],[.42,.62,-.42],[.62,.55,-.42],[.32,.3,.5,.7]],[[rc*cos(u)-R*1.35,3]]))wr.push({...e,s:e.s.map(([x,y])=>[x*ca-s*y*sa,x*sa+s*y*ca])})}}
  const near=wr.filter(b=>b.s.some(([x,y])=>x>-cx-20&&x<w-cx+20&&y>-cy-20&&y<h-cy+20)),qd=wr.filter(b=>b.s.some(([x,y])=>x>-20&&y>-20&&x<X+20&&y<Y+20));
  yield*quarters(g,cx,cy,w,h,strew(X,Y,k=>{only(M,0,8)(k);k.lineWidth=1;cutb(k,qd,5)},[...octs(p,[[8,11,32,[1,3,2],1],[5.2,8,18,[2,0,1],1]]),twigs(p,12,16,[p.s,p.t2,p.c]),...octs(p,[[3.2,8,0,[0,1,2]]]),specks(p,[p.s,p.a,p.t2],12)],{seed:8,vine:p.s,k:p.k,reach:52}));yield;
  g.save();g.translate(cx,cy);arab(g,near,p.k,...cols,p.i);yield;for(let i=0;i<N;i++){const A=i*TAU/N;for(const[r,z,k]of[[326,12,0],[492,17,2],[740,24,0]])palmette(g,cos(A)*r,sin(A)*r,z,A,p,k)}
  const I=sc(M,.8);wash(g,M,-cx,-cy,w,h,p.b,3);rim(g,M,[[3,p.a],[1,p.k],[2,p.c],[1,p.k]],1.4,p.k);wash(g,I,-cx,-cy,w,h,p.d,4);rim(g,I,[[2,p.i],[1,p.k],[2.6,p.c],[1,p.k]],1.2,p.k);for(let i=0;i<N*2;i++){const A=(i+.5)*TAU/N/2+PI/2;oct(g,cos(A)*174,sin(A)*174,i%2?8:6.5,{...p,g:p.b,b:p.t2},i%2?0:3)}
  g.restore();yield*quarters(g,cx,cy,w,h,strew(min(X,170),min(Y,170),only(0,I,6),[...octs({...p,g:p.d},[[9,10,30,[0,1,2],1],[5,8,0,[1,2,0],1]]),twigs(p,12,12,[p.s,p.c]),specks(p,[p.s,p.a],12)],{seed:5,vine:p.s,k:p.k}))}};

/* ---------- 2 Senneh: gol-mohammadi, small mirrored roses in rows on stepped medallions ---------- */
designs['senneh-roses']={fa:'سنه گل‌محمدی',en:'Senneh gol-mohammadi',from:'Senneh',tone:['ivory','blue','rose','gold'],
 dyes:[dye('#4A1420','#EFE2C4','#1B2C52','#C9354E','#1F3560','#D98F4A','#5F7F4E','#8FA66A','#FBF2DC','#2A1218'),
  dye('#152A52','#3D6A9E','#16264A','#D8506A','#F0E2C2','#E0A95A','#9DBB84','#1E4B6E','#FAF0DA','#0B1530'),
  dye('#5A1230','#D88A92','#7A1836','#A81E42','#F6E6D0','#B8506A','#4E7050','#6F8C62','#FCF1E2','#2C0A18'),
  dye('#5A3408','#D9A53A','#7E2320','#B62A3A','#F7E8BE','#24506A','#55702E','#7E8E3E','#FCF3D4','#2A1608')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);
  // one spray: a rose on its stalk, a bud, three leaves; laid mirrored in every other place
  const A=[27,31,24,34][v],B=[30,33,27,36][v],S=A/27;
  const spray=(c,c2,s,s2,k,i)=>cell(A*1.5,B*1.5,g=>{g.scale(S*.84,S*.84);stem(g,[[4,15],[1,7],[-1,-2]],s,k,1);stem(g,[[2,9],[8,5],[10,-1]],s,k,.8);if(v==3)stem(g,[[2,9],[-6,8],[-9,2]],s,k,.8);leaf(g,2,10,9,2.75,.6,{k,s},s);leaf(g,3,12,8,.15,-.6,{k,s},s2);leaf(g,1,5,6,-2.6,.6,{k,s},s2);roz(g,-2,-4,v==2?6.6:7.2,c,k,i);roz(g,10,-3.6,3,c2,k,i);if(v==3)roz(g,-10,0,2.8,c2,k,i);dot(g,-11,-12,1.1,s2);dot(g,10,11,1,c2)});
  const rows=(g,c,x0,y0,x1,y1)=>{for(let j=floor((y0-cy)/(B/2))-1;cy+j*B/2<y1+B;j++)for(let i=floor((x0-cx)/A)-1;cx+i*A<x1+A;i++){const x=cx+(i+(abs(j)%2)/2)*A,q=x-cx;c[(abs(i)+abs(j))%c.length].lay(g,x,cy+j*B/2,(v==1?abs(j)%4<2:q>=0)?1:-1)}};
  const G=v==3?[p.g,p.d,p.g,p.d]:v==2?[p.g,p.d,p.b,p.g]:v==1?[p.g,p.d,p.b,p.a]:[p.g,p.d,p.a,p.g];
  const dark=c=>okl(c)[0]<.52,pal=n=>{const f=G[n],D=dark(f),st=D?(v==1&&!n?p.s:T(p.t2,.02)):T(p.s,-.04),k=D?T(f,-.09):p.k,r1=n==2&&v==0||n==3&&v==1?p.i:abs(okl(f)[2]-okl(p.a)[2])<.25&&abs(okl(f)[0]-okl(p.a)[0])<.16?p.i:p.a;return[spray(r1,D?p.i:p.c,st,D?p.s:p.t2,k,p.i),spray(D?p.c:r1==p.i?p.i:T(p.a,v==2?.0:.05),r1,st,D?p.s:p.t2,k,p.i)]};
  const P=[];for(let n=0;n<4;n++){P.push(pal(n));yield}
  const lay=function*(q,n){const f=g=>{abrash(g,0,0,w,h,G[n],n+3,.028);rows(g,P[n],0,0,w,h)};if(q)inside(g,cx,cy,q,f);else f(g);yield};
  const edge=(q,m=0)=>{g.save();g.translate(cx,cy);rim(g,q,[[1.6,p.i],[.9,p.k],[3.4,m?p.c:p.a],[.9,p.k],[1.6,p.i],[.9,p.k]],1.2,p.k);const u=inset(q,8.6);beads(g,u,5.5,.8,m?p.a:p.c);g.restore()};
  yield*lay(0,0);
  const Z=v==0?[[stair(quad([[96,-228],[318,0]]),13),1],[stair(quad([[40,-140],[196,0]]),13),0]]
   :v==1?[[quad([[0,-290],[120,-190],[190,-190],[190,-118],[264,-118],[264,-52],[318,-52],[352,0]]),1],[quad([[0,-205],[70,-150],[126,-150],[126,-88],[186,-88],[186,-34],[218,-34],[240,0]]),2]]
   :v==2?[[stair(quad([[210,-190],[262,-130],[262,-74],[336,0]]),12),1]]
   :[[stair(Dm(238,214),15),1],[stair(Dm(158,142),15),0]];
  for(const[q,n]of Z){yield*lay(q,n);edge(q,n%2);yield}
  // pendants and the pole along the axis
  if(v==1||v==2){const x0=v==1?378:362,q=stair(Dm(30,34),7);for(const s of[1,-1]){const c=mv(q,s*x0,0);g.save();g.translate(cx,cy);poly(g,c,v==1?p.b:p.d,p.k,1.2);rim(g,c,[[1.6,p.i],[.9,p.k],[2.4,p.a],[.9,p.k]],1.2,p.k);roz(g,s*x0,0,10,p.a,p.k,p.i);for(let i=0;i<4;i++)leaf(g,s*x0+cos(i*PI/2)*10,sin(i*PI/2)*10,9,i*PI/2,.3,p,p.s);g.restore()}}
  if(v==3)for(const s of[1,-1])for(const e of[1,-1]){const q=mv(stair(Dm(238,214),15),s*476,0);if(e>0){inside(g,cx,cy,q,g=>{abrash(g,0,0,w,h,G[3],5,.03);rows(g,P[3],0,0,w,h)});g.save();g.translate(cx,cy);rim(g,q,[[1.6,p.i],[.9,p.k],[3.4,p.a],[.9,p.k],[1.6,p.i],[.9,p.k]],1.2,p.k);g.restore();const q2=mv(stair(Dm(150,134),15),s*476,0);inside(g,cx,cy,q2,g=>{abrash(g,0,0,w,h,G[2],5,.03);rows(g,P[2],0,0,w,h)});g.save();g.translate(cx,cy);rim(g,q2,[[1.6,p.i],[.9,p.k],[3.4,p.c],[.9,p.k]],1.2,p.k);g.restore();yield}}
  // corners of the ivory and the rose carpet
  if(v==0||v==2){const q=v==0?stair(quad([[210,-300],[500,0]]),13):stair(quad([[380,-230],[560,0]]),12);outside(g,w,h,cx,cy,q,g=>{abrash(g,0,0,w,h,v==0?p.d:p.b,8,.03);rows(g,P[v==0?1:2],0,0,w,h)});g.save();g.translate(cx,cy);rim(g,q,[[1.6,p.i],[.9,p.k],[3.4,p.c],[.9,p.k]],1.2,p.k);g.restore()}
  if(v==3&&room(o,w,h))p.a='#E6C27C'; // the vine of the border, in the light gold of the field
  yield}};

/* ---------- 3 Malayer: gol-henai, the henna plant in rows ---------- */
designs['malayer-henna']={fa:'ملایر گل‌حنایی',en:'Malayer gol-henai',from:'Malayer',tone:['navy','saffron','rose','pistachio'],
 dyes:[dye('#14213F','#1D3156','#101B36','#E8CB96','#BE4A34','#6E9CB2','#7E9660','#4E7C74','#F6E9CC','#080E1E'),
  dye('#5E3406','#D8962C','#7A2A1C','#FBE9BC','#A32A22','#22485E','#4A6630','#6E7C34','#FDF4D8','#2A1606'),
  dye('#5C1A26','#C46C6A','#6A1A28','#F7E3C2','#7C1626','#2C4F66','#435F42','#7A8C5C','#FCF1DC','#2A0C12'),
  dye('#26402A','#9DB47C','#23462F','#F8EDCE','#A8382E','#D9953F','#3E6A44','#5F8752','#FCF5DF','#13241A')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,5+v,.04);
  const F=v==1&&room(o,w,h),N=F&&round((F[0]-27)/50),a=F?(F[0]-27)/N:[62,50,78,56][v],b=[92,78,118,84][v],S=b/92;
  // tiers of blossom on level twigs, as the henna bush carries them
  const plant=(A,B,C)=>cell(a+34,b+30,g=>{g.scale(S,S);const q={...p,a:A,b:B,c:C},n=v==1?4:5;stem(g,[[0,44],[0,0],[0,-34]],p.s,p.k,1.6);
    for(const s of[-1,1]){saw(g,0,42,27,s>0?-.42:PI+.42,-s*.5,p,p.s,p.t2,.2);saw(g,0,37,20,s>0?-.95:PI+.95,-s*.5,p,p.t2,p.s,.2)}
    for(let i=0;i<n;i++){const y=22-i*11.5,l=(v==1?22:25)*(1-i/(n+.7))+3;for(const s of[-1,1]){stem(g,[[0,y+5],[s*l*.5,y+3],[s*l,y-3]],p.s,p.k,.9);const m=max(1,round(l/8.6));for(let e=0;e<m;e++){const x=s*(l-e*8.8),Y=y-5+e*.8;oct(g,x,Y,e?3.9:4.7,q,i%2?1:0)}if(l>10)leaf(g,s*l*.55,y+3,6,s>0?.7:PI-.7,.4,p,p.t2)}}
    if(v==2){fan(g,0,-38,9,-PI/2,q,0)}else oct(g,0,-37,7.4,q,2)});
  const C=[[p.a,p.b,p.c],[p.b,p.a,p.c],[p.c,p.i,p.b]],T3=v==1?[C[1],C[1],C[2]]:v==3?[C[1],C[0],C[1]]:v==2?[C[0],C[0],C[1]]:[C[0],C[1],C[0]],t=[];for(const c of T3){t.push(plant(...c));yield}
  const small1=cell(40,46,g=>{g.scale(S,S);stem(g,[[0,14],[0,-6]],p.s,p.k,1);for(const s of[-1,1]){saw(g,0,13,12,s>0?-.6:PI+.6,0,p,p.s,p.t2,.2);oct(g,s*6.4,-1,3,p,2)}oct(g,0,-8,4.6,p,v==1?1:2)});yield;
  const put=function*(flip){for(const[i,j,x,y]of grid(cx,cy,w,h,a,b/2)){if((i+j)%2||F&&abs(i)>N)continue;const k=v==0?abs(j)%3:v==1?(abs(i)>>1)%3:v==2?pick(i,j,3):abs(j)%2;t[k].lay(g,x,y,1,flip&&y<cy?-1:1)}yield};
  if(v<2)yield*put();
  if(v==2){for(const[i,j,x,y]of grid(cx,cy,w,h,a,b/2)){if(!((i+j)%2))t[pick(i,j,3)].lay(g,x,y);else small1.lay(g,x,y)}yield}
  // v3: the rows broken by a plain-hearted hexagon with a pole
  if(v==3){yield*put(1);const M=stair(quad([[96,-236],[250,-70],[250,-28],[290,0]]),11),I=sc(M,.8);g.save();g.translate(cx,cy);wash(g,M,-cx,-cy,w,h,p.d,4);g.restore();const q={...p,g:p.d};yield*quarters(g,cx,cy,w,h,strew(min(X,300),min(Y,240),only(I,M,12,4),[...octs(q,[[6.4,9,19,[0,1,2],1]]),twigs(q,10,12,[p.g,p.t2]),specks(q,[p.a,p.g],10)],{seed:3,vine:p.t2,k:p.k}));
   g.save();g.translate(cx,cy);rim(g,M,[[1.8,p.i],[.9,p.k],[4,p.b],[.9,p.k],[1.4,p.a],[.9,p.k]],1.3,p.k);wash(g,I,-cx,-cy,w,h,p.b,6);rim(g,I,[[1.8,p.i],[.9,p.k],[2.6,p.c],[.9,p.k]],1.2,p.k);g.restore();const q2={...p,g:p.b,b:p.d};yield*quarters(g,cx,cy,w,h,strew(min(X,240),min(Y,200),only(0,I,7),[...octs(q2,[[8,9,26,[0,2,1],1],[4.4,8,0,[0,1,2],1]]),twigs(q2,11,12,[p.t2,p.g]),specks(q2,[p.a,p.g],12)],{seed:9,vine:p.g,k:p.k}));
   for(const s of[1,-1]){g.save();g.translate(cx+s*318,cy);const z=stair(Dm(26,30),6);poly(g,z,p.b,p.k,1.2);rim(g,z,[[1.6,p.i],[.9,p.k],[2,p.c],[.9,p.k]],1.2,p.k);oct(g,0,0,10,p,0);g.restore()}}yield}};

/* ---------- 4 Lilihan: detached sprays on rose and salmon ---------- */
designs['lilihan-sprays']={fa:'لیلیان گل‌افشان',en:'Lilihan floral sprays',from:'Lilihan',tone:['salmon','pink','raspberry','apricot'],
 dyes:[dye('#5E2018','#D98468','#1C2C4E','#F9E6C8','#9C2430','#2C4C74','#4A6240','#7C8C56','#FDF3DF','#2C100E'),
  dye('#5C1A34','#D9939C','#1E2A4C','#FBEBD8','#A3264A','#3C5C86','#4C6A4C','#86986A','#FEF5E6','#2A0E1A'),
  dye('#5A0E2A','#A82850','#2A1230','#F7DDC4','#EE9A8E','#E8B45C','#8FAE7C','#4E7A6A','#FCF0DC','#26060F'),
  dye('#62300E','#EDB27A','#254A50','#FDF0D6','#B8412E','#2E5E66','#5A6E3A','#8E9A52','#FEF7E6','#2E1608')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,6+v,.035);
  // one spray: a rose, two palmettes on bent stalks, buds and long toothed leaves, tied below
  const bunch=(g,n)=>{const q=n%2?{...p,a:p.b,b:p.a}:p,st=(...a)=>stem(g,a,p.s,p.k,1.3);
    for(const s of[-1,1]){st([0,46],[s*4,24],[s*20,6],[s*36,2]);st([0,40],[s*12,30],[s*30,30],[s*40,38]);st([0,10],[s*8,-20],[s*22,-34]);st([s*20,6],[s*30,-10],[s*44,-16])}st([0,54],[0,10],[0,-42]);
    for(const s of[-1,1]){const d=a=>s>0?a:PI-a;saw(g,0,44,30,d(.95),s*.5,p,p.s,p.t2,.17);saw(g,s*3,30,28,d(-.25),-s*.6,p,p.t2,p.s,.17);saw(g,s*6,-2,22,d(-.5),-s*.6,p,p.s,p.t2,.18);saw(g,0,-14,18,d(-1.0),-s*.5,p,p.t2,p.s,.18);
      palmette(g,s*37,1,11,d(.1),q,1);roz(g,s*41,38,6,n%2?p.a:p.c,p.k,p.i);roz(g,s*23,-36,6.4,n%2?p.a:p.b,p.k,p.i);oct(g,s*46,-18,4.6,p,2);leaf(g,s*30,-8,8,d(-1.7),.5,p,p.s);leaf(g,s*28,29,9,d(-.9),.5,p,p.s);oct(g,s*14,-27,3,p,0)}
    palmette(g,0,-44,12,-PI/2,q,0);roz(g,0,2,14,n%2?p.a:p.b,p.k,p.i);oct(g,0,26,5.4,p,2)};
  const S=[.94,1.02,1.02,1.24][v],B=[0,1].map(n=>cell(128*S,152*S,g=>{g.scale(S,S);bunch(g,n)})),F=room(o,w,h);yield;
  // sprays set in rings about the middle: in a whole carpet each stands free of the border, and of the next
  const whole=L=>{if(!F)return L;const r=60*S,O=[];for(const[x,y,n,q,A]of L){if(n==2){if(abs(x)<F[0]-26&&abs(y)<F[1]-26)O.push([x,y,n,q,A]);continue}if(abs(x)>F[0]+45||abs(y)>F[1]+45)continue;const X=max(-F[0]+r,min(F[0]-r,x)),Y=max(-F[1]+r,min(F[1]-r,y));if(O.every(e=>hypot(e[0]-X,e[1]-Y)>(e[2]==2?66:104)))O.push([X,Y,n,q,A])}return O};
  const twig=cell(44,48,g=>{stem(g,[[0,20],[0,-8]],p.s,p.k,1);for(const s of[-1,1]){const d=a=>s>0?a:PI-a;stem(g,[[0,8],[s*7,2],[s*11,-4]],p.s,p.k,.8);saw(g,0,18,13,d(-.35),0,p,p.s,p.t2,.18);oct(g,s*12,-6,3.6,p,1)}roz(g,0,-11,6,p.c,p.k,p.i)});yield;
  // the small blossoms between, thin enough to leave the ground open
  const spots=function*(blk,seed,q=p){yield*quarters(g,cx,cy,w,h,strew(X,Y,blk,[...octs(q,[[3.8,16,24,[0,1,2]]]),{...twigs(q,9,60,[p.s,p.t2]),sp:19},specks(q,[p.s,q.a],50)],{seed}))};
  const holes=(k,L)=>{for(const[x,y,,r]of L){k.beginPath();k.arc(x,y,r,0,TAU);k.fill()}};
  const heart=function*(M,ro,seed){g.save();g.translate(cx,cy);wash(g,M,-cx,-cy,w,h,p.d,3);rim(g,M,[[2,p.i],[1,p.k],[4,v==2?p.c:p.b],[1,p.k],[1.4,p.a],[.8,p.k]],1.4,p.k);g.restore();const q={...p,g:p.d,s:p.t2,b:p.g};
   yield*quarters(g,cx,cy,w,h,strew(min(X,210),min(Y,180),only(0,M,13),[{r:9,n:10,sp:34,node:1,fn:(g,x,y,z)=>roz(g,x,y,8.6,ro[z%2],p.k,p.i)},...octs(q,[[5,8,0,[0,1],1]]),twigs(q,12,12,[p.t2,p.s]),specks(q,[p.a,p.t2],12)],{seed,vine:p.t2,k:p.k}))};
  const turned=function*(L){for(const[x,y,n,,A]of L){if(cx+x<-80||cx+x>w+80||cy+y<-80||cy+y>h+80)continue;g.save();g.translate(cx+x,cy+y);g.rotate(A+PI/2);(n==2?twig:B[n]).lay(g,0,0);g.restore()}yield};
  if(v==0||v==3){const nx=v?4:5,ny=v?2:3,a=F?(F[0]-53*S)/nx:v?112:86,b=F?(F[1]-71*S)/ny:v?108:82,L=[];for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!F||abs(i)<=nx&&abs(j)<=ny)L.push([x-cx,y-cy,(i+j)%2?2:v?(abs(i)%4>1?1:0):abs(j)%2,(i+j)%2?(v?26:22):62*S,j]);yield*spots(k=>{all(k);holes(k,L)},4+v);
   for(const[x,y,n,,j]of L)n==2?twig.lay(g,cx+x,cy+y,v?1:.84,(j%2?-1:1)*(v?1:.84)):B[n].lay(g,cx+x,cy+y,1,v==0&&abs(j)%2?-1:1);yield;return}
  if(v==1){ // a small indented medallion with sprays standing off its sides
   const M=polar(178,t=>.86+.14*abs(cos(t*4))**.8,320).map(([x,y])=>[x*1.12,y*.9]),L=[];for(let r=0;r<6;r++){const n=[8,8,16,16,24,32][r],R=[272,350,440,530,620,760][r];for(let i=0;i<n;i++){const A=(i+(r%2?.5:0))*TAU/n;L.push([cos(A)*R,sin(A)*R,r==1||r==3?2:0,r==1||r==3?24:58,A])}}
   const W=whole(L);yield*spots(k=>{only(M,0,8)(k);holes(k,W)},7);yield*turned(W);yield*heart(M,[p.g,p.a],3);yield;return}
  // v2: sprays turned about the centre in garlands, a fine ring of buds between them
  const L=[];for(const[n,R,k]of[[10,240,0],[10,322,2],[16,404,1],[16,480,2],[22,570,0],[28,710,1],[34,850,0]])for(let i=0;i<n;i++){const A=(i+(k==2?.5:0))*TAU/n;L.push([cos(A)*R,sin(A)*R,k,k==2?22:58,A])}
  const M=polar(168,t=>.93+.07*abs(cos(t*8))**.7);const W=whole(L);yield*spots(k=>{only(M,0,6)(k);holes(k,W)},9);yield*turned(W);yield*heart(M,[p.b,p.a],5)}};

/* ---------- 5 Jaff: hooked diamonds, the colours shifted from row to row ---------- */
designs['jaff-hooks']={fa:'جاف قلاب‌دار',en:'Jaff hooked diamonds',from:'Kurdistan',tone:['orange','purple','teal','brown'],
 dyes:[dye('#5A1A0C','#C8491E','#1C2448','#F3CE86','#8E1F1C','#E28A2C','#2C5A5E','#6E2A48','#FBEAC6','#1E0A08'),
  dye('#3A1240','#7C2C74','#241040','#F0B96A','#B8325A','#4A3C94','#C86A3E','#3C6E7E','#F9E4C4','#160618'),
  dye('#0C3A44','#1C7A80','#10264A','#F2D698','#C2502E','#2F9C94','#24508A','#7C2A3E','#FAF0D2','#06181E'),
  dye('#46220E','#935226','#2A160C','#F0D09A','#B5361F','#D08A34','#5A6632','#28505A','#F9E8C6','#180B05')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o;g.fillStyle=p.k;g.fillRect(0,0,w,h);
  const[a,b]=[[58,52],[96,84],[74,66],[46,82]][v],R=v==0?[p.g,p.b,p.c,T(p.g,-.05),p.d,p.t2]:v==1?[p.g,p.c,T(p.g,-.08),p.b,p.d,T(p.g,.06)]:v==2?[p.g,p.d,p.c,T(p.g,-.09),p.s,T(p.g,.04)]:[p.g,p.d,T(p.g,.07),p.b,T(p.g,-.08),p.c];
  const I=[p.d,p.a,p.b,p.c,p.a,p.i];
  // on steep sides a smaller lozenge has other steps: there the lines follow the first at an even distance
  const D0=stair(Dm(a,b),3.2),D=s=>v==3?inset(D0,(1-s)*a*b/(a+b)):stair(Dm(a*s,b*s),v==1?4:3.2);
  const mk=n=>cell(a*2+4,b*2+4,g=>{const c0=R[n],d0=okl(c0)[0]<.42,m0=I[(n+(d0?1:0))%6],c1=v==1?[p.d,p.a,p.b,p.d,p.c,p.d][n]:m0==c0?p.i:m0,hk=d0?[p.a,p.c,p.i][n%3]:okl(c0)[0]>.6?p.d:[p.i,p.a,p.d][n%3],c2=c1==p.a||c1==p.i?p.b:p.a;
    poly(g,D(1),p.k);poly(g,D(.955),hk==p.d?p.a:hk);poly(g,D(.915),p.k);poly(g,D(.89),c0);poly(g,D(.82),T(c0,.035));poly(g,D(.74),c0);
    // hooks stand on the inner diamond
    hooks(g,Dm(a*.5,b*.5),[9.4,12.4,11.5,11.6][v],[7.4,11,9.4,6.4][v],hk,p.k,v==1?2.6:1.9);poly(g,Dm(a*.5,b*.5),hk,p.k,1);poly(g,Dm(a*.445,b*.445),p.k);poly(g,Dm(a*.42,b*.42),c1);
    if(v==1||v==2){const u=Dm(a*.24,b*.24);hooks(g,u,v==1?9:7.6,v==1?6.4:4.8,c2,p.k,1.6);poly(g,u,c2,p.k,.9);poly(g,Dm(a*.17,b*.17),p.k);poly(g,Dm(a*.14,b*.14),c0);knit(g,BM.cross,v==1?2.4:1.8,{A:p.i,B:p.b})}
    else{poly(g,Dm(a*.27,b*.27),c2,p.k,.9);poly(g,Dm(a*.17,b*.17),c0,p.k,.6);poly(g,Dm(a*.07,b*.07),p.i);for(let i=0;i<4;i++)poly(g,mv(Dm(1.7),[1,0,-1,0][i]*a*.345,[0,1,0,-1][i]*b*.345),c2)}
    for(const s of[-1,1]){poly(g,mv(Dm(a*.045,b*.05),s*a*.79,0),p.i,p.k,.5);poly(g,mv(Dm(a*.045,b*.05),0,s*b*.79),p.i,p.k,.5)}});
  const t=[];for(let n=0;n<6;n++){t.push(mk(n));yield}
  const md=(x,n)=>((x%n)+n)%n;let c=0;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b)){if((i+j)%2)continue;const n=v==0?md((i+j)/2+(j>>1),6):v==1?[0,2,5,4,0,1,2,3][md((i-j)/2+(j&1?4:0),8)]:v==2?md(max(abs(i+j)/2,abs(i-j)/2),6):[0,1,2,3,0,4][md(i,6)];t[n].lay(g,x,y);if(++c%40==0)yield}yield}};

/* ---------- 6 Quchan: great serrated stars of the Kurds of Khorasan ---------- */
const tooth=(q,st,h)=>q.flatMap((a,i)=>{const b=q[(i+1)%q.length],l=hypot(b[0]-a[0],b[1]-a[1]),n=max(1,round(l/st)),tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,s=l/n,o=[];for(let j=0;j<n;j++){const d=j*s;o.push([a[0]+tx*d,a[1]+ty*d],[a[0]+tx*(d+s*.5)+ty*h,a[1]+ty*(d+s*.5)-tx*h])}return o});
const nstar=(R,r,n=8)=>Array.from({length:n*2},(_,i)=>{const z=i%2?r:R,t=i*PI/n;return[z*sin(t),-z*cos(t)]});
designs['quchan-stars']={fa:'کردی قوچان',en:'Quchan Kurdish stars',from:'Quchan',tone:['red','turquoise','black','ivory'],
 dyes:[dye('#64100F','#B3261E','#141E3C','#F3D79C','#1F4470','#E0902E','#2E6652','#7C1A20','#FAEBCB','#1A0708'),
  dye('#07404A','#1F97A0','#0F2C44','#F8E2B0','#C23A26','#F0A63C','#12586A','#7E2030','#FDF3D8','#06191F'),
  dye('#2A1512','#1E1516','#0E0A0C','#EFCB8C','#C02E22','#2F7C8C','#D9852C','#7A8A48','#F8E6C2','#070405'),
  dye('#5A1A14','#EADAB4','#1E2E54','#C8342A','#23426E','#DD8F30','#3F7050','#8A2024','#FBF4DE','#241010')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,4+v,.045);
  // bands of a star, each with its own teeth, colour against colour
  const sun=(g,R,c,k=.66,st=7)=>c.forEach(([s,f])=>poly(g,tooth(nstar(R*s,R*s*k),st,st*.62),f,p.k,1));
  const back=function*(blk,seed){yield*quarters(g,cx,cy,w,h,strew(X,Y,blk,v==2?[...octs(p,[[13,10,62,[0,1,2]]]),...small(p,p.k,[['kochak',1.6,10,[0,1,2],3,40],['bud',1.5,10,[0,1,2,3],3,24]]),specks(p,[p.b,p.s],70)]:[...octs(p,[[8,12,34,[0,1,2],1],[5,10,20,[2,0,1],1]]),...small(p,p.k,[['kochak',1.05,16,[0,1,2],2,26],['bud',1.1,10,[0,1,2,3],1.4]]),twigs(p,12,16,[p.s,p.t2,p.c]),specks(p,[p.a,p.s],16)],{seed,vine:p.s,k:p.k,reach:50}))};
  if(v==0){const a=286,R=132,S=cell(R*2.3,R*2.3,g=>{hooks(g,nstar(R,R*.68),13,8,p.a,p.k,2);sun(g,R,[[1,p.i],[.95,p.d],[.8,p.a],[.755,p.b],[.6,p.c],[.56,p.g]],.68);for(let i=0;i<8;i++){const A=i*TAU/8-PI/2,B=A+PI/8;saw(g,cos(A)*R*.16,sin(A)*R*.16,R*.36,A,0,p,p.a,p.d,.15);poly(g,mv(Dm(3.4),cos(A)*R*.68,sin(A)*R*.68),p.i,p.k,.7);poly(g,mv(Dm(3),cos(B)*R*.46,sin(B)*R*.46),p.a,p.k,.7);oct(g,cos(A)*R*.875,sin(A)*R*.875,5.4,p,0)}oct(g,0,0,R*.17,p,3)});yield;
   const s2=cell(110,110,g=>{sun(g,44,[[1,p.a],[.88,p.s],[.62,p.i],[.52,p.b]],.6,6);oct(g,0,0,10,p,0)});yield;
   const F=room(o,w,h),n=ceil(X/a)+1,P=[],Q=[];for(let i=-n;i<=n;i++){if(!F||abs(i*a)+R<F[0])P.push(i*a);if(!F||abs(i+.5)*a+50<F[0])Q.push([(i+.5)*a,-132],[(i+.5)*a,132])}
   yield*back(b=>{all(b);for(const x of P)cutq(b,mv(nstar(R+4,R*.7),x,0),11);for(const[x,y]of Q)cutq(b,mv(nstar(46,29),x,y),7)},5);
   for(const x of P)S.lay(g,cx+x,cy);for(const[x,y]of Q)s2.lay(g,cx+x,cy+y);yield;return}
  if(v==1){const a=92,R=62,C=[[[1,p.i],[.92,p.b],[.72,p.a],[.6,p.d]],[[1,p.a],[.92,p.d],[.72,p.c],[.6,p.b]],[[1,p.i],[.92,p.s],[.72,p.a],[.6,p.t2]]],t=C.map(c=>cell(R*2.3,R*2.3,g=>{sun(g,R,c,.56,6.4);for(let i=0;i<8;i++){const A=i*TAU/8-PI/2;poly(g,mv(Dm(2.6),cos(A)*R*.76,sin(A)*R*.76),p.i,p.k,.6)}oct(g,0,0,14,p,0)}));yield;const m=cell(60,60,g=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2+PI/4);saw(g,5,0,20,0,0,p,p.d,p.s,.2);g.restore()}knit(g,BM.kochak,1.5,pots(p,0),p.k)});yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,a)){if((i+j)%2)m.lay(g,x,y);else t[[0,1,0,2][(((i+j)/2)%4+4)%4]].lay(g,x,y)}yield;return}
  if(v==2){ // one star over the whole piece, its teeth like flames
   const F=room(o,w,h),z=F?(F[1]-4)/410:1,O=nstar(395,268),M=nstar(268,182);yield*back(only(sc(O,z),0,12),7);g.save();g.translate(cx,cy);g.scale(z,z);g.translate(-cx,-cy);const fl=q=>tooth(q,15,9);g.save();g.translate(cx,cy);hooks(g,O,21,12,p.a,p.k,2.6);
   for(const[s,f]of[[1,p.a],[.985,p.d],[.968,p.b]])poly(g,fl(sc(O,s)),f,p.k,1.4);wash(g,sc(O,.93),-cx,-cy,w,h,p.b,6);g.restore();yield;
   const q={...p,g:p.b,b:p.d};yield*quarters(g,cx,cy,w,h,strew(X,Y,only(sc(M,1.06),O,30,15),[...octs(q,[[12,12,46,[0,1,0]],[6,10,26,[0,2,1]]]),...small(q,p.k,[['kochak',1.4,12,[0,3],2.4,34],['bud',1.3,10,[0,3],2,20]]),specks(q,[p.a,p.d],50)],{seed:4,vine:p.d,k:p.k,reach:56}));
   g.save();g.translate(cx,cy);for(const[s,f]of[[1.05,p.a],[1.02,p.k],[1,p.c],[.93,p.i],[.905,p.d]])poly(g,fl(sc(M,s)),f,p.k,1.2);for(let i=0;i<8;i++){const A=i*TAU/8-PI/2;fan(g,cos(A)*206,sin(A)*206,13,A,p,1);oct(g,cos(A+PI/8)*146,sin(A+PI/8)*146,9,p,0)}yield;sun(g,176,[[1,p.s],[.9,p.a],[.84,p.b],[.6,p.c]],.66,9);oct(g,0,0,40,p,3);g.restore();g.restore();yield;return}
  // v3: ivory, a trellis of toothed diamonds, a star in every opening
  const a=136,b=118,ln=s=>stair(Dm(a*s,b*s),8);const t=[0,1].map(n=>cell(2*a+6,2*b+6,g=>{const q=n?{...p,a:p.b,b:p.a}:p;for(const[s,f]of[[1,p.k],[.985,p.b],[.94,p.k],[.925,p.a],[.89,p.k]])poly(g,ln(s),f);wash(g,ln(.875),-a,-b,2*a,2*b,p.g,8,.04);
     hooks(g,Dm(a*.8,b*.8),15,7,p.c,p.k,1.8);poly(g,Dm(a*.8,b*.8),p.c,p.k,1);poly(g,Dm(a*.775,b*.775),p.k);wash(g,Dm(a*.765,b*.765),-a,-b,2*a,2*b,p.g,9,.04);sun(g,60,[[1,q.a],[.88,p.i],[.8,q.b],[.6,p.c],[.5,p.d]],.62,6.4);oct(g,0,0,14,p,3);for(const s of[-1,1]){oct(g,s*78,0,6,p,0);oct(g,0,s*70,6,p,1);for(const e of[-1,1])saw(g,s*42,e*34,16,atan2(e*34,s*42),0,p,p.s,p.c,.2)}}));yield;
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))t[abs(j)%2].lay(g,x,y);yield}};

/* ---------- 7 Bashir on the Oxus: cloud bands and pomegranates ---------- */
const anar=(g,x,y,r,rot,p,A,B,C)=>{g.save();g.translate(x,y);g.rotate(rot+PI/2);poly(g,[[-r*.5,-r*.62],[-r*.62,-r*1.42],[-r*.24,-r*1.08],[0,-r*1.5],[r*.24,-r*1.08],[r*.62,-r*1.42],[r*.5,-r*.62]],C,p.k,1);poly(g,Oc(r,r*.94,.44),A,p.k,1.1);poly(g,Oc(r*.8,r*.75,.44),T(A,-.07));poly(g,Oc(r*.7,r*.65,.44),B,p.k,.5);
 if(r>7){poly(g,Dm(r*.42,r*.5),A,p.k,.5);poly(g,Dm(r*.2,r*.25),C);for(let i=0;i<4;i++)poly(g,mv(Dm(r*.09),(i%2?1:-1)*r*.42,(i<2?1:-1)*r*.38),p.i)}g.restore()};
/* the fifth, after a Beshir long rug: diamonds point to point, chevrons closing in from both edges. x is the long way */
const RAG=bm(`...A... ..AA..A .AAA.AA AAAAAAA ...AABB ..AABBC .AAABCC`,'q'),BLOT=bm(`.AA.. AAAA. AAAAB .AABA ..BAC`,'q'),CURL=bm(`.AAAA. A....A A.AA.A A..A.. A..... .AAAAA`),RAKE=bm(`A.A.A AAAAA ..B..`);
const lozenges=(g,w,h,p,o)=>turnd(g,w,h,o,function*(w,h){const n=w/h>3?6:4,B=h*.074,H=h/2-B,q0=(w-2*B)/(n+.16),S=min(H/115,q0/160),P=(w-2*B-24*S)/n,hs=min(H*.66,P*.76),F=w/2-B,sl=hs/(P/2),co=1/hypot(1,sl),A=atan2(hs,P/2);
  const pile=(g,c,s,a)=>{g.save();g.transform(0,1,1,0,0,0);abrash(g,-H,-F,2*H,2*F,c,s,a);g.restore()},zg=x=>hs*abs(((x/P+(n%2?0:.5))%1+1)%1-.5)*2,X=Array.from({length:2*n+5},(_,i)=>(i-n-2)*P/2);
  g.fillStyle=p.k;g.fillRect(0,0,w,h);g.save();g.translate(w/2,h/2);g.save();g.beginPath();g.rect(-F,-H,2*F,2*H);g.clip();pile(g,p.d,9,.05);yield;
  // the chevrons: blue strewn with ragged flowers, then brown with its hooked chain, and again until the edge is reached
  const V=[],bl=27*S/co,br=15*S/co;for(let c=0;c<H;c+=bl+br)V.push(c);
  const zig=(a,b,f)=>{const U=X.map(x=>[x,a+zg(x)]),D=X.map(x=>[x,b+zg(x)]).reverse();Pt(g,stair([...U,...D],1.2*S));g.fillStyle=f;g.fill()};
  const rag=[p.a,T(p.a,.05)].map(c=>knot(RAG,1.42*S,{A:c,B:p.k,C:p.i},p.c)),rake=knot(RAKE,1.05*S,{A:p.c,B:p.t2}),curl=knot(CURL,1.6*S,{A:p.c}),bit=knot(BM.cross,1.7*S,{A:p.a,B:p.i},p.c),nf=max(2,round(P/2/co/(27*S))),m0=6.5*S,nc=max(3,floor((P/2-2*m0)/co/(11.6*S))+1);
  for(const s of[1,-1]){g.save();g.scale(1,s);for(const c of V){const e=S/co,a=c+bl,b=a+br<H-9*S?a+br:H+20*S;zig(a,b,p.k);zig(a+e*.7,b-e*.7,p.c);zig(a+e*1.4,b-e*1.4,p.k);zig(a+e*2,b-e*2,p.s)}yield;
   const put=[];for(const c of V){const yb=c+bl/2,yc=c+bl+br/2;
    for(let i=-(n+1)*nf;i<=(n+1)*nf;i++){const x=i*P/2/nf,y=yb+zg(x),r=10*S;if(abs(x)<F-r&&y<H-r){rag[abs(i)%2].lay(g,x,y);put.push([x,y])}const x2=(i+.5)*P/2/nf,y2=yb+zg(x2);const x3=(i+1)*P/2/nf,sn=zg(x3)>zg(x)?-1:1;if(max(abs(x),abs(x3))<F-r&&yb+max(zg(x),zg(x3))<H-r)for(const d of[-1,1])rake.lay(g,x2+d*sn*9*S*sin(A),y2+d*9*S*cos(A),1,d)}
    for(let j=-n-2;j<n+2;j++){const x0=j*P/2,up=zg(x0+1)>zg(x0)?1:-1;if(abs(x0)<F-4*S&&yc+zg(x0)<H-5*S)poly(g,mv(Dm(2.6*S,3.6*S),x0,yc+zg(x0)),p.c);for(let i=0;i<nc;i++){const x=x0+m0+(P/2-2*m0)*i/(nc-1),y=yc+zg(x);if(abs(x)>F-6*S||y>H-6*S)continue;g.save();g.translate(x,y);g.rotate(up*A);curl.lay(g,0,0,up,1);g.restore()}}}
   // small blossoms where a great one would be cut by the edge
   const ok=(x,y,m)=>V.some(c=>y>c+zg(x)+m/co&&y<c+bl+zg(x)-m/co)&&put.every(q=>hypot(q[0]-x,q[1]-y)>(q[2]||14.5*S));for(const y of[H-5.5*S,H-14*S])for(let i=0;i*4*S<F-5*S;i++)for(const e of i?[1,-1]:[1]){const x=e*i*4*S;if(ok(x,y,4.2*S)){bit.lay(g,x,y);put.push([x,y,10.5*S])}}g.restore();yield}
  // the diamonds
  const D=z=>stair(Dm(P/2*z,hs*z),1.2*S),C=Array.from({length:n},(_,i)=>(i-(n-1)/2)*P);for(const[z,f]of[[1,p.k],[.985,p.c],[.965,p.k],[.95,p.a],[.925,p.k]])for(const x of C)poly(g,mv(D(z),x,0),f);
  g.save();g.beginPath();for(const x of C){mv(D(.912),x,0).forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.closePath()}g.clip();pile(g,p.g,4,.05);g.restore();yield;
  const R=min(.31*hs,.2*P),blot=knot(BLOT,1.8*S,{A:p.d,B:T(p.b,.12),C:p.i},p.k),heart=cell(P,2*hs,g=>{const a=P/2,b=hs;for(const s of[-1,1]){blot.lay(g,s*a*.71,0);blot.lay(g,0,s*b*.71);for(const e of[-1,1]){blot.lay(g,s*a*.5,e*b*.26);blot.lay(g,s*a*.24,e*b*.52);poly(g,mv(Dm(1.5*S),s*a*.34,e*b*.37),p.c,p.k,.5)}}
    poly(g,Oc(R),p.i,p.k,1.2*S);const O=Oc(R*.86);O.forEach((q,i)=>{const z=O[(i+1)%8],m=2;for(let k=0;k<m;k++)poly(g,mv(Sq(R*.052),q[0]+(z[0]-q[0])*(k+.5)/m,q[1]+(z[1]-q[1])*(k+.5)/m),p.a)});poly(g,Oc(R*.72),p.a,p.k,.8*S);poly(g,Oc(R*.64),p.d);
    for(const s of[-1,1])for(const e of[-1,1]){poly(g,mv(Sq(R*.14),s*R*.18,e*R*.18),p.i);poly(g,mv(Sq(R*.045),s*R*.18,e*R*.18),p.k);poly(g,mv(Sq(R*.045),s*R*.47,e*R*.14),p.a);poly(g,mv(Sq(R*.045),s*R*.14,e*R*.47),p.a)}});
  for(const x of C)heart.lay(g,x,0);g.restore();yield;
  // the narrow border: a yellow zigzag on red between rows of tiny rings; every row meets itself at the corners
  const u=B/20,box=(d,c)=>{g.fillStyle=c;g.fillRect(-w/2+d*u,-h/2+d*u,w-2*d*u,h-2*d*u)};g.save();g.beginPath();g.rect(-w/2,-h/2,w,h);g.rect(-F,-H,2*F,2*H);g.clip('evenodd');for(const[d,c]of[[0,p.k],[1.4,p.s],[6.2,p.k],[6.8,p.c],[7.5,p.a],[13,p.c],[13.7,p.k],[14.3,p.s],[19.1,p.c]])box(d,c);
  const ring=cell(5*u,5*u,g=>{poly(g,Oc(1.75*u),p.a,p.k,.3*u);poly(g,Oc(.65*u),p.k)});for(const d of[3.8,16.7]){const a=w/2-d*u,b=h/2-d*u,na=round(2*a/(4.7*u)),nb=round(2*b/(4.7*u));for(const s of[-1,1]){for(let i=0;i<=na;i++)ring.lay(g,-a+2*a*i/na,s*b);for(let i=1;i<nb;i++)ring.lay(g,s*a,-b+2*b*i/nb)}}yield;
  const a=w/2-10.25*u,b=h/2-10.25*u,k=2.75*u,run=(L,fn)=>{const m=2*round((L-k)/(5*u))+1;g.beginPath();for(let i=0;i<=m;i++){const t=-(L-k)+2*(L-k)*i/m,e=(i%2?1:-1)*1.7*u*(i&&i<m?1:0);i?g.lineTo(...fn(t,e)):g.moveTo(...fn(t,e))}g.lineJoin='miter';for(const[c,l]of[[p.k,1.9*u],[p.c,1.1*u]]){g.strokeStyle=c;g.lineWidth=l;g.stroke()}};
  for(const s of[-1,1]){run(a,(t,e)=>[t,s*(b+e)]);run(b,(t,e)=>[s*(a+e),t]);for(const e of[-1,1]){poly(g,mv(Sq(k),s*a,e*b),p.d);poly(g,mv(Dm(k*.85),s*a,e*b),p.c);poly(g,mv(Dm(k*.4),s*a,e*b),p.a)}}g.restore();g.restore();yield});
designs['bashir-clouds']={like:[null,null,null,null,'https://www.jozan.net/oriental-rugs-textiles/turkmen-rugs/beshir-rugs/'],fa:'بشیر ابر و انار',en:'Bashir clouds and pomegranates',from:'Bashir',tone:['crimson','navy','yellow','green','red'],
 dyes:[dye('#5C0F16','#9C1F28','#141E40','#F0C468','#1F4E72','#D9702E','#3E7A74','#6E1420','#FAEAC4','#1A060A'),
  dye('#101E40','#1C376A','#0C1630','#EFBE5C','#B8302A','#4E93A8','#7C9A5E','#35628E','#F9E9C6','#060B18'),
  dye('#5E3A08','#E2AE3A','#1F3A5C','#FBEEC4','#A8281F','#2A6A74','#54702E','#8C3A20','#FDF6DC','#2A1806'),
  dye('#123E2E','#2E6E4C','#0D2A24','#F3D07A','#B4322A','#E0893A','#86AC72','#1F5A6A','#FAEECB','#071812'),
  dye('#5A1A12','#B5523C','#1B2A4A','#C24E38','#22365E','#DDAA45','#4A2A1C','#2B5F68','#EFDFB6','#170C0A')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o;if(v==4){yield*lozenges(g,w,h,p,o);return}abrash(g,0,0,w,h,p.g,5+v,.045);
  // the cloud: a ribbon that dips in the middle and rolls up at both ends
  const cloud=(s,W=6.4)=>{const S=q=>q.map(([x,y])=>[x*s,y*s]),m=[[0,9],[14,4],[24,-9],[38,-13],[52,-4],[54,11],[42,17],[35,8],[41,2]],L=[body(S([...m.slice(1).reverse().map(([x,y])=>[-x,y]),...m]),W*s,'c')];for(const e of[-1,1])L.push(body(S([[e*24,-8],[e*26,-18],[e*20,-25]]),4.4*s,'h'),body(S([[e*50,-6],[e*60,-11],[e*69,-8]]),4.4*s,'h'),body(S([[e*14,4],[e*13,13],[e*19,20]]),4*s,'h'));L.push(body(S([[0,8],[0,-2],[0,-13]]),4.6*s,'h'));return L};
  const mk=(s,A,B,C,W)=>cell(150*s,64*s,g=>arab(g,cloud(s,W),p.k,A,B,C,p.i));
  if(v==0){const a=88,b=50,t=[mk(1.08,p.a,p.b,p.a),mk(1.08,p.i,p.t2,p.c)];yield;const L=cloud(1.08),f=strew(a,2*b,k=>{all(k);for(const[x,y]of[[0,0],[a,b],[0,2*b]]){k.save();k.translate(x,y);cutb(k,L,5);k.restore()}},[...octs(p,[[8,8,34,[0,1,2]],[5.4,8,16,[0,2,1]]]),twigs(p,12,12,[p.s,p.c,p.b]),...small(p,p.k,[['bud',1,9,[0,1,3],1.2]]),specks(p,[p.a,p.s],14)],{seed:6,sym:1});yield;
   const bg=cell(2*a,2*b,g=>{for(const s of[1,-1]){g.save();g.translate(0,-b);g.scale(s,1);f.forEach(z=>z(g));g.restore()}});yield;for(const[,,x,y]of grid(cx,cy,w,h,2*a,2*b))bg.lay(g,x,y+b);yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))t[abs(j)%2].lay(g,x,y);yield;return}
  if(v==1){ // branches climbing in zigzag, fruit on both sides
   // a whole carpet is cut only where the branches are bare
   const F=room(o,w,h),a=F?(F[0]-53)/7:62,b=F?F[1]/3.5:88,t=cell(2*a,2*b,g=>{for(const[f,l]of[[p.k,5.4],[p.s,3.2],[T(p.s,.12),1]]){g.strokeStyle=f;g.lineWidth=l;g.lineJoin='miter';g.beginPath();g.moveTo(-20,b+2);g.lineTo(-20,b*.72);g.lineTo(20,b*.28);g.lineTo(20,-b*.28);g.lineTo(-20,-b*.72);g.lineTo(-20,-b-2);for(const[x,y,X,Y,U,V]of[[20,b*.2,38,0,38,-b*.12],[-20,-b*.8,-38,-b*.98,-38,-b*1.12],[-20,b*1.2,-38,b,-38,b*.88],[-4,b*.54,-30,b*.36,-30,b*.24],[4,-b*.46,30,-b*.64,30,-b*.76]]){g.moveTo(x,y);g.lineTo(X,Y);g.lineTo(U,V)}g.stroke()}
     for(const[x,y,r]of[[-20,b*.84,.4],[20,b*.12,-.5],[20,-b*.1,PI+.5],[-20,-b*.86,PI-.4],[8,b*.42,.5],[-8,-b*.58,PI+.5],[-34,b*.4,PI-.3],[34,-b*.6,.3]])saw(g,x,y,20,r,.2,p,p.t2,p.s,.2);
     for(const[x,y,r,k]of[[38,-b*.24,14,0],[-38,-b*1.22,14,0],[-38,b*.78,14,0],[-30,b*.12,11,1],[30,-b*.88,11,1],[30,b*1.12,11,1]])anar(g,x,y,r,-PI/2,p,...(k?[p.a,p.b,p.c]:[p.b,p.a,p.a]))});yield;
   const s=cell(40,60,g=>{for(const e of[-1,1]){saw(g,0,e*7,13,e*PI/2,0,p,p.t2,p.s,.24);poly(g,mv(Dm(2.4),0,e*25),p.a,p.k,.8)}oct(g,0,0,8.4,p,2)}),x0=F?cx+a:cx,y0=F?cy+b*.1:cy;for(const[,,x,y]of grid(x0,y0,w,h,2*a,2*b))if(!F||abs(x-cx)<F[0])t.lay(g,x,y);yield;for(const[,,x,y]of grid(x0,y0,w,h,2*a,2*b))if(!F||abs(x+a-cx)<F[0]-20){s.lay(g,x+a,y+b*.5);s.lay(g,x+a,y-b*.5)}yield;return}
  if(v==2){ // clouds stacked like coils, a column of pomegranates between
   const F=room(o,w,h),a=F?(F[0]-80)/4:104,b=46,t=[mk(1.12,p.b,p.a,p.b,7),mk(1.12,p.d,p.c,p.i,7)];yield;const n1=cell(60,92,g=>{for(const[f,l]of[[p.k,4.4],[p.s,2.4]]){g.fillStyle=f;g.fillRect(-l/2,-47,l,94)}for(const y of[24,-22])for(const s of[-1,1])saw(g,0,y,20,s>0?-.6:PI+.6,0,p,p.s,p.t2,.22);anar(g,0,-20,12,-PI/2,p,p.b,p.a,p.d);anar(g,0,26,12,-PI/2,p,p.d,p.a,p.b)});yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(i%2==0)t[abs(j)%2].lay(g,x,y);for(const[i,,x,y]of grid(cx,cy,w,h,a,92))if(i%2&&(!F||abs(i)<5))n1.lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(i%2==0)oct(g,x,y+b/2+2,5.6,p,abs(j)%2?1:2);yield;return}
  // v3: four clouds closed round a pomegranate cross
  const a=100,b=100,L=cloud(.92,6.6),t=cell(2*a,2*b,g=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);g.translate(0,-64);arab(g,L,p.k,i%2?p.i:p.a,i%2?p.t2:p.b,i%2?p.c:p.a,p.i);g.restore()}for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);stem(g,[[4,0],[20,0]],p.s,p.k,2);anar(g,24,0,10.5,0,p,p.b,p.a,p.c);g.rotate(PI/4);saw(g,8,0,34,0,0,p,p.s,p.t2,.18);oct(g,48,0,5.4,p,0);g.restore()}oct(g,0,0,11,p,0)});yield;
  const m=cell(120,120,g=>{for(let i=0;i<8;i++){g.save();g.rotate(i*PI/4);saw(g,10,0,i%2?22:30,0,0,p,i%2?p.t2:p.s,p.c,.2);g.restore()}oct(g,0,0,15,p,2)});yield;
  const f=strew(a,b,k=>{all(k);for(const[x,y]of[[0,0],[2,2],[-2,2],[2,-2]]){t.lay(k,x,y);m.lay(k,a+x,b+y)}},[...octs(p,[[5.4,10,24,[0,1,2]]]),{...twigs(p,11,16,[p.s,p.t2]),sp:15},...small(p,p.k,[['bud',1,9,[0,1,3],2,13]]),specks(p,[p.s,p.a],24)],{seed:4}),bg=cell(2*a,2*b,g=>quarterly(g,f));yield;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(i%2==0&&j%2==0)bg.lay(g,x,y);
  for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(i%2==0&&j%2==0)t.lay(g,x,y);for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(i%2&&j%2)m.lay(g,x,y);yield}};

/* ---------- 8 Salor and Saryk: the turreted gul ---------- */
/* an eight-sided gul whose every side carries little towers; all parts share one outline */
const towers=(a,b,z)=>{const O=Oc(a,b,.5),L=[];O.forEach((A,i)=>{const B=O[(i+1)%8],dx=B[0]-A[0],dy=B[1]-A[1],n=max(1,round(hypot(dx,dy)/(z*2.5)));for(let j=0;j<n;j++){const t=(j+.5)/n;L.push([A[0]+dx*t,A[1]+dy*t,atan2(dy,dx)])}});return L};
const TW=[[-.56,.3],[-.56,-.42],[-.8,-.42],[0,-1.3],[.8,-.42],[.56,-.42],[.56,.3]];
const turret=(g,a,b,z,k,i,f,line)=>{const O=Oc(a,b,.5),L=towers(a,b,z),W=[]; // the wall with all its towers is one closed line
 O.forEach(([x0,y0],e)=>{const[x1,y1]=O[(e+1)%8],A=atan2(y1-y0,x1-x0);W.push([x0,y0]);for(const[x,y,B]of L)if(B==A)for(const[p,q]of TW)W.push([x+(p*cos(A)-min(q,0)*sin(A))*z,y+(p*sin(A)+min(q,0)*cos(A))*z])});
 g.lineJoin='miter';g.miterLimit=2;for(const[w,c]of[[z*.62+1.6,k],[z*.62,i],[z*.24,k]]){Pt(g,W);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 g.fillStyle=f;Pt(g,O);g.fill();for(const[x,y,A]of L){g.save();g.translate(x,y);g.rotate(A);Pt(g,sc(TW,z));g.fill();poly(g,mv(Dm(z*.17,z*.25),0,-z*.68),line);g.restore()}};
designs['salor-gul']={fa:'سالور کنگره‌دار',en:'Salor turreted gul',from:'Turkmen Sahra',tone:['brown','purple','copper','ivory'],
 dyes:[dye('#4A1712','#6E241C','#1A1526','#EFD3A2','#B8432A','#23406A','#C9803E','#8E3A2A','#F8E7C8','#160807'),
  dye('#3E1538','#6C2A5E','#1E1230','#F0CBA0','#C23A5C','#3C4E8E','#D98A4E','#934A84','#F9E6CE','#180A18'),
  dye('#5E230A','#C4622C','#4A1610','#FAE0AE','#8E1E1A','#1F4454','#F0A850','#8A3A18','#FDF0CF','#200D06'),
  dye('#571818','#E9DCC0','#1D2744','#9E2824','#2A4470','#C9762E','#B8553A','#C8B48A','#FCF6E6','#231012')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,5+v,.035);
  const L=v==3,i0=L?p.i:p.a,P0=(A,B,S)=>({A,B,C:p.c,S:S||A,T:p.t2,I:p.i});
  // the great gul: a turreted wall, a garden of trefoils, a small turreted heart
  const gol=(g,a,b,z,q,n)=>{const F=[p.b,p.d,p.c][n],m=okl(F)[0]>.45,H=n==0?p.d:p.b,mot=m?p.i:L?p.i:p.a;turret(g,a,b,z,p.k,L?p.d:p.a,L?p.b:p.g,p.i);
    const O=Oc(a*.86,b*.86,.5);poly(g,O,p.k);poly(g,sc(O,.965),F);
    if(v==1){g.save();Pt(g,sc(O,.965));g.clip();g.fillStyle=n?p.b:p.c;g.fillRect(-a,-b,a,b);g.fillRect(0,0,a,b);g.fillStyle=p.k;g.fillRect(-a,-.8,2*a,1.6);g.fillRect(-.8,-b,1.6,2*b);g.restore()}
    const u=b*.042,st=(x,y,A)=>place(g,x,y,g=>knit(g,BM.trefoil,u,P0(mot,H,p.c),p.k),1,A);for(const s of[-1,1]){st(0,s*b*.62,s>0?PI:0);st(s*a*.66,0,s*PI/2);for(const e of[-1,1])st(s*a*.46,e*b*.52,e<0?s*.7:PI-s*.7)}
    if(v==1){for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);const r=i%2?b:a;poly(g,[[z*.4,-z*.4],[r*.36,-z*.4],[r*.36,-z*.95],[r*.46,0],[r*.36,z*.95],[r*.36,z*.4],[z*.4,z*.4]],p.a,p.k,1);g.restore()}poly(g,Oc(a*.2,b*.24),p.k);poly(g,Oc(a*.18,b*.22),H);knit(g,BM.kochak,u*.75,P0(p.a,p.c),p.k)}
    else{turret(g,a*.3,b*.32,z*.7,p.k,mot,H,p.i);poly(g,Oc(a*.22,b*.23,.5),p.k);poly(g,Oc(a*.2,b*.21,.5),n==0?p.c:p.i);poly(g,Dm(a*.12,b*.14),p.b,p.k,.8);poly(g,Dm(a*.05,b*.06),p.i)}};
  // the small gul between the rows
  const minor=(g,r)=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);for(const[f,l]of[[p.k,4.2],[i0==p.i?p.b:p.a,2.4]]){g.strokeStyle=f;g.lineWidth=l;g.lineJoin='miter';g.beginPath();g.moveTo(r*.3,0);g.lineTo(r,0);g.moveTo(r*.72,-r*.4);g.lineTo(r*.72,r*.4);g.lineTo(r*.94,r*.4);g.moveTo(r*.72,-r*.4);g.lineTo(r*.94,-r*.4);g.stroke()}g.restore()}for(const s of[-1,1])for(const e of[-1,1]){poly(g,mv(Dm(r*.15),s*r*.52,e*r*.52),p.b==p.g?p.a:p.b,p.k,.8);poly(g,mv(Dm(r*.06),s*r*.52,e*r*.52),p.i)}
    poly(g,Oc(r*.5),L?p.b:p.a,p.k,1.2);poly(g,Oc(r*.41),p.k);poly(g,Oc(r*.37),p.d);poly(g,Star(r*.31),p.c,p.k,.6);poly(g,Dm(r*.15),p.i)};
  const Fd=v<2&&room(o,w,h),[nx,ny]=[[1.5,1.5],[2.5,2]][v]||[],[a,b,z,dx,dy]=Fd?v?[60,48,8.6,(Fd[0]-76)/nx,(Fd[1]-64)/ny]:[90,58,10.4,(Fd[0]-108)/nx,(Fd[1]-76)/ny]:[[82,53,9.6,238,152],[60,48,8.6,176,136],[60,42,8,186,120],[112,76,12,322,206]][v],R=min(dy*.21,34);
  const big=[0,1].map(n=>cell(2*a+4*z,2*b+4*z,g=>gol(g,a,b,z,p,n)));yield;const mi=cell(R*2.6,R*2.6,g=>minor(g,R));yield;
  const G=v==2?[]:0,l=[];for(const[i,j,x,y]of grid(Fd&&nx%1?cx+dx/2:cx,Fd&&ny%1?cy+dy/2:cy,w,h,dx/2,dy/2))if(Fd&&(abs(x-cx)+R>Fd[0]||abs(y-cy)+R>Fd[1]))continue;else if(i%2==0&&j%2==0)l.push([x,y,0,v==0?0:v==3?abs(j/2+i/2)%2:abs(j/2)%2]);else if(i%2&&j%2)l.push([x,y,1,0]);
  const E=v==2?[330,196,17]:null,out=x=>!E||hypot((x[0]-cx)/(E[0]+(x[2]?46:100)),(x[1]-cy)/(E[1]+(x[2]?46:86)))>1;
  // sprigs keep the ground alive without filling it
  yield*quarters(g,cx,cy,w,h,strew(X,Y,k=>{all(k);for(const e of l){const q=e[2]?Oc(R*1.1):Oc(a+z*1.3,b+z*1.3,.5);if(out(e))cutq(k,mv(q,e[0]-cx,e[1]-cy),3)}if(E)cutq(k,Oc(E[0]+36,E[1]+36,.5),4)},[...small(p,p.k,[['trefoil',1.15,22,L?[0,1,2]:[4,1,0],3,30],['bud',1,14,L?[0,1,2]:[0,1,4],3,15]]),specks(p,L?[p.b,p.a]:[p.s,p.t2],26)],{seed:4+v}));yield;
  for(const e of l)if(out(e))(e[2]?mi:big[e[3]]).lay(g,e[0],e[1]);yield;
  if(E){g.save();g.translate(cx,cy);turret(g,E[0],E[1],E[2],p.k,p.a,p.d,p.i);const O=Oc(E[0]*.9,E[1]*.9,.5);poly(g,O,p.k);poly(g,sc(O,.985),p.a);poly(g,sc(O,.965),p.k);wash(g,sc(O,.955),-cx,-cy,w,h,p.b,4);g.restore();yield;const q={...p,b:p.g,g:p.b};
   const In=Oc(178,120,.5);yield*quarters(g,cx,cy,w,h,strew(X,Y,only(sc(In,1.18),O,12,8),[...small(q,p.k,[['trefoil',2.5,8,[0,2,4],3.4,38],['kochak',1.3,8,[0,2,4],2.6],['bud',1.1,8,[0,2,4],2]]),specks(q,[p.a,p.s],16)],{seed:3}));g.save();g.translate(cx,cy);turret(g,178,120,12,p.k,p.a,p.g,p.i);poly(g,sc(In,.84),p.k);poly(g,sc(In,.81),p.d);g.restore();const r={...p,g:p.d};yield*quarters(g,cx,cy,w,h,strew(150,100,only(0,sc(In,.81),4),[...octs(r,[[12,10,40,[0,1,2]]]),...small(r,p.k,[['trefoil',1.8,8,[0,2,4],3,30],['bud',1.2,8,[0,2,4],2]])],{seed:6}))}
  if(L&&room(o,w,h))p.a='#D8A256'; // the vine of the border, or it is lost on the blue
  yield}};

/* ---------- 9 Meshkin: great medallions down a runner, animals between ---------- */
designs['meshkin-runner']={fa:'مشکین‌شهر کناره',en:'Meshkin runner',from:'Meshkinshahr',tone:['blue','brown','red','green'],
 dyes:[dye('#17395A','#4F8DB8','#1B2C4E','#F6E3B4','#B8321F','#E2A03A','#2E6A50','#20507C','#FBF1D8','#0C1626'),
  dye('#4E2E14','#C89A62','#2C1C14','#F8E8C2','#A32E20','#23507A','#4E6A3C','#8E5A2E','#FCF3DC','#1E110A'),
  dye('#5F120E','#BE3420','#1B2340','#F6DDA2','#24487A','#E59A32','#2F7060','#8A1C18','#FBEDCB','#1A0807'),
  dye('#1C3E1E','#4F8A42','#1C3320','#F7E7B0','#BF3A22','#E8A83A','#1F4E7A','#2C6434','#FCF3D4','#0D1C0E')],
 draw:function*(G,W,HH,p,o){yield*turnd(G,W,HH,o,function*(w,h,o){const{cx,cy,v}=o,g=G,[X,Y]=EX(o,w,h);abrash(g,0,0,w,h,p.g,5+v,.055);
  const B=[[1.4,0,p.k],[9,['dia','teeth','ess','dia'][v],[p.d,p.b,p.d,p.b][v],v],[1.6,0,p.i],[1.2,0,p.k]],bh=H0(B),H=min(116,h/2-bh-4),s=H/116;
  // four outlines, one to each carpet: armed hexagon, stepped cross, toothed lozenge, eight-sided shield with horns
  const shape=[quad([[30,-116],[30,-100],[74,-100],[126,-48],[126,-22],[146,-22],[146,0]]),quad([[34,-116],[34,-92],[66,-92],[66,-64],[98,-64],[98,-36],[130,-36],[130,0]]),stair(Dm(152,116),13),quad([[56,-116],[56,-104],[100,-76],[100,-52],[134,-52],[112,-26],[112,0]])][v].map(([x,y])=>[x*s,y*s]),step=[318,284,316,296][v]*s;
  const C=v==0?[[p.b,p.a,p.d],[p.d,p.c,p.b]]:v==1?[[p.b,p.a,p.d],[p.c,p.a,p.b]]:v==2?[[p.d,p.a,p.b],[p.a,p.d,p.b]]:[[p.b,p.a,p.d],[p.a,p.b,p.d]];
  const an=(r,u,A,Bb,D)=>knot(BM[r],u,{A,B:Bb,C:p.c,I:p.i,S:p.b,T:p.t2},D),lite=c=>okl(c)[0]>.6;
  const med=([A,E,F])=>cell(320*s,250*s,g=>{const O=shape,I=sc(O,.64),J=sc(O,.36),q={...p,g:E,a:lite(E)?p.b:p.a,b:lite(E)?p.d:p.a};if(v!=1)hooks(g,O,(v==2?13:15)*s,7*s,lite(p.g)?p.d:p.a,p.k,2);
    poly(g,O,A,p.k,1.6);rim(g,O,[[2.6,p.i],[1.2,p.k],[2.4,A],[1.2,p.k],[2.4,A==p.c?p.b:p.c],[1.2,p.k]],1.6,p.k);
    // the broad band carries single large blossoms
    const n=v==2?0:8;for(let i=0;i<n;i++){const t=(i+.5)*TAU/n,k=O.reduce((m,[x,y])=>{const d=abs(atan2(sin(atan2(y,x)-t),cos(atan2(y,x)-t)));return d<m[0]?[d,x,y]:m},[9,0,0]);oct(g,k[1]*.815,k[2]*.815,5*s,{...p,b:A==p.b?p.d:p.b,a:lite(A)?p.b:p.a},i%2?0:3)}
    hooks(g,I,10*s,6.6*s,lite(A)?p.b:p.a,p.k,1.6);poly(g,I,E,p.k,1.3);wash(g,I,-200,-150,400,300,E,4,.04);rim(g,I,[[1.6,lite(E)?p.b:p.i],[1,p.k],[1.4,p.c],[1,p.k]],1.3,p.k);
    const b=an(v==1?'camel':'goat',[1.5,1.5,1.2,1.15][v]*s,lite(E)?p.b:p.a,p.c,p.k);for(const z of[-1,1])b.lay(g,z*[73,65,75,56][v]*s,0,v==1?-z:z);
    quarterly(g,strew(170*s,120*s,b=>{only(J,I,6*s,6*s)(b);b.fillRect(38*s,0,54*s,14*s)},[...octs(q,[[5*s,8,15*s,[0,1]]]),...small(q,p.k,[['bud',.9*s,7,[0,1],1.4]]),specks(q,[q.a,p.k],14)],{seed:3}));
    poly(g,J,F,p.k,1.2);rim(g,J,[[1.6,p.i],[.9,p.k],[2,p.c],[.9,p.k]],1,p.k);oct(g,0,0,15*s,{...p,d:F},F==p.b?3:0);for(const z of[-1,1]){poly(g,mv(Dm(3*s),z*30*s,0),p.i,p.k,.7);poly(g,mv(Dm(3*s),0,z*25*s),p.i,p.k,.7)}});
  const m=[];for(const c of C){m.push(med(c));yield}
  const Q=room(o,w,h),sx=max(...shape.map(e=>e[0])),n=Q?floor((Q[0]-sx)/step):ceil(X/step)+1,F=[];for(let i=0;i<=n;i++)F.push(mv(shape,i*step,0));
  // animals in the open corners: a few, large and each complete
  const names=[['goat','peacock'],['camel','bird'],['dog','goat'],['peacock','dog']][v],K0=lite(p.g)?[[p.b,p.a],[p.d,p.a],[p.i,p.b]]:[[p.a,p.b],[p.c,p.d],[p.i,p.b]],A=names.flatMap(r=>K0.map(([a,b])=>an(r,2.15*s,a,b,p.k)));
  let up=1;const herd=strew(X,Y-bh+12,b=>{all(b);if(Q){b.fillRect(0,Q[1],3000,99);b.fillRect(Q[0],0,99,3000)}else b.fillRect(0,Y-bh-1,3000,20);F.forEach(q=>cutq(b,q,11))},[{r:16*s,n:9,gap:1,sp:36*s,off:1,fn:(g,x,y,z)=>A[z%6].lay(g,x,y,1,up)},...octs(p,[[7*s,11,17,[0,2,1]]]),...small(p,p.k,[['kochak',1*s,10,lite(p.g)?[1,3]:[0,3],1.6,19],['bud',1*s,9,[0,1,3],1.6],['cross',1.2*s,9,[1,2,3],1.6]]),specks(p,[p.b,p.a,p.d],18)],{seed:[7,3,12,5][v]});yield;for(const sx of[1,-1])for(const sy of[1,-1]){up=sy;g.save();g.translate(cx,cy);g.scale(sx,sy);yield*lots(g,herd);g.restore();yield}
  for(let i=-n;i<=n;i++)m[abs(i)%2].lay(g,cx+i*step,cy);yield;
  yield*stripes(g,w,0,B,p,cx);yield*stripes(g,w,h,B,p,cx,1);yield})}};

/* ---------- 10 Bakhtiari khesht: a garden in tiles ---------- */
const KH={
 sarv:(g,p)=>{const O=[];for(let i=0;i<=16;i++){const t=i/16;O.push([12.5*sin(PI*t**1.5)**.8*(1+(i%2?.07:-.05)),-38+58*t])}const q=[...O,...O.slice(1,-1).reverse().map(([x,y])=>[-x,y])];g.fillStyle=p.k;g.fillRect(-2.6,17,5.2,14);g.fillStyle=p.c;g.fillRect(-1.6,17,3.2,14);poly(g,q,p.s,p.k,1.1);poly(g,mv(sc(q,.74),0,-2.4),T(p.s,-.07));g.lineWidth=1.1;g.strokeStyle=T(p.s,.13);g.beginPath();for(let y=-26;y<16;y+=5.4){const e=9*sin(PI*((y+38)/58)**1.5);g.moveTo(-e,y-3);g.lineTo(0,y+1.5);g.lineTo(e,y-3)}g.stroke();
  for(const s of[-1,1]){stem(g,[[0,32],[s*14,24],[s*25,8],[s*25,-6]],p.s,p.k,1);for(const[x,y,a]of[[14,24,-.2],[22,14,-1.9],[25,2,-.7]])leaf(g,s*x,y,9,s>0?a:PI-a,.5,p,p.t2);oct(g,s*25,-10,6,p,0);oct(g,s*17,-25,4,p,2);oct(g,s*31,26,3.4,p,1)}saw(g,0,34,20,-.12,0,p,p.t2,p.s,.18);saw(g,0,34,20,PI+.12,0,p,p.t2,p.s,.18)},
 bid:(g,p)=>{for(const[f,l]of[[p.k,5],[p.c,3]]){g.strokeStyle=f;g.lineWidth=l;g.beginPath();g.moveTo(0,36);g.lineTo(0,-20);g.stroke()}for(const s of[-1,1])for(const[y,r,d]of[[-24,30,34],[-18,20,36],[-10,11,34]]){stem(g,[[0,y+4],[s*r*.45,y-8],[s*r*.9,y-2],[s*r,y+d*.5],[s*r,y+d]],p.s,p.k,1);for(let e=0;e<5;e++)for(const z of[-1,1])leaf(g,s*r,y+3+e*d*.2,6.4,PI/2+z*.75,z*.4,p,e%2?p.t2:p.s)}oct(g,0,-32,5.6,p,0);for(const s of[-1,1]){saw(g,0,36,24,s>0?-.12:PI+.12,0,p,p.t2,p.s,.18);oct(g,s*32,28,4,p,1)}},
 gol:(g,p)=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2+PI/4);saw(g,8,0,32,0,0,p,p.s,p.t2,.2);oct(g,40,0,4,p,1);g.rotate(PI/4);stem(g,[[8,0],[24,0]],p.s,p.k,1);palmette(g,28,0,9,0,p,1);g.restore()}roz(g,0,0,13,p.b,p.k,p.i)},
 goldan:(g,p)=>{for(const s of[-1,1]){stem(g,[[0,14],[s*7,0],[s*20,-6],[s*27,2]],p.s,p.k,1);stem(g,[[0,12],[s*6,-14],[s*16,-24]],p.s,p.k,1);leaf(g,s*6,2,12,s>0?-.2:PI+.2,.5,p,p.t2);leaf(g,s*4,-10,10,s>0?-1.1:PI+1.1,.5,p,p.t2);leaf(g,s*18,-5,9,s>0?-1:PI+1,.5,p,p.s);roz(g,s*28,3,6,p.a,p.k,p.i);roz(g,s*17,-26,6.4,p.c,p.k,p.i);oct(g,s*31,-14,3.4,p,1);saw(g,s*4,36,20,s>0?-.35:PI+.35,0,p,p.s,p.t2,.18)}stem(g,[[0,14],[0,-30]],p.s,p.k,1);roz(g,0,-11,9,p.b,p.k,p.i);palmette(g,0,-33,7,-PI/2,p,0);poly(g,[[-6,12],[-8,8],[8,8],[6,12],[11,20],[9,29],[4,33],[7,38],[-7,38],[-4,33],[-9,29],[-11,20]],p.c,p.k,1.1);poly(g,[[-9.6,18],[9.6,18],[9.4,23],[-9.4,23]],p.i,p.k,.5);for(const x of[-5,0,5])poly(g,mv(Dm(1.6),x,20.5),p.b)},
 mow:(g,p)=>{stem(g,[[0,38],[-7,24],[7,8],[-7,-10],[3,-28],[0,-36]],p.c,p.k,2);for(const[x,y,s]of[[-5,22,-1],[6,8,1],[-6,-10,-1],[3,-26,1]]){stem(g,[[x,y],[x+s*12,y-7],[x+s*20,y]],p.s,p.k,.9);for(let r=0;r<4;r++)for(let i=0;i<4-r;i++){const X=x+s*20+(i-(3-r)/2)*4.5,Y=y+4+r*4.2;dot(g,X,Y,2.9,p.k);dot(g,X,Y,2.1,p.b);dot(g,X-.6,Y-.6,.7,p.a)}saw(g,x,y,17,s>0?-1.05:PI+1.05,0,p,p.s,p.t2,.3);saw(g,x,y,15,s>0?PI-.25:.25,0,p,p.t2,p.s,.3)}},
 derakht:(g,p)=>{for(const[f,l]of[[p.k,4.4],[p.c,2.4]]){g.strokeStyle=f;g.lineWidth=l;g.lineJoin='miter';g.beginPath();g.moveTo(0,37);g.lineTo(0,-30);for(const[y,r]of[[22,25],[8,31],[-6,25],[-19,15]])for(const s of[-1,1]){g.moveTo(0,y);g.lineTo(s*r*.7,y-r*.36);g.lineTo(s*r*.94,y-r*.36)}g.stroke()}for(const[y,r]of[[22,25],[8,31],[-6,25],[-19,15]])for(const s of[-1,1]){oct(g,s*r,y-r*.36,4.8,p,r%2);leaf(g,s*r*.4,y-r*.2,8,s>0?-1.4:PI+1.4,.4,p,p.s);leaf(g,s*r*.62,y-r*.32,8,s>0?.7:PI-.7,.4,p,p.t2)}palmette(g,0,-34,7,-PI/2,p,0);for(const s of[-1,1])saw(g,0,37,20,s>0?-.2:PI+.2,0,p,p.t2,p.s,.2)},
};
designs['bakhtiari-khesht']={fa:'خشتی بختیاری',en:'Bakhtiari khesht',from:'Chahar Mahal',tone:['red','blue','green','gold'],
 dyes:[dye('#5E1412','#A6281F','#18254A','#F3D9A2','#C23A2A','#E0963A','#5E7E46','#3E5E44','#FAECCB','#1A0A08'),
  dye('#12305A','#24589A','#0F1F42','#F6E2B2','#C2392C','#E5A848','#8FB07A','#5A9098','#FBF1D6','#081224'),
  dye('#14402C','#3A7A4C','#0F2C28','#F7E5AE','#BC3428','#E6A63C','#A8C27C','#4E8E6C','#FCF3D3','#081A12'),
  dye('#5C3A0A','#D3A03A','#4A2412','#FCF0C8','#A83222','#B8662A','#5E7030','#7E8C3A','#FEF7E0','#2A1808')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o;g.fillStyle=p.k;g.fillRect(0,0,w,h);const Z=[54,66,60,56][v];
  // most beds keep to the ruling dye, a few answer it
  const G=[[p.g,p.d,T(p.g,-.09),p.a,p.g,T('#23486E',0),T('#2E5A46',0),p.g],[p.g,p.d,T(p.g,.13,.8),p.g,p.a,T(p.g,-.08),T('#1F7480',0),p.g],[p.g,p.d,T(p.g,.16,.85),p.g,T('#8E1F1C',0),T(p.g,-.09),p.a,p.g],[p.g,p.d,p.a,p.g,T('#8E2A1C',0),T(p.g,-.12),T('#24505A',0),p.g]][v],
   KN=[['sarv','gol','bid','goldan','mow','derakht','sarv','goldan'],['goldan','sarv','gol','bid','mow','sarv','goldan','derakht'],['bid','goldan','sarv','mow','gol','derakht','goldan','sarv'],['gol','derakht','goldan','sarv','gol','mow','sarv','bid']][v];
  const pal=f=>{const l=okl(f)[0]>.58,hue=okl(f)[2];return l?{...p,g:f,s:'#3F6238',t2:'#6C8544',a:p.b==f?p.d:'#A32A22',b:'#23486E',c:'#B8662A',d:p.i,i:p.i}:{...p,g:f,s:'#8DAE6C',t2:v==2?'#C6D08A':'#5C8F72',a:p.a,b:hue>.2&&hue<.9&&okl(f)[1]>.1?p.i:'#D8503C',c:p.c,d:p.k}};
  // the bed: v0 square under a cusped arch, v1 lozenge, v2 square cut to an eight-sided star, v3 cartouche hexagon
  const Q=[Sq(Z),Dm(Z*1.18,Z*1.3),quad([[Z*.62,-Z],[Z,-Z*.62]]),quad([[Z*.52,-Z*1.02],[Z*1.08,0]])][v];
  const beds=[];for(let n=0;n<8;n++){const f=G[n],q=pal(f);beds.push(cell(Z*2.8,Z*2.8,g=>{poly(g,Q,p.k);const F=inset(Q,1.2);poly(g,F,T(p.d,v==3?.1:.03));rim(g,F,[[1.5,p.a],[.9,p.k],[4.4,v==0?p.b:v==1?p.a:v==2?p.b:p.b],[.9,p.k],[1.5,p.a],[.9,p.k]],.1);beads(g,inset(Q,5.4),6,.95,v==1?p.b:p.i);const I=inset(Q,11);wash(g,I,-Z*1.4,-Z*1.4,Z*2.8,Z*2.8,f,n+2,.035);
     g.save();Pt(g,I);g.clip();
     if(v==0||v==2){const H=Z-11,c=n%2?p.a:p.c,s2=v==2?.86:1;for(const s of[-1,1])for(const e of v==2?[]:[-1]){const A=[[s*H,e*H],[s*H,e*H*.42],[s*H*.86,e*H*.5],[s*H*.8,e*H*.66],[s*H*.6,e*H*.7],[s*H*.52,e*H*.84],[s*H*.26,e*H*.88],[0,e*H]];poly(g,A,okl(f)[0]>.58?p.d:f==p.d?p.b:p.d,p.k,1.2);Pt(g,A);g.strokeStyle=c;g.lineWidth=.8;g.stroke();oct(g,s*H*.8,e*H*.82,4.4,p,3)}}
     g.restore();const S=[.88,.8,.9,.76][v];g.save();if(v==0)g.translate(0,4);if(v==1&&KN[n]!='gol')g.translate(0,3);g.scale(S,S);KH[KN[n]](g,q);g.restore();
     if(v==1)for(const s of[-1,1]){oct(g,0,s*Z*.94,4.6,q,0);oct(g,s*Z*.84,0,4.6,q,0)}}));yield}
  if(v==0){for(const[i,j,x,y]of grid(cx,cy,w,h,2*Z,2*Z)){beds[(((i+j*3)%8)+8)%8].lay(g,x,y)}yield;const k=cell(30,30,g=>{poly(g,Oc(11),p.a,p.k,1);poly(g,Oc(8.6),p.k);oct(g,0,0,8,p,1)});for(const[,,x,y]of grid(cx+Z,cy+Z,w,h,2*Z,2*Z))k.lay(g,x,y);yield;return}
  if(v==1){const a=Z*1.18,b=Z*1.3;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))beds[((((i+j)/2+j)%8)+8)%8].lay(g,x,y);yield;const k=cell(30,30,g=>{poly(g,Dm(12),p.b,p.k,1);oct(g,0,0,7,p,0)});for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)k.lay(g,x,y);yield;return}
  if(v==2){for(const[i,j,x,y]of grid(cx,cy,w,h,2*Z,2*Z))beds[(((i*3+j)%8)+8)%8].lay(g,x,y);yield;const r=Z*.38,k=cell(80,80,g=>{poly(g,Dm(r*1.0),p.k);poly(g,Dm(r*.93),p.a);poly(g,Dm(r*.85),p.k);poly(g,Dm(r*.8),p.b);for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);leaf(g,4,0,12,0,0,p,p.s);g.restore()}oct(g,0,0,7,p,0)});for(const[,,x,y]of grid(cx+Z,cy+Z,w,h,2*Z,2*Z))k.lay(g,x,y);yield;return}
  const a=Z*1.6,b=Z*1.02;for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2))beds[((((i+j)/2+i*2)%8)+8)%8].lay(g,x,y);yield}};
}
}
export default designs;
