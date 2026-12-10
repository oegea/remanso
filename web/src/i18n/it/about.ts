/** Avvertenza sulla salute (con emergenza). Chiude la presentazione; sempre visibile in Impostazioni. */
export const HEALTH_NOTICE = [
  'Remanso è un quaderno personale di note, obiettivi e abitudini. Non è un servizio sanitario: non fa diagnosi, non cura e non sostituisce un professionista della salute.',
  'Le tecniche provengono dalla ricerca sull\'auto-aiuto; i loro effetti di solito sono modesti e variano da una persona all\'altra. Se ciò che vuoi cambiare riguarda la tua salute, o ti preoccupa, un professionista può seguirti meglio di questa applicazione.',
  'Se sei in pericolo, chiama il 112 o una persona di fiducia. In Italia puoi parlare con Telefono Amico Italia: 02 2327 2327. Altrove: findahelpline.com.',
];

export const PRIVACY_NOTICE = 'Remanso conserva tutto su questo dispositivo, cifrato con la tua password. Non c\'è un server, non c\'è un account, niente viene inviato da nessuna parte. Se cancelli i dati del browser o perdi il dispositivo senza una copia, i dati vanno persi. Se dimentichi la password, non si possono recuperare.';

/**
 * Passi della presentazione iniziale. È una lettera dell'autore, in prima persona.
 * Niente qui è inventato sull'autore.
 */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Ciao',
    body: [
      'Questo è Remanso. Prima che tu scriva qualsiasi cosa, vorrei raccontarti perché esiste e che cosa si propone. Sono pochi passi; puoi saltarli, ma credo che valga la pena leggerli una volta.',
      'Remanso è un quaderno per scrivere, mettere in ordine ciò che vuoi e guardare i tuoi impulsi con calma. Non è qui per dirti che cosa devi fare della tua vita. È qui perché sia tu a deciderlo, con un po\' più di chiarezza e un po\' meno di rumore.',
    ],
  },
  {
    title: 'Nasce da un sapere condiviso',
    body: [
      'Questa applicazione esiste perché molte persone hanno dedicato la vita a studiare con rigore come cambiamo: come si formano le abitudini, che cosa succede quando rimandiamo, che cosa aiuta davanti a un impulso e che cosa no. Ed esiste perché la comunità scientifica ha pubblicato quel sapere per il mondo invece di tenerlo per sé.',
      'Remanso si limita a raccoglierlo e a metterlo alla tua portata. Ogni tecnica cita gli studi da cui proviene e dice con onestà quanta fiducia merita. Dove l\'evidenza è debole, lo riconosce. Dove non c\'è, non inventa.',
    ],
  },
  {
    title: 'Niente da venderti',
    body: [
      'Quasi tutto ciò che usiamo ogni giorno è fatto per trattenere la nostra attenzione, per venderci qualcosa o per farci tornare. Perfino la cura di sé è diventata un prodotto: metriche, serie di giorni consecutivi e un\'esigenza di rendere che non si ferma mai.',
      'Remanso non sta a questo gioco. Non c\'è niente da comprare, nessuno che voglia renderti dipendente dal tuo stesso auto-aiuto, nessuna serie da interrompere, nessuno che ti misuri. Cambiare un\'abitudine ha senso quando nasce dalla tua salute e dalla tua convinzione, non dal fatto che qualcuno ti dica che cosa devi fare. Le tue azioni sono tue, e anche la tua attenzione.',
    ],
  },
  {
    title: 'Un regalo',
    body: [
      'Per questo Remanso si offre come un regalo al mondo: libero, gratuito e senza condizioni. L\'ho fatto nella convinzione che condividere con generosità sia tra le cose più preziose che possiamo fare gli uni per gli altri, e che la collaborazione e la cura reciproca muovano le persone più di qualsiasi altra cosa.',
      'Se Remanso ti è utile, la cosa migliore che puoi farne è passarlo: dallo a chi pensi che possa aiutare. È così che dovrebbe arrivare alle persone, di mano in mano.',
    ],
  },
  {
    title: 'Tuo, e solo tuo',
    body: [
      'Remanso non ha telemetria. Non salva né invia i tuoi dati a nessun server: tutto vive sul tuo dispositivo, cifrato con la tua password, e nessun altro può leggerlo. Nemmeno chi l\'ha scritto.',
      'Questo ha una conseguenza che devi conoscere: se perdi il dispositivo, se i dati del browser vengono cancellati o se dimentichi la password, ciò che hai scritto va perso e nessuno può recuperarlo. Per questo è molto importante che scarichi regolarmente delle copie di sicurezza e le conservi in un posto sicuro. Remanso mette uno spazio di riflessione sicuro e privato al di sopra della comodità.',
    ],
  },
  {
    title: 'Codice aperto',
    body: [
      'Il codice di Remanso è aperto, con licenza AGPL-3.0, la versione in vigore della GNU Affero General Public License. Puoi leggerlo, modificarlo e ridistribuirlo, e qualsiasi versione che qualcuno offra ad altre persone dovrà restare altrettanto libera.',
      'Così nessuno potrà chiudere ciò che è stato consegnato aperto. Il codice è su github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Chi c\'è dietro',
    body: [
      'L\'idea e lo sviluppo sono di Oriol Egea. Ma Remanso non esisterebbe se molte altre persone non avessero studiato il comportamento umano con rigore scientifico e pubblicato ciò che hanno imparato; i loro lavori sono citati in Impostazioni, in «Tecniche e relative evidenze». Il merito è, soprattutto, loro.',
      'Se Remanso ti è stato utile, o vuoi contattarmi per qualsiasi motivo, sentiti libero di scrivermi a imoriol@duck.com. Puoi saperne di più su di me su www.oriol.im.',
    ],
  },
];
