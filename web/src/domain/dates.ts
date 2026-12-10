/**
 * Fechas y horas locales con los nombres del idioma de la interfaz (src/i18n/<idioma>/dates.ts).
 * Sin librerías. `day` = 'AAAA-MM-DD' en hora local; `ts` = segundos Unix.
 */
import { DATES, fmt, plural } from '../i18n';

/** Nombres del idioma vigente (lunes = 0). Funciones, no constantes: el idioma puede cambiar. */
export const weekdays = (): readonly string[] => DATES.weekdays;
export const weekdaysShort = (): readonly string[] => DATES.weekdaysShort;
export const weekdaysInitial = (): readonly string[] => DATES.weekdaysInitial;
export const months = (): readonly string[] => DATES.months;
export const monthsShort = (): readonly string[] => DATES.monthsShort;

export const nowTs = (): number => Math.floor(Date.now() / 1000);
export const nowDate = (): Date => new Date();

const pad = (n: number) => String(n).padStart(2, '0');

export function dateToDay(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function today(): string {
  return dateToDay(new Date());
}
export function tsToDay(ts: number): string {
  return dateToDay(new Date(ts * 1000));
}
/** Convierte 'AAAA-MM-DD' en Date local a medianoche; null si no es válida. */
export function parseDay(s: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s.trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
  return d;
}
export function addDays(day: string, n: number): string {
  const d = parseDay(day)!;
  d.setDate(d.getDate() + n);
  return dateToDay(d);
}
export function diffDays(a: string, b: string): number {
  const da = parseDay(a)!, db = parseDay(b)!;
  return Math.round((da.getTime() - db.getTime()) / 86_400_000);
}
/** 0 = lunes … 6 = domingo. */
export function weekdayIndex(day: string): number {
  return (parseDay(day)!.getDay() + 6) % 7;
}
export function weekStart(day: string): string {
  return addDays(day, -weekdayIndex(day));
}
export function daysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate(); // month 1..12
}

/** Valores para las plantillas de fecha del idioma. */
function parts(day: string, d: Date) {
  return {
    wd: DATES.weekdays[weekdayIndex(day)], wds: DATES.weekdaysShort[weekdayIndex(day)],
    d: d.getDate(), m: d.getMonth() + 1, month: DATES.months[d.getMonth()], ms: DATES.monthsShort[d.getMonth()], y: d.getFullYear(),
  };
}
export function fmtDateShort(day: string): string {
  const d = parseDay(day);
  if (!d) return day;
  return fmt(DATES.fmtShort, parts(day, d));
}
/** «diciembre 2026»: cabecera de calendario. */
export function fmtMonthYear(year: number, month: number): string {
  return fmt(DATES.fmtMonthYear, { month: DATES.months[month - 1], ms: DATES.monthsShort[month - 1], m: month, y: year });
}
export function fmtDateLong(day: string): string {
  const d = parseDay(day);
  if (!d) return day;
  return fmt(DATES.fmtLong, parts(day, d));
}
export function fmtDateCompact(day: string, todayDay = today()): string {
  const d = parseDay(day);
  if (!d) return day;
  const sameYear = d.getFullYear() === parseDay(todayDay)!.getFullYear();
  return fmt(sameYear ? DATES.fmtCompact : DATES.fmtCompactYear, parts(day, d));
}
export function fmtTime(ts: number): string {
  const d = new Date(ts * 1000);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
/** Descripción relativa, neutra: «hoy», «ayer», «hace 3 días», «hace 2 semanas». */
export function fmtRelativeDays(day: string, todayDay = today()): string {
  const diff = diffDays(todayDay, day);
  if (diff === 0) return DATES.today;
  if (diff === 1) return DATES.yesterday;
  if (diff >= 2 && diff <= 13) return plural(diff, DATES.daysAgo);
  if (diff >= 14 && diff <= 59) return plural(Math.floor(diff / 7), DATES.weeksAgo);
  if (diff >= 60 && diff <= 365) return plural(Math.floor(diff / 30), DATES.monthsAgo);
  if (diff < 0) {
    const f = -diff;
    if (f === 1) return DATES.tomorrow;
    if (f <= 13) return plural(f, DATES.inDays);
    return plural(Math.floor(f / 7), DATES.inWeeks);
  }
  return plural(Math.floor(diff / 365), DATES.yearsAgo);
}

/** Español siempre (es el idioma de respaldo) más las palabras del idioma vigente. */
const ES_INPUT = {
  none: ['ninguna', 'ninguno', '-', 'no', 'sin fecha'], today: ['hoy'], tomorrow: ['mañana', 'manana'],
  dayAfter: ['pasado', 'pasado mañana'], nextWeek: ['semana', 'próxima semana', 'proxima semana'],
  weekdays: [['l', 'lu', 'lun', 'lunes'], ['m', 'ma', 'mar', 'martes'], ['x', 'mi', 'mié', 'mie', 'miércoles', 'miercoles'], ['j', 'ju', 'jue', 'jueves'], ['v', 'vi', 'vie', 'viernes'], ['s', 'sa', 'sáb', 'sab', 'sábado', 'sabado'], ['d', 'do', 'dom', 'domingo']],
};
function inputWords() {
  const i = DATES.input;
  const low = (xs: readonly string[]) => xs.map((x) => x.toLowerCase());
  const days: Record<string, number> = {};
  // Primero las del idioma vigente; las del español sólo donde no chocan (la «m» de lunes en inglés…).
  ES_INPUT.weekdays.forEach((ws, k) => ws.forEach((w) => { days[w] = k; }));
  DATES.weekdays.forEach((w, k) => { days[w.toLowerCase()] = k; });
  DATES.weekdaysShort.forEach((w, k) => { days[w.toLowerCase()] = k; });
  i.weekdays.forEach((ws, k) => ws.forEach((w) => { days[w.toLowerCase()] = k; }));
  return {
    none: [...ES_INPUT.none, ...low(i.none)], today: [...ES_INPUT.today, ...low(i.today)],
    tomorrow: [...ES_INPUT.tomorrow, ...low(i.tomorrow)], dayAfter: [...ES_INPUT.dayAfter, ...low(i.dayAfter)],
    nextWeek: [...ES_INPUT.nextWeek, ...low(i.nextWeek)], days,
  };
}

/**
 * Interpreta una fecha escrita: hoy, mañana, pasado, lun…dom (próximo), +N,
 * AAAA-MM-DD, DD/MM, DD/MM/AAAA, DD (este mes o el siguiente), «ninguna».
 * Devuelve `{ day: null }` para «ninguna» y `undefined` si no se entiende.
 */
export function parseDayInput(s: string, todayDay = today()): { day: string | null } | undefined {
  const t = s.trim().toLowerCase();
  const w = inputWords();
  if (t === '' || w.none.includes(t)) return { day: null };
  if (w.today.includes(t)) return { day: todayDay };
  if (w.tomorrow.includes(t)) return { day: addDays(todayDay, 1) };
  if (w.dayAfter.includes(t)) return { day: addDays(todayDay, 2) };
  if (w.nextWeek.includes(t)) return { day: addDays(weekStart(todayDay), 7) };
  if (/^\+\d+$/.test(t)) return { day: addDays(todayDay, Number(t.slice(1))) };
  if (t in w.days) {
    let diff = w.days[t] - weekdayIndex(todayDay);
    if (diff <= 0) diff += 7;
    return { day: addDays(todayDay, diff) };
  }
  if (parseDay(t)) return { day: t };
  const parts = t.split('/');
  const td = parseDay(todayDay)!;
  if (parts.length === 1) {
    const dd = Number(t);
    if (!Number.isInteger(dd) || dd < 1 || dd > 31) return undefined;
    const y = td.getFullYear(), m = td.getMonth() + 1;
    const thisMonth = `${y}-${pad(m)}-${pad(Math.min(dd, daysInMonth(y, m)))}`;
    if (thisMonth >= todayDay) return { day: thisMonth };
    const [ny, nm] = m === 12 ? [y + 1, 1] : [y, m + 1];
    return { day: `${ny}-${pad(nm)}-${pad(Math.min(dd, daysInMonth(ny, nm)))}` };
  }
  if (parts.length === 2 || parts.length === 3) {
    const dd = Number(parts[0]), mm = Number(parts[1]);
    if (!Number.isInteger(dd) || !Number.isInteger(mm)) return undefined;
    let y = parts.length === 3 ? Number(parts[2]) : td.getFullYear();
    if (parts.length === 3 && y < 100) y += 2000;
    let cand = `${y}-${pad(mm)}-${pad(dd)}`;
    if (!parseDay(cand)) return undefined;
    if (parts.length === 2 && cand < todayDay) {
      cand = `${y + 1}-${pad(mm)}-${pad(dd)}`;
      if (!parseDay(cand)) return undefined;
    }
    return { day: cand };
  }
  return undefined;
}

/** «HH:MM» o «HH» → [hora, minuto]. */
export function parseTimeInput(s: string): [number, number] | undefined {
  const t = s.trim();
  const m = /^(\d{1,2})(?::(\d{2}))?$/.exec(t);
  if (!m) return undefined;
  const h = Number(m[1]), mi = m[2] ? Number(m[2]) : 0;
  if (h > 23 || mi > 59) return undefined;
  return [h, mi];
}

/** «mañana 9:00», «+2h», «+30m», «lun 18:30», «18:30», «15/11 10:00» → ts. */
export function parseDatetimeInput(s: string, now = new Date()): number | undefined {
  const t = s.trim().toLowerCase();
  const rel = /^\+(\d+)([hmd])$/.exec(t);
  if (rel) {
    const n = Number(rel[1]);
    const mult = rel[2] === 'h' ? 3600 : rel[2] === 'm' ? 60 : 86_400;
    return Math.floor(now.getTime() / 1000) + n * mult;
  }
  const todayDay = dateToDay(now);
  let dayPart = '', timePart = '';
  const sp = t.lastIndexOf(' ');
  if (sp > 0 && parseTimeInput(t.slice(sp + 1))) {
    dayPart = t.slice(0, sp);
    timePart = t.slice(sp + 1);
  } else if (parseTimeInput(t)) {
    timePart = t;
  } else {
    dayPart = t;
    timePart = '9:00';
  }
  const hm = parseTimeInput(timePart);
  if (!hm) return undefined;
  let day: string;
  if (!dayPart) {
    const cand = new Date(now);
    cand.setHours(hm[0], hm[1], 0, 0);
    day = cand.getTime() <= now.getTime() ? addDays(todayDay, 1) : todayDay;
  } else {
    const r = parseDayInput(dayPart, todayDay);
    if (!r || !r.day) return undefined;
    day = r.day;
  }
  const d = parseDay(day)!;
  d.setHours(hm[0], hm[1], 0, 0);
  return Math.floor(d.getTime() / 1000);
}
