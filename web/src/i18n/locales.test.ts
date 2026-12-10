import { describe, expect, it } from 'vitest';
import { detect } from './locales';

describe('detección del idioma', () => {
  it('elige el primer idioma disponible de la lista, en orden', () => {
    expect(detect(['fr-FR', 'en-US'])).toBe('fr');
    expect(detect(['nl-NL', 'de-DE', 'en'])).toBe('de');
    expect(detect(['ca-ES', 'es-ES'])).toBe('ca');
    expect(detect(['gl', 'es'])).toBe('gl');
    expect(detect(['eu-ES'])).toBe('eu');
  });
  it('acepta variantes regionales y de escritura', () => {
    expect(detect(['pt-BR'])).toBe('pt');
    expect(detect(['en-US'])).toBe('en');
    expect(detect(['zh-Hant-TW'])).toBe('zh');
    expect(detect(['zh-CN'])).toBe('zh');
    expect(detect(['ca-ES-valencia'])).toBe('ca');
    expect(detect(['de_AT'])).toBe('de');
    expect(detect(['UK-ua'])).toBe('uk');
    expect(detect(['ja-JP'])).toBe('ja');
  });
  it('sin coincidencias, o sin lista, se queda en español', () => {
    expect(detect(['nl-NL', 'ar'])).toBe('es');
    expect(detect([])).toBe('es');
    expect(detect([''])).toBe('es');
  });
});
