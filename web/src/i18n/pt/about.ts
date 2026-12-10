/** Aviso de saúde (fecha a apresentação; sempre visível nas Definições). */
export const HEALTH_NOTICE = [
  'O Remanso é um caderno pessoal de notas, objetivos e hábitos. Não é um serviço de saúde: não diagnostica, não trata e não substitui um profissional de saúde.',
  'As técnicas vêm da investigação em autoajuda; os seus efeitos costumam ser modestos e variam de pessoa para pessoa. Se o que queres mudar afeta a tua saúde, ou te preocupa, um profissional pode acompanhar-te melhor do que esta aplicação.',
  'Se estás em perigo, liga para o 112 (Portugal) ou o 192 (Brasil), ou para uma pessoa de confiança. Para falar com alguém: em Portugal, SNS 24, 808 24 24 24; no Brasil, CVV, 188.',
];

export const PRIVACY_NOTICE = 'O Remanso guarda tudo neste dispositivo, cifrado com a tua palavra-passe. Não há servidor, não há conta, nada é enviado para lado nenhum. Se apagares os dados do navegador ou perderes o dispositivo sem cópia, perdem-se. Se esqueceres a palavra-passe, não se podem recuperar.';

/**
 * Passos da apresentação inicial. É uma carta do autor, na primeira pessoa.
 */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Olá',
    body: [
      'Isto é o Remanso. Antes de escreveres alguma coisa, gostava de te contar porque existe e o que pretende. São só alguns passos; podes saltá-los, mas acho que vale a pena lê-los uma vez.',
      'O Remanso é um caderno para escrever, pôr em ordem o que queres e olhar para os teus impulsos com calma. Não está aqui para te dizer o que deves fazer da tua vida. Está aqui para que sejas tu a decidir, com um pouco mais de clareza e um pouco menos de ruído.',
    ],
  },
  {
    title: 'Nasce de um conhecimento partilhado',
    body: [
      'Esta aplicação existe porque muitas pessoas dedicaram a vida a estudar com rigor a forma como mudamos: como se formam os hábitos, o que acontece quando adiamos, o que ajuda perante um impulso e o que não ajuda. E existe porque a comunidade científica publicou esse conhecimento para o mundo, em vez de o guardar para si.',
      'O Remanso limita-se a recolhê-lo e a pô-lo ao teu alcance. Cada técnica cita os estudos de onde vem e diz com honestidade quanta confiança merece. Onde a evidência é fraca, reconhece-o. Onde não existe, não inventa.',
    ],
  },
  {
    title: 'Sem nada para te vender',
    body: [
      'Quase tudo o que usamos no dia a dia é feito para ficar com a nossa atenção, para nos vender alguma coisa ou para que voltemos. Até o cuidado de nós mesmos se tornou um produto: métricas, sequências e uma exigência de rendimento que nunca descansa.',
      'O Remanso não entra nesse jogo. Não há nada para comprar, ninguém que te queira viciar na tua própria autoajuda, nenhuma sequência para quebrar, ninguém a medir-te. Mudar um hábito faz sentido quando nasce da tua saúde e da tua convicção, não de alguém te dizer o que tens de fazer. Os teus atos são teus, e a tua atenção também.',
    ],
  },
  {
    title: 'Um presente',
    body: [
      'Por isso, o Remanso oferece-se como um presente ao mundo: livre, gratuito e sem condições. Fi-lo convencido de que partilhar com generosidade é das coisas mais valiosas que podemos fazer uns pelos outros, e de que a colaboração e o cuidado mútuo movem as pessoas mais do que qualquer outra coisa.',
      'Se o Remanso te for útil, o melhor que podes fazer com ele é passá-lo a outros: dá-o a quem achares que pode ajudar. É assim que deveria chegar às pessoas, de mão em mão.',
    ],
  },
  {
    title: 'Teu, e só teu',
    body: [
      'O Remanso não tem telemetria. Não guarda nem envia os teus dados para nenhum servidor: tudo vive no teu dispositivo, cifrado com a tua palavra-passe, e mais ninguém o pode ler. Nem sequer quem o escreveu.',
      'Isso tem uma consequência que deves conhecer: se perderes o dispositivo, se os dados do navegador forem apagados ou se esqueceres a palavra-passe, o que escreveste perde-se e ninguém o pode recuperar. Por isso, é muito importante que descarregues cópias de segurança com regularidade e as guardes num lugar seguro. O Remanso põe um espaço de reflexão seguro e privado acima da comodidade.',
    ],
  },
  {
    title: 'Código aberto',
    body: [
      'O código do Remanso é aberto, sob a licença AGPL-3.0, a versão em vigor da GNU Affero General Public License. Podes lê-lo, alterá-lo e redistribuí-lo, e qualquer versão que alguém ofereça a outras pessoas terá de continuar a ser igualmente livre.',
      'Assim, ninguém poderá fechar o que foi entregue aberto. O código está em github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Quem está por trás',
    body: [
      'A ideia e o desenvolvimento são de Oriol Egea. Mas o Remanso não existiria se muitas outras pessoas não tivessem estudado o comportamento humano com rigor científico e publicado o que aprenderam; os seus trabalhos estão citados nas Definições, em «Técnicas e a sua evidência». O mérito é, acima de tudo, delas.',
      'Se o Remanso te foi útil, ou se queres contactar-me por qualquer motivo, sente-te à vontade para me escrever para imoriol@duck.com. Podes saber mais sobre mim em www.oriol.im.',
    ],
  },
];
