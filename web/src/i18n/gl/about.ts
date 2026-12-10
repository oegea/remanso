/** Aviso de saúde. Pecha a presentación; sempre visible en Axustes. */
export const HEALTH_NOTICE = [
  'Remanso é un caderno persoal de notas, obxectivos e hábitos. Non é un servizo sanitario: non diagnostica, non trata e non substitúe un profesional da saúde.',
  'As técnicas proceden da investigación en autoaxuda; os seus efectos adoitan ser modestos e varían dunha persoa a outra. Se o que queres cambiar afecta á túa saúde, ou che preocupa, un profesional pode acompañarte mellor ca esta aplicación.',
  'Se estás en perigo, chama ao 112 ou a unha persoa de confianza. En España, o 024 atende a conduta suicida as 24 horas, de balde e de forma confidencial.',
];

export const PRIVACY_NOTICE = 'Remanso garda todo neste dispositivo, cifrado co teu contrasinal. Non hai servidor, non hai conta, nada se envía a ningures. Se borras os datos do navegador ou perdes o dispositivo sen copia, pérdense. Se esqueces o contrasinal, non se poden recuperar.';

/** Pasos da presentación inicial: unha carta do autor, en primeira persoa. */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Ola',
    body: [
      'Isto é Remanso. Antes de que escribas nada, gustaríame contarche por que existe e que pretende. Son uns poucos pasos; podes saltalos, pero creo que paga a pena lelos unha vez.',
      'Remanso é un caderno para escribir, ordenar o que queres e mirar os teus impulsos con calma. Non está aquí para dicirche que tes que facer coa túa vida. Está aquí para que o decidas ti, cun pouco máis de claridade e un pouco menos de ruído.',
    ],
  },
  {
    title: 'Nace dun coñecemento compartido',
    body: [
      'Esta aplicación existe porque moitas persoas dedicaron a súa vida a estudar con rigor como cambiamos: como se forman os hábitos, que pasa cando adiamos, que axuda ante un impulso e que non. E existe porque a comunidade científica publicou ese coñecemento ao mundo en lugar de gardalo para si.',
      'Remanso só o recolle e o pon ao teu alcance. Cada técnica cita os estudos dos que procede e di con honestidade canta confianza merece. Onde a evidencia é feble, recoñéceo. Onde non a hai, non inventa.',
    ],
  },
  {
    title: 'Sen nada que venderche',
    body: [
      'Case todo o que usamos a diario está feito para quedar coa nosa atención, para vendernos algo ou para que volvamos. Ata o coidado dun mesmo se converteu nun produto: métricas, rachas e unha esixencia de render que non descansa nunca.',
      'Remanso non xoga a iso. Non hai nada que mercar, ninguén que queira engancharte á túa propia autoaxuda, ningunha racha que romper, ninguén medíndote. Cambiar un hábito ten sentido cando nace da túa saúde e da túa convicción, non de que alguén che diga o que tes que facer. Os teus actos son teus, e a túa atención tamén.',
    ],
  },
  {
    title: 'Un agasallo',
    body: [
      'Por iso Remanso se ofrece como un agasallo ao mundo: libre, de balde e sen condicións. Fíxeno convencido de que compartir con xenerosidade é do máis valioso que podemos facer uns polos outros, e de que a colaboración e o coidado mutuo moven as persoas máis ca calquera outra cousa.',
      'Se Remanso che serve, o mellor que podes facer con el é pasalo: dállo a quen creas que lle pode axudar. Así é como debería chegar á xente, de man en man.',
    ],
  },
  {
    title: 'Teu, e só teu',
    body: [
      'Remanso non ten telemetría. Non garda nin envía os teus datos a ningún servidor: todo vive no teu dispositivo, cifrado co teu contrasinal, e ninguén máis pode lelo. Nin sequera quen o escribiu.',
      'Iso ten unha consecuencia que debes coñecer: se perdes o dispositivo, se se borran os datos do navegador ou se esqueces o contrasinal, o escrito pérdese e ninguén pode recuperalo. Por iso é moi importante que descargues copias de seguranza con regularidade e que as gardes nun lugar seguro. Remanso pon un espazo de reflexión seguro e privado por riba da comodidade.',
    ],
  },
  {
    title: 'Código aberto',
    body: [
      'O código de Remanso é aberto, baixo a licenza AGPL-3.0, a versión vixente da GNU Affero General Public License. Podes lelo, cambialo e redistribuílo, e calquera versión que alguén ofreza a outras persoas terá que seguir sendo igual de libre.',
      'Así ninguén poderá pechar o que se entregou aberto. O código está en github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Quen hai detrás',
    body: [
      'A idea e o desenvolvemento son de Oriol Egea. Pero Remanso non existiría se moita outra xente non estudase a conduta humana con rigor científico e publicase o que aprendeu; os seus traballos están citados en Axustes, en «Técnicas e a súa evidencia». O mérito é, sobre todo, deles.',
      'Se Remanso che serviu, ou queres contactar comigo por calquera motivo, síntete libre de escribirme a imoriol@duck.com. Podes saber máis de min en www.oriol.im.',
    ],
  },
];
