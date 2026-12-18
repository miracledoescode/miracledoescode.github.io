export interface Project {
  slug: string;
  title: string;
  repo: string | null; // "owner/name", or null for work with no public code
  stack: string[];
  copy: string;
  label: string;
  status_override: string | null;
  order: number;
}
export interface ProjectsFile { projects: Project[]; ignore: string[] }

export interface Row {
  name: string;
  url: string | null; // null = not a link
  desc: string;
  label: string;
}
export interface GithubData {
  generatedAt: string;
  work: Row[];
  recently: Row[];
  openSource: Row[];
  also: Row[];
}
export type Fetcher = (path: string) => Promise<unknown>;
