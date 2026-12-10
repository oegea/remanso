/**
 * Mots compris dans un champ libre (répétition d’une tâche, fréquence d’une action, valeur
 * d’une mesure, situation d’un plan). En minuscules. Ceux de l’espagnol sont toujours acceptés.
 */
export const input = {
  /** « Sans répétition ». */
  never: ['non', 'jamais', '-'],
  daily: ['tous les jours', 'chaque jour', 'quotidien', 'quotidienne', 'quotidiennement'],
  workdays: ['en semaine', 'jours ouvrés', 'jours ouvres', 'jours ouvrables', 'du lundi au vendredi'],
  weekend: ['week-end', 'weekend', 'le week-end', 'le weekend', 'fin de semaine'],
  weekly: ['hebdomadaire', 'chaque semaine', 'toutes les semaines'],
  biweekly: ['toutes les deux semaines', 'tous les quinze jours', 'une semaine sur deux'],
  monthly: ['mensuel', 'mensuelle', 'chaque mois', 'tous les mois'],
  /** Unités de « tous les N jours/semaines/mois ». */
  unitDays: ['jour', 'jours', 'j'],
  unitWeeks: ['semaine', 'semaines', 'sem'],
  unitMonths: ['mois'],
  /** Marque de « le N du mois » : « le 15 », « le 15 de chaque mois ». */
  dayOfMonth: ['le'],
  /** Marque de « N fois par semaine » dans la fréquence d’une action. */
  perWeek: ['semaine', '/sem'],
  /** Réponses oui/non dans une mesure. */
  yes: ['o', 'oui', '1', 'y', 'fait'],
  no: ['n', 'non', '0'],
  /** Unités pour saisir une durée : « 90 min », « 1h30 ». */
  minutes: ['min', 'mn'],
  hours: ['h'],
  /** Formulations vagues qui ôtent son effet à un plan si–alors. */
  vague: ['quand je pourrai', 'quand je peux', 'un jour', 'un de ces jours', 'quand j’aurai le temps', 'quand j\'aurai le temps', 'si j’ai envie', 'si j\'ai envie', 'quand j’y penserai', 'quand j\'y penserai', 'on verra'],
};
