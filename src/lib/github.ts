// Build-time GitHub data. Runs once per build (locally or in the daily Action), never in the browser.
// Pure helpers do the filtering; the fetch functions take an injected Fetcher so tests use fixtures.
import type { Fetcher, GithubData, Project, ProjectsFile, Row, WorkRow } from './types.ts';

export const USER = 'miracledoescode';
const DAY = 86_400_000;

// Words the site must never show (copy rules 1 and 2). Stored reversed so no committed file
// contains them; the regex is assembled at runtime.
const REVERSED = ['edualc', 'tneduts'];
export const BANNED = new RegExp(REVERSED.map((w) => [...w].reverse().join('')).join('|'), 'i');
export const isClean = (...texts: (string | null | undefined)[]): boolean =>
  texts.every((t) => !t || !BANNED.test(t));

// ---------- tiny readers for untyped JSON ----------
type Obj = Record<string, unknown>;
const obj = (u: unknown): Obj | null => (u && typeof u === 'object' && !Array.isArray(u) ? (u as Obj) : null);
const str = (o: Obj | null, k: string): string | null => (o && typeof o[k] === 'string' ? (o[k] as string) : null);
const arr = (u: unknown): unknown[] => (Array.isArray(u) ? u : []);

export class HttpError extends Error {
  readonly status: number;
  constructor(status: number, path: string) {
    super(`GitHub ${status} for ${path}`);
    this.status = status;
  }
}

const isIgnored = (repo: string, ignore: string[]) =>
  ignore.some((i) => i.toLowerCase() === repo.toLowerCase());

export const firstLine = (s: string) => s.split('\n')[0]!.trim();

/** "mar 2026", in UTC. */
export const monthYear = (d: Date) =>
  d.toLocaleString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }).toLowerCase();
/** "dec 08", in UTC. */
export const monthDay = (d: Date) =>
  d.toLocaleString('en-US', { month: 'short', day: '2-digit', timeZone: 'UTC' }).toLowerCase();

/** status_override wins; else "active" if the last activity is within 30 days of the build. */
export function statusFor(lastActivity: string | null, override: string | null, now: Date): string | null {
  if (override) return override;
  if (!lastActivity) return null; // unknown: show the label alone
  const t = new Date(lastActivity);
  return now.getTime() - t.getTime() <= 30 * DAY ? 'active' : `quiet since ${monthYear(t)}`;
}

/** Merge, chore and version-bump commits are noise in "recently". */
export const isSkippableCommit = (msg: string) => /^(merge\b|chore\b|bump\b|build\(deps)/i.test(msg.trim());

/** `confirmedPublic` must be true before a repo is linked. */
export function workRow(p: Project, lastActivity: string | null, now: Date, confirmedPublic: boolean): WorkRow {
  const status = statusFor(lastActivity, p.status_override, now);
  return {
    name: p.title,
    url: p.repo && confirmedPublic ? `https://github.com/${p.repo}` : null,
    desc: p.copy,
    label: status ? `${p.label} · ${status}` : p.label,
    lastActivity,
  };
}

// ---------- fetching ----------
export function makeFetcher(token?: string, base = 'https://api.github.com'): Fetcher {
  const cache = new Map<string, Promise<unknown>>();
  return (path) => {
    let p = cache.get(path);
    if (!p) {
      p = (async () => {
        const res = await fetch(`${base}/${path}`, {
          signal: AbortSignal.timeout(10_000), // a hung request falls back instead of stalling the build
          headers: {
            Accept: 'application/vnd.github+json',
            'User-Agent': 'portfolio-build',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        });
        if (!res.ok) throw new HttpError(res.status, path);
        return res.json() as Promise<unknown>;
      })();
      cache.set(path, p);
    }
    return p;
  };
}

/** The repo object, only if it is public. Private or missing repos return null. */
async function publicRepo(f: Fetcher, repo: string): Promise<Obj | null> {
  try {
    const r = obj(await f(`repos/${repo}`));
    return r && r['private'] === false ? r : null;
  } catch (e) {
    if (e instanceof HttpError && e.status === 404) return null;
    throw e;
  }
}

export async function fetchWork(f: Fetcher, pf: ProjectsFile, now: Date): Promise<WorkRow[]> {
  return Promise.all(
    pf.projects.map(async (p) => {
      if (!p.repo) return workRow(p, null, now, false);
      const repo = await publicRepo(f, p.repo);
      if (!repo) return workRow(p, null, now, false); // never link a repo that isn't public
      let commits: unknown = [];
      try {
        commits = await f(`repos/${p.repo}/commits?per_page=1`);
      } catch (e) {
        if (!(e instanceof HttpError && e.status === 409)) throw e; // 409 = empty repo
      }
      const latest = obj(arr(commits)[0]);
      const date = str(obj(obj(latest?.['commit'] ?? null)?.['committer'] ?? null), 'date') ?? str(repo, 'pushed_at');
      return workRow(p, date, now, true);
    }),
  );
}

interface Activity { repo: string; date: string; headline: string; url: string; pr?: number }

export async function fetchRecently(f: Fetcher, pf: ProjectsFile, n = 5): Promise<Row[]> {
  const events = arr(await f(`users/${USER}/events/public?per_page=100`));
  const out: Activity[] = [];
  const add = (a: Activity) => { if (isClean(a.repo, a.headline, a.url)) out.push(a); }; // guard before counting
  const seen = new Set<string>();
  for (const raw of events) {
    if (out.length >= n + 3) break; // a few spare rows, because squash duplicates are removed below
    const e = obj(raw);
    const repo = str(obj(e?.['repo'] ?? null), 'name');
    const date = str(e, 'created_at');
    const payload = obj(e?.['payload'] ?? null);
    if (!e || !repo || !date || !payload || isIgnored(repo, pf.ignore)) continue;

    if (e['type'] === 'PushEvent') {
      const head = str(payload, 'head');
      const meta = await publicRepo(f, repo);
      // Only the default branch: feature-branch names can carry tool names.
      if (!head || !meta || str(payload, 'ref') !== `refs/heads/${str(meta, 'default_branch')}`) continue;
      if (seen.has(head)) continue;
      seen.add(head);
      const c = obj(await f(`repos/${repo}/commits/${head}`));
      const msg = str(obj(c?.['commit'] ?? null), 'message');
      if (!msg || isSkippableCommit(msg)) continue;
      add({ repo, date, headline: firstLine(msg), url: str(c, 'html_url') ?? `https://github.com/${repo}` });
    } else if (e['type'] === 'PullRequestEvent') {
      const action = str(payload, 'action');
      const num = payload['number'];
      if ((action !== 'merged' && action !== 'closed') || typeof num !== 'number' || seen.has(`${repo}#${num}`)) continue;
      seen.add(`${repo}#${num}`);
      if (!(await publicRepo(f, repo))) continue;
      const full = obj(await f(`repos/${repo}/pulls/${num}`));
      const title = str(full, 'title');
      if (!title || !str(full, 'merged_at')) continue; // closed without merging
      add({ repo, date, headline: title, url: str(full, 'html_url') ?? `https://github.com/${repo}/pull/${num}`, pr: num });
    }
  }
  // A squash merge shows up as both a PR and a "Title (#18)" commit: keep the PR.
  const prs = out.filter((a) => a.pr !== undefined);
  const dup = (a: Activity) => {
    if (a.pr !== undefined) return false;
    const m = /\(#(\d+)\)$/.exec(a.headline);
    return prs.some((p) => p.repo === a.repo && (p.pr === Number(m?.[1]) || p.headline === a.headline));
  };
  return out.filter((a) => !dup(a)).slice(0, n).map((a) => ({ name: a.repo.split('/')[1]!, url: a.url, desc: a.headline, label: monthDay(new Date(a.date)) }));
}

export async function fetchOpenSource(f: Fetcher, pf: ProjectsFile): Promise<Row[]> {
  const q = encodeURIComponent(`author:${USER} is:pr is:merged -user:${USER}`);
  const res = obj(await f(`search/issues?q=${q}&sort=updated&order=desc&per_page=50`));
  const rows: (Row & { closed: string })[] = [];
  for (const raw of arr(res?.['items'])) {
    const it = obj(raw);
    const repo = str(it, 'repository_url')?.replace('https://api.github.com/repos/', '') ?? null;
    const title = str(it, 'title');
    const url = str(it, 'html_url');
    const closed = str(it, 'closed_at');
    if (!repo || !title || !url || !closed || isIgnored(repo, pf.ignore) || !isClean(repo, title, url)) continue;
    // A personal token also sees private repos; only public ones may appear on the site.
    if (!(await publicRepo(f, repo))) continue;
    rows.push({ name: repo, url, desc: title, label: monthYear(new Date(closed)), closed });
  }
  return rows.sort((a, b) => b.closed.localeCompare(a.closed)).map(({ closed: _c, ...r }) => r);
}

export async function fetchAlso(f: Fetcher, pf: ProjectsFile): Promise<Row[]> {
  const listed = new Set(pf.projects.flatMap((p) => (p.repo ? [p.repo.toLowerCase()] : [])));
  const repos = arr(await f(`users/${USER}/repos?type=owner&sort=created&per_page=100`)).map(obj);
  return repos
    .filter((r): r is Obj => !!r && r['fork'] === false && r['private'] === false)
    .filter((r) => {
      const name = str(r, 'full_name') ?? '';
      const desc = str(r, 'description');
      return !!desc && !listed.has(name.toLowerCase()) && !isIgnored(name, pf.ignore) && isClean(name, desc);
    })
    .sort((a, b) => (str(b, 'created_at') ?? '').localeCompare(str(a, 'created_at') ?? ''))
    .map((r) => ({
      name: str(r, 'name')!,
      url: str(r, 'html_url'),
      desc: str(r, 'description')!,
      label: (str(r, 'language') ?? 'repo').toLowerCase(),
    }));
}

/** Each section falls back to the last good snapshot on its own, so one failure never breaks the build. */
export async function getGithubData(opts: {
  fetcher: Fetcher;
  projects: ProjectsFile;
  snapshot: GithubData;
  now: Date;
  log?: (m: string) => void;
}): Promise<GithubData & { live: boolean }> {
  const { fetcher: f, projects: pf, snapshot, now, log = console.warn } = opts;
  let live = true;
  const safe = async (name: 'recently' | 'openSource' | 'also', run: () => Promise<Row[]>) => {
    try {
      return await run();
    } catch (e) {
      live = false;
      log(`[github] ${name}: ${(e as Error).message}; using snapshot from ${snapshot.generatedAt}`);
      return snapshot[name];
    }
  };
  // Work copy always comes from projects.json; only the status label falls back to the snapshot.
  const workFallback = async () => {
    try {
      return await fetchWork(f, pf, now);
    } catch (e) {
      live = false;
      log(`[github] work: ${(e as Error).message}; using snapshot status from ${snapshot.generatedAt}`);
      // Recompute status from the stored date (so overrides and the 30-day rule stay current), and
      // only link a repo the last good build confirmed public.
      return pf.projects.map((p) => {
        const old = snapshot.work.find((r) => r.name === p.title);
        return workRow(p, old?.lastActivity ?? null, now, !!old?.url);
      });
    }
  };
  const [work, recently, openSource, also] = await Promise.all([
    workFallback(),
    safe('recently', () => fetchRecently(f, pf)),
    safe('openSource', () => fetchOpenSource(f, pf)),
    safe('also', () => fetchAlso(f, pf)),
  ]);
  return { generatedAt: now.toISOString(), work, recently, openSource, also, live };
}
