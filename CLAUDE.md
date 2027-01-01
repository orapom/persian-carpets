# For Claude and other coding agents

Persian carpets drawn by deterministic code, with an encyclopedia in Persian and English. Public, CC0.

Read first: [docs/HOW-IT-WORKS.md](docs/HOW-IT-WORKS.md) for the parts and commands, [docs/QUALITY.md](docs/QUALITY.md) before you touch a carpet, [CONTRIBUTING.md](CONTRIBUTING.md) for adding one, [docs/FAITHFUL.md](docs/FAITHFUL.md) for weaving after a real carpet: sharp shapes, a fresh maker and a fresh judge in every round, always.

- Edit sources, not made files (table in HOW-IT-WORKS). Then `python3 tools/build.py`.
- `python3 tools/check.py` must be clean before every commit.
- Look at pictures with your own eyes: the whole carpet and 100 % crops of `images/<design>/`. Passing checks do not mean that a carpet is good.
- `src/designs/*.js` and `src/loom.js` are shared: a changed helper changes every carpet that uses it. Redraw and look at all of them.
- Two agents never edit the same file of designs at once. `tools/draw.py` rewrites `carpets.json` and the pages, except in a trial: run it once at a time. A trial has another `--size` than 3840x2560, or `--png`; it goes to `out/`.
- Do not filter, tone down or leave out what real carpets show. If in doubt, ask the owner with a picture.
- Decided by the owner, do not change without being asked: the page weaves every carpet itself and shows no pictures; near pieces in the list, whole carpets behind a switch that is off at first; an opened carpet is whole and can be zoomed; page heads are a carpet spread under the words, also on phones.
- Persian sentences, headings and list items begin with a Persian word, so that right-to-left text is not broken.
- No personal data, private addresses, local paths or photographs of real carpets in the repository, its history or its commit messages.
- Python 3.9+, Pillow and Chrome are all it needs. Add no packages and no framework.
