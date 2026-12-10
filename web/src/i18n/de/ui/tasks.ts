/** Texte für: tasks (Aufgaben, Projekte und Wiederholungen). */
export const tasks = {
  /** Beschreibung einer Wiederholung (src/domain/recurrence.ts). */
  recur: {
    daily: 'täglich',
    workdays: 'werktags',
    everyDays: { one: 'täglich', other: 'alle {n} Tage' },
    everyWeeks: { one: 'wöchentlich', other: 'alle {n} Wochen' },
    everyMonths: { one: 'monatlich', other: 'alle {n} Monate' },
    monthlyDay: 'am {d}. jeden Monats',
  },
  /** Wird beim Schließen einer unerledigten Aufgabe an die Notizen angehängt (so gespeichert). */
  closedNote: 'Geschlossen: {note}',

  // ---- Liste
  newProject: 'Projekt',
  newTask: 'Aufgabe',
  nothingThatDay: 'Für diesen Tag ist nichts geplant.',
  projectCounts: '{open} offen · {done} erledigt',
  archivedSuffix: ' · archiviert',
  create: 'Erstellen',

  // ---- neue Aufgabe
  cancel: 'Abbrechen',
  add: 'Hinzufügen',
  chipToday: 'Heute',
  chipTomorrow: 'Morgen',
  chipNoDate: 'Ohne Datum',
  chipOtherDay: 'Anderer Tag',
  whichDay: 'Welcher Tag',
  otherDayPlaceholder: 'Mo, +3, 20, 15/12',
  whenHelpDay: 'Erscheint am {date}.',

  // ---- Projekt
  save: 'Speichern',
  delete: 'Löschen',
  deleteProjectTitle: 'Dieses Projekt löschen?',
  deleteProjectBody: 'Die Aufgaben bleiben ohne Projekt erhalten.',

  // ---- Zeile
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'geplant {when}',
  dueOn: 'Frist {when}',
  postponedMeta: '{n}× verschoben',
  markDone: 'Als erledigt markieren',
  markPending: 'Als offen markieren',
  open: '{title} öffnen',
  highPriority: 'hohe Priorität',
  toTodayLabel: '{title}: auf heute verschieben',

  // ---- Kalender
  prevMonth: 'Vorheriger Monat',
  nextMonth: 'Nächster Monat',
  calendar: 'Kalender',
  dayWithTasks: { one: '{date}, {n} Aufgabe', other: '{date}, {n} Aufgaben' },

  // ---- Details
  dateHelp: 'heute, morgen, Mo, +3, 20, 15/12, keine',
  priority: { high: 'hoch', normal: 'normal', low: 'niedrig' },
  priorityOptions: ['Hoch', 'Normal', 'Niedrig'],
  doneAnnounce: 'Erledigt.',
  reopenedAnnounce: 'Wieder offen.',
  done: 'Erledigt',
  reopen: 'Wieder öffnen',
  postpone: 'Verschieben',
  reviewCalmly: 'In Ruhe anschauen',
  statusDone: 'Erledigt. {hint}',
  statusDropped: 'Ohne Erledigen geschlossen. {hint}',
  noDay: 'kein Tag',
  noDue: 'keine',
  noRepeat: 'keine Wiederholung',
  someProject: 'Projekt',
  noProject: 'keins',
  postponed: { one: '{n}-mal verschoben', other: '{n}-mal verschoben' },
  postponedReview: { one: '{n}-mal verschoben. Diese Aufgabe wurde schon mehrmals verschoben.', other: '{n}-mal verschoben. Diese Aufgabe wurde schon mehrmals verschoben.' },
  reviewOffer: 'Diese Aufgabe wurde schon mehrmals verschoben.',
  notes: 'Notizen',
  saving: 'Wird gespeichert…',
  saved: 'Gespeichert',
  notesHelp: 'Alles, was du hier änderst, wird automatisch gespeichert; „Schließen“ macht nichts rückgängig.',
  deleteSubtask: 'Teilaufgabe löschen',
  dropTask: 'Ohne Erledigen schließen',
  close: 'Schließen',
  withoutProject: 'Ohne Projekt',
  deleteTaskTitle: 'Diese Aufgabe löschen?',

  // ---- Überprüfung einer verschobenen Aufgabe
  back: 'Zurück',
  pickDay: 'Tag wählen',
  leaveAsIs: 'So lassen',
  stillMatters: 'Ist weiterhin wichtig.',
  unclearIfMatters: 'Unklar, ob sie noch wichtig ist: Ich schaue sie mir später noch einmal an.',
  firstStep: 'Erster Schritt: {text}',
  /** Titel der neuen Aufgabe, die für das Hindernis angelegt wird (so gespeichert). */
  resolveTask: 'Klären: {text}',
  obstacle: 'Zu klärendes Hindernis: {text}',
  reviewDayHelp: 'morgen, Mo, +3, 20',
  newDay: 'Neuer Tag: {date}',
  /** Wird an die Notizen der Aufgabe angehängt (so gespeichert). */
  nextTimeNote: 'Nächstes Mal wird es anders: {text}',
  willDiffer: 'Wird anders: {text}',
};
