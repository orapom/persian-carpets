/* How each design is laid out as one finished carpet: how much of it is shown, and what border runs round it.
   A design that is not named here gets the plan of its school, and a school that is not named the plan `other`.
   Every value may be a list with one entry for each variant; a variant beyond its end gets the plan of the school.

     units  length of the longer side in units. The border grows with it, so 1100 is the common measure
     exact  the same, but the border keeps its own size: for designs whose field ends at a set distance
     frame  the border: 'city' (70 wide), 'village' (42), 'flat' (31), 'slim' (26) or 0, only the overcast edge
     L      size of the heart of the carpet        W  half the width of its medallion
     inset  1 for a design that brings its own border on all four sides
     full   1 for a design that is laid out for the whole sheet, about 680 by 453 units, and shown whole in the gallery too
     heart  radius of a flower set in an empty centre
     shift  moves the point a drawing is set out from, so that its great figure comes to stand in the middle
     as     the variant whose kind of border it takes, if not its own
     fold   1 turns the drawing over at the middle, so that a border drawn on one side stands on both

   The schools west, centre, fars and east draw endless lengths of carpet. The table `cut` says how each is made into a whole one,
   in units measured from the middle of the drawing (loom.js, `composed`):
     R, b   where the field ends on the right and its border begins, and how wide that border is
     side   instead of R: the border runs along the long edge, b wide, and begins this far from it
     frame  instead of both: one of the borders of the loom
     z      size of the border          f      half the height of the field       h   height of the length it is cut from
     dx,dy  what comes to stand in the middle                  e      half the length of the field, if it must end somewhere
     fold   1 mirrors the right half, -1 the left one          trim, foot   what is cut from the upper and lower edge
     per    the border repeats after so much
     whole  how far from the middle a figure may stand, so that none is cut by the border, or [this, middle, half the height]; or 1, if only whole figures may be set
     end    [from, wide] a strip beyond the border at both ends, for instance with the weaver's name
     out    how far from the middle a drawing sets its own border       wide  half the spread of its bouquets */
const school = {
  city: { frame: 'city', units: 1100, L: 180, W: 330 },
  tribal: { frame: 'village', units: 1100, L: 165, W: 350 },
  scenes: { frame: 'slim', units: 1100, L: 165, W: 400 },
  weaves: { frame: 'flat', units: 1100, L: 165, W: 345 },
  classics: { frame: 'city', units: 1100, L: 165, W: 325 },
  other: { frame: 'slim', units: 1100, L: 165, W: 350 },
};
/* some great compositions stand beside their point of departure, by 1.33 of L */
const BESIDE = -219.45;
const own = {
  'khesti-garden': { fuzz: [0, 0, 0, 1, 1], units: [1100, 900, 1300, 760], set: [0, 0, 0, 0, { frame: 'city', z: .7, e: 282, f: 168 }] },
  'heris-star': { fuzz: [0, 0, 0, 0, 1], units: [1180, 1120, 1300, 1220, 690, 1180, 1120, 1300, 1220, 690], frame: 'village', as: [0, 1, 2, 3, 4, 0, 1, 2, 3, 4] },
  'old-city': { fuzz: [0, 0, 0, 1], units: [1100, 1060, 1160, 690] },
  /* seen from nearer: a smaller part of an endless field, which ends evenly at the border */
  'khotan-fret': { fuzz: 1, set: { frame: 'city', z: .93, e: 248, f: 140 } },
  'salor-rows': { fuzz: 1, set: { frame: 'city', z: .786, e: 240, f: 138, dy: 46 } },
  'sickle-mirrored': { fuzz: 1, set: { frame: 'city', z: .786, e: 264, f: 154, dy: 8 } },
  'joshaqani-shrubs': { fuzz: 1, set: { frame: 'city', z: 1.04, e: 222, f: 120, dy: 40 } },

  'isfahan-spirals': { L: 190 },
  'kashan-medallion': { exact: [940, 980, 904, 958], L: 165 },
  'kashan-mohtasham': { exact: [944, 976, 988, 936], L: 165 },
  'nain-silk': { exact: [1000, 1000, 1012, 960, 1000], L: [152, 175, 150, 170, 175] },
  'mashhad-cochineal': { exact: [980, 936, 1028, 956], L: 165 },
  'farahan-sarouk': { exact: [940, 964, 932, 980], L: 165 },
  'ardabil-sun': { exact: [1040, 1040, 1040, 1160], L: 165 },
  'polonaise-silk': { frame: 'slim', units: [1100, 1100, 990, 1100] },

  'chahar-bagh': { frame: 'slim' },
  'gonbad': { frame: 'slim' },
  'zell-e-soltan': { frame: 'city' },
  'boteh-jeghe': { frame: 'city' },
  'mina-khani': { frame: 'city' },
  'joshaqan': { frame: 'city' },
  'gol-farang': { frame: 'city' },
  'cypress-willow': { frame: 'city' },
  'shekargah': { frame: 'city' },

  'qashqai-diamonds': { frame: 'village', units: [1100, 1060, 1250, 1100] },
  'meshkin-runner': { units: [1100, 1040, 1100, 1005] },
  'kolyai-hooks': { units: [1100, 1040, 1100, 1100] },
  /* the rows of panels end at the border: no panel is cut */
  'bakhtiari-khesht': { units: [948, 1100, 1040, 1100], shift: [54, 0, 59, 0] },
  'qom-khishti': { units: [1188, 1100, 1100, 1006], shift: [64, 0, 0, 0] },

  'senneh-kilim': { W: [400, 345, 345, 400], units: [1100, 1100, 1100, 1010], fold: [0, 0, 0, 1] },
  'jajim-stripes': { frame: 0 },

  'hall-two-medallions': { units: [950, 970, 970, 970], shift: [-235, -249, -249, -238], L: 165 },
  'herat-palmettes': { fuzz: 1, units: [790, 790, 860, 820] },
  'yazd-open-field': { fuzz: 1, exact: [744, 772, 784, 732], L: 150 },

  'tabriz-sarv-kaj': { units: [1470, 1100, 1290, 1390] },
  'nain-shesh-la': { exact: [920, 840, 980, 880] },
  'qom-derakhti': { units: 1470 },
  'gorevan-star': { exact: [1020, 1024, 1026, 744], fuzz: [0, 0, 0, 1] },
  'serapi-anchor': { exact: [1050, 1050, 1050, 736], fuzz: [0, 0, 0, 1] },
  'farahan-moon': { exact: [1006, 1006, 1100, 1100] },
  'bibibaff-shield': { exact: [1022, 1030, 1040, 1034] },
  'kashkuli-hezargol': { exact: [1040, 1100, 1040, 1100] },

  'sarab': { set: [{ side: 0, b: 119, e: 400, turn: [{ y: [71.5, 114], at: 392.3, per: 46.15, w: 46 }] }, { side: 0, b: 127, e: 560 }, { side: 0, b: 125, e: 625 }, { side: 0, b: 140, e: 450, turn: [{ y: [32.8, 97.5], at: 418, per: 76, w: 76, go: [39, -39], trim: [[0, 40, 32, 33.7], [22, 40, 33, 70], [30.5, 40, 70, 84]], wipe: [[38.5, 53, 33.5, 56], [38.5, 50, 56, 70], [38.5, 43, 70, 83]] }] }] },
  'qaradagh': { set: [{ side: 0, b: 130, e: 384, turn: [{ y: [28, 97.5], at: 448, per: 81.45, w: 66, go: [33.6, -33.6] }] }, { side: 0, b: 114, e: 449, turn: [{ y: [0, 20.5], at: 553.7, per: 32.57, c: 10 }] }, { side: 0, b: 122, z: .55, e: 312 }, { side: 0, b: 141, z: .6, e: 356 }] },
  'verneh': { set: [{ frame: 'village', e: 595 }, { side: 0, b: 99, e: 452, turn: [{ y: [4, 70], at: 494, per: 70.6, c: 37, r: 27 }] }, { side: 0, b: 88, turn: [{ y: [23, 86], at: 534.5, per: 76, row: 1, more: 5.5, wipe: [[0, 6, 67, 81]], tail: [[-5.7, 0, 30, 51.5]] }] }, { side: 0, b: 115, e: 406, turn: [{ y: [16, 86], at: 521.5, per: 86.9, row: 1 }] }] },
  'takab-afshar': { set: [{ side: 0, b: 122 }, { side: 0, b: 122, dx: 134.4, e: 540, turn: [{ y: [27, 96], at: 437, per: 249.8, c: 61.2, r: 24.2, f: 25.4, flex: [[32, 84], [166, 218]] }] }, { side: 0, b: 121, dx: 292, e: 590, turn: [{ y: [32.5, 93.5], at: 513, per: 73.3, c: 63, r: 20.8, round: 1, bare: 1 }] }, { side: 0, b: 122, e: 550 }] },
  'mazlaghan': { set: [{ side: 0, b: 107, e: 700, turn: [{ y: [24, 85.5], at: 0, per: 216.8, round: 1, c: 52, r: 23, alt: { at: 108.4, c: 58, r: 23 } }] }, { side: 0, b: 108, e: 700, turn: [{ y: [21, 86], at: 517, per: 108.6, c: 53.6, r: 23.6, round: 1, bare: 1 }] }, { side: 0, b: 127, e: 700, turn: [{ y: [21.7, 78.7], at: 439.3, per: 92.3, c: 50.2, r: 20.5, round: 1, bare: 1 }] }, { side: 0, b: 117, e: 700, turn: [{ y: [29.5, 95], at: 0, per: 273.65, round: 1, c: 59.3, r: 22.6, alt: { at: 136.8, c: 65.7, r: 22.6 } }] }] },
  'hamadan-shahrbaf': { set: [{ side: 0, b: 122, e: 418, turn: [{ y: [32.5, 97], at: 448, per: 81.45, c: 64.6, r: 21.2, round: 1, bare: 1 }] }, { side: 0, b: 104, e: 585, turn: [{ y: [17.5, 79], at: 464, per: 102.3, w: 56 }] }, { side: 0, b: 122, e: 580, turn: [{ y: [32, 97], at: 478, per: 238.8, round: 1, c: 61.5, r: 23.6, alt: { at: 360, c: 66.5, r: 23.6 } }] }, { side: 0, b: 127, e: 428 }] },
  'jozan': { set: [{ side: 0, b: 118, e: 530, turn: [{ y: [22, 97], at: 494, per: 282.4, round: 1, c: 66, r: 20.3, alt: { at: 353, c: 52, r: 22.3 } }] }, { side: 0, b: 119, e: 610, turn: [{ y: [22, 97], at: 494, per: 282.4, round: 1, c: 65, r: 20.3, alt: { at: 353, c: 51, r: 22.3 } }] }, { side: 0, b: 112, e: 610, turn: [{ y: [28, 96], at: 532, per: 304, round: 1, c: 69, r: 20.3, alt: { at: 380, c: 56, r: 20.3 } }] }, { side: 0, b: 115, e: 600, turn: [{ y: [21, 94], at: 437, per: 249.8, round: 1, c: 65, r: 20.3, alt: { at: 562, c: 51, r: 20.3 } }, { y: [4, 19.5], at: 529.7, per: 54.29, w: 15, go: [9, -9] }, { y: [95.5, 111], at: 529.7, per: 54.29, w: 15, go: [9, -9] }] }] },
  'kurdistan-old': { set: [{ side: 0, b: 150, e: 452 }, { side: 0, b: 133, z: .5, e: 323 }, { side: 0, b: 143, e: 420, f: 212, dy: -10 }, { side: 0, b: 125, e: 532, turn: [{ y: [33.4, 98.6], at: 543, per: 108.6, w: 56, go: [28, -28] }] }] },
  'sauj-bulagh': { set: [{ side: 0, b: 125, turn: [{ y: [32, 98], at: 456, per: 152, round: 1, c: 66, r: 25.5 }] }, { side: 0, b: 159, e: 463 }, { side: 0, b: 109, e: 550, turn: [{ y: [30.5, 82.5], at: 532, per: 114, c: 57, r: 14.2, f: 17.5 }] }, { side: 0, b: 85, e: 500 }, 0, { side: 0, b: 109, e: 550, turn: [{ y: [30.5, 82.5], at: 532, per: 114, c: 57, r: 14.2, f: 17.5 }] }] },
  'silk-heriz': { set: [{ side: 0, b: 118, e: 395 }, { side: 0, b: 92, e: 640 }, { side: 0, b: 115, dx: -70, e: 610 }, { side: 0, b: 142, e: 610, turn: [{ y: [67.2, 123], at: 435, per: 108.6, w: 82, go: [42.3, -42.3] }] }] },
  'mahal': { set: [{ R: 320, b: 112, z: .8, f: 280, dx: -166 }, { R: 351, b: 111, z: .8, f: 290, dx: -149 }, { R: 347, b: 81, z: .9, f: 300, dx: -180 }, { R: 358, b: 91, z: .7, f: 255, fold: 1 }] },
  'sultanabad': { set: [{ R: 357, b: 100, z: .75, f: 190, fold: 1 }, { R: 346, b: 84, f: 280, dx: -150 }, { R: 362, b: 63, f: 240, fold: 1 }, { R: 334, b: 102, z: .8, f: 270, dx: -150 }] },
  'ziegler': { set: [{ R: 339, b: 102, z: .8, f: 280, dx: -146 }, { R: 327, b: 104, z: .8, f: 280, dx: -150, turn: [{ y: [17.5, 79.5], at: 605, per: 55, c: 48.5, r: 13.5 }] }, { R: 351, b: 104, z: .75, f: 250, fold: 1, turn: [{ y: [10.8, 90.4], at: 513.4, per: 114.07, w: 58, go: [28.5, -28.5] }] }, { R: 324, b: 107, z: .6, f: 190, fold: 1, whole: 1 }] },
  'saraband': { set: [{ R: 311, b: 150, z: .6, f: 280, dx: -154 }, { R: 242, b: 159, z: .55, f: 270, dx: -206 }, { R: 304, b: 141, z: .6, f: 270, dx: -145, whole: 1 }, { side: 162, b: 85, f: 120, dx: 20, e: 222 }, { R: 304, b: 141, z: .6, f: 270, dx: -145, whole: 1 }] },
  'kashan-silk': { set: [{ R: 298, b: 112, z: .6, f: 190, fold: 1 }, { R: 304, b: 162, z: .5, f: 200, fold: 1 }, { R: 358, b: 123, z: .6, f: 232, trim: 37, foot: 0, whole: 1 }, { R: 351, b: 120, z: .6, f: 255, fold: 1 }] },
  'vist': { set: [{ R: 447, b: 74, f: 260, fold: 1 }, { R: 709, b: 124, z: .65, f: 230, dx: 250, turn: [{ y: [37, 112], at: 588, per: 97.8, w: 54, go: [27, -27] }] }, { side: 170, b: 64, z: 1.3, f: 133, dx: -88, e: 244 }, { R: 324, b: 87, z: .7, f: 235, fold: 1, whole: 1 }] },
  'qom-jamshidi': { set: [{ R: 353, b: 93, z: .8, f: 250, fold: 1, end: [488, 50] }, { R: 361, b: 107, z: .7, f: 255, fold: 1, end: [462, 36] }, { R: 361, b: 109, z: .6, f: 235, fold: 1, end: [469, 49] }, { R: 356, b: 125, z: .6, f: 255, fold: 1 }] },
  'tuyserkan': { set: [{ R: 350, b: 100, z: .7, f: 240, fold: 1, turn: [{ y: [23, 86], at: 598, per: 85.55, d: 41, r: 13, go: [19.2, 19.2] }] }, { R: 322, b: 107, z: .65, f: 225, fold: 1 }, { R: 351, b: 95, z: .6, f: 255, fold: 1 }, { R: 350, b: 110, z: .6, f: 262, fold: 1 }] },
  'enjelas': { set: [{ R: 336, b: 100, z: .7, f: 230, fold: 1 }, { R: 322, b: 107, z: .65, f: 230, fold: 1 }, { R: 314, b: 116, z: .65, f: 210, fold: 1 }, { R: 343, b: 93, z: .75, f: 245, fold: 1, turn: [{ y: [13.4, 76.5], at: 602.4, per: 65.2, w: 65.2 }] }, { R: 336, b: 100, z: .7, f: 230, fold: 1 }] },
  'mehraban-hamadan': { set: [{ R: 363.5, b: 99, z: .8, f: 213, fold: -1, e: 388, whole: 1 }, { side: 160, b: 80, z: .75, f: 130, turn: [{ y: [35.4, 66], at: 537, per: 46.86, c: 50.7, r: 9, round: 1 }] }, { R: 347, b: 110, z: .65, f: 240, fold: 1 }, { R: 342, b: 113, z: .6, f: 230, fold: 1 }] },
  'nazem': { set: [{ frame: 'slim', h: 656, dx: -79, e: 492 }, { R: 271, b: 43, f: 190, trim: 50, foot: 0, fold: 1 }, { frame: 'slim', h: 656, dx: -79, e: 492 }, { frame: 'slim', h: 656, dx: -79, e: 492 }] },
  'qashqai-emblem': { set: [{ side: 0, b: 48, e: 530, whole: 530 }, { side: 0, b: 69, whole: [486, 0, 297] }, { side: 0, b: 43, whole: 512 }, { side: 0, b: 44 }, { side: 0, b: 48, e: 530, whole: 530 }, { side: 0, b: 43, whole: 512 }] },
  'shekarlu': { set: [{ side: 0, b: 64, whole: 491 }, { side: 0, b: 53, whole: 502 }, { side: 0, b: 64 }, { side: 0, b: 62, per: 310.8, whole: 493 }] },
  'firuzabad': { set: [{ frame: 'slim', h: 656, dx: -95, e: 508 }, { side: 0, b: 59, dx: -75, whole: [496, 0, 0, -75], turn: [{ y: [13, 46.5], at: 537, per: 72.8, c: 30, d: 23, p: 25, r: 9, f: 14 }] }, { side: 0, b: 48, f: 139, dy: -179, dx: 0, e: 250, whole: [250, -179, 139] }, { side: 0, b: 38 }] },
  'khamseh': { set: [{ side: 0, b: 62, whole: 493, turn: [{ y: [11, 38], at: 589, per: 56.8, c: 24, d: 20, p: 20, r: 7.5, f: 11 }] }, { side: 0, b: 48, dx: 244, turn: [{ y: [9, 37], at: 569, per: 54.8, c: 23, d: 19, p: 20, r: 7.5, f: 11 }] }, { side: 0, b: 48, f: 300, whole: [479, 0, 300], turn: [{ y: [11.5, 38], at: 475.3, per: 56.8, c: 24.5, d: 20.6, p: 20.5, r: 7.5, f: 11 }] }, { side: 0, b: 56, f: 225, turn: [{ y: [19.5, 42.5], at: 410, per: 16.5, d: 25, r: 6, go: [-4, -4] }] }, 0, { side: 0, b: 48, dx: 244, turn: [{ y: [9, 37], at: 569, per: 54.8, c: 23, d: 19, p: 20, r: 7.5, f: 11 }] }] },
  'arab-khamseh': { set: [{ side: 0, b: 49, e: 491, whole: 491 }, { side: 0, b: 59, e: 570, whole: 570 }, { side: 0, b: 54, e: 563, whole: 563 }, { side: 0, b: 68, whole: 487 }] },
  'shiraz': { set: [{ side: 0, b: 52, whole: 503 }, { side: 0, b: 47, whole: 508, turn: [{ y: [12.5, 41.5], at: 575.5, per: 19.17, w: 21.5 }] }, { side: 0, b: 48, e: 524, whole: 524 }, { side: 0, b: 43 }] },
  'neyriz': { set: [{ frame: 'village', h: 680, e: 488 }, { side: 0, b: 58, turn: [{ y: [11.5, 30], at: 535, per: 20.2 }] }, { side: 0, b: 50, h: 500, dx: 242, e: 330, whole: [330, 0, 0, 242], turn: [{ y: [11.2, 41.2], at: 370.9, per: 64.5, go: [16.1, -16.1] }] }, { frame: 'village', h: 640, dx: 17, e: 452 }] },
  'luri-fars': { set: [{ side: 0, b: 49, h: 500, e: 360, whole: 360 }, { side: 0, b: 51, h: 540, e: 350, whole: 350 }, { side: 0, b: 63, h: 540, e: 354, whole: 354, turn: [{ y: [6, 49.5], at: 300, per: 85.83, w: 22, go: [12, -12] }] }, { side: 0, b: 53, f: 254, dx: 8, e: 396, whole: [396, 0, 254, 8] }] },
  'lion-gabbeh': { set: [{ side: 0, b: 28, h: 500, z: 1.4, dx: -22, e: 364, whole: [364, 0, 0, -22], turn: [{ y: [5.6, 18.6], at: 254.15, per: 14.95, w: 14.95 }] }, { side: 0, b: 32, h: 330, dx: 275, whole: [221, 0, 0, 275] }, { side: 0, b: 48, h: 380, dx: 273, turn: [{ y: [5, 38], at: 292, per: 83.5, w: 28, go: [15, -15] }] }, { side: 0, b: 32, z: 1.4, whole: 529 }] },
  'birjand': { set: [{ R: 361, b: 102, z: .7, f: 240, fold: 1, per: 104, turn: [{ y: [23, 87], at: 623, per: 104, d: 55, r: 25, go: [20.5, -20.5] }] }, { R: 352, b: 94, z: .75, f: 245, fold: 1 }, { R: 262, b: 143, z: .55, f: 204, dx: -78, per: 144, turn: [{ y: [41.5, 116.5], at: 398.5, per: 72, w: 32, go: [18, -18] }] }, { R: 362, b: 110, z: .65, f: 245, fold: 1 }] },
  'mud': { set: [{ R: 360, b: 109, z: .65, f: 235, fold: 1, per: 92 }, { R: 343, b: 127, z: .55, f: 220, fold: 1, per: 108 }, { R: 359, b: 109, z: .65, f: 250, fold: 1 }, { R: 267, b: 130, z: .55, f: 195, dx: -84, per: 104 }] },
  'gonabad': { set: [{ R: 316, b: 47, z: 1.2, f: 205, fold: 1, turn: [{ y: [9, 37], at: 279.5, per: 45, w: 27, go: [15, -15] }] }, { R: 290.25, b: 72.75, f: 288, dx: -234, e: 521 }, { R: 337, b: 50, z: 1.2, f: 146, dx: 82, fold: 1, turn: [{ y: [5, 40], at: 268, per: 25.5, w: 23 }] }, { R: 340, b: 47, z: 1.1, f: 230, trim: 34, dx: -10, e: 338, fold: 1 }] },
  'kordi-sofreh': { set: [{ R: 369, b: 28, z: 1.6, f: 240, whole: [369, 0, 240] }, { side: 0, b: 40, z: 1.4, f: 190, dx: 138, e: 312, whole: [312, 138, 190] }, { R: 430, b: 50, f: 250, trim: 42, fold: 1 }, { R: 326, b: 44, f: 190, e: 321, whole: [321, 0, 190], turn: [{ y: [12, 34.5], at: 390, per: 19.5, w: 19 }] }] },
  'ferdows-arab': { set: [{ R: 304, b: 68, f: 190, trim: 45, dx: -12 }, { R: 246, b: 102, z: .7, f: 230, dx: -150, turn: [{ y: [21, 84], at: 486, per: 81, w: 81 }] }, { R: 312, b: 66, f: 190, trim: 35, fold: 1, turn: [{ y: [22, 63], at: 346, per: 66, d: 36, r: 12.3, go: [16.5, -16.5] }] }, { R: 260, b: 88, z: .7, f: 190, dx: -80, e: 330 }, { R: 260, b: 88, z: .7, f: 190, dx: -80, e: 330, turn: [{ y: [13.4, 56.6], at: 487.5, per: 39, w: 35 }, { y: [62.5, 85.5], at: 416.25, per: 22.5, w: 22.5 }] }] },
  'baluch-prayer': { set: [{ R: 325, b: 49, f: 200, trim: 15.5 }, { R: 326, b: 50, f: 200, trim: 30, turn: [{ y: [25, 50], at: 391.7, per: 27 }] }, { R: 310, b: 64, f: 200, trim: 44.5 }, { R: 310.5, b: 60, f: 200, trim: 41, e: 307 }] },
  'baluch-bird': { set: [{ R: 275, b: 55, f: 198, trim: 44, foot: 0, dx: -211.5, e: 385.5, whole: [385.5, -211.5, 198, 22], turn: [{ y: [5, 46], at: 411, per: 39, w: 30 }] }, { R: 264, b: 70, f: 230, dx: -130, whole: [394, -130, 230] }, { R: 252, b: 64, f: 220, dx: -140, trim: 37, foot: 0 }, { R: 289, b: 57, f: 204, trim: 136, foot: 0, dx: -146.5, e: 382.5, whole: [382.5, -146.5, 204, 68], turn: [{ y: [6, 47], at: 358, per: 42, w: 38 }] }] },
  'saryk': { set: [{ R: 300, b: 75, f: 264, dx: -120 }, { R: 268, b: 60, f: 258, dx: -128, turn: [{ y: [10, 45], at: 468.7, per: 36, c: 27.5, r: 11.5 }] }, { R: 386, b: 53, z: 1.2, f: 140, dx: 83, fold: 1, turn: [{ y: [10, 50], at: 278, per: 18, w: 35, go: [18, -18] }] }, { R: 400, b: 70, f: 275 }] },
  'chodor': { set: [{ R: 279, b: 98, z: .7, f: 235, dx: -125, turn: [{ y: [27, 86], at: 591, per: 69, w: 52, go: [27, -27] }] }, { R: 301, b: 85, z: .8, f: 250, dx: -152, turn: [{ y: [20, 69.8], at: 610, per: 102, row: 1 }] }, { R: 287, b: 62, f: 250, dx: -125 }, { R: 250, b: 142, z: .55, f: 235, dx: -150 }] },
  'kizil-ayak': { as: [0, 1, 2, 3, 0, 2, 3], set: [{ R: 285, b: 84, z: .85, f: 240, dx: -132.5, e: 408.5, turn: [{ y: [15.2, 66.8], at: 509, per: 51, w: 48 }] }, { R: 304, b: 93, z: .8, f: 250, dx: -128 }, { frame: 'village', h: 480 }, { R: 455, b: 32, z: 1.4, f: 135, trim: 20, dx: 227 }, 0, { frame: 'village', h: 480, e: 396 }, { R: 455, b: 32, z: 1.4, f: 135, trim: 20, dx: 227 }] },
  /* carpets that bring their own border; the variants with a plan of their own in `set` or with a frame are drawn without one */
  'tree-of-life': { inset: 1, frame: 0 },
  'mihrab': { inset: 1, frame: 0 },
  'dokhtar-qazi': { inset: 1, frame: 0 },
  'yomut-kepse': { inset: 1, frame: 0 },
  'tekke-gol': { inset: 1, frame: 0 },
  'gabbeh-abrash': { inset: [1, 0, 1, 0], frame: 0, units: [1100, 1100, 1100, 1152] },
  'kashan-souf': { inset: [0, 0, 0, 1], frame: ['city', 'city', 'city', 0], L: [180, 180, 180, 165], W: [330, 330, 330, 350], units: [1100, 1255, 1100, 1100] },
  'tehran-vase': { inset: [1, 0, 0, 1], frame: 0, set: [0, { frame: 'city', h: 733, f: 344, e: 500, whole: 1 }, { R: 418, b: 92, z: .8, f: 230, wide: 185 }, 0] },
  'mashhad-amoghli': { inset: [0, 0, 1, 0], frame: 0, set: [{ R: 410, out: 410, b: 134, z: .7, f: 246 }, { R: 474, out: 474, b: 122, z: .75, f: 295 }, 0, { R: 357, out: 357, b: 126, z: .7, f: 210, turn: [{ y: [23, 97], at: 610, per: 67.5, c: 60.5, r: 18 }] }] },
  'kashan-goldan': { inset: [0, 0, 1, 0], frame: 0, set: [{ frame: 'city', h: 830, f: 270, dy: 135, e: 480 }, { frame: 'city', h: 830, f: 270, dy: 135, e: 440 }, 0, { frame: 'city', h: 830, f: 270, dy: 135, e: 520 }] },
  'kheshti': { inset: 1, frame: 0 },
  'khotan': { inset: 1, frame: 0 },
  'salor': { inset: 1, frame: 0 },
  'heriz': { inset: 1, frame: 0 },
  'kashan': { inset: 1, frame: 0 },
  'sickle-leaf': { inset: 1, frame: 0 },
  'joshaqani': { inset: 1, frame: 0 },
  'garden-carpets': { inset: 1, frame: 0 },
  'gonbadi': { inset: [1, 1, 0, 1, 1, 1], frame: [0, 0, 'city', 0, 0, 0] },
  'boteh': { inset: 1, frame: 0 },
  'qom-silk-book': { inset: 1, frame: 0 },
  /* whole pieces, drawn stitch by stitch or knot by knot; where the real ones have no border, or not on all sides, these have none either */
  'kelardasht': { inset: 1, frame: 0, units: 694, full: 1 },
  'sangsar': { inset: 1, frame: 0, units: 694, full: 1 },
  'borujerd': { inset: 1, frame: 0, units: 694, full: 1 },
  'qazvin': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'ilam': { inset: 1, frame: 0, units: 694, full: 1 },
  'baba-heydar': { inset: 1, frame: 0, units: 694, full: 1 },
  'kharaqan': { inset: 1, frame: 0, units: 694, full: 1 },
  'taleqan': { inset: 1, frame: 0, units: 694, full: 1 },
  'raviz': { inset: 1, frame: 0, units: 694, full: 1 },
  'herki': { inset: 1, frame: 0, units: 694, full: 1 },
  'kerman-arjmand': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'khorasan-classical': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'small-silk-kashan': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'caucasian-blossom': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'safavid-saph': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'audience-carpet': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'arabzadeh': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'safavid-multiple-medallion': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'aq-qoyunlu-tabriz': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'tabriz-javan': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'kuhdasht-kilim': { inset: 1, frame: 0, units: 694, full: 1 },
  'gilan-kilim': { inset: 1, frame: 0, units: 694, full: 1 },
  'kalat-palas': { inset: 1, frame: 0, units: 694, full: 1 },
  'shisheh-dermeh': { inset: 1, frame: 0, units: 694, full: 1 },
  'qashqai-jajim': { inset: 1, frame: 0, units: 694, full: 1 },
  'malband': { inset: 1, frame: 0, units: 694, full: 1 },
  'horse-cover': { inset: 1, frame: 0, units: 694, full: 1 },
  'bakhtiari-bags': { inset: 1, frame: 0, units: 694, full: 1 },
  'van-hakkari-kilim': { inset: 1, frame: 0, units: 694, full: 1 },
  'chehel-mashuleh': { inset: 1, frame: 0, units: 694, full: 1 },
  'ij-estahban': { inset: 1, frame: 0, units: 694, full: 1 },
  'afshar-bags': { inset: 1, frame: 0, units: 694, full: 1 },
  'varamin-bags': { inset: 1, frame: 0, units: 694, full: 1 },
  'turkmen-tent-band': { inset: 1, frame: 0, units: 694, full: 1 },
  'julkhyr': { inset: [1, 0, 0, 1], frame: 0, units: [694, 760, 760, 694], full: 1 },
  'kermanshah-namad': { inset: 1, frame: 0, units: 694, full: 1 },
  'turkmen-namad': { inset: 1, frame: 0, units: 694, full: 1 },
  'gol-barjasteh': { inset: 1, frame: 0, units: 694, full: 1 },
  'ehrami': { inset: 1, frame: 0, units: 694, full: 1 },
  'sofreh-ardi-qaen': { inset: 1, frame: 0, units: 694, full: 1 },
  /* iran-1 */
  'isfahan-haghighi': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'isfahan-ahmad': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'isfahan-davari': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'nain-habibian': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'kashan-dabir': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'kashan-manchester': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'kerman-shawl': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'kerman-american': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'safavid-hunting': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'kerman-pictorial': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'dervish-portrait': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'judaic-persian': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  /* iran-2 */
  'darreh-shuri': { inset: 1, frame: 0, units: 694, full: 1 },
  'amaleh': { inset: 1, frame: 0, units: 694, full: 1 },
  'shesh-boluki': { inset: 1, frame: 0, units: 694, full: 1 },
  'arab-jinni': { inset: 1, frame: 0, units: 694, full: 1 },
  'baharlu': { inset: 1, frame: 0, units: 694, full: 1 },
  'abadeh': { inset: 1, frame: 0, units: 694, full: 1 },
  'chaleshtor': { inset: 1, frame: 0, units: 694, full: 1 },
  'saman': { inset: 1, frame: 0, units: 694, full: 1 },
  'boldaji': { inset: 1, frame: 0, units: 694, full: 1 },
  'bakhtiari-khan': { inset: 1, frame: 0, units: 694, full: 1 },
  'safi-khani': { inset: 1, frame: 0, units: 694, full: 1 },
  /* iran-3 */
  'haji-jalili': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'tabriz-benlian': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'tabriz-pictorial': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'ahar': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'mehraban': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'ardabil': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'hamadan': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'bibikabad': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'dargazin': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
  'borchalu': { fuzz: 1, inset: 1, frame: 0, units: 694, full: 1 },
};
/* single carpets that their code draws whole by itself, border and all, though the rest of the design has another plan (number of the picture) */
const sheet = new Set(`hamadan-shahrbaf-5 kurdistan-old-1 kurdistan-old-3 kurdistan-old-5 kurdistan-old-6 sauj-bulagh-5 sarab-3 sarab-5 silk-heriz-1 silk-heriz-2 silk-heriz-3 silk-heriz-5
  mahal-5 sultanabad-5 ziegler-5 arab-khamseh-5 firuzabad-5 khamseh-5 luri-fars-5 nazem-5 neyriz-5 shekarlu-5 birjand-5 kizil-ayak-5 kordi-sofreh-5 mud-5
  tehran-vase-5 mashhad-amoghli-5 kizil-ayak-3 kizil-ayak-4 ferdows-arab-4 bijar-hexagon-5 bashir-clouds-5`.split(/\s+/));
/* the carpets of src/real/, each by its number */
const real = {
  'saraband-6': { bare: 1, full: 1, exact: 5000, ratio: 1.422, knot: 1, trim: { ends: [20 / 960, 20 / 960], web: [22 / 960, 22 / 960], side: 10 / 675, margin: 10 / 675 } },
  'abadeh-4': { bare: 1, full: 1, knot: 1, exact: 1100, ratio: 1.3482 },
  'abadeh-5': { care: 1, bare: 1, full: 1, knot: 1, exact: 1100, ratio: 1.3482, mesh: .3, grain: 2.2, wool: { cm: [192, 147], ends: [15 / 1150, 24 / 1150], web: [20.5 / 1150, 29.5 / 1150], margin: 3.4 / 853, cord: 8.4 / 853, rows: 1110, across: 844, strands: 7, deep: 1.1, shine: .6, yarn: ['cw', 'c', 'w'], sure: 'DkS' } },
  'kashan-manchester-3': { care: 1, bare: 1, full: 1, knot: 1, exact: 882, ratio: 1.5583, abrash: .55, wool: { cm: [200.7, 129.5], ends: [7 / 938, 7 / 938], side: 3 / 566, web: [8.2 / 938, 8.2 / 938], margin: 3 / 566, cord: 2.4 / 566, rows: 1316, across: 845, strands: 5, deep: .8, shine: 1, yarn: ['c', 'c', 'w'], sure: 'kS' } },
};
import { wool } from './wool.js';
/* care: 1 on the line of a carpet above: it was made with care after one real carpet, design first and then its cloth. Only these have a cloth of their own (wool.js,
   unless their line says it itself), and with it all that the page does with cloth: surfaces, lamp, turning, ruler, sample. All others stay as they were */
export const careful = (id, v) => !!real[`${id}-${v + 1}`]?.care;
export function plan(id, sch, v) {
  const p = laid(id, sch, v);
  if (!p.care) return p;
  p.wool ||= woolOf(id, sch, v);
  p.abrash ??= p.wool.abrash;
  p.mesh ??= p.wool.cloth ? .25 : Math.min(1, .35 + p.wool.deep * .4);
  return p;
}
/* what is known of the cloth of any carpet, also of those that do not wear it: for the page that explains cloths */
export function woolOf(id, sch, v) {
  const p = laid(id, sch, v);
  return p.wool || (w => w && p.trim ? Object.assign(w, p.trim) : w)(wool(id, v + 1, p.ratio));
}
function laid(id, sch, v) {
  const r = real[`${id}-${v + 1}`];
  if (r) return { ...r };
  if (sheet.has(`${id}-${v + 1}`)) return { inset: 1, frame: 0, units: 694, full: 1, L: 168, W: 381 };
  const s = school[(sch || '').replace(/-?\d+$/, '')] || school.other, p = { ...s, ...own[id] };
  for (const k in p) if (Array.isArray(p[k])) p[k] = v < p[k].length ? p[k][v] : s[k];
  if (p.exact) delete p.units;
  return p;
}
