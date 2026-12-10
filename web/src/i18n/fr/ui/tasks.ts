/** Textes : tasks (tâches, projets et répétitions). */
export const tasks = {
  /** Description d’une répétition (src/domain/recurrence.ts). */
  recur: {
    daily: 'tous les jours',
    workdays: 'en semaine',
    everyDays: { one: 'chaque jour', other: 'tous les {n} jours' },
    everyWeeks: { one: 'chaque semaine', other: 'toutes les {n} semaines' },
    everyMonths: { one: 'chaque mois', other: 'tous les {n} mois' },
    monthlyDay: 'le {d} de chaque mois',
  },
  /** Ajouté aux notes quand on clôt une tâche sans la faire (enregistré tel quel). */
  closedNote: 'Close : {note}',

  // ---- liste
  newProject: 'Projet',
  newTask: 'Tâche',
  nothingThatDay: 'Rien de prévu ce jour-là.',
  projectCounts: '{open} ouvertes · {done} faites',
  archivedSuffix: ' · archivé',
  create: 'Créer',

  // ---- nouvelle tâche
  cancel: 'Annuler',
  add: 'Ajouter',
  chipToday: 'Aujourd’hui',
  chipTomorrow: 'Demain',
  chipNoDate: 'Sans date',
  chipOtherDay: 'Autre jour',
  whichDay: 'Quel jour',
  otherDayPlaceholder: 'lun, +3, 20, 15/12',
  whenHelpDay: 'Elle apparaîtra le {date}.',

  // ---- projet
  save: 'Enregistrer',
  delete: 'Supprimer',
  deleteProjectTitle: 'Supprimer ce projet ?',
  deleteProjectBody: 'Les tâches sont conservées, sans projet.',

  // ---- ligne
  weekdayDate: '{wd} {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'prévue {when}',
  dueOn: 'échéance {when}',
  postponedMeta: 'reportée {n}×',
  markDone: 'Marquer comme faite',
  markPending: 'Marquer comme à faire',
  open: 'Ouvrir {title}',
  highPriority: 'priorité haute',
  toTodayLabel: '{title} : déplacer à aujourd’hui',

  // ---- calendrier
  prevMonth: 'Mois précédent',
  nextMonth: 'Mois suivant',
  calendar: 'Calendrier',
  dayWithTasks: { one: '{date}, {n} tâche', other: '{date}, {n} tâches' },

  // ---- fiche
  dateHelp: 'aujourd’hui, demain, lun, +3, 20, 15/12, aucune',
  priority: { high: 'haute', normal: 'normale', low: 'basse' },
  priorityOptions: ['Haute', 'Normale', 'Basse'],
  doneAnnounce: 'Faite.',
  reopenedAnnounce: 'De nouveau à faire.',
  done: 'Faite',
  reopen: 'Rouvrir',
  postpone: 'Reporter',
  reviewCalmly: 'Revoir à tête reposée',
  statusDone: 'Faite. {hint}',
  statusDropped: 'Close sans être faite. {hint}',
  noDay: 'sans jour',
  noDue: 'aucune',
  noRepeat: 'ne se répète pas',
  someProject: 'projet',
  noProject: 'aucun',
  postponed: { one: 'reportée {n} fois', other: 'reportée {n} fois' },
  postponedReview: { one: 'reportée {n} fois. Cette tâche a été reportée plusieurs fois.', other: 'reportée {n} fois. Cette tâche a été reportée plusieurs fois.' },
  reviewOffer: 'Cette tâche a été reportée plusieurs fois.',
  notes: 'Notes',
  saving: 'Enregistrement…',
  saved: 'Enregistré',
  notesHelp: 'Tout ce que tu modifies ici est enregistré automatiquement ; « Fermer » n’annule rien.',
  deleteSubtask: 'Supprimer la sous-tâche',
  dropTask: 'Clore sans la faire',
  close: 'Fermer',
  withoutProject: 'Sans projet',
  deleteTaskTitle: 'Supprimer cette tâche ?',

  // ---- revue d’une tâche reportée
  back: 'Retour',
  pickDay: 'Choisir un jour',
  leaveAsIs: 'La laisser telle quelle',
  stillMatters: 'Elle compte toujours.',
  unclearIfMatters: 'Je ne sais pas si elle compte encore : je la reverrai plus tard.',
  firstStep: 'Première étape : {text}',
  /** Titre de la nouvelle tâche créée pour l’obstacle (enregistré tel quel). */
  resolveTask: 'Résoudre : {text}',
  obstacle: 'Obstacle à résoudre : {text}',
  reviewDayHelp: 'demain, lun, +3, 20',
  newDay: 'Nouveau jour : {date}',
  /** Ajouté aux notes de la tâche (enregistré tel quel). */
  nextTimeNote: 'La prochaine fois, ce sera différent : {text}',
  willDiffer: 'Ce sera différent : {text}',
};
