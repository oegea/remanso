import type { Messages } from '../..';
/** Testuak: review. */
export const review: Messages['L']['review'] = {
  noActiveGoalsState: 'helburu aktiborik gabe',
  noActiveGoals: 'Ez dago berrikusteko helburu aktiborik.',
  noActionsState: 'ekintza aktiborik gabe',
  noActions: 'Ez dago ekintza aktiborik.',
  goalsDue: { one: 'helburu-berrikuspen {n} prest', other: '{n} helburu-berrikuspen prest' },
  answersCount: { one: 'erantzun {n}', other: '{n} erantzun' },
  whichAction: 'Zein ekintza?',
  open: 'Ireki',
  cancel: 'Utzi',
  enableTitle: 'Piztu galdera hauek: {kind}',
  noWhy: '(arrazoirik idatzi gabe)',
  actionWeek: '{name}: aste honetan {done}/{target}; aurrekoan {last}.',
  metricLine: '{name}: {value}',
  metricLineChange: '{name}: {value} ({change})',
  noData: 'Aste honetan ez dago ekintzen ez metriken daturik.',
  goalPaused: 'Helburua pausatu da. Historia gorde egiten da.',
  goalCloseHint: 'Arrazoiarekin ixteko, erabili «Itxi» helburuaren fitxan.',
  goalAdjustHint: 'Doitu maiztasuna fitxako Ekintzak fitxan.',
  stopHere: 'Amaitu hemen',
  back: 'Itzuli',
  progress: '{n}/{total}',
  continue: 'Jarraitu',
  answer: 'Erantzun',
  savedCount: { one: 'Erantzun {n} gorde da.', other: '{n} erantzun gorde dira.' },
  stopWeekly: 'Utzi asteko berrikuspena eskaintzeari',
  save: 'Gorde',
  saveAsTask: 'Datorren asterako zeregin gisa gorde?',
  saveTask: 'Gorde zeregina',
  taskCreated: 'Astelehenerako zeregina sortu da.',
  scaleRange: '{lo} eta {hi} artean',
  /**
   * Multzo bakoitzeko galderak, ordenan (interventions.md §d-ko testua). Posizioak identifikatzen
   * du galdera: instalatutakoak gaztelaniaz gordetzen dira eta hizkuntza aktiboan erakusten dira,
   * editatu ez diren bitartean. `options`: aukera-galderen aukerak.
   * {why}, {n} eta {accion} erakustean ordezkatzen dira.
   */
  questions: {
    open: [
      { text: 'Zein da gaur egiten baduzu eguna merezi izango duen gauza bakarra?', options: [] },
      { text: 'Zer korapila daiteke gaur, eta zer egingo duzu hala gertatzen bada?', options: [] },
    ],
    close: [
      { text: 'Zer gertatu da gaur gogoratu nahi duzuna?', options: [] },
      { text: 'Gaur ondo joan den gauza bat, eta zerk egin zuen ondo joatea.', options: [] },
      { text: 'Zer geratzen da biharko egiteko? Idatzi xehetasunez (bereizi «;» erabiliz zereginak sortzeko).', options: [] },
    ],
    weekly: [
      { text: 'Astea irakurrita, zer errepikatzen da?', options: [] },
      { text: 'Zerk funtzionatu du aste honetan?', options: [] },
      { text: 'Ateratzen ez zenean, zerk eragotzi zuen?', options: [] },
      { text: 'Zer aldaketa zehatz probatuko duzu datorren astean?', options: [] },
      { text: 'Zure inguruneko aldaketek hor jarraitzen dute?', options: ['Bai', 'Batzuek', 'Ez', 'Ez daukat'] },
      { text: 'Zure helburu aktiboek merezi dute oraindik?', options: ['Bai', 'Zalantza dut', 'Batek ez'] },
    ],
    goalReview: [
      { text: 'Garrantzitsua zitzaizula idatzi zenuen, arrazoi honengatik: «{why}». Hala da oraindik?', options: ['Garrantzitsua da oraindik', 'Lehen baino gutxiago', 'Jada ez'] },
      { text: 'Azken lau asteetako erregistroak: {n}. Horrela erregistratzen jarraitu nahi duzu?', options: ['Bai', 'Gutxiago', 'Gehiago', 'Beste modu batera'] },
      { text: 'Honek eskatzen duen denbora eta energia badituzu orain?', options: ['Bai', 'Batzuetan', 'Ez'] },
      { text: 'Zure errutinan edo ingurunean honi eragiten dion zerbait aldatu da?', options: [] },
      { text: 'Erabakia', options: ['Mantendu', 'Doitu maiztasuna', 'Pausatu', 'Itxi'] },
    ],
    srbai: [
      { text: '«{accion}» automatikoki egiten dudan zerbait da.', options: [] },
      { text: '«{accion}» gogoratu beharrik gabe egiten dudan zerbait da.', options: [] },
      { text: '«{accion}» pentsatu gabe egiten dudan zerbait da.', options: [] },
      { text: '«{accion}» konturatu aurretik egiten hasten naizen zerbait da.', options: [] },
    ],
  },
};
