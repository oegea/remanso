import type { Messages } from '..';
/**
 * Datak: izenak, formatu-txantiloiak eta data bat idaztean ulertzen diren hitzak.
 * Txantiloiak: {wd} asteko eguna, {wds} laburtua, {d} eguna, {m} hilabetea zenbakiz,
 * {month} hilabetearen izena, {ms} laburtua, {y} urtea.
 */
export const DATES: Messages['DATES'] = {
  weekdays: ['astelehena', 'asteartea', 'asteazkena', 'osteguna', 'ostirala', 'larunbata', 'igandea'],
  weekdaysShort: ['al', 'ar', 'az', 'og', 'or', 'lr', 'ig'],
  weekdaysInitial: ['A', 'A', 'A', 'O', 'O', 'L', 'I'],
  months: ['urtarrila', 'otsaila', 'martxoa', 'apirila', 'maiatza', 'ekaina', 'uztaila', 'abuztua', 'iraila', 'urria', 'azaroa', 'abendua'],
  monthsShort: ['urt', 'ots', 'mar', 'api', 'mai', 'eka', 'uzt', 'abu', 'ira', 'urr', 'aza', 'abe'],
  fmtLong: '{y}(e)ko {month}ren {d}(a), {wd}',
  fmtShort: '{wds}, {y} {ms} {d}',
  fmtCompact: '{ms} {d}',
  fmtCompactYear: '{y} {ms} {d}',
  /** Hilabetea eta urtea, egutegiaren goiburuan bezala. */
  fmtMonthYear: '{y}(e)ko {month}',
  today: 'gaur',
  yesterday: 'atzo',
  tomorrow: 'bihar',
  daysAgo: { one: 'duela egun {n}', other: 'duela {n} egun' },
  weeksAgo: { one: 'duela aste {n}', other: 'duela {n} aste' },
  monthsAgo: { one: 'duela hilabete {n}', other: 'duela {n} hilabete' },
  yearsAgo: { one: 'duela urte {n}', other: 'duela {n} urte' },
  inDays: { one: 'egun {n} barru', other: '{n} egun barru' },
  inWeeks: { one: 'aste {n} barru', other: '{n} aste barru' },
  /** Data bat idaztean ulertzen diren hitzak (minuskulaz). Gaztelaniazkoak ere onartzen dira. */
  input: {
    none: ['ez', 'bat ere ez', 'batere ez', 'datarik gabe', 'inoiz ez', '-'],
    today: ['gaur'],
    tomorrow: ['bihar'],
    dayAfter: ['etzi'],
    nextWeek: ['hurrengo astea', 'datorren astea', 'hurrengo astean', 'datorren astean'],
    /** Egun bakoitzaren beste forma batzuk, astelehenetik igandera, goiko izenez gain. */
    weekdays: [['al.', 'astelehen'], ['ar.', 'astearte'], ['az.', 'asteazken'], ['og.', 'ostegun'], ['or.', 'ostiral'], ['lr.', 'larunbat'], ['ig.', 'igande']],
  },
  /** Data idatziko eremuen ondoko laguntza. */
  inputHelp: 'bihar, al, +3, 20, 15/12',
};
