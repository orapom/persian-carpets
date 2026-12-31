/* designs of the school: nomads
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, atan2, bands, ceil, cnv, contour, cos, dia, dot, floor, frame, heart, hypot, max,
  min, petal, rng, round, sin, tone,
} from '../loom.js';

const designs = {};
{
{ /* bags, bands, shaggy rugs, felts and flat weaves: every flat or knotted piece is written knot by knot on a small sheet and enlarged */
/* ---------- the sheet of knots ----------
   one dot of the sheet is one knot, u units wide. 0,0 is the middle of the knot on both axes, so mirrored motifs match to the knot.
   fn gets X,Y = half the carpet, measured from the centre: the carpet is always whole round that centre, though only a part may be shown. */
function*loom(g,w,h,o,u,fn,up){const tn=h>w&&!up,W=tn?h:w,H=tn?w:h,cx=tn?o.cy:up&&h>w?w/2:o.cx,cy=up&&h>w?o.cy:H/2,nx=ceil(W/u)+1,ny=ceil(H/u)+1,x0=round(cx/u-.5),y0=round(cy/u-.5),c=cnv(nx,ny),b=c.getContext('2d');
 b.imageSmoothingEnabled=false;b.translate(x0+.5,y0+.5);const X=max(x0,ceil(W/u-1.01)-x0),Y=max(y0,ceil(H/u-1.01)-y0);yield*fn(b,X,Y,{L:o.L/u,l:-x0,r:nx-x0,t:-y0,b:ny-y0,tall:h>w});
 g.save();if(tn)g.transform(0,1,1,0,0,0);g.imageSmoothingEnabled=false;g.drawImage(c,0,0,nx*u,ny*u);g.restore();yield}
const B=(g,x0,y0,x1,y1,c)=>{g.fillStyle=c;g.fillRect(x0-.5,y0-.5,x1-x0+1,y1-y0+1)};
/* frame between two distances from the edge */
const band=(g,X,Y,a,b,c)=>{const x=X-a,y=Y-a,X1=X-b,Y1=Y-b;B(g,-x,-y,x,-Y1-1,c);B(g,-x,Y1+1,x,y,c);B(g,-x,-Y1,-X1-1,Y1,c);B(g,X1+1,-Y1,x,Y1,c)};
/* a figure from rows of letters. m: h mirrored to the right, q mirrored both ways (last column/row is the axis) */
const bm=(s,m)=>{let r=s.trim().split(/\s+/);const n=max(...r.map(l=>l.length));r=r.map(l=>l.padEnd(n,'.'));if(m)r=r.map(l=>l+[...l].slice(0,-1).reverse().join(''));if(m=='q')r=[...r,...r.slice(0,-1).reverse()];return r};
const sprite=(W,H,at,k)=>{const e=k?1:0,c=cnv(W+2*e,H+2*e),b=c.getContext('2d'),q=[];for(let y=0;y<H;y++)for(let x=0,l=0;x<W;x++){const f=at(x,y);if(f&&l&&l[2]==f)l[3]++;else l=f?(q.push([x+e,y+e,f,1]),q[q.length-1]):0}
 if(k){b.fillStyle=k;for(const[x,y,,n]of q){b.fillRect(x-1,y,n+2,1);b.fillRect(x,y-1,n,3)}}for(const[x,y,f,n]of q){b.fillStyle=f;b.fillRect(x,y,n,1)}
 const ox=(W>>1)+e+.5,oy=(H>>1)+e+.5;return{c,w:W,h:H,lay:(g,x,y,r=0,sx=1)=>{if(!r&&sx==1){g.drawImage(c,x-ox,y-oy);return}g.save();g.translate(x,y);if(r)g.transform(...[[1,0,0,1],[0,1,-1,0],[-1,0,0,-1],[0,-1,1,0]][r],0,0);g.scale(sx,1);g.drawImage(c,-ox,-oy);g.restore()}}};
const knit=(r,P,k)=>sprite(r[0].length,r.length,(x,y)=>r[y][x]=='.'?0:P[r[y][x]],k);
/* a figure from a rule: f(x,y) gives the dye of each knot */
const rule=(a,b,f,k)=>sprite(2*a+1,2*b+1,(x,y)=>f(x-a,y-b),k);
const pots=(p,A=p.a,b=p.b,C=p.c)=>({A,B:b,C,S:p.s,T:p.t2,I:p.i,K:p.k,D:p.d,G:p.g});
/* tiles round a frame whose middle line lies at X,Y; y of a tile points inwards */
const at=(i,n,X)=>{const t=(i-n/2)*2*X/n;return t<0?-round(-t):round(t)};
const ring=(g,X,Y,st,fn,co,even)=>{const N=l=>{let n=max(2,round(2*l/st));if(even&&n%2)n++;return n};for(let s=0;s<4;s++){const l=s%2?Y:X,d=s%2?X:Y,n=N(l);g.save();g.transform(...[[1,0,0,1],[0,1,-1,0],[-1,0,0,-1],[0,-1,1,0]][s],0,0);for(let i=co?1:0;i<n;i++)i?fn(g,at(i,n,l),-d,i,n,s):fn(g,-l,-d,0,n,s);if(co)co(g,-l,-d,s);g.restore()}};
/* solid many-cornered shape and its line, without soft edges */
const poly=(g,q,c)=>{g.fillStyle=c;let y0=1e9,y1=-1e9;for(const[,y]of q){y0=min(y0,y);y1=max(y1,y)}for(let y=ceil(y0-.001);y<=y1+.001;y++){const X=[];for(let i=0;i<q.length;i++){const a=q[i],b=q[(i+1)%q.length];const Y=y+.0007;if((a[1]>Y)!=(b[1]>Y))X.push(a[0]+(Y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2){const l=ceil(X[i]-.01),r=floor(X[i+1]+.01);if(r>=l)g.fillRect(l-.5,y-.5,r-l+1,1)}}};
const line=(g,q,w,c,open)=>{g.fillStyle=c;const e=(w-1)/2,E=w%2?e+.5:w/2;for(let i=0;i<q.length-(open?1:0);i++){const a=q[i],b=q[(i+1)%q.length],n=max(1,round(max(abs(b[0]-a[0]),abs(b[1]-a[1]))));if(abs(a[0]-b[0])<.01||abs(a[1]-b[1])<.01){const x=round(min(a[0],b[0])),y=round(min(a[1],b[1])),X=round(max(a[0],b[0])),Y=round(max(a[1],b[1]));g.fillRect(x-E,y-E,X-x+w,Y-y+w);continue}for(let k=0;k<=n;k++){const x=a[0]+(b[0]-a[0])*k/n,y=a[1]+(b[1]-a[1])*k/n;g.fillRect(Math.sign(x)*round(abs(x))-E,Math.sign(y)*round(abs(y))-E,w,w)}}};
const lines=(g,q,l,open)=>l.forEach(([w,c])=>line(g,q,w,c,open));
/* a quarter of an outline, from the right end (A,0) to the top (0,B), made whole */
const quad=q=>{const r=[...q].reverse(),o=[...q];r.forEach(([x,y])=>o.push([-x,y]));q.forEach(([x,y])=>o.push([-x,-y]));r.forEach(([x,y])=>o.push([x,-y]));return o.filter((a,i)=>{const b=o[(i+o.length-1)%o.length];return a[0]!=b[0]||a[1]!=b[1]})};
/* stairs from a to b in n steps, the tread first */
const steps=(a,b,n,rise)=>{const o=[];for(let i=0;i<n;i++){const x=round(a[0]+(b[0]-a[0])*i/n),y=round(a[1]+(b[1]-a[1])*i/n),X=round(a[0]+(b[0]-a[0])*(i+1)/n),Y=round(a[1]+(b[1]-a[1])*(i+1)/n);o.push([x,y],rise?[x,Y]:[X,y])}o.push(b);return o};
/* a zigzag round a frame, am deep, about st to a tooth. It is set out from the inner corners, so each corner is turned in one whole tooth */
const zig=(X,Y,am,st)=>{const o=[];for(let s=0;s<4;s++){const l=(s%2?Y:X)-am,d=s%2?X:Y,n=4*max(1,round(l/st));for(let i=0;i<n;i++){const x=at(i,n,l),y=-d+(i%2?0:am);o.push(s==0?[x,y]:s==1?[-y,x]:s==2?[-x,-y]:[y,-x])}}return o};
const dia=(g,x,y,a,b,c)=>{g.fillStyle=c;for(let j=-b;j<=b;j++){const e=round(a*(1-abs(j)/(b+.6)));g.fillRect(x-e-.5,y+j-.5,2*e+1,1)}};
const nest=(g,x,y,l,k=1)=>l.forEach(([a,c])=>dia(g,x,y,a,round(a*k),c));
/* strew motifs over what the mask leaves open (a quarter, mirrored): the mask is painted opaque where sowing is allowed */
const sow=(X,Y,mask,kinds,seed=5,sym=2)=>{X=ceil(X)+1;Y=ceil(Y)+1;const R=rng(seed),a=new Uint8Array(X*Y),c=cnv(X,Y),b=c.getContext('2d',{willReadFrequently:true}),L=[];b.translate(.5,.5);mask(b);const d=b.getImageData(0,0,X,Y).data;for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>90?0:1;
 const A=(x,y)=>{x=abs(x);y=abs(y);return x>=X||y>=Y?1:a[y*X+x]};
 for(const k of kinds){const n=X*Y/k.n,gp=k.gap??2,w=k.w+gp,h=k.h+gp,mine=[];for(let t=0;t<n;t++){let x=floor(R()*X),y=floor(R()*Y);const z=floor(R()*840);if(x<w){if(k.off||x>w*.7)continue;x=0}if(y<h){if(k.off||y>h*.7)continue;y=0}
   let ok=1;for(let j=-h;ok&&j<=h;j+=2)for(let i=-w;i<=w;i+=2)if(A(x+i,y+j)){ok=0;break}if(!ok)continue;if(k.sp&&mine.some(m=>hypot(m[0]-x,m[1]-y)<k.sp))continue;mine.push([x,y]);
   for(let j=max(0,y-k.h);j<=min(Y-1,y+k.h);j++)for(let i=max(0,x-k.w);i<=min(X-1,x+k.w);i++)a[j*X+i]=1;L.push(g=>k.fn(g,x,y,z))}}return L};
function*lay4(g,L){for(const x of[1,-1])for(const y of[1,-1]){g.save();g.scale(x,y);for(let i=0;i<L.length;i++){L[i](g);if(i%500==499)yield}g.restore();yield}}
const cut=(g,fn)=>{g.globalCompositeOperation='destination-out';fn();g.globalCompositeOperation='source-over'};
/* shapes as rules */
const star8=r=>(x,y)=>{x=abs(x);y=abs(y);return(x<=r*.75&&y<=r*.75)||x+y<=r*1.06};
const oct=r=>(x,y)=>{x=abs(x);y=abs(y);return max(x,y)<=r&&x+y<=r*1.42};
const loz=(a,b=a)=>(x,y)=>abs(x)/(a+.5)+abs(y)/(b+.5)<=1;
const layers=(l)=>(x,y)=>{for(const[t,c]of l)if(t(x,y))return c;return 0};
/* ---------- small figures ---------- */
const M={
 shrub:bm(`.AA....A ABBA..AB ABIA..BC .AA.S.AB ..S.S..A ..SS...S T..SS..S TT..SS.S .TT..SSS ..TTT.SS .....TTS ......SS .......S`,'h'),
 shrub2:bm(`......A .....AB ..A...B .ABA..A ABIBA.S .ABA..S ..AS..S ....S.S T...SSS TT...SS .TTT..S ...TTTS .....SS`,'h'),
 cypress:bm(`.....S .....S ....SS ....ST ...SST ...STB ..SSTT ..STBT .SSTTB .STTBT .STBTT .SSTTB ..STTT ..SSTB ...SSS .....K ....KK`,'h'),
 bird:bm(`.......AA.. ......AAIC. A.....AAACC AA.....AA.. AAA...AAA.. .AAABBBAA.. ..ABBBBAA.. ...ABBAA... ....AAA.... ....S.S.... ...SS.SS...`),
 fl8:bm(`..AA. .AABA AAABB AABCC .ABCI`,'q'),
 fl5:bm(`.AA AAB ABI`,'q'),
 tiny:bm(`.A. ABA .A.`),
 bud:bm(`..A.. .ABA. ABIBA .ABA. ..A..`),
 arrow:bm(`...A ..AA .A.A A..A ..BA .B.A B..A`,'h'),
 comb:bm(`A.A.A.A AAAAAAA ...B... ..BBB.. ...B...`),
 sq:bm(`AAAAA ABBBA ABIBA ABBBA AAAAA`),
 plume:bm(`..A .AA A.A .BA B.A .AA A.A .BA B.A .AA A.A .BA B.A .AA A.A ..A ..A`,'h'),
 boteh:bm(`......AAA... .....ABBBA.. .....A..ABA. .........ABA ........ABBA ......AABBBA ....AABBBBBA ...ABBBCBBA. ..ABBBCICBA. .ABBCICCBBA. .ABBBCICBA.. .ABBBBCBBA.. ..ABBBBBA... ...ABBBA.... ....AAA..... ....TKT.....`),
 bot7:bm(`....AA. ...A.AA .....BA ...AABA ..ABBBA .ABIBBA .ABIIBA .ABBBA. ..AAA..`),
};
/* a dove-tailed row of small teeth etc. are drawn with ring() */
const chain=(g,X,Y,mid,st,cs,k,r=3)=>{const s=cs.map(c=>rule(r,r,layers([[loz(r*.3|0),k],[loz(r),c]])));ring(g,X-mid,Y-mid,st,(g,x,y,i)=>s[i%s.length].lay(g,x,y),g=>0,1);ring(g,X-mid,Y-mid,1e9,()=>0);ring(g,X-mid,Y-mid,1e9,()=>0,(g,x,y)=>s[0].lay(g,x,y))};

/* a figure drawn freehand on its own scrap, 0,0 in the middle; k: outline dye */
const art=(a,b,fn,k)=>{const W=2*a+3,H=2*b+3,c=cnv(W,H),q=c.getContext('2d');q.imageSmoothingEnabled=false;q.translate(a+1.5,b+1.5);fn(q);let o=c;if(k){const m=cnv(W,H),n=m.getContext('2d');n.drawImage(c,0,0);n.globalCompositeOperation='source-in';n.fillStyle=k;n.fillRect(0,0,W,H);o=cnv(W,H);const r=o.getContext('2d');for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]])r.drawImage(m,x,y);r.drawImage(c,0,0)}
 const ox=a+1.5,oy=b+1.5;return{c:o,lay:(g,x,y,r=0,sx=1)=>{if(!r&&sx==1){g.drawImage(o,x-ox,y-oy);return}g.save();g.translate(x,y);if(r)g.transform(...[[1,0,0,1],[0,1,-1,0],[-1,0,0,-1],[0,-1,1,0]][r],0,0);g.scale(sx,1);g.drawImage(o,-ox,-oy);g.restore()}}};
const bow=(x0,y0,x1,y1,x2,y2,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[round(u*u*x0+2*u*t*x1+t*t*x2),round(u*u*y0+2*u*t*y1+t*t*y2)]});
/* round flower by rule: petals A with b between and inside, ring C, heart I */
const ros=(r,A,b,C,I,k,n=8,ph=0)=>rule(r,r,(x,y)=>{const d=hypot(x,y),c=cos(n*(atan2(y,x)+ph));if(d>r*(r<5?1:.88+.15*c)+.3)return 0;if(d<r*.2+.3)return I;if(d<r*.42)return C;return c<-.55&&r>4?b:r>6&&d<r*.7&&c>.35?b:A},k);
const leafy=(g,x,y,a,l,c,c2)=>{const dx=cos(a),dy=sin(a);for(let i=0;i<=l;i++){const w=round(1.5*sin(PI*min(1,(i+.6)/(l+1)))*(l>7?1.5:1)),X=round(x+dx*i),Y=round(y+dy*i);if(abs(dx)>abs(dy))B(g,X,Y-w,X,Y+w,c);else B(g,X-w,Y,X+w,Y,c);if(c2&&i>1&&i<l-1)B(g,X,Y,X,Y,c2)}};
const bigShrub=(p,[A,b,C],S,L)=>{const f=ros(4,A,A,b,C,0,8),e=knit(M.fl5,pots(p,b,A,C),0);return art(12,11,g=>{for(const s of[1,-1]){line(g,bow(0,9,s*9,7,s*8,-1),1,S,1);line(g,bow(0,4,s*4,1,s*4,-5),1,S,1);leafy(g,s*4,7,s>0?.5:PI-.5,5,L);leafy(g,s*8,3,s>0?-.3:PI+.3,3,L)}line(g,[[0,11],[0,-6]],1,S,1);for(const s of[1,-1])f.lay(g,s*8,-4);e.lay(g,0,-8);for(const s of[1,-1])B(g,s*4,-6,s*4,-5,b)},0)};
/* one face of a bag, several side by side where the sheet is long; rows of them where it is high and rows is asked */
const whole=(X,Y)=>X<Y*1.9;
const panels=function*(g,X,Y,q,pw,fn,rows){const W=whole(X,Y)&&!q.tall,ny=rows&&W?rows:1,hy=q.tall&&pw?min(Y,round(pw*.6)):floor(((2*Y+1)/ny-(ny>1?3:1))/2),hx=!pw||W||q.tall?X:floor((pw-1)/2),c=cnv(2*hx+1,2*hy+1),b=c.getContext('2d');b.imageSmoothingEnabled=false;b.translate(hx+.5,hy+.5);yield*fn(b,hx,hy);
 const n=hx<X?ceil(X/(2*hx+1)):0,m=q.tall&&hy<Y?ceil(Y/(2*hy+1)):0;B(g,-X,-Y,X,Y,'#1a1412');for(let i=-n;i<=n;i++)for(let j=-m;j<=m;j++){if(ny>1)for(const s of[-1,1])g.drawImage(c,-hx-.5+i*(2*hx+1),s*(hy+2)-hy-.5);else g.drawImage(c,-hx-.5+i*(2*hx+1),-hy-.5+j*(2*hy+1))}yield};
const clip=(g,x0,y0,x1,y1,f)=>{g.save();g.beginPath();g.rect(x0-.5,y0-.5,x1-x0+1,y1-y0+1);g.clip();f();g.restore()};
/* borders */
const teeth=(g,X,Y,a,h,st,c,s=1)=>{const t=art(ceil(st/2),h,g=>{for(let j=0;j<h;j++){const e=round((st/2-.5)*(1-j/h)/s)*s;if(e>=0)B(g,-e,j,e,j,c)}},0);ring(g,X-a,Y-a,st,(g,x,y)=>t.lay(g,x,y),(g,x,y)=>B(g,x,y,x+(st>>1)-1,y+(st>>1)-1,c))};
const wander=(g,X,Y,mid,am,st,l)=>lines(g,zig(X-mid+am/2,Y-mid+am/2,am,st).map(([x,y])=>[round(x),round(y)]),l);
const barber=(g,X,Y,a,b,c,d,k)=>{band(g,X,Y,a-1,b+1,k);band(g,X,Y,a,b,c);const s=art(6,b-a+1,g=>{for(let j=0;j<=b-a;j++)B(g,-3+j,j,-1+j,j,d)},0);ring(g,X-a,Y-a,8,(g,x,y)=>s.lay(g,x,y),g=>0)};
/* the slanting rows of wrapped weft: a faint herringbone over the whole sheet */
const twill=(g,X,Y,a=.13)=>{const c=cnv(4,6),b=c.getContext('2d');for(const[f,o]of[['#000',0],['#fff',2]]){b.fillStyle=f;for(let y=0;y<6;y++)b.fillRect(((y<3?y:5-y)+o)%4,y,1,1)}g.save();g.globalAlpha=a;g.fillStyle=g.createPattern(c,'repeat');g.fillRect(-X-.5,-Y-.5,2*X+1,2*Y+1);g.restore()};
/* boteh with its tip bent to the right, about 2r high */
const BZ=[[0,1],[.55,1],[.8,.55],[.66,.12],[.56,-.2],[.28,-.36],[.3,-.6],[.32,-.78],[.52,-.86],[.76,-.74],[.6,-1.06],[.08,-1.12],[-.14,-.78],[-.28,-.5],[-.46,-.25],[-.6,.05],[-.82,.55],[-.5,1],[0,1]];
const botehP=r=>{const o=[];for(let i=0;i<18;i+=3)for(let k=0;k<12;k++){const t=k/12,u=1-t,q=j=>u*u*u*BZ[i][j]+3*u*u*t*BZ[i+1][j]+3*u*t*t*BZ[i+2][j]+t*t*t*BZ[i+3][j];o.push([q(0)*r,q(1)*r])}return o};
const within=(P,x,y)=>{let k=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if((a[1]>y)!=(b[1]>y)&&x<a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))k^=1}return k};
/* stairs of blocks: a lozenge, u knots to a step */
const block=(g,x,y,k,u,c)=>{for(let a=0;a<=k;a+=u)B(g,x-a-(u>>1),y-(k-a)-(u>>1),x+a+(u>>1),y+(k-a)+(u>>1),c)};
const mir=(a,b)=>Math.sign(a)*round(abs(a)*b);

/* ================= 1. Ij, Estahban: the one great stepped medallion ================= */
designs['ij-estahban']={fa:'هور شریعتمدار ایج',en:'Hur-e Shariatmadar of Ij',from:'Ij, Estahban',type:'ij-estahban',like:Array(4).fill('https://goljaam.icsa.ir/article-1-405-fa.pdf'),tone:['red','brown','brick','ivory'],
 dyes:[{k:'#1B1614',f:'#7A1F20',g:'#A32A2A',t:'#B23A34',u:'#8E2324',d:'#26294A',a:'#E9DFCB',b:'#C4553F',c:'#D08A3C',s:'#4E6A52',t2:'#3E5C86',i:'#F0E7D2'},
  {k:'#17100E',f:'#40201C',g:'#4A2622',t:'#5A302A',u:'#3E1F1C',d:'#232C4A',a:'#E6DCC6',b:'#A23A30',c:'#4C74A0',s:'#5C7350',t2:'#B56E5E',i:'#EFE6D0'},
  {k:'#241519',f:'#6E2B1C',g:'#A9482F',t:'#B8583A',u:'#963E28',d:'#4A2A3A',a:'#E8D9B8',b:'#7E2A26',c:'#3F5A84',s:'#4A2A3A',t2:'#C98A4A',i:'#F2E6C8'},
  {k:'#33271F',f:'#4B3A2E',g:'#E2D8C3',t:'#D6CAB2',u:'#EAE2D0',d:'#DACDB4',a:'#4B3A2E',b:'#8A7560',c:'#6B5644',s:'#75614E',t2:'#A08B74',i:'#EFE7D6'}],
 draw:function*(g,w,h,p,o){const v=o.v,W3=v==3;yield*loom(g,w,h,o,1,function*(g,X,Y,q){
  const z=Y>180?1.25:1,n=round(10*z),m=round(30*z),e=3,bt=e+n+m+n+2,Xf=X-bt,Yf=Y-bt;
  B(g,-X,-Y,X,Y,p.k);const gd=W3?p.i:p.a;band(g,X,Y,e,e+n,gd);band(g,X,Y,e+n+1,e+n+m,p.d);band(g,X,Y,e+n+m+1,e+n+m+n,gd);
  // chains of lozenges on the two cream borders
  const ln=(mid)=>{if(v==2){const bq=`...AA. ..A.AA .....A ...AAA ..AAAA .AABBA .ABBBA .AABAA ..AAA.`,s=knit(bm(bq),pots(p,p.b,p.a),0),t=knit(bm(bq),pots(p,p.c,p.a),0);ring(g,X-mid,Y-mid,11,(g,x,y,i)=>(i%2?s:t).lay(g,x,y),g=>0);ring(g,X-mid,Y-mid,1e9,()=>0,(g,x,y)=>dia(g,x,y,3,3,p.b))}
   else{line(g,[[-X+mid,-Y+mid],[X-mid,-Y+mid],[X-mid,Y-mid],[-X+mid,Y-mid]],1,W3?p.b:p.k);chain(g,X,Y,mid,8*z,W3?[p.a,p.c]:v?[p.b,p.c]:[p.b,p.d],gd,3)}};
  ln(e+round(n/2));ln(e+n+m+round(n/2));yield;
  // main border: spread shrubs in turn with small cypresses
  const P0=W3?pots(p,p.a,p.b,p.c):pots(p,v==1?p.b:v==2?p.a:p.b,p.a,p.c),mid=e+n+round(m/2)+(z>1?0:0);
  const ss=W3?p.a:v==0?T(p.s,.12):p.s,sh=bigShrub(p,W3?[p.b,p.a,p.i]:[p.b,p.a,p.c],ss,W3?p.c:p.t2),sh2=bigShrub(p,W3?[p.c,p.b,p.i]:[p.a,p.b,p.c],ss,W3?p.c:p.t2),cy=knit(M.cypress,W3?{...P0,S:p.a,T:p.b}:{...P0,S:p.s,T:v==2?p.t2:T(p.s,.08),B:p.a,K:p.t2},0),fl=knit(M.fl8,pots(p,p.a,p.b,p.c),0),fr=knit(M.fl8,pots(p,p.b,p.a,p.c),0);
  if(v==2)ring(g,X-mid,Y-mid,26*z,(g,x,y,i)=>{fl.lay(g,x-6,y-4);fr.lay(g,x+5,y+4);B(g,x-7,y+6,x-5,y+7,p.t2);B(g,x+4,y-6,x+6,y-5,p.t2)},(g,x,y)=>fl.lay(g,x,y));
  else ring(g,X-mid,Y-mid,24,(g,x,y,i)=>{if(i%2)(i%4==1?sh:sh2).lay(g,x,y,2);else{cy.lay(g,x,y,2);for(const s of[-6,6])dia(g,x+s,y-6,1,1,p.a)}},(g,x,y)=>{fr.lay(g,x,y);for(const[a,b]of[[8,0],[0,8],[-8,0],[0,-8]])dia(g,x+a,y+b,1,1,p.a)},1);yield;
  // field: the corner dye first, then the medallion over it
  B(g,-Xf,-Yf,Xf,Yf,p.d);const Bb=Yf-2,A=min(Xf-2,round(max(q.L*2.5,Bb*1.2))),sx=round(A*(v==2?.5:v==3?.3:.42)),zs=[];for(let x=sx,i=0;x>0;x-=5,i++)zs.push([x,Bb-(i%2?4:0)]);zs.push([0,Bb-(zs.length%2?4:0)]);
  const h0=round(Bb*(v==3?.1:.3));let Q;
  if(v==2){const a=[round(A*.72),round(Bb*.42)];Q=[[A,0],a,...steps([a[0]-6,a[1]],[sx,Bb],3,0),...zs.slice(1)]}
  else if(v==3)Q=[[A,0],[A,h0],...steps([A-3,h0],[sx,Bb],15,0),...zs.slice(1)];
  else Q=[[A,0],[A,round(h0*.6)],[A-2,round(h0*.6)],[A-2,round(h0*.8)],[A-5,round(h0*.8)],[A-5,round(h0*.93)],[A-10,round(h0*.93)],[A-10,h0],...steps([A-16,h0],[sx,Bb],v?6:5,0),...zs.slice(1)];
  Q=quad(Q);poly(g,Q,p.g);
  // the cross-shaped figure inside, in outline only
  const a=round(A*.56),b=round(Bb*.7),c=round(Bb*.3),C=quad([[a,0],[a,round(c*.5)],...steps([a-6,round(c*.5)],[round(a*.72),c],3,0),[round(a*.5),c],...steps([round(a*.5),c],[round(a*.22),b],v==2?3:5,0),[0,b]]);
  const N=contour(round(Bb*.42),round(Bb*.34),2,.3,1.4).map(([x,y])=>[round(x),round(y)]);
  const small=(P,K,i)=>knit([M.fl8,M.fl5,M.tiny,M.bud,M.arrow,M.comb,M.sq,M.bird,M.shrub][i],P,K);
  const mx=(A0,B0,C0)=>W3?pots(p,p.a,p.b,p.c):pots(p,A0,B0,C0),K=W3?0:p.k,PP=v==2?[[p.a,p.b,p.d],[p.c,p.a,p.b],[p.d,p.a,p.b],[p.t2,p.d,p.a]]:v==1?[[p.b,p.a,p.c],[p.c,p.a,p.b],[p.a,p.b,p.c],[p.t2,p.a,p.b]]:[[p.a,p.d,p.c],[p.d,p.a,p.b],[p.c,p.d,p.a],[p.d,p.c,p.a]];
  const G=[0,1,2,3,4,5,6,7,8].map(i=>PP.map(q=>small({...mx(...q),S:W3?p.a:v==0?p.d:v==2?p.d:p.s,T:W3?p.c:p.t2},0,i)));
  const kind=(i,W,H,n,x={})=>({w:W,h:H,n,fn:(g,x,y,z)=>G[i][z%4].lay(g,x,y),...x}),dn=v==2?3.2:v==0?1.25:1;
  const open=b=>{poly(b,Q,'#000');cut(b,()=>{line(b,Q,13,'#000');line(b,C,9,'#000');poly(b,N,'#000');line(b,N,10,'#000');B(b,-2,round(Bb*.42),round(Bb*.36),round(Bb*.42)+18,'#000')})};
  let F;if(W3){F=[];const mk=cnv(ceil(A)+9,ceil(Bb)+9),mb=mk.getContext('2d',{willReadFrequently:true});mb.translate(.5,.5);open(mb);const D=mb.getImageData(0,0,mk.width,mk.height).data,ok=(x,y,r,s)=>{for(const i of[-r,0,r])for(const j of[-s,0,s]){const X=abs(x+i),Y=abs(y+j);if(X>=mk.width||Y>=mk.height||D[(Y*mk.width+X)*4+3]<90)return 0}return 1};
    // rows of shrubs, arrows and chevrons, level like lines of writing
    const chev=knit(bm(`A..A..A.. .A..A..A. ..A..A..A .A..A..A. A..A..A..`),pots(p,p.b)),ar=small(pots(p,p.a,p.b),0,4),ss=knit(bm(`A.B.A AABAA ..S.. TSS.. ..SST ..S..`),pots(p,p.a,p.b)),fl=small(pots(p,p.b,p.g,p.a),0,1),tn=small(pots(p,p.c,p.g),0,2);
    for(let x=0,r=0;x<A;x+=11,r++)for(let y=0,i=0;y<Bb;y+=[9,12,8,10][r%4],i++){const s=[ar,chev,ss,fl][r%4];if(ok(x,y,5,4))F.push(g=>s.lay(g,x,y,1));else if(ok(x,y,2,2))F.push(g=>tn.lay(g,x,y))}}
  else F=sow(A,Bb,open,[kind(8,8,7,60*dn,{sp:44,off:1,gap:3}),kind(7,6,6,70*dn,{sp:40,off:1,gap:3}),kind(0,5,5,16*dn,{sp:22,gap:3}),kind(4,4,4,30*dn,{sp:24,gap:3}),kind(6,3,3,30*dn,{sp:18}),kind(5,4,3,30*dn,{sp:18}),kind(1,3,3,14*dn,{sp:v==2?13:0}),kind(3,3,3,14*dn,{sp:v==2?12:0}),...(v==2?[]:[kind(2,1,1,7,{gap:2})])],4+v);
  yield;yield*lay4(g,F);
  const lw=W3?[[3,p.a],[1,p.g]]:[[5,p.k],[3,p.a]];lines(g,Q,lw);lines(g,C,W3?[[1,p.a]]:v==0?[[4,p.d],[2,p.a]]:[[3,p.k],[1,p.a]].map(([w,c])=>[w+ (z>1?1:0),c]));
  // lozenges at the four ends of the cross, flat vases beyond them
  const Z=(x,y,r)=>{nest(g,x,y,[[r+2,p.k],[r+1,p.a],[r-1,W3?p.g:p.d],[r-3,p.b],[r-6,p.a]]);};const zr=round(11*z);
  for(const s of[1,-1]){Z(s*(a+zr+3),0,zr);Z(0,s*(b+3),round(zr*.8));
   g.save();g.scale(s,1);g.translate(round(a*.77),0);for(const[d,f]of[[2,p.k],[1,p.a],[-1,W3?p.b:p.d],[-3,W3?p.g:p.b]]){const V=(x,y)=>[x+Math.sign(x)*d,y+Math.sign(y)*d];poly(g,[[-14,-5],[-10,-5],[-7,-13],[4,-13],[8,-6],[14,-8],[14,8],[8,6],[4,13],[-7,13],[-10,5],[-14,5]].map(q=>V(...q)),f)}nest(g,0,0,[[4,p.a],[2,p.b]]);g.restore()}
  // the feathered stems beside the heart, the heart and its pool
  const pl=knit(M.plume,W3?pots(p,p.a,p.c):{...pots(p,v==0?p.d:v==1?p.a:p.d,v==1?p.c:p.a)},0);for(const y of[1,-1])for(const x of[1,-1])pl.lay(g,x*round(Bb*.2),y*(round(Bb*.42)+7),1,1);
  poly(g,N,W3?p.a:v==1?p.c:p.d);lines(g,N,[[5,p.k],[3,W3?p.a:p.a],[1,W3?p.g:p.b]]);const pw=round(Bb*.17),ph=round(Bb*.1);B(g,-pw-3,-ph-3,pw+3,ph+3,p.k);B(g,-pw-2,-ph-2,pw+2,ph+2,W3?p.g:p.a);if(v==2)for(let x=-pw;x<=pw;x+=3)for(let y=-ph;y<=ph;y+=3)B(g,x,y,min(pw,x+2),min(ph,y+2),(abs(x+pw)/3+abs(y+ph)/3)%2?p.a:p.b);else{B(g,-pw,-ph,pw,ph,W3?p.a:p.b);B(g,-pw+4,-1,pw-4,1,p.a)}
  const nf=knit(M.fl5,pots(p,p.a,p.b,p.c),0);for(let i=0;i<8;i++){const t=(i+.5)*TAU/8;nf.lay(g,Math.sign(cos(t))*round(abs(cos(t))*Bb*.29),Math.sign(sin(t))*round(abs(sin(t))*Bb*.23))}yield;
  // corners: one tall bar with a bird's head, set in small flowers
  const cw=round((Xf-A*.62)*1),bl=max(26,min(64,round((Xf-sx)*.3))),bx=min(Xf-round(8*z)-bl,A+30-bl),by=Yf-round(15*z),wd=round(5*z);
  const bar=g=>{for(const[d,f]of[[1,p.k],[0,p.a],[-2,W3?p.g:p.b]]){B(g,bx-d,by-wd-d,bx+bl+d,by+wd+d,f);poly(g,[[bx-d+0,by-wd-d],[bx-5,by-wd-7-d],[bx-13-d,by-wd-6-d],[bx-18-d*2,by-wd+1],[bx-12,by-wd+4+d],[bx-9,by+2],[bx-3,by+wd+d],[bx+3,by+wd+d],[bx+3,by-wd-d]],f)}B(g,bx-11,by-wd-1,bx-10,by-wd,W3?p.a:p.i);for(let x=bx+4,i=0;x<=bx+bl-2;x+=7,i++)nest(g,x,by,[[2,i%2?p.a:p.c],[0,p.k]])};
  const spot=(i,W,H,n,e={})=>({w:W,h:H,n,fn:(g,x,y,z)=>H1[i][z%3].lay(g,x,y),...e}),H1=[0,1,2,3].map(i=>[[p.b,p.a,p.c],[p.a,p.b,p.b],[W3?p.b:p.t2,p.a,p.b]].map(q=>small(pots(p,...q),0,i)));
  const E=sow(Xf,Yf,b=>{B(b,0,0,Xf-3,Yf-3,'#000');cut(b,()=>{poly(b,Q,'#000');line(b,Q,10,'#000');B(b,bx-22,by-wd-11,Xf,by+wd+4,'#000')})},[spot(0,5,5,14,{sp:19,gap:2}),spot(1,3,3,9,{gap:2}),spot(3,2,2,7,{gap:2}),spot(2,1,1,5,{gap:2})],9);yield;yield*lay4(g,E);yield*lay4(g,[bar]);
  if(W3){for(const s of[1,-1])for(const t of[1,-1]){g.save();g.scale(s,t);for(let x=bx+2;x<bx+bl;x+=3)B(g,x,by-wd+2,x,by+wd-2,p.b);g.restore()}}
  yield})}};

/* ================= 2. Afshar bags: a row of squares, a vase, six botehs, an endless knot ================= */
/* salt bags in soumak: a broad body with a neck, lozenges in slanting rows of one dye; they lie on the striped weave of their own backs */
const saltBags=function*(g,X,Y,q,p){
 const cam='#CC9C5C',big=whole(X,Y)&&!q.tall,z=big?1.5:1,r1=(n,k=z)=>max(1,round(n*k));
 // the back: red plain weave, blue stripes, dark bands with light signs
 B(g,-X,-Y,X,Y,p.d);for(let y=-Y;y<=Y;y+=2)B(g,-X,y,X,y,T(p.d,-.018));
 const sg=rule(r1(10),r1(4),(x,y)=>{x=abs(x)/z;y=abs(y)/z;if(x+y*1.5<=1.6)return p.b;if(x+y*1.5<=5.4)return p.i;return x>=6&&x<=9&&abs(x-6-y)<=1.1?p.i:0},0),bands=[[13,0],[11,1],[13,0],[5,2],[3,0],[4,2],[3,0],[5,2]];
 for(let y=-Y+r1(3),n=0;y<=Y;n++){const[t,k]=bands[n%8],e=y+r1(t)-1;if(k)B(g,-X,y,X,min(e,Y),k==1?p.g:p.t2);if(k==1){const m=y+(r1(t)>>1),st=r1(21);for(let i=-ceil(X/st);i<=ceil(X/st);i++)sg.lay(g,i*st,m)}y=e+1}yield;
 const F=1.31;let n=1,bw;if(big){n=2;bw=min(X-15,floor((2*Y-20)/F))}else if(q.tall)bw=min(2*X-9,220);else{bw=floor((2*Y-14)/F);n=max(1,floor(2*X/(bw+8)));if(n%2==0)n--}
 const a=(bw-1)>>1,b=round(a*F),s=a/98,S=k=>r1(k,s),cl=S(17),nk=round(a*.44),ys=-b+round(2*b*.315);
 const bag=art(a+5,b+4,g=>{
  // X figures in two dyes with red lozenges between them, on black
  const tiles=(X,Y,mid,m)=>{const r=(m-1)>>1,h=max(3,round(r*1.15)),w=r/7,XX=[[p.c,p.t2],[p.t2,p.c]].map(([A,C])=>rule(h+1,r,(x,y)=>{x=abs(x);y=abs(y);if(x+y<=1.3*w)return cam;const e=(x-y*.82)/w;return abs(e)<=1.15?A:e>2.1&&e<=3.7&&x<=h?C:e<-2.1&&e>=-3.7?C:0},0)),L=rule(h,r,layers([[loz(max(0,round(h*.14))),p.i],[loz(h*.5,r*.56),p.b],[loz(h*.68,r*.78),p.i],[loz(h*.82,r*.94),p.k]]),0);let st=h*1.75;ring(g,X-mid,Y-mid,st,(g,x,y,i)=>{if(i%2==0)XX[(i>>1)%2].lay(g,x,y)},0,1);ring(g,X-mid,Y-mid,st,(g,x,y,i)=>{if(i%2)L.lay(g,x,y)},0,1)};
  const frame=(X,Y,m)=>{const e=S(2);band(g,X,Y,0,e-1,p.k);band(g,X,Y,e,e+S(1)-1,p.b);const c=e+S(1),w=S(1.6);band(g,X,Y,c,c+w-1,p.i);ring(g,X-c,Y-c,S(4),(g,x,y)=>B(g,x,y,x+S(1.4)-1,y+w-1,p.k),0);const o=c+w;band(g,X,Y,o,o+m,p.k);tiles(X,Y,o+((m+1)>>1),m|1);const i=o+m+1;band(g,X,Y,i,i+S(1)-1,p.b);band(g,X,Y,i+S(1),i+2*S(1)-1,cam);return i+2*S(1)};
  // a row of chevrons in wrapped weft
  const chev=(x0,x1,y,h,A,C,dir)=>{for(let j=-h;j<=h;j++)for(let x=x0;x<=x1;x++){const k=S(3);B(g,x,y+j,x,y+j,(((x*dir+abs(j))%(2*k)+2*k)%(2*k))<k?A:C)}};
  // the neck, with a small panel of its own
  const yn=-b+cl,Ny=(ys-yn)>>1,cy=yn+Ny;B(g,-nk,yn,nk,ys+S(4),p.k);g.save();g.translate(0,cy);{const f=frame(nk,Ny,S(11)),x=nk-f,y=Ny-f;B(g,-x,-y,x,y,p.b);const u=x/2;for(let i=-2;i<2;i++){const C=[p.b,p.c,p.g,p.t2][i+2];poly(g,[[i*u,0],[(i+.5)*u,-y],[(i+1)*u,0],[(i+.5)*u,y]],C)}for(const t of[1,-1])line(g,Array.from({length:9},(_,i)=>[round((i-4)*u/2),t*(i%2?y-S(1):0)]),S(2),p.i,1);for(let i=-2;i<2;i++)nest(g,round((i+.5)*u),0,[[S(4),p.k],[S(3),i%2?cam:p.c],[S(1),p.g]],1.3);band(g,x,y,0,S(1)-1,p.i)}g.restore();
  // the closure at the mouth, and its cords of goat hair
  B(g,-nk,-b,nk,yn-1,p.k);chev(-nk+S(2),nk-S(2),-b+S(4),S(3)-1,cam,p.g,1);const t3=round(nk*.36);chev(-nk+S(2),-t3-1,-b+S(12),S(3)-1,p.b,T(p.b,.12),1);chev(-t3,t3,-b+S(12),S(3)-1,p.g,cam,-1);chev(t3+1,nk-S(2),-b+S(12),S(3)-1,p.b,T(p.b,.12),1);
  for(const e of[1,-1]){const o=bow(e*nk,-b+S(3),e*(nk+S(22)),-b+S(2),e*(nk+S(3)),-b+S(15),18);line(g,o,S(3.4),p.k,1);o.forEach(([x,y],i)=>{if(i%3==1)B(g,x,y,x,y,cam)})}
  // the body
  const By=(b-S(7)-ys)>>1,yc=ys+By;B(g,-a,ys,a,b,p.k);g.save();g.translate(0,yc);const f=frame(a,By,S(15)),x1=a-f,y1=By-f,A=x1/4,H=y1/3;B(g,-x1,-y1,x1,y1,p.g);
  const K=A/18,CC={W:[p.i,p.g,p.b,p.s],N:[p.g,p.c,cam,p.b],O:[p.c,p.g,cam,p.s],P:[p.c,p.g,p.i,p.b],L:[p.t2,p.g,cam,p.b],R:[p.b,p.g,p.i,p.b]},seq='WNOLORLNORPLO',sp={};
  for(const c in CC){const[G,Hk,M1,M2]=CC[c];sp[c]=rule(ceil(A),ceil(H),(x,y)=>{if(abs(x)/A+abs(y)/H>1.03)return 0;const u=abs(x)/K,v=abs(y)/K,t=.62,d=floor(u+.5)+floor(v+.5)*.85;if(d<=1.2)return p.i==M1?p.b:p.i;if(d<=3.2)return M2;if(d<=6.2)return M1;if(d<=7.2)return Hk;const j=(k,w)=>abs(k-w)<=t;return(j(u,0)&&v<=14)||(j(v,0)&&u<=13)||(j(v,10.5)&&u<=4.6)||(j(u,4.4)&&v>=8.4&&v<=12.4)||(j(u,9)&&v<=5.4)||(j(v,5.2)&&u>=7.4&&u<=11)?Hk:G},0)}
  clip(g,-x1,-y1,x1,y1,()=>{for(let j=-3;j<=3;j++)for(let i=-4;i<=4;i++)if(!((i+j)&1)){const d=(i-j)/2;sp[seq[((d%13)+13)%13]].lay(g,round(i*A),round(j*H))}
   for(let k=-8;k<=8;k+=1)if(k&1)for(const t of[1,-1]){const P0=[-x1,t*(-x1/A-k)*H],P1=[x1,t*(x1/A-k)*H];line(g,[P0,P1],S(3),p.k,1);const N=round(2*x1/S(4));for(let i=0;i<N;i++){const x=-x1+(i+.5)*2*x1/N,y=t*(x/A-k)*H;B(g,round(x),round(y),round(x)+S(1)-1,round(y)+S(1.6)-1,p.i)}}});g.restore();
  // the row of chevrons along the bottom
  chev(-a+S(2),a-S(2),b-S(3),S(2),p.g,T(p.b,.06),1)},0);yield;
 const pt=(2*X+1)/n;for(let i=0;i<n;i++){const x=round((i-(n-1)/2)*pt);g.save();g.globalAlpha=.22;for(const d of[2,4]){B(g,x-a+d,ys+d,x+a+d,b+d,'#1a0c0a');B(g,x-nk+d,-b+d,x+nk+d,ys+d-1,'#1a0c0a')}g.restore();for(let y=ys;y<=b;y+=3)for(const e of[1,-1])B(g,x+e*(a+1),y,x+e*(a+1),y+1,p.k);bag.lay(g,x,0)}
 band(g,X,Y,0,r1(2)-1,p.k);yield;twill(g,X,Y,.1);yield};
designs['afshar-bags']={fa:'خورجین و چنتهٔ افشار',en:'Afshar bags',from:'Sirjan and Baft, Kerman',type:'afshar-bags',like:['https://ne-rugsociety.org/spbag-exhibit/afshar-bag-face-plate-6/','https://ne-rugsociety.org/spbag-exhibit/afshar-bag-2/','https://www.christopherleggeorientalcarpets.com/products/view/late-19th-century-afshar-khorjin/','https://ne-rugsociety.org/spbag-exhibit/afshar-bag-face-25/','https://www.brianmacdonaldantiquerugs.co.uk/217412/antique-salt-bag-afshar-tribes-kerman-province-southern-persia/'],tone:['green','navy','blue','yellow','red'],
 dyes:[{k:'#2A1D17',f:'#6E2520',g:'#9A2B26',t:'#A93A2E',u:'#85231F',d:'#2F4A6D',a:'#F0E9D8',b:'#8AA07A',c:'#B8482B',s:'#4F6B4A',t2:'#8AA07A',i:'#F0E9D8'},
  {k:'#10131F',f:'#1F2A4A',g:'#1F2A4A',t:'#2A375C',u:'#18213C',d:'#7A2320',a:'#E9DEC4',b:'#A8322B',c:'#6F8FA6',s:'#5E8A5A',t2:'#7FA673',i:'#F1E8D2'},
  {k:'#14131A',f:'#1F2A4A',g:'#1F2A4A',t:'#29365A',u:'#18213C',d:'#9A2B26',a:'#E9DEC4',b:'#9A2B26',c:'#C99A3C',s:'#5E7A55',t2:'#C0622D',i:'#F1E8D2'},
  {k:'#1D1B1E',f:'#263B58',g:'#2F4A6D',t:'#3A587E',u:'#273F5E',d:'#7E2723',a:'#E9DEC4',b:'#9A2B26',c:'#C99A3C',s:'#5E7A55',t2:'#6F8FA6',i:'#F1E8D2'},
  {k:'#1B1416',f:'#5E1D20',g:'#1F2A4A',t:'#2A375C',u:'#18213C',d:'#A63A38',a:'#F0E9D8',b:'#8E2A2C',c:'#B8582B',s:'#5E7A55',t2:'#4F7FA6',i:'#F0E9D8'}],
 draw:function*(g,w,h,p,o){const v=o.v;yield*loom(g,w,h,o,1,function*(g,X,Y,q){
  if(v==4){yield*saltBags(g,X,Y,q,p);return}
  if(v==0){yield*panels(g,X,Y,q,0,function*(g,X,Y){const bt=27,Yf=Y-bt,Xf=X-bt;B(g,-X,-Y,X,Y,p.k);band(g,X,Y,3,4,p.c);band(g,X,Y,6,bt-5,p.d);band(g,X,Y,bt-3,bt-2,p.a);
     const mid=round((6+bt-5)/2),cs=[p.b,p.g,p.s,p.c].map(c=>rule(6,6,(x,y)=>{const m=max(abs(x),abs(y)),n=abs(x)+abs(y);return n<=1?p.k:n<=3?p.a:m<=4&&n<=7?c:n==8?p.a:0},p.k));
     ring(g,X-mid,Y-mid,16,(g,x,y,i,n)=>{B(g,x-8,y,x-8,y,p.a);B(g,x-8,y-6,x-8,y-4,p.c);B(g,x-8,y+4,x-8,y+6,p.c)},g=>0,1);ring(g,X-mid,Y-mid,16,(g,x,y,i)=>cs[i%4].lay(g,x,y),0,1);
     B(g,-Xf,-Yf,Xf,Yf,p.g);const n=max(1,round((2*Xf/(2*Yf+6)-1)/2)),P=whole(X,2*Y)?floor((2*Xf+1)/(2*n+1)):2*Yf+4,r=min(Yf-5,floor(P/2)-4),C=[[p.d,p.b,p.g],[p.s,p.g,p.c],[p.b,p.d,p.g],[p.c,p.s,p.d],[p.g,p.b,p.d]];
     for(let i=-ceil(X/P);i<=ceil(X/P);i++){const x=i*P,[c0,c2,c3]=C[abs(i)%5];if(abs(x)-r>Xf)continue;clip(g,-Xf,-Yf,Xf,Yf,()=>{const S=(e,c)=>B(g,x-e,-e,x+e,e,c);S(r+2,p.k);S(r+1,p.a);S(r-1,p.k);S(r-2,c0);
       // white keys along the inside of the edge
       const m=r-2;for(let t=-m+5;t<=m-5;t+=8){for(const s of[1,-1]){const a=min(s*m,s*(m-5)),b=max(s*m,s*(m-5)),c=min(s*m,s*(m-3)),d=max(s*m,s*(m-3));B(g,x+t-1,a,x+t+1,b,p.a);B(g,x+t,c,x+t,d,p.k);B(g,x+a,t-1,x+b,t+1,p.a);B(g,x+c,t,x+d,t,p.k)}}
       S(m-8,p.k);S(m-9,c2);S(m-11,p.k);S(m-12,c0);const R=m-15,u=max(4,round(R/9));
       [[-1,p.k],[-3,p.a],[-5,p.k],[-6,c2],[-6-u,p.a],[-8-u,c3],[-8-2*u,p.k],[-9-2*u,p.i],[-11-2*u,c0],[-11-3*u,c3],[-11-4*u,p.k],[-12-4*u,c2],[-12-5*u,p.a],[-14-5*u,c0]].forEach(([e,c])=>R+e>0&&block(g,x,0,R+e,u,c));
       rule(8,8,layers([[loz(1),p.k],[loz(3),p.a],[star8(6),c3],[star8(8),p.a]]),p.k).lay(g,x,0);const cn=rule(9,9,layers([[loz(2),p.k],[loz(4),p.a],[loz(7),c3],[loz(9),p.a]]),p.k);for(const a of[1,-1])for(const b of[1,-1]){const e=R-8;cn.lay(g,x+a*e,b*e);for(const[c,d]of[[14,0],[0,14]])nest(g,x+a*(e-c),b*(e-d),[[4,p.k],[3,c2],[1,p.a]])}})}
     // a ladder of lozenges in the ground between two squares
     const gp=P/2-r-3;if(gp>10)for(let i=-n-1;i<=n;i++){const x=round((i+.5)*P),e=min(9,round(gp)-4);if(abs(x)>Xf+2)continue;const m=floor(Yf/(2*e+4));clip(g,-Xf,-Yf,Xf,Yf,()=>{for(let j=-m;j<=m;j++){const y=j*(2*e+4);if(abs(y)+e<Yf)nest(g,x,y,[[e+1,p.k],[e,p.a],[e-2,[p.d,p.s,p.b][abs(j)%3]],[e-5,p.k],[e-6,p.c]])}})}
     yield;twill(g,X,Y)},2);return}
  if(v==1){yield*panels(g,X,Y,q,250,function*(g,X,Y){const z=Y>180?1.7:1,bt=round(22*(z>1?1.4:1));B(g,-X,-Y,X,Y,p.k);band(g,X,Y,2,5,p.d);band(g,X,Y,5,6,p.a);band(g,X,Y,8,bt-5,p.d);band(g,X,Y,bt-3,bt-2,p.a);const mid=round((8+bt-5)/2),am=max(4,round((bt-14)*.6));
     wander(g,X,Y,mid,am,9*z,[[3,p.k],[1,p.a]]);if(z>1){const bf=[knit(M.fl5,pots(p,p.a,p.c,p.b),0),knit(M.fl5,pots(p,p.c,p.a,p.b),0)];ring(g,X-mid,Y-mid,18*z,(g,x,y,i)=>bf[i%2].lay(g,x,y),g=>0)}
     const Xf=X-bt,Yf=Y-bt;B(g,-Xf,-Yf,Xf,Yf,p.g);
     const lay=art(Xf,Yf,g=>{const y0=Yf-5,vh=round(Yf*.62),S=round(vh/2),L=(x,y)=>[round(x*Xf),round(y*Yf)];
       const F=[ros(round(9*z),p.b,p.k,p.a,p.i,p.k,8),ros(round(8*z),p.a,p.b,p.b,p.c,p.k,8),ros(round(7*z),p.c,p.a,p.b,p.i,p.k,6),ros(round(5*z),p.b,p.a,p.a,p.i,p.k,6),ros(round(4*z),p.a,p.c,p.b,p.i,p.k,5)],my=y0-vh,fl=[],w=z>1?2:1;
       const stem=(a,b,c,k)=>{const q=bow(...a,...b,...c,24);for(const s of[1,-1]){g.save();g.scale(s,1);line(g,q,w+2,p.k,1);line(g,q,w,k%2?p.s:p.t2,1);for(let i=4;i<22;i+=z>1?3:5){const a=atan2(q[i+1][1]-q[i-1][1],q[i+1][0]-q[i-1][0]),e=i%2?1:-1;fl.push([s,g=>leafy(g,...q[i],a+e*.9,round(5*z),i%3?p.s:p.t2,z>1?p.t2:0)])}g.restore();fl.push([s,g=>F[k%5].lay(g,...c)])}};
       stem([0,my],L(.1,-.95),L(.28,-.72),0);stem([0,my],L(.3,-.35),L(.62,-.62),1);stem([0,my],L(.42,.05),L(.84,-.2),2);stem([2,my],L(.4,.2),L(.52,.12),3);const on=(a,b,c,t)=>[0,1].map(k=>round((1-t)*(1-t)*a[k]+2*t*(1-t)*b[k]+t*t*c[k])),r0=[0,my],s1=on(r0,L(.3,-.35),L(.62,-.62),.66),s2=on(r0,L(.42,.05),L(.84,-.2),.74),s3=on(r0,L(.42,.05),L(.84,-.2),.9),s4=on(s2,L(.75,.1),L(.8,.42),.6);
       stem(s2,L(.75,.1),L(.8,.42),0);stem(on(r0,L(.4,.2),L(.52,.12),.62),L(.5,.36),L(.5,.72),1);stem([0,my],L(.12,-.4),L(.24,-.24),4);stem(s1,L(.52,-.4),L(.48,-.22),3);stem(s3,L(.9,-.42),L(.86,-.76),4);stem(s4,L(.64,.66),L(.8,.8),4);stem(on(r0,L(.1,-.95),L(.28,-.72),.62),L(.34,-.98),L(.5,-.84),3);
       const ty=round(-Yf*.72);line(g,[[0,my+4],[0,ty]],2*w+1,p.k,1);line(g,[[0,my+4],[0,ty]],1,p.s,1);
       for(const[s,f]of fl){g.save();g.scale(s,1);f(g);g.restore()}F[0].lay(g,0,ty);F[2].lay(g,0,round(-Yf*.42));F[1].lay(g,0,round(-Yf*.1));
       // the vase: a small foot, a round body, a narrow neck; every edge in small steps
       const pr=[[0,.3],[.04,.34],[.07,.2],[.3,.13],[.4,.17],[.5,.34],[.62,.5],[.74,.54],[.84,.44],[.9,.24],[.93,.16],[.95,.3],[1,.36]],V=(d,c)=>{const P=pr.map(([y,x])=>[round(x*S)+d,round(my+y*vh)]);poly(g,[...P,...P.map(([x,y])=>[-x,y]).reverse()],c)};V(2,p.k);V(1,p.a);V(-1,p.k);V(-2,p.b);const cl=(a,b,c)=>B(g,-round(a*S)+2,round(my+b*vh),round(a*S)-2,round(my+b*vh)+w-1,c);cl(.13,.3,p.a);cl(.36,.5,p.a);cl(.45,.83,p.a);cl(.3,.03,p.a);
       const r=round(S*.24);nest(g,0,round(my+.67*vh),[[r+2,p.k],[r,p.a],[r-3,p.c],[r-6,p.k],[r-8,p.a]]);for(const s of[1,-1])nest(g,s*round(r*1.5),round(my+.68*vh),[[round(r*.4),p.c],[1,p.a]])},0);yield;
     const ld=[ros(3,p.a,p.a,p.b,p.b,0,5),ros(3,p.b,p.b,p.a,p.a,0,5),ros(2,p.c,p.c,p.a,p.a,0,5)],lf=art(3,2,g=>leafy(g,-3,0,0,5,p.s),0),fi=sow(Xf,2*Yf,b=>{b.fillRect(-1,3,Xf-3,2*Yf-8);b.globalCompositeOperation='destination-out';b.drawImage(lay.c,-Xf-1.5,-1.5)},[{w:3,h:3,n:16,gap:4,sp:23*z,off:1,fn:(g,x,y,k)=>ld[k%3].lay(g,x,y)},{w:3,h:2,n:20,gap:4,sp:14*z,off:1,fn:(g,x,y,k)=>lf.lay(g,x,y,k%4)},{w:1,h:1,n:14,gap:3,off:1,fn:(g,x,y,k)=>dia(g,x,y,1,1,[p.c,p.t,p.t][k%3])}],6);
     for(const s of[1,-1]){g.save();g.scale(s,1);g.translate(0,-Yf);fi.forEach(f=>f(g));g.restore()}lay.lay(g,0,0);yield});return}
  if(v==2){const W=whole(X,Y)&&!q.tall,z=W?1.35:1,bt=round(34*z),Xf=X-bt,Yf=Y-bt;B(g,-X,-Y,X,Y,p.k);const e=round(6*z);
   for(const[a,b]of[[2,2+e],[bt-3-e,bt-3]]){band(g,X,Y,a,b,p.a);wander(g,X,Y,(a+b)>>1,e-2,4*z,[[3,p.b],[1,p.k]])}band(g,X,Y,4+e,bt-5-e,p.d);const mid=round((bt-1)/2),am=round((bt-10-2*e)*.6);wander(g,X,Y,mid,am,17*z,[[4,p.k],[2,p.c]]);
   const fr=[p.a,p.c,p.t2].map((c,i)=>ros(round(4*z),c,i?p.a:p.c,p.g,p.a,p.k,6));zig(X-mid+am/2,Y-mid+am/2,am,17*z).forEach(([x,y],i)=>{const sd=abs(abs(y)-(Y-mid))<=am/2+1&&abs(x)<X-mid-am?1:abs(abs(x)-(X-mid))<=am/2+1&&abs(y)<Y-mid-am?2:0,e=i%2?-1:1;if(sd==1)fr[i%3].lay(g,round(x),round(y+Math.sign(y)*e*am*.9));if(sd==2)fr[i%3].lay(g,round(x+Math.sign(x)*e*am*.9),round(y))});yield;
   B(g,-Xf,-Yf,Xf,Yf,p.g);const rows=W?2:q.tall?max(2,round(Yf/75)):1,ch=2*Yf/rows,cols=W?3:q.tall?1:0,cw=cols?2*Xf/cols:140,r=round(min(ch*.41,cw*.55)),CC=[[p.b,p.a,p.c],[p.a,p.b,p.s],[p.c,p.b,p.a],[p.s,p.a,p.c],[p.t2,p.a,p.s]],P=botehP(r);
   const bt1=CC.map(([A,b,C])=>art(round(r*.95),r+3,g=>{const n=(1<<30),s=(d,c)=>poly(g,P.map(([x,y])=>[x*d-(1-d)*r*.02,(y-.3*r)*d+.3*r]),c),z=r/60;s(1,p.k);
      const rim=(d,c)=>{s(1,c)};line(g,P,1,p.k);s(1-3/r,p.a);s(1-7/r,p.k);s(1-9/r,A);
      // inside: a leaning sprig of flowers
      const Q=bow(0,r*.86,-r*.2,r*.1,r*.02,-r*.72,20);line(g,Q,1,p.k,1);const f1=ros(round(15*z),b,p.k,C,p.i,p.k,8),f2=ros(round(9*z),C,p.k,b,p.i,p.k,8),f3=ros(round(5*z),b,b,p.i,p.k,p.k,6),f4=ros(round(3.4*z),C,C,b,b,p.k,5);
      for(const[i,e]of[[3,1],[3,-1],[5,1],[5,-1],[13,1],[13,-1],[17,1]])leafy(g,...Q[i],e>0?-.5:PI+.5,round(8*z),A==p.s?p.a:p.s);
      f1.lay(g,round(-r*.03),round(r*.34));for(let i=0;i<9;i++){const t=i/9*TAU+.3;f4.lay(g,round(r*.45*cos(t)),round(r*(.34+.43*sin(t))))}f2.lay(g,round(-r*.08),round(-r*.23));f3.lay(g,round(r*.04),round(-r*.55));f3.lay(g,round(r*.06),round(-r*.8));f4.lay(g,round(r*.3),round(-r*.88));f4.lay(g,round(r*.26),round(-r*.05));f4.lay(g,round(-r*.34),round(-r*.05))},0));
   // the figure at the foot: a small horned palmette seen from the front
   const dz=max(.8,r/64),horn=art(round(22*dz),round(12*dz),g=>{const sy=l=>{const q=l.map(([x,y])=>[x*dz,y*dz]);return[...q,...q.map(([x,y])=>[-x,y]).reverse()]};poly(g,sy([[0,-9],[6,-7],[9,-2],[15,-3],[19,-9],[20,-2],[15,4],[8,5],[5,10],[0,11]]),p.a);poly(g,sy([[0,-6],[4,-5],[6,0],[12,0],[15,-3],[14,1],[7,3],[4,7],[0,8]]),p.b);poly(g,sy([[0,-3],[2,-2],[2,3],[0,5]]),p.c);for(const s of[1,-1])B(g,s*round(5*dz),round(-1*dz),s*round(5*dz),0,p.k)},p.k);
   const nx=cols||2*ceil(X/cw)+1,sm=[knit(M.fl5,pots(p,p.a,p.b,p.c),0),knit(M.fl5,pots(p,p.c,p.b,p.a),0),knit(M.tiny,pots(p,p.b,p.a),0),knit(M.arrow,pots(p,p.s,p.c),0)];
   const bl=art(ceil(cw/2),ceil(ch/2),g=>{const R=rng(4),pts=[];for(let t=0;t<900;t++){const x=round((R()-.5)*(cw-20)),y=round((R()-.5)*(ch-18));if(pts.some(a=>hypot(a[0]-x,a[1]-y)<9))continue;const Y0=y+round(r*.1);if(within(P,x,Y0)||P.some(a=>hypot(a[0]-x,a[1]-Y0)<8)||hypot(x,(y-r*.95)*1.6)<25*dz)continue;pts.push([x,y]);sm[pts.length%4].lay(g,x,y)}},0);yield;
   clip(g,-Xf,-Yf,Xf,Yf,()=>{for(let j=0;j<rows;j++)for(let i=0;i<nx;i++){const x=round((i-(nx-1)/2)*cw),y=round((j-(rows-1)/2)*ch),n=abs(i-(nx-1)/2)+j*2+(i>nx/2?0:1);bl.lay(g,x,y);bt1[n%5].lay(g,x,y-round(r*.1));horn.lay(g,x,y+round(r*.95))}
    for(let i=1;i<nx;i++){const x=round((i-nx/2)*cw);B(g,x-3,-Yf,x+3,Yf,p.k);B(g,x-2,-Yf,x+2,Yf,p.a);for(let y=0;y<=Yf;y+=6)for(const s of[1,-1])B(g,x-2,s*y-1,x+2,s*y+1,p.b)}for(let j=1;j<rows;j++){const y=round((j-rows/2)*ch);B(g,-Xf,y-3,Xf,y+3,p.k);B(g,-Xf,y-2,Xf,y+2,p.a);for(let x=0;x<=Xf;x+=6)for(const s of[1,-1])B(g,s*x-1,y-2,s*x+1,y+2,p.b)}});yield;return}
  yield*panels(g,X,Y,q,250,function*(g,X,Y){const z=Y>180?1.35:1,bt=round(17*z);B(g,-X,-Y,X,Y,p.k);band(g,X,Y,2,3,p.a);band(g,X,Y,5,bt-4,p.d);band(g,X,Y,bt-2,bt-1,p.a);wander(g,X,Y,round((bt+1)/2),round((bt-10)*.75),7*z,[[2,p.c]]);const Xf=X-bt,Yf=Y-bt;B(g,-Xf,-Yf,Xf,Yf,p.g);
   const C=[[p.c,p.k],[p.t2,p.k],[p.c,p.k],[p.b,p.a],[p.t2,p.k],[p.a,p.b]],bo=C.map(([a,c])=>knit(M.bot7,{A:a,B:T(a,-.09),I:c},p.k)),nx=floor((2*Xf-2)/12),ny=floor((2*Yf-2)/13),sx=(2*Xf-2)/nx,sy=(2*Yf-2)/ny;
   for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)bo[(i+j)%6].lay(g,round(-Xf+1+(i+.5)*sx),round(-Yf+1+(j+.5)*sy));yield;
   const u=round(min(Yf,Xf)*(z>1?.165:.19)),wd=round(u*.7)|1,K=[[-2,3.6],[-2,-3.6],[0,-3.6],[0,3.6],[2,3.6],[2,-3.6],[3.6,-3.6],[3.6,-2],[-3.6,-2],[-3.6,0],[3.6,0],[3.6,2],[-3.6,2],[-3.6,3.6]].map(a=>a.map(b=>round(b*u))),L=[[wd+8,p.k],[wd+6,p.a],[wd+2,p.k],[wd,p.b],[5,p.k],[3,p.c]].map(([w,c])=>[w|1,c]);lines(g,K,L);
   // over and under, by turns
   for(const[x,y,hz]of[-2,0,2].flatMap(x=>[-2,0,2].map(y=>[x,y,abs(x+y)/2&1]))){const e=(wd+8>>1)+1,cx=x*u,cy=y*u;clip(g,cx-e,cy-e,cx+e,cy+e,()=>lines(g,hz?[[cx-u,cy],[cx+u,cy]]:[[cx,cy-u],[cx,cy+u]],L,1))}yield})
 },v>0)}};

/* ================= 3. bags of the Varamin plain ================= */
/* the year 1311 in Persian numerals, as a weaver sets it with a few straight wraps */
const date1311=(g,x,y,k,c)=>{const one=[[-2,-5],[0,-4],[0,5]];for(const[dx,q]of[[-9,one],[-4,[[0,-5],[0,5]]],[-4,[[0,-2],[6,-2],[6,-5]]],[-4,[[3,-2],[3,-5]]],[8,one],[13,one]])line(g,q.map(([a,b])=>[x+round((a+dx-1.5)*k),y+round(b*k)]),round(k*1.3),c,1)};
designs['varamin-bags']={fa:'خورجین دشت ورامین',en:'Bags of the Varamin plain',from:'Varamin plain',type:'varamin-bags',like:['https://rjohnhowe.wordpress.com/2014/09/26/a-potpourri-of-khorjin-saddlebags-by-bob-emry-part-2/','http://www.turkotek.com/mini_salon_00017/ms_17_t5.htm','https://www.knightsantiques.co.uk/662410/antique-kurdish-varamin-region-khorjin-saddlebags-great-colour-circa-1900/',null],tone:['navy','navy','pistachio','red'],
 dyes:[{k:'#120F14',f:'#1B2541',g:'#1B2541',t:'#26325A',u:'#141B33',d:'#8E2A25',a:'#E9DEC4',b:'#8E2A25',c:'#C0622D',s:'#3E5688',t2:'#8C9460',i:'#F1E8D2'},
  {k:'#120F14',f:'#1B2541',g:'#1B2541',t:'#243058',u:'#141B33',d:'#6E211E',a:'#E9DEC4',b:'#A23029',c:'#C0622D',s:'#3E5688',t2:'#8C9460',i:'#F1E8D2'},
  {k:'#2B211C',f:'#4E5433',g:'#8C9460',t:'#99A16E',u:'#7E8654',d:'#1B2541',a:'#E9DEC4',b:'#8E2A25',c:'#C0622D',s:'#1B2541',t2:'#5F6B3E',i:'#F1E8D2'},
  {k:'#1A1214',f:'#7A2420',g:'#8E2A25',t:'#9C372F',u:'#7C2320',d:'#1B2541',a:'#E9DEC4',b:'#8C9460',c:'#C0622D',s:'#8C9460',t2:'#3E5688',i:'#F1E8D2'}],
 draw:function*(g,w,h,p,o){const v=o.v;yield*loom(g,w,h,o,1,function*(g,X,Y,q){const wh=whole(X,Y)&&!q.tall,z=wh?1.35:1;
  const stars=(a,b,gr,cs)=>{const r=round((b-a)/2)-3,mid=(a+b)>>1;band(g,X,Y,a,b,gr);const S=cs.map(([A,C,I])=>rule(r,r,layers([[loz(max(1,round(r*.18))),C],[loz(r*.42),I],[(x,y)=>max(abs(x),abs(y))<=r*.52,C],[star8(r),A]]),p.k));ring(g,X-mid,Y-mid,2*r+7,(g,x,y,i)=>S[i%S.length].lay(g,x,y),0,1)};
  if(v==0||v==3){const m=round(30*z),bt=m+21;B(g,-X,-Y,X,Y,p.k);barber(g,X,Y,3,7,p.a,v?p.g:p.b,p.k);stars(10,10+m,p.d,v?[[p.a,p.g,p.c],[p.b,p.k,p.a]]:[[p.a,p.g,p.b],[p.c,p.k,p.a],[p.a,p.b,p.g]]);barber(g,X,Y,m+13,m+17,p.a,p.g,p.k);const Xf=X-bt,Yf=Y-bt;B(g,-Xf,-Yf,Xf,Yf,p.g);yield;
   if(v==0){const rows=wh?3:2,P=2*Yf/rows,n=wh?round(2*Xf/P):0,Px=wh?2*Xf/n:P,r=floor(min(P,Px)/2)-1,u=r/8.5;
     // a cross of blocks: a square heart, four equal arms, every edge in clear steps
     const E=[8,8,6,5,5,3,2,2,1],lv=(x,y)=>{const a=round(abs(x)/u),b=round(abs(y)/u),m=max(a,b),n=min(a,b);return m>8?-1:n<=2||(n<=5&&m<=5)||(n<=3&&m<=6)?min(8-m+(n<=2?0:0),n<=2&&m>5?2-n:9):-1},T1=(x,y)=>{let d=9;for(const[i,j]of[[0,0],[2,0],[-2,0],[0,2],[0,-2],[1.4,1.4],[-1.4,1.4],[1.4,-1.4],[-1.4,-1.4]])if(lv(x+i,y+j)<0)return 0;return 1};
     const CC=[[p.b,p.a,p.g,p.c],[p.a,p.b,p.g,p.c],[p.s,p.a,p.b,p.c],[p.c,p.a,p.g,p.b]],S=CC.map(([A,l,c,d])=>rule(r,r,(x,y)=>{if(lv(x,y)<0)return 0;if(!T1(x,y))return p.a==A?p.b:p.a;const n=abs(x)+abs(y),k=u*2.9;if(n<=u*.6)return p.k;if(star8(u*1.5)(x,y))return p.a;if(star8(u*2)(x,y))return p.k;if(star8(k)(x,y))return d;if(star8(k+1.5)(x,y))return p.k;const a=max(abs(x),abs(y)),b=min(abs(x),abs(y));if(abs(a-u*5.4)+b<=u*.7)return p.k;if(abs(a-u*5.4)+b<=u*1.7)return c;return A},p.k)),K=round(r*.5),sd=art(K,K,g=>{const s=max(3,round(u));[[K-2,p.k],[K-3,p.d==p.b?p.t:p.t],[K-3-s,p.a],[K-5-s,p.k],[K-6-s,p.b],[K-6-2*s,p.c]].forEach(([k,c])=>k>=0&&block(g,0,0,k,s,c))},0);
     const hx=wh?(n-1)/2:ceil(X/Px),hy=(rows-1)/2;clip(g,-Xf,-Yf,Xf,Yf,()=>{for(let i=-hx-.5;i<=hx+.6;i++)for(let j=-hy-.5;j<=hy+.6;j++)sd.lay(g,mir(i,Px),mir(j,P));for(let i=-hx;i<=hx;i++)for(let j=-hy;j<=hy;j++)S[(floor(abs(i))+floor(abs(j)+.6)*2)%4].lay(g,mir(i,Px),mir(j,P))})}
   else{ // red against green: great eight-pointed stars, stepped lozenges between
     const rows=wh?2:1,P=2*Yf/rows,n=wh?round(2*Xf/P):0,Px=wh?2*Xf/n:P,r=round(min(P,Px)*.47),pt=e=>{const k=r-e,a=k*.42;return quad([[k,0],[round(k*.72),round(a*.68)],[round(k*.72),round(k*.72)],[round(a*.68),round(k*.72)],[0,k]])};
     const S=[[p.b,p.d],[p.d,p.b],[p.c,p.d]].map(([A,D])=>art(r,r,g=>{[[0,p.k],[2,p.a],[5,p.k],[6,A]].forEach(([e,c])=>poly(g,pt(e),c));const K=round(r*.6);[[K,p.k],[K-2,p.a],[K-5,p.k],[K-6,D],[K-14,p.a],[K-16,p.g],[K-22,p.k],[K-24,p.c],[K-30,p.a],[K-33,p.b],[K-40,p.k],[K-43,p.a],[K-48,p.d]].forEach(([k,c])=>k>7&&block(g,0,0,k,5,c));nest(g,0,0,[[7,p.k],[6,p.a],[3,p.d]]);for(const s of[1,-1]){for(const t of[1,-1])nest(g,s*round(r*.53),t*round(r*.53),[[6,p.k],[5,p.a],[2,p.g]]);nest(g,s*round(r*.8),0,[[5,p.k],[4,p.a],[1,p.g]]);nest(g,0,s*round(r*.8),[[5,p.k],[4,p.a],[1,p.g]])}},0)),K=round(r*.46),dm=art(K+4,K+4,g=>[[K,p.k],[K-2,p.a],[K-4,p.k],[K-5,p.t2],[K-12,p.a],[K-14,p.c],[K-20,p.k],[K-22,p.a],[K-27,p.d]].forEach(([k,c])=>k>1&&block(g,0,0,k,4,c)),0);
     const hx=wh?(n-1)/2:ceil(X/Px),hy=(rows-1)/2,b=[knit(M.fl5,pots(p,p.a,p.c,p.d),p.k),knit(M.fl5,pots(p,p.b,p.a,p.d),p.k)];clip(g,-Xf,-Yf,Xf,Yf,()=>{for(let i=-hx-.5;i<=hx+.6;i++)for(let j=-hy-.5;j<=hy+.6;j++)dm.lay(g,mir(i,Px),mir(j,P));for(let i=-hx;i<=hx;i++)for(let j=-hy;j<=hy;j++){const cx=mir(i,Px),cy=mir(j,P);for(const s of[1,-1])for(const t of[1,-1]){b[0].lay(g,cx+s*round(r*.92),cy+t*round(r*.45));b[1].lay(g,cx+s*round(r*.45),cy+t*round(r*.92))}S[floor(abs(i)+abs(j)*2)%3].lay(g,cx,cy)}})}
   yield;twill(g,X,Y,.1);return}
  if(v==1){ // dragons in wrapped weft above, a straight strip of pile below
   const bt=20,ph=q.tall?72:round((2*Y)*.27),y1=Y-bt-ph,Xf=X-bt;B(g,-X,-Y,X,Y,p.k);barber(g,X,Y,3,6,p.a,p.b,p.k);band(g,X,Y,9,15,p.d);chain(g,X,Y,12,9,[p.a,p.c],p.k,2);band(g,X,Y,17,18,p.a);B(g,-Xf,-Y+bt,Xf,y1,p.g);
   const u=wh?6:4,DR=c=>art(11*u,8*u,g=>{const W=2*u-1,b=[[9,-6],[5,-6],[5,-2],[-5,-2],[-5,3],[-5,6],[-9,6],[-9,3]].map(([x,y])=>[x*u,y*u]),e=c==p.a?p.c:p.a;for(let x=-4;x<=4;x+=2)B(g,x*u-1,-4*u,x*u+1,-2*u,e);for(let y=-1;y<=3;y+=2)B(g,-7*u-1,y*u-1,-6*u,y*u+1,e);line(g,b,W,c,1);B(g,7*u,-8*u+2,9*u,-6*u,c);B(g,9*u,-6*u,11*u-2,-5*u,c);B(g,8*u,-6*u-1,8*u+1,-6*u,p.k);line(g,b.slice(1,6),1,c==p.a?p.b:p.a,1);for(const x of[-2,1,4])B(g,x*u-1,-u,x*u,2*u-2,c)},p.k),D=[p.b,p.a,p.c].map(DR);
   const top=-Y+bt,Hh=y1-top,rows=max(1,round(Hh/(wh?100:75))),rh=Hh/rows,cw=25*u,ll=[knit(M.fl5,pots(p,p.b,p.a,p.c),0),knit(M.tiny,pots(p,p.c,p.a),0),knit(M.tiny,pots(p,p.a,p.b),0),knit(M.bud,pots(p,p.s,p.a,p.c),0)],lz=rule(8,8,layers([[loz(1),p.k],[loz(3),p.a],[loz(6),p.b],[loz(8),p.a]]),p.k),lz2=rule(5,5,layers([[loz(1),p.k],[loz(3),p.c],[loz(5),p.a]]),p.k),N=ceil(X/cw)+1,dated=(i,j)=>j==rows-1&&i==(wh?1:q.tall?0:2);
   clip(g,-Xf,top,Xf,y1-1,()=>{if(q.tall)g.translate(cw/2,0);for(let j=0;j<rows;j++){const y=round(top+(j+.5)*rh);for(let i=-N;i<N;i++){const x=round((i+.5)*cw);if(wh&&abs(x)+10*u>Xf+4)continue;D[(j+(i<0?-i-1:i))%3].lay(g,x,y,0,i<0?1:-1)}
     for(let i=-N;i<=N;i++){const x=i*cw;for(const[a,b,k]of[[.2,-.38,0],[.32,-.36,1],[.44,-.38,3],[.2,.38,2],[.36,.37,0],[.55,.4,1],[.68,.38,3],[.8,-.4,0],[.66,-.42,2],[.12,-.12,1],[.13,.14,2]])for(const e of[1,-1])if(i*e>=0&&!(dated(i,j)&&b>.36&&a<.4&&e>0))ll[k].lay(g,x+e*round(a*cw),y+round(b*rh));lz.lay(g,x,y);for(const s of[-1,1])lz2.lay(g,x,y+s*round(rh*.33));if(dated(i,j))date1311(g,x+round(cw*.31),y+round(rh*.35),wh?2:1.5,p.a)}if(j)for(let x=0;x<Xf+(q.tall?cw:0);x+=6)for(const s of[1,-1]){const Z=round(top+j*rh);B(g,s*x-1,Z-1,s*x+1,Z-1,p.a);B(g,s*(x+3)-1,Z+1,s*(x+3)+1,Z+1,p.c)}}});twill(g,X,Y,.1);yield;
   // the pile strip, a plain rectangle with a perfectly straight top
   B(g,-Xf,y1,Xf,Y-bt,p.k);B(g,-Xf,y1+1,Xf,y1+3,p.a);B(g,-Xf,y1+5,Xf,Y-bt,p.d);const r=(ph-10)>>1,cy=y1+5+((ph-5)>>1),st=2*r+3,K=[[p.g,p.a,p.c],[p.a,p.g,p.b],[p.c,p.a,p.g]].map(([A,b,C])=>rule(r,r,layers([[loz(r*.12),p.k],[loz(r*.26),b],[star8(r*.44),C],[oct(r*.52),p.k],[star8(r*.74),A],[star8(r*.8),b],[oct(r-2),A==p.a?p.b:T(A,.05)],[oct(r),p.a]]),p.k)),Nn=wh?floor((Xf-r)/st):ceil(X/st),sw=wh?2*Xf/(2*Nn+1):st;
   clip(g,-Xf,y1+5,Xf,Y-bt,()=>{for(let i=-Nn;i<=Nn;i++)K[abs(i)%3].lay(g,mir(i,sw),cy);for(let i=-Nn-.5;i<=Nn+.6;i++)for(const s of[-1,1])dia(g,mir(i,sw),cy+s*(r-3),4,4,p.a)});yield;return}
  // two faces and a bridge between them
  const bw=wh?50:58,hx=wh?(X-(bw>>1)-1)>>1:134,hy=Y,c=cnv(2*hx+1,2*Y+1),b=c.getContext('2d');b.imageSmoothingEnabled=false;b.translate(hx+.5,Y+.5);
  {const X=hx,g=b;B(g,-X,-Y,X,Y,p.k);const m=round(26*z),bt=m+16;barber(g,X,Y,3,6,p.a,p.b,p.k);band(g,X,Y,9,9+m,p.a);const mid=9+(m>>1),R=round(m/2)-2,T1=[p.d,p.b].map(c=>rule(R,R,layers([[loz(1),p.a],[loz(3),c==p.d?p.b:p.d],[loz(R*.45),p.a],[star8(R*.6),c],[star8(R*.7),p.c],[loz(R-1),p.a],[loz(R),c]]),0));ring(g,X-mid,Y-mid,2*R+4,(g,x,y,i)=>T1[i%2].lay(g,x,y),0,1);ring(g,X-mid,Y-mid,2*R+4,(g,x,y)=>{for(const s of[-1,1])nest(g,x-R-2,y+s*(R-3),[[3,s>0?p.d:p.b],[1,p.a]])},g=>0,1);barber(g,X,Y,m+11,m+13,p.a,p.d,p.k);
    const Xf=X-bt,Yf=Y-bt;B(g,-Xf,-Yf,Xf,Yf,p.g);yield;const bo=[[p.b,p.a,p.d],[p.d,p.a,p.b],[p.a,p.b,p.d]].map(([a,b,c])=>knit(M.boteh,{A:a,B:T(a,a==p.a?-.05:.05),C:b,I:c,T:p.t2,K:p.k},0)),nx=max(2,round((2*Xf-4)/16)),ny=max(2,round((2*Yf-4)/21)),sx=(2*Xf-2)/nx,sy=(2*Yf-2)/ny;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=round(-Xf+1+(i+.5)*sx),y=round(-Yf+1+(j+.5)*sy);bo[(i+j)%3].lay(g,x,y);if(i&&j)B(g,round(x-sx/2),round(y-sy/2)-1,round(x-sx/2),round(y-sy/2)+1,p.t2)}yield}
  const F=[[p.b,p.a],[p.a,p.b]].map(([A,b])=>ros((bw>>1)-9,A,b,b,p.c,p.k,8)),bridge=x=>{const a=bw>>1,r=a-9,n=floor((Y-6)/(2*r+6)),s0=(2*Y-8)/(2*n+1);B(g,x-a,-Y,x+a,Y,p.k);B(g,x-a+3,-Y,x+a-3,Y,p.a);B(g,x-a+5,-Y,x+a-5,Y,p.d);for(let i=-n;i<=n;i++)F[abs(i)%2].lay(g,x,mir(i,s0));for(let i=-n-.5;i<=n+.6;i++)for(const s of[1,-1])dia(g,x+s*(r-3),mir(i,s0),2,2,p.c)};
  B(g,-X,-Y,X,Y,p.k);if(wh&&!q.tall){for(const s of[1,-1])g.drawImage(c,s*(X-hx)-hx-.5,-Y-.5);bridge(0)}else{const P=2*hx+1+bw;for(let i=-ceil(X/P);i<=ceil(X/P);i++){g.drawImage(c,i*P-hx-.5,-Y-.5);bridge(round((i+.5)*P))}}yield
 },v==1)}};

/* ================= 4. the white tent band of the Turkmen: knotted figures on a flat ribbed ground ================= */
/* tiles along both long edges, mirrored about the lengthwise axis; y runs from the edge inwards */
const edges=(g,X,Y,st,fn)=>{const n=ceil(X/st);for(const s of[1,-1]){g.save();g.scale(1,s);g.translate(0,-Y);for(let i=-n;i<=n;i++)fn(g,i*st,i);g.restore()}};
/* ram's horns on a common stem, square in the turns; opens to -y */
const horns=(s,w,c,k,stem=1)=>art(ceil(s)+w,ceil(s)+w,g=>{const q=l=>l.map(([x,y])=>[round(x*s),round(y*s)]);for(const e of[1,-1])line(g,q([[0,stem],[0,-.1],[e*.78,-.1],[e*.78,-.82],[e*.28,-.82],[e*.28,-.48]]),w,c,1)},k);
/* the small people of the Saryk band: cap, round face, raised arms, a skirt with its hem, two feet */
const person=bm(`......BB .....BBB .....AAA .....AIA .....AAA ......AA BB...AAA BB..AAAA .BBAAAAA ..BBAAAC ....AAAC ....AAAA ...AAACA ...AAAAC ..AAACAA ..AAAAAC .AAACAAA .AAAAAAA .CCCCCCC ...BB... ...BB... ..BBB...`,'h');
designs['turkmen-tent-band']={fa:'نوار آلاچیق ترکمن (آق‌یوپ)',en:'Turkmen tent band (ak yup)',from:'Turkmen Sahra',type:'turkmen-tent-band',like:['https://www.bidsquare.com/online-auctions/artemis-gallery/early-19th-c-saryk-tribe-textile-tent-band-1066263','https://collection.powerhouse.com.au/object/467442','https://collection.powerhouse.com.au/object/467441','https://collection.powerhouse.com.au/object/37196'],tone:['gold','ivory','ivory','brown'],
 dyes:[{k:'#22304F',f:'#6E2F20',g:'#D9C59B',t:'#E1CFA8',u:'#CDB88C',d:'#22304F',a:'#96402B',b:'#22304F',c:'#6A86B8',s:'#22304F',t2:'#96402B',i:'#EFE6D0'},
  {k:'#38271E',f:'#6A231F',g:'#E8DDC3',t:'#EFE6CF',u:'#DCD0B3',d:'#38271E',a:'#8A2D27',b:'#22304F',c:'#9B3058',s:'#38271E',t2:'#4C7064',i:'#F2EAD6'},
  {k:'#2B1B22',f:'#66203B',g:'#E8DDC3',t:'#EFE6CF',u:'#DCD0B3',d:'#22304F',a:'#9B3058',b:'#8A2D27',c:'#6E93AC',s:'#4C7064',t2:'#22304F',i:'#F2EAD6'},
  {k:'#38271E',f:'#38271E',g:'#E8DDC3',t:'#EFE6CF',u:'#DCD0B3',d:'#22304F',a:'#8A2D27',b:'#38271E',c:'#22304F',s:'#7A5A40',t2:'#7A5A40',i:'#F6F0E0'}],
 draw:function*(g,w,h,p,o){const v=o.v;yield*loom(g,w,h,o,1,function*(g,X,Y,q){yield*panels(g,X,Y,q,0,function*(g,X,Y){
  // the flat ground: ribs run the length of the band, the yarn is never quite even
  const R=rng(7);B(g,-X,-Y,X,Y,p.g);for(let y=-Y;y<=Y;y+=2)B(g,-X,y,X,y,R()<.3?p.t:T(p.g,-.018));for(let i=0;i<X/2;i++){const x=round((R()*2-1)*X),y=round((R()*2-1)*Y);B(g,x,y,x+20+floor(R()*60),y,p.u)}
  const eh=v==1?20:v==2?31:v==3?25:23,H=Y-eh-4,E=X-(X>400?46:34),dy=[p.a,p.b,p.c];
  // the two long borders
  if(v==0){edges(g,X,Y,20,(g,x,i)=>{for(let j=0;j<=10;j++){B(g,x-j-1,5+j,x-j+1,5+j+2,p.a);B(g,x+j-1,5+j,x+j+1,5+j+2,p.a)}nest(g,x,19,[[4,i%2?p.b:p.c],[1,p.i]]);nest(g,x+10,7,[[4,i%2?p.c:p.b],[1,p.i]])});for(const s of[1,-1]){B(g,-X,s*(Y-1)-1,X,s*(Y-1)+1,p.b);B(g,-X,s*(Y-eh),X,s*(Y-eh),p.b)}}
  if(v==1){const dg=art(9,8,g=>{B(g,-9,5,9,7,p.k);line(g,[[-4,6],[-4,-5],[5,-5],[5,1],[1,1]],3,p.k,1)},0);edges(g,X,Y,18,(g,x)=>{dg.lay(g,x,10);B(g,x+9,3,x+10,5,p.a)});for(const s of[1,-1])B(g,-X,s*(Y-1)-1,X,s*(Y-1)+1,p.a)}
  if(v==2){edges(g,X,Y,8,(g,x)=>{for(let j=0;j<6;j++)B(g,x+j-3,2+j,x+j-1,2+j,p.b)});edges(g,X,Y,24,(g,x,i)=>{for(let j=0;j<=12;j++){const c=[p.a,p.c,p.s,p.b][(i%4+4)%4];if(j>4)B(g,x-j+4,13+j,x+j-4,13+j,c)}for(let j=0;j<=12;j++){B(g,x-j-1,11+j,x-j+1,13+j,p.d);B(g,x+j-1,11+j,x+j+1,13+j,p.d)}});for(const s of[1,-1]){B(g,-X,s*(Y-10),X,s*(Y-10),p.b);B(g,-X,s*(Y),X,s*Y,p.b);B(g,-X,s*(Y-eh)-0,X,s*(Y-eh),p.b)}}
  if(v==3){for(const s of[1,-1])for(const[a,c]of[[0,p.k],[1,p.k],[3,p.a],[eh-4,p.a],[eh-2,p.k],[eh-1,p.k]])B(g,-X,s*(Y-a),X,s*(Y-a),c);edges(g,X,Y,16,(g,x,i)=>{for(let j=0;j<=8;j++){B(g,x-j-1,7+j,x-j+1,8+j,p.b);B(g,x+j-1,7+j,x+j+1,8+j,p.b)}nest(g,x,16,[[3,p.a],[0,p.i]]);nest(g,x+8,7,[[3,p.c],[0,p.i]])})}
  yield;
  clip(g,-E,-Y,E,Y,()=>{
   if(v==0){ // hooked lozenges in steps, and branching stems
    const N=max(1,floor((E-18)/100-.5)),P=(E-18)/(N+.5),r=round(H*.46),L=i=>{const A=i%2?p.b:p.a,b=i%2?p.a:p.b;return art(46,H+2,g=>{const h1=horns(round(H*.3),4,A,0),h2=horns(round(H*.24),4,b,0,.9);for(const s of[0,2])h1.lay(g,0,(s?1:-1)*(r+round(H*.27)),s);h2.lay(g,r*.68+round(H*.2)|0,0,1);h2.lay(g,-(r*.68+round(H*.2)|0),0,3);[[r,A],[r-4,p.i],[r-7,A],[r-14,p.c],[r-20,p.i],[r-22,b],[r-30,p.i],[r-33,A]].forEach(([k,c])=>{if(k>0)for(let a=0;a<=k;a+=4)B(g,-round((a)*.68)-1,-(k-a)-1,round(a*.68)+1,k-a+1,c)})},0)},S=[0,1].map(L);
    const an=[p.b,p.a].map((c,n)=>art(20,H+2,g=>{const e=n?p.c:p.a;line(g,[[0,-H+4],[0,H-4]],3,c);for(const s of[1,-1])for(const t of[1,-1]){for(let i=0;i<5;i++){const y=t*round(H*(.13+i*.17)),l=[15,12,15,11,8][i];line(g,[[0,y],[s*l,y],[s*l,y+t*round(H*.09)]],3,c,1);nest(g,s*l,y+t*round(H*.1),[[3,e],[0,p.i]])}}nest(g,0,0,[[9,c],[7,p.i],[5,e],[2,p.i]]);for(const t of[1,-1])nest(g,0,t*(H-5),[[5,e],[2,p.i]])},0));
    // two sections break the rhythm: rows of tiny people, side by side across the width, all facing one way along the band
    const pp=[[p.a,p.b,p.c],[p.b,p.a,p.c],[p.a,p.b,p.i]].map(([A,b,C])=>knit(person,{A,B:b,C,I:p.i},0)),folk=x=>{const n=floor((2*H-4)/19),st=(2*H-4)/n;for(const e of[0,1])for(let i=0;i<n-e;i++)pp[(i+e)%3].lay(g,x+(e?14:-14),mir(i-(n-1-e)/2,st),3)};
    for(let i=-N;i<=N;i++){const two=abs(i)==2;if(two)folk(i*P);else S[abs(i)%2].lay(g,i*P,0);for(const s of[1,-1])if(i*s>=0)an[abs(i)%2].lay(g,s*(abs(i)*P+P/2),0);if(!two)for(const s of[1,-1])for(const t of[1,-1])nest(g,i*P+s*28,t*round(H*.72),[[5,p.c],[3,p.i],[1,p.a]])}}
   if(v==1){ // a roll of pictures: each figure in its own section
    const P=196,zz=x=>{for(const[d,c]of[[-7,p.a],[0,p.k],[7,p.b]])lines(g,Array.from({length:2*ceil(H/8)+1},(_,j)=>{const y=(j-ceil(H/8))*8;return[x+d+(j%2?4:-4),max(-H,min(H,y))]}),[[3,c]],1)};
    const bud=(g,x,y,c,r=6)=>nest(g,x,y,[[r,p.k],[r-1,c],[r-3,p.i],[r-5,c]]);
    const F=[g=>{ // the amulet: a triangle with three drops at its base
       const a=round(H*.95),tri=(d,c)=>{const e=1-d/30;poly(g,[[-3-59*e,0],[-3+29*e,-a*e],[-3+29*e,a*e]],c)};tri(0,p.k);tri(1.5,p.a);tri(7,p.i);tri(8.5,p.b);tri(14,p.i);tri(15.5,p.a);nest(g,2,0,[[15,p.k],[13,p.i],[10,p.a],[6,p.i],[3,p.k]]);for(const y of[-1,1]){nest(g,16,y*round(a*.42),[[6,p.k],[4,p.i],[2,p.a]]);for(const t of[.3,.55,.8])nest(g,round(-62+88*t)-7,y*round(a*t+7),[[4,p.k],[3,p.c],[0,p.i]])}for(const y of[-1,0,1]){const Y0=y*round(a*.6);line(g,[[27,Y0],[42,Y0]],2,p.k);bud(g,49,Y0,y?p.b:p.a,9);line(g,[[58,Y0],[66,Y0]],1,p.k)}for(const y of[-1,1])bud(g,-52,y*round(a*.7),p.a,8)},
     g=>{ // a tree: straight trunk, level branches with buds
       B(g,-78,-3,72,3,p.k);B(g,-76,-1,70,1,p.a);for(let i=0;i<8;i++){const x=-62+i*18,l=round(H*[.92,.92,.84,.84,.7,.62,.46,.3][i]);for(const s of[1,-1]){line(g,[[x,0],[x,s*l]],3,p.k);for(let y=16;y<l-6;y+=13){line(g,[[x,s*y],[x+6,s*y]],2,p.k);B(g,x+5,s*y-1,x+7,s*y+1,i%2?p.b:p.a)}bud(g,x,s*l,[p.a,p.b,p.c][i%3],7)}}bud(g,78,0,p.c,10);for(const s of[1,-1])line(g,[[-78,0],[-84,s*10],[-84,s*22]],3,p.k,1)},
     g=>{ // ram's horns, curling out from a common stem
       const a=horns(min(52,round(H*.5)),7,p.a,p.k,.6),b=horns(round(H*.27),4,p.b,0,.6);a.lay(g,-34,0,3);a.lay(g,34,0,1);bud(g,0,0,p.b,15);nest(g,0,0,[[9,p.i],[6,p.a],[2,p.i]]);for(const s of[1,-1]){b.lay(g,0,s*round(H*.62),s>0?2:0);for(const t of[1,-1]){bud(g,t*40,s*round(H*.72),p.c,8);bud(g,t*70,s*round(H*.78),p.b,6)}bud(g,s*62,0,p.b,8)}},
     g=>{ // small flowers on short stems
       const f=[p.a,p.b,p.c].map(c=>ros(9,c,p.i,p.k,p.i,p.k,8));for(let i=0;i<4;i++)for(const s of[1,-1])for(let j=0;j<3;j++){const x=-66+i*42+(j%2)*10,y=s*round(H*(.16+j*.33));line(g,[[x-14,y],[x,y]],2,p.k);for(const t of[1,-1])line(g,[[x-12,y],[x-7,y+t*6]],2,p.t2);f[(i+j)%3].lay(g,x+2,y)}}],ord=[0,1,2,3];
    for(let i=-ceil(X/P);i<=ceil(X/P);i++){g.save();g.translate(i*P,0);if(i<0)g.scale(-1,1);F[ord[abs(i)%4]](g);g.restore();zz(i*P+P/2);zz(-i*P-P/2)}}
   if(v==2){ // creatures that look both ways, magenta silk, much open ground
    const P=106,u=max(1,H/84),a=[p.a,p.b].map((c,n)=>art(ceil(40*u),H+2,g=>{const S=(x0,y0,x1,y1,c)=>{for(const s of[1,-1]){const y=[y0,y1].map(y=>round(y*u*s)).sort((a,b)=>a-b);B(g,round(x0*u),y[0],round(x1*u),y[1],c)}};
      S(-9,0,9,46,c);S(-34,36,-9,46,c);S(-34,46,-22,66,c);S(-30,66,-24,70,c);S(-38,38,-34,42,c);S(-34,70,-28,70,c);S(9,8,24,14,c);S(9,24,24,30,c);S(9,40,24,46,c);S(22,40,26,49,c);S(22,24,26,32,c);S(22,8,26,16,c);S(-3,0,3,2,p.i);for(const y of[12,26,40])for(const s of[1,-1])nest(g,0,s*round(y*u),[[5,p.i],[3,n?p.c:p.s],[0,p.i]]);S(-29,52,-27,54,p.i);S(-23,38,-14,39,p.i);S(-23,43,-14,44,p.i);S(-19,40,-18,42,p.i)},p.k));
    const sg=[p.b,p.d,p.s,p.c].map((c,n)=>art(13,13,g=>{ // signs like letters, to be read with the band hanging: an H, a fork with arms, a forked figure, a hooked bar
      for(const q of[[[[-9,-7],[9,-7]],[[-9,7],[9,7]],[[0,-7],[0,7]]],[[[-3,0],[11,0]],[[-10,-8],[-3,-8],[-3,8],[-10,8]],[[-10,0],[-3,0]],[[8,0],[3,-6]],[[8,0],[3,6]]],[[[-5,0],[5,0]],[[-11,-7],[-4,0],[-11,7]],[[11,-7],[4,0],[11,7]],[[0,-6],[0,6]]],[[[-9,0],[10,0]],[[-3,-9],[-9,-9],[-9,9],[-3,9]],[[4,-6],[4,6]]]][n])line(g,q,3,c,1)},0));
    for(let i=-ceil(X/P)-1;i<=ceil(X/P);i++){const m=i<0?-i-1:i,s=i<0?-1:1,x=s*(m+.5)*P;a[m%3==2?1:0].lay(g,x,0,0,-s);}
    for(let i=-ceil(X/P);i<=ceil(X/P);i++){const m=abs(i),x=i*P;nest(g,x,0,[[11,p.k],[9,[p.s,p.c,p.b][m%3]],[5,p.i],[3,p.a]]);for(const s of[1,-1]){sg[m%4].lay(g,x,s*round(H*.4),0,i<0?-1:1);nest(g,x,s*round(H*.78),[[7,[p.c,p.s,p.d][m%3]],[4,p.i],[2,p.a]])}}}
   if(v==3){ // dense leaves and flowers, growing from the middle line like branches from a trunk
    const P=92,U=[0,1].map(n=>{const A=n?p.c:p.a,b=n?p.a:p.b;return art(48,H+1,g=>{for(const s of[1,-1]){for(let i=0;i<7;i++){const y=round(H*(.2+i*.105)),l=round([36,40,38,34,28,20,11][i]);for(const t of[1,-1]){const q=[[t*3,s*(y+9)],[t*l,s*(y-round(l*.3))]];line(g,q,7,p.k,1);line(g,q,5,i%2?p.s:A,1);line(g,[[t*6,s*(y+8)],[t*(l-3),s*(y-round((l-3)*.3))]],1,p.i,1)}}line(g,[[0,s*18],[0,s*round(H*.84)]],5,p.k);line(g,[[0,s*18],[0,s*round(H*.84)]],1,p.i);nest(g,0,s*round(H*.9),[[10,p.k],[8,b],[5,p.i],[3,A]])}
      for(const[k,c]of[[21,p.k],[19,p.i],[17,A],[12,p.i],[10,b],[5,p.i],[3,A]])block(g,0,0,k,3,c);for(const s of[1,-1])for(const t of[1,-1])nest(g,s*17,t*15,[[4,p.k],[3,p.i],[1,p.a]])},0)}),h2=[p.b,p.a].map(c=>horns(13,3,c,0,.8));
    const half=[p.b,p.s].map((c,n)=>art(20,30,g=>{for(const[k,f]of[[19,p.k],[17,c],[12,p.i],[10,n?p.a:p.c],[5,p.i],[3,p.k]])for(let j=0;j<=k*1.3;j++){const e=round((k-j/1.3)/3)*3;B(g,-e,j-28,e,j-28,f)}},0));
    B(g,-X,-1,X,1,p.k);for(let i=-ceil(X/P);i<=ceil(X/P);i++){U[abs(i)%2].lay(g,i*P,0);for(const s of[1,-1]){const x=i*P+P/2;half[(abs(i+.5)-.5)%2].lay(g,x,s*(H-28)+(s>0?0:0)*1,s>0?2:0);h2[(abs(i+.5)-.5)%2].lay(g,x,s*round(H*.4),s>0?2:0);nest(g,x,s*round(H*.17),[[6,p.k],[4,p.i],[2,p.a]])}nest(g,i*P+P/2,0,[[7,p.k],[5,p.a],[2,p.i]])}}
  });yield;
  // the ends: groups of cross stripes, then the knotted fringe
  for(const s of[1,-1]){const S=(a,b,c)=>B(g,min(s*(E+a),s*(E+b)),-Y,max(s*(E+a),s*(E+b)),Y,c);const w0=X-E;S(0,w0,p.g);for(const[a,b,c]of[[0,2,p.k],[4,8,p.a],[10,11,p.k],[13,15,v==0?p.c:p.b],[17,18,p.k],[20,22,p.a]])S(a,b,c);for(let y=-Y+2;y<=Y;y+=7){B(g,min(s*(E+25),s*X),y,max(s*(E+25),s*X),y+3,p.u);B(g,min(s*(E+27),s*(E+30)),y-1,max(s*(E+27),s*(E+30)),y+4,p.k)}}
 },2)})}};

/* ================= 5. the shaggy julkhyr: strips sewn side by side, long wool falling one way ================= */
/* long pile: every tuft takes the dye below its root and hangs over the next row */
const shag=function*(g,len=9,am=.2,seed=3){yield;const c=g.canvas,W=c.width,H=c.height,r=c.getContext('2d'),im=r.getImageData(0,0,W,H),s=new Uint8ClampedArray(im.data),d=im.data,R=rng(seed);for(let y=-len,m=0;y<H;y+=3,m++)for(let x=0;x<W;x+=2){if(!x&&m%40==39)yield;const X=min(W-1,x+floor(R()*2)),Y=max(0,min(H-1,y+floor(R()*4))),i=(Y*W+X)*4,l=len-3+floor(R()*5),v=(R()-.5)*am,q=R()<.3?1:0,dr=R()<.5?0:R()<.5?1:-1;for(let k=0;k<l;k++){const yy=Y+k,xx=x+(k>l*.5?dr:0);if(yy>=H||xx<0)continue;const f=1+v+(k/l-.62)*.36-(k==0?.12:0);for(let e=0;e<=1-q;e++){if(xx+e>=W)continue;const j=(yy*W+xx+e)*4;d[j]=s[i]*f;d[j+1]=s[i+1]*f;d[j+2]=s[i+2]*f}}}r.putImageData(im,0,0)};
designs['julkhyr']={fa:'جل‌خرس',en:'Julkhyr (bear-skin rug)',from:'Samarkand and Nurata',type:'julkhyr',like:['https://warpandweft.club/portfolio-item/afghanistan-central-asia-item-37/','https://knightsantiques.co.uk/1167848/antique-uzbek-julkyrs-dschulchir-yurt-rug-woven-in-4-strips-circa-190020/','https://www.christopherleggeorientalcarpets.com/products/view/vintage-dulchir-julkhyr/',null],tone:['brown','orange','blue','brown'],
 dyes:[{k:'#231C18',f:'#4A3527',g:'#4A3527',t:'#5A4332',u:'#3C2A1F',d:'#22305A',a:'#E6DCC4',b:'#C8682E',c:'#2F4F7F',s:'#231C18',t2:'#8A6A4A',i:'#EFE6D0'},
  {k:'#2A1D16',f:'#5E2A1C',g:'#4A3527',t:'#5A4332',u:'#3C2A1F',d:'#22305A',a:'#E6DCC4',b:'#A5352B',c:'#C8682E',s:'#C99A3C',t2:'#C99A3C',i:'#EFE6D0'},
  {k:'#1D1A24',f:'#22305A',g:'#2A3F75',t:'#34498A',u:'#22345F',d:'#22305A',a:'#E6DCC4',b:'#A5352B',c:'#C8682E',s:'#4F7A78',t2:'#4F7A78',i:'#EFE6D0'},
  {k:'#231714',f:'#5E2A20',g:'#4A3527',t:'#5A4332',u:'#3C2A1F',d:'#22305A',a:'#E6DCC4',b:'#96312A',c:'#C99A3C',s:'#22305A',t2:'#C8682E',i:'#EFE6D0'}],
 draw:function*(g,w,h,p,o){const v=o.v;yield*loom(g,w,h,o,1,function*(g,X,Y,q){const R=rng(v+3),wh=whole(X,Y)&&!q.tall;
  // undyed wool: natural streaks, lighter and darker
  const streak=(y0,y1,c,am=.05)=>{B(g,-X,y0,X,y1,c);for(let y=y0;y<=y1;y+=2)for(let x=-X;x<X;){const l=14+floor(R()*60);if(R()<.6)B(g,x,y,min(X,x+l),y+1,T(c,round((R()-.5)*am*100)/100));x+=l}};
  const strip=(y0,y1,sh,f)=>clip(g,-X,y0,X,y1,()=>{g.save();g.translate(sh,0);f();g.restore()}),seam=y=>{B(g,-X,y,X,y+1,p.k)};
  if(v==0){const bw=round(Y*.2),H=Y-bw;streak(-Y,Y,p.d,.04);streak(-H,H,p.g,.08);const P=wh?152:140,A=round(P*.44),Q=round(H*.46),C=[p.a,p.b,p.c,p.a,p.s,p.c,p.b];
    for(const s of[1,-1])strip(s>0?1:-H,s>0?H:-1,s>0?6:-6,()=>{for(let i=-ceil(X/P)-1;i<=ceil(X/P)+1;i++)for(const[y,x,n]of[[0,i*P,abs(i)*2],[s*H,i*P,abs(i)*2+3],[s*round(H/2),(i+.5)*P,floor(abs(i+.5))*3+1+(s>0?0:4)]]){const c=C[n%7];dia(g,x,y,A,Q,T(p.g,-.07));dia(g,x,y,A-3,Q-3,c);dia(g,x,y,round(A*.58),round(Q*.58),T(c,c==p.s?.1:-.09));dia(g,x,y,round(A*.42),round(Q*.42),c==p.a?p.c:c==p.s?p.a:p.a);dia(g,x,y,round(A*.18),round(Q*.18),c==p.b?p.s:p.b)}});
    seam(0);seam(-H);seam(H);yield*shag(g,10,.24)}
  if(v==1){streak(-Y,Y,p.g,.08);const S=Y/2,P=round(S*2.02),r=round(S*.93),C=[[p.b,p.a,p.d],[p.c,p.d,p.a],[p.d,p.a,p.b],[p.s,p.b,p.d]];
    yield;const G=C.map(([A,b,D],n)=>rule(r,r,(x,y)=>{const u=max(4,round(r/14)),a=floor((abs(x)+u/2)/u)*u,b0=floor((abs(y)+u/2)/u)*u,m=max(a,b0),s=a+b0;if(m>r||s>r*1.42)return 0;if(m>r-u-1||s>r*1.42-u)return p.k;if(m>r-2.4*u||s>r*1.42-2*u)return p.a;if(m>r-3*u||s>r*1.42-3*u)return p.k;const X0=abs(x),Y0=abs(y);if(loz(r*.07)(x,y))return A;if(loz(r*.17)(x,y))return b;if(loz(r*.24)(x,y))return p.k;if(star8(r*.46)(x,y))return D;if(star8(r*.55)(x,y))return b;if(star8(r*.6)(x,y))return p.k;return s>r*1.16||m>r*.86?n==3?p.c:p.s==A?p.b:p.s:A},0)),cx=rule(9,9,layers([[loz(3),p.a],[loz(6),p.b],[loz(9),p.c]]),p.k);
    [[-Y,-S-1,-S,3,.0],[-S,-1,-S,-3,1],[0,S-1,S,2,1],[S,Y,S,-3,0]].forEach(([y0,y1,cy,sh],n)=>strip(round(y0),round(y1),sh,()=>{for(let i=-ceil(X/P)-1;i<=ceil(X/P)+1;i++){G[(abs(i)+(cy>0?2:0))%4].lay(g,i*P,round(cy)+(n%2?1:-2));}for(let i=-ceil(X/P)-1;i<=ceil(X/P);i++)for(const e of[-1,1])cx.lay(g,round((i+.5)*P),round(cy+e*S*.98))}));seam(0);seam(round(-S));seam(round(S));yield*shag(g,8,.18)}
  if(v==2){const bw=round(Y*.19),H=Y-bw;streak(-Y,Y,p.g,.03);const nb=wh?4:3,bh=H/nb,P=84;for(const s of[1,-1])strip(s>0?1:-H,s>0?H:-1,s>0?4:-3,()=>{for(let i=-ceil(X/P)-1;i<=ceil(X/P)+1;i++)for(let j=0;j<nb;j++){const od=abs(i)%2,c=od?(j%2?p.c:p.s):(j%2?p.d:p.a),x=i*P,y=s*(j+.5)*bh,e=round(bh/2);B(g,x-P/2,round(y)-e,x+P/2,round(y)+e,p.k);B(g,x-P/2+1,round(y)-e+1,x+P/2-1,round(y)+e-1,c);dia(g,x,round(y),P/2-2,e-2,p.k);dia(g,x,round(y),P/2-5,e-4,p.b);dia(g,x,round(y),round(P*.2),round(e*.4),T(p.b,.07));dia(g,x,round(y),round(P*.08),round(e*.18),p.k)}});seam(0);seam(-H);seam(H);yield*shag(g,9,.2)}
  if(v==3){ // stepped lozenges with ram's horns in two strips, black and white snakes round the edge
    const bw=30,H=Y-bw,Xh=X-bw;B(g,-X,-Y,X,Y,p.k);band(g,X,Y,0,3,p.d);wander(g,X,Y,14,15,26,[[7,p.a]]);band(g,X,Y,bw-4,bw-1,p.d);
    clip(g,-Xh,-H,Xh,H,()=>{streak(-H,H,p.g,.08);const P=wh?round(2*Xh/3):226,r=round(H*.93),C=[[p.b,p.d],[p.d,p.b]];for(const s of[1,-1]){g.save();g.beginPath();g.rect(-X,s>0?.5:-H-.5,2*X,H);g.clip();g.translate(0,0);for(let i=-ceil(X/P)-1;i<=ceil(X/P)+1;i++){const x=i*P+(s>0?3:-3),[A,D]=C[abs(i)%2],K=round(P*.47),lz=(e,c,u=9)=>{for(let a=0;a<=K-e;a+=u)B(g,x-a-4,-round((K-e-a)*r/K)-4,x+a+4,round((K-e-a)*r/K)+4,c)};lz(0,p.k);lz(4,p.a);lz(11,p.k);lz(14,A);lz(40,p.c);lz(46,p.k);lz(49,D);const hn=horns(round(r*.24),7,p.a,p.k,.1);hn.lay(g,x,-round(r*.36),0);hn.lay(g,x,round(r*.36),2);nest(g,x,0,[[34,p.k],[31,p.a],[25,p.t2],[17,p.k],[14,p.a],[7,A]],r/K);
       for(const t of[1,-1]){const X0=x+t*P/2;if(abs(X0)+r*.24>Xh)continue;const h3=horns(round(r*.2),6,p.c,p.k,.6);h3.lay(g,X0,s*(H-round(r*.22)),s>0?0:2);nest(g,X0,s*round(r*.52),[[9,p.k],[7,p.a],[4,p.t2]])}}g.restore()}seam(0)});yield*shag(g,8,.2)}
  yield})}};

/* ================= felts: drawn with soft wool, then rolled ================= */
let fleece=0;/* lie of the fibres, one closed sheet of 256 */
const wool=()=>{if(fleece)return fleece;const n=256,c=cnv(n,n),b=c.getContext('2d',{willReadFrequently:true}),R=rng(21);b.fillStyle='#808080';b.fillRect(0,0,n,n);b.lineWidth=1;for(let i=0;i<5200;i++){const x=R()*n,y=R()*n,a=R()*TAU,l=5+R()*13,e=(R()-.5)*9;b.strokeStyle=R()<.5?`rgba(255,255,255,${.1+R()*.22})`:`rgba(0,0,0,${.1+R()*.2})`;for(const X of[x-n,x,x+n])for(const Y of[y-n,y,y+n]){if(X<-20||Y<-20||X>n+20||Y>n+20)continue;b.beginPath();b.moveTo(X,Y);b.quadraticCurveTo(X+cos(a)*l*.5-sin(a)*e,Y+sin(a)*l*.5+cos(a)*e,X+cos(a)*l,Y+sin(a)*l);b.stroke()}}
 const d=b.getImageData(0,0,n,n).data,L=new Float32Array(n*n);for(let i=0;i<n*n;i++)L[i]=1+(d[i*4]-128)/128*.3;const w=()=>{const q=16,m=Array.from({length:q*q},()=>R()*2-1),o=new Float32Array(n*n),s=t=>t*t*(3-2*t);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const u=x/16,v=y/16,i=floor(u),j=floor(v),a=s(u-i),b=s(v-j),g=(i,j)=>m[(j%q)*q+i%q];o[y*n+x]=(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b}return o};return fleece={L,dx:w(),dy:w()}};
/* fn draws in units round the centre; wb: how far a contour strays, fz: how far single fibres do */
function*felt(g,w,h,o,p,fn,up,wb=1.3,fz=1.1){const S=2,tn=h>w&&!up,W=tn?h:w,H=tn?w:h,cx=tn?o.cy:up&&h>w?w/2:o.cx,cy=up&&h>w?o.cy:H/2,nx=ceil(W*S),ny=ceil(H*S),c=cnv(nx,ny),b=c.getContext('2d',{willReadFrequently:true});b.scale(S,S);b.translate(cx,cy);b.lineCap=b.lineJoin='round';const X=max(cx,W-cx),Y=max(cy,H-cy);b.fillStyle=p.k;b.fillRect(-X-1,-Y-1,2*X+2,2*Y+2);yield*fn(b,X,Y,{L:o.L,tall:h>w});yield;
 const F=wool(),im=b.getImageData(0,0,nx,ny),s=new Uint32Array(im.data.buffer.slice(0)),d=im.data,s8=new Uint8Array(s.buffer);let z=2463534242;yield;
 for(let y=0;y<ny;y++){for(let x=0;x<nx;x++){const q=((y&255)<<8)|(x&255),r=((y*3+91&255)<<8)|(x*3+37&255);z^=z<<13;z^=z>>>17;z^=z<<5;const e=(z&255)/255-.5,f=(z>>8&255)/255-.5;let X=x+(F.dx[q]*wb+F.dx[r]*.5*wb+e*fz)*S|0,Y=y+(F.dy[q]*wb+F.dy[r]*.5*wb+f*fz)*S|0;X=X<0?0:X>=nx?nx-1:X;Y=Y<0?0:Y>=ny?ny-1:Y;const i=(Y*nx+X)*4,j=(y*nx+x)*4,l=F.L[q]*(1+F.dx[((y>>1&255)<<8)|(x>>1&255)]*.035);d[j]=min(255,s8[i]*l);d[j+1]=min(255,s8[i+1]*l);d[j+2]=min(255,s8[i+2]*l)}if(y%110==109)yield}
 b.putImageData(im,0,0);g.save();if(tn)g.transform(0,1,1,0,0,0);g.drawImage(c,0,0,nx/S,ny/S);g.restore();yield}
const box=(g,X,Y,r,c)=>{g.beginPath();g.roundRect(-X,-Y,2*X,2*Y,r);g.fillStyle=c;g.fill()};
const S$=(g,c,w,fn)=>{g.beginPath();fn(g);g.strokeStyle=c;g.lineWidth=w;g.stroke()};
const F$=(g,c,fn)=>{g.beginPath();fn(g);g.fillStyle=c;g.fill()};
const rhomb=(g,x,y,a,b,c)=>F$(g,c,g=>{g.moveTo(x-a,y);g.lineTo(x,y-b);g.lineTo(x+a,y);g.lineTo(x,y+b);g.closePath()});
/* tiles round a frame, free of the knot grid */
const round4=(g,X,Y,st,fn,co)=>{for(let s=0;s<4;s++){const l=s%2?Y:X,d=s%2?X:Y,n=max(2,round(2*l/st));g.save();g.rotate(s*PI/2);for(let i=co?1:0;i<n;i++)fn(g,-l+i*2*l/n,-d,i,2*l/n);if(co)co(g,-l,-d);g.restore()}};
/* the wild goat: a long flat body, a small head, short straight legs, long horns swept back. About 100 long, faces right */
const goat=(g,x,y,s,c,eye,dir=1)=>{g.save();g.translate(x,y);g.scale(s*dir,s);
 F$(g,c,g=>{g.moveTo(-47,-12);g.bezierCurveTo(-30,-19,4,-13,18,-17);g.bezierCurveTo(27,-20,31,-29,34,-37);g.bezierCurveTo(37,-43,45,-42,49,-37);g.lineTo(57,-31);g.bezierCurveTo(59,-28,55,-26,51,-27);g.bezierCurveTo(46,-27,43,-24,41,-17);g.bezierCurveTo(39,-7,37,0,31,4);g.bezierCurveTo(14,8,-20,3,-37,6);g.bezierCurveTo(-47,6,-51,-4,-47,-12)});
 for(const[a,b,k]of[[-43,-6,0],[-31,-4,1],[21,-3,0],[32,-6,1]])F$(g,c,g=>{g.moveTo(a-4,b);g.lineTo(a+5,b);g.lineTo(a+2.6,29);g.lineTo(a+4,32);g.lineTo(a-3,32);g.lineTo(a-2.4,20)});
 S$(g,c,4,g=>{g.moveTo(-47,-9);g.quadraticCurveTo(-54,-13,-54,-20)});S$(g,c,2.6,g=>{g.moveTo(52,-27);g.lineTo(50,-19)});S$(g,c,3,g=>{g.moveTo(37,-40);g.lineTo(30,-41)});
 // the two horns, thick at the root
 for(const[a,b,e,f]of[[0,0,0,0],[4,-1,8,-7]]){const q=bez(40+a,-41+b,34+a,-72+f,-4+e,-76+f,-22+e,-44+f*.6);for(let i=0;i<q.length-1;i++)S$(g,c,4.6-3*i/q.length,g=>{g.moveTo(...q[i]);g.lineTo(...q[i+1])})}
 dot(g,45,-35.5,1.8,eye);g.restore()};
const bez=(a,b,c,d,e,f,x,y,n=16)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*u*a+3*u*u*t*c+3*u*t*t*e+t*t*t*x,u*u*u*b+3*u*u*t*d+3*u*t*t*f+t*t*t*y]});
const bird=(g,x,y,s,c,eye,dir=1)=>{g.save();g.translate(x,y);g.scale(s*dir,s);F$(g,c,g=>{g.moveTo(-22,-8);g.lineTo(-20,2);g.bezierCurveTo(-12,8,4,9,9,1);g.bezierCurveTo(12,-3,11,-7,14,-8);g.lineTo(20,-9);g.lineTo(14,-13);g.bezierCurveTo(9,-17,3,-13,3,-7);g.bezierCurveTo(-4,-9,-12,-2,-22,-8)});for(const a of[-3,2])S$(g,c,1.6,g=>{g.moveTo(a,5);g.lineTo(a,13);g.lineTo(a+3,13)});dot(g,9,-10.5,1.3,eye);g.restore()};
/* a stem with pairs of round leaves */
const herb=(g,x,y,H,n,c,fl,lw=2.6)=>{S$(g,c,lw,g=>{g.moveTo(x,y);g.lineTo(x,y-H)});for(let i=0;i<n;i++)for(const s of[1,-1]){const Y=y-H*(.2+.62*i/n),l=H*(.2-.028*i)+2;S$(g,c,lw*.8,g=>{g.moveTo(x,Y);g.lineTo(x+s*l*.7,Y-l*.5)});F$(g,c,g=>g.ellipse(x+s*l*1.05,Y-l*.75,l*.42,l*.3,s*-.6,0,TAU))}if(fl){for(let i=0;i<5;i++)dot(g,x+cos(i*TAU/5-PI/2)*lw*2,y-H-lw*1.6+sin(i*TAU/5-PI/2)*lw*2,lw*1.35,fl[0]);dot(g,x,y-H-lw*1.6,lw*1.1,fl[1])}else F$(g,c,g=>g.ellipse(x,y-H-lw,lw*1.3,lw*2.2,0,0,TAU))};
/* the hem of Kermanshah: strands of coloured wool in lozenges, zigzag and triangles. Returns its width */
const strands=(g,X,Y,p,z=1,gd=p.g,cs)=>{const[A,b,C]=cs||[p.b,p.a,p.s],e=7*z;box(g,X,Y,9,p.d);box(g,X-e,Y-e,6,gd);S$(g,A,2.6*z,g=>g.roundRect(-X+e+2,-Y+e+2,2*(X-e-2),2*(Y-e-2),5));const m1=e+11*z;
 round4(g,X-m1,Y-m1,15*z,(g,x,y,i)=>{const a=7*z;S$(g,i%2?b:A,2.2*z,g=>{g.moveTo(x-a,y);g.lineTo(x,y-a*.85);g.lineTo(x+a,y);g.lineTo(x,y+a*.85);g.closePath()});rhomb(g,x,y,2.6*z,2.6*z,i%2?A:C)});const m2=e+23*z;S$(g,C,1.8*z,g=>g.rect(-X+m2-4*z,-Y+m2-4*z,2*(X-m2+4*z),2*(Y-m2+4*z)));
 for(const[c,w]of[[A,3*z]]){const q=zig(X-m2,Y-m2,8*z,9*z);S$(g,c,w,g=>{q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath()})}const m3=e+34*z;S$(g,b,2.2*z,g=>g.rect(-X+m3,-Y+m3,2*(X-m3),2*(Y-m3)));round4(g,X-m3,Y-m3,12*z,(g,x,y,i,s)=>F$(g,i%3==1?C:i%3?A:b,g=>{const X0=x+s/2;g.moveTo(X0-4.6*z,y);g.lineTo(X0,y+8.5*z);g.lineTo(X0+4.6*z,y);g.closePath()}));return m3+10*z};
/* felts side by side where the sheet is long */
const lay$=function*(g,X,Y,q,pw,fn){if(whole(X,Y)&&!q.tall){yield*fn(X,Y,0);return}if(q.tall){const H=min(Y,125),n=ceil(Y/H/2);for(let i=-n;i<=n;i++){g.save();g.translate(0,i*2*H);yield*fn(X,H,i);g.restore();yield}return}const n=ceil((X-pw/2)/pw);for(let i=-n;i<=n;i++){g.save();g.translate(i*pw,0);yield*fn(pw/2,Y,i);g.restore();yield}};

designs['kermanshah-namad']={fa:'نمد کرمانشاه',en:'Kermanshah felt',from:'Kermanshah and Kerend',type:'kermanshah-namad',like:['https://rugtherock.com/blogs/magazine/namad-persian-felt-rugs','https://iranhamsafar.com/culture-and-history/2570/','https://rugtherock.com/blogs/magazine/namad-persian-felt-rugs','https://rugtherock.com/blogs/magazine/namad-persian-felt-rugs'],tone:['ivory','brown','ivory','ivory'],
 dyes:[{k:'#25201D',f:'#5B402C',g:'#DDD0B3',t:'#E6DBC2',u:'#CFC09F',d:'#5B402C',a:'#9C332B',b:'#5B402C',c:'#25201D',s:'#56693F',t2:'#56693F',i:'#EAE3D3'},
  {k:'#25201D',f:'#4A3322',g:'#5B402C',t:'#684B35',u:'#4C3524',d:'#25201D',a:'#9C332B',b:'#DDD0B3',c:'#25201D',s:'#7B8C5A',t2:'#56693F',i:'#EAE3D3'},
  {k:'#25201D',f:'#6E2A22',g:'#DDD0B3',t:'#E6DBC2',u:'#CFC09F',d:'#25201D',a:'#9C332B',b:'#5B402C',c:'#25201D',s:'#56693F',t2:'#56693F',i:'#EAE3D3'},
  {k:'#25201D',f:'#3F4E2D',g:'#DDD0B3',t:'#E6DBC2',u:'#CFC09F',d:'#56693F',a:'#9C332B',b:'#5B402C',c:'#25201D',s:'#56693F',t2:'#56693F',i:'#EAE3D3'}],
 draw:function*(g,w,h,p,o){const v=o.v;yield*felt(g,w,h,o,p,function*(g,X,Y,q){const wh=whole(X,Y)&&!q.tall,z=wh?1.25:q.tall?.6:.82;
  // loose wool in the ground: patches a little lighter or darker
  const cloud=(X,Y)=>{const R=rng(5);g.save();g.beginPath();g.rect(-X,-Y,2*X,2*Y);g.clip();for(let i=0;i<X*Y/160;i++){g.globalAlpha=.35;F$(g,R()<.5?p.t:p.u,g=>g.ellipse((R()*2-1)*X,(R()*2-1)*Y,8+R()*22,3+R()*6,R()*PI,0,TAU))}g.restore()};
  // on an upright sheet the goats follow one another downwards
  if(q.tall&&(v==0||v==3)){const m=strands(g,X,Y,p,z),Xf=X-m,Yf=Y-m;cloud(Xf,Yf);yield;const s=Xf*2/124,P=112*s,n=ceil(Y/P);g.save();g.beginPath();g.rect(-Xf,-Yf,2*Xf,2*Yf);g.clip();for(let i=-n;i<=n;i++){const y=i*P,d=v==3&&i&1?-1:1;herb(g,-3*s*d,y+53*s,19*s,2,p.s,[p.a,p.i],1.6*s);goat(g,-3*s*d,y+22*s,s,[p.b,p.c,v?p.b:p.a][abs(i)%3],p.i,d);bird(g,-42*s*d,y-34*s,s*.55,p.a,p.i,d)}g.restore();yield;return}
  if(v==0){const m=strands(g,X,Y,p,z),Xf=X-m,Yf=Y-m;cloud(Xf,Yf);yield;const n=wh?1:max(1,round((2*Xf/186-1)/2)),P=2*Xf/(2*n+1),s=min(P*(wh?.0062:.0068),Yf*2/118),C=[p.c,p.b,p.a],y0=Yf*(wh?.34:.38);g.save();g.beginPath();g.rect(-Xf,-Yf,2*Xf,2*Yf);g.clip();for(let i=-n;i<n;i++)herb(g,(i+.5)*P+(wh?-1.5:3)*s,y0+31*s,(wh?50:58)*s,3,p.s,0,2*s);if(wh)for(const e of[-2,-1,0,1,2])herb(g,e*P*.5,Yf-6,26*s,2,p.s,[p.a,p.i],1.7*s);for(let i=-n;i<=n;i++)goat(g,i*P-4*s,y0,s,C[((i+1)%3+3)%3],p.i);for(let i=-n;i<=n;i++){const x=i*P;bird(g,x-22*s,-Yf*.74,s*(wh?.95:.62),[p.a,p.c,p.b][((i+1)%3+3)%3],p.i)}g.restore();yield}
  if(v==1)yield*lay$(g,X,Y,q,246,function*(X,Y){const m=strands(g,X,Y,p,z,p.g,[p.b,p.a,p.s]),Xf=X-m,Yf=Y-m;cloud(Xf,Yf);const r=min(Yf,Xf)*(wh?.52:q.tall?.44:.5);
    // the ram's horns above and below the flower
    for(const s of[1,-1])for(const e of[1,-1]){const u=r/60;S$(g,p.b,8*u,g=>{g.moveTo(0,s*50*u);g.bezierCurveTo(e*4*u,s*86*u,e*34*u,s*96*u,e*40*u,s*78*u);g.bezierCurveTo(e*43*u,s*66*u,e*27*u,s*62*u,e*25*u,s*72*u)});dot(g,e*26*u,s*73*u,5*u,p.a)}
    for(const e of[1,-1])for(const s of[1,-1]){const u=r/60;S$(g,p.b,8*u,g=>{g.moveTo(e*52*u,0);g.bezierCurveTo(e*100*u,s*2*u,e*120*u,s*30*u,e*102*u,s*37*u);g.bezierCurveTo(e*88*u,s*40*u,e*84*u,s*26*u,e*95*u,s*24*u)});dot(g,e*96*u,s*25*u,5*u,p.s)}
    const N=16;dot(g,0,0,r*1.03,p.c);for(let i=0;i<N;i++){g.save();g.rotate(i*TAU/N);g.beginPath();petal(g,r,r*.24,r*.16);g.fillStyle=i%2?p.i:p.a;g.fill();g.beginPath();petal(g,r*.8,r*.1,r*.36);g.fillStyle=i%2?p.a:p.i;g.fill();g.restore()}dot(g,0,0,r*.36,p.c);for(let i=0;i<8;i++){g.save();g.rotate((i+.5)*TAU/8);petal(g,r*.31,r*.075,r*.06);g.fillStyle=i%2?p.b:p.s;g.fill();g.restore()}dot(g,0,0,r*.1,p.a);dot(g,0,0,r*.045,p.i);yield;
    // a sparrow and a small lotus in every corner
    for(const e of[1,-1])for(const s of[1,-1]){const k=wh?1.5:q.tall?.65:.8,x=e*(Xf-34*k),y=s*(Yf-24*k)+4*k;if(s<0)bird(g,x,y,k,p.a,p.i,-e);else{for(const[a,c]of[[-1.05,p.s],[1.05,p.s],[-.6,p.i],[.6,p.i],[0,p.a]]){g.save();g.translate(x,y+10*k);g.rotate(-PI/2+a);petal(g,26*k,6*k);g.fillStyle=c;g.fill();g.restore()}}}yield});
  if(v==2)yield*lay$(g,X,Y,q,262,function*(X,Y,i){const m=strands(g,X,Y,p,z,p.g,[p.b,p.a,p.b]),Xf=X-m,Yf=Y-m;cloud(Xf,Yf);yield;const s=min(Xf*2/122,Yf*2/112),d=abs(i)%2?-1:1,y=Yf*.42;const gx=wh?7:-2;if(wh)herb(g,-74*s*d,y+31*s,54*s,3,p.s,[p.a,p.i],1.7*s);herb(g,(wh?74:46)*s*d,y+31*s,(wh?40:30)*s,3,p.s,0,1.7*s);goat(g,gx*s*d,y,s,i%2?p.b:p.c,p.i,d);bird(g,-24*s*d,-Yf+22*s*.6+3*s,s*.62,p.a,p.i,d);
    herb(g,(gx-3)*s*d,y+31*s,18*s,2,p.s,[p.a,p.i],1.5*s);yield});
  if(v==3){const m=strands(g,X,Y,p,z,p.g,[p.b,p.a,p.s]),Xf=X-m,Yf=Y-m;cloud(Xf,Yf);yield;const P=wh?Xf*2:430,n=wh?0:ceil(X/P);g.save();g.beginPath();g.rect(-Xf,-Yf,2*Xf,2*Yf);g.clip();
    const tree=(x,s)=>{const b=Yf*.94;S$(g,p.s,5*s,g=>{g.moveTo(x,b);g.lineTo(x,-Yf*.2)});for(let i=0;i<5;i++)for(const e of[1,-1]){const y=b-14*s-i*17*s;S$(g,p.s,2.4*s,g=>{g.moveTo(x,y);g.quadraticCurveTo(x+e*12*s,y-2*s,x+e*18*s,y-10*s)});F$(g,p.s,g=>g.ellipse(x+e*21*s,y-14*s,4*s,7.5*s,e*.6,0,TAU))}const r=Yf*.4,y=-Yf*.5;dot(g,x,y,r,p.s);dot(g,x,y,r*.86,p.g);dot(g,x,y,r*.76,p.s);for(const[k,R]of[[14,.62],[8,.36]])for(let i=0;i<k;i++)dot(g,x+cos(i*TAU/k)*r*R,y+sin(i*TAU/k)*r*R,r*.085,i%2?p.i:p.a);for(let i=0;i<5;i++)dot(g,x+cos(i*TAU/5-PI/2)*r*.12,y+sin(i*TAU/5-PI/2)*r*.12,r*.09,p.a);dot(g,x,y,r*.07,p.i)};
    for(let i=-n;i<=n;i++){const x=i*P,s=wh?min(Xf*.0083,Yf*2/112):min(1.32,Yf*2/108),gx=wh?Xf*.56:P/2-5;tree(x,s*(wh?1:.95))}
    for(let i=-n-1;i<=n;i++){const s=wh?min(Xf*.0072,Yf*2/112):min(1.4,Yf*2/112);if(wh)for(const e of i?[]:[1,-1]){goat(g,e*Xf*.62,Yf*.5,s*.94,p.b,p.i,-e);bird(g,e*Xf*.66,-Yf*.72,s*.66,p.a,p.i,-e);herb(g,e*Xf*.64,Yf*.5+29*s,18*s,2,p.s,[p.a,p.i],1.5*s)}else if(i<n||1){const e=i<0?-1:1,m=(i<0?-i-1:i),x=e*(m+.5)*P;goat(g,x,Yf*.44,s,m%2?p.c:p.b,p.i,-e);bird(g,x+e*30*s,-Yf*.72,s*.6,p.a,p.i,-e);herb(g,x+e*76*s,Yf*.44+31*s,46*s,3,p.s,[p.a,p.i],2*s)}}g.restore();yield}
 },1,1.1,1)}};

/* ================= 7. Turkmen felt: ram's horns and scorpion tails ================= */
/* a pair of ram's horns on one stem, opening upwards, about 70 wide */
const ram=(g,x,y,s,c,a,w=9,k)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);for(const[C,W]of k?[[k,w+4],[c,w]]:[[c,w]])S$(g,C,W,g=>{g.moveTo(0,18);g.lineTo(0,-2);for(const e of[1,-1]){g.moveTo(0,0);g.bezierCurveTo(0,-32,e*36,-34,e*35,-12);g.bezierCurveTo(e*34,2,e*13,1,e*16,-11)}});g.restore()};
/* the tail of the yellow scorpion: a hook rising from a short foot and bending over */
const tails=(g,X,Y,mid,st,u,cs)=>round4(g,X-mid,Y-mid,st,(g,x,y,i)=>{const c=cs[i%cs.length];S$(g,c,4.6*u,g=>{g.moveTo(x-7*u,y+8*u);g.lineTo(x+2*u,y+8*u);g.bezierCurveTo(x+9*u,y+7*u,x+9*u,y-9*u,x+1*u,y-8.5*u);g.bezierCurveTo(x-5*u,y-8*u,x-5*u,y-1*u,x,y-1*u)})},(g,x,y)=>{dot(g,x,y,5.5*u,cs[0]);dot(g,x,y,2.4*u,cs[1]||cs[0])});
designs['turkmen-namad']={fa:'نمد ترکمن (کچه)',en:'Turkmen felt (keche)',from:'Turkmen Sahra',type:'turkmen-namad',like:['https://fa.wikipedia.org/wiki/نمد_ترکمن','https://www.sellingantiques.co.uk/1230329/antique-yomut-turkmen-embroidered-ceremonial-felt-horse-blanket-circa-1900/','https://fa.wikipedia.org/wiki/نمد_ترکمن','https://fa.wikipedia.org/wiki/نمد_ترکمن'],tone:['red','brown','red','ivory'],
 dyes:[{k:'#24201E',f:'#6E2221',g:'#E5DDCB',t:'#EDE6D6',u:'#D6CCB6',d:'#24201E',a:'#8C2B2A',b:'#C4692F',c:'#3C5674',s:'#4F6540',t2:'#4F6540',i:'#E5DDCB'},
  {k:'#2A1D15',f:'#4A3527',g:'#4A3527',t:'#553E2E',u:'#3F2C20',d:'#2A1D15',a:'#A6362F',b:'#E5DDCB',c:'#C4692F',s:'#7E9468',t2:'#4F6540',i:'#E5DDCB'},
  {k:'#24201E',f:'#7A2524',g:'#8C2B2A',t:'#9A3532',u:'#7C2524',d:'#4A3527',a:'#E5DDCB',b:'#C4692F',c:'#3C5674',s:'#4F6540',t2:'#4F6540',i:'#E5DDCB'},
  {k:'#24201E',f:'#6E2221',g:'#E5DDCB',t:'#EDE6D6',u:'#D6CCB6',d:'#4A3527',a:'#8C2B2A',b:'#4F6540',c:'#3C5674',s:'#4F6540',t2:'#C4692F',i:'#E5DDCB'}],
 draw:function*(g,w,h,p,o){const v=o.v;yield*felt(g,w,h,o,p,function*(g,X,Y,q){const wh=whole(X,Y)&&!q.tall,z=wh?1.3:.86;
  const cloud=(X,Y,am=.35)=>{const R=rng(5);g.save();g.beginPath();g.rect(-X,-Y,2*X,2*Y);g.clip();for(let i=0;i<X*Y/160;i++){g.globalAlpha=am;F$(g,R()<.5?p.t:p.u,g=>g.ellipse((R()*2-1)*X,(R()*2-1)*Y,8+R()*22,3+R()*6,R()*PI,0,TAU))}g.restore()};
  const inside=(X,Y,f)=>{g.save();g.beginPath();g.roundRect(-X,-Y,2*X,2*Y,5);g.clip();f();g.restore()};
  if(v==0){box(g,X,Y,12,p.k);const e=13*z,b1=27*z,b2=20*z;box(g,X-e,Y-e,8,p.i);tails(g,X,Y,e+b1/2,16*z,z,[p.b,p.a]);const m=e+b1;box(g,X-m,Y-m,5,p.s);
    // the wall of the yurt: strands crossing into a net
    const lat=(s)=>round4(g,X-m,Y-m,11*z,(g,x,y,i,st)=>{S$(g,p.i,2.6*z,g=>{g.moveTo(x-(s?0:st),y+1);g.lineTo(x+(s?-st:0),y+b2-1)})});inside(X-m,Y-m,()=>{lat(0);lat(1)});const Xf=X-m-b2,Yf=Y-m-b2;box(g,Xf+2.5,Yf+2.5,4,p.k);box(g,Xf,Yf,3,p.i);yield;
    const rows=wh?2:1,P=2*Yf/rows,n=wh?round(2*Xf/P):2*max(1,round((Xf/P-.5)))+1,Px=2*Xf/n,G=[[p.a,p.i,p.b],[p.i,p.a,p.s],[p.s,p.i,p.b],[p.b,p.k,p.i],[p.i,p.s,p.a]];
    inside(Xf,Yf,()=>{for(let i=0;i<n;i++)for(let j=0;j<rows;j++){const I=i-(n-1)/2,x=I*Px,y=(j-(rows-1)/2)*P,a=Px/2,b=P/2,[A,c,d]=G[wh?(floor(abs(I)+.6)==1?j:3-j):[1,3,0,2,4][floor(abs(I))%5]];g.save();g.translate(x,y);g.fillStyle=A;g.fillRect(-a,-b,2*a,2*b);
       // thinner lines: small triangles in the corners, a lozenge in the middle
       for(const e of[1,-1])for(const s of[1,-1]){F$(g,d,g=>{g.moveTo(e*a,s*b);g.lineTo(e*a*.42,s*b);g.lineTo(e*a,s*b*.42)});F$(g,c,g=>{g.moveTo(e*a,s*b);g.lineTo(e*a*.72,s*b);g.lineTo(e*a,s*b*.72)});S$(g,p.k,2.4,g=>{g.moveTo(e*a*.42,s*b);g.lineTo(e*a,s*b*.42)})}
       const u=min(a,b)/86;for(let r=0;r<4;r++)ram(g,cos(r*PI/2-PI/2)*32*u,sin(r*PI/2-PI/2)*32*u,u*.92,c,r*PI/2,10);rhomb(g,0,0,17*u,17*u,p.k);rhomb(g,0,0,13*u,13*u,d);rhomb(g,0,0,6*u,6*u,A);for(const e of[1,-1])for(const s of[1,-1])dot(g,e*36*u,s*36*u,5*u,d);g.restore()}
     for(let i=0;i<=n;i++)for(const[c,w]of[[p.k,8],[p.i,3.4]])S$(g,c,w,g=>{g.moveTo((i-n/2)*Px,-Yf);g.lineTo((i-n/2)*Px,Yf)});for(let j=0;j<=rows;j++)for(const[c,w]of[[p.k,8],[p.i,3.4]])S$(g,c,w,g=>{g.moveTo(-Xf,(j-rows/2)*P);g.lineTo(Xf,(j-rows/2)*P)})});yield}
  if(v==1){box(g,X,Y,12,p.g);cloud(X-4,Y-4,.3);const m=30*z;
    // embroidered edge: triangles and small hooks between two straight lines
    for(const[d,c,w]of[[8*z,p.b,2.2],[11*z,p.a,2.2],[m,p.b,2.2],[m+3*z,p.s,1.8]])S$(g,c,w,g=>g.rect(-X+d,-Y+d,2*(X-d),2*(Y-d)));round4(g,X-m,Y-m,15*z,(g,x,y,i,s)=>{const c=[p.a,p.b,p.s][i%3],X0=x+s/2;F$(g,c,g=>{g.moveTo(X0-6.4*z,y-1.5);g.lineTo(X0,y-13*z);g.lineTo(X0+6.4*z,y-1.5);g.closePath()});F$(g,p.g,g=>{g.moveTo(X0-2.5*z,y-3);g.lineTo(X0,y-8*z);g.lineTo(X0+2.5*z,y-3);g.closePath()});S$(g,[p.b,p.s,p.a][i%3],1.5*z,g=>{g.moveTo(x,y-18*z);g.lineTo(x,y-9*z);g.lineTo(x+3.6*z,y-9*z);g.moveTo(x,y-13*z);g.lineTo(x-3.4*z,y-13*z)})});
    for(const e of[1,-1])for(const s of[1,-1]){const x=e*(X-m+9.5*z),y=s*(Y-m+9.5*z);rhomb(g,x,y,6.6*z,6.6*z,p.a);rhomb(g,x,y,3*z,3*z,p.g);S$(g,p.b,1.5*z,g=>{for(const[a,b]of[[1,0],[0,1]]){g.moveTo(x-e*a*7*z,y-s*b*7*z);g.lineTo(x-e*a*14*z,y-s*b*14*z);g.lineTo(x-e*(a*14+b*4)*z,y-s*(b*14+a*4)*z)}})}yield;
    const Yf=Y-m,Xf=X-m,coil=(x0,y0,R,e,s,c,w)=>S$(g,c,w,g=>{g.moveTo(x0,y0*.0);g.lineTo(x0,-s*R*1.25);const cx=x0+e*R,cy=-s*R*1.25;for(let i=0;i<=90;i++){const t=i/90,r=R*(1-.93*t),a=PI-t*TAU*2.3;g.lineTo(cx+e*cos(PI-a+PI)*r*1,cy-s*sin(PI-a)*r)}});
    const knot=(x,R)=>{for(const e of[1,-1])for(const s of[1,-1])for(const[d,c,w]of[[0,p.b,2.6],[4.2*z,p.a,2.2],[8*z,p.s,1.8]]){const r=R-d,x0=x+e*(d+2.5);S$(g,c,w,g=>{g.moveTo(x0,0);const cy=-s*R*1.2,cx=x+e*(R+2.5);g.lineTo(x0,cy);for(let i=1;i<=100;i++){const t=i/100,rr=r-(R*.92)*t*(1-d/R*.6),a=t*TAU*2.05;if(rr<1.5)break;g.lineTo(cx-e*cos(a)*rr,cy-s*sin(a)*rr)}})}
      for(const s of[1,-1]){ram(g,x,-s*R*2.05,R/95,p.b,s>0?0:PI,4.4);for(const e of[1,-1]){dot(g,x+e*(R+2.5),-s*R*1.2,3*z,p.c);for(let i=0;i<3;i++)rhomb(g,x+e*(16+i*9)*z*.9,-s*(9+i*4)*z,3.4*z,3.4*z,[p.a,p.b,p.s][i])}}for(const e of[1,-1])ram(g,x+e*R*2.32,0,R/110,p.a,e*PI/2,4.6);
      rhomb(g,x,0,13*z,13*z,p.b);rhomb(g,x,0,10*z,10*z,p.a);rhomb(g,x,0,5*z,5*z,p.b);for(const e of[1,-1]){S$(g,p.b,2,g=>{g.moveTo(x+e*15*z,0);g.lineTo(x+e*R*2.1,0)});rhomb(g,x+e*R*2.1,0,6*z,6*z,p.a);rhomb(g,x+e*R*2.1,0,2.6*z,2.6*z,p.b)}};
    const R=Yf*(wh?.37:.4);if(wh){knot(0,R);for(const e of[1,-1]){for(const s of[1,-1]){ram(g,e*(Xf-48),s*(Yf-46),.8,p.b,s>0?PI*.75*e:PI*.25*e,5);ram(g,e*(Xf-48),s*(Yf-46),.52,p.a,s>0?PI*.75*e:PI*.25*e,4)}}}else{const n=max(1,round((2*Xf/(R*5.3)-1)/2)),P=2*Xf/(2*n+1);inside(Xf,Yf,()=>{for(let i=-n;i<=n;i++)knot(i*P,R)})}yield}
  if(v==2){box(g,X,Y,12,p.k);const e=13*z,b1=28*z;box(g,X-e,Y-e,8,p.g);S$(g,p.a,2*z,g=>g.roundRect(-X+e+2,-Y+e+2,2*(X-e-2),2*(Y-e-2),7));tails(g,X,Y,e+b1/2+1,16*z,z,[p.a,p.b]);const m=e+b1+3,Xf=X-m,Yf=Y-m;box(g,Xf+2.4,Yf+2.4,4,p.a);box(g,Xf,Yf,3,p.k);yield;
    const nj=wh?3:2,b=Yf/nj,a=wh?Xf/round(Xf/(b*1.25)):b*1.3,nx=ceil(X/a)+1,F=[[p.k,p.b],[p.s,p.a],[p.k,p.a],[p.d,p.b],[p.c,p.a]];inside(Xf,Yf,()=>{for(let j=-nj;j<=nj;j++)for(let i=-nx;i<=nx;i++){if((i+j+(wh?0:0))&1)continue;const x=i*a,y=j*b,[A,c]=F[(abs(i)+abs(j)*3)%5];rhomb(g,x,y,a,b,A);if((abs(i)+abs(j))%4==0||wh&&0){dot(g,x,y,b*.24,c);dot(g,x,y,b*.13,A);dot(g,x,y,b*.06,c)}else for(const r of[0,PI])ram(g,x,y+(r?1:-1)*b*.17,b/115,c,r,11)}
      for(const[C,W]of[[p.a,17*z+3],[p.g,17*z],[T(p.g,.05),9*z],[p.g,6*z]])S$(g,C,W,g=>{for(let k=-nx-nj*2;k<=nx+nj*2;k++){if((k+nj)&1)continue;const X0=(k+nj+1)*a;for(const s of[1,-1]){g.moveTo(X0-a*(nj+1),s*b*(nj+1));g.lineTo(X0+a*(nj+1),-s*b*(nj+1))}}})
      // the corners: each split in a dark and a light part
      const cr=wh?b*1.5:b*1.05;for(const e of[1,-1])for(const s of[1,-1]){const x=e*Xf,y=s*Yf,q=a/b;F$(g,p.a,g=>{g.moveTo(x,y);g.lineTo(x-e*cr*q-e*4,y);g.lineTo(x,y-s*cr-s*4)});F$(g,p.d,g=>{g.moveTo(x,y);g.lineTo(x-e*cr*q,y);g.lineTo(x-e*cr*q/2,y-s*cr/2)});F$(g,p.a,g=>{g.moveTo(x,y);g.lineTo(x,y-s*cr);g.lineTo(x-e*cr*q/2,y-s*cr/2)});dot(g,x-e*cr*q*.48,y-s*cr*.18,cr*.09,p.a);dot(g,x-e*cr*q*.18,y-s*cr*.48,cr*.09,p.g)}});yield}
  if(v==3){box(g,X,Y,14,p.d);const e=16*z;box(g,X-e,Y-e,9,p.g);cloud(X-e-4,Y-e-4);const l=e+9*z;S$(g,p.a,4.4*z,g=>g.roundRect(-X+l,-Y+l,2*(X-l),2*(Y-l),7));const Xf=X-l-4,Yf=Y-l-4;yield;
    // one connected figure: horns back to back, joined by calm flowing bands
    const n=wh?1:max(1,round((2*Xf/200-1)/2)),P=2*Xf/(2*n+1),u=min(P/200,Yf/98),W=13*u,C=[p.a,p.b,p.k,p.a,p.c];inside(Xf,Yf,()=>{
      for(let i=-n-1;i<=n;i++){const s=i%2?1:-1,x=(i+.5)*P;if(wh&&abs(x)>Xf-9)continue;S$(g,C[(abs(i+.5)+.5|0)%2?0:1],W,g=>{g.moveTo(x-P*.5,0);g.bezierCurveTo(x-P*.2,s*Yf*.0,x-P*.2,s*Yf*.42,x,s*Yf*.0);g.bezierCurveTo(x+P*.2,-s*Yf*.42,x+P*.2,0,x+P*.5,0)});for(const t of[1,-1]){dot(g,x+P*.0,t*Yf*.52,13*u,[p.t2,p.c][abs(i+(i<0?1:0))%2]);dot(g,x,t*Yf*.83,7*u,p.a)}dot(g,x-P*.13,-s*Yf*.17,6*u,p.k);dot(g,x+P*.13,s*Yf*.17,6*u,p.k)}
      for(let i=-n;i<=n;i++){const x=i*P,c=C[abs(i)*1%5],H=Yf*.93;for(const t of[1,-1])for(const e of[1,-1]){S$(g,c,W,g=>{g.moveTo(x,0);g.bezierCurveTo(x+e*2*u,t*H*.5,x+e*20*u,t*H*.98,x+e*52*u,t*H*.9);g.bezierCurveTo(x+e*82*u,t*H*.8,x+e*78*u,t*H*.4,x+e*52*u,t*H*.44);g.bezierCurveTo(x+e*36*u,t*H*.47,x+e*36*u,t*H*.68,x+e*52*u,t*H*.66)});}
        for(const t of[1,-1])dot(g,x,t*H*.9,8*u,p.t2);dot(g,x,0,19*u,c);dot(g,x,0,12*u,p.g);dot(g,x,0,7*u,p.t2)}
      if(wh)for(const e of[1,-1]){S$(g,p.b,W,g=>{g.moveTo(e*(P+12),0);g.bezierCurveTo(e*(Xf-40),0,e*(Xf-12),-10,e*(Xf-16),-30);g.bezierCurveTo(e*(Xf-22),-46,e*(Xf-46),-38,e*(Xf-38),-24)});dot(g,e*(Xf-34),26,11,p.c);for(const t of[1,-1])dot(g,e*(Xf-12),t*Yf*.62,6,p.a)}});yield}
 },0,v==1?.35:1.2,v==1?.7:1)}};

/* ================= 8. gol-barjasteh: knotted flowers standing up from a flat kilim ================= */
/* figures drawn on a sheet of their own, laid with the shadow they throw on the cloth */
const relief=(g,X,Y,fn,d=2)=>{const l=art(X,Y,fn,0),m=cnv(l.c.width,l.c.height),b=m.getContext('2d');b.drawImage(l.c,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#2a1c12';b.fillRect(0,0,m.width,m.height);g.save();for(const[a,dx,dy]of[[.18,1,d+1],[.4,1,d-1],[.3,0,1]]){g.globalAlpha=a;g.drawImage(m,-X-1.5+dx,-Y-1.5+dy)}g.restore();l.lay(g,0,0)};
const kilim=(g,X,Y,p,s=3)=>{const R=rng(s);B(g,-X,-Y,X,Y,p.g);for(let y=-Y;y<=Y;y+=2){B(g,-X,y,X,y,R()<.35?p.t:p.u);if(R()<.5&&y<Y){const x=round((R()*2-1)*X);B(g,x,y+1,min(X,x+30+floor(R()*90)),y+1,R()<.5?p.t:p.u)}}};
/* a round flower cut in wedges like a cake */
const cake=(r,n,A,b,rim,I)=>rule(r,r,(x,y)=>{const d=hypot(x,y);if(d>r+.3)return 0;if(d>r-r*.2)return rim;if(d<1.2)return I;const t=(atan2(y,x)+PI/n+TAU)/TAU*n;if(d>r*.62&&d<r*.72&&(floor(t*2)%2))return I;return floor(t)%2?A:b},0);
/* one upright shrub in one dye */
const twig=(c,h=12,b=4,e)=>art(8,h,g=>{B(g,0,-h+2,0,h,c);for(let i=0;i<b;i++){const y=h-4-round(i*(2*h-8)/b),l=max(3,7-i);for(const s of[1,-1]){for(let j=1;j<=l;j++){B(g,s*j,y-j,s*j,y-j+1,c)}if(e)B(g,s*l,y-l-1,s*l,y-l-1,e)}}B(g,-1,-h,1,-h+2,e||c)},0);
const peacock=p=>art(46,40,g=>{const tl=[p.a,p.c,p.t2,p.s,p.a];for(let i=0;i<9;i++){const a=PI*(.985-.0+i*.052),x=round(8+cos(a)*50),y=round(12+sin(a)*46*(1+i*.02));line(g,[[4,12],[x,y]],3,i%2?p.d:p.s,1)}for(let i=0;i<9;i++){const a=PI*(.985+i*.052),x=round(8+cos(a)*50),y=round(12+sin(a)*46*(1+i*.02));nest(g,max(-41,x),max(-35,y),[[5,p.d],[4,tl[i%5]],[1,p.i]]);nest(g,round(8+cos(a)*32),round(12+sin(a)*30),[[2,tl[(i+2)%5]]])}
  poly(g,[[0,6],[10,2],[20,4],[24,-6],[24,-18],[28,-22],[33,-20],[33,-14],[30,-10],[31,4],[27,16],[17,22],[6,20]],p.d);poly(g,[[6,9],[14,6],[22,8],[26,6],[25,13],[17,18],[9,17]],p.b);nest(g,16,12,[[4,p.i],[2,p.a]]);B(g,33,-18,37,-17,p.c);B(g,30,-18,31,-17,p.i);for(const x of[26,29,32]){B(g,x,-29,x,-23,p.d);B(g,x-1,-31,x+1,-29,p.a)}for(const x of[14,20]){B(g,x,21,x+1,33,p.d);B(g,x,33,x+5,34,p.d)}},0);
designs['gol-barjasteh']={fa:'گلیم گل‌برجسته (گچمه)',en:'Gol-barjasteh, raised-flower kilim',from:'Fars and Kohgiluyeh',type:'gol-barjasteh',like:['https://cdn-newspaper.irandaily.ir/newspaper/1405/05/02/3607b3e8e82ffcfbdb2c3b000c89a2c5.pdf','https://golchehcarpet.com/shop/product/گلیم-ریزبافت-با-گل-های-رنگی-برجسته/','https://www.nomada.biz/en/producto/antique-qashqai-horse-blanket-or-jol-from-iran-145x145-cms/',null],tone:['red','pink','ivory','ivory'],
 dyes:[{k:'#1B1A24',f:'#6E211C',g:'#E4D8BC',t:'#EBE1C8',u:'#D8CBAC',d:'#242433',a:'#9C2F28',b:'#242433',c:'#C0622D',s:'#242433',t2:'#C0622D',i:'#EFE6CF'},
  {k:'#24222E',f:'#7A2230',g:'#E8DDC2',t:'#EFE6CF',u:'#DCD0B2',d:'#24222E',a:'#B23340',b:'#D98C96',c:'#E0C060',s:'#5F7A4C',t2:'#4C6A9A',i:'#F4ECD8'},
  {k:'#24222E',f:'#2C3552',g:'#EADFC8',t:'#F1E8D5',u:'#DED2B8',d:'#2C3552',a:'#A8342E',b:'#4C6A9A',c:'#C0622D',s:'#6B4A35',t2:'#6B4A35',i:'#F4ECD8'},
  {k:'#24222E',f:'#24222E',g:'#E8DDC2',t:'#EFE6CF',u:'#DCD0B2',d:'#24222E',a:'#B23340',b:'#4C6A9A',c:'#E0C060',s:'#4C6A9A',t2:'#D98C96',i:'#F4ECD8'}],
 draw:function*(g,w,h,p,o){const bare=o.v==4,v=bare?2:o.v;yield*loom(g,w,h,o,1,function*(g,X,Y,q){const wh=whole(X,Y)&&!q.tall,z=wh?1.35:1;kilim(g,X,Y,p,v+2);yield;
  if(v==0){const m=round(Y*(wh?.29:.31)),Xf=X-m,Yf=Y-m;
    // the heavy knotted frame: red and dark units by turns
    relief(g,X,Y,g=>{band(g,X,Y,0,m,p.d);for(const[a,c]of[[2,p.a],[3,p.a],[m-3,p.a],[m-2,p.a],[5,p.c],[m-5,p.c]])band(g,X,Y,a,a,c);const mid=m/2|0,r=mid-7,U=[[p.a,p.d,p.i],[p.d,p.a,p.c]].map(([A,b,c])=>art(r,r,g=>{const s=3;for(const[k,f]of[[r-1,A==p.d?p.a:p.c],[r-3,A],[r-9,b],[r-11,p.i],[r-13,A],[r-19,c],[r-22,b]])if(k>0)block(g,0,0,floor(k/s)*s,s,f)},0));ring(g,X-mid,Y-mid,2*r+3,(g,x,y,i)=>U[i%2].lay(g,x,y),0,1);const hf=art(8,8,g=>{for(let j=0;j<8;j++)B(g,-7+j,j,7-j,j,p.a);for(let j=0;j<4;j++)B(g,-3+j,j,3-j,j,p.c)},0);for(const[d,fl]of[[7,0],[m-7,2]])ring(g,X-d,Y-d,2*r+3,(g,x,y,i,n,s)=>{const l=s%2?Y-d:X-d;const x1=(at(i,n,l)+at(i+1,n,l))/2;hf.lay(g,round(x1),y+(fl?-7:7)+(fl?0:0),fl)},0,1)},3);
    band(g,X,Y,m+3,m+4,p.d);band(g,X,Y,m+7,m+7,p.a);yield;
    const st=wh?44:38,ny=max(1,round((Yf-14)*2/st)),nx=wh?round((Xf-14)*2/st):0,sy=(Yf-12)*2/ny,sx=wh?(Xf-12)*2/nx:st,r=round(st*.34);
    relief(g,Xf,Yf,g=>{const f=art(r,r,g=>{[[r,p.d],[r-6,p.a],[r-9,p.i],[r-11,p.d]].forEach(([k,c])=>k>=0&&block(g,0,0,k-k%3,3,c));for(const s of[1,-1])for(const t of[1,-1])B(g,s*round(r*.56)-1,t*round(r*.56)-1,s*round(r*.56)+1,t*round(r*.56)+1,p.d)},0),hx=wh?(nx-1)/2:ceil(Xf/sx);for(let i=-hx;i<=hx;i++)for(let j=0;j<ny;j++)f.lay(g,mir(i,sx),mir(j-(ny-1)/2,sy))},2);yield}
  if(v==1){const oe=9,bw=round(Y*(wh?.3:.3)),m=oe+bw,Xf=X-m-5,Yf=Y-m-5,D=[p.a,p.b,p.t2,p.c,p.s];
    // edge of short coloured bars, a wide band of single shrubs, a dark line with a pink heart
    band(g,X,Y,0,oe,p.k);ring(g,X-5,Y-5,7,(g,x,y,i)=>B(g,x-2,y-2,x+2,y+2,[...D,p.i][i%6]),(g,x,y)=>B(g,x-2,y-2,x+2,y+2,p.a));band(g,X,Y,m,m+4,p.k);band(g,X,Y,m+2,m+2,p.b);yield;
    const hh=round(bw*.34),tw=[p.a,p.d,p.s,p.b,p.c].map((c,i)=>twig(c,hh,wh?5:4,i==1?p.a:i==4?p.a:p.d)),mid=oe+(bw>>1),lp=[p.a,p.t2,p.c,p.d];relief(g,X,Y,g=>{ring(g,X-mid,Y-mid,22*z,(g,x,y,i)=>tw[i%5].lay(g,x,y,2),(g,x,y)=>cake(round(9*z),8,p.a,p.i,p.d,p.c).lay(g,x,y),1);ring(g,X-mid,Y-mid,22*z,(g,x,y,i,n)=>{if(i==1)return;const X0=x-round(11*z);for(const s of[-1,1])dia(g,X0,y+s*round(bw*.32),2,2,lp[(i+(s>0?1:0))%4]);B(g,X0,y-3,X0,y+3,p.d);B(g,X0-1,y-2,X0+1,y-2,p.d)},g=>0,1)},1);yield;
    const ny=wh?5:3,sy=2*Yf/ny,nx=wh?floor(Xf/(sy*1))*2+1:0,sx=wh?2*Xf/nx:sy,r=round(min(sx,sy)*.42),mk=(A,b,rm)=>cake(r,8,A,b,rm,p.i),K=[mk(p.a,p.b,p.d),mk(p.t2,p.i,p.a),mk(p.c,p.a,p.s),mk(p.b,p.a,p.a),mk(p.s,p.c,p.d),mk(p.i,p.t2,p.t2)],bk=mk(p.d,p.a,p.d),t4=art(3,3,g=>{for(const[a,b]of[[2,2],[-2,2],[2,-2],[-2,-2]])B(g,a-(a>0?0:0),b,a,b,p.a);B(g,-1,-1,1,1,p.a);B(g,0,0,0,0,p.c)},0),t5=art(3,3,g=>{dia(g,0,0,3,3,p.t2);dia(g,0,0,1,1,p.i)},0);
    relief(g,Xf,Yf,g=>{const hx=wh?(nx-1)/2:ceil(Xf/sx),hy=(ny-1)/2,pr=wh?4:4;for(let i=-hx;i<=hx;i++)for(let j=-hy;j<=hy;j++){const a=abs(i),d=wh?a+abs(j):min(a%6,6-a%6)+abs(j),bl=d==(wh?2:1);(bl?bk:K[(a*2+abs(j)*3)%6]).lay(g,mir(i,sx),mir(j,sy))}for(let i=-hx-.5;i<=hx+.5;i++)for(let j=-hy+.5;j<hy;j++)((abs(i)+abs(j))%2?t4:t5).lay(g,mir(i,sx),mir(j,sy))},2);yield}
  if(v==2){ // horse cover: tufts on an almost empty cloth, a seam, cords with tassels
    const hd=round(18*z),S=[p.d,p.a];for(let x=-X-hd;x<X+hd;x+=11)for(let j=0;j<hd;j++)B(g,x+j,-Y+j,x+j+4,-Y+j,S[((x+X+hd)/11|0)%2]);B(g,-X,-Y+hd,X,-Y+hd+1,p.d);
    const f0=bare?Y-round(26*z):Y-hd+1,rh=bare?7:hd/3;for(let r=0;r<3;r++)for(let x=-ceil(X/14)*14-7,i=0;x<X+7;x+=14,i++)B(g,x+(r%2)*7,round(f0+r*rh),x+(r%2)*7+9,round(f0+(r+1)*rh)-3,[p.a,p.b,p.i,p.d,p.c][(i+r*2)%5]);B(g,-X,f0-3,X,f0-2,p.d);
    // the seam: a plain zigzag stitch where the two halves meet
    line(g,Array.from({length:2*ceil(X/6)+1},(_,i)=>[(i-ceil(X/6))*6,i%2?-3:3]),1,p.d,1);yield;
    const tuft=(a,b,A,c)=>rule(a,b,(x,y)=>{const d=hypot(x/a,y/b);return d>1.06?0:d>.62?A:c},0),C=[[p.b,p.d],[p.s,p.c],[p.c,p.i],[p.a,p.c],[p.d,p.b],[p.a,p.i]],big=C.map(([a,c])=>tuft(round((bare?10:12)*z),round((bare?7:8.5)*z),a,c)),sm=C.map(([a,c])=>tuft(round((bare?5:7.4)*z),round((bare?4:5.6)*z),a,c)),lz=(g,x,y,i)=>nest(g,x,y,[[round(5*z),C[(i%6+6)%6][0]],[round(3*z),p.i],[round(1.4*z),C[((i+2)%6+6)%6][0]]]);
    const rings=l=>rule(l[0][0],l[0][0],(x,y)=>{const d=hypot(x,y);let c=0;for(const[r,f]of l)if(d<=r+.3)c=f;return c},0),ro=rings([[17*z|0,p.a],[13*z|0,p.i],[10*z|0,p.d],[6*z|0,p.i],[3*z|0,p.a]]),ro2=rings([[14*z|0,p.d],[11*z|0,p.i],[8*z|0,p.a],[4*z|0,p.i],[2,p.d]]);
    const tass=(g,x,y,c,l)=>{for(let j=0;j<l;j++){B(g,x-1,y+j,x+1,y+j,j%4<2?p.i:p.u);}B(g,x-2,y+l,x+2,y+l+2,p.d);for(let e=-4;e<=4;e+=2)B(g,x+e-(e>0?0:0),y+l+3,x+e,y+l+17,c);B(g,x-3,y+l+3,x+3,y+l+7,c)};
    relief(g,X,Y,g=>{const top=-Y+hd,H=f0-top,at$=t=>round(top+H*t);const P=wh?80:66,n=ceil(X/P);for(let i=-n;i<=n;i++){big[(i%6+6)%6].lay(g,i*P,at$(.13));}for(let i=-n;i<=n;i++){sm[((i*2)%6+6)%6].lay(g,round((i+.5)*P),at$(.27));if(wh)sm[((i*5+2)%6+6)%6].lay(g,round(i*P),at$(.36))}
      if(!bare)for(let i=-n*2;i<=n*2;i++)for(const[t,o]of[[.05,.5],[.2,0],[.625,.5]])if(abs(i+o)*P/2<X-7*z)lz(g,round((i+o)*P/2),at$(t),i*(o?1:5)+(t>.5?3:0));
      for(let r=0;r<3;r++)for(let i=-n*2;i<=n*2;i++){const x=round((i+(r%2)/2)*P/2);if(!wh||abs(x)<X-9*z)sm[((i+r*2)%6+6)%6].lay(g,x,at$(.7+r*.11))}
      // the larger figures: wavy red, a lozenge of rings, rosettes by the seam with their cords
      const Q=wh?250:208,m=ceil(X/Q);for(let i=-m;i<=m;i++){const x=i*Q;(i%2?ro:ro2).lay(g,x,at$(.48));tass(g,x,at$(.48),i%2?p.d:p.a,round(20*z));const x2=round((i+.5)*Q),R=round(24*z);if(i&1){rule(R,round(R*.8),(x,y)=>{const t=atan2(y*1.25,x),d=hypot(x,y*1.25)/(R*(.84+.16*cos(t*9)));return d>1?0:d>.8?p.a:d>.66?p.i:d>.4?p.a:d>.24?p.d:p.i},0).lay(g,x2,at$(.5))}else nest(g,x2,at$(.5),[[R,p.a],[R-5,p.i],[R-8,p.d],[R-13,p.i],[R-16,p.a]])}},2);yield}
  if(v==3){ // peacocks and standing shrubs, small lozenges and pebbles between
    const bw=round(26*z),D=[p.a,p.b,p.d,p.c,p.t2];band(g,X,Y,0,3,p.d);band(g,X,Y,5,6,p.a);const m=bw+13;band(g,X,Y,m-3,m-2,p.d);band(g,X,Y,m,m,p.a);const hh=round(bw*.42),tw=D.map((c,i)=>twig(c,hh,4,i==2?p.a:p.d)),mid=7+(bw>>1);relief(g,X,Y,g=>ring(g,X-mid,Y-mid,18*z,(g,x,y,i)=>tw[i%5].lay(g,x,y,2),(g,x,y)=>nest(g,x,y,[[8,p.d],[6,p.a],[3,p.c]])),1);yield;
    const Xf=X-m,Yf=Y-m,rows=max(1,round(2*Yf/91)),ch=2*Yf/rows,P=wh?2*Xf/7:104,pk=[peacock(p),peacock({...p,b:p.a,a:p.b,t2:p.c,c:p.t2})],big=twig(p.s,wh?42:38,0),tr=art(24,42,g=>{B(g,-1,-30,1,41,p.d);for(let i=0;i<5;i++)for(const s of[1,-1]){const y=30-i*13,l=20-i*3;line(g,[[0,y],[s*l,y-round(l*.6)]],2,p.d,1);nest(g,s*l,y-round(l*.6)-3,[[5,[p.a,p.b,p.c,p.t2,p.a][i]],[2,p.i],[0,p.d]]);nest(g,s*round(l*.5),y-round(l*.3)-5,[[2,p.t2]])}nest(g,0,-34,[[7,p.a],[4,p.i],[2,p.d]])},0);
    const n=wh?3:ceil(X/P),pb=[p.a,p.b,p.c,p.t2,p.d];clip(g,-Xf+3,-Yf+3,Xf-3,Yf-3,()=>relief(g,Xf,Yf,g=>{for(let j=0;j<rows;j++){const y=round(-Yf+(j+.5)*ch)+4;for(let i=-n;i<=n;i++){const x=mir(i,P);if((i+j)&1)tr.lay(g,x,y);else pk[(abs(i)+j>>1)&1].lay(g,x,y-2,0,i<0||(i==0&&(j&2))?1:-1)}
      if(j)for(let i=-n*4;i<=n*4;i++){const x=mir(i,P/4);if(abs(x)<Xf-8)nest(g,x,round(-Yf+j*ch),i&1?[[2,pb[(abs(i)+j)%5]]]:[[4,pb[(abs(i>>1)+j)%5]],[1,p.i]])}}},2));yield}
 },v==3||v==2)}};

/* ================= 9. ehrami: flat mats in straight lines only ================= */
{const d=designs['gol-barjasteh'];for(const[i,c]of[[2,'cream']]){d.tone.push(c);d.dyes.push(d.dyes[i]);d.like.push(d.like[i])}}
designs['ehrami']={fa:'احرامی یزد و خوزستان',en:'Ehrami of Yazd and Khuzestan',from:'Yazd, Shushtar and Dezful',type:'ehrami',like:['https://delgarm.com/احرامی-بافی.a255423','https://www.visitiran.ir/fa/handicraft/احرامی-بافی-خوزستان','https://kevare.ir/ehrami-bafi-yazd/','https://delgarm.com/احرامی-بافی.a255423','https://www.beytoote.com/art/farsh/ihram-weaving02-weaving.html'],tone:['ivory','purple','blue','black','green'],
 dyes:[{k:'#2A2A2C',f:'#7A2620',g:'#EAE4D6',t:'#F1ECE0',u:'#DED7C6',d:'#35557A',a:'#A0342C',b:'#35557A',c:'#CDA24A',s:'#4E6B45',t2:'#4E6B45',i:'#F3EEE2'},
  {k:'#2B1440',f:'#4A2374',g:'#5B2A8C',t:'#6A38A0',u:'#4E2279',d:'#4A1D3A',a:'#F0EADC',b:'#7A4CB0',c:'#168A96',s:'#8E8798',t2:'#168A96',i:'#F0EADC'},
  {k:'#22304A',f:'#2A4672',g:'#2F4F80',t:'#375A90',u:'#294672',d:'#2F4F80',a:'#EEE8DA',b:'#2F4F80',c:'#2F4F80',s:'#2F4F80',t2:'#2F4F80',i:'#EEE8DA'},
  {k:'#23211F',f:'#23211F',g:'#23211F',t:'#2E2B28',u:'#1B1918',d:'#23211F',a:'#EAE4D6',b:'#23211F',c:'#EAE4D6',s:'#23211F',t2:'#23211F',i:'#EAE4D6'},
  {k:'#24301F',f:'#34492D',g:'#4E6B45',t:'#587650',u:'#45603D',d:'#4E6B45',a:'#EAE4D6',b:'#4E6B45',c:'#EAE4D6',s:'#4E6B45',t2:'#4E6B45',i:'#EAE4D6'}],
 draw:function*(g,w,h,p,o){const linked=o.v==5,v=linked?2:o.v;yield*loom(g,w,h,o,1,function*(g,X,Y,q){const wh=whole(X,Y)&&!q.tall;
  if(v==4){yield*panels(g,X,Y,q,0,function*(g,X,Y){ // the runner: wide plain stripes, and cock's spurs with their teeth towards each other; green and white only
    const D=p.g,W=p.a,fr=11,en=26,E=X-fr-en,m=max(2,round((E-13)/45)),st=(E-13)/m,bar=(a,b,c)=>{for(const s of[1,-1])B(g,min(s*a,s*b),-Y,max(s*a,s*b),Y,c)};B(g,-X,-Y,X,Y,D);
    // one tooth climbs in tiny steps, every tooth leaning the same way
    const tooth=(x,s,o)=>{for(let y=-Y-10+o;y<=Y;y+=8)for(let j=0;j<5;j++)B(g,x+s*j,y+j,x+s*j,y+j+3-(j>3?1:0),D)};
    for(let i=0;i<m;i++){const x0=round(13+i*st)+1,x1=x0+19,x2=round(13+(i+1)*st);bar(x0,x1,W);bar(x1+1,x2,i%2?D:W);
      for(const s of[1,-1]){for(const x of[x0+3,x1-3])B(g,s*x-(s<0?1:0),-Y,s*x+(s>0?1:0),Y,D);const l=min(s*(x0+3),s*(x1-3)),r=max(s*(x0+3),s*(x1-3));tooth(l+1,1,0);tooth(r-1,-1,4)}
      if(!(i%2))bar(x1+1,x1+1,T(W,-.05))}
    bar(E+1,E+en,D);yield;
    // ribs of the thin flat weave along the warp, the yarn never quite even
    const R=rng(11);g.save();for(let y=-Y;y<=Y;y+=2){g.globalAlpha=.05+R()*.05;B(g,-X,y,X,y,'#000')}for(let i=0;i<X/3;i++){g.globalAlpha=.07;const x=round((R()*2-1)*X),y=round((R()*2-1)*Y);B(g,x,y,x,y+10+floor(R()*40),R()<.5?'#000':'#fff')}g.restore();
    for(const s of[1,-1]){B(g,-E-en,s*Y,E+en,s*Y,T(D,-.1));B(g,min(s*(X-fr+1),s*X),-Y,max(s*(X-fr+1),s*X),Y,p.k);for(let y=-Y+1;y<=Y;y+=4)B(g,min(s*(X-fr+1),s*(X-(y&4?1:0))),y,max(s*(X-fr+1),s*(X-(y&4?1:0))),y+1,W);B(g,s*(X-fr+1),-Y,s*(X-fr+1),Y,W)}yield},2);return}
  if(v==0){kilim(g,X,Y,p,4);const e=wh?34:25,Yf=Y-e;for(const s of[1,-1]){let y=0;for(const[t,c]of(wh?[[5,p.a],[2,p.i],[4,p.d],[2,p.i],[6,p.c],[2,p.i],[4,p.s],[2,p.i],[3,p.a]]:[[4,p.a],[2,p.i],[4,p.d],[2,p.i],[4,p.c],[2,p.i],[3,p.s]])){B(g,-X,min(s*(Y-y),s*(Y-y-t+1)),X,max(s*(Y-y),s*(Y-y-t+1)),c);y+=t}}yield;
    const rows=5,rh=2*Yf/rows,D=[[p.a,p.d],[p.d,p.c],[p.s,p.a],[p.c,p.s]],u=2,fb=round(rh*.27),fa=wh?min(round(rh*.62),floor((2*X/3-2*fb-18)/4)):round(rh*.66),q2=x=>floor((abs(x)+1)/u)*u;
    // two slim lozenge fish, head to head, their points touching
    const fish=D.map(([A,b])=>art(2*fa+fb,fb+4,g=>{for(const s of[1,-1])for(let y=-fb;y<=fb;y++){const Y0=q2(y),l=round(fa*(1-Y0/(fb+2)));B(g,s*(fa)-l,y,s*fa+l,y,A);const l2=round(fa*(1-(Y0+4)/(fb+2)));if(l2>0)B(g,s*fa-l2,y,s*fa+l2,y,p.i);const l3=round(fa*(1-(Y0+7)/(fb+2)));if(l3>0)B(g,s*fa-l3,y,s*fa+l3,y,b);const tl=Y0;if(tl<=fb-2){const x0=2*fa-4+tl,x1=2*fa+fb-3;B(g,min(s*x0,s*x1),y,max(s*x0,s*x1),y,A)}}for(const s of[1,-1])nest(g,s*round(fa*.62),0,[[3,p.i],[1,p.k]])},0));
    const fw=round(rh*.62),fly=D.map(([A,b])=>art(fw+3,round(rh*.38),g=>{const H=round(rh*.36);for(const s of[1,-1])for(let x=3;x<=fw;x++){const X0=floor(x/u)*u,l=round(H*X0/fw);B(g,s*x,-l,s*x,l,A);if(x>9&&x<fw-3){const m=round(H*(X0-7)/fw);B(g,s*x,-m,s*x,m,p.i)}if(x>14&&x<fw-6){const m=round(H*(X0-12)/fw);B(g,s*x,-m,s*x,m,b)}}B(g,-1,-round(H*.8),1,round(H*.8),p.k);for(const s of[1,-1]){B(g,s*3,-round(H*.95),s*3,-round(H*.8),p.k);B(g,s*4,-H,s*5,-H+1,p.k)}},0));
    for(let j=0;j<rows;j++){const J=j-2,y=mir(J,rh),fs=!(j%2),wd=fs?4*fa+2*fb+(wh?12:22):2*fw+26,P=wh?2*X/max(1,(round(X*2/wd))):wd,n=ceil(X/P)+1,ev=wh&&round(X*2/wd)%2==0?.5:0;for(let i=-n;i<=n;i++){const x=mir(i+ev,P),k=(abs(J)+(floor(abs(i+ev))%2?1:0))%2+(fs?0:2)*1,c=fs?(abs(J)+floor(abs(i+ev)))%2:2+(floor(abs(i+ev))%2);(fs?fish:fly)[c].lay(g,x,y);const xm=mir(i+ev+.5,P);if(fs)for(const s of[-1,0,1])nest(g,xm,y+s*round(rh*.27),[[5,s?p.c:p.a],[3,p.i],[1,p.k]]);else for(const s of[-1,1])nest(g,xm,y+s*round(rh*.22),[[6,p.a],[4,p.i],[2,p.d]])}
      if(j){const y0=mir(j-rows/2,rh);B(g,-X,y0-2,X,y0+2,p.k);B(g,-X,y0-1,X,y0+1,[p.a,p.d][(j==1||j==4)?1:0]);for(let x=0;x<=X;x+=8)for(const s of[1,-1])B(g,s*x-1,y0,s*x+1,y0,p.i)}}yield;return}
  if(v==1){ // a prayer mat: lengthwise bands of small nested lozenges, a stepped niche in white line
    const W=wh?floor((2*X+1)/3):q.tall?2*X+1:226,hx=(W-1)>>1,c=cnv(2*hx+1,2*Y+1),b=c.getContext('2d');b.translate(hx+.5,Y+.5);const E=[[.5,p.g],[.375,p.s],[.32,p.b],[.255,p.t2],[.19,p.d],[.13,p.g]],bs=E.map(([f,c],i)=>[round(W*f),c]);
    const lz=(P,Q,wd)=>(x,y)=>{x=((x%P)+P)%P;y=((y%Q)+Q)%Q;x=min(x,P-x);y=min(y,Q-y);const d=x/(P/2)+y/(Q/2);return d<.28||(d>.62&&d<1.0)};
    bs.forEach(([hw,c],i)=>{const X1=min(hx,hw),X0=i<5?bs[i+1][0]:-1;const li=T(c,i==1?.12:i==4?.2:.16,.6),W1=i==0||i==5?p.a:li,f=lz(i==0||i==5?14:10,i==0||i==5?18:12);for(const s of[1,-1])B(b,min(s*max(0,X0),s*X1),-Y,max(s*max(0,X0),s*X1),Y,c);b.fillStyle=W1;b.globalAlpha=i==0||i==5?.8:.75;for(let y=-Y;y<=Y;y++)for(let x=max(0,X0+1);x<=X1;x++)if(f(x,y+Y)){b.fillRect(x-.5,y-.5,1,1);if(x)b.fillRect(-x-.5,y-.5,1,1)}b.globalAlpha=1;for(const s of[1,-1])B(b,s*X1,-Y,s*X1,Y,p.k)});yield;
    const y0=-Y+round(Y*.2),row=round(Y*.062),L=[];let y=y0;const mw=bs[5][0],stp=[...[.25,.5,.75,1,1.45,1.9,1.9,1.45,1,1,1,1.35,1.75,2.2,2.75]];
    // the white point, then cross lines each a little longer, violet zigzag between them
    for(let j=0;j<row*1.6;j++)B(b,-round(j*.32*mw/row/1.6*.8),y+j,round(j*.32*mw/row/1.6*.8),y+j,p.a);y+=round(row*1.6);stp.forEach((f,i)=>{const e=min(bs[1][0]+4,round(mw*f)+2);B(b,-e-1,y-1,e+1,y+row-1,p.k);B(b,-e,y,e,y+row-2,i%4==2?p.t2:i%4==0?p.b:p.g);B(b,-e,y,e,y+2,p.a);for(let x=0;x<=e-3;x+=6)for(const s of[1,-1])for(let k=0;k<=3;k++)for(const t of[1,-1])if(abs(s*x+t*k)<=e)B(b,s*x+t*k,y+4+k,s*x+t*k,y+4+k+(row>12?1:0),p.a);y+=row});
    B(b,-min(hx,bs[1][0]+4),y,min(hx,bs[1][0]+4),y+2,p.a);
    for(const s of[1,-1])bs.forEach(([hw,c])=>{const e=min(hx,hw);B(b,-e,min(s*(Y-17),s*Y),e,max(s*(Y-17),s*Y),c);for(const t of[1,-1])B(b,t*e,min(s*(Y-17),s*Y),t*e,max(s*(Y-17),s*Y),p.k)});
    // upper end: two white lines and knots in the dye of each band; lower end the same
    for(const s of[1,-1]){B(b,-hx,min(s*(Y-7),s*(Y-9)),hx,max(s*(Y-7),s*(Y-9)),p.a);B(b,-hx,min(s*(Y-13),s*(Y-14)),hx,max(s*(Y-13),s*(Y-14)),p.a);B(b,-hx,min(s*Y,s*(Y-5)),hx,max(s*Y,s*(Y-5)),p.k);for(let x=0;x<=hx;x+=7)for(const e of[1,-1]){const c=[...bs].reverse().find(k=>k[0]>=x)||bs[0];dia(b,e*x,s*(Y-2),2,2,c[1]==p.d?p.c:T(c[1],.14))}}
    for(const s of[1,-1])B(b,min(s*hx,s*(hx-1)),-Y,max(s*hx,s*(hx-1)),Y,p.k);yield;B(g,-X,-Y,X,Y,p.k);const P=2*hx+1;for(let i=-ceil(X/P);i<=ceil(X/P);i++)g.drawImage(c,i*P-hx-.5,-Y-.5);yield;return}
  if(v==2){ // Yazd: two colours of cotton, every slope a stair, light and dark of equal weight
    const u=2,W=p.a,D=p.g;B(g,-X,-Y,X,Y,D);let d=0;
    const link=(d)=>{band(g,X,Y,d,d+5*u-1,D);const s=art(3*u,3*u,g=>{const c=(a,b,e=1,f=1)=>B(g,a*u-(u>>1),b*u-(u>>1),(a+e-1)*u+(u>>1)-(u%2?0:1),(b+f-1)*u+(u>>1)-(u%2?0:1),W);c(-1,-1,3);c(-1,1,3);c(-2,0);c(2,0)},0);ring(g,X-d-round(2.5*u),Y-d-round(2.5*u),5*u,(g,x,y)=>s.lay(g,x,y),0)},
     med=d=>{band(g,X,Y,d,d+5*u-1,D);const s=art(4*u,5*u,g=>{for(let j=0;j<5;j++)B(g,-(4-j)*u+(u>>1),j*u,(4-j)*u-(u>>1),j*u+u-1,W)},0);ring(g,X-d,Y-d,8*u,(g,x,y)=>s.lay(g,x,y),g=>0)},ln=(d)=>band(g,X,Y,d,d+u-1,W);
    ln(0);d=2*u;link(d);d+=6*u;ln(d);d+=u;med(d);d+=6*u;ln(d);d+=2*u;const mw=13*u,S=art(6*u,6*u,g=>{for(const[k,c]of[[5,W],[3,D],[1,W]])block(g,0,0,k*u,u|1,c)},0),mid=d+(mw>>1);ring(g,X-mid,Y-mid,14*u,(g,x,y)=>S.lay(g,x,y),0,1);const sq=art(2*u,2*u,g=>{B(g,-u,-u,u,u,W)},0);ring(g,X-mid,Y-mid,14*u,(g,x,y,i)=>{for(const s of[1,-1])dia(g,x-7*u,y+s*4*u,2*u,2*u,W)},g=>0,1);d+=mw+u;ln(d);d+=2*u;link(d);d+=6*u;ln(d);d+=u;med(d);d+=6*u;ln(d);d+=2*u;link(d);d+=6*u;ln(d);d+=u;yield;
    if(linked){ // squares and crosses hang together: the arms of one reach to the next
     const Xf=X-d,Yf=Y-d,c=wh?4:3,P=10*c,inC=(a,b)=>(a<=1&&b<=4)||(b<=1&&a<=4)||(a<=2&&b<=2),t=cnv(P,P),b=t.getContext('2d');for(let y=0;y<10;y++)for(let x=0;x<10;x++){const f=(ox,oy)=>{const a=abs(((x-ox+5)%10+10)%10-5),e=abs(((y-oy+5)%10+10)%10-5);return[a,e]},[a,e]=f(0,0),[a2,e2]=f(5,5);let wt=inC(a,e)&&!(a+e==0||(a==1&&e==1));if(a2+e2==0||(a2==1&&e2==1))wt=true;b.fillStyle=wt?W:D;b.fillRect(x*c,y*c,c,c)}
     const nx=round(Xf/P)*2,ny=round(Yf/P)*2;clip(g,-Xf,-Yf,Xf,Yf,()=>{g.save();const o=-(c>>1)-.5;g.translate(o,o);for(let y=-ceil(Y/P)*P-P;y<Y+P;y+=P)for(let x=-ceil(X/P)*P-P;x<X+P;x+=P)g.drawImage(t,x,y);g.restore()});band(g,X,Y,d,d+u-1,W);yield;return}
    // the chalipa: four equal arms built of little squares, white on dark and dark on white by turns, a point of the other tone in the heart
    const Xf=X-d,Yf=Y-d,c=3,N=wh?9:5,P=N*c,m=N>>1,arm=m-1,wd=wh?1:0,tl=[[W,D],[D,W]].map(([A,G])=>{const t=cnv(P,P),b=t.getContext('2d');for(let y=0;y<N;y++)for(let x=0;x<N;x++){const e=abs(x-m),f=abs(y-m);b.fillStyle=e+f==0?G:(e<=wd&&f<=arm)||(f<=wd&&e<=arm)?A:G;b.fillRect(x*c,y*c,c,c)}return t});
    const nx=floor((2*Xf+1)/P),ny=floor((2*Yf+1)/P);B(g,-Xf,-Yf,Xf,Yf,D);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)g.drawImage(tl[(i+j)&1],round(-nx*P/2+i*P)-.5,round(-ny*P/2+j*P)-.5);band(g,X,Y,d,d+u-1,W);yield;return}
  // black and white, lozenge in lozenge in lozenge; plain stripes close the two ends
  const E=X>400?0:44,rows=wh?4:3,bq=2*Y/rows,a=wh?(X-E)/3:bq*.72*1.0,W=p.a,D=p.d,F=l=>{const im=0};B(g,-X,-Y,X,Y,D);const hb=bq/2,mk=art(round(a)+1,round(hb)+1,g=>{for(const[f,c]of[[1,W],[.9,D],[.72,W],[.64,D],[.5,W],[.4,D],[.29,W],[.13,D]])dia(g,0,0,round(a*f),round(hb*f),c)},0),mk2=art(round(a)+1,round(hb)+1,g=>{for(const[f,c]of[[1,D],[.9,W],[.72,D],[.64,W],[.5,D],[.4,W],[.29,D],[.13,W]])dia(g,0,0,round(a*f),round(hb*f),c)},0);
  const n=ceil(X/a)+1;clip(g,-X+E,-Y,X-E,Y,()=>{for(let j=-rows;j<=rows;j++)for(let i=-n;i<=n;i++){if((i+j)&1)continue;const y=mir(j,hb)+(rows%2?0:0);(j&1?mk2:mk).lay(g,mir(i,a),y)}});yield;
  const Q=E?X-E:0;if(E)for(const s of[1,-1]){const S=(a,b,c)=>B(g,min(s*(Q+a),s*(Q+b)),-Y,max(s*(Q+a),s*(Q+b)),Y,c);S(0,E,D);S(0,2,W);S(7,8,W);S(12,14,W);S(30,32,W);for(let y=-Y+3;y<=Y;y+=8)dia(g,s*(Q+22),y,3,3,W);S(37,E,W);for(let y=-Y;y<=Y;y+=4)S(39,E,W),B(g,min(s*(Q+39),s*X),y,max(s*(Q+39),s*X),y+1,D)}yield
 },v<2)}};

{const d=designs['ehrami'];for(const[i,c]of[[2,'cobalt blue']]){d.tone.push(c);d.dyes.push(d.dyes[i]);d.like.push(d.like[i])}}
/* ================= 10. flour sofreh of Qaenat: an open field, a sun sign, a dark patterned edge ================= */
/* the sun: a hollow lozenge with four straight arms and straight bars across them, all ends set with small lozenges */
/* a star in its place: eight arms, the bars bent outwards like the branches of a candlestick, hollow lozenges at the ends */
const branches=(g,x,y,r,k,A,I,w,bars=2,diag=1)=>{const N=(x,y,e)=>{dia(g,x,y,e,e,k);if(e>4)dia(g,x,y,e-3,e-3,I)},q=round(r*.2),e=max(3,round(r*.055));for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const P=(t,s)=>[x+a*t+b*s,y+b*t+a*s];line(g,[P(q,0),P(r-e,0)],w,k,1);N(...P(r-e,0),e+1);for(let i=0;i<bars;i++){const t=round(r*(bars>1?.52+.24*i:.66)),l=round(r*(bars>1?.3-.1*i:.2));const o=round(l*.75);line(g,[P(t+o-round(r*.12),-l),P(t-round(r*.12),0),P(t+o-round(r*.12),l)],w,k,1);for(const s of[1,-1])N(...P(t+o-round(r*.12),s*l),e)}}
 if(diag)for(const a of[1,-1])for(const b of[1,-1]){const t=round(r*.13),l=round(r*(bars>1?.56:.5));line(g,[[x+a*t,y+b*t],[x+a*l,y+b*l]],w,k,1);N(x+a*l,y+b*l,e+1)}nest(g,x,y,[[q+w+2,k],[q-1,I],[round(q*.62),A],[round(q*.3),k]])};
const sun=(g,x,y,r,k,A,I,w,bars=2,heart=0)=>{const N=(x,y,e)=>dia(g,x,y,e,e,k),q=round(r*.2),e=max(3,round(r*.055));for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const P=(t,s)=>[x+a*t+b*s,y+b*t+a*s];line(g,[P(q,0),P(r-e,0)],w,k,1);N(...P(r-e,0),e+1);/* two bars on the level arms of the bride's cloth, one on the upright ones */const n=a?bars:1;for(let i=0;i<n;i++){const t=round(r*(n>1?.5+.24*i:.66)),l=round(r*(n>1?.34-.1*i:bars>1?.34:.2));line(g,[P(t,-l),P(t,l)],w,k,1);for(const s of[1,-1])N(...P(t,s*l),e)}}
 nest(g,x,y,[[q+w+2,k],[q-1,I]]);if(heart){const h=max(1,round(q*.13)),u=2*h+1;for(const[a,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1]])B(g,x+a*u-h,y+b*u-h,x+a*u+h,y+b*u+h,a||b?A:k)}else nest(g,x,y,[[round(q*.62),A],[round(q*.3),k]])};
designs['sofreh-ardi-qaen']={fa:'سفره آردی قاینات',en:'Flour sofreh of Qaenat',from:'Mohanj, Qaen',type:'sofreh-ardi-qaen',like:Array(5).fill('https://rajshomar.birjand.ac.ir/article_1394_8fd759b88cccf6f1a5bb3e1d2ce74284.pdf'),tone:['ivory','ivory','red','rose','milk white'],
 dyes:[{k:'#2B2224',f:'#3A2326',g:'#E5DCC5',t:'#ECE4D0',u:'#D9CFB5',d:'#2B2224',a:'#7A2430',b:'#B98A4A',c:'#7A2430',s:'#B98A4A',t2:'#3A4E78',i:'#E9E0CA'},
  {k:'#25211F',f:'#5E2228',g:'#E2DACA',t:'#EAE3D6',u:'#D5CCB9',d:'#25211F',a:'#7C2A30',b:'#5F6E80',c:'#5F6E80',s:'#25211F',t2:'#5F6E80',i:'#EDE6D8'},
  {k:'#2B2224',f:'#7E1F29',g:'#B3303A',t:'#BC3B44',u:'#A62A34',d:'#2B2224',a:'#7A2430',b:'#E5DCC5',c:'#C9463F',s:'#C89A63',t2:'#3A4E78',i:'#E9E0CA'},
  {k:'#25273A',f:'#7A2F24',g:'#C25B45',t:'#CA674F',u:'#B6523D',d:'#25273A',a:'#A83238',b:'#EDE4D0',c:'#3A4E78',s:'#7A2430',t2:'#3A4E78',i:'#EDE4D0'},
  {k:'#2B2224',f:'#3A2326',g:'#E5DCC5',t:'#ECE4D0',u:'#D9CFB5',d:'#2B2224',a:'#7A2430',b:'#B98A4A',c:'#7A2430',s:'#B98A4A',t2:'#3A4E78',i:'#E9E0CA'}],
 draw:function*(g,w,h,p,o){const v=o.v%4;yield*loom(g,w,h,o,1,function*(g,X,Y,q){const wh0=whole(X,Y);
  if(v==1){kilim(g,X,Y,p,6);const S=wh0?1.3:1;for(const s of[1,-1]){const L=min(X,wh0?X:X),b=(a,c,f)=>B(g,min(s*(L-a),s*(L-c)),-Y,max(s*(L-a),s*(L-c)),Y,f);const r=x=>round(x*S);b(0,r(4),p.k);b(r(10),r(26),p.k);b(r(29),r(30),p.a);b(r(33),r(35),p.b);b(r(38),r(39),p.k);b(r(43),r(57),p.a);for(let y=-Y;y<=Y;y+=8)for(let j=0;j<6;j++){B(g,min(s*(L-r(44)-j),s*(L-r(44)-j)),y+(j>>1),s*(L-r(44)-j),y+6-(j>>1),p.i);B(g,s*(L-r(56)+j),y+4+(j>>1),s*(L-r(56)+j),y+10-(j>>1),p.i)}b(r(61),r(62),p.k);b(r(65),r(67),p.b);b(r(70),r(71),p.a);b(r(74),r(78),p.k)}yield;
    // five hatched diamonds set far apart, and the weaver's short mark
    const dm=(x,y,R)=>{for(let j=-R;j<=R;j+=3){const e=R-abs(j);B(g,x-e,y+j,x+e,y+j,p.k);if(abs(j)<R*.6){const f=round(R*.6)-abs(j);B(g,x-f,y+j,x+f,y+j,p.g);for(let t=-f+2;t<=f-2;t+=4)B(g,x+t,y+j,x+t+1,y+j,p.a)}}for(let a=0;a<=R;a+=3)for(const s of[1,-1])for(const t of[1,-1]){B(g,x+s*(R-a)-1,y+t*a-1,x+s*(R-a)+1,y+t*a+1,p.k);}for(const s of[1,-1]){B(g,x+s*(R+4)-1,y-1,x+s*(R+4)+1,y+1,p.a);B(g,x-1,y+s*(R+4)-1,x+1,y+s*(R+4)+1,p.a)}nest(g,x,y,[[5,p.k],[3,p.i],[1,p.a]])};
    const R=wh0?30:27,x1=wh0?135:min(228,X-116),mk=wh0?40:min(150,X-150),y1=round(Y*(wh0?.56:.54));dm(0,0,R);for(const s of[1,-1])for(const t of[1,-1]){dm(s*x1,t*y1,R);if(X>420)dm(s*(x1+230),t*y1,R)}{const x=wh0?0:mk,y=round(Y*(wh0?.43:.2));B(g,x-13,y,x+13,y+2,p.k);for(let i=-2;i<=2;i++)B(g,x+i*6-1,y+3,x+i*6+1,y+10,i%2?p.a:p.k);B(g,x-1,y-6,x+1,y-1,p.k);nest(g,x,y-10,[[5,p.k],[3,p.a],[1,p.i]])}yield;return}
  yield*panels(g,X,Y,q,250,function*(g,X,Y){const wh=Y>180,z=wh?1.5:1;B(g,-X,-Y,X,Y,p.k);const D2=T(p.k,.05);
   if(v==0){const bt=round(38*z),Xf=X-bt,Yf=Y-bt;kilim(g,Xf,Yf,p,5);const r=n=>round(n*z);
     band(g,X,Y,r(2),r(3),p.a);chain(g,X,Y,r(7),8,[p.b,p.a],p.k,2);band(g,X,Y,r(11),r(12),p.a);band(g,X,Y,r(14),r(27),D2);const mid=r(20.5),R=r(6),s1=[p.a,p.b].map((c,i)=>art(R+4,R,g=>{for(const[k,f]of[[R,c],[R-3,p.k],[R-5,i?p.a:p.b]])k>=0&&dia(g,0,0,k,k,f);for(const s of[1,-1]){B(g,s*(R+1),-1,s*(R+1),1,c);B(g,min(s*(R+2),s*(R+3)),-R+1,max(s*(R+2),s*(R+3)),-R+2,c);B(g,s*(R+3),-R+1,s*(R+3),0,c);B(g,min(s*(R+2),s*(R+3)),R-2,max(s*(R+2),s*(R+3)),R-1,c)}},0));ring(g,X-mid,Y-mid,2*R+11,(g,x,y,i)=>s1[i%2].lay(g,x,y),0,1);band(g,X,Y,r(29),r(30),p.a);chain(g,X,Y,r(34),7,[p.b,p.b,p.a],p.k,2);
     teeth(g,Xf,Yf,0,r(7),r(8),p.k,1);for(const s of[1,-1])for(const t of[1,-1]){const c=(d,l)=>{line(g,[[s*(Xf-d),t*(Yf-d-l)],[s*(Xf-d),t*(Yf-d)],[s*(Xf-d-l),t*(Yf-d)]],wh?3:2,p.k,1);nest(g,s*(Xf-d-l),t*(Yf-d),[[wh?5:3,p.k]]);nest(g,s*(Xf-d),t*(Yf-d-l),[[wh?5:3,p.k]])};c(r(13),r(16))}
     o.v==4?branches(g,0,0,round(Yf*.8),p.k,p.a,p.i,wh?7:5):sun(g,0,0,round(Yf*(wh?.8:.8)),p.k,p.a,p.i,wh?7:5,2,1)}
   if(v==2){const bt=round(32*z),Xf=X-bt,Yf=Y-bt,r=n=>round(n*z);kilim(g,Xf,Yf,p,5);ring(g,X-r(4),Y-r(4),7,(g,x,y,i)=>B(g,x-2,y-1,x+2,y,i%2?p.a:p.c),g=>0);band(g,X,Y,r(7),r(8),p.a);
     const mid=r(16),q8=art(5*2,10,g=>{const e=wh?3:2;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1],[.8,.8],[-.8,.8],[.8,-.8],[-.8,-.8]])B(g,round(a*e*2)-(e>>1),round(b*e*2)-(e>>1),round(a*e*2)+(e>>1),round(b*e*2)+(e>>1),p.c);B(g,-1,-1,1,1,p.b)},0);ring(g,X-mid,Y-mid,r(17),(g,x,y,i)=>q8.lay(g,x,y),0,1);ring(g,X-mid,Y-mid,r(17),(g,x,y)=>{for(const s of[1,-1])dia(g,x-round(r(17)/2),y+s*r(3),1,1,p.a);},g=>0,1);band(g,X,Y,r(23),r(24),p.a);chain(g,X,Y,r(28),r(6),[p.b,p.c,p.c],p.k,2);
     teeth(g,Xf,Yf,0,r(9),r(10),p.k,wh?3:2);sun(g,0,0,round(Yf*.5),p.k,p.k,p.i,wh?5:3,1);
     // the flat red weave: a thread of another tone here and there
     }
   if(v==3){const bt=round(33*z),Xf=X-bt,Yf=Y-bt,r=n=>round(n*z);kilim(g,Xf,Yf,p,5);band(g,X,Y,r(4),r(4)+1,p.a);band(g,X,Y,r(7),r(7)+1,p.g);const mid=r(16),F=[ros(r(6),p.a,p.k,p.b,p.k,0,8),rule(r(6),r(6),layers([[loz(1),p.b],[loz(r(3)),p.k],[loz(r(4)),p.b],[loz(r(6)),p.g]]),0)];ring(g,X-mid,Y-mid,r(16),(g,x,y,i)=>F[i%2].lay(g,x,y),0,1);band(g,X,Y,r(25),r(25)+1,p.a);wander(g,X,Y,r(29),r(4),r(4),[[wh?2:1,p.b]]);teeth(g,Xf,Yf,0,r(5),r(8),p.k,1);
     const R=round(Yf*(wh?.36:.42)),O=quad([[R,0],[R,round(R*.42)],[round(R*.42),R],[0,R]]),oc=(d,c)=>poly(g,O.map(([x,y])=>[x*(1-d/R),y*(1-d/R)]),c);g.save();g.globalAlpha=.3;g.translate(1,3);oc(0,'#2a1208');g.restore();oc(0,p.k);const e=wh?9:6;oc(e,p.a);oc(e+2,p.k);oc(e+4,p.i);
     // a wheel of triangles and squares, cut with a ruler
     const Q=R-e-5;for(let i=0;i<8;i++){const a=i*TAU/8-PI/8,b=a+TAU/8,m=a+TAU/16,P=(t,f)=>[cos(t)*Q*f,sin(t)*Q*f].map(round);poly(g,[P(a,1.04),P(b,1.04),P(m,.6)],i%2?p.a:p.c);poly(g,[P(a,.98),P(a+TAU/16,.55),P(a-TAU/16,.55)],p.k);poly(g,[P(a,.86),P(a+TAU/22,.6),P(a-TAU/22,.6)],i%2?p.g:p.b);poly(g,[P(a,.5),P(b,.5),[0,0]],i%2?p.c:p.a)}nest(g,0,0,[[round(Q*.3),p.k],[round(Q*.24),p.i],[round(Q*.14),p.a],[1,p.k]]);
     for(const s of[1,-1])for(const t of[1,-1])nest(g,s*round(Xf*.66),t*round(Yf*.62),[[r(9),p.k],[r(7),p.i],[r(4),p.a],[r(2),p.k]])}
   yield})},v!=1)}};
}
}
export default designs;
