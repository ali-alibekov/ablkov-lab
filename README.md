<h1 align="center">ABLKOV LAB</h1>

<p align="center">
  Website of an independent digital and creative studio.<br>
  Five pages in English, Dutch and French. Plain HTML, CSS and JavaScript, no framework, no dependencies.
</p>

<p align="center"><a href="https://ali-alibekov.github.io/ablkov-lab/"><b>Open the live site</b></a></p>

![Home page. Letters of the headline turn into red and ivory tiles.](docs/cover.png)

## About the project

ABLKOV LAB is my studio for web development, video production and digital solutions. I wanted a site that looks like a constructivist poster and moves like a machine: three colours, 45° cuts, heavy type and short, hard movements.

| | |
|---|---|
| **Role** | Concept, art direction, content and pricing |
| **Stack** | HTML, CSS, vanilla JavaScript, SVG, Web Animations API |
| **Type** | Archivo, one variable font used from 62% to 125% width |
| **Colours** | Graphite `#202124`, ivory `#F1F0E9`, crimson `#C51F39` |

## What to try

- **Watch the headline, then move the pointer across it.** Groups of letters turn into tiles by themselves, and each letter under the pointer is covered by a tile with the same letter. A click sends a wave through all three lines.
- **Watch the drawing beside it.** It is one SVG whose parts move in turn. Click it to put the emblem together again.
- **Scroll to "How a page comes together".** A poster city is built step by step as you scroll.
- **Touch the mosaic at the bottom.** 18 tiles turn a quarter at a time and rearrange the pattern.

![Closing section with a mosaic of turning tiles](docs/mosaic.png)

## On a phone

![Three pages in the mobile layout](docs/phones.png)

## How it is built

- **Content is separate from layout.** Prices, packages and projects live in [`assets/js/data.js`](assets/js/data.js). One edit updates every page.
- **Three languages, one source.** `nl/` and `fr/` are written by [`tools/build_languages.py`](tools/build_languages.py) from the English pages and [`tools/texts.txt`](tools/texts.txt). It stops when a translation is missing.
- **Motion respects the visitor.** With `prefers-reduced-motion` the movement is switched off and headings only fade in. A button on the first screen pauses everything that moves by itself; the machine below it moves only with the scroll.
- **Works with a keyboard.** Skip link, visible focus and native `dialog` and `details` elements.
- **Font included.** Archivo is served from the site itself, with no requests to other servers.

```
index.html  services.html  pricing.html  about.html  contact.html
assets/
  css/   style (base) → effects → theme (current look) → motion
  js/    data (content) → main → theme → effects → motion
  fonts/ Archivo and its licence
  img/   logo, favicon, project pictures
```

## Run it locally

Open `index.html` in a browser, or start the small server on Windows:

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Then open `http://localhost:5500`.

## Credits

- Built with [Claude Code](https://claude.com/claude-code) as a coding assistant.
- The heading reveal is adapted from [OriginKit](https://www.originkit.dev). The idea of the service panels comes from [React Bits](https://reactbits.dev); the code here is written from scratch.
- [Archivo](https://github.com/Omnibus-Type/Archivo) by Omnibus-Type, SIL Open Font License.

© 2026 Ali Alibekov. The name, logo and design are not free to reuse. The code is here to be read.
