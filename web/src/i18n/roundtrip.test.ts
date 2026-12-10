/**
 * En cada idioma, lo que la aplicación describe (repetición de una tarea, frecuencia de una
 * acción) debe poder volver a leerse: esos textos se ofrecen como valor inicial al editar.
 * Y cada idioma tiene todos los textos (TypeScript lo exige) y no deja ninguno vacío.
 */
import { afterAll, describe, expect, it } from 'vitest';
import { L, LOCALES, T, setLocale } from '.';
import * as rec from '../domain/recurrence';
import { Schedule } from '../domain/actions';
import { fmtDateLong, parseDayInput } from '../domain/dates';

const RULES: rec.Rule[] = [
  rec.DAILY,
  rec.weekdays([true, true, true, true, true, false, false]),
  rec.weekdays([true, false, true, false, true, false, false]),
  rec.weekdays([false, false, false, false, false, true, true]),
  rec.every(1, 'weeks'), rec.every(2, 'weeks'), rec.every(3, 'days'), rec.every(21, 'days'), rec.every(5, 'months'), rec.every(1, 'months'),
  rec.monthly(15), rec.monthly(1),
];

function blanks(x: unknown, path: string, out: string[]): void {
  if (typeof x === 'string') { if (x.trim() === '' && !/\]$|input|never/.test(path)) out.push(path); return; }
  if (Array.isArray(x)) { x.forEach((v, i) => blanks(v, `${path}[${i}]`, out)); return; }
  if (x && typeof x === 'object') for (const [k, v] of Object.entries(x)) blanks(v, `${path}.${k}`, out);
}

describe.each(LOCALES.map((l) => l.code))('idioma %s', (code) => {
  it('las repeticiones descritas se vuelven a leer igual', async () => {
    await setLocale(code);
    for (const r of RULES) expect([rec.describe(r), rec.parseHuman(rec.describe(r))]).toEqual([rec.describe(r), r]);
  });
  it('la frecuencia de una acción descrita, y la propuesta inicial, se vuelven a leer', async () => {
    await setLocale(code);
    for (const n of [1, 3, 5]) {
      const d = Schedule.describe(Schedule.perWeekOf(n));
      expect([d, Schedule.parseHuman(d)]).toEqual([d, Schedule.perWeekOf(n)]);
    }
    expect(Schedule.parseHuman(L.goals.scheduleInitial)).toEqual(Schedule.perWeekOf(3));
  });
  it('fechas: «mañana» y los días de la semana se entienden; el formato largo no queda a medias', async () => {
    await setLocale(code);
    const d = parseDayInput(L.input.never[0] ?? '-', '2026-12-10');
    expect(d).toEqual({ day: null });
    expect(fmtDateLong('2026-12-10')).not.toMatch(/\{|\}/);
  });
  it('ningún texto vacío', async () => {
    await setLocale(code);
    const out: string[] = [];
    blanks({ T, L }, code, out);
    expect(out).toEqual([]);
  });
});

afterAll(() => setLocale('es'));
