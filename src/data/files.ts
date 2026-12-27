import { Trie } from '../lib/trie';

export type FileId =
  | 'home'
  | 'intro'
  | 'experience'
  | 'skills'
  | 'achievements'
  | 'css'
  | 'agents'
  | 'contact'
  | 'gitignore'
  | 'pkg'
  | 'readme';

export interface TocItem {
  /** Shown in the outline. Often shorter than the heading it points at. */
  label: string;
  /** Element id to scroll to. */
  anchor: string;
}

export interface FileMeta {
  /** Name as it appears in the explorer and tab strip. */
  name: string;
  /** Path shown as the palette hint. */
  path: string;
  /** Two-or-three character type badge. */
  tag: string;
  /** Language shown in the status bar. */
  lang: string;
  /** Breadcrumb above the page. */
  crumb: string;
  /** Section headings, mirrored into the right-hand outline. */
  toc: TocItem[];
  /** Keywords indexed into the trie for ⌘P. */
  words: string[];
}

export const FILES: Record<FileId, FileMeta> = {
  home: {
    name: 'home.tsx',
    path: 'src/home.tsx',
    tag: 'tsx',
    lang: 'TypeScript',
    crumb: 'src › home.tsx',
    toc: [],
    words: ['home', 'index', 'start', 'aryan', 'kamal', 'landing'],
  },
  intro: {
    name: 'about.tsx',
    path: 'src/about.tsx',
    tag: 'tsx',
    lang: 'TypeScript',
    crumb: 'src › about.tsx',
    toc: [{ label: 'What I do', anchor: 's-what' }, { label: 'Education', anchor: 's-edu' }, { label: 'Outside work', anchor: 's-away' }],
    words: ['about', 'background', 'introduction', 'education', 'resume', 'currently', 'aryan'],
  },
  experience: {
    name: 'experience.tsx',
    path: 'src/experience.tsx',
    tag: 'tsx',
    lang: 'TypeScript',
    crumb: 'src › experience.tsx',
    toc: [{ label: 'Industry experience', anchor: 's-industry' }, { label: 'Leadership', anchor: 's-por' }],
    words: [
      'experience', 'work', 'superleap', 'xelron', 'airdawg', 'prodigy', 'shipd',
      'intern', 'leadership', 'inspire',
    ],
  },
  skills: {
    name: 'skills.json',
    path: 'src/skills.json',
    tag: '{ }',
    lang: 'JSON',
    crumb: 'src › skills.json',
    toc: [{ label: 'Languages', anchor: 's-languages' }, { label: 'Frontend', anchor: 's-frontend' }, { label: 'Backend & data', anchor: 's-backend' }, { label: 'Tools', anchor: 's-tools' }, { label: 'AI & LLM', anchor: 's-ai' }],
    words: [
      'skills', 'stack', 'javascript', 'typescript', 'react', 'next', 'node', 'express',
      'mongodb', 'postgresql', 'python', 'linux', 'socket', 'graphql', 'tailwind',
      'redux', 'zustand', 'prisma', 'redis', 'temporal',
    ],
  },
  achievements: {
    name: 'achievements.tsx',
    path: 'src/achievements.tsx',
    tag: 'tsx',
    lang: 'TypeScript',
    crumb: 'src › achievements.tsx',
    toc: [{ label: 'LeetCode', anchor: 's-leetcode' }, { label: 'CodeChef', anchor: 's-codechef' }, { label: 'DSA & CP', anchor: 's-dsa' }],
    words: [
      'achievements', 'leetcode', 'codechef', 'codeforces', 'knight', 'dsa',
      'contest', 'rating',
    ],
  },
  css: {
    name: 'index.css',
    path: 'src/index.css',
    tag: 'css',
    lang: 'CSS',
    crumb: 'src › index.css',
    toc: [],
    words: ['css', 'index', 'style', 'theme', 'colors', 'palette', 'tokens'],
  },
  pkg: {
    name: 'package.json',
    path: 'package.json',
    tag: '{ }',
    lang: 'JSON',
    crumb: 'package.json',
    toc: [],
    words: ['package', 'json', 'dependencies', 'scripts', 'npm', 'node', 'manifest'],
  },
  gitignore: {
    name: '.gitignore',
    path: '.gitignore',
    tag: 'git',
    lang: 'Ignore',
    crumb: '.gitignore',
    toc: [],
    words: ['gitignore', 'git', 'ignore', 'secrets'],
  },
  agents: {
    name: 'AGENTS.md',
    path: 'AGENTS.md',
    tag: 'md',
    lang: 'Markdown',
    crumb: 'AGENTS.md',
    toc: [{ label: 'Ground rules', anchor: 's-rules' }, { label: 'Where I learned them', anchor: 's-proof' }],
    words: ['agents', 'ai', 'llm', 'prompt', 'models', 'training', 'productivity', 'learning', 'rules'],
  },
  contact: {
    name: 'contact.tsx',
    path: 'contact.tsx',
    tag: 'tsx',
    lang: 'TypeScript',
    crumb: 'contact.tsx',
    toc: [{ label: 'Email', anchor: 's-email' }, { label: 'Phone', anchor: 's-phone' }, { label: 'Location', anchor: 's-location' }, { label: 'Profiles', anchor: 's-profiles' }],
    words: ['contact', 'email', 'phone', 'linkedin', 'github', 'message', 'hire', 'freelance'],
  },
  readme: {
    name: 'readme.md',
    path: 'readme.md',
    tag: 'md',
    lang: 'Markdown',
    crumb: 'readme.md',
    toc: [],
    words: ['readme', 'read', 'md', 'markdown', 'start', 'overview', 'intro', 'source', 'trie', 'cache'],
  },
};

/** Reading order. Drives prev/next paging and orders palette results. */
export const ORDER: FileId[] = [
  'home', 'intro', 'experience', 'skills', 'achievements', 'css', 'agents',
  'contact', 'gitignore', 'pkg', 'readme',
];

export type TreeNode =
  | { kind: 'folder'; name: string; children: TreeNode[] }
  | { kind: 'file'; id: FileId };

const folder = (name: string, children: TreeNode[]): TreeNode => ({ kind: 'folder', name, children });
const file = (id: FileId): TreeNode => ({ kind: 'file', id });

export const TREE: TreeNode[] = [
  folder('src', [
    file('home'),
    file('intro'),
    file('experience'),
    file('skills'),
    file('achievements'),
    file('css'),
  ]),
  file('agents'),
  file('contact'),
  file('gitignore'),
  file('pkg'),
  file('readme'),
];

/** URL hash fragment per file. */
export const SLUGS: Record<FileId, string> = {
  home: 'home',
  intro: 'about',
  experience: 'experience',
  skills: 'skills',
  achievements: 'achievements',
  contact: 'contact',
  css: 'index-css',
  agents: 'agents',
  pkg: 'package-json',
  gitignore: 'gitignore',
  readme: 'readme',
};

const BY_SLUG: Record<string, FileId> = {};
for (const id of ORDER) BY_SLUG[SLUGS[id]] = id;

export function idFromHash(): FileId | null {
  const raw = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/$/, '');
  return BY_SLUG[raw] ?? null;
}

export function hashFor(id: FileId): string {
  return `#${SLUGS[id]}`;
}

export const TRIE = new Trie();
for (const id of ORDER) {
  for (const word of FILES[id].words) TRIE.insert(word, id);
}

export const LRU_CAPACITY = 4;
/** Below this shell width the explorer becomes an overlay and chrome collapses. */
export const COMPACT_AT = 760;
