/** Textos de: review. */
export const review = {
  noActiveGoalsState: 'sem objetivos ativos',
  noActiveGoals: 'Não há objetivos ativos para rever.',
  noActionsState: 'sem ações ativas',
  noActions: 'Não há ações ativas.',
  goalsDue: { one: '{n} revisão de objetivo disponível', other: '{n} revisões de objetivo disponíveis' },
  answersCount: { one: '{n} resposta', other: '{n} respostas' },
  whichAction: 'Que ação?',
  open: 'Abrir',
  cancel: 'Cancelar',
  enableTitle: 'Ativar estas perguntas: {kind}',
  noWhy: '(sem motivo escrito)',
  actionWeek: '{name}: {done} de {target} esta semana; na anterior, {last}.',
  metricLine: '{name}: {value}',
  metricLineChange: '{name}: {value} ({change})',
  noData: 'Sem dados de ações nem de métricas esta semana.',
  goalPaused: 'Objetivo em pausa. O histórico fica guardado.',
  goalCloseHint: 'Para o fechar com o motivo, usa «Fechar» na ficha do objetivo.',
  goalAdjustHint: 'Ajusta a frequência no separador Ações da ficha.',
  stopHere: 'Terminar aqui',
  back: 'Voltar',
  progress: '{n} de {total}',
  continue: 'Continuar',
  answer: 'Responder',
  savedCount: { one: '{n} resposta guardada.', other: '{n} respostas guardadas.' },
  stopWeekly: 'Deixar de propor a revisão semanal',
  save: 'Guardar',
  saveAsTask: 'Guardar como tarefa para a próxima semana?',
  saveTask: 'Guardar tarefa',
  taskCreated: 'Tarefa criada para segunda-feira.',
  scaleRange: 'De {lo} a {hi}',
  /**
   * Perguntas de cada conjunto, por ordem. A posição identifica a pergunta.
   * {why}, {n} e {accion} substituem-se ao mostrá-las.
   */
  questions: {
    open: [
      { text: 'Qual é a única coisa que, se a fizeres hoje, fará o dia valer a pena?', options: [] },
      { text: 'O que pode complicar-se hoje e o que vais fazer se acontecer?', options: [] },
    ],
    close: [
      { text: 'O que aconteceu hoje que queiras recordar?', options: [] },
      { text: 'Uma coisa que correu bem hoje, e o que fez com que corresse bem.', options: [] },
      { text: 'O que fica pendente para amanhã? Escreve-o com detalhe (separa com «;» para criar tarefas).', options: [] },
    ],
    weekly: [
      { text: 'Ao ler a semana, o que se repete?', options: [] },
      { text: 'O que funcionou esta semana?', options: [] },
      { text: 'O que o impediu, quando não correu bem?', options: [] },
      { text: 'Que mudança concreta vais experimentar na próxima semana?', options: [] },
      { text: 'As mudanças no teu ambiente continuam de pé?', options: ['Sim', 'Algumas', 'Não', 'Não tenho'] },
      { text: 'Os teus objetivos ativos continuam a valer a pena?', options: ['Sim', 'Tenho dúvidas', 'Algum já não'] },
    ],
    goalReview: [
      { text: 'Escreveste que te importava porque: «{why}». Continua a ser assim?', options: ['Continua a importar', 'Menos do que antes', 'Já não'] },
      { text: 'Registos nas últimas quatro semanas: {n}. Queres continuar a registá-lo assim?', options: ['Sim', 'Menos', 'Mais', 'De outra forma'] },
      { text: 'Tens agora o tempo e a energia que isto pede?', options: ['Sim', 'Às vezes', 'Não'] },
      { text: 'Mudou alguma coisa na tua rotina ou no teu ambiente que afete isto?', options: [] },
      { text: 'Decisão', options: ['Manter', 'Ajustar a frequência', 'Pausar', 'Fechar'] },
    ],
    srbai: [
      { text: '«{accion}» é algo que faço automaticamente.', options: [] },
      { text: '«{accion}» é algo que faço sem ter de me lembrar.', options: [] },
      { text: '«{accion}» é algo que faço sem pensar.', options: [] },
      { text: '«{accion}» é algo que começo a fazer antes de dar por isso.', options: [] },
    ],
  },
};
