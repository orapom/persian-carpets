/* designs of the school: centre
   Each entry: fa, en names; from the place; tone the colour of each variant; dyes one pot for each; draw a generator that
   draws the whole carpet, w×h units, set out from its centre o.cx, o.cy. o.v is the variant. */
import {
  D, K, P, PI, T, TAU, abs, along, atan2, bands, ceil, cell, contour, cord, cos, dot, field, floor, four, grid,
  guard, hypot, ink, leaf, lotus, main, max, min, ogee, palmette, petal, play, polar, rng, rosette, round,
  scroll, sin, spr, tone, trace, under,
} from '../loom.js';
import { add } from '../knots.js';
import Rsaraband_6 from '../real/saraband-6.js';

const designs = {};
{
var WOVEN=WOVEN||{};
WOVEN['qom-jamshidi-sign']={d:'M44 359Q31 359 21 352Q11 346 6 334Q0 323 0 308Q0 297 3 283Q6 269 13 252Q20 235 33 216L38 219Q28 236 24 247Q19 259 17 268Q15 276 15 284Q15 295 20 304Q24 312 34 318Q43 323 57 323Q71 323 82 318Q93 314 101 307Q108 300 113 293Q117 286 117 282Q117 278 113 275Q109 272 99 268Q88 264 88 252Q88 247 90 241Q92 234 96 226Q99 218 103 210Q107 202 112 195Q120 182 130 173Q140 164 149 164Q158 164 158 170Q158 171 157 174L147 196L146 196Q144 194 139 194Q135 194 129 198Q123 201 118 206Q112 211 109 217Q105 223 105 227Q105 236 119 241Q125 244 128 247Q131 250 131 257Q131 265 128 276Q125 288 119 301Q113 314 104 326Q92 342 76 350Q61 359 44 359ZM157 298 157 293Q176 283 191 272Q206 261 212 247Q215 241 218 231Q221 222 224 210L230 210Q228 221 227 225Q227 229 227 231Q227 244 232 251Q238 259 249 259Q253 259 255 262Q257 266 257 270Q257 278 254 282Q251 287 247 288Q243 290 239 290Q230 290 225 286Q219 282 217 275Q214 269 214 262H214Q211 269 207 276Q203 282 197 289Q193 292 183 294Q174 296 157 298ZM266 347Q261 342 257 339Q253 335 249 332V330Q251 327 254 323Q258 319 261 316Q265 312 266 311H268Q273 314 277 317Q280 319 282 322Q285 318 290 313Q294 308 296 307H298Q306 312 310 316Q313 320 313 324Q313 332 297 343H296Q289 336 283 331Q280 338 267 347ZM239 290Q230 290 230 279Q230 272 233 267Q236 263 240 261Q245 259 249 259Q261 259 268 250L275 241Q278 236 283 236Q288 236 291 238Q294 240 299 240Q302 240 303 243Q305 245 305 248Q305 255 300 258Q296 261 292 261Q287 261 282 259Q279 257 277 257Q274 257 272 259Q270 262 267 266Q263 273 259 278Q255 284 250 287Q245 290 239 290ZM362 120Q360 118 356 115Q353 112 350 109Q347 106 346 106V104Q349 100 352 96Q356 92 359 90Q362 87 363 87H364Q372 92 376 96Q379 99 379 102Q379 107 363 120ZM348 155Q343 150 339 147Q335 143 331 140V138Q333 135 337 131Q340 127 344 124Q347 120 349 119H350Q356 122 359 125Q362 128 364 130Q367 126 372 121Q376 117 378 115H380Q388 120 392 124Q396 128 396 132Q396 140 380 151H378Q374 148 371 145Q368 142 365 140Q362 146 350 155ZM292 261Q290 261 288 259Q286 257 286 254Q286 247 290 244Q294 240 299 240Q305 240 312 237Q319 234 325 226Q327 225 327 224Q328 223 330 221Q331 218 334 213Q337 208 342 208Q344 208 346 209Q348 210 350 211Q352 211 354 212Q356 213 359 213Q370 213 376 199L379 199Q383 204 390 204Q399 204 401 193L406 192Q406 193 406 193Q406 194 406 195Q409 197 413 197Q416 197 417 199Q419 202 419 205Q419 211 414 215Q410 218 406 218Q402 218 399 216Q396 220 392 223Q388 225 383 225Q377 225 372 221Q363 234 352 234Q346 234 342 231Q338 229 336 229Q334 229 330 234Q321 248 315 253Q309 258 304 260Q299 261 292 261ZM406 218Q404 218 402 216Q400 214 400 210Q400 204 404 201Q408 197 413 197Q420 197 430 193Q440 188 449 177Q455 168 459 164Q463 159 466 157Q470 155 474 155Q479 155 484 157Q488 158 492 161Q495 163 495 165Q495 168 492 174Q490 179 486 183Q482 188 478 188Q476 188 471 185Q468 183 466 183Q463 182 460 182Q458 182 456 183Q453 184 449 188Q445 191 438 199Q429 208 422 213Q415 218 406 218ZM535 191Q531 186 527 183Q523 179 519 176V174Q520 172 524 168Q527 163 531 160Q534 156 536 155H538Q546 160 550 164Q553 168 553 172Q553 179 537 191ZM486 169Q474 169 470 166Q466 164 466 160Q466 156 470 148Q476 135 487 127Q498 118 516 110L538 101Q535 100 529 98Q523 97 516 96Q508 94 501 94Q494 94 490 96Q485 98 481 104L476 101Q489 75 511 75Q516 75 524 76Q531 77 538 79Q546 81 552 83Q558 85 561 87L561 89Q557 96 552 102Q547 107 539 111Q532 115 521 120Q504 128 493 134Q483 140 480 144Q479 146 479 148Q479 151 483 154L488 156Q492 158 493 160Q495 162 495 165Q495 169 486 169ZM589 298 589 293Q608 283 623 272Q638 261 644 247Q647 241 650 231Q653 222 656 210L662 210Q660 221 660 225Q659 229 659 231Q659 244 665 251Q671 259 681 259Q686 259 688 262Q690 266 690 270Q690 278 687 282Q684 287 679 288Q675 290 671 290Q662 290 657 286Q652 282 649 275Q647 269 647 262H646Q644 269 640 276Q635 282 629 289Q625 292 616 294Q606 296 589 298ZM671 290Q663 290 663 279Q663 272 666 267Q669 263 673 261Q677 259 681 259Q692 259 699 254Q706 248 714 238Q720 231 724 228Q729 226 732 226Q737 226 741 228Q746 229 749 231Q752 233 752 235Q752 239 750 244Q747 250 743 254Q739 258 735 258Q733 258 728 256Q726 255 725 254Q723 253 722 253Q719 252 717 252Q713 252 709 257Q705 261 697 272Q685 290 671 290ZM743 239Q731 239 727 237Q723 234 723 231Q723 226 727 218Q731 210 738 203Q744 197 752 192Q761 186 774 181L790 174Q789 173 784 172Q778 171 770 171Q761 170 751 170Q749 170 747 170Q744 170 742 170L741 168Q742 165 744 161Q746 157 748 153Q750 149 751 148Q753 147 754 147Q758 147 759 150V151Q761 151 763 151Q765 151 766 151Q771 151 778 151Q785 151 792 152Q800 153 807 155Q814 156 818 158L818 159Q814 167 809 172Q804 177 797 182Q789 186 779 191Q761 198 751 204Q741 210 738 214Q736 216 736 219Q736 222 740 224L745 227Q749 229 751 231Q752 233 752 235Q752 239 743 239ZM749 160Q746 160 746 158Q746 156 750 150Q753 144 760 136Q766 129 774 123Q786 114 802 107Q798 103 797 101Q796 99 796 96Q796 92 799 86Q802 79 809 72Q815 65 820 65Q825 65 831 67Q837 70 841 74Q845 78 845 82Q845 86 843 90Q841 95 838 99Q835 104 831 108Q827 111 823 113Q821 115 817 116Q813 118 807 120Q789 126 776 135Q764 144 758 154Q754 160 749 160ZM884 410Q883 396 883 370Q883 347 884 329Q884 311 886 297Q887 283 891 270Q898 244 915 225Q931 205 957 194Q963 179 968 172Q972 165 978 165Q981 165 985 166Q990 166 994 168Q999 170 1002 172Q1005 175 1005 178Q1005 181 1004 186Q1002 191 999 197Q996 203 992 207Q990 210 987 212Q984 214 980 214Q959 218 945 224Q931 229 922 236Q914 243 909 252Q904 261 902 272Q900 280 899 292Q898 303 897 316Q896 329 895 343Q894 356 894 368Q893 382 892 392Q891 403 891 410ZM1008 39Q1004 35 1000 31Q995 28 991 25V23Q993 20 997 16Q1000 12 1004 8Q1007 5 1009 4H1011Q1015 7 1019 9Q1022 12 1024 15Q1026 12 1029 9Q1032 6 1035 3Q1037 1 1038 0H1040Q1048 5 1052 9Q1056 13 1056 17Q1056 24 1040 36H1038Q1035 32 1031 30Q1028 27 1025 24Q1022 31 1010 39ZM966 185Q963 185 963 182Q963 180 966 175Q968 170 974 163Q979 157 985 151Q989 146 997 141Q1005 135 1016 129Q1024 124 1029 120Q1034 116 1034 111Q1034 108 1032 105Q1026 109 1020 109Q1013 109 1009 105Q1004 101 1004 95Q1004 92 1005 89Q1006 85 1008 82L1014 69Q1018 61 1026 61Q1034 61 1039 66Q1043 71 1045 78Q1047 86 1047 94Q1047 110 1040 122Q1032 134 1015 144Q1004 150 998 155Q991 159 987 162Q983 166 980 170Q977 173 974 179Q971 185 966 185ZM1162 265Q1158 261 1154 257Q1149 253 1145 250V248Q1147 246 1151 242Q1154 237 1158 234Q1161 230 1163 229H1165Q1174 235 1177 239Q1180 243 1180 246Q1180 253 1164 265ZM1139 359Q1124 359 1113 352Q1101 346 1095 334Q1089 323 1089 307Q1089 289 1093 270Q1097 251 1108 229L1114 231Q1102 259 1102 278Q1102 291 1106 300Q1110 309 1117 314Q1124 319 1132 321Q1141 323 1149 323Q1168 323 1181 316Q1194 310 1203 300Q1211 291 1215 280Q1219 268 1219 246Q1219 242 1219 239Q1219 235 1219 232Q1219 223 1220 215Q1222 206 1224 197Q1227 188 1232 177L1236 178Q1235 183 1235 205Q1234 227 1232 245Q1230 263 1225 276Q1216 306 1203 324Q1189 342 1173 350Q1157 359 1139 359ZM1280 270 1276 269Q1277 265 1278 255Q1279 245 1279 230L1281 182Q1282 173 1282 167Q1283 160 1284 153Q1286 146 1289 138Q1292 129 1298 117L1302 118Q1301 122 1300 132Q1298 142 1297 159L1294 215Q1293 228 1290 242Q1287 255 1280 270ZM1313 298 1312 293Q1318 290 1324 285Q1331 281 1338 276Q1344 271 1350 266Q1356 262 1359 259Q1362 255 1365 252Q1367 248 1369 244Q1375 232 1381 227Q1386 221 1394 218Q1398 216 1401 215Q1404 215 1405 215Q1408 215 1408 220Q1408 224 1405 228Q1402 231 1399 232Q1392 234 1388 237Q1384 239 1381 242Q1378 245 1376 249Q1373 253 1370 261Q1367 269 1363 275Q1360 281 1357 285Q1353 287 1347 289Q1341 291 1334 293Q1328 295 1322 296Q1316 297 1313 298ZM1389 317Q1385 313 1381 309Q1377 306 1373 302V301Q1375 298 1378 294Q1382 290 1385 286Q1389 282 1390 282H1392Q1397 285 1400 287Q1404 290 1406 293Q1409 288 1414 284Q1418 279 1420 278H1421Q1429 283 1433 287Q1437 291 1437 295Q1437 302 1421 314H1419Q1413 307 1407 302Q1404 308 1391 317ZM1372 251Q1369 251 1369 248Q1369 246 1371 241Q1373 237 1378 229Q1381 224 1386 219Q1389 216 1393 214Q1398 211 1404 207Q1408 205 1410 202Q1413 198 1414 192L1420 193Q1417 208 1412 219Q1407 229 1396 234Q1387 237 1383 241Q1378 244 1376 249Q1375 251 1372 251ZM1456 270 1452 269Q1453 265 1454 255Q1455 245 1456 230L1457 182Q1458 173 1458 167Q1459 160 1460 153Q1462 146 1465 138Q1469 129 1474 117L1478 118Q1477 122 1476 132Q1475 142 1474 159L1470 215Q1469 228 1466 242Q1463 255 1456 270Z',w:1478,h:410};
/*  ten types of the centre of Persia. Nearly every variant follows one documented carpet.
   All of them are set out on one plan: the origin lies at S.x,S.y, its half size is always 162,
   the length of the carpet runs to the right (turned on an upright sheet), and the finest part lies about 165 to 330 from S.x. */
{
/* ---------------------------------------------------------------- the plan */
function*on(g,w,h,o,fn,up){g.save();let W=w,H=h,x=o.cx,y=o.cy;const tall=h>w;
 if(!up&&tall){g.transform(0,1,1,0,0,0);[W,H,x,y]=[h,w,y,x]}
 if(x>W/2+2){g.translate(W,0);g.scale(-1,1);x=W-x}
 const s=max(.5,o.L/162);g.scale(s,s);const S={W:W/s,H:H/s,x:x/s,y:y/s,tall,whole:o.whole};S.Q=max(S.y,S.H-S.y)+2;yield*fn(S);g.restore()}
/* a frame of the gallery shows a piece of the drawing; z brings some designs nearer in it, so that no bare ground is left */
const near=(o,z)=>z&&o.e<0&&o.L==72&&o.W==250?{...o,L:162*z}:o;
const at=(g,x,y,r,sx,sy,fn)=>{g.save();g.translate(x,y);if(r)g.rotate(r);if(sx!=1||sy!=1)g.scale(sx,sy);fn(g);g.restore()};
/* beyond the outer edge lies the same carpet again, turned over: nothing is ever empty on a wide sheet */
const twin=(g,S,E)=>{E-=13;if(E>=S.W-1)return;g.save();g.beginPath();g.rect(E,-1,S.W-E+2,S.H+2);g.clip();const M=g.getTransform();g.setTransform(M.multiply(new DOMMatrix([-1,0,0,1,2*E,0])).multiply(M.inverse()));g.drawImage(g.canvas,0,0);g.restore()};
/* a cell drawn knot by knot: u = size of one knot in units. This gives the stepped line of village looms */
const kc=(w,h,u,fn)=>cell(w,h,fn);
const mk=(w,h,u,fn)=>u?kc(w,h,u,fn):cell(w,h,fn);
/* the ground, with the bands of an uneven dye bath lying across the length */
const ground=(g,S,cols,p,o={})=>{if(cols.length<2){g.fillStyle=cols[0]}else{const G=g.createLinearGradient(o.x0??S.x+120,0,o.x1??S.x+360,0);cols.forEach((c,i)=>G.addColorStop(i/(cols.length-1),c));g.fillStyle=G}g.fillRect(-1,-1,S.W+2,S.H+2);
 const R=rng(o.seed||3);for(let x=-5;x<S.W;){const z=4+R()*R()*26;const lt=R()<.5;g.globalAlpha=(o.ab??.12)*R()*(lt?.4:1);g.fillStyle=lt?'#fff':'#000';g.fillRect(x,-1,z,S.H+2);x+=z}g.globalAlpha=1;const c=cols[cols.length>>1];if(o.un!==0)under(g,-1,-1,S.W+2,S.H+2,{t:T(c,.05),u:T(c,-.05)},o.seed||3,o.un??.5)};
/* ---------------------------------------------------------------- lines and shapes */
const pl=(g,q,close)=>{g.beginPath();q.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(close)g.closePath()};
const ln=(g,q,c,lw,k,e=1.2)=>{pl(g,q);g.lineJoin='miter';g.lineCap='butt';if(k){g.strokeStyle=k;g.lineWidth=lw+e;g.stroke()}g.strokeStyle=c;g.lineWidth=lw;g.stroke()};
const cv=(g,s,c,lw,k,e=1.2)=>{const P=new Path2D(s);g.lineCap='round';g.lineJoin='round';if(k){g.strokeStyle=k;g.lineWidth=lw+e;g.stroke(P)}g.strokeStyle=c;g.lineWidth=lw;g.stroke(P)};
const sh=(g,s,f,k,lw=1)=>{const P=new Path2D(s);g.lineJoin='round';if(k){g.strokeStyle=k;g.lineWidth=lw*2;g.stroke(P)}g.fillStyle=f;g.fill(P)};
const pg=(g,q,f,k,lw=1)=>{pl(g,q,1);g.lineJoin='miter';if(k){g.strokeStyle=k;g.lineWidth=lw*2;g.stroke()}if(f){g.fillStyle=f;g.fill()}};
const di=(g,x,y,a,b,f,k,lw=1)=>pg(g,[[x,y-b],[x+a,y],[x,y+b],[x-a,y]],f,k,lw);
const bx=(g,x,y,a,b,f,k,lw=1)=>pg(g,[[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]],f,k,lw);
const oc=(g,x,y,r,f,k,lw=1,c=.42)=>pg(g,[[-c,-1],[c,-1],[1,-c],[1,c],[c,1],[-c,1],[-1,c],[-1,-c]].map(([a,b])=>[x+a*r,y+b*r]),f,k,lw);
const ci=(g,x,y,r,f,k,lw=.8)=>{if(k)dot(g,x,y,r+lw,k);dot(g,x,y,r,f)};
const pe=(g,l,w,r0,c,k,lw=.9,s=ogee)=>{s(g,l,w,r0);ink(g,T(c,-.045),k,lw*2);if(l*K>12){s(g,l-.07*(l-r0),w*.72,r0+.1*(l-r0));g.fillStyle=c;g.fill()}if(l*K>26){s(g,l-.2*(l-r0),w*.34,r0+.3*(l-r0));g.fillStyle=T(c,.075);g.fill()}};
/* a sunflower: rings of petals, a disc, a seed. rings: [length, petals, colour, turn, shape] */
const sun=(g,x,y,r,rings,core,seed,k,lw)=>at(g,x,y,0,1,1,g=>{for(const[l,n,c,o=0,s=ogee]of rings)for(let i=0;i<n;i++){g.save();g.rotate((i+o)*TAU/n);pe(g,r*l,r*l*2.3/n,r*l*.2,c,k,lw,s);g.restore()}ci(g,0,0,r*.27,core,k);if(r*K>22)for(let i=0;i<8;i++)dot(g,cos(i*TAU/8)*r*.18,sin(i*TAU/8)*r*.18,r*.035,seed);dot(g,0,0,r*.1,seed)});
/* small daisy */
const da=(g,x,y,r,n,c,m,k,rot=0)=>{for(let i=0;i<n;i++)ci(g,x+cos(i*TAU/n+rot)*r*.6,y+sin(i*TAU/n+rot)*r*.6,r*.42,k,0);if(k)for(let i=0;i<n;i++)dot(g,x+cos(i*TAU/n+rot)*r*.6,y+sin(i*TAU/n+rot)*r*.6,r*.42-.5,c);else for(let i=0;i<n;i++)dot(g,x+cos(i*TAU/n+rot)*r*.6,y+sin(i*TAU/n+rot)*r*.6,r*.42,c);dot(g,x,y,r*.3,m)};
/* a long sickle leaf on a bent spine; tooth: saw edge outside; v: vein, w2: colour of its small flowers */
const sick=(g,x,y,l,rot,bend,w,f,k,o={})=>{const N=22,A=[],B=[],C=[];let X=0,Y=0;for(let i=0;i<=N;i++){const u=i/N,a=bend*(u-.35),m=w*sin(PI*u**(o.e||.72))*(1+(o.tooth&&i%2?o.tooth:0)),n=[-sin(a),cos(a)],q=w*sin(PI*u**(o.e||.72));A.push([X+n[0]*(bend>0?-m:-q),Y+n[1]*(bend>0?-m:-q)]);B.push([X+n[0]*(bend>0?q:m),Y+n[1]*(bend>0?q:m)]);C.push([X,Y]);X+=cos(a)*l/N;Y+=sin(a)*l/N}
 at(g,x,y,rot,1,1,g=>{pg(g,[...A,...[...B].reverse()],T(f,-.03),k,o.lw||1);const Z=bend>0?A:B;pl(g,[...Z,...[...C].reverse()],1);g.fillStyle=T(f,.045);g.fill();if(o.v)ln(g,C.slice(2,N-2),o.v,o.vw||.9);if(o.w2)for(let i=4;i<N-4;i+=4)da(g,C[i][0],C[i][1],min(3,w*.42),5,o.w2,o.v||k,0)})};
/* forked arabesque leaf (dehan-azhdari), opening along +x */
const fork=(g,x,y,l,rot,f,k,sy=1)=>at(g,x,y,rot,l/40,l/40*sy,g=>{sh(g,'M0 0C6-9 18-13 27-8C33-5 38-8 40-13C41-3 34 3 26 1C21 0 17 1 16 4C20 5 23 9 22 15C16 12 5 10 0 0Z',f,k,1);sh(g,'M4-1C10-7 18-9 25-5C20-4 12-3 4-1Z',T(f,.08))});
/* the turtle palmette and its kin, facing -y. c=[petals, inner, shield, heart, leaf] */
const fan=(g,x,y,r,rot,c,k,o={})=>at(g,x,y,rot,1,1,g=>{const n=o.n||9,sp=o.sp||2.5,b=r*.42;g.translate(0,b);
 if(c[4])for(const s of[-1,1]){sick(g,s*r*.05,r*.02,r*1.05,s>0?-.1:PI+.1,-s*1.5,r*.15,c[4],k,{v:T(c[4],.13)});sick(g,0,r*.05,r*.62,s>0?.45:PI-.45,-s*1.2,r*.1,T(c[4],-.05),k)}
 const ring=(l,m,col,w,z=0)=>{const id=[];for(let i=0;i<m;i++)id.push(i-(m-1)/2);id.sort((a,b)=>abs(b)-abs(a));for(const i of id){const t=i/((m-1)/2||1);g.save();g.rotate(-PI/2+t*sp/2);pe(g,r*l*(1-.3*t*t*(o.flat?0:1)),r*w,r*z,col,k);g.restore()}};
 ring(1.36,n,c[0],2.15/n);ring(.98,n-2,c[1],2.0/n);
 g.rotate(-PI/2);ogee(g,r*.8,r*.22,-r*.04);ink(g,c[2],k,1.8);ogee(g,r*.6,r*.12,r*.08);g.fillStyle=c[3];g.fill();if(r*K>30)for(const s of[-1,0,1])dot(g,r*(s?.38:.5),s*r*.1,r*.035,c[0]);ci(g,0,0,r*.1,c[0],k)});
/* an artichoke of scales, facing -y */
const arti=(g,x,y,r,rot,c,k,o={})=>at(g,x,y,rot,1,1,g=>{const L=[c[0],c[1],c[0],c[2],c[1]];if(c[4])for(const s of[-1,1])sick(g,0,r*.8,r*1.5,s>0?-.35:PI+.35,-s*1.7,r*.17,c[4],k,{v:T(c[4],.13)});
 for(let j=0;j<4;j++){const m=[7,6,5,3][j],z=[1.22,1.0,.8,.56][j];for(const i of[...Array(m).keys()].map(i=>i-(m-1)/2).sort((a,b)=>abs(b)-abs(a))){const t=i/((m-1)/2);g.save();g.translate(0,r*(.62-.05*j));g.rotate(-PI/2+t*(1.42-.12*j));pe(g,r*z*1.35*(1-.3*abs(t)),r*(1.5/m)*.62*z+r*.03,r*.05,L[j],k);g.restore()}}
 at(g,0,r*.5,-PI/2,1,1,g=>{ogee(g,r*.68,r*.15,0);ink(g,c[3],k,1.6);dot(g,r*.34,0,r*.06,c[0])});ci(g,0,r*.62,r*.1,c[0],k)});
/* ---------------------------------------------------------------- borders: stripes from the inner edge outwards.
   {w width, f ground, r repeat, n how many different cells, m mirrored in turn, u knot, fn(b,i)} */
function*bord(g,S,x,list,k){for(const q of list){g.fillStyle=k;g.fillRect(x-.7,-1,q.w+1.4,S.H+2);g.fillStyle=q.f;g.fillRect(x+.3,-1,q.w-.6,S.H+2);if(q.un)under(g,x+.3,0,q.w-.6,S.H,{t:T(q.f,.05),u:T(q.f,-.05)},4,q.un);
  if(q.fn){const n=q.n||1,c=[];for(let i=0;i<n;i++)c.push(mk(q.w,q.r,q.u,b=>q.fn(b,i)));const C=x+q.w/2,a=ceil(S.y/q.r)+1,z=ceil((S.H-S.y)/q.r)+1;for(let j=-a;j<=z;j++){const s=q.m&&j&1?-1:1;c[(abs(j)+(q.o||0))%n].lay(g,C,S.y+j*q.r,1,s)}yield}x+=q.w}
 return x}
/* small stripes in common use */
const bS=(w,f)=>({w,f}),
 bDot=(w,f,c,m,k,u,r=w*1.05)=>({w,f,r,n:c.length,u,fn:(b,i)=>{da(b,0,0,w*.36,6,c[i],m,k);b.fillStyle=T(f,.16);b.fillRect(-w*.32,r/2-.5,w*.64,1)}}),
 bVine=(w,f,s,c,m,k,u)=>({w,f,r:w*1.7,n:c.length,m:1,u,fn:(b,i)=>{const r=w*1.7;cv(b,`M0 ${-r/2}C${w*.42} ${-r/4} ${w*.42} ${r/4} 0 ${r/2}`,s,w*.075+.3,k,.6);da(b,-w*.06,0,w*.25,6,c[i],m,k);for(const z of[-1,1]){leaf(b,w*.2,z*r*.27,w*.36,z>0?2.4:-2.4,z*.5,{s,k},s);dot(b,w*.33,z*r*.12,w*.05,c[(i+1)%c.length])}}}),
 bBar=(w,c,k)=>({w,f:c[0],r:c.length*3.2,fn:b=>{const r=c.length*3.2;for(let j=-c.length;j<c.length*2;j++){pg(b,[[-w/2,-r/2+j*3.2],[w/2,-r/2+j*3.2-w*.7],[w/2,-r/2+(j+1)*3.2-w*.7],[-w/2,-r/2+(j+1)*3.2]],c[(j+c.length)%c.length])}}}),
 bZig=(w,f,c,u,r=w*1.3)=>({w,f,r,u,fn:b=>{ln(b,[[-w*.3,-r/2],[w*.3,0],[-w*.3,r/2]],c,max(1,w*.16));dot(b,-w*.22,0,w*.1,c);dot(b,w*.22,-r/2,w*.1,c);dot(b,w*.22,r/2,w*.1,c)}}),
 bSaw=(w,f,c,r=w)=>({w,f,r,fn:b=>pg(b,[[-w/2,-r/2],[w*.4,0],[-w/2,r/2]],c)});
const four4=(g,fn)=>{for(const a of[1,-1])for(const b of[1,-1]){g.save();g.scale(a,b);fn(g);g.restore()}};
const two=(g,fn)=>{for(const a of[1,-1]){g.save();g.scale(a,1);fn(g,a);g.restore()}};
/* ---------------------------------------------------------------- for the fifth carpets
   shown whole (S.whole) they have their border on four sides; on the plan they are the right-hand end of the same carpet */
function*sheet5(g,w,h,fn,up){g.save();let W=w,H=h;if(!up&&h>w){g.transform(0,1,1,0,0,0);[W,H]=[h,w]}const s=min(W/680,H/453);g.scale(s,s);yield*fn({W:W/s,H:H/s,x:W/s/2,y:H/s/2,whole:1});g.restore()}
/* the stripes of `bord`, laid round all four sides; q.co draws the corner */
function*rim(g,W,H,list,k){let o=0;for(const q of[...list].reverse()){const a=o+q.w,n=q.n||1,c=[];g.fillStyle=k;g.fillRect(o,o,W-2*o,H-2*o);g.fillStyle=q.f;g.fillRect(o+.5,o+.5,W-2*o-1,H-2*o-1);
  if(q.un){g.save();g.beginPath();g.rect(o+.5,o+.5,W-2*o-1,H-2*o-1);g.rect(a,a,W-2*a,H-2*a);g.clip('evenodd');under(g,o,o,W-2*o,H-2*o,{t:T(q.f,.05),u:T(q.f,-.05)},4,q.un);g.restore()}
  if(q.fn){for(let i=0;i<n;i++)c.push(mk(q.w,q.r,q.u,b=>q.fn(b,i)));const m=o+q.w/2;
   for(const[L,x,y,r]of[[H-2*a,W-m,H/2,0],[H-2*a,m,H/2,PI],[W-2*a,W/2,m,-PI/2],[W-2*a,W/2,H-m,PI/2]]){const N=max(1,2*round((L/q.r-1)/2)+1),z=L/N;at(g,x,y,r,1,1,g=>{for(let j=0;j<N;j++){const e=j-(N-1)/2;c[abs(e)%n].lay(g,0,e*z,1,(q.m&&abs(e)&1?-1:1)*z/q.r)}})}
   const co=mk(q.w,q.w,q.u,q.co||(b=>da(b,0,0,q.w*.36,8,q.cc||'#E8DCC0',k,k)));for(const a of[1,-1])for(const b of[1,-1])co.lay(g,W/2+a*(W/2-m),H/2+b*(H/2-m),a,b)}
  o=a;yield}
 return o}
/* motifs standing free: L=[cell,x,y,turn,half length,half width], given for one side of the long axis and mirrored to the other.
   Off the sheet the same field is carried on: turned over beyond its long edge, repeated beyond its end */
const strew=(g,L,P,ox,oy,b,rep)=>{for(let n=rep?floor((b[0]-ox)/(2*P.X))-1:0;n<=0;n++)for(const[c,x,y,f=1]of L)for(const s of y?[1,-1]:[1])for(const e of rep?[0,1]:[0]){const X=ox+x+n*2*P.X,Y=oy+s*(e?2*P.Y-y:y);if(X>b[0]-80&&X<b[2]+80&&Y>b[1]-80&&Y<b[3]+80)c.lay(g,X,Y,f,s*(e?-1:1))}};
/* small things for the gaps between the motifs: big and little cells, each where it touches nothing */
const crumbs=(L,P,seed,tries,big,small,rb=9,rs=5)=>{const R=rng(seed),A=[...L];let n=0;for(let t=0;t<tries;t++){const b=t<tries*.45,r=b?rb:rs,x=(R()*2-1)*(P.X-r-1);let y=R()*(P.Y-r-1);const q=R();if(y<r+1)y=0;if(A.some(l=>[-2*P.X,0,2*P.X].some(e=>abs(l[1]+e-x)<l[4]+r&&abs(l[2]-y)<l[5]+r)))continue;const c=b?big:small;A.push([c[q*c.length|0],x,y,n++&1?1:-1,r+1,r+1])}return A};
/* a cell whose top points back towards the middle of the carpet */
const upc=(w,h,u,fn)=>kc(h,w,u,g=>{g.rotate(-PI/2);fn(g)});
/* a closed outline from its right half, top to bottom */
const hp=q=>[...q,...[...q].reverse().map(([x,y])=>[-x,y])];
/* one outline inside the other */
const nest=(g,O,r,cols,k)=>cols.forEach(([z,c],i)=>pg(g,O.map(([x,y])=>[x*r*z,y*r*z]),c,k,i?.8:1.4));

/* ================================================================ Mahal */
const J='https://www.jozan.net/oriental-rugs-textiles/persian-rugs/';
const mahal=[
 /* rosettes in ranks on mid blue, ivory border */
 function*(g,S,p){const a=112,b=104,I=p.i,k=p.k,R='#A9452C',W='#7A2230',O='#B08A3C',N='#1F2D4A',u=1.25,ox=S.x+222;ground(g,S,[p.g],p,{un:.6});
  const net=kc(a,b,u,g=>four4(g,g=>{ln(g,[[0,0],[a*.13,-b*.2],[a*.3,-b*.24],[a*.37,-b*.38],[a/2,-b/2]],'#B98F62',1.5,k,1.4);
    ln(g,[[a*.3,-b*.24],[a*.42,-b*.16],[a*.42,-b*.05],[a*.5,-b*.05]],R,1.3,k,1.2);ln(g,[[a*.13,-b*.2],[a*.06,-b*.33],[0,-b*.41]],R,1.3,k,1.2);
    leaf(g,a*.2,-b*.24,15,-1.9,.8,p,p.s);leaf(g,a*.36,-b*.36,14,.5,-.8,p,N);leaf(g,a*.4,-b*.16,11,-.7,.6,p,O);
    da(g,a*.3,-b*.24,5.6,6,I,R,k);da(g,a*.18,-b*.4,4,5,O,k,k);dot(g,a*.46,-b*.27,1.6,I)}));yield;
  const lot=[[I,R,N,O,p.s],[R,I,O,N,N]].map(c=>kc(60,52,u,g=>fan(g,0,2,14.5,0,c,k,{n:7})));yield;
  const big=[[R,N,I,O],[W,O,I,N],[O,W,N,I],['#5B3A2A',I,R,O]].map(([A,B,C,D],i)=>kc(72,72,u,g=>{i%2?sun(g,0,0,25,[[1,12,A],[.72,12,B,.5],[.5,8,C]],D,k,k):sun(g,0,0,25,[[1,8,A],[.92,8,T(A,.09),.5],[.62,8,B],[.44,8,C,.5]],D,k,k)}));yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b))net.lay(g,x,y);yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){big[abs(j)%2].lay(g,x,y);big[2+abs(i+(i<0?1:0)+j)%2].lay(g,x+a/2,y+b/2);const c=lot[abs(i)%2];c.lay(g,x+a/2,y,1,i%2?1:-1);lot[1].lay(g,x,y+b/2,1,j%2?1:-1)}yield;
  const E=yield*bord(g,S,S.x+316,[bZig(7,'#D9C39A',R,u),bDot(15,R,[O,O,p.c],W,k,u),{w:66,f:I,r:37,n:4,u,un:.3,fn:(b,i)=>{b.save();if(i%2){const s=i==1?1:-1;sick(b,-s*21,9,46,s>0?-.75:PI+.75,s*1.5,6,p.s,k,{v:N,w2:I});da(b,s*20,13,4.4,6,O,R,k);da(b,-s*22,-9,4.4,6,p.g,I,k);dot(b,s*27,-13,1.6,R);b.restore();return}i?sun(b,0,0,20,[[1,8,'#8E8240'],[.7,8,O,.5],[.45,8,R]],N,I,k):sun(b,0,0,20,[[1,12,p.g],[.7,8,R],[.45,8,I]],N,O,k);for(const s of[-1,1]){dot(b,s*27,-6,1.8,O);dot(b,s*27,6,1.8,R)}b.restore()}},bDot(15,R,[O,p.c,O],W,k,u),bZig(7,'#D9C39A',R,u),bS(26,'#34507A')],k);twin(g,S,E)},
 /* the snowflake rosettes and the antlers of ivory on rust red */
 function*(g,S,p){const a=176,b=150,I='#DDBE8C',V=p.i,k=p.k,N=p.b,u=1.35,ox=S.x+236;ground(g,S,[p.g],p,{un:.6,ab:.16});
  const net=kc(a,b,u,g=>{four4(g,g=>{ln(g,[[14,-14],[34,-34],[34,-50],[50,-60],[a/2,-b/2]],I,3.4,k,2);ln(g,[[34,-34],[56,-34],[68,-22],[68,-8]],I,3,k,2);ln(g,[[20,0],[54,0],[66,-9]],I,2.4,k,2);
     ln(g,[[34,-50],[22,-60],[8,-60]],I,2.4,k,2);ln(g,[[44,-34],[44,-22]],I,2.2,k,1.6);ln(g,[[56,-34],[64,-44],[76,-44]],I,2.2,k,1.6);ln(g,[[50,-60],[50,-72]],I,2.2,k,1.6);
     leaf(g,28,-17,20,.1,.7,p,p.s);leaf(g,16,-28,22,-1.75,-.7,p,p.t2);leaf(g,60,-52,18,.6,.8,p,p.s);leaf(g,20,-48,14,-2.4,.7,p,'#3E4A2A');
     fan(g,44,-15,8,PI,[p.c,I,N,V],k,{n:5});da(g,78,-34,4.6,6,'#D08A78',N,k);da(g,8,-46,4,5,'#D08A78',k,k);da(g,50,-46,5,6,p.c,V,k);di(g,74,-58,3.4,4.6,V,k);di(g,30,-68,3,4,p.c,k)});
     two(g,g=>{di(g,a/2,0,13,18,N,k,1.2);di(g,a/2,0,9,13,V);di(g,a/2,0,5.5,8.5,p.g);di(g,a/2,0,2.6,4,N)});
     for(const s of[-1,1])da(g,0,s*b*.4,6,6,V,p.c,k)});yield;
  const big=kc(80,80,u,g=>{for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);pg(g,[[8,-3],[25,-3],[25,-8.5],[31,-8.5],[36,0],[31,8.5],[25,8.5],[25,3],[8,3]],i%2?V:I,k,1.6);di(g,29,0,3,3.4,i%2?p.c:p.g);g.restore()}
     oc(g,0,0,22,k);oc(g,0,0,20,V);sun(g,0,0,18,[[1,8,N],[.7,8,V,.5]],p.g,V,k)});
  const sm=[N,p.t2].map(c=>kc(50,50,u,g=>{sun(g,0,0,20,[[1,8,V],[.75,8,c,.5],[.5,8,p.c]],p.g,V,k)}));yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b))net.lay(g,x,y);yield;for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){big.lay(g,x,y);sm[abs(j)%2].lay(g,x+a/2,y+b/2)}yield;
  const E=yield*bord(g,S,S.x+346,[bZig(7,I,p.g,u),bVine(13,p.g,I,[V,p.c],N,k,u),{w:70,f:N,r:46,n:3,u,un:.4,fn:(b,i)=>{const c=[[p.g,V],[I,p.c],[p.c,V]][i];for(const s of[-1,1]){sick(b,s*7,-17,42,s>0?.35:PI-.35,s*2.5,4.6,i%2?V:p.t2,k,{v:p.g});da(b,s*28,-15,4,5,p.g,V,k)}sun(b,0,3,15,[[1,10,c[0]],[.68,8,c[1],.5]],N,p.t2,k);di(b,0,-21,3,4,p.t2,k)}},bVine(13,I,p.g,[N,p.c],p.g,k,u),bZig(6,p.g,V,u),bS(26,N)],k);twin(g,S,E)},
 /* sickle leaves swinging round square rosettes on black-navy */
 function*(g,S,p){const a=136,b=172,k=p.k,V=p.i,R=p.b,u=1.2,ox=S.x+230,GO='#B98F45';ground(g,S,[p.g],p,{un:.8});
  const Z=kc(a*2.1,b*1.9,u,g=>{four4(g,g=>{cv(g,`M0-26C12-46 34-50 44-36C52-24 44-12 34-16M44-36C52-54 62-62 ${a/2}-${b/2-14}M22-45C18-58 10-66 0-68`,V,1.3,0);
      for(const[x,y]of[[30,-47],[52,-50],[46,-20],[12,-58],[60,-66]])da(g,x,y,3.4,5,x%4?'#C98A94':'#A87FB4',V,k);leaf(g,10,-62,12,-.4,.6,p,p.s);leaf(g,58,-58,12,-.2,.7,p,p.s);dot(g,38,-14,1.5,V);dot(g,56,-36,1.5,V)});
     // four pairs: opposite leaves swing the same way, so the wheel turns
     for(const e of[0,1])at(g,0,0,e*PI,1,1,g=>{sick(g,27,-24,78,1.05,1.75,8.5,'#A8532E',k,{v:GO,w2:V,tooth:.22});sick(g,-30,-16,74,-1.35,1.85,7.5,p.c,k,{v:V,w2:R,tooth:.22});sick(g,-14,-40,50,-.4,1.3,5.5,p.s,k,{v:GO,tooth:.22})});
     two(g,g=>{da(g,a/2,0,7,8,'#C98A94',GO,k);da(g,a/2,-17,4,5,p.s,V,k);da(g,a/2,17,4,5,p.s,V,k)})});yield;
  const sq=[[V,R,p.g,GO],[R,V,p.c,GO]].map(([A,B,C,D],e)=>kc(64,64,u,g=>{if(e){bx(g,0,0,24,24,B,k);bx(g,0,0,21,21,k);bx(g,0,0,20,20,A)}sun(g,0,0,e?18:27,[[1,e?8:12,e?B:A],[.74,8,e?A:B,.5],[.5,8,D]],C,A,k);if(e)four4(g,g=>di(g,16,-16,3,3,D,k))}));
  const pal=kc(160,120,u,g=>{for(const s of[-1,1])sick(g,s*4,27,62,s>0?.15:PI-.15,-s*2.5,6,R,k,{v:V,tooth:.2});fan(g,0,-2,20,0,[GO,'#C98A94',p.g,R,0],k,{n:9})});yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b))Z.lay(g,x,y);yield;for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){sq[abs(i)%2].lay(g,x,y);pal.lay(g,x+a/2,y+b/2,1,j<0?1:-1)}yield;
  const zig=bZig(11,V,k,u,9),E=yield*bord(g,S,S.x+342,[bS(4,R),zig,{w:50,f:R,r:36,n:5,m:1,u,un:.4,fn:(b,i)=>{ln(b,[[-19,-18],[-19,-6],[19,6],[19,18]],p.s,2,k,1.4);for(const[x,y]of[[-19,-12],[-10,-3],[10,3],[19,12]])dot(b,x,y,1.1,V);const c=['#D08A98',p.c,'#9A9450',V,GO][i];di(b,0,0,15,15.5,c,k,1.4);di(b,0,0,10,10.5,T(c,-.1),k,.8);di(b,0,0,6,6.5,V);di(b,0,0,2.8,3,R);for(const s of[-1,1]){di(b,s*15,0,4,4,p.g);dot(b,s*21,s*14,2,GO)}}},zig,bS(4,R),bS(34,p.g)],k);twin(g,S,E)},
 /* the medallion cut like a fruit, in a garden of upright trees */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,W='#6E1B26',u=1.2,GO=p.t2,BX=S.x+352;ground(g,S,[p.g],p,{un:.7});
  const tree=[0,1].map(e=>kc(140,66,u,g=>{g.rotate(PI/2);const st=[p.s,'#A0708F'][e];ln(g,[[0,62],[0,-44]],st,2.2,k,1.6);for(const[y,l]of[[44,18],[21,25],[-3,21],[-24,13]])two(g,(g,s)=>{ln(g,[[0,y],[l,y],[l,y-6]],e?p.s:'#C2543F',1.8,k,1.5);da(g,l,y-10,6.4,6,[p.a,'#D9A0A0',V,GO][(y+l+e*3)&3],R,k);leaf(g,l*.45,y,12,-1.1,.5,p,p.s);leaf(g,l*.6,y,8,.9,-.5,p,GO)});
     e?sun(g,0,-50,13,[[1,12,'#D8742F'],[.65,8,GO,.5]],W,V,k):fan(g,0,-48,12,0,[p.a,V,R,GO,0],k,{n:7})}));yield;
  for(let j=-5;j<6;j++)for(let i=0;i<8;i++)tree[abs(j)%2].lay(g,S.x+256+i*128+(j&1?0:30),S.y+j*58,1,1);yield;
  // corners: red, cream arabesque
  const C=kc(150,128,u,g=>{g.translate(-75,-64);const O=[[0,0],[142,0],[136,14],[122,17],[116,30],[100,34],[94,50],[78,54],[70,70],[52,74],[44,90],[26,94],[18,110],[0,118]];pg(g,O,V,k,1.6);pg(g,O.map(([x,y])=>[x*.93,y*.93]),R,k,1);// one spray out of the angle: a palmette, and a flowering branch along either side
     cv(g,'M22 20C40 10 54 26 72 20S100 8 116 9M20 22C10 40 24 52 18 68S8 88 9 102M50 20C54 32 62 34 60 42M20 48C32 52 34 58 42 58',V,2,k,1.4);for(const[x,y,l,r,b]of[[60,22,17,-.6,.7],[84,17,17,.7,-.6],[100,10,14,.5,-.6],[40,16,15,-.5,.7],[54,30,13,2.2,.6],[20,38,15,2.2,-.7],[20,62,16,.7,.7],[15,80,16,2.0,-.6],[10,94,13,.9,.6],[32,54,12,-.5,.6]])leaf(g,x,y,l,r,b,p,p.s);
     fan(g,27,24,12.5,2.36,[p.a,V,W,GO,p.s],k,{n:9});for(const[x,y,r,c]of[[72,19,8,p.c],[18,68,7.4,p.c],[59,43,6.4,GO],[42,59,6.4,GO],[98,12,5.6,p.a],[10,92,5.6,p.a],[117,8,4,V],[9,104,4,V]])da(g,x,y,r,8,c,c==V?p.c:V,k)});
  for(const s of[-1,1])C.lay(g,BX-75,S.y+s*(S.Q-62),-1,-s);yield;
  // the medallion
  const Rm=214,O=polar(Rm,t=>.94+.06*abs(cos(t*9))**.6);g.save();g.translate(S.x,S.y);
  for(const s of[-1,1])at(g,s*(Rm+20),0,s*PI/2,1,1,g=>fan(g,0,0,17,0,[R,V,W,GO,p.s],k,{n:9}));
  bands(g,O,[[13,k],[11,V],[5,k],[3.4,GO]]);trace(g,O);g.fillStyle=W;g.fill();g.save();g.clip();under(g,-Rm,-Rm,2*Rm,2*Rm,{t:R,u:k},3,.7);g.restore();yield;
  const lob=cell(170,84,g=>{g.translate(-130,0);ogee(g,207,26,60);ink(g,V,k,5);ogee(g,203,22.5,64);g.fillStyle=R;g.fill();cv(g,'M92 0L186 0M120 0C126-14 140-16 146-9M120 0C126 14 140 16 146 9M152 0C158-9 166-11 172-7M152 0C158 9 166 11 172 7',p.s,1.3,k,.9);for(const[x,y,r]of[[148,-9,5.4],[148,9,5.4],[174,-7,3.8],[174,7,3.8],[128,-15,3.4],[128,15,3.4]])da(g,x,y,r,6,x>160?p.a:V,p.c,k);at(g,186,0,PI/2,1,1,g=>fan(g,0,0,8,0,[p.c,V,W,GO],k,{n:5}));sun(g,160,0,6.5,[[1,8,GO],[.6,6,V]],W,V,k)});
  const rnd=cell(60,60,g=>{ci(g,0,0,21,V,k,1.4);ci(g,0,0,18,W,k);sun(g,0,0,12.5,[[1,8,p.a],[.62,8,V,.5]],p.c,V,k);for(let i=0;i<8;i++){const t=(i+.5)*TAU/8;leaf(g,cos(t)*9,sin(t)*9,8,t,.2,p,p.s)}});yield;
  for(let i=0;i<12;i++)at(g,0,0,(i+.5)*TAU/12,1,1,g=>rnd.lay(g,Rm*.855,0));for(let i=0;i<12;i++)at(g,0,0,i*TAU/12,1,1,g=>lob.lay(g,130,0));
  sun(g,0,0,64,[[1,12,V],[.8,12,R,.5],[.6,8,p.c]],W,GO,k);g.restore();yield;
  const E=yield*bord(g,S,BX,[bDot(11,'#B98A3C',['#6B2A1E'],V,0,u,9),{w:68,f:'#B8432F',r:78,n:1,u,un:.4,fn:b=>{fan(b,0,-2,20,0,[p.a,p.c,p.g,GO,V],k,{n:11,sp:2.9});for(const e of[-1,1])for(const s of[-1,1]){sick(b,s*2,e*39,31,s>0?-e*.55:PI+e*.55,-s*e*1.4,4.4,s*e>0?p.s:p.a,k,{v:V});da(b,s*26,e*26,4.4,6,V,R,k)}da(b,0,-39,5.5,8,GO,W,k);da(b,0,39,5.5,8,GO,W,k)}},bDot(11,'#B98A3C',['#6B2A1E'],V,0,u,9),bS(40,p.g)],k);twin(g,S,E)},
 /* many-coloured palmettes and shields, packed on navy */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,MU=p.t2,OL=p.s,SA='#DE8F78',PB=p.c,LI='#A890B4',N=p.g,u=1.05,P={X:256,Y:142.5};
  const shield=hp([[0,-.78],[.16,-.78],[.2,-.56],[.44,-.56],[.5,-.72],[.68,-.66],[.68,-.4],[1,-.34],[1,.08],[.8,.14],[.78,.36],[.5,.4],[.46,.64],[.18,.6],[.14,.78],[0,.78]]),fanO=hp([[0,-.78],[.18,-.62],[.34,-.74],[.5,-.52],[.7,-.56],[.78,-.32],[1,-.26],[.95,.05],[.7,.2],[.5,.42],[.22,.45],[0,.62]]),star=hp([[0,-1],[.16,-.72],[.42,-.82],[.42,-.5],[.8,-.52],[.66,-.2],[1,0],[.66,.22],[.78,.54],[.42,.5],[.4,.84],[.16,.72],[0,.96]]),
   flame=hp([[0,-1.2],[.2,-.92],[.5,-.86],[.55,-.55],[.86,-.5],[.8,-.1],[1,.15],[.66,.36],[.62,.66],[.3,.7],[.2,1],[0,.9]]),mush=hp([[0,-.76],[.3,-.76],[.36,-.6],[.7,-.6],[.8,-.35],[1,-.3],[1,.15],[.72,.2],[.66,.42],[.4,.42],[.36,.64],[0,.64]]),oval=hp([[0,-.56],[.5,-.56],[.6,-.4],[.9,-.35],[1,0],[.9,.35],[.6,.4],[.5,.56],[0,.56]]);
  const bead=(g,O,r,st,c)=>along(O.map(([x,y])=>[x*r,y*r]),st,(x,y)=>dot(g,x,y,.95,c));
  // arms like claws, stretched sideways
  const claw=(g,r,c)=>two(g,g=>cv(g,`M${r*.62} ${-r*.34}C${r*.86} ${-r*.98} ${r*1.42} ${-r*.92} ${r*1.36} ${-r*.42}C${r*1.32} ${-r*.2} ${r*1.08} ${-r*.26} ${r*1.12} ${-r*.46}M${r*.62} ${r*.3}C${r*.86} ${r*.84} ${r*1.42} ${r*.86} ${r*1.36} ${r*.4}C${r*1.3} ${r*.2} ${r*1.08} ${r*.26} ${r*1.12} ${r*.44}M${r*.9} 0L${r*1.42} 0`,c,r*.17,k,2.4));
  // the heart of a shield: a small flame between two leaves
  const seed=(g,r,c,v,l)=>{two(g,g=>pg(g,[[r*.1,r*.3],[r*.3,r*.02],[r*.56,-r*.14],[r*.5,r*.14],[r*.3,r*.3]],l,k,.8));nest(g,flame,r*.33,[[1,c],[.45,v]],k)};
  const M=(w,h,fn)=>upc(w,h,u,fn),CL=(a,b,c)=>M(66,48,g=>{claw(g,20,V);nest(g,shield,19,[[1,a],[.76,b]],k);bead(g,shield,16.6,6,V);seed(g,19,c,V,a)}),
   RS=(a,b,c,d)=>M(56,42,g=>{nest(g,shield,24,[[1,a],[.8,b],[.66,c]],k);bead(g,shield,21.6,6.4,V);seed(g,22,d,V,b)}),FA=(a,b,c,r=16)=>M(42,38,g=>{nest(g,fanO,r,[[1,a],[.68,b],[.4,c]],k);for(const s of[-1,0,1])ln(g,[[s*r*.24,-r*.12],[s*r*.5,-r*.5+abs(s)*2]],k,.8);dot(g,0,r*.06,1.7,V)}),
   ST=(a,b,c,d,r=19)=>M(48,48,g=>{nest(g,star,r,[[1,a],[.66,b],[.48,c],[.24,d]],k);for(let i=0;i<8;i++)dot(g,sin(i*PI/4)*r*.74,-cos(i*PI/4)*r*.74,1.1,V)}),MS=(a,b,c,d,arm)=>M(76,48,g=>{if(arm)two(g,g=>cv(g,'M22-6C30-20 36-10 33-3M22 4C30 16 36 8 34 2',a,3,k,2));nest(g,mush,26,[[1,a],[.78,b],[.62,c]],k);bead(g,mush,23.2,7,k);seed(g,25,d,V,b)}),
   FL=(a,b,c,d)=>M(52,66,g=>{nest(g,flame,23,[[1,a],[.72,b]],k);bead(g,flame,20,7.4,V);for(const s of[-1,1])for(const e of[-.95,-.3])pg(g,[[0,8],[s*11*cos(e),8+13*sin(e)],[s*7*cos(e+.6),8+8*sin(e+.6)]],V,k,.7);nest(g,flame,9.5,[[1,c],[.55,d]],k)}),OV=(a,b,c,r=13)=>M(34,26,g=>{nest(g,oval,r,[[1,a],[.7,b],[.36,c]],k)});
  const cart=M(60,34,g=>{two(g,g=>{cv(g,'M14 0L24 0M18-5C24-12 28-6 25-3M18 5C24 12 28 6 25 3',MU,2.6,k,2)});nest(g,oval,17,[[1,MU],[.72,k],[.56,V],[.3,R]],k)});yield;
  const c1=CL(SA,N,MU),c2=CL(PB,N,R),c3=CL(OL,MU,R),r1=RS(R,N,PB,R),r2=RS(R,V,MU,R),f1=FA(PB,N,MU),f2=FA(SA,R,MU),f3=FA(R,PB,MU,17),f4=FA(LI,V,R,17);yield;
  const s1=ST(R,N,PB,MU),s2=ST(R,SA,MU,N),m1=MS(MU,V,OL,R,1),m2=MS(OL,MU,OL,R),m3=MS(MU,OL,MU,R),l1=FL(PB,OL,MU,R),l2=FL(R,SA,R,MU),lo=M(44,46,g=>{nest(g,flame,17,[[1,SA],[.7,MU],[.42,R]],k);for(const s of[-1,0,1])ln(g,[[s*6,16],[s*8,21-abs(s)]],R,2,k,1)});yield;
  const o1=OV(PB,N,MU),o2=OV(MU,R,V),o3=OV(SA,OL,V,14),q1=RS(SA,N,LI,V),q2=OV(MU,OL,V,14);
  const items=[[l1,-226,0,1,28,24],[c1,-138,0,1,17,30],[o1,-58,0,1,9,14],[cart,0,0,1,12,27],[q2,72,0,1,9,15],[m3,134,0,1,18,26],[l2,212,0,-1,28,24],
   [m1,-203,61,1,18,36],[r1,-194,117,1,16,23],[c2,-156,92,1,17,29],[f1,-177,22,1,12,17],[s1,-98,27,1,20,20],[lo,-114,67,1,19,18],[r2,-122,117,1,16,23],[m2,-77,115,1,18,26],[c2,-58,53,1,17,29],[o1,-30,25,1,8,13],[s2,-36,120,1,20,20],
   [s2,0,49,1,20,20],[q1,-1,92,1,15,22],[o2,1,126,1,8,13],[f1,34,22,1,12,17],[f4,40,60,1,13,17],[c1,76,51,1,17,29],[m2,80,115,1,18,26],[s1,39,117,1,20,20],
   [f3,106,22,1,13,17],[f2,113,62,1,13,17],[m1,130,111,1,18,31],[s2,154,64,1,20,20],[o3,166,0,1,9,15],[f2,176,28,1,13,17],[r2,178,114,1,16,23],[c3,199,64,1,17,29],[f4,214,105,1,13,17],[s1,232,55,-1,19,20],[f2,-236,110,1,13,17],[o3,-234,42,1,8,15],[r1,238,121,1,15,20]];
  const big=[[R,MU],[MU,OL],[SA,R],[OL,V],[PB,R],[LI,MU]].flatMap(([a,b],i)=>[M(20,20,g=>i&1?(di(g,0,0,7,8,a,k,1.1),di(g,0,0,4,4.6,b,k,.6),dot(g,0,0,1.2,V)):sun(g,0,0,8,[[1,8,a]],b,V,k)),M(20,20,g=>{ln(g,[[0,8],[0,-2]],OL,1.6,k,1);for(const s of[-1,1])pg(g,[[0,5],[s*7,0],[s*6,5]],i&1?OL:PB,k,.8);pg(g,[[0,-8],[4.5,-3],[0,1],[-4.5,-3]],a,k,1);dot(g,0,-3.4,1.3,b)})]),
   small=[R,MU,V,SA,PB,OL].map((a,i)=>M(12,12,g=>i%3==2?(bx(g,0,0,3.6,1.1,a,k,.7),bx(g,0,0,1.1,3.6,a)):i%3?da(g,0,0,3.8,4,a,k,k):di(g,0,0,3.4,4.2,a,k,.9)));yield;
  const L=crumbs(items,P,11,9000,big,small,7.4,3.4);yield;
  const list=w=>{const gd=v=>({w:w*.2,f:'#C98A34',r:w*.17,n:2,u,co:b=>di(b,0,0,w*.06,w*.06,R,k,.8),fn:(b,i)=>{i?di(b,0,0,w*.045,w*.04,'#6B3A1E'):(bx(b,-w*.02,0,w*.04,w*.022,'#6B3A1E'),dot(b,w*.05,0,w*.016,V))}}),lf=(b,s,e)=>{cv(b,`M0 ${-e*w*.45}C${s*w*.3} ${-e*w*.4} ${s*w*.42} ${-e*w*.1} ${s*w*.3} ${e*w*.1}S${s*w*.12} ${e*w*.38} 0 ${e*w*.45}`,'#E6C9A0',w*.026+.5,k,1)};
     const olive=b=>{sun(b,0,0,w*.37,[[1,8,OL],[.8,8,MU,.5],[.5,8,OL]],R,V,k)};
     return[gd(),{w,f:R,r:w*.9,n:4,u,un:.4,co:olive,fn:(b,i)=>{lf(b,i&2?-1:1,1);for(const e of[-1,1])for(const s of[-1,1]){da(b,s*w*.37,e*w*.3,w*.055,5,s*e>0?MU:PB,k,k);pg(b,[[s*w*.16,e*w*.4],[s*w*.3,e*w*.42],[s*w*.22,e*w*.33]],OL,k,.7)}
       if(i&1){b.save();b.rotate(i==1?PI/2:-PI/2);nest(b,shield,w*.36,[[1,i==1?MU:PB],[.76,N]],k);bead(b,shield,w*.315,w*.12,V);seed(b,w*.36,i==1?PB:MU,R,OL);b.restore()}else olive(b)}},gd(),bS(w*.4,N)]};
  if(S.whole){const W=yield*rim(g,S.W,S.H,list(46.6),k);g.save();g.beginPath();g.rect(W,W,S.W-2*W,S.H-2*W);g.clip();ground(g,S,[p.g,'#22405C',p.g],p,{un:.6,x0:0,x1:S.W});yield;strew(g,L,P,S.W/2,S.H/2,[0,0,S.W,S.H]);g.restore();yield;return}
  const BX=S.x+334;ground(g,S,[p.g,'#22405C',p.g],p,{un:.6});yield;strew(g,L,P,BX-P.X,S.y,[0,0,S.W,S.H],1);yield;const E=yield*bord(g,S,BX,list(64),k);twin(g,S,E)},
];
designs['mahal']={fa:'محال',en:'Mahal',from:'Villages around Arak',type:'mahal',like:Array(5).fill(J+'mahal-rugs/'),tone:['blue','red','navy','navy','navy'],
 dyes:[{k:'#141A2A',f:'#22375A',g:'#4E6A92',t:'#6482A8',u:'#3C567C',d:'#1F2D4A',a:'#E8DCC0',b:'#A9452C',c:'#6E93B8',s:'#83793F',t2:'#C2923F',i:'#E8DCC0'},
  {k:'#1A1012',f:'#6E2418',g:'#A9452F',t:'#BC5A42',u:'#8E3422',d:'#1C2333',a:'#DDBE8C',b:'#1C2333',c:'#5E83A8',s:'#6C7A42',t2:'#B99A48',i:'#EADFC4'},
  {k:'#07070F',f:'#15162C',g:'#1B1D3A',t:'#2C3158',u:'#101124',d:'#0E0F20',a:'#E4D3AE',b:'#B23A38',c:'#5B82AE',s:'#7F8444',t2:'#C2923F',i:'#EADDBF'},
  {k:'#0A1320',f:'#15334A',g:'#1B4059',t:'#2C5A74',u:'#123046',d:'#0E2436',a:'#7FA9C2',b:'#A5342C',c:'#3E6E96',s:'#6F8A4C',t2:'#D6A544',i:'#EBDDBC'},
  {k:'#0C1420',f:'#1D3350',g:'#1D3350',t:'#2E4A6C',u:'#14253C',d:'#14253C',a:'#DE8F78',b:'#D24A35',c:'#9DB8C4',s:'#7B7A2E',t2:'#D09A35',i:'#EADDC0'}],
 draw:function*(g,w,h,p,o){yield*(o.v==4&&o.full?sheet5(g,w,h,S=>mahal[4](g,S,p)):on(g,w,h,o,S=>mahal[o.v](g,S,p)))}};
/* a closed outline from its first quarter, given from the x axis to the y axis */
const quad=q=>{const f=(a,b)=>q.map(([x,y])=>[x*a,y*b]);return[...f(1,1),...f(-1,1).reverse(),...f(-1,-1),...f(1,-1).reverse()]};
/* a square rosette with lobes and a lozenge heart */
const sqr=(g,x,y,r,c,k)=>at(g,x,y,0,1,1,g=>{const O=f=>polar(r*f,t=>(.8+.2*abs(sin(t*2))**1.4)*(.93+.07*abs(cos(t*8))**.6),96);pg(g,O(1),c[0],k,1.1);pg(g,O(.8),T(c[0],.06));for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2+PI/4);pe(g,r*.84,r*.17,r*.2,c[1],k,.7);g.restore();g.save();g.rotate(i*PI/2);pe(g,r*.66,r*.13,r*.2,c[2],k,.7);g.restore()}di(g,0,0,r*.36,r*.36,c[3],k);di(g,0,0,r*.22,r*.22,c[1]);da(g,0,0,r*.14,4,c[2],c[3],0)});
/* a cluster of five-dot flowers on a stiff twig */
const twig=(g,q,c,f,m,k,lw=1.5)=>{ln(g,q,c,lw,k,1.2);const[x,y]=q[q.length-1];for(const[a,b]of[[0,0],[7,-3],[-6,-4],[1,-9]])da(g,x+a,y+b,3.4,5,f,m,k)};
/* ================================================================ Sultanabad */
const sult=[
 /* giant palmettes on shaded blue */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,Y=p.t2,BR='#6E4A34',u=1.1,ox=S.x+226,P=300;ground(g,S,['#46617F','#4F6D86','#5F7F8A','#75897F','#6B8582'],p,{un:.4,ab:.16,x0:S.x+80,x1:S.x+400});
  const H=kc(P+80,190,u,g=>{g.translate(0,-85);
    two(g,(g,s)=>{ln(g,[[6,84],[34,84],[34,34],[58,34],[58,14],[92,14],[92,-4]],BR,1.9,k,1.3);twig(g,[[34,34],[22,34],[22,22]],BR,'#D99A8C',R,k);
     // the upper figure between two palmettes: it fills the field up to the border
     ln(g,[[P/2,82],[P/2,120]],BR,1.9,k,1.3);for(const e of[-1,1])sick(g,P/2+e*4,104,30,e>0?.1:PI-.1,e*.9,5.5,p.s,k,{v:V,tooth:.3});sqr(g,P/2,130,17,['#D99A8C',V,R,Y],k);twig(g,[[58,34],[88,34],[88,24]],BR,'#D99A8C',R,k);ln(g,[[104,70],[118,70],[118,36],[P/2,36],[P/2,50]],'#B8786A',1.9,k,1.3);twig(g,[[118,70],[118,98],[128,98]],'#B8786A','#D99A8C',R,k);twig(g,[[62,96],[62,120],[74,120]],BR,'#E3B0A0',R,k);
      sick(g,48,112,54,-1.05,.5,8,BR,k,{v:'#B98F62',tooth:.35});sick(g,112,120,46,-2.2,.6,7,p.s,k,{v:V,tooth:.35});sick(g,108,16,34,.55,-.5,6,BR,k,{v:'#B98F62',tooth:.35});
      sqr(g,84,72,25,[Y,R,p.c,V],k);
      sun(g,P/2,64,18,[[1,8,p.s],[.86,8,V],[.5,8,R,.5]],p.g,V,k)});
    for(const s of[-1,1])for(const[a,l]of[[.35,58],[.95,52]])sick(g,s*10,140,l*1.15,s>0?-a:PI+a,-s*.9,9,p.s,k,{v:Y,tooth:.3});
    fan(g,0,96,37,0,[R,'#E0C9A0',T(R,-.1),Y,0],k,{n:11,sp:2.8})});yield;
  for(let i=-1;i<4;i++)for(const s of[-1,1])H.lay(g,ox+i*P,S.y+s*103,1,s);yield;
  const ax=kc(P,60,u,g=>{const O=polar(24,t=>.88+.12*abs(cos(t*8)),72);bands(g,O,[[3.4,k],[1.8,p.s]]);along(O,9,(x,y,a,i)=>da(g,x,y,2.8,5,i%2?V:'#D99A8C',R,k));sqr(g,0,0,15,['#D99A8C',V,R,Y],k);
    two(g,g=>{const C=quad([[27,0],[24,5],[17,8],[14,12],[0,12]]);at(g,92,0,0,1,1,g=>{pg(g,C,'#E0CBA4',k,1.3);pg(g,C.map(([x,y])=>[x*.76,y*.7]),T(R,.02),k,.6);da(g,0,0,6,8,Y,V,k);da(g,12,0,3.4,5,V,R,0);da(g,-12,0,3.4,5,V,R,0)});ln(g,[[118,0],[140,0]],BR,1.8,k,1.2);ln(g,[[30,0],[62,0]],BR,1.8,k,1.2);da(g,46,0,4.4,6,Y,R,k);da(g,P/2,0,8,8,'#D99A8C',V,k)})});for(let i=-1;i<4;i++)ax.lay(g,ox+i*P,S.y);yield;
  const vg=bVine(12,V,k,[R,'#3A4A60'],V,0,u),E=yield*bord(g,S,S.x+348,[bS(3,R),vg,{w:72,f:R,r:44,n:2,u,un:.5,fn:(b,i)=>{ln(b,[[0,-22],[i?14:-14,-22],[i?14:-14,22],[0,22]],p.s,1.9,k,1.3);for(const s of[-1,1]){leaf(b,s*14,s*8,15,s>0?.3:PI+.3,.6,p,p.s);da(b,s*27,-14,4.2,5,'#D99A8C',V,k);leaf(b,s*30,16,12,s>0?-2.2:-.9,.5,p,Y)}if(i){ci(b,0,0,19,Y,k,1.2);sun(b,0,0,19,[[1,12,Y]],p.d,V,k);ci(b,0,0,10,p.d,k);da(b,0,0,6,6,V,R,0)}else sun(b,0,0,21,[[1,8,'#E3CFA8'],[.55,8,R,.5]],p.d,Y,k)}},vg,bS(3,R),bS(36,'#566F80')],k);twin(g,S,E)},
 /* the ivory vine net on madder, with fan palmettes and comma leaves */
 function*(g,S,p){const a=148,b=132,k=p.k,V='#EAD59C',u=1.05,ox=S.x+238;ground(g,S,[p.g],p,{un:.55});
  const net=kc(a*1.25,b*1.25,u,g=>{
     const oval=(X,Y)=>{cv(g,`M${X} ${Y-31}C${X+9} ${Y-24} ${X+15} ${Y-12} ${X+15} ${Y}C${X+15} ${Y+12} ${X+9} ${Y+24} ${X} ${Y+31}C${X-9} ${Y+24} ${X-15} ${Y+12} ${X-15} ${Y}C${X-15} ${Y-12} ${X-9} ${Y-24} ${X} ${Y-31}Z`,V,4,k,2);sun(g,X,Y,9,[[1,8,p.t2],[.65,8,p.i,.5]],p.c,p.b,k)};
     for(const s of[1])for(const t of[-1,1]){cv(g,`M0 ${t*31}C${s*14} ${t*35} ${s*24} ${t*26} ${s*37} ${t*33}S${s*60} ${t*39} ${s*a/2} ${t*(b/2-31)}`,V,4,k,2);da(g,s*37,t*33,5,6,'#D07A8A',V,k);leaf(g,s*37,t*31,10,-t*(s>0?1.2:1.9),.4,p,p.s);dot(g,s*14,t*24,1.4,V);dot(g,s*52,t*26,1.4,V)}
     oval(0,0);});yield;
  const pal=[[p.i,p.d,p.c,p.t2],[p.t2,'#D98E98',p.b,p.i],[p.c,p.i,p.d,p.t2],['#D98E98',p.i,p.d,p.t2]].map((c,i)=>kc(118,64,u,g=>{g.rotate(PI/2);
     for(const s of[-1,1]){sick(g,s*21,40,38,s>0?-1.9:PI+1.9,s*2.4,7.5,[p.s,p.c,p.d,'#D98E98'][i],k,{e:.45,w2:V,v:T([p.s,p.c,p.d,'#D98E98'][i],.12)});da(g,s*22,-30,4,5,i%2?p.t2:p.c,V,k);leaf(g,s*14,-34,11,s>0?.4:PI-.4,s*.6,p,p.s)}ln(g,[[0,44],[0,14]],V,1.6,k,1.2);fan(g,0,-2,18,0,[...c,0],k,{n:9});da(g,0,46,4,6,V,p.b,k)}));yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){net.lay(g,x,y);net.lay(g,x+a/2,y+b/2)}yield;for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){pal[(abs(i)*2+abs(j<0?j+1:j))%4].lay(g,x,y+b/2,i&1?-1:1,1);pal[(abs(i)*2+1+abs(j))%4].lay(g,x+a/2,y,i&1?1:-1,1)}yield;
  const wv=bZig(8,'#E8DCBC',p.g,u,8),E=yield*bord(g,S,S.x+340,[wv,{w:66,f:'#7D97A3',r:52,n:4,u,un:.5,fn:(b,i)=>{cv(b,`M0 -26C${i%2?24:-24} -16 ${i%2?24:-24} 16 0 26`,V,1.8,k,1.2);if(i%2){for(const s of[-1,1])da(b,s*24,s*12,4,5,'#D07A8A',V,k);at(b,0,2,i==1?PI/2:-PI/2,1,1,b=>{ogee(b,19,11,-15);ink(b,[p.s,p.t2][i>>1],k,2);ogee(b,13,6,-10);b.fillStyle=V;b.fill();da(b,0,0,4,5,p.b,V,0);leaf(b,-13,3,15,2.4,.5,p,p.s);leaf(b,-13,-3,15,-2.4,-.5,p,p.s)})}else{fan(b,0,-1,17,i?PI/2:-PI/2,['#8C2838',V,p.d,p.t2,V],k,{n:9});for(const s of[-1,1])da(b,s*28,s*18,3.6,5,'#8C2838',V,k)}}},wv,bS(34,p.g)],k);twin(g,S,E)},
 /* a medallion of ten round lobes on empty, shaded blue */
 function*(g,S,p){const k=p.k,V=p.a,R=p.b,BX=S.x+356;ground(g,S,['#2F6A86','#3F7F92','#69A09C','#7FA59A','#6FA0A0','#3F7C90','#2F6A86'],p,{un:.28,ab:.13,x0:S.x+120,x1:S.x+400});
  const lob=cell(150,150,g=>{ci(g,0,0,57,k);ci(g,0,0,56,R);ci(g,0,0,53,k,0);ci(g,0,0,52,V);
     for(const s of[-1,1]){cv(g,`M-34 0C-20 ${s*30} 14 ${s*44} 32 ${s*22}C42 ${s*8} 30 ${-s*2} 22 ${s*8}M-8 ${s*31}C2 ${s*14} -10 ${s*4} -18 ${s*12}M10 ${s*35}C14 ${s*46} -4 ${s*50} -14 ${s*44}M32 ${s*22}C44 ${s*22} 46 ${s*10} 46 ${s*4}`,R,2.6);
       fork(g,16,s*34,17,s*.5,R,0,s);fork(g,-20,s*22,15,s*2.2,R,0,s);da(g,22,s*9,5.5,6,R,V,0);da(g,-18,s*13,5,6,R,V,0);da(g,-16,s*43,4,5,R,p.c,0);for(const[x,y]of[[6,20],[36,34],[-30,24],[4,44],[8,6]])dot(g,x,s*y,1.7,p.c)}
     sun(g,40,0,8,[[1,8,R],[.6,6,p.t2]],p.c,V,k);sun(g,2,0,9,[[1,8,R],[.6,8,V,.5]],p.c,V,k)});yield;
  const tip=(g,r)=>{pe(g,r,6.5,r-34,V,k,1.1);pe(g,r-7,3.2,r-28,R,0);for(const s of[-1,1])at(g,r-26,0,s*.55,1,1,g=>pe(g,21,3.6,0,R,k,.8))};
  g.save();g.translate(S.x,S.y);const N=10,Rm=160,A=i=>(i+.5)*TAU/N;
  // pendants on the axis
  const pen=cell(150,90,g=>{ln(g,[[-75,0],[70,0]],V,3,k,1.8);di(g,-48,0,9,9,V,k,1.2);di(g,-48,0,5,5,R);const X=quad([[27,0],[24,8],[13,11],[11,22],[6,31],[0,34]]);at(g,-6,0,0,1,1,g=>{pg(g,X,k,k,1.6);pg(g,X,V);pg(g,X.map(([x,y])=>[x*.74,y*.8]),R);cv(g,'M-14 0L14 0M0-22L0 22',V,1.3);for(const s of[-1,1]){da(g,0,s*16,4.4,6,V,p.c,0);da(g,s*12,0,3.6,6,V,p.c,0)}sun(g,0,0,7.5,[[1,8,V],[.6,6,p.t2]],p.c,V,k)});di(g,31,0,8,8,V,k,1.2);di(g,31,0,4.4,4.4,R);at(g,54,0,0,1,1,g=>{sh(g,'M-13-10C-4-16 8-13 17 0C8 13-4 16-13 10C-9 4-9-4-13-10Z',V,k,1.2);sh(g,'M-7-7C0-10 6-8 11 0C6 8 0 10-7 7C-5 3-5-3-7-7Z',R);da(g,0,0,4,6,V,p.c,0)})});
  for(const s of[-1,1])pen.lay(g,s*272,0,s,1);
  for(let i=0;i<N;i++)at(g,0,0,i*TAU/N,1,1,g=>tip(g,208));
  for(let i=0;i<N;i++)ci(g,cos(A(i))*Rm*.98,sin(A(i))*Rm*.98,57,k,1.4);for(let i=0;i<N;i++)at(g,0,0,A(i),1,1,g=>lob.lay(g,Rm*.98,0));yield;
  ci(g,0,0,128,R,k,1.6);ci(g,0,0,121,V,k);ci(g,0,0,117,R,k);under(g,-80,-80,160,160,{t:T(R,.06),u:T(R,-.07)},3,.8);for(let i=0;i<20;i++)at(g,0,0,i*TAU/20,1,1,g=>{pe(g,114,9,72,i%2?V:p.t2,k);da(g,92,0,4,6,R,p.c,0)});sun(g,0,0,66,[[1,16,p.c],[.8,8,V,.5],[.55,8,R]],p.d,V,k);g.restore();yield;
  const C=cell(150,150,g=>{g.translate(-75,-75);const O=(z,r)=>{g.beginPath();g.moveTo(0,0);for(const t of[0,.25,.5,.75,1]){const a=t*PI/2;g.moveTo(cos(a)*88+r,sin(a)*88);g.arc(cos(a)*88,sin(a)*88,r,0,TAU)}g.moveTo(0,0);g.arc(0,0,z,0,PI/2);g.closePath()};O(100,25);g.fillStyle=k;g.fill();O(98,23);g.fillStyle=R;g.fill();O(94,20);g.fillStyle=V;g.fill();
     // one root in the angle, its stems wind to a flower in every lobe, as in the lobes of the medallion
     cv(g,'M14 14C30 26 44 34 50 50C56 64 72 66 78 60M50 50C64 56 66 72 60 78M18 12C40 8 56 22 74 16C88 11 100 16 98 26C96 34 86 32 88 24M12 18C8 40 22 56 16 74C11 88 16 100 26 98C34 96 32 86 24 88M44 19C52 30 66 26 66 38M19 44C30 52 26 66 38 66',R,2.6);
     for(const[x,y,r,s]of[[34,14,.35,1],[14,34,1.2,-1],[58,56,.4,-1],[56,58,1.15,1],[82,14,-.5,1],[14,82,2.05,-1]])fork(g,x,y,16,r,R,0,s);sun(g,20,20,11,[[1,8,R],[.6,8,V,.5]],p.c,V,k);sun(g,75,55,6.4,[[1,8,R],[.6,6,p.t2]],p.c,V,k);sun(g,55,75,6.4,[[1,8,R],[.6,6,p.t2]],p.c,V,k);
     for(const[x,y]of[[67,41],[41,67],[104,9],[9,104]])da(g,x,y,5,6,R,p.c,0);for(const[x,y]of[[62,9],[9,62],[84,40],[40,84],[36,40],[40,36],[98,42],[42,98]])dot(g,x,y,1.8,p.c)});for(const s of[-1,1])C.lay(g,BX-75,S.y+s*(S.Q-75),-1,-s);yield;
  const E=yield*bord(g,S,BX,[bS(4,p.d),{w:26,f:R,r:30,m:1,un:.5,fn:b=>{cv(b,'M0-15C10-9 10 9 0 15',V,2,k,1);fork(b,6,-2,13,2.6,V,k);da(b,-4,0,5,6,V,p.c,k);dot(b,8,-11,1.5,p.t2)}},bS(4,p.d),bS(60,'#2F6A86')],k);twin(g,S,E)},
 /* quiet lotuses, half sunk in camel */
 function*(g,S,p){const k='#5E4432',V='#E2CDA2',B='#6E6E92',R=p.b,u=1.1,a=172,b=178,ox=S.x+236;ground(g,S,['#A98A5C','#B98A62','#BD9068','#B78A5E','#9C8856'],p,{un:.5,ab:.1,x0:S.x-60,x1:S.x+340});
  const net=kc(a*1.3,b*1.2,u,g=>{four4(g,g=>{ln(g,[[0,-30],[20,-44],[44,-44],[58,-30],[70,-30],[80,-38]],B,1.9,T(k,.12),.9);ln(g,[[44,-44],[44,-64],[58,-76],[58,-b/2]],B,1.9,T(k,.12),.9);ln(g,[[20,-44],[20,-62],[8,-72],[0,-80]],B,1.7,T(k,.12),.9);ln(g,[[44,-64],[34,-70],[34,-b/2]],B,1.5,T(k,.12),.9);ln(g,[[58,-30],[58,-14],[66,-8],[a/2,0]],B,1.7,T(k,.12),.9);
     da(g,44,-44,5,8,R,V,k);da(g,8,-74,4,6,'#5A3A4A',V,k);da(g,34,-71,3.6,5,R,V,k);da(g,72,-30,4,6,V,R,k);leaf(g,20,-52,13,-.7,.6,p,p.s);leaf(g,46,-56,13,.5,-.6,p,'#A9A070');leaf(g,58,-22,12,2.6,.6,p,p.s);leaf(g,30,-44,11,1.2,.5,p,'#A9A070');di(g,68,-56,2.6,3.6,R,k,.7);di(g,30,-22,2.6,3.6,p.c,k,.7)})});yield;
  const lot=kc(112,120,u,g=>{g.rotate(PI/2);for(const s of[-1,1]){sick(g,s*4,22,44,s>0?-.5:PI+.5,-s*1.3,6,'#D6BC8C',k,{v:'#A98A5C'});sick(g,s*3,24,32,s>0?.1:PI-.1,-s*1.1,5,p.s,k,{v:V})}fan(g,0,-2,23,0,[V,'#D3B07E',R,p.s,0],k,{n:13,sp:2.9})});
  const st=kc(62,62,u,g=>sun(g,0,0,23,[[1,12,R],[.76,12,'#C9A06C',.5],[.55,8,R]],'#6E6E92',V,k)),vi=kc(56,56,u,g=>{g.rotate(PI/2);arti(g,0,-4,15,0,['#8A7AA0',V,R,p.s,p.s],k)});yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b))net.lay(g,x,y);yield;for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){lot.lay(g,x,y,i&1?-1:1,1);vi.lay(g,x,y+b/2,i&1?1:-1,1);lot.lay(g,x+a/2,y+b/2,i&1?1:-1,1)}for(const[,,x,y]of grid(ox,S.y,S.W,S.H,a,b)){st.lay(g,x+a/2,y+46);st.lay(g,x+a/2,y-46)}yield; // the rosettes lie on the leaves
  const gd=bDot(11,'#C59A4A',['#6B4426'],V,0,u,9),E=yield*bord(g,S,S.x+330,[gd,{w:76,f:'#BF5F36',r:52,n:4,u,un:.5,fn:(b,i)=>{const e=i%2;cv(b,`M0 -26C${e?22:-22} -20 ${e?30:-30} 14 0 26`,V,2,p.k,1.2);fork(b,e?22:-22,-6,17,e?2.4:.7,V,p.k);da(b,e?-26:26,-20,4.4,6,V,'#7A2A1E',p.k);if(e)at(b,0,0,i==1?PI/2:-PI/2,1,1,b=>{sh(b,'M-5-17L5-17L4-11C12-8 13 6 5 12L9 18L-9 18L-5 12C-13 6-12-8-4-11Z',p.k,V,1);sh(b,'M-6-4C-3-8 3-8 6-4C7 3 3 8 0 9C-3 8-7 3-6-4Z',p.s);da(b,0,0,3.6,5,V,'#BF5F36',0);for(const s of[-1,1])leaf(b,0,-17,13,-PI/2+s*.7,s*.5,p,p.s)});else fan(b,0,0,18,i?PI/2:-PI/2,[i?p.c:'#5F7488',V,'#3A4660',p.t2,0],p.k,{n:13,sp:3.1})}},gd,bS(34,'#6A7F62')],p.k);twin(g,S,E)},
 /* bold motifs like cut paper on bright red, an ivory border of framed shields */
 function*(g,S,p){const k=p.k,V=p.i,R=p.g,PK='#DE9C8C',GO='#D2A047',Y=p.a,OL='#8A7038',BL=p.c,LB='#9FB6C2',u=1.05,P={X:256,Y:142.5},M=(w,h,fn)=>upc(w,h,u,fn);
  // the great star palmettes: eight barbed leaves round a square heart
  const starP=(A,B,T1,H)=>M(88,88,g=>{for(let i=0;i<8;i++)at(g,0,0,(i+.5)*PI/4,1,1,g=>{pg(g,[[10,-6],[24,-8],[23,-4],[34,0],[23,4],[24,8],[10,6]],B,k,1.3);pg(g,[[24,-2.4],[31,0],[24,2.4]],T1)});for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,1,g=>{pg(g,[[8,-9],[22,-11],[26,-6],[33,-6],[33,-2.6],[41,0],[33,2.6],[33,6],[26,6],[22,11],[8,9]],A,k,1.3);pg(g,[[16,-5],[28,0],[16,5]],T1,k,.6);dot(g,36,0,1.2,k)});
     oc(g,0,0,18.5,k);oc(g,0,0,17,V);oc(g,0,0,14.6,R,k,.7);bx(g,0,0,10.5,10.5,H,k,1.1);bx(g,0,0,6.6,6.6,k);bx(g,0,0,5.4,5.4,V);da(g,0,0,4.4,4,R,GO,0);for(const a of[-1,1])for(const b of[-1,1])dot(g,a*8.3,b*8.3,1.1,R)});
  const s1=starP(PK,T(PK,-.12),V,GO),s2=starP(Y,GO,k,V);yield;
  // a round flower held in a curled blue leaf
  const cup=M(54,52,g=>{sh(g,'M2-22C-20-24-27-4-18 10C-11 21 6 24 17 15C23 9 25 1 20-6C19 4 12 11 3 10C-8 9-12-2-7-10C-4-15 0-17 6-17C10-17 12-14 11-11C17-14 15-21 2-22Z',BL,k,1.3);cv(g,'M-3-19C-16-17-21-4-14 7C-8 16 6 19 15 12',V,1.4);for(const[x,y]of[[-17,-4],[-10,12],[4,18]])dot(g,x,y,1.3,Y);sun(g,4,-1,11,[[1,8,PK],[.66,8,V,.5]],GO,R,k)});
  // upright scrolls in a bundle, like an iris
  const iris=M(72,76,g=>{two(g,g=>{sh(g,'M5 24C2 4 9-6 13-20C18-32 31-27 30-17C29-9 20-9 19-15C15-6 13 4 14 12C17 6 26 2 31 8C36 15 29 24 21 21C15 19 11 24 5 30Z',V,k,1.4);cv(g,'M9 20C6 5 12-4 16-17C19-25 27-22 26-17',R,1.3);cv(g,'M15 17C19 10 27 9 28 14',R,1.3);sh(g,'M2 32C10 26 18 28 22 34C14 37 6 38 2 34Z',BL,k,1)});sh(g,'M0-35C10-26 11-8 0 12C-11-8-10-26 0-35Z',LB,k,1.4);sh(g,'M0-28C6-21 7-8 0 4C-7-8-6-21 0-28Z',V,R,.9);ln(g,[[0,-20],[0,0]],R,1.4);da(g,0,20,6,6,GO,R,k)});yield;
  // long lozenges with a flower
  const loz=(A,B,C)=>M(82,42,g=>{const O=quad([[36,0],[30,3],[27,8],[20,8],[16,13],[8,13],[5,17],[0,17]]);pg(g,O,A,k,1.5);pg(g,O.map(([x,y])=>[x*.8,y*.74]),0,B,1.1);sun(g,0,0,11.5,[[1,8,B],[.66,8,V,.5]],C,k,k);two(g,g=>{pg(g,[[14,0],[19,-4],[25,0],[19,4]],C,k,.8);dot(g,29,0,1.2,k)})});
  const lo1=loz(V,PK,R),lo2=loz(OL,GO,V);
  // the split-leaf crown
  const crown=(z=1)=>M(84*z,66*z,g=>{g.scale(z,z);two(g,g=>{sh(g,'M0-10C5-22 14-22 16-12C22-24 37-20 36-8C35 2 25 3 22-3C21 5 27 9 34 8C32 20 20 20 13 14C12 21 7 26 0 28Z',OL,k,1.4);cv(g,'M4-8C8-15 12-14 13-6C14 4 20 14 28 13M17-9C22-17 31-15 31-8',GO,1.3);dot(g,8,6,1.4,Y)});sh(g,'M0-26C6-20 7-12 0-6C-7-12-6-20 0-26Z',GO,k,1.1);fan(g,0,6,8,0,[PK,V,R,GO,0],k,{n:7})});
  const cr=crown(),cr2=crown(.72);yield;
  const ro=[[BL,V,PK],[PK,V,R],[V,PK,GO],[Y,R,V],[OL,Y,V]].map(([a,b,c])=>M(32,32,g=>sun(g,0,0,13,[[1,8,a],[.66,8,b,.5]],c,k,k)));
  const it=[[s1,-157,0,1,40,41],[s2,0,0,1,40,41],[s1,157,0,1,40,41],[cup,-219,36,1,25,27],[cup,-77,31,-1,25,25],[cup,77,31,1,25,25],[cup,219,36,-1,25,27],
   [iris,-178,92,1,37,35],[lo1,-111,86,1,18,38],[cr,-48,90,1,30,38],[lo2,16,88,1,18,38],[iris,80,92,-1,37,35],[lo2,146,92,1,18,38],[cr2,192,88,-1,21,28],
   [ro[3],-232,84,1,13,13],[ro[1],-228,126,1,13,13],[ro[0],-117,34,1,13,13],[ro[2],-132,128,1,13,13],[ro[1],-88,128,1,13,13],[ro[2],20,125,1,13,13],[ro[4],117,34,1,13,13],[ro[0],126,126,1,13,13],[ro[1],172,126,1,13,13],[ro[2],234,84,1,13,13],[ro[0],226,124,1,13,13],[ro[3],-86,0,.6,10,10],[ro[3],86,0,1,13,13],[ro[2],232,0,1,13,13],[ro[2],-232,0,1,13,13]].map(q=>q[3]==.6?[ro[3],-86,0,1,13,13]:q);
  // thin yellow twigs that tie them loosely; one side of the axis, laid under the motifs
  const tw=kc(2*P.X,P.Y,u,g=>{g.translate(0,-P.Y/2);const br=(q,...f)=>{ln(g,q,Y,1.3,k,.9);for(const[x,y,a]of f){const e=[x+cos(a)*9,y+sin(a)*9];ln(g,[[x,y],e],Y,1.2,k,.8);da(g,e[0],e[1],2.6,4,(x+y)&1?PK:V,R,k)}};
     br([[-215,52],[-204,62],[-204,78]],[-204,66,.3]);br([[-148,38],[-148,56],[-136,64],[-126,64]],[-148,54,2.6],[-136,64,1.4]);br([[-117,44],[-100,56],[-84,56],[-70,70]],[-92,56,-1.3],[-78,62,.2]);br([[-30,34],[-30,52],[-10,58],[4,58],[10,68]],[-30,48,2.9],[-4,58,1.4]);br([[34,28],[40,46],[52,60],[52,72]],[40,46,3],[50,57,-.4]);br([[77,54],[90,60],[112,60],[126,72]],[100,60,-1.4],[112,60,1.3]);br([[157,42],[164,56],[180,58]],[164,56,1.9],[178,58,-.8]);br([[206,58],[216,68],[230,70]],[214,66,-.6]);
     br([[-160,126],[-146,128]],[-154,127,-1.2]);br([[-118,128],[-102,128]],[-110,128,-1.4]);br([[-20,122],[6,125]],[-8,123,1.2]);br([[34,125],[48,118]],[42,121,1.2]);br([[108,122],[118,125]]);br([[140,126],[158,126]],[149,126,-1.4]);br([[186,126],[212,124]],[200,125,-1.5]);br([[-212,126],[-200,118]],[-206,122,1.3]);
     br([[-250,60],[-240,64]]);br([[244,40],[236,56],[236,70]],[240,48,2.8])});yield;
  const sm=[[BL,V],[PK,GO],[Y,R],[V,BL],[OL,Y]].flatMap(([a,b],i)=>[M(15,15,g=>da(g,0,0,6,6,a,b,k)),M(15,15,g=>i&1?di(g,0,0,5,6,a,k,1):(pg(g,[[0,-6],[4,-1],[0,2],[-4,-1]],a,k,1),ln(g,[[0,2],[0,7]],Y,1.2,k,.8)))]);
  const L=crumbs(it,P,5,1500,sm,sm.slice(2),7.5,6);yield;
  const list=w=>{const O=hp([[0,-.5],[.14,-.42],[.26,-.48],[.36,-.3],[.5,-.26],[.46,0],[.5,.16],[.32,.26],[.24,.42],[.1,.38],[0,.5]]),SL='#5B7096',gd={w:w*.27,f:SL,r:w*.32,n:2,u,co:b=>da(b,0,0,w*.1,6,V,R,k),fn:(b,i)=>{i?da(b,0,0,w*.085,4,V,R,k):di(b,0,0,w*.065,w*.075,R,k,.8);for(const e of[-1,1])dot(b,0,e*w*.16,w*.016,V)}};
     const ped=(b,c,d,z=1)=>{for(const[q,h]of[[z,c],[.74*z,d],[.5*z,V]])pg(b,O.map(([x,y])=>[x*w*.84*q,y*w*.72*q]),h,k,q==z?1.4:.8);nest(b,O,w*.24*z,[[1,c]],k);dot(b,0,0,w*.035*z,GO)},cs=[['#C2331F','#8E2418'],[BL,'#3A4E70'],[Y,GO],[OL,'#5E4C26']];
     return[bS(w*.07,GO),gd,{w,f:'#DDD3B0',r:w*1.02,n:4,u,un:.35,co:b=>{const r=w*.44;for(const q of[1])cv(b,`M${-r} 0C${-r} ${-r*1.2} ${r} ${-r*1.2} ${r} 0C${r} ${r*1.2} ${-r} ${r*1.2} ${-r} 0`,'#A8382A',1.3);ped(b,Y,GO,.94)},fn:(b,i)=>{const r=w*1.02,[c,d]=cs[i];
       cv(b,`M${-w*.46} 0C${-w*.44} ${-w*.46} ${w*.44} ${-w*.46} ${w*.46} 0C${w*.44} ${w*.46} ${-w*.44} ${w*.46} ${-w*.46} 0`,'#A8382A',1.3);b.save();b.rotate(PI/2);ped(b,c,d,.92);b.restore();
       for(const e of[-1,1]){two(b,b=>sh(b,`M0 ${e*r*.52}L${w*.44} ${e*r*.52}C${w*.46} ${e*r*.36} ${w*.4} ${e*r*.3} ${w*.36} ${e*r*.36}C${w*.32} ${e*r*.45} ${w*.12} ${e*r*.46} 0 ${e*r*.46}Z`,OL,k,.8));dot(b,0,e*r*.49,1.1,Y);for(const s of[-1,1])da(b,s*w*.24,e*r*.495,w*.035,4,PK,R,0)}}},gd,bS(w*.06,R)]};
  if(S.whole){const W=yield*rim(g,S.W,S.H,list(50.3),k);g.save();g.beginPath();g.rect(W,W,S.W-2*W,S.H-2*W);g.clip();ground(g,S,[p.g,p.t,p.g],p,{un:.5,ab:.08,x0:0,x1:S.W});yield;strew(g,[[tw,0,P.Y/2]],P,S.W/2,S.H/2,[-200,-200,S.W+200,S.H+200]);strew(g,L,P,S.W/2,S.H/2,[0,0,S.W,S.H]);g.restore();yield;return}
  const BX=S.x+334;ground(g,S,[p.g,p.t,p.g],p,{un:.5,ab:.1});yield;strew(g,[[tw,0,P.Y/2]],P,BX-P.X,S.y,[-250,-200,S.W+250,S.H+200],1);yield;strew(g,L,P,BX-P.X,S.y,[0,0,S.W,S.H],1);yield;const E=yield*bord(g,S,BX,[...list(68),bS(26,'#5B7096')],k);twin(g,S,E)},
];
designs['sultanabad']={fa:'سلطان‌آباد',en:'Sultanabad',from:'Sultanabad, today Arak',type:'sultanabad',like:Array(5).fill(J+'sultanabad-rugs/'),tone:['blue','red','turquoise','brown','red'],
 dyes:[{k:'#1E2430',f:'#2B435E',g:'#4F6D86',t:'#7C94A0',u:'#3B5670',d:'#24364E',a:'#E1D3B3',b:'#B5452F',c:'#7FA0B4',s:'#5F7448',t2:'#C9B46C',i:'#E8DCC0'},
  {k:'#241014',f:'#761A1C',g:'#AE2F2C',t:'#C24A42',u:'#8F2022',d:'#263556',a:'#EAD59C',b:'#AE2F2C',c:'#8FB4C4',s:'#5E7E4A',t2:'#D2A548',i:'#EEE3C6'},
  {k:'#14262E',f:'#1F5068',g:'#2F6A86',t:'#5C94A0',u:'#255871',d:'#173A4E',a:'#D6BA92',b:'#B9493E',c:'#2C5C7A',s:'#6C7C4C',t2:'#D9B65E',i:'#EADCC0'},
  {k:'#2A1C14',f:'#6A4327',g:'#B98A62',t:'#CBA27C',u:'#A2744E',d:'#4A3222',a:'#E2CDA2',b:'#A8402E',c:'#8FB0BC',s:'#7C8450',t2:'#CDA550',i:'#EDDFC2'},
  {k:'#2A1210',f:'#7E1D12',g:'#C2331F',t:'#CC4430',u:'#A32616',d:'#2E3E5C',a:'#E3CC84',b:'#C2331F',c:'#5B7096',s:'#8A7038',t2:'#D2A047',i:'#EADFC0'}],
 draw:function*(g,w,h,p,o){yield*(o.v==4&&o.full?sheet5(g,w,h,S=>sult[4](g,S,p)):on(g,w,h,o,S=>sult[o.v](g,S,p)))}};
/* ================================================================ Ziegler */
const zieg=[
 /* crowned lotuses on rust */
 function*(g,S,p){const k=p.k,V=p.i,GO=p.a,N=p.d,u=1.05,a=196,b=176,ox=S.x+232;ground(g,S,[p.g],p,{un:.55,ab:.14});
  const net=kc(a*1.3,b*1.15,u,g=>{four4(g,g=>{cv(g,'M0 0C16 24 40 20 49 44S60 78 49 88',GO,3.2,k,1.8);cv(g,'M49 44C64 34 84 40 98 26',GO,2.4,k,1.6);cv(g,'M49 88C70 80 84 70 98 70',GO,2.4,k,1.6);
      sick(g,30,24,58,.95,-1.5,6,p.c,k,{v:V,tooth:.3});sick(g,62,40,44,.75,1.1,5,GO,k,{v:p.g,tooth:.3});sick(g,54,80,40,-1.3,.9,5,p.c,k,{v:V,tooth:.3});
      fan(g,72,64,8.5,2.4,[N,V,p.g,GO,0],k,{n:7});da(g,49,44,6,8,GO,p.b,k);da(g,84,36,4.4,6,V,p.b,k);da(g,26,54,5,6,GO,N,k);leaf(g,22,17,14,2.1,.6,p,p.s);leaf(g,49,60,13,2.6,.6,p,p.s);dot(g,36,66,1.6,GO);dot(g,82,86,1.6,GO)});
     two(g,g=>{for(const s of[-1,1]){bx(g,49,s*0,8,8,'#8FB0C4',k);da(g,49,0,6,6,V,p.b,0)}})});yield;
  const lot=kc(116,96,u,g=>{g.rotate(PI/2);for(const s of[-1,1]){sick(g,s*3,34,54,s>0?-.25:PI+.25,-s*1.6,6,p.c,k,{v:V,tooth:.25});sick(g,s*2,36,36,s>0?.4:PI-.4,-s*1.4,4.6,p.s,k,{v:V})}arti(g,0,-6,24,0,[GO,N,'#8C3A22',V,0],k);fan(g,0,14,12,0,[N,GO,p.b,V,0],k,{n:7})});
  const sf=kc(66,66,u,g=>sun(g,0,0,27,[[1,14,GO],[.82,14,N,.5],[.62,10,p.s],[.42,8,V,.5]],p.b,GO,k)),ov=kc(60,50,u,g=>{g.rotate(PI/2);arti(g,0,-2,13,0,[N,p.b,GO,V,p.c],k)});yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b))net.lay(g,x,y);yield;for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){sf.lay(g,x,y);lot.lay(g,x+a/2,y,1);lot.lay(g,x,y+b/2,-1);sf.lay(g,x+a/2,y+b/2);}yield;
  const th=bDot(10,p.t2,['#5A2C18'],V,0,u,8),ov2=bVine(12,'#7A5A2E',GO,[p.b,V],N,k,u),E=yield*bord(g,S,S.x+334,[th,ov2,{w:56,f:N,r:46,n:2,u,un:.5,fn:(b,i)=>{for(const s of[-1,1])for(const e of[-1,1])sick(b,s*5,e*21,33,e>0?(s>0?-.25:PI+.25):(s>0?.25:PI-.25),-s*e*2.1,4,e>0?p.c:GO,k,{v:V});sun(b,0,0,14,[[1,10,i?p.b:GO],[.68,8,i?GO:p.b,.5]],V,N,k);da(b,0,23,4,6,V,p.b,k);da(b,0,-23,4,6,V,p.b,k)}},ov2,th,bS(30,'#8C4526')],k);twin(g,S,E)},
 /* bold blue and rose palmettes on ivory */
 function*(g,S,p){const k=p.k,V=p.i,B=p.c,Q='#D07A72',GO='#B58A3E',R=p.b,GR=p.s,u=1.05,a=150,b=124,ox=S.x+226;ground(g,S,[p.g],p,{un:.5,ab:.07});
  const W='#7E2A3C',net=kc(a*1.25,b*1.25,u,g=>{four4(g,g=>{ln(g,[[0,-34],[14,-48],[14,-56],[30,-62]],W,1.8,k,1);ln(g,[[30,0],[44,-12],[44,-30],[60,-44],[60,-52],[a/2,-b/2]],GR,1.9,k,1);ln(g,[[44,-30],[30,-40],[30,-50]],W,1.6,k,1);ln(g,[[60,-44],[72,-36]],W,1.6,k,1);
     sick(g,44,-26,27,-2.35,-1.1,5.5,R,k,{v:V,tooth:.3});sick(g,52,-40,24,-.1,1.1,5,R,k,{v:V,tooth:.3});da(g,30,-52,5.4,8,Q,GO,k);da(g,44,-12,4.6,6,B,V,k);leaf(g,14,-50,13,-2.3,.6,p,GR);leaf(g,60,-50,12,-2.4,.6,p,GR);da(g,20,-36,3.6,5,GO,R,k);dot(g,34,-22,1.7,R);dot(g,68,-24,1.7,B);da(g,72,-34,3.8,5,R,V,k)});
     for(let i=-5;i<=5;i++){const X=a/2+i*6.4;for(const s of[-1,1]){bx(g,s*X,0,2.4,.9,i&1?R:B);bx(g,s*X,0,.9,2.4,i&1?R:B)}}});yield;
  const pal=[[B,V,GR,R],[Q,V,'#1F2D4A',GR]].map(([A,C,D,E])=>kc(92,92,u,g=>{g.rotate(PI/2);for(const s of[-1,1])sick(g,s*3,30,42,s>0?-.2:PI+.2,-s*1.8,5,GR,k,{v:V});arti(g,0,-6,23,0,[A,T(A,.12),D,E,0],k);arti(g,0,2,10,0,[E,V,A,D,0],k)}));
  const st=kc(64,64,u,g=>{sun(g,0,0,25,[[1,8,GO],[.86,8,T(GO,.1),.5],[.55,8,GR]],V,R,k);bx(g,0,0,5.4,5.4,Q,k);bx(g,0,0,2,2,V)});yield;
  for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){net.lay(g,x,y)}yield;for(const[i,j,x,y]of grid(ox,S.y,S.W,S.H,a,b)){pal[abs(i+j)%2].lay(g,x,y,i&1?-1:1,1);st.lay(g,x+a/2,y+b/2)}yield;
  const li=bZig(13,'#8C8CB4','#E5DCC6',u,11),E=yield*bord(g,S,S.x+322,[bS(5,GO),li,{w:66,f:'#B8402F',r:54,n:2,u,un:.5,fn:(b,i)=>{const X=[[0,-27],[9,-22],[24,-14],[27,0],[24,14],[9,22],[0,27]];ln(b,X,GO,3.4,k,1.8);ln(b,X.map(([x,y])=>[-x,y]),GO,3.4,k,1.8);for(const s of[-1,1]){leaf(b,s*22,s*20,12,s*1.2,.6,p,GR);da(b,s*24,-s*22,4,6,V,B,k)}sun(b,0,0,14,[[1,10,i?B:GR],[.66,8,V,.5]],R,GO,k);for(const s of[-1,1])da(b,0,s*19,2.8,5,V,GO,0)}},li,bS(5,GO),bS(26,'#8C8CB4')],k);twin(g,S,E)},
 /* a red star without a frame, free vines on blue-black */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,C='#D8705A',O='#A08A44',BR='#A8603C',u=1.1,BX=S.x+346;ground(g,S,[p.g],p,{un:.8,ab:.12});
  const f=kc(230,190,u,g=>{g.translate(-115,-95); // one quarter: x from 150 to 380, y from 0 to 190
    g.translate(-150,0);cv(g,'M196 4C214 26 190 44 206 62S250 66 246 92S208 116 214 140S250 160 262 176M206 62C186 74 172 92 176 112M246 92C270 96 290 80 288 58S310 26 332 30M288 58C300 70 320 72 332 64M246 92C262 110 286 112 298 130M250 14C262 30 252 44 268 50S290 44 288 58',BR,2.1,k,1.5);
    const F=(x,y,r,A,B,D)=>sun(g,x,y,r,[[1,12,A],[.66,8,B,.5]],D,k,k);F(214,98,15,C,V,R);F(300,20,14,C,V,R);F(252,56,12,O,V,R);F(330,70,12,O,C,V);F(298,130,14,O,V,C);F(176,112,12,C,V,R);
    for(const[x,y,r,s]of[[196,48,1.9,1],[236,68,-.4,-1],[270,96,.4,1],[290,76,-1.2,1],[312,34,-.6,-1],[212,130,2.2,1],[262,36,.2,-1],[324,52,.9,1],[284,112,2.4,-1]])fork(g,x,y,22,r,'#D9C39A',k,s);
    for(const[x,y,r]of[[202,30,.9],[232,82,1.9],[278,60,.2],[306,48,2],[188,84,2.6],[226,60,-1.2],[266,104,1.7],[322,28,1]])leaf(g,x,y,15,r,.7,p,p.s);
    for(const[x,y]of[[222,40],[190,24],[274,30],[318,96],[248,116],[196,128],[340,50],[276,74]])da(g,x,y,4.6,6,'#D9C39A',R,k);for(const[x,y]of[[210,14],[236,34],[262,76],[310,88],[284,40],[230,112],[340,16],[268,126]]){di(g,x,y,2.8,3.6,x%4?C:p.c,k)}});yield;
  for(const s of[-1,1]){at(g,S.x,S.y,0,1,s,g=>f.lay(g,265,95));if(S.x>150)at(g,S.x,S.y,0,-1,s,g=>f.lay(g,265,95))}yield;
  // half sunbursts come in from the long sides
  const sb=kc(96,96,u,g=>sun(g,0,0,42,[[1,16,C],[.8,16,V,.5],[.62,12,R],[.42,8,O,.5]],p.c,V,k));for(const s of[-1,1])sb.lay(g,S.x+190,S.y+s*(S.Q-6));yield;
  const co=kc(130,120,u,g=>{g.translate(-65,-60);const O2=[[0,0],[118,0],[116,10],[104,16],[106,26],[92,34],[80,32],[74,42],[78,54],[64,60],[52,56],[46,66],[48,78],[36,84],[24,80],[18,92],[14,106],[0,108]];pg(g,O2,V,k,1.4);pg(g,O2.map(([x,y])=>[x*.95,y*.95]),R,k,.8);cv(g,'M8 8C40 12 56 24 44 40M20 10C16 40 30 52 22 70M50 14C70 8 84 14 92 8','#D9C39A',1.9,k,1.2);for(const[x,y,r]of[[44,42,8],[22,72,6],[70,16,7],[92,10,5],[18,36,5],[50,24,4.6],[60,46,4.6]])da(g,x,y,r,8,'#D9C39A',r>6?p.c:R,k)});for(const s of[-1,1])co.lay(g,BX-65,S.y+s*(S.Q-58),-1,-s);yield;
  // the star
  const Q=quad([[212,0],[212,14],[190,14],[190,36],[168,36],[168,58],[150,58],[150,84],[128,84],[128,108],[108,108],[108,128],[84,128],[84,150],[58,150],[58,168],[36,168],[36,190],[14,190],[14,212],[0,212]]);at(g,S.x,S.y,0,1,1,g=>{bands(g,Q,[[12,k],[9.6,V],[6,k],[4,O]]);trace(g,Q);g.fillStyle=R;g.fill();g.save();g.clip();under(g,-215,-215,430,430,{t:T(R,.06),u:T(R,-.06)},3,.8);g.restore();
     const el=polar(1,()=>1,72).map(([x,y])=>[x*150,y*118]);bands(g,el,[[9,k],[7,V],[3,k]]);trace(g,el);g.fillStyle=p.c;g.fill();sun(g,0,0,96,[[1,16,R],[.8,12,V,.5],[.6,8,C]],p.g,O,k);
     for(const e of[0,1,2,3])at(g,0,0,e*PI/2,1,1,g=>{sun(g,e&1?148:176,0,13,[[1,10,C],[.66,8,V,.5]],p.c,V,k);for(const s of[-1,1]){leaf(g,176,s*14,18,s*.3,s*.6,p,p.s);da(g,e&1?138:158,s*36,6,8,O,V,k);da(g,130,s*66,6,8,C,V,k);fork(g,150,s*20,20,s*1.2,V,k,s)}})});yield;
  for(const s of[-1,1])at(g,S.x+s*240,S.y,s*PI/2,1,1,g=>arti(g,0,-4,17,0,[R,C,V,O,p.s],k));
  const gd=bDot(11,'#D9C8A0',[R,p.c],V,0,u,10),E=yield*bord(g,S,BX,[gd,{w:80,f:'#A2412F',r:56,n:2,u,un:.5,fn:(b,i)=>{cv(b,`M0-28C${i?20:-20}-14 ${i?20:-20} 14 0 28`,V,2,k,1.3);if(i)sun(b,0,0,16,[[1,12,p.c],[.66,8,V,.5]],O,k,k);else fan(b,0,-2,17,0,['#DCC8A0',p.g,R,O,V],k,{n:9});for(const s of[-1,1]){sick(b,s*12,s*8+(i?3:-3),23,s>0?.75:PI+.75,s*.7,4.6,s*(i?1:-1)>0?p.c:'#DCC8A0',k,{v:R,tooth:.3});da(b,s*31,-s*18,4.4,6,V,O,k)}}},gd,bS(34,p.g)],k);twin(g,S,E)},
 /* pale ovals glowing on navy, a mustard border */
 function*(g,S,p){const k=p.k,V=p.a,R=p.b,B='#8CA8BC',u=1.1,a=108,b=78,ox=S.x+(S.whole?216:218),BX=S.x+(S.whole?318:272),end=S.whole?BX-S.x:1e4,in1=(x,r)=>abs(x-S.x)+r<end,TW='#8A7A5A';/* seen whole, the field ends beside whole ovals */ground(g,S,[p.g],p,{un:.8,ab:.1});
  const O=polar(1,t=>.94+.06*abs(cos(t*7))**.7,168).map(([x,y])=>[x*40,y*30]);
  const ov=kc(100,80,u,g=>{pg(g,O,V,k,1.6);pg(g,O.map(([x,y])=>[x*.9,y*.88]),T(V,-.05),'#8C6A4A',.7);pg(g,O.map(([x,y])=>[x*.84,y*.81]),V);four4(g,g=>{ln(g,[[0,0],[12,8],[12,15],[20,15]],'#A8765A',1.3);da(g,21,14,3.4,5,R,V,0);leaf(g,8,5,9,1.7,.5,p,p.s);da(g,28,3,2.6,5,'#6E86A0',R,0)});ln(g,[[-30,0],[30,0]],'#A8765A',1.3);sun(g,0,0,9,[[1,8,R],[.62,8,V]],p.c,V,k)});
  const mid=kc(a*1.1,60,u,g=>{g.rotate(PI/2);sh(g,'M-4 24L4 24L3 17C11 13 12-1 4-8L7-15L-7-15L-4-8C-12-1-11 13-3 17Z',V,k,1.1);sh(g,'M0 12C6 9 6 1 0-4C-6 1-6 9 0 12Z','#8FA078',k,.6);ln(g,[[0,-15],[0,-36]],'#8FA078',1.6,k,1);for(const s of[-1,1]){leaf(g,0,-18,13,-PI/2+s*.8,s*.6,p,p.s);ln(g,[[0,-26],[s*11,-33]],TW,1.4,k,.9);da(g,s*13,-34,3.6,5,V,R,k);leaf(g,0,26,11,PI/2+s*.9,-s*.5,p,B)}da(g,0,-42,6,8,R,V,k);da(g,0,36,5,6,R,V,k)});yield;
  const fill=kc(a*1.2,70,u,g=>{two(g,(g,s)=>{ln(g,[[0,0],[16,-8],[30,-6]],TW,1.3,k,.8);ln(g,[[0,0],[14,10],[28,10]],TW,1.3,k,.8);ln(g,[[16,-8],[18,-20]],TW,1.2,k,.8);da(g,32,-6,4.6,8,V,R,k);da(g,18,-23,4,6,'#C98A7C',V,k);bx(g,31,11,3.6,3.6,'#C98A7C',k);dot(g,31,11,1.4,V);leaf(g,14,10,11,1.2,.5,p,B);da(g,46,-18,3.4,5,R,V,k);da(g,46,20,4,6,V,p.c,k);dot(g,40,2,1.5,V);leaf(g,8,-5,10,-1.6,.5,p,p.s)});fan(g,0,0,9,0,[R,V,p.c,p.t2,0],k,{n:7})});yield;
  for(let i=-6;i<9;i++)for(const s of[-1,1]){const x=ox+i*a;if(in1(x+a/2,46))fill.lay(g,x+a/2,S.y+s*b,1,s);if(in1(x,50))fill.lay(g,x,S.y+s*(b+62),1,s);if(in1(x+a/2,46))fill.lay(g,x+a/2,S.y+s*28,1,s)}yield;for(let i=-6;i<9;i++){const x=ox+i*a;if(in1(x,40))mid.lay(g,x,S.y,i&1?-1:1,1);for(const s of[-1,1]){if(in1(x,40))ov.lay(g,x,S.y+s*b,1,s);if(in1(x+a/2,40))ov.lay(g,x+a/2,S.y+s*(b+80),1,s)}}yield;
  const gd=bDot(14,'#7E4228',['#C9A060',B],V,k,u,13),E=yield*bord(g,S,BX,[bS(3,V),gd,{w:72,f:'#B98A3A',r:62,n:2,m:1,u,un:.5,fn:(b,i)=>{ln(b,[[0,-31],[22,-20],[22,-8],[10,0],[22,8],[22,20],[0,31]],'#4A2C1C',1.7);ln(b,[[22,-14],[30,-14]],'#4A2C1C',1.5);ln(b,[[22,14],[30,14]],'#4A2C1C',1.5);fan(b,-5,0,15.5,i?PI:0,[i?'#6E86A0':'#B0502F',V,p.g,p.t2,'#8C4A2A'],k,{n:9});for(const s of[-1,1]){da(b,-26,s*24,4.4,6,'#B0502F',V,k);da(b,30,s*14,3.4,5,V,R,k);leaf(b,14,s*24,12,s>0?2.6:-2.6,.5,p,'#6E7A44')}}},gd,bS(3,V),bS(32,p.g)],k);twin(g,S,E)},
 /* the sampler: parts of a great carpet, each shown once, for the weaver to work from.
    One piece fills the sheet; on the plan several lie side by side */
 function*(g,S,p){const k=p.k,V='#E9DCB8',R='#A53A3C',N=p.d,LM=p.g,MU=p.t2,OR='#D9803A',PK='#DE9A92',SB='#8496A2',PG='#A9B77E',GR=p.s,u=1.05,B=27,H=453,F=437;
  const C=(w,h,fn)=>kc(w,h,u,fn);
  // border: a dark blossom with an orange heart that throws out long thin arms, and a pale green star
  const crab=C(62,46,g=>{for(const s of[1,-1])at(g,0,0,0,s,s,g=>{ln(g,[[10,-5],[18,-13],[26,-13],[29,-17]],N,3.2,T(R,-.16),1.4);ln(g,[[18,-13],[17,-18]],N,2.6);pg(g,[[13,2],[22,-1],[27,5],[18,8]],GR,k,.8);da(g,24,11,3.4,5,PK,V,k)});
     const O=hp([[0,-15],[6,-11],[13,-12],[13,-5],[19,-2],[17,5],[11,7],[8,13],[0,15]]);at(g,0,0,-.35,1,1,g=>{pg(g,O,N,T(R,-.16),1.4);pg(g,O.map(([x,y])=>[x*.62,y*.62]),OR,k,.8);pg(g,O.map(([x,y])=>[x*.3,y*.32]),MU,'#7A3A1A',.7);for(const s of[-1,1])dot(g,s*13.4,0,1.2,PK)})}),
   star=C(46,46,g=>{for(let i=0;i<4;i++)at(g,0,0,(i+.5)*PI/2,1,1,g=>pg(g,[[8,-3],[18,-5],[21,0],[18,5],[8,3]],GR,k,.9));sun(g,0,0,16,[[1,8,PG],[.62,8,V,.5]],MU,R,k)});yield;
  const strip=(g,x0,y0,x1,y1)=>{const l=hypot(x1-x0,y1-y0),n=2*max(1,round(l/104)),v=y1!=y0;for(let i=1;i<n;i+=2)at(g,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,v?PI/2:0,1,i&2?-1:1,g=>crab.lay(g,0,0,min(1.08,l/n/50),1));for(let i=0;i<=n;i+=2)star.lay(g,x0+(x1-x0)*i/n,y0+(y1-y0)*i/n);for(let i=0;i<n;i++)for(const e of[-1,1]){const t=(i+.5)/n,X=x0+(x1-x0)*t,Y=y0+(y1-y0)*t,c=e>0?PK:MU;v?da(g,X+e*15,Y,3.2,5,c,V,k):da(g,X,Y+e*15,3.2,5,c,V,k)}};
  // the great cartouche, grey blue in a red outline, pink leaves and dark sickles inside
  const O=quad([[90,0],[84,9],[72,13],[74,26],[64,36],[50,36],[44,50],[30,52],[24,62],[10,64],[0,76]]),cart=C(204,176,g=>{for(const s of[-1,1])at(g,0,0,0,1,s,g=>{ln(g,[[0,76],[0,84]],R,5,k,1.6);da(g,0,83,4,5,PK,MU,k)});pg(g,O,'#C4524E',k,1.8);pg(g,O.map(([x,y])=>[x*.91,y*.9]),SB,k,1);
     two(g,g=>{sick(g,13,34,66,-1.25,1.5,8.5,N,k,{v:'#4A6488'});sick(g,24,-46,46,.5,1.4,6,N,k,{v:'#4A6488'});sick(g,30,38,44,-.62,-1.1,7,PK,k,{v:R});sick(g,10,-44,40,.95,.9,5.5,PK,k,{v:R});sh(g,'M50 0C56-10 66-10 74 0C66 10 56 10 50 0Z',V,k,1);dot(g,62,0,2.2,R);da(g,40,-20,4.6,6,V,R,k);da(g,46,20,4,5,MU,R,k)});
     sh(g,'M0-34C16-24 22-6 15 12C10 24 5 28 0 36C-5 28-10 24-15 12C-22-6-16-24 0-34Z',MU,k,1.4);sh(g,'M0-22C10-14 13-3 9 8C6 16 3 18 0 24C-3 18-6 16-9 8C-13-3-10-14 0-22Z',V,R,1.1);sh(g,'M0-12C6-7 7 0 5 6L0 13L-5 6C-7 0-6-7 0-12Z',R,k,.8);dot(g,0,1,2,MU);for(const s of[-1,1])da(g,0,s*50,5,6,V,R,k)});yield;
  // broad arabesque bands that turn at right angles, hung with garlands
  const gar=[['#8E3038',V],[PK,R],[GR,MU],['#4A3A52',PK],['#5E7E8E',V]].map(([a,b])=>C(15,15,g=>da(g,0,0,5.8,6,a,b,k))),lf=[GR,'#4E5A2C'].map(c=>C(16,12,g=>pg(g,[[-6,0],[0,-4],[6,0],[0,4]],c,k,.8)));
  const band=(g,q,c,e)=>{const w=25,c2=c==V?MU:V,sc=[];
     // both edges run in lobes, one of cream, one of mustard, and the ends open into split leaves
     for(let i=0;i+1<q.length;i++){const[a,b]=[q[i],q[i+1]],l=hypot(b[0]-a[0],b[1]-a[1]),m=max(1,round(l/17)),t=atan2(b[1]-a[1],b[0]-a[0]);for(let n=0;n<=m;n++)for(const s of[-1,1])sc.push([a[0]+(b[0]-a[0])*n/m-sin(t)*s*10,a[1]+(b[1]-a[1])*n/m+cos(t)*s*10,s])}
     for(const[a,b]of[[q[0],q[1]],[q[q.length-1],q[q.length-2]]]){const t=atan2(a[1]-b[1],a[0]-b[0]);at(g,a[0],a[1],t,1,1,g=>{fork(g,-4,5,42,.25,c2,k,-1);fork(g,-6,-4,46,-.2,c,k)})}
     for(const[x,y]of sc)dot(g,x,y,9.4,k);ln(g,q,c,w,k,2.4);for(const[x,y,s]of sc)if(s>0)dot(g,x,y,8.2,c2);for(const[x,y,s]of sc)if(s<0)dot(g,x,y,8.2,c);ln(g,q,c,w-9);
     ln(g,q,'#3E4A26',1.5);let j=0;for(let i=0;i+1<q.length;i++){const[a,b]=[q[i],q[i+1]],l=hypot(b[0]-a[0],b[1]-a[1]),m=round(l/13.5),t=atan2(b[1]-a[1],b[0]-a[0]);for(let n=0;n<m;n++,j++){const z=(n+.5)/m,s=j&1?1:-1,X=a[0]+(b[0]-a[0])*z,Y=a[1]+(b[1]-a[1])*z;at(g,X-sin(t)*-s*7,Y+cos(t)*-s*7,t+s*.6,1,1,g=>lf[j%2].lay(g,0,0));gar[j%5].lay(g,X-sin(t)*s*3.4,Y+cos(t)*s*3.4)}}};
  const bl=[C(28,28,g=>{sun(g,0,0,11,[[1,5,PK],[.6,5,V,.5]],MU,R,k)}),C(28,28,g=>{sun(g,0,0,9.5,[[1,6,T(PK,.06)]],R,MU,k)}),C(24,24,g=>{ln(g,[[0,9],[0,-2]],'#4E5A2C',1.6,k,.8);for(const s of[-1,1])pg(g,[[0,5],[s*7,0],[s*4,6]],PG,k,.8);da(g,0,-5,4,5,R,V,k)})];
  const pal=C(30,34,g=>fan(g,0,0,10,0,[R,V,N,OR,GR],k,{n:7})),gv=C(34,33,g=>{cv(g,'M-17 6C-9-10 9-10 17 6','#5A5A28',1.7,k,.8);leaf(g,-6,-4,11,-1.9,.5,p,GR);leaf(g,6,-4,11,.6,.5,p,GR);da(g,0,5,4,5,V,R,k)});yield;
  const vag=function*(g,W){const ix=round(W*.5),iy=172,b2=2*B;g.save();g.beginPath();g.rect(0,0,W,H);g.clip();
    // warp fringe at the lower end
    g.fillStyle='#D9CDB2';g.fillRect(0,F,W,H-F);for(let x=1.5;x<W;x+=3.6)ln(g,[[x,F],[x+(x*7%3)-1,H]],(x*3|0)%3?'#F0E8D4':'#A89A7E',1.3);
    g.fillStyle=k;g.fillRect(0,0,W,F);g.fillStyle='#8A7A2E';g.fillRect(.8,.8,W,F-1.6);g.fillStyle=k;g.fillRect(4,4,W,F-8);g.fillStyle=R;g.fillRect(5,5,W,F-10);under(g,5,5,W-10,F-10,{t:T(R,.05),u:T(R,-.06)},4,.6);yield;
    // the L of olive green
    const L=[[b2,b2],[ix,b2],[ix,iy+b2],[W-1,iy+b2],[W-1,F-b2],[b2,F-b2]];pg(g,L,k,k,1);pg(g,L,MU);g.save();pl(g,L.map(([x,y],i)=>[x+[2.4,-2.4,-2.4,2,2,2.4][i],y+[2.4,2.4,2.4,2.4,-2.4,-2.4][i]]),1);g.fillStyle=LM;g.fill();g.clip();ground(g,{W,H:F,x:0,y:0},[LM,T(LM,.035),LM],p,{un:.6,ab:.1,x0:0,x1:W});yield;
    const cx=b2+(ix-b2)*.46,cy=294,ay=182;
    band(g,[[ix-30,b2+20],[ix-30,ay],[b2+34,ay],[b2+34,b2+58]],V,R);band(g,[[ix+18,iy+b2+34],[ix+134,iy+b2+34],[ix+134,F-b2-32],[ix+30,F-b2-32]],V,R);yield;
    cart.lay(g,cx,b2);cart.lay(g,cx,cy);at(g,W,iy+b2+79,PI/2,.92,.92,g=>cart.lay(g,0,0));yield;
    // single star blossoms on the open ground
    const bx5=[[cx,b2,96,84],[cx,cy,96,86],[W,iy+b2+79,74,90],[ix-30,(b2+ay)/2,20,ay-b2],[(ix+b2)/2,ay,(ix-b2)/2-14,20],[b2+34,ay-52,20,62],[ix+60,iy+b2+34,96,21],[ix+134,iy+b2+79,21,62],[ix+66,F-b2-32,90,21]].map(([x,y,a,b])=>[0,x,y,1,a,b]),Rn=rng(8),had=[...bx5];
    for(let i=0;i<2600;i++){const r=i<900?10.5:6.5,x=b2+r+2+Rn()*(W-b2-2*r-4),y=b2+r+2+Rn()*(F-2*b2-2*r-4);if(x>ix-r-2&&y<iy+b2+r+2)continue;if(had.some(q=>q[4]>20?((abs(q[1]-x)/(q[4]+r))**2.6+(abs(q[2]-y)/(q[5]+r))**2.6<1):(abs(q[1]-x)<q[4]+r&&abs(q[2]-y)<q[5]+r)))continue;had.push([0,x,y,1,r+1.5,r+1.5]);const s=r>10?1:.72,n=had.length;if(r>10){const a=n*2.4;cv(g,`M${x} ${y}Q${x+cos(a)*12} ${y+sin(a)*12} ${x+cos(a+.5)*17} ${y+sin(a+.5)*17}`,'#7A2E2A',1.4,k,.6);leaf(g,x+cos(a)*8,y+sin(a)*8,11,a+1,.5,p,GR)}bl[r>10?n%2:n%4==1?1:2].lay(g,x,y,s,s)}g.restore();yield;
    // the second scheme in the corner: plain slate inside a gold border
    pg(g,[[ix+b2,b2],[W-1,b2],[W-1,iy],[ix+b2,iy]],MU,k,1);under(g,ix+b2,b2,W-ix-b2-1,iy-b2,{t:T(MU,.05),u:T(MU,-.05)},4,.6);const sx=ix+b2+33,sy=iy-33;pg(g,[[sx,b2],[W-1,b2],[W-1,sy],[sx,sy]],'#4A5558',k,1.2);ln(g,[[sx,b2],[sx,sy],[W-1,sy]],R,2,k,1);
    {const Q=rng(5);for(let y=b2+2;y<sy-2;){const z=1.5+Q()*4;g.globalAlpha=.09*Q();g.fillStyle=Q()<.5?'#fff':'#000';g.fillRect(sx+2,y,W-sx-3,z);y+=z}g.globalAlpha=1}
    {const nx=max(1,round((W-sx)/68)),dx=(W-sx)/nx/2;for(let i=0;i<nx*2;i++)(i&1?pal:gv).lay(g,sx+(i+.5)*dx,iy-16.5,dx/34,1);const ny=1,dy=(sy-b2)/3;for(let i=0;i<3;i++)at(g,ix+b2+16.5,b2+(i+.5)*dy,PI/2,1,1,g=>(i&1?pal:gv).lay(g,0,0,dy/34,1));da(g,ix+b2+16.5,iy-16.5,8,8,R,V,k)}yield;
    // the red border, outside and turning inwards
    const X=ix+B;strip(g,B,B,X,B);strip(g,X,B,W-B,B);strip(g,B,B,B,F-B);strip(g,B,F-B,W-B,F-B);strip(g,X,B,X,iy+B);strip(g,X,iy+B,W-B,iy+B);g.restore();yield};
  if(S.whole){yield*vag(g,S.W);return}
  g.fillStyle=p.f;g.fillRect(-1,-1,S.W+2,S.H+2);const tall=S.H>S.W,z=tall?S.W/560:S.H/H,W=tall?560:560,w=W*z,h=H*z;
  if(tall){for(let y=S.y+168-ceil((S.y+168)/(h+5))*(h+5);y<S.H;y+=h+5){g.save();g.translate(0,y);g.scale(z,z);yield*vag(g,W);g.restore()}}
  else for(let x=S.x+158-ceil((S.x+158)/(w+5))*(w+5);x<S.W;x+=w+5){g.save();g.translate(x,0);g.scale(z,z);yield*vag(g,W);g.restore()}},
];
designs['ziegler']={fa:'زیگلر',en:'Ziegler',from:'Sultanabad, today Arak',type:'ziegler',like:Array(5).fill(J+'ziegler-rugs/'),tone:['copper','ivory','black','navy','green'],
 dyes:[{k:'#241510',f:'#6E3219',g:'#A9552F',t:'#BD6B45',u:'#8E4322',d:'#1E2C45',a:'#E0C684',b:'#A23A26',c:'#7E96A8',s:'#7F7B3C',t2:'#B8963F',i:'#EFE2C2'},
  {k:'#2A2420',f:'#5C2A22',g:'#E5DCC6',t:'#D6C9AC',u:'#F0E9D8',d:'#1F2D4A',a:'#D07A72',b:'#B0362E',c:'#4C6C9A',s:'#5E7A4A',t2:'#B58A3E',i:'#F2EAD6'},
  {k:'#08080F',f:'#15162A',g:'#191B33',t:'#2A2D50',u:'#0F1020',d:'#0E0F1E',a:'#D8705A',b:'#982C24',c:'#6E90B0',s:'#7E8044',t2:'#A08A44',i:'#E8D9B8'},
  {k:'#0B0C16',f:'#1D2033',g:'#1F2340',t:'#333858',u:'#141728',d:'#12142A',a:'#D6C2A2',b:'#B0502F',c:'#2E4468',s:'#74804A',t2:'#C29A4B',i:'#EADCC0'},
  {k:'#20170F',f:'#4C4814',g:'#8E8A2C',t:'#A09C40',u:'#757120',d:'#222B48',a:'#DE9A92',b:'#A53A3C',c:'#8496A2',s:'#5E6E34',t2:'#C0923A',i:'#E9DCB8'}],
 draw:function*(g,w,h,p,o){yield*(o.v==4&&o.full?sheet5(g,w,h,S=>zieg[4](g,S,p),1):on(g,w,h,o,S=>zieg[o.v](g,S,p),o.v==4))}};
/* ================================================================ Saraband */
/* one boteh, tip up and bent to the right, l long. c=[body, edge, seed colours] */
const BOT='M0 50C-32 50-42 20-31-4C-22-24-2-32 4-46C10-60 34-60 37-42C38-32 26-28 22-36C18-30 20-24 27-14C40 6 42 26 32 38C24 48 12 50 0 50Z',BOP={};
const bot=(g,x,y,l,rot,sx,c,k,o={})=>at(g,x,y,rot,sx*l/108*(o.w||1),l/108,g=>{const P=BOP.a||(BOP.a=new Path2D(BOT)),z=108/l;g.lineJoin='round';
 if(c[1]){g.strokeStyle=k;g.lineWidth=z*(o.e||4.4);g.stroke(P);g.strokeStyle=c[1];g.lineWidth=z*(o.e||4.4)*.62;if(o.bead)g.setLineDash([z*1.9,z*1.2]);g.stroke(P);g.setLineDash([])}else{g.strokeStyle=k;g.lineWidth=z*2;g.stroke(P)}
 g.fillStyle=c[0];g.fill(P);if(l*K>40){g.save();g.scale(.62,.62);g.translate(2,10);g.strokeStyle=T(c[0],.12);g.lineWidth=z*1.1;g.stroke(P);g.restore()}
 const s=c[2];if(s){const q=[[0,28],[-15,14],[14,12],[-6,-2],[10,-10],[4,-26]];q.forEach(([a,b],i)=>da(g,a,b,(i?8:10)*(o.f||1),5,s[i%s.length],s[(i+1)%s.length],0));}
 if(o.foot)for(const e of[-1,0,1]){g.strokeStyle=o.foot;g.lineWidth=z*1.3;g.beginPath();g.moveTo(0,52);g.lineTo(e*14,66);g.stroke()}});
/* rows of botehs, tips turned over from row to row. On an upright sheet the rows still stand upright */
const rows=(g,S,ox,oy,a,b,fn,x1=1e9)=>{const t=S.tall;for(const[i,j,x,y]of grid(ox,oy,S.W,S.H,t?b:a,t?a:b)){const r=t?i:j,c=t?j:i,X=x+(!t&&r&1?a/2:0),Y=y+(t&&r&1?a/2:0);if(X>x1+a)continue;fn(X,Y,r,c,t?-PI/2:0)}};
const layR=(g,c,x,y,r,sx=1)=>at(g,x,y,r,1,1,g=>c.lay(g,0,0,sx,1));
/* the white stripe: a stiff broken vine, a narrow toothed boteh hanging in every bend */
const sheker=(w,f,s1,s2,cols,k,u,r=w*.86)=>({w,f,r,n:cols.length,m:1,u,un:.25,fn:(b,i)=>{const h=r/2,z=w*.3;ln(b,[[-z,-h],[-z,-h*.42],[z,h*.42],[z,h]],s1,3.6,k,1.6);ln(b,[[-z,-h],[-z,-h*.42],[z,h*.42],[z,h]],s2,1.3);
  for(const e of[-1,1]){ln(b,[[e*z*.2,e*h*.1],[e*z*.1,e*h*.55]],s1,1.4,k,.9);ln(b,[[-e*z,-e*h*.62],[-e*w*.42,-e*h*.62],[-e*w*.42,-e*h*.36]],s1,1.4,k,.9);da(b,-e*w*.42,-e*h*.24,w*.05,5,cols[(i+1)%cols.length][0],f,k);
   const c=cols[(i+(e>0?0:1))%cols.length];for(let t=-3;t<=3;t++)for(const q of[-1,1])pg(b,[[-e*z*.52+q*w*.06,e*(h*.5+t*w*.05)-w*.025],[-e*z*.52+q*w*.135,e*(h*.5+t*w*.05)],[-e*z*.52+q*w*.06,e*(h*.5+t*w*.05)+w*.025]],c[0]);bot(b,-e*z*.52,e*h*.5,w*.44,e>0?0:PI,-e,c,k,{w:.55,e:1.6,f:.8});
   da(b,e*z,e*h*.8,w*.055,6,cols[(i+2)%cols.length][0],f,k);leaf(b,e*z,e*h*.55,w*.17,e>0?2.6:-.5,.5,{s:s1,k},s1)}}});
const teeth=(w,f,c)=>({w,f,r:4,fn:b=>{pg(b,[[-w/2,-2],[w*.32,0],[-w/2,2]],c)}});
const SB='https://www.jozan.net/oriental-rugs-textiles/persian-rugs/sarabend-rugs/';
const sara=[
 /* rows of willow-like shrubs on brick rose */
 function*(g,S,p){const k=p.k,V=p.i,u=1.1,a=88,b=104,GR=p.s,GO=p.t2,BX=S.x+306;ground(g,S,['#8E3B30','#A5483B','#AE5244','#A5483B','#9A4236'],p,{un:.55,ab:.13});
  const tree=kc(92,112,u,g=>{const D='#2E2A2A';sh(g,'M-22 40C-16 48 16 48 22 40L14 41L-14 41Z',GR,k,1);for(const s of[-1,1])cv(g,`M${s*20} 41C${s*31} 38 ${s*32} 28 ${s*25} 28C${s*21} 28 ${s*22} 33 ${s*25} 33`,GO,2.2,k,1.2);ln(g,[[0,41],[0,-40]],D,3.2);ln(g,[[0,40],[0,-38]],'#6E4A34',1);
     for(const s of[-1,1])for(const[y,l,h]of[[30,24,42],[18,19,42],[6,14,38],[-8,9,30]]){cv(g,`M0 ${y}C${s*l*.7} ${y-2} ${s*l*1.1} ${y-h*.4} ${s*l*.92} ${y-h}`,D,1.7);for(let t=0;t<4;t++)leaf(g,s*l*(.86+.1*(t%2)),y-h*(.3+.2*t),8,-PI/2+s*(t%2?.7:-.7),.4,{s:t%2?GR:GO,k},[GR,GO,p.c,GR][t]);da(g,s*l*.92,y-h-2,3,5,[V,'#D9907C'][(y+20)%3?0:1],p.b,k)}
     for(let y=22;y>-36;y-=11)for(const s of[-1,1])leaf(g,0,y,9,-PI/2+s*.6,s*.4,p,GR);da(g,0,-43,5,6,V,p.b,k);da(g,0,45,3.4,5,GO,k,0)});
  const pl2=kc(46,112,u,g=>{for(const s of[-1,1])ln(g,[[s*1.7,50],[s*1.7,-28]],'#D9C79A',1.4,k,1);for(const[y,l]of[[36,14],[20,17],[4,15],[-12,11]])for(const s of[-1,1]){ln(g,[[s*2,y],[s*l,y]],'#D9C79A',1.2,k,.8);leaf(g,s*l*.6,y,8,-PI/2+s*.35,.4,p,GR);leaf(g,s*l*.6,y,7,PI/2-s*.35,.4,p,GO);dot(g,s*(l+2),y,1.8,V)}sun(g,0,-37,10,[[1,8,V],[.66,8,'#D9907C',.5]],p.c,GO,k)});yield;
  rows(g,S,S.x+224,S.y,a,b,(x,y,r,c,q)=>{layR(g,tree,x,y,q);layR(g,pl2,S.tall?x:x+a/2,S.tall?y+a/2:y,q)},BX);yield;
  const nv=(o)=>({w:42,f:'#26303A',r:34,n:3,o,m:1,u,un:.6,fn:(b,i)=>{const c=[GO,'#C2543F','#D9907C'][i];cv(b,'M0-17C15-9 15 9 0 17',GR,1.5,k,1);sun(b,-4,0,9.5,[[1,8,c],[.62,8,V,.5]],k,GO,k);leaf(b,10,-6,12,-.6,.5,p,GR);leaf(b,10,6,12,.6,-.5,p,GR);da(b,-14,-14,3.2,5,V,'#C2543F',0);da(b,15,0,3,5,'#C2543F',GO,0)}});
  const E=yield*bord(g,S,BX,[bBar(5,[V,'#C2543F',k],k),nv(0),{w:54,f:'#D9D2AC',r:46,n:2,m:1,u,un:.3,fn:(b,i)=>{ln(b,[[-15,-23],[-15,-9],[15,9],[15,23]],'#5E6E4A',3,k,1.4);for(const e of[-1,1]){sun(b,-e*10,e*13,8,[[1,8,i?'#B0402F':'#4A6A8C'],[.6,6,V]],GO,k,k);ln(b,[[-e*15,-e*15],[-e*22,-e*15],[-e*22,-e*6]],'#5E6E4A',1.4,k,.8);da(b,-e*22,-e*4,3.6,5,i?'#4A6A8C':'#B0402F',V,k);leaf(b,e*15,e*14,11,e>0?-.4:PI-.4,.4,p,GR)}}},nv(1),bBar(5,[V,'#C2543F',k],k),bS(34,'#A5483B')],k);twin(g,S,E)},
 /* navy botehs with a beaded edge, and the great white border */
 function*(g,S,p){const k=p.k,V=p.i,N=p.d,R=p.g,u=.95,a=36,b=39,BX=S.x+238;ground(g,S,[R],p,{un:.55,ab:.12});
  const B=[0,1,2].map(i=>kc(36,44,u,g=>{bot(g,-1,-1,30,0,1,[N,V,[['#C8452F',V],[p.s,'#C8452F'],[p.c,V]][i]],k,{bead:1,e:4.2,f:1.15});for(const s of[-1,0,1])ln(g,[[-1,16],[-1+s*5,20]],p.s,1.3)}));yield;
  rows(g,S,S.x+200,S.y,a,b,(x,y,r,c,q)=>layR(g,B[(abs(r)+abs(c)*2)%3],x,y,q),BX);yield;
  const nv=o=>({w:28,f:N,r:23,n:2,o,m:0,u,un:.6,fn:(b,i)=>{if(i){cv(b,'M-9 7C-2 9 6 4 4-3C2-9-6-7-5-2',V,2.4,k,1);leaf(b,-9,6,11,-1.4,.6,p,'#C8452F');leaf(b,4,4,10,.5,-.6,p,'#C8452F')}else sun(b,0,0,9.6,[[1,8,o?'#D98A5A':'#D98E8E'],[.6,6,V]],'#C8452F',N,k)}});
  const E=yield*bord(g,S,BX,[teeth(6,V,k),nv(0),bS(3,'#C8452F'),sheker(82,'#E8DBBC','#4E6A4A',V,[[N,0,[V,'#C8452F']],['#B0342A',0,[V,p.t2]],[N,0,[V,p.t2]]],k,u,74),bS(3,'#C8452F'),nv(1),teeth(6,V,k),bS(30,N)],k);twin(g,S,E)},
 /* plump light botehs close together on indigo */
 function*(g,S,p,ball){const k=p.k,V=p.i,R=p.b,A=p.a,u=.95,a=33,b=ball?31:34,BX=S.x+300;ground(g,S,[p.u,p.g,p.t,p.g,p.u],p,{un:.5,ab:.14,x0:S.x+90,x1:S.x+360});
  // ball: the boteh rolled up round, its tip only a small knob
  const B=ball?[0,1,2].map(i=>kc(36,38,u,g=>{const P='M0 13C-9 13-15 7-14-1C-13-8-6-10-2-15C3-17 5-12 4-10C11-9 15-3 14 3C12 10 8 13 0 13Z';sh(g,P,T(A,-.04),k,.9);g.save();g.scale(.84,.84);sh(g,P,A);g.restore();for(const[x,y]of[[0,6],[-7,1],[6,0],[-1,-5]])da(g,x,y,2.9,5,[R,'#8C4A2A',R][i],p.g,0);for(const[x,y]of[[-4,8],[4.5,6.5],[-6,-4],[3,-6]])dot(g,x,y,.9,i%2?p.s:'#8C4A2A');for(const s of[-1,0,1])ln(g,[[0,13],[s*5,17]],R,1.3)}))
   :[0,1,2].map(i=>kc(38,46,u,g=>{const P='M-1 16C-10 16-14 10-13 3C-12-4-7-7-5-12C-2-18 4-21 9.4-19C14.6-17 15.4-10.6 11.6-7.6C11.6-11 10-13.4 7-12.8C3.6-12 3.8-8 6.4-4C9 0 11 3 10 8C8.6 13 4 16-1 16Z';sh(g,P,T(A,-.03),k,1);g.save();g.translate(-.5,1.6);g.scale(.74,.76);sh(g,P,A,'#8C4A2A',.7);g.restore();for(const[x,y]of[[-1.6,9.4],[-6.6,3.6],[4,4],[-2,-2]])da(g,x,y,2.6,5,[R,'#8C4A2A',R][i],p.g,0);for(const[x,y]of[[-6,8.6],[3.6,9],[-1.6,4]])dot(g,x,y,.9,i%2?p.s:'#8C4A2A');}));yield;
  rows(g,S,S.x+198,S.y,a,b,(x,y,r,c,q)=>S.whole&&abs(r)>(ball?8:7)||layR(g,B[(abs(r)*2+abs(c))%3],x,y,q,r&1?-1:1),BX);yield;
  const nv=o=>({w:28,f:p.d,r:21,n:2,o,u,un:.6,fn:(b,i)=>{if(i){for(let e=0;e<4;e++){b.save();b.rotate(e*PI/2+PI/4);leaf(b,0,0,9.5,0,0,p,R);b.restore()}dot(b,0,0,2,A)}else sun(b,0,0,9.2,[[1,8,'#CC7A3E'],[.6,6,A]],R,k,k)}});const dl=bDot(5,R,[A],R,0,u,5);
  const E=yield*bord(g,S,BX,[dl,nv(0),dl,{w:62,f:'#DCCBA4',r:44,n:2,u,un:.3,fn:(b,i)=>{oc(b,0,0,13,R,k,1.2);oc(b,0,0,9.5,T(R,-.08));sun(b,0,0,9,[[1,8,A],[.55,6,'#CC7A3E']],p.g,A,k);for(const s of[-1,1]){ln(b,[[s*4,s*21],[s*14,s*17],[s*14,s*8],[s*22,s*4]],p.g,1.7);da(b,s*23,s*4,4,5,'#C98A80',R,k);leaf(b,s*14,s*15,11,s>0?.3:PI+.3,.5,p,R);leaf(b,-s*8,s*20,11,s>0?PI-.3:-.3,.5,p,p.g);bot(b,-s*21,s*13,17,s>0?0:PI,s*(i?1:-1),[i?p.g:R,0,[A]],k,{w:.7})}}},dl,nv(1),dl,bS(30,p.d)],k);twin(g,S,E)},
 /* the long red runner, seen across its whole width */
 function*(g,S,p){const k=p.k,V=p.i,N=p.d,u=.95,a=24,b=27,C=S.H/2,F=min(S.H/2-54,120);ground(g,S,[p.g],p,{un:.45,ab:.12});g.fillStyle='#7E241F';g.globalAlpha=.4;g.fillRect(S.x+276,0,15,S.H);g.globalAlpha=1;
  const cs=[V,p.t2,p.s,V,'#D98A5A'].map(c=>kc(26,30,u,g=>{bot(g,0,0,20.5,0,1,[N,0,0],k,{});const P=BOP.a||(BOP.a=new Path2D(BOT));at(g,-.4,1.6,0,.105,.105,g=>{g.fillStyle=c;g.fill(P)});dot(g,-.6,4.4,1.5,'#B03A34')}));yield;
  // rows stand across the runner, tips right in one, left in the next
  for(let i=-1-max(8,ceil(S.x/b));S.x+i*b<S.W+b;i++)for(let j=-7;j<8;j++){const x=S.x+13+i*b,y=C+(j+(i&1?.5:0))*a;if(abs(y-C)>F-8)continue;layR(g,cs[(abs(i)*2+abs(j))%5],x,y,PI/2,i&1?-1:1)}yield;
  const S2={W:S.H,H:S.W,x:C,y:S.x+230};g.save();g.transform(0,1,1,0,0,0);g.translate(C,0);for(const s of[1,-1]){g.save();g.scale(s,1);yield*bord(g,{...S2,H:S.W},F,[bBar(5,[N,'#C2A05A',p.g],k),bDot(8,N,['#C2543F',p.t2],V,0,u,8),sheker(max(44,min(58,C-F-14)),'#E2D6BD','#A8362E',N,[[N,0,[V,'#C2543F']],['#B4502F',0,[V,p.t2]],['#4A6A94',0,[V,'#C2543F']]],k,u,56),bDot(8,N,['#C2543F',p.t2],V,0,u,8),bBar(5,[N,'#C2A05A',p.g],k),bS(60,p.g)],k);g.restore()}g.restore();yield},
];
designs['saraband']={fa:'سرابند',en:'Saraband',from:'Saraband, Shazand',type:'saraband',like:['https://commons.wikimedia.org/wiki/File:Serabend_carpet,_ca._1880.jpg','https://www.sellingantiques.co.uk/962921/serabend-rug-with-botehs-persia-circa-1900-232m-x-125m/','https://www.knightsantiques.co.uk/598792/antique-north-west-persian-serabend-village-rug-boteh-design-circa-1900/',SB],tone:['rose','red','navy','red'],
 dyes:[{k:'#1E1614',f:'#6A2A22',g:'#A5483B',t:'#B85C4C',u:'#8A382D',d:'#26303A',a:'#D9D2AC',b:'#A8382F',c:'#5E7E8C',s:'#7E9068',t2:'#C9A450',i:'#E6DDBC'},
  {k:'#150E14',f:'#761D18',g:'#A8322A',t:'#BC483C',u:'#8C251F',d:'#22284A',a:'#E3D3B0',b:'#22284A',c:'#D98E8E',s:'#5E8054',t2:'#C99A48',i:'#EBDFC2'},
  {k:'#0A0E1C',f:'#17274A',g:'#1B2E58',t:'#2C4676',u:'#152444',d:'#131E3C',a:'#D2BA8A',b:'#A8432C',c:'#5B7AA4',s:'#7A7E50',t2:'#CC7A3E',i:'#E6D8B8'},
  {k:'#160C12',f:'#7A1E1C',g:'#B03A34',t:'#C24C44',u:'#942B27',d:'#23294A',a:'#E2D6BD',b:'#23294A',c:'#4A6A94',s:'#6E8463',t2:'#C9A04E',i:'#EADFC6'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,near(o,o.v==3?.7:0),S=>sara[o.v==4?2:o.v](g,S,p,o.v==4))}};
{const d=designs['saraband'];for(const[i,c]of[[2,'indigo']]){d.tone.push(c);d.dyes.push(d.dyes[i]);d.like.push(d.like[i])}}
/* ================================================================ Silk Kashan */
/* animals: thick strokes for body, neck, legs, all outlined together. They look to the right; the feet stand at y=20 */
const BEAST={
 goat:{c:[[-13,-3,6.6],[12,-4,6.4]],b:[['M-13-5Q0-3 12-5',8.4],['M12-7Q18-10 20-18',5],['M20-19L26-17',4.6],['M26-17L30-15',3],['M-15-1Q-20 5-18 11L-19 20',2.5],['M-11 1Q-10 7-13 12L-12 20',2.5],['M11 1L11 10L13 20',2.5],['M14-1Q21 4 19 11L21 19',2.5],['M-18-7Q-22-9-22-13',2.2],['M18-20L13-19',2]],x:[['M20-21Q16-34 5-33',1.9]]},
 deer:{c:[[-14,-3,6.4],[13,-4,6]],b:[['M-14-5Q0-2 13-6',8],['M13-7Q20-12 23-21',4.6],['M23-22L29-20',4.4],['M29-20L33-18',2.8],['M-16-1Q-24 3-27 9L-36 9',2.4],['M-12 1Q-18 7-23 13L-31 15',2.4],['M13 0Q22 5 27 4L34 0',2.4],['M15-3Q24-1 29-4L36-9',2.4],['M-19-7L-24-10',2.2],['M21-23L15-23',2]],x:[['M23-24Q18-31 21-40M20-31L12-35M20-35L27-39M19-28L25-32',1.5]],s:'#F0E2C0'},
 lion:{c:[[-14,-3,7],[12,-4,7.4]],b:[['M-14-5Q-1-1 12-6',9.4],['M-16-1Q-24 5-21 11L-23 19L-18 19',3.1],['M-12 2Q-10 8-13 13L-9 19L-4 19',3.1],['M13 0Q22 5 24 11L31 11',3.1],['M9 2Q12 9 14 14L21 17',3.1],['M-20-6Q-33-9-30-21Q-27-29-35-32',2],['M23-10L29-8',4.6]],mane:[18,-11,9.4],h:[21,-11,5.6]},
 tiger:{c:[[-15,-3,6.8],[12,-5,6.6]],b:[['M-15-5Q-1-2 12-6',9],['M-17-1Q-25 3-28 10L-36 11',3],['M-12 1Q-17 8-20 13L-28 17',3],['M13-1Q22 3 28-1L35 0',3],['M10 1Q15 8 20 10L28 10',3],['M-20-6Q-32-7-34-17Q-34-26-27-27',2],['M13-7L20-11',7.4],['M23-11L29-9',4.2]],h:[22,-12,5.4],z:1},
 ram:{c:[[-13,-3,7.6],[11,-4,7.4]],b:[['M-13-4Q0-4 11-5',12],['M12-7L19-14',6],['M19-15L25-12',5],['M25-12L29-9',3.2],['M-14 1L-17 10L-16 20',2.7],['M-10 2L-9 11L-11 20',2.7],['M11 1L11 11L13 20',2.7],['M14 0L18 9L17 20',2.7],['M-20-5L-22 0',2.6]],x:[['M19-18Q9-25 7-15Q8-8 14-10',2.2]]},
};
const beast=(g,x,y,s,q,c,k,fx=1,rot=0)=>at(g,x,y,rot,s*fx,s,g=>{const B=BEAST[q],e=1.5/s**.5;g.lineCap='round';g.lineJoin='round';for(const pass of[0,1]){for(const[d,w]of B.x||[]){g.strokeStyle=pass?T(c,-.12):k;g.lineWidth=w+(pass?0:e);g.stroke(new Path2D(d))}
   for(const[a,b,r]of B.c)dot(g,a,b,r+(pass?0:e/2),pass?c:k);
   if(B.mane)for(let i=0;i<13;i++){g.save();g.translate(B.mane[0],B.mane[1]);g.rotate(i*TAU/13);petal(g,B.mane[2]+3+(pass?0:e/2),3.4+(pass?0:e/2));g.fillStyle=pass?T(c,i&1?-.13:-.08):k;g.fill();g.restore()}for(const[d,w]of B.b){g.strokeStyle=pass?c:k;g.lineWidth=w+(pass?0:e);g.stroke(new Path2D(d))}if(B.h)dot(g,B.h[0],B.h[1],B.h[2]+(pass?0:e/2),pass?c:k)}
  cv(g,'M-13-7Q0-5 12-8',T(c,.09),1.5);for(const[a,b,r]of B.c){g.beginPath();g.arc(a,b,r*.62,a<0?-1.2:1.8,a<0?1.6:4.6);g.strokeStyle=T(c,-.13);g.lineWidth=.9;g.stroke();da(g,a,b,2,5,T(c,.14),T(c,-.14),0)}
  if(B.s)for(const[a,b]of[[-14,-3],[-9,-6],[-8,0],[-3,-4],[1,-7],[3,-1],[8,-5],[13,-7]])dot(g,a,b,1,B.s);
  if(B.z)for(const a of[-15,-10,-5,0,5,10])cv(g,`M${a}-9Q${a+2}-5 ${a-1}-1`,k,1.2);
  const E=q=='goat'?[24,-18]:q=='deer'?[26,-20]:q=='ram'?[23,-13]:q=='lion'?[23,-11]:q=='horse'?[23.4,-18.6]:[25,-12];dot(g,E[0],E[1],1.3,'#F4EACB');dot(g,E[0]+.2,E[1],.7,k)});
const bird=(g,x,y,s,c,w,k,fx=1)=>at(g,x,y,0,s*fx,s,g=>{cv(g,'M0 7L-1 12M3 7L4 12',k,1.1);sh(g,'M-12 2C-8-6 2-9 8-6C9-11 14-12 16-8L21-7L16-5C16 2 8 8-2 7L-17 13L-14 6Z',c,k,.9);sh(g,'M-8 1C-2-6 6-5 8 1C4 6-5 6-13 9Z',w,k,.5);cv(g,'M-6 2Q1-1 6 2',T(w,.12),.8);dot(g,12.5,-8,.9,k)});
/* the spotted dragon of the animal carpets, after the Chinese manner: a long scaled body, four clawed feet, flames at the
   shoulders. It looks to the right like the other beasts */
const dragon=(g,x,y,s,c,k,fx=1)=>at(g,x,y,0,s*fx,s,g=>{const FL='#D9A640',CL='#E6CB8E',BE='#E8DCC0',D=T(c,-.1);
 const q=walk([[-45,-13],[-50,-24],[-37,-29],[-34,-19],[-31,-8],[-25,1],[-12,1],[2,1],[7,-7],[15,-9],[21,-11],[17,-19],[22,-25]],20),n=q.length,wd=t=>t<.3?1.2+t*13:t<.72?5.1+2.2*sin((t-.3)/.42*PI):5.1-(t-.72)*6;
 const N=q.map(([a,b],i)=>{const u=q[max(0,i-1)],v=q[min(n-1,i+1)],l=hypot(v[0]-u[0],v[1]-u[1])||1;return[-(v[1]-u[1])/l,(v[0]-u[0])/l]}),up=(i,m)=>[q[i][0]-N[i][0]*m,q[i][1]-N[i][1]*m];
 const wisp=(x,y,a,l)=>at(g,x,y,a,l/20,l/20,g=>{sh(g,'M0 4C-6-2-2-8-7-15C2-12 4-7 3-3C6-6 5-11 9-14C10-6 8 1 4 5Z',FL,k,1);sh(g,'M0 2C-2-2 0-6-2-9C2-6 3-3 2 1Z','#C9553A')});
 wisp(-20,-4,-.7,17);wisp(-2,-6,-.35,15);wisp(12,-14,-.75,15);
 const leg=(d,f,far)=>{const P=new Path2D(d);g.lineCap='round';g.lineJoin='round';for(const[w,h]of[[far?4.6:5.4,k],[far?3:3.8,far?D:c]]){g.strokeStyle=h;g.lineWidth=w;g.stroke(P)}for(const a of[-.5,.1,.7])cv(g,`M${f[0]} ${f[1]}l${cos(a)*5} ${sin(a)*5-.6}`,CL,1.1,k,1.1)};
 leg('M-19 1Q-27 6-24 11L-31 16',[-31,16],1);leg('M9-3Q19-2 23 3L30 0',[30,0],1);
 // the ridge of the back
 for(let i=6;i<n-6;i+=4){const a=up(i-2,wd(i/n)-.4),b=up(i+2,wd(i/n)-.4),t=up(i-3,wd(i/n)+4.4);pg(g,[a,t,b],FL,k,.8)}
 const O=[...q.map((_,i)=>up(i,wd(i/n))),...q.map((_,i)=>up(i,-wd(i/n))).reverse()];pg(g,O,c,k,1.1);
 // pale belly, scales, dark spots
 pg(g,[...q.map((_,i)=>up(i,-wd(i/n)*.42)),...q.map((_,i)=>up(i,-wd(i/n)*.92)).reverse()],BE);for(let i=22;i<n-4;i+=3){const a=up(i,-wd(i/n)*.45),b=up(i,-wd(i/n)*.9);ln(g,[a,b],D,.6)}
 for(let i=14;i<n-5;i+=4){const[a,b]=up(i,wd(i/n)*.3);dot(g,a,b,1.45,k);dot(g,a,b,.75,i%8<4?FL:BE)}
 // flame at the end of the tail
 at(g,-45,-13,2.2,1,1,g=>{sh(g,'M-2-2C2-8 10-8 15-2C10-3 9 0 13 4C6 5 0 4-2 2Z',FL,k,.9)});
 leg('M-13 3Q-9 9-14 13L-10 18L-5 18',[-5,18]);leg('M5-1Q13 5 11 11L18 14',[18,14]);
 // mane, horns, beard, head with open jaws
 for(const[a,l]of[[2.5,13],[2.95,14],[3.4,12],[2.05,10]])at(g,21,-26,a,1,1,g=>{sh(g,`M0-2.6Q${l*.6}-4 ${l} 1Q${l*.5} 0 0 2.6Z`,FL,k,.8)});
 cv(g,'M21-30Q15-35 13-41M24-31Q21-37 22-43',BE,1.7,k,1.2);
 sh(g,'M25-24C29-22 33-20 37-21C35-17 28-16 23-19Z',c,k,.9);sh(g,'M27-24L36-22L30-20Z','#B8402F');
 sh(g,'M17-22C15-29 21-34 27-32C31-33 34-31 37-32C41-31 41-27 38-26C35-25 33-26 31-24L26-23C24-19 19-18 17-22Z',c,k,1);
 for(const x of[31.5,34.5])pg(g,[[x-1,-25.6],[x+1,-25.8],[x+.2,-23]],BE);cv(g,'M36-32Q41-37 45-33',FL,.9,k,.8);cv(g,'M24-18Q25-13 22-11M27-17.6Q29-13 27-10',BE,.9,k,.7);cv(g,'M24-31Q28-33 30-30',k,1);dot(g,26.6,-28.4,1.9,k);dot(g,26.6,-28.4,1.5,'#F4EACB');dot(g,27,-28.4,.75,k);dot(g,37.6,-29.4,.6,k)});
/* points along a cubic path, for branches that carry leaves */
const walk=(P,n=26)=>{const q=[];for(let s=0;s+3<P.length;s+=3)for(let i=0;i<n;i++){const t=i/n,u=1-t,f=j=>u*u*u*P[s][j]+3*u*u*t*P[s+1][j]+3*u*t*t*P[s+2][j]+t*t*t*P[s+3][j];q.push([f(0),f(1)])}q.push(P[P.length-1]);return q};
/* a bough that grows thinner; returns its points */
const bough=(g,P,w0,w1,c,k)=>{const q=walk(P),n=q.length,L=[],R=[];q.forEach(([x,y],i)=>{const a=q[max(0,i-1)],b=q[min(n-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1,w=(w0+(w1-w0)*i/n)/2*(1+.16*sin(i*1.3));L.push([x-(b[1]-a[1])/l*w,y+(b[0]-a[0])/l*w]);R.push([x+(b[1]-a[1])/l*w,y-(b[0]-a[0])/l*w])});const O=[...L,...R.reverse()];pg(g,O,c,k,.9);pl(g,q);g.strokeStyle=T(c,.1);g.lineWidth=w1*.35;g.stroke();return q};
const wide=(b,q,w)=>{pl(b,q);b.lineWidth=w;b.lineCap='round';b.strokeStyle='#000';b.stroke()};
/* an engine stripe turned to run down the carpet at x, its pattern centred on S.y */
function*eng(g,S,x,w,fn){g.save();g.beginPath();g.rect(x,-1,w,S.H+2);g.clip();g.transform(0,1,1,0,x,0);yield*fn(g,S.H,S.y);g.restore();yield}
const eG=(g,S,x,w,p,v,d)=>eng(g,S,x,w,function*(g,L){guard(g,L,0,w,p,v,d)}),eM=(g,S,x,w,p,gd,o={})=>eng(g,S,x,w,(g,L,y)=>main(g,L,0,w,p,gd,{off:y,...o}));
const silk=[
 /* the winding tree in its ivory niche, with birds, fruit and small gold goats */
 function*(g,S,p){const k=p.k,X=S.x,Y=S.y,V=p.i,CO='#A8644F',BR='#6E4630',GO='#C0A04F',BX=X+292,wd=min(S.W+8,BX)|0;ground(g,S,[p.g],p,{un:.55,ab:.05});
  // half of the pattern, from the axis outwards
  const M=[[0,210],[10,150],[60,150],[150,132],[232,112],[272,60],[214,18],[168,-14],[146,-44],[196,-84],[238,-112],[214,-170],[120,-190]],N=[[70,146],[130,170],[210,176],[262,150]],A=[[X+262,S.H+40],[X+262,Y+60],[X+262,Y-20],[X+262,Y-52],[X+262,Y-92],[X+226,Y-92],[X+214,Y-122],[X+204,Y-150],[X+160,Y-150],[X+130,Y-190]].map(([x,y])=>[x-X,y-Y]);
  const arch=walk(A),W=ceil(max(300,S.x+4)),H=ceil(S.H),q1=walk(M),q2=walk(N);
  const inside=b=>{b.beginPath();b.moveTo(-9,H+60);arch.forEach(([x,y])=>b.lineTo(x,y+Y));b.lineTo(-9,-60);b.closePath()};
  const fr=[[212,38,.5],[182,-34,2.4],[128,120,-1.2],[214,-92,1]],bi=[[150,46,1,'#4A6E94',GO],[176,-66,1,'#7E3A50',GO],[236,30,-1,'#5E8C86',CO]],go=[[180,84,1.15]];
  const list=field(W,H,b=>{inside(b);b.fill();b.globalCompositeOperation='destination-out';wide(b,arch.map(([x,y])=>[x,y+Y]),16);b.translate(0,Y);wide(b,q1,46);wide(b,q2,9);for(const[x,y]of fr){b.beginPath();b.arc(x,y,20,0,TAU);b.fill()}for(const[x,y]of bi){b.beginPath();b.arc(x,y,22,0,TAU);b.fill()}for(const[x,y]of go){b.beginPath();b.ellipse(x,y,44,34,0,0,TAU);b.fill()}for(const x of[238,112]){b.beginPath();b.arc(x,92,17,0,TAU);b.fill()}},{...p,b:'#7E3A50'},{sym:0,seed:14,scale:1.0,big:.0,gap:3.4,fill:.35,ox:0,oy:Y});yield;
  // twigs that spring from the boughs
  const half=function*(g){yield*play(g,list,60);g.save();g.translate(0,Y);bough(g,N,6,2,BR,k);const q=bough(g,M,11,3.4,BR,k);
     for(let i=8,s=1;i<q.length-3;i+=2,s=-s){const[x,y]=q[i],a=atan2(q[i+1][1]-y,q[i+1][0]-x)+s*1.05,l=12+i%3*5,e=[x+cos(a)*l,y+sin(a)*l];ln(g,[[x,y],e],BR,1.8,k,.9);leaf(g,x+cos(a)*l*.45,y+sin(a)*l*.45,13,a+.8*s,.6*s,p,p.s);leaf(g,x+cos(a)*l*.6,y+sin(a)*l*.6,12,a-.8*s,-.6*s,p,i%2?p.t2:p.s);i%3?rosette(g,e[0],e[1],7,8,{...p,b:'#7E3A50'},a,i%4):palmette(g,e[0],e[1],9.5,a,p,i%3)}
     for(const[x,y,r]of fr)at(g,x,y,r,1,1,g=>{for(let i=-2;i<=2;i++)leaf(g,-9,0,14,PI+i*.5,i*.2,p,p.s);ogee(g,17,11,-12);ink(g,'#8A5A2A',k,1.8);ogee(g,15.4,9.4,-10.6);g.fillStyle='#C08A3C';g.fill();g.save();ogee(g,15.4,9.4,-10.6);g.clip();for(let i=-5;i<6;i++){ln(g,[[i*5-14,-14],[i*5+14,14]],'#8A5A2A',.8);ln(g,[[i*5-14,14],[i*5+14,-14]],'#8A5A2A',.8)}g.restore()});
     // vine leaves and grapes low in the niche
     for(const[x,y,s]of[[238,90,1],[112,84,-1]]){for(let j=0;j<4;j++)for(let i=0;i<4-j;i++)ci(g,x+(i-(3-j)/2)*5.4,y+j*4.8,2.9,j&1?'#7E3A50':'#5C3A6E',k,.5);for(const a of[-2.5,-1.57,-.6])leaf(g,x,y-3,15,a,.3,p,'#5E8C66')}
     for(const[x,y,f,c,w]of bi)bird(g,x,y,1.05,c,w,k,f);g.restore();
     // spandrel: old gold with fine branches
     g.save();g.translate(0,Y);const sp=()=>{g.beginPath();g.moveTo(W+9,S.H);arch.forEach(([x,y])=>g.lineTo(x,y));g.lineTo(-9,-S.H);g.lineTo(W+9,-S.H);g.closePath()};sp();g.fillStyle=GO;g.fill();g.save();g.clip();under(g,0,-S.H,W+9,2*S.H,{t:T(GO,.07),u:T(GO,-.09)},3,.9);for(const[x,y,z,s]of[[286,-150,2.2,1],[250,-140,.4,-1],[276,-104,3.4,1],[284,-72,1.9,-1],[279,-30,1.6,1],[281,20,1.7,-1],[279,66,1.6,1],[226,-154,2.8,1],[296,-122,1.2,-1]]){scroll(g,x,y,z,36,.05*s,'#7E5A2A',1.3);rosette(g,x,y,5.4,8,p,0,(x+y&3));leaf(g,x+4,y+3,12,z+1,.6,p,'#6E7A3A');leaf(g,x-4,y+2,11,z+2.6,-.6,p,CO);rosette(g,x+cos(z)*14,y+sin(z)*14+8,3.6,6,p,0,(x&3))}g.restore();
     for(const[w,c]of[[10,k],[8.4,CO],[4.6,k],[3.4,V]]){pl(g,arch);g.lineJoin='round';g.strokeStyle=c;g.lineWidth=w;g.stroke()}g.restore()};
  for(const s of[1,-1]){g.save();g.translate(X,0);g.scale(s,1);yield*half(g);g.restore();yield}
  // goats on the ground at the foot
  for(const s of[1,-1])for(const[x,y,z]of go)beast(g,X+s*x,Y+y,z,'goat','#C9A24A',k,-s);
  if(BX<S.W){yield*eG(g,S,BX,12,{...p,b:CO},3,'#2E516F');yield*eM(g,S,BX+12,84,{...p,s:'#C9A96A',t2:'#5E8C86',a:V,b:'#2E516F'},CO,{step:.8});
   const ct=cell(60,150,g=>{const O=quad([[25,0],[25,40],[21,50],[12,56],[7,66],[0,72]]);pg(g,O,GO,k,1.4);pg(g,O.map(([x,y])=>[x*.88,y*.95]),'#2E516F',k,.7);g.save();trace(g,O.map(([x,y])=>[x*.88,y*.95]));g.clip();under(g,-30,-75,60,150,{t:'#4A7090',u:'#1E3A54'},2,.8);g.restore();g.save();g.rotate(PI/2);beast(g,0,0,1.0,'deer','#D0A850',k);g.restore();for(const s of[-1,1]){palmette(g,0,s*52,7,s*PI/2,p,0);for(const e of[-1,1]){leaf(g,e*8,s*40,11,s*1.6+e*.3,.4,p,'#C9A96A')}rosette(g,-13*s,s*30,4,6,p,0,0)}});
   for(const y of[-1,0,1])ct.lay(g,BX+54,Y+y*196);yield*eG(g,S,BX+96,12,{...p,b:CO},3,'#2E516F');g.fillStyle='#7E3A2E';g.fillRect(BX+108,-1,30,S.H+2);twin(g,S,BX+138)}},
 /* a crimson vase garden under a stepped arch */
 function*(g,S,p){const k=p.k,X=S.x,Y=S.y,V=p.i,CR='#7A1F35',GO='#C49A48',BL='#4A78A0',DG='#2C3322',BX=X+300;ground(g,S,[p.g],p,{un:.45,ab:.05});
  const W=ceil(max(304,X+4)),H=ceil(S.H),base=S.H-Y; // the ground line is the lower edge of the view
  const arch=[[276,base+30],[276,-36],[258,-36],[258,-58],[236,-58],[236,-78],[206,-78],[206,-96],[166,-96],[166,-112],[110,-112],[110,-126],[0,-126]];
  const T1=[[190,base+20],[194,base-40],[232,70],[226,24],[222,-10],[238,-28],[250,-44]],q1=walk(T1);
  const list=field(W,H,b=>{b.translate(0,Y);b.beginPath();b.moveTo(-9,S.H);arch.forEach(([x,y])=>b.lineTo(x,y));b.lineTo(-9,-126);b.closePath();b.fill();b.globalCompositeOperation='destination-out';wide(b,arch,17);wide(b,q1,58);b.fillRect(120,base-92,66,99);b.fillRect(246,base-130,40,140)},p,{sym:0,seed:21,scale:.95,big:0,gap:2.8,fill:.4,ox:0,oy:Y});yield;
  const vase=(g,s)=>{for(const e of[-1,1])cv(g,`M${e*7}-22C${e*20}-26 ${e*21}-10 ${e*12}-6`,GO,2.6,k,1.4);sh(g,'M-8-34L8-34L6-28C5-22 14-18 15-6C16 6 8 12 6 16L10 21L-10 21L-6 16C-8 12-16 6-15-6C-14-18-5-22-6-28Z',CR,k,1.1);sh(g,'M-11-4C-9-12-3-16-3-22L-1-22C-1-14-7-8-7 2Z',T(CR,.13));ln(g,[[-14,-3],[14,-3]],GO,1.6);da(g,0,4,4.6,6,GO,BL,k);ln(g,[[-7,-29],[7,-29]],GO,1.4);sh(g,'M-14 21L14 21L16 27L-16 27Z',BL,k,.9);for(let i=-3;i<4;i++)bx(g,i*4.6,30,2.2,2.2,i&1?V:k)};
  const half=function*(g){yield*play(g,list,60);g.save();g.translate(0,Y);
     // the leaning tree
     const q=bough(g,T1,9,2.4,'#3E4A2A',k);for(let i=4,s=1;i<q.length-1;i+=2,s=-s){const[x,y]=q[i],l=14+(i*7%5)*3.2,a=-PI/2+s*(1.15-.2*(i%3)),e=[x+cos(a)*l,y+sin(a)*l];ln(g,[[x,y],e],'#3E4A2A',1.3,k,.7);leaf(g,x+cos(a)*l*.5,y+sin(a)*l*.5,9,a+.7,.5,p,p.s);leaf(g,x+cos(a)*l*.7,y+sin(a)*l*.7,9,a-.7,-.5,p,p.t2);rosette(g,e[0],e[1],i%3?4.4:5.8,i%3?6:8,{...p,b:'#A83238'},a,i%2?1:0)}
     // a small cypress between the tree and the edge of the field
     at(g,247,base-4,0,.66,.72,g=>{two(g,g=>{sh(g,'M-1 0C-26-6-34-34-24-66C-18-92-6-112-1-132Z',BL,k,1.2)});sh(g,'M0 0C-24-6-32-34-22-66C-16-92-5-112 0-130C5-112 16-92 22-66C32-34 24-6 0 0Z',BL);sh(g,'M0-6C-19-12-26-36-18-64C-13-86-5-100 0-116C5-100 13-86 18-64C26-36 19-12 0-6Z',CR,k,.8);two(g,g=>{for(let i=0;i<7;i++){leaf(g,0,-12-i*14,19-i*2,PI+.65,-.5,p,i%2?GO:BL);dot(g,-9+i*.8,-20-i*13,1.3,V)}});bx(g,0,3,4,5,'#3E4A2A',k)});
     // the small vase and its bouquet
     at(g,154,base-36,0,1.12,1.12,g=>{for(const[x,y]of[[0,-66],[-15,-58],[15,-58],[-22,-44],[22,-44],[-8,-50],[8,-50]]){cv(g,`M0-32Q${x*.3}-44 ${x} ${y}`,'#3E4A2A',1.3,k,.7);leaf(g,x*.5,(y-34)/2,10,-PI/2+x*.05,.4,p,p.s)}rosette(g,0,-68,8,10,{...p,a:CR,b:V},0,0);for(const s of[-1,1]){rosette(g,s*16,-59,6.6,8,{...p,a:BL},0,0);rosette(g,s*23,-44,5.6,8,{...p,a:CR,b:GO},0,0);rosette(g,s*8,-50,5,6,p,0,1)}vase(g)});
     // spandrel, dark, in steps
     const sp=()=>{g.beginPath();g.moveTo(W+9,S.H);arch.forEach(([x,y])=>g.lineTo(x,y));g.lineTo(0,-S.H);g.lineTo(W+9,-S.H);g.closePath()};sp();g.fillStyle=DG;g.fill();g.save();g.clip();under(g,0,-S.H,W+9,2*S.H,{t:T(DG,.08),u:T(DG,-.06)},3,.9);{const Rn=rng(8),had=[],top=x=>{let y=-126;for(const[a,b]of arch)if(a>=x&&b>y)y=b;return x>276?S.H:y};for(let i=0;i<900;i++){const x=Rn()*300,y=-162+Rn()*260,r=had.length%3?4:6.4;if(y>top(x+(x>262?0:6))-r-6||(x<284&&y>-46)||x>297||had.some(([a,b,q])=>hypot(a-x,b-y)<q+r+6))continue;had.push([x,y,r]);const a=Rn()*TAU;scroll(g,x,y,a,13,.1,GO,.9);leaf(g,x+3,y+2,11,a+1.5,.5,p,p.t2);leaf(g,x-3,y+2,10,a+3,.5,p,p.s);rosette(g,x,y,r,r>5?8:6,{...p,a:had.length%2?'#C04A4A':V},0,had.length%2)}}g.restore();
     for(const[w,c]of[[10,k],[8,GO],[4.4,k],[3.2,V]]){pl(g,arch);g.lineJoin='miter';g.strokeStyle=c;g.lineWidth=w;g.stroke()}g.restore()};
  for(const s of[1,-1]){g.save();g.translate(X,0);g.scale(s,1);yield*half(g);g.restore();yield}
  if(BX<S.W){const RB='#9A5A4A',sl={w:32,f:RB,r:15,un:.6,fn:b=>{leaf(b,-12,5,21,-.5,.4,p,'#D8B07A');leaf(b,-4,7,17,-.3,-.4,p,p.s);rosette(b,9,-3,4,6,{...p,a:V},0,0)}},ed=bDot(6,GO,[CR],V,0,0,6);
   const E=yield*bord(g,S,BX,[ed,sl,ed,{w:70,f:CR,r:66,n:3,un:.6,fn:(b,i)=>{const L='#9CC0CC';if(i==0)at(b,0,6,0,.92,.92,b=>{for(const s of[-1,1])cv(b,`M${s*6}-20C${s*17}-24 ${s*18}-9 ${s*10}-6`,L,2);sh(b,'M-7-28L7-28L5-22C12-16 14 2 4 10L8 16L-8 16L-4 10C-14 2-12-16-5-22Z',L,k,1);da(b,0,-6,5,6,V,CR,0);for(const s of[-1,0,1])rosette(b,s*10,-34+abs(s)*4,4.4,6,p,0,0)});
       else if(i==1){for(const s of[-1,1])for(const e of[-1,1])cv(b,`M0 0C${s*8} ${e*12} ${s*22} ${e*12} ${s*20} ${e*2}`,L,1.8,k,1);sun(b,0,0,10,[[1,8,V],[.66,8,L,.5]],CR,V,k);for(const s of[-1,1]){leaf(b,0,s*10,14,s*PI/2,.2,p,V);da(b,0,s*27,3.6,5,GO,CR,0)}}
       else at(b,0,0,0,.95,.95,b=>{cv(b,'M0-30L0-18M-9-6L0-19L9-6',GO,1.4);sh(b,'M-9-8L9-8L12 4C10 14-10 14-12 4Z',V,k,1);sh(b,'M-6-3L6-3L8 4C6 9-6 9-8 4Z',L);sh(b,'M0 13L4 19L0 25L-4 19Z',GO,k,.6);for(const s of[-1,1])leaf(b,s*10,-4,14,s>0?-.6:PI+.6,.4,p,L)})}},ed,sl,ed,bS(26,CR)],k);twin(g,S,E)}},
 /* beasts between single plants, on crimson */
 function*(g,S,p){const k=p.k,X=S.x,Y=S.y,V=p.i,BX=X+352,u=0;ground(g,S,[p.g],p,{un:.6,ab:.05});
  const PW=236,PH=250,R=[['lion',-58,-66,1.15,1,'#C9792F'],['deer',-18,-48,1.1,-1,'#D9C08A'],['tiger',52,38,1.2,1,'#D9A640'],['ram',-56,58,1.05,1,'#DCD0AC'],['goat',66,-74,1.05,-1,'#8FA878'],['deer',-6,102,1.05,1,'#C9A350']];
  const art=ram=>cell(PW+90,PH+90,g=>{
     const plant=(x,y,h,n,v)=>{cv(g,`M${x} ${y}C${x-5} ${y-h*.4} ${x+6} ${y-h*.6} ${x} ${y-h}`,'#7E8E54',1.7,k,1);for(let i=0;i<n;i++){const s=i%2?1:-1,z=y-h*(.2+.7*i/n),l=12+(i*5%3)*3;cv(g,`M${x} ${z}Q${x+s*l*.6} ${z-2} ${x+s*l} ${z-l*.6}`,'#7E8E54',1.2,k,.8);leaf(g,x+s*l*.5,z-3,11,-PI/2+s*.9,s*.6,p,i%3?p.s:p.c);rosette(g,x+s*(l+2),z-l*.6-2,i%3?4.2:5.6,i%3?6:8,p,0,(i+v)%4)}palmette(g,x,y-h-3,10,-PI/2,p,v%3);for(const s of[-1,1])leaf(g,x,y,14,s>0?-.35:PI+.35,-s*.6,p,p.s)};
     const rock=(x,y)=>{for(const[a,b,r,c]of[[-11,2,7,'#5B7A9A'],[9,3,8,'#7E5A7A'],[-1,-3,9,'#8FA878'],[16,6,5,'#C9A350'],[-18,6,5,'#C9A350']]){ci(g,x+a,y+b,r,c,k,.9);ci(g,x+a-r*.2,y+b-r*.2,r*.55,T(c,.09),0)}};
     rock(20,-2);rock(-98,16);plant(20,-6,50,5,0);plant(-98,12,58,6,1);plant(92,-10,46,5,2);plant(20,108,54,5,1);plant(-60,122,40,4,2);plant(98,112,52,5,0);
     for(const[q,x,y,s,f,c]of R)if(ram||q!='ram')beast(g,x,y,s,q,c,k,f);bird(g,24,-104,1,'#9CB4C4','#C9792F',k,-1);bird(g,-104,-60,.95,'#D9C08A','#5B7A9A',k,1);bird(g,64,82,.9,'#C98A8A',V,k,-1);dragon(g,-39,1,.87,'#5B8A68',k);
     // single sprigs, each on its own root, wherever a beast leaves room
     const Rn=rng(6),had=[[24,-104,24],[-104,-60,24],[64,82,22],[20,-2,26],[-98,16,26],...R.map(([,x,y])=>[x,y-3,41]),...[[20,-6,50],[-98,12,58],[92,-10,46],[20,108,54],[-60,122,40],[98,112,52]].flatMap(([x,y,h])=>[[x,y-h*.35,22],[x,y-h*.9,24]])];
     for(let i=0;i<1500;i++){const x=(Rn()-.5)*(PW+6),y=(Rn()-.5)*(PH+6),big=i<700,r=big?15:8;if(had.some(([a,b,q])=>[-PW,0,PW].some(e=>[-PH,0,PH].some(f=>hypot(a+e-x,b+f-y)<q+r-3))))continue;had.push([x,y,r]);const n=had.length;if([[-68,-8],[-44,0],[-18,-8]].some(([a,b])=>hypot(a-x,b-y)<r+22))continue;if(big){ln(g,[[x,y+13],[x,y-6]],'#7E8E54',1.4,k,.9);for(const s of[-1,1]){leaf(g,x,y+10,12,-PI/2+s*1.1,s*.6,p,p.s);leaf(g,x,y+3,9,-PI/2+s*.8,s*.6,p,p.c);rosette(g,x+s*8,y-3,3.6,6,p,0,n%4)}rosette(g,x,y-9,5.6,8,p,0,n%3)}else{rosette(g,x,y,4,6,p,0,n%4);leaf(g,x+3,y+2,9,.9,.5,p,p.s);leaf(g,x-3,y+2,9,2.2,-.5,p,p.s)}}}),t=art(1),t0=S.whole?art(0):t;yield; // seen whole, the ram that the upper border would cut is left out
  for(let i=-2;i<8;i++)for(let j=-2;j<=2;j++)(j<0?t0:t).lay(g,X+242+i*PW,Y-18+j*PH,i&1?-1:1,1);yield;
  if(BX<S.W){const q={...p,b:'#8F2B34',s:'#C9A350',t2:'#5B7A57'};yield*eG(g,S,BX,10,p,2);yield*eG(g,S,BX+10,16,{...q,b:'#C9A350',a:V},0,'#D8C48C');yield*eM(g,S,BX+26,70,q,'#22304F',{v:0});yield*eG(g,S,BX+96,16,{...q,b:'#C9A350',a:V},0,'#D8C48C');yield*eG(g,S,BX+112,10,p,2);g.fillStyle='#6A1C28';g.fillRect(BX+122,-1,26,S.H+2);twin(g,S,BX+148)}},
 /* the eight-lobed medallion */
 function*(g,S,p){const k=p.k,V=p.a,GO=p.t2,N='#1C2540',BX=S.x+346;ground(g,S,[p.g],p,{un:.6,ab:.07});
  const petals=(g,add,f)=>{for(let i=0;i<8;i++){g.save();g.rotate(i*TAU/8);ogee(g,(i&1?212:232)+add,(i&1?47:50)+add*.7,58);g.fillStyle=f;g.fill();g.restore()}dot(g,0,0,140+add*.5,f)};
  const X=ceil(max(S.x,BX+4-S.x)),Yh=ceil(S.Q),cr=q=>[[118,0],[112,18],[96,22],[88,40],[92,58],[74,64],[56,80],[40,84],[36,100],[14,106],[0,112]];
  const corner=(b,z)=>{b.beginPath();b.moveTo(BX-S.x+9,Yh+9);cr().forEach(([x,y])=>b.lineTo(BX-S.x-x*z,Yh-y*z));b.closePath()};
  const gold={...p,a:'#D8B45A',b:'#A83A2C',c:'#8FA878',i:V};
  const list=field(X,Yh,b=>{b.fillStyle='#000';b.fillRect(0,0,BX-S.x,Yh);b.globalCompositeOperation='destination-out';petals(b,13,'#000');b.beginPath();b.arc(262,0,19,0,TAU);b.fill();corner(b,1.1);b.fill()},{...gold,a:'#E6CB88',b:'#D9A03E',c:'#2B3F66'},{seed:9,scale:1.35,big:2,gap:2.4,fill:.6});yield;yield*four(g,S.x,S.y,S.W,S.H,list);
  for(const a of[1,-1])for(const b of[1,-1]){g.save();g.translate(S.x,S.y);g.scale(a,b);corner(g,1.04);g.fillStyle=k;g.fill();corner(g,1.025);g.fillStyle=GO;g.fill();corner(g,.98);g.fillStyle=k;g.fill();corner(g,.965);g.fillStyle='#E2D2A4';g.fill();g.save();g.clip();under(g,BX-S.x-120,Yh-120,130,130,{t:'#F0E4C0',u:'#C9B480'},3,.8);g.translate(BX-S.x,Yh);palmette(g,-46,-44,21,-2.36,{...p,a:'#D8B45A',b:'#A83A2C',c:N},0);for(const[x,y,z]of[[-86,-16,.6],[-20,-82,2.2],[-76,-44,3],[-46,-72,4]]){scroll(g,x,y,z,26,.08,'#7E6A3A',1.2);rosette(g,x,y,5.4,8,p,0,1)}for(const[x,y]of[[-100,-8],[-10,-98],[-26,-24],[-60,-14],[-14,-54]]){rosette(g,x,y,4,6,p,0,2);leaf(g,x-3,y-3,11,x,.5,p,'#5E7A4E')}g.restore();g.restore()}yield;
  g.save();g.translate(S.x,S.y);
  for(const s of[1,-1])at(g,s*262,0,0,s,1,g=>{sh(g,'M-15 0C-10-6-9-14 0-14C5-14 8-9 18 0C8 9 5 14 0 14C-9 14-10 6-15 0Z',N,V,1.4);palmette(g,-1,0,8,0,{...p,a:'#D8B45A'},0)});
  petals(g,7,k);petals(g,5.4,GO);petals(g,2.4,k);petals(g,.8,N);yield;
  const ax=cell(140,116,g=>{g.translate(-170,0);under(g,110,-30,100,60,{t:T(N,.07),u:T(N,-.05)},3,.8);for(const s of[-1,1]){cv(g,`M118 ${s*4}C130 ${s*34} 160 ${s*38} 186 ${s*30}S210 ${s*8} 222 0`,V,3.4,k,1.4);fork(g,140,s*30,25,s*-.5+(s<0?0:0),V,k,s);fork(g,190,s*26,20,s*.9,V,k,s);leaf(g,126,s*10,15,s*.8,.5*s,p,p.s)}palmette(g,166,0,25,0,{...p,a:'#D8B45A',b:'#B5402F',c:V},0);rosette(g,209,0,5,8,p,0,0);for(const s of[-1,1]){rosette(g,150,s*42,4,6,p,0,0);rosette(g,200,s*15,3.8,6,p,0,1)}});
  const dg=cell(130,110,g=>{g.translate(-155,0);const sq=(r,f,q)=>di(g,164,0,r,r*.94,f,q,1.2);sq(37,V,k);sq(31,'#35588A',k);sq(20,GO,k);sq(15,'#B5402F',k);palmette(g,162,0,9,0,p,0);for(let e=0;e<4;e++)at(g,164,0,e*PI/2,1,1,g=>{leaf(g,20,0,13,.5,.5,p,V);leaf(g,20,0,13,-.5,-.5,p,V)});for(const s of[-1,1]){rosette(g,128,s*22,4.6,8,p,0,0);leaf(g,122,s*12,14,s*.5,.4*s,p,p.s)}rosette(g,205-3,0,4,6,p,0,0)});yield;
  for(let i=0;i<8;i++)at(g,0,0,i*TAU/8,1,1,g=>{i&1?dg.lay(g,155,0):ax.lay(g,170,0);g.rotate(PI/8);rosette(g,137,0,8,8,{...p,a:'#D8B45A'},0,0);for(const s of[-1,1]){leaf(g,137,s*7,17,s*.7,s*.7,p,p.s);leaf(g,133,s*6,14,PI-s*.8,-s*.6,p,V)}rosette(g,152,0,4,6,p,0,1)});yield*lotus(g,[{n:16,r:112,r0:60,f:'#A83A2C',e:V},{n:8,r:88,f:N,e:GO,m:1,in:50}],p);rosette(g,0,0,40,12,{...p,a:V},0,0);g.restore();yield;
  if(BX<S.W){const GR='#5C6A38',q={...p,a:'#E0C27A',b:'#B5402F',c:'#8FA878',s:'#C9A95A',t2:'#8C9A5A',d:GR,i:V};yield*eG(g,S,BX,14,{...q,b:'#E2D2A4',a:GO},0,'#D9C692');yield*eM(g,S,BX+14,70,q,GR,{step:1.05});yield*eG(g,S,BX+84,8,q,1);yield*eG(g,S,BX+92,22,{...q,a:'#D8B45A',b:'#35588A'},3,'#A83A2C');g.fillStyle='#7E2A20';g.fillRect(BX+114,-1,26,S.H+2);twin(g,S,BX+140)}},
];
designs['kashan-silk']={fa:'کاشان ابریشمی',en:'Silk Kashan',from:'Kashan',type:'kashan-silk',like:[J+'kashan-rugs/',J+'kashan-rugs/kashan-mohtasham/','https://www.metmuseum.org/art/collection/search/446642','https://commons.wikimedia.org/wiki/Category:Silk_Kashan_Carpet'],tone:['ivory','ivory','red','copper'],
 dyes:[{k:'#33221A',f:'#6A3428',g:'#DCC9A6',t:'#E9DABC',u:'#C9B48C',d:'#2E516F',a:'#A8644F',b:'#7E3A50',c:'#4A6E94',s:'#6E8A5E',t2:'#5E8C86',i:'#F0E4C8'},
  {k:'#24160F',f:'#5E1628',g:'#D9CB9E',t:'#E6DAB4',u:'#C4B482',d:'#2C3322',a:'#7A1F35',b:'#C49A48',c:'#4A78A0',s:'#55703E',t2:'#8A9458',i:'#EFE5C6'},
  {k:'#1A080E',f:'#6A1626',g:'#8F2B34',t:'#A5414A',u:'#741E28',d:'#22304F',a:'#E8DCC0',b:'#C9A350',c:'#6E94B0',s:'#5F8258',t2:'#C9A350',i:'#F0E6CC'},
  {k:'#1E1210',f:'#7A2419',g:'#B5422E',t:'#C75E48',u:'#963221',d:'#1C2540',a:'#E6D6A8',b:'#B5402F',c:'#35588A',s:'#66803E',t2:'#C49A40',i:'#F0E6CA'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,o,S=>silk[o.v](g,S,p),o.v<3)}};
/* ================================================================ Vist */
const hexa=(A,B,f=.56)=>quad([[A,0],[A*f,B],[0,B]]);
/* a staircase from x=A to y=B in n steps */
const stairs=(A,B,n)=>{const q=[[A,0]];for(let i=0;i<n;i++){const x=A*(1-(i+1)/n),y=B*(i+1)/n;q.push([A*(1-i/n),y],[x,y])}return q};
/* a row of small hooks standing on an outline (outwards) */
const hooks=(g,O,st,s,c,lw,k,flip)=>along(O,st,(x,y,a,i,n)=>{const e=flip?-1:1,m=(x*cos(a)+y*sin(a))>0?-1:1;at(g,x,y,a,m,e,g=>ln(g,[[0,1],[0,-s],[s*.8,-s],[s*.8,-s*.45]],c,lw,k,1.4))});
const cross=(g,x,y,r,c,h,m,k)=>at(g,x,y,0,1,1,g=>{for(let i=0;i<4;i++){g.save();g.rotate(i*PI/2);for(const s of[-1,1]){ln(g,[[r*.5,0],[r*.98,0],[r*.98,s*r*.34],[r*.72,s*r*.34]],h,r*.12,k,1.5)}g.restore()}pg(g,quad([[r*.66,0],[r*.66,r*.2],[r*.34,r*.2],[r*.34,r*.34],[r*.2,r*.34],[r*.2,r*.66],[0,r*.66]]),c,k,1.2);di(g,0,0,r*.24,r*.24,m,k,.9);di(g,0,0,r*.1,r*.1,h)});
const A8=(g,x,y,r,c,m,s,k)=>sun(g,x,y,r,[[1,8,c],[.62,8,m,.5]],s,m,k);
const wst=(g,x,y,r,rot,c,k)=>at(g,x,y,rot,1,1,g=>{ln(g,[[0,r],[0,-r*.2]],c[1],r*.16+.8,k,1.2);pg(g,[[-r*.6,-r*.9],[-r*.6,-r*.2],[-r*.3,r*.2],[r*.3,r*.2],[r*.6,-r*.2],[r*.6,-r*.9],[r*.25,-r*.45],[0,-r],[-r*.25,-r*.45]],c[0],k,1);dot(g,0,-r*.15,r*.17,c[2]);for(const s of[-1,1])pg(g,[[0,r*.75],[s*r*.65,r*.35],[s*r*.65,r*.7]],c[1],k,.8)});
/* clothes the edge of a village border: rosettes and cup flowers in turn */
const vBord=(w,f,c1,c2,lf,V,k,u,r=w*.95)=>({w,f,r,n:4,u,un:.5,fn:(b,i)=>{if(i%2)wst(b,0,0,w*.27,i==1?0:PI,[c2,lf,V],k);else A8(b,0,0,w*.3,c1,V,c2,k);for(const s of[-1,1]){pg(b,[[s*w*.4,r*.5],[s*w*.16,r*.5-w*.09],[s*w*.2,r*.5],[s*w*.16,r*.5+w*.09]],lf,k,.8);pg(b,[[s*w*.4,-r*.5],[s*w*.16,-r*.5-w*.09],[s*w*.2,-r*.5],[s*w*.16,-r*.5+w*.09]],lf,k,.8);dot(b,s*w*.4,0,w*.045,V);dot(b,0,s*r*.5,w*.05,V)}}});
const vist=[
 /* hooked hexagons on open red */
 function*(g,S,p){const k=p.k,V=p.i,R=p.g,N=p.d,B=p.c,M=p.t2,u=1.5,A=206,H=122,A2=96,C2=S.x+A+22+A2,BX=C2+A2+20;ground(g,S,[R],p,{un:.28,ab:.12});
  const med=(A,H,big)=>kc(2*A+40,2*H+40,u,g=>{const O=hexa(A,H),I=hexa(A*.76,H*.74),s=big?1:.72;hooks(g,O,15,10,N,3.4*s,k);pg(g,O,N,k,1);
     along(hexa(A*.88,H*.87),big?17:14,(x,y,a,i)=>{i%2?di(g,x,y,3.4,3.4,M):bx(g,x,y,2.6,2.6,R)});
     along(I,big?16:13,(x,y)=>dot(g,x,y,big?8.6:7,k));along(I,big?16:13,(x,y)=>dot(g,x,y,big?7.4:6,B));pg(g,I,B);along(hexa(A*.755,H*.73),big?16:13,(x,y,a,i)=>{bx(g,x,y,2.8,2.8,i%2?V:M,k,.6);bx(g,x,y,1,1,R)});
     if(big){const W=hexa(A*.56,H*.54);pg(g,W,0,T(B,-.13),1.3);along(W,27,(x,y,a,i)=>{A8(g,x,y,9.4,i%2?R:M,V,N,k);pg(g,[[x+cos(a)*11,y+sin(a)*11-3],[x+cos(a)*17,y+sin(a)*17],[x+cos(a)*11,y+sin(a)*11+3]],p.s,k,.7)});cross(g,0,0,52,R,M,N,k)}else{cross(g,0,0,36,R,M,N,k);for(const s of[-1,1])A8(g,s*A*.52,0,8,M,V,R,k)}});
  const m1=med(A,H,1),m2=med(A2,86,0);yield;
  // stepped triangles from the long sides, where the hexagons meet
  const tri=kc(150,112,u,g=>{g.translate(0,-56);const n=6,q=[];for(let i=0;i<n;i++){q.push([64-i*10.5,i*15],[64-i*10.5,(i+1)*15])}const O=[...q,...q.map(([x,y])=>[-x,y]).reverse()];for(const[x,y]of q.filter((_,i)=>i%2))for(const s of[-1,1])ln(g,[[s*x,y-2],[s*(x+8),y-2],[s*(x+8),y-9]],M,2.4,k,1.4);pg(g,O,N,k,1.2);pg(g,O.map(([x,y])=>[x*.74,y*.82]),0,B,1);for(let i=0;i<4;i++){const y=12+i*17;for(const s of[-1,1])if(i<3)pg(g,[[s*8,y],[s*(26-i*6),y-6],[s*(20-i*5),y],[s*(26-i*6),y+6]],i&1?M:p.s,k,.8);A8(g,0,y,i?6:8,i&1?R:V,M,N,k)}ln(g,[[0,72],[0,86]],V,1.6)});
  const tuft=kc(42,60,u,g=>{g.translate(0,-30);ln(g,[[0,0],[0,34]],N,2.2);for(const s of[-1,1])ln(g,[[0,14],[s*11,14],[s*11,24]],N,1.8);A8(g,0,40,8,B,V,M,k);for(const s of[-1,1])A8(g,s*11,28,5.4,N,M,V,k)});
  const Y1=S.Q-4;for(const s of[-1,1]){const y=S.y+s*Y1;tri.lay(g,S.x+A+8,y-s*56,1,-s);tuft.lay(g,S.x+A+96,y-s*30,1,-s)}yield;
  ln(g,[[S.x+A-4,S.y],[C2-A2+4,S.y]],N,10,k,2);ln(g,[[S.x+A-4,S.y],[C2-A2+4,S.y]],M,3);m1.lay(g,S.x,S.y);m2.lay(g,C2,S.y);yield;
  const co=kc(130,130,u,g=>{g.translate(-65,-65);const n=7,q=[];for(let i=0;i<n;i++)q.push([112-i*16,i*14],[112-i*16,(i+1)*14]);for(const[x,y]of q.filter((_,i)=>i%2))ln(g,[[x-4,y],[x-4,y+11],[x+5,y+11],[x+5,y+5]],M,3,k,1.6);pg(g,[[0,0],...q,[0,98]],N,k,1.2);cross(g,32,30,24,R,M,B,k);for(const[x,y]of[[72,14],[14,72],[66,34]])A8(g,x,y,6.4,R,V,M,k);for(const[x,y]of[[90,8],[52,54],[8,56],[56,8]])dot(g,x,y,1.8,V)});for(const s of[-1,1])co.lay(g,BX-65,S.y+s*(S.Q-65),-1,-s);yield;
  const gd={w:13,f:M,r:12,u,fn:b=>{pg(b,[[-3.4,-2],[0,-4.5],[3.4,-2],[0,4]],N);dot(b,0,-.8,1,M)}},E=yield*bord(g,S,BX,[gd,vBord(46,B,R,M,p.s,V,k,u),gd,bS(24,R)],k);twin(g,S,E)},
 /* two flat medallions with anchor pendants, on navy */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,N=p.g,B=p.c,M=p.t2,u=1.6,A=184,H=112,D=246,BX=S.x+2*D+A+20;ground(g,S,[N],p,{un:.55,ab:.1});
  const m=kc(2*A+140,2*H+20,u,g=>{const q=[[A,0],[A,14],[A-14,14],[A-14,30],[A-30,30],[A-30,48],[A-48,48],[A-48,66],[A-66,66],[A-66,84],[A-84,84],[A-84,H],[0,H]],O=quad(q);
     for(const s of[-1,1])at(g,0,0,0,s,1,g=>{ln(g,[[A,0],[A+22,0]],R,8,k,2.4);ln(g,[[A+34,-10],[A+22,-10],[A+22,-34],[A+36,-34],[A+36,-24]],R,6,k,2.4);ln(g,[[A+34,10],[A+22,10],[A+22,34],[A+36,34],[A+36,24]],R,6,k,2.4);ln(g,[[A+22,-10],[A+22,10]],R,6,k,2.4);ln(g,[[A+22,-32],[A+22,32]],M,1.7);di(g,A+38,0,6,8,V,k);di(g,A+38,0,3,4,R)});
     pg(g,O,R,k,1.4);along(quad(q.map(([x,y])=>[x-7,max(0,y-7)])),9.5,(x,y,a,i)=>di(g,x,y,3,3,i%2?M:V,k,.5));pg(g,quad(q.map(([x,y])=>[x-15,max(0,y-15)])),0,T(R,-.12),1);
     const L=quad([[118,0],[118,14],[100,14],[100,30],[82,30],[82,46],[60,46],[60,62],[0,62]]);pg(g,L,B,k,1.4);pg(g,quad([[108,0],[108,8],[92,8],[92,24],[74,24],[74,39],[52,39],[52,54],[0,54]]),N,V,1);A8(g,0,0,30,V,B,R,k);
     for(const s of[-1,1]){for(const[x,c]of[[48,B],[68,M],[86,B]])pg(g,[[s*x,-15+x*.05],[s*(x+9),0],[s*x,15-x*.05],[s*(x+4),0]],c,k,.9);for(const e of[-1,1]){A8(g,s*136,e*24,8,V,B,M,k);A8(g,s*112,e*62,8,M,V,N,k);A8(g,s*76,e*84,8,V,B,M,k);A8(g,s*30,e*84,7,M,V,N,k);pg(g,[[s*150,e*4],[s*160,e*12],[s*150,e*20],[s*153,e*12]],N,0)}A8(g,s*146,0,9,M,N,V,k)}});yield;
  const st=kc(22,22,u,g=>A8(g,0,0,8,V,M,R,k)),dm=kc(80,76,u,g=>{pg(g,quad(stairs(34,32,4)),R,k,1.2);pg(g,quad(stairs(26,24,4)),V,k,.8);pg(g,quad(stairs(21,19,3)),N,k,.6);A8(g,0,0,14,B,V,R,k)});
  const bi=[[M,V],['#8C5A3C',V],[R,M]].map(([c,d])=>kc(44,40,u,g=>{pg(g,[[-16,-8],[-6,-8],[-6,-2],[6,-2],[6,-12],[16,-12],[16,-6],[12,-6],[12,6],[6,6],[6,12],[2,12],[2,6],[-4,6],[-4,12],[-8,12],[-8,4],[-16,4]],c,k,1);bx(g,0,2,4,1.6,d);bx(g,12,-9,1.4,1.4,k)}));yield;
  for(let i=-1;i<4;i++){const x=S.x+i*2*D;m.lay(g,x,S.y);for(const s of[-1,1]){dm.lay(g,x+D,S.y+s*72);bi[0].lay(g,x+D-54,S.y+s*88,1,s);bi[0].lay(g,x+D+54,S.y+s*88,-1,s);bi[1].lay(g,x+D-24,S.y+s*124,1,s);bi[1].lay(g,x+D+24,S.y+s*124,-1,s);bi[2].lay(g,x+D-84,S.y+s*120,1,s);bi[2].lay(g,x+D+84,S.y+s*120,-1,s);for(const e of[-1,1]){st.lay(g,x+D+e*52,S.y+s*56);st.lay(g,x+D+e*54,S.y+s*122);for(let i=0;i<15;i++)di(g,x+D+e*(118+i*9.14),S.y+s*134,2.8,2.8,i%2?R:M,k,.6)}st.lay(g,x+D,S.y+s*124);
    // beyond the dots a row of small diamonds, and animals between them that look at one another
    dm.lay(g,x,S.y+s*180);dm.lay(g,x+D,S.y+s*180);for(const e of[-1,1]){const X=x+e*D/2;st.lay(g,X,S.y+s*180);for(const q of[-1,1]){st.lay(g,X+q*20,S.y+s*160);st.lay(g,X+q*20,S.y+s*200);bi[q*e>0?2:0].lay(g,X+q*52,S.y+s*180,-q,1)}for(const q of[-1,1])for(const t of[-1,1])di(g,X+q*52,S.y+s*180+t*24,2.8,2.8,t*q>0?M:R,k,.6)}}}yield;
  const rd=bDot(11,R,[M,B],V,k,u,11),E=yield*bord(g,S,BX,[rd,{w:76,f:'#5F8290',r:48,n:2,u,un:.5,fn:(b,i)=>{if(i){for(const s of[-1,1])pg(b,[[0,s*2],[s*14,s*2],[s*14,-s*8],[s*30,-s*8],[s*30,-s*18],[s*20,-s*18],[s*20,-s*14],[s*8,-s*14],[s*8,-s*8],[0,-s*8]],s>0?R:V,k,1.2)}else{A8(b,0,0,16,R,V,M,k);for(const s of[-1,1]){ln(b,[[s*28,-20],[s*28,20]],'#6E4A34',2.2);for(const y of[-14,-5,5,14])ln(b,[[s*22,y],[s*34,y]],'#6E4A34',1.8)}}}},rd,bS(24,N)],k);twin(g,S,E)},
 /* the runner of flat diamonds, seen across its width */
 function*(g,S,p){const k=p.k,V=p.i,R=p.g,N=p.d,TE='#2F6E85',M=p.t2,O='#D8743A',u=1.3,C=S.H/2,F=min(C-38,130),P=max(112,F*1.22);ground(g,S,[R],p,{un:.35,ab:.12});
  const dia1=[0,1].map(e=>kc(P+24,2*F+8,u,g=>{const A=P/2-2,B=F-9,q=z=>quad(stairs(A*z,B*z,9)),c1=e?TE:N,c2=e?N:TE;hooks(g,quad([[A,0],[0,B]]),12,8,e?O:R,3,k);along(quad([[A,0],[0,B]]),12,(x,y,a,i)=>dot(g,x*1.045,y*1.03,1.5,i%2?V:O));pg(g,q(1),c1,k,1.2);pg(g,q(.7),V,k,.8);pg(g,q(.65),O);pg(g,q(.6),c2,k,.8);
     along(quad([[A*.84,0],[0,B*.84]]),13,(x,y,a,i)=>di(g,x,y,2.4,2.8,i%2?M:R));ln(g,[[-A*.4,0],[A*.4,0]],M,9,k,2.4);ln(g,[[0,-B*.42],[0,B*.42]],M,9,k,2.4);for(const s of[-1,1]){dot(g,s*A*.4,0,7.6,k);dot(g,s*A*.4,0,6.4,M);dot(g,0,s*B*.42,7.6,k);dot(g,0,s*B*.42,6.4,M);dot(g,s*A*.4,0,2,N);dot(g,0,s*B*.42,2,N)}oc(g,0,0,15,k);A8(g,0,0,14,R,V,N,k)}));
  const tr=kc(P+10,F*.86,u,g=>{g.translate(0,-F*.43);const B=F*.62,A=P*.36,n=6,q=[];for(let i=0;i<n;i++)q.push([A*(1-i/n),B*i/n],[A*(1-i/n),B*(i+1)/n]);for(const[x,y]of q.filter((_,i)=>i%2))for(const s of[-1,1])ln(g,[[s*x,y-1.5],[s*(x+6),y-1.5],[s*(x+6),y-7]],O,2,k,1.4);pg(g,[...q,...q.map(([x,y])=>[-x,y]).reverse()],N,k,1.2);for(const s of[-1,1])A8(g,s*A*.45,9,7,R,V,M,k);A8(g,0,B*.44,7,V,R,M,k);di(g,0,B*.78,3,4.5,M)});yield;
  const x0=S.x+232;for(let i=-6;x0+i*P<S.W+P;i++){const x=x0+i*P;for(const s of[-1,1])tr.lay(g,x+P/2,C+s*(F-F*.43),1,-s);dia1[abs(i)%2].lay(g,x,C)}for(let i=-6;x0+i*P<S.W+P;i++){oc(g,x0+(i+.5)*P,C,5.5,M,k,1.2);oc(g,x0+(i+.5)*P,C,2.2,R)}yield;
  g.save();g.transform(0,1,1,0,0,0);g.translate(C,0);const S2={W:S.H,H:S.W,x:C,y:x0};for(const s of[1,-1]){g.save();g.scale(s,1);yield*bord(g,S2,F,[bBar(5,[O,R],k),{w:19,f:'#2F6D94',r:22,n:2,u,un:.4,fn:(b,i)=>{i?A8(b,0,0,7.4,'#8C1E26',V,M,k):pg(b,[[-6,0],[0,-7],[6,0],[0,7]],M,k,.9);for(const s of[-1,1])dot(b,0,s*11,1.3,V)}},{w:11,f:M,r:13,m:1,u,fn:b=>{ln(b,[[-3,-6.5],[3,0],[-3,6.5]],N,1.7);dot(b,-2.6,0,1.4,R);dot(b,2.6,6,1.4,R)}},bS(60,R)],k);g.restore()}g.restore();yield},
 /* one great blue lozenge, hooked, on red */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,N=p.d,B=p.g,M=p.t2,u=1.5,A=250,H=S.whole?197:212,BX=S.x+318;ground(g,S,[R],p,{un:.3,ab:.12});
  const O=quad(stairs(A,H,13)),L=quad([[A,0],[0,H]]);
  const m=kc(2*A+44,min(2*H+44,2*S.Q+60),u,g=>{hooks(g,quad([[A+9,0],[0,H+8]]),19,12,N,4,k);pg(g,O,N,k,1.4);along(quad([[A*.93,0],[0,H*.93]]),15,(x,y,a,i)=>di(g,x,y,3.6,3.6,i%2?M:V,k,.6));pg(g,quad(stairs(A*.87,H*.87,13)),M,k,1);pg(g,quad(stairs(A*.84,H*.84,13)),B,k,1);
     along(quad([[A*.66,0],[0,H*.66]]),32,(x,y,a,i)=>{i%2?wst(g,x,y,11,atan2(y,x)+PI/2,[M,p.s,R],k):A8(g,x,y,11,R,V,M,k);});along(quad([[A*.76,0],[0,H*.76]]),32,(x,y,a,i)=>pg(g,[[x-4,y],[x,y-4],[x+4,y],[x,y+4]],i%2?V:N,k,.7));
     pg(g,quad(stairs(A*.54,H*.54,8)),V,k,1.2);pg(g,quad(stairs(A*.51,H*.51,8)),N,k,.8);along(quad([[A*.42,0],[0,H*.42]]),21,(x,y,a,i)=>di(g,x,y,4,4,i%2?B:R,k,.7));cross(g,0,0,70,R,M,B,k)});yield;
  const co=kc(150,142,u,g=>{g.translate(-75,-71);const n=8,q=[];for(let i=0;i<n;i++)q.push([128-i*16,i*15],[128-i*16,(i+1)*15]);for(const[x,y]of q.filter((_,i)=>i%2))ln(g,[[x-4,y],[x-4,y+12],[x+6,y+12],[x+6,y+5]],M,3.2,k,1.6);pg(g,[[0,0],...q,[0,120]],N,k,1.2);pg(g,[[8,6],[92,6],[92,18],[76,18],[76,34],[60,34],[60,50],[44,50],[44,66],[28,66],[28,82],[8,82]],0,B,1.1);cross(g,34,28,23,R,M,B,k);for(const[x,y]of[[74,14],[18,66],[100,10]])A8(g,x,y,7,R,V,M,k);for(const[x,y]of[[56,44],[10,98],[40,62]])dot(g,x,y,2,V)});
  for(const s of[-1,1])co.lay(g,BX-75,S.y+s*(S.Q-71),-1,-s);m.lay(g,S.x,S.y);yield;
  for(const s of[-1,1])pg(g,[[S.x+A+20,S.y-7],[S.x+A+34,S.y-15],[S.x+A+48,S.y],[S.x+A+34,S.y+15],[S.x+A+20,S.y+7]],N,k,1.2);A8(g,S.x+A+34,S.y,8,R,V,M,k);
  const gd={w:13,f:M,r:12,u,fn:b=>{pg(b,[[-3.4,-2],[0,-4.5],[3.4,-2],[0,4]],N);dot(b,0,-.8,1,M)}},E=yield*bord(g,S,BX,[gd,vBord(60,T(B,-.06),R,M,p.s,V,k,u),gd,bS(26,R)],k);twin(g,S,E)},
];
designs['vist']={fa:'ویست خوانسار',en:'Vist',from:'Vist, Khansar',type:'vist',like:['https://ahmadcarpets.com/45518/',J+'viss-rugs/','https://ahmadcarpets.com/49225/',null],tone:['red','navy','red','blue'],
 dyes:[{k:'#14101E',f:'#8C2416',g:'#D94A32',t:'#E4654C',u:'#BC3A25',d:'#1F1E42',a:'#E8DCC8',b:'#D94A32',c:'#2F6D94',s:'#6E8A5E',t2:'#C79A45',i:'#EFE5D0'},
  {k:'#0C0F18',f:'#1A2233',g:'#1D2740',t:'#2E3B58',u:'#141B2C',d:'#111726',a:'#E8DCC8',b:'#CB3F2B',c:'#6F93A6',s:'#6E8A5E',t2:'#C79A45',i:'#EBDFC8'},
  {k:'#140C1A',f:'#7E141A',g:'#D2262B',t:'#DE4A48',u:'#B01C22',d:'#1C2350',a:'#E8DCC8',b:'#D2262B',c:'#2F6D94',s:'#6E8A5E',t2:'#C9973F',i:'#F0E4CE'},
  {k:'#0E1220',f:'#1B3F5C',g:'#2F6D94',t:'#4A86AC',u:'#245776',d:'#1C1B3A',a:'#E8DCC8',b:'#D0432F',c:'#2F6D94',s:'#7E9A6E',t2:'#C9A04A',i:'#EFE5D0'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,near(o,[0,.72,.78,0][o.v]),S=>vist[o.v](g,S,p))}};
/* ================================================================ Jamshidi Qom */
/* a quarter to be filled: inside the outline O, outside I, each with its margin */
const between=(O,I,m=10,n=10)=>b=>{b.fillStyle='#000';if(O){trace(b,O);b.fill();b.globalCompositeOperation='destination-out';bands(b,O,[[m,'#000']])}else b.fillRect(0,0,2000,2000);b.globalCompositeOperation='destination-out';if(I){trace(b,I);b.fill();bands(b,I,[[n,'#000']])}};
const flat=(g,O,f,s=.7)=>{trace(g,O);g.fillStyle=f;g.fill();if(s){g.save();g.clip();under(g,-400,-400,800,800,{t:T(f,.055),u:T(f,-.05)},4,s);g.restore()}};
/* the woven strip outside the border: the workshop's name on a cloud-edged plate between two lions with sword and sun,
   then riders, a village, trees and beasts. Drawn with its feet on the fringe, its top towards the middle of the carpet */
BEAST.horse={c:[[-13,-3,6.2],[12,-4,6]],b:[['M-13-4Q0-2 12-5',8.6],['M12-6Q18-11 21-20',5.6],['M21-20L28-15',4.2],['M-16-1Q-24 3-26 9L-34 11',2.6],['M-12 1Q-15 8-19 13L-27 17',2.6],['M12-1Q21 2 27-1L31 5',2.6],['M14 0Q20 7 25 7L30 12',2.6],['M-19-6Q-29-9-32 1',3.2],['M20-23L20-27',2]]};
/* writing always reads the right way, even where the sheet is turned over */
const read=(g,fn)=>{const m=g.getTransform();g.save();if(m.a*m.d-m.b*m.c<0)g.scale(-1,1);fn(g);g.restore()};
const word=(g,n,x,y,h,c)=>{const q=WOVEN[n],s=h/q.h;g.save();g.translate(x-q.w*s/2,y-h/2);g.scale(s,s);const P=new Path2D(q.d);g.fillStyle=g.strokeStyle=c;g.lineJoin='round';g.lineWidth=9;g.stroke(P);g.fill(P);g.restore();return q.w*s};
/* the workshop's sign, M and J in one, left of the name */
const mj=(g,x,y,h,c)=>{const s=h/12;at(g,x,y,0,s,s,g=>{cv(g,'M-5 5L-5-4L-2 1L1-4L1 5M4-5L4 4Q4 8 0 8',c,1.5)})};
const lionSun=(g,k)=>{ // the lion walks towards the plate (to the left) and looks at us
 const G='#C98F2E',M='#8A4E22';for(let i=0;i<9;i++)at(g,4,-7,-PI/2+(i-4)*.36,1,1,g=>pe(g,14,2.8,5,'#E0A83C',k,.6));ci(g,4,-7,9,'#D9607A',k,.8);ci(g,4,-7,5.6,'#EFA4AE',0);
 cv(g,'M14-3Q24-4 22-13Q20-20 26-22',G,2.2,k,1.4);dot(g,26,-22,2.4,k);dot(g,26,-22,1.7,M);
 for(const d of['M12 0Q17 6 14 11L15 17L11 17','M8 1Q9 8 6 12L7 17L3 17','M-6 1L-5 10L-6 17L-10 17'])cv(g,d,G,3.6,k,1.5);sh(g,'M-10-6C-2-9 8-9 14-5C18-1 15 5 10 5C2 3-4 5-9 4Z',G,k,.8);cv(g,'M-4-4Q4-6 12-3',T(G,.1),1.3);
 // the sword, held up in the raised paw
 sh(g,'M-20-5C-26-12-25-21-17-27C-20-20-20-13-16-7Z','#D5DDE0',k,.9);cv(g,'M-22-4L-14-7',M,2,k,.8);cv(g,'M-9-1Q-14 3-17-4',G,3.4,k,1.5);dot(g,-17.4,-5,2.1,G);
 for(let i=0;i<14;i++)at(g,-8,-9,i*TAU/14,1,1,g=>pe(g,11,2.7,4,i&1?M:T(M,.09),k,.6));ci(g,-8,-9,6.6,'#EBCB94',k,.7);for(const s of[-1,1]){dot(g,-8+s*2.5,-10.4,1.25,'#FFF6E0');dot(g,-8+s*2.5,-10.3,.75,k);cv(g,`M${-8+s*1.2}-12.4Q${-8+s*3}-13.4 ${-8+s*4.4}-12`,k,.7)}cv(g,'M-8-10.5L-8-7.6M-9.3-7.4L-6.7-7.4M-10.4-5.4Q-8-4-5.6-5.4',M,.8)};
const rider=(g,k,coat,horse,cap)=>{at(g,0,0,0,.86,.86,g=>{beast(g,0,0,1,'horse',horse,k);cv(g,'M22-22Q15-19 14-9',T(horse,-.2),2);cv(g,'M27-15L20-13Q12-10 6-13',k,.8);
 sh(g,'M-9-9L7-9L8 1Q0 4-9 1Z','#A8323A',k,.7);cv(g,'M-7-1Q0 1.6 6-1','#E0B04A',.9);
 sh(g,'M-5-9L4-10Q8-6 7 0L9 7L5 8L2 1Q-3-2-6-3Z',T(coat,-.08),k,.8);sh(g,'M4 7L9 6L13 9L5 10Z','#4A2A1C',k,.6);
 sh(g,'M-5-24C-8-18-8-12-6-7L5-7C7-13 6-20 4-24C1-26-2-26-5-24Z',coat,k,.8);cv(g,'M-6-11L5.6-11','#E0B04A',1.4);cv(g,'M0-24L1-12',T(coat,.13),1);
 cv(g,'M3-21Q9-18 13-14',coat,3,k,1.2);dot(g,13.6,-13.6,1.5,'#E2B48C');cv(g,'M-4-21Q-9-17-6-12',coat,3,k,1.2);
 dot(g,0,-28.6,4.6,k);dot(g,0,-28.6,4,'#E2B48C');sh(g,'M3.4-30L5.6-27.6L3.4-27Z','#E2B48C',k,.4);sh(g,'M-2-27.4C-1.6-22.6 3.4-22.4 4-26.4Q1.6-25.4-2-27.4Z','#4A2A1C');cv(g,'M1.4-26.4L3.6-26.2','#B8403A',.6);dot(g,2.2,-29,.6,k);cv(g,'M1.2-30.2L3.4-30.2',k,.5);dot(g,-2.2,-28.4,.9,T('#E2B48C',-.12));
 sh(g,'M-4-31C-9-29-9-25-7-22C-6-25-4-27-3-29Z',T(cap,-.08),k,.6);sh(g,'M-5.4-30C-8.4-35-4-39 0-38.4C5-39.4 8.4-35 5.6-30.4C2-32-2-31.6-5.4-30Z',cap,k,.7);cv(g,'M-5.6-32.4Q0-32.6 5-35.6M-4.4-35.6Q0-35.4 3.6-37.8',T(cap,-.2),.7);cv(g,'M1-37.6Q1-41 3.4-42','#C23A2A',1.1,k,.6)})};
const treeQ=(g,k,c,h=30)=>{cv(g,`M0 17L0 ${17-h*.5}`,'#6A4426',2.6,k,1.2);for(const[x,y,r]of[[-6,-2,6.4],[6,-2,6.4],[0,-9,7],[-4,-6,5],[4,-6,5]]){ci(g,x,y+17-h*.55,r,T(c,-.03),k,.7);ci(g,x-1,y+16-h*.55,r*.55,T(c,.09),0)}for(const[x,y]of[[-6,1],[5,-4],[0,-11],[1,1]])dot(g,x,y+17-h*.55,1.1,'#D9603E');for(const s of[-1,1])leaf(g,0,17,9,-PI/2+s*1.1,s*.5,{s:c,k},c)};
const hamlet=(g,k)=>{for(const[x,h]of[[-15,22],[17,25],[21,18]]){sh(g,`M${x} ${17-h}C${x+5} ${22-h} ${x+4} 14 ${x} 17C${x-4} 14 ${x-5} ${22-h} ${x} ${17-h}Z`,'#4E7A4A',k,.8);cv(g,`M${x} ${20-h}L${x} 13`,T('#4E7A4A',.12),.9)}sh(g,'M-11 17L-11 3L11 3L11 17Z','#E0C9A0',k,.9);sh(g,'M-15 4L-9-5L9-5L15 4Z','#C23A34',k,.9);ln(g,[[-12,1],[12,1]],'#E0A83C',1.2);sh(g,'M-6-5C-8-12-3-14 0-18C3-14 8-12 6-5Z','#3E9A94',k,.8);sh(g,'M-3 17L-3 10Q0 5 3 10L3 17Z','#5A3422',k,.6);for(const s of[-1,1])bx(g,s*7,9,1.7,2.4,'#3A5A8A',k,.6)};
/* a strip 40 wide, its middle line at x; dir 1: the carpet lies to the left, -1: to the right */
const plateQ=(g,x,y,dir,c,k)=>at(g,x,y,-dir*PI/2,1,1,g=>{for(const[e,f]of[[1.2,k],[0,c]]){for(let i=-3;i<=3;i++)for(const s of[-1,1])dot(g,i*12,s*6.4+(i&1?s*1.4:0),8.4+e,f);for(const s of[-1,1])dot(g,s*41,0,8.6+e,f);g.fillStyle=f;g.fillRect(-42,-9,84,18)}read(g,g=>{word(g,'qom-jamshidi-sign',5.5,-.4,20,'#E9B94A');mj(g,-39.5,-1,11,'#E8708A')})});
const endQ=(g,S,x,c,k)=>{const lion=cell(66,60,g=>at(g,-2,4,0,.8,.8,g=>lionSun(g,k))),F=[
  [135,cell(70,60,g=>at(g,0,7.4,0,.7,.7,g=>rider(g,k,'#3A6A9A','#8A5230','#F0E6CC')))],[107,cell(40,50,g=>at(g,0,0,0,.86,.86,g=>treeQ(g,k,'#4E8A5A')))],[171,cell(60,50,g=>hamlet(g,k))],[204,cell(60,50,g=>beast(g,0,4,.62,'deer','#C98F4A',k))],[229,cell(40,50,g=>at(g,0,0,0,.86,.86,g=>treeQ(g,k,'#3E8A84')))],[258,cell(70,60,g=>at(g,0,7.4,0,.7,.7,g=>rider(g,k,'#A8323A','#4A4250','#E9B94A')))],[292,cell(60,50,g=>beast(g,0,4,.62,'goat','#6E7A8A',k))],[321,cell(40,50,g=>at(g,0,0,0,.86,.86,g=>treeQ(g,k,'#4E8A5A')))],[349,cell(60,50,g=>beast(g,0,4,.62,'deer','#C98F4A',k))],[374,cell(40,50,g=>at(g,0,0,0,.86,.86,g=>treeQ(g,k,'#3E8A84')))]];
 at(g,x,S.y,-PI/2,1,1,g=>{for(const s of[1,-1]){lion.lay(g,s*77,1,s,1);for(const[a,q]of F)if(a<S.Q+40)q.lay(g,s*a,0,-s,1)}});plateQ(g,x,S.y,1,c,k)};
const jam=[
 /* the indigo almond in a silver-lilac field */
 function*(g,S,p){const k=p.k,V=p.i,OR='#D9702E',IN='#2B2A7C',PK='#D2577E',BX=S.x+346,X=ceil(max(S.x,BX+3-S.x)),Y=ceil(S.Q);
  g.fillStyle=PK;g.fillRect(-1,-1,S.W+2,S.H+2);under(g,-1,-1,S.W+2,S.H+2,{t:T(PK,.05),u:T(PK,-.06)},3,.8);
  const F=contour(338,214,9,.3,1.5),M=contour(224,168,6,.3,1.5),A=contour(160,112,4,.22,1.35);
  const corn=field(X,Y,between(null,F,0,20),{...p,a:'#E8803E',b:'#C23A2A',c:V,s:'#3A5A9A',t2:'#2E6E6A'},{seed:5,scale:.9});yield;yield*four(g,S.x,S.y,S.W,S.H,corn);
  g.save();g.translate(S.x,S.y);bands(g,F,[[17,k],[15,'#6E4426'],[8,k],[6.4,'#B08A4A']]);flat(g,F,p.g,.6);along(F,11,(x,y,a,i)=>leaf(g,x-cos(a)*4,y-sin(a)*4,9.5,a+(i%2?.35:-.35),.4,p,'#5E8A5A'));g.restore();yield;
  const fl=field(X,Y,b=>{between(F,M,24,28)(b);b.beginPath();b.arc(262,0,30,0,TAU);b.fill()},{...p,a:'#34596A',b:'#EADFEA',c:'#A4486E',s:'#2F5A5E',t2:'#4A5E8E',i:V},{seed:17,scale:.92,gap:2,big:.7});yield;yield*four(g,S.x,S.y,S.W,S.H,fl);
  g.save();g.translate(S.x,S.y);for(const s of[1,-1])at(g,s*258,0,0,s,1,g=>{for(let i=-3;i<=3;i++){const a=i*.4;sh(g,`M${8+cos(a)*20} ${sin(a)*20}l${cos(a)*6-sin(a)*3} ${sin(a)*6+cos(a)*3}l${cos(a)*3+sin(a)*3} ${sin(a)*3-cos(a)*3}l${-cos(a)*3+sin(a)*3} ${-sin(a)*3-cos(a)*3}Z`,V,k,.8)}palmette(g,0,0,22,0,{...p,a:'#8A5A34',b:'#5E8A5A',c:V,s:'#3E6A4A',t2:'#5E8A5A'},0)});
  bands(g,M,[[12,k],[10,V],[6,k],[4.4,'#C99A4A']]);flat(g,M,'#1D2A34',.7);g.restore();
  const mf=field(230,Y,between(M,A,16,18),{...p,a:'#E0B8A4',b:'#C9785E',c:'#5E8A7A',s:'#8A9A6A',t2:'#5E8A7A',k:'#0C1018',i:V},{seed:4,scale:.8});yield;yield*four(g,S.x,S.y,S.W,S.H,mf);
  g.save();g.translate(S.x,S.y);four4(g,g=>{for(const[x,y]of[[194,26],[150,86]]){ci(g,x,y,13.5,'#E0B8A4',k,1.2);sun(g,x,y,12.5,[[1,12,'#17181A']],OR,V,'#6E5A50')}});flat(g,A,IN,.7);cord(g,A,{...p,a:'#C99A4A',b:PK},1,.9);
  for(let i=0;i<8;i++)at(g,0,0,i*PI/4,1,1,g=>{pg(g,[[0,0],[34,-14],[84,0],[34,14]],i&1?T(OR,-.05):OR,k,1.6);ln(g,[[20,0],[70,0]],k,1)});sun(g,0,0,26,[[1,8,V],[.66,8,OR,.5]],IN,V,k);for(let i=0;i<8;i++)at(g,0,0,(i+.5)*PI/4,1,1,g=>{rosette(g,72,0,6,8,{...p,a:'#C99A4A'},0,0);leaf(g,78,0,18,.4,.6,p,'#7A78C0');leaf(g,78,0,18,-.4,-.6,p,'#7A78C0')});g.restore();yield;
  if(BX<S.W){const VB='#3A34A8',q={...p,a:'#E08A3E',b:'#C23A2A',c:V,s:'#8A9AD0',t2:'#5E8A7A',i:V};const E1=yield*bord(g,S,BX,[bS(5,'#C99A4A')],k);yield*eM(g,S,E1,54,q,VB,{step:1.2});
   const E=yield*bord(g,S,E1+54,[bS(3,'#C99A4A'),{w:26,f:'#20205E',r:46,n:3,un:.7,fn:(b,i)=>{b.save();b.rotate(PI/2);beast(b,-1,0,.62,['deer','tiger','goat'][i],'#D8A84A',k);b.restore();rosette(b,0,-22,3,5,p,0,0)}},bS(3,'#C99A4A'),{w:44,f:'#B9ADCB',r:11,un:.3,fn:b=>{for(const x of[-16.5,-5.5,5.5,16.5])for(const e of[-1,0,1]){b.beginPath();b.arc(x+(e?0:0),e*11-2,5.5,0,PI);b.strokeStyle='#5E5080';b.lineWidth=.9;b.stroke();dot(b,x,e*11-.5,1.1,'#8A6AA4')}for(const x of[-22,-11,0,11,22]){b.beginPath();b.arc(x,3.5,5.5,0,PI);b.strokeStyle='#5E5080';b.lineWidth=.9;b.stroke()}}},bS(40,'#E8DCC6'),bS(26,IN)],k);
   for(const y of[-1,0,1])at(g,E1+30,S.y+y*150,0,1,1,g=>{const O=quad([[25,0],[21,16],[12,30],[0,46]]);pg(g,O,'#C99A4A',k,1.3);pg(g,O.map(([x,y])=>[x*.86,y*.9]),'#152A38');pg(g,O.map(([x,y])=>[x*.5,y*.55]),'#3E9A9A',k,.8);rosette(g,0,0,7,8,q,0,0);for(const s of[-1,1]){rosette(g,0,s*30,4,6,q,0,0);leaf(g,s*14,-8,14,1.57,.4,p,V)}});yield;endQ(g,S,E-46,'#2B2AA0',k);twin(g,S,E);plateQ(g,E+20,S.y,-1,'#2B2AA0',k)}},
 /* the night garden */
 function*(g,S,p){const k=p.k,V=p.i,CR='#E6D8B4',LI='#A99CB4',CO='#4A2217',BX=S.x+356,X=ceil(max(S.x,BX+3-S.x)),Y=ceil(S.Q);ground(g,S,[p.g],p,{un:.9,ab:.05});
  const OV=polar(1,t=>1,160).map(([x,y])=>[x*346,y*226]),M=contour(216,166,5,.42,1.5);
  const tiny={...p,a:'#A39A63',b:'#8E6AA8',c:'#C98A9A',s:'#5E6A3E',t2:'#7E7A44',i:'#E0D08A'};
  const f1=field(X,Y,b=>{b.fillStyle='#000';b.fillRect(0,0,X,Y);b.globalCompositeOperation='destination-out';trace(b,M);b.fill();bands(b,M,[[18,'#000']]);bands(b,OV,[[34,'#000']]);b.beginPath();b.ellipse(268,0,50,40,0,0,TAU);b.fill()},tiny,{seed:12,scale:.72,big:.25,fill:1.3});yield;yield*four(g,S.x,S.y,S.W,S.H,f1);
  g.save();g.translate(S.x,S.y);
  // the frame of the oval: a wide soft arabesque
  bands(g,OV,[[32,k],[30,T(LI,-.12)],[27,k],[25.6,LI]]);along(OV,30,(x,y,a,i)=>{const s=i%2?1:-1;fork(g,x-cos(a)*13-sin(a)*s*4,y-sin(a)*13+cos(a)*s*4,24,a-s*.15,'#E4D9D0','#5A4A66',s);rosette(g,x+cos(a)*14,y+sin(a)*14,4.6,8,{...p,a:'#C4705C',b:V},0,0)});bands(g,OV.map(([x,y])=>[x*.957,y*.94]),[[2.4,k],[1.2,CR]]);yield;
  // pear drops at both ends
  for(const s of[1,-1])at(g,s*224,0,0,s,1,g=>{const D='M-8 0C6-6 10-32 36-33C62-32 66-12 90 0C66 12 62 32 36 33C10 32 6 6-8 0Z';sh(g,D,CR,k,2.4);for(let i=0;i<2;i++)at(g,0,0,0,1,i?-1:1,g=>{for(const[x,y]of[[12,-17],[22,-27],[36,-31],[50,-28],[62,-18],[74,-8]])dot(g,x,y,2,'#8A6A3A')});at(g,5.5,0,0,.84,.8,g=>{sh(g,D,'#17181A',k,1);sh(g,'M8 0C16-20 28-24 38-24C54-22 58-8 72 0C58 8 54 22 38 24C28 24 16 20 8 0Z','#C9A440',k,.8)});palmette(g,38,0,14,0,{...p,a:CR,b:'#8A3A2A',c:'#5E6A3E'},0);for(const e of[-1,1]){leaf(g,24,e*4,15,e*2.2,.5,p,'#4A2217');rosette(g,53,e*8,3.6,6,p,0,1)}});
  bands(g,M,[[17,k],[15,CR],[6,k],[4.4,'#A08250']]);along(M,8.4,(x,y,a)=>{dot(g,x-sin(a)*-5,y+cos(a)*-5,2.3,k);dot(g,x-sin(a)*-5,y+cos(a)*-5,1.6,'#A08250')});flat(g,M,CO,.8);g.restore();yield;
  const G=contour(158,112,3,.4,1.6),f2=field(222,Y,between(M,G,18,14),{...p,a:'#D9A84A',b:'#B0603A',c:'#8A6AA0',s:'#8A7A44',t2:'#A08250'},{seed:8,scale:.78,big:.5});yield;yield*four(g,S.x,S.y,S.W,S.H,f2);
  g.save();g.translate(S.x,S.y);flat(g,G,'#8E8698',.6);cord(g,G,{...p,a:CR,b:CO},1,.9);yield*lotus(g,[{n:20,r:98,r0:44,f:'#D8CCB8',e:CR,w:13},{n:20,o:.5,r:80,r0:40,f:'#B08A9A',e:CR,w:10},{n:10,r:58,f:'#4A2217',e:CR}],p);rosette(g,0,0,26,12,{...p,a:CR},0,0);
  for(const s of[1,-1])for(const e of[1,-1]){palmette(g,s*196,e*122,11,atan2(e*122,s*196),{...p,a:'#C98A9A',b:CR},0)}g.restore();yield;
  // the corners: little arcades under domes
  for(const e of[1,-1])at(g,BX-46,S.y+e*(S.Q-44),0,1,1,g=>{bx(g,0,0,42,42,'#A39A63',k,1.4);bx(g,0,0,38,38,'#1E3A40',k,1);for(let i=-1;i<2;i++){const x=i*23;sh(g,`M${x-10} 30L${x-10} 4C${x-10}-6 ${x-4}-10 ${x}-16C${x+4}-10 ${x+10}-6 ${x+10} 4L${x+10} 30Z`,'#3E8A8A',k,1);sh(g,`M${x-7} 30L${x-7} 5C${x-7}-2 ${x-3}-6 ${x}-10C${x+3}-6 ${x+7}-2 ${x+7} 5L${x+7} 30Z`,'#12262E');}sh(g,'M-12-18C-16-28-6-32 0-37C6-32 16-28 12-18Z','#5EA0A0',k,1);beast(g,0,18,.62,'deer','#D8A84A',k)});
  if(BX<S.W){const q={...p,a:'#C9A440',b:'#8A6A2A',c:'#A39A63',s:'#A08A44',t2:'#7E7A44'};let E=yield*bord(g,S,BX,[bVine(13,'#6E6A3A','#C9C08A',['#C4705C',CR],k,k,0)],k);yield*eM(g,S,E,72,q,'#121214',{step:.8});
   for(let i=-3;i<4;i++)at(g,E+36,S.y+i*78,0,1,1,g=>{const c=i&1?'#8FB0C4':'#C4705C',O=i&1?polar(19,t=>.8+.2*abs(sin(t*2)),60):quad([[16,0],[14,10],[8,18],[0,31]]);pg(g,O,CR,k,1.2);pg(g,O.map(([x,y])=>[x*.86,y*.88]),c,k,.6);rosette(g,0,0,7,8,{...p,a:CR,b:CO},0,0);for(const s of[-1,1])leaf(g,0,s*7,i&1?7:14,s*PI/2,.2,p,CO)});
   E=yield*bord(g,S,E+72,[bVine(13,'#6E6A3A','#C9C08A',['#C4705C',CR],k,k,0),bS(4,'#C9A440'),bS(30,'#17181A')],k);twin(g,S,E);at(g,E-13,S.y,-PI/2,1,1,g=>read(g,g=>{word(g,'qom-jamshidi-sign',5,-.4,19,CR);mj(g,-38,-1,10,CR)}))}},
 /* the dome seen from below, and a salmon panel */
 function*(g,S,p){const k=p.k,V=p.i,SA='#B9604F',BZ='#9C5A2C',GG='#7E8E80',VI='#3E2A4A',Q=min(226,S.Q+20),BX=S.x+Q+128;g.fillStyle=SA;g.fillRect(-1,-1,S.W+2,S.H+2);under(g,-1,-1,S.W+2,S.H+2,{t:T(SA,.05),u:T(SA,-.06)},3,.9);
  // the panel at the side of the dome, tiny flowers and one dark ornament
  const pan=field(S.Q+10,140,b=>{b.fillStyle='#000';b.fillRect(0,0,S.Q+10,140);b.globalCompositeOperation='destination-out';b.fillRect(0,0,1e3,14);b.fillRect(0,118,1e3,40);b.translate(0,64);trace(b,polar(1,()=>1).map(([x,y])=>[x*46,y*42]));b.fill();b.fillRect(0,-9,132,18);b.beginPath();b.arc(112,0,30,0,TAU);b.fill()},{...p,a:'#E8D2AC',b:'#7E2A2A',c:GG,s:'#6E5A34',t2:'#8A9A6A'},{sym:0,seed:6,scale:.72,big:.2});yield;
  const orn=g=>{for(const s of[-1,1]){at(g,s*66,0,0,s,1,g=>{bx(g,0,0,26,3.4,V,k,1.1);bx(g,0,0,20,1.2,BZ)});const O=polar(25,t=>.88+.12*abs(cos(t*4)),90);at(g,s*112,0,0,1,1,g=>{pg(g,O,V,k,1.5);pg(g,O.map(([x,y])=>[x*.86,y*.86]),'#1C2A26',k,.8);sun(g,0,0,13,[[1,10,GG],[.66,8,BZ,.5]],V,k,k)})}const O=polar(42,t=>.9+.1*abs(cos(t*6)),130);pg(g,O,V,k,1.6);pg(g,O.map(([x,y])=>[x*.9,y*.9]),'#1C2A26',k,.9);for(let i=0;i<12;i++)at(g,0,0,i*TAU/12,1,1,g=>{leaf(g,22,0,13,.3,.4,p,GG);rosette(g,32,0,3.4,6,{...p,a:BZ},0,0)});pg(g,Array.from({length:32},(_,i)=>[cos(i*TAU/32)*(i&1?15:24),sin(i*TAU/32)*(i&1?15:24)]),V,k,.9);rosette(g,0,0,9,8,{...p,a:SA,b:VI},0,0)};
  for(const f of[1,-1]){if(f<0&&S.x<Q)continue;g.save();g.translate(S.x+f*Q,S.y);g.transform(0,1,f,0,0,0);for(const s of[1,-1]){g.save();g.scale(s,1);yield*play(g,pan,80);g.restore()}g.save();g.translate(0,64);orn(g);g.restore();g.restore();yield}
  // the square of the dome
  g.save();g.beginPath();g.rect(S.x-Q,S.y-Q,2*Q,2*Q);g.fillStyle='#DCCFAE';g.fill();g.clip();under(g,S.x-Q,S.y-Q,2*Q,2*Q,{t:'#EADFC4',u:'#C4B48E'},5,.8);g.translate(S.x,S.y);
  const N=24,ray=(r0,r1,w,f,e,fn)=>{const c=cell(r1-r0+8,w*2.5+6,g=>{g.translate(-(r0+r1)/2,0);ogee(g,r1,w,r0);ink(g,e,k,2);ogee(g,r1-4,w-1.8,r0+4);ink(g,f,k,1);g.save();g.clip();fn&&fn(g,r0,r1,w);g.restore()});return a=>at(g,0,0,a,1,1,g=>c.lay(g,(r0+r1)/2,0))};
  const spir=(col,r)=>(g,a,b,w)=>{for(let x=a+14,s=1;x<b-10;x+=11,s=-s){scroll(g,x,s*2,s*.6,15,s*.16,col,1);dot(g,x+5,-s*w*.4,1.2,V)}rosette(g,a+(b-a)*.6,0,min(8,w*.62),8,r,0,0)};
  const o1=ray(150,318,17,GG,V,spir('#3E4E46',{...p,a:V,b:BZ})),o2=ray(140,262,15.5,BZ,V,spir('#E0B47A',{...p,a:V,b:VI})),o3=ray(112,206,12.5,VI,'#D9A84A',spir('#A98AB4',{...p,a:SA,b:V}));yield;
  for(let i=0;i<N;i++)o1((i+.5)*TAU/N);for(let i=0;i<N;i++)o2(i*TAU/N);for(let i=0;i<N;i++)o3((i+.5)*TAU/N);yield;
  // white botehs in the corners of the square
  four4(g,g=>{for(const[x,y,l]of[[Q-24,Q-26,34],[Q-58,Q-14,22],[Q-14,Q-60,22]])bot(g,x,y,l,-.7,1,[V,0,[BZ,GG]],k,{e:2})});
  dot(g,0,0,143,k);dot(g,0,0,141,'#D9A84A');dot(g,0,0,138.6,k);dot(g,0,0,137.4,V);for(let i=0;i<48;i++)at(g,0,0,i*TAU/48,1,1,g=>di(g,131,0,6,7.6,i&1?BZ:VI,k,.7));dot(g,0,0,124,k);dot(g,0,0,122.6,VI);
  yield*lotus(g,[{n:36,r:122,r0:80,f:'#4E3460',e:'#A98AB4',w:9},{n:36,o:.5,r:104,r0:60,f:VI,e:'#A98AB4',w:8},{n:24,r:84,f:'#5E3E70',e:'#D9A84A',w:9}],p);dot(g,0,0,52,k);dot(g,0,0,50,SA);for(let i=0;i<16;i++)at(g,0,0,i*TAU/16,1,1,g=>ln(g,[[10,0],[48,0]],i&1?V:'#7E2A2A',1.8));rosette(g,0,0,16,12,{...p,a:V},0,0);g.restore();
  // the frame of the square, and half suns that bulge from it
  for(const f of[1,-1]){const x=S.x+f*Q;for(const[w,c]of[[13,k],[11.4,V],[7.6,k],[6,GG]]){g.fillStyle=c;g.fillRect(x-w/2,-1,w,S.H+2)}for(let y=S.y%9;y<S.H;y+=9)dot(g,x,y,1.7,SA)}
  yield;if(BX<S.W){const ED=bS(4,V),E1=yield*bord(g,S,BX,[ED,{w:58,f:'#5E6E62',r:112,un:.8,fn:b=>{const O=quad([[21,0],[21,30],[15,38],[8,42],[0,50]]);pg(b,O,V,k,1.5);pg(b,O.map(([x,y])=>[x*.84,y*.93]),SA,k,.8);pg(b,O.map(([x,y])=>[x*.7,y*.86]),'#4A5A50',k,.6);for(const s of[-1,1]){scroll(b,0,s*8,s*1.2,26,.1,'#C9C0A0',1.2);scroll(b,0,s*8,PI-s*1.2,26,-.1,'#C9C0A0',1.2);rosette(b,0,s*24,6,8,{...p,a:SA},0,0);leaf(b,0,s*28,12,s*PI/2,.2,p,'#A3AE8E')}rosette(b,0,0,9.5,8,{...p,a:V,b:SA},0,0);for(const y of[-56,56]){ci(b,0,y,11,V,k,1.2);ci(b,0,y,8.4,BZ,k,.8);rosette(b,0,y,6.4,8,{...p,a:V},0,0)}for(const s of[-1,1])for(const y of[-46,46])rosette(b,s*20,y,3.6,6,{...p,a:SA},0,0)}},ED,{w:44,f:'#3A2636',r:11,fn:b=>{for(let i=0;i<8;i++)for(let j=-1;j<3;j++)if((i+j)&1)bx(b,-19.25+i*5.5,-8.25+j*5.5,2.6,2.6,i%4<2?'#5E3E2A':'#54365E');for(const x of[-22,22])ln(b,[[x,-6],[x,6]],k,1.4)}},bS(40,'#E4D8C2'),bS(26,'#2A1C2A')],k);endQ(g,S,E1-46,'#1E2140',k);twin(g,S,E1);plateQ(g,E1+20,S.y,-1,'#1E2140',k);yield;
   for(const y of[0])at(g,BX,S.y,0,1,1,g=>{g.beginPath();g.rect(4,-70,70,140);g.clip();dot(g,4,0,49,k);dot(g,4,0,47,V);dot(g,4,0,44,k);dot(g,4,0,43,GG);for(let i=-6;i<=6;i++)at(g,4,0,i*TAU/26,1,1,g=>pe(g,41,5.4,12,i&1?BZ:'#D9A84A',k,.8));dot(g,4,0,13,k);dot(g,4,0,11.6,SA);dot(g,4,0,5,V)})}},
 /* the great sunburst, bronze on black */
 function*(g,S,p){const k=p.k,V=p.i,OL='#A39A63',BZ='#9C5A2C',LI='#B3A6C4',BX=S.x+350,X=ceil(max(S.x,BX+3-S.x)),Y=ceil(S.Q);ground(g,S,[p.g],p,{un:.9,ab:.05});
  const C=[[128,0],[124,14],[108,20],[104,36],[88,42],[82,58],[64,64],[58,82],[40,88],[34,106],[14,112],[0,122]],cor=(b,z)=>{b.beginPath();b.moveTo(BX-S.x+9,Y+9);C.forEach(([x,y])=>b.lineTo(BX-S.x-x*z,Y-y*z));b.closePath()};
  const f=field(X,Y,b=>{b.fillStyle='#000';b.fillRect(0,0,BX-S.x,Y);b.globalCompositeOperation='destination-out';b.beginPath();b.arc(0,0,242,0,TAU);b.fill();b.beginPath();b.ellipse(276,0,34,22,0,0,TAU);b.fill();cor(b,1.08);b.fill()},{...p,a:'#C9BE84',b:BZ,c:'#C4705C',s:'#7E7A44',t2:OL,i:V},{seed:11,scale:.82});yield;yield*four(g,S.x,S.y,S.W,S.H,f);
  for(const a of[1,-1])for(const b of[1,-1]){g.save();g.translate(S.x,S.y);g.scale(a,b);for(const[z,c]of[[1.05,k],[1.03,V],[.985,k],[.97,'#6E4426']]){cor(g,z);g.fillStyle=c;g.fill()}g.save();g.clip();under(g,BX-S.x-130,Y-130,140,140,{t:'#8A5A34',u:'#4E2E18'},3,.9);g.translate(BX-S.x,Y);for(let i=0;i<7;i++)at(g,0,0,PI+(i+.5)*PI/14,1,1,g=>{pe(g,88-(i%2)*8,9,34,i&1?OL:'#C9A05A',k);rosette(g,96-(i%2)*8,0,4.4,6,{...p,a:V},0,0)});sun(g,0,0,40,[[1,24,V],[.8,24,BZ,.5]],k,OL,k);g.restore();g.restore()}yield;
  g.save();g.translate(S.x,S.y);
  for(const s of[1,-1])at(g,s*274,0,0,s,1,g=>{const O=quad([[30,0],[20,9],[8,13],[0,19]]);pg(g,O,V,k,1.6);pg(g,O.map(([x,y])=>[x*.84,y*.8]),'#2B2A7C',k,.8);palmette(g,-2,0,11,0,{...p,a:'#C9BE84',b:BZ},0)});
  const rim=polar(238,t=>.965+.035*abs(cos(t*16))**.7,384);bands(g,rim,[[7,k],[5,OL]]);flat(g,rim,'#2A1A12',.8);
  yield*lotus(g,[{n:32,r:230,r0:168,f:'#6E4426',e:'#C9BE84',w:17,m:1,in:176},{n:32,o:.5,r:208,r0:128,f:OL,e:V,w:16,m:2,in:158},{n:32,r:184,r0:108,f:BZ,e:'#E0C68A',w:13.5,m:1,in:146},{n:32,o:.5,r:160,r0:92,f:'#17181A',e:OL,w:12},{n:32,r:136,r0:80,f:'#C4705C',e:V,w:10},{n:16,r:108,f:'#2B2A7C',e:'#C9BE84',m:1,in:60},{n:16,o:.5,r:80,f:OL,e:V},{n:8,r:54,f:BZ,e:V}],p);rosette(g,0,0,26,12,{...p,a:V},0,0);g.restore();yield;
  if(BX<S.W){const q={...p,a:'#C9BE84',b:BZ,c:'#C4705C',s:OL,t2:'#7E7A44'};let E=yield*bord(g,S,BX,[bVine(14,BZ,'#E0C68A',[V,'#2B2A7C'],k,k,0)],k);yield*eM(g,S,E,72,q,'#141416',{step:1.1});for(let i=-2;i<3;i++)at(g,E+36,S.y+(i+.5)*79.2*2-79.2,0,1,1,g=>{const O=quad([[19,0],[17,14],[9,22],[0,34]]);pg(g,O,V,k,1.3);pg(g,O.map(([x,y])=>[x*.86,y*.9]),LI,k,.7);rosette(g,0,0,9,8,{...p,a:'#2B2A7C',b:V},0,0);for(const s of[-1,1])leaf(g,0,s*9,16,s*PI/2,.2,p,'#5E5080')});
   E=yield*bord(g,S,E+72,[bVine(14,BZ,'#E0C68A',[V,'#2B2A7C'],k,k,0),{w:24,f:'#2A2030',r:10,fn:b=>{for(let i=0;i<4;i++)for(let j=-1;j<2;j++)if((i+j)&1)bx(b,-7.5+i*5,-2.5+j*5,2.4,2.4,OL)}},bS(28,'#17181A')],k);twin(g,S,E)}},
];
designs['qom-jamshidi']={fa:'جمشیدی قم',en:'Jamshidi Qom',from:'Qom',type:'qom-jamshidi',like:['https://golestan.jp/en/products/18034','https://golestan.jp/en/products/carpet-2300','https://golestan.jp/en/products/jamshidi-dome',null],tone:['purple','black','copper','black'],
 dyes:[{k:'#17142A',f:'#2B2566',g:'#B3A6C4',t:'#C4B8D2',u:'#9C8EB0',d:'#2B2A7C',a:'#E8D8C0',b:'#C4705C',c:'#3E8A8A',s:'#3E6A5A',t2:'#5E8A7A',i:'#F0E8D8'},
  {k:'#0B0B0C',f:'#1C1C16',g:'#1C1D16',t:'#34362A',u:'#101108',d:'#121214',a:'#D8CB92',b:'#8E3A34',c:'#8E7AA4',s:'#7E7A44',t2:'#A39A63',i:'#EDE2C4'},
  {k:'#1E1420',f:'#6A2C24',g:'#B9604F',t:'#C97866',u:'#A04C3E',d:'#3E2A4A',a:'#E8DCBC',b:'#9C5A2C',c:'#7E8E80',s:'#5E6E5A',t2:'#A3A06A',i:'#F0E6CC'},
  {k:'#0C0A0A',f:'#1E1812',g:'#17181A',t:'#2E2E2C',u:'#0E0E0F',d:'#17181A',a:'#C9BE84',b:'#9C5A2C',c:'#C4705C',s:'#7E7A44',t2:'#A39A63',i:'#EFE6CA'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,o,S=>jam[o.v](g,S,p))}};
/* ---------------------------------------------------------------- filling an angular field, the same in all four quarters */
const pip=O=>(x,y)=>{let c=false;for(let i=0,j=O.length-1;i<O.length;j=i++){const[a,b]=O[i],[d,e]=O[j];if(b>y!=e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
const grow=(O,m)=>O.map(([x,y])=>[x+Math.sign(x)*m,y+Math.sign(y)*m]);
const scat=(X,Y,seed,sizes,ok)=>{const R=rng(seed),had=[];for(const[r,tries,gap=3]of sizes)for(let t=0;t<tries;t++){let x=R()*X,y=R()*Y;if(x<r+1.5)x=x<r*.5?0:r+1.5;if(y<r+1.5)y=y<r*.5?0:r+1.5;if(had.some(([a,b,q])=>hypot(a-x,b-y)<q+r+gap))continue;let f=ok(x,y);for(let i=0;f&&i<8;i++)f=ok(abs(x+cos(i*PI/4)*(r+2)),abs(y+sin(i*PI/4)*(r+2)));if(f)had.push([x,y,r,had.length])}return had};
const lay4=(S,L,fn)=>{for(const[x,y,r,i]of L)for(const a of x?[1,-1]:[1])for(const b of y?[1,-1]:[1]){const X=S.x+x*a,Y=S.y+y*b;if(X<-r-9||Y<-r-9||X>S.W+r+9||Y>S.H+r+9)continue;fn(X,Y,r,i,a,b)}};
const comb=(g,O,st,l,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw;g.beginPath();along(O,st,(x,y,a)=>{const m=[-sin(a),cos(a)],s=x*m[0]+y*m[1]>0?1:-1;g.moveTo(x-m[0]*s,y-m[1]*s);g.lineTo(x+m[0]*s*l,y+m[1]*s*l)});g.stroke()};
const saw=(g,O,st,l,c,k)=>along(O,st,(x,y,a)=>{const m=[-sin(a),cos(a)],s=x*m[0]+y*m[1]>0?1:-1,t=[cos(a)*st*.5,sin(a)*st*.5];pg(g,[[x-t[0],y-t[1]],[x+m[0]*s*l,y+m[1]*s*l],[x+t[0],y+t[1]]],c,k,.7)});
/* a small arrow-headed flower on a stem, pointing up */
const arrow=(g,x,y,r,rot,c,s,k)=>at(g,x,y,rot,1,1,g=>{ln(g,[[0,r],[0,-r*.3]],s,1.6,k,1);for(const e of[-1,1])ln(g,[[0,r*.55],[e*r*.5,r*.2]],s,1.4,k,1);pg(g,[[0,-r],[r*.55,-r*.1],[r*.2,-r*.1],[0,r*.2],[-r*.2,-r*.1],[-r*.55,-r*.1]],c,k,1)});
/* octagons and broken hooked branches: the border of Tuyserkan */
const oBord=(w,f,c,m,br,V,k,u,r=w*.82)=>({w,f,r,n:4,u,un:.6,fn:(b,i)=>{if(i%2){const s=i==1?1:-1;ln(b,[[-s*w*.34,-r*.5],[-s*w*.34,-r*.14],[s*w*.3,r*.16],[s*w*.3,r*.5]],br,w*.085,k,1.4);for(const e of[-1,1]){ln(b,[[e*s*w*.02,e*r*.02],[e*s*w*.06,-e*r*.34],[-e*s*w*.12,-e*r*.34],[-e*s*w*.12,-e*r*.2]],br,w*.05,k,1.3);da(b,e*s*w*.3,-e*r*.24,w*.075,6,c[(i>>1)],V,k)}}else{const C=c[i>>1];oc(b,0,0,w*.3,k);oc(b,0,0,w*.28,C);oc(b,0,0,w*.22,T(C,-.09));A8(b,0,0,w*.2,m,V,C,k);for(const e of[-1,1])for(const s of[-1,1])ln(b,[[s*w*.3,e*w*.08],[s*w*.42,e*w*.08],[s*w*.42,e*w*.2]],br,1.7,k,1.1)}}});
const gLeaf=(w,f,c1,c2,k,u)=>({w,f,r:w*.9,n:2,u,fn:(b,i)=>{pg(b,[[-w*.36,w*.3],[-w*.1,-w*.12],[w*.34,-w*.32],[w*.08,w*.12]],i?c1:c2,k,.8);dot(b,w*.26,w*.22,w*.08,i?c2:c1);dot(b,-w*.28,-w*.2,w*.08,i?c2:c1)}});
const heartS=(g,x,y,r,c,k,rot=0)=>at(g,x,y,rot,1,1,g=>pg(g,[[0,r],[-r,0],[-r,-r*.6],[-r*.5,-r],[0,-r*.45],[r*.5,-r],[r,-r*.6],[r,0]],c,k,.9));
const birdS=(g,x,y,r,c,w,k,fx=1)=>at(g,x,y,0,fx*r/16,r/16,g=>{pg(g,[[-18,4],[-10,-2],[-2,-6],[4,-6],[4,-14],[14,-14],[14,-10],[20,-10],[14,-6],[12,-4],[12,4],[6,10],[-6,10],[-10,6],[-18,10]],c,k,1.4);pg(g,[[-6,0],[4,-2],[4,4],[-4,6]],w);bx(g,10,-10.5,1.6,1.6,'#F4EACB');ln(g,[[0,10],[0,15]],k,1.6);ln(g,[[4,10],[4,15]],k,1.6)});
const KH='https://khazairugs.com/blog/tuyserkan-rug/';
/* ================================================================ Tuyserkan */
const tuy=[
 /* the combed medallion, with birds and hearts */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,W='#5A1020',GN='#4E7A4E',Y=p.t2,GP='#A08A90',u=1.4,BX=S.x+344;ground(g,S,[p.g],p,{un:.9,ab:.14});
  const q=[[232,0],[232,10],[216,10],[216,24],[200,24],[200,40],[184,40],[184,58],[164,58],[164,78],[142,78],[142,98],[116,98],[116,118],[86,118],[86,136],[0,136]],O=quad(q),inO=pip(O);
  const m=kc(520,330,u,g=>{hooks(g,grow(O,9),17,9,V,2.6,k);along(grow(O,9),17,(x,y,a,i)=>i%2&&bx(g,x,y,2,2,Y));comb(g,O,3.4,11,W,1.8);pg(g,O,W,k,1);comb(g,O,3.4,-10,R,1.7);pg(g,grow(O,-7),R);
     pg(g,quad([[100,0],[100,16],[70,16],[70,34],[34,34],[34,66],[16,66],[16,92],[0,92]]),V,k,1.4);A8(g,0,0,26,R,V,GN,k);
     four4(g,g=>{ln(g,[[108,10],[126,10],[126,32],[150,32],[150,44]],k,2.4);ln(g,[[126,32],[126,56],[108,56],[108,74]],k,2.4);ln(g,[[150,32],[172,32]],k,2);ln(g,[[80,44],[80,84],[56,84],[56,104]],k,2.4);A8(g,150,50,9.5,GN,V,R,k);A8(g,108,82,9.5,W,V,GN,k);A8(g,176,30,7,V,GN,R,k);A8(g,56,110,9,GN,V,W,k);A8(g,94,60,6.5,V,R,GN,k);da(g,126,10,5,4,V,GN,k);da(g,132,64,5.5,4,V,Y,k);birdS(g,168,46+4,11,V,GN,k);birdS(g,86,104,11,V,GP,k,-1);heartS(g,138,20,5,V,k);heartS(g,118,40,4.6,Y,k);heartS(g,92,80,4.6,V,k);heartS(g,190,14,5,Y,k,PI/2)});A8(g,206,0,9,V,GN,R,k);A8(g,-206,0,9,V,GN,R,k);for(const s of[-1,1]){A8(g,s*178,0,8,GN,V,W,k);ln(g,[[s*100,0],[s*170,0]],k,2.4);A8(g,s*146,0,7,V,W,Y,k)}});yield;
  // what is left of the black ground
  const C=[[122,0],[122,16],[104,16],[104,34],[88,34],[88,50],[70,50],[70,68],[52,68],[52,84],[34,84],[34,102],[16,102],[16,118],[0,118]];
  const co=kc(150,146,u,g=>{g.translate(-73,-71);const B=[[0,0],...C];comb(g,[...C].map(([x,y])=>[x,y]).concat([[0,0]]),3.4,10,'#000',1.8);pg(g,B,V,k,1.6);pg(g,[[0,0],...C.map(([x,y])=>[max(0,x-4),max(0,y-4)])],R);for(let i=0;i<5;i++)at(g,6,6,PI/4+(i-2)*.36,1,1,g=>{pg(g,[[8,0],[34,-7],[62,0],[34,7]],'#2A3A6A',k,1.1);pg(g,[[20,0],[34,-3],[50,0],[34,3]],V)});A8(g,8,8,9,V,R,GN,k);for(const[x,y]of[[92,10],[10,90],[60,46]])A8(g,x,y,7,V,GN,R,k);for(let i=0;i<4;i++){for(const[x,y]of[[78+i*0,18+i*7],[20+i*8,72]])ln(g,[[x-3,y-2],[x,y-2],[x,y+2],[x+3,y+2]],k,1.5)}});
  for(const s of[-1,1])co.lay(g,BX-75,S.y+s*(S.Q-73),-1,-s);yield;
  const inC=pip([[BX-S.x,S.Q],...C.map(([x,y])=>[BX-S.x-x-12,S.Q-y-12]),]),O2=pip(grow(O,20));
  const L=scat(BX-S.x-4,S.Q,5,[[15,500,3],[9,700,3],[5.4,900,2.4],[2.6,900,2]],(x,y)=>x<BX-S.x-3&&!O2(x,y)&&!inC(x,y)&&!(x>262&&y<44));
  const big=[0,1].map(i=>kc(40,40,u,g=>birdS(g,-1,2,15,i?GP:'#8C7480',i?W:R,k))),mid=[[W,V],[GN,V],[R,GP]].map(([a,b])=>kc(24,24,u,g=>A8(g,0,0,9,a,b,Y,k))),sm=[V,Y,R,GN].map(c=>kc(16,16,u,g=>da(g,0,0,5.6,4,c,k,0))),ti=[V,R,Y].map(c=>kc(8,8,u,g=>di(g,0,0,2.6,2.6,c)));
  lay4(S,L,(x,y,r,i,a,b)=>r>12?big[i%2].lay(g,x,y,a,b):r>8?mid[i%3].lay(g,x,y):r>4?sm[i%4].lay(g,x,y):ti[i%3].lay(g,x,y));yield;
  // two crossed arms with feathered tips, at the end of the field
  const ar=kc(104,96,u,g=>{for(const s of[-1,1]){ln(g,[[-44,s*4],[-20,s*4],[36,-s*34]],V,8,k,2.4);ln(g,[[-44,s*4],[-20,s*4],[36,-s*34]],R,3.4);for(let i=0;i<4;i++){const x=16+i*8,y=-s*(20+i*5.4);ln(g,[[x,y],[x+3,y-s*11]],i&1?Y:GN,2.6,k,1.2);ln(g,[[x,y],[x+11,y+s*3]],i&1?GN:Y,2.6,k,1.2)}}di(g,-14,0,8,8,Y,k,1.2);di(g,-14,0,4,4,W)});ar.lay(g,BX-50,S.y);m.lay(g,S.x,S.y);yield;
  const E=yield*bord(g,S,BX,[{w:13,f:V,r:10,u,fn:b=>ln(b,[[-4,5],[-4,1],[4,-1],[4,-5]],k,2.6)},{w:62,f:'#1C2822',r:42,n:2,u,un:.7,fn:(b,i)=>{A8(b,i?-13:13,0,11,R,V,Y,k);const s=i?1:-1;ln(b,[[s*22,-18],[s*22,-2],[s*8,-2],[s*8,-12],[s*15,-12]],GN,3,k,1.4);ln(b,[[s*22,-2],[s*22,14],[s*10,14]],GN,3,k,1.4);da(b,s*8,14,4,5,V,R,k);for(const e of[-1,1])pg(b,[[-s*13,e*13],[-s*18,e*19],[-s*8,e*19]],Y,k,.8);dot(b,-s*27,-19,2,R)}},{w:13,f:V,r:10,u,fn:b=>ln(b,[[-4,5],[-4,1],[4,-1],[4,-5]],k,2.6)},bZig(10,'#C9702E',GN,u,9),bS(24,p.g)],k);twin(g,S,E)},
 /* the rust hexagon on cream */
 function*(g,S,p){const k=p.k,V=p.i,R='#B5604A',O=p.s,GN='#5E7E52',BE='#D9BE94',BR='#7A5038',OR=p.t2,PU='#7E5070',u=1.4,BX=S.x+318,A=284,H=190;ground(g,S,[p.g],p,{un:.45,ab:.07});
  const hx=z=>{const a=A*z,h=H*z,q=[[a,0]],n=9;for(let i=0;i<n;i++)q.push([a-i*(a*.5/n),(i+1)*h*.86/n],[a-(i+1)*(a*.5/n),(i+1)*h*.86/n]);q.push([a*.5,h],[0,h]);return quad(q)};
  const wheel=(g,x,y,r,c)=>{oc(g,x,y,r,c,k,1);oc(g,x,y,r*.66,V);for(let i=0;i<4;i++)ln(g,[[x-cos(i*PI/4)*r*.6,y-sin(i*PI/4)*r*.6],[x+cos(i*PI/4)*r*.6,y+sin(i*PI/4)*r*.6]],c,1.3);dot(g,x,y,r*.24,k)};
  const m=kc(2*A+16,min(2*H+16,S.Q*2+40),u,g=>{pg(g,hx(1),R,k,1.5);pg(g,hx(.985),'#E9CF7E',k,.8);pg(g,hx(.95),'#EFDDA0');pg(g,hx(.925),V);pg(g,hx(.905),R,k,1);along(hx(.86),14,(x,y,a,i)=>di(g,x,y,2.6,2.6,i%2?V:'#E9CF7E'));
     for(let i=0;i<4;i++)at(g,0,0,i*PI/2,1,1,g=>{pg(g,[[14,-10],[40,-22],[74,-16],[84,0],[74,16],[40,22],[14,10]],BE,k,1.4);pg(g,[[24,-5],[44,-11],[66,-8],[72,0],[66,8],[44,11],[24,5]],T(BE,-.1));ln(g,[[24,0],[66,0]],BR,1.6)});A8(g,0,0,28,O,V,GN,k);
     for(const s of[-1,1])at(g,s*184,0,s*PI/2,1,1,g=>{for(const e of[-1,1]){for(const[a,l,c]of[[.45,50,BE],[.95,56,BR],[1.45,54,BE],[2.0,44,BR]])at(g,0,4,-PI/2+e*a,1,1,g=>{pg(g,[[8,0],[l*.4,-5.5],[l,0],[l*.4,5.5]],c,k,1.1);ln(g,[[14,0],[l*.8,0]],T(c,c==BE?-.14:.14),1.4)})}at(g,0,4,-PI/2,1,1,g=>pg(g,[[8,0],[20,-6],[46,0],[20,6]],BR,k,1.1));A8(g,0,4,17,V,BE,O,k);A8(g,0,4,8,OR,V,GN,k)});
     four4(g,g=>{ln(g,[[86,8],[96,8],[96,24],[112,24],[112,52],[134,52]],O,2.2,k,1.2);ln(g,[[22,26],[30,26],[30,48],[60,48]],O,2.2,k,1.2);ln(g,[[0,86],[0,108],[54,108]],O,2.2,k,1.2);ln(g,[[150,84],[164,84],[170,90]],O,2.2,k,1.2);ln(g,[[216,48],[216,54],[198,54],[198,62]],O,2.2,k,1.2);ln(g,[[222,40],[234,40],[234,24]],O,2.2,k,1.2);ln(g,[[112,52],[112,84],[92,84]],O,2.2,k,1.2);ln(g,[[150,72],[150,96],[128,96]],O,2.2,k,1.2);ln(g,[[112,52],[128,66],[150,72]],O,2.2,k,1.2);wst(g,140,46,8.5,.8,[OR,GN,V],k);wst(g,86,84,8.5,-1.2,[V,GN,OR],k);wst(g,122,104,8,-.6,[V,O,OR],k);wheel(g,118,24,6.5,GN);wheel(g,150,62,7.5,O);wheel(g,120,74,6.5,OR);wst(g,216,42,8,.9,[V,GN,OR],k);wheel(g,234,20,6,GN);wheel(g,198,66,7,OR);A8(g,170,92,7,V,OR,GN,k);A8(g,66,48,8,V,O,OR,k);A8(g,60,108,9,OR,V,GN,k)})});
  // the cream corners
  const H2=pip(hx(1.05)),L=scat(BX-S.x-3,S.Q,9,[[13,500,4],[8,800,3.4],[4.4,900,3],[2,700,3]],(x,y)=>x<BX-S.x-3&&!H2(x,y));yield;
  const b1=[0,1,2].map(i=>kc(40,40,u,g=>{ln(g,[[-4,16],[-4,2],[6,2],[6,-6]],k,2.4);ln(g,[[-4,8],[-13,8],[-13,0]],k,2.4);wst(g,6,-9,8,.2,[[OR,PU,R][i],GN,V],k);wheel(g,-12,-3,5.6,[GN,O,PU][i]);for(const s of[-1,1])pg(g,[[-4,14],[-4+s*11,10],[-4+s*9,16]],i&1?OR:PU,k,.9)})),b2=[GN,OR,O].map(c=>kc(20,20,u,g=>wheel(g,0,0,7,c))),b3=[PU,OR,GN].map(c=>kc(14,14,u,g=>da(g,0,0,4.6,4,c,V,k)));
  lay4(S,L,(x,y,r,i,a,b)=>r>10?b1[i%3].lay(g,x,y,a,b):r>6?b2[i%3].lay(g,x,y):r>3?b3[i%3].lay(g,x,y):dot(g,x,y,1.4,[R,O,GN][i%3]));m.lay(g,S.x,S.y);yield;
  const hr=o=>({w:15,f:R,r:13,n:2,o,u,un:.4,fn:(b,i)=>{heartS(b,0,0,4.6,i?'#E3A09A':OR,k,PI/2);dot(b,0,6.5,1.1,V)}}),bl=bS(3,'#5B7FA0');
  const E=yield*bord(g,S,BX,[bl,hr(0),bl,{w:62,f:'#2B1D18',r:50,n:3,m:1,u,un:.7,fn:(b,i)=>{ln(b,[[-20,-25],[-20,-12],[20,12],[20,25]],BR,4,k,1.6);for(const e of[-1,1]){ln(b,[[e*20,e*10],[e*28,e*10],[e*28,e*0]],BR,2.4,k,1.2);pg(b,[[-e*20,-e*14],[-e*28,-e*8],[-e*24,-e*16]],GN,k,.9)}if(i==2){pg(b,[[-12,9],[-12,-3],[0,-13],[12,-3],[12,9]],BE,k,1.3);bx(b,0,3,4,6,R,k,.9);bx(b,-8,-1,1.8,1.8,GN);bx(b,8,-1,1.8,1.8,GN)}else{A8(b,0,0,14,i?R:BE,V,i?BE:R,k);oc(b,0,0,5,i?V:R,k,.8)}}},bl,hr(1),bl,bS(24,'#8A3E30')],k);twin(g,S,E)},
 /* the black diamond with a red hexagon and arrows */
 function*(g,S,p){const k=p.k,V=p.i,R=p.b,B=p.c,GO=p.t2,OR='#D9803A',BR='#7A4A35',u=1.4,BX=S.x+346;ground(g,S,[p.g],p,{un:.9,ab:.12});
  const X=BX-S.x,Yh=S.Q,n=15,D=z=>quad(stairs(X*z,(Yh+34)*z,n));
  // red corners; the stepped edge in five lines
  g.save();g.translate(S.x,S.y);const edge=(z,c)=>{g.beginPath();g.rect(-2000,-2000,4000,4000);D(z).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill('evenodd')};for(const[z,c]of[[.985,k],[.997,BR],[1.022,k],[1.028,V],[1.05,k],[1.056,OR],[1.078,k],[1.084,R]])edge(z,c);g.save();g.beginPath();g.rect(-2000,-2000,4000,4000);D(1.09).forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip('evenodd');under(g,-400,-400,1200,800,{t:T(R,.06),u:T(R,-.06)},3,.7);g.restore();g.restore();yield;
  const cor=kc(150,150,u,g=>{g.translate(-75,-75);const s='#6A8CC0';ln(g,[[40,30],[66,30],[66,14],[88,14],[88,24],[78,24]],s,2,k,1.1);ln(g,[[30,40],[30,68],[14,68],[14,92],[24,92],[24,82]],s,2,k,1.1);ln(g,[[40,40],[56,56],[56,66],[46,66]],s,2,k,1.1);ln(g,[[88,14],[104,8]],s,2,k,1.1);ln(g,[[14,92],[8,108]],s,2,k,1.1);for(const[x,y,r]of[[80,34,.9],[36,84,2.6],[62,72,2.4],[108,10,1.2],[10,114,3.0],[68,46,1.6]])arrow(g,x,y,8.5,r,[GO,V,OR][(x+y)%3],s,k);for(const[x,y]of[[52,20],[20,54],[46,50]])for(let i=-1;i<2;i++)ln(g,[[x+i*4,y-5],[x+i*4,y+3]],V,1.8,k,1);pg(g,[[0,0],[34,0],[34,20],[20,34],[0,34]],B,k,1.6);pg(g,[[0,0],[25,0],[25,15],[15,25],[0,25]],0,V,1);A8(g,11,11,7,GO,V,R,k)});
  for(const s of[-1,1])cor.lay(g,BX-75,S.y+s*(S.Q-75),-1,-s);
  const inD=pip(D(.955)),q=[[200,0],[200,14],[184,14],[184,30],[168,30],[168,48],[150,48],[150,66],[130,66],[130,84],[108,84],[108,100],[0,100]],O=quad(q),O2=pip(grow(O,16)),L=scat(X,Yh,4,[[7,1500,9],[2.4,900,4]],(x,y)=>inD(x,y)&&!O2(x,y)&&!(y<26&&x<292));
  const bud=[GO,B,V,'#8C9AB0'].map((c,i)=>kc(24,30,u,g=>{ln(g,[[0,14],[0,5]],R,1.9);ln(g,[[-6,12],[0,8],[6,12]],R,1.7);bx(g,0,-1,5.6,5.6,c,k,1);bx(g,0,-1,2.4,2.4,i==2?R:V)}));yield;
  lay4(S,L,(x,y,r,i,a,b)=>r>5?bud[i%4].lay(g,x,y,a,b):di(g,x,y,2.2,2.2,i%2?R:GO));
  const m=kc(620,250,u,g=>{for(const s of[-1,1])at(g,0,0,0,s,1,g=>{const Z=[[198,-7],[222,-7],[222,-20],[238,-20],[238,-12],[262,-12],[262,-22],[272,-22],[290,0]],F=[...Z,...Z.map(([x,y])=>[x,-y]).reverse()];pg(g,F,B,k,2);pg(g,F.map(([x,y])=>[x*.985+2,y*.62]),R,k,1);pg(g,[[290,0],[282,-6],[286,0],[282,6]],V);A8(g,230,0,7,V,GO,B,k);di(g,256,0,6,5,GO,k)});
     saw(g,grow(O,5),9,7,V,k);pg(g,grow(O,5),B,k,1.2);pg(g,grow(O,1),V,k,.8);pg(g,grow(O,-3),R,k,1);saw(g,grow(O,-10),9,-6,B,0);
     pg(g,quad([[96,0],[96,24],[78,44],[52,62],[0,62]]),B,k,1.6);pg(g,quad([[90,0],[90,22],[74,40],[50,56],[0,56]]),0,V,1);for(let i=0;i<26;i++){const t=i*2.4,r=18+i*2.2;if(hypot(cos(t)*r*1.15,sin(t)*r*.75)<26)continue;pg(g,[[cos(t)*r*1.15-3,sin(t)*r*.75],[cos(t)*r*1.15,sin(t)*r*.75-3],[cos(t)*r*1.15+3,sin(t)*r*.75],[cos(t)*r*1.15,sin(t)*r*.75+3]],GO)}A8(g,0,0,16,V,R,GO,k);
     for(const s of[-1,1]){A8(g,s*126,0,14,V,R,GO,k);A8(g,s*152,0,11,V,B,GO,k);A8(g,s*176,0,7,GO,V,B,k);for(const e of[-1,1]){arrow(g,s*142,e*30,11,s*1.2,GO,'#6A8CC0',k);arrow(g,s*114,e*54,11,s*.9,V,'#6A8CC0',k);A8(g,s*96,e*80,7,B,V,GO,k);da(g,s*166,e*20,4.4,4,V,B,k);da(g,s*136,e*56,4.4,4,GO,k,0)}}});m.lay(g,S.x,S.y);yield;
  const cg=gLeaf(14,V,R,'#5E7A5A',k,u),E=yield*bord(g,S,BX,[cg,oBord(64,'#17151B',[R,'#7E8E7C'],V,BR,V,k,u),cg,bSaw(10,k,R,8),bS(24,R)],k);twin(g,S,E)},
 /* the red lozenge in a dark cross */
 function*(g,S,p){const k=p.k,V=p.i,TO=p.b,N=p.d,GB=p.t2,LI='#A898C4',VI='#6A4A8C',B=p.c,OR='#D9803A',u=1.4,BX=S.x+344;ground(g,S,[TO],p,{un:.45,ab:.14});
  const X=BX-S.x,q=[[X+20,0],[X+20,44]];for(let i=0;i<10;i++){const x=284-i*20,y=44+i*13;q.push([x,y],[x,y+13])}q.push([84,174],[84,240],[0,240]);const O=quad(q);
  const cr=kc(2*X+40,S.Q*2+20,u,g=>{saw(g,grow(O,8),8,7,V,k);pg(g,grow(O,8),GB,k,1);pg(g,grow(O,4),T(GB,-.12));pg(g,O,N,k,1.4);
     const st=(x,y,d)=>{ln(g,[[x,y],[x+d*14,y],[x+d*14,y-10],[x+d*26,y-10]],B,1.8);da(g,x+d*30,y-10,3.6,5,V,OR,0);da(g,x+d*14,y-14,3.2,5,OR,V,0)};
     // the forks in the arms of the cross
     for(const s of[-1,1])at(g,0,0,0,s,1,g=>{ln(g,[[X-6,0],[X-26,0]],LI,6,k,2);for(const e of[-1,1]){ln(g,[[X-24,0],[X-24,e*22],[X-50,e*22],[X-50,e*12]],LI,5.4,k,2);ln(g,[[X-24,e*22],[X-24,e*32],[X-38,e*32]],LI,3.4,k,1.6);da(g,X-40,e*8,4,4,OR,V,0)}});
     const z=[[206,0]];for(let i=0;i<13;i++)z.push([206-i*15,(i+1)*9.6],[206-(i+1)*15.6,(i+1)*9.6]);z.push([0,125]);const Z=quad(z);
     for(const s of[-1,1])at(g,0,0,0,s,1,g=>{const F=[[200,-6],[226,-6],[226,-16],[240,-16],[240,-8],[256,-8],[256,-15],[280,0],[256,15],[256,8],[240,8],[240,16],[226,16],[226,6],[200,6]];pg(g,F,V,k,1.8);pg(g,F.map(([x,y])=>[x*.985+1.6,y*.6]),TO,k,.8);di(g,232,0,5,6,GB,k)});
     saw(g,grow(Z,7),9,7,V,k);pg(g,grow(Z,7),VI,k,1.2);saw(g,grow(Z,2),9,6,V,0);pg(g,Z,'#B0302E',k,1);pg(g,quad([[60,0],[60,20],[46,38],[24,50],[0,50]]),B,k,1.6);for(const[x,y]of[[0,0],[-28,0],[28,0],[0,24],[0,-24],[-20,22],[20,22],[-20,-22],[20,-22]]){ln(g,[[x-4,y],[x+4,y]],OR,2);ln(g,[[x,y-4],[x,y+4]],OR,2)}
     for(const s of[-1,1]){ln(g,[[s*60,0],[s*180,0]],'#7EA0D0',1.8);for(let i=0;i<5;i++)for(const e of[-1,1]){const x=s*(78+i*21),l=30-i*5;ln(g,[[x,0],[x,e*l],[x+s*8,e*l]],'#7EA0D0',1.6);da(g,x+s*11,e*l,3.8,5,i&1?V:OR,k,0);dot(g,x,e*(l+4),1.6,V)}}
     four4(g,g=>{for(const[x,y,c]of[[96,92,V],[60,124,OR],[126,72,LI],[160,52,V],[196,36,OR],[228,24,LI],[40,146,V],[20,150,LI]])da(g,x+14,y+4,4,5,c,k,0)})});cr.lay(g,S.x,S.y);yield;
  {const a=pip(grow(O,-7)),b=pip(quad([[222,0],[222,16],[0,166]])),fs=[V,OR,LI,B].map(c=>kc(26,32,u,g=>{ln(g,[[0,14],[0,0]],'#7EA0D0',1.6);ln(g,[[-7,10],[0,6],[7,10]],'#7EA0D0',1.5);A8(g,0,-5,6.4,c,k,V,k)})),sd=[OR,LI,V].map(c=>kc(9,9,u,g=>di(g,0,0,2.4,2.4,c)));lay4(S,scat(282,S.Q,7,[[9,900,5],[2.4,900,4]],(x,y)=>a(x,y)&&!b(x,y)&&!(y<24&&x>196)),(x,y,r,i,s,t)=>r>5?fs[i%4].lay(g,x,y,s,t):sd[i%3].lay(g,x,y))}yield;
  const co=kc(170,130,u,g=>{g.translate(-85,-65);const s=[[74,0],[74,14],[58,14],[58,28],[42,28],[42,42],[28,42],[28,56],[14,56],[14,70],[0,70]];pg(g,[[0,0],...s],VI,k,1.6);pg(g,[[0,0],...s.map(([x,y])=>[max(0,x-6),max(0,y-6)])],B,k,.8);A8(g,20,17,12,V,OR,VI,k);A8(g,46,9,6,OR,V,k,k);A8(g,9,46,6,OR,V,k,k);
     ln(g,[[74,20],[92,20],[92,38],[78,38],[78,30],[85,30]],VI,2.2,k,.8);ln(g,[[92,30],[108,30],[108,14],[122,14]],VI,2.2,k,.8);ln(g,[[40,58],[56,58],[56,76],[42,76],[42,68],[49,68]],VI,2.2,k,.8);ln(g,[[56,66],[70,56]],VI,2.2,k,.8);for(const[x,y,c]of[[126,14,V],[100,42,OR],[74,54,V],[60,84,LI],[30,86,V],[108,8,LI],[136,30,OR],[12,96,OR],[64,40,V]])A8(g,x,y,5.8,c,k,V,k)});for(const s of[-1,1])co.lay(g,BX-85,S.y+s*(S.Q-65),-1,-s);yield;
  const E=yield*bord(g,S,BX,[bS(4,TO),{w:20,f:V,r:16,n:4,u,fn:(b,i)=>wst(b,0,0,6.6,PI/2,[['#B0302E',OR,B,'#5E8A5A'][i],'#5E8A5A',V],k)},oBord(66,'#1E1A22',['#B0302E',LI],V,'#7A4A35',V,k,u),bZig(10,V,B,u,9),bZig(10,TO,V,u,9),bS(24,N)],k);twin(g,S,E)},
];
designs['tuyserkan']={fa:'تویسرکان',en:'Tuyserkan',from:'Tuyserkan, Hamadan',type:'tuyserkan',like:[KH,KH,KH,KH],tone:['black','ivory','black','red'],
 dyes:[{k:'#0E0B0E',f:'#1E1A1E',g:'#1C181B',t:'#322C30',u:'#121012',d:'#121012',a:'#EADFC4',b:'#A8202C',c:'#2A3A6A',s:'#4E7A4E',t2:'#D9B04A',i:'#F0E8D4'},
  {k:'#1E1410',f:'#5E2E22',g:'#EDE6C6',t:'#E0D6B0',u:'#F4EED8',d:'#2B1D18',a:'#B5604A',b:'#B5604A',c:'#5B7FA0',s:'#8A7B45',t2:'#CC7E3C',i:'#F2ECD2'},
  {k:'#0B0A0E',f:'#1C1A22',g:'#17151B',t:'#2C2934',u:'#0F0E12',d:'#0F0E12',a:'#EADFC4',b:'#B3202B',c:'#4A69A6',s:'#6E7E5A',t2:'#D2A44A',i:'#EFE6CE'},
  {k:'#120E16',f:'#6A2A26',g:'#B1504A',t:'#C0645C',u:'#98403A',d:'#221E27',a:'#EADFC8',b:'#B1504A',c:'#4A69A6',s:'#5E8A5A',t2:'#A8783A',i:'#F0E8D6'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,o,S=>tuy[o.v](g,S,p))}};
/* ================================================================ Enjelas */
/* one unit of the herati: a rosette in a lozenge, four bent leaves (the fish) outside it, small flowers on its points.
   c=[rosette, its heart, lozenge line, leaf, second leaf, small flower, corner flower] */
const herati=(a,b,u,c,k,o={})=>kc(a,b,u,g=>{const A=a*.31,B=b*.31,z=min(a,b);for(const X of[0])four4(g,g=>{ln(g,[[A,0],[0,B]],c[2],o.lw||1.5,k,o.lk??1);ln(g,[[A,0],[a/2,0]],c[2],o.lw||1.4,k,o.lk??1);ln(g,[[0,B],[0,b/2]],c[2],o.lw||1.4,k,o.lk??1);
   sick(g,a*.44,b*.1,z*.42,2.0,1.1,z*.062,c[3],k,{v:o.v,lw:.8});sick(g,a*.1,b*.44,z*.34,-.32,-.9,z*.05,c[4],k,{v:o.v,lw:.8});
   A8(g,a/2,b/2,z*.135,c[6],c[1],c[2],k);da(g,a*.2,b*.2,z*.05,4,c[5],k,0)});
   for(const s of[-1,1]){da(g,s*A,0,z*.075,5,c[5],c[1],k);da(g,0,s*B,z*.075,5,c[5],c[1],k)}A8(g,0,0,z*.18,c[0],c[1],c[2],k)});
const layAll=(g,S,c,a,b)=>{for(const[,,x,y]of grid(S.x,S.y,S.W,S.H,a,b))c.lay(g,x,y)};
/* slanting bars with small flowers between them */
const slant=(w,f,bar,flw,V,k,u,o={})=>({w,f,r:o.r||w*1.02,n:o.n||4,u,un:.5,fn:(b,i)=>{const r=o.r||w*1.02,s=i%2?1:-1,h=r*(o.join?.5:.36),T1=o.join?[[w*.36,s*(r+h)],[-w*.36,s*h],[w*.36,-s*h],[-w*.36,-s*(r+h)]]:[[-w*.36,s*h],[w*.36,-s*h]],c=bar[(i>>1)%bar.length];ln(b,T1,c,w*.13,k,1.8);ln(b,T1,T(c,.1),w*.035);
   for(let t=-3;t<=3;t++){const x=t*w*.1,y=-s*h*x/(w*.36);for(const e of[-1,1])pg(b,[[x-w*.03,y+e*w*.06],[x,y+e*w*.12],[x+w*.03,y+e*w*.06]],c,k,.6)}
   if(o.hook)for(const e of[-1,1])ln(b,[[e*w*.36,-e*s*h],[e*w*.36,-e*s*h+e*s*w*.2],[e*w*.2,-e*s*h+e*s*w*.24]],c,w*.07,k,1.5);
   for(const e of[-1,1])for(const[x,y]of[[.27,.27],[.1,.38],[.36,.1]].slice(0,o.m||3))da(b,e*x*w,e*s*y*r*1.02,w*.062,4,flw[(i+(x*10|0))%flw.length],V,k)}});
const roseF=(g,x,y,r,rot,c,k)=>at(g,x,y,rot,1,1,g=>{ // a rose seen from above, in four tones
  const z=r/10;for(const[pass,e]of[[0,k],[1,0]])for(let i=0;i<6;i++){const a=i*TAU/6;dot(g,cos(a)*5.6*z,sin(a)*5.6*z,(pass?4.5:4.5+.9/z)*z,pass?(i&1?c[0]:T(c[0],-.045)):k)}
  for(let i=0;i<6;i++){const a=i*TAU/6;g.beginPath();g.arc(cos(a)*5.6*z,sin(a)*5.6*z,3.3*z,a-1.2,a+1.2);g.strokeStyle=c[2];g.lineWidth=1.1*z;g.stroke()}
  for(let i=0;i<5;i++){const a=(i+.5)*TAU/5;dot(g,cos(a)*2.9*z,sin(a)*2.9*z,3.4*z,T(c[1],-.1));dot(g,cos(a)*3.1*z,sin(a)*3.1*z,2.8*z,c[1])}dot(g,0,0,3.3*z,T(c[0],-.12));dot(g,.3*z,.2*z,2.5*z,c[2]);if(r*K>20){g.beginPath();g.arc(0,0,1.6*z,0,4.4);g.strokeStyle=T(c[0],-.12);g.lineWidth=.9*z;g.stroke();dot(g,.2*z,.1*z,.7*z,c[3]||T(c[0],-.12))}});
/* a bunch: roses, buds, leaves with a pale vein */
const bunch=(g,x,y,s,rot,c,k,o={})=>at(g,x,y,rot,s,s,g=>{const L=o.leaf||['#4E7A4E','#2C4A50'];cv(g,'M0 22C-2 12 1 6 0 0M0 12C8 6 14 2 18-6M0 12C-8 6-14 4-19-2',L[0],1.7,k,1);
  for(const[a,b,l,r,i]of[[4,10,19,.5,0],[-4,10,19,PI-.5,1],[12,0,16,-.15,1],[-12,0,17,PI+.1,0],[4,-10,17,-1.05,0],[-4,-10,17,-2.1,1],[1,16,13,1.0,1],[-1,16,13,2.2,0]]){sick(g,a,b,l,r,(i?-.8:.8),3.8,L[i],k,{v:T(L[i],.2),vw:.7})}
  for(const[a,b,r]of o.buds||[[21,-10,.9],[-22,-6,-.9]])at(g,a,b,r,1,1,g=>{pe(g,0,0,0,L[0],0);sh(g,'M0 5C-5 3-5-3 0-8C5-3 5 3 0 5Z',c[0],k,.9);sh(g,'M0 4C-2 1-2-2 0-6C1-2 1 1 0 4Z',c[2]);sh(g,'M-4 5C-2 2 2 2 4 5L0 7Z',L[0],k,.5)});
  for(const[a,b,r,t]of o.roses||[[-8,-1,8,0],[8,-3,8.6,1],[0,-11,7.4,2]])roseF(g,a,b,r,t,c,k)});
const NT='https://en.naintrading.com/oriental-carpets/hamadan-rugs-c-31';
const enj=[
 /* dark blue herati, acanthus corners in coral */
 function*(g,S,p,leafy){const k=p.k,V=p.i,CO='#DD8268',IY='#EFE2B4',u=1.1,BX=S.x+330;ground(g,S,[p.g],p,{un:.6,ab:.1});
  const a=42,b=42;layAll(g,S,herati(a,b,u,['#C9857A','#D9C08E','#8E9A7A','#9AA684','#B98A6A','#D9C08E','#C9857A'],k,{lk:.6}),a,b);yield;
  // the corner: great leaves that curl inwards from the angle
  const co=cell(236,176,g=>{g.translate(-116,-86);const O=contour(178,122,5,.42,1.45);g.save();g.beginPath();g.rect(0,0,240,180);g.clip();
     if(leafy){// great leaves that curl inwards from the angle
      const lf=(x,y,l,r,bd,w)=>{sick(g,x,y,l,r,bd,w+3.4,k,0,{tooth:.3});sick(g,x,y,l-1,r,bd,w+2.4,IY,0,{tooth:.3});sick(g,x+1,y+1,l-7,r,bd,w-1,CO,0,{tooth:.34,v:'#8E3A34',vw:1.5})};
      sh(g,'M0 0L128 0C120 22 100 30 88 44C70 58 60 66 46 84C34 100 20 108 0 116Z',IY,k,1.4);sh(g,'M0 0L118 0C110 18 92 26 80 38C64 52 54 60 40 78C28 92 16 100 0 106Z',CO);
      lf(70,-6,132,.42,-.95,17);lf(-4,62,104,1.0,.95,15);lf(48,22,84,.95,-.95,13);lf(20,44,86,.52,1.05,13);
      for(let i=0;i<6;i++)at(g,10,10,.12+i*.27,1,1,g=>{pe(g,72-(i%2)*14,6.5,12,i&1?'#B9584A':'#EBA48C','#8E3A34',.8)});ci(g,0,0,20,IY,k,1.3);sun(g,2,2,16,[[1,8,'#5B7693'],[.62,8,IY,.5]],CO,k,k);for(const[x,y]of[[104,7],[7,92],[62,46]])da(g,x,y,4.4,6,IY,'#8E3A34','#8E3A34');g.restore();return}
     // a quarter of the medallion, with the acanthus fan in its angle
     pg(g,O,k,k,1.6);pg(g,O,IY);for(const[z,c]of[[.89,'#C9574A'],[.84,'#D9B04A'],[.78,CO],[.46,IY],[.41,'#5E8A8C']])pg(g,O.map(([x,y])=>[x*z,y*z]),c,k,.7);
     for(let i=0;i<7;i++){const t=.07+i*.238,x=cos(t),y=sin(t);rosette(g,x*108,y*74,i%2?5:7,8,{...p,a:V,b:'#C9574A'},0,0);if(i%2)continue;const a=atan2(y*74,x*108);for(const s of[-1,1])leaf(g,x*108-s*sin(a)*7,y*74+s*cos(a)*7,16,a+s*1.25,s*.5,p,'#8E3A34')}
     for(let i=0;i<6;i++)at(g,8,6,.1+i*.275,1,1,g=>{pe(g,(i%2?58:66)-i*3,6.5,12,i&1?'#B9584A':'#EBA48C','#8E3A34',.8)});ci(g,0,0,20,IY,k,1.3);sun(g,2,2,16,[[1,8,'#5B7693'],[.62,8,IY,.5]],CO,k,k);g.restore()});
  for(const s of[-1,1])co.lay(g,BX-116,S.y+s*(S.Q-86),-1,-s);yield;
  // the small medallion
  const m=cell(300,170,g=>{const O=contour(134,74,4,.42,1.45);pg(g,O,k,k,1.6);pg(g,O,IY);for(const[z,c]of[[.86,'#C9574A'],[.8,'#D9B04A'],[.72,CO],[.5,IY],[.44,'#5E8A8C']]){pg(g,O.map(([x,y])=>[x*z,y*z]),c,k,.7)}for(let i=0;i<14;i++){const t=(i+.5)*TAU/14;rosette(g,cos(t)*82,sin(t)*44,4.6,8,{...p,a:V,b:'#C9574A'},0,0)}sun(g,0,0,28,[[1,8,V],[.66,8,CO,.5]],'#D9B04A',k,k);for(const s of[-1,1])palmette(g,s*108,0,9,s>0?0:PI,p,0)});m.lay(g,S.x,S.y);yield;
  const bg=bDot(13,'#5E3A2E',['#D9B08A','#C9857A'],IY,k,u,11),E=yield*bord(g,S,BX,[bS(4,'#D9CBA0'),bg,slant(66,'#5B7693',['#7E2430'],['#B9473C','#D9C08E'],V,k,u,{r:44,join:1}),bg,bS(4,'#D9CBA0'),bS(26,'#1A1C30')],k);twin(g,S,E)},
 /* red, dark blue corners with roses, cream border */
 function*(g,S,p){const k=p.k,V=p.i,N='#23233F',LB='#8FB0C4',PK='#E8B8A8',u=1.15,BX=S.x+318,a=38,b=38;ground(g,S,[p.g],p,{un:.5,ab:.1});
  layAll(g,S,herati(a,b,u,[PK,N,'#5E2030',LB,N,PK,'#5E86A8'],k,{lk:0,lw:1.3}),a,b);yield;
  const st=(A,B,n)=>stairs(A,B,n),co=kc(196,166,u,g=>{g.translate(-96,-81);const Q=st(176,146,14);pg(g,[[0,0],...Q],V,k,1.6);pg(g,[[0,0],...Q.map(([x,y])=>[max(0,x-5),max(0,y-5)])],'#B5404A',k,.8);pg(g,[[0,0],...Q.map(([x,y])=>[max(0,x-10),max(0,y-10)])],N,k,.8)});
  const ro=cell(196,166,g=>{g.translate(-96,-81);const c1=['#D0707A','#E8A0A0','#F6DCCB'],c2=['#D8BE98','#EBD9B4','#FBF3DC'];cv(g,'M6 8C30 26 44 24 62 18S96 12 116 12M16 14C24 34 22 48 18 64S14 88 12 102','#6E8A5E',1.9,k,1);for(const[x,y,l,r]of[[62,16,19,.6],[84,14,18,-.5],[98,11,17,.7],[20,60,19,.9],[18,82,17,2.2],[52,40,19,.7],[40,52,18,1.4],[104,12,16,-.2],[14,96,15,1.7]])sick(g,x,y,l,r,.7,3.8,x%3?'#5E8A62':'#7E9A86',k,{v:'#B9CC9E',vw:.7});roseF(g,40,34,14,0,c1,k);roseF(g,66,23,10,1,c2,k);roseF(g,26,58,10,2,c2,k);roseF(g,90,20,7.4,0,c1,k);roseF(g,18,82,7.4,1,c1,k);roseF(g,18,20,9,1,c2,k);for(const[x,y]of[[118,14],[14,110],[56,52],[76,40]])roseF(g,x,y,4.4,x,x%4?c1:c2,k)});
  for(const s of[-1,1]){co.lay(g,BX-96,S.y+s*(S.Q-81),-1,-s);ro.lay(g,BX-96,S.y+s*(S.Q-81),-1,-s)}yield;
  const m=kc(430,240,u,g=>{const z=quad(stairs(206,108,13));pg(g,z,V,k,1.5);pg(g,grow(z,-5),'#B5404A',k,.8);pg(g,grow(z,-10),N,k,.8)}),mr=cell(420,230,g=>{const c1=['#D0707A','#E8A0A0','#F6DCCB'],c2=['#D8BE98','#EBD9B4','#FBF3DC'];four4(g,g=>{cv(g,'M0 0C40 30 70 34 96 22S150 6 176 0','#6E8A5E',1.8,k,1);for(const[x,y,l,r]of[[60,30,20,.4],[96,22,19,.5],[124,12,18,.6],[150,6,16,.4],[30,50,18,1.0],[104,18,16,-.6]])sick(g,x,y,l,r,.7,3.8,'#5E8A62',k,{v:'#B9CC9E',vw:.7});roseF(g,80,30,9,0,c1,k);roseF(g,118,20,7,1,c2,k);roseF(g,36,46,10,1,c2,k);roseF(g,150,9,5,1,c1,k)});for(const s of[-1,1])roseF(g,s*172,0,6.4,0,c2,k);roseF(g,0,0,26,0,c1,k);for(const s of[-1,1]){roseF(g,s*42,0,13,0,c2,k);roseF(g,0,s*72,9,0,c1,k)}});m.lay(g,S.x,S.y);mr.lay(g,S.x,S.y);yield;
  const th=[bS(4,N),bDot(10,'#A93A40',['#E2C79A','#8FB0C4'],N,k,u,9),bS(3,'#D9C39A'),bS(4,N)],E=yield*bord(g,S,BX,[...th,slant(62,'#DCD0BA',['#A93A40','#7A6A64'],['#A93A40','#23233F','#8E7A5E'],'#E8B8A8',k,u,{r:46,hook:1,m:2}),...th,bS(24,'#7E2430')],k);twin(g,S,E)},
 /* rows of botehs packed with flowers, on glowing red */
 function*(g,S,p){const k=p.k,V=p.i,N=p.d,u=.95,a=50,b=54,BX=S.x+310;ground(g,S,['#A22A24','#B8322C','#C23A32','#B8322C','#A82C27'],p,{un:.6,ab:.16});
  const C=[['#8C9A5A','#E8DCBC'],['#E3D3A8','#8E3A2A'],['#6E4A34','#E3D3A8'],[N,'#D9B04A']],B=C.map(([f,m],i)=>kc(50,58,u,g=>{bot(g,-1,0,45,0,1.12,[f,V,0],k,{bead:1,e:3.6});const P=BOP.a||(BOP.a=new Path2D(BOT));g.save();g.translate(-1,0);g.scale(45/108*1.12,45/108);g.clip(P);const z=108/45;[[0,30],[-15,16],[14,16],[-1,4],[-17,-3],[15,0],[0,-16],[-10,34],[12,34],[8,-28],[-10,-18],[22,-42],[30,-34],[4,-40]].forEach(([x,y],j)=>{da(g,x,y,3.5*z,5,[m,'#C9473A',i==0?'#E3D3A8':'#8C9A5A',i==3?'#8FB0C4':N][j%4],j%4==1?V:f,0)});for(const[x,y]of[[-8,24],[8,24],[-8,10],[7,8],[-8,-8],[8,-10],[-20,8],[22,10]])dot(g,x,y,1.0*z,i==1?'#6E7E44':V);g.restore();ln(g,[[-1,23],[-1,27]],p.s,1.8)}));
  const sp=kc(20,26,u,g=>{ln(g,[[0,10],[0,-3]],p.s,1.5);for(const s of[-1,1])ln(g,[[0,5],[s*5,0]],p.s,1.4);da(g,0,-5,3.6,5,V,'#D9A04A',k);dot(g,-6,-2,1.3,'#D9A04A');dot(g,6,-2,1.3,'#D9A04A')});yield;
  rows(g,S,S.x+226,S.y,a,b,(x,y,r,c,q)=>{layR(g,B[(abs(r)*3+abs(c)*(r&1?1:3)+(c<0?2:0))%4],x,y,q,r&1?-1:1);layR(g,sp,S.tall?x+b/2-2:x+a/2,S.tall?y+a/2:y+b/2-2,q)},BX);yield;
  const co=kc(80,80,u,g=>{g.translate(-38,-38);const Q=stairs(70,70,8);pg(g,[[0,0],...Q],V,k,1.4);pg(g,[[0,0],...Q.map(([x,y])=>[max(0,x-4),max(0,y-4)])],N,k,.8);for(const[x,y,c]of[[14,14,'#C9473A'],[36,10,V],[10,36,V],[30,28,'#D9A04A'],[52,7,'#C9473A'],[7,52,'#C9473A']]){leaf(g,x,y,9,x,.4,p,p.s);da(g,x,y,4.8,6,c,V==c?'#C9473A':V,k)}});for(const s of[-1,1])co.lay(g,BX-38,S.y+s*(S.Q-38),-1,-s);yield;
  const iv=bDot(8,'#E6D8B4',['#B8322C',N],V,0,u,7),bg=bVine(17,'#5E1E1C','#B99A5A',['#D9A04A',V],'#B8322C',k,u),E=yield*bord(g,S,BX,[iv,bg,{w:62,f:'#8C8A5A',r:32,n:2,m:1,u,un:.5,fn:(b,i)=>{cv(b,'M0-16C20-9 20 9 0 16',N,1.8);sun(b,i?-9:9,0,12.5,[[1,8,'#B8322C'],[.64,8,V,.5]],N,'#D9A04A',k);for(const s of[-1,1]){leaf(b,i?12:-12,s*3,15,s*1.1+(i?0:PI),.6,p,N);leaf(b,s*25,s*9,12,s*1.4,.5,p,N);da(b,-s*24,s*9,4,5,'#D9A04A','#B8322C',k)}}},bg,iv,bS(26,'#A82C27')],k);twin(g,S,E)},
 /* bright red, the field an octagon cut by bundles of bands */
 function*(g,S,p){const k=p.k,V=p.i,N='#25305A',OR='#E09A3E',OL='#7D7A4A',BR='#4A2A20',DR='#8E1E1E',u=1.35,BX=S.x+338,a=70,b=66;ground(g,S,[p.g],p,{un:.5,ab:.13});
  layAll(g,S,herati(a,b,u,['#E8A49A',N,OL,N,'#3E4E84',V,V],k,{lk:0,lw:1.7,v:'#8FB0C4'}),a,b);yield;
  // the corners: a brown triangle, a cream quarter, seven bands across
  for(const s of[-1,1])at(g,BX,S.y+s*S.Q,0,-1,-s,g=>{const A=178,B=150,tri=(z,c)=>{const n=26,q=[[0,0]];for(let i=0;i<n;i++){q.push([(A+z*1.24)*(1-i/n),(B+z)*i/n],[(A+z*1.24)*(1-i/n),(B+z)*(i+1)/n])}q.push([0,B+z]);pg(g,q,c)};for(const[z,c]of[[2,k],[0,V],[-5,k],[-6.4,OR],[-13,k],[-14.4,OL],[-21,k],[-22.4,DR],[-29,k],[-30.4,OR],[-37,k],[-38.4,V],[-43,k],[-44.4,BR]])tri(z,c)});yield;
  const co=kc(110,96,u,g=>{g.translate(-54,-47);const q=[[84,0],[84,10],[72,10],[72,22],[60,22],[60,34],[48,34],[48,46],[34,46],[34,58],[20,58],[20,70],[0,70]];pg(g,[[0,0],...q],V,k,1.5);ln(g,[[6,6],[24,18],[40,18],[52,10]],N,2.4);ln(g,[[24,18],[24,38],[12,48]],N,2.4);ln(g,[[40,18],[40,28]],N,2);ln(g,[[24,30],[34,36]],N,2);for(const[x,y,c]of[[56,9,p.g],[12,52,p.g],[40,32,OR],[36,38,p.g],[14,24,OL],[28,8,OR],[72,5,OL]])A8(g,x,y,5.6,c,V,N,k)});for(const s of[-1,1])co.lay(g,BX-54,S.y+s*(S.Q-47),-1,-s);yield;
  const m=kc(404,300,u,g=>{const z=(A,B)=>quad(stairs(A,B,14));for(const[A,c]of[[194,k],[191,V],[180,k],[177,BR],[166,k],[163,p.g],[152,k],[149,V],[140,k],[137,N]])pg(g,z(A,A*.7),c);along(quad([[118,0],[0,82]]),19,(x,y,a,i)=>A8(g,x,y,6.6,i%2?OR:'#E8A49A',V,N,k));pg(g,z(92,64),V,k,1.3);for(let i=0;i<8;i++)at(g,0,0,i*TAU/8,1,1,g=>pg(g,[[8,0],[24,-6],[46,0],[24,6]],i&1?p.g:N,k,1.1));A8(g,0,0,12,OR,V,k,k);for(const s of[-1,1])A8(g,s*170,0,6,OR,V,k,k)});m.lay(g,S.x,S.y);yield;
  const ig=bDot(15,'#B5352B',['#E3C79A','#8FB0C4'],N,k,u,13),og=bVine(14,'#7E2A20','#E3D3A8',[V],'#D07A5A',k,u),E=yield*bord(g,S,BX,[ig,{w:62,f:N,r:32,n:4,u,un:.6,fn:(b,i)=>{const s=i%2?1:-1,c=[V,OR,p.g,'#8FB0C4'][i];ln(b,[[-24,s*12],[-4,s*12],[14,-s*10],[24,-s*10]],c,4.6,k,1.8);ln(b,[[-24,s*12],[-24,s*2],[-16,s*2]],c,3,k,1.6);ln(b,[[24,-s*10],[24,-s*0],[16,0]],c,3,k,1.6);for(const e of[-1,1])pg(b,[[e*4,-e*s*2],[e*16,e*s*6],[e*10,e*s*12]],[OR,V,V,OR][i],k,.9);da(b,-14,-s*8,4,4,[p.g,'#8FB0C4',OR,V][i],k,0);da(b,14,s*10,0.01,4,V,k,0)}},og,bS(26,DR)],k);twin(g,S,E)},
];
const LG='https://www.christopherleggeorientalcarpets.com/products/view/antique-injelas/';
designs['enjelas']={fa:'انجلاس',en:'Enjelas',from:'Enjelas, Hamadan',type:'enjelas',like:[J+'angelas-rugs/',NT,LG,J+'angelas-rugs/'],tone:['navy','red','red','red'],
 dyes:[{k:'#12121F',f:'#23243F',g:'#262848',t:'#3A3D62',u:'#1A1C34',d:'#1A1C30',a:'#DD8268',b:'#C9574A',c:'#5B7693',s:'#8E9A7A',t2:'#D9B04A',i:'#EFE4C4'},
  {k:'#1C1018',f:'#6E2028',g:'#A93A40',t:'#BC5054',u:'#8C2C32',d:'#23233F',a:'#E8B8A8',b:'#23233F',c:'#8FB0C4',s:'#6E8A5E',t2:'#C9A878',i:'#EFE4CC'},
  {k:'#1A0E10',f:'#7A1C18',g:'#B8322C',t:'#CB4A40',u:'#982622',d:'#232B4C',a:'#E3D7BC',b:'#232B4C',c:'#5E7C99',s:'#5E6E3E',t2:'#D9A04A',i:'#EEE2C4'},
  {k:'#160E12',f:'#80251A',g:'#C8402F',t:'#D85A46',u:'#A83224',d:'#25305A',a:'#E3D7BC',b:'#25305A',c:'#8FB0C4',s:'#7D7A4A',t2:'#E09A3E',i:'#F0E4C8'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,o,S=>enj[o.v%4](g,S,p,o.v==4))}};
{const d=designs['enjelas'];for(const[i,c]of[[0,'deep blue']]){d.tone.push(c);d.dyes.push(d.dyes[i]);d.like.push(d.like[i])}}
/* ================================================================ Mehraban */
const JD='https://jdt.ut.ac.ir/article_105505_99db65edcbb289a31186f26b8cc55b51.pdf';
/* a garland of leaves and flowers along a line; F draws the flowers in turn */
const garland=(g,q,st,L,k,F,o={})=>{pl(g,q);for(const[c,w]of[[k,3],[L[0],1.7]]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.stroke()}let d=0,i=0;const P=[];for(let j=1;j<q.length;j++){const[a,b]=q[j-1],[x,y]=q[j],l=hypot(x-a,y-b);d+=l;if(d>=st){d=0;P.push([x,y,atan2(y-b,x-a),i++])}}
  for(const[x,y,a,i]of P)for(const s of[-1,1]){sick(g,x,y,(o.l||17)*(1+.2*((i*3+s)%2)),a+s*(1.0+.25*(i%3)),s*-.8,(o.w||3.8),L[(i+(s>0?1:0))%L.length],k,{v:T(L[(i+(s>0?1:0))%L.length],.17),vw:.7})}
  for(const[x,y,a,i]of P)F(g,x-sin(a)*(i%2?4:-4),y+cos(a)*(i%2?4:-4),i,a)};
const RD=['#A81E30','#CF4652','#EFA0A0','#6E1020'],PKR=['#D0707A','#E59A9C','#F8DCD2','#A03A4A'],CRR=['#D9BC90','#EAD6AE','#FBF2DA','#A07A4A'],BLR=['#4A6A94','#7E9CC0','#D0DEE8','#2A3E64'],ORR=['#CC6E3A','#E0945A','#F6D6AC','#8E3E1E'];
const roseB=(w,f,sets,L,V,k,o={})=>({w,f,r:o.r||w*.86,n:sets.length,m:1,un:.6,fn:(b,i)=>{const r=o.r||w*.86;cv(b,`M0 ${-r/2}C${w*.44} ${-r*.3} ${w*.44} ${r*.3} 0 ${r/2}`,L[0],2.1,k,1.2);for(const[x,y,l,a,j]of[[w*.2,-r*.34,w*.25,2.8,0],[w*.32,-r*.05,w*.24,-1.2,1],[w*.32,r*.08,w*.24,1.3,0],[w*.18,r*.36,w*.25,-2.6,1],[-w*.08,-r*.18,w*.27,-2.5,1],[-w*.08,r*.18,w*.27,2.5,0],[-w*.12,0,w*.3,PI,0]])sick(b,x,y,l,a,.7,w*.055,L[j],k,{v:T(L[j],.17),vw:.7});roseF(b,-w*.02,0,w*.2,i,sets[i],k);const n=sets[(i+1)%sets.length];roseF(b,-w*.29,-r*.3,w*.085,1,n,k);roseF(b,-w*.29,r*.3,w*.085,2,n,k);roseF(b,w*.35,0,w*.07,0,n,k);dot(b,-w*.4,0,w*.022,V)}});
const mehr=[
 /* red clearings between garlands */
 function*(g,S,p){const k=p.k,V=p.i,L=['#6E7E5A','#5E7890','#8A8A62'],BX=S.x+356;ground(g,S,[p.g],p,{un:.3,ab:.13});
  const fl=(g,x,y,i)=>[()=>roseF(g,x,y,8.6,i,CRR,k),()=>roseF(g,x,y,7.4,i,ORR,k),()=>roseF(g,x,y,6.4,i,BLR,k)][i%3]();
  const M=contour(196,92,6,.36,1.35);
  const arc=[[0,0],[20,-8],[22,-40],[38,-58],[54,-74],[92,-74],[108,-56],[124,-38],[122,-8],[142,0]],qa=walk(arc,40);
  const ga=cell(230,150,g=>{g.translate(-95,55);garland(g,qa,15,L,k,fl)});yield;
  const spr=cell(140,84,g=>{for(const s of[-1,1])garland(g,walk([[-46,0],[-20,s*4],[0,s*20],[34,s*14]],20),14,L,k,fl,{l:14});roseF(g,-6,0,9.6,0,PKR,k);roseF(g,14,0,6.4,1,CRR,k);for(const s of[-1,1])sick(g,20,s*2,20,s*.4,s*.6,4,L[0],k,{v:V})});
  for(let i=0;i<(S.whole?1:4);i++)for(const s of[-1,1])for(const e of[-1,1]){const x=S.x+e*(214+i*142+95);if(x>-120&&x<S.W+120)ga.lay(g,S.x+e*(214+(i*142+95)*.84),S.y-s*55*.84,e*.84,s*.84)}
  // small sprigs keep the clearings from being empty
  const sm=cell(46,40,g=>{for(const s of[-1,1]){sick(g,0,4,15,s>0?-.5:PI+.5,-s*.7,3.4,L[1],k,{v:V,vw:.6});sick(g,0,4,12,s>0?.4:PI-.4,s*.7,3,L[0],k,{v:V,vw:.6})}roseF(g,0,0,6,0,CRR,k)});sm.lay(g,S.x+275,S.y+24);sm.lay(g,S.x+275,S.y-24,1,-1);yield;
  const co=cell(230,150,g=>{g.translate(-112,-72);sh(g,'M0 0L206 0C200 16 184 12 176 24C166 36 150 26 142 40C134 56 116 46 108 62C100 78 84 70 76 86C66 100 48 96 42 112C34 128 14 126 0 138Z',V,k,1.4);sh(g,'M0 0L200 0C194 11 182 8 173 19C163 31 148 21 139 35C130 51 113 42 104 58C96 73 81 66 72 81C62 95 45 91 38 107C30 122 13 121 0 132Z',p.d);g.save();g.clip(new Path2D('M0 0L200 0C194 11 182 8 173 19C163 31 148 21 139 35C130 51 113 42 104 58C96 73 81 66 72 81C62 95 45 91 38 107C30 122 13 121 0 132Z'));under(g,0,0,230,150,{t:T(p.d,.07),u:T(p.d,-.05)},3,.8);
     garland(g,walk([[0,100],[30,92],[44,70],[70,56],[96,42],[130,32],[176,12]],24),17,L,k,fl);bunch(g,44,34,1.25,-.8,ORR,k,{leaf:['#6E8A6A','#4E7E86']});roseF(g,96,18,10,0,CRR,k);roseF(g,20,74,9,0,PKR,k);roseF(g,128,12,7,1,BLR,k);g.restore()});for(const s of[-1,1])co.lay(g,BX-90,S.y+s*(S.Q-58),-.8,-s*.8);yield;
  g.save();g.translate(S.x,S.y);for(const s of[-1,1])spr.lay(g,s*236,0,s,1);bands(g,M,[[15,k],[13,'#8C8A66'],[6,k],[4.4,V]]);flat(g,M,'#7E7E62',.8);const M2=M.map(([x,y])=>[x*.84,y*.8]);bands(g,M2,[[5,k],[3.4,V]]);flat(g,M2,'#E3D5B0',.5);for(const s of[-1,1]){garland(g,walk([[0,-50],[s*50,-56],[s*96,-36],[s*146,0]],22),16,L,k,fl,{l:14});garland(g,walk([[0,50],[s*50,56],[s*96,36],[s*146,0]],22),16,L,k,fl,{l:14})}for(let i=0;i<4;i++)four4(g,g=>{const t=[.25,.55,.85,1.2][i],c=cos(t)*178,s=sin(t)*80;roseF(g,c*.99,s,5,i,i&1?CRR:ORR,k)});for(const s of[-1,1])roseF(g,s*178,0,7,0,PKR,k);roseF(g,0,0,24,0,PKR,k);for(const s of[-1,1])bunch(g,s*46,0,1,s*PI/2,ORR,k);g.restore();yield;
  const dk=bS(5,'#3A2424'),gg=bVine(13,'#4A2A24','#B99A6A',['#E0945A',V],'#8E1E20',k,0),E=yield*bord(g,S,BX,[dk,gg,roseB(68,'#E3BC8C',[RD,BLR,['#8E5A3A','#B98A5A','#EBD0A0','#5E3420']],['#4E7A5E','#5E7E8A'],V,k),gg,dk,bS(26,'#2E1C1E')],k);twin(g,S,E)},
 /* the runner of large herati, rose-brown */
 function*(g,S,p){const k=p.k,V=p.i,u=.85,a=62,b=2*min(S.H/2-26,134)/max(1,round(2*min(S.H/2-26,134)/58)),YG='#C9C486',PK='#E0A49A',BU='#D9BE94',NB='#28304A',C=S.H/2,F=min(C-26,134);ground(g,S,['#7E4038','#8C4A40','#96544A','#8C4A40'],p,{un:.6,ab:.14});
  const un=kc(a*1.02,b*1.02,u,g=>{const a=92,b=88;g.scale(62/92,62/92);four4(g,g=>{ln(g,[[29,0],[14,14],[0,28]],'#5E6A4A',2,k,1);ln(g,[[29,0],[a/2,0]],'#5E6A4A',1.7,k,1);ln(g,[[0,28],[0,b/2]],'#5E6A4A',1.7,k,1);da(g,15,14,3.6,4,V,'#A03A34',k)});
     // the fish on both diagonals, each bent round a small palmette
     four4(g,g=>{sick(g,41,9,47,2.2,1.25,4.8,NB,k,{v:PK,vw:1.4,tooth:.3,e:1});});
     for(const s of[-1,1]){da(g,s*29,0,6,6,BU,'#A03A34',k);da(g,0,s*28,6,6,BU,'#A03A34',k);da(g,s*a/2,0,5,5,PK,NB,k);da(g,0,s*b/2,5,5,PK,NB,k)}
     oc(g,0,0,14.4,k);oc(g,0,0,13,YG);sun(g,0,0,12.6,[[1,8,T(YG,.06)],[.68,8,PK,.5]],NB,V,k)});yield;
  const n=round(2*F/b),bb=2*F/n;for(let i=-10;S.x+232+i*a<S.W+a;i++)for(let j=-3;j<=3;j++)un.lay(g,S.x+232+i*a,C+j*bb+(n%2?0:bb/2),1,1);
  // one whole blossom between four sickle leaves, laid over the seams of the repeat
  const bl=kc(24,24,u,g=>sun(g,0,0,8.6,[[1,8,PK],[.62,8,V,.5]],'#A03A34',k,k));for(let i=-10;S.x+232+i*a<S.W+a;i++)for(let j=-3;j<=2;j++){const y=C+(j+.5)*bb+(n%2?0:bb/2);if(abs(y-C)<F-14)bl.lay(g,S.x+232+(i+.5)*a,y)}yield;
  // two long sides, cut exactly at the repeat
  g.save();g.transform(0,1,1,0,0,0);g.translate(C,0);const S2={W:S.H,H:S.W,x:C,y:S.x+232};for(const s of[1,-1]){g.save();g.scale(s,1);yield*bord(g,S2,F-9,[bBar(4,[V,'#A04A40',k],k),bDot(9,'#9A4E46',[V,PK],NB,k,u,9),{w:30,f:NB,r:23,n:2,m:1,u,un:.5,fn:(b,i)=>{cv(b,'M0-11.5C10-6 10 6 0 11.5','#7E8A5E',1.6,k,.9);A8(b,-1,0,7.6,i?PK:YG,V,'#A03A34',k);leaf(b,9,-3,10,-1.0,.5,p,'#7E8A5E');leaf(b,-9,4,9,2.2,.5,p,BU)}},bDot(9,'#9A4E46',[V,PK],NB,k,u,9),bS(60,NB)],k);g.restore()}g.restore();yield},
 /* the sun of roses on cream */
 function*(g,S,p){const k=p.k,V=p.i,L=['#4E7A4E','#2F5A5E'],BX=S.x+342,DK='#26223A',N=14,Rm=176;ground(g,S,[p.g],p,{un:.35,ab:.05});
  // loose garlands on dark ground leave an oval clearing
  const X=BX-S.x,Y=S.Q,edge=t=>{const e=1+.035*sin(t*22)+.02*cos(t*37);return[X*.965*cos(t)**.8*e,(Y+34)*sin(t)**.8*e]},E1=Array.from({length:61},(_,i)=>edge(i/60*PI/2));
  const co=cell(X+4,Y+4,g=>{g.translate(-X/2,-Y/2);const P=()=>{g.beginPath();g.moveTo(X+9,-9);E1.forEach(([x,y])=>g.lineTo(x,y));g.lineTo(-9,Y+60);g.lineTo(X+9,Y+60);g.closePath()};g.save();P();g.fillStyle=DK;g.strokeStyle=k;g.lineWidth=2;g.stroke();g.fill();g.clip();under(g,0,0,X+9,Y+9,{t:'#3E3A58',u:'#181526'},3,.9);g.restore();
     const q=E1.filter(([x,y])=>x>20).reverse();garland(g,q.map(([x,y])=>[x+5,y+4]),17,L,k,(g,x,y,i)=>roseF(g,x,y,[9.5,7,8][i%3],i,[RD,BLR,PKR][i%3],k),{l:19,w:4.4});
     const Rn=rng(4),had=[],ins=(x,y)=>{const t=atan2((y/(Y+34))**1.25,(x/(X*.965))**1.25);const[a,b]=edge(min(PI/2,max(0,t)));return hypot(x,y)>hypot(a,b)+22};for(let i=0;i<700;i++){const x=Rn()*X,y=Rn()*Y,r=i<350?13:7;if(!ins(x,y)||x>X-r||y>Y-2||had.some(([a,b,c])=>hypot(a-x,b-y)<c+r+2))continue;had.push([x,y,r]);for(let j=0;j<5;j++)sick(g,x,y,r*1.55,Rn()*.5+j*TAU/5,.7,r*.3,L[j&1],k,{v:T(L[j&1],.17),vw:.7});roseF(g,x,y,r*.66,j9(i),[RD,PKR,CRR,BLR][had.length%4],k)}});
  for(const a of[1,-1])for(const b of[1,-1]){if(a<0&&S.x<60)continue;co.lay(g,S.x+a*X/2,S.y+b*Y/2,a,b)}yield;
  g.save();g.translate(S.x,S.y);
  for(const s of[1,-1])at(g,s*(Rm+58),0,s*PI/2,1,1,g=>{cv(g,'M0 34C-3 14 3 0 0-26','#4E7A4E',2,k,1.2);for(const e of[-1,1])for(const[y,l]of[[20,20],[4,20],[-10,16],[-20,12]])sick(g,0,y,l,-PI/2+e*.85,e*.7,4,L[y>0?0:1],k,{v:'#B9CC9E',vw:.7});roseF(g,0,8,8,0,PKR,k);roseF(g,0,-10,6.4,0,BLR,k);roseF(g,0,-27,6,0,RD,k);for(const e of[-1,1])roseF(g,e*13,-3,4.8,0,CRR,k)});
  const bu=cell(128,120,g=>{bunch(g,0,4,1.36,0,RD,k,{leaf:L,roses:[[-9,1,8.6,0],[9,0,9,1],[0,-11,9.4,2]]});roseF(g,-19,13,6,0,PKR,k);roseF(g,19,13,6,1,PKR,k)});
  ci(g,0,0,Rm-22,'#E9C9BC',k,1.2);ci(g,0,0,Rm-27,p.g,k,.6);for(let i=0;i<N;i++)at(g,0,0,i*TAU/N,1,1,g=>{g.translate(Rm,0);g.rotate(PI/2);bu.lay(g,0,0)});
  for(let i=0;i<N*2;i++)at(g,0,0,(i+.5)*TAU/N/2,1,1,g=>{pe(g,138,9,64,i&1?'#7E9CC0':'#E59A9C',k);roseF(g,146,0,5,i,i&1?CRR:BLR,k)});sun(g,0,0,92,[[1,16,'#4A6A94'],[.8,16,'#F0D8CC',.5],[.6,8,'#CF4652'],[.42,8,V,.5]],'#A81E30',V,k);g.restore();yield;
  const tq=bDot(14,'#4E9AA4',['#F0D8CC','#CF4652'],'#A81E30',k,0,13),E=yield*bord(g,S,BX,[bS(3,V),tq,bS(3,V),roseB(70,'#8E2430',[PKR,BLR,CRR],['#5E8A5E','#3E7E84'],V,k),bS(3,V),tq,bS(3,V),bS(26,'#5E1420')],k);twin(g,S,E)},
 /* scattered bunches of three roses on cream */
 function*(g,S,p){const k=p.k,V=p.i,L=['#4E7A46','#26384A'],NB='#1E2438',BX=S.x+336,Rm=186;ground(g,S,[p.g],p,{un:.3,ab:.05});
  const X=BX-S.x,Y=S.Q,A=cell(106,100,g=>bunch(g,0,3,1.3,0,RD,k,{leaf:L})),B=cell(100,96,g=>bunch(g,0,3,1.22,0,PKR,k,{leaf:L,roses:[[-7,-2,8.6,0],[8,-6,8,2]]})),C=cell(104,100,g=>bunch(g,0,3,1.26,0,['#B83A48','#DC707A','#F6C8C0','#7E1828'],k,{leaf:L}));
  const tw=cell(26,26,g=>{cv(g,'M-8 8C-2 4 2 0 6-7','#6E8A5E',1.3,k,.7);sick(g,-3,5,10,-1.8,.6,2.4,L[0],k);sick(g,1,1,10,.2,-.6,2.4,L[0],k);dot(g,7,-8,2.6,k);dot(g,7,-8,2,'#CF4652')});yield;
  for(const a of[1,-1])for(const b of[1,-1]){const c=(q,x,y,r)=>at(g,S.x+a*x,S.y+b*y,0,a,b>0?-1:1,g=>at(g,0,0,r,q==tw?1:.88,q==tw?1:.88,g=>q.lay(g,0,0)));c(A,232,47,.4);if(b>0)c(B,284,0,PI/2);c(C,254,108,.2);c(A,172,140,.1);c(B,92,172,0);for(const[x,y]of[[206,10],[282,56],[212,88],[212,132],[300,92],[128,178],[318,34]])c(tw,x,y,x%5*.5)}yield;
  const co=cell(170,150,g=>{g.translate(-83,-73);sh(g,'M0 0L150 0C146 14 132 10 126 22C120 34 104 24 98 38C94 52 78 46 74 60C68 76 52 68 46 84C40 98 24 92 18 108C14 118 6 118 0 124Z',V,k,1.4);sh(g,'M0 0L144 0C140 9 130 6 123 17C116 29 102 19 94 33C89 47 75 42 70 56C63 70 49 64 42 79C35 92 21 87 14 102C10 112 5 112 0 117Z',NB);sh(g,'M0 0L84 0C80 10 70 8 64 18C58 28 48 24 42 36C36 48 24 44 18 56C14 64 6 64 0 70Z','#8E1E2C',k,1);garland(g,walk([[6,92],[30,74],[44,52],[72,38],[92,24],[108,12],[132,6]],22),18,['#5E8A56','#7E9A86'],k,(g,x,y,i)=>roseF(g,x,y,i%2?6:8.4,i,i%2?CRR:RD,k),{l:16});bunch(g,26,20,.95,2.4,PKR,k,{leaf:['#5E8A56','#7E9A86']})});for(const s of[-1,1])co.lay(g,BX-66,S.y+s*(S.Q-58),-.8,-s*.8);yield;
  g.save();g.translate(S.x,S.y);const O=polar(Rm,t=>.95+.05*abs(cos(t*10))**.6);for(let i=0;i<20;i++)at(g,0,0,(i+.5)*TAU/20-PI/2,1,1,g=>sick(g,Rm*.93,0,19,i%2?.3:-.3,i%2?.5:-.5,4.6,L[0],k,{v:'#B9CC9E',vw:.7}));bands(g,O,[[10,k],[8,'#C9A05A'],[4.4,k],[3,V]]);flat(g,O,NB,.8);const q=polar(148,()=>1,200);q.push(q[0]);garland(g,q,23.2,['#5E8A56','#7E9A86'],k,(g,x,y,i)=>roseF(g,x,y,i%2?8:11,i,[RD,CRR,PKR,CRR][i%4],k),{l:19,w:4.4});for(let i=0;i<20;i++)at(g,0,0,i*TAU/20,1,1,g=>roseF(g,172,0,3.8,0,i&1?BLR:CRR,k));ci(g,0,0,104,'#8E1E2C',V,2);for(let i=0;i<6;i++)at(g,0,0,i*TAU/6,1,1,g=>{g.translate(62,0);g.rotate(PI/2);A.lay(g,0,0)});roseF(g,0,0,26,0,PKR,k);g.restore();yield;
  const bl=bVine(14,'#8E1E2C','#C9A878',[V,'#7E9CC0'],'#CF4652',k,0),E=yield*bord(g,S,BX,[bS(3,V),bl,bS(3,V),roseB(72,'#232A52',[RD,PKR,CRR],['#5E8A5E','#6FA3B5'],V,k),bS(3,V),bl,bS(3,V),bS(26,'#1A2040')],k);twin(g,S,E)},
];
const j9=i=>i%9;
designs['mehraban-hamadan']={fa:'مهربان همدان',en:'Mehraban',from:'Mehraban, Hamadan',type:'mehraban-hamadan',like:[NT,JD,JD,JD],tone:['red','brown','ivory','ivory'],
 dyes:[{k:'#1C1012',f:'#7E0E16',g:'#C0141F',t:'#D2323A',u:'#9A0E18',d:'#2C3A4A',a:'#E6CFA0',b:'#CC6E3A',c:'#5E7890',s:'#6E7E5A',t2:'#8A8A62',i:'#F2E6C8'},
  {k:'#1E1214',f:'#5E2C26',g:'#8C4A40',t:'#A0625A',u:'#743A32',d:'#28304A',a:'#D9BE94',b:'#28304A',c:'#E0A49A',s:'#7E8A5E',t2:'#C9C486',i:'#EEE0C4'},
  {k:'#201418',f:'#6A1822',g:'#E4DAC2',t:'#D8CBAA',u:'#EFE8D6',d:'#26223A',a:'#CF4652',b:'#4A6A94',c:'#4E9AA4',s:'#4E7A4E',t2:'#2F5A5E',i:'#F4ECD8'},
  {k:'#1C1418',f:'#232A52',g:'#E6DCC4',t:'#D9CCAC',u:'#F0E9D8',d:'#1E2438',a:'#CF4652',b:'#232A52',c:'#6FA3B5',s:'#4E7A46',t2:'#26384A',i:'#F4ECD8'}],
 draw:function*(g,w,h,p,o){yield*on(g,w,h,o,S=>mehr[o.v](g,S,p))}};}
}
add(designs, 'saraband', 6, Rsaraband_6);
export default designs;
