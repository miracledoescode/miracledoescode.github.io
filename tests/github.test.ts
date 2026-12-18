import { describe, expect, it } from 'vitest';
import raw from '../src/content/projects.json';
import snapshotRaw from '../src/data/github-snapshot.json';
import {
  BANNED, HttpError, fetchAlso, fetchOpenSource, fetchRecently, fetchWork, getGithubData, isClean,
  isSkippableCommit, statusFor,
} from '../src/lib/github.ts';
import { parseProjects } from '../src/lib/projects.ts';
import type { Fetcher, GithubData } from '../src/lib/types.ts';
import { BANNED_A, BANNED_B, NOW, STATUS, api } from './fixtures/api.ts';

const pf = parseProjects(raw);
const fake: Fetcher = async (path) => {
  if (STATUS[path]) throw new HttpError(STATUS[path], path);
  if (path in api) return api[path];
  throw new HttpError(404, path);
};
const rateLimited: Fetcher = async (path) => { throw new HttpError(403, path); };
const snapshot = snapshotRaw as GithubData;

describe('statusFor', () => {
  it('is active within 30 days of the build', () => {
    expect(statusFor('2026-11-19T06:00:00Z', null, NOW)).toBe('active');
  });
  it('is quiet since <mon yyyy> after 30 days', () => {
    expect(statusFor('2026-11-17T00:00:00Z', null, NOW)).toBe('quiet since nov 2026');
    expect(statusFor('2026-03-31T23:30:00Z', null, NOW)).toBe('quiet since mar 2026');
  });
  it('lets status_override win', () => {
    expect(statusFor('2026-12-17T00:00:00Z', 'paused', NOW)).toBe('paused');
  });
});

describe('guards', () => {
  it('banned words are caught in any case, clean text passes', () => {
    expect(BANNED.test(BANNED_A)).toBe(true);
    expect(isClean('fine', `a ${BANNED_B}`)).toBe(false);
    expect(isClean('backend engineer', null, undefined)).toBe(true);
  });
  it('skips merge, chore and bump commits', () => {
    for (const m of ['Merge pull request #3 from a/b', 'chore: tidy', 'chore(deps): x', 'bump version']) expect(isSkippableCommit(m)).toBe(true);
    expect(isSkippableCommit('Add matcher')).toBe(false);
  });
});

describe('work', () => {
  it('builds 8 rows: override wins, active within 30 days, quiet after; no-repo rows are not links', async () => {
    const rows = await fetchWork(fake, pf, NOW);
    expect(rows).toHaveLength(8);
    const by = (n: string) => rows.find((r) => r.name === n)!;
    expect(by('corridor').label).toBe('go · paused');
    expect(by('deck').label).toBe('go · active');
    expect(by('loopz').label).toBe('typescript · quiet since oct 2026');
    expect(by('latch')).toMatchObject({ url: null, label: 'private · in progress' });
    expect(by('e-Barcs onboarding and KYC').url).toBeNull();
    expect(by('chat').label).toBe('javascript · quiet since jul 2026'); // empty repo (409) -> pushed_at
    expect(by('deck').lastActivity).toBe('2026-12-10T10:00:00Z');
  });
  it('shows just the label when the date is unknown', () => {
    expect(statusFor(null, null, NOW)).toBeNull();
  });
});

describe('recently', () => {
  it('keeps default-branch pushes and merged PRs, newest first, max 5, with guards applied', async () => {
    const rows = await fetchRecently(fake, pf);
    expect(rows.map((r) => r.desc)).toEqual([
      'Write the case study README',
      'Mark corridor as paused',
      'Photo mode: trained dish classifier',
      'Check agent CLIs in parallel',
      'Skip node_modules when discovering skills',
    ]);
    const all = JSON.stringify(rows);
    expect(isClean(all)).toBe(true); // no feature-branch push, no banned commit text
    expect(all).not.toContain('Merge pull request'); // merge commit skipped
    expect(all).not.toContain('private-tool'); // private repo PR dropped
    expect(all).not.toContain('miracledoescode.github.io'); // ignored repo
    expect(all).not.toContain('(#18)'); // squash commit deduped against its PR
    expect(all).not.toContain('Abandoned idea'); // closed without merging
    expect(rows[1]).toMatchObject({ name: 'corridor', label: 'dec 08' });
  });
});

describe('open source', () => {
  it('drops private, unknown, ignored and banned repos', async () => {
    const rows = await fetchOpenSource(fake, pf);
    expect(rows.map((r) => r.name)).toEqual(['Jothankato05/Pronexa', 'IAmTomShaw/f1-race-replay']); // newest merge first
    expect(rows[1]!.label).toBe('jun 2026');
  });
});

describe('also on github', () => {
  it('keeps public non-fork repos with a description that are not listed or ignored, newest first', async () => {
    const rows = await fetchAlso(fake, pf);
    expect(rows.map((r) => r.name)).toEqual(['newtool', 'older']);
    expect(rows[0]!.label).toBe('go');
  });
});

describe('fallback', () => {
  it('uses the snapshot when GitHub fails, and keeps current copy for work', async () => {
    const logs: string[] = [];
    const d = await getGithubData({ fetcher: rateLimited, projects: pf, snapshot, now: NOW, log: (m) => logs.push(m) });
    expect(d.live).toBe(false);
    expect(d.recently).toEqual(snapshot.recently);
    expect(d.openSource).toEqual(snapshot.openSource);
    expect(d.also).toEqual(snapshot.also);
    expect(d.work).toHaveLength(8);
    expect(d.work[0]!.desc).toBe(pf.projects[0]!.copy);
    expect(logs.length).toBe(4);
  });
  it('recomputes fallback status from the stored date: stale "active" decays, new overrides win, unconfirmed repos are not linked', async () => {
    const later = new Date('2027-03-01T00:00:00Z');
    const snap: GithubData = { ...snapshot, work: [
      { name: 'deck', url: 'https://github.com/dev-dami/deck', desc: 'old', label: 'go · active', lastActivity: '2026-12-10T10:00:00Z' },
      { name: 'loopz', url: null, desc: 'old', label: 'typescript', lastActivity: null },
    ] };
    const withOverride = { ...pf, projects: pf.projects.map((p) => (p.slug === 'clavis' ? { ...p, status_override: 'archived' } : p)) };
    const d = await getGithubData({ fetcher: rateLimited, projects: withOverride, snapshot: snap, now: later, log: () => {} });
    const by = (n: string) => d.work.find((r) => r.name === n)!;
    expect(by('deck')).toMatchObject({ label: 'go · quiet since dec 2026', url: 'https://github.com/dev-dami/deck', desc: pf.projects[1]!.copy });
    expect(by('loopz').url).toBeNull();
    expect(by('clavis').label).toBe('python · archived');
  });
  it('falls back per section: one failing section leaves the others live', async () => {
    const searchDown: Fetcher = (path) => (path.startsWith('search/') ? rateLimited(path) : fake(path));
    const d = await getGithubData({ fetcher: searchDown, projects: pf, snapshot, now: NOW, log: () => {} });
    expect(d.live).toBe(false);
    expect(d.openSource).toEqual(snapshot.openSource);
    expect(d.also.map((r) => r.name)).toEqual(['newtool', 'older']);
    expect(d.recently).toHaveLength(5);
  });
  it('is live when every section succeeds', async () => {
    const d = await getGithubData({ fetcher: fake, projects: pf, snapshot, now: NOW, log: () => {} });
    expect(d.live).toBe(true);
  });
  it('snapshot itself is clean and well-formed', () => {
    expect(isClean(JSON.stringify(snapshot))).toBe(true);
    for (const k of ['work', 'recently', 'openSource', 'also'] as const) expect(Array.isArray(snapshot[k])).toBe(true);
  });
});

describe('committed files', () => {
  it('contain neither banned word (copy rules 1 and 2)', () => {
    const files = import.meta.glob<string>(
      ['../src/**/*', '../scripts/**/*', '../docs/**/*', '../CONTENT.md', '../DESIGN.md', '../EXPLAIN.md', '../README.md', // committed docs only: local, git-ignored notes may name the tools
       '../.github/**/*', '../public/**/*.svg', '../tests/**/*', '../package.json', '../.gitignore', '../astro.config.mjs'],
      { query: '?raw', import: 'default', eager: true },
    );
    expect(Object.keys(files).length).toBeGreaterThan(10);
    for (const [f, text] of Object.entries(files)) expect(isClean(text), f).toBe(true);
  });
});

describe('escaping', () => {
  it('no component renders raw HTML', () => {
    const files = import.meta.glob<string>('../src/**/*.{astro,ts,js,mjs,md,mdx}', { query: '?raw', import: 'default', eager: true });
    expect(Object.keys(files).length).toBeGreaterThan(2);
    for (const [f, text] of Object.entries(files)) expect(text, f).not.toMatch(/set:html|innerHTML/);
  });
});
