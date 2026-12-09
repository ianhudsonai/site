// Languages: English at /, Brazilian Portuguese at /pt/. English is the default and the x-default.
// Data (facts, numbers) lives in src/data/*.ts and *.pt.ts; the words around it live in `ui` below.
import * as siteEn from './data/site';
import * as sitePt from './data/site.pt';
import * as kiloEn from './data/kilo';
import * as kiloPt from './data/kilo.pt';

export type Lang = 'en' | 'pt';
export const langs: Lang[] = ['en', 'pt'];
export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', pt: 'pt_BR' };

/** The same page in `lang`. Paths are given in their English form ('/', '/kilo', '/kilo#walk'). External links pass through. */
export function href(lang: Lang, path: string): string {
  if (lang === 'en' || !path.startsWith('/')) return path;
  // Only the home page and the case study have a Portuguese version.
  const [base, hash = ''] = path.split('#');
  const tail = hash ? `#${hash}` : '';
  if (base === '/') return `/pt/${tail}`;
  if (base === '/kilo') return `/pt/kilo${tail}`;
  return path;
}

export function data(lang: Lang) {
  const s = lang === 'pt' ? sitePt : siteEn;
  const k = lang === 'pt' ? kiloPt : kiloEn;
  return {
    site: s.site,
    hire: s.hire,
    kiloFilm: s.kiloFilm,
    projects: s.projects,
    links: siteEn.links,
    stats: k.stats,
    gate: k.gate,
    checks: k.checks,
    walk: k.walk,
    bugs: k.bugs,
    countedOn: k.countedOn,
  };
}

const en = {
  skip: 'Skip to content',
  switchLabel: 'Português',
  switchShort: 'PT',
  switchAria: 'Ler em português',
  nav: { main: 'Main', home: 'Ian Hudson Vieira, home', kilo: 'Kilo case study', kiloShort: 'Kilo', work: 'Projects', hire: 'Hire me' },
  hero: {
    basedIn: 'Based in',
    basedVal: 'São Paulo, UTC−3',
    worksIn: 'Works in',
    worksVal: 'Portuguese and English',
    cta: 'See how I ship Kilo',
    email: 'Email me',
  },
  quality: {
    title: 'Checking is the job now.',
    lead: 'Kilo is an iPhone app for logging workouts and food, made for Brazilians. AI coding agents write the code. I decide what gets built and whether it’s right.',
    gate: 'How a change gets in',
    bugs: 'Two real bugs, caught before launch',
    more: 'Read the full case study',
  },
  projects: {
    title: 'Projects',
    kiloKind: 'Pre-launch iPhone app',
    tacoKind: 'Open source MCP server',
    howShip: 'How I ship it',
    waitlist: 'Waitlist at',
    altFood: 'Kilo’s food log for one day, in Portuguese: 1,437 kcal left, protein, carbs and fat against targets, then breakfast and lunch',
    altWorkout: 'Kilo’s workout screen, in Portuguese: Treino A with bench press sets of 60 kg for 10 reps',
    altTaco: 'The Weigh a plate demo: sliders for rice, beans and chicken in grams, and a card adding the plate up to 459 kcal from the TACO table',
  },
  hire: {
    title: 'Hire me',
    inRoles: 'in one of these roles:',
    timezone: 'Time zone',
    bring: 'What I bring',
    reach: 'Reach me',
    subject: 'Role at your company',
  },
  footer: {
    pages: 'Pages',
    home: 'Home',
    plate: 'Weigh a plate',
    elsewhere: 'Elsewhere',
    agents: 'For agents',
    reach: 'Reach',
    terminal: 'In a terminal:',
  },
  kilo: {
    title: 'Kilo: how I ship with AI agents',
    description:
      'How Ian Hudson Vieira builds Kilo, a pre-launch iPhone app, with AI coding agents: the review rules, the five automatic checks, two real bugs caught before launch, and the numbers with their sources.',
    intro: 'Kilo is an offline-first iPhone app for logging workouts and food, made for Brazilians. AI coding agents write the code. I decide what gets built and check whether it’s right.',
    facts: [
      ['Status', 'Pre-launch, waitlist open'],
      ['Built with', 'Expo and React Native'],
      ['My part', 'What to build, review, testing'],
      ['Since', 'July 2026'],
    ],
    problem: 'The problem',
    problemLead: 'Agents write code fast. They also write bugs fast. Nobody can read hundreds of changes line by line, so the work moved from writing code to checking it.',
    problemP1: 'Kilo is built around Brazilian food and Brazilian gyms: it uses the TACO, Brazil’s food composition table, and every screen ships in Portuguese and English. A wrong calorie number or an English word on a Portuguese screen is a real bug, even if every test passes.',
    problemP2: 'So every change has to prove itself before it gets in: reviewed by an agent that did not write it, passed by automatic checks, and looked at by me when it changes what a person sees.',
    altSearch: 'Kilo food search in Portuguese, from the product film: “iogurte natural” typed in, one result from the TACO, 87 kcal for a 170 g pot',
    walk: 'Follow one fix through the process',
    walkSay: 'A real change from October 2026: the crash at the reminders step of sign-up. Pick a step.',
    walkLegend: 'Steps of the fix',
    checks: 'The checks every change has to pass',
    checksCaption: 'The five automatic checks',
    checkCol: 'Check',
    doesCol: 'What it does',
    rulesTitle: 'And the rules around them',
    rules: [
      'The agent that reviews a change is never the one that built it.',
      'Three rounds of fixes by default. If problems are still open, it stops and comes back to me or the planning agent.',
      'Screen changes come with simulator screenshots in Portuguese and English, light and dark mode.',
      'A mistake seen twice gets a check, so it fails the build instead of reaching a person.',
      'Some checks count old problems and only let that number go down.',
    ],
    bugs: 'Two real bugs, caught before launch',
    nums: 'The numbers, and where they come from',
    counted: (d: string) => `Counted on ${d}. Kilo’s code is in a private repository; the numbers move every week.`,
    next: 'I can do this for your team',
    nextLead: 'The same habits fit support, QA and AI data work: find it, write it down, check the fix, keep it fixed.',
    email: 'Email me',
    rolesLink: 'Roles, languages and links',
    lookingFor: 'Looking for',
    lookingVal: 'A full-time remote role in support, QA or AI data quality, for a company outside Brazil.',
    languages: 'Languages',
    languagesVal: 'Portuguese (native) and English (fluent)',
    timezone: 'Time zone',
  },
};

export type UI = typeof en;

const pt: UI = {
  skip: 'Pular para o conteúdo',
  switchLabel: 'English',
  switchShort: 'EN',
  switchAria: 'Read in English',
  nav: { main: 'Principal', home: 'Ian Hudson Vieira, início', kilo: 'Estudo de caso do Kilo', kiloShort: 'Kilo', work: 'Projetos', hire: 'Contato' },
  hero: {
    basedIn: 'Moro em',
    basedVal: 'São Paulo, UTC−3',
    worksIn: 'Trabalho em',
    worksVal: 'Português e inglês',
    cta: 'Veja como eu faço o Kilo',
    email: 'Mande um e-mail',
  },
  quality: {
    title: 'Agora o trabalho é conferir.',
    lead: 'O Kilo é um app de iPhone para registrar treinos e alimentação, feito para brasileiros. Agentes de IA escrevem o código. Eu decido o que é construído e se está certo.',
    gate: 'Como uma mudança entra',
    bugs: 'Dois bugs reais, pegos antes do lançamento',
    more: 'Leia o estudo de caso completo',
  },
  projects: {
    title: 'Projetos',
    kiloKind: 'App de iPhone em pré-lançamento',
    tacoKind: 'Servidor MCP open source',
    howShip: 'Como eu faço',
    waitlist: 'Lista de espera em',
    altFood: 'Registro de alimentação de um dia no Kilo: faltam 1.437 kcal, proteína, carboidrato e gordura contra as metas, depois café da manhã e almoço',
    altWorkout: 'Tela de treino do Kilo: Treino A com séries de supino de 60 kg por 10 repetições',
    altTaco: 'A demo Monte um prato: controles de arroz, feijão e frango em gramas e um cartão que soma o prato em 459 kcal pela Tabela TACO',
  },
  hire: {
    title: 'Me contrate',
    inRoles: 'em uma destas áreas:',
    timezone: 'Fuso horário',
    bring: 'O que eu trago',
    reach: 'Fale comigo',
    subject: 'Vaga na sua empresa',
  },
  footer: {
    pages: 'Páginas',
    home: 'Início',
    plate: 'Monte um prato (em inglês)',
    elsewhere: 'Em outros lugares',
    agents: 'Para agentes',
    reach: 'Contato',
    terminal: 'No terminal:',
  },
  kilo: {
    title: 'Kilo: como eu construo com agentes de IA',
    description:
      'Como Ian Hudson Vieira constrói o Kilo, um app de iPhone em pré-lançamento, com agentes de IA: as regras de revisão, as cinco checagens automáticas, dois bugs reais pegos antes do lançamento e os números com as fontes.',
    intro: 'O Kilo é um app de iPhone offline para registrar treinos e alimentação, feito para brasileiros. Agentes de IA escrevem o código. Eu decido o que é construído e confiro se está certo.',
    facts: [
      ['Status', 'Pré-lançamento, lista de espera aberta'],
      ['Feito com', 'Expo e React Native'],
      ['Minha parte', 'O que construir, revisão, testes'],
      ['Desde', 'Julho de 2026'],
    ],
    problem: 'O problema',
    problemLead: 'Agentes escrevem código rápido. E escrevem bugs rápido também. Ninguém consegue ler centenas de mudanças linha por linha, então o trabalho saiu de escrever código e foi para conferir.',
    problemP1: 'O Kilo é feito em torno da comida e da academia brasileiras: usa a TACO, a tabela brasileira de composição de alimentos, e toda tela sai em português e inglês. Uma caloria errada ou uma palavra em inglês numa tela em português é bug de verdade, mesmo com todos os testes passando.',
    problemP2: 'Por isso toda mudança precisa se provar antes de entrar: revisada por um agente que não a escreveu, aprovada nas checagens automáticas e vista por mim quando muda o que a pessoa enxerga.',
    altSearch: 'Busca de alimentos do Kilo, do filme: “iogurte natural” digitado, um resultado da TACO, 87 kcal num pote de 170 g',
    walk: 'Acompanhe uma correção pelo processo',
    walkSay: 'Uma mudança real de outubro de 2026: o crash na etapa de lembretes do cadastro. Escolha uma etapa.',
    walkLegend: 'Etapas da correção',
    checks: 'As checagens que toda mudança precisa passar',
    checksCaption: 'As cinco checagens automáticas',
    checkCol: 'Checagem',
    doesCol: 'O que faz',
    rulesTitle: 'E as regras em volta delas',
    rules: [
      'O agente que revisa uma mudança nunca é o que a construiu.',
      'Três rodadas de correção por padrão. Se ainda sobrar problema, para e volta para mim ou para o agente de planejamento.',
      'Mudanças de tela vêm com prints do simulador em português e inglês, nos modos claro e escuro.',
      'Erro que aparece duas vezes ganha uma checagem, e aí quebra o build em vez de chegar a uma pessoa.',
      'Algumas checagens contam problemas antigos e só deixam esse número cair.',
    ],
    bugs: 'Dois bugs reais, pegos antes do lançamento',
    nums: 'Os números, e de onde eles vêm',
    counted: (d: string) => `Contados em ${d}. O código do Kilo fica num repositório privado; os números mudam toda semana.`,
    next: 'Posso fazer isso no seu time',
    nextLead: 'Os mesmos hábitos servem para suporte, QA e dados para IA: achar, registrar, conferir a correção e garantir que ela fica.',
    email: 'Mande um e-mail',
    rolesLink: 'Áreas, idiomas e links',
    lookingFor: 'Procuro',
    lookingVal: 'Uma vaga remota, em tempo integral, em suporte, QA ou qualidade de dados para IA, numa empresa de fora do Brasil.',
    languages: 'Idiomas',
    languagesVal: 'Português (nativo) e inglês (fluente)',
    timezone: 'Fuso horário',
  },
};

export const ui: Record<Lang, UI> = { en, pt };
