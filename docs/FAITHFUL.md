# A carpet after a real one, in five to ten rounds

From January 2027 on, a carpet that follows a real one is to be as near to it as code can come: proportions, plan, figures, colours, texture. This page says how. The rules in [QUALITY.md](QUALITY.md) hold as well.

## The rounds

At least five for every carpet, and up to ten as long as the judge still finds a large fault.

1. **Weave.** One worker studies the photographs, measures, and draws.
2. **Judge.** Another one, who did not draw it, lays our carpet beside the real one, whole and in a dozen close cuts, measures, and writes down every fault with its place and size, the largest first, a score from 0 to 100, and the number of large faults: those one sees within a minute.
3. **Mend.** The next round begins with that list. What was good stays.

A carpet is ready when no large fault is left, after the fifth round at the earliest and the tenth at the latest. What is still poorer then is said openly. The owner sees the real one, our earlier carpet if there is one, and the new one side by side before it is published.

## How to measure

- Collect every photograph of the real carpet, the largest there is: whole, close, and the back. They stay out of this repository; the carpet's page is linked.
- Count the knots on the back, or on one figure of known size. Straighten the whole view to one pixel a knot. From then on, places and sizes are read off.
- Measure the proportions. A carpet of 204 by 142 cm is drawn as 1.44 to 1.
- Find the symmetry first: half, quarter, none, and where the weaver broke it.
- Look at the edges: fringes, flat-woven ends, cords along the sides. They belong to the carpet and are drawn as they are; a carpet without them has none.
- Take colours from daylight close-ups, with the share of each. Most of the surface is in the quiet dyes.
- List the stripes of the border with their widths and their repeats.

## How to draw

Border first, then the outline of the field and the large figures, then the small ones at their places, and texture from the start. Enlarge every figure four times before drawing it. Draw it yourself, by rows of knots or by curves: no program turns a photograph into data here. Fill nothing with figures that the real one does not have.

## Where it stands in the code

- `src/real/ID-N.js`: one file for each carpet, with `tone`, `dyes`, `like` (the page of the real one), `draw` for the wool and `edge` for fringes, flat ends and cords.
- `src/knots.js`: tools for drawing knot by knot. New ones may be added; those that are there do not change.
- The design's file in `src/designs/` takes it in with one line, `add(designs, 'ID', N, …)`.
- `src/compose.js`, table `real`: its plan (`bare`: the drawing has its own true edge) and `ratio`, length to width with the fringes. `carpets.json` names the same `ratio` with the variant.
- The page stands these carpets upright, as they hang in the photograph, so `draw` and `edge` must work for a sheet higher than wide as well as for one that lies. From very near, a knot keeps its edge: enlarge a small sheet of knots without smoothing once a knot is wider than about six pixels.
- `python3 tools/draw.py --id ID-N --size 1440` for a trial; the height follows from the ratio.

The new carpet is a further variant; the older one stays beside it.
