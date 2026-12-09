// Single source of truth. The page, resume.json, resume.txt and llms.txt are all built from this file.

export const site = {
  url: 'https://ianhudson.dev',
  name: 'Ian Hudson Vieira',
  role: 'Bilingual builder seeking remote support, QA or AI ops work',
  tagline: 'I build Kilo with AI coding agents.',
  description:
    'Ian Hudson Vieira is a builder in São Paulo, Brazil. Kilo is an offline-first iPhone app for logging workouts and food. taco-br-mcp is an open-source MCP server for the TACO food table.',
  location: 'São Paulo, Brazil',
  timezone: 'UTC−3, São Paulo time, all year',
  languages: 'Portuguese, English',
  intro: 'I ship an iPhone app with AI agents — 651 changes in 4 months, every one through 5 automatic checks.',
  seeking: 'Full-time remote',
  about: [
    "I'm Ian, a builder in São Paulo.",
    'I build Kilo, an offline-first iPhone app for logging workouts and food, made for Brazilians. It is pre-launch and the waitlist is open at kiloapp.com.br. I also published taco-br-mcp, an open-source MCP server for the TACO table. It is on npm and in the official MCP registry.',
    'AI coding agents write the code. I decide what gets built, set the checks every change has to pass, and review the changes people will see. I make fitness content on Instagram and TikTok. In February 2027 I start an online course in AI management at FIAP.',
  ],
  // The Now section. Update the date whenever the lines change.
  nowUpdated: 'Dec 2026',
  now: [
    'Getting Kilo ready for launch. The waitlist is open at kiloapp.com.br.',
    'Looking for a full-time remote role in support, QA or AI ops & data quality at a company outside Brazil.',
    'Starting at FIAP in February 2027.',
  ],
};

/** The Hire me section. Only facts Ian has confirmed. */
export const hire = {
  roles: ['Support', 'Support ops', 'QA & testing', 'AI ops & data'],
  where: 'Full-time remote, outside Brazil',
  languages: [
    { name: 'Portuguese', level: 'Native' },
    { name: 'English', level: 'Fluent (US exchange, 2024–25)' },
  ],
  timezone: 'São Paulo, UTC−3 (no DST)',
  // Each line needs a number or a link behind it. Evidence and counts: docs/portfolio-research.md.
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
      text: '5 checks per change; fixed crashes get build-failing tests.',
      proof: 'Checks',
      href: '/kilo#checks',
    },
    {
      head: 'AI output eval',
      text: '270 runs on 3 Claude models: 45/45 with my tool vs 31–39.',
      proof: 'GitHub',
      href: 'https://github.com/ianhudsonai/taco-br-mcp#mini-evaluation',
    },
    {
      head: 'Bilingual QA',
      text: 'Kilo ships in PT & EN; I check screen changes in both.',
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
  caption: '45 s film — real Kilo screens. Directed by me, built by AI agents.',
};

export interface Project {
  name: string;
  status: string;
  summary: string;
  href: string;
  cta: string;
  /** Project links for the text exports, the main one first. */
  links: { label: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: 'Kilo',
    status: 'Pre-launch',
    summary: 'Offline-first workout and food logger for Brazil. Waitlist open.',
    href: 'https://kiloapp.com.br',
    cta: 'kiloapp.com.br',
    links: [{ label: 'kiloapp.com.br', href: 'https://kiloapp.com.br' }, kiloFilm],
  },
  {
    name: 'taco-br-mcp',
    status: 'Open source',
    summary:
      'Brazil’s TACO food table as an MCP server (npm & MCP registry). Claude Sonnet 5.5: 45/45 with it vs 32/45 without (90 runs).',
    href: 'https://github.com/ianhudsonai/taco-br-mcp',
    cta: 'GitHub',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/taco-br-mcp' },
      { label: 'npm', href: 'https://www.npmjs.com/package/taco-br-mcp' },
      { label: 'Try the plate', href: '/taco' },
    ],
  },
];
