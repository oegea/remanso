/** Osasun-oharra (safety.md §1.3 + larrialdia). Aurkezpena ixten du; beti ikusgai Ezarpenetan. */
export const HEALTH_NOTICE = [
  'Remanso oharretarako, helburuetarako eta ohituretarako koaderno pertsonal bat da. Ez da osasun-zerbitzu bat: ez du diagnostikatzen, ez du tratatzen eta ez du osasun-profesional bat ordezten.',
  'Teknikak autolaguntzari buruzko ikerketatik datoz; haien eraginak apalak izan ohi dira eta pertsona batetik bestera aldatzen dira. Aldatu nahi duzunak zure osasunari eragiten badio, edo kezkatzen bazaitu, profesional batek aplikazio honek baino hobeto lagun zaitzake.',
  'Arriskuan bazaude, deitu 112ra edo konfiantzazko pertsona bati. Espainian, 024 telefonoak jokabide suizidarioari arreta ematen dio egunean 24 orduz, doan eta konfidentzialtasunez.',
];

export const PRIVACY_NOTICE = 'Remansok dena gailu honetan gordetzen du, zure pasahitzarekin zifratuta. Ez dago zerbitzaririk, ez kontu bat, eta ez da ezer inora bidaltzen. Nabigatzailearen datuak ezabatzen badituzu edo gailua kopiarik gabe galtzen baduzu, datuak galdu egiten dira. Pasahitza ahazten baduzu, ezin dira berreskuratu.';

/**
 * Hasierako aurkezpenaren urratsak. Egilearen gutun bat da, lehen pertsonan
 * (docs/decisions/registro-de-decisiones.md, ADR-007). Hemen ez da ezer asmatzen egileaz.
 */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Kaixo',
    body: [
      'Hau Remanso da. Ezer idatzi aurretik, zergatik existitzen den eta zer nahi duen kontatu nahi nizuke. Urrats gutxi batzuk dira; salta ditzakezu, baina uste dut behin irakurtzea merezi duela.',
      'Remanso koaderno bat da idazteko, nahi duzuna ordenatzeko eta zure bulkadei lasai begiratzeko. Ez dago hemen zure bizitzarekin zer egin behar duzun esateko. Hemen dago zuk zeuk erabaki dezazun, argitasun apur bat gehiagorekin eta zarata apur bat gutxiagorekin.',
    ],
  },
  {
    title: 'Partekatutako ezagutza batetik jaioa',
    body: [
      'Aplikazio hau existitzen da pertsona askok beren bizitza eman zutelako zorroztasunez aztertzen nola aldatzen garen: nola sortzen diren ohiturak, zer gertatzen den gauzak atzeratzen ditugunean, zerk laguntzen duen bulkada baten aurrean eta zerk ez. Eta existitzen da komunitate zientifikoak ezagutza hori munduari argitaratu ziolako, beretzat gorde beharrean.',
      'Remansok jaso eta zure eskura jartzen du, besterik ez. Teknika bakoitzak bere jatorrizko azterlanak aipatzen ditu eta zintzotasunez esaten du zenbateko konfiantza merezi duen. Ebidentzia ahula den lekuan, aitortu egiten du. Ebidentziarik ez dagoen lekuan, ez du ezer asmatzen.',
    ],
  },
  {
    title: 'Ezer saldu nahi gabe',
    body: [
      'Egunero erabiltzen dugun ia guztia gure arreta harrapatzeko, zerbait saltzeko edo itzul gaitezen egina dago. Norbere zaintza ere produktu bihurtu da: metrikak, segidak eta inoiz atseden hartzen ez duen errendimendu-exijentzia bat.',
      'Remansok ez du joko horretan parte hartzen. Ez dago ezer erosteko, ez inor zure autolaguntzari lotuta eduki nahi zaituenik, ez hautsi beharreko segidarik, ez zu neurtzen ari den inor. Ohitura bat aldatzeak zentzua du zure osasunetik eta zure konbikziotik sortzen denean, ez norbaitek zer egin behar duzun esaten dizulako. Zure ekintzak zureak dira, eta zure arreta ere bai.',
    ],
  },
  {
    title: 'Opari bat',
    body: [
      'Horregatik eskaintzen da Remanso munduari egindako opari gisa: librea, doakoa eta baldintzarik gabea. Eskuzabaltasunez partekatzea elkarren alde egin dezakegun gauzarik baliotsuenetako bat delakoan egin nuen, eta lankidetzak eta elkarren zaintzak beste ezerk baino gehiago mugitzen gaituztelakoan.',
      'Remansok balio badizu, berarekin egin dezakezun onena beste bati pasatzea da: eman lagun diezaiokeela uste duzun norbaiti. Horrela iritsi beharko litzaioke jendeari, eskutik eskura.',
    ],
  },
  {
    title: 'Zurea, eta zurea bakarrik',
    body: [
      'Remansok ez du telemetriarik. Ez ditu zure datuak inongo zerbitzaritan gordetzen ez bidaltzen: dena zure gailuan dago, zure pasahitzarekin zifratuta, eta beste inork ezin du irakurri. Idatzi zuenak ere ez.',
      'Horrek ondorio bat du, eta jakin egin behar duzu: gailua galtzen baduzu, nabigatzailearen datuak ezabatzen badira edo pasahitza ahazten baduzu, idatzitakoa galdu egiten da eta inork ezin du berreskuratu. Horregatik da oso garrantzitsua babeskopiak aldizka deskargatzea eta leku seguru batean gordetzea. Remansok gogoeta egiteko gune seguru eta pribatu bat jartzen du erosotasunaren gainetik.',
    ],
  },
  {
    title: 'Kode irekia',
    body: [
      'Remansoren kodea irekia da, AGPL-3.0 lizentziapean, GNU Affero General Public Licensearen bertsio indardunean. Irakurri, aldatu eta birbanatu dezakezu, eta norbaitek beste pertsona batzuei eskaintzen dien edozein bertsiok berdin librea izaten jarraitu beharko du.',
      'Horrela, inork ezin izango du itxi irekita eman zena. Kodea hemen dago: github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Nor dago atzean',
    body: [
      'Ideia eta garapena Oriol Egearenak dira. Baina Remanso ez litzateke existituko beste jende askok giza jokabidea zorroztasun zientifikoz aztertu eta ikasitakoa argitaratu izan ez balu; haien lanak Ezarpenetan aipatzen dira, «Teknikak eta haien ebidentzia» atalean. Meritua, batez ere, haiena da.',
      'Remansok balio izan badizu, edo edozein arrazoirengatik nirekin harremanetan jarri nahi baduzu, idatzi lasai imoriol@duck.com helbidera. Niri buruz gehiago jakin dezakezu www.oriol.im webgunean.',
    ],
  },
];
