import type { Messages } from '../..';
/** Testuak: tasks (zereginak, proiektuak eta errepikapenak). */
export const tasks: Messages['L']['tasks'] = {
  /** Errepikapen baten deskribapena (src/domain/recurrence.ts). */
  recur: {
    daily: 'egunero',
    workdays: 'lanegunetan',
    everyDays: { one: 'egunero', other: '{n} egunean behin' },
    everyWeeks: { one: 'astero', other: '{n} astean behin' },
    everyMonths: { one: 'hilero', other: '{n} hilabetean behin' },
    monthlyDay: 'hilabete bakoitzeko {d}. egunean',
  },
  /** Zeregin bat egin gabe ixtean oharrei gehitzen zaie (horrela gordetzen da). */
  closedNote: 'Itxita: {note}',

  // ---- zerrenda
  newProject: 'Proiektua',
  newTask: 'Zeregina',
  nothingThatDay: 'Ezer ez egun horretarako.',
  projectCounts: '{open} irekita · {done} eginda',
  archivedSuffix: ' · artxibatuta',
  create: 'Sortu',

  // ---- zeregin berria
  cancel: 'Utzi',
  add: 'Gehitu',
  chipToday: 'Gaur',
  chipTomorrow: 'Bihar',
  chipNoDate: 'Datarik gabe',
  chipOtherDay: 'Beste egun bat',
  whichDay: 'Zein egun',
  otherDayPlaceholder: 'al, +3, 20, 15/12',
  whenHelpDay: 'Egun honetan agertuko da: {date}.',

  // ---- proiektua
  save: 'Gorde',
  delete: 'Ezabatu',
  deleteProjectTitle: 'Proiektu hau ezabatu?',
  deleteProjectBody: 'Zereginak proiekturik gabe geratuko dira.',

  // ---- errenkada
  weekdayDate: '{wd}, {date}',
  pastDate: '{date} ({relative})',
  plannedOn: 'aurreikusia: {when}',
  dueOn: 'epemuga: {when}',
  postponedMeta: '{n}× atzeratua',
  markDone: 'Markatu eginda',
  markPending: 'Markatu egiteko',
  open: 'Ireki: {title}',
  highPriority: 'lehentasun handia',
  toTodayLabel: '{title}: ekarri gaurera',

  // ---- egutegia
  prevMonth: 'Aurreko hilabetea',
  nextMonth: 'Hurrengo hilabetea',
  calendar: 'Egutegia',
  dayWithTasks: { one: '{date}, zeregin {n}', other: '{date}, {n} zeregin' },

  // ---- fitxa
  dateHelp: 'gaur, bihar, al, +3, 20, 15/12, ez',
  priority: { high: 'handia', normal: 'normala', low: 'txikia' },
  priorityOptions: ['Handia', 'Normala', 'Txikia'],
  doneAnnounce: 'Eginda.',
  reopenedAnnounce: 'Berriro egiteko.',
  done: 'Eginda',
  reopen: 'Berriro ireki',
  postpone: 'Atzeratu',
  reviewCalmly: 'Lasai berrikusi',
  statusDone: 'Eginda. {hint}',
  statusDropped: 'Egin gabe itxita. {hint}',
  noDay: 'egunik gabe',
  noDue: 'bat ere ez',
  noRepeat: 'ez da errepikatzen',
  someProject: 'proiektua',
  noProject: 'bat ere ez',
  postponed: { one: '{n} aldiz atzeratua', other: '{n} aldiz atzeratua' },
  postponedReview: { one: '{n} aldiz atzeratua. Zeregin hau hainbat aldiz atzeratu da.', other: '{n} aldiz atzeratua. Zeregin hau hainbat aldiz atzeratu da.' },
  reviewOffer: 'Zeregin hau hainbat aldiz atzeratu da.',
  notes: 'Oharrak',
  saving: 'Gordetzen…',
  saved: 'Gordeta',
  notesHelp: 'Hemen aldatzen duzun guztia bere kasa gordetzen da; «Itxi» sakatzeak ez du ezer desegiten.',
  deleteSubtask: 'Ezabatu azpizeregina',
  dropTask: 'Itxi egin gabe',
  close: 'Itxi',
  withoutProject: 'Proiekturik gabe',
  deleteTaskTitle: 'Zeregin hau ezabatu?',

  // ---- atzeratutako zeregin baten berrikuspena
  back: 'Itzuli',
  pickDay: 'Aukeratu eguna',
  leaveAsIs: 'Dagoen bezala utzi',
  stillMatters: 'Garrantzitsua da oraindik.',
  unclearIfMatters: 'Ez dago argi oraindik garrantzitsua den: berriro berrikusiko dut.',
  firstStep: 'Lehen urratsa: {text}',
  /** Oztoporako sortzen den zeregin berriaren izenburua (horrela gordetzen da). */
  resolveTask: 'Konpondu: {text}',
  obstacle: 'Konpondu beharreko oztopoa: {text}',
  reviewDayHelp: 'bihar, al, +3, 20',
  newDay: 'Egun berria: {date}',
  /** Zereginaren oharrei gehitzen zaie (horrela gordetzen da). */
  nextTimeNote: 'Hurrengoan desberdina izango da: {text}',
  willDiffer: 'Desberdina izango da: {text}',
};
