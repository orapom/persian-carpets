/* saraband-6, after one real carpet: https://www.knightsantiques.co.uk/598792/antique-north-west-persian-serabend-village-rug-boteh-design-circa-1900/
   175 x 125 cm, night blue field with nineteen rows of little botehs (the tips turn to the left and to the right in turn),
   a broad ivory main border with red rosettes, two dark guards and four narrow stripes, cream fringes at both ends,
   a white cotton cord along both sides.
   The carpet is drawn standing, knot by knot, then laid on its side. The knot is not square: the pile is 655 knots across
   and 736 rows long, a row one and a quarter knots high. Lengths below called units are knot widths. */
import { cnv, rng, round, floor, ceil, max, min, abs, hypot, sin, PI } from '../loom.js';

const NX = 655, F = 20, H = 920, NY = H + 2 * F, MX = 10, PW = NX + 2 * MX;   // units: pile NX by H, F of fringe at each end, MX of room beside
const NR = 736, RH = H / NR;                             // knot rows
const PX0 = 0, PX1 = 655;                            // the pile between the two white cords
const D = {
  navy: '#19212B', k: '#171C29', r: '#752A1C', t: '#9C6E4A', sr: '#722A20', si: '#9C8567', g: '#181D27',
  m: '#AE8E66', mr: '#7A2A1D', mn: '#1D1C25', mi: '#BCA684', o: '#786140', p: '#8A604C', b: '#70523A',
  gr: '#782E1F', gi: '#AA8D68', gl: '#778683', gt: '#98714A',
};
/* ---------- the botehs, 27 knots of body (the flag beyond), 28 to 31 rows high above and 33 below, read knot by knot by eye from
   five near views under a grid (the flag of the tip on the left): . ground, i pale, b brown, y yellow, r red, e the heart
   of a flower ---------- */
const UP0 = `
..............iiiii..........
..........ibiiibbibbi........
yyyyyyyyibbi..yyiiibbi.......
y...yyy.iiiii.yyyyibbii......
rrrryrr..iii..y.yy..ibbii....
rbbb.rr.iibb.yyyyyy.iibbbi...
ibbi.....ibbi.yyyyy..iibbi...
i.....iibbi.yyyrryyy..ibbi...
.....iiibbi..yrryrry..iiibii.
......iibbiyyyyrryyyyiibbi...
....iiibbi....rrrr....iiiiii.
.....iibbi.yyrreerryyyyibbi..
.....iiii..yyrreerryyy..iii..
...rribbi.....yrry....iibbirr
....iibbyyyyyyyyyyyyyyiibbi..
....ibbi.....yyyy.....iibbi..
..iibbi..rrrrr.yy.rrrr..iibbi
..iibi..rreeerryyrreeer..ibbi
...ibbi.rreberr.yrreeerr.iibi
...iibbii.rrrr..y.rrrr.iiiiii
....ibbbi.....yy.....iibbiii.
...iibrriyyyyrreerryyirrrbii.
....iibbii..yyrrry...ibbbi...
......iii.y..y.yy.y..iiii....
......yy..yy.y.yy.y.y..yy....
........yyy.yyyyyyy.yyy......
.........yy.yy....y..yy......
.........y...yyyyy.y.y.......
`.trim().split(/\s+/);
const UP1 = `
.............iiiii...........
.........ibbiibbiibi.........
........ibbi.yyiibbii........
.yyyyyybbiii..yyyyibbii......
.bbbbb..ii..yy.yy..iibbiii...
.b.rrrbbbi..yyyyyy..ibbbi....
.bbirribiibi..yyyy...iiiib...
.ii...ibbbi...rrr...iibbi....
.....iibbiyyyyrerryyyyibbi...
....iiiiii....rrr....iiiiii..
.....ibbiiyyyrrerryyyibbii...
...b.ibbi..yy.rrr..y..ibbi...
...brribbyyyyyyrryyyyyiibbi.r
.....ibiyyyyyyybyyyyyyiibbi..
....iibbi....yyyyyy....ibbii.
....ibbi..rrrr.yyy.rrrrr.ibii
...ibbii.rreeerryyrreerr.iibb
....ibi..rrrberr.yrreerrr..ii
...iibbi..rreerryyrrrrrr.ibbi
...iiiibii.rrrr.yy.rrr..iiibi
...iiibbbi.....rr.....iibbbii
....iiibbiyyyyrrrryyyyyibbbii
....iibrrriyyyrreerryyyirrrbi
.....iiiiii...yrrry...iiiii..
.......iii.yy.y.yy.y.y.iii...
.......yyy.y..y.yy.y.yy.yy...
..........yyy.yyyyyy..yy.....
.........yyy..y....yy.yy.....
..........y.y..yyyy..y.......
`.trim().split(/\s+/);
const UP7 = `
............iiiii............
..........ibbiiiibbii........
.........ibbibbiiibbii.......
bbb.yyy.iii.yyyyiiiibiii.....
rrrry.r..iiii..yyy..ibbiii...
bbbbyrr.ibbi.yyyyy..ibbiii...
i...irribbi..yyyyy..iibbi....
ibbi...ibbi.yyyrryy.yibbi....
.....iibbi..yrryrry..iiibi...
......iibbiyyyyrryyyyiibbi...
.....iiiii...rrrr.....ibbi...
....iiibbiyyyrreerryyyyibbii.
......iii..yyrreerryyy..iii..
...rribbi.....yrry....iibbi.r
.....iiiyyyyyyyrryyyyyiibii..
.....ibbbyyyyyyyyyy....ibbbi.
....ibbbi....yyyyy.rrrr.iiiii
...ibbii.brrrrryyrreeerr.ibbi
....iii.bbreerr.yrreberr.iiii
...ibbbi.breeerr.yrreeerr.ibb
...iiiiii.rrrrr.y.rrrrr.iibbi
....ibbbbi.....yy.....iibbbii
.....iibbyyyyyyrrryyyyyibbii.
.....iibbi...yrreerry..ibbbii
....iibrrri...yrrry..iirrrii.
....iibbbii.yy.yyy.yy.ibbbii.
.......iii.yy.y.yy.y.y.iii...
.......ii.y..y.yyy.y..yyii...
..........yy.y.yyy.y.yyy.....
..........yy.yyyyyyy..yy.....
...........y.y......y.y......
`.trim().split(/\s+/);
const UP8 = `
..............iiiii..........
..........iiiibbibbi.........
.........iibbi.ibiiiibbi.....
yyyyyyyyyiiii..yyyiiibbii....
rrrrrrr..iiii..yyy..iibbi....
bb.iirr.iibb..yyyyy.iiibbii..
ibbi...ibbi..yrrrryy..ibbi...
.bb....iibbi.yreery...iibbi..
.....iibbbi..yyrryyy.iiibbii.
......ibbi..yyyrryyy..ibbi...
....iiibbi....rrrr....ibbiii.
.....iibbiyyyrreerryyyyibbiii
......iii..yyrreerr..yy..ibi.
...r.ibbiyyyyyyrryyyyyyiibbi.
.....iibyyyyyyyyyyyyyyyibbbi.
....ibbi......yyyyy....iiibbi
...ibbii..rrrrr.yy.rrrrr.iibi
..iibi..rreeerryyrreeerr..iii
..iibbi.rreeberryrreberr.ibbi
...iiiii.rrrrr.yy..rrrr.iiiii
...iibbbi......yy.....iiiibbi
....ibbbiyyyyyrrryyyyyyiibbi.
...iibbbi...yrreerry..iibbii.
..iiibrbi...y.rrr.y..irrrbii.
....ibrri..yy.yyy.y..iirrii..
......ibii.yy.yyy.y.y.iiii...
.......ii.yyy.yyy.y.yy.iii...
........yyy.yyyyyyy.yyy......
.........yy.y.....y..yy......
.........yy..yyyyy..y.y......
`.trim().split(/\s+/);
const UP10 = `
...........iii.ibbibi........
..........ibbii.iibbii.......
.yyyyyyyyibbi...yyiiibbi.....
.....yyy..iiii.yy.y..ibbi....
rrrrrrrr..iii..yyyy..iibbi...
.....rr.ibbbi.yyyyy..iiibbbi.
i......ibbi..yrrrry..ibbi....
ii....iiiii..yreerry..ibbii..
......iibbi.yyyrryyy..iibii..
.....iibii....rrr....iiibbi..
......ibbi.yyrreerryyyiibbii.
......iii..yyrreerr.yy.iiii..
...rribbi....yyrryyy..iibbirr
.....iibyyyyyyyyyyyyyyyibbi..
...iibbi.....yyyyy.....iiii..
..iibbii.rrrrr.yy.rrrrrr.iibi
...iibi.rreeerryyrreeerr..iii
...iii..rreeerryyrreeer..ibbi
...iiii..rrrrr.yy..rrr..iibi.
....iibbi.....rr......iiii...
......ibbyyyyyrrryyyyyibbi...
....iibbbi...rreerr...ibbbii.
...iibrrri..y.rrr.y..ibrrbii.
....iibbbi.y.y.yy.y.y.ibbii..
......iii.y.yy.yy.y.y.iii....
.......i..y.yy.yy.y.y.iii....
........yyy.yyyyyyy.yyy......
.........y..y.yyyy.y.yy......
..........y...yyy...y........
`.trim().split(/\s+/);
const UP11 = `
...........iiiiiiiii.........
........iibbiibbbiibbi.......
.......bbiiiyyiyyibbiii......
rrrr..iiiiiiiyyyyiiiibbii....
rrrrr..ii..yy.yyy..iibbii....
rrrrr.ibbiiyyyyyyyiiibbii....
rr.rribbi..yyyyyb..iibii.....
r..rrbbii..yrreru..iiibii....
.....ibbiiyyrrerruyyibbbi....
.....iibiyyyyyryyyyiibbi.....
.....ibbiiyy..r..y..ibbii....
.....ibbi....rrru...iibbii...
.....ibbi.yyurrrryyyiibbi....
...iiibbi.yyrreerryyy.ibii...
....iibb....urrrru....ibbi...
...iibbi...yyrrrryyyyiiiiii..
...ibiiyyyyyyurruyyyyiibbi...
...ibbiyyyyyyyyyyy...iiii....
.iii.......yyyyyy.......iibbi
ibbbi..rrrruyyyyrrrrr..iibbi.
.iibbi.rrreeryyyrreerr..iibi.
..ibi..rreeerr.yrreerrr.iibbi
.iibbi.rrrrrr.yyrrrrrr.iiibi.
..iiibbi.....yyyy.....iibbi..
.....iiyyyyyyrrryyyyyyyibbi..
..iiibbi....rreerr....ibrrbii
...ibrrbi..y.rrrr..y.iirrrii.
..iibrrrii.y..ry..y..iirrii..
.....iiii.y.y.yy.y.yy.iii....
.....iii...y..yy.y.yy........
.........yy.yyyyyy..yy.......
..........y.......y.y........
`.trim().split(/\s+/);
/* the seven lower rows, each with a drawing of its own, read from the nearest view of just that row; t the straw twigs of
   the foot, b the lozenges on the teeth of the rim */
const LOW12 = `
...........iiiiibibbbi.......
..........bbiiibbiibbii......
rrrr..iiyyibbiibi.iibbi......
yyyyyyyi..ibbi..yy..iii......
bb..brrriibii..yyy..iiiii....
brrrrrribbbi..y.yy..ibbii....
...iiii.iii...yyyyy.iirbbi...
i.....iibbbi.yrrrrryy.ibii...
......ibbrbyyyrreerryy.iiiii.
......iibbiyyyrrerryyyibbbi..
.....iibbii..y.rr.y...ibbbi..
.....iibbi.yyyrreerry..iiiiii
......iibii...rreerr..iiibbi.
....iiibi....yrreerry..ibbi..
......ibbyyyyyyrryyy....iibii
......iib.....yrryyyyyyiibbi.
..ibbbii.rrrr..yy.....iibbi..
...iibi.rrrrrr.yy.rrrr..iiii.
...iibi.rrreerr.yyrrerr.ibbbi
..iibbi..rreerr.yyrreerr.ibbi
.iibbbii.rrrrr..yy.rrrrr.iibb
...iibbii.rrr...y...rr..ibbbi
.....iii........y.....iiibbii
....iibiiyyyyyrrryyyyyyiii...
.....ibbi...yrreery....ibbi..
....ibrbi...t.rrr.t...ibbii..
....ibbrbi..t..ry.tt..irrbbi.
.....ibbi.t.t..yy..t.ibbii...
......iii.t.tt.yy.t..iiii....
......ii..t.tt.yy.t.t..i.....
........i...t..yy..t.tt......
.........tttt.tyy...tt.......
.............t..t.tt.........
`.trim().split(/\s+/);
const LOW13 = `
............ibbibbi..........
..........iiiibbiiiiii.......
.........ibi...y...ibii......
....yy..bbi...yyyy..iii......
rrr.yyy.iii.yyy.yy.iibbii....
iiirrrrbbi.yyyyyyy.iibbbi....
.rrr...bbi..yyyyyy..ibbi.....
.i....ibbii..yrreery.ibbi....
.....ibrrbi.yyrreeryyiibrbi..
....iiibbiiyyyrrrryyyiibbii..
.....iibi....yrrry....iibii..
....iibbbiyyyrreerryyyibbbi..
.......iii...yrrreerry...ibi.
.....iibbi....rrrerr....ibbii
.....iibbiyyyyyyrryyyyyyibbii
......iiiyyyyyyyyyyyyyyiiii..
.....ibbi.....yyyy.....ibbi..
....ibbii.rrrr.yy.rrrrrr.ibbi
....ibbi.rreeerryrreeerr.ibbi
.....ii..rreberryrreberr..ii.
....ibbi.rreeerryrreeerr.ibbi
....ibbbi.rrrrr.y..rrrr.ibbbi
.....iibbii....yy.....ibbbii.
......iiiyyyyyrrryyyyyyiiii..
....iibbbiyyyrreerryyyibbbii.
....ibbbbi...rreerr...ibbbbi.
.....iibbbi.tt.rrr.t..ibbii..
.......iii.t.t.yyy.t.t.iii...
.......iii.t.t.yy..tt.tii....
........i..tt.tyy..t.tt.i....
.........ttt.tyyyyt..tt......
.........tt..t.....tt.tt.....
..........t...yyyy..t.t......
`.trim().split(/\s+/);
const LOW14 = `
.........ibbiibbiibbi........
...iiiiiibbibbi.iiii.........
rrr.yyyiibbi.iiiyybiiii......
rrr..yy..ii.....yy.iibbii....
r..iirr.i..yyyyyyyyiiiibii...
rrirrri..ibbi.yrrrry.iibbi...
ii......iiii..yrreery.iiiiii.
.i.....ibbbi..yrreery.iibbbi.
.......ibbbiyyrrrrrryyibbbi..
.......ibbi..yrreerry..ibbi..
......iibbiyyrrreerrry..ibbii
.......ibbiyyrrreerrryyibbii.
.......iii...yrrreerry...ibi.
.....iibbi....rrrerr....ibbii
.....iibbiyyyyyyrryyyyyyibbii
......iiiyyyyyyyyyyyyyyiiii..
.....ibbi.....yyyy.....ibbi..
....ibbii.rrrr.yy.rrrrrr.ibbi
....ibbi.rreeerryrreeerr.ibbi
.....ii..rreberryrreberr..ii.
....ibbi.rreeerryrreeerr.ibbi
....ibbbi.rrrrr.y..rrrr.ibbbi
.....iibbii....yy.....ibbbii.
......iiiyyyyyrrryyyyyyiiii..
....iibbbiyyyrreerryyyibbbii.
....ibbbbi...rreerr...ibbbbi.
.....iibbbi.tt.rrr.t..ibbii..
.......iii.t.t.yyy.t.t.iii...
.......iii.t.t.yy..tt.tii....
........i..tt.tyy..t.tt.i....
.........ttt.tyyyyt..tt......
.........tt..t.....tt.tt.....
..........t...yyyy..t.t......
`.trim().split(/\s+/);
const LOW15 = `
..........bbbiiii............
........iibiibbiibbii........
........ibbiibi.iiiibi.......
rrrriiiiibbiiiiiiiiyiii......
iiiii..iibbi..iyy..iibbbb....
iiirrriii...yy.yy..iibbiii...
..rrrribi...yyyyyy..iibbi....
rrr..iibbi..yyrrry..ibbii....
.....iiibbyyrreerryyiibiiii..
....iibbiiyyrrreerryiibbii...
.....iibbyy..yrrry..yibbbi...
....iiiiiyyyyyrrrryyyyiiiiii.
...iibbbiyyyrrreerryyyibbbii.
.....iibbiyyrrreerryyibbbi...
.....iii...yrrreerry..iiii...
...iibiiiyyyrrrrrryyyiiibbii.
.....iii.....yyyyy.....iii...
..iiibbi..rrr.yyy.rrrr.ibbiii
..ibbiiirrrrrr.yyrrrrrriibbii
.iibbbi.rreeerryyrreeerr.ibbi
....iii.rreberryyrreberr.iii.
...ibbi.rreeerryyrreeerr.bbii
..iiiibii.rrrr.yy.rrrrr.iibbi
.ibbbiiii..rrr.yy..rr..iiiiii
..iiibbbbi.....yy.....bbbbi..
.....iibbbyyyrrrerryyyiibbii.
....iibbbi..yrreeery..iibbbi.
...ibbiiii..t..rrr.t..iiibbi.
...iii.ibbi..t.yyy.t.ibbi....
......iibbi..t.yy..tt..iiii..
........ii.t..tyyyt.tt.t.....
.........ttt.tyyyyyyt.tt.....
..........tt..t....tt..t.....
...........tt.......tt.......
`.trim().split(/\s+/);
const LOW16 = `
..............iiiiii.........
...........iiiibbibbbii......
..........ibbibbiibiiii......
.rrriiiii..y..yyy.yibbi......
ri..iibi.iyyyyyyyy..iiii.....
iiiiirri..yyyyyyyy..iibbii...
r...irrriii..yyyyyyiiibbbi...
rrrrrrrr.iiy.rrrrryy..iii....
i....ibbiiyy.rreerryyyiiiii..
......iiibyyyrreerryybiibbi..
......ibbiiyyyrrrryyibbbi....
......iiii..yyrrrry..iiiii...
.....ibbbiyyyrreerryyibbbi...
.....iiii.y.rrreerr.yibbbi...
...iiibbb...rrreerrr..bbbiii.
....ibbiyyyyrrrrrrryyyibbbi..
.....iii.....yyyyy.....ibii..
...ibbbi.....yyyy......ibbi..
...ibbi..rrrrr.yy.rrrrr.ibbi.
...ibbi.rreeerryyrreeer.ibbi.
....ii.rrreberryyrreberr.ibi.
..ibbbi.rreeerryyrreeer..bbi.
..ibbbbi.rrrrrryyrrrrr.ibbbi.
..iiibbbi......yy.....ibbbbii
....iiii.yyyyyrrryyyyyiiiiii.
...iibbbiyyyyrreerryyyibbbi..
...iibbbi...yrreery...ibbbi..
....ibbbii..t..rrr.t.iibbii..
.....iiiii.tt..yyy.t.tibbi...
......iii.t.t..yy..t.tt.ii...
.......ii.t.t..yy..t.t.i.....
........tt.ttt.yy.tt.tt......
.........tt.tyyyyyyt..tt.....
.........t..t......t..t......
`.trim().split(/\s+/);
const LOW17 = `
.........ibbiiiiiii..........
........iiiibbiibbii.........
........ibbibbi.iiiii........
rrr.....iiibbiiiyiiibb.......
rrrriii.iii..iyi..ibbbb......
iiiirr.iibi..yy.yy..ibbbi....
r..riri.ibbi..yyyyyiibbbii...
rrrrr.iibbi.yrrrrry.iibbii...
ii...iiiii.yrreerryyiiiiii...
....iibbbiyyyrrrryyyibbbi....
.....iibbbyyyrrrryyyibbbi....
.....iibbi..yrrrry..iiibiii..
....iiiii...rreerr...yibbbii.
....ibbbii..rreerrr..iibbbi..
...iibbbi...rrreerr...iibii..
...iii.ibbyyyyrrryyyyyibbi...
......ibbiii.yyyyyyiiiibi....
......bbi....yyyyy....ibbi...
.....ibbii....yyy.....iiibbi.
....ibbi.rrrrrryyrrrrr..iibii
..iibbi.rreeerryyrreeer..bbi.
...iibbi.reeeerryyreeer.ibbi.
..iibbbi..rrrrr.yy.rrrr.ibbii
..iiibbbi......yy.....iiiii..
.....ibbii..yyyrryyyyyyibbii.
....iibbbiyy.rreerr..iibbbbi.
....ibbbbi...yrrry....ibbbi..
.....ibbbi..tt.yyy.tt..iii...
.......iii.t.t.yy..t.t.ii....
........i.tt.t.yy..tt.tii....
.........tt.t.yyyy.t..tt.....
..........tt.tyyyyyt.tt......
...........t.t......t.t......
`.trim().split(/\s+/);
const LOW18 = `
..............iiiiib.........
..........iii.ibbiibbi.......
..........ibbbiibbiibii......
.rrrriii..iibbi.iy.iiiii.....
rriiriii..ibbi..yy..iiibi....
ri..iiii..iii..yyy..ibbii....
.rrriiiii.bbi.yyyyyyiibbii...
.i.rr.iiiibii.yrrrryyiibbbi..
i......iibbyy.yrreerr.iiiiii.
.......iiibyyyrreerryyiibbii.
.......ibbiyyyyrrrryyibbbi...
.......iiiyy..yrrrry..iibbi..
.....iibbbi...rrerrr...iiibb.
.....iibbbiyyyrreerryyibbbibb
......iiibiyyyrreerryyyiiii..
....bibbii...yrrrrrr...ibbi..
....ibbbii...rrrrrry...ibbibb
.....ibbyyyyyyyyyyyyyyyibbii.
.....iii.....yyyyyy....iibi..
....ibiii.rrrr.yyy.rrrr.iiii.
....ibbii.rreeer.y.rreerriibi
....iiii.rreeerryyreeerr.ibi.
...iiibii.rrrrr.yy.rrrrr.ibbi
..bbiibbbi.....yy.....iiiiii.
....iibbbiyyyyrrryyyyibbbiibb
......iiiyyyyrreerryyyibbii..
...iibbbi....rreerr...iibbi..
....ibbbbi..t..rr..t.ibbbbii.
.....ibbit..t.yyy..t..ibbbi..
......iii.t.t.yyy..t.t.iii...
......iii..tt.yyy..t.tt.i....
.......i.t.t..yyy..t..t.i....
.........tt.tyyyyyyt..tt.....
.........t.t.yyyyy....t......
`.trim().split(/\s+/);
/* one drawing for a whole row, as in the real one; above, two hands change from row to row */
const apart = f => {                                    // a lozenge is two rows high at most, then a pale row
  let age = [];
  return f.map(r => {
    const now = [...r].map((c, i) => c == 'b' ? 1 + max(age[i - 1] || 0, age[i] || 0, age[i + 1] || 0) : 0);
    const out = [...r].map((c, i) => now[i] > 2 ? 'i' : c).join('');
    age = now.map(a => a > 2 ? 0 : a);
    return out;
  });
};
/* above, a lozenge is one row high and two or three knots wide; the next lies beside it, one row lower */
const files = f => {
  let last = [];
  return f.map(r => {
    const c = [...r], now = [];
    for (let x = 0; x < c.length; x++) {
      if (c[x] != 'b' || c[x - 1] == 'b') continue;
      let e = x; while (c[e + 1] == 'b') e++;
      if (last.some(u => u >= x && u <= e)) {
        for (let u = x; u <= e; u++) c[u] = 'i';
        const to = [e + 1, x - 2, e, x - 1].find(u => c[u] == 'i' && c[u + 1] == 'i' && !(last.includes(u) && last.includes(u + 1)));
        if (to !== undefined) { c[to] = c[to + 1] = 'b'; now.push(to, to + 1); e = max(e, to + 1); }
      }
      else {
        for (let u = x; u <= e; u++) now.push(u);
        if (e == x + 1) { if (c[e + 1] == 'i' && c[e + 2] == 'i') { c[++e] = 'b'; now.push(e); } else if (c[x - 1] == 'i' && c[x - 2] == 'i') { c[x - 1] = 'b'; now.push(x - 1); } }
      }
      x = e;
    }
    last = now;
    return c.join('');
  });
};
const BOTEHS = [UP0, UP1, UP0, UP1, UP0, UP1, UP0, UP7, UP8, UP7, UP10, UP11, LOW12, LOW13, LOW14, LOW15, LOW16, LOW17, LOW18].map(apart).map((f, i) => i < 11 ? files(f) : f);

/* ---------- figures of the main border, one knot a cell, standing upright as on the carpet ---------- */
const bm = s => s.trim().split(/\s+/);
/* the bird of the long sides and the upper end */
const NBIRD = bm(`.nnnn....nn.. nnnrnnnrn.nn. nnnnrnnnrnnnn nnnnrnnrrrrr. .nnnnnnn..... .nnnnn....... .nnn.....nnn. .nnrnnnrrrnnn .nnnnnnnnnnnn .nnnnnnn.nnn. ..nnnnnnnnnn. ....nnnnn.nn. ....nnnn..nn. ......nn.....`);
/* the dusty, closed head over the red one */
const DUSTY = bm(`..dpdd... .dddddpd. ddpdddddd dddddrddd .ddpddddd ..dddpdd. ...dd.d..`);
/* the figures of the foot, counted on the near photograph of it */
const FBIRD = bm(`.n.nnnnnnnnn.. nnnnnnnnnnnn.. nrnnnnnnnnn.nn .nnrnww.rrnnn. ..nnnnw.nrrnnn ..nnnn.nrrrnn. ...nnnnnrrnnrr ....nnnn.nnnr. ......nnnnnrrn ......nnnn.n.r ......nnn....r`);
const BERRY = bm(`..nrrn.. ...rr... rrrrrrrr rrrr.rrr nnrr.rrn .nnrrnn. ...rr...`);
const CUP = bm(`nnnnnnnnn nrrrrrinn .nririnn. .nrirrin. ..nrrnn.. ...nnn...`);
const BLOB = bm(`.rrr. rrrrr .rr..`);
const SQUARE = bm(`rrrrr rrrrr rrrrr .rrr.`);
const HOOK = bm(`..nnn ..nn. ..nn. ..nn. nnnn.`);
const CLOSED = bm(`nnnnnn nn.nnn nn..nn nn.nnn nnnnnn`);
const DOT3 = bm(`rr rr rr`);
const CROSSF = bm(`nn..nnn.n .nnnnnnnn ..nrrrrn. ..rrrrrr. .nnrrrnn. nn.nnn.nn n..nnn..n`);
const FDIAM = bm(`....rr... ...rrr... ..rrrrr.. rrrrrrrr. rrrrrrrrr ..rrrrr.. ...rrr... ....r....`);
const FTREE = bm(`........r.... ........rr..r ...rrrrrrr.rr .rr.r.rrrrrrr ...r..rrr.rrr ..rrrrrrrrrr. ...rr.rrrrrr. rrrrrrrrr.rr. ..rrrrrrrrrr. ..rr.rr.rrrr. ..r.rrr..r.rr .r..rr.....r.`);
/* the small figures of the long sides */
const HEAD = bm(`..nnnnn.. .nrrrrnn. nrrrrrrnn .nnrrnnn. ...nnn...`);
const CUP2 = bm(`n..n..n nn.n.nn .nnnnn. .n...n. nn.r.nn .n...n. .nnnnn.`);
const SBUD = bm(`nn... .nrr. .nrrn ..rrn ...nn ..n..`);
const DROP = bm(`....r.... ...rrr... ..rrrrr.. .rrppprr. rrppppprr rrppppprr .rrppprr. ..rrrrr.. ...rrr...`);
const COMB = bm(`rrrrrr...r. r..r..r.rr. rrrrrrrrr.. .......rr.. ......rr...`);
const TREE = bm(`.........rr.... ......rr.rrr... ......rrrrr.rr. ...rr.rr.rrrrr. ...rrrrrrrr.r.. ....r.r.rr.rrrr .rr.rrrrrrrrr.. rrrrr.r.rr.r.rr .rrrrrrrrrrrrr. ..rr..rr..rr... .....rr...r....`);
const DIAMOND = bm(`......r...... ....rrrrr.... ..rrr.rrrrr.. .rrrrrrrrrrr. rrrrrrirrrrrr .rrrrrrrrrrr. ..rrrrr.rrr.. ....rrrrr.... ......r......`);
const SMALLF = bm(`nn.....nn .nn.r.nn. ..nrrrn.. .rrrirrr. ..nrrrn.. .nn.r.nn. nn.....nn`);
const KNOB = bm(`n.rr.n .rrrr. rrnrrr .rrrr. n.rr.n`);
const BOX = bm(`nnnnnnn. nirrrrin n.rrrr.n .nirrin. ..nnnn..`);
const BAR = bm(`rrrr. rrrrr .rrr.`);
const LETTER = bm(`nnn..nnnnnnn .nn..nn..nnn .nn..nn..nn. .nn.nnnnnnnn nnn.nnnnnnnn`);
const LETV = bm(`.nnnnnn nnnnnnn nn..... nnnn... nn..... ....... nnnnnn. n..nnn. nnnnnn. nnn.nn. nnnnnn.`);
const CUPH = bm(`n...n...n nn.nnn.nn .nnnnnnn. .nrrrrrn. .nrrrrrn. .nrrrrrn. .nnrrrnn. ..nnnnn.. ....o....`);
const BUDR = bm(`...rr... .rrrrrr. .rrpprr. rrppprrr rrpprrrr .rrrrrr. ..rrrr.. ...o....`);
const PINKH = bm(`....pppp.... ..pprrrppp.. .pprpppprpp. .pppppppppp. ..pppppppp.. ...pppppp... .rrrrrrrr.r. r.r..r.r.rr. .pp.pp.pp... ....o.o.....`);
const LEAVES = bm(`nn...... nnnn.n.. .nnnnnn. ..nnnn.. ...nnnn. n..nnnnn .nnn..nn ..n.....`);
const BLOCK = bm(`.rrrrrrrrrr.. rrrrrrrrrrrr. rrrrrrrrrrrrr rrrrrrrrrrrrr rrrrrrrrrrrrr rrrrrwwrrrrrr rrrrrrwrrrrrr rrrrrrrrrrrrr rrrrrrrrrrrrr .rrrrrrrrrrrr .rrrrrrrrrrr. ..rrrrrrrrr.. ...rrrrrr....`);

/* the other bird of the long sides: a solid upright body with a slanting pale gap and red strokes */
const BIRDU = bm(`..nnnnn....nnn. .nnnnnnnn.nnnn. nnnrrnnnnnnnnn. nnnnrrnnnnnn... nnnnnrrnyynn... .nnnnnyyynn.... .nnnyyynnrnnn.. ..nnnnrrrrnnnn. ..nnnnnnnnnnnn. ....nnnnnnnnnn. .....nnnnnnnn.. ......nnnnnn... .......nn.nn...`);

/* the dusty head of the long sides: a wide ragged heap with rows of ground in it, a red comb above, strokes beside */
const HEAP = bm(`....r.r.r.r..... ....rrrrrrr..... ...ttttttttt.... r.ttttttttttt.r. rrtt.tt.tt.tttrr .tttttttttttttt. r.tt.ttt.tt.tt.r ..tttttttttttt.. ...ttttttttttt.. .....ttttttt....`);

/* a red rosette of the upper two thirds: a squarish red flower broken by dusty knots in rays round a small pale eye,
   a ragged brown-olive halo and long separate comb teeth */
const HALO = '#6E5238';
const rosette = (put, side, R) => {
  for (let y = -11; y <= 11; y++) for (let x = -14; x <= 14; x++) {
    const X = abs(x), Y = abs(y), core = (X / 7.1) ** 3 + (Y / 5.9) ** 3, halo = (X / 9.7) ** 2.4 + (Y / 7.6) ** 2.4;
    let c = null;
    if ((X <= 1 && Y == 0) || (x == 0 && y == -1)) c = '#9C7F56';
    else if (core <= 1 && !(core > .7 && R() < .3)) {
      c = D.mr;
      const ray = X < 1 || Y < 1 || abs(X - Y * 1.2) < .8;
      if (ray && X + Y > 2 && (x + y) & 1) c = D.p;
      else if (R() < .09 || (core > .25 && core < .6 && (x + 2 * y & 3) == 0)) c = D.p;
    } else if (halo <= 1) c = R() < .07 ? D.p : R() < .3 ? '#7C6442' : HALO;
    else if ((X <= 13 && X > 8 && (y == 0 || y == -5 || y == 5 || (y == 4 && R() < .5))) || (Y <= 9 && Y > 6 && (X == 1 || X == 5))) c = HALO;
    if (c && R() > .03) put(x, y, c);
  }
};

/* the solid upright bird of the long sides and the upper left corner */
const UPB = bm(`.nnnnn..r.nnn. nnnrnnnrrnnnnn nnnnrnnrrnnnnn nnnnnrnnnnnn.. .nnwwnnnnnn... .nnnwwnnnnn... .nnnwww.nn.nnn .nnnwwrrrrnnnn .nnnnnnnrnnnnn .nnnnnnnnnnnnn .nn..nnnn.nnnn ....nnn.nnnnn. ....nnnn.nnnn. .....nn...nn..`);

/* ---------- one unit between two rosettes of the long sides (column 0 towards the edge), knot by knot; then the upper end ---------- */
const mrows = s => s.trim().split(/\s+/);
const USIDE = mrows(`
......oo.oo.oo..........
.........ooo....n.....n.
....nnnnn.oo...nnn...nnn
...nnrrrnnoo...n.nn.nn.n
...nrrrrrnoo....nnrrnn..
n...rrrrn.oo...nnrrrrnn.
nn....rr..oo...nrriirrn.
nrn....rrroorrrnrriirrn.
nrrn.....ooo...nnrrrrnn.
.nrn.oo..oo...nnnnnnnnnn
.nrrn...roo.......rr....
..nnn..rrrooo....rrrr...
...rr...r.ooo...rrrrrr..
n...n...o.ooo..rrrpprrr.
...oo...oooo...rrppppprr
..oooo..oooooo.rrppppprr
....ooooooooo..rrrppprr.
....oooooo......rrrrrr..
rr...oooo..rrrrrrrrr....
rrr...ooo..r..r..rr...rr
rrr..ooo...r..r..r..rr..
rr...oooo..rrrrrrrrr....
r.....ooo.ddd.ddddd.dddd
.nnnnn.oo.ddddddbdddddd.
nnnnnn.oo..dd.dbbdd.dddd
nn.....oo...ddddddddd...
nn.nnn.oorr..ddddddd.rrr
nn.nnn.oorr.dddd.ddd.rr.
nn..nn.oo......d........
nnn.nn.oo..nnnnn.r.nnnn.
nn..nn.oo.nnnnnnrrrnnnnn
nnn.nn.oo.nnnnnrnrnnnnnn
nnnnn..oo..nnnnrrnnnnnn.
......ooo..nnnnnnnnn....
......ooo..nnyynnnn.....
rrrr.oo.rrnnnwyynnn..nn.
rrrr.oo.rrnnnwwrrrrnnnn.
.....ooo..nnnnwnnnnnnnnn
......ooo..nnnnnnnnnnnnn
......ooo..nnnnnnnnnnnn.
.oooooooo....nnnnnnnnn..
..oo..oooo....nnnn.nnnn.
...oo...oo.....nn..nnn..
..........oo....nn..rr..
.........ooooo.......rr.
.........ooo............
`);
const USIDEB = mrows(`
......oo.oo.oo..........
.........ooo....n.....n.
...nnrrnn.oo...nn.n.n.nn
..nnnrrnnnoo..n.nnnnnn.n
..rrriirroo....nnrrrrnn.
..rrriirrr.oo..nrrrrrrn.
..nnnrrnnn.oo..nrrrrrrn.
...nnrrnn..oo..nnrrrrnn.
nn...rr....oo..n.nnnn.n.
nrnn..r..rrroo.nnn..nnn.
niirn....rr.oo....rr....
nriirn.rrr..oo...rrrr...
niirrn..rr.ooo..rrprrr..
nriirn....oooo.rrpppprr.
nnnnnn..oooooo.rrppppprr
..oooo..oooooo.rrppppprr
....ooooooooo..rrrppprr.
....oooooo......rrrrrr..
rr...oooo..rrrrrrrrr....
rrr...ooo..r..r..rr...rr
rrr..ooo...r..r..r..rr..
rr...oooo..rrrrrrrrr....
r.....ooo.ddd.ddddd.dddd
.nnnnn.oo.ddddddbdddddd.
nnnnnn.oo..dd.dbbdd.dddd
nn.....oo...ddddddddd...
nn.nnn.oorr..ddddddd.rrr
nn.nnn.oorr.dddd.ddd.rr.
nn..nn.oo......d........
nnn.nn.oo..nnnnn.r.nnnn.
nn..nn.oo.nnnnnnrrrnnnnn
nnn.nn.oo.nnnnnrnrnnnnnn
nnnnn..oo..nnnnrrnnnnnn.
......ooo..nnnnnnnnn....
......ooo..nnyynnnn.....
rrrr.oo.rrnnnwyynnn..nn.
rrrr.oo.rrnnnwwrrrrnnnn.
.....ooo..nnnnwnnnnnnnnn
......ooo..nnnnnnnnnnnnn
......ooo..nnnnnnnnnnnn.
.oooooooo....nnnnnnnnn..
..oo..oooo....nnnn.nnnn.
...oo...oo.....nn..nnn..
..........oo....nn..rr..
.........ooooo.......rr.
.........ooo............
`);
/* the foot between two rosettes, forty-nine knots by nineteen rows, read under a grid from the near view of it */
const UFOOT = mrows(`
........nnnnnnnnnn.rrrrrrr.......................
.........nrrnrrinn.rrrrrrr.nnn.nnnn.nnn..........
...nrrn..nririrrin.rrrrrrr.nn..nnnnnnnn.rr.......
....rr...nrrirr.nn..rrrr...nn..n..nn..n.rrr......
.rrrrrrrrnnrrrrnn..........nn...nnnnnnn.rrr......
.rrriirrr.nnnnn..........nnn.....................
.nnrrrrnn..rrr.......................rr.rr.......
..nnrrnn.rrrr.............rr.........rr.rr.......
.........................rrr.....nnnnnnnnnnnn....
...................rrrrrrrr..rrrrnnnnnnnnnnnn....
.................rrrr..rr.rrrrrr.nrnnn.nrrrrrr...
..................rrr..rrr..rrrr.nnrnn.wrnnnrrr..
.n...nn.nn....rr...rrrrrrr..rrrr.nnnrnnwnnnnrrnn.
.nn.nnnnn....rrrr..rr..rrr.rrrr...nnnnnwnrrnr.nn.
..nnrrrnn...rrrrrrrrrrrrrrrrrrr..rrnnnnnnrrnn.nn.
...nrrrrn.rrrrrrrrrrrrrrrrrrrrr..rrrrnnnnnnrrrn..
..nnrrrrnn.rrrrrrrr.rr.rr.rrr.rrrrrr..nnrrrnnnrrr
..n.nnnnn...rrrrr...r..rrrr..rr..rr...nnnn.nnnr.r
.n...nn..n.............................nnn.......
`);
const UEND = mrows(`
...............................................
.nn....nn..nn.nn......................nnnnnnn..
.nnnnnnnnn.nnnnn......ttt.....rrrrrr..nnrrrrnn.
..nnnnnnnn.nnnnn...ttttttt...rrrrttrrrnrrrrrnn.
..nnnnnnnn.nnnn....ttttttt...rrrttttrrnrrrrrn..
...nnnnnnnnnnnn.....ttttttt.rrrrttrrr.nrrrrrn..
..nnnnnrnnnnnnnn....tttttt...rrrrrrr..nnrrrnn..
..nnnnnyynnnnnnn.....ttttrrrr..rrr....nnnnn....
...nnnnyynnnnrnn......ttrryrr..................
....nrrrrnnnnnnn........rrrrr..................
.....nnnnnnnnnn.......tttrrr...................
........rr............tt..........rrr.nnrrnnn..
........rr.......................rrrrrrrrnrrrr.
........rr......................rrr..rrrriyrrr.
........r...........nn...........nnnn..nn.nn...
.......rr..nnnnnnn..n..........nnyyyrnn...nn...
.......rr..nn.......n....rrrr..nnyyyyrnn.......
.......rr..nnnnnnn.nnn.rrrrr...nnnnnnnnnn......
`);

/* ---------- the guards: a rosette of eight petals with red hearts, a flower with a slanting foot, a long horn to the
   upper right and a short one to the upper left, and two slender leaves before and after it. At the two ends the
   figures are read from the back of the carpet; along the sides they stand upright too, so they have drawings of
   their own. ---------- */
const rows = s => s.trim().split(/\s+/);
const flip = f => f.map(r => [...r].reverse().join(''));
const swap = f => f.map(r => r.replace(/[ir]/g, c => c == 'i' ? 'r' : 'i'));
const END = rows(`...i.....iirr ...ii...irri. ...iri.irri.. ...irriirri.. ...irrrrri... ...irrrri.... ..irrrri..... ..irrrrri.... .irrrrrrri... irrriiiiiii.. iii..........`);
const SIDEF = rows(`.........ii ..i.....irr ..ii...irri ..iri.irri. ..irrirri.. ..irrrri... .irrrrri... .irrrrrrri. .irrriiiiii irri....... iii........`);
const ROSET = rows(`..irriirri.. .iirriirrii. irririirirri irrriiiirrri .iiirrrriii. irrrirrirrri irririirirri irirriirriri .iirriirrii. ...iiiiii...`);
const ROSETB = rows(`...ii..ii... ..ihhiihhi.. .iihhiihhii. ihhiirriihhi ihhirrrrihhi iiiirrrriiii ihhiirriihhi .iihhiihhii. ..ihhiihhi.. ...ii..ii...`);
const ROSETE = rows(`...rrrrrr... .rrhhrrhhrr. .rhhiriihhr. rrihirrihirr rrrrrrrrrrrr rrihirrihirr .rhhiirihhr. .rrhhrrhhrr. ...rrrrrr...`);
const LEAFE = rows(`....iiii .iirrrii iirrrii. iiii....`);
const LEAFS = rows(`i... iri. irri irri .iri ...i`);

const made = (() => {
  const paint = () => {
    const R = rng(61);

    /* ---------- the sheet of knots; the borders are painted on it directly, knot by knot and row by row ---------- */
    const c = cnv(NX, NR), q = c.getContext('2d', { willReadFrequently: true });
    const G = d => ['G', d], M = d => ['M', d], S = l => [l.split(' '), l.split(' ').length];
    /* per side the bands from the edge inwards: along the sides depths are knots, at the ends rows */
    const L = 'k k r t t r k D D k r t r', I = 'r t k D D k t r';
    const SIDE = [S(L), G(11), S(I), M(24), S(I), G(11), S(I)];
    const TOP = [S('r r k D D k r t r k'), G(13), S(I), M(19), S(I), G(13), S(I)];
    const BOTTOM = [S('k k k r t r k D D k r t r'), G(13), S(I), M(19), S(I), G(13), S(I)];
    const edges = l => { let a = 0; return l.map(([k, n]) => ({ k, a, n: (a += n, n) })); };
    const sides = [edges(TOP), edges(SIDE), edges(BOTTOM), edges(SIDE)];       // top, right, bottom, left
    const CHECK = [1, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0];        // the checks, unequal
    const OFF = 3;                                        // knots under the cord and its winding
    const im = q.createImageData(NX, NR), px = im.data;
    const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const C = Object.fromEntries(Object.entries(D).map(([k, v]) => [k, rgb(v)]));
    for (let y = 0; y < NR; y++) for (let x = 0; x < NX; x++) {
      const dist = [y, NX - 1 - x - OFF, NR - 1 - y, x - OFF];
      const under = dist[1] < 0 || dist[3] < 0;           // under the cord: nothing lies outside it
      let best = 99, bs = 0, bb = null, bd = 0;
      for (let s = 0; s < 4 && !under; s++) {
        const d = dist[s];
        if (d >= 90) continue;
        for (let b = 0; b < 7; b++) {
          const e = sides[s][b];
          if (d >= e.a && d < e.a + e.n) { const v = b + (d - e.a + .5) / e.n; if (v < best) { best = v; bs = s; bb = e; bd = d - e.a; } break; }
        }
      }
      let c = C.navy;
      if (bb) {
        if (bb.k == 'G') c = C.g;
        else if (bb.k == 'M') c = C.m;
        else {
          let l = bb.k[bd];
          if (l == 'D') { const a = bs & 1 ? y : x, u = a % 13; l = CHECK[u] ? 'sr' : 'si'; }
          c = C[l] || C.navy;
        }
      }
      const i = (y * NX + x) * 4; px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2];
      px[i + 3] = bb || (under && x >= 3 && x < NX - 3) ? 255 : 0;
    }
    q.putImageData(im, 0, 0);
    /* the main ground of the foot is straw to olive yellow, streaked */
    const MR = { x0: OFF + 32, x1: NX - OFF - 32, y0: 31, y1: NR - 34 };      // outer edge of the main border
    const S2 = rng(77);
    q.fillStyle = 'rgba(168,136,62,.12)'; q.fillRect(MR.x0, MR.y1 - 19, MR.x1 - MR.x0, 19);
    for (let i = 1; i <= 8; i++) { q.fillStyle = `rgba(168,136,62,${.11 - i * .012})`; for (const x of [MR.x0, MR.x1 - 24]) q.fillRect(x, MR.y1 - 19 - i * 9, 24, 9); }
    for (let i = 0; i < 110; i++) {
      q.fillStyle = `rgba(150,124,52,${.08 + S2() * .16})`;
      q.fillRect(MR.x0 + floor(S2() * (MR.x1 - MR.x0 - 30)), MR.y1 - 19 + floor(S2() * 18), 6 + floor(S2() * 26), 1 + floor(S2() * 2));
    }

    const P = { d: '#7D5B45', w: '#A98A58', n: D.mn, r: D.mr, i: D.mi, o: D.o, p: D.p, b: D.b, y: D.t, t: '#74412C', O: '#8A7150', q: '#A2895B' };
    const dot = (x, y, col) => { q.fillStyle = col; q.fillRect(x, y, 1, 1); };
    const main = (x, y, col) => {                          // only inside the main border
      if (x >= MR.x0 && x < MR.x1 && y >= MR.y0 && y < MR.y1 && !(x >= MR.x0 + 24 && x < MR.x1 - 24 && y >= MR.y0 + 19 && y < MR.y1 - 19)) dot(x, y, col);
    };
    const stamp = (fig, cx, cy, k = 1) => {                // centred on a knot; a cell of the figure is k knots
      const w = max(...fig.map(r => r.length)), h = fig.length, W = round(w * k), H = round(h * k);
      const x0 = round(cx - W / 2), y0 = round(cy - H / 2);
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const c = fig[floor((j + .5) * h / H)][floor((i + .5) * w / W)]; if (P[c]) main(x0 + i, y0 + j, P[c]); }
    };

    /* a side of a guard is walked in its own frame: a along it, d inwards from the carpet's edge */
    const cell = (s, a, d, col) => {
      a = round(a); d = round(d);
      const [x, y] = [[a, d], [NX - 1 - OFF - d, a], [NX - 1 - a, NR - 1 - d], [OFF + d, NR - 1 - a]][s];
      dot(x, y, col);
    };
    const put = (s, fig, a, d, pal) => {
      const w = max(...fig.map(r => r.length)), h = fig.length, a0 = round(a - w / 2), d0 = round(d - h / 2);
      for (let j = 0; j < h; j++) for (let i = 0; i < fig[j].length; i++) { const col = pal[fig[j][i]]; if (col) cell(s, a0 + i, d0 + j, col); }
    };
    const length = s => s & 1 ? NR : NX;
    const shift = s => s & 1 ? 0 : OFF;                    // along the ends the border begins inside the cord

    /* the guards */
    const GD = { r: D.gr, i: D.gi }, Rg = rng(9);
    /* where the rosettes stand, read off the straightened photograph: along the ends from left to right, along the sides
       from the top down; first and last number the middles of the two corners. The sides have no flower where two
       rosettes stand close (1525 and 1577) */
    const WHERE = [[
      [45, 1950, [125, 235, 355, 473, 592, 712, 833, 957, 1080, 1200, 1320, 1437, 1548, 1668, 1778, 1885], 1],
      [31, 1927, [98, 200, 296, 390, 492, 581, 671, 765, 865, 950, 1038, 1130, 1230, 1322, 1417, 1513, 1567, 1666, 1760, 1846], 1],
      [38, 1950, [38, 152, 265, 383, 510, 627, 740, 858, 980, 1098, 1210, 1320, 1435, 1553, 1672, 1780, 1888], 1],
      [31, 1927, [108, 197, 297, 390, 483, 579, 679, 773, 865, 950, 1038, 1130, 1230, 1322, 1424, 1525, 1575, 1662, 1762, 1854], 0],
    ], [
      [65, 1652, [110, 225, 345, 472, 590, 708, 830, 953, 1073, 1195, 1310, 1427, 1543, 1652], 0],
      [167, 1798, [206, 296, 391, 485, 579, 671, 765, 865, 950, 1040, 1133, 1230, 1322, 1424, 1521, 1577, 1672, 1762], 0],
      [78, 1657, [148, 257, 380, 494, 612, 729, 852, 971, 1083, 1196, 1313, 1428, 1545, 1657], 0],
      [167, 1804, [205, 297, 391, 485, 583, 679, 769, 862, 945, 1040, 1133, 1230, 1322, 1424, 1525, 1577, 1673, 1768], 0],
    ]];
    for (const [bi, inner] of [[1, 0], [5, 1]]) for (const s of [1, 3, 0, 2]) {
      const e = sides[s][bi], mid = e.a + (e.n - 1) / 2, tall = s & 1;
      const lo = sides[tall ? 0 : 3][bi], hi = sides[tall ? 2 : 1][bi];
      const a0 = shift(s) + lo.a + lo.n / 2, a1 = length(s) - shift(s) - hi.a - hi.n / 2;
      const [w0, w1, list, first] = WHERE[inner][s];
      const at = v => a0 + (v - w0) * (a1 - a0) / (w1 - w0);
      const cx = s == 3 ? OFF + mid : NX - 1 - OFF - mid, cy = s ? NR - 1 - mid : mid;
      /* a figure upright on the sheet, its middle t along the side (from the left, from the top) and off knots beside the middle */
      const up = (fig, t, off, pal) => {
        const w = max(...fig.map(r => r.length)), h = fig.length;
        const x0 = round((tall ? cx + off : t) - (w - 1) / 2), y0 = round((tall ? t : cy + off) - (h - 1) / 2);
        fig.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) dot(x0 + i, y0 + j, pal[ch]); }));
      };
      const lean = s == 2 && inner;                           // the inner guard of the foot leans to the right, the others to the left
      const flower = tall ? SIDEF : lean ? END : flip(END);
      const line = (x, y, w, h) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (Rg() > .06) dot(round(x) + i, round(y) + j, D.gr); };
      if (!tall) {                                            // the corners
        const gap = (u, v) => { up(LEAFE, (at(u) + at(v)) / 2, -2.5, GD); up(swap(LEAFE), (at(u) + at(v)) / 2, 2.5, GD); };
        if ((!inner && list[0] != w0) || lean) gap(w0, list[0]);
        if (!inner) gap(list[list.length - 1], w1);
        if (list[0] != w0) up(flower, a0, 0, GD);
        if (list[list.length - 1] != w1) up(flower, a1, 0, GD);
      }
      const stops = list, n1 = stops.length - 1;
      for (let n = 0; n < n1; n++) {
        const p = at(stops[n]), q1 = at(stops[n + 1]), c = (p + q1) / 2, half = (q1 - p) / 2, k = !(n & 1);
        const pair = (t, f, k, turn) => {                    // two leaves side by side, one pale with a red heart, one red
          const o = tall ? 2.6 : 2.5, d = tall ? turn : 0;
          up(k ? f : swap(f), t, d - o, GD); up(k ? swap(f) : f, t, d + o, GD);
        };
        if (tall && half < 12) { pair(c, LEAFS, k, 0); continue; }
        if (tall) {
          pair(c - min(8.8, half - 7), LEAFS, k, -1); pair(c + min(8.8, half - 7), flip(LEAFS), !k, 1);
          const turned = stops[n] > 1300 && stops[n] < 1500, m = turned ? -1 : 1, q2 = floor(half);
          up(turned ? flip(flower) : flower, c, 0, GD);
          line(cx + 4 * m, c - q2 + 5, 1, q2 - 10); line(cx + (turned ? -3 : 2), c - q2 + 5, 2, 1);
          line(cx - 4 * m, c + 6, 1, q2 - 10); line(cx - (turned ? -3 : 4), c + q2 - 5, 2, 1);
        } else {
          const da = 9 + (half - 18.5) / 2, q2 = floor(half);
          pair(c - da, LEAFE, k); pair(c + da, flip(LEAFE), !k);
          up(flower, c, 0, GD);
          line(lean ? c + 7 : c - q2 + 3, cy - 5, q2 - 9, 1); line(lean ? c - q2 + 4 : c + 5, cy + 5, q2 - 9, 1);
        }
      }
      if (tall && !inner) {                                   // from the last rosette to the corner of the foot
        const p = at(stops[n1]);
        up(LEAFS, p + 8, -2.6, GD); up(swap(LEAFS), p + 8, 2.6, GD);
        up(LEAFS, at(stops[0]) - 9, -2.6, GD); up(swap(LEAFS), at(stops[0]) - 9, 2.6, GD);
        up(flower, (p + a1) / 2 + 2, 0, GD);
      }
      stops.forEach((v, n) => {
        const cream = (n & 1) != first;
        if (cream) up(ROSET, at(v), 0, { i: '#BC9C74', r: D.gr });
        else if (tall && v > 700 && v < 1000) up(ROSETB, at(v), 0, { i: '#8A6A4E', h: '#5B6A64', r: D.gr });
        else up(ROSET, at(v), 0, tall && !(v > 1600) ? { i: '#97744F', r: '#743323' } : { i: n % 4 == 1 ? '#7A7266' : '#7C6A5A', r: '#6C3226' });
      });
    }

    /* the main border; places of the rosettes, measured on the straightened photograph
       (ends in knots from one end of the side, sides in units; bottom walked from right to left, left side upwards) */
    const AT = [[92, 163, 234, 305, 377, 446, 517, 587], [81, 161, 237, 317, 396, 466, 546, 627, 704, 796].map(v => v / RH),
      [46, 106, 170, 238, 303, 374, 441, 513, 581], [134, 216, 293, 374, 453, 523, 601, 682, 759, 839].map(v => v / RH)];
    const Ty = MR.y0 + 9, By = MR.y1 - 10, Lx = MR.x0 + 12, Rx = MR.x1 - 12;
    const topX = AT[0], botX = AT[2].map(a => NX - 1 - a).reverse();
    botX[0] += 9;
    const lower = l => l.map(v => round(75 + (v - l[0]) * (l[l.length - 1] - 75) / (l[l.length - 1] - l[0])));
    const rightY = lower(AT[1].map(round)), leftY = lower(AT[3].map(a => round(NR - 1 - a)).reverse());
    /* the vine of the upper end: thin, unbroken, under the bird, then up to the next rosette, with a few short hooks */
    topX.slice(0, -1).forEach((x0, i) => {
      const n = topX[i + 1] - x0;
      for (let a = 7; a < n - 7; a++) {
        const t = a / n, y = Ty + round(t < .35 ? 1 + 2.4 * sin(t / .35 * PI / 2) : 1.2 + 2.2 * sin(PI / 2 + (t - .35) / .65 * PI));
        main(x0 + a, y, HALO); if (a % 7 < 4) main(x0 + a, y + 1, '#8A7150');
        if (a == 14 || a == 30 || a == n - 14) for (let j = 1; j < 4; j++) main(x0 + a + (j >> 1), y + (a == 30 ? -j : j), '#7C6442');
      }
    });

    const R3 = rng(41), j1 = () => round((R3() - .5) * 1.6);
    /* upper end: bird, dusty head, red bud, cup above; letters, flag, box and berry below */
    const unit = (fig, x0, y0, w, h, mirror) => {          // a unit stretched over w by h knots
      const n = fig[0].length, m = fig.length;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const u = floor((i + .5) * n / w), ch = fig[floor((j + .5) * m / h)][mirror ? n - 1 - u : u];
        if (P[ch] && R3() > .025) main(x0 + i, y0 + j, P[ch]);
      }
    };
    for (let i = 0; i + 1 < topX.length; i++) {
      const x0 = topX[i] + 10, w = topX[i + 1] - 10 - x0;
      unit(UEND, round(x0), MR.y0, round(w), 19, false);
    }
    /* the foot: between two rosettes a berry over a cross-shaped flower, a cup over a diamond, a red square over the
       slanting tree, two letters over the bird */
    for (let i = 0; i + 1 < botX.length; i++) {
      unit(UFOOT, round(botX[i]) + 7, MR.y1 - 19, round(botX[i + 1] - botX[i]) - 14, 19, false);
    }
    /* the long sides: the same unit between any two rosettes, as large as the room is */
    for (const [list, edge, dir] of [[leftY, MR.x0, 1], [[...rightY, round(By)], MR.x1 - 1, -1]]) for (let i = 0; i + 1 < list.length; i++) {
      const y0 = list[i] + 8, h = list[i + 1] - 8 - y0;
      for (let j = 0; j < h; j++) for (let d = 0; d < 24; d++) {
        const U = (i * 5 + (dir > 0 ? 0 : 3)) % 7 < 4 ? USIDE : USIDEB, k = floor((j + .5) * U.length / h);
        let ch = U[k][d];
        /* the dusty head is worn: single knots of the ground show in it, and no two units wear alike */
        if (ch == 'd' && R3() < .1) ch = '.';
        const v = ch == 'o' ? (i > 5 ? 'q' : 'O') : ch;       // the stem fades to straw towards the foot
        if (P[v] && R3() > (v == 'O' ? .14 : .025)) main(edge + dir * d + (i % 3 == 1 && k < 17 ? dir : 0), y0 + j, P[v]);
      }
    }
    /* the rosettes */
    const R2 = rng(5);
    const one = (cx, cy, side) => rosette((x, y, col) => main(cx + x, cy + y, col), side, R2);
    for (const x of topX) one(x, Ty, false);
    const Rb = rng(57);
    const ragged = () => BLOCK.map((r, y) => [...r].map((c, x) => {
      const rim = c == 'r' && (y == 0 || y == BLOCK.length - 1 || r[x - 1] != 'r' || r[x + 1] != 'r' || BLOCK[y - 1][x] == '.' || BLOCK[y + 1][x] == '.');
      return rim && Rb() < .14 ? '.' : c == 'w' && Rb() < .4 ? 'p' : c;
    }).join(''));
    for (const x of botX) stamp(ragged(), x, By + .5);
    for (const [list, x] of [[rightY, Rx], [leftY, Lx]]) list.forEach((y, n) => { if (n < 5) one(x, y, true); else stamp(ragged(), x, y, 1.08); });

    /* the corners, each drawn for itself */
    const c0 = MR.x0, c1 = MR.x1, t0 = MR.y0, t1 = MR.y1;
    const TALL = [0, 1, 1, 2, 3, 3, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 12, 13].map(j => NBIRD[j]);
    unit(UEND, c0 + 1, t0, topX[0] - 11 - c0, 19, false);
    q.fillStyle = D.m; q.fillRect(c0, t0, 17, 19); unit(UPB, c0 + 1, t0 + 2, 15, 14, false);
    stamp(LETV, c0 + 4, t0 + 26); unit(UPB, c0 + 9, t0 + 21, 14, 17, false); stamp(BAR, c0 + 5, t0 + 35);
    unit(UEND.map(r => r.slice(1, 17)), topX[topX.length - 1] + 11, t0, 15, 19, false);
    unit(UEND.map(r => r.slice(38, 46)), c1 - 9, t0, 8, 19, false);
    stamp(HOOK, c1 - 6, t0 + 17); stamp(CUP, c1 - 5, t0 + 25); stamp(LETV, c1 - 4, t0 + 34); stamp(flip(NBIRD), c1 - 15, t0 + 29, 1.05);
    /* lower left, above the corner: as full as everywhere */
    stamp(SBUD, c0 + 5, t1 - 62); stamp(CUPH, c0 + 17, t1 - 63); stamp(DROP, c0 + 17, t1 - 52); stamp(BLOB, c0 + 5, t1 - 50);
    stamp(FTREE, c0 + 14, t1 - 41); stamp(LETV, c0 + 4, t1 - 33); stamp(NBIRD, c0 + 15, t1 - 27);
    stamp(CROSSF, c0 + 6, t1 - 14); stamp(FDIAM, c0 + 8, t1 - 5); stamp(FTREE, c0 + 20, t1 - 7); stamp(FBIRD, c0 + 33, t1 - 6);
    stamp(CUP, c0 + 23, t1 - 16); stamp(BERRY, c0 + 36, t1 - 15);

    /* ---------- the field ---------- */
    const E = { l: 86, r: 569, t: 79 * RH, b: (NR - 82) * RH };       // in knots across and units along
    /* rows of a drawing that a closely beaten row may leave out: never one of the level dashes */
    const SP = { a: [2, 19, 26, 14], b: [2, 18, 26, 20], c: [12, 17, 2], d: [18, 2, 14], f: [18, 2, 13], g: [1, 15, 28, 5], l: [8, 19, 15], m: [6, 14, 26, 2] };
    const SPARE = [...'dcdcdcdabafgmllllll'].map(k => SP[k]);
    const FY0 = round(E.t / RH), FY1 = round(E.b / RH);
    const fill = (x, y, w, h, col) => { q.fillStyle = col; q.fillRect(x, y, w, h); };
    /* the ground of the field: blue-black above, clear blue, blue-green, then dark blue; row by row */
    const lots = [[0, [20, 27, 37]], [345, [20, 27, 37]], [362, [28, 44, 63]], [386, [28, 43, 61]], [400, [23, 38, 46]],
      [470, [23, 36, 45]], [484, [27, 39, 56]], [520, [23, 32, 46]], [NR, [23, 31, 44]]];
    for (let y = FY0; y < FY1; y++) {
      const z = y + (R() - .5) * 10;                        // the dye lots change over a few rows
      let k = 0;
      while (k < lots.length - 2 && z > lots[k + 1][0]) k++;
      const [z0, c0] = lots[k], [z1, c1] = lots[k + 1], t = max(0, min(1, (z - z0) / (z1 - z0)));
      const e = 1 + (R() - .5) * .17 + (R() < .05 ? .15 : 0);
      const col = c0.map((v, i) => (v + (c1[i] - v) * t) * e);
      fill(E.l, y, E.r - E.l, 1, `rgb(${col.map(round).join()})`);
      for (let x = E.l; x < E.r; x++) {                     // knot by knot: clear blue and near black
        const u = R();
        if (u < .16) fill(x, y, 1, 1, `rgb(${col.map((v, i) => round(v * (u < .06 ? [1.15, 1.4, 1.5][i] : .68))).join()})`);
      }
    }

    /* nineteen rows of botehs; three hands: the upper field, the middle, and a redder one at the foot */
    const ROWS = [172, 222, 272, 322, 374, 429, 483, 545, 600, 655, 705, 762, 818, 879, 941, 1006, 1068, 1130, 1194];
    const SAG = [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 3, 4, 5, 5, 3, 1, 0, 0, 0];
    const PIT = (E.r - E.l) / 16;
    const HANDS = [
      { i: '#A98B6B', y: '#AA885B', b: '#7A533B', r: '#793E2C', e: '#A77B63' },
      { i: '#AA8D6F', y: '#A88961', b: '#7A523B', r: '#793C2A', e: '#76857E' },
      { i: '#AF9172', y: '#A98A5D', t: '#96805A', b: '#8B4B34', r: '#823924', e: '#A08468' },
    ];
    q.save(); q.beginPath(); q.rect(E.l, FY0, E.r - E.l, FY1 - FY0); q.clip();
    ROWS.forEach((v, row) => {
      const cu = 113 + (v - 165) * .662, odd = row & 1, tip = odd ? -1 : 1;
      const hand = row < 5 ? 0 : row < 12 ? 1 : 2, P0 = { ...HANDS[hand], e: row > 6 && row < 12 ? '#778880' : '#A8836B' };
      if (row == 11) Object.assign(P0, { b: '#81563B', r: '#8A402B', u: '#83523C', e: '#7B7C74' });
      if (row == 12 || row == 13) Object.assign(P0, { i: '#AF916F', y: '#AA8B60', b: row == 12 ? '#80543B' : '#85533A', r: '#84351F', t: '#857753' });
      if (row == 12) Object.assign(P0, { r: '#93462D', u: '#87543C', e: '#A28066' });
      if (row > 16) Object.assign(P0, { e: '#93634D' });
      // the upper rows are beaten closer: rows of the drawing that they leave out
      const own = BOTEHS[row], room = round((row < 18 ? ROWS[row + 1] - v : 62) * .662 / RH) + (row < 11 ? 2 : 0);
      const drop = SPARE[row].slice(0, max(0, own.length - room));
      for (let col = 0; col <= (odd ? 16 : 15); col++) {
        let at = E.l + (odd ? col : col + .5) * PIT;
        if (row == 6 && col >= 2) at = E.l + 2.5 * PIT + 8 + (col - 2) * (PIT - .8);      // the one wide gap
        const x = round(at + (R() - .5) * 1.8);
        const fade = 1 + (R() - .5) * .035;
        const tone = h => `rgb(${[1, 3, 5].map(i => round(parseInt(h.slice(i, i + 2), 16) * fade)).join()})`;
        const pal = Object.fromEntries(Object.entries(P0).map(([k, h]) => [k, tone(h)]));
        const all = own, gone = row > 11 && R() < .3 ? [9, 11, 21][floor(R() * 3)] : -1, rows = all.filter((r, j) => !drop.includes(j) && j != gone);
        const tall = rows.length, y0 = round(cu / RH - tall / 2 + (R() < .25 ? (R() < .5 ? 1 : -1) : 0)) - (row == 18 ? 2 : 0) + round(SAG[row] * (sin(PI * (x - E.l) / (E.r - E.l)) - .6));
        rows.forEach((r, j) => {
          for (let i = 0; i < r.length; i++) {
            let ch = r[i];
            /* no two are quite alike: here and there a knot of the rim went otherwise */
            if (R() < .035) ch = ch == 'b' ? 'i' : ch == 'i' && R() < .4 ? 'b' : ch;
            /* the outline is ragged, and the ground shows between the twigs */
            if (ch != '.' && ch != 'r' && (r[i - 1] == '.' || r[i + 1] == '.') && R() < (row > 11 ? .08 : .05)) ch = '.';
            if ((row == 11 || row == 12) && ch == 'r' && R() < .66) ch = 'u';      // the quiet rows: dusty red, clear in points
            if (pal[ch]) fill(tip > 0 ? x - 16 + i : x + 15 - i, y0 + j, 1, 1, pal[ch]);
          }
        });
        /* the small red star under the foot */
        const sy = y0 + tall, o = R() < .5 ? 0 : -1;
        fill(x - 1, sy, 3 + o, 1, pal.r); fill(x - 3 + (R() < .4 ? 1 : 0), sy + 1, 7 + o, 1, pal.r); fill(x - 1, sy + 2, 2, 1, pal.r);
        fill(x - 4, sy + 2, 2, 1, pal.r); fill(x + 3 + o, sy + 2, R() < .5 ? 1 : 2, 1, pal.r);
      }
    });
    q.restore();

    /* clear blue glints and rubbed knots in short streaks over the ground */
    for (let n = 0; n < 2600; n++) {
      const x = E.l + floor(R() * (E.r - E.l - 3)), y = FY0 + floor(R() * (FY1 - FY0)), p = q.getImageData(x, y, 1, 1).data;
      if (p[2] > p[0] + 6) fill(x, y, 1 + floor(R() * 3), 1, R() < .5 ? 'rgba(52,74,98,.5)' : R() < .7 ? 'rgba(42,76,80,.55)' : 'rgba(140,146,150,.4)');
    }
    /* the white of the foundation shows in specks where the pile is worn, most at the upper left */
    for (let n = 0; n < 1100; n++) {
      let x, y;
      if (n < 500) { x = R() * NX; y = R() * NR; }
      else if (n < 800) { x = R() * R() * 330; y = R() * R() * 330; }
      else { x = 190 + R() * 55 * R() + R() * 20; y = 175 + R() * 85; }
      fill(floor(x), floor(y), 1, 1, `rgba(196,184,164,${.25 + R() * .5})`);
    }
    for (let n = 0; n < 520; n++) {
      const x = floor(R() * (NX - 4)), y = NR - 8 - floor(R() ** 1.4 * 240);
      fill(x, y, 1, R() < .8 ? 1 : 2 + floor(R() * 2), `rgba(226,220,206,${.25 + R() * .5})`);
    }
    /* white knots in groups, where the pile is rubbed through */
    for (let n = 0; n < 46; n++) {
      const x = 90 + R() * 470, y = n < 16 ? 90 + R() * 120 : 380 + R() * 260;
      for (let k = 0; k < 9; k++) fill(floor(x + (R() - .5) * 9), floor(y + (R() - .5) * 12), 1, 1, `rgba(214,206,190,${.3 + R() * .4})`);
    }
    /* worn lines along the length, where the warp stands proud */
    for (let n = 0; n < 420; n++) {
      const x = floor(R() * R() * NX), y = floor(R() * NR), len = 3 + floor(R() * 9);
      for (let j = 0; j < len; j += 2) fill(x, y + j, 1, 1, `rgba(200,186,160,${.12 + R() * .3})`);
    }
    /* each knot took its dye a little otherwise, and the dye runs along the row */
    const id = q.getImageData(0, 0, NX, NR), d = id.data, Q = rng(17);
    for (let y = 0; y < NR; y++) {
      const row = 1 + (Q() - .5) * .1 + .035 * sin(y * 1.9) + .03 * sin(y * .53);
      let run = 0;
      for (let x = 0; x < NX; x++) {
        const i = (y * NX + x) * 4;
        run = run * .75 + (Q() - .5) * .06;
        const e = row * (1 + run + (Q() - .5) * .05);
        d[i] *= e; d[i + 1] *= e; d[i + 2] *= e;
      }
    }
    for (let n = 0; n < 9000; n++) {                        // tufts that lean and catch the light, or hide it
      const x = floor(Q() * (NX - 3)), y = floor(Q() * (NR - 2)), e = Q() < .55 ? 1.12 : .87;
      for (const [u, v] of [[0, 0], [1, 0], [2, 0], [1, 1]]) { const i = ((y + v) * NX + x + u) * 4; d[i] *= e; d[i + 1] *= e; d[i + 2] *= e; }
    }
    q.putImageData(id, 0, 0);

    /* twice as fine, so that the blur between knots is under half a knot; a fine grain along the rows */
    const b = cnv(NX * 2, NR * 2), w = b.getContext('2d');
    w.imageSmoothingEnabled = false;
    w.drawImage(c, 0, 0, NX * 2, NR * 2);
    const Sh = rng(3);                                      // no row of knots sits quite over the one before
    for (let y = 0; y < NR; y++) {
      if (y >= FY0 && y < FY1 && Sh() < .45) w.drawImage(c, E.l, y, E.r - E.l, 1, E.l * 2 + 1, y * 2, (E.r - E.l) * 2, 2);
      if (Sh() < .06) w.drawImage(c, 0, y, E.l, 2, 1, y * 2, E.l * 2, 4);
      if (Sh() < .06) w.drawImage(c, E.r, y, NX - E.r, 2, E.r * 2 + 1, y * 2, (NX - E.r) * 2, 4);
    }
    /* and the pile of one knot lies over its neighbours */
    w.imageSmoothingEnabled = true; w.globalAlpha = .2; w.drawImage(c, 0, 0, NX * 2, NR * 2); w.globalAlpha = 1;
    const tile = cnv(256, 256), tg = tile.getContext('2d'), ti = tg.createImageData(256, 256), N = rng(31);
    for (let y = 0; y < 256; y++) {
      let run = 0;
      for (let x = 0; x < 256; x++) {
        const i = (y * 256 + x) * 4;
        run = run * .7 + (N() - .5) * .7;
        const v = run + (y % 3 == 0 ? -.25 : .08);
        ti.data[i] = ti.data[i + 1] = ti.data[i + 2] = v > 0 ? 235 : 0;
        ti.data[i + 3] = min(46, abs(v) * 48);
      }
    }
    tg.putImageData(ti, 0, 0);
    const soft = cnv(NX * 2, NR * 2), sg = soft.getContext('2d');
    sg.filter = 'blur(.8px)'; sg.drawImage(b, 0, 0);
    w.globalAlpha = .2; w.drawImage(soft, 0, 0); w.globalAlpha = 1;
    w.imageSmoothingEnabled = true;
    w.globalCompositeOperation = 'source-atop';
    w.globalAlpha = .38; w.fillStyle = w.createPattern(tile, 'repeat'); w.fillRect(0, 0, NX * 2, NR * 2);
    /* pale worn picks of weft, soft unbroken bands: row 365 (right half only), 390 (the strongest) and 466 */
    for (const [y0, from, a, amp, to] of [[277, 14, .5, 2, 100], [365, 330, .4, 2, NX - 6], [390, 6, 1, 7, NX - 6], [466, 6, .85, 2.6, NX - 6]]) {
      for (const [wide, k] of [[6, .35], [4, .6]]) {
        w.strokeStyle = '#BC9E74'; w.lineWidth = wide; w.globalAlpha = a * k; w.beginPath();
        for (let x = from; x < to; x += 3) w.lineTo(x * 2, 2 * (y0 + round(amp * .3 * sin(x * .009 + y0) + amp * .1 * sin(x * .031) + (y0 > 380 ? 4.5 * sin(PI * x / NX) - 2.7 : 0))) + 1 + .7 * sin(x * 1.7) * sin(x * .31 + y0));
        w.stroke();
      }
    }
    /* its wool stands up in tufts, and the crowns of the row below reach into it */
    const Fr = rng(71);
    for (let n = 0; n < 900; n++) {
      const x = 8 + Fr() * (NX - 16), y = 390 + round(2.1 * sin(x * .009 + 390) + .7 * sin(x * .031) + 4.5 * sin(PI * x / NX) - 2.7) + (Fr() - .5) * 5;
      w.globalAlpha = .25 + Fr() * .5; w.fillStyle = Fr() < .55 ? '#BC9E74' : '#4A4A42';
      w.fillRect(round(x) * 2, round(y) * 2, 2 + floor(Fr() * 3), 2);
    }
    w.globalAlpha = 1; w.globalCompositeOperation = 'source-over';
    return b;
  };

  /* the outline is not ruled: how far the two ends lie from true, in units, across the width */
  const top = x => 1.6 * sin(x * .011 + 2) + .7 * sin(x * .037);
  const bot = x => 2.3 * sin(x * .0135 + 1) + 1 * sin(x * .034 + 4) - 1.6;

  /* standing sheet on a picture w by h: laid on its side when the picture is wider than high */
  const frame = (g, w, h) => {
    const lie = w > h, W = lie ? h : w, L = lie ? w : h, near = abs(L / W - NY / PW) > .03;
    const s = near ? max(W / 560, L / 760) : L / NY;
    if (lie) { g.translate(0, h); g.transform(0, -1, 1, 0, 0, 0); }
    return { s, x: (W - PW * s) / 2 + MX * s, y: (L - NY * s) / 2, near };
  };
  function* draw(g, w, h) {
    const c = paint();
    yield;
    g.save();
    const f = frame(g, w, h);
    g.translate(f.x, f.y); g.scale(f.s, f.s);
    /* from very near every knot keeps its edge */
    g.imageSmoothingEnabled = hypot(g.getTransform().a, g.getTransform().b) < 6; g.imageSmoothingQuality = 'high';
    const n = 164, sw = c.width / n, dw = (PX1 - PX0) / n;
    for (let i = 0; i < n; i++) {
      const x = PX0 + i * dw, t = F + top(x + dw / 2), e = F + H + bot(x + dw / 2);
      g.drawImage(c, i * sw, 0, sw, c.height, x, t, dw + .35, e - t);
    }
    g.restore();
    yield;
  }
  /* the white cords and dark overcasting of the sides, and the fringes: fine crinkled cotton in locks */
  function* edge(g, w, h) {
    g.save();
    const f = frame(g, w, h);
    if (f.near) { g.restore(); return; }
    g.translate(f.x, f.y); g.scale(f.s, f.s);
    const R = rng(23);
    g.lineCap = 'round'; g.lineJoin = 'round';
    /* the cords: one soft, unbroken, pinkish cream body on each side, its outline swelling and shrinking slowly;
       the navy of the carpet bites into its inner side in small torn teeth */
    for (const [x0, dir, wide, end] of [[3.9, 1, 5, F + H + 3], [652, -1, 4.5, F + H + 2]]) {
      const N = []; for (let i = 0; i < 260; i++) N.push(R() - .5);
      const noise = (y, step, o) => { const t = y / step, i = floor(t), f = t - i; return N[(i + o) % 260] * (1 - f) + N[(i + o + 1) % 260] * f; };
      const wav = y => .4 * sin(y * .041 + x0) + .5 * noise(y, 23, 3);
      const thin = y => max(.3, min(1, (end - y) / 16, (y - F + 4) / 10));
      const inner = y => x0 + wav(y), outer = y => inner(y) - dir * thin(y) * (wide + 1.7 * noise(y, 8, 40) + .8 * noise(y, 2.3, 90));
      const ys = []; for (let y = F + .5; y < end; y += 1.2) ys.push(y); ys.push(end);
      const at = (y, t) => outer(y) + (inner(y) - outer(y)) * t;
      const ribbon = (from, to, col) => {
        g.fillStyle = col; g.beginPath();
        ys.forEach(y => g.lineTo(at(y, from), y));
        [...ys].reverse().forEach(y => g.lineTo(at(y, to), y));
        g.fill();
      };
      ribbon(0, 1, '#CDBBA6');
      for (let k = 0; k < 6; k++) ribbon(k * .06, .5 - k * .04, 'rgba(236,225,208,.09)');        // round towards the light
      for (let k = 0; k < 4; k++) ribbon(0, .28 - k * .06, 'rgba(130,112,92,.1)');
      for (let k = 0; k < 4; k++) ribbon(.72 + k * .06, 1, 'rgba(130,112,92,.09)');
      for (let y = F + 1; y < end - 6; y += .8) {            // tufts of the wool, short and crooked
        const t = R();
        g.strokeStyle = R() < .5 ? 'rgba(255,247,232,.14)' : 'rgba(112,94,74,.1)'; g.lineWidth = .35;
        g.beginPath(); g.moveTo(at(y, t), y); g.lineTo(at(y, min(1, t + .2 + R() * .3)), y + (R() - .3) * 1.6); g.stroke();
      }
      g.strokeStyle = 'rgba(28,32,45,.62)'; g.lineWidth = 1.3;           // the navy wool frays into the cord
      for (let y = F + 1; y < end - 10; y += .7) {
        g.beginPath(); g.moveTo(inner(y) + dir * .5, y); g.lineTo(inner(y) - dir * (.1 + max(0, noise(y, 11, 120) + noise(y, 3.1, 60) * .4 + .02) * 3.4 * (.55 + .45 * R())), y + R() * .5); g.stroke();
      }
    }
    yield;
    const thread = (x, y, dx, len, dir, col, lw) => {
      g.strokeStyle = col; g.lineWidth = lw;
      g.beginPath(); g.moveTo(x, y);
      const ph = R() * 2 + dx * .05, am = .8 + R() * 1.1;
      for (let k = 1; k <= 6; k++) {
        const t = k / 6;
        g.lineTo(min(NX + MX - .3, max(.3 - MX, x + dx * t * t + am * sin(ph + t * 6.5) * min(1, t * 2))), min(NY - .2, max(.2, y + dir * len * t)));
      }
      g.stroke();
    };
    for (const [end, dir, len] of [[top, -1, 18], [bot, 1, 19]]) {
      const base = dir < 0 ? F + 1 : F + H - .4;
      /* the shade under the threads, as fine as they */
      for (let x = 2; x < NX - 2; x += .7) thread(x, base + end(x), sin(x * .021 + dir) * 4, len * (.45 + R() * .3), dir, '#AC9E8E', .34);
      yield;
      for (let pass = 0; pass < 3; pass++) {
        for (let x = 1 + R() * .5; x < NX - 1; x += .68) {
          /* the lean changes slowly, so that the threads lie nearly side by side; locks only at their ends */
          const lock = floor((x + 3 * sin(x * .17)) / 8), mid = (lock + .5) * 8;
          let lean = sin(x * .011 + dir * 2) * 5.5 + sin(x * .05) * 1.5 + (mid - x) * .16 + (R() - .5) * 2;
          const own = .9 + .1 * sin(lock * 5.1 + dir);
          if (x < 70) lean -= (70 - x) * (dir < 0 ? .24 : .1);
          if (x > NX - 70) lean += (x - NX + 70) * (dir > 0 ? .14 : .1);
          if (R() < .06) lean += (R() - .5) * 22;           // a thread lying across
          const t = R(), col = t < .2 ? '#C3B4A2' : t < .65 ? '#D2C4B1' : t < .9 ? '#DCD0BF' : '#E7DDCC';
          thread(x, base + end(x), lean, len * own * (pass ? .6 + R() * .45 : .9 + R() * .15), dir, col, .3 + R() * .22);
        }
        yield;
      }
    }
    /* at the lower right one ordinary lock sweeps out sideways, a little darker, with a few dark threads */
    for (let i = 0; i < 90; i++) {
      const x = 640 + R() * 9, y = F + H - 4 + R() * 3;
      thread(x, y, 9 + R() * 14, 4 + R() * 10, 1, i % 30 == 7 ? '#4A423C' : R() < .5 ? '#A8967E' : '#BCAC94', .3);
    }
    g.restore();
  }
  return { draw, edge };
})();

export default {
  tone: 'navy',
  like: 'https://www.knightsantiques.co.uk/598792/antique-north-west-persian-serabend-village-rug-boteh-design-circa-1900/',
  dyes: { navy: D.navy, red: D.r, gold: D.t, ivory: D.m, fawn: '#AE9071', brown: D.b, olive: D.o, rose: D.p, blue: '#1F334A', green: '#1B2F34', light: '#7D908E', cotton: '#C8C3B3' },
  draw: made.draw,
  edge: made.edge,
};
