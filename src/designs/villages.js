/* designs of the school: villages
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, ceil, cnv, contour, cos, ctx, dia, dot, field, floor, four,
  frame, guard, hex, hypot, ink, leaf, lotus, main, max, min, ogee, okl, polar, rng, rosette, round, sin, sqrt,
  tone, trace, turn, under,
} from '../loom.js';

const designs = {};
{
{
/* ============ a small loom for village carpets. Village carpets are drawn knot by knot on a grid (a = along the carpet, b = across),
   so every slanting line climbs in true steps and every outline keeps its width. */
const CI=new Map(),ci=h=>{let v=CI.get(h);if(v===undefined)CI.set(h,v=(255<<24|parseInt(h.slice(5,7),16)<<16|parseInt(h.slice(3,5),16)<<8|parseInt(h.slice(1,3),16))>>>0);return v};
const tri=(s,p)=>{const m=((s%p)+p)%p;return abs(m-p/2)*2/p}; // 1 at 0, 0 at p/2
const mod=(a,n)=>((a%n)+n)%n;
/* distance in knots to the edge of a mask: + inside, - outside */
const edt=(M,w,h)=>{const D=new Int16Array(w*h).fill(9999);
 const see=(i,j)=>{if(M[i]!=M[j])D[i]=1;else if(D[j]+1<D[i])D[i]=D[j]+1};
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){if(x)see(i,i-1);if(y){see(i,i-w);if(x)see(i,i-w-1);if(x<w-1)see(i,i-w+1)}}
 for(let y=h-1,i=w*h-1;y>=0;y--)for(let x=w-1;x>=0;x--,i--){if(x<w-1)see(i,i+1);if(y<h-1){see(i,i+w);if(x<w-1)see(i,i+w+1);if(x)see(i,i+w-1)}}
 for(let i=0;i<D.length;i++)if(!M[i])D[i]=-D[i];return D};
const band=(L,d)=>{for(const[n,c]of L){if(d<=n)return c;d-=n}};
/* --- sprites: letters are dyes --- */
const S=(t,m)=>{let r=t.trim().split(/[\/\s]+/);if(m=='h'||m=='q')r=r.map(l=>l+[...l].reverse().slice(1).join(''));if(m=='v'||m=='q')r=[...r,...[...r].reverse().slice(1)];const w=max(...r.map(l=>l.length));return{w,h:r.length,d:r.flatMap(l=>[...l.padEnd(w,'.')].map(c=>c=='.'?0:c))}};
const mk=(rx,ry,f)=>{const w=2*rx+1,h=2*ry+1,d=[];for(let y=-ry;y<=ry;y++)for(let x=-rx;x<=rx;x++)d.push(f(x,y)||0);return{w,h,d}};
const ol=(s,c='#')=>{const w=s.w+2,h=s.h+2,d=Array(w*h).fill(0);for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++)if(s.d[y*s.w+x])for(const[X,Y]of[[1,0],[0,1],[2,1],[1,2]])d[(y+Y)*w+x+X]=c;for(let y=0;y<s.h;y++)for(let x=0;x<s.w;x++){const v=s.d[y*s.w+x];if(v)d[(y+1)*w+x+1]=v}return{w,h,d}};
/* a filled shape with nested outlines */
const shp=(rx,ry,ins,bands,fill)=>{const w=2*rx+3,h=2*ry+3,M=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++)M[y*w+x]=ins(x-rx-1,y-ry-1)?1:0;const D=edt(M,w,h);return{w,h,d:Array.from(M,(m,i)=>m?band(bands,D[i])||(typeof fill=='function'?fill(i%w-rx-1,(i/w|0)-ry-1,D[i]):fill):0)}};
const over=(s,...L)=>{const d=[...s.d],cx=s.w>>1,cy=s.h>>1;for(const[q,x,y,fx=1]of L)for(let j=0;j<q.h;j++)for(let i=0;i<q.w;i++){const c=q.d[j*q.w+i],X=cx+x+fx*(i-(q.w>>1)),Y=cy+y+j-(q.h>>1);if(c&&X>=0&&Y>=0&&X<s.w&&Y<s.h)d[Y*s.w+X]=c}return{w:s.w,h:s.h,d}};
const ros=(r,n=8)=>mk(r,r,(x,y)=>{const d=hypot(x,y),t=atan2(y,x),f=abs(cos(n/2*t));if(r<=5)return d<1.2?'c':d>r*(.8+.3*f)?0:d<2.3&&r>4?'k':r>3&&round(t/(TAU/n))%2?'b':'a';if(d<max(.9,r*.2))return'c';if(d<r*.36)return'k';if(d>r*(.78+.3*f))return 0;if(f<.3&&d>r*.45)return r>4?'k':0;return round(t/(TAU/n))%2?'b':'a'});
const star8=(r,L=[[.36,'c'],[.62,'b'],[1,'a']])=>mk(r,r,(x,y)=>{const m=min(max(abs(x),abs(y))/.72,abs(x)+abs(y))/r;for(const[q,c]of L)if(m<=q+.01)return c});
const loz=(r,L,k=1)=>mk(round(r*k),r,(x,y)=>{const m=(abs(x)/k+abs(y))/r;for(const[q,c]of L)if(m<=q+.01)return c});
const okt=(r,L)=>mk(r,r,(x,y)=>{const m=max(abs(x),abs(y),(abs(x)+abs(y))/1.42)/r;for(const[q,c]of L)if(m<=q+.01)return c});
const M={
 dot:S('.a./aba/.a.'),dia:S('..a../.aba./abcba/.aba./..a..'),four:S('.aa.aa./aab.baa/ab.c.ba/..ccc../ab.c.ba/aab.baa/.aa.aa.'),
 bud:S('.a.a./.aaa./..b../s.s.s/.sss./..s..'),bar:S('a.a.a/aaaaa/a.a.a'),ess:S('aaaa./a..a./a..../aaaaa/....a/.a..a/.aaaa'),
 bfly:S('aa...aa/abb.bba/.abcba./..acа../.abcba./abb.bba/aa...aa'.replace('а','a')),
 paw:S('.aa.aa./.aa.aa./a.bbb.a/a.bcb.a/a.bbb.a/.aa.aa./.aa.aa.'),
 star:star8(4),star6:star8(6),r3:ros(3),r4:ros(4),r5:ros(5),r6:ros(6),r7:ros(7),r8:ros(8),
 palm:S('......a/.....aa/..b.aab/.bb.abb/bbaaabc/.baabbc/..aabcc/b.saabb/bbssaab/.bbsssa/..bs..s/......s','h'),
 tulip:S('a...a/aa.aa/aabaa/abbba/.aba./s.s.s/ss.ss/.sss./..s../..s..'),
 leaf:S('...a....../..aab...../.aabbaa.../aabbbbbaaa/.aabbaa.../..aab...../...a......'),
 horn:S('.aaaa../aa..aa./a.a..aa/a.aa..a/aa....a/.aa...a','h'),
 hook:S('.aaa/.a.a/.a../aa..'),
 tree:S('........a/.......ab/.......aa/...a....s/..aba..ss/...a.s..s/.....ssss/.a......s/aba.....s/.a.s..sss/...ss...s/....sssss/..a.....s/.aba....s/..a.s..ss/....ss..s/.....ssss/........s/......sss','h'),
 boteh:S('....aaa../...aa..a./..aa...../.aabaa.../.abbbaa../aabcbbaa./abbcccba./abcccbba./aabbbbaa./.aabbaa../..aaaa.../...aa....'),
 ibex:S('........aaaa...../.......a...aa..../......a.....a..../.............a.../............aaa../a...........aebaa/aa..........aaaaa/.aa........aaa.../.aaaaaaaaaaaaa.../..aaaaaaaaaaaa.../..aabbabbabbaa.../..aaaaaaaaaaaa.../..aa.aa..aa.aa.../..a...a..a...a.../..a...a..a...a.../..a...a..a...a...'),
 oryx:S('...a............./....a.a........../.....a.a........./......a.a......../.......a.a......./........a.aaa..../.........aaaeaa../a........aaaaaa../aa.......aaa...../.aa.....aaaa...../.aaaaaaaaaaa...../..aaaaaaaaaa...../..abbaabbaab...../..aaaaaaaaaa...../..aa.aa.aa.aa..../..a..a...a..a..../..a..a...a..a..../..a..a...a..a..../..a..a...a..a....'),
 ram:S('..........aaaa.../.........aa..aa../.........a.aa.aaa/.........a.a.aaea/a.aaaaaaaaa.aaaa/aaaaaaaaaaaaaa.../a.aababababaaa.../..abababababa..../..aababababaa..../..aaaaaaaaaaa..../..aa.a...a.aa..../..a..a...a..a..../..a..a...a..a....'),
 deer:S('.........a...a..a./.........aa..a.a../..........aa.aaa../...........aaa..../............aa..../...........aaaa.../...........aaeaaa./a..........aaaaa./aa.........aaa..../.aaaaaaaaaaaaa..../..aaaaaaaaaaaa..../..abaabaabaaba..../..aaaaaaaaaaaa..../..aa.aa..aa.aa..../..a..a...a..a...../..a..a...a..a...../..a..a...a..a.....'),
 goat:S('......aa....../.....a..aa..../........aea../a......aaaaa./aa.....aa..../.aaaaaaaa..../..abbabba..../..aaaaaaa..../..a.a.a.a..../..a.a.a.a..../..a.a.a.a....'),
 bird:S('.......aaa./.......aeab/a.....aaa../aa..aaaaa../.aaabbbaa../..aabbbaa../...aaaaa.../.....c.c.../....cc.cc..'),
 peacock:S('...c.c.c.c.........bb/..ccccccccc......b.b.'.split('/').join('/')+'/.cbcbcbcbcbc......a../ccccccccccccc...aaa./.cbcbcbcbcbcbc..aeab/ccccccccccccccc.aaa./.cbcbcbcbcbcbc.aaa../..cccccccccccccaaa../...cbcbcbcbccaaaaa../.....ccccccaaaaaaa../.......caaabbbaaaa../.........aabbbbaa.../..........aaaaaa..../............d.d...../............d.d...../...........dd.dd....'),
 lion:S('aa................./a.aa.......aaaa..../a.a.......abbbaa.../..a......abbaaaa.../...a.....abbaeaaa../...a.....abbaaaaa../....aaaaaabbbaaa.../....aaaaaaabbbaa.../....aaaaaaaabbb..../....aaaaaaaaaaa..../....aa.aa..aa.aa.../....a...a..a...a.../....a...a..a...a.../...aa..aa.aa..aa...'),
};
const x2=(s,n=2)=>{const d=[];for(let j=0;j<s.h*n;j++)for(let i=0;i<s.w*n;i++)d.push(s.d[(j/n|0)*s.w+(i/n|0)]);return{w:s.w*n,h:s.h*n,d}};
const BIG=[ol(ros(8)),ol(star8(8,[[.2,'c'],[.34,'k'],[.6,'b'],[.7,'k'],[1,'a']])),ol(M.palm),ol(okt(7,[[.2,'c'],[.34,'k'],[.62,'b'],[.76,'k'],[1,'a']])),ol(over(star8(8,[[.45,'k'],[1,'a']]),[M.star,0,0]))];
const mix=(L,s)=>L.flatMap((a,i)=>[1,2].map(j=>({a,b:L[(i+j)%L.length],c:L[(i+3-j)%L.length],s:s||L[(i+2)%L.length]}))); // sets of dyes from a list
const F=(a,b,c,s)=>s?{a,b,c,s}:{a,b,c};
/* --- the loom --- */
const loom=(g,w,h,p,o,u0,flat)=>{
 const u=max(1,round(u0*K))/K,{cx,cy}=o,I0=ceil(cx/u),J0=ceil(cy/u),ox=cx-(I0+.5)*u,oy=cy-(J0+.5)*u,nx=ceil((w-ox)/u),ny=ceil((h-oy)/u),N=nx*ny,V=!flat&&h>w*1.1;
 const X1=ceil(max(cx,w-cx)/u),Y1=ceil(max(cy,h-cy)/u),HA=V?Y1:X1,HB=V?X1:Y1,fx=cx<=w/2+1?1:-1,fy=cy<=h/2+1?1:-1,sa=V?fy:fx,sb=V?fx:fy;
 const C=new Uint32Array(N),Z=new Uint8Array(N).fill(1),B=new Uint8Array(N);
 const R={u,V,HA,HB,FA:HA,FB:HB,sa,sb,E:0,C,Z,p,
  at(a,b){const x=(V?b:a)+I0,y=(V?a:b)+J0;return x<0||y<0||x>=nx||y>=ny?-1:y*nx+x},
  each(f){for(let y=0,i=0;y<ny;y++)for(let x=0;x<nx;x++,i++)V?f(y-J0,x-I0,i):f(x-I0,y-J0,i)},
  paint(f,z){R.each((a,b,i)=>{const c=f(a,b,Z[i]);if(c){C[i]=ci(c);if(z)Z[i]=z}})},
  set(a,b,c,busy){const i=R.at(round(a),round(b));if(i>=0){C[i]=ci(c);if(busy)B[i]=1}},
  /* a figure given by its inside; its outlines keep their width along every step */
  shape(ins,q){const Q=new Uint8Array(N);R.each((a,b,i)=>{Q[i]=ins(a,b)?1:0});const D=edt(Q,nx,ny),f=q.fill,no=(q.o||[]).reduce((s,l)=>s+l[0],0);
   R.each((a,b,i)=>{const d=D[i];if(q.only&&!q.only.includes(Z[i]))return;let c;if(d>0){c=q.i&&band(q.i,d);const rim=c;if(!c)c=f;if(typeof c=='function')c=c(a,b,d);if(c)C[i]=ci(c);if(q.z){Z[i]=q.z;B[i]=rim?1:0}}else if(-d<=no){c=band(q.o,-d);if(typeof c=='function')c=c(a,b,-d);if(c){C[i]=ci(c);B[i]=1}}})},
  /* fa, fb mirror; tr turns the sprite across the carpet */
  put(s,a,b,P,fa=1,fb=1,tr=0,busy=1){a=round(a);b=round(b);const X=s.w>>1,Y=s.h>>1;for(let j=0,n=0;j<s.h;j++)for(let i=0;i<s.w;i++,n++){const c=s.d[n];if(!c)continue;const h=(P&&P[c])||(c=='#'?p.k:p[c]);if(!h)continue;const x=i-X,y=j-Y;R.set(a+fa*(tr?y:x),b+fb*(tr?x:y),h,busy)}},
  /* a figure that always stands upright before the eye */
  stand(s,a,b,P,f=1){V?R.put(s,a,b,P,1,f,1):R.put(s,a,b,P,f,1,0)},
  put4(s,a,b,P,tr=0){for(const x of a?[1,-1]:[1])for(const y of b?[1,-1]:[1])R.put(s,x*a,y*b,P,x,y,tr)},
  put2(s,a,b,P,tr=0){for(const x of[1,-1])R.put(s,x*a,b,P,x,1,tr)},
  free(a,b,ha,hb,z,gap){for(let j=-hb-gap;j<=hb+gap;j++)for(let i=-ha-gap;i<=ha+gap;i++){const k=R.at(a+i,b+j);if(k>=0&&(Z[k]!=z||B[k]))return 0}return 1},
  /* q.l: [{s,P:[dyes],up,sym}] ; four-fold, evenly thrown */
  scatter(z,q){if(R.one&&!q.one)q={...q,one:1,n:(q.n||2500)*3};const r=rng(q.seed||5),n=q.n||2500,G=q.gap??3,A=min(HA,q.A||HA);let k=0;for(let t=0;t<n;t++){const m=q.l[q.turn?k%q.l.length:floor(r()*q.l.length)],up=m.up&&V,ha=(up?m.s.h:m.s.w)>>1,hb=(up?m.s.w:m.s.h)>>1;let a=round(r()*A),b=round(r()*HB);
    if(q.one){if(r()<.5)a=-a;if(r()<.5)b=-b}else{if(a<ha+G/2){if(!m.sym||a>ha)continue;a=0}if(q.m2||R.m2){if(r()<.5)b=-b}else if(b<hb+G/2){if(!(m.sym||m.mid)||b>hb)continue;b=0}}
    if(!R.free(q.one?a:sa*a,q.one||q.m2||R.m2?b:sb*b,ha,hb,z,G))continue;const P=m.P?m.P[floor(r()*m.P.length)]:0;k++;
    if(q.one){m.up?R.stand(m.s,a,b,P,r()<.5?1:-1):R.put(m.s,a,b,P);continue}
    for(const x of a?[1,-1]:[1])for(const y of b&&!(q.m2||R.m2)?[1,-1]:[1]){const P2=q.vary&&m.P?m.P[floor(r()*m.P.length)]:P;m.up?R.stand(m.s,x*a,y*b,P2,q.out?(V?y:x):-(V?y:x)):R.put(m.s,x*a,y*b,P2,x,y)}}},
  /* large, middle and small village flowers in one ground */
  strew(z,L,q={}){const P=mix(L,q.s),e=q.seed||3,G=q.gap??4;if(q.t)q={big:q.big===0?0:700*q.t,mid:1100*q.t,small:1500*q.t,B:q.B};if(q.big!==0)R.scatter(z,{seed:e,gap:G,n:q.big||700,l:(q.B||BIG).map(s=>({s,sym:1,P}))});if(q.mid!==0)R.scatter(z,{seed:e+1,gap:max(2,G-1),n:q.mid||1100,l:[M.r5,M.star,M.four,M.r4].map(s=>({s,sym:1,P}))});if(q.small!==0)R.scatter(z,{seed:e+2,gap:2,n:q.small||1500,l:[M.dia,M.dot,M.bar].map(s=>({s,sym:1,P}))})},
  line(P,c,n=1,busy=1){for(let i=0;i+1<P.length;i++){const[a,b]=P[i],[e,f]=P[i+1],l=max(1,ceil(max(abs(e-a),abs(f-b))));for(let t=0;t<=l;t++){const x=round(a+(e-a)*t/l),y=round(b+(f-b)*t/l);for(let j=0;j<n;j++)for(let k=0;k<n;k++)R.set(x+j-(n>>1),y+k-(n>>1),c,busy)}}},
  line4(P,c,n=1,k){for(const[q,m]of k?[[k,n+2],[c,n]]:[[c,n]])for(const x of[1,-1])for(const y of[1,-1])R.line(P.map(([a,b])=>[x*a,y*b]),q,m)},
  /* borders, from the edge inwards: {w,g ground,f(s,t,P,i),sp:[[sprite,dyes],…],p pitch,co:[sprite,dyes]} */
  frame(L,all){if(!all&&min(HA,HB)*u<125){const i=L.findIndex(q=>q.w>=13);if(i>=0)L=[...L.slice(0,i+1),{w:1,g:p.k},{w:1,g:p.i},{w:1,g:p.k}]} // on an upright sheet only the main stripe stays
   let d0=0;const T=[],J=[];L.forEach((q,n)=>{q.d0=d0;q.H=[HA-d0-q.w,HB-d0-q.w];if(q.p)q.P=q.H.map(H=>{let n=max(1,round((2*H+1)/q.p));if(!(n%2))n+=(2*H+1)/q.p>n?1:-1;return(2*H+1)/n});for(let i=0;i<q.w;i++)T.push(n);d0+=q.w});R.B=d0;R.FA=HA-d0;R.FB=HB-d0;R.E=min(R.FA,(o.W||350)*1.12/u);
   R.each((a,b,i)=>{const da=HA-abs(a),db=HB-abs(b),d=min(da,db);if(d>=d0)return;const q=L[T[max(0,d)]];let c=q.g;const side=db<=da?0:1,cor=da<q.d0+q.w&&db<q.d0+q.w;if(q.f&&!(q.co&&cor)){const v=q.f(side?b:a,max(0,d)-q.d0,q.P?q.P[side]:0,cor);if(v)c=v}C[i]=ci(c);Z[i]=9;B[i]=1});
   for(const q of L)if(q.sp){const m=(q.w-1)/2,ea=HA-q.d0-m,eb=HB-q.d0-m;for(const side of[0,1]){const P=q.P[side],n=round((2*q.H[side]+1)/P)-1>>1;for(let i=-n;i<=n;i++){const e=q.sp[abs(i)%q.sp.length];if(!e)continue;const s=round(i*P),f=s<0?-1:1;for(const z of[1,-1])side?R.put(e[0],-z*ea,s,e[1],z,f,1):R.put(e[0],s,-z*eb,e[1],f,z)}}
    if(q.co)for(const x of[1,-1])for(const y of[1,-1])R.put(q.co[0],x*ea,y*eb,q.co[1],-x,-y)}},
  /* centres of a chain of figures along the carpet */
  chain(P){const m=max(1,round(R.FA/P-.5)),q=R.FA/(m+.5);return{P:q,m,at:Array.from({length:2*m+1},(_,i)=>round((i-m)*q)),near:a=>max(-m,min(m,round(a/q)))}},
  done(ab=.02){const r=rng(17),n=2*HA+2,W=Array.from({length:ceil(n/9)+4},()=>r()*2-1),U=Array.from({length:ceil(n/47)+4},()=>r()*2-1),L=new Float32Array(n+2);for(let i=0;i<n;i++){const v=(A,t)=>{const k=floor(t),q=t-k,s=q*q*(3-2*q);return A[k]*(1-s)+A[k+1]*s};L[i]=1+ab*(v(W,i/9)*.7+v(U,i/47)*1.3)}
   const c=cnv(nx,ny),x=ctx(c),im=x.createImageData(nx,ny),O=new Uint32Array(im.data.buffer);R.each((a,b,i)=>{const s=C[i],m=L[min(n,max(0,a+HA))]*(1+((i*2654435761>>>27)-15.5)*.0011);const q=v=>{v*=m;return v>255?255:v|0};O[i]=(255<<24|q(s>>>16&255)<<16|q(s>>>8&255)<<8|q(s&255))>>>0});x.putImageData(im,0,0);g.save();g.imageSmoothingEnabled=false;g.drawImage(c,ox,oy,nx*u,ny*u);g.restore()}};
 return R};
/* --- narrow stripes --- */
const ln=(c,w=1)=>({w,g:c}),
 teeth=(c1,c2,w=4,p=6)=>({w,g:c1,f:(s,t)=>tri(s,p)*(w)>t+.4?c2:c1}),
 bars=(L,w=3,n=3)=>({w,g:L[0],f:(s,t)=>L[floor(mod(abs(s)+t,n*L.length)/n)]}),
 dots=(g,L,w=5,p=6)=>({w,g,f:(s,t,P,c)=>{const k=round(s/p),x=s-k*p,y=t-(w-1)/2;return abs(x)+abs(y)<=(w-1)/2-1+.01?abs(x)+abs(y)<1&&w>4?L[L.length-1]:L[abs(k)%max(1,L.length-1)]:g}}),
 zig=(g,c,k,w=7,p=12,b)=>({w,g,f:(s,t)=>{const e=tri(s,p)*(w-2),d=t-e;return d>=0&&d<2?c:d>=-1&&d<3?k:b&&d<0?b:g}}),
 sqs=(g,L,w=5,p=6)=>({w,g,f:(s,t)=>{const k=round(s/p),x=abs(s-k*p),y=abs(t-(w-1)/2);return max(x,y)<=(w-3)/2?(max(x,y)<1?g:L[abs(k)%L.length]):g}}),
 vine=(c,k,w,amp=.6)=>(s,t,P)=>{const e=(tri(s,P*2)-.5)*2*amp*(w/2),d=t-(w-1)/2-e;return abs(d)<=1?c:abs(d)<=2?k:0},
 cross=(c,k,w,amp=.6)=>(s,t,P)=>{const e=(tri(s,P*2)-.5)*2*amp*(w/2),y=t-(w-1)/2,d=min(abs(y-e),abs(y+e));return d<=.8?c:d<=1.8?k:0};
const st=(v,n)=>floor(abs(v)/n)*n; // climb in steps of n

/* ------------------------------------------------ 1 Kelardasht */
designs['kelardasht']={fa:'کلاردشت',en:'Kelardasht',from:'Kelardasht',type:'kelardasht',like:['https://goljaam.icsa.ir/article-1-376-fa.pdf','https://dingo.gallery/product/large-persian-kurdish-kelardasht-rug-10-ft-3-in-by-6-ft-6-in/','https://www.rugrabbit.com/node/158151','https://dingo.gallery/product/kurdish-kelardasht-rug-6-ft-5-in-by-4-ft-5-in/'],tone:['copper','red','red','brown'],
 dyes:[{k:'#160F18',f:'#11152F',g:'#7A2C0A',t:'#88380F',u:'#6A2407',d:'#11152F',a:'#E3D6B8',b:'#B98436',c:'#62709B',s:'#3E6B4A',t2:'#7C93B4',i:'#EAE3D3'},
  {k:'#14121C',f:'#6E1A1C',g:'#9A2C28',t:'#A83A33',u:'#85231F',d:'#1F2A4A',a:'#E6DCC4',b:'#6F8FA6',c:'#C99A3C',s:'#2F6146',t2:'#3A5A86',i:'#EFE6D2'},
  {k:'#17121A',f:'#701A1D',g:'#9A2C28',t:'#A93A31',u:'#84231F',d:'#1F2A4A',a:'#E6DCC4',b:'#C99A3C',c:'#5B7096',s:'#2F6146',t2:'#A98458',i:'#EFE6D2'},
  {k:'#1B1413',f:'#5E1719',g:'#9A2C28',t:'#A73A33',u:'#85231F',d:'#26201E',a:'#A98458',b:'#C99A3C',c:'#3A5A86',s:'#7C876B',t2:'#C8682E',i:'#E6DCC4'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.4),big=R.HB>140;R.paint(()=>p.g);yield;
  const an=(L)=>L.map(c=>({a:c,b:c==p.i||c==p.a?p.g:p.i,c:c==p.b?p.d:p.b,d:p.b,e:c==p.d?p.i:p.k}));
  if(v==0){
   const F=(a,b,c)=>({a,b,c});
   R.frame([ln(p.k),teeth(p.g,p.b,4,8),ln(p.k),{w:17,g:p.c,p:19,f:cross(p.i,p.d,17,.62),sp:[[ol(M.r6),F(p.s,p.i,p.b)],[ol(M.r6),F(p.b,p.g,p.i)],[ol(M.r6),F(p.g,p.b,p.i)]],co:[ol(M.r7),F(p.i,p.b,p.g)]},ln(p.k),dots(p.a,[p.g,p.c,p.s,p.d],7,8),ln(p.k),ln(p.b)]);yield;
   const{FA,FB,E}=R,A=E*.95,A1=A*.6,H=FB*.74,ins=(a,b)=>st(b,3)/H+max(0,st(a,3)-A1)/(A-A1)<=1;
   // the twisted cords beside the hexagon
   for(const y of[1,-1]){const b0=(H+FB)/2;for(let a=-floor(A1*.98);a<=A1*.98;a++){const m=round(tri(a,16)*4)-2;for(const[e,c]of[[m,p.i],[-m,p.b]]){R.set(a,y*(b0+e),c,1);R.set(a,y*(b0+e+1),p.k,1)}}}
   const tooth=(a,b,d)=>mod(floor((abs(a)+abs(b))/2),3)<2-(d>2?1:0)?p.i:p.d;
   R.shape(ins,{o:[[1,p.k]],i:[[1,p.k],[4,tooth],[1,p.d],[2,p.s],[1,p.k]],fill:p.d,z:2});yield;
   const m=H*(big?.5:.6);R.shape((a,b)=>st(a,4)+st(b,4)<=m*1.25&&abs(b)<=m&&abs(a)<=m*1.1,{i:[[1,p.k],[2,p.i],[1,p.k],[1,p.b]],o:[[1,p.k]],fill:p.g,z:3});
   R.shape((a,b)=>abs(a)<m*.45&&abs(a)*.6+abs(b)<m*.5,{i:[[1,p.k]],fill:(a,b)=>abs(abs(a)-m*.16)<2.5?p.b:p.a,z:4});R.put4(M.dia,m*.7,0,{a:p.i,b:p.b,c:p.k});R.put4(M.dia,0,m*.72,{a:p.i,b:p.b,c:p.k});
   // the rolling pin and the feathered bar
   const a1=m*1.36+(A-m*1.36)*.12,a2=m*1.36+(A-m*1.36)*.24,hb=round(H*.56);for(const x of[1,-1]){R.line([[x*a1,-hb],[x*a1,hb]],p.i,3);R.line([[x*a1,-hb+6],[x*a1,hb-6]],p.b,1);R.line([[x*a2,-hb],[x*a2,hb]],p.t2,3);
    for(const y of[1,-1]){R.shape((a,b)=>{const e=hb+7-b*y;return e>=0&&e<8&&abs(a-x*a1)<=e*.7},{i:[[1,p.k]],fill:p.b});for(let i=0;i<4;i++){const b=hb-i*7;R.line([[x*a2,y*b],[x*(a2+5),y*(b+5)]],p.b,2);R.line([[x*a2,y*b],[x*(a2-5),y*(b+5)]],p.i,2)}for(let i=1;i<4;i++)R.put(M.dot,x*(a1-5),y*i*hb/4.2,{a:p.s,b:p.i})}}yield;
   // the great fan on a blue stem, pointing outwards
   const a3=a2+(A-a2)*.13,L=(A-a2)*(big?.55:.44),Hf=min(H*.62,L*.72),q=(a,b)=>[abs(a)-a3,abs(b)];R.line4([[a2+3,0],[a3+4,0]],p.c,3);
   R.shape((a,b)=>{const[x,y]=q(a,b);if(x<0||x>L)return 0;const W=x<L*.55?(x/L/.55)**.7:1-(x/L-.55)/.45;return y<=Hf*W*(1-.16*mod(st(x,1),8)/8)+1},{o:[[1,p.k]],i:[[1,p.k],[3,p.i],[1,p.k]],fill:(a,b)=>{const[x,y]=q(a,b),r=y/(Hf*.97)/(x<L*.55?max(.1,(x/L/.55)**.7):max(.1,1-(x/L-.55)/.45));return r<.12?p.c:r<.2?p.k:r<.42?p.b:r<.5?p.k:mod(x+st(y,2),9)<2?p.b:p.g},z:5});
   R.scatter(2,{seed:4,gap:3,n:900,l:[{s:ol(M.goat),up:1,P:an([p.i,p.t2,p.b])},{s:ol(M.bird),up:1,P:an([p.s,p.i,p.b,p.t2])},{s:star8(5),sym:1,P:[{a:p.t2,b:p.i,c:p.g},{a:p.b,b:p.g,c:p.i},{a:p.s,b:p.i,c:p.g}]}]});
   R.scatter(2,{seed:7,gap:2,n:1500,l:[{s:M.dia,sym:1,P:[{a:p.b,b:p.g,c:p.i},{a:p.t2,b:p.i,c:p.g}]},{s:M.dot,sym:1,P:[{a:p.s,b:p.i},{a:p.b,b:p.i},{a:p.g,b:p.i}]}]});yield;
   R.scatter(1,{seed:9,gap:3,l:[{s:ol(M.ibex),up:1,P:an([p.i,p.b,p.d])},{s:ol(M.bird),up:1,P:an([p.i,p.b,p.t2])},{s:M.r5,sym:1,P:[{a:p.b,b:p.i,c:p.d},{a:p.t2,b:p.i,c:p.b}]}]});R.scatter(1,{seed:2,gap:2,n:900,l:[{s:M.dia,sym:1,P:[{a:p.b,b:p.d,c:p.i},{a:p.i,b:p.s,c:p.b}]}]})}
  if(v==1||v==3){
   const F=(a,b,c)=>({a,b,c}),n=v==3;
   R.frame(n?[ln(p.k,2),dots(p.d,[p.b,p.t2,p.i],5,7),ln(p.k),{w:17,g:p.a,p:18,sp:[[ol(loz(7,[[.3,'c'],[.6,'b'],[1,'a']])),F(p.d,p.i,p.g)],[ol(star8(6)),F(p.g,p.b,p.d)]],co:[ol(M.star6),F(p.d,p.b,p.g)],f:(s,t,P)=>abs(t-8)<=1&&abs(t-8)<1?p.d:0},ln(p.k),teeth(p.d,p.i,4,6),ln(p.k)]:
    [ln(p.k),teeth(p.g,p.d,4,8),ln(p.k),{w:17,g:p.d,p:18,f:vine(p.c,p.k,17,.7),sp:[[ol(M.paw),F(p.i,p.g,p.c)],[ol(M.r6),F(p.g,p.b,p.i)],[ol(M.paw),F(p.b,p.g,p.i)],[ol(M.r6),F(p.i,p.g,p.d)]],co:[ol(M.r7),F(p.c,p.i,p.g)]},ln(p.k),bars([p.i,p.g,p.i,p.d],3,3),ln(p.k)]);yield;
   const{FA,FB,E}=R,A=E*(n?.56:.6),H=FB*(n?.72:.66),cut=n?.42:.3,ins=k=>(a,b)=>{const x=st(a,5)/(A*k),y=st(b,5)/(H*k);return y<=1&&x<=1&&x*(1-cut)+y*cut*1.5<=(1-cut)+.02+(n?.12:0)&&x+y*.62<=1.12};
   R.shape(ins(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.i],[1,p.k],[3,n?p.b:p.g],[1,p.k]],fill:p.d,z:2});
   // latch hooks grow out of the edge
   const hk=ol(S('..aaaa/..a..a/..a.../..aa../aaa..../aa....')),P0=[];{let last=-9;for(let b=4;b<H-2;b++){let a=0;while(ins(1)(a+1,b))a++;if(b-last>=12){last=b;P0.push([a+5,b])}}}P0.forEach(([a,b],i)=>R.put4(hk,a,b,{a:i%2?p.i:(n?p.b:p.b)}));yield;
   R.shape(ins(.7),{i:[[1,p.k],[1,p.c],[1,p.k]],fill:n?p.a:p.g,z:3});R.shape(ins(.42),{i:[[1,p.k],[2,p.i],[1,p.k]],fill:n?p.g:p.d,z:4});R.shape(ins(.16),{i:[[1,p.k]],fill:p.b,z:5});
   // pendants
   const a4=A+13;R.put4(ol(M.horn),a4,0,{a:n?p.b:p.i},1);
   R.strew(2,n?[p.b,p.i,p.g,p.c]:[p.i,p.g,p.c,p.b],{seed:4,s:p.s});R.strew(3,n?[p.g,p.d,p.i,p.c]:[p.i,p.d,p.c,p.b],{seed:5,s:p.s});R.strew(4,n?[p.i,p.b,p.d]:[p.i,p.g,p.c,p.b],{seed:8,s:p.s});R.put(M.star6,0,0,F(p.i,p.g,p.b));yield;
   if(!n){R.scatter(1,{seed:21,gap:5,n:700,l:[{s:ol(M.peacock),up:1,P:[{a:p.d,b:p.c,c:p.t2,d:p.c,e:p.i},{a:p.i,b:p.g,c:p.b,d:p.c,e:p.k}]}]});R.scatter(1,{seed:11,gap:5,turn:1,n:2500,l:[M.ibex,M.ram,M.oryx].map(s=>({s:ol(s),up:1,P:an([p.i,p.d,p.b])}))});R.scatter(1,{seed:12,gap:4,n:1500,l:[M.bird,M.goat].map(s=>({s:ol(s),up:1,P:an([p.b,p.d,p.c,p.i])}))});R.scatter(1,{seed:3,gap:3,n:1500,l:[{s:M.dia,sym:1,P:[F(p.c,p.d,p.i),F(p.i,p.d,p.c)]},{s:M.bud,sym:0,P:[{a:p.i,b:p.c,s:p.s}]}]})}
   else{R.scatter(1,{seed:14,gap:4,vary:1,turn:1,n:2500,l:[M.deer,M.ram,M.goat].map(s=>({s:ol(s),up:1,P:an([p.d,p.a,p.c,p.s,p.b,p.t2])}))});R.scatter(1,{seed:15,gap:3,vary:1,n:1800,l:[{s:ol(M.bird),up:1,P:an([p.i,p.c,p.s,p.t2])},{s:M.tulip,up:1,P:[{a:p.b,b:p.i,s:p.s},{a:p.i,b:p.c,s:p.d},{a:p.t2,b:p.i,s:p.d}]}]});R.scatter(1,{seed:3,gap:3,n:1200,vary:1,l:[{s:M.dot,sym:1,P:[F(p.b,p.i),F(p.i,p.c),F(p.s,p.i)]}]})}}
  if(v==2){
   const F=(a,b,c)=>({a,b,c});R.frame([ln(p.k),teeth(p.d,p.b,4,6),ln(p.k),{w:15,g:p.d,p:17,sp:[[ol(loz(6,[[.34,'c'],[.67,'b'],[1,'a']])),F(p.i,p.g,p.b)],[ol(M.star6),F(p.b,p.d,p.g)],[ol(loz(6,[[.34,'c'],[.67,'b'],[1,'a']])),F(p.g,p.i,p.d)]],co:[ol(M.star6),F(p.i,p.g,p.d)]},ln(p.k),bars([p.i,p.g,p.i,p.d],3,3),ln(p.k)]);yield;
   const{FA,FB}=R,c=R.chain(210/R.u),A=c.P*.47,H=FB*.6,q=a=>a-c.near(a)*c.P,oc=k=>(a,b)=>{const x=st(q(a),4)/(A*k),y=st(b,4)/(H*k);return max(x,y,(x+y)/1.42)<=1};
   R.shape(oc(1),{o:[[1,p.k]],i:[[1,p.k],[3,p.i],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
   // two rows of hooks that turn towards the centre
   const hk=S('.aaaaaaa/aaaaaaaa/aa....aa/aa....aa/aa..aaaa/aa..aaa./aa....../aaaa..../.aaa....'),row=(k,col,pal)=>{const n1=max(1,round(H*k*.56/12));c.at.forEach(m=>{for(const x of[1,-1])for(const y of[1,-1]){for(let i=0;i<n1;i++){const b=(i+.5)*12;R.put(hk,m+x*(A*k-3),y*b,{a:i%2?pal[1]:pal[0]},x,y)}const n2=max(1,round(A*k*.46/12));for(let i=0;i<n2;i++)R.put(hk,m+x*(i+.5)*12,y*(H*k-3),{a:i%2?pal[0]:pal[1]},x,y,1)}})};
   row(.83,0,[p.i,p.b]);R.shape(oc(.62),{o:[[1,p.k]],i:[[1,p.k],[1,p.i],[1,p.k]],fill:p.g,z:3});row(.48,0,[p.i,p.d]);R.shape(oc(.3),{i:[[1,p.k],[2,p.i],[1,p.k]],fill:p.d,z:4});const ss=ol(star8(max(6,round(min(A,H)*.17)),[[.3,'a'],[.5,'c'],[.75,'b'],[1,'a']]));c.at.forEach(m=>R.put(ss,m,0,F(p.b,p.g,p.i)));yield;
   // the long-horned antelopes face the medallions
   const ory=ol(M.oryx),b0=(H+FB)/2+1;c.at.forEach((m,i)=>{for(const y of[1,-1])for(const x of[1,-1])R.stand(ory,m+x*c.P*.24,y*b0,an([p.i,p.d,p.b])[mod(i+(x>0?1:0)+(y>0?1:0),2)],R.V?-y:-x)});
   R.scatter(1,{seed:6,gap:3,n:1500,l:[{s:M.star,sym:1,P:[F(p.b,p.d,p.i),F(p.i,p.d,p.b)]},{s:M.four,sym:1,P:[F(p.i,p.b,p.d)]}]});R.scatter(1,{seed:8,gap:2,n:1500,l:[{s:M.dia,sym:1,P:[F(p.d,p.b,p.i),F(p.b,p.d,p.i)]},{s:M.dot,sym:1,P:[F(p.i,p.d)]}]})}
  yield;R.done();yield}};
/* ------------------------------------------------ 2 Sangsar: niches, columns and cypresses, half of them in undyed wool */
Object.assign(M,{lamp:S('....a/...aa/....b/...bb/..bbb/.bbbb/bbcbc/bbbbb/.bbbb/..bbb/...ab/..aaa/....b/....a','h'),
 spray:S('a..a..a/.a.a.a./..aaa../b..a..b/.b.a.b./..bab../...a...'),lilac:S('...a.../..aba../.abaab./aababaa/.baabab/.abaab./..aba../..bab../...a.../...b...'),
 date:S('a..aaa..a/.aa.a.aa./aa.aaa.aa/a.aa.aa.a/...bab.../....b..../....b..../....b..../...bbb...'),bigdrop:S('.......a/......aa/.....aab/......bb/.....bbc/...bbbbb/.bbcbbcb/bbbbbbbb/.aaaaaaa/bbbbbbbb/.bcbbcbb/..bbbbbb/a..a..a./a..a..a./b..b..b.','h'),
 scr:S('..aaaa...../.a....a..../a..aa..a..b/a.a..a.a.bb/a.a....a..b/.a.aaaa..aa/..a.....aa./...aaaaa...')});
const cyp=(rx,ry,k=1.9,L=[[1,'k'],[1,'a'],[1,'k']],n=8)=>shp(rx,ry,(x,y)=>{const t=(y+ry)/(2*ry);return t>=0&&t<=1&&abs(x)<=rx*sin(PI*t**k)**.85+.3},L,(x,y)=>mod(x+y,n)==0||mod(x-y,n)==0?'k':abs(mod(x+y+n/2,n)-n/2)<2&&abs(mod(x-y+n/2,n)-n/2)<2?'c':'b');
designs['sangsar']={fa:'سنگسر',en:'Sangsar',from:'Sangsar',type:'sangsar',like:['https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf','https://goljaam.icsa.ir/article-1-793-fa.pdf'],tone:['red','navy','ivory','brown'],
 dyes:[{k:'#1E1420',f:'#701F19',g:'#A8382C',t:'#B84A3A',u:'#8E2C22',d:'#2A2030',a:'#E9DCC2',b:'#D98C7E',c:'#4F6D8C',s:'#7E8E76',t2:'#A79A55',i:'#F0E6D0'},
  {k:'#0E1020',f:'#1C2036',g:'#1C2036',t:'#283050',u:'#141729',d:'#5A2420',a:'#C8454E',b:'#E09AA0',c:'#E8DDC4',s:'#6F8A5A',t2:'#8A5F3C',i:'#EDE3CC'},
  {k:'#2B2522',f:'#4A3930',g:'#C9AC90',t:'#D3B99F',u:'#B99A7C',d:'#5B4A43',a:'#E9E1D0',b:'#A8835F',c:'#857A70',s:'#8C7762',t2:'#4A3226',i:'#EFE8DA'},
  {k:'#241A16',f:'#4A3024',g:'#A17A63',t:'#AE8871',u:'#906A54',d:'#3B2A24',a:'#D9CDBB',b:'#857A70',c:'#5E4538',s:'#4A372E',t2:'#C3AB92',i:'#EAE1D2'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1,v!=2);R.paint(()=>p.g);
  const box=(x0,x1,y0,y1,c,k)=>{for(let y=round(y0);y<=y1;y++)for(let x=round(x0);x<=x1;x++)R.set(x,y,k&&(x<=x0+.5||x>=x1-.5||y<=y0+.5||y>=y1-.5)?k:c,1)};
  const bez=(P,c,n,k,at,step=7)=>{const Q=[],[A,B,C]=P;for(let i=0;i<=24;i++){const t=i/24,u=1-t;Q.push([u*u*A[0]+2*u*t*B[0]+t*t*C[0],u*u*A[1]+2*u*t*B[1]+t*t*C[1]])}if(k)R.line(Q,k,n+2);R.line(Q,c,n);if(at)for(let i=3,e=0;i<=24;i+=step,e++)at(Q[i][0],Q[i][1],e,i==24)};
  if(v==2){
   R.frame([ln(p.k,2),ln(p.a),ln(p.b,2),ln(p.a),{w:23,g:p.k,p:25,f:vine(p.b,p.t2,23,.6),sp:[[M.r7,F(p.a,p.b,p.k)],[M.palm,F(p.b,p.a,p.d,p.c)]],co:[M.r8,F(p.a,p.b,p.k)]},ln(p.a),dots(p.b,[p.k,p.d,p.a],7,8),ln(p.a),ln(p.k)]);yield;
   const{FA,FB,E}=R,A=min(FA,E+10),r0=FB*.72,ins=(a,b)=>{const x=A-abs(a),y=FB-abs(b),s=x+y*.92-r0*.95;const cu=7*abs(sin((x-y)*PI/27));return y>11&&x>3&&s>-cu+4};
   R.shape(ins,{i:[[1,p.k],[2,p.i],[1,p.d]],z:2});R.paint((a,b,z)=>z==1?p.d:0,3);yield;
   R.scatter(3,{seed:4,gap:2,n:1400,l:[{s:M.palm,P:[F(p.a,p.b,p.k,p.c)]},{s:M.r7,sym:1,P:[F(p.a,p.b,p.k),F(p.b,p.a,p.k)]}]});R.scatter(3,{seed:5,gap:1,n:2600,l:[{s:M.scr,P:[F(p.b,p.a),F(p.c,p.b)]},{s:M.r3,sym:1,P:[F(p.a,p.a,p.k),F(p.b,p.b,p.a)]}]});R.scatter(3,{seed:6,gap:1,n:3000,l:[{s:M.dot,sym:1,P:[F(p.b,p.a),F(p.c,p.a)]}]});yield;
   // the small round medallion
   const m=FB*.27;R.shape((a,b)=>hypot(a,b)<m*(.9+.1*abs(cos(atan2(b,a)*4))),{i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.t2});for(let i=0;i<8;i++)R.put(M.r5,cos(i*TAU/8)*m*.58,sin(i*TAU/8)*m*.58,F(p.a,p.b,p.k));R.put(ros(max(8,round(m*.3)),12),0,0,F(p.a,p.g,p.b));
   // the cypress shaped like a vase, wrapped by two leafy branches; its tip looks outwards
   const c0=min(A*.52,A-r0*.55),L=min(A*.3,FB*.8),W=L*.52,q=a=>(abs(a)-c0)/L;
   R.shape((a,b)=>{const t=q(a);return t>-.78&&t<.7&&abs(b)<=W*.62*sin(PI*((t+.8)/1.5)**.72)**.8},{o:[[1,p.a]],i:[[2,p.k],[1,p.b],[1,p.k]],fill:(a,b)=>{const x=abs(a)-c0,s=mod(x+abs(b),12),z=mod(x-abs(b),12);return s<1||z<1?p.b:abs(s-6)+abs(z-6)<3?p.a:abs(s-6)+abs(z-6)<5?p.c:p.t2}});
   for(const x of[1,-1])for(const y of[1,-1]){const P=(t,b)=>[x*(c0+t*L),y*b*W],lf=(X,Y,e)=>{const s=[M.r4,M.leaf][e%2];R.put(s,X,Y+y*4,e%2?F(p.t2,p.b):F(p.t2,p.a,p.b),x,y);R.put(M.leaf,X,Y-y*3,F(p.k,p.c),-x,y)};bez([P(-.72,0),P(-.85,1.5),P(.1,1.02)],p.t2,2,0,lf,4);bez([P(.1,1.02),P(.75,.75),P(1,0)],p.t2,2,0,lf,4);bez([P(-.72,.05),P(-1.05,.4),P(-1,1.05)],p.t2,2,0,(X,Y,e,z)=>z&&R.put(M.r6,X,Y,F(p.t2,p.b,p.a)),21)}
   for(const x of[1,-1])R.put(M.palm,x*(c0+L*1.2),0,F(p.t2,p.b,p.a,p.c),1,-x,1);
   yield;R.done(.03);yield;return}
  R.m2=1;const LIL=shp(5,10,(x,y)=>abs(x)<=5.6*sin(PI*((y+11)/22)**.7),[[1,'k']],(x,y)=>mod(x+2*y,4)<1?'c':mod(x+2*y,4)<2?'b':'a');
  R.frame(v==0?[ln(p.k,2),ln(p.g,3),ln(p.a),{w:23,g:p.d,p:24,f:vine(p.s,p.k,23,.35),sp:[[M.r8,F(p.b,p.g,p.a)],[M.r7,F(p.g,p.b,p.a)]],co:[M.r8,F(p.a,p.b,p.g)]},ln(p.a),ln(p.g,3),bars([p.a,p.c,p.a,p.g],3,3),ln(p.k)]:
   v==1?[ln(p.k,2),dots(p.s,[p.c,p.b,p.d],7,8),ln(p.c),{w:23,g:p.d,p:46,sp:[[shp(20,8,(x,y)=>abs(x)+max(0,abs(y)-4)*2<20&&abs(y)<8-(abs(abs(x)-9)<2?2:0),[[1,'k'],[1,'c'],[1,'k']],(x,y)=>hypot(x,y)<2?'k':hypot(x,y)<5.5?'a':abs(y)<1&&abs(x)<15?'i':abs(abs(x)-11)+abs(y)<3?'b':'g'),{g:p.s,a:p.a,b:p.b,i:p.c,c:p.c}],[shp(20,8,(x,y)=>abs(x)+max(0,abs(y)-4)*2<20&&abs(y)<8-(abs(abs(x)-9)<2?2:0),[[1,'k'],[1,'c'],[1,'k']],(x,y)=>hypot(x,y)<2?'k':hypot(x,y)<5.5?'a':abs(y)<1&&abs(x)<15?'i':abs(abs(x)-11)+abs(y)<3?'b':'g'),{g:p.c,a:p.a,b:p.a,i:p.s,c:p.s}]],co:[M.r8,F(p.c,p.b,p.a)]},ln(p.c),dots(p.g,[p.a,p.c,p.b],7,8),ln(p.c),ln(p.k)]:
   [ln(p.k,2),teeth(p.a,p.d,5,8),ln(p.k),{w:23,g:p.d,p:27,sp:[[shp(11,6,(x,y)=>abs(x)+max(0,abs(y)-2)<12,[[1,'k'],[1,'a'],[1,'k']],(x,y)=>abs(x)+abs(y)<3?'k':abs(x)<8&&abs(y)<1?'b':'a'),F(p.a,p.c)],[star8(8,[[.25,'c'],[.45,'k'],[1,'a']]),F(p.t2,p.b,p.a)]],co:[M.star6,F(p.a,p.c,p.k)]},ln(p.k),teeth(p.d,p.a,5,8),ln(p.t2),ln(p.k)]);yield;
  const{FA,FB}=R,n0=v==0?64:212,j=max(0,v==0?round((FA/n0-2)/3):round(FA/n0-.5)),n=v==0?FA/(2+3*j):FA/(2*j+1),P=v==0?3*n:2*n,yc=-FB*(v==0?.42:.5),near=a=>max(-j,min(j,round(a/P)));
  // which bay a knot stands in: t is -1..1 across it
  const bay=a=>{const x=a-near(a)*P;return abs(x)<=n?x/n:(abs(x)-1.5*n)/(n*.5)};
  const top=a=>{const t=abs(bay(a)),wide=abs(a-near(a)*P)<=n;return v==0?yc-(wide?FB*.44:FB*.34)*(1-st(t*24,3)/24*1)**.62+2:yc-FB*.42*(1-t**1.25)**.8+6*abs(sin(t*PI*(v==1?4:2.5)))};
  R.shape((a,b)=>b>top(a),{only:[1],i:v==0?[[1,p.k],[1,p.a],[1,p.c],[1,p.k]]:[[1,p.k],[2,v==1?p.t2:p.i],[1,p.k]],z:2});R.paint((a,b,z)=>z==1?(v==0?p.u:v==1?p.c:p.d):0,3);yield;
  if(v==0){R.scatter(3,{seed:3,gap:1,n:2500,l:[{s:M.r5,sym:1,P:[F(p.a,p.b,p.g)]},{s:M.r4,sym:1,P:[F(p.a,p.c,p.b)]},{s:M.r3,sym:1,P:[F(p.b,p.b,p.a)]}]});R.scatter(3,{seed:4,gap:1,n:2500,l:[{s:M.dot,sym:1,P:[F(p.s,p.a)]}]})}
  else{const Q=v==1?[F(p.a,p.d,p.i),F(p.s,p.a,p.i)]:[F(p.a,p.t2,p.k),F(p.t2,p.a,p.k)];R.scatter(3,{seed:3,gap:2,n:1500,l:[{s:M.r6,sym:1,P:Q},{s:M.r5,sym:1,P:Q}]});R.scatter(3,{seed:4,gap:1,n:4000,l:[{s:M.scr,P:v==1?[F(p.s,p.a),F(p.t2,p.a)]:[F(p.a,p.t2),F(p.b,p.a)]}]});R.scatter(3,{seed:5,gap:1,n:4000,l:[{s:M.dot,sym:1,P:Q},{s:M.r3,sym:1,P:Q}]})}yield;
  const bays=[];for(let k=-j;k<=j;k++)bays.push(round(k*P));const cols=[];for(let k=-j;k<=j;k++)for(const s of[-1,1])if(v==0||k*s<j||1)cols.push(k*P+s*n);
  // columns
  for(const c of new Set(cols.map(round))){const edge=v&&abs(c)>FA-6,x=edge?c-Math.sign(c)*7:c;
   if(v==0){box(x-4,x+4,yc,FB,p.d,p.k);R.line([[x-3,yc],[x-3,FB]],p.c,1);R.line([[x+3,yc],[x+3,FB]],p.c,1);for(let y=round(yc)+9,e=0;y<FB-14;y+=10,e++)R.put(M.dot,x,y,F([p.a,p.b,p.s][e%3],p.d));for(const[y,z,q,c1]of[[yc-7,9,3,p.s],[yc-3,6,3,p.a],[yc+1,9,3,p.c],[FB-13,7,3,p.a],[FB-9,9,8,p.s]])box(x-z,x+z,y,y+q,c1,p.k)}
   if(v==1){box(x-4,x+4,yc,FB,p.c,p.k);for(let y=round(yc);y<FB;y++){const m=mod(y,14);for(let i=-3;i<=3;i++)if(m<2)R.set(x+i,y,p.k,1);else if(m<6)R.set(x+i,y,mod(i+y,4)<2?p.a:p.t2,1)}for(const[y,z,q,c1]of[[yc-7,8,3,p.a],[yc-3,6,3,p.t2],[FB-10,6,3,p.a],[FB-6,8,5,p.s]])box(x-z,x+z,y,y+q,c1,p.k)}
   if(v==3){box(x-3,x+3,yc,FB,p.d,p.k);for(let y=round(yc);y<FB-34;y++){const e=round(tri(y,22)*14)-7;R.set(x+e,y,p.a,1);R.set(x+e+1,y,p.a,1);R.set(x-e,y,p.k,1)}for(let y=round(yc/11)*11,e=0;y<FB-38;y+=11,e++){if(y<yc+4)continue;const z=e%2?1:-1;R.put(ol(M.r4),x+z*10,y,F(p.a,p.t2,p.d));R.put(M.leaf,x-z*11,y,F(p.d,p.b),z,1)}for(const[y,z,q,c1]of[[yc-6,9,3,p.a],[yc-2,6,3,p.d],[FB-40,8,4,p.a],[FB-35,13,35,p.d]])box(x-z,x+z,y,y+q,c1,p.k);R.put(ol(loz(11,[[.25,'c'],[.45,'k'],[.65,'b'],[.8,'k'],[1,'a']])),x,FB-17,F(p.a,p.t2,p.a))}}yield;
  const chain=(x,y0,y1,s,Q)=>{for(let y=round(y0);y<y1;y++)if(y%3)R.set(x,y,v==1?p.t2:p.a,1);R.put(s,x,y1+(s.h>>1),Q)};
  // what stands in the bays
  const late=[],lr=ol(M.lamp),bouquet=(x,y,H,W)=>{const L=[];for(const[r,k]of[[.5,2],[.78,4],[1.02,6]])for(let i=0;i<=k;i++){const t=(i/k-.5)*2.1;L.push([x+sin(t)*W*r,y-cos(t)*H*r,i+k])}for(const[X,Y]of L)R.line([[x,y+4],[(x+X)/2,(y+Y)/2-3],[X,Y]],v?p.s:p.k,1);for(const[X,Y,e]of L){const s=X<x?-1:1;R.put(M.leaf,(X*.7+x*.3)+s*5,Y*.7+y*.3+3,F(p.s,p.a),s,1);R.put(ol(e%3?M.r7:M.r6),X,Y,[F(p.a,p.b,p.c),F(p.c,p.a,p.b),F(p.b,p.a,p.d)][e%3])}};
  for(const x of bays){
   if(v==0){const V=shp(round(n*.3),round(FB*.2),(X,Y)=>{const t=(Y/round(FB*.2)+1)/2;return abs(X)<=n*.3*(t<.12?.75:t<.2?.6:sqrt(max(0,1-((t-.2)/.8)**2.2))*1.02)},[[1,'k'],[1,'c'],[1,'k']],(X,Y)=>abs(X)+abs(Y+2)<4?'c':abs(abs(X)+abs(Y+2)-8)<1?'b':'a'),yv=FB*.62;R.put(shp(round(n*.4),8,(X,Y)=>abs(X)<=n*.4-(Y+8)*1.3&&Y>-7+4*(1-abs(X)/(n*.4)),[[1,'k'],[1,'a']],'c'),x,yv+FB*.2+3,0);box(x-5,x+5,yv+FB*.2+9,FB-7,p.c,p.k);box(x-n*.3,x+n*.3,FB-7,FB-1,p.s,p.k);R.put(V,x,yv,0);bouquet(x,yv-FB*.21,FB*.5,n*.62);chain(x,-FB*.82,-FB*.62,lr,F(p.a,p.c,p.i))}
   if(v==3){const W=n*.27,H=round(FB*.19),yv=FB-23-H;for(const[a,y,q]of[[1.25,FB-8,7],[1,FB-15,6],[.72,FB-22,6]])box(x-W*a,x+W*a,y,y+q,p.a,p.k);R.put(shp(round(W),H,(X,Y)=>{const t=(Y/H+1)/2;return abs(X)<=W*(t<.1?.72:t<.22?.45:t<.85?sin(PI*((t-.12)/.86)**.75)**.7:.38)},[[1,'k'],[1,'a'],[1,'k']],(X,Y)=>mod(Y,12)<2?'a':mod(Y,12)>5&&mod(X+6,12)-6+abs(mod(Y,12)-8)<2&&abs(mod(X+6,12)-6)<2?'t2':'d'),x,yv,0);
     const r=min(n*.43,FB*.36),y0=yv-H-r*.86;R.shape((a,b)=>hypot(a-x,(b-y0)*.95)<r*(.93+.07*cos(atan2(b-y0,a-x)*18)),{i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.d,z:6});for(const[q,m,s]of[[.72,10,M.r6],[.38,5,M.r6]])for(let i=0;i<m;i++){const t=(i+.5)*TAU/m+PI/2;R.put(ol(s),x+cos(t)*r*q,y0+sin(t)*r*q,i%2?F(p.a,p.t2,p.k):F(p.t2,p.a,p.k))}R.put(ol(M.r8),x,y0,F(p.a,p.b,p.k));for(let i=0;i<10;i++){const t=i*TAU/10+PI/2;R.put(M.dot,x+cos(t)*r*.55,y0+sin(t)*r*.55,F(p.b,p.a))}
     for(const s of[-1,1]){const X=round(x+s*n*.62);chain(X,top(X)+4,yc+FB*.2,ol(M.bigdrop),F(p.a,p.d,p.i))}for(const s of[-1,1])bez([[x,y0-r-12],[x+s*n*.2,y0-r-2],[x+s*n*.4,y0-r-16]],p.d,1,0,(X,Y,e)=>R.put(M.r3,X,Y,F(e%2?p.a:p.d,p.t2,p.a)),5)}
   if(v==1){const yb=FB-15,W=n*.8;
     // the lilac tree
     for(const s of[-1,1]){const B=[[.55,-.62,1,.12],[.38,-.5,.98,-.12],[.2,-.62,.86,-.34],[.02,-.72,.66,-.52],[-.12,-.75,.42,-.62],[.45,-.1,.62,.2],[.3,-.3,.6,-.1]];B.forEach(([y0,yk,xe,ye],i)=>bez([[x,y0*FB],[x+s*W*xe*.62,yk*FB],[x+s*W*xe,ye*FB]],p.t2,i<3?2:1,p.k,(X,Y,e,z)=>{const q=(e+i)%2;for(const d of[-1,1])R.put(M.spray,X+d*5,Y+3+d*2,F(d>0?p.s:T(p.s,-.07),T(p.s,.09)),d,1);if(q||z)late.push([X,Y+11,i%2])},3))}for(const[X,Y,q]of late)R.put(LIL,X,Y,q?F(p.a,p.b,p.c):F(p.b,p.a,p.c));late.length=0;
     box(x-2,x+2,-FB*.42,yb,p.t2,p.k);for(const[dx,dy]of[[0,-.47],[-11,-.4],[11,-.4],[0,-.3],[-9,-.12],[9,-.12],[0,.02]])R.put(LIL,x+dx,dy*FB,F(p.a,p.b,p.c));for(let y=-.24;y<.5;y+=.16)for(const s of[-1,1])R.put(M.spray,x+s*7,y*FB,F(p.s,T(p.s,.08)),s,1);
     // its fence, narrower at the top: the mark of the design
     const f0=yb-FB*.42,f=y=>n*(.24+.07*(y-f0)/(yb-f0));for(const q of[-1,-.5,0,.5,1])R.line([[x+q*f(f0),f0-(q%1?0:4)],[x+q*f(yb),yb]],p.k,5);for(const q of[-1,-.5,0,.5,1])R.line([[x+q*f(f0),f0-(q%1?0:4)],[x+q*f(yb),yb]],p.t2,3);for(const t of[.12,.45,.78]){const y=round(f0+(yb-f0)*t);box(x-f(y)-3,x+f(y)+3,y-2,y+2,T(p.t2,.08),p.k)}
     for(const s of[-1,1]){R.put(ol(x2(M.date)),x+s*n*.6,yb-9,F(p.s,p.t2),s,1);R.put(ol(M.bird),x+s*n*.24,-FB*.66,{a:p.c,b:p.b,c:p.t2,e:p.k},-s,1)}chain(x,top(x)+4,-FB*.79,lr,F(p.a,p.c,p.k))}}
  if(v==1){R.paint((a,b,z)=>z!=9&&b>FB-13?(b<FB-12?p.k:b<FB-11?p.s:T(p.s,-.13)):0,5);for(let a=-floor(FA/12)*12,e=0;a<=FA-3;a+=12,e++)R.put(e%2?M.r3:M.bud,a,FB-5,e%2?F(p.a,p.b,p.c):F(p.b,p.a,p.c,p.s))}
  if(v==0)for(let k=-j-1;k<=j;k++){const x=round((k+.5)*P);if(abs(x)>FA)continue;const s=x<0?-1:1,H=round(FB*.52),W=round(n*.3);box(x-6,x+6,FB-9,FB-1,p.s,p.k);box(x-2,x+2,FB-20,FB-9,p.d);R.put(cyp(W,H,1.9),x,FB-18-H,{k:p.k,a:p.a,b:p.t2,c:p.g});const y0=FB-18-2*H;R.line([[x,y0-14],[x,-FB*.6]],p.c,1);R.put(ol(x2(M.ess)),x,y0-5,{a:p.c},s,1);chain(x-s*0,-FB*.74,-FB*.66,M.lamp,F(p.a,p.s,p.a))}
  yield;
  if(v==0){R.scatter(2,{seed:8,gap:4,n:2500,l:[{s:M.r3,sym:1,P:[F(p.a,p.b,p.c),F(p.b,p.a,p.d)]},{s:M.dia,sym:1,P:[F(p.c,p.a,p.g)]},{s:M.bud,P:[F(p.b,p.a,p.a,p.s)]}]})}
  if(v==1)R.scatter(2,{seed:8,gap:5,n:900,l:[{s:M.bud,P:[F(p.b,p.a,p.c,p.s)]},{s:M.dot,sym:1,P:[F(p.s,p.c)]}]});
  if(v==3)R.scatter(2,{seed:8,gap:9,n:900,l:[{s:M.dot,sym:1,P:[F(p.u,p.t2)]},{s:M.r3,sym:1,P:[F(p.t2,p.u,p.d)]}]});
  yield;R.done(v==3?.035:.02);yield}};
/* ------------------------------------------------ 3 Borujerd */
Object.assign(M,{lotus:S('.....a/..a.aa/.aa.ab/aabaab/.abbac/..abcc/s.aacc/ss.aab/.ssssa/..sss./.....s','h'),
 eagle:S('b..........aa..../bb.....bb..aea.../.bbb.bbbb..aabb../..bbbbbb..aaa..../..abbbbb.aaaa..../a..abbbaaaaa...../aaaabbaaaaaa...../.aaaaaaacca....../..a.aaaaaa......./......c.c......../.....cc.cc.......'),
 bot:ol(S('.....aaa./...aaa.a./..aab...../..aabb..../.aabbbaa../.abbcbba../aabcdcbaa./abbbcbbba./abcbbbcba./aabbcbbaa./.aabbbaa../..aaaaa.../....a.....')),
 sprig:ol(S('......a/.....aa/....aab/...aabb/..aabbc/...abbc/....aab/.....aa/......s/..a...s/.aba..s/..a.s.s/.s...ss/..ss..s/...ssss/.....ss/......s','h')),
 apple:S('....a/...aa/.b.ab/bbbab/.b.aa/s..sa/ss.ss/.ssss/....s','h')});
designs['borujerd']={fa:'بروجرد',en:'Borujerd',from:'Borujerd',type:'borujerd',like:['https://abadis.ir/fatofa/چهاربره/','https://fa.wikipedia.org/wiki/قالی_بروجرد','https://ahmadcarpets.com/borujerd/','https://rugtherock.com/blogs/magazine/herati-pattern-persian-rugs'],tone:['red','ivory','navy','blue'],
 dyes:[{k:'#1B1518',f:'#6A201B',g:'#98382E',t:'#A5463A',u:'#842E25',d:'#1F2A44',a:'#E6DAC0',b:'#C79A44',c:'#4A6C8C',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#1A1417',f:'#661F1A',g:'#8F2F27',t:'#9C3C32',u:'#7C271F',d:'#1F2A44',a:'#E6DAC0',b:'#4A6C8C',c:'#C79A44',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#0F1424',f:'#1F2A44',g:'#1F2A44',t:'#293757',u:'#182138',d:'#8F2F27',a:'#E6DAC0',b:'#4A6C8C',c:'#C79A44',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'},
  {k:'#0F1424',f:'#1A2540',g:'#1F2A44',t:'#2A3859',u:'#182138',d:'#8F2F27',a:'#E6DAC0',b:'#C79A44',c:'#4A6C8C',s:'#56683F',t2:'#BC6A33',i:'#EFE5CE'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.3,v!=2);R.paint(()=>p.g);yield;
  const fit=(H,q,odd)=>{let n=max(1,round(2*H/q));if(odd&&!(n%2))n++;return 2*H/n};
  if(v==0){
   R.frame([ln(p.k),ln(p.b,2),ln(p.k),{w:21,g:p.d,p:21,f:vine(p.s,p.k,21,.45),sp:[[ol(M.apple),F(p.a,p.t2,p.g,p.s)],[ol(M.r6),F(p.b,p.a,p.g)],[ol(M.apple),F(p.g,p.b,p.a,p.s)],[ol(M.r6),F(p.a,p.c,p.g)]],co:[ol(M.r8),F(p.a,p.b,p.g)]},ln(p.k),ln(p.a,2),ln(p.k)]);yield;
   const{FA,FB}=R,PA=fit(FA,72,1),PB=fit(FB,60,1),nr=a=>round(a/PA),L=(a,b)=>{const x=abs(a/PA*2-2*round(a/PA)),y=abs(b/PB*2-2*round(b/PB));return[x+y,x,y]};
   // the net: straight bars that part at every joint
   R.paint((a,b,z)=>{if(z!=1)return 0;const m=abs(L(a,b)[0]-1)*(PA*PB/2/hypot(PA,PB));return m<1?p.a:m<2?p.k:m<3.2?p.t2:m<4.2?p.k:0});R.each((a,b,i)=>{if(R.Z[i]==1&&abs(L(a,b)[0]-1)*(PA*PB/2/hypot(PA,PB))<4.2)R.Z[i]=2});yield;
   const d=ol(loz(7,[[.2,'c'],[.36,'k'],[.62,'b'],[.76,'k'],[1,'a']])),lo=ol(M.lotus),A=ceil(FA/PA)*2+1,Bn=ceil(FB/PB)*2+1,bird=ol(M.bird),eg=ol(M.eagle);
   const clip=(f)=>f;for(let j=-Bn;j<=Bn;j++)for(let i=-A;i<=A;i++){const x=i*PA/2,y=j*PB/2;if(abs(x)>FA+1||abs(y)>FB+1)continue;const e=abs(x)>FA-9||abs(y)>FB-9;
    if(mod(i+j,2)){if(!e)mod(j,2)?R.put(d,x,y,F(p.b,p.d,p.a)):R.put(lo,x,y,F(p.a,p.c,p.b,p.s),1,1)}
    else if(!e){const q=mod(abs(i)*2+abs(j)*3,5),C=[{a:p.a,b:p.c,c:p.b,e:p.k},{a:p.d,b:p.b,c:p.a,e:p.a},{a:p.b,b:p.a,c:p.d,e:p.k},{a:p.a,b:p.s,c:p.t2,e:p.k},{a:p.c,b:p.a,c:p.b,e:p.k}][q],s=x<0||(x==0&&mod(j,4)<2)?1:-1;q==1||q==4?R.put(eg,x,y,C,s,1):R.put(bird,x,y,C,s,1);for(const X of[-1,1])R.put(M.bud,x+X*PA*.19,y-PB*.1,F(p.b,p.a,p.k,p.s));for(const Y of[-1,1])R.put(M.r3,x,y+Y*PB*.3,F(p.b,p.a,p.d))}}
   yield;R.m2=1;R.scatter(1,{seed:3,gap:3,n:3000,l:[{s:M.dot,sym:1,P:[F(p.b,p.a),F(p.d,p.a)]}]})}
  if(v==1){
   R.frame([ln(p.k),dots(p.d,[p.a,p.c,p.g],7,8),ln(p.k),{w:19,g:p.a,p:19,f:vine(p.s,p.a,19,.55),sp:[[ol(M.r6),F(p.g,p.b,p.a)],[ol(M.bud),F(p.d,p.c,p.g,p.s)],[ol(M.r6),F(p.b,p.g,p.a)],[ol(M.bud),F(p.g,p.c,p.d,p.s)]],co:[ol(M.r7),F(p.g,p.c,p.d)]},ln(p.k),dots(p.g,[p.a,p.c,p.d],7,8),ln(p.k)]);yield;
   const{FA,FB}=R,PA=fit(FA,17,1),PB=fit(FB,19,1),m=round(FB/PB-.5),n=round(FA/PA-.5);
   const C=[{a:p.a,b:p.d,c:p.c,d:p.g},{a:p.a,b:p.b,c:p.a,d:p.g},{a:p.a,b:p.g,c:p.d,d:p.a},{a:p.a,b:p.d,c:p.a,d:p.t2},{a:p.a,b:p.s,c:p.a,d:p.g}];
   for(let j=-m;j<=m;j++){const h=mod(j,2);for(let i=-n;i<=n+(h?0:0);i++){const x=(i+(h?.5:0))*PA;if(abs(x)>FA-6)continue;R.put(M.bot,x,j*PB,C[mod([0,1,0,2,3,0,4][mod(i+3*j,7)],5)],mod(j,2)?-1:1,1);if((i+(h?1.5:1))*PA<FA-2)R.put(M.dot,x+PA/2,j*PB-PB*.5+1,F(p.c,p.a))}if(j%4==0)yield}}
  if(v==2){
   R.frame([ln(p.k),bars([p.d,p.c,p.d,p.a],3,3),ln(p.k),{w:21,g:p.g,p:23,f:vine(p.s,p.k,21,.5),sp:[[ol(M.r7),F(p.d,p.a,p.c)],[ol(M.apple),F(p.a,p.d,p.c,p.s)]],co:[ol(M.r8),F(p.a,p.d,p.c)]},ln(p.k),dots(p.a,[p.d,p.b,p.s,p.k],7,8),ln(p.k)]);yield;
   const{FA,FB,E}=R,A=E*(R.HB>140?.6:.74),H=FB*.68,ins=k=>(a,b)=>{const x=st(a,6),y=st(b,5);return x/A+y/H*.92<=k&&y<=H*.86*k&&x<=A*.94*k};
   const rim=[[1,p.k],[2,p.a],[1,p.k],[2,p.c],[1,p.k]];
   R.shape(ins(1),{o:[[1,p.k]],i:rim,fill:p.d,z:2});R.shape((a,b)=>{const e=min(FA,E+20)-abs(a);return st(e,6)/A+st(FB-abs(b),5)/H*.92<.62||e<0},{only:[1],i:rim,fill:p.d,z:3});yield;
   // pendant
   const c0=A+max(15,A*.13),r=max(13,FB*.17);R.line4([[A-4,0],[c0,0]],p.a,3,p.k);R.shape((a,b)=>st(abs(a)-c0,3)*.8+st(b,3)<=r*.8&&abs(b)<r*.72,{o:[[1,p.k]],i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.d,z:4});R.put4(M.r6,c0,0,F(p.a,p.c,p.d));
   R.shape(ins(.36),{o:[[1,p.k]],i:[[1,p.k],[2,p.c],[1,p.k]],fill:p.g,z:5});R.put(ol(ros(max(8,round(H*.16)),12)),0,0,F(p.a,p.d,p.c));yield;
   // great straight-stemmed flowers in the field, the same smaller in the red
   R.scatter(1,{seed:31,gap:3,n:2600,l:[{s:M.sprig,P:[F(p.a,p.d,p.c,p.s),F(p.c,p.d,p.a,p.s),F(p.b,p.a,p.d,p.s)]},{s:ol(star8(8,[[.2,'c'],[.34,'k'],[.6,'b'],[.7,'k'],[1,'a']])),sym:1,P:[F(p.a,p.b,p.d),F(p.s,p.a,p.c)]}]});R.strew(1,[p.a,p.b,p.c,p.d],{seed:7,s:p.s,big:0,gap:3});
   R.scatter(2,{seed:12,gap:3,n:2500,l:[{s:M.sprig,P:[F(p.a,p.b,p.c,p.s),F(p.g,p.c,p.a,p.k)]},{s:ol(M.r7),sym:1,P:[F(p.a,p.b,p.c),F(p.c,p.g,p.a)]}]});for(const z of[2,3,5])R.strew(z,z==5?[p.a,p.c,p.b,p.d]:[p.a,p.g,p.c,p.b],{seed:z,s:p.s,gap:3,t:z==3?5:1,big:z==3?1:0})}
  if(v==3){
   R.frame([ln(p.k),ln(p.b,2),ln(p.k),{w:17,g:p.d,p:18,sp:[[ol(M.star6),F(p.a,p.g,p.b)],[ol(M.four),F(p.b,p.g,p.a)]],co:[ol(M.star6),F(p.b,p.g,p.a)]},ln(p.k),ln(p.a,2),ln(p.k)]);yield;
   const{FA,FB}=R,PA=fit(FA,82,1),PB=fit(FB,96,1),ry=PB/2-1,rx=PA/2-1,C=[[p.d,p.t2],[p.s,p.c],[p.d,p.b],[p.c,p.a]];
   const units=C.map(([c1,c2],n)=>{const X=ceil(rx),Y=ceil(ry),fx=X*.47,fy=Y*.52,hex=(x,y)=>max(abs(x)/fx,abs(y)/fy*.62+abs(x)/fx*.4);
    // the long toothed leaves that bend round the frame
    const s=shp(X,Y,(x,y)=>{const e=hypot(x/rx,y/ry),t=mod(abs(y)+(abs(x)>rx*.6?0:abs(x)*.6),7)/7;return hex(x,y)>1.13&&e<.985-.09*t&&e>.6+.3*(abs(y)/ry)**3&&abs(x)>2.5+max(0,abs(y)-ry*.7)*.1},[[1,'k'],[1,'e'],[1,'k']],(x,y)=>{const e=hypot(x/rx,y/ry);return abs(e-.78)<.022?'e':mod(abs(y)+round(abs(x)*.7),6)<1?'k':'d'});
    const f=shp(ceil(fx)+1,ceil(fy*1.62)+1,(x,y)=>hex(x,y)<=1,[[1,'k'],[2,'a'],[1,'k'],[1,'b'],[1,'k']],'f'),crown=ol(S('..........a/.....a...aa/a....a...aa/aa..aaa.aaa/aa..aba.aba/aba.aba.aba/abaaabaabba/abbaabbabbb/.abbabbabbc/.aabbbbbbcc/..abbccbbcc/..aabcccbcd/...abbccccd/...aabbcccc/....aabbbbc/.....aabbbb/......aaabb/.s......aaa/.ss...s...s/..sss.sss.s/...ssssssss/.....ss..ss/..........s/......s...s/.......ss.s/........sss/..........s','h'));
    return{s:over(s,[f,0,0],[crown,0,0]),P:{d:c1,e:c2,a:p.a,b:n%2?p.t2:p.b,c:p.d,f:p.u,k:p.k,s:p.s}}});yield;
   const m=round(FB/PB-.5),n=round(FA/PA-.5);for(let i=-n;i<=n;i++)for(let j=-m;j<=m;j++){const U=units[mod(abs(i)+2*abs(j),4)];R.put(U.s,i*PA,j*PB,U.P)}
   for(let i=-n-1;i<=n;i++)for(let j=-m-1;j<=m;j++){const x=(i+.5)*PA,y=(j+.5)*PB,e=abs(x)>FA-9||abs(y)>FB-9;if(!e)R.put(ol(M.star6),x,y,F(p.a,p.d,p.b))}yield;R.m2=1;R.strew(1,[p.a,p.b,p.c,p.d],{seed:5,big:0,gap:2,s:p.s})}
  yield;R.done();yield}};
/* ------------------------------------------------ 4 Qazvin: two city carpets with the fine pen, the colour card and a village rug */
/* a full frame set out from the four corners */
function*r2frame(g,w,h,cx,cy,B,fn){const X=max(cx,w-cx),Y=max(cy,h-cy);for(const sx of[1,-1])for(const sy of[1,-1]){if((sx>0?w-cx:cx)<X-B-2&&(sy>0?h-cy:cy)<Y-B-2)continue;g.save();g.translate(cx+sx*X,cy+sy*Y);g.scale(-sx,-sy);g.beginPath();g.rect(0,0,X+.2,Y+.2);g.clip();yield*frame(g,X,Y,fn,B);g.restore();yield}}
designs['qazvin']={fa:'قزوین',en:'Qazvin',from:'Qazvin',type:'qazvin',like:['https://fa.wikipedia.org/wiki/%D9%82%D8%A7%D9%84%DB%8C_%D9%82%D8%B2%D9%88%DB%8C%D9%86','https://socialhistory.ihcs.ac.ir/article_8919_9fd7c9fc436c0b439e0b56159eafacc8.pdf','https://losangeleshomeofrugs.com/9-2-x-4-9-kazvin-authentic-persian-hand-knotted-area-rug-110235/','https://thepersianknot.com/qazvin-1278/'],tone:['ivory','blue','red','rose'],
 dyes:[{k:'#2A1C1C',f:'#7A2419',g:'#ECE8E4',t:'#F7F4EE',u:'#DCD4CA',d:'#1C2036',a:'#A33324',b:'#3D5C96',c:'#D8707A',s:'#7C6A55',t2:'#4E6B4A',i:'#F7F0E2'},
  {k:'#171A2E',f:'#223A78',g:'#E8DDC4',t:'#F0E7D2',u:'#D8CBAE',d:'#1B1E30',a:'#A3231F',b:'#2F4F9A',c:'#D9B98A',s:'#5C7A5A',t2:'#9A6E2E',i:'#EDE8DE'},
  {k:'#15151A',f:'#6E151B',g:'#8E1C22',t:'#9C2A2F',u:'#7A161C',d:'#1B2424',a:'#E9DEC8',b:'#D88A86',c:'#C8682E',s:'#3E7A78',t2:'#8A5E3C',i:'#EFE6D4'},
  {k:'#4A3230',f:'#74403C',g:'#E8DCC2',t:'#F2E8D2',u:'#DACBAC',d:'#E3B9B0',a:'#C97F7C',b:'#7F9FB6',c:'#A8483E',s:'#8E8A62',t2:'#6F8A6E',i:'#F6EFDF'}],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o;
  if(v==0||v==3){const m=h>w*1.1?22:v?40:42,B=13+m+11+5,X=max(cx,w-cx),Y=max(cy,h-cy),FX=X-B,FY=Y-B,vert=h>w*1.1,pale=v==3,LX=vert?FY:FX,LY=vert?FX:FY,A=min((o.W||350)*.78,LX*(h>400&&!vert?.6:.8)),H=min(LY*.76,A*.66),tp=O=>vert?O.map(([x,y])=>[y,x]):O;
   const O=tp(contour(A,H,5,.3,1.28)),W2=tp(contour(A+25,H+25,5,.3,1.28)),big=q=>q.map(([x,y])=>[x,y]);
   g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,3,1);yield;
   // the white ground: branches that curl like tendrils, dark bunches like grapes
   const G=[[.42,.86],[.7,.56],[.93,.83],[.97,.3],[.62,.93]].map(([x,y])=>[x*LX*.94,y*LY*.92]).filter(([x,y])=>(x/(A+60))**1.6+(y/(H+44))**1.6>1).map(q=>vert?q.reverse():q),c1=A+44,pend=vert?[0,c1]:[c1,0];
   const f=field(FX,FY,k=>{k.fillStyle='#000';k.fillRect(0,0,FX+1,FY+1);k.globalCompositeOperation='destination-out';trace(k,O);k.fill();bands(k,O,[[62,'#000']]);for(const[x,y]of G){k.beginPath();k.arc(x,y,15,0,TAU);k.fill()}k.beginPath();k.arc(...pend,28,0,TAU);k.fill()},p,{seed:pale?12:8,scale:pale?1.12:1,big:1.5,fill:.8});yield;yield*four(g,cx,cy,w,h,f);
   const grape=(x,y,r)=>{leaf(g,x,y-r*.7,r*.9,-.5,.8,p,p.t2);leaf(g,x,y-r*.7,r*.9,PI+.5,-.8,p,p.t2);for(let j=0;j<5;j++)for(let i=0;i<=4-j;i++){const X=x+(i-(4-j)/2)*r*.36,Y=y+(j-1.6)*r*.33;dot(g,X,Y,r*.21,p.k);dot(g,X,Y,r*.16,pale?p.b:'#4A3558');dot(g,X-.5,Y-.5,r*.05,p.i)}};
   for(const sx of[1,-1])for(const sy of[1,-1])for(const[x,y]of G)grape(cx+sx*x,cy+sy*y,13);yield;
   // the medallion
   const q=pale?{...p,g:T(p.g,.03),t:'#FBF5E8',u:T(p.g,-.03)}:{...p,g:'#A33324',t:'#B2442F',u:'#8E2A1D',a:'#F0E6D6',b:'#33508C',c:'#E39A98',s:'#DD9A92',t2:'#6A5636',d:'#1C2036'},I=pale?polar(H*.42,t=>.86+.14*abs(cos(t*6))**.6):polar(H*.36,t=>.84+.16*abs(cos(t*4))**.6);
   g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=q.g;g.fill();g.save();g.clip();under(g,-cx,-cy,w,h,q,5,1);g.restore();g.restore();
   const mx=ceil(min(X,vert?H:A)),my=ceil(min(Y,vert?A:H)),f2=field(mx,my,k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[22,'#000']]);trace(k,I);k.fill();bands(k,I,[[14,'#000']])},q,{seed:pale?6:4,scale:.9,big:1.4});yield;yield*four(g,cx,cy,w,h,f2);
   g.save();g.translate(cx,cy);
   if(!pale){bands(g,O,[[11,p.k],[9.6,'#6A5636'],[8,'#8D7240'],[6,'#6A5636'],[3.6,p.k],[2.2,'#C9A45E']]);along(O,13,(x,y,a,i)=>{leaf(g,x,y,8,a+.5,.8,p,'#B08D4E');leaf(g,x,y,8,a+PI-.5,-.8,p,'#8D7240')})}
   else{bands(g,O,[[3,p.a],[1.4,p.i]]);along(O,15,(x,y,a,i)=>{leaf(g,x,y,8,a+.7,.8,p,p.t2);leaf(g,x,y,8,a+PI-.7,-.8,p,p.s);rosette(g,x,y,i%2?6.4:4.6,8,p,a,i%4==1?0:i%2?2:1)})}yield;
   trace(g,I);g.fillStyle=pale?p.d:'#1C2036';g.fill();bands(g,I,[[8,p.k],[6.8,p.i],[4,p.k],[2.8,p.c]]);const r=H*(pale?.42:.36);for(let i=0;i<8;i++){const t=i*TAU/8;leaf(g,cos(t)*r*.3,sin(t)*r*.3,r*.42,t+.5,.7,q,p.t2);leaf(g,cos(t)*r*.3,sin(t)*r*.3,r*.42,t-.5,-.7,q,p.t2);rosette(g,cos(t)*r*.62,sin(t)*r*.62,r*.15,8,pale?p:q,t,i%2?1:0)}rosette(g,0,0,r*.36,12,{...p,a:pale?p.i:'#D9A84A',b:p.a},0,0);
   // a separate drop above and below, wrapped by curled leaves
   for(const s of[1,-1]){g.save();vert?g.rotate(s*PI/2):g.rotate(s>0?0:PI);g.translate(c1,0);for(const e of[1,-1]){leaf(g,-20,e*3,26,e*.75,-e*1.5,p,pale?p.s:'#7B6242');leaf(g,-18,e*2,17,e*1.6,-e*1.4,p,p.t2);leaf(g,20,e*2,15,PI-e*.9,e*1.2,p,pale?p.s:'#7B6242')}ogee(g,24,11,-19);ink(g,pale?p.b:'#A33324',p.k,3);g.strokeStyle=pale?p.i:'#C9A45E';g.lineWidth=1.2;g.stroke();for(const e of[1,-1]){leaf(g,-4,0,11,e*.8,-e*.6,q,q.t2);leaf(g,2,0,11,PI+e*.8,e*.6,q,q.c)}rosette(g,-10,0,3.6,6,q,0,1);rosette(g,11,0,3.6,6,q,0,1);rosette(g,0,0,5,8,q,0,0);g.restore()}
   // the wreath: pink roses and blue berries among feathery leaves
   along(W2,33,(x,y,a,i)=>{if(abs(vert?y:x)>A+4)return;const n=a-PI/2;for(const e of[-1,1]){leaf(g,x,y,17,a+(e>0?0:PI)+e*.25,e*.7,p,p.t2);leaf(g,x,y,14,n+e*.9,e*.7,p,p.t2);leaf(g,x,y,12,n+PI+e*1,e*.7,p,p.s);for(let k=0;k<4;k++){const t=k*1.6,X=x+cos(a)*e*11+cos(t)*2.2,Y=y+sin(a)*e*11+sin(t)*2.2;dot(g,X,Y,1.9,p.k);dot(g,X,Y,1.4,p.b)}}rosette(g,x,y,8.6,8,{...p,a:i%2?p.c:T(p.c,.07),b:p.a,c:T(p.c,-.08)},a,i%2?0:4);rosette(g,x+cos(n)*9,y+sin(n)*9,4,6,p,a,1)});g.restore();yield;
   const bp=pale?{...p,g:'#DDA9A0',t:'#E6B8AF',u:'#D29A92',d:'#E8DCC2',a:'#F4EAD6',c:'#A8483E'}:{...p,g:'#1F2F63',t:'#2C4080',u:'#17234C',a:'#EDE3D2',b:'#B23A32',c:'#7FA0CC',s:'#A98F5C',t2:'#5E8270'},gp=pale?{...p,b:'#C98F88',d:p.g}:{...p,b:'#A33324',a:'#D9C08E',c:'#7FA0CC',d:'#2450A0'};
   yield*r2frame(g,w,h,cx,cy,B,function*(g,L){g.fillStyle=p.k;g.fillRect(0,0,L+9,B);guard(g,L,0,13,gp,3,gp.b);yield;const e=L-13-m/2,s=e/max(1,round(e/m/1.2))/m;yield*main(g,L,13,m,bp,bp.g,{off:13+m/2,v:0,step:s});yield;guard(g,L,13+m,11,gp,0,gp.d);guard(g,L,24+m,5,gp,2)});return}
  if(v==1){const R=loom(g,w,h,p,o,1,1);R.paint(()=>p.g);
   R.frame([ln(p.k),ln(p.a,3),ln(p.k),{w:17,g:p.b,p:19,sp:[[M.star6,F(p.i,p.a,p.i)],[ol(M.four),F(p.a,p.i,p.c)]],co:[M.star6,F(p.a,p.i,p.b)]},ln(p.k),ln(p.a,2),ln(p.i,2),ln(p.k)]);yield;
   const{FA,FB}=R,odd=(H,q)=>{let n=max(1,round(2*H/q));return n%2?n:2*H/q>n?n+1:n-1},na=odd(FA,FA<120?50:82),nb=odd(FB,FA<120?50:82),PA=2*FA/na,PB=2*FB/nb,r=min(PA,PB)/2,W=['#D8707E','#A3231F','#2450A0','#EDE8DE','#C8922E','#7A6A58','#5E9A8E','#8E1838','#D3682E','#8FB2D0','#1F2A54','#3F6F4C','#B98A5A','#6C4A72'];
   const col=(a,b)=>{const i=round(a/PA),j=round(b/PB);return j==-(nb-1)/2&&!i?'#10121E':W[mod(i*5+j*3+(i*j%3)*2+7,14)]},loc=(a,b)=>[abs(a-round(a/PA)*PA)/(PA/2),abs(b-round(b/PB)*PB)/(PB/2)];
   R.shape((a,b)=>{if(abs(a)>FA||abs(b)>FB)return 0;const[x,y]=loc(a,b);return max(x,y)<=.6||hypot(x-.56,y)<.41||hypot(x,y-.56)<.41||abs(x-.64)+abs(y-.64)<.16},{i:[[1,p.k],[2,(a,b)=>{const c=col(a,b);return okl(c)[0]>.72?p.a:p.i}],[1,p.k]],fill:col,z:2});yield;
   for(let i=-(na-1)/2;i<=(na-1)/2;i++)for(let j=-(nb-1)/2;j<=(nb-1)/2;j++){const x=i*PA,y=j*PB,c=col(x,y),l=okl(c)[0]>.6,e=l?T(c,-.3,1.2):T(c,.34,.8);for(let k=0;k<4;k++){const X=[1,0,-1,0][k],Y=[0,1,0,-1][k];R.put(M.bud,x+X*0,y+Y*(Y?r*.36:0)+(Y?0:0),X?0:F(e,c,e,e),1,Y>0?-1:1)}R.put(M.leaf,x+r*.38,y,F(e,c));R.put(M.leaf,x-r*.38,y,F(e,c),-1);R.put(ros(9),x,y,F(e,l?T(c,-.16):T(c,.18),c))}yield;
   // strings of small flowers in the light bands between the panels
   for(let i=-(na+1)/2;i<(na+1)/2;i++)for(let j=-(nb+1)/2;j<(nb+1)/2;j++){const x=(i+.5)*PA,y=(j+.5)*PB,ea=abs(x)>FA-2,eb=abs(y)>FB-2;if(!ea&&!eb){R.put(ol(M.r6),x,y,mod(i+j,2)?F(p.a,p.c,p.i):F(p.b,p.c,p.i));for(const[X,Y]of[[1,0],[-1,0]])R.put(M.leaf,x+X*13,y,F(p.s,p.t2),X)}}
   R.m2=0;R.scatter(1,{seed:3,gap:1,n:9000,l:[{s:M.r4,sym:1,P:[F(p.a,p.c,p.i),F(p.b,p.i,p.a)]},{s:M.r3,sym:1,P:[F(p.a,p.i,p.c),F(p.b,p.i,p.c)]}]});R.scatter(1,{seed:4,gap:1,n:9000,l:[{s:M.dot,sym:1,P:[F(p.s,p.t2),F(p.t2,p.a)]}]});yield;R.done();yield;return}
  const R=loom(g,w,h,p,o,1.35);R.paint(()=>p.g);R.frame([ln(p.k),{...dots(p.k,[p.c,p.b,p.s],7,8)},ln(p.b),ln(p.k),{w:19,g:'#2E2A48',p:21,sp:[[ol(okt(7,[[.2,'c'],[.34,'k'],[.62,'b'],[.76,'k'],[1,'a']])),F(p.a,p.g,p.b)],[ol(M.leaf),F(p.t2,p.g)],[S('...a.../..aaa../.aa.aa./aa...aa'),F(p.a)],[ol(M.leaf),F(p.g,p.b)]],co:[ol(M.star6),F(p.a,p.g,p.c)]},ln(p.k),ln(p.b),{...dots(p.k,[p.b,p.c,p.s],7,8)},ln(p.k)]);yield;
  const{FA,FB,E}=R,A=min(FA-3,E),H=FB*.93,big=R.HB>140;
  R.shape((a,b)=>{const x=st(a,5),n=abs(abs(a)-A*.2)<7?12:abs(abs(a)-A*.2)<13?6:0;return abs(b)<=H-n&&x*.62+st(b,4)*A/H*.5<=A*.8&&abs(a)<=A},{i:[[1,p.k],[2,p.a],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
  const A2=A*(big?.4:.47),H2=FB*.56,hx=k=>(a,b)=>max(st(b,2)/H2,st(a,4)/A2*.62+st(b,4)/H2*.44)<=k&&abs(a)<=A2*1.5*k,Ax=A2/.62;
  R.shape(hx(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[5,(a,b)=>mod(abs(a)+abs(b),8)<4?p.b:p.g],[1,p.k]],fill:p.g,z:3});
  // the neck and its lantern
  const a0=Ax,a1=a0+(A-a0)*.4,r=max(12,min(FB*.15,(A-a0)*.28));R.strew(5,[p.a,p.g,p.c,p.b],{big:0,gap:2});R.line4([[a0-3,0],[a1,0]],p.g,3,p.a);R.shape((a,b)=>{const x=abs(a)-a1,y=st(b,4);return y<=r&&abs(x)<=r&&st(x,4)+y<=r*1.25||(y<=r*.45&&abs(x)<=r*1.35)},{o:[[1,p.k]],i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.g,z:4});R.put4(M.star6,a1,0,F(p.a,p.d,p.c));
  R.shape(hx(.34),{o:[[1,p.k]],i:[[1,p.k],[4,(a,b)=>mod(abs(a)+abs(b),6)<3?p.a:p.t2],[1,p.k]],fill:p.t2,z:5});R.put(M.star6,0,0,F(p.a,p.g,p.b));R.strew(5,[p.a,p.g,p.c,p.d],{t:3,gap:3,big:0});yield;
  const car=ol(S('a.......a/.a..a..a./..a.a.a../...aaa.../aaaacaaaa/...aaa.../..a.a.a../.a..a..a./a.......a')),bl=[...BIG.slice(0,2),BIG[3],ol(M.tulip),car];
  R.strew(2,[p.a,p.b,p.c,p.s,p.t2],{seed:5,t:1.5,B:bl});R.strew(3,[p.a,p.d,p.b,p.s,p.c],{seed:9,t:1.5,B:bl});R.strew(1,[p.a,p.b,p.d,p.c],{seed:4,t:2,B:bl});yield;R.done();yield}};
/* ------------------------------------------------ 5 Ilam: the pool and the jamak */
designs['ilam']={fa:'ایلام',en:'Ilam',from:'Ilam',type:'ilam',like:Array(4).fill('https://hsi.kashanu.ac.ir/article_112038_7a72a98051fff0f8a81c2ac32423ba2c.pdf'),tone:['red','red','rose','brown'],
 dyes:[{k:'#160F14',f:'#6E1A20',g:'#A02A30',t:'#AE383C',u:'#8A2228',d:'#221F24',a:'#E5D8BF',b:'#CC6B34',c:'#D06A80',s:'#4F6A4A',t2:'#26294A',i:'#EFE5D0'},
  {k:'#160F14',f:'#74181F',g:'#B52B33',t:'#C2393F',u:'#9C232B',d:'#221F24',a:'#E5D8BF',b:'#C99A3C',c:'#D06A80',s:'#4A7350',t2:'#23264A',i:'#F0E7D4'},
  {k:'#161428',f:'#6A1A26',g:'#A02A30',t:'#AE383C',u:'#8A2228',d:'#26294A',a:'#EFE5D0',b:'#4C6FA0',c:'#D98498',s:'#5E8258',t2:'#C99A3C',i:'#F3EAD8'},
  {k:'#17162A',f:'#4E3B28',g:'#A98A63',t:'#B59872',u:'#987A55',d:'#26294A',a:'#E5D8BF',b:'#8E2F2C',c:'#7E9CB4',s:'#5C4630',t2:'#A02A30',i:'#EFE5D0'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.35),big=R.HB>140;R.paint(()=>p.g);const hk=ol(S('.aaaaaa/aaaaaaa/aa...aa/aa...aa/aa.aaaa/aa.aaa./aa...../aa.....')),hk2=ol(S('.aaaa/.a..a/.a.../aa.../a....'));
  const bf=ol(M.bfly),lf=ol(M.leaf);
  R.frame(v==0?[ln(p.k),zig(p.d,p.a,p.k,8,12,p.b),ln(p.k),{w:19,g:p.d,p:20,sp:[[ol(M.r7),F(p.b,p.c,p.a)],[lf,F(p.s,p.a)],[bf,F(p.c,p.a,p.b)],[lf,F(p.b,p.a)]],co:[ol(M.r7),F(p.c,p.a,p.b)]},ln(p.k),zig(p.a,p.g,p.k,8,12,p.d),ln(p.k)]:
   v==1?[ln(p.k),teeth(p.g,p.a,5,8),ln(p.k),{w:19,g:p.t2,p:20,f:(s,t,P)=>abs(mod(s+(t-9)*(s<0?-1:1)*.9,P)-P/2)<1.1?p.s:0,sp:[[ol(M.r6),F(p.a,p.g,p.b)],[ol(M.r6),F(p.g,p.a,p.b)]],co:[ol(M.r7),F(p.a,p.g,p.s)]},ln(p.k),teeth(p.a,p.g,5,8),ln(p.k)]:
   v==2?[ln(p.k),dots(p.g,[p.a,p.t2,p.d],7,8),ln(p.a),ln(p.k),{w:19,g:p.d,p:20,sp:[[ol(M.r7),F(p.a,p.g,p.g)],[lf,F(p.g,p.a)],[ol(M.r7),F(p.g,p.a,p.a)],[lf,F(p.a,p.g)]],co:[ol(M.r7),F(p.a,p.b,p.g)]},ln(p.k),ln(p.a),dots(p.g,[p.a,p.s,p.d],7,8),ln(p.k)]:
   [ln(p.k),ln(p.d,3),ln(p.k),{w:19,g:p.g,p:20,sp:[[ol(M.r7),F(p.d,p.c,p.a)],[lf,F(p.s,p.a)],[ol(M.star6),F(p.b,p.a,p.d)],[lf,F(p.d,p.c)]],co:[ol(M.r7),F(p.d,p.b,p.a)]},ln(p.k),zig(p.d,p.c,p.k,7,12),ln(p.k)]);yield;
  const{FA,FB,E}=R;
  // the stepped wave along both long sides
  if(v<2){const wv=a=>st(tri(a,48)*13,3)+(v?5:4);R.shape((a,b)=>FB-abs(b)<=wv(a)&&FB-abs(b)>(v?wv(a)-3:-1),{only:[1],o:v?0:[[1,p.k],[1,p.b]],fill:p.d,z:7});if(v)R.paint((a,b,z)=>0)}
  const jam=(a0,S,n=.3,q=.3)=>(a,b)=>{const x=abs(a-a0),y=abs(b);return x<=S&&y<=S&&!(x<S*n&&y>S*(1-q))&&!(y<S*n&&x>S*(1-q))};
  const four=(a,b)=>{const q=14,U=(a+b+400*q)/q,V=(a-b+400*q)/q,i=floor(U),j=floor(V),x=U-i,y=V-j;if(x<.12||y<.12)return p.k;if(abs(x-.56)<.06||abs(y-.56)<.06)return p.d;return[p.b,p.c,p.g,p.a][mod(i-j,2)*2+mod(i,2)]};
  if(v==0||v==3){const S0=min(E*(v?.27:.22),FB*(v?.56:.5)),a0=E*(v?.62:.585),A=E*(v?.17:.27),H=FB*(v?.34:.52);
   R.line([[-a0,0],[a0,0]],p.k,7);R.line([[-a0,0],[a0,0]],v?p.d:p.b,3);
   R.shape(jam(0,S0),{o:[[1,p.k],[1,v?p.c:p.b]],i:[[1,p.d],[1,v?p.b:p.c]],fill:p.d,z:2});for(const x of[1,-1])for(const y of[1,-1]){R.put(hk,x*(S0+5),y*(S0-3),F(p.d),x,y);R.put(hk,x*(S0-3),y*(S0+5),F(p.d),x,y,1)}
   // the upright panel in its heart
   const pa=S0*.42,pb=S0*.3;R.shape((a,b)=>abs(a)<=pa&&abs(b)<=pb,{i:[[1,p.k],[3,(a,b)=>mod(abs(a)+abs(b),6)<3?p.a:(v?p.b:p.c)],[1,p.k]],fill:v?p.c:p.a,z:3});R.put(loz(max(5,round(pb*.72)),[[.25,'c'],[.4,'k'],[.7,'b'],[.82,'k'],[1,'a']],1.5),0,0,F(v?p.b:p.c,p.a,p.d));R.scatter(3,{gap:1,n:900,l:[{s:M.dot,sym:1,P:[F(v?p.b:p.c,v?p.a:p.b)]}]});
   R.strew(2,v?[p.c,p.a,p.b]:[p.b,p.c,p.a,p.g],{seed:6,B:[ol(M.r7)],gap:3});yield;
   if(!v){R.shape((a,b)=>st(abs(a)-a0,5)/A+st(b,5)/H<=1,{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[4,p.d],[1,p.b]],fill:four,z:4});const r=min(A,H)*.3;R.shape((a,b)=>st(abs(a)-a0,3)+st(b,3)<=r,{o:[[1,p.k]],i:[[1,p.a],[1,p.k]],fill:p.d,z:5});R.put4(ol(M.r6),a0,0,F(p.b,p.a,p.c));
    for(let i=1;i<4;i++)R.put4(hk2,a0+A*(1-i/4)+4,H*i/4+4,F(p.d))}
   else{for(const s of[1,-1]){const Q=s>0?[A,H*1.25]:[A*1.15,H*.85];R.shape((a,b)=>st(a-s*a0,4)/Q[0]+st(b,4)/Q[1]<=1&&(s>0||1),{o:[[1,p.k]],i:[[1,p.k],[1,p.c],[1,p.k]],fill:p.d,z:4});const r=min(...Q)*.42;R.shape((a,b)=>st(a-s*a0,3)+st(b,3)<=r,{i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.b,z:5});R.put(M.star,s*a0,0,F(p.a,p.d,p.c));for(let i=1;i<3;i++)for(const x of[1,-1])for(const y of[1,-1])R.put(hk2,s*a0+x*(Q[0]*(1-i/3)+4),y*(Q[1]*i/3+4),F(p.d),x,y);if(s<0)R.line([[-a0-Q[0],0],[-a0-Q[0]-14,0]],p.d,3);else for(const y of[1,-1])R.put(hk,a0+Q[0]+6,y*6,F(p.d),1,y)}}yield;
   // hooked corner pieces, brackets that open to the field
   const C=FB*.42,X=min(FA,E+14);R.shape((a,b)=>{const x=X-abs(a),y=FB-abs(b),s=st(x,6)+st(y,6);return(s<=C&&(!v||s>C*.62||x<4||y<4))||(!v&&x<0)},{only:v?[1]:[1,7],i:v?[[1,p.k]]:[[1,p.k],[1,p.b],[1,p.k]],fill:p.d,z:6});for(let i=1;i<4;i++){const e=C*i/4;R.put4(hk,X-(C-e)-6,FB-e-5,F(p.d))}
   if(!v)R.strew(6,[p.b,p.c,p.a],{seed:3,t:4});
   R.one=v; // its two pools are not alike
   if(v)R.strew(1,[p.d,p.b,p.c,p.s],{seed:4,gap:9,mid:900,small:700,B:[ol(M.star6),ol(M.r7),ol(loz(7,[[.3,'c'],[.6,'b'],[1,'a']]))]});else R.scatter(1,{seed:4,gap:8,n:900,l:[{s:M.r5,sym:1,P:[F(p.a,p.b,p.d),F(p.b,p.a,p.d)]},{s:M.dot,sym:1,P:[F(p.a,p.c)]}]})}
  if(v==1){const a0=E*.6,A=E*.27,H=FB*.5,S1=E*.17,S2=FB*.52;R.line([[-a0,0],[a0,0]],p.k,5);R.line([[-a0,0],[a0,0]],p.a,1);
   const chq=(a,b)=>mod(floor(abs(a)/2)+floor(abs(b)/2),4)==0&&mod(abs(a),4)<2&&mod(abs(b),4)<2?p.a:p.d;
   R.shape((a,b)=>st(abs(a)-a0,4)/A+st(b,4)/H<=1,{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[2,p.k]],fill:chq,z:4});const r=min(A,H)*.36;R.shape((a,b)=>st(abs(a)-a0,3)+st(b,3)<=r,{o:[[2,p.k]],i:[[1,p.a],[1,p.k]],fill:p.g,z:5});R.put4(ol(M.r6),a0,0,F(p.a,p.b,p.d));yield;
   // the beetle's antennae and arms above, a pointed foot below
   const e=a0+A;for(const y of[1,-1]){R.line([[e-6,y*3],[e+9,y*8],[e+20,y*8],[e+20,y*14],[e+15,y*14]],p.k,3);for(const x of[-.35,.35])R.line([[a0+x*A,y*H*.66],[a0+x*A,y*(H*.66+11)],[a0+x*A+6,y*(H*.66+11)]],p.k,3);R.line([[-e+4,y*2],[-e-6,y*8],[-e-18,0]],p.k,3)}
   // the flat jamak with crossed lines
   R.shape((a,b)=>abs(a)<=S1&&abs(b)<=S2,{o:[[1,p.k],[2,p.a],[1,p.k]],i:[[3,p.d],[1,p.c]],fill:(a,b)=>{const d=abs(st(abs(a)/S1*S2,5)-st(abs(b),5));return d<3?p.a:d<6?p.b:d<9?p.g:p.d},z:3});R.put(loz(max(6,round(S1*.42)),[[.25,'c'],[.38,'k'],[.62,'b'],[.76,'k'],[1,'a']],1.4),0,0,F(p.b,p.a,p.g));const fl=ol(M.r5);R.put4(fl,S1*.55,0,F(p.g,p.a,p.b));R.put4(fl,0,S2*.6,F(p.b,p.a,p.g));R.put4(M.dia,0,S2*.32,F(p.a,p.c,p.g));yield;
   R.one=1;R.strew(1,[p.a,p.b,p.s,p.d],{seed:4,gap:6,B:[ol(M.r7),ol(M.star6),ol(M.palm)],mid:900,small:900})}
  if(v==2){const c=R.chain(212/R.u),A=c.P*.49,H=FB*.68,q=a=>a-c.near(a)*c.P,cr=k=>(a,b)=>{const x=abs(q(a))/A/k,y=abs(b)/H/k;return(x<=1&&y<=.4)||(x<=.82&&y<=.62)||(x<=.62&&y<=.8)||(x<=.4&&y<=1)};
   R.shape(cr(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[3,p.d],[2,p.a],[1,p.k]],fill:p.g,z:2});R.shape((a,b)=>st(q(a),4)/A+st(b,4)/H<=.6,{o:[[1,p.k]],i:[[2,p.a],[1,p.k],[3,p.b],[1,p.k]],fill:p.c,z:3});R.shape((a,b)=>st(q(a),3)/A+st(b,3)/H<=.32,{i:[[1,p.k],[1,p.a],[1,p.k]],fill:p.d,z:4});c.at.forEach(m=>R.put(ol(M.r7),m,0,F(p.a,p.c,p.t2)));yield;
   const C=FB*.4,cn=(a,b)=>st(FA-abs(a),6)+st(FB-abs(b),6);R.shape((a,b)=>cn(a,b)<=C,{only:[1],i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.s,z:6});R.shape((a,b)=>cn(a,b)<=C*.5,{only:[6],i:[[1,p.k]],fill:p.a,z:6});
   R.scatter(3,{seed:3,gap:2,n:2500,l:[{s:M.star,sym:1,P:[F(p.d,p.a,p.g),F(p.a,p.d,p.b)]},{s:M.dia,sym:1,P:[F(p.d,p.a,p.b)]}]});
   for(const z of[1,2])R.scatter(z,{seed:5,gap:5,n:4000,l:[{s:M.r5,sym:1,P:[F(p.a,p.s,p.d),F(p.b,p.a,p.d),F(p.s,p.a,p.t2),F(p.t2,p.a,p.d)]},{s:M.r4,sym:1,P:[F(p.a,p.b,p.d),F(p.t2,p.a,p.d)]}]});for(const z of[1,2])R.scatter(z,{seed:8,gap:3,n:2500,l:[{s:M.dia,sym:1,P:[F(p.a,p.d,p.t2),F(p.b,p.a,p.d)]},{s:M.bar,sym:1,P:[F(p.s,p.a),F(p.a,p.a)]}]})}
  yield;R.done(v==3?.035:.02);yield}};
/* hooks on the four slanting sides of a lozenge round (m,0) */
const HK=ol(S('.aaaaaa/aaaaaaa/aa...aa/aa...aa/aa.aaaa/aa.aaa./aa...../aa.....')),HS=ol(S('.aaaa/.a..a/.a.../aa.../a....')),
 hooks=(R,m,A,B,n,s,P,d=4)=>{for(let i=1;i<n;i++)for(const x of[1,-1])for(const y of[1,-1])R.put(s,m+x*(A*(1-i/n)+d),y*(B*i/n+d),Array.isArray(P)?P[i%P.length]:P,x,y)};
const L4=[[.25,'c'],[.38,'k'],[.62,'b'],[.76,'k'],[1,'a']];
/* ------------------------------------------------ 6 Baba Heydar: one, two or three great pools */
designs['baba-heydar']={fa:'باباحیدر',en:'Baba Heydar',from:'Baba Heydar',type:'baba-heydar',like:['https://goljaam.icsa.ir/article-1-935-fa.pdf','https://goljaam.icsa.ir/article-1-935-fa.pdf','https://goljaam.icsa.ir/article-1-935-fa.html','https://goljaam.icsa.ir/article-1-935-fa.pdf'],tone:['navy','red','red','blue'],
 dyes:[{k:'#12131F',f:'#23294A',g:'#23294A',t:'#2D3459',u:'#1C213D',d:'#64202A',a:'#E8E0D2',b:'#A5242C',c:'#B98E4A',s:'#6F7F9A',t2:'#A5242C',i:'#EFE8DB'},
  {k:'#14121C',f:'#6E1A20',g:'#A82A2E',t:'#B5383A',u:'#922227',d:'#232C52',a:'#E9E1D1',b:'#64202A',c:'#B98E4A',s:'#4A5C8C',t2:'#C8723A',i:'#EFE8DB'},
  {k:'#12131F',f:'#6A181F',g:'#A5242C',t:'#B2333A',u:'#8E1E25',d:'#23294A',a:'#E8E0D2',b:'#B98E4A',c:'#4C6A98',s:'#64202A',t2:'#C8723A',i:'#EFE8DB'},
  {k:'#12131F',f:'#232C52',g:'#232C52',t:'#2D3763',u:'#1C2443',d:'#A82A2E',a:'#E9E1D1',b:'#C8723A',c:'#6B88B4',s:'#64202A',t2:'#B98E4A',i:'#EFE8DB'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.4),big=R.HB>130;R.paint(()=>p.g);
  const lz=ol(loz(8,L4)),brk=ol(S('......a/.....aa/....aab/..a..ab/.aaa.bc/aabaacc/.aaa.bc/..a..ab/.s..aab/.ss..aa/..sss.a/....sss/......s','h'));
  const sqb=ol(mk(8,8,(x,y)=>{const m=max(abs(x),abs(y));return m>7?'a':m>6?'k':hypot(x,y)<1.5?'c':hypot(x,y)<3?'k':abs(abs(x)-abs(y))<1.2?'a':'b'}));
  R.frame(v==0?[ln(p.k),{w:25,g:p.d,p:27,sp:[[ol(ros(11)),F(p.a,p.c,p.b)],[ol(loz(10,L4)),F(p.b,p.a,p.g)]],co:[x2(ol(M.star)),F(p.a,p.b,p.c)]},ln(p.k),ln(p.a,2),dots(p.a,[p.b,p.g,p.d,p.c],7,9),ln(p.a,2),ln(p.k)]:
   v==1?[ln(p.k),teeth(p.d,p.a,5,8),ln(p.k),{w:25,g:p.d,p:22,sp:[[brk,F(p.g,p.a,p.c,p.s)],[lz,F(p.a,p.g,p.d)],[brk,F(p.s,p.a,p.g,p.a)],[lz,F(p.g,p.a,p.c)]],co:[x2(ol(M.star)),F(p.g,p.a,p.c)]},ln(p.k),teeth(p.g,p.a,5,8),ln(p.k)]:
   v==2?[ln(p.k),sqs(p.a,[p.g,p.d,p.b],5,7),ln(p.k),{w:27,g:p.d,p:25,sp:[[sqb,F(p.a,p.g,p.b)],[x2(ol(M.r4)),F(p.g,p.a,p.b)],[sqb,F(p.b,p.c,p.a)],[x2(ol(M.r4)),F(p.a,p.c,p.g)]],co:[sqb,F(p.g,p.a,p.b)]},ln(p.k),sqs(p.a,[p.g,p.d,p.b],5,7),ln(p.k)]:
   [ln(p.k),dots(p.k,[p.a,p.b,p.d],5,6),ln(p.k),{w:27,g:p.s,p:26,sp:[[ol(loz(12,[[.18,'c'],[.28,'k'],[.46,'b'],[.56,'k'],[.74,'s'],[.84,'k'],[1,'a']])),{a:p.a,b:p.b,c:p.a,s:p.d}],[ol(loz(12,[[.18,'c'],[.28,'k'],[.46,'b'],[.56,'k'],[.74,'s'],[.84,'k'],[1,'a']])),{a:p.b,b:p.a,c:p.d,s:p.g}],[ol(loz(12,[[.18,'c'],[.28,'k'],[.46,'b'],[.56,'k'],[.74,'s'],[.84,'k'],[1,'a']])),{a:p.c,b:p.d,c:p.a,s:p.g}]],co:[x2(ol(M.star)),F(p.a,p.d,p.b)]},ln(p.k),dots(p.k,[p.a,p.b,p.d],5,6),ln(p.k)]);yield;
  const{FA,FB,E}=R;
  if(v==0){const a0=E*.6,A=E*.3,H=FB*.76,q=a=>abs(a)<a0/2?a:abs(a)-a0,s=max(7,round(H/6)),t=max(7,round(A/6)),in0=k=>(a,b)=>st(q(a),t)/A+st(b,s)/H<=k;
   R.shape((a,b)=>st(E+6-abs(a),t)/A+st(FB-abs(b),s)/H<=.62||abs(a)>E+6,{only:[1],i:[[1,p.k],[2,p.a],[1,p.k]],o:[[1,p.k]],fill:p.b,z:6});
   R.shape(in0(.9),{o:[[1,p.k]],i:[[1,p.k],[3,(a,b)=>abs(a)<a0/2?p.b:p.g],[1,p.k]],fill:(a,b)=>abs(a)<a0/2?p.c:p.a,z:2});yield;
   for(const m of[-a0,0,a0]){const c=!m,r=round(min(A,H)*.24);R.shape((a,b)=>abs(a-m)<=r&&abs(b)<=r,{o:[[1,p.k]],i:[[2,c?p.a:p.b],[1,p.k]],fill:c?p.b:p.g,z:3});R.put(star8(max(6,r-5),L4),m,0,c?F(p.a,p.c,p.g):F(p.a,p.b,p.c));for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){R.put(lz,m+x*(r+13),y*(r+13),c?F(p.b,p.a,p.g):F(p.b,p.g,p.a));R.put(M.leaf,m+x*(r+13)+(y?14:0),y*(r+13)+(x?12:0),F(c?p.g:p.b,p.c));R.put(M.leaf,m+x*(r+13)-(y?14:0),y*(r+13)-(x?12:0),F(c?p.g:p.b,p.c),-1)}}
   // the pointed hats
   for(const x of[1,-1])R.shape((a,b)=>{const d=x*a-a0-A*.93-2;return d>=0&&d<E*.09&&st(b,3)<=max(2,FB*.13*(1-st(d,3)/(E*.1)))},{o:[[1,p.a],[1,p.k]],fill:p.d,z:4});yield;
   R.strew(2,[p.b,p.g,p.d],{seed:5,s:p.g,gap:3,big:0,t:2});R.strew(6,[p.a,p.g,p.c],{seed:5,gap:4,t:3});R.strew(1,[p.a,p.b,p.c,p.s],{seed:9,gap:6,mid:900,small:900})}
  if(v==1){const a0=E*.47,A=E*.46,H=FB*.96,q=a=>abs(a)-a0;
   // two bat-winged pools, joined in the middle
   const bat=(a,b)=>{const x=q(a),y=st(b,4),e=abs(x)/A;if(abs(a)<A*.16)return y<H*.3;const wing=1-max(0,e-.3)/.7*.72,notch=e<.22?.84+.16*(e/.22):1;return e<=1&&y<=H*wing*notch-mod(st(a,2),12)*.35};
   R.shape(bat,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[3,p.d],[1,p.k]],fill:p.g,z:2});R.paint((a,b,z)=>z==1?p.d:0,3);yield;
   const r=FB*.42,ra=E*.21,hr=k=>(a,b)=>{const x=abs(q(a))/ra/k,y=abs(b)/r/k;return(st(x*20,2)/20+st(y*20,2)/20)<=1.25&&x<=1&&y<=1||(y<=1.35&&x<=.18)};
   R.shape(hr(1),{o:[[1,p.k],[2,p.a],[1,p.k]],i:[[2,p.d],[1,p.k]],fill:p.b,z:4});R.shape((a,b)=>st(q(a),3)/ra+st(b,3)/r<=.62,{o:[[1,p.k]],i:[[2,p.a],[1,p.k]],fill:p.g,z:5});R.put4(x2(M.star),a0,0,F(p.a,p.d,p.c));for(const x of[1,-1])for(const y of[1,-1])for(const e of[1,-1])R.put(HK,x*a0+e*(ra+5),y*7,F(p.a),e,y);yield;
   R.strew(2,[p.a,p.d,p.c,p.b],{seed:4,gap:4,t:1.4});R.strew(3,[p.g,p.a,p.c],{seed:7,gap:4,t:2});R.strew(4,[p.a,p.g,p.c],{seed:7,gap:2,t:2,big:0})}
  if(v>1){const X=min(FA,E+12),d=v==2?p.d:p.g,red=v==2?p.g:p.d,A0=E*(big?.5:.55),H=FB*(v==2?.62:.66);
   // the dark shield that leaves four red corners
   R.shape((a,b)=>{const x=X-abs(a),y=FB-abs(b);return x>=0&&st(x,6)*.85+st(y,5)>FB*.46},{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k]],fill:d,z:2});R.paint((a,b,z)=>z==1?red:0,3);yield;
   const tw=round(H/4.5),pool=v==2?(a,b)=>{const x=abs(a),y=abs(b);return y<=H*(1-max(0,st(x,4)-A0*.62)/(A0*.9))&&x<=A0*.86+(mod(y+tw/2,tw*1.5)<tw*.8?A0*.14:0)}:(a,b)=>{const x=abs(a),y=abs(b),t=round(A0*.17);return y<=H&&x<=A0*.72+(y>H*.76?0:mod(floor(y/7),3)==0?t*1.3:mod(floor(y/7),3)==1?t*.65:0)-max(0,st(y-H*.7,3))*.8};
   const a1=A0*(v==2?1:.95),c1=a1+(E-a1)*.5,r=max(13,min(FB*.2,(E-a1)*.28));R.line([[-c1,0],[c1,0]],p.k,9);R.line([[-c1,0],[c1,0]],p.a,7);R.line([[-c1,0],[c1,0]],red,4);
   R.shape(pool,{o:[[1,p.k],[1,p.a],[1,p.k]],i:[[2,v==2?p.b:p.b],[1,p.k]],fill:red,z:4});
   R.shape((a,b)=>{const x=abs(abs(a)-c1),y=abs(b);return v==2?st(x,3)*.8+st(y,3)<=r:max(x*.7+y*.62,y*1.05)<=r},{o:[[1,p.k],[1,p.a],[1,p.k]],i:[[1,p.k]],fill:red,z:5});R.put4(x2(M.r3),c1,0,F(p.a,v==2?p.b:p.c,p.k));yield;
   // the white star in its heart
   const S1=min(A0*.42,H*.62);if(v==2){for(let i=0;i<8;i++){const t=i*TAU/8,ca=cos(t),sb=sin(t);R.shape((a,b)=>{const x=a*ca+b*sb,y=abs(-a*sb+b*ca);return x>S1*.16&&x<S1&&y<=S1*.17*sin(PI*min(1,(x-S1*.1)/(S1*.95)))+.6},{o:[[1,p.k]],i:[[1,p.a]],fill:p.a,z:7})}R.put(ol(loz(round(S1*.2),[[.4,'b'],[1,'a']])),0,0,F(p.d,p.b))}
   else{for(const s of[1,-1])R.shape((a,b)=>{const y=abs(a-s*b*.55)*.8,x=abs(b+s*a*.55)*.8;return y<S1*.13&&x<S1*.85},{o:[[1,p.k]],fill:p.a,z:7});R.shape((a,b)=>max(abs(b)/.3,abs(a)*.8+abs(b)*.9)<=S1,{o:[[1,p.k]],i:[[2,p.a],[1,p.k]],fill:p.a,z:7});R.put(ol(loz(round(S1*.22),[[.4,'c'],[.7,'b'],[1,'a']])),0,0,F(p.d,p.g,p.b))}
   // small hooked signs in a row near its ends
   for(let i=0;i<max(1,round(H*.6/16));i++)R.put4(HK,A0*.68,8+i*16,i%2?F(p.a):F(v==2?p.b:p.b));yield;
   R.strew(4,[p.a,d,p.b,p.c],{seed:3,gap:4,t:1.4});R.strew(2,v==2?[p.b,p.g,p.a,p.c]:[p.a,p.b,p.d,p.c],{seed:6,gap:5,t:1.3});R.strew(3,[p.a,d,p.b],{seed:8,gap:4,t:3})}
  yield;R.done();yield}};
/* ------------------------------------------------ 7 Kharaqan */
Object.assign(M,{sqbird:mk(13,14,(x,y)=>{const m=max(abs(x),abs(y-3));if(m<=7)return m==7?'a':m==6?'k':m==5?'b':m==4?'b':['c','b','d','c'][mod((x+8>>1)+(y+8>>1)*2,4)];if(x>=4&&x<=7&&y>=-13&&y<-4)return x==4||x==7?'a':'c';if(x>=5&&x<=11&&y>=-14&&y<=-10)return x==9&&y==-12?'k':'a';if(x>11&&y==-12)return'd';if(x<-8&&x>-13&&y>=-4&&y<=8&&mod(y,3)==0)return'a';if(x==-8&&y>=-4&&y<=8)return'c';if(y>10&&(abs(x)==3||abs(x)==4||(y==14&&abs(x)<7&&abs(x)>2)))return'd';return 0}),
 lefttree:S('...........a/..........aba/...........a/...........s/...a.......s/..aba......s/...a.s.....s/.....s....s/......s..ss/.......ssss/.........ss/.a.........s/aba........s/.a.s.......s/...s......s/....s...sss/.....sssss/.........s/..a........s/.aba.......s/..a.s......s/....s....ss/.....ssssss/..........s/...........s/..........ss/.........sss/........ssss'.replace('..........aba','..........ab').replace('/.......ssss/','/.......sssss/').replace('/......s..ss/','/......s...ss/').replace('/.........ss/','/..........ss/').replace('/...s......s/','/...s.......s/').replace('/....s...sss/','/....s....sss/').replace('/.....sssss/','/.....sssssss/').replace('/.........s/','/...........s/').replace('/....s....ss/','/....s.....ss/').replace('/.....ssssss/','/.....sssssss/').replace('/..........s/','/...........s/'),'h')});
designs['kharaqan']={fa:'خرقان',en:'Kharaqan',from:'Kharaqan',type:'kharaqan',like:['https://khazairugcleaning.com/rug-ebooklets/iran/kharaqan-rugs/',null,null,null],tone:['gold','brown','black','ivory'],
 dyes:[{k:'#14131E',f:'#1D2743',g:'#B08650',t:'#BB935F',u:'#A07744',d:'#1D2743',a:'#DDCFC4',b:'#84292A',c:'#4E7698',s:'#6B5230',t2:'#CC8A34',i:'#E9DDCB'},
  {k:'#141615',f:'#5C1D18',g:'#7E2A22',t:'#8B362D',u:'#6D231C',d:'#1B2622',a:'#DDCFC4',b:'#CC8A34',c:'#3E7F9C',s:'#A02A2E',t2:'#C98078',i:'#E9DDCB'},
  {k:'#0E1020',f:'#1A1E33',g:'#1A1E33',t:'#242A45',u:'#141829',d:'#A02A2E',a:'#DDCFC4',b:'#CC8A34',c:'#2B5A7E',s:'#6E7F5A',t2:'#8A5F3C',i:'#E9DDCB'},
  {k:'#171522',f:'#6E1E22',g:'#DDCFC4',t:'#E8DCD2',u:'#CEBEB1',d:'#1A1E33',a:'#A02A2E',b:'#CC8A34',c:'#2B5A7E',s:'#8A5F3C',t2:'#C9713A',i:'#F0E6DA'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.35,v==3),big=R.HB>140;R.paint(()=>p.g);const lz=ol(loz(7,L4)),brk=ol(S('.a.....a/aaa...aa/.aba.aab/..abaabb/...aabbc/....abcc/.s..aabb/sss..aaa/.s.s..a./...ssss./.....ss.'.replace('/.s.s..a./','/.s.s..aa/').replace('...ssss.','...sssss').replace('.....ss.','......ss'),'h'));
  R.frame(v==0?[ln(p.k),zig(p.g,p.b,p.k,7,12,p.a),ln(p.k),{w:23,g:p.d,p:24,f:vine(p.t2,p.k,23,.6),sp:[[ol(M.r8),F(p.b,p.a,p.g)],[ol(M.palm),F(p.g,p.b,p.a,p.c)],[ol(M.r8),F(p.a,p.c,p.b)],[ol(M.palm),F(p.b,p.a,p.g,p.c)]],co:[ol(M.r8),F(p.g,p.b,p.a)]},ln(p.k),zig(p.b,p.a,p.k,7,12,p.d),ln(p.k)]:
   v==1?[ln(p.k),bars([p.b,p.d,p.b,p.k],3,3),ln(p.k),{w:21,g:p.d,p:22,f:vine(p.s,p.k,21,.6),sp:[[ol(M.r7),F(p.t2,p.s,p.a)],[brk,F(p.b,p.s,p.a,p.c)]],co:[ol(M.r7),F(p.b,p.s,p.a)]},ln(p.k),zig(p.d,p.a,p.k,10,14,p.c),ln(p.k),bars([p.b,p.k],2,4),ln(p.k)]:
   v==2?[ln(p.k),zig(p.a,p.d,p.a,8,14),ln(p.k),{w:23,g:p.g,p:24,sp:[[brk,F(p.d,p.b,p.a,p.t2)],[S('aa.......aa/aba.....aba/.abb...bba./..abbbbba../...accca.../....aaa..../.....s...../...sssss...'),F(p.b,p.t2,p.d,p.a)],[brk,F(p.b,p.d,p.a,p.t2)],[S('aa.......aa/aba.....aba/.abb...bba./..abbbbba../...accca.../....aaa..../.....s...../...sssss...'),F(p.d,p.b,p.a,p.t2)]],co:[ol(M.star6),F(p.b,p.d,p.a)]},ln(p.k),zig(p.a,p.d,p.a,8,14),ln(p.k)]:
   [ln(p.k),{w:15,g:p.a,p:16,sp:[p.i,p.b,p.d,p.c].map((c,i)=>[ol(loz(5,[[.3,'c'],[.6,'b'],[1,'a']])),F(c,i%2?p.d:p.a,p.i)]),co:[ol(M.star),F(p.i,p.d,p.b)]},ln(p.k),{w:13,g:p.d,p:15,f:(s,t,P)=>{const e=(tri(s,P*2)-.5)*8,d=t-6-e;return abs(d)<1?p.b:abs(d)<2.2?p.i:0},sp:[[M.dia,F(p.a,p.b,p.i)]],co:[M.star,F(p.a,p.i,p.b)]},ln(p.k),{w:15,g:p.a,p:16,sp:[p.b,p.i,p.c,p.d].map((c,i)=>[ol(loz(5,[[.3,'c'],[.6,'b'],[1,'a']])),F(c,i%2?p.a:p.i,p.d)]),co:[ol(M.star),F(p.i,p.d,p.b)]},ln(p.k)]);yield;
  const{FA,FB,E}=R;
  if(v==0){const A=E*(big?.86:1),H=FB*.9,cut=.5,md=k=>(a,b)=>st(b,5)/H<=k&&st(a,5)/A+st(b,5)/H*cut<=k;
   const X=min(FA,E+30);R.shape((a,b)=>(st(X-abs(a),5)/A+st(FB-abs(b),5)/H*cut*1.1)<=.44*(1)||abs(a)>X,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[2,p.t2],[1,p.k]],fill:p.b,z:6});
   R.shape(md(.94),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[3,p.b],[1,p.k]],fill:p.d,z:2});for(let i=1;i<5;i++){const y=H*.94*i/5;R.put4(HK,A*(.94-y/H*cut)+4,y,F(i%2?p.b:p.d))}yield;
   R.shape(md(.6),{o:[[1,p.k]],i:[[1,p.k],[4,(a,b)=>mod(abs(a)+abs(b),8)<4?p.a:p.b],[1,p.k]],fill:p.b,z:3});for(let i=1;i<4;i++){const y=H*.6*i/4;R.put4(HK,A*(.6-y/H*cut)+4,y,F(p.g))}R.shape(md(.3),{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.g,z:4});R.put(x2(ol(M.r5)),0,0,F(p.b,p.d,p.a));yield;
   const an=[{a:p.a,b:p.b,c:p.t2,e:p.k},{a:p.t2,b:p.d,c:p.a,e:p.k},{a:p.c,b:p.a,c:p.t2,e:p.k}];
   R.scatter(2,{seed:5,gap:4,n:900,l:[{s:ol(M.bird),up:1,P:an},{s:ol(M.goat),up:1,P:an}]});R.strew(2,[p.a,p.b,p.c,p.g],{seed:7,gap:3,s:p.c});R.strew(3,[p.a,p.g,p.d],{seed:4,gap:3,t:1.5});R.strew(4,[p.b,p.d,p.a],{seed:3,gap:2,t:2,big:0});R.strew(6,[p.a,p.g,p.d,p.c],{seed:2,gap:4,t:3});R.strew(1,[p.b,p.d,p.a],{seed:9,gap:3,t:3})}
  if(v==1){const A=E*(big?.92:.86),H=FB*.94,ins=k=>(a,b)=>st(a,3)/A+st(b,3)/H<=k;
   R.shape(ins(1),{o:[[1,p.k]],i:[[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});for(const x of[1,-1])R.put(ol(loz(5,[[.4,'b'],[1,'a']])),x*(A+8),0,F(p.b,p.s));
   const jg=k=>(a,b)=>st(a,4)/A+st(b,4)/H<=k-(mod(floor(abs(a)/4)+floor(abs(b)/3),3)==0?.035:0);R.shape(jg(.5),{o:[[2,p.k],[1,p.b]],i:[[1,p.k]],fill:p.s,z:3});R.shape(jg(.27),{i:[[1,p.k],[2,p.a],[1,p.k]],fill:p.c,z:4});R.put(x2(M.r4),0,0,F(p.a,p.b,p.s));yield;
   // the red plant near the tip, one stem and two slanting branches
   const t0=A*.53,L=A*.36;for(const x of[1,-1]){R.line([[x*t0,0],[x*(t0+L*.8),0]],p.s,3);for(const y of[1,-1]){R.line([[x*(t0+L*.15),0],[x*(t0+L*.42),y*H*.19]],p.s,3);R.line([[x*(t0-L*.1),0],[x*(t0-L*.02),y*H*.33]],p.s,2);R.put(ol(x2(M.bud)),x*(t0+L*.42),y*H*.2,F(p.t2,p.a,p.b,p.s),x,y);R.put(ol(M.palm),x*(t0-L*.02),y*H*.33,F(p.s,p.b,p.a,p.c),1,-y)}R.put(ol(M.palm),x*(t0+L*.72),0,F(p.t2,p.s,p.b,p.s),1,-x,1)}yield;
   R.scatter(2,{seed:3,gap:3,n:2500,l:[{s:M.bot,P:[F(p.a,p.s,p.b),F(p.a,p.c,p.t2)].map(q=>({...q,d:p.k}))}]});R.strew(2,[p.a,p.b,p.t2,p.s],{seed:3,gap:3,big:0,t:2});
   R.strew(3,[p.a,p.d,p.b],{seed:3,gap:2,t:2});
   // the square birds, face to face in the corners
   const B=ol(M.sqbird),BP={a:p.t2,b:p.c,c:p.s,d:p.b},free=(a,b)=>R.free(R.sa*a,R.sb*b,R.V?15:14,R.V?14:15,1,1),C=[];for(let b=FB-17;b>FB*.3;b-=32)for(let a=min(FA,E*1.6)-17;a>0;a-=33)C.push([round(a),round(b)]);
   C.forEach(([a,b],i)=>{if(!free(a,b))return;for(const x of[1,-1])for(const y of[1,-1])R.stand(B,x*a,y*b,i%2?BP:{a:p.a,b:p.c,c:p.s,d:p.b},(i%2?1:-1)*(R.V?y:x))});yield;
   R.scatter(1,{seed:4,gap:3,n:2500,l:[{s:ol(M.goat),up:1,P:[{a:p.b,b:p.s,c:p.a,e:p.k}]},{s:ol(M.r5),sym:1,P:[F(p.g,p.k,p.a),F(p.b,p.k,p.a)]},{s:M.bot,P:[{a:p.a,b:p.c,c:p.b,d:p.k}]}]});R.strew(1,[p.b,p.a,p.c,p.t2],{seed:6,gap:2,big:0,t:2})}
  if(v==2){const c=R.chain(205/R.u),A=c.P*.34,H=FB*.5,q=a=>a-c.near(a)*c.P;R.line([[-FA+8,0],[FA-8,0]],p.k,7);R.line([[-FA+8,0],[FA-8,0]],p.a,5);R.line([[-FA+8,0],[FA-8,0]],p.d,3);
   const dt=(a,b)=>mod(abs(round(a))+abs(b),4)<2?p.a:p.t2;R.shape((a,b)=>st(q(a),3)/A+st(b,3)/H<=1,{o:[[1,p.k]],i:[[1,p.k],[2,dt],[1,p.k]],fill:p.d,z:2});yield;
   const ram=ol(x2(M.horn));c.at.forEach(m=>{for(const y of[1,-1]){R.put(ram,m,y*(H+9),F(p.d),1,-y);R.put(ol(M.star),m,y*(H+2),F(p.b,p.a,p.d))}
    const r=max(9,round(min(A,H)*.3));R.put(shp(r,r,(x,y)=>max(abs(x),abs(y),(abs(x)+abs(y))/1.42)<=r,[[1,'k']],'a'),m,0,F(p.a));R.put(ros(max(6,r-3)),m,0,{a:p.c,b:p.d,c:p.b,k:p.a});
    for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){R.line([[m+x*r,y*r],[m+x*(r+9),y*(r+9)]],p.b,1);R.put(M.r3,m+x*(r+10),y*(r+10),F(p.a,p.b,p.c))}});
   const n=max(8,round(c.P*.12));for(let i=-c.m-1;i<=c.m;i++){const a=(i+.5)*c.P;if(abs(a)>FA-4)continue;R.shape((x,b)=>st(x-a,2)*1.1+st(b,2)<=n*1.35,{o:[[1,p.k]],i:[[1,dt],[1,p.k]],fill:p.d,z:3});for(const x of[1,-1])for(const y of[1,-1]){const e=round(n*.52);R.line([[a,0],[a+x*e,y*e]],p.c,2);R.line([[a+x*(e-4),y*e],[a+x*e,y*e],[a+x*e,y*(e-4)]],p.c,2)}R.put(M.dot,a,0,F(p.b,p.a))}yield;
   // upright trees: tall red ones by the border, shorter ones with blue buds further in
   const T1=ol(M.lefttree),T2=ol(M.tree),y0=FB-(R.V?14:18);for(let i=-2*c.m-2;i<=2*c.m+2;i++){const a=i*c.P/2;if(abs(a)>FA-15||(!big&&!mod(i,2)))continue;for(const y of[1,-1]){const odd=mod(i,2);R.stand(odd?T1:T1,a,y*(odd?FB*.66:y0),odd?F(p.a,p.d,p.d,p.d):F(p.b,p.a,p.d,p.d))}}
   for(let i=-2*c.m-2;i<=2*c.m+1;i++){const a=(i+.5)*c.P/2;if(abs(a)>FA-14)continue;for(const y of[1,-1])R.stand(T2,a,y*(FB*.78),F(p.c,p.a,p.c,p.s))}
   R.shape((a,b)=>st(FA-abs(a),4)+st(FB-abs(b),4)<=22,{only:[1],i:[[1,p.k]],fill:p.a,z:6});R.strew(2,[p.a,p.b,p.c],{seed:3,gap:2,big:0,t:1});R.strew(1,[p.a,p.b,p.d,p.c],{seed:9,gap:6,t:1,big:0})}
  if(v==3){R.m2=1;const n0=max(1,round(2*FA/(big?178:160))),P=2*FA/n0;
   // navy half leaves push in from the sides
   R.shape((a,b)=>{const x=FA-abs(a),y=abs(mod(b+FB,38)-19);return x>=0&&x<=16*(1-(y/19)**1.6)-mod(y,5)*.7},{only:[1],i:[[1,p.k]],o:[[1,p.b]],fill:p.d,z:6});yield;
   const bl=(q)=>shp(q,round(q*1.05),(x,y)=>{const t=(y/q+1)/2,W=t<.35?.55+.45*(t/.35):t<.72?1:1-(t-.72)/.28*.85,top=y<-q+7&&mod(x+q,9)<7-(y+q);return abs(x)<=q*W-mod(y+40,6)*.6&&!(y<-q*.5&&abs(abs(x)-q*.42)<(-q*.5-y)*.55)},[[1,'k']],(x,y,d)=>{const s=abs(x)/q,r=y/q;return s<.16&&r>-.7?(r<.45?'b':'k'):s<.22?'k':s<.44&&r>-.35+s?(mod(y+round(abs(x)),7)<2?'k':'d'):s<.5&&r>-.3?'c':mod(y-round(abs(x)*.6)+40,8)<1?'k':'a'});
   const Q=round(min(P*.155,FB*.25)),big1=ol(bl(Q),'k'),big2=ol(bl(round(Q*.76)),'k'),fe=(l,w0)=>shp(l,w0+2,(x,y)=>{const t=(x+l)/(2*l),b=y-3*sin(t*PI*1.2);return abs(b)<=(w0*sin(PI*t**.75)+.6)*(1-.4*mod(x+99,5)/5)},[[1,'k']],(x,y)=>abs(y-3*sin((x+l)/(2*l)*PI*1.2))<1?'b':'a'),lf=fe(round(Q*.95),6);
   for(let i=0;i<n0;i++){const f=i%2?-1:1,X=round(-FA+(i+.5)*P),tx=X+f*P*.05,br=(y,dx,dy)=>[[tx,y*FB],[tx+f*dx*P,(y+dy)*FB]];
    const L=[[.62,-.3,-.18,1],[.3,.27,-.2,2],[-.02,-.29,-.2,2],[-.3,.26,-.2,1],[-.55,-.24,-.14,2]];
    for(const[y,dx,dy]of L)for(const[c,m]of[[p.k,5],[p.a,3]])R.line(br(y,dx,dy),c,m);R.line([[tx,FB-2],[tx,-FB*.72]],p.k,7);R.line([[tx,FB-2],[tx,-FB*.72]],p.a,4);
    const C=[{a:p.a,b:p.b,c:p.i,d:p.d},{a:p.a,b:p.i,c:p.b,d:p.s},{a:p.t2,b:p.d,c:p.i,d:p.a}];
    L.forEach(([y,dx,dy,z],k)=>R.put(z==1?big1:big2,tx+f*dx*P,(y+dy)*FB-4,C[(k+i)%3],f,1));R.put(big2,tx,-FB*.78,C[(i+1)%3]);
    // long toothed leaves between the blossoms
    for(const[dx,y,s]of[[.23,.46,1],[-.25,.83,-1],[-.26,.08,-1],[.26,-.17,1],[.2,.76,1]])R.put(lf,tx+f*dx*P,y*FB,F(abs(y)<.13?p.c:p.d,p.b),f*s,s>0?1:-1);
    if(i%3==2)yield}
   yield;const an=[{a:p.b,b:p.a,c:p.d,e:p.k},{a:p.d,b:p.i,c:p.b,e:p.i},{a:p.a,b:p.i,c:p.d,e:p.i}];R.scatter(1,{seed:5,gap:3,one:1,n:110,l:[{s:ol(M.goat),up:1,P:an}]});R.scatter(1,{seed:6,gap:2,one:1,n:3500,l:[{s:M.four,P:[F(p.b,p.a,p.d),F(p.a,p.b,p.d),F(p.c,p.b,p.a)]},{s:HS,P:[F(p.b),F(p.t2)]},{s:M.star,P:[F(p.a,p.b,p.d)]}]});R.scatter(1,{seed:7,gap:2,one:1,n:2500,l:[{s:M.dot,P:[F(p.b,p.a),F(p.d,p.b)]}]})}
  yield;R.done();yield}};
/* ------------------------------------------------ 8 Taleqan */
const TURT=S('...a.a.../aa.aaa.aa/.abbbbba./.abcbcba./aabbcbbaa/.abcbcba./.abbbbba./aa.aaa.aa/....a....'),COMB=n=>mk(n*3+1,5,(x,y)=>y>=3?'a':mod(x,6)<2||mod(x,6)>4?(mod(floor((x+300)/6),2)?'a':'b'):0);
designs['taleqan']={fa:'طالقان',en:'Taleqan',from:'Taleqan',type:'taleqan',like:['https://dyadartisans.com/rugs/antique-persian-rugs/antique-taleghan-double-tree-of-life-carpet-c-1910','https://ensani.ir/fa/article/download/331119','https://turkestan.es/en/blog/virtual-visit-nomadic-looms-collection/','https://ensani.ir/fa/article/download/331119'],tone:['copper','navy','orange','black'],
 dyes:[{k:'#0F1022',f:'#6E2A16',g:'#12132A',t:'#1C1E3A',u:'#0F1022',d:'#6E5236',a:'#D07A3C',b:'#E0CFA8',c:'#3A4F86',s:'#8E9474',t2:'#6B4A48',i:'#E6DAC2'},
  {k:'#0C0E1C',f:'#171A30',g:'#171A30',t:'#22263F',u:'#111426',d:'#7B5B3F',a:'#DED3BE',b:'#C4622F',c:'#6F8FA8',s:'#7B5B3F',t2:'#8E3A2A',i:'#E8DFCC'},
  {k:'#1C1524',f:'#4F3352',g:'#6B4A6E',t:'#79577C',u:'#5C3E5F',d:'#2E3E66',a:'#D2702B',b:'#DED3BE',c:'#8FB0C6',s:'#6F7F68',t2:'#3F5F8C',i:'#EAE0CB'},
  {k:'#0C0D1A',f:'#14162A',g:'#14162A',t:'#1F2239',u:'#0F1120',d:'#7B5B3F',a:'#DED3BE',b:'#C4622F',c:'#6F8FA8',s:'#7B5B3F',t2:'#8E3A2A',i:'#E8DFCC'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.35),big=R.HB>130;R.paint(()=>p.g);const an=L=>L.map(c=>({a:c,b:c==p.b?p.a:p.b,c:p.c,e:p.k})),lz=ol(loz(7,L4));
  if(v==0){const W=big?49:R.HB*R.u<125?21:41,O1='#D07A3C',O2='#B24A26',spine=ol(S('.....aaa..../...aaabaa.../.aaabbbaaa../aaabbbbbaaaa/.aaabbbaaa../...aaabaa.../.....aaa....')),qd=mk(4,4,(x,y)=>x==0||y==0?'k':(x*y>0)?'a':'b');
   R.frame([ln(p.k),{w:13,g:p.d,p:16,sp:[[qd,F(p.c,'#8FA2B8')],[qd,F('#8FA2B8',p.c)]],co:[M.star,F(p.c,p.b,p.a)]},ln(p.k),ln(p.b),{w:W,g:O1,p:17,f:(s,t)=>{const m=(W-1)/2,e=.5+.5*sin(s*.021+1.3)*cos(s*.047);if(abs(t-m)<1.2)return'#1D2850';return T(e>.62?O2:e>.38?'#C2632F':O1,mod(floor(t/3)+floor(abs(s)/9),5)==0?-.018:0)},sp:[0]},ln(p.b),ln(p.k),{w:13,g:p.d,p:16,sp:[[qd,F(p.c,'#8FA2B8')],[qd,F('#8FA2B8',p.c)]],co:[M.star,F(p.c,p.b,p.a)]},ln(p.k)],1);
   // paired blue leaves, set like a spine
   {const d0=17+(W-1)/2,ea=R.HA-d0,eb=R.HB-d0,L=shp(4,round(W*.2),(x,y)=>{const t=(y/round(W*.2)+1)/2;return abs(x-(t-.5)*3)<=4*sin(PI*(.12+.8*t))**.8},[[1,'k']],(x,y)=>abs(x)<1?'b':'a'),P={k:'#10132A',a:'#26356B',b:'#6F86B4'},off=round(W*.24);
    const row=(H,f)=>{const n=round(H/14),q=H/n;for(let i=0;i<n;i++)f((i+.5)*q)};
    row(ea-W*.3,s=>{for(const x of[1,-1])for(const y of[1,-1])for(const z of[1,-1])R.put(L,x*s,y*(eb+z*off),P,x,z)});row(eb-W*.3,s=>{for(const x of[1,-1])for(const y of[1,-1])for(const z of[1,-1])R.put(L,x*(ea+z*off),y*s,P,z,y,1)});for(const x of[1,-1])for(const y of[1,-1])R.put(ol(M.star6),x*ea,y*eb,F('#26356B',p.b,p.a))}yield;
   const{FA,FB,E}=R,X=min(FA,E+20);
   // the eye in the middle
   const H=FB*.62,A=E*(big?.17:.2);R.shape((a,b)=>st(a,3)/A*.75+st(b,3)/H*.6<=.75&&abs(b)<=H,{o:[[1,p.k],[1,p.b],[1,p.k]],i:[[2,p.d],[1,p.k]],fill:p.t2,z:2});R.shape((a,b)=>st(a,3)/A+st(b,3)/H<=.55,{o:[[1,p.k]],i:[[1,p.b],[1,p.k]],fill:'#3A4F86',z:3});R.put(ol(M.star),0,0,F(p.b,p.a,p.t2));for(const y of[1,-1])for(const q of[0,.45,-.45])R.put(M.leaf,q*A,y*(H+9),F(p.s,p.b),1,y,1);
   // two trees that grow from the ends towards it
   const a0=X-13,a1=A+14,L=a0-a1,st1=(P,c,n)=>{for(const x of[1,-1])for(const y of[1,-1])R.line(P.map(([a,b])=>[x*a,y*b]),c,n)};
   const cm=COMB(max(2,round(FB*.75/9)));for(const x of[1,-1])R.put(cm,x*(X-6),0,F(p.a,p.c),1,-x,1);
   st1([[a0,0],[a1,0]],p.k,4);st1([[a0,0],[a1,0]],p.a,2);
   // the long sage leaf on the stem, folded leaves at the foot
   const c1=a0-L*.36;R.shape((a,b)=>{const t=(abs(a)-c1)/(L*.3);return abs(t)<=1&&st(b,1)<=max(1,FB*.17*sin(PI*((t+1)/2)**.8))-mod(abs(round(a)),6)*.5},{o:[[1,p.k]],i:[[1,p.b],[1,p.k]],fill:(a,b)=>abs(b)<1?p.b:mod(abs(a)+abs(b),7)<1.5?T(p.s,-.1):p.s,z:4});
   for(const x of[1,-1])for(const y of[1,-1]){for(const[d,e]of[[.03,.3],[.1,.5]])R.put(ol(x2(M.leaf)),x*(a0-L*d),y*FB*e*.75,F(p.s,p.b),-x,y);}
   const fl=ol(mk(4,4,(x,y)=>hypot(abs(x)-2,abs(y)-2)<=2.2?'a':x==0&&y==0?'c':abs(x)+abs(y)<2?'c':0)),Q=[F(p.a,0,p.b),F(p.b,0,p.a),F('#9A7A54',0,p.b)];
   [[.3,.48],[.5,.62],[.68,.52],[.84,.36],[.96,.2]].forEach(([t,b],i)=>{const s=a0-L*t,B=b*FB;st1([[s,0],[s-L*.07,B*.55],[s-L*.07,B]],p.k,3);st1([[s,0],[s-L*.07,B*.55],[s-L*.07,B]],p.a,1);st1([[s-L*.05,B*.5],[s-L*.14,B*.62]],p.a,1);R.put4(fl,s-L*.07,B+3,Q[i%3]);R.put4(fl,s-L*.15,B*.66,Q[(i+1)%3]);R.put4(M.r3,s-L*.02,B*.62,Q[(i+2)%3])});yield;
   // stiff plants with striped square blossoms, sprays of berries
   const pl=ol(S('aaaaaaaa..../abababab..../aaaaaaaas.../bbbbbbbbssss/aaaaaaaas.../abababab..../aaaaaaaa....'));for(const[t,b]of big?[[.2,.8],[.45,.86],[.7,.8],[.92,.6]]:[[.2,.78],[.58,.86],[.86,.72]])for(const x of[1,-1])for(const y of[1,-1])R.put(pl,x*(a0-L*t),y*FB*b,{a:p.a,b:t>.4?p.t2:p.c,s:p.s},x,y);
   R.scatter(1,{seed:3,gap:3,n:2500,l:[{s:S('a.a.a/.sss./a.s.a/.sss./..s..'),P:[F(p.a,p.a,p.a,p.s),F(p.b,p.b,p.b,p.s)]},{s:M.star,sym:1,P:[F(p.c,p.b,p.a),F(p.t2,p.a,p.b)]}]});R.scatter(1,{seed:4,gap:2,n:2500,l:[{s:M.dia,sym:1,P:[F(p.a,p.c,p.b),F(p.c,p.b,p.a)]},{s:M.dot,sym:1,P:[F(p.b,p.a)]}]});yield;R.done(.045);yield;return}
  R.frame(v==1?[ln(p.k),zig(p.g,p.a,p.k,7,10,p.t2),ln(p.k),{w:21,g:p.d,p:18,sp:[[ol(star8(7)),F(p.a,p.t2,p.g)],[ol(star8(7)),F(p.b,p.a,p.g)],[ol(star8(7)),F(p.c,p.g,p.a)]],co:[ol(star8(7)),F(p.a,p.g,p.b)]},ln(p.k),dots(p.g,[p.a,p.b,p.c,p.t2],7,7),ln(p.a),ln(p.k)]:
   v==2?[ln(p.k),teeth(p.d,p.c,5,8),ln(p.k),{w:21,g:p.a,p:22,sp:[[ol(TURT),F(p.d,p.b,p.g)],[ol(TURT),F(p.g,p.b,p.d)],[ol(TURT),F(p.s,p.b,p.d)]],co:[ol(M.star6),F(p.d,p.b,p.a)]},ln(p.k),zig(p.d,p.c,p.k,8,10,p.s),ln(p.k)]:
   [ln(p.k),zig(p.t2,p.a,p.k,8,12,p.g),ln(p.k),{w:23,g:p.a,p:14,sp:[p.t2,p.g,p.b,p.d].map((c,i)=>[M.bot,{a:c,b:p.a,c:[p.b,p.c,p.t2,p.a][i],d:p.a,k:p.k}]),co:[ol(M.r7),F(p.t2,p.b,p.g)]},ln(p.k),zig(p.g,p.c,p.k,8,12,p.t2),ln(p.k)]);yield;
  const{FA,FB,E}=R;
  if(v==1){// the panels of Aliyeh: two on the whole carpet, a row of them on a long one
   const n=o.full||big?2:max(1,round(2*FA/(228/R.u))|1),P=2*FA/n,ct=Array.from({length:n},(_,i)=>round((i-(n-1)/2)*P)),q=a=>{let i=floor((a+FA)/P);i=max(0,min(n-1,i));return a-ct[i]},U=P/2-5,V=FB-4;
   R.shape((a,b)=>abs(q(a))<=U&&abs(b)<=V,{o:[[1,p.a],[1,p.k],[1,p.b]],i:[[1,p.k],[1,p.a],[2,p.k]],fill:p.g,z:2});
   const A=U*.93,H=V*.93,tooth=(a,b)=>mod(floor(abs(b)/3)+floor(abs(q(a))/3),3)==0?.05:0;
   R.shape((a,b)=>st(q(a),6)/A+st(b,6)/H<=1.12-tooth(a,b)&&abs(b)<H*.97&&abs(q(a))<A*.97,{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[3,p.b],[1,p.k]],fill:p.t,z:3});yield;
   let k=.74,i=0;const L=[[p.a,p.t2],[p.c,p.g],[p.a,p.b],[p.d,p.g],[p.a,p.t2]];for(;k>.12;k-=.145,i++){const K0=k;R.shape((a,b)=>st(q(a),4)/A+st(b,4)/H<=K0,{o:[[1,p.k]],i:[[2,L[i][0]],[1,p.k]],fill:L[i][1],z:4+min(i,3)})}
   const r=max(4,round(min(A,H)*.075));for(const c of ct){R.shape((a,b)=>abs(a-c)<=r&&abs(b)<=r,{o:[[1,p.k]],fill:p.a,z:8});R.put(M.r3,c,0,F(p.t2,p.b,p.g));const cb=COMB(4);for(const x of[1,-1])for(const y of[1,-1])R.put(cb,c+x*(U-8),y*V*.42,F(p.a,p.c),1,-x,1)}yield;
   const mm=(s,a,b,P)=>{for(const c of ct)for(const x of[1,-1])for(const y of[1,-1])R.put(s,c+x*a,y*b,P,x,y)};mm(ol(M.r6),U*.8,V*.8,F(p.a,p.b,p.g));mm(M.star,U*.62,V*.86,F(p.b,p.a,p.g));mm(M.dia,U*.86,V*.6,F(p.c,p.a,p.b));mm(M.dia,U*.5,V*.9,F(p.c,p.a,p.b));
   for(const[t,s]of[[.5,lz],[.25,ol(M.star)],[.76,ol(M.star)]])mm(s,A*.9*t,H*.9*(1-t),t==.5?F(p.a,p.t2,p.b):F(p.c,p.b,p.a));R.strew(3,[p.a,p.b,p.c],{seed:4,gap:2,big:0,t:1.4});R.strew(2,[p.a,p.b,p.c],{seed:7,gap:2,big:0,t:1.4})}
  if(v==2){// several toothed lines run one after another round a single medallion
   const A=E*(big?.64:.72),H=FB*.9,z=(a,b)=>mod(floor((abs(a)*H/A+300-abs(b))/5),2)?.045:0,ins=k=>(a,b)=>max(abs(b)/H,abs(a)/A*.72+abs(b)/H*.5)<=k-z(a,b)&&abs(b)<=H*k*.92;
   [[1,p.c,p.d],[.88,p.b,p.d],[.77,p.c,p.t2],[.66,p.b,p.a],[.42,p.c,p.t2],[.3,p.b,p.s],[.18,p.c,p.g]].forEach(([k,c,f],i)=>R.shape(ins(k*.97),{o:[[1,p.k]],i:[[2,c],[1,p.k]],fill:f,z:2+min(i,6)}));yield;
   R.put(ol(M.star6),0,0,F(p.b,p.a,p.d));
   const sp=ol(over(mk(9,4,()=>0),[M.r4,-5,0],[M.r4,5,0]));
   R.scatter(5,{seed:5,gap:3,n:2500,l:[{s:x2(ol(S('.a./aba/.a.'))),sym:1,P:[F(p.b,p.g)]},{s:ol(M.r7),sym:1,P:[F(p.b,p.t2,p.g),F(p.d,p.b,p.a)]},{s:sp,sym:1,P:[F(p.g,p.b,p.a)]}]});R.strew(5,[p.b,p.d,p.g,p.s],{seed:6,gap:3,big:0,t:1.5});
   R.scatter(1,{seed:8,gap:4,n:2500,l:[{s:M.bot,P:[{a:p.a,b:p.b,c:p.d,d:p.a},{a:p.c,b:p.d,c:p.b,d:p.a}]},{s:sp,sym:1,P:[F(p.a,p.b,p.d),F(p.s,p.b,p.d)]},{s:ol(M.paw),sym:1,P:[F(p.b,p.a,p.d)]},{s:ol(M.goat),up:1,P:an([p.b,p.a,p.d])},{s:ol(TURT),sym:1,P:[F(p.s,p.b,p.d)]}]});R.strew(1,[p.b,p.a,p.c,p.d],{seed:3,gap:3,big:0,t:1.5})}
  if(v==3){const c=R.chain(212/R.u),A=c.P*.47,H=FB*.9,q=a=>abs(a-c.near(a)*c.P);
   // broad shields whose shoulders curl outwards like horns
   R.shape((a,b)=>{const x=st(q(a),4)/A,y=st(b,4)/H;return x**2.2+y**2.6<=.93},{o:[[1,p.k]],i:[[1,p.k],[2,p.a],[1,p.k],[2,p.b],[1,p.k]],fill:p.d,z:2});yield;
   const hn=ol(x2(S('..aaaa/.aa..a/aa...a/aa..aa/aa..../.aa..../..aa..'.replace('.aa..../','.aa.../'))));c.at.forEach(m=>{for(const x of[1,-1])for(const y of[1,-1])R.put(hn,m+x*A*.86,y*H*.72,F(p.a),x,y)});
   R.shape((a,b)=>st(q(a),4)/A+st(b,4)/H<=.86&&st(q(a),4)<A*.62&&abs(b)<H*.62,{o:[[1,p.k]],i:[[1,p.a],[1,p.k]],fill:p.t2,z:3});
   const r=min(A,H)*.36;R.shape((a,b)=>max(q(a),abs(b),(q(a)+abs(b))/1.4)<=r,{o:[[1,p.k]],i:[[1,p.a],[1,p.k],[1,p.c]],fill:p.a,z:4});const fw=ros(max(7,round(r*.66)));c.at.forEach(m=>R.put(fw,m,0,{a:p.t2,b:p.g,c:p.b,k:p.a}));yield;
   c.at.forEach(m=>{for(const x of[1,-1])for(const y of[1,-1]){R.put(HK,m+x*A*.46,y*(H*.76),F(p.a),x,-y);R.put(HS,m+x*A*.77,y*H*.3,F(p.c),x,y)}});
   R.strew(3,[p.a,p.b,p.c,p.g],{seed:6,gap:3,t:1.5,B:[ol(M.star6)]});R.strew(2,[p.a,p.b,p.g,p.c],{seed:5,gap:3,t:2,big:0});R.strew(1,[p.a,p.b,p.c],{seed:4,gap:3,t:2,B:[ol(M.star6),lz]})}
  yield;R.done(.028);yield}};
/* ------------------------------------------------ 9 Raviz: the cypress that slowly turned into a lozenge */
designs['raviz']={fa:'راویز',en:'Raviz',from:'Raviz',type:'raviz',like:Array(4).fill('https://rugtherock.com/blogs/magazine/raviz-cypress-forest-rugs'),tone:['ivory','ivory','navy','red'],
 dyes:[{k:'#1B1A26',f:'#701F23',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#4F6B52',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#1B1A26',f:'#74201F',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#2F5E58',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#16182A',f:'#1F2A4A',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#3E6A5C',t2:'#C79A4E',i:'#F3EAD6'},
  {k:'#1B1A26',f:'#6B1D26',g:'#E6D8BC',t:'#EEE2C9',u:'#D9C9A9',d:'#1F2A4A',a:'#9A2A2E',b:'#4C9AA0',c:'#C9713A',s:'#3E6A5C',t2:'#C79A4E',i:'#F3EAD6'}],
 draw:function*(g,w,h,p,o){const v=o.v,flat=v==1||v==3,R=loom(g,w,h,p,o,v==1||v==3?1:1.33,flat),big=R.HB*R.u>200;R.paint(()=>p.g);
  // apple flowers, large and small, with botehs between
  const ap=ol(S('.....a/...aaa/.aaaba/aaabba/aabbcc/aabbck/aabbcc/aaabba/.aaaba/s..aaa/ss...s/.sssss/..ss.s','h')),apS=ol(M.apple),tas=mk(8,8,(x,y)=>{const m=max(abs(x),abs(y)),e=hypot(x,y);return m>7?'a':m>6?'k':e<1.6?'c':e<2.6?'k':e<5.2+.8*cos(4*atan2(y,x))?'b':'d'}),fish=ol(S('...aa...../..aaaaa.../.aabbbaaa./aabbkbbbaaa/.aabbbaaa./..aaaaa.../...aa.....')),
   mod2=(c1,c2,w0=7,q=10)=>({w:w0,g:c1,f:(s,t)=>{const x=abs(s-round(s/q)*q),y=t;return y>=w0-1?c2:x<=(y<2?0:y<4?1.6:3.2)&&y>0||x<=3.2&&y==2?c2:c1}});
  const red=(g2)=>[ln(p.k),mod2(p.a,p.i),ln(p.k),{w:23,g:p.a,p:19,f:vine(p.s,p.k,23,.5),sp:[[ap,F(p.i,p.b,p.c,p.t2)],[M.bot,{a:p.i,b:p.d,c:p.t2,d:p.a}],[apS,F(p.t2,p.i,p.d,p.i)],[M.bot,{a:p.t2,b:p.b,c:p.i,d:p.a}]],co:[ol(M.r8),F(p.i,p.b,p.c)]},ln(p.k),...g2,ln(p.k)];
  R.frame(v==2?[ln(p.k),mod2(p.a,p.i),ln(p.k),{w:23,g:p.d,p:21,sp:[[tas,F(p.i,p.a,p.t2)].map((x,i)=>i?{...x,d:p.b}:x),[fish,F(p.a,p.i)],[ol(M.r6),F(p.t2,p.i,p.a)],[fish,F(p.a,p.i)]],co:[tas,{a:p.i,b:p.a,c:p.t2,d:p.b}]},ln(p.k),dots(p.i,[p.a,p.d,p.b],6,7),ln(p.k),{...sqs(p.b,[p.i,p.t2],5,6)},ln(p.k),mod2(p.d,p.t2),ln(p.k)]:
   red(v==0?[sqs(p.i,[p.d,p.a,p.b],7,7),ln(p.k),ln(p.a,3)]:v==1?[dots(p.i,[p.a,p.b,p.d,p.t2],7,8),ln(p.k),ln(p.t2)]:[dots(p.i,[p.a,p.d],5,6),ln(p.k),mod2(p.a,p.t2)]));yield;
  const{FA,FB,E}=R,an=L=>L.map(c=>({a:c,b:c==p.b?p.d:p.i,c:c==p.a?p.t2:p.a,d:p.t2,e:c==p.t2?p.k:p.i}));
  // one cell of a tray: a lozenge that holds an apple flower or a bird
  const tray=(q,lim,z,birds)=>{const s=26;R.shape(lim,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.i],[1,p.k]],fill:(a,b)=>{const[x,y]=q(a,b),U=mod(x+y+500*s,s)/s,V=mod(x-y+500*s,s)/s;return U<.06||V<.06?p.k:U<.13||V<.13?p.t2:p.a},z});return s};
  if(v==0||v==2){// along the carpet, with a tray at each end
   const TA=big?42:34,TB=FB*.62,step=8,inT=(a,b)=>{const y=FA-abs(a);return y>=0&&st(y,step)/TA+st(b,step*1.4)/TB<=1};
   const s=tray((a,b)=>[abs(a)-FA+13,b],inT,6);for(let j=0;j<5;j++)for(let i=-12;i<=12;i++){const y=13+j*13,b=i*13;if(mod(i+j,2)||y>FA)continue;let ok=1;for(const[e,f]of[[7,0],[-7,0],[0,7],[0,-7]])if(!inT(FA-y+e*.9,b+f))ok=0;if(ok&&FA>y)for(const x of[1,-1])R.put(ol(M.r4),x*(FA-y),b,[F(p.i,p.b,p.d),F(p.t2,p.i,p.d),F(p.b,p.i,p.c)][mod(i+j*2,3)])}yield;
   if(v==0){const n=big?2:max(1,round(2*(FA-TA)/(200/R.u)))|1,P=2*(FA-TA-3)/n,ct=Array.from({length:n},(_,i)=>(i-(n-1)/2)*P),nr=a=>ct.reduce((m,c)=>abs(a-c)<abs(a-m)?c:m,ct[0]),A=P*.49,H=FB*(big?.62:.66);
    // the tree is still guessed from its pointed tip and heavy foot
    const cy=(a,b)=>{const m=nr(a),x=(a-m)*(m<0?-1:1),e=x>0?x/A:-x/(A*.86);return st(abs(e)*A,3)/A+st(b,3)/H<=.97+(x>0?-.08*sin(PI*min(1,e)):.05*sin(PI*min(1,e)))};
    R.shape(cy,{o:[[1,p.k]],i:[[1,p.k],[2,p.t2],[1,p.k],[2,p.i],[1,p.k]],fill:p.d,z:2});yield;
    const f4=S('..aa.aa../.aaa.aaa./aaaabaaaa/aaabbbaaa/..bbcbb../aaabbbaaa/aaaabaaaa/.aaa.aaa./..aa.aa..'),q=14,C=[F(p.i,p.a,p.t2),F(p.t2,p.a,p.i),F(p.b,p.i,p.a),F(p.i,p.b,p.a)];ct.forEach(m=>{for(let j=-ceil(H/q);j<=H/q;j++)for(let i=-ceil(A/q);i<=A/q;i++){const x=m+i*q+(mod(j,2)?q/2:0),y=j*q;if(R.free(round(x),round(y),4,4,2,1)&&abs(x-m)<A)R.put(f4,x,y,C[mod(abs(j)+(mod(j,2)?0:2),4)])}});yield}
   else{// two natural cypresses joined foot to foot
    const L=min(FA-TA-6,E*(big?.8:.86)),H=FB*(big?.44:.56),wd=t=>H*sin(PI*(.04+.96*min(1,max(0,t)))**.66)**1.15;
    R.shape((a,b)=>{const t=abs(a)/L;return t<=1&&t>.045&&abs(b)<=wd(t)-mod(st(a,1),9)*.35},{o:[[1,p.k]],i:[[2,p.k],[2,p.t2],[1,p.k]],fill:p.s,z:2});R.shape((a,b)=>abs(a)<=L*.06&&abs(b)<=4+4*abs(a)/L/.06,{o:[[1,p.k]],i:[[1,p.k]],fill:p.t2,z:3});
    R.shape((a,b)=>{const t=(abs(a)/L-.12)/.7;return t>=0&&t<=1&&abs(b)<=H*.56*sin(PI*(.04+.96*t)**.66)**1.15},{o:[[1,p.k]],i:[[1,p.i],[1,p.k]],fill:p.d,z:4});yield;
    // rows of leaves in the outer crown, flowers in the heart
    for(let a=L*.1,i=0;a<L*.95;a+=11,i++){const w0=wd(a/L);for(let b=mod(i,2)*7;b<w0-6;b+=14)if(R.free(R.sa*round(a),R.sb*round(b),5,3,2,1))R.put4(M.leaf,a,b,F([p.b,T(p.s,.12),p.t2][i%3],p.i))}
    R.scatter(4,{seed:3,gap:2,n:2500,l:[{s:M.r6,sym:1,P:[F(p.i,p.a,p.t2),F(p.t2,p.i,p.a)]},{s:M.four,sym:1,P:[F(p.b,p.i,p.a),F(p.a,p.i,p.t2)]}]});R.scatter(4,{seed:4,gap:1,n:1500,l:[{s:M.dot,sym:1,P:[F(p.i,p.a),F(p.t2,p.a)]}]})}yield;
   const pk={s:ol(M.peacock),up:1,P:[{a:p.d,b:p.i,c:p.b,d:p.t2,e:p.i},{a:p.a,b:p.t2,c:p.d,d:p.c,e:p.i},{a:p.c,b:p.i,c:p.b,d:p.a,e:p.k}]};R.scatter(1,{seed:v?3:5,gap:3,n:900,l:[pk]});R.scatter(1,{seed:7,gap:3,turn:1,n:2500,l:[M.lion,M.ibex,M.deer,M.goat].map(s=>({s:ol(s),up:1,P:an([p.a,p.d,p.b,p.c])}))});R.scatter(1,{seed:8,gap:3,n:2500,l:[{s:ol(M.bird),up:1,P:an([p.a,p.b,p.d,p.c])}]});
   R.strew(1,[p.a,p.d,p.b,p.c],{seed:9,gap:3,big:0,t:1.3})}
  if(v==1){R.m2=1;const n=max(1,round(2*FA/(big?200:196)))|1,P=2*FA/n,ct=Array.from({length:n},(_,i)=>round((i-(n-1)/2)*P)),q=a=>{const i=max(0,min(n-1,floor((a+FA)/P)));return a-ct[i]},TH=big?60:50,TW=P*.36;
   const inT=(a,b)=>st(FB-b,8)/TH+st(q(a),9)/TW<=1,s=tray((a,b)=>[q(a),FB-b-13],inT,6);
   for(const c of ct)for(let j=0;j<5;j++)for(let i=-6;i<=6;i++){if(mod(i+j,2))continue;const x=i*13,y=FB-13-j*13;let ok=1;for(const[e,f]of[[8,0],[-8,0],[0,-8]])if(!inT(c+x+e,y+f))ok=0;if(ok)R.put(ol(M.r4),c+x,y,[F(p.i,p.b,p.d),F(p.t2,p.i,p.d),F(p.b,p.i,p.c)][mod(i+j*2,3)])}yield;
   // the natural cypress, from foot to top
   const yb=FB-TH+2,yt=-FB+(big?36:32),H=(yb-yt)/2,W=round(min(P*.17,H*.36)),cw=(t)=>W*sin(PI*min(1,.06+.94*t)**1.75)**.9;
   const tr=shp(W+1,round(H),(x,y)=>{const t=(y+H)/(2*H);return t<.955?abs(x)<=cw(t)+.6-mod(y+900,7)*.3:abs(x)<=3},[[1,'k'],[2,'b'],[1,'k']],(x,y)=>{const t=(y+H)/(2*H),r=abs(x)/max(1,cw(t));if(abs(x)<1.5)return'd';const m=mod(y+abs(x)*.9+900,12);return m<1.4?'d':m<3?'b':r>.55&&m>7&&m<9?'c':'a'});
   for(const c of ct){R.put(tr,c,(yb+yt)/2,{k:p.k,a:p.s,b:T(p.s,.13),d:T(p.s,-.12),c:p.t2});for(let y=yt+H*.55,i=0;y<yb-H*.18;y+=19,i++){const w0=cw((y-yt)/(2*H));R.put(ol(M.r6),c,y,[F(p.i,p.a,p.t2),F(p.t2,p.a,p.i),F(p.c,p.i,p.a)][i%3]);if(w0>19)for(const s of[1,-1])R.put(ol(M.r4),c+s*w0*.52,y+9,[F(p.a,p.i,p.t2),F(p.i,p.b,p.a)][i%2])}
    R.put(ol(x2(M.eagle)),c+1,yt-6,{a:p.a,b:p.t2,c:p.i,e:p.i},c<0?-1:1,1);
    // lions guard the tray, pairs of peacocks and goats look at the tree
    for(const s of[1,-1]){const pu=(S0,x,y,P0)=>R.put(ol(S0),c+s*x*P,y,P0,-s,1);pu(x2(M.lion),.345,FB-17,{a:p.a,b:p.t2,e:p.i});pu(x2(M.peacock),.36,FB*.42,{a:p.d,b:p.i,c:p.b,d:p.c,e:p.i});pu(x2(M.ibex),.35,FB*.42-51,{a:p.b,b:p.i,c:p.d,e:p.k});pu(x2(M.bird),.24,-FB*.36-6,{a:p.a,b:p.t2,c:p.d,e:p.i});pu(x2(M.peacock),.34,-FB*(big?.52:.62),{a:p.a,b:p.i,c:p.t2,d:p.d,e:p.i});if(big)pu(x2(M.goat),.4,-FB*.2,{a:p.d,b:p.i,e:p.i})}yield}
   R.scatter(1,{seed:4,gap:3,n:2500,l:[{s:ol(M.tulip),P:[F(p.a,p.t2,p.d,p.s),F(p.b,p.i,p.d,p.s)]},{s:ol(M.bird),up:1,P:an([p.c,p.d,p.b])}]});R.scatter(1,{seed:5,gap:3,n:2500,l:[{s:M.r4,sym:1,P:[F(p.a,p.t2,p.d),F(p.b,p.d,p.a),F(p.c,p.a,p.d)]},{s:M.dia,sym:1,P:[F(p.d,p.t2,p.a),F(p.a,p.i,p.d)]}]})}
  if(v==3){let n=max(1,round(2*FA/(440/R.u)));if(!(n%2))n++;const P=2*FA/n,ct=Array.from({length:n},(_,i)=>round((i-(n-1)/2)*P)),q=a=>{const i=max(0,min(n-1,floor((a+FA)/P)));return a-ct[i]},TH=big?52:40,TW=P*.19;
   // crenellated trays at foot and top, white and orange birds in their cells
   const inT=(a,b)=>{const y=FB-abs(b),x=abs(q(a));return y>=0&&st(x,14)/TW+st(y,13)/TH<=1&&!(mod(x+7,14)<5&&st(x,14)/TW+st(y+5,13)/TH>1)};
   R.shape(inT,{only:[1],o:[[1,p.k]],i:[[1,p.k],[2,p.i],[1,p.k]],fill:(a,b)=>{const y=FB-abs(b),x=abs(q(a));return mod(y,16)<1||mod(x+10+(mod(floor(y/16),2)?10:0),20)<1?p.t2:p.a},z:6});
   for(const c of ct)for(const s of[1,-1])for(let j=0;j<4;j++)for(let i=-6;i<=6;i++){const x=(i+(mod(j,2)?.5:0))*20,y=s*(FB-8.5-j*16);if(inT(c+abs(x)+8,s*(abs(y)-6))&&inT(c+x,s*(abs(y)-8)))R.put(M.bird,c+x,y,mod(i+j,2)?{a:p.i,b:p.t2,c:p.i,e:p.k}:{a:p.c,b:p.i,c:p.i,e:p.k},x>0?-1:1)}yield;
   // the lozenge and its spindle star
   const A=P*.21,H=FB*.56,dl=k=>(a,b)=>st(q(a),3)/A+st(b,3)/H<=k;R.shape(dl(1),{o:[[1,p.k],[2,p.t2],[1,p.k]],i:[[1,p.k],[3,p.i],[1,p.k],[4,p.a],[1,p.k]],fill:p.d,z:2});R.shape(dl(.56),{o:[[1,p.k]],i:[[1,p.t2],[1,p.k]],fill:p.b,z:3});const S0=star8(round(min(A,H)*.27),[[.18,'c'],[.28,'k'],[.5,'b'],[.6,'k'],[.86,'a'],[1,'k']]);ct.forEach(c=>R.put(S0,c,0,F(p.i,p.a,p.t2)));R.strew(2,[p.i,p.t2,p.b,p.c],{seed:4,gap:3,big:0,t:3});R.scatter(3,{m2:1,seed:4,gap:2,n:2500,l:[{s:M.dia,P:[F(p.i,p.a,p.d)]}]});yield;
   // four long cypresses, four peacocks in each
   const ch=round(FB*.45),cw=round(min(P*.075,ch*.34)),cs=shp(cw,ch,(x,y)=>{const t=(y+ch)/(2*ch);return t<.94?abs(x)<=cw*sin(PI*min(1,.05+.95*t)**1.5)**.75-mod(y+900,6)*.25:abs(x)<=2},[[1,'k'],[2,'b'],[1,'k']],'a'),pc=big&&cw>17?M.peacock:M.bird;
   for(const c of ct)for(const x of[1,-1])for(const y of[1,-1]){const X=c+x*P*.39,Y=y*FB*.49;R.put(cs,X,Y,{k:p.k,a:y*x>0?p.s:p.d,b:p.t2});for(let i=0;i<4;i++)R.put(cw>17?pc:M.bird,X,Y+ch*(-.42+i*.34),i%2?{a:p.i,b:p.a,c:p.b,d:p.t2,e:p.k}:{a:p.c,b:p.i,c:p.t2,d:p.i,e:p.k},-x*(i%2?1:-1))}
   for(const c of ct)for(const x of[1,-1])for(const y of[1,-1])R.put(ol(x2(M.deer)),c+x*(P*.255),y>0?FB-21:-FB+21,{a:y>0?p.a:p.d,b:p.i,e:p.i},-x);yield;
   R.scatter(1,{m2:1,seed:4,gap:4,turn:1,n:2500,l:[{s:ol(M.goat),up:1,P:an([p.a,p.b,p.d])},{s:ol(M.peacock),up:1,P:[{a:p.d,b:p.i,c:p.b,d:p.c,e:p.i},{a:p.a,b:p.i,c:p.t2,d:p.d,e:p.i}]},{s:ol(M.bird),up:1,P:an([p.c,p.a,p.b])}]});R.scatter(1,{m2:1,seed:6,gap:3,n:3000,l:[{s:M.r5,P:[F(p.a,p.t2,p.d),F(p.b,p.d,p.a)]},{s:M.tulip,P:[F(p.a,p.t2,p.d,p.s),F(p.c,p.i,p.a,p.s)]},{s:M.star,P:[F(p.d,p.t2,p.a)]}]});R.scatter(1,{m2:1,seed:7,gap:2,n:2500,l:[{s:M.dia,P:[F(p.c,p.a,p.d),F(p.d,p.b,p.a)]}]})}
  yield;R.done(.015);yield}};
/* ------------------------------------------------ 10 Herki: long shaggy runners */
designs['herki']={fa:'هرکی',en:'Herki',from:'Herki',type:'herki',like:['https://www.nomada.biz/en/producto/vintage-kurdish-herki-rug-from-irak-393x89-cms/','https://www.nomada.biz/en/producto/vintage-herki-kurdish-runner-from-iraq-294x81-cms/','https://www.tribalcollectionscarpets.com/product-page/herki-kurdish-hall-rug-1','https://storiedrugs.com/blogs/news/iraqi-rugs-guide'],tone:['red','rose','orange','ivory'],
 dyes:[{k:'#241E1C',f:'#661C1D',g:'#7E2424',t:'#8B302E',u:'#6D1D1E',d:'#22294A',a:'#C8682E',b:'#E6DCC4',c:'#CDA74A',s:'#5B7347',t2:'#8C877D',i:'#EFE6D2'},
  {k:'#241E1C',f:'#5E3F5A',g:'#C98A8A',t:'#D39A98',u:'#B87A7E',d:'#8E6F86',a:'#C8682E',b:'#CDA74A',c:'#E6DCC4',s:'#7F8C6A',t2:'#9A938A',i:'#EFE6D2'},
  {k:'#1E1A1C',f:'#7C2020',g:'#A62C2C',t:'#B43A37',u:'#8F2323',d:'#26345E',a:'#D8742C',b:'#DDB03C',c:'#3F7A4C',s:'#3F7A4C',t2:'#C98A8A',i:'#EFE4CB'},
  {k:'#221D1E',f:'#5E1B1E',g:'#E8DEC8',t:'#F0E7D4',u:'#DACEB4',d:'#2E2C2E',a:'#A62C2C',b:'#2B4478',c:'#C8682E',s:'#5B7347',t2:'#C98A8A',i:'#F1E8D6'}],
 draw:function*(g,w,h,p,o){const v=o.v,R=loom(g,w,h,p,o,1.6),big=R.HB>110;R.paint(()=>p.g);const lz=ol(loz(6,[[.3,'c'],[.6,'b'],[1,'a']]));
  // the flatwoven stripes at both ends
  const ends=(L)=>{const W=L.reduce((s,l)=>s+l[0],0);R.each((a,b,i)=>{let d=R.HA-abs(a);if(d<0||d>=W)return;for(const[n,c]of L){if(d<n){R.C[i]=ci(typeof c=='function'?c(b,d):c);R.Z[i]=9;return}d-=n}})};
  if(v==0){R.frame([ln(p.k,2),{w:13,g:p.d,p:16,sp:[[M.r4,F(p.a,p.b,p.c)],[M.r4,F(p.b,p.a,p.g)],[M.r4,F(p.s,p.b,p.c)]],co:[M.star,F(p.b,p.a,p.c)]},ln(p.k),ln(p.a,2),{w:11,g:p.k,p:14,sp:[[M.star,F(p.b,p.g,p.c)],[M.dia,F(p.a,p.b,p.g)]],co:[M.star,F(p.a,p.b,p.g)]},ln(p.a),ln(p.k)]);yield;
   const{FA,FB}=R,r=round(big?15:12),fl=ol(mk(r,r,(x,y)=>{const t=atan2(y,x),d=hypot(x,y),e=abs(cos(4*t)),k=mod(round(t/(TAU/8)),2);return d<r*.17?'c':d<r*.3?'k':d>r*(.74+.27*e**.6)?0:e<.24&&d>r*.36?'k':d>r*.5&&d<r*.72&&e>.75?'b':k?'e':'a'})),pl=ol(S('......a/.....ab/.....ab/......a/a.....s/ss....s/.sss..s/...ss.s/a...sss/ss....s/.sss..s/...ssss/.....ss/......s/......s/....sss','h')),plb=big?x2(pl,1):pl;
   const rows=max(1,round(FB/(big?46:44))),PB=2*FB/(rows*2),n=max(2,round(2*FA/(big?40:42)))|1,PA=2*FA/n,C=[[p.a,'#DB8646',p.g],[p.b,'#D2C4A4',p.a],[p.s,'#7C9462',p.b],[p.t2,'#A7A197',p.d]];
   for(let i=-(n-1)/2;i<=(n-1)/2;i++){const c=C[mod(i+1,4)];for(let j=0;j<rows;j++)for(const y of[1,-1]){const b=y*(j+.5)*PB,odd=mod(i+j,2);odd?R.stand(pl,i*PA,b,F(C[mod(i+j+2,4)][0],p.b,p.c,p.s)):R.put(fl,i*PA,b,{a:c[0],e:c[1],b:c[2],c:p.c,k:p.k})}if(i%5==0)yield}
   for(let i=-(n-1)/2;i<(n-1)/2;i++)for(let j=-rows;j<=rows;j++){const b=j*PB;if(abs(b)>FB-8)continue;R.put(mod(i,2)?lz:ol(M.star),(i+.5)*PA,b,[F(p.b,p.d,p.a),F(p.a,p.b,p.d),F(p.s,p.b,p.a)][mod(i+2*j,3)])}
   R.scatter(1,{seed:4,gap:3,n:3000,l:[{s:M.dia,sym:1,P:[F(p.a,p.d,p.b),F(p.t2,p.d,p.b)]},{s:M.dot,sym:1,P:[F(p.s,p.b),F(p.c,p.k)]}]})}
  if(v==1){R.frame([ln(p.k,3),bars([p.k,'#4A3A40'],4,3),ln(p.k,2)]);const{FA,FB}=R;yield;
   // the ground drifts in level streaks from grey to dusty pink and mauve
   const r=rng(23),N=ceil(2*FA/7)+4,q=Array.from({length:N},()=>r()),G=['#9A938A','#B58F8C','#C98A8A','#B07C88','#8E6F86','#A98C92'],me=a=>{const t=(a+FA)/7,i=floor(t),b=2.5+2.4*sin(a*.028)+(q[max(0,i)]-.5)*1.5;return b};
   R.each((a,b,i)=>{if(R.Z[i]!=1)return;const off=round(3*sin(b*.05+a*.01)),m=me(a+off),j=max(0,min(4,floor(m))),f=m-j;R.C[i]=ci(T(((abs(b)+abs(a)*3)%7)/7<f?G[j+1]:G[j],mod(a+off,3)==0?-.012:0))});
   ends([[4,p.k],[3,p.a],[2,p.c],[3,p.k],[3,p.b],[2,p.k],[4,(b)=>mod(b,8)<4?p.c:p.a],[2,p.k],[3,p.d],[2,p.k]]);yield;
   R.FA-=24;const c=R.chain(big?R.FA/2.5:158/R.u),J=[0,3,-4,2,-2,4,-3],W=[1,.92,1.14,.95,1,.9,1.05];
   c.at.forEach((m0,i)=>{const m=m0+J[mod(i*3,7)],k=W[mod(i*2+1,7)],A=min(c.P*.2,26)*k,H=FB*.6*k,C=[[p.a,p.b,p.c],[p.b,p.a,p.c],['#D9B7A6',p.a,p.b],[p.a,p.c,p.s],[p.b,'#B9C0A2',p.a]][mod(i,5)],kd=mod(i,3),sh=(j,d)=>j+d;
    // low broad bars with stepped or hooked ends
    const ins=t=>(a,b)=>{const x=abs(a-m),y=abs(b+(kd-1)*3);return kd==1?x<=A*t&&y<=H*t&&!(y>H*t*.72&&x<A*t*.34):st(x,3)/(A*t)*.55+max(0,st(y,4)-H*t*.55)/(H*t*.5)*.75<=.6&&y<=H*t};
    R.shape(ins(1),{o:[[3,p.k]],i:[[3,C[0]],[2,p.k]],fill:C[1],z:2});R.shape(ins(.52),{o:[[1,p.k]],i:[[2,C[2]],[1,p.k]],fill:C[0],z:3});R.put(M.star,m,-(kd-1)*3,F(p.k,C[2],C[0]));
    for(const x of[1,-1])for(const y of[1,-1]){R.put(ol(HK,'#'),m+x*(A*.45),y*(H+8)-(kd-1)*3,F(C[0]),x,y,1);R.put(lz,m,y*H*.72-(kd-1)*3,F(C[2],p.k,C[0]))}});yield;
   R.scatter(1,{one:1,seed:12,gap:9,n:900,l:[{s:S('aa...aa/.aaaaa./aa...aa'.replace('.aaaaa.','aabbbaa')),P:[F(p.k,p.b),F(p.c,p.k),F(p.a,p.c)]},{s:M.dia,P:[F(p.k,p.c,p.a),F(p.b,p.k,p.c)]},{s:lz,P:[F(p.k,p.b,p.a),F(p.a,p.c,p.k)]}]});R.done(.05);yield;return}
  if(v==2){R.frame([ln(p.k,2),zig(p.d,p.b,p.k,8,12,p.a),ln(p.k),{w:13,g:p.c,p:15,sp:[[ol(M.star),F(p.i,p.g,p.b)],[lz,F(p.a,p.d,p.b)]],co:[ol(M.star),F(p.b,p.g,p.i)]},ln(p.k),teeth(p.b,p.g,4,8),ln(p.k)]);yield;
   const{FA,FB}=R,c=R.chain((big?200:206)/R.u),A=c.P*.475,H=FB*.88,qx=a=>a-c.near(a)*c.P,fig=(k,n)=>(a,b)=>{const m=c.near(a);if(mod(m+3,3)!=n)return 0;const x=st(qx(a),4)/A/k,y=st(b,4)/H/k;return n==0?max(y,x*.72+y*.36)<=.96&&x<=1.02:n==1?x+y<=1.02:max(x,y,(x+y)/1.38)<=.97};
   const C=[[p.a,p.d,p.b,p.c],[p.b,p.c,p.i,p.g],[p.d,p.a,p.i,p.b]];
   for(let n=0;n<3;n++){const[c0,c1,c2,c3]=C[n];R.shape(fig(1,n),{o:[[2,p.k]],i:[[2,p.i],[1,p.k]],fill:c0,z:2});R.shape(fig(.77,n),{o:[[1,p.k]],i:[[2,c2],[1,p.k]],fill:c1,z:3});R.shape(fig(.54,n),{o:[[1,p.k]],i:[[2,p.i],[1,p.k]],fill:c3,z:4});R.shape(fig(.3,n),{o:[[1,p.k]],i:[[1,p.k]],fill:c0,z:5});yield}
   const ss=ol(star8(max(6,round(min(A,H)*.14)),[[.3,'c'],[.6,'b'],[1,'a']]));c.at.forEach(m=>{R.put(ss,m,0,F(p.i,p.g,p.b));hooks(R,m,A*.66,H*.66,4,HK,F(p.i),-6)});
   R.one=1; // the figures differ, so nothing here can be mirrored
   for(const z of[2,3,4])R.strew(z,z==3?[p.i,p.b,p.a]:[p.i,p.d,p.b],{seed:z+2,gap:3,t:1.5,B:[ol(M.star6),lz]});R.scatter(1,{one:1,seed:6,gap:3,n:3000,l:[{s:ol(M.star6),P:[F(p.b,p.d,p.i),F(p.c,p.i,p.b),F(p.d,p.i,p.a)]},{s:lz,P:[F(p.i,p.d,p.a),F(p.a,p.i,p.d)]},{s:HS,P:[F(p.b),F(p.i)]},{s:ol(M.bfly),P:[F(p.t2,p.d,p.b)]}]});R.strew(1,[p.b,p.i,p.c,p.t2],{seed:7,gap:3,big:0,t:1.3})}
  if(v==3){R.frame([ln(p.k,2),{w:15,g:p.a,p:18,sp:[[ol(M.r5),F(p.i,p.b,p.c)],[ol(loz(6,[[.3,'c'],[.6,'b'],[1,'a']])),F(p.b,p.i,p.c)]],co:[ol(M.star),F(p.i,p.b,p.c)]},ln(p.k),bars([p.b,p.i,p.c,p.i],4,3),ln(p.k)]);yield;
   const{FA,FB}=R,c=R.chain((big?200:206)/R.u),A=c.P*.37,H=FB*(big?.62:.6),qx=a=>a-c.near(a)*c.P,hx=k=>(a,b)=>{const x=st(qx(a),4)/A/k,y=st(b,4)/H/k;return max(y,x*.8+y*.42)<=1},red=(a)=>mod(c.near(a),2)==0;
   R.line([[-FA+4,0],[FA-4,0]],p.k,3);
   R.shape(hx(1),{o:[[2,p.k]],i:[[3,a=>red(a)?p.t2:p.c],[1,p.k]],fill:a=>red(a)?p.a:p.b,z:2});R.shape(hx(.62),{o:[[1,p.k]],i:[[2,p.i],[1,p.k]],fill:a=>red(a)?p.b:p.a,z:3});yield;
   // bent arms that turn like a latch, all round the edge
   c.at.forEach((m,i)=>{const P=red(m)?[F(p.a),F(p.b)]:[F(p.b),F(p.a)];for(const x of[1,-1])for(const y of[1,-1]){const nb=max(2,round(H/15));for(let j=0;j<nb;j++){const b=(j+.5)*H/nb*.96;let a=(1-b/H*.42)/.8*A;R.put(HK,m+x*(a+5),y*b,P[j%2],x,y)}const na=max(1,round(A*.6/15));for(let j=0;j<na;j++)R.put(HK,m+x*(j+.5)*15,y*(H+5),P[j%2],x,y,1)}
    R.put(ol(star8(max(8,round(min(A,H)*.34)),L4)),m,0,F(p.i,p.c,p.a));for(const x of[1,-1])for(const y of[1,-1]){R.put(ol(M.star),m+x*A*.3,y*H*.8,F(p.i,p.c,p.b))}});yield;
   R.strew(2,[p.i,p.c,p.t2],{seed:3,gap:3,big:0,t:2});R.strew(3,[p.i,p.t2,p.c],{seed:5,gap:2,big:0,t:2});
   R.scatter(1,{seed:6,gap:4,n:2500,turn:1,l:[{s:ol(M.bird),up:1,P:[{a:p.a,b:p.c,c:p.k,e:p.i},{a:p.b,b:p.t2,c:p.k,e:p.i}]},{s:ol(M.r7),sym:1,P:[F(p.a,p.c,p.i),F(p.b,p.t2,p.i)]},{s:ol(M.tulip),up:1,P:[F(p.a,p.t2,p.c,p.s)]},{s:S('..aaa../..a.a../aaaaaaa/.abbba./.abbba./.aaaaa./..aaa..'),up:1,P:[F(p.c,p.b),F(p.b,p.c)]},{s:ol(M.goat),up:1,P:[{a:p.d,b:p.c,e:p.i}]}]});R.strew(1,[p.a,p.b,p.c,p.t2],{seed:8,gap:3,big:0,t:1.2})}
  yield;R.done(.045);yield}};
/*END*/
}
}
export default designs;
