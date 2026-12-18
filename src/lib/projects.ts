import type { Project, ProjectsFile } from './types.ts';

const REPO = /^[\w.-]+\/[\w.-]+$/;
const isStr = (v: unknown): v is string => typeof v === 'string' && v.length > 0;

function checkProject(u: unknown, i: number): Project {
  const p = u as Record<string, unknown> | null;
  const bad = (f: string) => new Error(`projects.json: entry ${i} has a bad "${f}"`);
  if (!p || typeof p !== 'object') throw bad('entry');
  for (const f of ['slug', 'title', 'copy', 'label'] as const) if (!isStr(p[f])) throw bad(f);
  if (!(p['repo'] === null || (isStr(p['repo']) && REPO.test(p['repo'])))) throw bad('repo');
  if (!Array.isArray(p['stack']) || !p['stack'].every(isStr)) throw bad('stack');
  if (!(p['status_override'] === null || isStr(p['status_override']))) throw bad('status_override');
  if (typeof p['order'] !== 'number') throw bad('order');
  return p as unknown as Project;
}

/** Validates projects.json and returns projects sorted by `order`. Throws on any bad field. */
export function parseProjects(u: unknown): ProjectsFile {
  const f = u as Record<string, unknown> | null;
  if (!f || !Array.isArray(f['projects'])) throw new Error('projects.json: missing "projects" array');
  if (!Array.isArray(f['ignore']) || !f['ignore'].every((r) => isStr(r) && REPO.test(r)))
    throw new Error('projects.json: "ignore" must be a list of owner/name strings');
  const projects = f['projects'].map(checkProject);
  const slugs = new Set(projects.map((p) => p.slug));
  if (slugs.size !== projects.length) throw new Error('projects.json: duplicate slug');
  return { projects: [...projects].sort((a, b) => a.order - b.order), ignore: f['ignore'] as string[] };
}
