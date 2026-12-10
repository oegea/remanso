/** Textos de: tasks (tareas, proyectos y repeticiones). */
export const tasks = {
  /** Descripción de una repetición (src/domain/recurrence.ts). */
  recur: {
    daily: 'cada día',
    workdays: 'laborables',
    everyDays: { one: 'cada día', other: 'cada {n} días' },
    everyWeeks: { one: 'cada semana', other: 'cada {n} semanas' },
    everyMonths: { one: 'cada mes', other: 'cada {n} meses' },
    monthlyDay: 'el día {d} de cada mes',
  },
  /** Se añade a las notas al cerrar una tarea sin hacer (se guarda así). */
  closedNote: 'Cerrada: {note}',

  // ---- lista
  newProject: 'Proyecto',
  newTask: 'Tarea',
  nothingThatDay: 'Nada previsto ese día.',
  projectCounts: '{open} abiertas · {done} hechas',
  archivedSuffix: ' · archivado',
  create: 'Crear',

  // ---- nueva tarea
  cancel: 'Cancelar',
  add: 'Añadir',
  chipToday: 'Hoy',
  chipTomorrow: 'Mañana',
  chipNoDate: 'Sin fecha',
  chipOtherDay: 'Otro día',
  whichDay: 'Qué día',
  otherDayPlaceholder: 'lun, +3, 20, 15/12',
  whenHelpDay: 'Saldrá en {date}.',

  // ---- proyecto
  save: 'Guardar',
  delete: 'Borrar',
  deleteProjectTitle: '¿Borrar este proyecto?',
  deleteProjectBody: 'Las tareas se conservan sin proyecto.',

  // ---- fila
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'prevista {when}',
  dueOn: 'límite {when}',
  postponedMeta: 'aplazada {n}×',
  markDone: 'Marcar hecha',
  markPending: 'Marcar pendiente',
  open: 'Abrir {title}',
  highPriority: 'prioridad alta',
  toTodayLabel: '{title}: mover a hoy',

  // ---- calendario
  prevMonth: 'Mes anterior',
  nextMonth: 'Mes siguiente',
  calendar: 'Calendario',
  dayWithTasks: { one: '{date}, {n} tarea', other: '{date}, {n} tareas' },

  // ---- ficha
  dateHelp: 'hoy, mañana, lun, +3, 20, 15/12, ninguna',
  priority: { high: 'alta', normal: 'normal', low: 'baja' },
  priorityOptions: ['Alta', 'Normal', 'Baja'],
  doneAnnounce: 'Hecha.',
  reopenedAnnounce: 'Pendiente de nuevo.',
  done: 'Hecha',
  reopen: 'Reabrir',
  postpone: 'Aplazar',
  reviewCalmly: 'Revisar con calma',
  statusDone: 'Hecha. {hint}',
  statusDropped: 'Cerrada sin hacer. {hint}',
  noDay: 'sin día',
  noDue: 'ninguna',
  noRepeat: 'no se repite',
  someProject: 'proyecto',
  noProject: 'ninguno',
  postponed: { one: 'aplazada {n} vez', other: 'aplazada {n} veces' },
  postponedReview: { one: 'aplazada {n} vez. Esta tarea se ha aplazado varias veces.', other: 'aplazada {n} veces. Esta tarea se ha aplazado varias veces.' },
  reviewOffer: 'Esta tarea se ha aplazado varias veces.',
  notes: 'Notas',
  saving: 'Guardando…',
  saved: 'Guardado',
  notesHelp: 'Todo lo que cambies aquí se guarda solo; «Cerrar» no deshace nada.',
  deleteSubtask: 'Borrar subtarea',
  dropTask: 'Cerrar sin hacer',
  close: 'Cerrar',
  withoutProject: 'Sin proyecto',
  deleteTaskTitle: '¿Borrar esta tarea?',

  // ---- revisión de una tarea aplazada
  back: 'Volver',
  pickDay: 'Elegir día',
  leaveAsIs: 'Dejarla como está',
  stillMatters: 'Sigue importando.',
  unclearIfMatters: 'No está claro si sigue importando: lo revisaré de nuevo.',
  firstStep: 'Primer paso: {text}',
  /** Título de la tarea nueva que se crea para el obstáculo (se guarda así). */
  resolveTask: 'Resolver: {text}',
  obstacle: 'Obstáculo a resolver: {text}',
  reviewDayHelp: 'mañana, lun, +3, 20',
  newDay: 'Nuevo día: {date}',
  /** Se añade a las notas de la tarea (se guarda así). */
  nextTimeNote: 'La próxima vez será distinto: {text}',
  willDiffer: 'Será distinto: {text}',
};
