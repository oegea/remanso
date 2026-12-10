/** Textes : review. */
export const review = {
  noActiveGoalsState: 'aucun objectif actif',
  noActiveGoals: 'Aucun objectif actif à revoir.',
  noActionsState: 'aucune action active',
  noActions: 'Aucune action active.',
  goalsDue: { one: '{n} bilan d’objectif disponible', other: '{n} bilans d’objectif disponibles' },
  answersCount: { one: '{n} réponse', other: '{n} réponses' },
  whichAction: 'Quelle action ?',
  open: 'Ouvrir',
  cancel: 'Annuler',
  enableTitle: 'Activer ces questions : {kind}',
  noWhy: '(pas de raison écrite)',
  actionWeek: '{name} : {done} sur {target} cette semaine ; la précédente, {last}.',
  metricLine: '{name} : {value}',
  metricLineChange: '{name} : {value} ({change})',
  noData: 'Aucune donnée d’actions ni de mesures cette semaine.',
  goalPaused: 'Objectif mis en pause. L’historique est conservé.',
  goalCloseHint: 'Pour le clore avec sa raison, utilise « Clore » dans la fiche de l’objectif.',
  goalAdjustHint: 'Ajuste la fréquence dans l’onglet Actions de la fiche.',
  stopHere: 'S’arrêter là',
  back: 'Retour',
  progress: '{n} sur {total}',
  continue: 'Continuer',
  answer: 'Répondre',
  savedCount: { one: '{n} réponse enregistrée.', other: '{n} réponses enregistrées.' },
  stopWeekly: 'Ne plus proposer le bilan hebdomadaire',
  save: 'Enregistrer',
  saveAsTask: 'L’enregistrer comme tâche pour la semaine prochaine ?',
  saveTask: 'Enregistrer la tâche',
  taskCreated: 'Tâche créée pour lundi.',
  scaleRange: 'De {lo} à {hi}',
  /**
   * Questions de chaque ensemble, dans l’ordre. La position identifie la question.
   * `options` : options des questions à choix. {why}, {n} et {accion} sont remplacés à l’affichage.
   */
  questions: {
    open: [
      { text: 'Quelle est la seule chose qui, si tu la fais aujourd’hui, rendra la journée utile ?', options: [] },
      { text: 'Qu’est-ce qui pourrait se compliquer aujourd’hui, et que feras-tu si ça arrive ?', options: [] },
    ],
    close: [
      { text: 'Que s’est-il passé aujourd’hui que tu voudrais retenir ?', options: [] },
      { text: 'Une chose qui s’est bien passée aujourd’hui, et ce qui a fait qu’elle s’est bien passée.', options: [] },
      { text: 'Qu’est-ce qui reste à faire pour demain ? Écris-le en détail (sépare par « ; » pour créer des tâches).', options: [] },
    ],
    weekly: [
      { text: 'En relisant la semaine, qu’est-ce qui se répète ?', options: [] },
      { text: 'Qu’est-ce qui a marché cette semaine ?', options: [] },
      { text: 'Quand ça n’a pas marché, qu’est-ce qui l’a empêché ?', options: [] },
      { text: 'Quel changement concret essaies-tu la semaine prochaine ?', options: [] },
      { text: 'Les changements dans ton environnement tiennent-ils toujours ?', options: ['Oui', 'Certains', 'Non', 'Je n’en ai pas'] },
      { text: 'Tes objectifs actifs en valent-ils toujours la peine ?', options: ['Oui', 'J’en doute', 'Plus certains d’entre eux'] },
    ],
    goalReview: [
      { text: 'Tu as écrit que ça comptait pour toi parce que : « {why} ». Est-ce toujours le cas ?', options: ['Ça compte toujours', 'Moins qu’avant', 'Plus maintenant'] },
      { text: 'Enregistrements ces quatre dernières semaines : {n}. Veux-tu continuer à l’enregistrer ainsi ?', options: ['Oui', 'Moins', 'Plus', 'Autrement'] },
      { text: 'As-tu en ce moment le temps et l’énergie que cela demande ?', options: ['Oui', 'Par moments', 'Non'] },
      { text: 'Quelque chose a-t-il changé dans ta routine ou ton environnement qui joue là-dessus ?', options: [] },
      { text: 'Décision', options: ['Maintenir', 'Ajuster la fréquence', 'Mettre en pause', 'Clore'] },
    ],
    srbai: [
      { text: '« {accion} » est quelque chose que je fais automatiquement.', options: [] },
      { text: '« {accion} » est quelque chose que je fais sans avoir à m’en souvenir.', options: [] },
      { text: '« {accion} » est quelque chose que je fais sans réfléchir.', options: [] },
      { text: '« {accion} » est quelque chose que je commence à faire avant de m’en rendre compte.', options: [] },
    ],
  },
};
