# How it works

A carpet here is a program. No image model draws anything: the same code gives the same carpet, knot for knot, every time.

## From an idea to a page

1. **Type.** `types.json` describes a kind of carpet that weavers, scholars or museums know, with sources.
2. **Design.** One entry in `src/designs/<school>.js`: names, dye pots (`dyes`) and a generator `draw` that paints the cartoon.
   Each dye pot is one variant, and each variant is one carpet: `heriz-3` is the third variant of `heriz`.
3. **Plan.** `src/compose.js` says how the design becomes a finished carpet: how much of it is seen and which border goes round it.
4. **Loom.** `src/loom.js` holds the helpers (flowers, grids, colours, borders). Its `weave` ties the cartoon knot by knot.
5. **Pictures.** `tools/draw.py` runs all this in Chrome and saves three pictures of each carpet:

   | Folder | Size | Used for |
   | --- | --- | --- |
   | `images/<design>/` | 3840×2560 | this repository, and other projects |
   | `images/small/` | 720×480 | the gallery here |
   | `images/wall/` | a near piece | ready backgrounds |

6. **Pages.** `tools/build.py` writes everything that is made from data: `types/`, `GALLERY.md`, `GLOSSARY.md`, `palettes/`, the csv files, `page/data/` and `index.html`.

## What is edited, and what is made

| Edit these | Never edit these, they are made |
| --- | --- |
| `types.json`, `glossary.json`, `carpets.json` | `types/*.md`, `GALLERY.md`, `GLOSSARY.md`, `*.csv`, `palettes/` |
| `src/`, `page/*.js`, `page/style.css`, `tools/` | `index.html` (from `tools/page.html`), `page/data/` |
| `metadata/` | `images/` (from `src/`, with `tools/draw.py`) |

## The tools

```sh
python3 tools/draw.py --id heriz-3 --size 1440x960   # a trial, into out/
python3 tools/draw.py --id heriz-3 --png              # a close look at full size, into out/
python3 tools/draw.py --id heriz-3 --force           # the real pictures again, after a change
python3 tools/draw.py --all                          # only what is missing
python3 tools/cut.py heriz-3                         # the near piece, for carpets named in MIDDLE in page/page.js
python3 tools/build.py                               # all pages and tables
python3 tools/qa.py heriz-3                          # empty, black, doubled or damaged pictures
python3 tools/check.py                               # everything; must be clean before a commit
```

## The page

`index.html` with `page/` is a page without a server or a framework. To see it, run `python3 -m http.server` here and open the address it names.

- The page shows no pictures. Every carpet on it is woven in the browser by `page/draw.js`, with the same designs, at the size it is seen. Until it is ready one sees the colour of its ground. Only a browser that cannot weave gets the pictures.
- The list shows near pieces. The switch “Whole carpets” shows whole ones; it is off at first. It lies in a bar above the newest carpets, beside the choice of cloth (its own, the older cloth, a plain one, none), comes along under the head and shares one line with the filters in the list.
- An opened carpet is always shown whole. It can be zoomed until single strands of wool are seen: `page/near.js` draws them on the graphics card. Without one, zooming ends where the pixels would show.
- Carpets made the careful way ([FAITHFUL.md](FAITHFUL.md)) have a cloth of their own: `care: 1` on their line in `real` of `src/compose.js`, with their density, strands, pile and sheen beside it. Only these open with a ruler, a lamp, turning and leaning, a sample of their cloth (`page/cloth.js`) and the page of cloths (`textures.html`, `page/cloths.js`). `src/wool.js` holds what is known of the cloth of every type.
- All others wear the older cloth; `page/near0.js` is its near view and does not change with `page/near.js`.
- Carpets lie on their side, unless their figures would lie too: those in `STAND` in `page/page.js`, and all that follow a real carpet, stand upright.
- With whole carpets on, each row is as high as it must be for its carpets, whatever their proportions, to fill it.
- A download is woven at that moment too, in the size, format and cloth the reader picks. Beside it is a link to the code of that carpet.
- The head of a page is a carpet spread under the words, on phones too: soft beneath them, clear below.
- Language, day or night and the switch are remembered on the device.

The site is the branch `gh-pages`, built with `python3 tools/build.py --site DIR`. It has no large pictures.
