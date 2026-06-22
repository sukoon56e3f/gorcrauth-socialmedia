# Meridian Coffee — Ecommerce Site

A single-origin coffee roastery storefront with a cinematic, premium aesthetic:
dark gradient hero, scroll-reveal copy, spec-sheet style product cards, and a
harvest-to-cup timeline.

## Project structure

```
meridian/
├── server.js          Node.js (Express) static server
├── package.json
└── public/
    ├── index.html      Markup
    ├── styles.css      All styling (design tokens, layout, animations)
    └── script.js       Nav scroll state, scroll-reveal, cart/subscribe interactions
```

## Run it locally

```bash
npm install
npm start
```

Then open http://localhost:3000 in your browser.

No build step needed — it's plain HTML/CSS/JS served by Express.
