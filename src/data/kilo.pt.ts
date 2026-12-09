// Brazilian Portuguese version of kilo.ts for /pt/. Same facts, same order; recount in kilo.ts first, then mirror here.
import type { Stat, Check, Step, Bug } from './kilo';

export const countedOn = '9 de dezembro de 2026';

export const stats: Stat[] = [
  {
    value: '651',
    label: 'mudanças incorporadas em 4 meses',
    source: 'Pull requests incorporados (merged) no GitHub do Kilo, de 10 de agosto a 9 de dezembro de 2026.',
  },
  {
    value: '679',
    label: 'arquivos de teste',
    source: 'Arquivos de teste na branch principal do Kilo, contados em 9 de dezembro de 2026.',
  },
  {
    value: '5',
    label: 'checagens automáticas em toda mudança',
    source: 'Os cinco jobs do fluxo de CI do Kilo no GitHub Actions.',
  },
  {
    value: '3',
    label: 'rodadas de revisão por padrão; depois, para e repensa',
    source: 'A regra de revisão nas instruções do Kilo para os agentes de código.',
  },
];

export const gate: string[] = [
  'Hoje, toda mudança é revisada por um agente diferente do que a construiu.',
  'Três rodadas de correção por padrão. Se ainda sobrar problema, para e volta para mim ou para o agente de planejamento.',
  'Cinco checagens automáticas precisam passar. Uma é a suíte completa de testes; outra procura senhas e chaves vazadas.',
  'Mudanças de tela vêm com prints do simulador em português e inglês, nos modos claro e escuro. Esses eu mesmo olho.',
  'Quando um erro aparece duas vezes, ele vira teste. Algumas checagens contam problemas antigos e só deixam esse número cair.',
];

export const checks: Check[] = [
  { name: 'Testes', does: 'Roda a suíte completa de testes e confere o mapa do código, se as ferramentas externas estão travadas em versões exatas e se nenhuma instrução para agentes esconde texto.' },
  { name: 'Build do iPhone', does: 'Gera o pacote do iPhone e confere que código ele puxa e quanto disso roda antes de abrir a tela inicial.' },
  { name: 'Varredura da versão final', does: 'Gera o pacote de lançamento do jeito que a App Store recebe e procura segredos e source maps.' },
  { name: 'Provas do banco', does: 'Sobe um banco PostgreSQL 16 de verdade e roda as provas de que as regras dos dados se mantêm.' },
  { name: 'Varredura de segredos', does: 'Procura senhas e chaves vazadas em toda mudança.' },
];

export const walk: Step[] = [
  {
    id: 'report',
    label: 'Eu achei',
    title: 'O app travou no meu iPhone de teste',
    body: 'Em outubro, o build 13 fechou na etapa de lembretes do cadastro, bem quando eu toquei para concluir. Mandei o print do crash junto com o relato.',
  },
  {
    id: 'ticket',
    label: 'Ticket',
    title: 'O que “resolvido” precisa significar',
    body: 'O relato virou um ticket com critérios de aceite: o cadastro nunca pode travar ali e, se salvar os lembretes falhar, a tela precisa avisar e oferecer tentar de novo.',
  },
  {
    id: 'build',
    label: 'Agente constrói',
    title: 'Um agente achou a causa',
    body: 'O código dos lembretes carregava o React Native inteiro de um jeito que também acordava uma parte antiga de notificações. No iPhone essa parte dá erro, e o crash derrubava o app antes de qualquer tratamento de erro rodar. A correção carrega só as duas peças de que precisa.',
  },
  {
    id: 'review',
    label: 'Outro agente revisa',
    title: 'Revisado por agentes que não escreveram o código',
    body: 'Duas revisões separadas: uma contra os padrões de código, outra contra o ticket. As correções pedidas entraram antes das checagens.',
  },
  {
    id: 'checks',
    label: 'Checagens passam',
    title: 'Tudo verde',
    body: 'A suíte completa passou, com 6.426 testes do app entre eles, mais a checagem de tipos e um pacote do iPhone exportado com o grafo de imports conferido.',
  },
  {
    id: 'guard',
    label: 'Teste de guarda',
    title: 'Ele não volta escondido',
    body: 'Um teste novo quebra o build se algum arquivo carregar o React Native daquele jeito de novo. O mesmo bug também estava na tela de exportar dados e foi corrigido na mesma mudança.',
  },
  {
    id: 'me',
    label: 'Eu aprovo',
    title: 'Eu leio, e aí vai pro ar',
    body: 'Revisei a mudança antes de ela entrar, em 21 de outubro. O build seguinte veio com um checklist para o celular: 20 passagens pelo cadastro com todos os lembretes ligados.',
  },
];

export const bugs: Bug[] = [
  {
    title: 'O cadastro travava na etapa de lembretes',
    when: 'Outubro de 2026',
    before: 'Crash',
    after: 'Resolvido',
    cause:
      'Carregar o React Native do jeito lento acordava uma parte antiga de notificações que dá erro no iPhone. Eu peguei no meu iPhone de teste, antes do lançamento.',
    guard: 'Agora um teste quebra o build se esse tipo de código voltar.',
  },
  {
    title: 'Um alimento travava a busca por 10 segundos',
    when: 'Outubro de 2026',
    before: '10 s',
    after: '1 ms',
    cause:
      'O Kilo busca numa base de alimentos que qualquer pessoa pode editar. Um produto tinha o tamanho da porção escrito como um número de 100.000 dígitos, e ler isso demorava mais quanto maior ele era. A busca travava por uns 10 segundos para quem caía nesse produto.',
    guard:
      'O mesmo produto agora carrega em cerca de um milissegundo. Um teste compara a leitura antiga e a nova em cerca de 33.000 textos de porção, e testes de velocidade falham se ela ficar lenta de novo.',
  },
];
