<a href="https://orapom.github.io/persian-carpets/"><img src="images/readme/head.webp" width="100%" alt="The head of the page: a silk carpet from Qom"></a>

# <!-- name -->Persian Carpets · فرش‌های ایرانی<!-- /name -->

Which carpets are there, where do they come from, and how do you tell one from another? A gallery to walk through, in Persian and English: <!-- count -->449 types of carpet, 894 drawn carpets, 125 words explained<!-- /count -->.

## [Open the gallery →](https://orapom.github.io/persian-carpets/?lang=en)

<!-- grid -->
<p align="center">
<a href="images/kashan-medallion/kashan-medallion-2.webp"><img src="images/readme/kashan-medallion-2.webp" width="49%" alt="Kashan medallion, blue"></a>
<a href="images/heris-leaves/heris-leaves-1.webp"><img src="images/readme/heris-leaves-1.webp" width="49%" alt="Heris great leaves, red"></a>
<a href="images/khamseh-birds/khamseh-birds-3.webp"><img src="images/readme/khamseh-birds-3.webp" width="49%" alt="Khamseh bird carpet, turquoise"></a>
<a href="images/isfahan-seirafian/isfahan-seirafian-1.webp"><img src="images/readme/isfahan-seirafian-1.webp" width="49%" alt="Isfahan dome medallion, red"></a>
<a href="images/gonbad/gonbad-4.webp"><img src="images/readme/gonbad-4.webp" width="49%" alt="Inside the Lotfollah dome, purple"></a>
<a href="images/bakhtiari-khesht/bakhtiari-khesht-1.webp"><img src="images/readme/bakhtiari-khesht-1.webp" width="49%" alt="Bakhtiari khesht, red"></a>
<a href="images/tree-of-life/tree-of-life-1.webp"><img src="images/readme/tree-of-life-1.webp" width="49%" alt="Tree of life, pale green"></a>
<a href="images/gabbeh-abrash/gabbeh-abrash-1.webp"><img src="images/readme/gabbeh-abrash-1.webp" width="49%" alt="Gabbeh, orange-red"></a>
</p>
<!-- /grid -->

**Free for any use.** Texts, pictures, data and code are [CC0 1.0](LICENSE): use them, change them, print them, sell them, without asking and without naming anyone. The one exception is the two fonts of the page, [Vazirmatn and Inter](page/fonts/), which are under the [Open Font Licence](page/fonts/OFL.txt).<!-- woven --> The outlines of the woven writing in some designs come from the font Noto Nastaliq, which is under the same licence.<!-- /woven -->

**What the pictures are.** New drawings after traditional types, made in code with the help of AI. They are not photographs or copies of real carpets. The texts were gathered with the help of AI from the sources they name and have not been reviewed by a specialist; [corrections are welcome](https://github.com/orapom/persian-carpets/issues). Every type says how sure its text is.

## Take what you need

| | |
|---|---|
| pictures | `images/<design>/<design>-<n>.webp`, 3840×2560; `images/small/` has 720×480. [All of them](GALLERY.md) |
| texts to read | [the types](types/README.md), [the words](GLOSSARY.md) |
| data | [`types.json`](types.json), [`carpets.json`](carpets.json), [`glossary.json`](glossary.json), and [`types.csv`](types.csv), [`carpets.csv`](carpets.csv) for a spreadsheet; [every field explained](metadata/SCHEMA.md) |
| colours | [`palettes/`](palettes): CSS variables, JSON, and `.gpl` files for GIMP, Inkscape and Krita |
| a carpet in your own page | [`examples/one-carpet.html`](examples/one-carpet.html), [`examples/background.html`](examples/background.html) |

### Draw one in a web page

Nothing to install.

```html
<script type="module">
  import { now } from 'https://orapom.github.io/persian-carpets/src/loom.js';
  import { plan } from 'https://orapom.github.io/persian-carpets/src/compose.js';
  import designs from 'https://orapom.github.io/persian-carpets/src/designs/city.js';

  const id = 'kashan-medallion', v = 1;               // v: its variant, counted from 0
  document.body.append(now(designs[id], { ...plan(id, 'city', v), v, width: 1920, height: 1280 }));
</script>
```

### Draw at any size

With Python 3.9 or later, Pillow, and Chrome or Chromium:

```sh
python3 tools/draw.py --id qom-silk-1 --size 7680x5120 --png        # one carpet, lossless, into out/
```

A design draws a *cartoon* in the dyes of one pot; [`src/compose.js`](src/compose.js) says how much of it is shown and which border runs round it; `weave` ties the sheet, and every knot takes its colour from the cartoon and gets its own light.

To correct a fact or add a type or a carpet, see [CONTRIBUTING.md](CONTRIBUTING.md). [How it works](docs/HOW-IT-WORKS.md) explains the parts, and [Keeping the quality](docs/QUALITY.md) what a good carpet needs. Coding agents start with [CLAUDE.md](CLAUDE.md).

---

<div dir="rtl">

## فارسی

چه فرش‌هایی هست، از کجا می‌آیند و چطور یکی را از دیگری بشناسیم؟ نگارخانه‌ای برای گشتن و یاد گرفتن، به فارسی و انگلیسی: <!-- count-fa -->۴۴۹ نوع فرش، ۸۹۴ فرش کشیده‌شده و شرح ۱۲۵ واژه<!-- /count-fa -->.

### [باز کردن نگارخانه ←](https://orapom.github.io/persian-carpets/?lang=fa)

**آزاد برای هر کاری.** متن، تصویر، داده و کد با [CC0 1.0](LICENSE) منتشر شده است: به کار ببرید، تغییر دهید، چاپ کنید و بفروشید، بی‌آنکه اجازه بگیرید یا نامی ببرید. تنها استثنا دو قلم صفحه، [وزیرمتن و Inter](page/fonts/)، است که با [پروانهٔ آزاد قلم (OFL)](page/fonts/OFL.txt) منتشر شده‌اند.<!-- woven-fa --> نقش نوشته‌های بافته در برخی طرح‌ها از قلم نوتو نستعلیق گرفته شده که همین پروانه را دارد.<!-- /woven-fa -->

**تصویرها چه هستند.** نقاشی‌هایی تازه از روی نوع‌های سنتی‌اند که با کد و به کمک هوش مصنوعی ساخته شده‌اند، نه عکس یا رونوشت فرش‌های واقعی. متن‌ها با کمک هوش مصنوعی از منابع نام‌برده گرد آمده و کارشناسی آن‌ها را بازبینی نکرده است؛ [از هر اصلاحی استقبال می‌کنیم](https://github.com/orapom/persian-carpets/issues).

[نوع‌های فرش](types/README.md) · [واژه‌ها](GLOSSARY.md) · [همهٔ تصویرها](GALLERY.md)

</div>
