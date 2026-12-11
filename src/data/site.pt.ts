// Brazilian Portuguese copy for /pt/. Same shapes as site.ts; anything not set here falls back to the English file.
// Written for Brazilian readers, not translated word for word. Keep facts in step with site.ts.
import * as en from './site';

export const site: typeof en.site = {
  ...en.site,
  role: 'Builder bilíngue em busca de vaga remota em suporte, QA ou operações de IA',
  tagline: 'Eu construo o Kilo com agentes de IA.',
  description:
    'Ian Hudson Vieira é builder em São Paulo. O Kilo é um app de iPhone offline para treinos e alimentação com 8.000+ testes automáticos. O taco-br-mcp é um servidor MCP open source da Tabela TACO.',
  location: 'São Paulo, Brasil',
  timezone: 'UTC−3, horário de São Paulo, o ano todo',
  languages: 'Português, inglês',
  intro:
    'Construo o Kilo com agentes de IA — 651 mudanças em 4 meses, 8.000+ testes automáticos e 5 checagens em toda entrega.',
  seeking: 'Remoto, tempo integral',
};

export const hire: typeof en.hire = {
  roles: ['Suporte', 'Ops de suporte', 'QA e testes', 'Ops e dados de IA'],
  where: 'Remoto, tempo integral, fora do Brasil',
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Fluente · intercâmbio EUA (Cowanesque Valley HS, PA)' },
  ],
  education:
    'Colégio A. Einstein + intercâmbio nos EUA (Cowanesque Valley HS, PA) · Matriculado na FIAP (Tecnólogo em Gestão de IA, online, fev/2027)',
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
      text: '5 checagens de CI por mudança; crashes corrigidos viram testes no build.',
      proof: 'Checagens',
      href: '/kilo#checks',
    },
    {
      head: 'Avaliação de IA',
      text: '270 execuções em 3 modelos Claude (90/modelo): 45/45 com meu servidor vs 31–39.',
      proof: 'GitHub (EN)',
      href: 'https://github.com/ianhudsonai/taco-br-mcp#mini-evaluation',
    },
    {
      head: 'QA bilíngue',
      text: 'Kilo sai em PT e EN; confiro toda mudança de tela nos dois idiomas.',
      proof: 'Regras',
      href: '/kilo#checks',
    },
  ],
};

export const kiloFilm: typeof en.kiloFilm = {
  ...en.kiloFilm,
  label: 'Filme do Kilo',
  caption: 'Filme de 45 s — telas reais do simulador iOS do Kilo. Dirigido por mim, feito por agentes de IA.',
};

export const projects: en.Project[] = [
  {
    ...en.projects[0],
    kind: 'App de iPhone · Brasil',
    status: 'Pré-lançamento',
    summary:
      'App offline de treino e alimentação feito para o Brasil. Busca própria na TACO, QA no simulador iOS e travas de regressão.',
    metrics: ['8.000+ testes automáticos', '651 mudanças no main', 'iOS offline-first', 'PT-BR + EN'],
  },
  {
    ...en.projects[1],
    kind: 'Servidor MCP open source',
    status: 'Publicado · MIT',
    summary:
      'Tabela TACO 4ª ed. + medidas caseiras IBGE POF no npm e no registro oficial MCP. Validado em benchmark de 90 execuções por modelo.',
    metrics: ['45/45 vs 31–39/45', '270 execuções · 3 modelos', 'npm e registro MCP'],
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/taco-br-mcp' },
      { label: 'npm', href: 'https://www.npmjs.com/package/taco-br-mcp' },
      { label: 'Monte um prato (EN)', href: '/taco' },
    ],
  },
  {
    ...en.projects[2],
    name: 'Operações Multi-Agente & Pipeline de Conteúdo',
    kind: 'Operação diária com agentes',
    status: 'Ativo diariamente',
    summary:
      'Fluxos automatizados de pesquisa diária, revisão independente de código, QA de vídeo e produção de vídeos curtos em PT-BR e EN.',
    metrics: ['Pesquisa diária', 'Revisão de código', 'QA de vídeo e roteiro', 'Aprovação final humana'],
    cta: 'Ver o processo',
    links: [
      { label: 'Fluxo de revisão', href: '/pt/kilo' },
      { label: 'GitHub', href: 'https://github.com/ianhudsonai' },
      { label: 'X (@ianhudsonai)', href: 'https://x.com/ianhudsonai' },
    ],
  },
];
