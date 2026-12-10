/**
 * Dates en català. Plantilles: {wd} dia de la setmana, {wds} abreujat, {d} dia, {m} mes en
 * número, {month} nom del mes, {ms} abreujat, {y} any.
 * `months` porta la preposició («de gener», «d'abril») perquè les plantilles «{d} {month}»
 * surtin naturals («10 de desembre», «3 d'abril»); la capçalera del calendari fa servir
 * l'abreviatura, sense preposició.
 */
import type { Messages } from '..';

export const DATES: Messages['DATES'] = {
  weekdays: ['dilluns', 'dimarts', 'dimecres', 'dijous', 'divendres', 'dissabte', 'diumenge'],
  weekdaysShort: ['dl', 'dt', 'dc', 'dj', 'dv', 'ds', 'dg'],
  weekdaysInitial: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  months: ['de gener', 'de febrer', 'de març', "d'abril", 'de maig', 'de juny', 'de juliol', "d'agost", 'de setembre', "d'octubre", 'de novembre', 'de desembre'],
  monthsShort: ['gen.', 'febr.', 'març', 'abr.', 'maig', 'juny', 'jul.', 'ag.', 'set.', 'oct.', 'nov.', 'des.'],
  fmtLong: '{wd}, {d} {month} de {y}',
  fmtShort: '{wds} {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  fmtMonthYear: '{ms} {y}',
  today: 'avui',
  yesterday: 'ahir',
  tomorrow: 'demà',
  daysAgo: { one: 'fa {n} dia', other: 'fa {n} dies' },
  weeksAgo: { one: 'fa {n} setmana', other: 'fa {n} setmanes' },
  monthsAgo: { one: 'fa {n} mes', other: 'fa {n} mesos' },
  yearsAgo: { one: 'fa {n} any', other: 'fa {n} anys' },
  inDays: { one: "d'aquí a {n} dia", other: "d'aquí a {n} dies" },
  inWeeks: { one: "d'aquí a {n} setmana", other: "d'aquí a {n} setmanes" },
  input: {
    none: ['cap', 'cap data', 'sense data', 'no', 'mai'],
    today: ['avui'],
    tomorrow: ['demà', 'dema'],
    dayAfter: ['demà passat', 'dema passat', 'passat demà', 'passat dema'],
    nextWeek: ['setmana vinent', 'la setmana vinent', 'setmana que ve', 'la setmana que ve'],
    weekdays: [['dl.', 'dll'], ['dt.', 'dm'], ['dc.', 'dx'], ['dj.'], ['dv.'], ['ds.'], ['dg.']],
  },
  inputHelp: 'demà, dl, +3, 20, 15/12',
};
