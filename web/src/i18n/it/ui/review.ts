/** Testi di: review. */
export const review = {
  noActiveGoalsState: 'nessun obiettivo attivo',
  noActiveGoals: 'Non ci sono obiettivi attivi da rivedere.',
  noActionsState: 'nessuna azione attiva',
  noActions: 'Non ci sono azioni attive.',
  goalsDue: { one: '{n} revisione di obiettivo disponibile', other: '{n} revisioni di obiettivo disponibili' },
  answersCount: { one: '{n} risposta', other: '{n} risposte' },
  whichAction: 'Quale azione?',
  open: 'Apri',
  cancel: 'Annulla',
  enableTitle: 'Attiva queste domande: {kind}',
  noWhy: '(nessun motivo scritto)',
  actionWeek: '{name}: {done} su {target} questa settimana; la precedente {last}.',
  metricLine: '{name}: {value}',
  metricLineChange: '{name}: {value} ({change})',
  noData: 'Nessun dato di azioni o metriche questa settimana.',
  goalPaused: 'Obiettivo in pausa. La cronologia si conserva.',
  goalCloseHint: 'Per chiuderlo indicando il motivo, usa «Chiudi» nella scheda dell\'obiettivo.',
  goalAdjustHint: 'Regola la frequenza nella scheda Azioni dell\'obiettivo.',
  stopHere: 'Termina qui',
  back: 'Indietro',
  progress: '{n} di {total}',
  continue: 'Continua',
  answer: 'Rispondi',
  savedCount: { one: '{n} risposta salvata.', other: '{n} risposte salvate.' },
  stopWeekly: 'Non proporre più la revisione settimanale',
  save: 'Salva',
  saveAsTask: 'Salvarlo come attività per la settimana prossima?',
  saveTask: 'Salva attività',
  taskCreated: 'Attività creata per lunedì.',
  scaleRange: 'Da {lo} a {hi}',
  /**
   * Domande di ogni gruppo, in ordine. La posizione identifica la domanda: quelle installate
   * si salvano in spagnolo e si mostrano nella lingua attiva finché non vengono modificate.
   * `options`: opzioni delle domande a scelta. {why}, {n} e {accion} si sostituiscono quando si mostrano.
   */
  questions: {
    open: [
      { text: 'Qual è l\'unica cosa che, se la fai oggi, farà sì che la giornata ne sia valsa la pena?', options: [] },
      { text: 'Che cosa potrebbe complicarsi oggi, e che cosa farai se succede?', options: [] },
    ],
    close: [
      { text: 'Che cosa è successo oggi che vuoi ricordare?', options: [] },
      { text: 'Una cosa che è andata bene oggi, e che cosa l\'ha fatta andare bene.', options: [] },
      { text: 'Che cosa resta da fare per domani? Scrivilo nei dettagli (separa con «;» per creare attività).', options: [] },
    ],
    weekly: [
      { text: 'Rileggendo la settimana, che cosa si ripete?', options: [] },
      { text: 'Che cosa ha funzionato questa settimana?', options: [] },
      { text: 'Quando non è andata, che cosa l\'ha impedito?', options: [] },
      { text: 'Quale cambiamento concreto provi la settimana prossima?', options: [] },
      { text: 'I cambiamenti nel tuo ambiente sono ancora in piedi?', options: ['Sì', 'Alcuni', 'No', 'Non ne ho'] },
      { text: 'I tuoi obiettivi attivi valgono ancora la pena?', options: ['Sì', 'Ho dei dubbi', 'Qualcuno non più'] },
    ],
    goalReview: [
      { text: 'Avevi scritto che ti stava a cuore perché: «{why}». È ancora così?', options: ['È ancora importante', 'Meno di prima', 'Non più'] },
      { text: 'Registrazioni nelle ultime quattro settimane: {n}. Vuoi continuare a registrarlo così?', options: ['Sì', 'Meno', 'Di più', 'In un altro modo'] },
      { text: 'Hai adesso il tempo e l\'energia che questo richiede?', options: ['Sì', 'A tratti', 'No'] },
      { text: 'È cambiato qualcosa nella tua routine o nel tuo ambiente che influisce su questo?', options: [] },
      { text: 'Decisione', options: ['Mantenere', 'Regolare la frequenza', 'Mettere in pausa', 'Chiudere'] },
    ],
    srbai: [
      { text: '«{accion}» è qualcosa che faccio automaticamente.', options: [] },
      { text: '«{accion}» è qualcosa che faccio senza dovermene ricordare.', options: [] },
      { text: '«{accion}» è qualcosa che faccio senza pensarci.', options: [] },
      { text: '«{accion}» è qualcosa che inizio a fare prima di rendermene conto.', options: [] },
    ],
  },
};
