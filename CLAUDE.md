# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The static website for the **Peikko Labs** studio, served by GitHub Pages from the repository
root of the default branch. [CNAME](CNAME) points it at `peikkolabs.com`.

It is a single page in **ten languages** (en, ru, fi, es, de, ja, fr, pt-BR, pl, it): a hero, a
grid of cards for the studio's games, an About section and contact links. English lives at
`/`, the others at `/<code>/` (`/ru/`, `/pt-BR/`, ...). The language setup, the generator and
the picker/banner are the same as in `castlefolk-website`, and each page links to the
Castlefolk page in the same language.

Deployment is `git push` to `main`; Pages publishes the tree verbatim. There is no CI
build, no package manager and no test suite. Preview with any static server:

```
python -m http.server 8000
```

## Generated pages — do not hand-edit

`index.html`, `{ru,fi,es,de,ja,fr,pt-BR,pl,it}/index.html`, `sitemap.xml` and `robots.txt` are
**generated**. Edit the source and re-run, then commit the output:

```
node tools/gen.mjs        # zero dependencies, ~1s
```

| Edit this | To change |
|---|---|
| [content/site.json](content/site.json) | Origins, external URLs (Steam, itch.io, social, game pages), the language list |
| `content/<lang>.json` | All user-facing copy, including alt text and ARIA labels |
| [tools/template.html](tools/template.html) | Page structure and markup (the game cards live here) |
| [static/studio.css](static/studio.css), [static/studio.js](static/studio.js) | Styling; language picker and first-visit language banner (referenced directly, never generated) |

All ten `content/<lang>.json` files must carry the same keys as `en` — the generator throws
on a missing key rather than silently emitting a blank. Several strings (language labels,
banner text, "Play the free demo", "Wishlist on Steam", footer copyright, link labels) were
taken from the Castlefolk site's translations so both sites say the same thing; keep them in
step if one changes. Only Patrick Hand (Latin) is bundled, so ru and ja headings fall back to
system fonts via `:lang(ru)` / `:lang(ja)` in `studio.css`.

## Game cards

Each game is a `<li class="game">` in the `#games` list of [tools/template.html](tools/template.html), with a
cover in `static/img/games/<slug>/` (the small cards use a 2:1 `cover.webp`, 735x368). To add a game, copy a card
in the template, add its copy under `games.<key>` in **every** language file, add the cover and the URL in
`site.json`. The two main games are full-width featured cards of the same size: **The Ashgrove Debt first**, in its
own colours (`.game--ashgrove`, title in the Ashgrove Pixel font copied from its site, cover is the itch.io cover
at 945x750), then Castlefolk (`overview-thumb.webp` and wordmark, cropped to the same shape). The rest sit three
per row and reflow on narrow screens. The Ashgrove Debt's price (`games.badges.price`) follows its itch.io page.
Each card is one link (the title link is stretched over it).

Currently: Castlefolk, The Ashgrove Debt, Shards of Aetherion, Watch your step and Flappy Bat Neo (the last
three link to their pages on `peikko-labs.itch.io`; The Ashgrove Debt links to its own site,
`the-ashgrove-debt-website`, at `ashgrove.peikkolabs.com`).

The **Castlefolk** game site is its own repository, `castlefolk-website`, published at
`castlefolk.peikkolabs.com`. Nothing about that game's content belongs here; refresh its
two card images by hand if its art changes.

## Other files

| Path | What it is |
|---|---|
| `static/fonts/` | Patrick Hand subset (`tools/subset-font.py`, needs `pip install fonttools brotli`). |
| `static/img/peikko-labs*.webp` | Studio logo (128 and 256 px). |
| `static/img/favicon-*.png`, `apple-touch-icon.png`, `og-studio.png` | Derived from the logo by `sh tools/make-icons.sh` (needs ImageMagick). |
| `castlefolk/index.html` | Hand-written redirect to `castlefolk.peikkolabs.com`, for old links. Not generated. |

The inline script in the template forwards old Castlefolk anchors (`#game`, `#features`,
`#media`, `#development`, `#links`) to the same-language Castlefolk page. The studio's own
anchor ids are `#games`, `#about` and `#contact` — keep them distinct from the old ones.

Note: `/ru/`, `/fi/`, ... used to be the Castlefolk pages and are now the studio pages.

## Conventions

Pages are self-contained: doctype, correct `lang`, charset + viewport meta, a `<title>`
ending in `| Peikko Labs`, content wrapped in `<main>`. Keep the site buildless — no
framework or bundler unless the user asks.

**Links between pages and assets are relative** (`static/studio.css`, `../static/studio.css` from a language page), never root-absolute,
so the site works both at `peikkolabs.com` and under a `username.github.io/repo/` path. Only
canonical URLs, Open Graph tags, `sitemap.xml` and links to the Castlefolk subdomain are
absolute.

## Before committing a change to the page

Re-run `node tools/gen.mjs`, then check in a browser at 320 / 768 / 1440 (English plus German
or Finnish, whose long words overflow first) that no horizontal scroll appears
(`document.documentElement.scrollWidth > innerWidth`), and keep every text/background pair
at WCAG AA contrast.
