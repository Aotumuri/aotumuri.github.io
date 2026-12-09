// UI strings for every supported language. Japanese is the source; English mirrors its keys.

/** Every UI string the components render, grouped by where it appears. */
export interface Messages {
  meta: { homeTitle: string; projectsTitle: string; secretTitle: string; notFoundTitle: string; secretDescription: string; notFoundDescription: string };
  language: { label: string; switchTo: string };
  header: { home: string; mainNav: string; allWorks: string; github: string; depthNav: string; depthLabel: (name: string, depth: string) => string };
  hero: { skipLink: string; scroll: string; touchFish: string };
  about: { subtitle: string; footnote: string };
  works: {
    subtitle: string;
    ossLabel: string;
    openfrontIntro: string;
    openfrontRole: (role: string, asOf: string) => string;
    openfrontDevelopment: string;
    mergedPrs: string;
    mergedPrsLabel: string;
    examplePrs: string;
    ownHeading: string;
    ownNote: string;
    tryIt: string;
    tryItLabel: (name: string) => string;
    source: string;
    sourceLabel: (name: string) => string;
    seeAll: string;
    githubList: string;
  };
  skills: { subtitle: string; intro: [string, string] };
  contact: { subtitle: string };
  footer: { replayLogo: string; builtWith: string };
  discovery: { aurora: string; fish: string; closeAurora: string };
  seabed: { further: string };
  intro: { dialog: string; tagline: string; hint: string; skip: string };
  hidden: {
    openChest: string;
    closeChest: string;
    found: string;
    chestEmpty: string;
    chestIdle: string;
    notFoundMessage: string;
    notFoundNote: string;
    returnSurface: string;
    toTop: string;
  };
  projects: { heading: string; message: string; note: string; back: string; toTop: string };
  finder: {
    savedList: string;
    loadedHub: string;
    suggestionLabel: string;
    suggestionText: string;
    suggestionLink: (name: string) => string;
    heading: string;
    openHub: string;
    description: string;
    searchLabel: string;
    placeholder: string;
    count: (count: number, searching: boolean) => string;
    viewOnGithub: string;
    viewOnGithubLabel: (name: string) => string;
    empty: string;
    sourceLink: string;
  };
}

const ja: Messages = {
  meta: {
    homeTitle: 'Aotumuri | 個人サイト',
    projectsTitle: 'すべての作品 | Aotumuri',
    secretTitle: '隠しページ — Aotumuri',
    notFoundTitle: '404 — ページが見つかりません | Aotumuri',
    secretDescription: 'Aotumuriの隠しページです。',
    notFoundDescription: '指定したURLに該当するページはありません。公開中の作品はAotumuriのトップページからご覧ください。',
  },
  language: { label: '表示言語', switchTo: 'English' },
  header: {
    home: 'Aotumuri 水面へ',
    mainNav: 'メインナビゲーション',
    allWorks: 'All works',
    github: 'GitHub（新しいタブ）',
    depthNav: '水深ナビゲーション',
    depthLabel: (name, depth) => `${name}・水深 ${depth} m`,
  },
  hero: { skipLink: 'コンテンツへ移動', scroll: '下へスクロール', touchFish: '小さな魚に触れる' },
  about: { subtitle: '自己紹介', footnote: '「.w.」はドットタングステンドットです（？）' },
  works: {
    subtitle: '参加しているものと、自分で作ったもの',
    ossLabel: 'OSSへの参加',
    openfrontIntro: 'ブラウザで遊べるリアルタイムストラテジーゲームです。',
    openfrontRole: (role, asOf) => `翻訳を取りまとめる${role}を担当しています（${asOf}）。`,
    openfrontDevelopment: 'UIの改善や不具合修正など、開発にも参加しています。',
    mergedPrs: 'マージ済みPR',
    mergedPrsLabel: 'マージ済みPR 100件以上。GitHubで確認',
    examplePrs: '代表的なPR',
    ownHeading: 'その他作ったもの',
    ownNote: '公開しているものから、いくつか。',
    tryIt: '使ってみる',
    tryItLabel: (name) => `${name}を使ってみる（新しいタブ）`,
    source: 'ソースコード',
    sourceLabel: (name) => `${name}のソースコードをGitHubで見る（新しいタブ）`,
    seeAll: 'すべての作品を見る',
    githubList: 'GitHubの一覧へ',
  },
  skills: { subtitle: '使っている技術・勉強していること', intro: ['AIやゲーム開発に興味があります。', 'まだ勉強中のものも含みます。'] },
  contact: { subtitle: 'AI系統の話、ぜひ！' },
  footer: { replayLogo: 'ロゴをもう一度再生', builtWith: 'Built with Codex, directed and reviewed by me.' },
  discovery: { aurora: '.w. < 呼んだ？', fish: 'きららん！ひかる魚！', closeAurora: '特別な演出を閉じる' },
  seabed: { further: 'さらに下へ......' },
  intro: {
    dialog: 'Aotumuri ロゴアニメーション',
    tagline: '個人サイトです。',
    hint: 'マウスを動かすか、タップ・キー操作で進めます。',
    skip: 'スキップ',
  },
  hidden: {
    openChest: '宝箱を開く',
    closeChest: '宝箱を閉じる',
    found: '宝箱発見！',
    chestEmpty: '中身はまだありません（？）',
    chestIdle: 'とりあえず宝箱を置いてみました。',
    notFoundMessage: 'このURLには今、ページがありません。',
    notFoundNote: '以前公開していた作品やページは、移動したり、公開を終了したりしている可能性があります。URLが間違っている場合もあります。',
    returnSurface: 'Return to surface',
    toTop: 'Aotumuriのトップへ',
  },
  projects: {
    heading: 'すべての作品',
    message: 'GitHub Pagesで公開している作品の一覧です。',
    note: 'トップページでは厳選した作品だけを紹介しています。ここでは公開中の作品をすべて検索できます。',
    back: 'Back to surface',
    toTop: 'Aotumuriのトップへ',
  },
  finder: {
    savedList: '保存済みの一覧を表示しています。',
    loadedHub: 'hubの一覧を読み込みました。',
    suggestionLabel: 'URLに対応する作品',
    suggestionText: 'このURLに対応する作品が一覧にあります。',
    suggestionLink: (name) => `${name} のトップへ`,
    heading: '作品を探す',
    openHub: 'hubを開く',
    description: 'GitHub Pagesの公開設定がある作品の一覧です。リンク先の公開状況は変わることがあります。',
    searchLabel: '作品名・説明で検索',
    placeholder: '例：sim、旗、json',
    count: (count, searching) => `${count}件${searching ? 'が見つかりました' : 'の作品'}`,
    viewOnGithub: 'GitHubで見る',
    viewOnGithubLabel: (name) => `${name}をGitHubで見る`,
    empty: '一致する作品がありません。別の言葉で検索してみてください。',
    sourceLink: '一覧の提供元：hub',
  },
};

const en: Messages = {
  meta: {
    homeTitle: 'Aotumuri | Personal website',
    projectsTitle: 'All works | Aotumuri',
    secretTitle: 'Hidden page — Aotumuri',
    notFoundTitle: '404 — Page not found | Aotumuri',
    secretDescription: 'A hidden page on Aotumuri’s website.',
    notFoundDescription: 'There is no page at this URL. See Aotumuri’s top page for published works.',
  },
  language: { label: 'Language', switchTo: '日本語' },
  header: {
    home: 'Aotumuri, back to the surface',
    mainNav: 'Main navigation',
    allWorks: 'All works',
    github: 'GitHub (opens in a new tab)',
    depthNav: 'Depth navigation',
    depthLabel: (name, depth) => `${name}, depth ${depth} m`,
  },
  hero: { skipLink: 'Skip to content', scroll: 'Scroll down', touchFish: 'Touch the little fish' },
  about: { subtitle: 'About me', footnote: '“.w.” reads as dot-tungsten-dot (?)' },
  works: {
    subtitle: 'Projects I join, and things I made',
    ossLabel: 'Open source',
    openfrontIntro: 'A real-time strategy game you can play in the browser.',
    openfrontRole: (role, asOf) => `I coordinate its translations as ${role} (${asOf}).`,
    openfrontDevelopment: 'I also contribute to development, such as UI improvements and bug fixes.',
    mergedPrs: 'Merged PRs',
    mergedPrsLabel: 'Over 100 merged PRs. View on GitHub',
    examplePrs: 'Notable PRs',
    ownHeading: 'Other things I made',
    ownNote: 'A few of my public projects.',
    tryIt: 'Try it',
    tryItLabel: (name) => `Try ${name} (opens in a new tab)`,
    source: 'Source code',
    sourceLabel: (name) => `View the source code of ${name} on GitHub (opens in a new tab)`,
    seeAll: 'See all works',
    githubList: 'All repositories on GitHub',
  },
  skills: { subtitle: 'Tools I use and things I’m learning', intro: ['I’m interested in AI and game development.', 'Some of these I’m still learning.'] },
  contact: { subtitle: 'Happy to talk about AI!' },
  footer: { replayLogo: 'Replay the logo', builtWith: 'Built with Codex, directed and reviewed by me.' },
  discovery: { aurora: '.w. < You called?', fish: 'Sparkle! A shining fish!', closeAurora: 'Close the special effect' },
  seabed: { further: 'Further down......' },
  intro: {
    dialog: 'Aotumuri logo animation',
    tagline: 'A personal website.',
    hint: 'Move the mouse, tap, or press a key to continue.',
    skip: 'Skip',
  },
  hidden: {
    openChest: 'Open the treasure chest',
    closeChest: 'Close the treasure chest',
    found: 'Treasure found!',
    chestEmpty: 'Nothing inside yet (?)',
    chestIdle: 'I just put a treasure chest here for now.',
    notFoundMessage: 'There is no page at this URL right now.',
    notFoundNote: 'A work or page that used to be here may have moved or been taken down. The URL may also be mistyped.',
    returnSurface: 'Return to surface',
    toTop: 'Go to Aotumuri’s top page',
  },
  projects: {
    heading: 'All works',
    message: 'Every work I publish on GitHub Pages.',
    note: 'The top page shows only a few picks. Here you can search every published work.',
    back: 'Back to surface',
    toTop: 'Go to Aotumuri’s top page',
  },
  finder: {
    savedList: 'Showing the saved list.',
    loadedHub: 'Loaded the latest list from hub.',
    suggestionLabel: 'Work matching this URL',
    suggestionText: 'A work in the list matches this URL.',
    suggestionLink: (name) => `Go to ${name}`,
    heading: 'Find a work',
    openHub: 'Open hub',
    description: 'Works that are published with GitHub Pages. Whether each link is still online may change.',
    searchLabel: 'Search by name or description',
    placeholder: 'e.g. sim, flag, json',
    count: (count, searching) => (searching ? `${count} found` : `${count} works`),
    viewOnGithub: 'View on GitHub',
    viewOnGithubLabel: (name) => `View ${name} on GitHub`,
    empty: 'No works match. Try another word.',
    sourceLink: 'List provided by hub',
  },
};

/** UI messages for each supported language. */
export const messageCatalogs = { ja, en } satisfies Record<'ja' | 'en', Messages>;
