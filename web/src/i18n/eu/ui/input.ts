import type { Messages } from '../..';
/**
 * Eremu libre batean idaztean ulertzen diren hitzak (zeregin baten errepikapena, ekintza
 * baten maiztasuna, metrika baten balioa, plan baten egoera). Minuskulaz.
 * Gaztelaniazkoak beti onartzen dira, hizkuntza aktiboarenez gain (src/i18n/input.ts).
 * `L.tasks.recur` eta `L.goals.schedule*` deskribatzen dutena hitz hauekin berriro irakurri
 * ahal izan behar da: proba batek egiaztatzen du hizkuntza guztietan.
 */
export const input: Messages['L']['input'] = {
  /** «Errepikatu gabe». */
  never: ['ez', 'inoiz ez', 'inoiz', '-'],
  daily: ['egunero', 'egunerokoa', 'eguneroko', 'egun guztietan', 'egunean behin'],
  workdays: ['lanegunetan', 'lanegunak', 'astegunetan', 'astegunak'],
  weekend: ['asteburuan', 'asteburua', 'asteburuetan'],
  weekly: ['astero', 'astean behin', 'asterokoa', 'asteroko'],
  biweekly: ['bi astean behin', 'hamabostero', 'hamabost egunean behin'],
  monthly: ['hilero', 'hilean behin', 'hilabetean behin', 'hilerokoa'],
  /** «N egunean/astean/hilabetean behin» esaldien unitateak. */
  unitDays: ['egun', 'egunean', 'egunetik', 'egunez'],
  unitWeeks: ['aste', 'astean', 'astetik', 'astez'],
  unitMonths: ['hilabete', 'hilabetean', 'hilabetetik', 'hil', 'hilean', 'hileko'],
  /** «Hilabeteko N. eguna»: «hilabete bakoitzeko 15. egunean». */
  dayOfMonth: ['eguna', 'egunean'],
  /** «Astean N aldiz» ekintza baten maiztasunean. */
  perWeek: ['aldiz', '/a'],
  /** Bai/ez erantzunak metrika batean. */
  yes: ['b', 'bai', '1', 'eginda', 'egina'],
  no: ['e', 'ez', '0'],
  /** Iraupen bat idazteko unitateak: «90 min», «1h30». */
  minutes: ['min'],
  hours: ['h'],
  /** Baldin–orduan plan bati eragina kentzen dioten esaldi lausoak (spec §b.6). */
  vague: ['ahal dudanean', 'egunen batean', 'noizbait', 'denbora dudanean', 'gogoa dudanean', 'gogoratzen naizenean', 'ikusiko dut'],
};
