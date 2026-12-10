/**
 * Fechas: nombres, plantillas de formato y palabras que se aceptan al escribir una fecha.
 * Plantillas: {wd} día de la semana, {wds} abreviado, {d} día, {m} mes en número,
 * {month} nombre del mes, {ms} abreviado, {y} año.
 */
export const DATES = {
  weekdays: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'],
  weekdaysShort: ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'],
  weekdaysInitial: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  monthsShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  fmtLong: '{wd}, {d} de {month} de {y}',
  fmtShort: '{wds} {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  /** Mes y año, como en la cabecera del calendario. */
  fmtMonthYear: '{month} {y}',
  today: 'hoy',
  yesterday: 'ayer',
  tomorrow: 'mañana',
  daysAgo: { one: 'hace {n} día', other: 'hace {n} días' },
  weeksAgo: { one: 'hace {n} semana', other: 'hace {n} semanas' },
  monthsAgo: { one: 'hace {n} mes', other: 'hace {n} meses' },
  yearsAgo: { one: 'hace {n} año', other: 'hace {n} años' },
  inDays: { one: 'en {n} día', other: 'en {n} días' },
  inWeeks: { one: 'en {n} semana', other: 'en {n} semanas' },
  /** Palabras que se entienden al escribir una fecha (en minúsculas). Se aceptan además las del español. */
  input: {
    none: ['ninguna', 'ninguno', '-', 'no', 'sin fecha'],
    today: ['hoy'],
    tomorrow: ['mañana', 'manana'],
    dayAfter: ['pasado', 'pasado mañana'],
    nextWeek: ['semana', 'próxima semana', 'proxima semana'],
    /** Formas de cada día, de lunes a domingo, además de los nombres de arriba. */
    weekdays: [['l', 'lu'], ['m', 'ma'], ['x', 'mi', 'mie'], ['j', 'ju'], ['v', 'vi'], ['s', 'sa', 'sab'], ['d', 'do']],
  },
  /** Ayuda junto a los campos de fecha escrita. */
  inputHelp: 'mañana, lun, +3, 20, 15/12',
};
