/** Testi di: tasks (attività, progetti e ripetizioni). */
export const tasks = {
  /** Descrizione di una ripetizione (src/domain/recurrence.ts). */
  recur: {
    daily: 'ogni giorno',
    workdays: 'giorni lavorativi',
    everyDays: { one: 'ogni giorno', other: 'ogni {n} giorni' },
    everyWeeks: { one: 'ogni settimana', other: 'ogni {n} settimane' },
    everyMonths: { one: 'ogni mese', other: 'ogni {n} mesi' },
    monthlyDay: 'il giorno {d} di ogni mese',
  },
  /** Si aggiunge alle note quando si chiude un'attività senza farla (si salva così). */
  closedNote: 'Chiusa: {note}',

  // ---- elenco
  newProject: 'Progetto',
  newTask: 'Attività',
  nothingThatDay: 'Niente in programma quel giorno.',
  projectCounts: '{open} aperte · {done} fatte',
  archivedSuffix: ' · archiviato',
  create: 'Crea',

  // ---- nuova attività
  cancel: 'Annulla',
  add: 'Aggiungi',
  chipToday: 'Oggi',
  chipTomorrow: 'Domani',
  chipNoDate: 'Senza data',
  chipOtherDay: 'Altro giorno',
  whichDay: 'Che giorno',
  otherDayPlaceholder: 'lun, +3, 20, 15/12',
  whenHelpDay: 'Comparirà il {date}.',

  // ---- progetto
  save: 'Salva',
  delete: 'Elimina',
  deleteProjectTitle: 'Eliminare questo progetto?',
  deleteProjectBody: 'Le attività restano, senza progetto.',

  // ---- riga
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'prevista {when}',
  dueOn: 'scadenza {when}',
  postponedMeta: 'rimandata {n}×',
  markDone: 'Segna come fatta',
  markPending: 'Segna come da fare',
  open: 'Apri {title}',
  highPriority: 'priorità alta',
  toTodayLabel: '{title}: sposta a oggi',

  // ---- calendario
  prevMonth: 'Mese precedente',
  nextMonth: 'Mese successivo',
  calendar: 'Calendario',
  dayWithTasks: { one: '{date}, {n} attività', other: '{date}, {n} attività' },

  // ---- scheda
  dateHelp: 'oggi, domani, lun, +3, 20, 15/12, nessuna',
  priority: { high: 'alta', normal: 'normale', low: 'bassa' },
  priorityOptions: ['Alta', 'Normale', 'Bassa'],
  doneAnnounce: 'Fatta.',
  reopenedAnnounce: 'Di nuovo da fare.',
  done: 'Fatta',
  reopen: 'Riapri',
  postpone: 'Rimanda',
  reviewCalmly: 'Rivedila con calma',
  statusDone: 'Fatta. {hint}',
  statusDropped: 'Chiusa senza farla. {hint}',
  noDay: 'nessun giorno',
  noDue: 'nessuna',
  noRepeat: 'non si ripete',
  someProject: 'progetto',
  noProject: 'nessuno',
  postponed: { one: 'rimandata {n} volta', other: 'rimandata {n} volte' },
  postponedReview: { one: 'rimandata {n} volta. Questa attività è stata rimandata più volte.', other: 'rimandata {n} volte. Questa attività è stata rimandata più volte.' },
  reviewOffer: 'Questa attività è stata rimandata più volte.',
  notes: 'Note',
  saving: 'Salvataggio…',
  saved: 'Salvato',
  notesHelp: 'Tutto ciò che cambi qui si salva da solo; «Chiudi» non annulla nulla.',
  deleteSubtask: 'Elimina sottoattività',
  dropTask: 'Chiudi senza farla',
  close: 'Chiudi',
  withoutProject: 'Senza progetto',
  deleteTaskTitle: 'Eliminare questa attività?',

  // ---- revisione di un'attività rimandata
  back: 'Indietro',
  pickDay: 'Scegli il giorno',
  leaveAsIs: 'Lasciala com\'è',
  stillMatters: 'È ancora importante.',
  unclearIfMatters: 'Non è chiaro se sia ancora importante: la rivedrò più avanti.',
  firstStep: 'Primo passo: {text}',
  /** Titolo della nuova attività creata per l'ostacolo (si salva così). */
  resolveTask: 'Risolvere: {text}',
  obstacle: 'Ostacolo da risolvere: {text}',
  reviewDayHelp: 'domani, lun, +3, 20',
  newDay: 'Nuovo giorno: {date}',
  /** Si aggiunge alle note dell'attività (si salva così). */
  nextTimeNote: 'La prossima volta sarà diverso: {text}',
  willDiffer: 'Sarà diverso: {text}',
};
