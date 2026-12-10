/**
 * Date: nomi, modelli di formato e parole accettate quando si scrive una data.
 * Modelli: {wd} giorno della settimana, {wds} abbreviato, {d} giorno, {m} mese in numero,
 * {month} nome del mese, {ms} abbreviato, {y} anno.
 */
export const DATES = {
  weekdays: ['lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato', 'domenica'],
  weekdaysShort: ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'],
  weekdaysInitial: ['L', 'M', 'M', 'G', 'V', 'S', 'D'],
  months: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  monthsShort: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
  fmtLong: '{wd} {d} {month} {y}',
  fmtShort: '{wds} {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  /** Mese e anno, come nell'intestazione del calendario. */
  fmtMonthYear: '{month} {y}',
  today: 'oggi',
  yesterday: 'ieri',
  tomorrow: 'domani',
  daysAgo: { one: '{n} giorno fa', other: '{n} giorni fa' },
  weeksAgo: { one: '{n} settimana fa', other: '{n} settimane fa' },
  monthsAgo: { one: '{n} mese fa', other: '{n} mesi fa' },
  yearsAgo: { one: '{n} anno fa', other: '{n} anni fa' },
  inDays: { one: 'tra {n} giorno', other: 'tra {n} giorni' },
  inWeeks: { one: 'tra {n} settimana', other: 'tra {n} settimane' },
  /** Parole comprese quando si scrive una data (in minuscolo). Si accettano anche quelle spagnole. */
  input: {
    none: ['nessuna', 'nessuno', '-', 'no', 'senza data', 'mai'],
    today: ['oggi'],
    tomorrow: ['domani'],
    dayAfter: ['dopodomani', 'dopo domani'],
    nextWeek: ['settimana prossima', 'la settimana prossima', 'prossima settimana'],
    /** Forme di ogni giorno, da lunedì a domenica, oltre ai nomi qui sopra. */
    weekdays: [['lu', 'lunedi'], ['ma', 'martedi'], ['me', 'mercoledi'], ['gi', 'giovedi'], ['ve', 'venerdi'], ['sa'], ['do']],
  },
  /** Suggerimento accanto ai campi di data scritta. */
  inputHelp: 'domani, lun, +3, 20, 15/12',
};
