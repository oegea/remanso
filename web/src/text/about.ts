/** Datos de autoría y contacto que aparecen en la bienvenida y en «Acerca de». */
export const ABOUT = {
  author: 'Oriol Egea',
  contact: 'imoriol@duck.com',
  /** Web personal del autor. */
  website: 'https://www.oriol.im',
  licence: 'AGPL-3.0-or-later',
  /** Dirección pública del código: la AGPL pide que quien recibe el programa pueda llegar a él. */
  sourceUrl: 'https://github.com/oegea/remanso',
  version: '0.2.0',
} as const;

// Los textos traducibles (aviso de salud, privacidad, presentación) viven en src/i18n/<idioma>/about.ts.
export { HEALTH_NOTICE, PRIVACY_NOTICE, WELCOME_STEPS } from '../i18n';
