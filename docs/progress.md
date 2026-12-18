# Progress

Running log of the v3 redesign (Astro + TypeScript, self-updating from GitHub). Decisions are numbered D1, D2, ... and also appended to the local DECISIONS.md.

## 2026-12-18 - item 0: fix copy in CONTENT.md
Done. Check: the handoff's banned-word grep over CONTENT.md prints nothing.
- Hero line set to "backend engineer building systems and AI agents in python, typescript and go."
- Removed the university/level line and the tool that named an AI vendor from the stack list.
- Corridor marked paused with 46,220 markets, 111,589 price changes, 124 human-reviewed exact matches.
- Added deck (dev-dami/deck, Go, built with a friend).
- Added the "now" line: open to remote part-time work from January 2027, 10+ hours a week.
Decisions: D1, D2.

## 2026-12-18 - item 1: rewrite DESIGN.md
Done. One mono family (JetBrains Mono 400/700), cream paper #F5F0E4, single orange accent, notebook rows, pixel hero. Contrast table for every text pair in both themes (lowest 5.07:1). Old system marked superseded. Decisions: D3.

## 2026-12-18 - item 2: scaffold Astro
Done. Astro 7.4.1 (pinned: newest release whose engine range accepts the local Node 22.23.2; 7.4.2+ need 22.23.4), TypeScript 6.0.3 (@astrojs/check accepts ^5 || ^6), strictest tsconfig. index.html, css/ and js/ removed; fonts and favicon moved to public/. Added JetBrains Mono 700 from the official JetBrains release (OFL). Bricolage dropped.
Checks: `npm run build` produces dist/, `npx astro check` 0 errors, .gitignore covers node_modules/, dist/, .astro/, .env. Decisions: D7.

## 2026-12-18 - item 3: src/content/projects.json
Done. 8 entries (corridor, deck, loopz, clavis, fairvalue, chat, e-barcs, latch); e-barcs and latch have repo null. `ignore` lists the old learning/portfolio repos. Private repos are excluded by a visibility check instead of being named here. Validated by a hand-written guard in src/lib/projects.ts (no extra dependency). Tests: tests/projects.test.ts (2). Decisions: D4.

## 2026-12-18 - item 4: src/lib/github.ts (build-time data)
Done. Pure helpers plus fetchers with an injected Fetcher; each section falls back to src/data/github-snapshot.json on its own (work keeps current copy and only borrows the snapshot's status). `npm run snapshot` refreshes the snapshot locally and refuses to write in CI or when any section failed.
Tests: tests/github.test.ts (13) with fixtures in tests/fixtures/api.ts, no network: status rules, word guard, skip rules, default-branch-only pushes, private/ignored repos dropped, fallback, no raw-HTML rendering. 15/15 green, astro check clean.
Real data (unauthenticated run, 2026-12-18): 8 work rows, 2 recently, 6 open source (incl. the F1 Race Replay PR; PRs to a private repo are excluded), 0 also-on-github (every public repo with a description is curated or ignored).
Bug found by the tests and fixed: a row dropped by the word guard used to count toward the 5-row limit. Decisions: D5, D6, D8.

## 2026-12-18 - item 5: build the page
Done. Components: Header (pixel monitor mark, lowercase nav with wavy underline and boxed active section, Lagos clock, theme toggle, find), Hero (the approved V2 pixel scene; laptop → work, phone → contact, bot → open source; typing line with an orange block cursor; pixel arrow), Section (4 rows plus a `<details>` "all N →"), Row (pixel icon, name with ↗, ellipsized description, label), FindPalette (native dialog, combobox + listbox, Ctrl+K or "/", arrows, Enter, Escape), Footer (github, linkedin, x, find, © year, pixel figure).
Checks (Playwright against `astro preview`, Chrome): no horizontal scroll at 360, 768 and 1440 in light and dark; JS off shows every section, "all →" opens, the JS-only controls stay hidden; no console errors; one h1 and an ordered h2 per section; Ctrl+K opens find, typing "loo" + Enter jumps to #work-loopz, Escape closes. Lighthouse accessibility: 100.
Fixed during QA: long names and labels overlapped at 360px; the footer rule ran wider than the column.
Decisions: D9 ("also on github" is hidden while it has no rows), D10 (row descriptions are one line with an ellipsis on wide screens, the full text sits in a title tooltip, and it wraps on phones).

## 2026-12-18 - item 6: deploy workflow
Done. .github/workflows/deploy.yml per Astro's GitHub Pages guide: actions/checkout@v7, withastro/action@v6 (runs `npm test && npm run build`, so a red test blocks the deploy), actions/deploy-pages@v5. Triggers: push to main, workflow_dispatch, daily cron `17 5 * * *` (06:17 Lagos). Permissions: contents read, pages write, id-token write. GITHUB_TOKEN is passed only to the build step. No older workflow existed.
Check: YAML parses (PyYAML). actionlint isn't installed, so it wasn't run. Decisions: D11.

## 2026-12-18 - item 7: docs
Done. README (stack, how the daily rebuild works, adding a project, running on Windows, re-enabling the schedule after GitHub's 60-day pause) and EXPLAIN.md (build-time data flow, filters, fallback, components, no-JS behaviour, tests, deploy) rewritten in plain English. Copy rules added as invariants to the local, git-ignored agent instructions file.

## 2026-12-18 - item 8: review, security pass, originality check
Done.
- Fresh whole-diff reviewer found a committed doc line naming a banned word (it turned the test suite red, which would have blocked the deploy). Fixed, and .gitignore now spells the two local tool paths as `?` globs so no committed file names them (checked with real files that both are still ignored). The banned-word test now also scans .gitignore and astro.config.mjs.
- Accessibility fixes from the review: find jumps move keyboard focus to the target section (sections take tabindex -1) and work when re-picking the same target; the active nav link uses aria-current="true" and follows scroll, including contact at the page bottom; the clock has a screen-reader label; visible focus on rows and the find input; the hero line reserves 3 lines so it doesn't shift while typing on phones; the about section no longer renders an empty list. Lagos time is now sourced in CONTENT.md.
- Security pass: no tokens in tracked files, history or dist/; the token is server-only (astro:env secret) and never reaches client code; every auto row is checked public; no raw-HTML sinks. Applied: Pages write rights moved to the deploy job only, withastro/action pinned to its v6.1.4 commit SHA, row links render only for https:// or in-page URLs, and the private repo's name was removed from committed fixtures, docs and the ignore list (the visibility check already excludes it).
- Originality: compared with the reference site's HTML. No shared text beyond generic labels the handoff asked for ("all →", "find ctrl k", section names). Its hero is a desk scene; ours is a laptop, a phone chat and a bot. My first header mark matched its logo's prompt pixels, so I redrew it (a monitor showing an orange chat bubble, on a 14×11 grid). No code, SVG, image or copy was taken.
Checks: 19/19 tests, astro check 0 errors, build passes, the handoff's banned-word grep over src and CONTENT.md prints nothing, browser checks at 360/768/1440 light and dark, JS off, Lighthouse accessibility 100.
Decisions: D12, D13.

### For Miracle
1. Look at the screenshots in the local tool folder's `screenshots/` (360 and 1440, light and dark, plus 360 with JS off). It is git-ignored.
2. Merge the `redesign` branch into `main` (done 2026-12-18, fast-forward).
3. In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
4. Push `main`. Then open the **Actions** tab, check that the **Deploy** run is green, and open https://miracledoescode.github.io.
5. Confirm D2 (the university line is gone from About) and D7 (update Node to 22.23.4+, then bump astro to the latest version).
6. If the daily rebuild ever stops (GitHub pauses schedules after 60 quiet days): Actions → Deploy → Enable workflow → Run workflow.
