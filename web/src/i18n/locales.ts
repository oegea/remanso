/**
 * Idiomas de la interfaz y detección del idioma del dispositivo (ADR-028).
 *
 * Se recorre la lista completa de idiomas preferidos del navegador (`navigator.languages`),
 * en orden, y se elige el primero que Remanso tiene: alguien con «fr-FR, en» ve francés, y
 * alguien con «ca-ES, es» ve catalán. Sólo si ninguno coincide se usa el español.
 * La elección manual (Ajustes) se guarda fuera de la base cifrada, en `localStorage`, porque
 * hace falta antes de desbloquear (pantalla de bloqueo, primer uso) y no es un dato sensible.
 */
export const LOCALES = [
  { code: 'es', name: 'Español', intl: 'es-ES', html: 'es' },
  { code: 'en', name: 'English', intl: 'en-GB', html: 'en' },
  { code: 'fr', name: 'Français', intl: 'fr-FR', html: 'fr' },
  { code: 'de', name: 'Deutsch', intl: 'de-DE', html: 'de' },
  { code: 'pt', name: 'Português', intl: 'pt-PT', html: 'pt-PT' },
  { code: 'it', name: 'Italiano', intl: 'it-IT', html: 'it' },
  { code: 'ca', name: 'Català', intl: 'ca-ES', html: 'ca' },
  { code: 'gl', name: 'Galego', intl: 'gl-ES', html: 'gl' },
  { code: 'eu', name: 'Euskara', intl: 'eu-ES', html: 'eu' },
  { code: 'uk', name: 'Українська', intl: 'uk-UA', html: 'uk' },
  { code: 'ru', name: 'Русский', intl: 'ru-RU', html: 'ru' },
  { code: 'ja', name: '日本語', intl: 'ja-JP', html: 'ja' },
  { code: 'zh', name: '简体中文', intl: 'zh-CN', html: 'zh-Hans' },
] as const;

export type LocaleCode = (typeof LOCALES)[number]['code'];
export const FALLBACK: LocaleCode = 'es';
const CODES = new Set<string>(LOCALES.map((l) => l.code));

/** Variantes y nombres alternativos que se llevan a un idioma que sí hay. */
const ALIASES: Record<string, LocaleCode> = {
  va: 'ca', // valenciano (algunos sistemas usan «va» o «ca-ES-valencia»)
  cmn: 'zh', // chino mandarín
  'zh-hant': 'zh', 'zh-tw': 'zh', 'zh-hk': 'zh', 'zh-mo': 'zh', // sólo hay chino simplificado: mejor que el español
  gsw: 'de', // alemán suizo
};

export function isLocale(x: unknown): x is LocaleCode {
  return typeof x === 'string' && CODES.has(x);
}

/** Primer idioma disponible de la lista del navegador, en su orden de preferencia. */
export function detect(languages: readonly string[]): LocaleCode {
  for (const raw of languages) {
    if (!raw) continue;
    const tag = raw.trim().toLowerCase().replace(/_/g, '-');
    if (ALIASES[tag]) return ALIASES[tag];
    const parts = tag.split('-');
    // «zh-Hant-TW»: script antes que región.
    if (parts.length > 1 && ALIASES[`${parts[0]}-${parts[1]}`]) return ALIASES[`${parts[0]}-${parts[1]}`];
    const base = parts[0];
    if (ALIASES[base]) return ALIASES[base];
    if (CODES.has(base)) return base as LocaleCode;
  }
  return FALLBACK;
}

/** Idiomas del dispositivo: la lista completa si existe; si no, el idioma principal. */
export function deviceLanguages(): readonly string[] {
  if (typeof navigator === 'undefined') return [];
  const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
  return list.filter(Boolean);
}

const KEY = 'remanso.idioma';

/** Preferencia guardada: un código, o `null` para «automático». */
export function storedPref(): LocaleCode | null {
  try {
    const v = localStorage.getItem(KEY);
    return isLocale(v) ? v : null;
  } catch {
    return null;
  }
}

export function storePref(code: LocaleCode | null): void {
  try {
    if (code) localStorage.setItem(KEY, code);
    else localStorage.removeItem(KEY);
  } catch { /* sin almacenamiento: vale para esta sesión */ }
}

/** Idioma efectivo: la elección manual si la hay; si no, el del dispositivo. */
export function resolveLocale(pref: LocaleCode | null = storedPref()): LocaleCode {
  return pref ?? detect(deviceLanguages());
}

export function localeInfo(code: LocaleCode) {
  return LOCALES.find((l) => l.code === code)!;
}
