/** Texte für: review. */
export const review = {
  noActiveGoalsState: 'keine aktiven Ziele',
  noActiveGoals: 'Es gibt keine aktiven Ziele zu überprüfen.',
  noActionsState: 'keine aktiven Handlungen',
  noActions: 'Es gibt keine aktiven Handlungen.',
  goalsDue: { one: '{n} Zielüberprüfung verfügbar', other: '{n} Zielüberprüfungen verfügbar' },
  answersCount: { one: '{n} Antwort', other: '{n} Antworten' },
  whichAction: 'Welche Handlung?',
  open: 'Öffnen',
  cancel: 'Abbrechen',
  enableTitle: 'Diese Fragen einschalten: {kind}',
  noWhy: '(kein Grund notiert)',
  actionWeek: '{name}: {done} von {target} diese Woche; letzte Woche {last}.',
  metricLine: '{name}: {value}',
  metricLineChange: '{name}: {value} ({change})',
  noData: 'Diese Woche keine Daten zu Handlungen oder Messgrößen.',
  goalPaused: 'Ziel pausiert. Der Verlauf bleibt erhalten.',
  goalCloseHint: 'Um es mit Begründung zu schließen, nutze „Schließen“ in den Details des Ziels.',
  goalAdjustHint: 'Pass die Häufigkeit im Reiter Handlungen in den Details an.',
  stopHere: 'Hier aufhören',
  back: 'Zurück',
  progress: '{n} von {total}',
  continue: 'Weiter',
  answer: 'Antworten',
  savedCount: { one: '{n} Antwort gespeichert.', other: '{n} Antworten gespeichert.' },
  stopWeekly: 'Wochenrückblick nicht mehr anbieten',
  save: 'Speichern',
  saveAsTask: 'Als Aufgabe für nächste Woche speichern?',
  saveTask: 'Aufgabe speichern',
  taskCreated: 'Aufgabe für Montag angelegt.',
  scaleRange: 'Von {lo} bis {hi}',
  /**
   * Fragen jeder Gruppe, in Reihenfolge. Die Position bestimmt die Frage.
   * {why}, {n} und {accion} werden beim Anzeigen ersetzt.
   */
  questions: {
    open: [
      { text: 'Was ist das eine, das den Tag lohnenswert macht, wenn du es heute tust?', options: [] },
      { text: 'Was könnte heute schwierig werden, und was tust du, wenn es passiert?', options: [] },
    ],
    close: [
      { text: 'Was ist heute passiert, an das du dich erinnern möchtest?', options: [] },
      { text: 'Eine Sache, die heute gut lief, und was dazu beigetragen hat.', options: [] },
      { text: 'Was bleibt für morgen offen? Schreib es genau auf (trenne mit „;“, um Aufgaben anzulegen).', options: [] },
    ],
    weekly: [
      { text: 'Wenn du auf die Woche schaust: Was wiederholt sich?', options: [] },
      { text: 'Was hat diese Woche funktioniert?', options: [] },
      { text: 'Was hat es verhindert, wenn es nicht geklappt hat?', options: [] },
      { text: 'Welche konkrete Änderung probierst du nächste Woche aus?', options: [] },
      { text: 'Gelten die Änderungen in deiner Umgebung noch?', options: ['Ja', 'Einige', 'Nein', 'Ich habe keine'] },
      { text: 'Lohnen sich deine aktiven Ziele noch?', options: ['Ja', 'Ich zweifle', 'Eines nicht mehr'] },
    ],
    goalReview: [
      { text: 'Du hast geschrieben, dass es dir wichtig war, weil: „{why}“. Ist das noch so?', options: ['Weiterhin wichtig', 'Weniger als vorher', 'Nicht mehr'] },
      { text: 'Einträge in den letzten vier Wochen: {n}. Möchtest du es weiter so festhalten?', options: ['Ja', 'Weniger', 'Mehr', 'Anders'] },
      { text: 'Hast du gerade die Zeit und Energie, die das braucht?', options: ['Ja', 'Zeitweise', 'Nein'] },
      { text: 'Hat sich in deiner Routine oder Umgebung etwas geändert, das sich darauf auswirkt?', options: [] },
      { text: 'Entscheidung', options: ['Beibehalten', 'Häufigkeit anpassen', 'Pausieren', 'Schließen'] },
    ],
    srbai: [
      { text: '„{accion}“ ist etwas, das ich automatisch tue.', options: [] },
      { text: '„{accion}“ ist etwas, das ich tue, ohne mich bewusst daran erinnern zu müssen.', options: [] },
      { text: '„{accion}“ ist etwas, das ich tue, ohne nachzudenken.', options: [] },
      { text: '„{accion}“ ist etwas, womit ich anfange, bevor ich es merke.', options: [] },
    ],
  },
};
