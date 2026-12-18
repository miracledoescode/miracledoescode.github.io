// Recorded-shape GitHub API responses (trimmed to the fields the code reads). Shapes match
// what the API returned on 2026-12-18: PushEvent payloads carry no commits, and
// PullRequestEvent payloads carry no title. No network is used in tests.
const rev = (s: string) => [...s].reverse().join('');
export const BANNED_A = rev('edualC'); // first banned word, built at runtime
export const BANNED_B = rev('tneduts');

const repo = (full: string, extra: Record<string, unknown> = {}) => ({
  full_name: full, name: full.split('/')[1], private: false, fork: false, default_branch: 'main',
  html_url: `https://github.com/${full}`, pushed_at: '2026-12-08T14:43:24Z', created_at: '2026-01-01T00:00:00Z',
  description: null, language: null, ...extra,
});
const commit = (sha: string, message: string, date = '2026-12-08T14:00:00Z') => ({
  sha, html_url: `https://github.com/x/y/commit/${sha}`, commit: { message, committer: { date } },
});
const push = (repoName: string, ref: string, head: string, created: string) => ({
  type: 'PushEvent', repo: { name: repoName }, created_at: created,
  payload: { repository_id: 1, push_id: 1, ref, head, before: '0000' },
});
const prEvent = (repoName: string, number: number, action: string, created: string) => ({
  type: 'PullRequestEvent', repo: { name: repoName }, created_at: created,
  payload: { action, number, pull_request: { url: `https://api.github.com/repos/${repoName}/pulls/${number}` } },
});

export const STATUS: Record<string, number> = { 'repos/miracledoescode/chat/commits?per_page=1': 409 };

export const NOW = new Date('2026-12-18T05:17:00Z');

export const api: Record<string, unknown> = {
  // work
  'repos/miracledoescode/corridor': repo('miracledoescode/corridor'),
  'repos/miracledoescode/corridor/commits?per_page=1': [commit('c1', 'pause ingestion', '2026-12-08T14:00:00Z')],
  'repos/dev-dami/deck': repo('dev-dami/deck'),
  'repos/dev-dami/deck/commits?per_page=1': [commit('d1', 'tui: tabs', '2026-12-10T10:00:00Z')],
  'repos/miracledoescode/loopz': repo('miracledoescode/loopz'),
  'repos/miracledoescode/loopz/commits?per_page=1': [commit('l1', 'timer', '2026-10-24T11:01:54Z')],
  'repos/miracledoescode/clavis': repo('miracledoescode/clavis'),
  'repos/miracledoescode/clavis/commits?per_page=1': [commit('k1', 'x', '2026-09-19T17:55:40Z')],
  'repos/miracledoescode/fairvalue': repo('miracledoescode/fairvalue'),
  'repos/miracledoescode/fairvalue/commits?per_page=1': [commit('f1', 'x', '2026-08-12T15:04:13Z')],
  // chat's commits endpoint answers 409 (empty repo) in tests; status then comes from pushed_at.
  'repos/miracledoescode/chat': repo('miracledoescode/chat', { pushed_at: '2026-07-30T15:21:17Z' }),

  // recently
  'users/miracledoescode/events/public?per_page=100': [
    { type: 'WatchEvent', repo: { name: 'someone/thing' }, created_at: '2026-12-11T20:20:41Z', payload: { action: 'started' } },
    push('miracledoescode/corridor', `refs/heads/${BANNED_A.toLowerCase()}/review-x`, 'feat1', '2026-12-08T14:08:27Z'),
    push('miracledoescode/corridor', 'refs/heads/main', 'squash1', '2026-12-08T14:08:30Z'),
    prEvent('miracledoescode/corridor', 18, 'merged', '2026-12-08T14:08:28Z'),
    prEvent('miracledoescode/corridor', 19, 'closed', '2026-12-08T14:08:28Z'),
    push('miracledoescode/corridor', 'refs/heads/main', 'main1', '2026-12-08T14:08:29Z'),
    push('miracledoescode/corridor', 'refs/heads/main', 'merge1', '2026-12-08T14:00:00Z'),
    push('miracledoescode/corridor', 'refs/heads/main', 'dirty1', '2026-12-07T14:00:00Z'),
    push('miracledoescode/miracledoescode.github.io', 'refs/heads/main', 'site1', '2026-11-30T18:41:44Z'),
    prEvent('Jothankato05/Pronexa', 3, 'merged', '2026-11-21T07:06:08Z'),
    prEvent('Jothankato05/Pronexa', 4, 'opened', '2026-11-21T04:14:47Z'),
    prEvent('someorg/private-tool', 9, 'merged', '2026-11-01T00:00:00Z'),
    push('dev-dami/deck', 'refs/heads/main', 'deck1', '2026-10-23T21:44:08Z'),
    push('dev-dami/deck', 'refs/heads/main', 'deck2', '2026-10-22T21:44:08Z'),
    push('dev-dami/deck', 'refs/heads/main', 'deck3', '2026-10-21T21:44:08Z'),
  ],
  'repos/miracledoescode/corridor/pulls/18': { title: 'Write the case study README', html_url: 'https://github.com/miracledoescode/corridor/pull/18', merged_at: '2026-12-08T14:08:28Z' },
  'repos/miracledoescode/corridor/commits/squash1': commit('squash1', 'Write the case study README (#18)'),
  'repos/miracledoescode/corridor/pulls/19': { title: 'Abandoned idea', html_url: 'https://github.com/miracledoescode/corridor/pull/19', merged_at: null },
  'repos/miracledoescode/corridor/commits/main1': commit('main1', 'Mark corridor as paused\n\nlong body'),
  'repos/miracledoescode/corridor/commits/merge1': commit('merge1', 'Merge pull request #17 from x/y'),
  'repos/miracledoescode/corridor/commits/dirty1': commit('dirty1', `notes from ${BANNED_A} session`),
  'repos/Jothankato05/Pronexa': repo('Jothankato05/Pronexa'),
  'repos/Jothankato05/Pronexa/pulls/3': { title: 'Photo mode: trained dish classifier', html_url: 'https://github.com/Jothankato05/Pronexa/pull/3', merged_at: '2026-11-21T07:06:08Z' },
  'repos/someorg/private-tool': repo('someorg/private-tool', { private: true }),
  'repos/dev-dami/deck/commits/deck1': commit('deck1', 'Check agent CLIs in parallel'),
  'repos/dev-dami/deck/commits/deck2': commit('deck2', 'chore: bump deps'),
  'repos/dev-dami/deck/commits/deck3': commit('deck3', 'Skip node_modules when discovering skills'),

  // open source (search). With a personal token, search also returns PRs to private repos;
  // privateorg/app answers 404 (no access) and someorg/secret answers private: true.
  [`search/issues?q=${encodeURIComponent('author:miracledoescode is:pr is:merged -user:miracledoescode')}&sort=updated&order=desc&per_page=50`]: {
    total_count: 5,
    items: [
      { title: 'Photo mode: trained dish classifier', repository_url: 'https://api.github.com/repos/Jothankato05/Pronexa', html_url: 'https://github.com/Jothankato05/Pronexa/pull/3', closed_at: '2026-11-21T07:06:08Z' },
      { title: 'private change', repository_url: 'https://api.github.com/repos/privateorg/app', html_url: 'https://github.com/privateorg/app/pull/4', closed_at: '2026-09-17T08:32:34Z' },
      { title: 'internal tweak', repository_url: 'https://api.github.com/repos/someorg/secret', html_url: 'https://github.com/someorg/secret/pull/1', closed_at: '2026-09-01T00:00:00Z' },
      { title: 'Cleanup obsolete gap computation code', repository_url: 'https://api.github.com/repos/IAmTomShaw/f1-race-replay', html_url: 'https://github.com/IAmTomShaw/f1-race-replay/pull/306', closed_at: '2026-06-28T19:33:36Z' },
      { title: `${BANNED_B} portal fix`, repository_url: 'https://api.github.com/repos/IzzyCoding17/Eazy-Code', html_url: 'https://github.com/IzzyCoding17/Eazy-Code/pull/2', closed_at: '2025-07-02T22:26:06Z' },
    ],
  },
  'repos/IAmTomShaw/f1-race-replay': repo('IAmTomShaw/f1-race-replay'),
  'repos/someorg/secret': repo('someorg/secret', { private: true }),
  'repos/IzzyCoding17/Eazy-Code': repo('IzzyCoding17/Eazy-Code'),

  // also on github
  'users/miracledoescode/repos?type=owner&sort=created&per_page=100': [
    repo('miracledoescode/corridor', { description: 'listed project' }),
    repo('miracledoescode/newtool', { description: 'A new public tool', language: 'Go', created_at: '2026-12-15T00:00:00Z' }),
    repo('miracledoescode/older', { description: 'Older public repo', language: 'Python', created_at: '2026-03-01T00:00:00Z' }),
    repo('miracledoescode/nodesc'),
    repo('miracledoescode/afork', { fork: true, description: 'a fork' }),
    repo('miracledoescode/hidden', { private: true, description: 'private' }),
    repo('miracledoescode/Streamlit-apps', { description: 'ignored learning repo' }),
    repo('miracledoescode/dirty', { description: `${BANNED_A} setup` }),
  ],
};
