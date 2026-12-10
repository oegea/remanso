/**
 * Dates : noms, modèles de format et mots acceptés à la saisie d’une date.
 * Modèles : {wd} jour de la semaine, {wds} abrégé, {d} jour, {m} mois en chiffres,
 * {month} nom du mois, {ms} abrégé, {y} année.
 */
export const DATES = {
  weekdays: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
  weekdaysShort: ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'],
  weekdaysInitial: ['L', 'M', 'M', 'J', 'V', 'S', 'D'],
  months: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  monthsShort: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
  fmtLong: '{wd} {d} {month} {y}',
  fmtShort: '{wds} {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  /** Mois et année, comme dans l’en-tête du calendrier. */
  fmtMonthYear: '{month} {y}',
  today: 'aujourd’hui',
  yesterday: 'hier',
  tomorrow: 'demain',
  daysAgo: { one: 'il y a {n} jour', other: 'il y a {n} jours' },
  weeksAgo: { one: 'il y a {n} semaine', other: 'il y a {n} semaines' },
  monthsAgo: { one: 'il y a {n} mois', other: 'il y a {n} mois' },
  yearsAgo: { one: 'il y a {n} an', other: 'il y a {n} ans' },
  inDays: { one: 'dans {n} jour', other: 'dans {n} jours' },
  inWeeks: { one: 'dans {n} semaine', other: 'dans {n} semaines' },
  /** Mots compris à la saisie d’une date (en minuscules). Ceux de l’espagnol sont aussi acceptés. */
  input: {
    none: ['aucune', 'aucun', '-', 'non', 'sans date', 'rien', 'jamais'],
    today: ['aujourd’hui', 'aujourd\'hui', 'aujourdhui', 'auj'],
    tomorrow: ['demain', 'dem'],
    dayAfter: ['après-demain', 'apres-demain', 'après demain', 'apres demain'],
    nextWeek: ['semaine prochaine', 'la semaine prochaine'],
    /** Formes de chaque jour, du lundi au dimanche, en plus des noms ci-dessus. */
    weekdays: [['lu'], ['ma'], ['me'], ['je'], ['ve'], ['sa'], ['di']],
  },
  /** Aide à côté des champs de date saisie. */
  inputHelp: 'demain, lun, +3, 20, 15/12',
};
