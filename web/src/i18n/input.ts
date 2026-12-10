/**
 * Palabras de entrada libre: las del español (respaldo) más las del idioma vigente.
 * Se leen al usarlas: el idioma puede cambiar.
 */
import { DATES, L } from '.';
import { input as ES } from './es/ui/input';
import { DATES as ES_DATES } from './es/dates';

export type InputKey = keyof typeof ES;

export function words(k: InputKey): string[] {
  return [...new Set([...ES[k], ...L.input[k]].map((w) => w.toLowerCase()))];
}

/** Escrituras sin espacios (japonés, chino): las palabras se buscan dentro del texto. */
const NO_SPACES = /[぀-ヿ㐀-鿿]/;

/** ¿Aparece alguna de las palabras? Como palabra suelta, o dentro del texto si es CJK. */
export function hasWord(text: string, list: readonly string[]): boolean {
  const toks = text.split(/[\s,.;:]+/).filter(Boolean);
  return list.some((w) => toks.includes(w) || (NO_SPACES.test(w) && text.includes(w)));
}

/**
 * Nombres de los días (lunes = 0) que se entienden al escribir: los del español y los del
 * idioma vigente (nombres, abreviaturas y formas de `DATES.input.weekdays`). Si una forma
 * choca entre idiomas, gana el vigente.
 */
export function weekdayWords(): Record<string, number> {
  const out: Record<string, number> = {};
  const add = (list: readonly (readonly string[])[] | readonly string[], nested: boolean) =>
    list.forEach((x, k) => (nested ? (x as readonly string[]) : [x as string]).forEach((w) => { out[w.toLowerCase()] = k; }));
  add(ES_DATES.input.weekdays, true); add(ES_DATES.weekdays, false); add(ES_DATES.weekdaysShort, false);
  add(DATES.input.weekdays, true); add(DATES.weekdays, false); add(DATES.weekdaysShort, false);
  return out;
}

/**
 * Letras sueltas que, juntas, nombran días («lxv», «月水金»): las iniciales del idioma
 * vigente si las siete son distintas (en inglés no lo son: M T W T F S S), y las del español.
 */
export function weekdayLetters(): Record<string, number> {
  const out: Record<string, number> = {};
  const take = (list: readonly string[]) => {
    const low = list.map((x) => x.toLowerCase());
    if (low.every((x) => [...x].length === 1) && new Set(low).size === 7) low.forEach((x, k) => { out[x] = k; });
  };
  take(ES_DATES.weekdaysInitial);
  take(DATES.weekdaysInitial);
  take(DATES.weekdaysShort);
  return out;
}
