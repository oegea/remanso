/**
 * Fechas: nombres, plantillas de formato y palabras que se aceptan al escribir una fecha.
 * Plantillas: {wd} día de la semana, {wds} abreviado, {d} día, {m} mes en número,
 * {month} nombre del mes (en ruso, en genitivo: «10 декабря»), {ms} abreviado, {y} año.
 */
export const DATES = {
  weekdays: ['понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота', 'воскресенье'],
  weekdaysShort: ['пн', 'вт', 'ср', 'чт', 'пт', 'сб', 'вс'],
  weekdaysInitial: ['П', 'В', 'С', 'Ч', 'П', 'С', 'В'],
  months: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  monthsShort: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  fmtLong: '{wd}, {d} {month} {y} г.',
  fmtShort: '{wds}, {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  /** Mes y año, como en la cabecera del calendario (el genitivo no sirve aquí). */
  fmtMonthYear: '{m}.{y}',
  today: 'сегодня',
  yesterday: 'вчера',
  tomorrow: 'завтра',
  daysAgo: { one: '{n} день назад', few: '{n} дня назад', many: '{n} дней назад', other: '{n} дня назад' },
  weeksAgo: { one: '{n} неделю назад', few: '{n} недели назад', many: '{n} недель назад', other: '{n} недели назад' },
  monthsAgo: { one: '{n} месяц назад', few: '{n} месяца назад', many: '{n} месяцев назад', other: '{n} месяца назад' },
  yearsAgo: { one: '{n} год назад', few: '{n} года назад', many: '{n} лет назад', other: '{n} года назад' },
  inDays: { one: 'через {n} день', few: 'через {n} дня', many: 'через {n} дней', other: 'через {n} дня' },
  inWeeks: { one: 'через {n} неделю', few: 'через {n} недели', many: 'через {n} недель', other: 'через {n} недели' },
  /** Palabras que se entienden al escribir una fecha (en minúsculas). Se aceptan además las del español. */
  input: {
    none: ['нет', 'никакой', 'без даты', '-'],
    today: ['сегодня', 'сег'],
    tomorrow: ['завтра', 'зав'],
    dayAfter: ['послезавтра'],
    nextWeek: ['неделя', 'через неделю', 'следующая неделя', 'на следующей неделе'],
    /** Formas de cada día, de lunes a domingo, además de los nombres de arriba. */
    weekdays: [['пон', 'понед'], ['вто', 'втор'], ['сре', 'среду'], ['чет', 'четв'], ['пят', 'пятн', 'пятницу'], ['суб', 'субб', 'субботу'], ['вос', 'воск', 'вскр']],
  },
  /** Ayuda junto a los campos de fecha escrita. */
  inputHelp: 'завтра, пн, +3, 20, 15/12',
};
