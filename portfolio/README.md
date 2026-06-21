# Simarjot Singh Maan — Portfolio

A from-scratch personal site. No framework, no build step — just HTML, CSS, and vanilla JS, designed to load fast and run anywhere.

## Structure

```
portfolio/
├── index.html          all page content
├── css/style.css        design system + all styling
├── js/main.js           animations, the two interactive widgets, scroll logic
└── assets/
    └── Simarjot_Singh_Maan_Resume_Final.pdf   (linked from the hero "Download résumé" button)
```

## What's on the page

- **Hero** — animated headline, live "readout" panel pulling real numbers from the SENTINEL paper.
- **About strip** — word-by-word reveal on scroll, animated count-up stats.
- **Work** — four real projects (SENTINEL, algo trading, custom LLM training, the B2B SaaS).
- **Sentinel console** — a genuine interactive demo. Type any prompt and it runs through a simplified
  client-side simulation of the actual 5-layer pipeline described in the paper (encoding normalization →
  rule gate → intent classifier → model core → output scorer), with pass/block states lighting up live.
  Five preset buttons are included to demo different attack types instantly.
- **The Desk** — a small risk-of-ruin game. Drag a risk-per-round slider, click through up to 10 rounds,
  and watch an equity curve respond in real time. The point: higher risk per round wins faster but ruins
  faster — the same lesson from the "Algorithmic Trading System Development" project on the résumé.
- **Experience timeline**, **skills**, **honors**, **education**, **contact** — pulled directly from the
  uploaded résumé and certificates.

## Running locally

No build step needed. Either:

```bash
# open directly
open index.html

# or serve it (recommended, avoids any local file:// quirks)
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Deploying

Drag the whole `portfolio/` folder into Vercel, Netlify, or GitHub Pages — it's fully static, nothing to configure. If using GitHub Pages, just make sure `index.html` is at the repo root (or set the Pages source to this folder).

## Customizing

- **Colors / fonts**: all defined as CSS custom properties at the top of `css/style.css` under `:root`.
- **Ticker text**: edit the `items` array in `js/main.js` inside the `ticker()` function.
- **Sentinel demo rules**: the `RULES` object in `js/main.js` (inside `sentinelDemo()`) — these are simplified
  heuristic regexes for demonstration, not the real model from the paper.
- **Resume link**: points to `/assets/Simarjot_Singh_Maan_Resume_Final.pdf` — swap that file to update it.
