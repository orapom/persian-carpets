# Keeping the quality

Every rule here comes from a mistake that was made once.

## Fine drawing

- **No coarse grid.** Do not round flowers, stems or outlines to steps larger than a knot. They turn into blocks at full size and look like a small picture blown up.
  Steps belong only where the real weave has them: kilims, soumak, and tribal motifs that are stepped by nature.
- **Never enlarge a finished motif.** `cell` prepares a motif at the present scale. If it is laid larger afterwards, it is blurred.
  Set the scale first with `zoom(k * S)`, prepare it, and set it back (see `near` in `src/designs/west.js`).
- **A `cell` holds the whole motif**, with its leaves. If it is too small, leaves are sliced off in a straight line.
- **A figure made of knots stands on whole knots.** Half a knot blurs it.
- **Edges run one pixel at 3840**, near or far. Do not set `fuzz` without a reason.
- **A sharp small picture proves nothing.** Look at `images/<design>/` at 100 %, in the middle, in a corner and on the border.

## A whole carpet

- The border closes on all four sides. Every corner holds one whole figure, or the vine turns there in one curve; never two halves on the slant. Look at all four: one may be right and the next wrong.
- A repeat is measured, not guessed. It is fitted to the field inside the frame, so that rows and columns end whole; what does not fit gives way to a small flower. Half a unit too much cuts the last figure of a side.
- A new border cut from a strip needs a `turn` in `src/compose.js` (explained above `lead` in `src/loom.js`).
- A stripe stands on all four sides or on none.
- Nothing is cut that should be whole: animals, medallions, vases, writing. An endless pattern may run under the border.
- No large empty part, unless the type has one. If it has, say so in `metadata/plain-grounds.txt`.
- A figure has air around it, and figures do not run into each other.
- Outlines are of one weight; a motif is clearly lighter or darker than its ground in every dye pot.
- Never `fold` a design whose figures have a direction: two halves would meet on the middle line. A folded field meets on a whole pixel, or a pale seam shows.
- A border open at one end, as in some real carpets, is set out from that end; say so in the text.
- After a change to a repeat, look at the near piece as well: one whole figure in its middle, or an even pattern.
- The near piece in `images/wall/` has no bare or half side. If the design has a border on one side only, name the carpet in `MIDDLE` in `page/page.js` and run `tools/cut.py`; the page then weaves the whole carpet and shows its middle.
- Never mirror a finished carpet. Some carry writing.

## True to the type

- Draw a real type, after real examples. Read about it first; look at several.
- Draw what the real carpets show, and describe it plainly. Nothing is left out because of its subject.
- Write “drawn after”, never “copy of”. Do not trace. Link to the page about a real carpet; never store its photograph.
- Variants differ in drawing, not only in colour.
- What you could not establish stays empty. If a verse was chosen because the real one could not be read, say so in the text.

## Before a commit

1. Look at each new or changed carpet: whole, and at 100 %.
2. Compare it with the picture it replaces. If it is not better, keep the old one.
3. Changed a helper in `src/loom.js` or in a school? Then every carpet that uses it changes. Draw them all again and look at them all.
4. `python3 tools/build.py`, then `python3 tools/check.py` until it is clean.
5. Changed the page? Try it narrow (390 px) and wide, in both languages, by day and by night, and reload once: choices must stay.

## Limits

- The repository stays under 1.8 GB and the site under 400 MB; `check.py` watches both. A large picture is about 2 MB.
- Replace a large picture only when the carpet changed: git keeps every old one.
- GitHub refuses more than 2 GB in one push. Commit many large pictures in parts of about 250 MB and push commit by commit.
