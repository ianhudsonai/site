// Brazilian Portuguese copy for /pt/. Same shapes as site.ts; anything not set here falls back to the English file.
// Written for Brazilian readers, not translated word for word. Keep the facts in step with site.ts.
import * as en from './site';

export const site: typeof en.site = {
  ...en.site,
  role: 'Builder bilíngue em busca de vaga remota em suporte, QA ou operações de IA',
  tagline: 'Eu construo o Kilo com agentes de IA.',
  description:
    'Ian Hudson Vieira é builder em São Paulo. O Kilo é um app de iPhone offline para registrar treinos e alimentação. O taco-br-mcp é um servidor MCP open source da Tabela TACO.',
  location: 'São Paulo, Brasil',
  timezone: 'UTC−3, horário de São Paulo, o ano todo',
  languages: 'Português, inglês',
  intro: 'Construo um app de iPhone com agentes de IA — 651 mudanças em 4 meses, todas com 5 checagens automáticas.',
  seeking: 'Remoto, tempo integral',
};

export const hire: typeof en.hire = {
  roles: ['Suporte', 'Ops de suporte', 'QA e testes', 'Ops e dados de IA'],
  where: 'Remoto, tempo integral, fora do Brasil',
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Fluente (intercâmbio EUA, 2024–25)' },
  ],
  timezone: 'São Paulo, UTC−3 (sem horário de verão)',
  bring: [
    {
      head: 'Critérios claros',
      text: '199/380 tickets do Kilo têm teste de aceite por escrito.',
      proof: 'Ticket',
      href: '/kilo#walk',
    },
    {
      head: 'Bugs no iPhone',
      text: '10 bugs com horário exato em uma noite, cada um com teste de aceite.',
      proof: 'Crash',
      href: '/kilo#bugs',
    },
    {
      head: 'Travas de regressão',
      text: '5 checagens por mudança; crashes corrigidos viram testes no build.',
      proof: 'Checagens',
      href: '/kilo#checks',
    },
    {
      head: 'Avaliação de IA',
      text: '270 execuções em 3 Claude: 45/45 com minha ferramenta vs 31–39.',
      proof: 'GitHub (EN)',
      href: 'https://github.com/ianhudsonai/taco-br-mcp#mini-evaluation',
    },
    {
      head: 'QA bilíngue',
      text: 'Kilo sai em PT e EN; confiro telas nos dois idiomas.',
      proof: 'Regras',
      href: '/kilo#checks',
    },
  ],
};

export const kiloFilm: typeof en.kiloFilm = {
  ...en.kiloFilm,
  label: 'Filme do Kilo',
  caption: 'Filme de 45 s — telas reais do Kilo. Dirigido por mim, feito por IA.',
};

export const projects: en.Project[] = [
  {
    ...en.projects[0],
    status: 'Pré-lançamento',
    summary: 'App offline de treino e alimentação para o Brasil. Lista de espera aberta.',
  },
  {
    ...en.projects[1],
    status: 'Open source',
    summary:
      'Tabela TACO como servidor MCP (npm e registro MCP). Claude Sonnet 5.5: 45/45 com ele vs 32/45 sem (90 execuções).',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/taco-br-mcp' },
      { label: 'npm', href: 'https://www.npmjs.com/package/taco-br-mcp' },
      { label: 'Monte um prato (EN)', href: '/taco' },
    ],
  },
];
