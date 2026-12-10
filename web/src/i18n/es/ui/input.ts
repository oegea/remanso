/**
 * Palabras que se entienden cuando se escribe en un campo libre (repetición de una tarea,
 * frecuencia de una acción, valor de una métrica, situación de un plan). En minúsculas.
 * Las del español se aceptan siempre, además de las del idioma vigente (src/i18n/input.ts).
 * Lo que describen `L.tasks.recur` y `L.goals.schedule*` debe poder volver a leerse con
 * estas palabras: una prueba lo comprueba en todos los idiomas.
 */
export const input = {
  /** «Sin repetición». */
  never: ['no', 'nunca', '-'],
  daily: ['diario', 'diaria', 'cada día', 'cada dia', 'todos los días', 'todos los dias'],
  workdays: ['laborables', 'entre semana'],
  weekend: ['fin de semana', 'fines de semana'],
  weekly: ['semanal', 'cada semana'],
  biweekly: ['quincenal', 'cada dos semanas'],
  monthly: ['mensual', 'cada mes'],
  /** Unidades de «cada N días/semanas/meses». */
  unitDays: ['día', 'días', 'dia', 'dias'],
  unitWeeks: ['semana', 'semanas'],
  unitMonths: ['mes', 'meses'],
  /** Marca de «día N del mes»: «día 15», «el día 15 de cada mes». */
  dayOfMonth: ['día', 'dia'],
  /** Marca de «N veces por semana» en la frecuencia de una acción. */
  perWeek: ['semana', '/s'],
  /** Respuestas de sí/no en una métrica. */
  yes: ['s', 'si', 'sí', '1', 'y', 'hecho'],
  no: ['n', 'no', '0'],
  /** Unidades al escribir una duración: «90 min», «1h30». */
  minutes: ['min'],
  hours: ['h'],
  /** Frases vagas que quitan su efecto a un plan si–entonces (spec §b.6). */
  vague: ['cuando pueda', 'algún día', 'algun dia', 'cuando tenga tiempo', 'si me apetece', 'cuando me acuerde', 'ya veré', 'ya vere'],
};
