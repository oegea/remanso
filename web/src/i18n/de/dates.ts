/**
 * Datumsangaben: Namen, Formatvorlagen und Wörter, die beim Eintippen eines Datums verstanden werden.
 * Vorlagen: {wd} Wochentag, {wds} abgekürzt, {d} Tag, {m} Monat als Zahl,
 * {month} Monatsname, {ms} abgekürzt, {y} Jahr.
 */
export const DATES = {
  weekdays: ['Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag', 'Sonntag'],
  weekdaysShort: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  weekdaysInitial: ['M', 'D', 'M', 'D', 'F', 'S', 'S'],
  months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  monthsShort: ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'],
  fmtLong: '{wd}, {d}. {month} {y}',
  fmtShort: '{wds}, {d}. {ms} {y}',
  fmtCompact: '{d}. {ms}',
  fmtCompactYear: '{d}. {ms} {y}',
  /** Monat und Jahr, wie in der Kopfzeile des Kalenders. */
  fmtMonthYear: '{month} {y}',
  today: 'heute',
  yesterday: 'gestern',
  tomorrow: 'morgen',
  daysAgo: { one: 'vor {n} Tag', other: 'vor {n} Tagen' },
  weeksAgo: { one: 'vor {n} Woche', other: 'vor {n} Wochen' },
  monthsAgo: { one: 'vor {n} Monat', other: 'vor {n} Monaten' },
  yearsAgo: { one: 'vor {n} Jahr', other: 'vor {n} Jahren' },
  inDays: { one: 'in {n} Tag', other: 'in {n} Tagen' },
  inWeeks: { one: 'in {n} Woche', other: 'in {n} Wochen' },
  /** Wörter, die beim Eintippen eines Datums verstanden werden (Kleinbuchstaben). Die spanischen gelten zusätzlich. */
  input: {
    none: ['nie', 'keine', 'kein', 'keiner', '-', 'nein', 'ohne datum'],
    today: ['heute'],
    tomorrow: ['morgen'],
    dayAfter: ['übermorgen', 'uebermorgen', 'ubermorgen'],
    nextWeek: ['woche', 'nächste woche', 'naechste woche', 'nachste woche'],
    /** Formen jedes Tages, von Montag bis Sonntag, zusätzlich zu den Namen oben. */
    weekdays: [['mo'], ['di'], ['mi'], ['do'], ['fr'], ['sa'], ['so']],
  },
  /** Hilfe neben den Feldern für eingetippte Daten. */
  inputHelp: 'morgen, Mo, +3, 20, 15/12',
};
