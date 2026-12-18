# How this site works

A plain-English walkthrough of the whole thing, so I can explain any part of it.

## The big idea

The site is static: GitHub Pages serves finished HTML files, and there's no server running code when you visit. To keep it current without me editing anything, the **build** does the fetching. Every day a GitHub Action runs Astro, Astro asks the GitHub API for my latest public activity, and the result is baked into fresh HTML and deployed. "Self-updating" is just a scheduled rebuild.

That's why there's no client-side fetching, no API key in the browser, and no bot commits.

## The build, step by step

1. **`src/pages/index.astro`** runs once at build time. The part between the `---` fences is TypeScript that runs during the build, not in the browser.
2. It reads `src/content/projects.json` and checks it with `parseProjects()` (`src/lib/projects.ts`). A typo, like a missing field or a bad repo name, stops the build with a clear message instead of shipping a broken page.
3. It calls `getGithubData()` (`src/lib/github.ts`), which fetches four things in parallel:
   - **work status:** for each project repo, the date of its last commit. Within 30 days of the build it's "active", otherwise "quiet since mon yyyy". A `status_override` in projects.json (like "paused") always wins.
   - **recently:** my public events. Pushes only count if they went to the repo's **default branch**, because feature-branch names can be messy. GitHub's events API no longer includes commit messages or PR titles, so the code fetches each head commit or pull request to get its headline. Merge, chore and bump commits are skipped, and a squash commit is dropped when its pull request is already listed.
   - **open source:** a search for my merged PRs to other people's repos.
   - **also on github:** my public, non-fork repos that have a description and aren't already listed or ignored.
4. Every repo is checked for `private: false` before it can appear. With a personal token, GitHub search also returns private repos, and those must never leak onto the site.
5. Every piece of text from the API goes through `isClean()`, which drops anything containing a banned word (copy rules 1 and 2). The words are stored reversed in the code, so the repo itself never contains them.
6. **Fallback:** each section is wrapped in a try/catch. If GitHub fails, rate-limits, or a request hangs for more than 10 seconds, that one section uses `src/data/github-snapshot.json`. For work, only the status comes from the snapshot, and it's recomputed from the stored date, so it can't stay "active" forever.
7. Astro escapes all text by default. The code never uses `set:html`, so a commit message like `<script>` shows up as plain text. A test enforces this.

## The page

- **`Header.astro`**: the pixel monitor mark (an SVG on a 12×10 grid), the nav, the Lagos clock (`Intl.DateTimeFormat` with `timeZone: 'Africa/Lagos'`), the theme toggle and the find button. A small observer boxes the nav link for the section you're reading.
- **`Hero.astro`**: the pixel scene is hand-drawn SVG `<rect>`s with `shape-rendering: crispEdges`, so the pixels stay sharp. Colours come from CSS classes (`.k` ink, `.a` accent…), so the drawing follows the theme. The laptop, phone and bot are `<a>` links to sections. The typing line holds the full text in the HTML; JavaScript only re-types it, and skips that under `prefers-reduced-motion`. Screen readers get the full sentence from a hidden copy.
- **`Section.astro`** shows 4 rows and puts the rest inside `<details>`. That's a native show/hide, so "all →" works with JavaScript off.
- **`Row.astro`**: a CSS grid of icon, name, description and label. The description is cut off with an ellipsis on wide screens and wraps on phones.
- **`FindPalette.astro`**: a native `<dialog>`, which gives focus trapping and Escape-to-close for free. The input is a `combobox` pointing at a `listbox`, with `aria-activedescendant` marking the highlighted option, so screen readers follow the arrow keys.
- **`Footer.astro`**: the contact links, the find button, the year and the little pixel figure.

### Working without JavaScript

The `<head>` runs a two-line inline script that adds a `js` class and applies a saved theme before paint, so there's no flash. Controls that only work with JS (clock, theme, find) carry `data-js-only` and stay hidden until that class exists.

## Styling

`src/styles/global.css` holds everything. The colours are custom properties at the top. Dark mode redefines them, either from the OS setting or from the toggle (`data-theme` on `<html>`). There's one font family (JetBrains Mono, 400 and 700). The contrast ratios for every text pair are in `DESIGN.md`, and all of them pass WCAG AA.

## Tests

`npm test` runs Vitest on recorded-shape fixtures in `tests/fixtures/api.ts`, with no network. The tests cover:
- the status rules
- the word guard
- default-branch-only pushes and the skip rules
- squash dedupe
- private and ignored repos being dropped
- per-section fallback and recomputed fallback status
- a scan of the committed files for banned words
- the no-raw-HTML rule

## Deploying

`.github/workflows/deploy.yml` checks out the repo and runs `withastro/action`, which installs dependencies and runs `npm test && npm run build` with the workflow's own read-only `GITHUB_TOKEN`. Then `actions/deploy-pages` publishes `dist/`. It runs on push to main, by hand, and daily at 06:17 Lagos time. GitHub pauses scheduled workflows after 60 days of no repo activity; the README says how to turn it back on.
