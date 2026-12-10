/** Textos de: tasks (tareas, proyectos y repeticiones). */
export const tasks = {
  /** Descripción de una repetición (src/domain/recurrence.ts). */
  recur: {
    daily: 'каждый день',
    workdays: 'по будням',
    everyDays: { one: 'каждый {n} день', few: 'каждые {n} дня', many: 'каждые {n} дней', other: 'каждые {n} дня' },
    everyWeeks: { one: 'каждую {n} неделю', few: 'каждые {n} недели', many: 'каждые {n} недель', other: 'каждые {n} недели' },
    everyMonths: { one: 'каждый {n} месяц', few: 'каждые {n} месяца', many: 'каждые {n} месяцев', other: 'каждые {n} месяца' },
    monthlyDay: '{d}-го числа каждого месяца',
  },
  /** Se añade a las notas al cerrar una tarea sin hacer (se guarda así). */
  closedNote: 'Закрыта: {note}',

  // ---- lista
  newProject: 'Проект',
  newTask: 'Задача',
  nothingThatDay: 'На этот день ничего не запланировано.',
  projectCounts: 'открыто: {open} · сделано: {done}',
  archivedSuffix: ' · в архиве',
  create: 'Создать',

  // ---- nueva tarea
  cancel: 'Отмена',
  add: 'Добавить',
  chipToday: 'Сегодня',
  chipTomorrow: 'Завтра',
  chipNoDate: 'Без даты',
  chipOtherDay: 'Другой день',
  whichDay: 'Какой день',
  otherDayPlaceholder: 'пн, +3, 20, 15/12',
  whenHelpDay: 'Появится {date}.',

  // ---- proyecto
  save: 'Сохранить',
  delete: 'Удалить',
  deleteProjectTitle: 'Удалить этот проект?',
  deleteProjectBody: 'Задачи останутся, но без проекта.',

  // ---- fila
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'запланирована: {when}',
  dueOn: 'срок: {when}',
  postponedMeta: 'отложена {n}×',
  markDone: 'Отметить как сделанную',
  markPending: 'Отметить как несделанную',
  open: 'Открыть: {title}',
  highPriority: 'высокий приоритет',
  toTodayLabel: '{title}: перенести на сегодня',

  // ---- calendario
  prevMonth: 'Предыдущий месяц',
  nextMonth: 'Следующий месяц',
  calendar: 'Календарь',
  dayWithTasks: { one: '{date}, {n} задача', few: '{date}, {n} задачи', many: '{date}, {n} задач', other: '{date}, {n} задачи' },

  // ---- ficha
  dateHelp: 'сегодня, завтра, пн, +3, 20, 15/12, нет',
  priority: { high: 'высокий', normal: 'обычный', low: 'низкий' },
  priorityOptions: ['Высокий', 'Обычный', 'Низкий'],
  doneAnnounce: 'Сделано.',
  reopenedAnnounce: 'Снова не сделана.',
  done: 'Сделано',
  reopen: 'Открыть снова',
  postpone: 'Отложить',
  reviewCalmly: 'Спокойно пересмотреть',
  statusDone: 'Сделана. {hint}',
  statusDropped: 'Закрыта без выполнения. {hint}',
  noDay: 'без дня',
  noDue: 'нет',
  noRepeat: 'не повторяется',
  someProject: 'проект',
  noProject: 'нет',
  postponed: { one: 'отложена {n} раз', few: 'отложена {n} раза', many: 'отложена {n} раз', other: 'отложена {n} раза' },
  postponedReview: {
    one: 'отложена {n} раз. Эту задачу уже несколько раз откладывали.',
    few: 'отложена {n} раза. Эту задачу уже несколько раз откладывали.',
    many: 'отложена {n} раз. Эту задачу уже несколько раз откладывали.',
    other: 'отложена {n} раза. Эту задачу уже несколько раз откладывали.',
  },
  reviewOffer: 'Эту задачу уже несколько раз откладывали.',
  notes: 'Заметки',
  saving: 'Сохраняю…',
  saved: 'Сохранено',
  notesHelp: 'Всё, что ты здесь меняешь, сохраняется само; «Закрыть» ничего не отменяет.',
  deleteSubtask: 'Удалить подзадачу',
  dropTask: 'Закрыть без выполнения',
  close: 'Закрыть',
  withoutProject: 'Без проекта',
  deleteTaskTitle: 'Удалить эту задачу?',

  // ---- revisión de una tarea aplazada
  back: 'Назад',
  pickDay: 'Выбрать день',
  leaveAsIs: 'Оставить как есть',
  stillMatters: 'Это всё ещё важно.',
  unclearIfMatters: 'Не ясно, важно ли это ещё: пересмотрю позже.',
  firstStep: 'Первый шаг: {text}',
  /** Título de la tarea nueva que se crea para el obstáculo (se guarda así). */
  resolveTask: 'Решить: {text}',
  obstacle: 'Препятствие, которое нужно решить: {text}',
  reviewDayHelp: 'завтра, пн, +3, 20',
  newDay: 'Новый день: {date}',
  /** Se añade a las notas de la tarea (se guarda así). */
  nextTimeNote: 'В следующий раз будет по-другому: {text}',
  willDiffer: 'Будет по-другому: {text}',
};
