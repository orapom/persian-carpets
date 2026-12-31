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
     whole  how far from the middle a figure may stand, so that none is cut by the border; or 1, if only whole figures may be set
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
  'khesti-garden': { units: [1100, 900, 1300, 760], set: [0, 0, 0, 0, { frame: 'city', z: .7, e: 282, f: 168 }] },
  'heris-star': { units: [1180, 1120, 1300, 1220, 690], frame: 'village' },
  'old-city': { units: [1100, 1060, 1160, 690] },
  /* seen from nearer: a smaller part of an endless field, which ends evenly at the border */
  'khotan-fret': { set: { frame: 'city', z: .93, e: 248, f: 140 } },
  'salor-rows': { set: { frame: 'city', z: .786, e: 240, f: 138, dy: 46 } },
  'sickle-mirrored': { set: { frame: 'city', z: .786, e: 264, f: 154, dy: 8 } },
  'joshaqani-shrubs': { set: { frame: 'city', z: 1.04, e: 222, f: 120, dy: 40 } },

  'isfahan-spirals': { L: 190 },
  'kashan-medallion': { exact: [940, 980, 904, 958], L: 165 },
  'kashan-mohtasham': { exact: [944, 976, 988, 936], L: 165 },
  'nain-silk': { exact: [1000, 1000, 1012, 960], L: [152, 175, 150, 170] },
  'mashhad-cochineal': { exact: [980, 936, 1028, 956], L: 165 },
  'farahan-sarouk': { exact: [940, 964, 932, 980], L: 165 },
  'ardabil-sun': { exact: [1040, 1040, 1040, 1160], L: 165 },
  'polonaise-silk': { frame: 'slim' },

  'chahar-bagh': { frame: 'slim' },
  'gonbad': { frame: 'slim' },
  'zell-e-soltan': { frame: 'city' },
  'boteh-jeghe': { frame: 'city' },
  'mina-khani': { frame: 'city' },
  'joshaqan': { frame: 'city' },
  'gol-farang': { frame: 'city' },
  'cypress-willow': { frame: 'city' },
  'shekargah': { frame: 'city' },

  'qashqai-diamonds': { frame: 'village' },

  'senneh-kilim': { W: [400, 345, 345, 400], units: [1100, 1100, 1100, 1010], fold: [0, 0, 0, 1] },
  'jajim-stripes': { frame: 0 },

  'hall-two-medallions': { units: 970, shift: [-229, -249, -249, -238], L: 165 },
  'herat-palmettes': { units: 690 },
  'yazd-open-field': { exact: [744, 772, 784, 732], L: 150 },

  'tabriz-sarv-kaj': { units: [1350, 1100, 1100, 1100] },
  'nain-shesh-la': { exact: [920, 840, 980, 880] },
  'qom-derakhti': { units: 1470 },
  'gorevan-star': { exact: [1020, 1024, 1026, 700] },
  'serapi-anchor': { exact: [1050, 1050, 1050, 736] },
  'farahan-moon': { exact: [1006, 1006, 1100, 1100] },
  'bibibaff-shield': { exact: [1022, 1030, 1040, 1034] },
  'kashkuli-hezargol': { exact: [1040, 1100, 1040, 1100] },

  'sarab': { set: [{ side: 0, b: 119, e: 400 }, { side: 0, b: 127, e: 560 }, { side: 0, b: 125, e: 625 }, { side: 0, b: 140, e: 450 }] },
  'qaradagh': { set: [{ side: 0, b: 130, e: 384 }, { side: 0, b: 114, e: 449 }, { side: 0, b: 122, z: .55, e: 312 }, { side: 0, b: 141, z: .6, e: 356 }] },
  'verneh': { set: [{ frame: 'village', e: 615 }, { side: 0, b: 99, e: 452 }, { side: 0, b: 88 }, { side: 0, b: 115, e: 406 }] },
  'takab-afshar': { set: [{ side: 0, b: 122 }, { side: 0, b: 122, dx: 134.4, e: 540 }, { side: 0, b: 121, dx: 292, e: 590 }, { side: 0, b: 122, e: 550 }] },
  'mazlaghan': { set: [{ side: 0, b: 107, e: 700 }, { side: 0, b: 115, e: 700 }, { side: 0, b: 127, e: 700 }, { side: 0, b: 117, e: 700 }] },
  'hamadan-shahrbaf': { set: [{ side: 0, b: 122, e: 418 }, { side: 0, b: 104, e: 585 }, { side: 0, b: 122, e: 580 }, { side: 0, b: 127, e: 440 }] },
  'jozan': { set: [{ side: 0, b: 118, e: 530 }, { side: 0, b: 119, e: 610 }, { side: 0, b: 112, e: 610 }, { side: 0, b: 115, e: 600 }] },
  'kurdistan-old': { set: [{ side: 0, b: 150, e: 452 }, { side: 0, b: 133, z: .5, e: 323 }, { side: 0, b: 143, e: 420, f: 212, dy: -10 }, { side: 0, b: 125, e: 532 }] },
  'sauj-bulagh': { set: [{ side: 0, b: 125 }, { side: 0, b: 159, e: 463 }, { side: 0, b: 109, e: 550, dx: -13, fold: -1 }, { side: 0, b: 85, e: 500 }] },
  'silk-heriz': { set: [{ side: 0, b: 118, e: 395 }, { side: 0, b: 92, e: 640 }, { side: 0, b: 115, dx: -70, e: 610 }, { side: 0, b: 142, e: 610 }] },
  'mahal': { set: [{ R: 320, b: 112, z: .8, f: 280, dx: -166 }, { R: 351, b: 111, z: .8, f: 290, dx: -149 }, { R: 347, b: 81, z: .9, f: 300, dx: -180 }, { R: 358, b: 91, z: .7, f: 255, fold: 1 }] },
  'sultanabad': { set: [{ R: 357, b: 100, z: .75, f: 190, fold: 1 }, { R: 346, b: 84, f: 280, dx: -150 }, { R: 362, b: 63, f: 240, fold: 1 }, { R: 334, b: 102, z: .8, f: 270, dx: -150 }] },
  'ziegler': { set: [{ R: 339, b: 102, z: .8, f: 280, dx: -146 }, { R: 327, b: 104, z: .8, f: 280, dx: -150 }, { R: 351, b: 104, z: .75, f: 250, fold: 1 }, { R: 277, b: 107, z: .6, f: 190, fold: 1 }] },
  'saraband': { set: [{ R: 311, b: 150, z: .6, f: 280, dx: -154 }, { R: 242, b: 159, z: .55, f: 270, dx: -206 }, { R: 304, b: 141, z: .6, f: 270, dx: -145 }, { side: 162, b: 85, f: 120, dx: 20, e: 222 }] },
  'kashan-silk': { set: [{ R: 298, b: 112, z: .6, f: 190, fold: 1 }, { R: 304, b: 162, z: .5, f: 200, fold: 1 }, { R: 358, b: 123, z: .6, f: 230 }, { R: 351, b: 120, z: .6, f: 255, fold: 1 }] },
  'vist': { set: [{ R: 447, b: 74, f: 260, fold: 1 }, { R: 709, b: 124, z: .65, f: 230, dx: 250 }, { side: 170, b: 64, z: 1.3, f: 133, dx: -88, e: 244 }, { R: 324, b: 87, z: .7, f: 235, fold: 1 }] },
  'qom-jamshidi': { set: [{ R: 353, b: 93, z: .8, f: 250, fold: 1 }, { R: 361, b: 107, z: .7, f: 255, fold: 1 }, { R: 361, b: 109, z: .6, f: 235, fold: 1 }, { R: 356, b: 125, z: .6, f: 255, fold: 1 }] },
  'tuyserkan': { set: [{ R: 350, b: 100, z: .7, f: 240, fold: 1 }, { R: 322, b: 107, z: .65, f: 225, fold: 1 }, { R: 351, b: 95, z: .6, f: 255, fold: 1 }, { R: 350, b: 110, z: .6, f: 262, fold: 1 }] },
  'enjelas': { set: [{ R: 336, b: 100, z: .7, f: 230, fold: 1 }, { R: 322, b: 107, z: .65, f: 230, fold: 1 }, { R: 314, b: 116, z: .65, f: 210, fold: 1 }, { R: 343, b: 93, z: .75, f: 245, fold: 1 }] },
  'mehraban-hamadan': { set: [{ R: 363.5, b: 99, z: .8, f: 213, fold: -1, e: 388 }, { side: 160, b: 80, z: .75, f: 130 }, { R: 347, b: 110, z: .65, f: 240, fold: 1 }, { R: 342, b: 113, z: .6, f: 230, fold: 1 }] },
  'nazem': { set: [{ frame: 'slim', h: 656, dx: -79, e: 492 }, { R: 271, b: 43, f: 190, trim: 50, foot: 0, fold: 1 }, { frame: 'slim', h: 656, dx: -79, e: 492 }, { frame: 'slim', h: 656, dx: -79, e: 492 }] },
  'qashqai-emblem': { set: [{ side: 0, b: 48, e: 530 }, { side: 0, b: 69 }, { side: 0, b: 43 }, { side: 0, b: 44 }] },
  'shekarlu': { set: [{ side: 0, b: 64 }, { side: 0, b: 53 }, { side: 0, b: 64 }, { side: 0, b: 62, e: 440, per: 310.8 }] },
  'firuzabad': { set: [{ frame: 'slim', h: 656, dx: -95, e: 508 }, { side: 0, b: 59, dx: -75 }, { side: 0, b: 48, f: 139, dy: -179, dx: 0, e: 250 }, { side: 0, b: 38 }] },
  'khamseh': { set: [{ side: 0, b: 62 }, { side: 0, b: 48, dx: 244 }, { side: 0, b: 48, f: 300 }, { side: 0, b: 56, f: 225 }] },
  'arab-khamseh': { set: [{ side: 0, b: 49, e: 491 }, { side: 0, b: 59, e: 570 }, { side: 0, b: 54, e: 563 }, { side: 0, b: 68 }] },
  'shiraz': { set: [{ side: 0, b: 52, e: 466, f: 305 }, { side: 0, b: 47 }, { side: 0, b: 48, e: 524 }, { side: 0, b: 43 }] },
  'neyriz': { set: [{ frame: 'village', h: 680, e: 488 }, { side: 0, b: 58 }, { side: 0, b: 50, h: 500, dx: 242, e: 330 }, { frame: 'village', h: 640, dx: 17, e: 452 }] },
  'luri-fars': { set: [{ side: 0, b: 49, h: 500, e: 360 }, { side: 0, b: 51, h: 540, e: 350 }, { side: 0, b: 63, h: 540, e: 354 }, { side: 0, b: 53, f: 254, dx: 8, e: 396, whole: 350 }] },
  'lion-gabbeh': { set: [{ side: 0, b: 28, h: 500, z: 1.4, dx: -22, e: 364 }, { side: 0, b: 32, h: 330, dx: 275 }, { side: 0, b: 48, h: 380, dx: 273 }, { side: 0, b: 32, z: 1.4 }] },
  'birjand': { set: [{ R: 361, b: 102, z: .7, f: 240, fold: 1, per: 104 }, { R: 352, b: 94, z: .75, f: 245, fold: 1 }, { R: 262, b: 143, z: .55, f: 204, dx: -78, per: 144 }, { R: 362, b: 110, z: .65, f: 245, fold: 1 }] },
  'mud': { set: [{ R: 360, b: 109, z: .65, f: 235, fold: 1, per: 92 }, { R: 343, b: 127, z: .55, f: 220, fold: 1, per: 108 }, { R: 359, b: 109, z: .65, f: 250, fold: 1 }, { R: 267, b: 130, z: .55, f: 195, dx: -84, per: 104 }] },
  'gonabad': { set: [{ R: 316, b: 47, z: 1.2, f: 205, fold: 1 }, { R: 287, b: 76, f: 288, dx: -234 }, { R: 337, b: 50, z: 1.2, f: 146, dx: 82, fold: 1 }, { R: 340, b: 47, z: 1.1, f: 230, trim: 34, dx: -10, e: 338, fold: 1 }] },
  'kordi-sofreh': { set: [{ R: 369, b: 28, z: 1.6, f: 240 }, { side: 0, b: 40, z: 1.4, f: 190, dx: 138, e: 312 }, { R: 430, b: 50, f: 250, trim: 42, fold: 1 }, { R: 313, b: 57, f: 171, e: 303, dx: -3 }] },
  'ferdows-arab': { set: [{ R: 304, b: 68, f: 190, trim: 45, dx: -12 }, { R: 246, b: 102, z: .7, f: 230, dx: -150 }, { R: 312, b: 66, f: 190, trim: 35, fold: 1 }, { R: 260, b: 88, z: .7, f: 190, dx: -80, e: 330 }] },
  'baluch-prayer': { set: [{ R: 325, b: 49, f: 200, trim: 15.5 }, { R: 326, b: 50, f: 200, trim: 30 }, { R: 310, b: 64, f: 200, trim: 44.5 }, { R: 310.5, b: 60, f: 200, trim: 41, e: 307 }] },
  'baluch-bird': { set: [{ R: 275, b: 55, f: 198, trim: 44, foot: 0, dx: -211.5, e: 385.5 }, { R: 264, b: 70, f: 230, dx: -130 }, { R: 252, b: 64, f: 220, dx: -140 }, { R: 289, b: 57, f: 204, trim: 136, foot: 0, dx: -146.5, e: 382.5 }] },
  'saryk': { set: [{ R: 300, b: 75, f: 264, dx: -120 }, { R: 268, b: 60, f: 258, dx: -128 }, { R: 386, b: 53, z: 1.2, f: 140, dx: 83, fold: 1 }, { R: 400, b: 70, f: 275 }] },
  'chodor': { set: [{ R: 279, b: 98, z: .7, f: 235, dx: -125 }, { R: 301, b: 85, z: .8, f: 250, dx: -152 }, { R: 287, b: 62, f: 250, dx: -125 }, { R: 250, b: 142, z: .55, f: 235, dx: -150 }] },
  'kizil-ayak': { set: [{ R: 285, b: 84, z: .85, f: 240, dx: -132.5, e: 408.5 }, { R: 304, b: 93, z: .8, f: 250, dx: -128 }, { frame: 'village', h: 480 }, { R: 455, b: 32, z: 1.4, f: 135, trim: 20, dx: 227 }] },
  /* carpets that bring their own border; the variants with a plan of their own in `set` or with a frame are drawn without one */
  'tree-of-life': { inset: 1, frame: 0 },
  'mihrab': { inset: 1, frame: 0 },
  'dokhtar-qazi': { inset: 1, frame: 0 },
  'yomut-kepse': { inset: 1, frame: 0 },
  'tekke-gol': { inset: 1, frame: 0 },
  'gabbeh-abrash': { inset: [1, 0, 1, 0], frame: 0, units: [1100, 1100, 1100, 1152] },
  'kashan-souf': { inset: [0, 0, 0, 1], frame: ['city', 'city', 'city', 0], L: [180, 180, 180, 165], W: [330, 330, 330, 350] },
  'tehran-vase': { inset: [1, 0, 0, 1], frame: 0, set: [0, { frame: 'city', h: 733, f: 344, e: 500, whole: 1 }, { R: 418, b: 92, z: .8, f: 230, wide: 185 }, 0] },
  'mashhad-amoghli': { inset: [0, 0, 1, 0], frame: 0, set: [{ R: 410, out: 410, b: 134, z: .7, f: 246 }, { R: 474, out: 474, b: 122, z: .75, f: 295 }, 0, { R: 357, out: 357, b: 126, z: .7, f: 210 }] },
  'kashan-goldan': { inset: [0, 0, 1, 0], frame: 0, set: [{ frame: 'city', h: 830, f: 270, dy: 135, e: 480 }, { frame: 'city', h: 830, f: 270, dy: 135, e: 440 }, 0, { frame: 'city', h: 830, f: 270, dy: 135, e: 520 }] },
  'kheshti': { inset: 1, frame: 0 },
  'khotan': { inset: 1, frame: 0 },
  'salor': { inset: 1, frame: 0 },
  'heriz': { inset: 1, frame: 0 },
  'kashan': { inset: 1, frame: 0 },
  'sickle-leaf': { inset: 1, frame: 0 },
  'joshaqani': { inset: 1, frame: 0 },
  'garden-carpets': { inset: 1, frame: 0 },
  'gonbadi': { inset: 1, frame: 0 },
  'boteh': { inset: 1, frame: 0 },
  'qom-silk-book': { inset: 1, frame: 0 },
  /* whole pieces, drawn stitch by stitch or knot by knot; where the real ones have no border, or not on all sides, these have none either */
  'kelardasht': { inset: 1, frame: 0, units: 694, full: 1 },
  'sangsar': { inset: 1, frame: 0, units: 694, full: 1 },
  'borujerd': { inset: 1, frame: 0, units: 694, full: 1 },
  'qazvin': { inset: 1, frame: 0, units: 694, full: 1 },
  'ilam': { inset: 1, frame: 0, units: 694, full: 1 },
  'baba-heydar': { inset: 1, frame: 0, units: 694, full: 1 },
  'kharaqan': { inset: 1, frame: 0, units: 694, full: 1 },
  'taleqan': { inset: 1, frame: 0, units: 694, full: 1 },
  'raviz': { inset: 1, frame: 0, units: 694, full: 1 },
  'herki': { inset: 1, frame: 0, units: 694, full: 1 },
  'kerman-arjmand': { inset: 1, frame: 0, units: 694, full: 1 },
  'khorasan-classical': { inset: 1, frame: 0, units: 694, full: 1 },
  'small-silk-kashan': { inset: 1, frame: 0, units: 694, full: 1 },
  'caucasian-blossom': { inset: 1, frame: 0, units: 694, full: 1 },
  'safavid-saph': { inset: 1, frame: 0, units: 694, full: 1 },
  'audience-carpet': { inset: 1, frame: 0, units: 694, full: 1 },
  'arabzadeh': { inset: 1, frame: 0, units: 694, full: 1 },
  'safavid-multiple-medallion': { inset: 1, frame: 0, units: 694, full: 1 },
  'aq-qoyunlu-tabriz': { inset: 1, frame: 0, units: 694, full: 1 },
  'tabriz-javan': { inset: 1, frame: 0, units: 694, full: 1 },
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
  'julkhyr': { inset: 1, frame: 0, units: 694, full: 1 },
  'kermanshah-namad': { inset: 1, frame: 0, units: 694, full: 1 },
  'turkmen-namad': { inset: 1, frame: 0, units: 694, full: 1 },
  'gol-barjasteh': { inset: 1, frame: 0, units: 694, full: 1 },
  'ehrami': { inset: 1, frame: 0, units: 694, full: 1 },
  'sofreh-ardi-qaen': { inset: 1, frame: 0, units: 694, full: 1 },
};
export function plan(id, sch, v) {
  const s = school[(sch || '').replace(/-?\d+$/, '')] || school.other, p = { ...s, ...own[id] };
  for (const k in p) if (Array.isArray(p[k])) p[k] = v < p[k].length ? p[k][v] : s[k];
  if (p.exact) delete p.units;
  return p;
}
