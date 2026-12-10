import { useSyncExternalStore } from 'react';
import { locale, onLocaleChange } from '.';

/** Idioma vigente; el componente se vuelve a pintar al cambiarlo. */
export function useLocale() {
  return useSyncExternalStore(onLocaleChange, () => locale);
}
