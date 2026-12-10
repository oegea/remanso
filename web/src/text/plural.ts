/**
 * «1 registro», «3 registros». Sólo para español (dos formas). Para textos traducibles usa
 * `plural(n, forms)` de src/i18n, que sigue las reglas de cada idioma.
 * @deprecated
 */
export function plural(n: number, one: string, many: string): string {
  return `${n} ${n === 1 ? one : many}`;
}
