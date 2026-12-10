/**
 * Selector de idioma: automático (el del dispositivo) o uno elegido. Cada nombre va en su
 * propio idioma, para que se reconozca aunque la interfaz esté en otro. Se usa en Ajustes y
 * en el primer paso de la presentación (por si el idioma detectado no es el bueno).
 */
import type { CSSProperties } from 'react';
import { HELP, LOCALES, chooseLocale, fmt, storedPref } from '../i18n';
import { detect, deviceLanguages, isLocale } from '../i18n/locales';
import { useLocale } from '../i18n/useLocale';

export function LanguagePicker({ id, style }: { id?: string; style?: CSSProperties }) {
  const lang = useLocale();
  const pref = storedPref();
  const auto = LOCALES.find((l) => l.code === detect(deviceLanguages()))!;
  return (
    <select id={id} className="input" style={{ width: 'auto', ...style }} aria-label={HELP.SETTINGS_LANGUAGE} value={pref ?? ''} data-lang={lang}
      onChange={(e) => void chooseLocale(isLocale(e.target.value) ? e.target.value : null)}>
      <option value="">{fmt(HELP.SETTINGS_LANGUAGE_AUTO, { lang: auto.name })}</option>
      {LOCALES.map((l) => <option key={l.code} value={l.code} lang={l.html}>{l.name}</option>)}
    </select>
  );
}
