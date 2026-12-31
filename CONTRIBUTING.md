# Help it grow

Every correction counts, also a single word. You need not know how to program: [open an issue](https://github.com/orapom/persian-carpets/issues), in English or Persian, and tell us what is wrong and where you read it.

What you give becomes CC0 like the rest: free for everyone, for anything. So write in your own words, and do not send photographs or texts that belong to others. A link to them is fine.

<div dir="rtl">

هر اصلاحی، حتی یک واژه، ارزش دارد و به برنامه‌نویسی نیازی نیست: [یک گزارش بنویسید](https://github.com/orapom/persian-carpets/issues)، به فارسی یا انگلیسی، و بگویید چه چیزی نادرست است و درستش را کجا خوانده‌اید. آنچه می‌فرستید مانند بقیه با CC0 برای همه آزاد می‌شود؛ پس به زبان خودتان بنویسید و عکس یا متن دیگران را نفرستید. پیوند به آن‌ها خوب است.

</div>

To draw or change a carpet, read [How it works](docs/HOW-IT-WORKS.md) and [Keeping the quality](docs/QUALITY.md) first.

## Correct a fact, add a source

The texts are in [`types.json`](types.json), one entry for every type; the words are in [`glossary.json`](glossary.json). Change the entry, add the page or book to its `sources`, and run

```sh
python3 tools/build.py
```

It writes all pages anew. Do not edit `types/*.md`, `GALLERY.md`, `GLOSSARY.md`, `palettes/`, `page/data/`, `index.html` or the csv files by hand; they are made from the json files.

- Two sources are better than one, and a museum or a book is better than a shop.
- If good sources disagree, say so in one sentence.
- Leave out what you could not establish. An empty field is honest.
- Be neutral about peoples and borders.

## Add a type

Add an entry to `types.json`; [metadata/SCHEMA.md](metadata/SCHEMA.md) explains the fields. It should be a type that weavers, scholars or museums know, not a trade label alone. Look first whether it is there under another name. Then `python3 tools/build.py`. If a design here shows the type, link the two in `metadata/links.json`. To give the type its place in the row of its region on the page, add its id to `order` in `metadata/page.json`; without that it comes last.

## Add a design

You need Python 3.9 or later with Pillow, and Chrome. No Node, no packages.

A design is one entry in a file of `src/designs/`:

```js
import { D, T, field, four, grid, cell, palmette, rosette, under } from '../loom.js';

const designs = {};
{
designs['little-stars'] = {
  fa: 'ستاره‌های ریز', en: 'Little stars', from: 'Tabriz', type: 'tabriz',   // type: an id of types.json
  tone: ['red', 'blue', 'ivory', 'green'],          // the colour name of each variant: one, or as many as you like
  dyes: [                                           // one pot for each variant
    { k: '#19070C', f: '#6E0C1C', g: '#A01426', t: '#B52638', u: '#860E1E', d: '#111F4A',
      a: '#E3BF85', b: '#1D3A74', c: '#5E93B4', s: '#B9A05E', t2: '#4E7A62', i: '#F6E8CB' },
    // … three more
  ],
  *draw(g, w, h, p, o) {                            // canvas context, size in units, dyes, options
    const { cx, cy, v } = o;                        // centre and variant, counted from 0
    g.fillStyle = p.g;
    g.fillRect(0, 0, w, h);
    under(g, 0, 0, w, h, p);                        // shadowy sprigs in the ground
    yield;                                          // stop now and then
    const star = cell(60, 60, g => rosette(g, 0, 0, 22, 8, p, 0, v));
    for (const [i, j, x, y] of grid(cx, cy, w, h, 70, 70)) star.lay(g, x, y);
    yield;
  },
};
}
export default designs;
```

- If the design follows real carpets, add `like: [...]`: for each variant the page about that carpet, or `null`. Never copy a carpet stroke by stroke, and write “drawn after”.
- Draw a real type, after its description. Fantasies are lovely, but here people come to learn.
- Set everything out from `cx, cy`, and cover all of `w`×`h`. The longer side is about 1100 units.
- What the letters of a dye pot mean stands at the top of `src/loom.js`, and so do the helpers.
- The variants of a design should differ in drawing, not only in colour.
- Woven writing can stand in a table at the top of the file, `WOVEN['name'] = { d, w, h }`: the outline as an SVG path and its size.

Then

```sh
mkdir -p empty && python3 tools/import.py empty             # adds an unfinished entry to carpets.json: fill it in
python3 tools/draw.py --id little-stars --size 1440x960     # a quick look, into out/
python3 tools/draw.py --all                                 # the real pictures, then all pages
python3 tools/check.py
```

If the drawing needs another border or distance, add a line to `src/compose.js`. `python3 tools/qa.py` finds empty, black and doubled pictures. Look at the carpet as a whole and at full size. Does it have a centre? Do the edges close? Would you put it on your floor?
