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
    'Ian Hudson Vieira (ianhudsonai) — Solo Product Owner, QA & AI Operations in São Paulo (PT/EN). Directs AI coding agents on Kilo (kiloapp.com.br), taco-br-mcp (npm & official MCP Registry), soccer-playbook, and relight-3d; enrolled at FIAP (AI Management, Feb 2027).',
  location: 'São Paulo, Brazil',
  timezone: 'UTC−3, São Paulo time, all year',
  languages: 'Portuguese, English',
  intro:
    'I direct AI coding agents on Kilo — 682+ merged PRs, 8,000+ automated tests, 5 CI gates, and full visual & eval QA.',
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
    'I own Kilo, an offline-first iPhone app for logging workouts and food made for Brazil (pre-launch waitlist open at kiloapp.com.br; zero active users or revenue yet). I also directed Brazilian Soccer Tactical Playbook (soccer-playbook), an open-source 3D sports vision tracking engine, Relight 3D Studio (relight-3d), an open-source WebGPU/WebGL2 3D relighting engine, and published taco-br-mcp, an open-source MCP server for Brazil’s TACO 4th ed. + IBGE POF tables on npm and the official MCP Registry.',
    'AI coding agents write the code and help produce daily short-form content. I own the product specs, QA gates, evaluation benchmarks (including Kilo’s 150-query BR TACO food-search IR eval at MRR@1=0.98 and 999 golden 4-mode visual regression baselines across 42 journeys), and every final ship call. Completed Colégio A. Einstein coursework and a US senior exchange year at Cowanesque Valley High School (PA; Brazilian validation pending, no diploma issued yet); enrolled at FIAP (Gestão de Inteligência Artificial, 100% online) starting February 2027.',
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
  id: 'kilo' | 'taco-br-mcp' | 'soccer-playbook' | 'relight-3d' | 'linkedin' | 'x';
  name: string;
  kind: 'product' | 'open-source' | 'profile';
  url: string;
  secondaryUrls?: string[];
  summary: string;
}

/** Six verified public proof anchors linking Ian Hudson Vieira (ianhudsonai) across web, code, and social. */
export const proofAnchors: ProofAnchor[] = [
  {
    id: 'kilo',
    name: 'Kilo',
    kind: 'product',
    url: 'https://kiloapp.com.br',
    secondaryUrls: ['https://ianhudson.dev/kilo/'],
    summary:
      'Pre-launch offline-first iPhone workout & food app for Brazil (waitlist open; zero users/revenue yet). 682+ merged PRs, 8,000+ automated tests, 150-query BR TACO food-search IR eval (MRR@1=0.98), and 999 golden 4-mode visual regression baselines across 42 journeys.',
  },
  {
    id: 'taco-br-mcp',
    name: 'taco-br-mcp',
    kind: 'open-source',
    url: 'https://www.npmjs.com/package/taco-br-mcp',
    secondaryUrls: ['https://github.com/ianhudsonai/taco-br-mcp', 'https://ianhudson.dev/taco/'],
    summary:
      'Open-source MIT MCP server on npm and the official MCP Registry exposing Brazil’s TACO 4th ed. + IBGE POF nutrition tables (45/45 evals with server vs 31–39/45 without across 270 runs / 3 models).',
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

export interface Project {
  id: 'kilo' | 'soccer' | 'relight' | 'taco' | 'ops';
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
      'Offline-first workout and food tracker for Brazil (pre-launch). Custom TACO lookup, 150-query IR eval (MRR@1=0.98), 999 golden 4-mode visual baselines, and strict regression gates.',
    metrics: [
      '682+ merged PRs',
      '8,000+ automated tests',
      '150-query TACO eval (MRR@1=0.98)',
      '999 visual baselines (42 journeys)',
      'Offline-first iOS · PT-BR + EN',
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
    id: 'taco',
    name: 'taco-br-mcp',
    kind: 'Open-source MCP server',
    status: 'Published · MIT',
    summary:
      'Deterministic Brazilian TACO 4th ed. + IBGE POF nutrition server on npm and the official MCP Registry. Proven in a 90-run-per-model eval benchmark.',
    metrics: ['45/45 vs 31–39/45 eval', '270 runs · 3 models', 'npm & MCP Registry'],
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
