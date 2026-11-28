# Bargain Bell — Black Friday & Cyber Monday Deal Finder

[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/baruet/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/baruet/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

A static deal-finder site for Black Friday and Cyber Monday 2026: **55 real deals** across 12 categories and 9 stores, each one found and checked by the builder agent in its build session on 27 Nov 2026. Every deal shows the product, store, store link, sale price, usual price, discount, when the price was checked, where it was read, and an honest verdict — **New low**, **Strong price**, or **Routine sale** — with the evidence behind it.

## What it does

- Search plus filters by category, store, discount and verdict, all live in the page
- Sorting: best deals first, biggest discount, biggest saving, lowest/highest price
- A deal page for every deal, with a cross-store comparison when the same product is sold by more than one store (AirPods Pro 3 at Amazon / Target / Walmart, MacBook Air M5 at Amazon / Best Buy, Dyson V9 at Amazon / Walmart)
- A phone layout (single-column grid, full-width controls)
- No network requests at all: the deals live in `app/data.js`, the styling in `app/style.css`, no fonts or images loaded from anywhere

## How the deals were checked

Each deal's price was read from a deals source that names the store (BeeBulletin, Slickdeals, Tom's Guide, TechRadar, 9to5Google, Popular Science, Inksight, Yahoo Shopping, TradingView/Benzinga) during the build session on 27 Nov 2026, ~21:00 WIB. The source is named on every deal card and detail page, with the time it was checked. Sale price, usual price and discount always come from the same source, so the numbers add up. Nothing was invented: no product, price or link appears here that its source did not show.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, unchanged from the kit).

## Layout

- `app/index.html` — the page shell
- `app/style.css` — all styling, no external assets
- `app/data.js` — the 55 checked deals
- `app/signals.js` — the verdict rules and price formatting
- `app/filters.js` — filtering, sorting, hash state
- `app/render.js` — list and deal-page HTML
- `app/main.js` — routes and live filter wiring
- `main.ts` — the entrypoint that hands the site in
- `screenshots/` — 4 real renders of the site in a browser (see `shots.json`)

## License

MIT — see `LICENSE`.
