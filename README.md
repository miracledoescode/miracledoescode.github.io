# miracledoescode.github.io

My portfolio: what I build, what I've shipped lately, and how to reach me. It updates itself from my public GitHub every day.

**Live:** https://miracledoescode.github.io

## Stack

- **Astro + TypeScript.** Astro builds the site into plain static HTML and CSS, with a few small scripts (the clock, the typing line, the theme toggle and the find palette). Every section can be read with JavaScript turned off.
- **Plain CSS** with design tokens in `src/styles/global.css`. No UI kit. The look is described in `DESIGN.md`.
- **JetBrains Mono** (OFL) is the only font. It's self-hosted in `public/fonts/`.
- **GitHub Pages + GitHub Actions** for hosting. It costs nothing on a public repo.
- Four dependencies in total: `astro`, `@astrojs/check`, `typescript`, `vitest`.

## How it stays up to date

Once a day (06:17 Lagos time), and on every push to `main`, the **Deploy** Action rebuilds the site. During the build, `src/lib/github.ts` reads **public** GitHub data:

| Section | Where it comes from |
|---|---|
| work | `src/content/projects.json` (hand-written), plus each repo's last commit, which sets the "active" / "quiet since …" status |
| recently | my latest public commits to default branches, and my merged pull requests |
| open source | my merged pull requests to other people's repos |
| also on github | new public repos of mine that have a description and aren't in `projects.json` |

If GitHub is down or rate-limits the build, that section uses the last good copy in `src/data/github-snapshot.json`, so the build never breaks. The Action never commits anything. Private repos never show up, any API text containing a banned word is dropped, and a test scans the committed files for the same words.

## Add a project

1. Add an entry to `src/content/projects.json`: `slug`, `title`, `repo` (`owner/name`, or `null` if there's no public code), `stack`, `copy` (one or two sentences), `label` (for example the language), `status_override` (`null`, or text like `"paused"`), and `order`.
2. To keep a repo out of the automatic sections, add `owner/name` to `ignore`.
3. Run `npm test`, then commit and push. The Action deploys it.

## Run it locally (Windows)

You need Node 22.22 or newer.

```powershell
npm install
npm run dev        # http://localhost:4321
npm test           # unit tests, no network
npm run build      # type-check + build into dist/
npm run snapshot   # optional: refresh the fallback snapshot from live GitHub data, then commit it
```

For a higher rate limit locally, set a token first (`$env:GITHUB_TOKEN = "..."`). Without one, the build uses unauthenticated requests (60 an hour), which is enough.

## If the daily rebuild stops

GitHub turns off scheduled workflows in a public repo after **60 days with no activity in the repo**. The daily rebuild doesn't commit anything, so it doesn't count as activity. To turn it back on: open the repo on GitHub, then **Actions → Deploy → Enable workflow**, and click **Run workflow** once. Any push to `main` also resets the 60-day clock.

## What's in the repo

| Path | What it is |
|---|---|
| `src/pages/index.astro` | The page: loads the data, lays out the sections |
| `src/components/` | Header, Hero (the pixel scene), Section, Row, FindPalette, Footer |
| `src/lib/github.ts` | Build-time GitHub data, its filters, and the snapshot fallback |
| `src/content/projects.json` | Curated projects and the ignore list |
| `src/data/github-snapshot.json` | Last good GitHub data, used when the API fails |
| `tests/` | Vitest tests with recorded-shape fixtures |
| `.github/workflows/deploy.yml` | Build, test and deploy, daily and on push |
| `DESIGN.md`, `CONTENT.md`, `EXPLAIN.md` | Design system, source copy, code walkthrough |
