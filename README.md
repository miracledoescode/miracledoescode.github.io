# miracledoescode.github.io

My personal portfolio: who I am, what I've built, and how to reach me.

**Live:** https://miracledoescode.github.io

## Stack

Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no npm dependencies. Fonts (Bricolage Grotesque and JetBrains Mono, both OFL) are self-hosted in `fonts/`. Hosted on GitHub Pages from the `main` branch.

## Run it locally

Double-click `index.html`. That's it.

If you'd rather serve it (closer to how GitHub Pages runs it):

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## What's in the repo

| Path | What it is |
|---|---|
| `index.html` | The whole page |
| `css/style.css` | All styles: tokens, layout, dark theme |
| `js/main.js` | Theme toggle, project filter, copy-link button |
| `fonts/` | Self-hosted `.woff2` fonts and their licenses |
| `favicon.svg` | Tab icon |
| `DESIGN.md` | Design system: palette, type, spacing, rules |
| `CONTENT.md` | Source copy for every section |
| `EXPLAIN.md` | Walkthrough of the code and likely questions |
| `DECISIONS.md` | Every call made while building it |
