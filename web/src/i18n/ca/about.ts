/** Avís de salut. Tanca la presentació; sempre visible a Configuració. */
import type { Messages } from '..';

export const HEALTH_NOTICE: Messages['HEALTH_NOTICE'] = [
  "Remanso és un quadern personal de notes, objectius i hàbits. No és un servei sanitari: no diagnostica, no tracta i no substitueix un professional de la salut.",
  "Les tècniques provenen de la recerca en autoajuda; els seus efectes solen ser modestos i varien d'una persona a una altra. Si el que vols canviar afecta la teva salut, o et preocupa, un professional et pot acompanyar millor que aquesta aplicació.",
  "Si estàs en perill, truca al 112 o a una persona de confiança. A Espanya, el 024 atén la conducta suïcida les 24 hores, de manera gratuïta i confidencial. A la resta de països: findahelpline.com.",
];

export const PRIVACY_NOTICE: Messages['PRIVACY_NOTICE'] = "Remanso ho desa tot en aquest dispositiu, xifrat amb la teva contrasenya. No hi ha servidor, no hi ha compte, no s'envia res enlloc. Si esborres les dades del navegador o perds el dispositiu sense còpia, es perden. Si oblides la contrasenya, no es poden recuperar.";

/** Passos de la presentació inicial: una carta de l'autor, en primera persona. */
export const WELCOME_STEPS: Messages['WELCOME_STEPS'] = [
  {
    title: "Hola",
    body: [
      "Això és Remanso. Abans que escriguis res, m'agradaria explicar-te per què existeix i què pretén. Són pocs passos; te'ls pots saltar, però crec que val la pena llegir-los una vegada.",
      "Remanso és un quadern per escriure, endreçar el que vols i mirar els teus impulsos amb calma. No és aquí per dir-te què has de fer amb la teva vida. És aquí perquè ho decideixis tu, amb una mica més de claredat i una mica menys de soroll.",
    ],
  },
  {
    title: "Neix d'un coneixement compartit",
    body: [
      "Aquesta aplicació existeix perquè moltes persones van dedicar la seva vida a estudiar amb rigor com canviem: com es formen els hàbits, què passa quan ajornem les coses, què ajuda davant d'un impuls i què no. I existeix perquè la comunitat científica va publicar aquest coneixement al món en lloc de guardar-se'l.",
      "Remanso només el recull i el posa al teu abast. Cada tècnica cita els estudis de què prové i diu amb honestedat quanta confiança mereix. On l'evidència és feble, ho reconeix. On no n'hi ha, no s'inventa res.",
    ],
  },
  {
    title: "Sense res a vendre't",
    body: [
      "Gairebé tot el que fem servir cada dia està pensat per quedar-se la nostra atenció, per vendre'ns alguna cosa o perquè hi tornem. Fins i tot la cura d'un mateix s'ha convertit en un producte: mètriques, ratxes i una exigència de rendir que no descansa mai.",
      "Remanso no hi juga. No hi ha res a comprar, ningú que et vulgui enganxar a la teva pròpia autoajuda, cap ratxa a trencar, ningú que et mesuri. Canviar un hàbit té sentit quan neix de la teva salut i de la teva convicció, no del fet que algú et digui què has de fer. Els teus actes són teus, i la teva atenció també.",
    ],
  },
  {
    title: "Un regal",
    body: [
      "Per això Remanso s'ofereix com un regal al món: lliure, gratuït i sense condicions. El vaig fer convençut que compartir amb generositat és de les coses més valuoses que podem fer els uns pels altres, i que la col·laboració i la cura mútua mouen les persones més que qualsevol altra cosa.",
      "Si Remanso et serveix, el millor que en pots fer és passar-lo: dona'l a qui creguis que el pot ajudar. Així és com hauria d'arribar a la gent, de mà en mà.",
    ],
  },
  {
    title: "Teu, i només teu",
    body: [
      "Remanso no té telemetria. No desa ni envia les teves dades a cap servidor: tot viu al teu dispositiu, xifrat amb la teva contrasenya, i ningú més ho pot llegir. Ni tan sols qui el va escriure.",
      "Això té una conseqüència que has de conèixer: si perds el dispositiu, si s'esborren les dades del navegador o si oblides la contrasenya, el que has escrit es perd i ningú no ho pot recuperar. Per això és molt important que baixis còpies de seguretat amb regularitat i que les guardis en un lloc segur. Remanso posa un espai de reflexió segur i privat per davant de la comoditat.",
    ],
  },
  {
    title: "Codi obert",
    body: [
      "El codi de Remanso és obert, sota la llicència AGPL-3.0, la versió vigent de la GNU Affero General Public License. El pots llegir, canviar i redistribuir, i qualsevol versió que algú ofereixi a altres persones haurà de continuar sent igual de lliure.",
      "Així ningú no podrà tancar el que es va lliurar obert. El codi és a github.com/oegea/remanso.",
    ],
  },
  {
    title: "Qui hi ha al darrere",
    body: [
      "La idea i el desenvolupament són d'Oriol Egea. Però Remanso no existiria si molta altra gent no hagués estudiat la conducta humana amb rigor científic i no hagués publicat el que va aprendre; els seus treballs estan citats a Configuració, a «Tècniques i la seva evidència». El mèrit és, sobretot, seu.",
      "Si Remanso t'ha servit, o vols contactar amb mi per qualsevol motiu, escriu-me amb tota llibertat a imoriol@duck.com. Pots saber més coses de mi a www.oriol.im.",
    ],
  },
];
