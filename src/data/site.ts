// Single source of truth. The page, resume.json, resume.txt and llms.txt are all built from this file.

export const site = {
  url: 'https://ianhudson.dev',
  name: 'Ian Hudson Vieira',
  alternateName: 'ianhudsonai',
  jobTitle: 'Solo Product Owner, QA & AI Operations',
  role: 'Solo Product Owner, QA & AI Operations',
  seoTitle: 'Ian Hudson Vieira — Solo Product Owner, QA & AI Operations (ianhudsonai)',
  tagline: 'Solo Product Owner, QA & AI Operations directing AI coding agents on Kilo.',
  roleFraming:
    'AI coding agents write the code and help produce daily short-form content. Ian Hudson Vieira owns product specs, QA gates, evaluation benchmarks, and final ship calls.',
  description:
    'Ian Hudson Vieira (ianhudsonai) — Solo Product Owner, QA & AI Operations in São Paulo (PT/EN). Directs AI coding agents on Kilo (kiloapp.com.br), pass3-eval, taco-br-mcp (npm & official MCP Registry), soccer-playbook, and relight-3d; enrolled at FIAP (AI Management, Feb 2027).',
  location: 'São Paulo, Brazil',
  timezone: 'UTC−3, São Paulo time, all year',
  languages: 'Portuguese, English',
  intro:
    'I direct AI coding agents on Kilo — 716+ merged PRs, 8,000+ automated tests, 99.1%–99.2% mutation kill rates, and 202-query search IR & visual QA.',
  seeking: 'Full-time remote',
  education: {
    summary:
      'Colégio A. Einstein coursework (São Paulo) + US senior exchange year at Cowanesque Valley High School (PA, Aug 2024–Jun 2025; Brazilian high-school validation pending, no diploma issued yet). Enrolled at FIAP — Superior de Tecnologia em Gestão de Inteligência Artificial (100% online, starting February 2027).',
    fiap: 'FIAP — Superior de Tecnologia em Gestão de Inteligência Artificial (100% online, starting February 2027)',
    highSchool:
      'Colégio A. Einstein coursework + Cowanesque Valley High School US senior exchange year (Brazilian validation pending; no diploma issued yet)',
  },
  about: [
    "I'm Ian Hudson Vieira (ianhudsonai), a Solo Product Owner, QA & AI Operations builder in São Paulo, Brazil.",
    'I own Kilo, an offline-first iPhone app for logging workouts and food made for Brazil (pre-launch waitlist open at kiloapp.com.br; zero active users or revenue yet). I also directed pass3-eval (zero-dependency Node ESM CLI + dark HTML benchmark report for pass^3 prompt/skill evals), Brazilian Soccer Tactical Playbook (soccer-playbook, 3D sports vision tracking engine), Relight 3D Studio (relight-3d, WebGPU/WebGL2 3D relighting engine), and published taco-br-mcp, an open-source MCP server for Brazil’s TACO 4th ed. + IBGE POF tables on npm and the official MCP Registry.',
    'AI coding agents write the code and help produce daily short-form content. I own the product specs, QA gates, evaluation benchmarks (including Kilo’s 202-query BR nutrition search IR eval at MRR@1=1.00 and NDCG@5=0.9447 across 3,757 catalog foods, 99.1%–99.2% mutation kill rates on core modules, and 999 golden 4-mode visual regression baselines across 42 iOS journeys), and every final ship call. Completed Colégio A. Einstein coursework and a US senior exchange year at Cowanesque Valley High School (PA; Brazilian validation pending, no diploma issued yet); enrolled at FIAP (Gestão de Inteligência Artificial, 100% online) starting February 2027.',
  ],
  nowUpdated: 'Dec 2026',
  now: [
    'Getting Kilo ready for launch (pre-launch waitlist open at kiloapp.com.br).',
    'Looking for a full-time remote role in support, QA, or AI ops & data quality outside Brazil.',
    'Starting FIAP Superior de Tecnologia em Gestão de Inteligência Artificial (online) in February 2027.',
  ],
};

/** The Hire me section. Only verified facts. */
export const hire = {
  roles: ['Support', 'Support ops', 'QA & testing', 'AI ops & data'],
  where: 'Full-time remote, outside Brazil',
  languages: [
    { name: 'Portuguese', level: 'Native' },
    { name: 'English', level: 'Fluent · US senior exchange year (Cowanesque Valley HS, PA)' },
  ],
  education: 'Colégio A. Einstein coursework + US senior exchange · Enrolled at FIAP (AI Management, online, Feb 2027)',
  timezone: 'São Paulo, UTC−3 (no DST)',
  // Each line has a number or link behind it.
  bring: [
    {
      head: 'Clear specs',
      text: '199/380 Kilo tickets have a written pass test.',
      proof: 'Ticket',
      href: '/kilo#walk',
    },
    {
      head: 'iPhone bug reports',
      text: '10 timestamped bugs from one evening, each with a pass test.',
      proof: 'Crash',
      href: '/kilo#bugs',
    },
    {
      head: 'Regression guards',
      text: '5 CI checks per change; fixed crashes become build-failing tests.',
      proof: 'Checks',
      href: '/kilo#checks',
    },
    {
      head: 'AI output eval',
      text: '270 runs on 3 Claude models (90/model): 45/45 with my server vs 31–39.',
      proof: 'GitHub',
      href: 'https://github.com/ianhudsonai/taco-br-mcp#mini-evaluation',
    },
    {
      head: 'Bilingual QA',
      text: 'Kilo ships in PT & EN; I verify every screen change in both.',
      proof: 'Rules',
      href: '/kilo#checks',
    },
  ],
};

export const links = {
  github: 'https://github.com/ianhudsonai',
  linkedin: 'https://www.linkedin.com/in/ianhudsonvieira/',
  x: 'https://x.com/ianhudsonai',
  email: 'ianhudson.ai@gmail.com',
} as const;

export interface ProofAnchor {
  id: 'kilo' | 'pass3-eval' | 'taco-br-mcp' | 'soccer-playbook' | 'relight-3d' | 'linkedin' | 'x';
  name: string;
  kind: 'product' | 'open-source' | 'profile';
  url: string;
  secondaryUrls?: string[];
  summary: string;
}

/** Verified public proof anchors linking Ian Hudson Vieira (ianhudsonai) across web, code, and social. */
export const proofAnchors: ProofAnchor[] = [
  {
    id: 'kilo',
    name: 'Kilo',
    kind: 'product',
    url: 'https://kiloapp.com.br',
    secondaryUrls: ['https://ianhudson.dev/kilo/'],
    summary:
      'Pre-launch offline-first iPhone workout & food app for Brazil (waitlist open; zero users/revenue yet). 716+ merged PRs, 8,000+ automated tests, 99.1%–99.2% mutation kill rates, 202-query BR nutrition search IR eval (MRR@1=1.00, NDCG@5=0.9447 across 3,757 foods), and 999 golden 4-mode visual baselines across 42 iOS journeys.',
  },
  {
    id: 'pass3-eval',
    name: 'pass3-eval',
    kind: 'open-source',
    url: 'https://github.com/ianhudsonai/pass3-eval',
    summary:
      'Zero-dependency Node ESM CLI and standalone dark HTML benchmark report for pass^3 prompt/skill evals with order-swapped blind judging (disagreement -> NO), strict zero-regression ratchets, and sealed.txt anti-overfit gates. Proven across 4 production skill suites (12/12 sealed pass^3).',
  },
  {
    id: 'taco-br-mcp',
    name: 'taco-br-mcp',
    kind: 'open-source',
    url: 'https://www.npmjs.com/package/taco-br-mcp',
    secondaryUrls: ['https://github.com/ianhudsonai/taco-br-mcp', 'https://ianhudson.dev/taco/'],
    summary:
      'Open-source MIT MCP server on npm and the official MCP Registry exposing Brazil’s TACO 4th ed. + IBGE POF nutrition tables (45/45 evaluation checks vs 31–39/45 without server, 199/199 unit & security tests, <1.1 ms adversarial search p95).',
  },
  {
    id: 'soccer-playbook',
    name: 'Brazilian Soccer Tactical Playbook (soccer-playbook)',
    kind: 'open-source',
    url: 'https://github.com/ianhudsonai/soccer-playbook',
    secondaryUrls: [
      'https://github.com/ianhudsonai/soccer-playbook/blob/main/GUIDE.md',
      'https://github.com/ianhudsonai/soccer-playbook/blob/main/soccer_playbook_colab.ipynb',
    ],
    summary:
      'Open-source 3D sports vision tracking engine turning a 12.8s Copa do Brasil 2026 Final clip (Palmeiras 2–1 Grêmio) into a split-screen 2D FIFA tactical board with PnLCalib 4-DOF calibration, FIFA Law 11 3D VAR offside line, Gaussian Pitch Control, and 9/9 unit tests.',
  },
  {
    id: 'relight-3d',
    name: 'Relight 3D Studio (relight-3d)',
    kind: 'open-source',
    url: 'https://github.com/ianhudsonai/relight-3d',
    secondaryUrls: ['https://github.com/ianhudsonai/relight-3d/blob/main/GUIDE.md'],
    summary:
      'Open-source WebGPU (WGSL) + WebGL2 3D photograph relighting engine in browser: 56,448-tri displaced mesh, 32-step heightfield raymarched cast shadows, 3 baked PBR scenes, zero dependencies, and 7/7 unit tests.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn (Ian Hudson Vieira)',
    kind: 'profile',
    url: links.linkedin,
    summary: 'Verified LinkedIn profile for Ian Hudson Vieira — Solo Product Owner, QA & AI Operations.',
  },
  {
    id: 'x',
    name: 'X (@ianhudsonai)',
    kind: 'profile',
    url: links.x,
    summary: 'Verified X profile (@ianhudsonai) documenting Kilo QA, eval benchmarks, and multi-agent ops.',
  },
];

export const kiloFilm = {
  label: 'Kilo product film',
  href: '/kilo/kilo-film.mp4',
  poster: '/kilo/kilo-film-poster.webp',
  caption: '45 s product film — real Kilo iOS simulator screens. Directed by me, built by AI agents.',
};

export const soccerDemo = {
  label: 'Brazilian Soccer Tactical Playbook — Copa do Brasil 2026 Final split-screen demo',
  href: '/work/soccer-playbook.mp4',
  poster: '/work/soccer-playbook-poster.webp',
  caption: 'Copa do Brasil 2026 Final — Palmeiras 2–1 Grêmio (12.8 s, 1080p). Split-screen TV feed + live 2D FIFA 105×68 m tactical board.',
};

export const relightDemo = {
  label: 'Relight 3D Studio — live 2D Original vs Relit 3D split compare on the Classical Marble Bust scene',
  image: '/work/relight-3d-split.webp',
  width: 1102,
  height: 900,
  caption:
    'Live 2D Original vs Relit 3D split compare — 56,448-tri displaced mesh with 32-step heightfield raymarched cast shadows in browser.',
  previews: [
    {
      src: '/work/relight-3d-desk.webp',
      width: 960,
      height: 600,
      code: '01',
      label: 'Studio Desk · Golden Hour',
      alt: 'Relight 3D Studio interface rendering the Hardware Studio Desk scene in Golden Hour warm lighting with brushed brass lamp, anodized keyboard, ceramic mug, and live shader controls',
    },
    {
      src: '/work/relight-3d-normals.webp',
      width: 720,
      height: 450,
      code: '02',
      label: '3-scale Surface Normals',
      alt: 'Tangent-space surface normal map inspection buffer derived from guided bilateral depth maps across the marble bust and stepped concrete alcove',
    },
    {
      src: '/work/relight-3d-wireframe.webp',
      width: 720,
      height: 450,
      code: '03',
      label: '56.4k-tri 3D Wireframe',
      alt: 'Orbited 3D wireframe inspection view of the 224 by 126 depth-displaced triangle mesh showing genuine Z parallax across the marble bust and concrete niche',
    },
  ],
};

export const pass3Demo = {
  label:
    'pass3-eval standalone dark HTML benchmark report showing cold-dm-contract pass^3 lift, 98.3% swap agreement, KEEP ratchet verdict, and full 12-case production skill benchmarks',
  image: '/work/pass3-eval-report.webp',
  width: 1280,
  height: 800,
  caption:
    'Standalone offline HTML report (zero external CDNs) — pass^3 consistency, order-swapped blind judging (disagreement → NO), non-regression ratchet, and sealed holdout gate.',
};

export interface BenchmarkRow {
  label: string;
  value: string;
  note?: string;
}

export interface BenchmarkCard {
  id: 'kilo-search-ir' | 'kilo-qa-visual' | 'taco-br-mcp' | 'pass3-eval';
  code: string;
  tag: string;
  title: string;
  headline: string;
  subheadline: string;
  summary: string;
  rows: BenchmarkRow[];
  pills: string[];
  href: string;
  cta: string;
}

/** Verified live benchmarks synced across /, /pt/, /resume.*, /llms*.txt, /ai-index.json, and Schema.org @graph. */
export const verifiedBenchmarks: BenchmarkCard[] = [
  {
    id: 'kilo-search-ir',
    code: '01',
    tag: 'Search IR Eval · Kilo',
    title: 'Kilo BR Nutrition Search IR Eval',
    headline: 'MRR@1 = 1.00',
    subheadline: 'NDCG@5 = 0.9447 · 202 golden PT-BR/EN queries',
    summary:
      'Deterministic information-retrieval eval across 3,757 catalog foods (TACO + USDA + curated BR essentials) guarding ranking accuracy and macro arithmetic.',
    rows: [
      { label: 'Golden query set', value: '202 PT-BR / EN queries' },
      { label: 'Ranking precision', value: 'MRR@1 = 1.00 · NDCG@5 = 0.9447' },
      { label: 'Zero-result & math leaks', value: '0 effective zero-results · 0 macro-math outliers' },
      { label: 'Catalog coverage', value: '3,757 foods (TACO + USDA + BR essentials)' },
    ],
    pills: ['202 queries', 'MRR@1 1.00', 'NDCG@5 0.9447', '0 outliers'],
    href: '/kilo#ledger',
    cta: 'Kilo ledger',
  },
  {
    id: 'kilo-qa-visual',
    code: '02',
    tag: 'Automated QA & Visual Gate · Kilo',
    title: 'Kilo Automated QA & Visual Gate',
    headline: '99.1%–99.2%',
    subheadline: 'Mutation kill rate · 716+ merged PRs · 8,000+ tests',
    summary:
      'Pre-launch iOS quality gate combining mutation testing on core progression & nutrition modules with 4-mode golden visual regression checks.',
    rows: [
      { label: 'Repository throughput', value: '716+ merged PRs · 5 mandatory CI gates' },
      { label: 'Automated test suite', value: '8,000+ automated tests' },
      { label: 'Mutation kill rates', value: '99.1%–99.2% (core progression & nutrition)' },
      { label: 'Visual regression gate', value: '999 golden 4-mode baselines (42 iOS journeys)' },
    ],
    pills: ['716+ PRs', '8,000+ tests', '99.2% kill', '999 baselines'],
    href: '/kilo#checks',
    cta: 'CI & visual gate',
  },
  {
    id: 'taco-br-mcp',
    code: '03',
    tag: 'Evaluated MCP Server · Open Source',
    title: 'taco-br-mcp Evaluated MCP Server',
    headline: '45/45',
    subheadline: 'Evaluation checks · 199/199 tests · <1.1 ms p95',
    summary:
      'Published MIT MCP server on npm and the official MCP Registry, verified against a 270-run multi-model benchmark and adversarial search latency checks.',
    rows: [
      { label: 'Model eval benchmark', value: '45/45 checks (vs 31–39/45 without server)' },
      { label: 'Unit & security suite', value: '199/199 passing tests' },
      { label: 'Adversarial search p95', value: '<1.1 ms latency' },
      { label: 'Distribution', value: 'npm + official MCP Registry (MIT)' },
    ],
    pills: ['45/45 eval', '199/199 tests', '<1.1 ms p95', 'MCP Registry'],
    href: 'https://github.com/ianhudsonai/taco-br-mcp',
    cta: 'GitHub',
  },
  {
    id: 'pass3-eval',
    code: '04',
    tag: 'Production Skill Evals · Open Source',
    title: 'pass3-eval Production Skill Lifts',
    headline: '4/4 suites',
    subheadline: '12/12 sealed holdout pass^3 · 0 check regressions',
    summary:
      'Real production prompt & skill suites hill-climbed under strict 3/3 consistency, order-swapped blind judging (disagreement → NO), and sealed.txt holdouts.',
    rows: [
      { label: 'linkedin-writer', value: '0/9 → 9/9 strict pass^3', note: '3/3 sealed · 100% swap' },
      { label: 'cold-dm-contract', value: '2/9 → 9/9 pass^3', note: '3/3 sealed' },
      { label: 'content-roteiro', value: '0/9 → 9/9 strict', note: '3/3 sealed' },
      { label: 'content-carrossel', value: '0/9 → 9/9 std (8/9 strict)', note: '3/3 sealed' },
    ],
    pills: ['pass^3 3/3', 'Order-swapped judge', 'Zero-regression ratchet', 'sealed.txt'],
    href: 'https://github.com/ianhudsonai/pass3-eval',
    cta: 'GitHub',
  },
];

export interface Project {
  id: 'kilo' | 'soccer' | 'relight' | 'pass3' | 'taco' | 'ops';
  name: string;
  kind: string;
  status: string;
  summary: string;
  metrics: string[];
  href: string;
  cta: string;
  /** Project links for the text exports, the main one first. */
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    id: 'kilo',
    name: 'Kilo',
    kind: 'iPhone app · Brazil',
    status: 'Pre-launch',
    summary:
      'Offline-first workout and food tracker for Brazil (pre-launch). 202-query nutrition IR eval (MRR@1=1.00, NDCG@5=0.9447 across 3,757 foods), 99.1%–99.2% mutation kill rates, and 999 golden 4-mode visual baselines.',
    metrics: [
      '716+ merged PRs',
      '8,000+ automated tests',
      '99.1%–99.2% mutation kill',
      '202-query IR (MRR@1=1.00)',
      '999 visual baselines (42 journeys)',
    ],
    href: 'https://kiloapp.com.br',
    cta: 'kiloapp.com.br',
    links: [{ label: 'kiloapp.com.br', href: 'https://kiloapp.com.br' }, kiloFilm],
  },
  {
    id: 'soccer',
    name: 'Brazilian Soccer Tactical Playbook',
    kind: 'Computer vision · 3D sports tracking',
    status: 'Open-source',
    summary:
      'Turns a 12.8s Copa do Brasil 2026 Final broadcast clip (Palmeiras 2–1 Grêmio) into a split-screen 2D tactical tracking engine with Fixed Stadium Tripod 3D calibration, FIFA Law 11 VAR offside projection, sprint telemetry, and real-time Gaussian Pitch Control.',
    metrics: [
      'Copa do Brasil Final · 12.8s 1080p',
      'YOLO11m + ByteTrack',
      'PnLCalib 4-DOF Fixed Tripod',
      'FIFA Law 11 3D VAR Offside',
      'Gaussian Pitch Control',
      '9/9 unit tests',
    ],
    href: 'https://github.com/ianhudsonai/soccer-playbook',
    cta: 'GitHub',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/soccer-playbook' },
      { label: 'Architecture guide', href: 'https://github.com/ianhudsonai/soccer-playbook/blob/main/GUIDE.md' },
      { label: 'Colab notebook', href: 'https://github.com/ianhudsonai/soccer-playbook/blob/main/soccer_playbook_colab.ipynb' },
    ],
  },
  {
    id: 'relight',
    name: 'Relight 3D Studio',
    kind: 'WebGPU · 3D shaders',
    status: 'Open-source',
    summary:
      'Turns a single flat 2D photograph into an interactive 60 FPS relightable 3D scene in the browser with native WebGPU (WGSL) and automatic WebGL2 fallback — lifting a 56,448-triangle displaced mesh with 32-step heightfield raymarched cast shadows, 3 baked PBR scenes, and local photo upload.',
    metrics: [
      '60 FPS WebGPU + WebGL2',
      '56,448-tri displaced mesh',
      '32-step raymarched shadows',
      '3 baked PBR scenes',
      'Zero dependencies',
      '7/7 unit tests',
    ],
    href: 'https://github.com/ianhudsonai/relight-3d',
    cta: 'GitHub',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/relight-3d' },
      { label: 'Architecture guide', href: 'https://github.com/ianhudsonai/relight-3d/blob/main/GUIDE.md' },
    ],
  },
  {
    id: 'pass3',
    name: 'pass3-eval',
    kind: 'Open-source eval CLI · Node ESM',
    status: 'Open-source · MIT',
    summary:
      'Zero-dependency Node ESM CLI and standalone dark HTML benchmark report for pass^3 prompt and skill evals — enforcing order-swapped blind judging (any disagreement → NO), strict zero-regression ratchets, and sealed.txt anti-overfit holdout gates.',
    metrics: [
      'Zero-dependency Node ESM',
      'Order-swapped judge (disagree → NO)',
      'Zero-regression ratchet',
      'sealed.txt anti-overfit gate',
      '4 production skill lifts',
    ],
    href: 'https://github.com/ianhudsonai/pass3-eval',
    cta: 'GitHub',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/pass3-eval' },
      { label: 'Benchmarks', href: '/#benchmarks' },
    ],
  },
  {
    id: 'taco',
    name: 'taco-br-mcp',
    kind: 'Open-source MCP server',
    status: 'Published · MIT',
    summary:
      'Deterministic Brazilian TACO 4th ed. + IBGE POF nutrition server on npm and the official MCP Registry. Proven with 45/45 eval checks, 199/199 unit & security tests, and <1.1 ms adversarial search p95.',
    metrics: ['45/45 eval checks', '199/199 unit & security tests', '<1.1 ms adversarial p95', 'npm & MCP Registry'],
    href: 'https://github.com/ianhudsonai/taco-br-mcp',
    cta: 'GitHub',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/taco-br-mcp' },
      { label: 'npm', href: 'https://www.npmjs.com/package/taco-br-mcp' },
      { label: 'Try the plate', href: '/taco' },
    ],
  },
  {
    id: 'ops',
    name: 'Multi-Agent AI Ops & Content Pipeline',
    kind: 'Daily agent operations',
    status: 'Active daily',
    summary:
      'Automated daily research, independent multi-agent code review, video QA, and short-form production workflows across PT-BR fitness/AI and EN channels.',
    metrics: ['Daily research briefs', 'Independent code review', 'Video & script QA', 'Human sign-off'],
    href: '/kilo',
    cta: 'See the review loop',
    links: [
      { label: 'Review workflow', href: '/kilo' },
      { label: 'GitHub', href: 'https://github.com/ianhudsonai' },
      { label: 'X (@ianhudsonai)', href: 'https://x.com/ianhudsonai' },
    ],
  },
];
