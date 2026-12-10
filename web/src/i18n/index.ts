/**
 * Idioma de la interfaz (ADR-028). Cada idioma es un conjunto de mensajes con la misma forma
 * que el español (`es/`), que es la referencia y el idioma de respaldo. El español va en el
 * paquete principal; los demás se cargan bajo demanda (y quedan en la caché sin conexión).
 *
 * Los mensajes se exportan como enlaces vivos (`export let`): al cambiar de idioma se
 * reasignan y la aplicación se vuelve a montar (`useLocale` en App), así que cualquier
 * `import { T } from '…'` lee siempre el idioma vigente.
 */
import es from './es';
import { FALLBACK, localeInfo, resolveLocale, storePref, type LocaleCode } from './locales';

/** Ensancha los literales de `as const` a `string`: las traducciones sólo deben respetar la forma. */
export type Widen<X> = X extends string ? string
  // Formas de plural: cada idioma pone las que necesita (ruso: one/few/many; japonés: sólo other).
  : X extends { other: string } ? PluralForms
  : X extends number ? number
  : X extends boolean ? boolean
  : X extends readonly unknown[] ? { -readonly [K in keyof X]: Widen<X[K]> } // conserva las tuplas
  : X extends object ? { -readonly [K in keyof X]: Widen<X[K]> }
  : X;

export type Messages = Widen<typeof es>;

const LOADERS: Record<LocaleCode, () => Promise<{ default: Messages }>> = {
  es: async () => ({ default: es as Messages }),
  en: () => import('./en'),
  fr: () => import('./fr'),
  de: () => import('./de'),
  pt: () => import('./pt'),
  it: () => import('./it'),
  ca: () => import('./ca'),
  gl: () => import('./gl'),
  eu: () => import('./eu'),
  uk: () => import('./uk'),
  ru: () => import('./ru'),
  ja: () => import('./ja'),
  zh: () => import('./zh'),
};

export let locale: LocaleCode = FALLBACK;
export let intlTag: string = localeInfo(FALLBACK).intl;
export let T: Messages['T'] = es.T as Messages['T'];
export let HELP: Messages['HELP'] = es.HELP as Messages['HELP'];
export let HEALTH_NOTICE: Messages['HEALTH_NOTICE'] = es.HEALTH_NOTICE;
export let PRIVACY_NOTICE: Messages['PRIVACY_NOTICE'] = es.PRIVACY_NOTICE;
export let WELCOME_STEPS: Messages['WELCOME_STEPS'] = es.WELCOME_STEPS;
export let DATES: Messages['DATES'] = es.DATES as Messages['DATES'];
export let L: Messages['L'] = es.L as Messages['L'];
export let CATALOG: typeof es.CATALOG = es.CATALOG;

const listeners = new Set<() => void>();

function apply(code: LocaleCode, m: Messages): void {
  locale = code;
  intlTag = localeInfo(code).intl;
  T = m.T; HELP = m.HELP; HEALTH_NOTICE = m.HEALTH_NOTICE; PRIVACY_NOTICE = m.PRIVACY_NOTICE;
  WELCOME_STEPS = m.WELCOME_STEPS; DATES = m.DATES; L = m.L; CATALOG = m.CATALOG as typeof es.CATALOG;
  if (typeof document !== 'undefined') document.documentElement.lang = localeInfo(code).html;
  listeners.forEach((f) => f());
}

/** Carga y activa un idioma. Si falla la carga (sin red y sin caché), se queda el español. */
export async function setLocale(code: LocaleCode): Promise<void> {
  try {
    apply(code, (await LOADERS[code]()).default);
  } catch {
    apply(FALLBACK, es as Messages);
  }
}

/** Al arrancar: la preferencia guardada, o el idioma del dispositivo. */
export function initLocale(): Promise<void> {
  return setLocale(resolveLocale());
}

/** Elección desde Ajustes: un código, o `null` para volver a «automático». */
export async function chooseLocale(code: LocaleCode | null): Promise<void> {
  storePref(code);
  await setLocale(resolveLocale(code));
}

export function onLocaleChange(f: () => void): () => void {
  listeners.add(f);
  return () => listeners.delete(f);
}

/** Sustituye {clave} por su valor: fmt('Hace {n} días', { n: 3 }). */
export function fmt(s: string, vars: Record<string, string | number>): string {
  return s.replace(/\{(\w+)\}/g, (all, k: string) => (k in vars ? String(vars[k]) : all));
}

/**
 * Formas plurales según las reglas del idioma (Intl.PluralRules): ruso y ucraniano tienen
 * one/few/many; japonés y chino, sólo other. `other` es obligatoria; {n} es la cifra.
 */
export type PluralForms = { zero?: string; one?: string; two?: string; few?: string; many?: string; other: string };

export function plural(n: number, forms: PluralForms | Widen<PluralForms>, vars: Record<string, string | number> = {}): string {
  const cat = new Intl.PluralRules(intlTag).select(n) as keyof PluralForms;
  const s = (n === 0 && forms.zero) || forms[cat] || forms.other;
  return fmt(s, { n: num(n), ...vars });
}

/** Número con los separadores del idioma (1.234,5 · 1,234.5). */
export function num(n: number, maxDecimals = 1): string {
  return new Intl.NumberFormat(intlTag, { maximumFractionDigits: maxDecimals }).format(n);
}

export type { LocaleCode };
export { LOCALES, storedPref } from './locales';
