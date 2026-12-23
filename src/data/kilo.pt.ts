// Brazilian Portuguese version of kilo.ts for /pt/. Same facts, same order; recount in kilo.ts first, then mirror here.
import type { Stat, LedgerItem, Check, Step, Bug } from './kilo';

export const countedOn = '22 de dezembro de 2026';

export const stats: Stat[] = [
  {
    value: '716+',
    label: 'PRs incorporados (4+ m)',
    source: '716+ PRs no main, 10 ago–22 dez 2026.',
  },
  {
    value: '8.000+',
    label: 'testes automáticos',
    source: '99,1%–99,2% de mutation kill nos módulos centrais.',
  },
  {
    value: '5',
    label: 'travas obrigatórias de CI',
    source: 'GitHub Actions em toda mudança.',
  },
  {
    value: '3',
    label: 'rodadas por padrão',
    source: 'Depois, para e repensa.',
  },
];

export const ledger: LedgerItem[] = [
  {
    code: '01',
    category: 'Dados e Privacidade',
    title: 'RLS, SQLCipher e chaves só no aparelho',
    points: [
      'Todas as 24 tabelas públicas no Supabase aplicam Row-Level Security estrito por usuário autenticado.',
      'Bancos SQLCipher isolados por conta, Keychain travado ao aparelho e campos do app Saúde criptografados.',
      'Zero segredos vazados em 2.584 commits; auditoria de dependências de produção reduzida de 38 para 3 alertas (0 Críticos/Altos).',
    ],
    proofs: ['24 tabelas com RLS', '0 segredos / 2.584 commits', '38 → 3 alertas'],
  },
  {
    code: '02',
    category: 'Exclusão de Conta',
    title: '34 tabelas limpas de ponta a ponta',
    points: [
      'Exclusão no servidor verificada em todas as 34 tabelas ligadas ao usuário, com revogação prévia do token da Apple.',
      'Limpeza local apaga bancos SQLCipher, chaves do Keychain, caches de exportação e registros de migração de conta.',
      'Validado por scripts de prova em PostgreSQL 16 real para garantir que nenhuma regra regrida.',
    ],
    proofs: ['34 tabelas de usuário', 'Revogação Apple', 'Provas PostgreSQL 16'],
  },
  {
    code: '03',
    category: 'Gate Visual no iOS',
    title: '999 telas-base visuais em 4 modos',
    points: [
      '999 telas-base douradas de regressão visual em 42 jornadas (PT-BR e EN × claro e escuro) com diff SSIM e 0 vazamentos de idioma, decimal, data ou undefined.',
      'Toda mudança visual passa por comparação lado a lado no simulador iOS nativo com fonte a 112% antes de subir.',
      'Auditoria visual independente com 3 juízes validou as telas principais: Hoje 9,53/10, Treino ao vivo 9,00/10 e Ajustes 8,63/10.',
    ],
    proofs: ['999 telas-base · 42 jornadas', 'Hoje 9,53/10', 'Treino ao vivo 9,00/10'],
  },
  {
    code: '04',
    category: 'CI Automatizado e Evals',
    title: '8.000+ testes, 99,2% mutation kill e eval IR de 202 buscas',
    points: [
      '716+ PRs incorporados protegidos por 8.000+ testes automáticos, 99,1%–99,2% de taxa de morte em mutation testing nos módulos de progressão e nutrição e 5 travas obrigatórias de CI.',
      'Eval offline determinístico de busca nutricional BR em 202 consultas douradas PT-BR/EN marca MRR@1 = 1,00 e NDCG@5 = 0,9447, com 0 resultados vazios efetivos e 0 outliers de cálculo de macros em 3.757 alimentos (TACO + USDA + essenciais BR).',
      'Outro agente independente revisa todo PR (limite de 3 rodadas de ajuste antes de repensar o escopo); erro repetido vira teste de regressão que quebra o build.',
    ],
    proofs: ['716+ PRs no main', '99,1%–99,2% mutation kill', 'Eval 202 buscas · MRR@1=1,00'],
  },
];

export const gate: string[] = [
  'Outro agente revisa toda mudança.',
  '3 rodadas de correção por padrão; depois para.',
  '5 checagens automáticas em toda mudança.',
  'Reviso prints de tela em PT/EN, claro/escuro.',
  'Erro repetido vira teste que quebra o build.',
];

export const checks: Check[] = [
  { name: 'Testes', does: 'Suíte completa, mapa do código, versões travadas, texto oculto.' },
  { name: 'Build iPhone', does: 'Pacote iPhone; confere imports e carga inicial.' },
  { name: 'Varredura final', does: 'Pacote App Store checado por segredos e source maps.' },
  { name: 'Provas do banco', does: 'PostgreSQL 16 real validando regras dos dados.' },
  { name: 'Segredos', does: 'Busca senhas e chaves vazadas em toda mudança.' },
];

export const walk: Step[] = [
  {
    id: 'report',
    label: 'Achei',
    title: 'Crash no meu iPhone',
    body: 'Build 13 fechou nos lembretes do cadastro ao concluir. Relatado com print.',
  },
  {
    id: 'ticket',
    label: 'Ticket',
    title: 'Critérios definidos',
    body: 'Nunca travar no cadastro; se falhar ao salvar lembretes, avisar e permitir tentar de novo.',
  },
  {
    id: 'build',
    label: 'Corrigido',
    title: 'Causa raiz resolvida',
    body: 'Import amplo do React Native acordava módulo antigo de notificações no iPhone. Reduzido ao necessário.',
  },
  {
    id: 'review',
    label: 'Revisado',
    title: 'Duas revisões independentes',
    body: 'Outros agentes revisaram padrões de código e critérios do ticket antes do CI.',
  },
  {
    id: 'checks',
    label: 'CI verde',
    title: 'Checagens aprovadas',
    body: '6.426 testes do app, tipos e grafo de imports do pacote iPhone aprovados.',
  },
  {
    id: 'guard',
    label: 'Trava',
    title: 'Impedido de voltar',
    body: 'Novo teste quebra o build se esse import voltar. Mesmo bug corrigido na exportação.',
  },
  {
    id: 'me',
    label: 'Aprovado',
    title: 'Incorporado e retestado',
    body: 'Incorporado em 21 out. Build seguinte testado em 20 cadastros com lembretes ligados.',
  },
];

export const bugs: Bug[] = [
  {
    title: 'Crash nos lembretes do cadastro',
    when: 'Out 2026',
    before: 'Crash',
    after: 'Resolvido',
    cause:
      'Import amplo do React Native acordava módulo antigo de notificações que dá erro no iPhone. Peguei no meu celular.',
    guard: 'Teste agora quebra o build se esse import voltar.',
  },
  {
    title: 'Busca travada por 10 segundos',
    when: 'Out 2026',
    before: '10 s',
    after: '1 ms',
    cause:
      'Uma porção de 100.000 dígitos na base pública travava a busca por ~10 s.',
    guard:
      'Agora ~1 ms, validado em ~33.000 textos com testes de velocidade.',
  },
];
