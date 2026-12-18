// Refreshes src/data/github-snapshot.json from live GitHub data. Run locally: `npm run snapshot`.
// Writes only when every section came back live, and never in CI (the daily build must not commit).
import { readFileSync, writeFileSync } from 'node:fs';
import { getGithubData, isClean, makeFetcher } from '../src/lib/github.ts';
import { parseProjects } from '../src/lib/projects.ts';

if (process.env.CI) { console.error('snapshot: refusing to write in CI'); process.exit(1); }
const read = (p) => JSON.parse(readFileSync(new URL(p, import.meta.url), 'utf8'));
const data = await getGithubData({
  fetcher: makeFetcher(process.env.GITHUB_TOKEN),
  projects: parseProjects(read('../src/content/projects.json')),
  snapshot: read('../src/data/github-snapshot.json'),
  now: new Date(),
});
const { live, ...snap } = data;
const text = JSON.stringify(snap, null, 2) + '\n';
if (!live || !isClean(text)) { console.error('snapshot: not written (a section failed or failed the word guard)'); process.exit(1); }
writeFileSync(new URL('../src/data/github-snapshot.json', import.meta.url), text);
console.log(`snapshot: wrote ${snap.work.length} work, ${snap.recently.length} recently, ${snap.openSource.length} open source, ${snap.also.length} also`);
