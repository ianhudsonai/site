// Brazilian Portuguese copy for /pt/. Same shapes as site.ts; anything not set here falls back to the English file.
// Written for Brazilian readers, not translated word for word. Keep the facts in step with site.ts.
import * as en from './site';

export const site: typeof en.site = {
  ...en.site,
  role: 'Builder bilíngue em busca de vaga em suporte, QA ou qualidade de dados para IA',
  tagline: 'Eu construo o Kilo com agentes de IA.',
  description:
    'Ian Hudson Vieira é builder em São Paulo. O Kilo é um app de iPhone offline para registrar treinos e alimentação. O taco-br-mcp é um servidor MCP open source da Tabela TACO.',
  location: 'São Paulo, Brasil',
  timezone: 'UTC−3, horário de São Paulo, o ano todo',
  languages: 'Português, inglês',
  intro: 'Eu construo um app de iPhone de verdade com agentes de IA: 651 mudanças em 4 meses, e cada uma só entrou depois de passar por 5 checagens automáticas.',
  seeking: 'Procuro uma vaga remota, em tempo integral, em suporte, QA ou qualidade de dados para IA.',
};

export const hire: typeof en.hire = {
  roles: ['Suporte técnico ou ao cliente', 'Operações de suporte', 'QA e testes', 'Qualidade e avaliação de dados para IA'],
  where: 'Remoto e em tempo integral, para uma empresa de fora do Brasil',
  languages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Inglês', level: 'Fluente. Fiz o último ano do ensino médio na Pensilvânia, nos EUA, em intercâmbio (2024–25).' },
  ],
  timezone: 'São Paulo, UTC−3. O Brasil não tem horário de verão, então o fuso nunca muda.',
  bring: [
    {
      text: 'Antes de começar, eu defino o que é “pronto”. 199 dos 380 tickets do Kilo têm um teste de aceite por escrito.',
      proof: 'Veja um ticket, passo a passo',
      href: '/kilo#walk',
    },
    {
      text: 'Eu testo no meu próprio iPhone. Uma noite de gravações de tela virou 10 relatórios de bug, cada um com o momento exato, um print e o teste que diz quando está resolvido.',
      proof: 'O crash que eu peguei no celular',
      href: '/kilo#bugs',
    },
    {
      text: 'Quando um bug é corrigido, eu garanto que ele não volta: o crash do cadastro ganhou um teste que quebra o build se ele reaparecer, e 5 checagens automáticas rodam em toda mudança.',
      proof: 'As 5 checagens',
      href: '/kilo#checks',
    },
    {
      text: 'Eu confiro respostas de IA contra a fonte. Avaliei 270 execuções em três modelos Claude: 45 de 45 certas com a minha ferramenta, de 31 a 39 sem ela.',
      proof: 'As notas e as respostas no GitHub (em inglês)',
      href: 'https://github.com/ianhudsonai/taco-br-mcp#mini-evaluation',
    },
    {
      text: 'Trabalho em português e inglês. O Kilo sai nas duas línguas, e toda mudança de tela vem com prints nas duas, que eu mesmo confiro.',
      proof: 'As regras de revisão',
      href: '/kilo#checks',
    },
  ],
};

export const kiloFilm: typeof en.kiloFilm = {
  ...en.kiloFilm,
  label: 'Filme do Kilo',
  caption: 'Filme do Kilo, 45 segundos. Telas reais do app em português, com legendas em inglês. App e filme dirigidos por mim, construídos por agentes de IA.',
};

export const projects: en.Project[] = [
  {
    ...en.projects[0],
    status: 'Pré-lançamento',
    summary: 'Um app de iPhone offline para registrar treinos e alimentação, feito para brasileiros. Em pré-lançamento, lista de espera aberta.',
  },
  {
    ...en.projects[1],
    status: 'Open source',
    summary:
      'Um servidor MCP open source que dá aos assistentes de IA a TACO, a Tabela Brasileira de Composição de Alimentos. Está no npm e no registro oficial de MCP. O Claude Sonnet 5.5 acertou 45 de 45 com o servidor e 32 de 45 sem ele, em 90 execuções.',
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/taco-br-mcp' },
      { label: 'npm', href: 'https://www.npmjs.com/package/taco-br-mcp' },
      { label: 'Monte um prato (em inglês)', href: '/taco' },
    ],
  },
];
