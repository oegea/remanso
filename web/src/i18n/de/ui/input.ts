/**
 * Wörter, die in freien Feldern verstanden werden (Wiederholung einer Aufgabe, Häufigkeit
 * einer Handlung, Wert einer Messgröße, Situation eines Plans). In Kleinbuchstaben.
 */
export const input = {
  /** „Keine Wiederholung“. */
  never: ['nie', 'niemals', 'nein', 'keine', '-'],
  daily: ['täglich', 'taeglich', 'taglich', 'jeden tag', 'alle tage'],
  workdays: ['werktags', 'werktage', 'wochentags', 'unter der woche', 'mo-fr', 'mo–fr'],
  weekend: ['wochenende', 'am wochenende', 'wochenendes'],
  weekly: ['wöchentlich', 'woechentlich', 'wochentlich', 'jede woche'],
  biweekly: ['zweiwöchentlich', 'zweiwoechentlich', 'zweiwochentlich', 'alle zwei wochen', 'vierzehntägig', '14-tägig', '14-taegig'],
  monthly: ['monatlich', 'jeden monat'],
  /** Einheiten für „alle N Tage/Wochen/Monate“. */
  unitDays: ['tag', 'tage', 'tagen'],
  unitWeeks: ['woche', 'wochen'],
  unitMonths: ['monat', 'monate', 'monaten', 'monats'],
  /** Markierung für „Tag N des Monats“: „am 15. jeden Monats“, „Tag 15“. */
  dayOfMonth: ['am', 'tag'],
  /** Markierung für „N-mal pro Woche“ bei der Häufigkeit einer Handlung. */
  perWeek: ['woche', '/w'],
  /** Ja/Nein-Antworten bei einer Messgröße. */
  yes: ['j', 'ja', 'y', '1', 'erledigt'],
  no: ['n', 'nein', '0'],
  /** Einheiten bei einer Dauer: „90 min“, „1h30“. */
  minutes: ['min', 'minuten'],
  hours: ['h', 'std'],
  /** Vage Formulierungen, die einem Wenn-dann-Plan die Wirkung nehmen. */
  vague: ['wenn ich kann', 'irgendwann', 'wenn ich zeit habe', 'wenn ich lust habe', 'wenn ich daran denke', 'mal sehen', 'mal schauen', 'bei gelegenheit'],
};
