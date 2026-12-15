// Brazilian Portuguese version of kilo.ts for /pt/. Same facts, same order; recount in kilo.ts first, then mirror here.
import type { Stat, Check, Step, Bug } from './kilo';

export const countedOn = '14 de dezembro de 2026';

export const stats: Stat[] = [
  {
    value: '682',
    label: 'mudanças incorporadas (4 m)',
    source: 'PRs (merged), 10 ago–14 dez 2026.',
  },
  {
    value: '8.000+',
    label: 'testes automáticos',
    source: 'Em 700 arquivos de teste na branch principal, 14 dez 2026.',
  },
  {
    value: '5',
    label: 'checagens de CI',
    source: 'GitHub Actions, toda mudança.',
  },
  {
    value: '3',
    label: 'rodadas por padrão',
    source: 'Depois, para e repensa.',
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
