/** Texts for: tasks (tasks, projects and repetitions). */
export const tasks = {
  /** Description of a repetition (src/domain/recurrence.ts). */
  recur: {
    daily: 'every day',
    workdays: 'weekdays',
    everyDays: { one: 'every day', other: 'every {n} days' },
    everyWeeks: { one: 'every week', other: 'every {n} weeks' },
    everyMonths: { one: 'every month', other: 'every {n} months' },
    monthlyDay: 'day {d} of every month',
  },
  /** Added to the notes when a task is closed without doing it (stored like this). */
  closedNote: 'Closed: {note}',

  // ---- list
  newProject: 'Project',
  newTask: 'Task',
  nothingThatDay: 'Nothing planned for that day.',
  projectCounts: '{open} open · {done} done',
  archivedSuffix: ' · archived',
  create: 'Create',

  // ---- new task
  cancel: 'Cancel',
  add: 'Add',
  chipToday: 'Today',
  chipTomorrow: 'Tomorrow',
  chipNoDate: 'No date',
  chipOtherDay: 'Another day',
  whichDay: 'Which day',
  otherDayPlaceholder: 'mon, +3, 20, 15/12',
  whenHelpDay: 'It will show up on {date}.',

  // ---- project
  save: 'Save',
  delete: 'Delete',
  deleteProjectTitle: 'Delete this project?',
  deleteProjectBody: 'Its tasks are kept, without a project.',

  // ---- row
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'planned {when}',
  dueOn: 'due {when}',
  postponedMeta: 'postponed {n}×',
  markDone: 'Mark as done',
  markPending: 'Mark as pending',
  open: 'Open {title}',
  highPriority: 'high priority',
  toTodayLabel: '{title}: move to today',

  // ---- calendar
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  calendar: 'Calendar',
  dayWithTasks: { one: '{date}, {n} task', other: '{date}, {n} tasks' },

  // ---- task sheet
  dateHelp: 'today, tomorrow, mon, +3, 20, 15/12, none',
  priority: { high: 'high', normal: 'normal', low: 'low' },
  priorityOptions: ['High', 'Normal', 'Low'],
  doneAnnounce: 'Done.',
  reopenedAnnounce: 'Pending again.',
  done: 'Done',
  reopen: 'Reopen',
  postpone: 'Postpone',
  reviewCalmly: 'Take a calm look',
  statusDone: 'Done. {hint}',
  statusDropped: 'Closed without doing it. {hint}',
  noDay: 'no day',
  noDue: 'none',
  noRepeat: 'doesn’t repeat',
  someProject: 'project',
  noProject: 'none',
  postponed: { one: 'postponed {n} time', other: 'postponed {n} times' },
  postponedReview: { one: 'postponed {n} time. This task has been postponed several times.', other: 'postponed {n} times. This task has been postponed several times.' },
  reviewOffer: 'This task has been postponed several times.',
  notes: 'Notes',
  saving: 'Saving…',
  saved: 'Saved',
  notesHelp: 'Everything you change here saves itself; “Close” doesn’t undo anything.',
  deleteSubtask: 'Delete subtask',
  dropTask: 'Close without doing',
  close: 'Close',
  withoutProject: 'No project',
  deleteTaskTitle: 'Delete this task?',

  // ---- reviewing a postponed task
  back: 'Back',
  pickDay: 'Choose a day',
  leaveAsIs: 'Leave it as it is',
  stillMatters: 'It still matters.',
  unclearIfMatters: 'It isn’t clear whether it still matters: I’ll look at it again.',
  firstStep: 'First step: {text}',
  /** Title of the new task created for the obstacle (stored like this). */
  resolveTask: 'Sort out: {text}',
  obstacle: 'Obstacle to sort out: {text}',
  reviewDayHelp: 'tomorrow, mon, +3, 20',
  newDay: 'New day: {date}',
  /** Added to the task's notes (stored like this). */
  nextTimeNote: 'Next time will be different: {text}',
  willDiffer: 'It will be different: {text}',
};
