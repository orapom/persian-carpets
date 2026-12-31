/* designs of the school: weaves-2
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, P, PI, T, abs, ceil, cell, max, min, round, tone, turn,
} from '../loom.js';

const designs = {};
{
/* tiles, cloth and light turned to carpet, second set: 10 designs in four variants each */
{
const dy=(k,f,g,d,a,b,c,s,t2,i)=>({k,f,g,t:T(g,.04),u:T(g,-.045),d,a,b,c,s,t2,i});

const poly=(g,P)=>{g.beginPath();for(let i=0;i<P.length;i++)i?g.lineTo(P[i][0],P[i][1]):g.moveTo(P[i][0],P[i][1]);g.closePath()};

/* a cell over the whole piece; drop: every second row stands half a step aside */
const spots=(o,w,h,a,b,drop)=>{const L=[],{cx,cy}=o,n=ceil(max(cx,w-cx)/a)+2,m=ceil(max(cy,h-cy)/b)+2;for(let j=-m;j<=m;j++)for(let i=-n;i<=n;i++){const X=(i+(drop&&j&1?.5:0))*a,Y=j*b,x=cx+X,y=cy+Y;if(x>-a&&x<w+a&&y>-b*1.5&&y<h+b*1.5)L.push([x,y,i,j,X,Y])}return L};

/* ============================================================ 1 Orosi: coloured glass in a wooden lattice, light behind it */
{

}

/* ============================================================ 2 Ayeneh-kari: cut mirrors, every facet catching the light its own way */
{

}

{

}

/* ============================================================ 4 Khatam: thousands of small triangles of wood, bone and brass */
{

}

/* ============================================================ 5 Suzani: great silk suns in chain stitch, vines winding between */
{

}

/* ============================================================ 6 Zari: silk brocade, ogees drawn in gold thread */
{

}

/* ============================================================ 7 Haft-rang tile of the Shah mosque: arabesques in seven colours */
{

}

/* ============================================================ 8 Sistan and Garmsar kilim: bands of zigzag, comb and hook */
{
const chart=(g,R,u,col,x0=0,y0=0)=>{const n=R[0].length,m=R.length;R.forEach((r,j)=>[...r].forEach((c,i)=>{if(c!='.'){g.fillStyle=col[c];g.fillRect(x0+(i-n/2)*u,y0+(j-m/2)*u,u+.05,u+.05)}}))};
const ESS=['bbbbbb...','b....b...','b.bb.b...','b.b..b...','b.bbbb...','b........','bbbbbbbbb','........b','...bbbb.b','...b..b.b','...b.bb.b','...b....b','...bbbbbb'];
const RAM=['b.......b','bbb...bbb','..b...b..','bbb.a.bbb','b..aaa..b','b.aabaa.b','..abbba..','b.aabaa.b','b..aaa..b','bbb.a.bbb','..b...b..','bbb...bbb','b.......b'];
const EYE=['....a....','...aaa...','..aabaa..','.aabbbaa.','aabbabbaa','.aabbbaa.','..aabaa..','...aaa...','....a....'];
const TREE=['....a....','...aaa...','a...a...a','aa..a..aa','.aa.a.aa.','..aaaaa..','b...a...b','bb..a..bb','.bb.a.bb.','..bbbbb..','....a....'];
/* bands: [height, ground, step, painter]; one tile per band, laid along it */
const run=function*(g,L,from,dir,len,mid0,p,turn){let y=from;for(const[z,f,s,fn]of L){const Y=dir>0?y:y-z;if(Y>(turn?g._w:g._h)||Y+z<0){y+=dir*z;continue}
  g.fillStyle=f;turn?g.fillRect(Y,0,z+.3,len):g.fillRect(0,Y,len,z+.3);
  if(fn){const c=cell(s,z,fn),n=ceil(len/s)+1;for(let i=-n;i<=n;i++){const x=mid0+i*s;if(x<-s||x>len+s)continue;if(turn){g.save();g.translate(Y+z/2,x);g.rotate(PI/2);c.lay(g,0,0,1,-dir);g.restore()}else c.lay(g,x,Y+z/2,1,dir)}}
  y+=dir*z;yield}};
const saw=(s,z,c)=>g=>{poly(g,[[-s/2,-z/2],[s/2,-z/2],[0,z/2]]);g.fillStyle=c;g.fill()};
const stairs=(s,z,cs)=>g=>{const n=cs.length;for(let q=0;q<n;q++){const t=1-q/n,st=6;g.fillStyle=cs[q];for(let i=0;i<st;i++){const hh=z*t/st,wd=s*t*(1-i/st);g.fillRect(-wd/2,z/2-(i+1)*hh,wd,hh+.3)}}};
const combs=(s,z,c,d)=>g=>{g.fillStyle=c;g.fillRect(-s,-z/2,2*s,z*.3);g.fillRect(-s*.25,-z/2,s*.5,z);if(d){g.fillStyle=d;g.fillRect(-s,-z/2,2*s,z*.12)}};
const fig=(R,u,col)=>g=>chart(g,R,u,col);
designs['garmsar-kilim']={fa:'گلیم گرمسار',en:'Garmsar and Sistan kilim',from:'Garmsar',tone:['coral','mint','pink','sand'],
 dyes:[
  dy('#231016','#7A2320','#EE6A4E','#2A2F6E','#FFD060','#C2263C','#2AA79C','#7A3A7C','#F7A8A0','#FFF3DC'),
  dy('#0C2A2A','#0F5450','#A6DEC4','#17626E','#F6B93E','#E8553F','#2F8FA8','#5F3A86','#F49AA6','#FFFCF0'),
  dy('#240A20','#7A1250','#E8408A','#43155C','#FFC43E','#B0123E','#35B6B0','#F58A3C','#F9B0CE','#FFF2E2'),
  dy('#1C130C','#54331A','#DDBB84','#22325E','#F2A433','#A8292B','#2E7D80','#7B4A26','#C9793A','#FBF1DA')],
 draw:function*(g,w,h,p,o){const{cx,cy,v}=o;g._w=w;g._h=h;g.fillStyle=p.g;g.fillRect(0,0,w,h);const k=p.k,th=(...c)=>c.map(f=>[2.6,f]),both=function*(L,half,len,m,turn){for(const d of[1,-1]){const far=turn?w:h,c=turn?cx:cy;let all0=[],n=0,s=half;while(s<far+200){const b=L[n++%L.length];all0.push(b);s+=b[0]}yield*run(g,all0,c+d*half,d,len,m,p,turn)}};
  if(v==0){ // upright bands: plain coral between, then stairs, combs and hooks
   const S1=[44,p.d,48,g=>{stairs(48,42,[p.a,k,p.b,p.i])(g)}],S2=[44,p.b,36,fig(ESS,2.8,{b:p.i})],E=[36,p.c,36,fig(EYE,3.2,{a:p.i,b:p.d})];
   const L=[...th(k,p.i,k),[9,p.i,12,saw(12,9,p.b)],...th(k),[26,p.g],...th(k,p.a),S1,...th(p.a,k),[26,p.g],[12,p.c,8,combs(8,12,p.i)],...th(k),S2,...th(k),[12,p.c,8,combs(8,12,p.i)],[26,p.g],...th(k,p.i,k),E,...th(k,p.i,k),[26,p.g],[9,p.a,12,saw(12,9,p.s)],[30,p.s,32,fig(TREE,2.5,{a:p.i,b:p.a})],[9,p.s,12,saw(12,9,p.a)],[26,p.g]];
   // a near piece ends with a whole band on both sides
   if(o.L<140&&abs(cx-w/2)<1){let s=30,b=30;for(let i=0;s<w*.6;i++){s+=L[i%L.length][0];if(abs(s-w/2)<abs(b-w/2))b=s}g.translate(cx,0);g.scale(w/2/b,1);g.translate(-cx,0)}
   yield*both(L,30,h,cy,1);yield*run(g,[[60,p.d,54,fig(RAM,4,{a:p.a,b:p.i})]],cx-30,1,h,cy,p,1)}
  else if(v==1){ // broad level bands, cool and warm by turns
   const L=[...th(k,p.a),[10,p.i,14,saw(14,10,p.b)],...th(k),[20,p.g],[11,p.g,9,combs(9,11,p.d)],[40,p.d,58,g=>{fig(EYE,3.8,{a:p.a,b:p.b})(g);chart(g,['.i.','iii','.i.'],2.6,{i:p.i},-29,0);chart(g,['.i.','iii','.i.'],2.6,{i:p.i},29,0)}],[11,p.d,9,combs(9,11,p.g)],[20,p.g],...th(k,p.i),[46,p.b,44,g=>stairs(44,44,[p.i,k,p.c,p.a])(g)],...th(p.i,k),[18,p.g]];
   yield*both(L,24,w,cx,0);yield*run(g,[[48,p.g,56,g=>{fig(RAM,3.2,{a:p.b,b:p.d})(g)}]],cy-24,1,w,cx,p,0)}
  else if(v==2){ // great S-hooks in ranks on burning pink, a thin toothed line between the columns
   const Z=92,b=84,C=[p.i,p.a,p.c,p.d],c=C.map((f,n)=>cell(70,80,g=>{for(const[x,y]of[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,1],[-1,1],[1,-1]])chart(g,ESS,5.4,{b:k},x*1.3,y*1.3);chart(g,ESS,5.4,{b:f});g.fillStyle=n==3?p.a:p.d;ESS.forEach((r,j)=>[...r].forEach((q,i)=>{if(q=='b')g.fillRect((i-4.5)*5.4+2,(j-6.5)*5.4+2,1.6,1.6)}))}));yield;
   const d=cell(24,24,g=>fig(EYE,2.4,{a:p.a,b:p.b})(g)),d2=cell(24,24,g=>fig(EYE,2.4,{a:p.i,b:p.c})(g));for(const[x,y,i,j]of spots(o,w,h,Z,b,0)){const q=i&1?b/2:0;c[(abs(i)+2*abs(j)+(i&2?1:0))%4].lay(g,x,y+q,i&1?-1:1,1)}yield;
   const bd=cell(18,24,g=>{g.fillStyle=k;g.fillRect(-9,-13,18,26);g.fillStyle=p.s;g.fillRect(-7.6,-13,15.2,26);g.fillStyle=p.d;for(const y of[-12,0,12]){poly(g,[[-7.6,y-6],[-7.6,y+6],[0,y]]);g.fill();poly(g,[[7.6,y],[7.6,y+12],[0,y+6]]);g.fill()}g.fillStyle=p.i;for(const y of[-12,0,12])g.fillRect(-1,y-1+3,2,2)});
   for(const[x,y]of spots(o,w,h,Z,24,0))bd.lay(g,x+Z/2,y);yield}
  else{ // a zigzag wide as a wave, comb-toothed, over camel wool
   const b=140,am=74,A=y=>{const t=((y/b%1)+1)%1;return am*(t<.5?1-4*t:4*t-3)*.5},u=4,L=[[20,p.g],[5,k],[9,p.i],[5,k],[24,p.d,'e'],[5,k],[9,p.a],[5,k],[34,p.g],[4,k],[7,p.c],[4,k],[7,p.i],[4,k],[7,p.b],[4,k],[30,p.t2,'e'],[4,k],[7,p.b],[4,k],[7,p.i],[4,k],[7,p.c],[4,k],[20,p.g]];const W=L.reduce((s,q)=>s+q[0],0);
   const P=(x)=>{const o=[];for(let y=cy-ceil(cy/u+1)*u;y<h+u;y+=u){const X=x+round(A(y-cy+u/2)/u*1.0)*u*1.0;o.push([X,y],[X,y+u])}return o};
   for(const d of[1,-1]){let x=0,n=0;const e=cell(20,20,g=>fig(EYE,1.9,{a:p.a,b:p.i})(g));while(x<max(cx,w-cx)+am){const[z,f,m]=L[n++%L.length],a=P(cx+d*x),q=P(cx+d*(x+z)).reverse();poly(g,[...a,...q]);g.fillStyle=f;g.fill();
       if(n%L.length==2||n%L.length==8){const c=n%L.length==2,t=c?a:q,D=c?-d:d;g.fillStyle=k;for(let i=0;i<t.length;i+=4)g.fillRect(D>0?t[i][0]-.3:t[i][0]-6.7,min(t[i][1],t[i+1][1]),7,u)}
       if(m)for(let i=-ceil(h/20)-1;i<=ceil(h/20)+1;i++){const y=cy+i*17.5;e.lay(g,cx+d*(x+z/2)+A(i*17.5),y)}x+=z;if(n%6==0)yield}}yield}}};
}

/* ============================================================ 9 Tazhib: the gilder's opening carpet, lapis, gold and fine rays */
{

}

/* ============================================================ 10 Minakari: painted enamel on beaten copper */
{

}
}
}
export default designs;
