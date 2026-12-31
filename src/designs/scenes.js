/* designs of the school: scenes
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, beads, ceil, cell, cnv, contour, cos, ctx, dia, dot, field, floor,
  four, grid, guard, gul, hem, hypot, ink, leaf, lotus, main, max, min, ogee, okl, palmette, petal, polar, rng,
  rosette, round, sin, tone, trace, under,
} from '../loom.js';

const designs = {};
{
/* great compositions: gardens, trees, niches, hunts, vases, botehs, domes */
{
/* ---------------------------------------------------------------- pots of dye: the lighter and darker ground are mixed from the ground */
const dy=(k,f,g,d,a,b,c,s,t2,i)=>({k,f,g,t:T(g,.045),u:T(g,-.045),d,a,b,c,s,t2,i});
/* half the field of a whole carpet, inside its frame (compose.js) of width b; nothing where only a piece is shown */
const room=(o,w,h,b=70)=>o.e==1&&o.L>=140&&abs(o.cx-w/2)<1?[w/2-b*w/1100,h/2-b*w/1100]:null;
/* ---------------------------------------------------------------- lines and small helpers */
const line=(g,pts,lw,c,k)=>{g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(k){g.strokeStyle=k;g.lineWidth=lw+.9;g.stroke()}g.strokeStyle=c;g.lineWidth=lw;g.stroke()};
const qc=(a,b,c,n=12)=>Array.from({length:n+1},(_,i)=>{const t=i/n,u=1-t;return[u*u*a[0]+2*u*t*b[0]+t*t*c[0],u*u*a[1]+2*u*t*b[1]+t*t*c[1]]});
const smooth=(P,n=5)=>{const o=[],m=P.length;for(let i=0;i<m;i++){const a=P[(i+m-1)%m],b=P[i],c=P[(i+1)%m],d=P[(i+2)%m];for(let j=0;j<n;j++){const t=j/n,q=t*t,r=q*t;o.push([0,1].map(e=>.5*(2*b[e]+(c[e]-a[e])*t+(2*a[e]-5*b[e]+4*c[e]-d[e])*q+(3*b[e]-a[e]-3*c[e]+d[e])*r)))}}return o};
const both=(g,fn)=>{for(const s of[1,-1]){g.save();g.scale(s,1);fn(s);g.restore()}};
const at=(g,x,y,fn,sx=1,sy=sx,r=0)=>{g.save();g.translate(x,y);if(r)g.rotate(r);g.scale(sx,sy);fn(g);g.restore()};
const flat=(g,w,h,p,s=3,d=1)=>{g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,s,d)};
const ground=(p,f,o={})=>({...p,g:f,t:T(f,.05),u:T(f,-.045),d:T(f,-.08),...o});
/* light flowers on a dark bed, dark ones on a light bed */
const suit=(p,f)=>{const l=okl(f)[0],q=ground(p,f);if(l>.62&&okl(p.a)[0]>.68){q.a=p.b;q.b=okl(p.c)[0]>.62?T(p.c,-.2):p.c;q.c=T(p.a,-.24,1.15)}if(l>.6){q.s=okl(p.s)[0]>.55?T(p.s,-.22):p.s;q.t2=okl(p.t2)[0]>.55?T(p.t2,-.2):p.t2}return q};
const rect=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const quart=(X,Y,f)=>cell(X*2,Y*2,g=>{for(const sx of[1,-1])for(const sy of[1,-1]){g.save();g.scale(sx,sy);f.forEach(z=>z(g));g.restore()}});

/* ---------------------------------------------------------------- trees; the foot stands on 0,0 and they grow upwards */
const BARK='#B47C4A';
const cypress=function(g,h,p,f,bend=0,fl=1){const w=h*.135,t=tone(f),P=[];for(let i=0;i<=26;i++){const u=i/26,r=w*sin(PI*min(1,u**.62))**.8*(1-u*.18);P.push([bend*h*.22*max(0,u-.62)**1.4*4+r,-h*.1-u*h*.9])}const L=P.map(([x,y],i)=>{const u=i/26,m=bend*h*.22*max(0,u-.62)**1.4*4;return[2*m-x,y]}).reverse(),O=[...P,...L];
 line(g,[[0,0],[0,-h*.14]],h*.028+.6,BARK,p.k);trace(g,O);ink(g,t.o,p.k,1.4);g.save();g.clip();
 const n=max(7,round(h/6.4));for(let j=0;j<n;j++){const y=-h*.09-(j)*h*.9/n;for(const s of[-1,1])for(let e=0;e<3;e++){g.save();g.translate(0,y);g.scale(s,1);g.rotate(-PI/2+.42+e*.12);petal(g,w*(.7+e*.36),w*.15,w*(e*.36));g.fillStyle=e%2?t.m:e?t.l:t.h;g.fill();g.strokeStyle=p.k;g.lineWidth=.35;g.stroke();g.restore()}}
 g.restore();if(fl)for(let j=1;j<n-2;j+=2){const y=-h*.12-j*h*.9/n;dot(g,0,y,w*.13+.55,p.k);dot(g,0,y,w*.13+.1,j%4==1?p.a:p.b)}
 trace(g,O);g.strokeStyle=t.h;g.lineWidth=.45;g.stroke()}
const willow=function(g,h,p,f,n=6){line(g,[[0,0],[0,-h*.9]],h*.03+.5,BARK,p.k);
 both(g,s=>{for(let i=0;i<n;i++){const y=-h*(.96-.09*i),r=h*(.13+.052*i),q=qc([0,y],[r*1.05,y-h*.1],[r,y+h*(.2+.05*i)],16);line(g,q,.75,f,p.k);for(let j=4;j<17;j+=2){const[x,Y]=q[j];leaf(g,x,Y,h*.062+1,PI/2-.55,.5,p,j%4?f:T(f,.06));leaf(g,x,Y,h*.062+1,PI/2+.6,-.5,p,j%4?f:p.t2)}}});leaf(g,0,-h*.93,h*.1,-PI/2,0,p,f)}
/* a blossom tree: halves alike, boughs dividing twice */
const blossom=function(g,h,p,bark,v=0,F=[0,1,2]){const E=[];both(g,s=>{const go=(x,y,a,l,d)=>{const X=x+cos(a)*l,Y=y+sin(a)*l,b=d%2?.35:-.3,m=[(x+X)/2-sin(a)*l*b*.5,(y+Y)/2+cos(a)*l*b*.5],q=qc([x,y],m,[X,Y],8);line(g,q,h*.011*d*d*.55+.55,bark,p.k);
   if(d<3)for(const i of[3,6])for(const e of[-1,1])leaf(g,q[i][0],q[i][1],h*.055+.8,a+e*.9,e*.6,p,e>0?p.s:p.t2);
   if(d>1){go(X,Y,a-.5,l*.74,d-1);go(X,Y,a+.52,l*.7,d-1);if(d==2)go(m[0],m[1],a+(b>0?-.9:.9),l*.5,1)}else E.push([s,X,Y])};
  go(0,-h*.24,-PI/2+.72,h*.27,3);go(0,-h*.46,-PI/2+.3,h*.235,3)});
 line(g,[[0,0],[0,-h*.5]],h*.034+.4,bark,p.k);both(g,()=>leaf(g,0,0,h*.09,-.35,.5,p,p.t2));
 E.forEach(([s,x,y],i)=>rosette(g,s*x,y,h*(.036+.012*(i%3==0))+.7,h>70&&i%3==0?8:5,p,0,F[i%F.length]));rosette(g,0,-h*.72,h*.055+.6,8,p,0,F[0])}
/* the plane tree: broad five-fingered leaves */
const planeLeaf=function(g,x,y,r,a,p,f){const t=tone(f);g.save();g.translate(x,y);g.rotate(a);g.beginPath();for(let i=0;i<=40;i++){const q=-2.5+5*i/40,R=r*(.5+.55*abs(cos(q*1.26))**1.6)*(1-.12*abs(q));g.lineTo(r*.42+cos(q)*R*.62,sin(q)*R*.78)}g.closePath();ink(g,t.m,p.k,.9);g.strokeStyle=t.h;g.lineWidth=.5;for(const q of[-1.15,-.55,0,.55,1.15]){g.beginPath();g.moveTo(r*.06,0);g.lineTo(r*.42+cos(q)*r*.42,sin(q)*r*.55);g.stroke()}g.restore()}
const plane=function(g,h,p,f,bark){both(g,()=>{for(const[y,x,z,r]of[[-.34,.3,-.5,.15],[-.52,.36,-.78,.15],[-.66,.2,-.98,.13],[-.44,.17,-.62,.12]]){const q=qc([0,h*y],[h*x*.7,h*y],[h*x,h*z],8);line(g,q,h*.014+.4,bark,p.k);planeLeaf(g,h*x,h*z,h*r,-PI/2+.5,p,x>.25?f:T(f,.06));leaf(g,q[4][0],q[4][1],h*.07+1,.2,.6,p,p.s)}});line(g,[[0,0],[0,-h*.86]],h*.032+.4,bark,p.k);planeLeaf(g,0,-h*.85,h*.14,-PI/2,p,f)}
/* a flowering bush */
const shrub=function(g,h,p,v=0){both(g,()=>{for(const[x,z,r,q]of[[.34,-.5,.085,1],[.2,-.8,.075,2],[.36,-.22,.06,3]]){const c=qc([0,-h*.06],[h*x*.3,h*z*.9],[h*x,h*z],8);line(g,c,.8,p.s,p.k);leaf(g,c[3][0],c[3][1],h*.13,-.5,.7,p,p.s);leaf(g,c[5][0],c[5][1],h*.11,-2,-.7,p,p.t2);rosette(g,h*x,h*z,h*r+.6,6,p,0,(v+q)%5)}});line(g,[[0,0],[0,-h*.8]],1,p.s,p.k);both(g,()=>leaf(g,0,0,h*.2,-.7,.8,p,p.t2));palmette(g,0,-h*.86,h*.13+.6,-PI/2,p,v%3);rosette(g,0,-h*.42,h*.07+.6,8,p,0,v%5)}

/* ---------------------------------------------------------------- beasts, about 100 long, looking right, feet on y=0 */
const BEAST={
 deer:{b:[[98,-64],[88,-74],[78,-75],[68,-60],[56,-48],[32,-45],[8,-48],[-3,-55],[-4,-45],[-3,-30],[-20,-17],[-36,-14],[-37,-9],[-16,-9],[6,-20],[22,-26],[48,-24],[60,-25],[80,-22],[95,-8],[99,-11],[88,-29],[72,-38],[78,-54],[92,-57]],l:[[[4,-30],[2,-14],[-14,-1]],[[62,-30],[70,-12],[84,-1]]]},
 lion:{b:[[99,-52],[97,-62],[86,-68],[72,-64],[58,-52],[34,-48],[10,-50],[-2,-42],[-4,-26],[-22,-16],[-34,-12],[-34,-5],[-14,-5],[8,-16],[24,-21],[46,-20],[60,-16],[80,-16],[92,-4],[101,-6],[98,-14],[84,-26],[80,-36],[92,-42]],l:[[[6,-24],[8,-10],[-4,-2]],[[62,-24],[64,-10],[76,-2]]]},
 hare:{b:[[92,-44],[84,-54],[76,-56],[62,-46],[40,-48],[16,-48],[0,-34],[-8,-32],[-4,-24],[-16,-10],[-28,-6],[-24,-2],[-4,-4],[16,-14],[44,-16],[62,-10],[78,-2],[86,-4],[72,-20],[76,-34],[88,-38]],l:[[[58,-20],[60,-8],[68,-1]]]}};
for(const k in BEAST)BEAST[k].o=smooth(BEAST[k].b,5);
const beast=function(g,x,y,L,dir,p,kind,f,f2){const B=BEAST[kind=='gazelle'||kind=='stag'?'deer':kind=='leopard'?'lion':kind],s=L/118,t=tone(f);g.save();g.translate(x,y);g.scale(s*dir,s);g.translate(-34,28);const z=1/s;
 for(const l of B.l)line(g,qc(...l,6),kind=='lion'||kind=='leopard'?9:6,t.o,p.k);
 if(kind=='lion'||kind=='leopard'){const q=[...qc([0,-40],[-30,-44],[-28,-66],8),...qc([-28,-66],[-26,-82],[-12,-78],6)];line(g,q,4.4,t.d,p.k);dot(g,-11,-78,6,p.k);dot(g,-11,-78,4.6,f2)}
 trace(g,B.o);ink(g,t.m,p.k,1.7*z);g.save();trace(g,B.o);g.clip();g.fillStyle=t.l;g.beginPath();g.ellipse(34,-48,52,11,0,0,TAU);g.fill();g.fillStyle=T(f,.17,.6);g.beginPath();g.ellipse(36,-20,30,7,0,0,TAU);g.fill();
 if(kind=='gazelle'||kind=='leopard'||kind=='deer')for(let i=0;i<13;i++){dot(g,2+(i*17)%62,-44+(i*7)%19,2.5,f2)}g.restore();
 if(kind=='lion'){for(let i=0;i<13;i++){const a=i/13*TAU;g.save();g.translate(76,-52);g.rotate(a);petal(g,21,6);ink(g,i%2?f2:T(f2,-.08),p.k,.8*z);g.restore()}g.beginPath();g.ellipse(84,-52,13,11,.2,0,TAU);ink(g,t.l,p.k,z)}
 if(kind=='stag'||kind=='gazelle')for(const e of[0,1]){line(g,qc([80-e*4,-74],[74-e*8,-92],[58-e*10,-98],7),2.8,f2,p.k);if(kind=='stag'){line(g,[[73-e*7,-88],[80-e*6,-100]],2.4,f2,p.k);line(g,[[66-e*8,-95],[68-e*9,-108]],2.4,f2,p.k)}}
 if(kind=='hare')for(const e of[0,1]){g.save();g.translate(76-e*4,-54);g.rotate(-2.4-e*.3);petal(g,26,5);ink(g,t.l,p.k,z);g.restore()}
 if(kind=='deer'||kind=='gazelle'||kind=='stag'){g.save();g.translate(77,-72);g.rotate(-2.7);petal(g,14,4);ink(g,t.l,p.k,z);g.restore()}
 dot(g,kind=='hare'?82:88,kind=='lion'||kind=='leopard'?-55:kind=='hare'?-46:-66,2.6,p.k);g.restore()}
/* ---------------------------------------------------------------- birds. v 0 sitting, 1 flying, 2 peacock, 3 duck on water */
const BIRD=smooth([[40,-31],[32,-38],[22,-36],[14,-26],[-4,-18],[-24,-8],[-52,4],[-50,9],[-24,6],[-4,8],[14,4],[25,-8],[30,-22]],6);
const bird=function(g,x,y,L,dir,p,v,A,B,C,rot=0){const s=L/92,z=1/s;g.save();g.translate(x,y);g.rotate(rot*dir);g.scale(s*dir,s);const t=tone(A);
 if(v==2){for(let i=0;i<9;i++){g.save();g.translate(-8,-4);g.rotate(PI-.55+i*.15);petal(g,92-abs(i-4)*4,8,6);ink(g,i%2?B:T(B,-.07),p.k,z*.8);dot(g,80-abs(i-4)*4,0,4.8,p.k);dot(g,80-abs(i-4)*4,0,3.6,C);dot(g,80-abs(i-4)*4,0,1.6,p.k);g.restore()}}
 if(v==1)for(const e of[1,0]){g.save();g.translate(4,-14);g.rotate(-1.9-e*.75);for(let i=3;i>=0;i--){g.save();g.rotate((i-1)*.17);petal(g,50-i*5,8);ink(g,i%2?B:T(B,.07),p.k,z*.8);g.restore()}g.restore()}
 if(v!=3){line(g,[[4,4],[7,16]],2,C,p.k);line(g,[[10,4],[14,15]],2,C,p.k)}
 if(v!=2)for(let i=0;i<3;i++){g.save();g.translate(-26,-2);g.rotate(PI-.2-i*.13);petal(g,38-i*4,5.4);ink(g,i%2?C:B,p.k,z*.7);g.restore()}
 trace(g,BIRD);ink(g,t.m,p.k,1.5*z);g.save();trace(g,BIRD);g.clip();g.fillStyle=t.h;g.beginPath();g.ellipse(18,-6,16,20,-.5,0,TAU);g.fill();g.fillStyle=t.d;g.beginPath();g.ellipse(-10,-20,26,9,.35,0,TAU);g.fill();g.restore();
 if(v!=1)for(let i=0;i<4;i++){g.save();g.translate(8-i*2,-14+i*2);g.rotate(PI-.42+i*.12);petal(g,44-i*8,6.4);ink(g,[B,T(B,.08),C,T(B,.12)][i],p.k,z*.7);g.restore()}
 g.beginPath();g.moveTo(39,-34);g.lineTo(51,-29);g.lineTo(38,-27);g.closePath();ink(g,C,p.k,z*.7);dot(g,32,-31,3,p.k);dot(g,32.6,-31.6,1.2,'#F4ECDC');
 if(v==2)for(let i=-1;i<2;i++){line(g,[[27,-37],[24+i*6,-50]],1.4,C,p.k);dot(g,24+i*6,-51,2.6,C)}g.restore()}
const fish=function(g,x,y,L,a,p,f){g.save();g.translate(x,y);g.rotate(a);const t=tone(f);g.beginPath();g.moveTo(L*.5,0);g.quadraticCurveTo(L*.12,-L*.24,-L*.3,0);g.lineTo(-L*.52,-L*.15);g.lineTo(-L*.44,0);g.lineTo(-L*.52,L*.15);g.lineTo(-L*.3,0);g.quadraticCurveTo(L*.12,L*.24,L*.5,0);ink(g,t.m,p.k,.9);for(let i=0;i<3;i++){g.beginPath();g.arc(L*(.02-i*.1),0,L*.09,-1,1);g.strokeStyle=t.h;g.lineWidth=.5;g.stroke()}dot(g,L*.34,-L*.03,L*.035+.15,p.k);g.restore()}
/* rippled water */
const water=function(g,x,y,w,h,c,k){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=c;g.fillRect(x,y,w,h);for(let j=0,Y=y+1.4;Y<y+h+2;Y+=2.9,j++){g.beginPath();for(let X=x-6;X<x+w+6;X+=1)g.lineTo(X,Y+sin((X+j*2.4)*TAU/9.6)*1.05);g.strokeStyle=j%3==0?T(c,.12,.8):j%3==1?T(c,-.09):T(c,.05);g.lineWidth=j%3==0?.75:.6;g.stroke()}g.restore()}

/* ================================================================ 1  chahar-bagh */
designs['chahar-bagh']={fa:'باغی چهارباغ',en:'Chahar-bagh garden',from:'Kerman',tone:['red','navy','saffron','green'],
 dyes:[dy('#1A0A10','#6E1420','#A52430','#16294F','#EBCB8E','#D9762E','#5FA9B4','#7FA45A','#2F6E58','#F6EAD0'),
  dy('#070C1C','#101E46','#152A5C','#0B1638','#E9CFA0','#C8574A','#7FB7A8','#9AA864','#4C7F6B','#F3E7CC'),
  dy('#241106','#6B3A0C','#D9992B','#8C2B1C','#F8E6BC','#A8281F','#1C6E7C','#4B6B2C','#7C8A34','#FFF4D8'),
  dy('#06170F','#0F4430','#2C7A4C','#123F4A','#F4DDA4','#D24A3C','#EFA8A0','#B4C46A','#17553C','#FBF1D9')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,F=room(o,w,h,26),[A,B,cw,nx,ny]=[[236,270,30,2,2],F?[240,293,34,1,1]:[244,300,34,1,1],[300,276,24,3,3],[F?236:272,280,40,2,1]][v];
  const W=[ '#5FA9B4','#A9C4B0','#2E8C98','#8CC7D2'][v],gw=8,m=cw/2+gw,bw=(A/2-m)/nx,bh=(B/2-m)/ny;
  const G=[[p.g,'#22604E',p.d,'#C4752A',T(p.g,-.06),'#3C7FA0'],[p.g,p.g,p.g,p.g],[p.g,'#8C2B1C','#1C5C66','#F0DDB0','#5B7030','#B4501E'],[p.g,'#17553C','#B93A34','#EBD7A6']][v];
  const Q=G.map(f=>suit(p,f));let c;const bark=['#E3B06A','#D8A878','#6A3416','#7A4526'][v];
  const bed=(g,x,y,w,h,i,j)=>{const q=Q[v==1?0:(i*2+j*3+(i&j))%G.length];g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.fillStyle=q.g;g.fillRect(x,y,w,h);under(g,x,y,w,h,q,i*3+j+1,1);
    const X=x+w/2,Y=y+4,z=(i+j*2+v)%5;g.translate(X,0);g.scale(1,-1);
    const S=min(h-9,w*1.15);
    if(v==1){ // Wagner's wild park: every tree grows away from the water
      at(g,-w*.27,-Y,()=>cypress(g,h*.9,q,'#4C8C78',0));at(g,w*.24,-Y,()=>blossom(g,h*.62,q,bark,0,[0,1,2]));at(g,-w*.02,-Y,()=>shrub(g,h*.34,q,1));at(g,w*.33,-Y-h*.64,()=>shrub(g,h*.3,q,2));at(g,w*.0,-Y-h*.62,()=>shrub(g,h*.32,q,0));
      beast(g,w*.02,-Y-h*.46,25,1,q,'gazelle',q.a,q.b);beast(g,w*.3,-Y-3,17,-1,q,'hare',q.c,q.b);bird(g,w*.06,-Y-h*.56,15,-1,q,0,q.b,q.c,q.a);
      const R=rng(4);for(let e=0;e<70;e++){const a=(R()-.5)*w,b=-Y-R()*h*.97;const l=abs(a+w*.27)<h*.14||(abs(a-w*.24)<h*.33&&b>-Y-h*.62)||(abs(a)<20&&b>-Y-h*.72);if(!l)rosette(g,a,b,1.9+R()*1.3,5,q,0,floor(R()*5))}}
    else if(v==3){if((i+j)%2){at(g,0,-Y,()=>willow(g,h*.86,q,okl(q.g)[0]>.6?'#3F7A46':'#A9C66A',7));both(g,s=>{at(g,w*.36,-Y,()=>shrub(g,h*.24,q,s>0?0:0))})}else{at(g,0,-Y,()=>cypress(g,h*.92,q,okl(q.g)[0]>.5||v?'#1C5A44':'#2F7E62',0));both(g,()=>{at(g,w*.31,-Y,()=>shrub(g,h*.42,q,1));at(g,w*.31,-Y-h*.47,()=>shrub(g,h*.36,q,2));rosette(g,w*.4,-Y-h*.9,3.4,8,q,0,0)})}}
    else if(z==0)at(g,0,-Y,()=>blossom(g,S,q,bark,0,[0,2,1]));
    else if(z==1){at(g,0,-Y,()=>cypress(g,h-8,q,okl(q.g)[0]>.55?'#2C6A4A':'#5C9A72'));both(g,()=>{at(g,w*.31,-Y,()=>shrub(g,h*.72,q,1));rosette(g,w*.36,-Y-h*.8,2.6,6,q,0,2)})}
    else if(z==2)at(g,0,-Y,()=>plane(g,S,q,okl(q.g)[0]>.55?'#A8391F':'#E0A040',bark));
    else if(z==3)for(const a of[-1,0,1])for(const b of[-1,0,1]){const e=(a+b)&1;e?rosette(g,a*w*.31,-Y-h*.46+b*h*.29,4.6,8,q,0,2):at(g,a*w*.31,-Y-h*.46+b*h*.29+6.5,()=>{line(g,[[0,0],[0,-6]],.7,q.s,q.k);both(g,()=>leaf(g,0,0,6.5,-.6,.6,q,q.s));palmette(g,0,-7,5,-PI/2,q,a?1:0)})}
    else at(g,0,-Y,()=>shrub(g,S*.98,q,j));
    g.restore();const O=rect(x,y,x+w,y+h);bands(g,O,[[4.4,p.k],[3.2,p.a],[1.5,p.k],[.7,p.b]])};
  const tile=cell(A+2,B+2,g=>{c=g;g.fillStyle=p.d;g.fillRect(-A/2-1,-B/2-1,A+2,B+2)});
  for(const e of[0,1,2,3]){c.save();c.scale(e&1?-1:1,e&2?-1:1);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){bed(c,m+i*bw,m+j*bh,bw,bh,i,j);if(v==1)yield}c.restore();yield}
  // water, its stone banks and what swims in it
  water(c,-A/2-1,-cw/2,A+2,cw,W);c.save();c.rotate(PI/2);water(c,-B/2-1,-cw/2,B+2,cw,W);c.restore();
  for(const[r,L]of[[0,A],[PI/2,B]]){c.save();c.rotate(r);for(const s of[1,-1]){c.save();c.scale(1,s);c.translate(-L/2-1,0);guard(c,L+2,cw/2,gw,{...p,a:p.i},[3,0,1,0][v],p.d);c.restore()}c.restore()}yield;
  const fs=[p.b,p.a,'#D9762E',p.b][v];const swim=(g,X,Y)=>{for(const[r,L]of[[0,A],[PI/2,B]])for(const s of[1,-1]){g.save();g.translate(X,Y);g.rotate(r);g.scale(s,1);for(let x=cw*1.35+12;x<L/2-10;x+=28){if(F&&(r?abs(Y-cy+s*x)>F[1]-11:abs(X-cx+s*x)>F[0]-11))continue;fish(g,x,((x/28|0)%2?1:-1)*cw*.2,min(15,cw*.5),(x/28|0)%2?.12:-.12,p,(x/28|0)%2?fs:p.i)}g.restore()}};
  // the pool where the waters meet
  const R=cw*[1.05,1.15,1.3,1.1][v],O=v==0?rect(-R,-R,R,R):v==1?(u=>[[-u,-R],[u,-R],[u,-R*.72],[R*.72,-R*.72],[R*.72,-u],[R,-u],[R,u],[R*.72,u],[R*.72,R*.72],[u,R*.72],[u,R],[-u,R],[-u,R*.72],[-R*.72,R*.72],[-R*.72,u],[-R,u],[-R,-u],[-R*.72,-u],[-R*.72,-R*.72],[-u,-R*.72]])(R*.42):v==2?polar(R,t=>1/max(abs(cos(((t+PI/8)%(PI/4))-PI/8)),.1)*.95,96):polar(R*1.08,t=>.88+.12*abs(cos(t*4)));
  c.save();trace(c,O);c.clip();water(c,-R-4,-R-4,2*R+8,2*R+8,T(W,.05));c.restore();bands(c,O,[[7,p.k],[5.6,p.i],[3.4,p.k],[2.2,p.b],[.8,p.k]]);
  // four ducks, wholly on the water; none where the border leaves only half a pool
  const[bx,b1,b2,bl]=[[.5,-.34,.6,.54],[.38,-.24,.44,.4],[.45,-.3,.46,.44],[.45,-.3,.46,.44]][v],ducks=cell(R*2.2,R*2.2,c=>both(c,()=>{bird(c,R*bx,R*b1,R*bl,-1,p,3,p.i,p.b,p.a);bird(c,R*bx,R*b2,R*bl,-1,p,3,p.b,p.i,p.a)}));for(let i=0;i<8;i++){c.save();c.rotate(i*TAU/8);petal(c,R*.26,R*.07);ink(c,i%2?p.i:p.b,p.k,.7);c.restore()}dot(c,0,0,R*.07,p.a);yield;
  for(const[,,x,y]of grid(cx,cy,w,h,A,B))tile.lay(g,x,y);yield;
  // the narrow beds along the edge hold flowers: a tree would lose its crown there
  if(F&&(v==1||v==3)){const q=Q[v==1?0:1],X=F[0]+5,Y=F[1]+5,strip=(x0,y0,x1,y1)=>{const W=x1-x0,H=y1-y0,up=H>W,L=up?H:W,n=2*round(L/34/2)+1;g.save();g.beginPath();g.rect(x0,y0,W,H);g.clip();g.fillStyle=q.g;g.fillRect(x0,y0,W,H);under(g,x0,y0,W,H,q,4,1);g.translate(x0+W/2,y0+H/2);if(up)g.rotate(PI/2);const d=(up?(x0<cx?-1:1):(y0<cy?1:-1))*2.2;for(let i=0;i<n;i++){const x=(i-(n-1)/2)*L/n;for(const e of[-1,1]){leaf(g,x+e*3,d,10,e>0?0:PI,.5*e,q,q.s);if(i<n-1||e>0)0}rosette(g,x,d,i%2?4.6:5.6,8,q,0,i%2?1:0);if(i<n-1)rosette(g,x+L/n/2,d,2.4,5,q,0,2)}g.restore();bands(g,rect(x0,y0,x1,y1),[[4.4,p.k],[3.2,p.a],[1.5,p.k],[.7,p.b]])};
   const ks=[-2,-1,0,1];for(const i of ks)for(const e of[1,-1]){const a=cx+i*A+m,b=cx+(i+1)*A-m;strip(a,e>0?cy+B+m:cy-Y,b,e>0?cy+Y:cy-B-m)}
   for(const j of[-1,0])for(const e of[1,-1])strip(e>0?cx+2*A+m:cx-X,cy+j*B+m,e>0?cx+X:cx-2*A-m,cy+(j+1)*B-m);
   for(const e of[1,-1])for(const f of[1,-1]){const a=[e>0?cx+2*A+m:cx-X,f>0?cy+B+m:cy-Y,e>0?cx+X:cx-2*A-m,f>0?cy+Y:cy-B-m];g.fillStyle=q.g;g.fillRect(a[0],a[1],a[2]-a[0],a[3]-a[1]);rosette(g,(a[0]+a[2])/2-e*2,(a[1]+a[3])/2-f*2,5,8,q,0,1);bands(g,rect(...a),[[4.4,p.k],[3.2,p.a],[1.5,p.k],[.7,p.b]])}yield}
  for(const[,,x,y]of grid(cx,cy,w,h,A,B)){swim(g,x,y);if(!F||abs(x-cx)+R<F[0]+6&&abs(y-cy)+R<F[1]+6)ducks.lay(g,x,y)}yield}};

/* ================================================================ 2  tree of life */

const ctx2=function(w,h){const c=cnv(ceil(w*K),ceil(h*K)),g=ctx(c);g.scale(K,K);return{c,g}}

/* ---------------------------------------------------------------- small filling that closes on itself: paint what is taken, get what is free */
const scatter=(W,H,paint,sizes,fn,sd=5,mir=0)=>{const w=round(W),h=round(H),c=ctx(cnv(w,h));c.scale(w/W,h/H);c.translate(W/2,H/2);for(const a of[-W,0,W])for(const b of[-H,0,H]){c.save();c.translate(a,b);paint(c);c.restore()}
 const d=c.getImageData(0,0,w,h).data,a=new Uint8Array(w*h);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>60?1:0;const R=rng(sd),ix=(x,y)=>((floor(y*h/H)%h+h)%h)*w+(floor(x*w/W)%w+w)%w,out=[];
 const free=(x,y,r)=>{for(let j=-r;j<=r;j+=1.5)for(let i=-r;i<=r;i+=1.5)if(i*i+j*j<=r*r&&a[ix(x+i,y+j)])return 0;return 1},mark=(x,y,r)=>{for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r)a[ix(x+i,y+j)]=1};
 for(const[r,n,gap=1]of sizes)for(let i=0;i<n;i++){const x=R()*W,y=R()*H;if(mir&&(x>W/2||abs(x-W/2)<r+1||x<r+1))continue;if(!free(x,y,r+gap))continue;for(const X of mir?[x,W-x]:[x]){mark(X,y,r+.4);out.push([X-W/2,y-H/2,r,floor(R()*60),X==x?1:-1])}}
 return g=>{for(const[x,y,r,k,s]of out)for(const X of[x-W,x,x+W])for(const Y of[y-H,y,y+H])if(abs(X)<W/2+r+2&&abs(Y)<H/2+r+2)fn(g,X,Y,r,k,s)}};
/* a flower for a larger gap, a leaf or a seed for a smaller one */
const filler=(p,B=5)=>(g,x,y,r,k,s=1)=>{if(r>=B)k%3?rosette(g,x,y,r,8,p,0,k%5):palmette(g,x,y,r*.9,-PI/2,p,k%3);else if(r>2.4)rosette(g,x,y,r,k%2?6:5,p,0,k%5);else if(r>1.3)leaf(g,x-s*r,y,r*2.4,(s>0?0:PI)+(k%7-3)*.3*s,.6*s,p,[p.s,p.t2,p.c][k%3]);else dot(g,x,y,r*.8,[p.t,p.s,p.t2][k%3])};
const FINE=[[6.4,60,1.5],[4.4,260,1.2],[3,700,.9],[1.9,1400,.6],[.9,1200,.4]];
/* ---------------------------------------------------------------- the cabbage rose of the European taste */
const roses=new Map();
const rose=(g,x,y,r,f,p,rot=0)=>{const key=[K,r=round(r*2)/2,f,p.k].join();let s=roses.get(key);if(!s){const q=ceil((r*1.12+1)*K),c=cnv(q*2,q*2),b=ctx(c),t=tone(f);b.translate(q,q);b.scale(K,K);
  const ring=(n,d,z,F,H,o)=>{for(let i=0;i<n;i++){b.save();b.rotate((i+o)*TAU/n);b.beginPath();b.ellipse(d,0,z,z*1.12,0,0,TAU);ink(b,F,p.k,.8);b.beginPath();b.ellipse(d-z*.16,0,z*.84,z*.95,0,0,TAU);b.fillStyle=T(F,.035);b.fill();b.beginPath();b.arc(d-z*.05,0,z*.86,-.95,.95);b.strokeStyle=H;b.lineWidth=max(.45,r*.06);b.stroke();b.restore()}};
  ring(7,r*.64,r*.4,t.d,t.l,0);ring(6,r*.46,r*.35,t.m,t.h,.35);ring(5,r*.29,r*.28,t.l,T(f,.2,.7),.1);dot(b,0,0,r*.27,t.o);dot(b,-r*.02,-r*.02,r*.23,t.d);for(const[a,z]of[[.3,.17],[2.3,.13],[4.2,.08]]){b.beginPath();b.arc(0,0,r*z,a,a+3.6);b.strokeStyle=T(f,.2,.7);b.lineWidth=max(.4,r*.045);b.stroke()}
  roses.set(key,s=[c,q/K])}g.save();g.translate(x,y);g.rotate(rot);g.drawImage(s[0],-s[1],-s[1],s[1]*2,s[1]*2);g.restore()};
const bud=(g,x,y,r,a,f,p)=>{g.save();g.translate(x,y);g.rotate(a);const t=tone(f);for(const s of[-1,1]){g.save();g.rotate(s*.32);petal(g,r*1.5,r*.42);ink(g,s>0?t.d:t.m,p.k,.8);g.restore()}petal(g,r*1.6,r*.36);ink(g,t.l,p.k,.6);for(const s of[-1,0,1])leaf(g,-r*.1,0,r*.85,s*.6,s*.5,p,p.s);g.restore()};
/* rose leaves in threes */
const spray=(g,x,y,l,a,p,f)=>{for(const e of[-.75,.75,0])leaf(g,x,y,l*(e?.8:1),a+e,e*.8,p,e?f||p.s:T(f||p.s,.04))};

/* ================================================================ 3  mihrab */
const arch=(a,ys,yt,cusp)=>{const q=[];for(let i=0;i<=44;i++){const t=i/44,u=1-t;let x=u*u*u*a+3*u*u*t*a+3*u*t*t*a*.55,y=u*u*u*ys+3*u*u*t*(ys-(ys-yt)*.62)+3*u*t*t*(yt+(ys-yt)*.13)+t*t*t*yt;if(cusp){const z=abs(sin(t*PI*5))*5.5*(1-t*.3);x+=z*(1-t*.6);y-=z*t}q.push([x,y])}return q};

const vase=(g,s,p,f,f2)=>{const t=tone(f);g.save();g.scale(s/30,s/30);const B=smooth([[6,-22],[11,-28],[-11,-28],[-6,-22],[-7,-18],[-15,-12],[-14,-6],[-6,-2],[-9,1],[9,1],[6,-2],[14,-6],[15,-12],[7,-18]],5);for(const e of[-1,1]){line(g,qc([e*13,-13],[e*24,-26],[e*8,-25],8),1.7,f2,p.k)}trace(g,B);ink(g,t.m,p.k,1.5);g.save();trace(g,B);g.clip();g.fillStyle=t.l;g.fillRect(-16,-29,32,4);g.fillStyle=f2;g.fillRect(-16,-13,32,5);g.strokeStyle=p.k;g.lineWidth=.6;g.strokeRect(-17,-13,34,5);for(let i=-2;i<3;i++)dot(g,i*5.4,-10.5,1.4,t.o);g.fillStyle=t.h;for(let i=-2;i<3;i++){g.save();g.translate(i*4.2,-1);g.rotate(-PI/2);petal(g,6.5,1.5);g.fill();g.restore()}g.restore();g.restore()};

/* ================================================================ 4  cypress and willow */
designs['cypress-willow']={fa:'سرو و بید بختیاری',en:'Cypress and willow',from:'Bakhtiari',tone:['blue','pistachio','red','brown'],
 dyes:[dy('#060C1C','#12305E','#2456A0','#122A5A','#F2D9A0','#D8573E','#F0B2A4','#A7C27A','#2F7E72','#FAF0D6'),
  dy('#16200E','#33502A','#C3CE94','#4E6E3E','#B8322C','#F4E7C2','#2A5E80','#3E7044','#6C8C44','#FFFBEA'),
  dy('#1C060A','#6E121C','#B4262A','#6C101C','#F4D594','#1E3F6C','#EFA088','#8FA85A','#3E6E4E','#FBEED2'),
  dy('#140B07','#4A2816','#6E3F24','#341A10','#EFCB8E','#C8472E','#6AA9A8','#B0A456','#6E7A3A','#F8EAD0')],
 draw:function*(g,w,h,p,o){// in the whole carpet the rows fill the height: every tree stands on its ground and keeps its crown
  const v=o.v,cx=o.cx,F=room(o,w,h),nr=[5,4,4,6][v],[A,B]=F?[[74,2*F[1]/5],[F[0]/5,2*F[1]/4],[104,2*F[1]/4-1],[58,2*F[1]/6]][v]:[[74,122],[88,132],[104,148],[58,92]][v],cy=o.cy+(F&&nr%2==0?B/2:0),bark=['#D9A066','#7A4A2A','#D79A5C','#C89058'][v],green=['#3E9C86','#2F6B4A','#2C6A54','#8C9A44'][v],pale=['#BFD98A','#5E8C3C','#C3CF7C','#C9BE6A'][v];flat(g,w,h,p,3,1);yield;
  const kinds=[c=>{cypress(c,B*.93,p,green)},c=>willow(c,B*.86,p,pale,7),c=>blossom(c,B*.86,p,bark,0,[0,1,2]),c=>cypress(c,B*.93,p,['#7DB8A8','#7A9A4A','#5E8C62','#5E7A3E'][v])];
  const foot=c=>{if(v!=2)for(let i=3;i>-4;i--){if(abs(i)>2)continue;c.beginPath();c.arc(i*7,2.5,5.6,PI,TAU);ink(c,[p.b,p.c,p.s][(i+3)%3],p.k,.8);dot(c,i*7,-.3,1.1,p.i)}};
  const P=(v==1?[1,0,2,0]:v==3?[0,2,3,1]:v==2?[0,1,3,2]:[0,1,3,2]);const cells=[];
  for(let n=0;n<4;n++){cells.push(cell(A+50,B+16,c=>{c.translate(0,B/2-3);const n0=P[n];
    if(v==1){const a=A/2-4,q=arch(a,-B*.62,-B+5,0),O=[...q,...q.slice(0,-1).map(([x,y])=>[-x,y]).reverse(),[-a,2],[a,2]],s=suit(p,[p.g,p.d,'#EBDDB4','#8E2A28'][n]);trace(c,O);c.fillStyle=s.g;c.fill();c.save();c.clip();under(c,-A,-B,2*A,2*B,s,n,1);c.translate(0,-3);c.scale(.86,.86);
      both(c,()=>{c.save();c.translate(A*.36,0);shrub(c,B*.34,s,n%5);c.restore()});[c=>cypress(c,B*.93,s,n==1?'#7DAE6A':green),c=>willow(c,B*.86,s,n==0?'#4F8A3E':'#A9C870',7),c=>blossom(c,B*.86,s,n==2?bark:'#D79A5C',0,[0,1,2])][n0](c);c.restore();bands(c,O,[[7,p.k],[5.6,p.b],[3.6,p.k],[2.4,p.a],[.8,p.k]])}
    else kinds[n0](c),foot(c)}));yield}
  const small=v==1?cell(34,40,c=>{palmette(c,0,3,11,-PI/2,p,0);both(c,()=>rosette(c,11,-9,3.4,6,p,0,1))}):0;
  if(v!=1){const S=(c,n,s)=>{},T1=A*4,TB=B*2,bg=cell(T1,TB,c=>{const fn=scatter(T1,TB,k=>{for(let j=0;j<2;j++)for(let i=0;i<4;i++){const x=(i+j*.5)*A-T1/2,y=j*B-TB/2,n=P[(i+j*2)%4];k.save();k.translate(x,y+B/2-3);k.fillStyle='#000';if(n==0||n==3){k.beginPath();k.ellipse(0,-B*.46,B*.135,B*.5,0,0,TAU);k.fill()}else if(n==1){k.beginPath();k.moveTo(0,-B*.95);k.quadraticCurveTo(B*.3,-B*.9,B*.5,-B*.02);k.lineTo(-B*.5,-B*.02);k.quadraticCurveTo(-B*.3,-B*.9,0,-B*.95);k.fill()}else{k.beginPath();k.ellipse(0,-B*.56,B*.36,B*.36,0,0,TAU);k.fill();k.fillRect(-3,-B*.4,6,B*.4)}k.fillRect(-20,-6,40,10);k.restore()}},FINE,filler(p),8);fn(c)});yield;
   for(const[,,x,y]of grid(cx-A/2,cy,w,h,T1,TB))bg.lay(g,x,y);yield}
  for(let j=-ceil(cy/B)-1;cy+j*B<h+B;j++){if(v==2){ // a stream between the rows
     const y=cy+(j+.5)*B-3;water(g,0,y-1,w,8,'#3F93A8');g.fillStyle=p.k;g.fillRect(0,y-1.8,w,1);g.fillRect(0,y+6.6,w,1)}
   for(let i=-ceil(cx/A)-2;cx+i*A<w+2*A;i++){const x=cx+(i+(j&1?.5:0))*A,y=cy+j*B;if(F&&v!=1&&abs(x-cx)>F[0]-(v==3?22:26)){if(abs(x-cx)<F[0]+A*.45)at(g,cx+Math.sign(x-cx)*(F[0]-B*.17),y+B/2-4,()=>shrub(g,B*.42,p,j&1?1:2));continue}cells[((i+(j&1)*2)%4+4)%4].lay(g,x,y);if(small)small.lay(g,x+A/2,y-B*.46)}yield}
 }};
/* a closed ogive: neighbours in half drop share their edges */
const ogive=(A,B,s=1,z=1.25)=>{const o=[],n=40,f=u=>{const c=cos(u*PI/2);return A/2*abs(c)**z};for(let i=-n;i<n;i++)o.push([f(i/n)*s,i/n*B/2*s]);for(let i=n;i>-n;i--)o.push([-f(i/n)*s,i/n*B/2*s]);return o};
/* ================================================================ 5  the hunting ground */
designs['shekargah']={fa:'شکارگاه',en:'Hunting ground',from:'Kashan',tone:['purple','gold','turquoise','black'],
 dyes:[dy('#14060F','#4C1030','#6A1640','#34102E','#EBCB92','#D8663A','#7FB3B8','#8FAA6A','#3F7A66','#F7EBD2'),
  dy('#231206','#6B420E','#CF9A2E','#7E2318','#FBE9C2','#9E2A1E','#1F5F78','#44682E','#7C7A22','#FFF5DC'),
  dy('#04161A','#0C4A52','#7CC4C0','#12586A','#B93228','#FBEBC8','#24487E','#1F6E5A','#3F8A6A','#FFF8E6'),
  dy('#070506','#1B1416','#211A1E','#7C1A22','#E9BE78','#CF4630','#6FA6A6','#A39552','#5C6E4A','#F5E6C8')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,H=ceil(h);const col=[[p.a,p.b,p.c,'#D9A24A'],[p.b,p.c,p.i,'#6E3A1A'],[p.a,p.b,p.c,'#D9902F'],[p.a,p.b,p.c,p.i]][v];
  const KD=['gazelle','lion','stag','leopard','hare','deer'];
  const pose=(g,x,y,L,d,k,q=p)=>{const f=k=='lion'?(v==2?'#D9902F':v==1?'#B4521E':'#D07A34'):k=='leopard'?col[0]:k=='stag'?col[2]:k=='hare'?p.i:k=='gazelle'?col[3]:col[1];beast(g,x,y,L,d,q,k,f,k=='lion'?p.b==f?p.a:v==1?'#6E2414':'#8E2A1C':okl(f)[0]>.6?p.d:p.i)};
  const F=room(o,w,h);
  if(v==0||v==3){ // beasts loose among the flowers; cypresses mark the fold of the pattern
   const P=[232,0,0,236][v],med=v==3?contour(196,170,5,.3,1.5):null,X=v?ceil(max(cx,w-cx)):P;flat(g,w,h,p,3,1);
   const S=[];const Y0=v?0:F?9-F[1]:-cy,dy=F&&!v?(2*F[1]-68)/8:62;let k=0;for(let y=Y0+34,r=0;y<Y0+H+20;y+=dy,r++)for(let x=r%2?44:78,c=0;x<X-20;x+=92,c++)S.push([x+(r*13)%17-6,y+(c%2?9:-7),KD[(k++*5+r)%6]]);
   const L=k=>k=='hare'?30:k=='lion'?60:54;
   const Z=v?S.filter(([x,y])=>{const c=ctx(cnv(4,4));trace(c,med,1.2);return!c.isPointInPath(x,y)&&!c.isPointInPath(x-24,y)&&(!F||y+36<F[1]&&x+L(S.find(s=>s[0]==x&&s[1]==y)[2])*.62<F[0])}):S.filter(([x,y])=>x<P-46&&(!F||y+16<F[1]));
   const paint=(k,dy)=>{for(const[x,y,n]of Z)for(const s of v?[1]:[1]){k.beginPath();k.ellipse(x+1,y+dy-(n=='hare'?-1:1),L(n)*.52,L(n)*.33,0,0,TAU);k.fill()}};
   if(!v){const f=field(P,H,k=>{k.fillStyle='#000';k.fillRect(0,0,P+1,H+1);k.globalCompositeOperation='destination-out';paint(k,cy);k.fillRect(P-14,0,20,H)},p,{seed:14,scale:.78,big:1.6});yield;
    const t=ctx2(P,H);let i=0;for(const z of f){z(t.g);if(++i%90==0)yield}for(const[x,y,n]of Z){pose(t.g,x,y+cy,L(n),(x+y|0)%2?1:-1,n)}yield;
    for(let i=-ceil(cx/P)-1;cx+i*P<w+P;i++){g.save();g.translate(cx+(i&1?i+1:i)*P,0);g.scale(i&1?-1:1,1);g.drawImage(t.c,0,0,t.c.width/K,t.c.height/K);g.restore()}yield;
    for(let i=-ceil(cx/P)|1;cx+i*P<w+P;i+=2){if(F){const d=(2*F[1]-8)/6;for(let j=1;j<7;j++)at(g,cx+i*P,cy-F[1]+3+j*d,()=>cypress(g,d*.97,p,'#4C9A7C'));continue}for(let j=-1;j<h/104+1;j++){at(g,cx+i*P,cy+44+(j-1)*104,()=>cypress(g,100,p,'#4C9A7C'))}}yield}
   else{const Y=H,f=field(X,Y,k=>{k.fillStyle='#000';k.fillRect(0,0,X+1,Y+1);k.globalCompositeOperation='destination-out';trace(k,med);k.fill();bands(k,med,[[32,'#000']]);paint(k,0)},p,{seed:21,scale:.8,big:1.5});yield;yield*four(g,cx,cy,w,h,f);
    // below the middle the beasts are turned upright again
    for(const[x,y,n]of Z)for(const s of[1,-1])for(const t of[1,-1]){const a=cx+s*x,b=cy+t*y;if(a>-40&&a<w+40&&b>-30&&b<h+30)pose(g,a,b,L(n),s*((x+y|0)%2?1:-1),n)}yield;
    const q=suit(p,p.d),f2=field(200,176,k=>{trace(k,med);k.fill();k.globalCompositeOperation='destination-out';bands(k,med,[[32,'#000']])},q,{seed:5,scale:.9});g.save();g.translate(cx,cy);trace(g,med);g.fillStyle=q.g;g.fill();g.save();g.clip();under(g,-200,-180,400,360,q,4,1);g.restore();g.restore();yield*four(g,cx,cy,w,h,f2);g.save();g.translate(cx,cy);yield*hem(g,med,{...p,d:'#17404A',b:p.b},1,0);g.restore()}
   return}
  if(v==1){ // each beast in its own ogive
   const A=F?F[0]/3.5:128,B=F?F[1]/2:136,O=ogive(A,B,.985,1.05),bare=[],G=[p.g,p.d,'#F3DFAE','#235468'];g.fillStyle=p.d;g.fillRect(0,0,w,h);const cells=[];for(let n=0;n<8;n++){const q=suit(p,G[(n*3+(n>>2))%4]);cells.push(cell(A+8,B+8,c=>{trace(c,O);c.fillStyle=q.g;c.fill();c.save();c.clip();under(c,-A/2,-B/2,A,B,q,n,1);c.restore();
      const k=KD[n%6],fn=scatter(A,B,k=>{k.beginPath();k.rect(-A/2,-B/2,A,B);O.forEach(([x,y],i)=>i?k.lineTo(x*.9,y*.92):k.moveTo(x*.9,y*.92));k.closePath();k.fill('evenodd');k.beginPath();k.ellipse(0,2,35,21,0,0,TAU);k.fill();k.fillRect(-15,14,30,46);k.fillRect(-13,-60,26,40)},FINE,filler(q),n+3,1);fn(c);
      at(c,0,56,()=>shrub(c,36,q,n%5));both(c,()=>{line(c,qc([0,54],[26,44],[34,20],10),1,q.s,q.k);leaf(c,24,40,11,-.4,.6,q,q.s);leaf(c,31,30,10,-2.2,-.6,q,q.t2);rosette(c,34,19,4.6,8,q,0,1)});palmette(c,0,-34,12,-PI/2,q,n%3);rosette(c,0,-53,4,6,q,0,1);
      const f=k=='lion'?'#C8641E':[ '#F6E6BE','#A83A22','#F6E6BE','#D9A040'][(n*3+(n>>2))%4]==q.g?p.b:okl(q.g)[0]>.6?[p.b,p.c][n%2]:['#F6E6BE','#E0A548'][n%2];beast(c,0,3,k=='hare'?42:62,n%2?1:-1,q,k,f,okl(f)[0]>.6?'#8E2A1C':'#F6E6BE');
      bands(c,O,[[7,p.k],[5.8,p.i],[4.2,p.k],[3.2,p.c],[.9,p.k]]);beads(c,O,4,.6,p.i,0)}));
    // half an ogive at the edge holds flowers only, each quarter for itself
    if(F)bare.push(cell(A+8,B+8,c=>{trace(c,O);c.fillStyle=q.g;c.fill();c.save();c.clip();under(c,-A/2,-B/2,A,B,q,n,1);c.restore();scatter(A,B,k=>{k.beginPath();k.rect(-A/2,-B/2,A,B);O.forEach(([x,y],i)=>i?k.lineTo(x*.9,y*.92):k.moveTo(x*.9,y*.92));k.closePath();k.fill('evenodd');k.fillRect(-3,-B/2,6,B);k.fillRect(-A/2,-3,A,6);for(const e of[-1,1])for(const f of[-1,1]){k.beginPath();k.arc(e*22,f*21,14,0,TAU);k.fill()}},FINE,filler(q),n+3,1)(c);for(const e of[-1,1])for(const f of[-1,1]){leaf(c,e*22,f*21,15,e>0?.9*f:PI-.9*f,.5,q,q.s);leaf(c,e*22,f*21,15,e>0?-.9*f:PI+.9*f,.5,q,q.t2);palmette(c,e*22,f*21,10,f<0?-PI/2:PI/2,q,n%3)}bands(c,O,[[7,p.k],[5.8,p.i],[4.2,p.k],[3.2,p.c],[.9,p.k]]);beads(c,O,4,.6,p.i,0)}));yield}
   for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))if(!((i+j)%2))(F&&(abs(i)>6||abs(j)>3)?bare:cells)[(((i+3*j)/2)%8+8)%8].lay(g,x,y);yield;const kn=cell(24,24,c=>{rosette(c,0,0,9,8,p,0,0)});for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))if((i+j)%2&&(j%2||1))kn.lay(g,x,y,.8);yield;return}
  // a great vine whose every coil holds a beast
  const R=F?F[0]/11:47,A=R*4,B=F?F[1]/3:R*2+12,W=A*2;flat(g,w,h,p,3,1);yield;const vn=(k,col,lw)=>{for(let e=-1;e<=W/(2*R);e++){const x=-W/2+R+e*2*R,s=e&1?1:-1;k.beginPath();for(let i=0;i<=96;i++){const u=i/96,a=PI+u*TAU*1.38,r=R*(1-max(0,u-.36)*.36);k.lineTo(x+cos(a)*r,-s*sin(a)*r)}k.strokeStyle=col;k.lineWidth=lw;k.lineCap='round';k.stroke()}};
  const tiles=[];for(let n=0;n<2;n++){tiles.push(cell(W,B+16,c=>{const fn=scatter(W,B,k=>{k.fillStyle='#000';k.fillRect(-W/2-1,-B/2-1,W+2,1.6);k.fillRect(-W/2-1,B/2-.8,W+2,1.6);k.strokeStyle='#000';vn(k,'#000',4.5);k.fillStyle='#000';for(let e=0;e<8;e++){k.beginPath();k.ellipse(-W/2+R+e*2*R,1,31,19,0,0,TAU);k.fill();dot(k,-W/2+e*2*R,0,10,'#000')}},[[5.4,160,1.3],[4,500,1],[2.8,1100,.8],[1.8,2200,.5],[.9,900,.4]],filler(p,4.6),n+4);vn(c,p.k,3.6);vn(c,'#8E5A2E',2.5);vn(c,'#D3A060',.8);fn(c);
     for(let e=0;e<8;e++){const x=-W/2+R+e*2*R,k=KD[(e*(n?5:1)+n*2)%6];for(let i=0;i<7;i++){const a=i*TAU/7+.3;leaf(c,x+cos(a)*(R-3),sin(a)*(R-3),10,a+PI-.6,.7,p,i%2?p.s:p.t2)}pose(c,x,2,(k=='hare'?40:58)*R/47,(e+n)%2?1:-1,k)}for(let e=0;e<=8;e++)(e%2?palmette(c,-W/2+e*2*R,0,10,-PI/2,p,n):rosette(c,-W/2+e*2*R,0,9,10,p,0,0))}));yield}
  for(const[i,j,x,y]of grid(cx-R,cy-B/2,w,h,W,B))tiles[abs(j)%2].lay(g,x+(j%2?2*R:0),y);yield}};

/* ================================================================ 6  Zell-e Soltan: vases of roses */
const bouquet=(g,s,p,f,f2,v,birds=1)=>{g.save();g.scale(s,s);const R=[p.a,p.b,p.c];
 both(g,()=>{for(const[x,y]of[[27,-66],[17,-101],[43,-88],[50,-46],[34,-28],[24,-120]]){line(g,qc([1.5,-32],[x*(y>-50?.9:.25),y>-50?y-22:y*.72],[x,y],10),1,p.s,p.k)}
  for(const[x,y,l,a]of[[13,-52,15,-.9],[12,-78,14,-.4],[34,-76,13,-.9],[31,-101,12,-1.2],[41,-60,13,.2],[8,-112,12,-1.2],[48,-68,11,-.7],[24,-42,13,.3],[36,-44,11,1.2]])spray(g,x,y,l,a,p,l%2?p.s:p.t2)});
 line(g,[[0,-30],[0,-126]],1.1,p.s,p.k);spray(g,0,-104,14,-PI/2,p);
 if(v%2==0){both(g,s=>{rose(g,17,-103,8.5,R[1],p);rose(g,44,-89,7.4,R[2],p);rose(g,27,-66,11.5,R[2],p);bud(g,24,-120,5.4,-PI/2+.3,R[1],p);bud(g,50,-46,5.2,.6,R[1],p);rosette(g,35,-27,5,8,p,0,1)});rose(g,0,-82,15,R[0],p);rose(g,0,-54,10,R[1],p);bud(g,0,-126,7,-PI/2,R[0],p)}
 else{both(g,s=>{palmette(g,17,-103,9.5,-PI/2+.3,p,1);rose(g,44,-89,8.4,R[1],p);rosette(g,27,-66,10.5,10,p,0,2);bud(g,24,-120,5.4,-PI/2+.3,R[0],p);rosette(g,50,-46,6,8,p,0,0);bud(g,35,-27,4.4,.9,R[1],p)});palmette(g,0,-86,16,-PI/2,p,0);rose(g,0,-56,10.5,R[1],p);rosette(g,0,-124,7,8,p,0,1)}
 if(birds)both(g,()=>{line(g,qc([33,-17],[48,-14],[60,-20],8),1.4,BARK,p.k);line(g,qc([10,-3],[24,-3],[34,-17],8),1.4,BARK,p.k);leaf(g,58,-20,9,.4,.6,p,p.s);bird(g,46,-22,27,-1,p,0,birds,f2,p.a)});
 vase(g,34,p,f,f2);g.save();g.translate(0,2);g.scale(1,.5);for(const e of[-1,0,1]){g.beginPath();g.arc(e*8,2,6,PI,TAU);ink(g,e?p.s:p.t2,p.k,.8)}g.restore();g.restore()};
designs['zell-e-soltan']={fa:'گلدانی ظل‌السلطان',en:'Zell-e Soltan vases',from:'Abadeh',tone:['ivory','red','turquoise','navy'],
 dyes:[dy('#20120E','#5E1A20','#F2E5C8','#A83240','#D9566A','#B3222F','#E7A53C','#4E7C48','#7E9A50','#FFFAEC'),
  dy('#1C060A','#6C101C','#A81E2C','#1D2F58','#F6D9B8','#F09A8C','#F0C258','#8FB070','#3F7A5C','#FCF1DA'),
  dy('#04181E','#0A4A5A','#2BA3AE','#0F5668','#FBE3D0','#D8405A','#F4C24E','#C9E08E','#0D6660','#FFF6E2'),
  dy('#060A18','#111D46','#17296A','#0C1740','#F4C9BE','#D9485E','#EDBE62','#86B486','#3C8078','#F8EDD8')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,[A,B0,s]=[[132,172,1],[150,214,1],[124,150,.92],[196,250,1.5]][v],fv=[['#24508C','#D9A23A'],['#1D4F78','#F0C258'],['#B32A44','#F6E3B0'],['#B3324A','#F4DDA4']][v],bd=['#3A78A8','#6FB2C4','#F4B63E','#7FB6CC'][v];flat(g,w,h,p,3,okl(p.g)[0]>.7?.7:1);yield;
  // in the whole carpet the rows are spaced so that the first bouquet and the last vase are whole
  const F=room(o,w,h),fit=(up,dn,n)=>[(2*F[1]-up-dn)/n,cy-F[1]+up];
  if(v==1){ // vases stand one above the other in broad stripes, garlands of roses climb between them
   const[B,cy]=F?fit(61,69,3):[152,o.cy],A=154,bw=30,cs=[];for(let n=0;n<2;n++){const q=suit(p,n?p.d:p.g);cs.push(cell(A,B,c=>{c.fillStyle=q.g;c.fillRect(-A/2,-B/2,A,B);under(c,-A/2,-B/2,A,B,q,n,1);scatter(A,B,k=>{k.fillRect(-A/2,-B/2,bw/2+2,B);k.fillRect(A/2-bw/2-2,-B/2,bw/2+2,B);k.save();k.translate(0,64);k.scale(.92,.92);k.beginPath();k.ellipse(0,-78,53,54,0,0,TAU);k.fill();k.beginPath();k.ellipse(0,-24,62,22,0,0,TAU);k.fill();k.fillRect(-18,-30,36,36);k.fillRect(-28,-138,56,30);k.restore()},[[6,200,.8],[4.4,700,.6],[3,2000,.5],[1.8,3000,.4],[.9,2000,.3]],filler(q),4,1)(c);at(c,0,64,()=>bouquet(c,.92,q,n?'#D9A23A':'#24608C',n?'#8E2438':p.c,n,bd))}));yield}
   const gl=cell(bw+4,B,c=>{const q=suit(p,'#F3E3C2');c.fillStyle=q.g;c.fillRect(-bw/2,-B/2,bw,B);under(c,-bw/2,-B/2,bw,B,q,2,.6);const f=y=>sin(y/B*TAU*2)*5.5;for(const e of[1,-1]){const l=[];for(let y=-B/2-3;y<=B/2+3;y+=2)l.push([e*f(y),y]);line(c,l,.9,q.s,p.k)}
     for(let j=-3;j<=2;j++){const y=(j+.5)*B/4;if(abs(y)>B)continue}for(let j=-2;j<=2;j++){const y=j*B/4,s=j&1?1:-1;spray(c,0,y+4,11,PI/2,q);spray(c,0,y-4,11,-PI/2,q);rose(c,0,y,8,j&1?'#C2303C':'#E58A3A',q)}for(let j=-2;j<2;j++){const y=(j+.5)*B/4;for(const e of[1,-1]){rosette(c,e*5.5,y,3.6,6,q,0,e>0?1:2);leaf(c,e*7,y+4,7,PI/2-e*.5,.5,q,q.s);leaf(c,e*7,y-4,7,-PI/2+e*.5,.5,q,q.t2)}}
     for(const e of[1,-1]){c.fillStyle=p.k;c.fillRect(e*bw/2-2.6,-B/2,5.2,B);c.fillStyle=p.c;c.fillRect(e*bw/2-1.9,-B/2,3.8,B);for(let y=-B/2+2,i=0;y<B/2;y+=4,i++)dot(c,e*bw/2,y,1.25,i&1?p.k:p.d)}});
   for(const[i,j,x,y]of grid(cx,cy,w,h,A,B))cs[abs(i)%2].lay(g,x,y);yield;for(const[i,j,x,y]of grid(cx+A/2,cy,w,h,A,B))gl.lay(g,x,y);yield;return}
  const birdy=v!=1?1:0,[hB,cyS]=F?[fit(67,73,5),0,fit(67,62,6),fit(103,94,3)][v]:[B0/2,cy],B=hB*2,put=(c,n)=>{const S=v==3?1.42:v==1?.98:s;c.save();if(v==2&&n)c.scale(1,1);at(c,0,(v==1?68:62*S+(v==0?6:0)),()=>bouquet(c,S,p,n?fv[1]:fv[0],n?fv[0]:fv[1],n,0));c.restore()};
  const mask=(k)=>{const S=v==3?1.42:s;for(const[x,y]of[[0,0],[A/2,B/2]]){k.save();k.translate(x,y+62*S+6);k.scale(S,S);k.beginPath();k.ellipse(0,-78,54,54,0,0,TAU);k.fill();k.beginPath();k.ellipse(0,-26,62,22,0,0,TAU);k.fill();k.fillRect(-18,-30,36,34);k.fillRect(-28,-138,56,30);k.restore()}};
  const O=ogive(A,B,1,.8);
  const bg=cell(A,B,c=>{if(v==1){const q=suit(p,p.d);c.save();for(const[x,y]of[[A/2,B/2],[-A/2,B/2],[A/2,-B/2],[-A/2,-B/2]]){c.save();c.translate(x,y);trace(c,O);c.fillStyle=q.g;c.fill();c.clip();under(c,-A/2,-B/2,A,B,q,3,1);c.restore()}c.restore();for(const[x,y]of[[0,0],[A/2,B/2],[-A/2,B/2],[A/2,-B/2],[-A/2,-B/2]]){c.save();c.translate(x,y);bands(c,O,[[9,p.k],[7.6,p.c],[5.6,p.k],[4.4,'#2E6A5A'],[.8,p.k]]);along(O,9.5,(X,Y,a,i)=>{leaf(c,X,Y,8,a-.5,.6,p,p.s);if(i%2==0)rosette(c,X,Y,3.1,6,p,0,0)});c.restore()}
     scatter(A,B,k=>{for(const[x,y]of[[0,0],[A/2,B/2]]){k.save();k.translate(x,y);bands(k,O,[[15,'#000']]);k.translate(0,68);k.beginPath();k.ellipse(0,-78,53,54,0,0,TAU);k.fill();k.beginPath();k.ellipse(0,-22,60,20,0,0,TAU);k.fill();k.fillRect(-12,-140,24,40);k.fillRect(-18,-30,36,34);k.restore()}},FINE,filler(p),4,1)(c)}
    else scatter(A,B,mask,FINE,filler(p),6,1)(c)});yield;
  for(const[,,x,y]of grid(cx,cyS,w,h,A,B))bg.lay(g,x,y);yield;
  const cs=[0,1].map(n=>{const z=cell(A+30,B+40,c=>put(c,n));return z});yield;
  // the birds come last, so that no neighbour's rose lies over them
  const S=v==3?1.42:s,perch=cell(150*S,60*S,c=>{c.scale(S,S);both(c,()=>{line(c,qc([33,5],[48,8],[60,2],8),1.4,BARK,p.k);leaf(c,58,2,9,.4,.6,p,p.s);bird(c,46,0,27,-1,p,0,bd,fv[1][0]==bd?fv[0][0]:v==3?p.i:fv[0][1],p.a)})}),tuft=(x,y,e)=>{for(const a of[-1,1]){spray(g,x+a*9*S,y,13*S,e>0?-PI/2+a*.9:PI/2-a*.9,p);rosette(g,x+a*17*S,y+e*3*S,4.6*S,8,p,0,a>0?1:1)}rose(g,x,y,10*S,p.b,p)};
  const at2=[];for(const[i,j,x,y]of grid(cx,cyS,w,h,A/2,B/2))if(!((i+j)%2)){const d=y-cy;if(F&&(j<0||j>[5,0,6,3][v])){if(abs(d)<F[1]+B*.42)tuft(x,cy+(d>0?1:-1)*(F[1]-13*S),d>0?1:-1);continue}cs[abs(j)%2].lay(g,x,y);if(v!=2||!(j%2))at2.push([x,y])}yield;
  for(const[x,y]of at2)perch.lay(g,x,y+40*S+(v==0?6:0));yield}};

/* ================================================================ 7  great botehs */
const BOT=smooth([[0,50],[24,44],[38,24],[37,0],[26,-20],[15,-34],[16,-46],[28,-52],[33,-46],[36,-52],[27,-62],[9,-61],[-6,-49],[-14,-30],[-24,-12],[-36,6],[-38,26],[-24,44]].map(([x,y])=>[x*.86,y]),5),bo=(s,x=0,y=14)=>BOT.map(([a,b])=>[x+(a-x)*s,y+(b-y)*s]);
/* one boteh, 112 high in its own units; n says how it is filled */
const boteh=(g,H,p,G,n,edge=0)=>{const s=H/112,z=1/s;g.save();g.scale(s,s);const q=suit(p,G);
 if(edge==1)along(BOT,8.5,(x,y,a,i)=>{g.save();g.translate(x,y);g.rotate(a+PI/2);petal(g,12,3.4);ink(g,[p.b,p.c,p.s][i%3],p.k,z);g.restore()});if(edge==2)along(BOT,15,(x,y,a,i)=>{if(x>10&&y<-40)return;g.save();g.translate(x,y);g.rotate(a+PI/2);leaf(g,2,0,11,.6,.5,p,p.s);leaf(g,2,0,11,-.6,-.5,p,p.t2);g.restore();rosette(g,x+cos(a+PI/2)*12.5,y+sin(a+PI/2)*12.5,3.6,6,p,0,i%2?1:2)});
 bands(g,BOT,[[8*z**.5,p.k],[6.4*z**.5,p.a],[4*z**.5,p.k],[2.8*z**.5,p.b]]);trace(g,BOT);g.fillStyle=G;g.fill();g.save();g.clip();under(g,-50,-70,100,130,q,n,1);
 const inner=(k,c,w=2.4)=>{trace(g,bo(k));g.strokeStyle=p.k;g.lineWidth=w+1.4;g.stroke();g.strokeStyle=c;g.lineWidth=w;g.stroke()};
 if(n==0){for(const[k,c]of[[.9,q.a],[.76,q.b],[.62,q.c],[.48,q.a],[.34,q.b]]){trace(g,bo(k));ink(g,k==.9?T(G,-.06):c,p.k,z);const O=bo(k-.05);beads(g,O,5.4,1.2,k==.9?q.a:q.i,0)}rosette(g,0,16,9,8,q,0,0)}
 if(n==1){inner(.88,q.a,1.6);line(g,qc([0,44],[-8,6],[6,-36],16),1.6,q.s,p.k);for(const[x,y,r,t]of[[-19,22,7,1],[17,24,7.5,2],[-15,-2,6,3],[17,1,6.5,0],[-2,-22,5.5,1],[11,-38,3.6,2],[-10,38,4.6,0],[12,41,4,3]]){line(g,[[0,y+9],[x,y]],1,q.s,p.k);rosette(g,x,y,r,8,q,0,t)}palmette(g,0,14,12,-PI/2,q,0);for(const[x,y,a]of[[-4,34,-2.2],[5,33,-.9],[-6,4,-2.2],[4,-6,-.8],[-2,-32,-1.9]])leaf(g,x,y,12,a,.6,q,q.s)}
 if(n==2)for(let j=-7;j<6;j++)for(let i=-5;i<6;i++){const x=i*11+(j&1?5.5:0),y=j*9.6+5;(i+j)&1?rosette(g,x,y,4.4,6,q,0,abs(i*3+j)%5):(dot(g,x,y,2.6,p.k),dot(g,x,y,1.9,q.a),leaf(g,x,y,5.6,-.6,.4,q,q.s),leaf(g,x,y,5.6,PI-.6,.4,q,q.s))}
 if(n==3){inner(.84,q.b,2);g.save();g.translate(1,12);boteh(g,62,p,q.b,1);g.restore();for(const[x,y,r]of[[-26,30,3.6],[27,26,3.6],[-22,4,3],[24,-2,3],[-5,-34,3.4],[14,-46,2.6]])rosette(g,x,y,r,6,q,0,2)}
 if(n==4)for(let i=-14;i<16;i++){const y=i*7.2;g.beginPath();g.moveTo(-50,y);g.quadraticCurveTo(0,y-20,50,y);g.strokeStyle=p.k;g.lineWidth=6.2;g.stroke();g.strokeStyle=[q.a,q.b,G,q.c][(i+16)%4];g.lineWidth=5;g.stroke();if((i+16)%4==2)for(let x=-38;x<42;x+=8){const u=(x+50)/100;rosette(g,x,y-40*u*(1-u),2.4,5,q,0,0)}}
 if(n==5)for(let j=-8;j<8;j++)for(let i=-5;i<6;i++){const x=i*10+(j&1?5:0),y=52-j*7;for(const[r,c]of[[6,p.k],[5.2,[q.a,q.b,q.c][(j+9)%3]],[3.2,p.k],[2.5,G]]){g.beginPath();g.arc(x,y-14,r,PI,TAU);g.lineTo(x,y-14+r*1.1);g.closePath();g.fillStyle=c;g.fill()}}
 if(n==6){inner(.88,q.c,1.8);rosette(g,0,18,24,14,q,0,0);for(const[x,y,r,t]of[[-3,-19,8,1],[8,-39,5,2],[-28,36,3.4,2],[28,37,3.4,2],[25,-10,3.2,2],[-21,-8,3.6,2]])rosette(g,x,y,r,8,q,0,t)}
 if(n==7){at(g,0,46,()=>cypress(g,82,q,q.s));for(const[x,y,r]of[[-23,28,5.6],[23,28,5.6],[-19,8,4.6],[21,8,4.6],[-12,-14,3.4],[14,-14,3.4],[16,-38,3.4]]){leaf(g,x,y,10,x<0?-.4:PI+.4,.5,q,q.t2);rosette(g,x,y,r,8,q,0,1)}}
 g.restore();trace(g,BOT);g.strokeStyle=p.k;g.lineWidth=z;g.stroke();g.restore()};
designs['boteh-jeghe']={fa:'بته‌جقه',en:'Great botehs',from:'Kerman',tone:['gold','navy','ivory','rose'],
 dyes:[dy('#241208','#6E3A0C','#E0A02C','#9E2A1C','#FBEBC4','#B02A20','#1E6A78','#4E6E2C','#8A7A20','#FFF6DE'),
  dy('#060A18','#12204C','#182C66','#701A2C','#F0D09A','#D0503E','#76B0BC','#8FA86E','#3F7C74','#F7EBD0'),
  dy('#1E1210','#6A2430','#F3E8D0','#B23A3C','#D99A34','#A8263A','#2E6C8C','#5C7C48','#8CA05A','#FFFBEE'),
  dy('#260814','#7C1C3C','#D9718A','#8E1C44','#FCE8D4','#8A1436','#2F6E80','#3E6E4C','#7E8C46','#FFF6E8')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,[A,B,H]=[[88,114,104],[56,76,62],[118,146,132],[74,96,88]][v],lean=[0,0,.16,-.12][v];flat(g,w,h,p,3,okl(p.g)[0]>.7?.7:1);yield;
  const G=[[p.b,p.c,p.i,'#5E3A78',p.b,'#3F6A34',p.c,'#8A4A12'],[p.b,'#E6C184','#2F6E78','#8E2438','#7FA0B8','#C98A3A','#5A2A5E','#F0E0C0'],['#A8263A','#2E6C8C','#E3B04A','#5C7C48','#1F3E66','#D9806A','#7A2C5A','#F3D79A'],['#8A1436','#F8E6CC','#2F6E80','#F0B24A','#5A2A64','#4E7C4C','#C23A4E','#22466E']][v];
  const cells=[];for(let n=0;n<8;n++){cells.push(cell(H*.86+26,H*1.16+26,c=>{c.rotate(lean);c.translate(0,H*.06);if(v==2){c.save();c.translate(H*-.36,-H*.32);c.rotate(.2);boteh(c,H*.4,p,G[(n+3)%8],[6,2,6,2][n%4]);c.restore()}boteh(c,H,p,G[n],v==1?[1,6,2,7,1,6,2,4][n]:n,[2,0,1,1][v])}));yield}
  const W=A*2,Q=B*2,shape=k=>{k.rotate(lean);k.translate(0,H*.06);k.scale(H/112,H/112);trace(k,BOT);k.fill();bands(k,BOT,[[v==1?12:v==0?34:25,'#000']])};
  const pos=[[0,0,1],[A,0,1],[A/2,B,-1],[-A/2,B,-1]];
  const bg=cell(W,Q,c=>{scatter(W,Q,k=>{for(const[x,y,s]of pos){k.save();k.translate(x,y);k.scale(v==1?1:s,1);if(v==2){k.beginPath();k.save();k.rotate(lean);k.ellipse(-H*.36,-H*.28,H*.2,H*.27,.2,0,TAU);k.fill();k.restore()}shape(k);k.restore()}},[[8,300,1],[5.6,900,.7],[3.8,2200,.5],[2.5,4000,.35],[1.7,5000,.3],[.9,3000,.3]],filler(p),7)(c)});yield;
  for(const[,,x,y]of grid(cx,cy,w,h,W,Q))bg.lay(g,x,y);yield;
  for(let j=-ceil(cy/B)-1;cy+j*B<h+B;j++)for(let i=-ceil(cx/A)-2;cx+i*A<w+2*A;i++)cells[(((i*3+j*2+(j&1))%8)+8)%8].lay(g,cx+(i+(j&1?.5:0))*A,cy+j*B,v!=1&&j&1?-1:1,1);yield}};
/* ================================================================ 8  moharramat */
designs['moharramat']={fa:'محرمات راه‌راه',en:'Moharramat stripes',from:'Qom',tone:['many','green','blue','red'],
 dyes:[dy('#1A0C10','#6A1828','#F0DFBB','#A22A34','#E9C27E','#A82A36','#2B5C8A','#5C8A56','#8C9C4C','#FFF6E0'),
  dy('#07150F','#12432F','#1C6446','#7E2030','#F0D491','#C9463A','#8CBFB4','#A8BC68','#3E8A64','#F9EFD4'),
  dy('#070C1C','#15305C','#24508E','#0F2148','#F2DDB0','#C64A44','#7DB6CE','#93B27A','#3F8088','#FAF2DE'),
  dy('#1E070A','#741822','#B8323A','#5A1424','#F6D79C','#E08A34','#2D6484','#7A8E3E','#4A7050','#FFF3DC')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,L=[144,168,128,120][v];
  const GR=[['#F0DFBB','#A22A34','#22436E','#E0A63E','#2E6A52'],[p.g,'#F0E0B8',p.d,'#C98A2C'],[p.g,'#F0E3C4','#0F2148','#5FA3BC','#8E2A3C','#E3B45A'],[p.g,'#F3DDB0',p.d,'#E08A34','#2D6484','#F3DDB0']][v],sw=[36,56,24,20][v],gw=[7,8,5,4.5][v];
  const n=GR.length,Per=n*(sw+gw),t=ctx2(L,Per),c=t.g;
  for(let i=0;i<n;i++){const y=i*(sw+gw),q=suit(p,GR[i]),Y=y+sw/2;c.save();c.beginPath();c.rect(0,y,L,sw);c.clip();c.fillStyle=q.g;c.fillRect(0,y,L,sw);under(c,0,y,L,sw,q,i+2,.9);
    const kind=[[0,1,2,0,1],[0,1,0,1],[2,3,2,3,2,3],[3,2,3,2,3,2]][v][i];
    if(kind==0){const k=v==1?1:2;yield*main(c,L,y,sw,q,q.g,{step:L/2/k/sw,off:0,v:i%3})}
    if(kind==1){const k=v==1?3:4;for(let e=-1;e<=k;e++)for(const z of[0]){c.save();c.translate((e+.5)*L/k,Y);c.rotate(-PI/2);c.scale(e&1?-1:1,1);const H=sw*(v==1?.8:.84);boteh(c,H,q,okl(q.g)[0]>.6?[p.d,p.b,p.c][(e+3)%3]:[ '#F0DFBB','#D9963A','#3F7F92'][(e+3)%3],[1,2,6,1][(e+4)%4]);c.restore();for(const s of[1,-1]){const X=(e+1)*L/k;leaf(c,X,Y+s*sw*.18,sw*.26,s*PI/2,.5,q,q.s);rosette(c,X,Y+s*sw*.36,sw*.085+.6,6,q,0,1)}rosette(c,(e+1)*L/k,Y,sw*.13,8,q,0,e&1?2:0)}}
    if(kind==2){const k=L/(v==0?18:16),l=[],m=[];for(let x=-6;x<L+6;x+=1.5){const s=sin(x/L*PI*k)*sw*.2;l.push([x,Y+s]);m.push([x,Y-s])}line(c,l,.9,q.s,p.k);line(c,m,.9,q.t2,p.k);for(let e=-1;e<=k;e++){const x=(e+.5)*L/k;for(const s of[1,-1]){rosette(c,x,Y+s*sw*.27,sw*.105+.5,6,q,0,1);leaf(c,x+L/k*.18,Y+s*sw*.2,sw*.24,s*.6,s*.5,q,q.s);leaf(c,x-L/k*.18,Y+s*sw*.2,sw*.24,PI-s*.6,-s*.5,q,q.t2)}e&1?rosette(c,x+L/k/2,Y,sw*.17+.5,8,q,0,0):palmette(c,x+L/k/2,Y,sw*.21,0,q,i%3)}}
    if(kind==3){const k=v==2?5:5;for(let e=-1;e<=k;e++){const x=(e+.5)*L/k;for(const s of[1,-1]){leaf(c,x,Y,L/k*.46,s>0?.55:PI-.55,.6,q,q.s);leaf(c,x,Y,L/k*.46,s>0?-.55:PI+.55,-.6,q,q.t2);rosette(c,x+L/k/2,Y+s*sw*.3,sw*.095+.4,5,q,0,2)}rosette(c,x,Y,sw*.25,8,q,0,(e+5)%2?0:1);rosette(c,x+L/k/2,Y,sw*.11,6,q,0,1)}}
    c.restore();c.save();c.beginPath();c.rect(0,y+sw,L,gw);c.clip();guard(c,L,y+sw,gw,{...p,a:p.i},[3,0,2,2][v],[p.d,p.b,p.d,p.d][v]);c.restore();yield}
  g.save();g.fillStyle=p.g;g.fillRect(0,0,w,h);const D=h+w;
  const lay=(X0,X1,Y0,Y1,ox=0)=>{for(let y=floor(Y0/Per)*Per;y<Y1;y+=Per)for(let x=floor((X0-ox)/L)*L+ox;x<X1;x+=L)g.drawImage(t.c,x,y,t.c.width/K,t.c.height/K)};
  if(v<2){g.translate(cx-sw/2,cy);g.rotate(PI/2);g.scale(1,-1);lay(-cy,h-cy,-cx-Per,w-cx+sw)}
  else if(v==2){g.translate(cx,cy);g.rotate(-PI/4);const R=(hypot(max(cx,w-cx),h));for(let y=floor(-R/Per)*Per;y<R;y+=Per)for(let x=floor(-R/L)*L;x<R;x+=L){const a=(x+L/2+y+Per/2)*.7071+cx,b=(y+Per/2-x-L/2)*.7071+cy,r=hypot(L,Per)/2+2;if(a>-r&&a<w+r&&b>-r&&b<h+r)g.drawImage(t.c,x,y,t.c.width/K,t.c.height/K)}}
  else{const M=L;for(let i=-ceil(cx/M)-1;cx+i*M<w;i++){const s=i&1?-1:1;g.save();g.beginPath();g.rect(cx+i*M-.3,0,M+.6,h);g.clip();g.translate(cx+(i&1?i+1:i)*M,cy);g.transform(s,.62,0,1,0,0);for(let y=-ceil((cy+M)/Per)*Per;y<h-cy+M;y+=Per)g.drawImage(t.c,0,y,t.c.width/K,t.c.height/K);g.restore();yield}
   for(let i=-ceil(cx/M)-1;cx+i*M<w+M;i++){const x=cx+i*M;g.fillStyle=p.k;g.fillRect(x-3.4,0,6.8,h);g.fillStyle=p.a;g.fillRect(x-2.7,0,5.4,h);g.fillStyle=p.k;g.fillRect(x-1.7,0,3.4,h);for(let y=cy%5;y<h+3;y+=5)dot(g,x,y,1.2,p.i)}}
  g.restore();yield}};

/* ================================================================ 9  Joshaqan: straight-lined sprays in lozenges */
const stem=(g,P,lw,c,k)=>{g.lineJoin='miter';g.lineCap='butt';for(const[z,q]of[[lw+1,k],[lw,c]]){g.beginPath();P.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=q;g.lineWidth=z;g.stroke()}};
const spr4=(g,a,b,p,n)=>{const S=p.s,F=(x,y,r,z,m=6)=>{both(g,s=>{if(x||s>0)rosette(g,x,y,r,m,p,0,z)})};
 if(n==0){stem(g,[[0,b*.72],[0,-b*.62]],1.4,S,p.k);both(g,()=>{for(const[y,l]of[[.52,.24],[.3,.5],[.04,.56],[-.22,.38],[-.42,.18]]){stem(g,[[0,b*y],[a*l*.8,b*(y-l*.42)]],1,S,p.k);leaf(g,a*l*.4,b*(y-l*.2),6.5,-1.7,.3,p,p.t2);leaf(g,a*l*.45,b*(y-l*.2),6,.3,.3,p,S)}});for(const[y,l,z]of[[.52,.24,1],[.3,.5,2],[.04,.56,1],[-.22,.38,0],[-.42,.18,2]])F(a*l*.84,b*(y-l*.46),4.2,z,6);palmette(g,0,-b*.66,8,-PI/2,p,0);rosette(g,0,b*.06,5.4,8,p,0,0)}
 if(n==1){for(const[i,j]of[[0,-2],[1,-1],[2,0],[1,1],[0,2],[1,0],[0,-1],[0,1]]){both(g,s=>{if(!i&&s<0)return;for(const[u,w]of[[1,-1],[1,1]])stem(g,[[i*a*.29,j*b*.29],[(i+u*.5)*a*.29,(j+w*.5)*b*.29]],.9,S,p.k)})}for(const[i,j]of[[0,-2],[1,-1],[2,0],[1,1],[0,2]])F(i*a*.29,j*b*.29,4.8,abs(j)%2?1:0,8);F(a*.29,0,3.2,2,5);for(const e of[-1,1])rosette(g,0,e*b*.29,3.2,5,p,0,2);rosette(g,0,0,7,8,p,0,0);both(g,()=>{for(const e of[1,-1])leaf(g,a*.5,e*b*.24,8,e*.5,e*.4,p,p.t2)})}
 if(n==2){stem(g,[[0,b*.76],[0,-b*.68]],1.5,S,p.k);both(g,()=>{for(let i=0;i<6;i++){const y=-b*.6+i*b*.19,x=a*(.1+i*.095);stem(g,[[0,y],[x,y+b*.02],[x+1.5,y+b*.17]],.9,p.t2,p.k);for(let e=0;e<=i;e++)leaf(g,x*(e+1)/(i+1),y+1,6.8,PI/2-.25,.3,p,(e+i)&1?p.t2:S)}});rosette(g,0,-b*.7,4,6,p,0,0);F(a*.17,b*.68,3.8,1,6)}
 if(n==3){const st=(k,c)=>{const N=5,P=[];for(let i=0;i<N;i++){P.push([a*k*i/N,-b*k*(1-i/N)],[a*k*(i+1)/N,-b*k*(1-i/N)])}const Q=[...P,...P.map(([x,y])=>[x,-y]).reverse(),...P.map(([x,y])=>[-x,-y]),...P.map(([x,y])=>[-x,y]).reverse()];trace(g,Q);g.lineJoin='miter';ink(g,c,p.k,1.6)};st(.76,p.a);st(.69,p.d);st(.52,p.b);st(.45,T(p.g,-.03));gul(g,0,0,9,p,0);both(g,()=>{rosette(g,a*.33,0,3,5,p,0,2);for(const e of[1,-1])rosette(g,a*.36,e*b*.25,1.9,5,p,0,0)});for(const e of[1,-1])rosette(g,0,e*b*.33,3,5,p,0,2)}
 if(n==4){for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);const l=i&1?b:a;stem(g,[[0,0],[l*.62,0]],1.3,S,p.k);for(const s of[1,-1]){stem(g,[[l*.24,0],[l*.38,s*l*.16]],1,S,p.k);stem(g,[[l*.24,0],[l*.24,s*l*.13]],1,S,p.k);rosette(g,l*.39,s*l*.19,3.4,6,p,0,1);leaf(g,l*.5,s*1,7,s*.9,s*.3,p,p.t2)}rosette(g,l*.65,0,5,8,p,0,i&1?2:0);g.restore()}gul(g,0,0,8.5,p,1)}};
designs['joshaqan']={fa:'لوزی جوشقان',en:'Joshaqan lozenges',from:'Joshaqan',tone:['red','navy','pistachio','brown'],
 dyes:[dy('#19070A','#6A0F18','#A01E26','#152C54','#EAC58A','#24466E','#D9824A','#7F9A62','#3E6E5E','#F5E8CC'),
  dy('#060A16','#122044','#192E60','#7C1C28','#E9C892','#B83A3A','#78A4B8','#8E9C6A','#3F7674','#F4EAD2'),
  dy('#161E0E','#3E5226','#B9C487','#8C2A24','#A82A28','#FBF0CC','#2B5676','#4C6E3A','#6E8A44','#FFFBE8'),
  dy('#120A07','#45281A','#5F3825','#1D3A48','#EBC58C','#C04A2C','#5E9AA0','#9A9A58','#6A7444','#F5E7CB')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,[a,b]=[[50,46],[42,40],[60,58],[34,42]][v],q=v==1||v==3?suit(p,p.d):v==2?suit(p,'#F0E4BC'):p;
  const mk=function*(q,red=1){flat(tmp.g,w,h,q,3,1);const L=[];for(let n=0;n<5;n++)L.push(cell(a*2,b*2,c=>spr4(c,a,b,q,n)));yield;
   // the lozenge lines are rows of florets and leaves
   const net=cell(a*2,b*2,c=>{for(const sx of[1,-1])for(const sy of[1,-1]){c.save();c.scale(sx,sy);const N=max(4,round(hypot(a,b)/11));stem(c,[[0,-b],[a,0]],v==2?2.2:1.1,q.s,q.k);for(let i=0;i<N;i++){const t=(i+.5)/N,x=a*t,y=-b*(1-t);if(v==3){c.save();c.translate(x,y);c.rotate(PI/4);c.fillStyle=q.k;c.fillRect(-2.6,-2.6,5.2,5.2);c.fillStyle=i&1?q.a:q.b;c.fillRect(-1.9,-1.9,3.8,3.8);c.restore()}else{leaf(c,x,y,6.4,.75+PI/2,.3,q,q.t2);leaf(c,x,y,6.4,.75-PI/2,-.3,q,q.s);rosette(c,x,y,i&1?2.4:3,5,q,0,i&1?2:1)}}c.restore()}});yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if(!((i+j)%2)){const d=v==1?(abs(i)+abs(j))/2:v==3?abs(j):((i+j)/2)+j;const n=[[0,3,1,2,4],[0,1,4,3,2],[0,4,2,1,3],[4,2,0,3,1]][v][((d%5)+5)%5];net.lay(tmp.g,x,y);L[n==3&&!red?1:n].lay(tmp.g,x,y)}yield;
   for(const[i,j,x,y]of grid(cx,cy,w,h,a,b))if((i+j)%2)rosette(tmp.g,x,y,v==2?7:5,8,q,0,0);yield};
  let tmp={g};yield*mk(p,v!=2);if(v==0)return;
  // a stepped lozenge of another ground, edged like a saw, with the same sprays running through it
  const st=(A,B,u)=>{const P=[],n=round(A/u);for(let i=0;i<n;i++){P.push([A*i/n,-B*(1-i/n)],[A*(i+1)/n,-B*(1-i/n)])}P.push([A,0]);const R=P.slice(0,-1).reverse();return[...P,...R.map(([x,y])=>[x,-y]),...P.slice(1).map(([x,y])=>[-x,-y]),...R.map(([x,y])=>[-x,y])]};
  const base=g;tmp=ctx2(w,h);yield*mk(q);
  const M=v==1?[[st(a*6,b*5,a/2.5),0]]:v==2?[[st(a*3.9,b*2.6,13),0],[st(a*7,b*4.78,15),1]]:[[st(a*7,b*3.6,a/3),0]];
  if(v==2){base.save();base.beginPath();base.rect(0,0,w,h);for(const[O]of[M[1],M[0]])O.forEach(([x,y],i)=>i?base.lineTo(cx+x,cy+y):base.moveTo(cx+x,cy+y));base.closePath();base.clip('evenodd');base.drawImage(tmp.c,0,0,tmp.c.width/K,tmp.c.height/K);base.restore()}
  else for(let i=v==3?-ceil(cx/(a*14))-1:0;i<=(v==3?ceil((w-cx)/(a*14))+1:0);i++){base.save();base.translate(cx+i*a*14,cy);trace(base,M[0][0]);base.clip();base.translate(-cx-i*a*14,-cy);base.drawImage(tmp.c,0,0,tmp.c.width/K,tmp.c.height/K);base.restore()}
  yield;for(const[O]of M)for(let i=v==3?-ceil(cx/(a*14))-1:0;i<=(v==3?ceil((w-cx)/(a*14))+1:0);i++){base.save();base.translate(cx+i*a*14,cy);bands(base,O,[[13,p.k],[11.6,p.a],[9.6,p.k],[8.4,v==2?p.d:p.b],[3.4,p.k],[2.2,p.i],[.8,p.k]]);beads(base,O,5,.8,p.i,2.9);base.restore()}
  // twelve red lozenges, evenly on the middle of the band
  if(v==2){const X=a*5.45,Y=b*3.69,red=cell(a*2,b*2,c=>{c.scale(.8,.8);spr4(c,a,b,p,3)});for(let i=0;i<12;i++){const q=i/3|0,t=i%3/3,P=[[0,-1],[1,0],[0,1],[-1,0]],m=P[q],n=P[(q+1)%4],x=cx+(m[0]*(1-t)+n[0]*t)*X,y=cy+(m[1]*(1-t)+n[1]*t)*Y;base.save();base.translate(x,y);dia(base,a*.78,b*.78);base.fillStyle=p.g;base.fill();base.restore();red.lay(base,x,y)}}
  yield}};

/* ================================================================ 10  mina khani */
designs['mina-khani']={fa:'مینا‌خانی ورامین',en:'Mina Khani',from:'Varamin',tone:['navy','red','ivory','green'],
 dyes:[dy('#060A18','#111F46','#182D60','#0E1A3E','#F3E3C0','#C23A34','#D99A3E','#8FA86C','#3E7C78','#FAF2DE'),
  dy('#1B0709','#6E121A','#A8242A','#741420','#F8E8C6','#20426E','#E8A24A','#7E9A58','#3E6A52','#FFF6E2'),
  dy('#1E1412','#4E2A36','#F1E6CC','#D9C59A','#B02E3E','#28527E','#D88E34','#5E8250','#8A9E5C','#FFFCF0'),
  dy('#07170F','#164A2E','#4E8A4A','#1C5A38','#FBEFC8','#C8382E','#F0B844','#C8DB86','#1E5C3C','#FFF9E2')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,[A,B]=[[96,84],[72,72],[120,104],[110,132]][v],a=A/2,b=B/2,s=A/96;flat(g,w,h,p,3,okl(p.g)[0]>.7?.7:1);yield;
  const wh=v==2?{...p,a:'#FFF8E6',b:p.b,c:p.c,d:p.a}:{...p,a:p.i,b:p.c},R1=[13.5,11,18,15][v],R2=[12,10,15,15][v],R3=[6.4,5.4,8,7.4][v];
  const tile=cell(A,B,c=>{const L=(q,w0=1.7)=>{line(c,q,w0,p.s,p.k);line(c,q,.45,T(p.s,.13))};
    scatter(A,B,k=>{for(const[x,y,r]of[[0,0,R1],[a,b,R2],[-a,b,R2],[a,-b,R2],[-a,-b,R2]])dot(k,x,y,r+3.5,'#000');for(const e of[1,-1])for(const f of[1,-1])dot(k,e*a/2,f*b/2,R3+2.5,'#000');for(const[x,y]of[[a,0],[0,b],[-a,0],[0,-b]])dot(k,x,y,R3+4,'#000')},[[3.6,500,.7],[2.4,900,.5],[1.5,1200,.4],[.8,900,.3]],filler(p,9),5,1)(c);
    for(const sx of[1,-1])for(const sy of[1,-1]){c.save();c.scale(sx,sy);
      // the lattice: stems leave the great flowers, meet in the white ones and close to a ring
      if(v==0){L(qc([0,0],[a*.1,b*.55],[a/2,b/2]));L(qc([0,0],[a*.6,b*.08],[a/2,b/2]));L(qc([a/2,b/2],[a*.95,b*.45],[a,b]));L(qc([a/2,b/2],[a*.45,b*.95],[a,b]))}
      if(v==1){L(qc([a/2,b/2],[a*.95,b*.45],[a,0]));L(qc([a/2,b/2],[a*.45,b*.95],[0,b]));L([[0,0],[a/2,b/2],[a,b]],1.4)}
      if(v==2){for(const z of[1,.86]){c.beginPath();c.ellipse(0,0,a*.72*z,b*.72*z,0,0,PI/2);c.strokeStyle=p.k;c.lineWidth=2;c.stroke();c.strokeStyle=z==1?p.s:p.t2;c.lineWidth=1.1;c.stroke()}L(qc([a/2,b/2],[a*.8,b*.6],[a,b]));L(qc([a/2,b/2],[a*.6,b*.85],[a,b]))}
      if(v==3){L(qc([a,0],[a*.62,b*.12],[a/2,b/2]),1.6);L(qc([a/2,b/2],[a*.38,b*.88],[0,b]),1.6);L(qc([0,0],[a*.2,b*.4],[a/2,b/2]))}
      for(const[x,y,z]of[[.27,.4,1.5],[.4,.24,.1],[.72,.55,.2],[.55,.74,1.4],[.76,.82,2.6],[.3,.66,2.3],[.68,.28,-.8]]){leaf(c,a*x,b*y,10*s,z,.6,p,z>1?p.s:p.t2)}
      leaf(c,a,0,12*s,PI-.6,-.7,p,p.s);leaf(c,0,b,12*s,-.6,-.7,p,p.s);leaf(c,a*.18,b*.2,9*s,.7,.4,p,p.t2);rosette(c,a*.78,b*.18,2.6*s,5,p,0,2);rosette(c,a*.2,b*.78,2.6*s,5,p,0,2);
      rosette(c,a/2,b/2,R3,v==1?6:8,wh,0,0);c.restore()}
    for(const e of[1,-1]){v==1?rosette(c,e*a,0,R3+1,8,p,0,1):palmette(c,e*a,0,R3+2,-PI/2,p,1);v==1?rosette(c,0,e*b,R3+1,8,p,0,2):palmette(c,0,e*b,R3+2,-PI/2,p,2)}
    for(const e of[1,-1])for(const f of[1,-1])v==3?palmette(c,e*a,f*b,R2,-PI/2,p,2):rosette(c,e*a,f*b,R2,[8,8,14,8][v],p,0,2);
    v==2?rosette(c,0,0,R1,16,p,0,1):rosette(c,0,0,R1,[10,8,0,12][v],p,0,1)});yield;
  const edge=v==1?[A*3-26,A*3+26]:0;if(edge)for(const s of[1,-1]){const x0=s>0?cx+edge[1]:0,x1=s>0?w:cx-edge[1];if(x1>x0){g.fillStyle='#1E2F58';g.fillRect(x0,0,x1-x0,h);under(g,x0,0,x1-x0,h,{t:'#2B4274',u:'#142143'},3,1)}}
  for(const[,,x,y]of grid(cx,cy,w,h,A,B))tile.lay(g,x,y);yield;
  // half the great flowers change their dye from row to row
  const alt=cell(50,50,c=>rosette(c,0,0,R1,[10,8,16,12][v],p,0,[2,0,0,0][v]));for(const[i,j,x,y]of grid(cx,cy,w,h,A,B))if((i+j)%2)alt.lay(g,x,y);yield;
  // the red one is a field within its borders, with a second, navy field beyond them
  if(edge)for(const s of[1,-1]){if(cx+s*edge[0]<0||cx+s*edge[0]>w)continue;const q=suit(p,'#F1E0BC');g.save();g.translate(cx+s*edge[0],0);g.transform(0,1,s,0,0,0);g.beginPath();g.rect(-2,-1,h+4,54);g.clip();guard(g,h,0,9,p,0,'#1E2F58');yield*main(g,h,9,34,q,q.g,{step:h/34/8,off:cy%(h/4),flip:0});guard(g,h,43,9,p,3,p.d);g.restore();yield}}};

/* ================================================================ 11  gol farang */
const posy=(g,r,p,C,n=5)=>{for(let i=0;i<n*2;i++){const a=i*TAU/n/2-PI/2;spray(g,cos(a)*r*.62,sin(a)*r*.62,r*(i&1?.42:.36),a,p,i%4<2?p.s:p.t2)}for(let i=0;i<n;i++){const a=(i+.5)*TAU/n-PI/2;line(g,[[cos(a)*r*.5,sin(a)*r*.5],[cos(a)*r*1.02,sin(a)*r*1.02]],.9,p.s,p.k);bud(g,cos(a)*r*.98,sin(a)*r*.98,r*.14,a,C[(i+1)%C.length],p);for(const e of[-1,1])rosette(g,cos(a+e*.3)*r*.86,sin(a+e*.3)*r*.86,r*.075+.6,5,{...p,a:e>0?'#8FB4D9':p.i,b:'#F0C64E'},0,0)}for(let i=0;i<n;i++){const a=i*TAU/n-PI/2;rose(g,cos(a)*r*.56,sin(a)*r*.56,r*.33,C[i%2+1],p,a)}rose(g,0,0,r*.42,C[0],p)};
designs['gol-farang']={fa:'گل‌فرنگ',en:'Gol farang roses',from:'Bijar',tone:['black','rose','turquoise','ivory'],
 dyes:[dy('#080507','#1E1214','#231719','#3A1520','#F6C9C4','#C6283E','#E8A04A','#6E9A5A','#3E6E4A','#F9EBD8'),
  dy('#2C0A18','#7E2040','#E9A3AC','#B24464','#FFF1E4','#B01E44','#D9607C','#4E7C4C','#7E9A58','#FFF8EE'),
  dy('#05191E','#0F4E5C','#58B4B4','#0F5E6A','#FDE6DA','#D23A54','#F4C65A','#1F6E54','#3E8E5E','#FFF9EA'),
  dy('#1E1412','#6E2A2E','#F4E9D2','#C8D2B0','#D95A70','#B01F38','#EDB04C','#4E7E4A','#84A05A','#FFFCF2')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,C=[['#F3C3C0','#C6283E','#E58A92'],['#FBE6DC','#B01E44','#CF5674'],['#FBE4DC','#D23A54','#F2C35C'],['#DB6076','#B01F38','#EDB04C']][v];flat(g,w,h,p,3,okl(p.g)[0]>.7?.7:1);yield;
  const [A,B,r]=[[150,150,46],[132,132,34],[74,66,15],[136,136,36]][v];
  const gar=(c,O,st,rr)=>{const l=[[],[]];along(O,2,(x,y,a,i,n)=>{const m=max(2,round(n*2/st/2))*1,z=sin(i/n*m*TAU)*rr*.55;l[0].push([x-sin(a)*z,y+cos(a)*z]);l[1].push([x+sin(a)*z,y-cos(a)*z])});for(const q of l){bands(c,q,[[2.2,p.k],[1.2,p.s]])}along(O,st/2,(x,y,a,i)=>{for(const e of[1,-1]){leaf(c,x,y,rr*1.5,a+e*.8,e*.7,p,p.s);leaf(c,x,y,rr*1.5,a+PI+e*.8,-e*.7,p,p.t2)}});along(O,st/2,(x,y,a,i)=>{i&1?(rosette(c,x+sin(a)*rr*.9,y-cos(a)*rr*.9,rr*.36+.4,6,p,0,2),rosette(c,x-sin(a)*rr*.9,y+cos(a)*rr*.9,rr*.36+.4,6,p,0,1),rose(c,x,y,rr*.66,C[2],p)):rose(c,x,y,rr,C[(i>>1)%2],p)})};
  const wreath=polar(54,()=>1,180);
  const tile=cell(A,B,c=>{const pts=[[0,0,1],[A/2,B/2,0],[-A/2,B/2,0],[A/2,-B/2,0],[-A/2,-B/2,0]];
    scatter(A,B,k=>{for(const[x,y,z]of[[0,0,1],[A/2,B/2,0]]){k.save();k.translate(x,y);if(v==1&&z){dot(k,0,0,38,'#000');k.beginPath();k.arc(0,0,54,0,TAU);k.lineWidth=20;k.strokeStyle='#000';k.stroke()}else dot(k,0,0,v==1?21:v==3?(z?r*1.2:23):v==0?r*1.1:r*1.3,'#000');k.restore()}if(v==3)for(const e of[1,-1]){k.beginPath();k.moveTo(-A/2,0);k.lineTo(0,-e*B/2);k.moveTo(0,e*B/2);k.lineTo(A/2,0);k.lineWidth=19;k.strokeStyle='#000';k.stroke()}},[[5.2,400,.8],[3.8,1100,.6],[2.7,2600,.5],[1.8,4000,.4],[.9,2500,.3]],filler(p,9),6,1)(c);if(v==3)for(const[x,y,z]of pts)if(!z)at(c,x,y,()=>posy(c,18,p,[C[1],C[2],C[0]],5),1);
    if(v==0)for(const[x,y,z]of pts)at(c,x,y,()=>posy(c,r,p,z?C:[C[1],C[0],C[2]],z?5:6),1);
    if(v==1){gar(c,wreath,27,7);posy(c,30,p,C,5);for(const[x,y,z]of pts)if(!z){for(let i=0;i<4;i++)spray(c,x+cos(i*PI/2)*9,y+sin(i*PI/2)*9,11,i*PI/2,p);rose(c,x,y,12.5,C[1],p);for(let i=0;i<4;i++)rosette(c,x+cos(i*PI/2+PI/4)*15,y+sin(i*PI/2+PI/4)*15,3.4,6,p,0,0)}}
    if(v==2)for(const[x,y,z]of pts){for(let i=0;i<5;i++)spray(c,x+cos(i*TAU/5-1.57)*8,y+sin(i*TAU/5-1.57)*8,10,i*TAU/5-1.57,p,i&1?p.s:p.t2);for(const e of[-1,1])bud(c,x+e*14,y-7,3.4,e>0?-.5:PI+.5,C[1],p);rose(c,x,y,10.5,z?C[0]:C[1],p)}
    if(v==3){for(const e of[1,-1])for(const f of[1,-1]){const N=9;for(let i=0;i<=N;i++){const t=i/N,x=e*A/2*t,y=f*B/2*(1-t),a=atan2(-f*B,e*A);for(const s of[1,-1]){leaf(c,x,y,11,a+s*.75,s*.6,p,p.s);leaf(c,x,y,10,a+PI+s*.75,-s*.6,p,p.t2)}}for(let i=1;i<N;i++){const t=i/N,x=e*A/2*t,y=f*B/2*(1-t);i%2?rosette(c,x,y,3.6,6,p,0,2):rose(c,x,y,5.6,C[i%4?1:2],p)}}for(const[x,y]of[[A/2,0],[-A/2,0],[0,B/2],[0,-B/2]])rose(c,x,y,12,C[1],p);posy(c,r,p,C,6)}});yield;
  for(const[,,x,y]of grid(cx,cy,w,h,A,B))tile.lay(g,x,y);yield;
  if(v==2){ // one great garland of roses round a darker heart
   const O=contour(212,190,4,.24,1.5),q=suit(p,p.d);g.save();g.translate(cx,cy);trace(g,O);g.fillStyle=q.g;g.fill();g.save();g.clip();under(g,-215,-195,430,390,q,2,1);g.restore();g.restore();yield;const f=field(214,192,k=>{trace(k,O);k.fill();k.globalCompositeOperation='destination-out';bands(k,O,[[44,'#000']])},q,{seed:5,scale:.9,big:.8});yield;yield*four(g,cx,cy,w,h,f);g.save();g.translate(cx,cy);bands(g,O,[[33,p.k],[31.6,p.c],[29,p.k],[27.8,'#F6E2C4']]);yield;gar(g,O,34,9.5);g.restore();yield}}};
/* what fills a cartouche: a great Shah Abbasi flower with its vine, looking up; W,H are half sizes */
const jewel=(c,W,H,p,n=0)=>{const big=W>17;line(c,[[0,H*.8],[0,-H*.74]],max(.7,W*.03),p.s,p.k);
 both(c,()=>{const P=[[.5,-.2,.17,1],[.46,.3,.16,2],[.24,-.52,.13,0],[.2,.62,.12,1]];for(const[x,y,r,z]of P){line(c,qc([0,H*(y+.34)],[W*x*1.25,H*(y+.3)],[W*x,H*y],9),max(.6,W*.022),p.s,p.k)}
  if(big){for(const[x,y,a,f]of[[.26,.12,-.4,0],[.3,-.12,.5,1],[.22,.44,.2,1],[.62,.08,-1.2,0],[.62,-.02,1.3,1],[.34,-.36,-.9,0],[.12,-.6,-1,1],[.1,.72,-.6,0],[.36,.52,-.7,0],[.7,-.16,-1.1,1]])leaf(c,W*x,H*y,W*.24,a,.7,p,f?p.t2:p.s);for(const[x,y]of[[.74,.05],[.34,.1],[.12,-.7],[.4,-.42],[.42,.5]])rosette(c,W*x,H*y,W*.055+.5,5,p,0,3)}
  for(const[x,y,r,z]of P)n%3==2&&z==1?palmette(c,W*x,H*y,W*r,-.6,p,2):rosette(c,W*x,H*y,W*r,8,p,0,(z+n)%5)});
 n%3==1?rosette(c,0,-H*.02,W*.33,big?12:8,p,0,0):palmette(c,0,-H*.02,W*.36,-PI/2,p,n%3?1:0);palmette(c,0,-H*.6,W*.17,-PI/2,p,1);rosette(c,0,H*.44,W*.16,8,p,0,(n+2)%5);rosette(c,0,H*.74,W*.08+.4,6,p,0,0)};
/* ================================================================ 12  the dome */
designs['gonbad']={fa:'گنبد شیخ لطف‌الله',en:'Inside the Lotfollah dome',from:'Isfahan',tone:['gold','blue','green','purple'],
 dyes:[dy('#1A1008','#5E3C14','#DDAA4E','#123A6A','#F3E2B8','#2FA0A6','#E8B84A','#8FB9A0','#3C7F8C','#FBF1D8'),
  dy('#050C20','#10285C','#1F4F9E','#0C2150','#F4DFA6','#3FB4BC','#E6A03C','#9CC4B8','#3D8A9E','#FAF4E2'),
  dy('#06170F','#124430','#1E6E50','#0C3A40','#F2D88E','#D8693E','#7CC6B4','#B4C878','#3C8E68','#FAF2D8'),
  dy('#0E0718','#33184E','#5A3486','#1C1A54','#F0D49A','#D45E86','#6FB4D0','#A99CD6','#5F6EB4','#F8EEDC')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o,n=[24,32,20,16][v],d=[.155,.118,.2,.215][v],far=hypot(max(cx,w-cx),max(cy,h-cy)),A=PI/n;g.fillStyle=p.g;g.fillRect(0,0,w,h);under(g,0,0,w,h,p,3,1);yield;
  const map=(R,l)=>l.map(([a,b])=>{const r=R*exp(b);return[r*sin(a),R-r*cos(a)]}); // up is outward
  // outline in angle and depth: a lemon, a leaf, a petal, a lobed star
  const shp=[(s,N=36)=>Array.from({length:N*2},(_,i)=>{const t=i/N*PI,z=cos(t);return[A*s*sign(sin(t)+1e-9)*(1-abs(z)**1.42),-d*s*z*1.04]}),
   (s,N=36)=>Array.from({length:N*2},(_,i)=>{const t=i/N*PI,z=cos(t);return[A*s*sin(t)*abs(sin(t))**.75,-d*s*z]}),
   (s,N=40)=>Array.from({length:N*2},(_,i)=>{const t=i/N*PI,z=cos(t),q=.5-z/2;return[A*s*1.0*sin(t)*(z>0?.92:1.0)*abs(sin(t))**.3,d*s*(z>0?-.95*z**.8:abs(z)**1.5*1.05)]}),
   (s,N=48)=>Array.from({length:N*2},(_,i)=>{const t=i/N*PI,r=.7+.3*abs(cos(t*2))**.8;return[A*s*sin(t)*r*1.02,-d*s*cos(t)*r*1.02]})][v];
  const GR=[[p.d,'#F2DDA6',p.d,'#C4652C'],['#F0DFB0','#143A7C','#2A8C9C','#143A7C'],['#0C3A40','#B8502E','#E6C474','#17553F'],['#1C1A54','#8C2A5E','#EAD3A0','#2C4E8C']][v];
  let R=34,k=0,m=1;const q0=GR.map(f=>suit(p,f));
  for(;R*exp(-d)<far;k++,R*=exp(d)){
   if(m==1&&R>430){m=2}
   const W=R*A*.98,H=R*d,q=q0[v==0?(k%4):v==1?k%4:v==2?k%4:k%4];if(m==1||1){
    const cw=ceil(2*W*exp(d)+14),ch=ceil(2.3*H+14);if(R>18){const c=cell(cw,ch,c=>{const O=map(R,shp(v?.965:.72)),I=map(R,shp(v?.8:.6));trace(c,O);c.fillStyle=q.g;c.fill();c.save();c.clip();under(c,-cw/2,-ch/2,cw,ch,q,k,1);
       if(R>62)at(c,0,0,()=>{if(W>44){along(I,W*.2,(x,y,a,i)=>{leaf(c,x,y,W*.17,a+.5,.6,q,q.t2);leaf(c,x,y,W*.17,a+PI-.5,-.6,q,q.s);rosette(c,x,y,W*(i&1?.05:.07),i&1?6:8,q,0,i&1?2:1)})}jewel(c,W*[.7,.8,.8,.74][v],H*[.66,.84,.76,.68][v],q,k+v)});else rosette(c,0,0,W*.45,6,q,0,0);c.restore();
       const z=min(1.35,max(.42,W/30))*(v?1:.72);bands(c,O,[[8*z,p.k],[6.6*z,[p.i,p.a,p.a,p.i][v]],[4.6*z,p.k],[3.6*z,[p.c,p.b,p.c,p.b][v]],[1*z,p.k]]);if(W>16){beads(c,O,4.4*z,.62*z,p.i,0);trace(c,I);c.strokeStyle=q.s;c.lineWidth=.8*z;c.stroke()}});
      for(let i=0;i<n;i++){const a=(i+(k%2)/2)*TAU/n,x=cx+sin(a)*R,y=cy-cos(a)*R,e=hypot(cw,ch)/2;if(x<-e||y<-e||x>w+e||y>h+e)continue;g.save();g.translate(x,y);g.rotate(a);c.lay(g,0,0);g.restore()}}
    // in the first dome the brick shows between the lemons, with a sprig on every crossing
    if(!v&&R>60){const s=W*.42,sp=cell(ceil(s*2+4),ceil(s*2+4),c=>{for(let e=0;e<4;e++){leaf(c,0,0,s*.9,e*PI/2+PI/4+.12,.5,p,e&1?'#2C6E80':'#8A3A22');leaf(c,0,0,s*.6,e*PI/2,.4,p,'#4E7C6A')}rosette(c,0,0,s*.36,8,p,0,3)});for(let i=0;i<n;i++){const a=(i+(k%2)/2+.5)*TAU/n,x=cx+sin(a)*R,y=cy-cos(a)*R;if(x<-s||y<-s||x>w+s||y>h+s)continue;g.save();g.translate(x,y);g.rotate(a);sp.lay(g,0,0);g.restore()}}
    // a star of flowers where four of them meet
    if(v&&R>70)for(let i=0;i<n;i++){const a=(i+(k%2)/2+.5)*TAU/n,x=cx+sin(a)*R,y=cy-cos(a)*R;if(x<-20||y<-20||x>w+20||y>h+20)continue;const r=min(9,W*[.13,.12,.15,.3][v]);if(v==3){g.save();g.translate(x,y);g.rotate(a);for(let e=0;e<4;e++)leaf(g,0,0,r*1.9,e*PI/2+PI/4,.3,p,e&1?p.c:p.a);g.restore()}rosette(g,x,y,r,8,p,a,v==1?1:0)}}
   yield}
  // the sun at the crown
  g.save();g.translate(cx,cy);dot(g,0,0,37,p.k);dot(g,0,0,36,p.d);yield*lotus(g,[{r:34,n:16,f:p.b,r0:12},{r:23,n:12,f:p.c,r0:6}],p);rosette(g,0,0,11,12,p,0,0);g.restore();yield}};
const exp=Math.exp,sign=Math.sign;

/* ================================================================ 13  a lattice of cartouches */
designs['ghab-samani']={fa:'قابی سامانی',en:'Samani cartouches',from:'Saman',tone:['copper','blue','ivory','purple'],
 dyes:[dy('#1D0C06','#6A2C12','#B85A2A','#5C1F1A','#F4DAA4','#1F4A6C','#E8A844','#7C8C48','#4C6A48','#FBEED2'),
  dy('#070D1E','#152F62','#2C62AC','#14264F','#F3DFAE','#C44838','#8CC2D4','#A6B878','#3F8494','#FAF3E0'),
  dy('#1C1312','#5A2630','#F0E3C6','#7E2236','#C9803A','#A82C3C','#2F6484','#567A4C','#8A9A5A','#FFFAEC'),
  dy('#10071A','#371A4C','#5E3278','#2A1240','#F2D59E','#D2607E','#7FA8D2','#A8A05E','#6F7FB8','#F9EEDA')],
 draw:function*(g,w,h,p,o){const v=o.v,{cx,cy}=o;flat(g,w,h,p,3,1);yield;
  const rim=(c,O,z=1)=>{bands(c,O,[[10*z,p.k],[8.6*z,p.a],[6.4*z,p.k],[5.2*z,v==2?p.d:p.b],[1.6*z,p.k],[.7*z,p.i]]);beads(c,O,5,.72*z,p.i,3.7*z)};
  const put=(O,W,H,f,n,r=0,z=1)=>cell(ceil(W*2+16),ceil(H*2+16),c=>{const q=suit(p,f);trace(c,O);c.fillStyle=q.g;c.fill();c.save();c.clip();under(c,-W,-H,2*W,2*H,q,n,1);c.save();if(r){c.rotate(PI/2);jewel(c,H*.86,W*.84,q,n)}else jewel(c,W*.86,H*.84,q,n);c.restore();c.restore();rim(c,O,z)});
  if(v==0){ // lobed medallions touching in half drop, four-pointed stars between
   const A=132,B=132,G=['#1F4A6C','#F0DDB0','#7E2220','#3F6A4C','#C98A30','#5A2A4E'],O=contour(58,58,4,.36,1.5),S=polar(24,t=>.62+.38*abs(cos(t*2))**2.2),C=[];for(let n=0;n<6;n++){C.push(put(O,60,60,G[n],n));yield}
   const st=put(S,26,26,p.d,1,0,.62),bg=cell(A,B,c=>scatter(A,B,k=>{k.save();trace(k,O);k.fill();bands(k,O,[[13,'#000']]);k.restore();k.translate(A/2,B/2);trace(k,S);k.fill();bands(k,S,[[9,'#000']])},FINE,filler(p),5,1)(c));for(const[,,x,y]of grid(cx,cy,w,h,A,B))bg.lay(g,x,y);yield;
   const lk=cell(30,20,c=>{gul(c,0,0,6,p,0);for(const e of[1,-1])leaf(c,e*3,0,9,e>0?0:PI,0,p,p.s)});for(const[i,j,x,y]of grid(cx,cy,w,h,A,B)){C[(((i+j*2)%6)+6)%6].lay(g,x,y);st.lay(g,x+A/2,y+B/2);rosette(g,x+A/2,y,7.6,8,p,0,0);rosette(g,x,y+B/2,7.6,8,p,0,0)}yield}
  if(v==1){ // long cartouches and eight-lobed roundels, turned about each other like straps
   const A=168,B=168,lg=(W,H)=>{const q=[];for(let i=0;i<=20;i++){const t=i/20*PI/2;q.push([W-20+20*cos(t)*(1-.35*sin(2*t)),H*sin(t)])}const P=[[W,0],...q.slice(1)];const Q=[...P,...P.map(([x,y])=>[-x,y]).reverse()];return[...Q,...Q.map(([x,y])=>[x,-y]).reverse()]},L=lg(52,26),M=L.map(([x,y])=>[-y,x]),O=polar(33,t=>.86+.14*abs(cos(t*4))**.7),X=polar(46,t=>.72+.28*abs(cos(t*2))**1.6);
   const cs=[put(L,54,28,'#C44838',0,1,.85),put(M,28,54,'#F1E0B4',1,0,.85),put(O,34,34,p.d,1,0,.8),put(X,48,48,'#6FB2C8',0,0,.85)];yield;
   const bg=cell(A,B,c=>scatter(A,B,k=>{const f=(O,x,y)=>{k.save();k.translate(x,y);trace(k,O);k.fill();bands(k,O,[[12,'#000']]);k.restore()};f(L,A/2,0);f(M,0,B/2);f(O,0,0);f(X,A/2,B/2)},FINE,filler(p),5,1)(c));for(const[,,x,y]of grid(cx,cy,w,h,A,B))bg.lay(g,x,y);yield;
   for(const[,,x,y]of grid(cx,cy,w,h,A,B)){cs[0].lay(g,x+A/2,y);cs[1].lay(g,x,y+B/2);cs[2].lay(g,x,y);cs[3].lay(g,x+A/2,y+B/2)}yield}
  if(v==2){ // true ogives, each fitted into the next
   const A=124,B=196,O=ogive(A,B,1,1.62),G=[p.g,'#A82C3C','#2F6484','#E2B25A','#567A4C'],C=[];for(let n=0;n<5;n++){const q=suit(p,G[n]);C.push(cell(A+12,B+12,c=>{trace(c,O);c.fillStyle=q.g;c.fill();c.save();c.clip();under(c,-A/2,-B/2,A,B,q,n,1);scatter(A,B,k=>{k.beginPath();k.rect(-A/2,-B/2,A,B);O.forEach(([x,y],i)=>i?k.lineTo(x*.88,y*.9):k.moveTo(x*.88,y*.9));k.closePath();k.fill('evenodd');k.beginPath();k.ellipse(0,0,40,58,0,0,TAU);k.fill()},FINE,filler(q),n,1)(c);jewel(c,47,62,q,n);c.restore();rim(c,O,.85)}));yield}
   for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))if(!((i+j)%2))C[((((i-j)/2+j*3)%5)+5)%5].lay(g,x,y);yield;const kn=cell(40,40,c=>{for(let i=0;i<4;i++)leaf(c,0,0,15,i*PI/2+PI/4,0,p,i&1?p.s:p.c);rosette(c,0,0,10,10,p,0,0)});for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))if((i+j)%2)kn.lay(g,x,y,.8);yield}
  if(v==3){ // two nets of arabesque thrown over each other
   const A=150,B=170,f=field(A/2,B/2,k=>{k.fillStyle='#000';k.fillRect(0,0,A,B);k.globalCompositeOperation='destination-out';for(const[x,y]of[[0,0],[A/2,B/2]]){k.beginPath();k.ellipse(x,y,27,30,0,0,TAU);k.fill()}},p,{seed:9,scale:.66});yield;const bg=quart(A/2,B/2,f);for(const[,,x,y]of grid(cx,cy,w,h,A,B))bg.lay(g,x,y);yield;
   const net=(s,col,dx)=>cell(A+20,B+20,c=>{const O=ogive(A,B,1,s);trace(c,O);bands(c,O,[[5,p.k],[3.7,T(col,-.1)],[2.6,col],[.7,T(col,.12)]]);both(c,()=>{for(const e of[1,-1])for(const[u,z]of[[.27,1],[.73,-1]]){const x=A/2*cos(u*PI/2),y=e*u*B/2,a=atan2(e*B/2,-A/2*sin(u*PI/2)*PI/2);c.save();c.translate(x,y);c.rotate(a);for(const[r,l]of[[.62*e*z,17],[-.5*e*z,12]]){c.save();c.rotate(r);ogee(c,l,l*.2,0);ink(c,T(col,-.05),p.k,1);ogee(c,l*.75,l*.09,2);c.fillStyle=T(col,.1);c.fill();c.restore()}rosette(c,0,0,3.4,6,p,0,2);c.restore()}})});
   const n1=net(1,p.a,0),n2=net(1,p.b,0);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))if(!((i+j)%2))n1.lay(g,x,y);for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))if((i+j)%2)n2.lay(g,x,y);yield;
   const S=contour(26,29,3,.32,1.4),S2=polar(22,t=>.84+.16*abs(cos(t*3))),c1=put(S,28,31,'#F0DDB4',0,0,.6),c2=put(S2,24,24,'#2B3F86',1,0,.6);yield;for(const[i,j,x,y]of grid(cx,cy,w,h,A/2,B/2))(i+j)%2?c2.lay(g,x,y):c1.lay(g,x,y);yield}}};

}
}
export default designs;
