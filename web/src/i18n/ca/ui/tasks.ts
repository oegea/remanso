/** Textos de: tasks (tasques, projectes i repeticions). */
import type { Messages } from '../..';

export const tasks: Messages['L']['tasks'] = {
  recur: {
    daily: "cada dia",
    workdays: "dies feiners",
    everyDays: { one: "cada dia", other: "cada {n} dies" },
    everyWeeks: { one: "cada setmana", other: "cada {n} setmanes" },
    everyMonths: { one: "cada mes", other: "cada {n} mesos" },
    monthlyDay: "el dia {d} de cada mes",
  },
  closedNote: "Tancada: {note}",

  // ---- llista
  newProject: "Projecte",
  newTask: "Tasca",
  nothingThatDay: "No hi ha res previst aquell dia.",
  projectCounts: "{open} obertes · {done} fetes",
  archivedSuffix: " · arxivat",
  create: "Crear",

  // ---- tasca nova
  cancel: "Cancel·lar",
  add: "Afegir",
  chipToday: "Avui",
  chipTomorrow: "Demà",
  chipNoDate: "Sense data",
  chipOtherDay: "Un altre dia",
  whichDay: "Quin dia",
  otherDayPlaceholder: "dl, +3, 20, 15/12",
  whenHelpDay: "Sortirà el {date}.",

  // ---- projecte
  save: "Desar",
  delete: "Esborrar",
  deleteProjectTitle: "Vols esborrar aquest projecte?",
  deleteProjectBody: "Les tasques es conserven sense projecte.",

  // ---- fila
  weekdayDate: "{wd} {date}",
  pastDate: "{date} ({relative})",
  plannedOn: "prevista: {when}",
  dueOn: "límit: {when}",
  postponedMeta: "ajornada {n}×",
  markDone: "Marcar com a feta",
  markPending: "Marcar com a pendent",
  open: "Obrir {title}",
  highPriority: "prioritat alta",
  toTodayLabel: "{title}: passar a avui",

  // ---- calendari
  prevMonth: "Mes anterior",
  nextMonth: "Mes següent",
  calendar: "Calendari",
  dayWithTasks: { one: "{date}, {n} tasca", other: "{date}, {n} tasques" },

  // ---- fitxa
  dateHelp: "avui, demà, dl, +3, 20, 15/12, cap",
  priority: { high: "alta", normal: "normal", low: "baixa" },
  priorityOptions: ["Alta", "Normal", "Baixa"],
  doneAnnounce: "Feta.",
  reopenedAnnounce: "Pendent de nou.",
  done: "Feta",
  reopen: "Reobrir",
  postpone: "Ajornar",
  reviewCalmly: "Revisar amb calma",
  statusDone: "Feta. {hint}",
  statusDropped: "Tancada sense fer. {hint}",
  noDay: "sense dia",
  noDue: "cap",
  noRepeat: "no es repeteix",
  someProject: "projecte",
  noProject: "cap",
  postponed: { one: "ajornada {n} vegada", other: "ajornada {n} vegades" },
  postponedReview: { one: "ajornada {n} vegada. Aquesta tasca s'ha ajornat diverses vegades.", other: "ajornada {n} vegades. Aquesta tasca s'ha ajornat diverses vegades." },
  reviewOffer: "Aquesta tasca s'ha ajornat diverses vegades.",
  notes: "Notes",
  saving: "Desant…",
  saved: "Desat",
  notesHelp: "Tot el que canviïs aquí es desa sol; «Tancar» no desfà res.",
  deleteSubtask: "Esborrar la subtasca",
  dropTask: "Tancar sense fer",
  close: "Tancar",
  withoutProject: "Sense projecte",
  deleteTaskTitle: "Vols esborrar aquesta tasca?",

  // ---- revisió d'una tasca ajornada
  back: "Tornar",
  pickDay: "Triar el dia",
  leaveAsIs: "Deixar-la com està",
  stillMatters: "Encara importa.",
  unclearIfMatters: "No està clar si encara importa: la tornaré a revisar.",
  firstStep: "Primer pas: {text}",
  resolveTask: "Resoldre: {text}",
  obstacle: "Obstacle per resoldre: {text}",
  reviewDayHelp: "demà, dl, +3, 20",
  newDay: "Dia nou: {date}",
  nextTimeNote: "La propera vegada serà diferent: {text}",
  willDiffer: "Serà diferent: {text}",
};
