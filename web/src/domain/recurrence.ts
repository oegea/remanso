/**
 * Reglas de repetición compactas, legibles y sin dependencias.
 *
 * Formato almacenado:
 *   `daily`            cada día
 *   `weekdays:LMXJVSD` los días de la semana indicados (L lunes … D domingo)
 *   `every:N:d|w|m`    cada N días / semanas / meses
 *   `monthly:D`        el día D de cada mes (se recorta al último día si no existe)
 */
import { weekdaysShort, addDays, daysInMonth, parseDay, weekdayIndex } from './dates';
import { hasWord, weekdayLetters, weekdayWords, words } from '../i18n/input';
import { L, fmt, plural } from '../i18n';

export type Unit = 'days' | 'weeks' | 'months';

export type Rule =
  | { kind: 'daily' }
  | { kind: 'weekdays'; days: boolean[] } // 7 posiciones, lunes primero
  | { kind: 'every'; n: number; unit: Unit }
  | { kind: 'monthly'; day: number };

export const DAILY: Rule = { kind: 'daily' };
export const weekdays = (days: boolean[]): Rule => ({ kind: 'weekdays', days });
export const every = (n: number, unit: Unit): Rule => ({ kind: 'every', n, unit });
export const monthly = (day: number): Rule => ({ kind: 'monthly', day });

const LETTERS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const WORKDAYS = [true, true, true, true, true, false, false];
const UNIT_CODE: Record<Unit, string> = { days: 'd', weeks: 'w', months: 'm' };

const isUint = (s: string) => /^\d+$/.test(s);
const asciiUpper = (c: string) => (c >= 'a' && c <= 'z' ? c.toUpperCase() : c);

export function parse(input: string): Rule | null {
  const s = input.trim();
  if (s === '') return null;
  if (s === 'daily') return DAILY;
  if (s.startsWith('weekdays:')) {
    const days = [false, false, false, false, false, false, false];
    for (const c of s.slice('weekdays:'.length)) {
      const i = LETTERS.indexOf(asciiUpper(c));
      if (i < 0) return null;
      days[i] = true;
    }
    return days.some(Boolean) ? weekdays(days) : null;
  }
  if (s.startsWith('every:')) {
    const [ns, u, ...rest] = s.slice('every:'.length).split(':');
    if (ns === undefined || u === undefined || rest.length > 0 || !isUint(ns)) return null;
    const n = Number(ns);
    const unit: Unit | null = u === 'd' ? 'days' : u === 'w' ? 'weeks' : u === 'm' ? 'months' : null;
    if (!unit) return null;
    return n >= 1 ? every(n, unit) : null;
  }
  if (s.startsWith('monthly:')) {
    const ds = s.slice('monthly:'.length);
    if (!isUint(ds)) return null;
    const d = Number(ds);
    return d >= 1 && d <= 31 ? monthly(d) : null;
  }
  return null;
}

export function toStorage(r: Rule): string {
  switch (r.kind) {
    case 'daily':
      return 'daily';
    case 'weekdays':
      return `weekdays:${LETTERS.filter((_, i) => r.days[i]).join('')}`;
    case 'every':
      return `every:${r.n}:${UNIT_CODE[r.unit]}`;
    case 'monthly':
      return `monthly:${r.day}`;
  }
}

/**
 * Interpreta lo que escribe el usuario, en español o en el idioma vigente (src/i18n/input.ts):
 * «diario», «cada día», «L X V», «laborables», «semanal», «cada 2 semanas», «cada 10 días»,
 * «mensual», «día 15», «el día 15 de cada mes»; y lo que devuelve `describe` en cada idioma.
 */
export function parseHuman(s: string): Rule | null {
  const t = s.trim().toLowerCase().replace(/\s+/g, ' ');
  if (t === '' || words('never').includes(t)) return null;
  const stored = parse(t);
  if (stored) return stored;
  if (words('daily').includes(t)) return DAILY;
  if (words('workdays').includes(t)) return weekdays([...WORKDAYS]);
  if (words('weekend').includes(t)) return weekdays([false, false, false, false, false, true, true]);
  if (words('weekly').includes(t)) return every(1, 'weeks');
  if (words('biweekly').includes(t)) return every(2, 'weeks');
  if (words('monthly').includes(t)) return every(1, 'months');
  const num = /\d+/.exec(t);
  if (num) {
    const n = Number(num[0]);
    const toks = t.split(/[\s,]+/);
    const months = hasWord(t, words('unitMonths'));
    // «día 15», «el día 15 de cada mes», «毎月15日»: día del mes.
    if (hasWord(t, words('dayOfMonth')) && (months || words('dayOfMonth').includes(toks[0]))) {
      return n >= 1 && n <= 31 ? monthly(n) : null;
    }
    // «cada 10 días», «every 2 weeks», «2週間ごと».
    const unit: Unit | null = hasWord(t, words('unitDays')) ? 'days' : hasWord(t, words('unitWeeks')) ? 'weeks' : months ? 'months' : null;
    return unit && n >= 1 ? every(n, unit) : null;
  }
  // Días de la semana: «l x v», «lmx», «lunes miércoles», «mon wed fri», «月水金».
  const names = weekdayWords();
  const letters = weekdayLetters();
  const days = [false, false, false, false, false, false, false];
  let any = false;
  for (const tok of t.split(/[\s,、]+/)) {
    if (tok === '') continue;
    if (tok in names) {
      days[names[tok]] = true;
      any = true;
    } else if ([...tok].length <= 7 && [...tok].every((c) => c in letters)) {
      for (const c of tok) { days[letters[c]] = true; any = true; }
    } else {
      return null;
    }
  }
  return any ? weekdays(days) : null;
}

/** Descripción breve en el idioma vigente. */
export function describe(r: Rule): string {
  const M = L.tasks.recur;
  switch (r.kind) {
    case 'daily':
      return M.daily;
    case 'weekdays':
      if (r.days.every((d, i) => d === WORKDAYS[i])) return M.workdays;
      return weekdaysShort().filter((_, i) => r.days[i]).join(' ');
    case 'every':
      return plural(r.n, r.unit === 'days' ? M.everyDays : r.unit === 'weeks' ? M.everyWeeks : M.everyMonths);
    case 'monthly':
      return fmt(M.monthlyDay, { d: r.day });
  }
}

const pad = (n: number) => String(n).padStart(2, '0');

function clampDay(y: number, m: number, d: number): string {
  return `${y}-${pad(m)}-${pad(Math.min(d, daysInMonth(y, m)))}`;
}

/** Primera fecha estrictamente posterior a `after` que cumple la regla. */
export function nextAfter(r: Rule, after: string): string {
  switch (r.kind) {
    case 'daily':
      return addDays(after, 1);
    case 'weekdays': {
      let d = addDays(after, 1);
      for (let i = 0; i < 7; i++) {
        if (r.days[weekdayIndex(d)]) return d;
        d = addDays(d, 1);
      }
      return d;
    }
    case 'every':
      if (r.unit === 'days') return addDays(after, r.n);
      if (r.unit === 'weeks') return addDays(after, 7 * r.n);
      return addMonths(after, r.n);
    case 'monthly': {
      const a = parseDay(after)!;
      let y = a.getFullYear(), m = a.getMonth() + 1;
      const thisMonth = clampDay(y, m, r.day);
      if (thisMonth > after) return thisMonth;
      if (m === 12) { y += 1; m = 1; } else { m += 1; }
      return clampDay(y, m, r.day);
    }
  }
}

export function addMonths(day: string, n: number): string {
  const d = parseDay(day)!;
  const total = d.getMonth() + n;
  const y = d.getFullYear() + Math.floor(total / 12);
  const m = (total % 12) + 1;
  return clampDay(y, m, d.getDate());
}
