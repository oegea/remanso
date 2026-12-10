/**
 * Palabras que se entienden cuando se escribe en un campo libre (repetición de una tarea,
 * frecuencia de una acción, valor de una métrica, situación de un plan). En minúsculas.
 * Las del español se aceptan siempre, además de las del idioma vigente (src/i18n/input.ts).
 */
export const input = {
  /** «Sin repetición». */
  never: ['нет', 'никогда', 'не повторять', '-'],
  daily: ['ежедневно', 'каждый день', 'все дни', 'каждодневно'],
  workdays: ['по будням', 'будни', 'в будни', 'рабочие дни', 'по рабочим дням'],
  weekend: ['по выходным', 'выходные', 'в выходные'],
  weekly: ['еженедельно', 'каждую неделю', 'раз в неделю'],
  biweekly: ['раз в две недели', 'каждые две недели', 'раз в 2 недели'],
  monthly: ['ежемесячно', 'каждый месяц', 'раз в месяц'],
  /** Unidades de «cada N días/semanas/meses». */
  unitDays: ['день', 'дня', 'дней', 'дн', 'дн.', 'сутки', 'суток'],
  unitWeeks: ['неделя', 'неделю', 'недели', 'недель', 'нед', 'нед.'],
  unitMonths: ['месяц', 'месяца', 'месяцев', 'мес', 'мес.'],
  /** Marca de «día N del mes»: «día 15», «el día 15 de cada mes». */
  dayOfMonth: ['число', 'числа', 'числу'],
  /** Marca de «N veces por semana» en la frecuencia de una acción. */
  perWeek: ['неделю', 'в неделю', '/нед'],
  /** Respuestas de sí/no en una métrica. */
  yes: ['да', 'д', 'сделано', 'есть', '+'],
  no: ['нет', 'н', '-'],
  /** Unidades al escribir una duración: «90 min», «1h30». */
  minutes: ['мин'],
  hours: ['ч'],
  /** Frases vagas que quitan su efecto a un plan si–entonces (spec §b.6). */
  vague: [
    'когда смогу',
    'когда-нибудь',
    'как-нибудь',
    'когда будет время',
    'если захочется',
    'когда вспомню',
    'посмотрим',
    'по возможности',
    'когда получится',
  ],
};
