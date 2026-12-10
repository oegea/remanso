/** Textos de: tasks (tarefas, projetos e repetições). */
export const tasks = {
  /** Descrição de uma repetição (src/domain/recurrence.ts). */
  recur: {
    daily: 'todos os dias',
    workdays: 'dias úteis',
    everyDays: { one: 'todos os dias', other: 'a cada {n} dias' },
    everyWeeks: { one: 'todas as semanas', other: 'a cada {n} semanas' },
    everyMonths: { one: 'todos os meses', other: 'a cada {n} meses' },
    monthlyDay: 'no dia {d} de cada mês',
  },
  /** Acrescenta-se às notas ao fechar uma tarefa sem a fazer (guarda-se assim). */
  closedNote: 'Fechada: {note}',

  // ---- lista
  newProject: 'Projeto',
  newTask: 'Tarefa',
  nothingThatDay: 'Nada previsto para esse dia.',
  projectCounts: '{open} abertas · {done} feitas',
  archivedSuffix: ' · arquivado',
  create: 'Criar',

  // ---- nova tarefa
  cancel: 'Cancelar',
  add: 'Acrescentar',
  chipToday: 'Hoje',
  chipTomorrow: 'Amanhã',
  chipNoDate: 'Sem data',
  chipOtherDay: 'Outro dia',
  whichDay: 'Que dia',
  otherDayPlaceholder: 'seg, +3, 20, 15/12',
  whenHelpDay: 'Vai aparecer em {date}.',

  // ---- projeto
  save: 'Guardar',
  delete: 'Apagar',
  deleteProjectTitle: 'Apagar este projeto?',
  deleteProjectBody: 'As tarefas ficam guardadas, sem projeto.',

  // ---- linha
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'prevista {when}',
  dueOn: 'limite {when}',
  postponedMeta: 'adiada {n}×',
  markDone: 'Marcar como feita',
  markPending: 'Marcar como pendente',
  open: 'Abrir {title}',
  highPriority: 'prioridade alta',
  toTodayLabel: '{title}: mover para hoje',

  // ---- calendário
  prevMonth: 'Mês anterior',
  nextMonth: 'Mês seguinte',
  calendar: 'Calendário',
  dayWithTasks: { one: '{date}, {n} tarefa', other: '{date}, {n} tarefas' },

  // ---- ficha
  dateHelp: 'hoje, amanhã, seg, +3, 20, 15/12, nenhuma',
  priority: { high: 'alta', normal: 'normal', low: 'baixa' },
  priorityOptions: ['Alta', 'Normal', 'Baixa'],
  doneAnnounce: 'Feita.',
  reopenedAnnounce: 'Pendente outra vez.',
  done: 'Feita',
  reopen: 'Reabrir',
  postpone: 'Adiar',
  reviewCalmly: 'Rever com calma',
  statusDone: 'Feita. {hint}',
  statusDropped: 'Fechada sem fazer. {hint}',
  noDay: 'sem dia',
  noDue: 'nenhuma',
  noRepeat: 'não se repete',
  someProject: 'projeto',
  noProject: 'nenhum',
  postponed: { one: 'adiada {n} vez', other: 'adiada {n} vezes' },
  postponedReview: { one: 'adiada {n} vez. Esta tarefa foi adiada várias vezes.', other: 'adiada {n} vezes. Esta tarefa foi adiada várias vezes.' },
  reviewOffer: 'Esta tarefa foi adiada várias vezes.',
  notes: 'Notas',
  saving: 'A guardar…',
  saved: 'Guardado',
  notesHelp: 'Tudo o que mudares aqui fica guardado sozinho; «Fechar» não desfaz nada.',
  deleteSubtask: 'Apagar subtarefa',
  dropTask: 'Fechar sem fazer',
  close: 'Fechar',
  withoutProject: 'Sem projeto',
  deleteTaskTitle: 'Apagar esta tarefa?',

  // ---- revisão de uma tarefa adiada
  back: 'Voltar',
  pickDay: 'Escolher dia',
  leaveAsIs: 'Deixá-la como está',
  stillMatters: 'Continua a importar.',
  unclearIfMatters: 'Não está claro se continua a importar: vou revê-la outra vez.',
  firstStep: 'Primeiro passo: {text}',
  /** Título da tarefa nova criada para o obstáculo (guarda-se assim). */
  resolveTask: 'Resolver: {text}',
  obstacle: 'Obstáculo a resolver: {text}',
  reviewDayHelp: 'amanhã, seg, +3, 20',
  newDay: 'Novo dia: {date}',
  /** Acrescenta-se às notas da tarefa (guarda-se assim). */
  nextTimeNote: 'Da próxima vez vai ser diferente: {text}',
  willDiffer: 'Vai ser diferente: {text}',
};
