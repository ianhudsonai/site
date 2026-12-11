// Single source of truth. The page, resume.json, resume.txt and llms.txt are all built from this file.

export const site = {
  url: 'https://ianhudson.dev',
  name: 'Ian Hudson Vieira',
  role: 'Bilingual builder seeking remote support, QA or AI ops work',
  tagline: 'I build Kilo with AI coding agents.',
  description:
    'Ian Hudson Vieira is a solo builder in São Paulo, Brazil. Kilo is an offline-first iPhone workout and food app with 8,000+ automated tests. taco-br-mcp is an open-source MCP server for Brazil’s TACO food table.',
  location: 'São Paulo, Brazil',
  timezone: 'UTC−3, São Paulo time, all year',
  languages: 'Portuguese, English',
  intro:
    'I build Kilo with AI agents — 651 merged changes in 4 months, 8,000+ automated tests, and 5 automatic checks on every change.',
  seeking: 'Full-time remote',
  about: [
    "I'm Ian, a solo builder in São Paulo.",
    'I build Kilo, an offline-first iPhone app for logging workouts and food, made for Brazil. It is pre-launch with the waitlist open at kiloapp.com.br. I also published taco-br-mcp, an open-source MCP server for Brazil’s TACO 4th ed. + IBGE POF tables on npm and the official MCP registry.',
    'AI agents write the code and help produce daily short-form content. I set the specs, build the quality gates, run iPhone QA, and make every final call. Completed Colégio A. Einstein coursework and a US senior exchange year at Cowanesque Valley High School (PA); enrolled at FIAP (AI Management, online) starting February 2027.',
  ],
  nowUpdated: 'Dec 2026',
  now: [
    'Getting Kilo ready for launch. Waitlist open at kiloapp.com.br.',
    'Looking for a full-time remote role in support, QA, or AI ops & data quality outside Brazil.',
    'Starting FIAP Tecnólogo em Gestão de Inteligência Artificial (online) in February 2027.',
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
  // Each line has a number or link behind it. Evidence: docs/portfolio-research.md.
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

export const kiloFilm = {
  label: 'Kilo product film',
  href: '/kilo/kilo-film.mp4',
  poster: '/kilo/kilo-film-poster.webp',
  caption: '45 s product film — real Kilo iOS simulator screens. Directed by me, built by AI agents.',
};

export interface Project {
  id: 'kilo' | 'taco' | 'ops';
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
      'Offline-first workout and food tracker built for Brazil. Custom TACO lookup, interactive iOS Simulator QA, and strict regression gates.',
    metrics: ['8,000+ automated tests', '651 merged changes', 'Offline-first iOS', 'PT-BR + EN'],
    href: 'https://kiloapp.com.br',
    cta: 'kiloapp.com.br',
    links: [{ label: 'kiloapp.com.br', href: 'https://kiloapp.com.br' }, kiloFilm],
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
