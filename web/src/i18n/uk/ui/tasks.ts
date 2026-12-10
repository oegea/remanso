/** Тексти: tasks (завдання, проєкти й повторення). */
export const tasks = {
  /** Опис повторення (src/domain/recurrence.ts). */
  recur: {
    daily: 'щодня',
    workdays: 'робочі дні',
    everyDays: { one: 'кожен {n} день', few: 'кожні {n} дні', many: 'кожні {n} днів', other: 'кожні {n} дня' },
    everyWeeks: { one: 'кожен {n} тиждень', few: 'кожні {n} тижні', many: 'кожні {n} тижнів', other: 'кожні {n} тижня' },
    everyMonths: { one: 'кожен {n} місяць', few: 'кожні {n} місяці', many: 'кожні {n} місяців', other: 'кожні {n} місяця' },
    monthlyDay: '{d} числа кожного місяця',
  },
  /** Додається до нотаток, коли завдання закривають без виконання (так і зберігається). */
  closedNote: 'Закрито: {note}',

  // ---- список
  newProject: 'Проєкт',
  newTask: 'Завдання',
  nothingThatDay: 'На цей день нічого не заплановано.',
  projectCounts: 'відкритих: {open} · виконаних: {done}',
  archivedSuffix: ' · в архіві',
  create: 'Створити',

  // ---- нове завдання
  cancel: 'Скасувати',
  add: 'Додати',
  chipToday: 'Сьогодні',
  chipTomorrow: 'Завтра',
  chipNoDate: 'Без дати',
  chipOtherDay: 'Інший день',
  whichDay: 'Який день',
  otherDayPlaceholder: 'пн, +3, 20, 15/12',
  whenHelpDay: 'З’явиться {date}.',

  // ---- проєкт
  save: 'Зберегти',
  delete: 'Видалити',
  deleteProjectTitle: 'Видалити цей проєкт?',
  deleteProjectBody: 'Завдання залишаться, просто без проєкту.',

  // ---- рядок
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'заплановано {when}',
  dueOn: 'термін {when}',
  postponedMeta: 'відкладено {n}×',
  markDone: 'Позначити виконаним',
  markPending: 'Позначити невиконаним',
  open: 'Відкрити {title}',
  highPriority: 'високий пріоритет',
  toTodayLabel: '{title}: перенести на сьогодні',

  // ---- календар
  prevMonth: 'Попередній місяць',
  nextMonth: 'Наступний місяць',
  calendar: 'Календар',
  dayWithTasks: { one: '{date}, {n} завдання', few: '{date}, {n} завдання', many: '{date}, {n} завдань', other: '{date}, {n} завдання' },

  // ---- картка
  dateHelp: 'сьогодні, завтра, пн, +3, 20, 15/12, немає',
  priority: { high: 'високий', normal: 'звичайний', low: 'низький' },
  priorityOptions: ['Високий', 'Звичайний', 'Низький'],
  doneAnnounce: 'Виконано.',
  reopenedAnnounce: 'Знову невиконане.',
  done: 'Виконано',
  reopen: 'Відкрити знову',
  postpone: 'Відкласти',
  reviewCalmly: 'Спокійно переглянути',
  statusDone: 'Виконано. {hint}',
  statusDropped: 'Закрито без виконання. {hint}',
  noDay: 'без дня',
  noDue: 'немає',
  noRepeat: 'не повторюється',
  someProject: 'проєкт',
  noProject: 'немає',
  postponed: { one: 'відкладено {n} раз', few: 'відкладено {n} рази', many: 'відкладено {n} разів', other: 'відкладено {n} раза' },
  postponedReview: { one: 'відкладено {n} раз. Це завдання відкладали вже кілька разів.', few: 'відкладено {n} рази. Це завдання відкладали вже кілька разів.', many: 'відкладено {n} разів. Це завдання відкладали вже кілька разів.', other: 'відкладено {n} раза. Це завдання відкладали вже кілька разів.' },
  reviewOffer: 'Це завдання відкладали вже кілька разів.',
  notes: 'Нотатки',
  saving: 'Збереження…',
  saved: 'Збережено',
  notesHelp: 'Усе, що ти тут змінюєш, зберігається автоматично; «Закрити» нічого не скасовує.',
  deleteSubtask: 'Видалити підзавдання',
  dropTask: 'Закрити без виконання',
  close: 'Закрити',
  withoutProject: 'Без проєкту',
  deleteTaskTitle: 'Видалити це завдання?',

  // ---- перегляд відкладеного завдання
  back: 'Назад',
  pickDay: 'Обрати день',
  leaveAsIs: 'Залишити як є',
  stillMatters: 'Досі важливо.',
  unclearIfMatters: 'Незрозуміло, чи це ще важливо: перегляну знову.',
  firstStep: 'Перший крок: {text}',
  /** Назва нового завдання, яке створюється для перешкоди (так і зберігається). */
  resolveTask: 'Розв’язати: {text}',
  obstacle: 'Перешкода, яку треба розв’язати: {text}',
  reviewDayHelp: 'завтра, пн, +3, 20',
  newDay: 'Новий день: {date}',
  /** Додається до нотаток завдання (так і зберігається). */
  nextTimeNote: 'Наступного разу буде інакше: {text}',
  willDiffer: 'Буде інакше: {text}',
};
