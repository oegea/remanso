/**
 * Parole comprese quando si scrive in un campo libero (ripetizione di un'attività,
 * frequenza di un'azione, valore di una metrica, situazione di un piano). In minuscolo.
 * Quelle spagnole si accettano sempre, oltre a quelle della lingua attiva.
 */
export const input = {
  /** «Nessuna ripetizione». */
  never: ['no', 'mai', '-'],
  daily: ['ogni giorno', 'tutti i giorni', 'giornaliero', 'giornaliera', 'quotidiano', 'quotidiana'],
  workdays: ['giorni lavorativi', 'lavorativi', 'giorni feriali', 'feriali', 'dal lunedì al venerdì', 'dal lunedi al venerdi'],
  weekend: ['fine settimana', 'nel fine settimana', 'weekend', 'nel weekend'],
  weekly: ['ogni settimana', 'settimanale', 'una volta a settimana', 'una volta alla settimana'],
  biweekly: ['ogni due settimane', 'quindicinale', 'ogni quindici giorni'],
  monthly: ['ogni mese', 'mensile', 'una volta al mese'],
  /** Unità di «ogni N giorni/settimane/mesi». */
  unitDays: ['giorno', 'giorni'],
  unitWeeks: ['settimana', 'settimane'],
  unitMonths: ['mese', 'mesi'],
  /** Indicatore di «giorno N del mese»: «giorno 15», «il giorno 15 di ogni mese». */
  dayOfMonth: ['giorno'],
  /** Indicatore di «N volte a settimana» nella frequenza di un'azione. */
  perWeek: ['settimana', '/sett'],
  /** Risposte sì/no in una metrica. */
  yes: ['s', 'si', 'sì', '1', 'fatto', 'fatta'],
  no: ['n', 'no', '0'],
  /** Unità quando si scrive una durata: «90 min», «1h30». */
  minutes: ['min'],
  hours: ['h'],
  /** Frasi vaghe che tolgono efficacia a un piano se–allora. */
  vague: ['quando posso', 'prima o poi', 'un giorno o l\'altro', 'quando ho tempo', 'se mi va', 'quando mi ricordo', 'quando mi viene in mente', 'vedremo', 'quando capita'],
};
