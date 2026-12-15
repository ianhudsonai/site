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
    soccerDemo: s.soccerDemo,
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
    eyebrow: 'VIEIRA · SOLO BUILDER · SÃO PAULO',
    meta: 'São Paulo (UTC−3) · PT & EN',
    cta: 'How I ship Kilo',
    workCta: 'Selected work',
    rolesLabel: 'Open roles',
    scrollHint: 'Scroll',
    sceneAlt: 'Shipped product showcase: Kilo iOS dark-mode Today screen in an iPhone frame paired with the Brazilian Soccer Tactical Playbook 3D pitch tracking split-screen',
    kiloBadge: '01 · KILO · iOS APP',
    kiloAlt: 'Kilo Today screen in dark mode on iPhone: 970 kcal left on the yellow tick-ruler gauge, 48 of 115 g protein, 4,383 of 8,000 steps, Day 1 Upper workout, and 65.2 kg weight trend',
    kiloLinkAria: 'Read the Kilo case study',
    soccerBadge: '02 · 3D PITCH TRACKING',
    soccerAlt: 'Brazilian Soccer Tactical Playbook split-screen: Palmeiras vs Grêmio Copa do Brasil Final broadcast with 3D VAR offside line and player speed tracking above a 2D FIFA tactical pitch board',
    soccerLinkAria: 'Jump to Brazilian Soccer Tactical Playbook in Selected work',
  },
  quality: {
    index: '02 / QUALITY GATE',
    title: 'Checking is the job now.',
    lead: 'AI agents write Kilo’s code. I set the spec, checks, and final call.',
    gate: 'How a change gets in',
    bugsIndex: '03 / CAUGHT BEFORE LAUNCH',
    bugs: 'Two real bugs, caught before launch',
    more: 'Read the full case study',
  },
  projects: {
    index: '01 / SHIPPED & ACTIVE',
    title: 'Selected work',
    lead: 'Four verifiable builds — iOS product, 3D sports vision, public evals, and daily agent workflows.',
    kiloKind: 'iPhone app · Brazil',
    soccerKind: 'Computer vision · 3D sports tracking',
    tacoKind: 'Open-source MCP server',
    opsKind: 'Daily agent operations',
    howShip: 'Case study',
    waitlist: 'Waitlist:',
    filmBadge: '45 s product film',
    soccerBadge: '12.8 s · 1080p split-screen',
    soccerCta: 'View repository',
    soccerMetricsLabel: 'Brazilian Soccer Tactical Playbook highlights',
    soccerSpecs: [
      { code: '01', label: 'Match clip', value: 'Palmeiras 2–1 Grêmio · Copa do Brasil 2026 Final' },
      { code: '02', label: '3D Camera', value: 'PnLCalib 4-DOF Fixed Tripod · 0.00 m drift' },
      { code: '03', label: 'Offside VAR', value: 'Track-locked GK + FIFA Law 11 3D grass line' },
      { code: '04', label: 'Space Control', value: 'Gaussian Pitch Control · 105×68 m FIFA board' },
    ],
    opsStages: [
      { step: '01', name: 'Research & Spec', detail: 'Daily briefs & written pass tests' },
      { step: '02', name: 'Agent Build', detail: 'Isolated branches & short-form edits' },
      { step: '03', name: 'Review & QA', detail: 'Second-agent check, 5 CI gates, video QA' },
      { step: '04', name: 'Ian Sign-Off', detail: 'Final screen, copy & ship call' },
    ],
    altFood: 'Kilo Today screen in dark mode: 970 kcal left on the yellow tick-ruler gauge, 48 of 115 g protein, 4,383 of 8,000 steps, Day 1 Upper workout card, and 65.2 kg weight trend',
    altWorkout: 'Kilo live workout screen in dark mode: active 25:01 session timer, exercise switcher chips, Barbell Hip Thrust target of 5 to 9 reps at RIR 0 to 2, and quick Set and Warm-up buttons',
    altRest: 'Kilo iOS Lock Screen Live Activity in dark mode: rest countdown at 2:14 with Kilo gorilla badge, yellow progress bar, and Next: Cable Overhead Triceps Extension, set 1',
    kiloScreens: [
      { code: '01', label: 'Today · Tick-ruler calories & trend' },
      { code: '02', label: 'Live workout · Sets & RIR' },
      { code: '03', label: 'iOS Lock Screen · Rest timer' },
    ],
    altTaco: 'The Weigh a plate demo: sliders for rice, beans and chicken in grams, and a card adding the plate up to 459 kcal from the TACO table',
  },
  hire: {
    index: '04 / AVAILABILITY',
    title: 'Hire me',
    timezone: 'Time zone',
    education: 'Education',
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
      'How Ian Hudson Vieira builds Kilo, a pre-launch iPhone app, with AI coding agents: the review rules, five automatic checks, two real bugs caught before launch, and verified numbers.',
    intro: 'Offline-first iPhone app for workouts and food in Brazil. Agents write the code; I own the spec, checks, and sign-off.',
    facts: [
      ['Status', 'Pre-launch (waitlist open)'],
      ['Stack', 'Expo & React Native'],
      ['My role', 'Spec, review, QA'],
      ['Since', 'July 2026'],
    ],
    problem: 'The problem',
    problemLead: 'Agents write code — and bugs — fast. The job moved from writing code to checking it.',
    problemPoints: [
      'Uses Brazil’s TACO food table; ships in Portuguese and English.',
      'Wrong calories or untranslated text is a real bug, even with green tests.',
      'Every change needs second-agent review, 5 CI checks, and my eye on UI diffs.',
    ],
    altSearch: 'Kilo food search in Portuguese, from the product film: “iogurte natural” typed in, one result from the TACO, 87 kcal for a 170 g pot',
    walk: 'Follow one fix through the process',
    walkSay: 'Real fix from Oct 2026: sign-up reminders crash. Pick a step.',
    walkLegend: 'Steps of the fix',
    checks: 'The checks every change has to pass',
    checksCaption: 'The five automatic checks',
    checkCol: 'Check',
    doesCol: 'What it does',
    rulesTitle: 'The rules around them',
    bugs: 'Two real bugs, caught before launch',
    nums: 'The numbers, and where they come from',
    counted: (d: string) => `Counted ${d} on Kilo’s private repo; numbers update weekly.`,
    next: 'I can do this for your team',
    nextLead: 'Same habits for support, QA, and AI ops: find it, log it, verify it, keep it fixed.',
    email: 'Email me',
    rolesLink: 'Roles & links',
    lookingFor: 'Roles',
    lookingVal: 'Full-time remote: Support, QA, AI ops & data',
    languages: 'Languages',
    languagesVal: 'Portuguese (native), English (fluent)',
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
    eyebrow: 'VIEIRA · BUILDER SOLO · SÃO PAULO',
    meta: 'São Paulo (UTC−3) · PT e EN',
    cta: 'Como faço o Kilo',
    workCta: 'Projetos',
    rolesLabel: 'Áreas de interesse',
    scrollHint: 'Rolar',
    sceneAlt: 'Vitrine de produtos: tela Hoje do Kilo em modo escuro no iPhone junto ao Playbook Tático de Futebol Brasileiro em tela dividida com rastreamento 3D',
    kiloBadge: '01 · KILO · APP iOS',
    kiloAlt: 'Tela Hoje do Kilo em modo escuro no iPhone: 970 kcal restantes na régua amarela, 48 de 115 g de proteína, 4.383 de 8.000 passos, treino Dia 1 Superior e tendência de peso 65,2 kg',
    kiloLinkAria: 'Ler o estudo de caso do Kilo',
    soccerBadge: '02 · RASTREAMENTO 3D',
    soccerAlt: 'Tela dividida do Playbook Tático de Futebol Brasileiro: transmissão de Palmeiras x Grêmio na Final da Copa do Brasil com linha de impedimento 3D e rastreamento de jogadores acima da prancheta tática FIFA 2D',
    soccerLinkAria: 'Ir para Playbook Tático de Futebol Brasileiro em Projetos',
  },
  quality: {
    index: '02 / CONTROLE DE QUALIDADE',
    title: 'Agora o trabalho é conferir.',
    lead: 'Agentes escrevem o código do Kilo. Eu defino o escopo, as checagens e a aprovação.',
    gate: 'Como uma mudança entra',
    bugsIndex: '03 / PEGOS ANTES DO LANÇAMENTO',
    bugs: 'Dois bugs reais, pegos antes do lançamento',
    more: 'Leia o estudo de caso completo',
  },
  projects: {
    index: '01 / CONSTRUÍDOS E ATIVOS',
    title: 'Projetos',
    lead: 'Quatro entregas verificáveis — produto iOS, visão computacional 3D, eval público e operação diária com agentes.',
    kiloKind: 'App de iPhone · Brasil',
    soccerKind: 'Visão computacional · Rastreamento 3D',
    tacoKind: 'Servidor MCP open source',
    opsKind: 'Operação diária com agentes',
    howShip: 'Estudo de caso',
    waitlist: 'Lista:',
    filmBadge: 'Filme de 45 s',
    soccerBadge: '12,8 s · tela dividida 1080p',
    soccerCta: 'Ver repositório',
    soccerMetricsLabel: 'Destaques do Playbook Tático de Futebol Brasileiro',
    soccerSpecs: [
      { code: '01', label: 'Lance real', value: 'Palmeiras 2–1 Grêmio · Final da Copa do Brasil 2026' },
      { code: '02', label: 'Câmera 3D', value: 'PnLCalib 4-DOF câmera fixa · 0,00 m de deriva' },
      { code: '03', label: 'Impedimento VAR', value: 'Goleiro travado + linha 3D Regra 11 FIFA' },
      { code: '04', label: 'Controle Espacial', value: 'Controle de espaço Gaussiano · Campo FIFA 105×68 m' },
    ],
    opsStages: [
      { step: '01', name: 'Pesquisa e Escopo', detail: 'Briefings diários e testes de aceite' },
      { step: '02', name: 'Execução por Agentes', detail: 'Branches isoladas e edição de vídeos curtos' },
      { step: '03', name: 'Revisão e QA', detail: 'Outro agente revisa, 5 travas de CI e QA visual' },
      { step: '04', name: 'Aprovação do Ian', detail: 'Decisão final em tela, texto e publicação' },
    ],
    altFood: 'Tela Hoje do Kilo em modo escuro: 970 kcal restantes na régua amarela, 48 de 115 g de proteína, 4.383 de 8.000 passos, cartão Dia 1 Superior e tendência de peso 65,2 kg',
    altWorkout: 'Tela de treino ao vivo do Kilo em modo escuro: cronômetro 22:02, Panturrilha em Pé com sugestões de 90 kg e 107,5 kg por 5 repetições, seletor Última vez e Sugestão',
    altRest: 'Live Activity de descanso do Kilo na tela bloqueada do iPhone em modo escuro: contagem em 0:58 com ícone do gorila, barra amarela e A seguir: Rosca Direta com Barra W, série 1',
    kiloScreens: [
      { code: '01', label: 'Hoje · Régua de calorias e tendência' },
      { code: '02', label: 'Treino ao vivo · Séries e RIR' },
      { code: '03', label: 'Tela bloqueada · Descanso ao vivo' },
    ],
    altTaco: 'A demo Monte um prato: controles de arroz, feijão e frango em gramas e um cartão que soma o prato em 459 kcal pela Tabela TACO',
  },
  hire: {
    index: '04 / DISPONIBILIDADE',
    title: 'Me contrate',
    timezone: 'Fuso horário',
    education: 'Formação',
    bring: 'O que eu trago',
    reach: 'Fale comigo',
    subject: 'Vaga na sua empresa',
  },
  footer: {
    pages: 'Páginas',
    home: 'Início',
    plate: 'Monte um prato (EN)',
    elsewhere: 'Em outros lugares',
    agents: 'Para agentes',
    reach: 'Contato',
    terminal: 'No terminal:',
  },
  kilo: {
    title: 'Kilo: como eu construo com agentes de IA',
    description:
      'Como Ian Hudson Vieira constrói o Kilo, um app de iPhone em pré-lançamento, com agentes de IA: regras de revisão, cinco checagens automáticas, dois bugs reais e números verificados.',
    intro: 'App de iPhone offline para treinos e alimentação no Brasil. Agentes escrevem o código; eu defino escopo, checagens e aprovação.',
    facts: [
      ['Status', 'Pré-lançamento (lista aberta)'],
      ['Stack', 'Expo e React Native'],
      ['Minha parte', 'Escopo, revisão, QA'],
      ['Desde', 'Julho de 2026'],
    ],
    problem: 'O problema',
    problemLead: 'Agentes escrevem código — e bugs — rápido. O trabalho passou a ser conferir.',
    problemPoints: [
      'Usa a Tabela TACO; sai em português e inglês.',
      'Caloria errada ou texto sem traduzir é bug real, mesmo com testes verdes.',
      'Toda mudança passa por outro agente, 5 checagens de CI e meu olhar nas telas.',
    ],
    altSearch: 'Busca de alimentos do Kilo, do filme: “iogurte natural” digitado, um resultado da TACO, 87 kcal num pote de 170 g',
    walk: 'Acompanhe uma correção pelo processo',
    walkSay: 'Correção real de out/2026: crash nos lembretes do cadastro. Escolha uma etapa.',
    walkLegend: 'Etapas da correção',
    checks: 'As checagens que toda mudança precisa passar',
    checksCaption: 'As cinco checagens automáticas',
    checkCol: 'Checagem',
    doesCol: 'O que faz',
    rulesTitle: 'Regras em volta delas',
    bugs: 'Dois bugs reais, pegos antes do lançamento',
    nums: 'Os números, e de onde eles vêm',
    counted: (d: string) => `Contados em ${d} no repositório privado do Kilo; atualizam toda semana.`,
    next: 'Posso fazer isso no seu time',
    nextLead: 'Os mesmos hábitos para suporte, QA e IA: achar, registrar, conferir e impedir volta.',
    email: 'Mande um e-mail',
    rolesLink: 'Áreas e links',
    lookingFor: 'Áreas',
    lookingVal: 'Remoto, tempo integral: Suporte, QA, operações e dados de IA',
    languages: 'Idiomas',
    languagesVal: 'Português (nativo), inglês (fluente)',
    timezone: 'Fuso horário',
  },
};

export const ui: Record<Lang, UI> = { en, pt };
