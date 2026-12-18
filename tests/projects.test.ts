import { describe, expect, it } from 'vitest';
import raw from '../src/content/projects.json';
import { parseProjects } from '../src/lib/projects.ts';

describe('projects.json', () => {
  it('has 8 valid entries in order, latch and e-barcs without a repo', () => {
    const pf = parseProjects(raw);
    expect(pf.projects).toHaveLength(8);
    expect(pf.projects.map((p) => p.slug)).toEqual(['corridor', 'deck', 'loopz', 'clavis', 'fairvalue', 'chat', 'e-barcs', 'latch']);
    expect(pf.projects.find((p) => p.slug === 'latch')?.repo).toBeNull();
    expect(pf.projects.find((p) => p.slug === 'e-barcs')?.repo).toBeNull();
    expect(pf.ignore).toContain('miracledoescode/miracledoescode.github.io');
  });
  it('rejects a missing field, a bad repo and a duplicate slug', () => {
    const one = structuredClone(raw);
    const base = one.projects[0]!;
    expect(() => parseProjects({ ...one, projects: [{ ...base, copy: '' }] })).toThrow(/copy/);
    expect(() => parseProjects({ ...one, projects: [{ ...base, repo: 'not a repo' }] })).toThrow(/repo/);
    expect(() => parseProjects({ ...one, projects: [base, base] })).toThrow(/duplicate/);
  });
});
