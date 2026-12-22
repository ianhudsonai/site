// Brazilian Portuguese copy for /pt/. Same shapes as site.ts; anything not set here falls back to the English file.
// Written for Brazilian readers, not translated word for word. Keep facts in step with site.ts.
import * as en from './site';

export const site: typeof en.site = {
  ...en.site,
  role: 'Dono Solo de Produto, QA e Operações de IA',
  seoTitle: 'Ian Hudson Vieira — Produto Solo, QA e Operações de IA (ianhudsonai)',
  tagline: 'Dono solo de produto, QA e operações de IA dirigindo agentes de código no Kilo.',
  roleFraming:
    'Agentes de IA escrevem o código e ajudam na produção diária de vídeos curtos. Ian Hudson Vieira é dono solo de produto, gate de QA e operações de IA — define escopo, benchmarks, QA visual e aprovação final.',
  description:
    'Ian Hudson Vieira (ianhudsonai) — Dono Solo de Produto, QA e Operações de IA em São Paulo (PT/EN). Dirige agentes de IA no Kilo (kiloapp.com.br), taco-br-mcp (npm e registro oficial MCP), soccer-playbook e relight-3d; matriculado na FIAP (Gestão de IA, fev/2027).',
  location: 'São Paulo, Brasil',
  timezone: 'UTC−3, horário de São Paulo, o ano todo',
  languages: 'Português, inglês',
  intro:
    'Dirijo agentes de IA no Kilo — 682+ PRs incorporados, 8.000+ testes automáticos, 5 travas de CI e QA visual e de eval.',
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

export const soccerDemo: typeof en.soccerDemo = {
  ...en.soccerDemo,
  label: 'Playbook Tático de Futebol Brasileiro — demo dividida da Final da Copa do Brasil 2026',
  caption:
    'Final da Copa do Brasil 2026 — Palmeiras 2–1 Grêmio (12,8 s, 1080p). Transmissão de TV + prancheta tática FIFA 105×68 m em tempo real.',
};

export const relightDemo: typeof en.relightDemo = {
  ...en.relightDemo,
  label: 'Relight 3D Studio — comparador ao vivo 2D Original vs Relit 3D no Busto de Mármore Clássico',
  caption:
    'Comparador ao vivo Original 2D vs Relit 3D — malha deslocada de 56.448 triângulos com sombras raymarched em 32 passos no navegador.',
  previews: [
    {
      ...en.relightDemo.previews[0],
      label: 'Mesa Studio · Golden Hour',
      alt: 'Interface do Relight 3D Studio renderizando a cena Hardware Studio Desk em luz Golden Hour com luminária de latão escovado, teclado anodizado, caneca e controles ao vivo',
    },
    {
      ...en.relightDemo.previews[1],
      label: 'Normais 3 escalas',
      alt: 'Buffer de inspeção de normais em espaço tangente derivado de mapas de profundidade bilaterais guiados no busto de mármore e nicho de concreto',
    },
    {
      ...en.relightDemo.previews[2],
      label: 'Wireframe 3D · 56,4k tri',
      alt: 'Visão orbital em wireframe 3D da malha deslocada por profundidade de 224 por 126 com paralaxe real em Z no busto de mármore',
    },
  ],
};

export const projects: en.Project[] = [
  {
    ...en.projects[0],
    kind: 'App de iPhone · Brasil',
    status: 'Pré-lançamento',
    summary:
      'App offline de treino e alimentação feito para o Brasil (pré-lançamento). Busca própria na TACO, eval de 150 buscas (MRR@1=0,98), 999 telas-base em 4 modos e travas de regressão.',
    metrics: [
      '682+ PRs no main',
      '8.000+ testes automáticos',
      'Eval TACO 150 buscas (MRR@1=0,98)',
      '999 telas-base (42 jornadas)',
      'iOS offline-first · PT-BR + EN',
    ],
  },
  {
    ...en.projects[1],
    name: 'Playbook Tático de Futebol Brasileiro',
    kind: 'Visão computacional · Rastreamento 3D',
    status: 'Open source',
    summary:
      'Transforma 12,8 s da Final da Copa do Brasil 2026 (Palmeiras 2–1 Grêmio) em uma prancheta tática 2D em tela dividida com calibração 3D de câmera fixa (4-DOF), linha de impedimento 3D (Regra 11 FIFA), telemetria de sprint e controle de espaço Gaussiano.',
    metrics: [
      'Final da Copa do Brasil 2026 · 12,8 s 1080p',
      'YOLO11m + ByteTrack',
      'Calibração 3D de câmera fixa (4-DOF)',
      'Linha de impedimento 3D (Regra 11 FIFA)',
      'Controle de espaço Gaussiano',
      '9/9 testes unitários',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/soccer-playbook' },
      { label: 'Guia técnico (EN)', href: 'https://github.com/ianhudsonai/soccer-playbook/blob/main/GUIDE.md' },
      { label: 'Notebook Colab', href: 'https://github.com/ianhudsonai/soccer-playbook/blob/main/soccer_playbook_colab.ipynb' },
    ],
  },
  {
    ...en.projects[2],
    kind: 'WebGPU · Shaders 3D',
    status: 'Open source',
    summary:
      'Transforma uma foto 2D plana em uma cena 3D reiluminável interativa a 60 FPS no navegador com WebGPU nativo (WGSL) e fallback automático para WebGL2 — malha deslocada de 56.448 triângulos, sombras projetadas via raymarching em 32 passos, 3 cenas PBR prontas e upload local de fotos.',
    metrics: [
      '60 FPS WebGPU + WebGL2',
      'Malha 3D de 56.448 triângulos',
      'Sombras raymarched (32 passos)',
      '3 cenas PBR prontas',
      'Zero dependências',
      '7/7 testes unitários',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/ianhudsonai/relight-3d' },
      { label: 'Guia de arquitetura (EN)', href: 'https://github.com/ianhudsonai/relight-3d/blob/main/GUIDE.md' },
    ],
  },
  {
    ...en.projects[3],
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
    ...en.projects[4],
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
