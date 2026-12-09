// Site content: profile, featured works, skills, contacts and sections. Prose is written in every UI language.
import githubActivity from './data/github-activity.json';
import type { Localized } from './i18n/language';

// Edit personal content here. Empty contact URLs are never rendered.
export const profile: {
  name: string;
  tagline?: Localized;
  headline: Localized[];
  about: Localized[];
  github: string;
} = {
  name: 'Aotumuri',
  // tagline: '',
  headline: [
    { ja: 'プログラミング初心者です。', en: 'A beginner programmer.' },
    { ja: 'AIと英語を勉強中。', en: 'Learning AI and English.' },
  ],
  about: [
    { ja: 'こんにちは、Aotumuriです！', en: 'Hi, I’m Aotumuri!' },
    { ja: 'プログラミング初心者です。', en: 'I’m a beginner programmer.' },
    {
      ja: 'AIやマルチエージェントに興味があります。OpenFrontでは翻訳の取りまとめ役（Translation Lead）を担当しています（2026年10月現在）。調べたことは、備忘録も兼ねてQiitaに投稿しています。',
      en: 'I’m interested in AI and multi-agent systems. At OpenFront I coordinate translations as Translation Lead (as of October 2026). I post what I look into on Qiita, partly as notes for myself.',
    },
  ],
  github: 'https://github.com/Aotumuri',
};

// Verified public repositories. Add a matching entry to github-activity.json when extending this list.
export const openfront = githubActivity.openfront;
export const projectGroups = [
  { id: 'simulation', name: { ja: 'シミュレーター', en: 'Simulators' } },
  { id: 'openfront', name: { ja: 'Webのツール', en: 'Web tools' } },
] as const;

const featuredProjects: { name: string; group: string; description: Localized }[] = [
  {
    name: 'TerritoryConquestSimulator',
    group: 'simulation',
    description: { ja: '自動で動くものが見たい人へ。', en: 'For anyone who likes watching things move on their own.' },
  },
  { name: 'isekai-sim', group: 'simulation', description: { ja: '自動で動くものが見たい人へ、その2。', en: 'For anyone who likes watching things move on their own, part 2.' } },
  {
    name: 'openfront-utility',
    group: 'openfront',
    description: { ja: '領土のパターンを作って、プレビューするツールです。', en: 'A tool for making and previewing territory patterns.' },
  },
  {
    name: 'custom-flag-creator',
    group: 'openfront',
    description: { ja: 'SVGのパーツを重ねて旗を作れます。', en: 'Make a flag by layering SVG parts.' },
  },
];

/** Featured works shown on the top page, merged with their verified GitHub metadata. */
export const projects = featuredProjects.map((project) => {
  const repository = githubActivity.repositories.find(
    (repository) => repository.name === project.name,
  );
  if (!repository) throw new Error(`Missing verified repository: ${project.name}`);
  return { ...repository, ...project };
});

export const skills = [
  { symbol: 'TS', name: 'TypeScript / JavaScript', field: 'Web development' },
  { symbol: 'Py', name: 'Python', field: 'Programming' },
  { symbol: 'Rs', name: 'Rust', field: 'Programming' },
  { symbol: '✳', name: 'React', field: 'User interfaces' },
  { symbol: '⌘', name: 'Git / GitHub', field: 'Open source' },
  { symbol: '↗', name: 'AI / Machine Learning', field: 'Research & interests' },
  { symbol: '◇', name: 'Game Development', field: 'Exploration & interests' },
];

export const contacts = [
  { name: 'GitHub', handle: '@Aotumuri', url: profile.github },
  { name: 'Qiita', handle: '@Aotumuri', url: 'https://qiita.com/Aotumuri' },
  { name: 'Discord', handle: '', url: '' },
  { name: 'Email', handle: '', url: '' },
];

export const sections = [
  { id: 'home', name: 'Surface', depth: '000' },
  { id: 'about', name: 'About', depth: '100' },
  { id: 'works', name: 'Works', depth: '500' },
  { id: 'skills', name: 'Skills', depth: '1,000' },
  { id: 'contact', name: 'Contact', depth: '3,000' },
] as const;
