// Single source of truth. The page, resume.json, resume.txt and llms.txt are all built from this file.

export const site = {
  url: 'https://ianhudson.dev',
  name: 'Ian Hudson Vieira',
  role: 'Bilingual builder seeking support, QA or AI data work',
  tagline: 'I build Kilo with AI coding agents.',
  description:
    'Ian Hudson Vieira is a builder in São Paulo, Brazil. Kilo is an offline-first iPhone app for logging workouts and food. taco-br-mcp is an open-source MCP server for the TACO food table.',
  location: 'São Paulo, Brazil',
  timezone: 'UTC−3, São Paulo time, all year',
  languages: 'Portuguese, English',
  intro: 'I ship a real iPhone app with AI coding agents: 651 changes in 4 months, and every one had to pass 5 automatic checks first.',
  seeking: 'Looking for a full-time remote role in support, QA or AI data quality.',
  about: [
    "I'm Ian, a builder in São Paulo.",
    'I build Kilo, an offline-first iPhone app for logging workouts and food, made for Brazilians. It is pre-launch and the waitlist is open at kiloapp.com.br. I also published taco-br-mcp, an open-source MCP server for the TACO table. It is on npm and in the official MCP registry.',
    'AI coding agents write the code. I decide what gets built, set the checks every change has to pass, and review the changes people will see. I make fitness content on Instagram and TikTok. In February 2027 I start an online course in AI management at FIAP.',
  ],
  // The Now section. Update the date whenever the lines change.
  nowUpdated: 'Dec 2026',
  now: [
    'Getting Kilo ready for launch. The waitlist is open at kiloapp.com.br.',
    'Looking for a full-time remote role in support, QA or AI data quality at a company outside Brazil.',
    'Starting at FIAP in February 2027.',
  ],
};

/** The Hire me section. Only facts Ian has confirmed. */
export const hire = {
  roles: ['Technical or customer support', 'Support operations', 'QA and testing', 'AI data quality and evaluation'],
  where: 'Remote and full time, for a company outside Brazil',
  languages: [
    { name: 'Portuguese', level: 'Native' },
    { name: 'English', level: 'Fluent. I spent my senior year of high school in Pennsylvania, USA, on an exchange (2024–25).' },
  ],
  timezone: 'São Paulo, UTC−3. Brazil has no daylight saving time, so it never shifts.',
  // Each line needs a number or a link behind it. Evidence and counts: docs/portfolio-research.md.
  bring: [
    {
      text: 'Before work starts, I set what “done” means. 199 of Kilo’s 380 tickets have a written pass test.',
      proof: 'See one ticket, step by step',
      href: '/kilo#walk',
    },
    {
      text: 'I test on my own iPhone. One evening of screen recordings became 10 bug reports, each with the moment it happens, a screenshot and a pass test.',
      proof: 'The crash I caught on my phone',
      href: '/kilo#bugs',
    },
    {
      text: 'When a bug is fixed, I make sure it stays fixed: the sign-up crash got a test that fails the build if it comes back, and 5 automatic checks run on every change.',
      proof: 'The 5 checks',
      href: '/kilo#checks',
    },
    {
      text: 'I check AI answers against the source. I scored 270 runs on three Claude models: 45 of 45 right with my tool, 31 to 39 without.',
      proof: 'The scores and raw answers on GitHub',
      href: 'https://github.com/ianhudsonai/taco-br-mcp#mini-evaluation',
    },
    {
      text: 'I work in Portuguese and English. Kilo ships in both, and every screen change comes with screenshots in both, which I check.',
      proof: 'The review rules',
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
  caption: 'Kilo product film, 45 seconds. Real screens of the app in Portuguese, with English captions. App and film directed by me, built by AI agents.',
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
    summary: 'An offline-first iPhone app for logging workouts and food, made for Brazilians. Pre-launch, waitlist open.',
    href: 'https://kiloapp.com.br',
    cta: 'kiloapp.com.br',
    links: [{ label: 'kiloapp.com.br', href: 'https://kiloapp.com.br' }, kiloFilm],
  },
  {
    name: 'taco-br-mcp',
    status: 'Open source',
    summary:
      'An open-source MCP server that gives AI assistants the TACO, the Brazilian food composition table. On npm and in the official MCP registry. Claude Sonnet 5.5 got 45/45 right with the server and 32/45 without it across 90 runs.',
    href: 'https://github.com/ianhudsonai/taco-br-mcp',
    cta: 'GitHub',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/taco-br-mcp' },
      { label: 'npm', href: 'https://www.npmjs.com/package/taco-br-mcp' },
      { label: 'Try the plate', href: '/taco' },
    ],
  },
];
