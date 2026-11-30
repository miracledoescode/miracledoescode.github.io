# Decisions

Every call I made on my own while building this, one line each: decision, then why.

## Setup
- Used this folder as the repo root and git-ignored `PROMPT.md`, `.claude/` and `.gstack/`: the prompt asked to keep `PROMPT.md` out, and the other two are local tool folders.
- Read all five repos from shallow clones in a temp folder, outside this repo: nothing from them gets committed, and the existing repos were never touched.
- Repo name `miracledoescode.github.io` was free, so I used it and didn't need the `portfolio` fallback.

## Projects
- Kept all five repos (corridor, loopz, clavis, fairvalue, chat): each had a real README and real code, so none was dropped.
- Linked the clavis live demo (`clavis-taupe.vercel.app`): it's the repo's homepage URL and returned HTTP 200 on 2026-11-30. No other repo lists a demo.
- Left out corridor's README numbers (10,500+ markets, 850K quotes): they're dated July 2026 and a round "10k+" is the kind of stat the brief warns against. The write-up describes what it does instead.
- Described fairvalue as a Chrome extension in Gmail: the README says "monitors your inbox", and `extension/manifest.json` shows it runs on `mail.google.com`.
- Called loopz's stack "React Native (Expo), Firebase, Cloudflare Workers, Gemini": from `package.json`, `app.config.ts`, `wrangler.toml` and the Gemini calls in `worker/src`.
- Wrote "I was its only software engineer" for e-Barcs, not "for two months": Aug–Sep is stated; an exact duration isn't.
- Kept Latch to two sentences with no feature list: the brief gives only that it's a personal bookkeeping agent, built for myself first, code private.

## Pipeline (gstack)
- Ran gstack `/design-consultation` and `/design-html` without asking any of their questions: the brief says not to ask anything. I picked the recommended option each time.
- Skipped competitive web research in `/design-consultation`: the brief already fixes the direction (engineer's notebook, warm paper, one accent), so research would only argue with it.
- Skipped the outside "design voices" (Codex + subagent): same reason, and it saves time and tokens.
- Skipped the AI mockup preview: the real page is the preview. `/design-shotgun` was not run, as instructed.
- Did not use Pretext or `contenteditable` from `/design-html`: Pretext is an npm ES module, and module scripts are blocked when you double-click `index.html` (file://). Both break the course rules.
- Did not add the "Design System" section that `/design-consultation` appends to CLAUDE.md: this repo has no CLAUDE.md, and the grader doesn't need one.
- gstack's own headless browser failed to start ("Server failed to start within 15s"), so screenshots and QA ran on Playwright (Chromium) from a throwaway Python venv outside the repo. Nothing from it ships.

## Design
- Accent is signal orange `#B83A00` (`#FF7A33` in dark mode): not purple or blue, it reads as a marking pen, and it passes AA at 5.0:1 (7.0:1 dark).
- Paper `#F2EEE4` is a grey-leaning off-white, not cream: it avoids the cream + serif + terracotta template look.
- Display and body font is Bricolage Grotesque, and metadata is JetBrains Mono: Bricolage has character, isn't on any overused list, and one variable file covers every weight. Both are OFL and self-hosted in `fonts/`.
- Fonts were downloaded once from Fontsource's jsDelivr mirror (latin subset) and committed: there's no runtime CDN, and the license files sit next to them.
- No border radius except 2px on buttons, and no shadows: the paper metaphor is flat, and the brief bans rounded, shadowed cards.
- Work is one numbered index (01–07) with a mono meta column, not cards: the brief asked for an index or changelog feel.
- Case studies continue the same numbering (06, 07), with "Case study" in the meta, instead of a separate section: one list is easier to scan and to filter.
- Added a "Case studies" filter next to the language filters: otherwise the two non-code entries can't be isolated.
- Light theme by default, dark via toggle or OS setting: the paper look is the identity, but dark readers shouldn't get a white flash.
- The toggle, filters and copy button start `hidden` in the HTML and JS reveals them: without JS they'd be dead buttons, and the content reads fine without them.
- Section titles get a sticky left column at 1100px+ and the name breaks out of that grid: this is the asymmetric editorial layout from the brief.
- The only animation is the 180ms fade when filtering, and it is off under `prefers-reduced-motion`: motion only where it explains a change.
- No `og:image`: there's no real image to use, and an invented one would be filler. Shares fall back to title + description.
- The copy button copies the live site URL, not an email: the brief says not to publish an email address.
- Favicon is an SVG "MM" mark in the site colours: it's a single small file, and it stays crisp at every size.

## Structure
- Renamed "Intro" to no visible heading: the `h1` is the name, and a label above it would be a kicker.
- Section order kept as briefed: intro, selected work, how I work, stack, contact, footer.
- Stack uses a `<dl>`: it is literally terms (Languages/Backend/Tools) and their details.

## Review and QA
- Ran the `/design-review` and `/qa` checks by hand with Playwright instead of through gstack: both skills drive gstack's headless browser, which wouldn't start on this machine. The checks were screenshots at 360/768/1440, light and dark, console errors, horizontal overflow, tab order and focus, filter counts, theme persistence, copy button, no-JS render, and every link.
- Removed the font `<link rel="preload">`: with `crossorigin` it threw a CORS console error over file:// (double-click), and without it the preload goes unused. `@font-face` alone loads fine.
- Mobile header is two rows (mark + toggle, then nav) and not sticky: a sticky two-row bar took 128px of a 740px-tall phone screen.
- Header rule runs full width with its contents aligned to the page column: it ran 40px past the content edges at 1440px.
- Widened the desktop section-title column from 14rem to 16rem: "Selected work" was wrapping onto two lines.
- LinkedIn returns HTTP 999 to scripts (its bot wall), so its link was checked by URL format only.

## Docs
- `WHATSAPP.txt` is git-ignored: it's a private message to my lecturer, not something for the public repo.
- `EXPLAIN.md`, `DECISIONS.md`, `DESIGN.md` and `CONTENT.md` are committed: they help a grader see the process, and the browser never loads them.

## Final review
- Reviewed every shipped file by hand: gstack `/review` diffs a feature branch against its base and exits on `main` ("nothing to review"), and this repo only has `main`.
- Fixed a stray rule above the first entry while filtering: `:first-child` counted hidden entries, so it's now a sibling selector over visible entries only.
- Gave `<main>` `tabindex="-1"`, so the skip link really moves keyboard focus (checked: the next Tab lands on the first intro link).

## After your feedback
- Header shows "Miracle Mathew" in plain text (weight 600) instead of a bold "MM" monogram: the monogram looked like a placeholder logo and added nothing the name doesn't.
- Footer is one line in your wording, "Built in plain HTML, CSS and vanilla JS. © 2026", in the body face under a single rule: my extra "No framework, no build step." and the mono two-rule block read like a terminal printout.
