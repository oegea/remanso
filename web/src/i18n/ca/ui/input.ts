/**
 * Paraules que s'entenen quan s'escriu en un camp lliure, en català i en minúscules.
 * Les del castellà s'accepten sempre. El que descriuen `L.tasks.recur` i `L.goals.schedule*`
 * s'ha de poder tornar a llegir amb aquestes paraules.
 */
import type { Messages } from '../..';

export const input: Messages['L']['input'] = {
  never: ['no', 'mai', 'cap', 'sense repetició', 'sense repeticio', '-'],
  daily: ['diari', 'diària', 'diaria', 'cada dia', 'tots els dies', 'diàriament', 'diariament'],
  workdays: ['dies feiners', 'feiners', 'entre setmana', 'de dilluns a divendres'],
  weekend: ['cap de setmana', 'caps de setmana'],
  weekly: ['setmanal', 'cada setmana', 'setmanalment'],
  biweekly: ['quinzenal', 'cada dues setmanes'],
  monthly: ['mensual', 'cada mes', 'mensualment'],
  unitDays: ['dia', 'dies'],
  unitWeeks: ['setmana', 'setmanes'],
  unitMonths: ['mes', 'mesos'],
  dayOfMonth: ['dia'],
  perWeek: ['setmana', '/s', '/setm'],
  yes: ['s', 'si', 'sí', '1', 'y', 'fet', 'feta'],
  no: ['n', 'no', '0'],
  minutes: ['min'],
  hours: ['h'],
  vague: ['quan pugui', 'algun dia', 'quan tingui temps', 'si em ve de gust', 'si en tinc ganes', "quan me'n recordi", 'ja ho veuré', 'ja ho veure', 'ja veurem'],
};
