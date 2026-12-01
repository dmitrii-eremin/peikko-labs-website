# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

The static website for the **Peikko Labs** studio, served by GitHub Pages from the repository
root of the default branch. [CNAME](CNAME) points it at `peikkolabs.com`.

It is a single English page: a hero, a grid of cards for the studio's games, an About
section and contact links. Deployment is `git push` to `main`; Pages publishes the tree
verbatim. There is no generator, no CI build, no package manager and no test suite — the
HTML is written by hand. Preview with any static server:

```
python -m http.server 8000
```

## Game cards

Each game is a `<li class="game">` in the `#games` list of [index.html](index.html), with a
2:1 cover at `static/img/games/<slug>/cover.webp` (735x368; Castlefolk uses its own
`overview-thumb.webp` and wordmark). To add a game, copy a card, add the cover and link
the title to the game's page. The cards are a four-column grid that reflows on narrow
screens, and the whole card is one link (the title link is stretched over it).

Currently: Castlefolk, Shards of Aetherion, Watch your step and Flappy Bat Neo (the last
three link to their pages on `peikko-labs.itch.io`).

The **Castlefolk** game site is its own repository, `castlefolk-website`, published at
`castlefolk.peikkolabs.com`. Nothing about that game's content belongs here; refresh its
two card images by hand if its art changes.

## Layout

| Path | What it is |
|---|---|
| [index.html](index.html) | The studio page. Edit it directly. |
| [static/studio.css](static/studio.css) | All styling. Palette lives in `:root` custom properties (beige page surfaces; moss header, footer and game cards; bark-brown headings; ember orange accent). |
| `static/fonts/` | Patrick Hand subset (`tools/subset-font.py`, needs `pip install fonttools brotli`). Only Patrick Hand has usable coverage; it is Latin-only, which is fine for this English-only page. |
| `static/img/peikko-labs*.webp` | Studio logo (128 and 256 px). |
| `static/img/favicon-*.png`, `apple-touch-icon.png`, `og-studio.png` | Derived from the logo by `sh tools/make-icons.sh` (needs ImageMagick). |
| `{ru,fi,es,de,ja,fr,pt-BR,pl,it}/index.html`, `castlefolk/index.html` | **Redirect stubs** to the matching page on `castlefolk.peikkolabs.com`, so links from when the game lived at the root of this domain keep working. They keep `#hash` fragments. Do not delete them. |

The root page also has a small inline script that forwards old Castlefolk anchors
(`/#game`, `#features`, `#media`, `#development`, `#links`) to the subdomain. The studio's
own anchor ids are `#games`, `#about` and `#contact` — keep them distinct from the old ones.

## Conventions

Pages are self-contained: doctype, correct `lang`, charset + viewport meta, a `<title>`
ending in `| Peikko Labs`, content wrapped in `<main>`. Keep the site buildless — no
framework or bundler unless the user asks.

**Links between pages and assets are relative** (`static/studio.css`), never root-absolute,
so the site works both at `peikkolabs.com` and under a `username.github.io/repo/` path. Only
canonical URLs, Open Graph tags, `sitemap.xml` and links to the Castlefolk subdomain are
absolute.

## Before committing a change to the page

Check in a browser at 320 / 768 / 1440 that no horizontal scroll appears
(`document.documentElement.scrollWidth > innerWidth`), and keep every text/background pair
at WCAG AA contrast.
