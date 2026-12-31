# The fields of the data

Three files hold everything, all under CC0 1.0 (`"license": "CC0-1.0"`): `types.json` (the types of real carpets), `carpets.json` (our drawings), `glossary.json` (the words). All pages, csv files and palettes are made from them by `tools/build.py`. Texts for people come in two languages, `{"en": …, "fa": …}`.

> The carpets are new drawings after traditional types, not pictures of real carpets, made in code with the help of AI. The texts were gathered with the help of AI from the listed sources and have not been reviewed by a specialist.

## types.json

`types` is a list, sorted by `id`.

| field | what it holds |
|---|---|
| `id` | short name in small letters, the same in links and file names |
| `en`, `fa`, `aliases` | its names; other spellings, trade names |
| `kind` | `city`, `town`, `village`, `tribal`, `flatweave`, `court` (historical court or classical group) or `design` (a pattern found in many places) |
| `part_of` | the id of the wider type, or null |
| `region` | one of the regions in `words.json` |
| `place` | name, `lat`, `lon`: the town, or the middle of a tribe's land; null for a design without a place |
| `weavers` | people, tribe, workshops, masters |
| `period` | `from`, `to` (years CE; `to` null: still woven) and the same in words |
| `short`, `about` | one sentence; the story |
| `recognise` | points to tell it by, a list for each language |
| `layout`, `motifs` | ids of `glossary.json` |
| `borders`, `dyes`, `sizes` | in words |
| `colours` | typical colours: name, `hex`, `share` (`ground`, `main`, `accent`) |
| `structure` | `knot` (`symmetric`, `asymmetric`, `both`, `flatweave`, null), `density` (knots per dm²), `warp`, `weft`, `pile`, `notes` |
| `similar` | types it is easily taken for: `id` when the type has an entry here, otherwise only `name`, and `how` to tell them apart |
| `parts` | villages, clans, workshops and designs that belong to the type: `name`, `fa` and, where there is a page, its address as `source`. Not every type has them |
| `looks` | distinct real versions: `name`, and a real `example` with the page about that carpet (`title`, `date`, `where`, `url`) |
| `sources` | what was read |
| `confidence` | how sure we are: `high` (good sources agree), `medium` (the main points are sourced, details may be uncertain), `low` (few sources, or they disagree). The words for people are in `words.json` |

## carpets.json

`carpets` has one entry for every design.

| field | what it holds |
|---|---|
| `id` | short name, the same in the code, the folders and the links |
| `name`, `school` | its name, and the file in `src/designs/` that draws it |
| `type_id` | the type it is drawn after, an id of `types.json`; null while that type has no entry; such a carpet stands under “Other carpets”. Set in `metadata/links.json` |
| `place`, `period` | the tradition the design follows. Where the type says something else, the type is right, and the pages show the type's words |
| `type`, `structure`, `motifs` | what kind of carpet it is, how the field is ordered, which motifs are drawn |
| `about`, `sources`, `confidence` | a short text on the drawing, the pages read for it, and how sure we are |
| `variants` | the carpets, one or more |

Three small files beside this one belong to the page: `name.json` is its name, `page.json` holds the names and short texts only the page uses (regions, layouts, motifs, colours, the order of the types, and what a word of the glossary leads to), and `words.json` those of the Markdown files.

A variant has `n` (from 1 up; in the code the count starts at 0; numbers may be missing, and the others keep theirs), `tone` (the ruling colour), `differs` (what is drawn differently), `palette` (the dyes, each with `role` and `hex`), `pile` (the deep quiet tone of its dyes, for the ground of a page round the picture), `image` and `small` (paths), `width`, `height`, `bytes` of the large picture, and `made`, when it was first woven (UTC; `tools/draw.py` sets it, and the newest lie at the top of the list). Some have `after`: `url` is the page about the real carpet this one is drawn after, from a written description; where `url` is null, the carpet varies its type from the documented motifs and follows no single carpet. A few have `near` instead: real carpets that are near this one and were not its model, each with `title`, `where` and the page about it as `url`. And a variant may have a `name` of its own, which then stands in place of the name of the design.

## glossary.json

`terms`: `id`, `kind` (`layout`, `motif`, `technique`, `word`), `en`, `fa`, `also` (other spellings; the motifs of types and carpets are matched with these), `text`, `sources`.

## The files in this folder

- `links.json`: design id → type id, or null while the encyclopedia does not have the type.
- `words.json`: names of regions, kinds, periods and colour families, for the filters, how sure a text is, and the sentences that return on many pages.
- `plain-grounds.txt`: carpets whose empty places, or whose darkness, belong to them; `tools/qa.py` reads it.
- `excluded.txt`, `renamed.json`: designs that were taken out or renamed; `tools/import.py` reads them.

The csv files are UTF-8 with a byte order mark, so that spreadsheets show Persian correctly. In Python open them with `encoding='utf-8-sig'`.
