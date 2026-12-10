/** Gesundheitshinweis. Schließt die Einführung ab; in den Einstellungen immer sichtbar. */
export const HEALTH_NOTICE = [
  'Remanso ist ein persönliches Notizbuch für Notizen, Ziele und Gewohnheiten. Es ist kein Gesundheitsangebot: Es stellt keine Diagnosen, behandelt nicht und ersetzt keine Fachperson aus dem Gesundheitswesen.',
  'Die Techniken stammen aus der Selbsthilfeforschung; ihre Wirkung ist meist bescheiden und von Mensch zu Mensch verschieden. Wenn das, was du ändern möchtest, deine Gesundheit betrifft oder dir Sorgen macht, kann dich eine Fachperson besser begleiten als diese App.',
  'Wenn du in Gefahr bist, ruf den Notruf 112 an oder wende dich an einen Menschen, dem du vertraust. In Deutschland erreichst du die TelefonSeelsorge rund um die Uhr, kostenlos und vertraulich unter 0800 111 0 111 oder 0800 111 0 222; in Österreich unter 142; in der Schweiz unter 143.',
];

export const PRIVACY_NOTICE = 'Remanso speichert alles auf diesem Gerät, verschlüsselt mit deinem Passwort. Es gibt keinen Server, kein Konto, nichts wird irgendwohin gesendet. Wenn du die Browserdaten löschst oder das Gerät ohne Sicherung verlierst, sind die Daten weg. Wenn du das Passwort vergisst, lassen sie sich nicht wiederherstellen.';

/**
 * Schritte der Einführung. Ein Brief des Autors, in der ersten Person.
 */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Hallo',
    body: [
      'Das ist Remanso. Bevor du etwas schreibst, möchte ich dir erzählen, warum es das gibt und was es will. Es sind nur ein paar Schritte; du kannst sie überspringen, aber ich glaube, es lohnt sich, sie einmal zu lesen.',
      'Remanso ist ein Notizbuch, um zu schreiben, zu ordnen, was du willst, und deine Impulse in Ruhe anzuschauen. Es ist nicht dazu da, dir zu sagen, was du mit deinem Leben anfangen sollst. Es ist dazu da, dass du selbst entscheidest, mit etwas mehr Klarheit und etwas weniger Lärm.',
    ],
  },
  {
    title: 'Aus geteiltem Wissen entstanden',
    body: [
      'Diese App gibt es, weil viele Menschen ihr Leben damit verbracht haben, gründlich zu erforschen, wie wir uns verändern: wie Gewohnheiten entstehen, was passiert, wenn wir aufschieben, was bei einem Impuls hilft und was nicht. Und es gibt sie, weil die Wissenschaft dieses Wissen der Welt zugänglich gemacht hat, statt es für sich zu behalten.',
      'Remanso sammelt es nur und bringt es in deine Reichweite. Jede Technik nennt die Studien, aus denen sie stammt, und sagt ehrlich, wie viel Vertrauen sie verdient. Wo die Evidenz schwach ist, sagt sie das. Wo es keine gibt, erfindet sie nichts.',
    ],
  },
  {
    title: 'Nichts zu verkaufen',
    body: [
      'Fast alles, was wir täglich nutzen, ist darauf ausgelegt, unsere Aufmerksamkeit zu binden, uns etwas zu verkaufen oder uns zurückkommen zu lassen. Selbst die Sorge um sich selbst ist zu einem Produkt geworden: Kennzahlen, Serien und ein Leistungsdruck, der nie Pause macht.',
      'Remanso spielt dieses Spiel nicht mit. Es gibt nichts zu kaufen, niemanden, der dich an deine eigene Selbsthilfe fesseln will, keine Serie, die reißen kann, niemanden, der dich misst. Eine Gewohnheit zu ändern ist sinnvoll, wenn es aus deiner Gesundheit und deiner Überzeugung kommt, nicht, weil dir jemand sagt, was du tun sollst. Dein Handeln gehört dir, und deine Aufmerksamkeit auch.',
    ],
  },
  {
    title: 'Ein Geschenk',
    body: [
      'Deshalb wird Remanso der Welt als Geschenk angeboten: frei, kostenlos und ohne Bedingungen. Ich habe es in der Überzeugung gemacht, dass großzügiges Teilen zum Wertvollsten gehört, was wir füreinander tun können, und dass Zusammenarbeit und gegenseitige Fürsorge Menschen mehr bewegen als alles andere.',
      'Wenn dir Remanso hilft, ist das Beste, was du damit tun kannst, es weiterzugeben: Gib es jemandem, dem es deiner Meinung nach helfen könnte. So sollte es zu den Menschen kommen, von Hand zu Hand.',
    ],
  },
  {
    title: 'Deins, und nur deins',
    body: [
      'Remanso hat keine Telemetrie. Es speichert oder sendet deine Daten an keinen Server: Alles lebt auf deinem Gerät, verschlüsselt mit deinem Passwort, und niemand sonst kann es lesen. Nicht einmal, wer es geschrieben hat.',
      'Das hat eine Folge, die du kennen solltest: Wenn du das Gerät verlierst, wenn die Browserdaten gelöscht werden oder wenn du das Passwort vergisst, ist das Geschriebene verloren, und niemand kann es wiederherstellen. Deshalb ist es sehr wichtig, dass du regelmäßig Sicherungen herunterlädst und sie an einem sicheren Ort aufbewahrst. Für Remanso hat ein sicherer, privater Raum zum Nachdenken Vorrang vor Bequemlichkeit.',
    ],
  },
  {
    title: 'Offener Quellcode',
    body: [
      'Der Code von Remanso ist offen, unter der Lizenz AGPL-3.0, der aktuellen Fassung der GNU Affero General Public License. Du kannst ihn lesen, ändern und weitergeben, und jede Version, die jemand anderen anbietet, muss genauso frei bleiben.',
      'So kann niemand verschließen, was offen übergeben wurde. Der Code liegt auf github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Wer dahintersteht',
    body: [
      'Idee und Entwicklung stammen von Oriol Egea. Aber Remanso gäbe es nicht, wenn nicht viele andere Menschen menschliches Verhalten mit wissenschaftlicher Gründlichkeit erforscht und veröffentlicht hätten, was sie gelernt haben; ihre Arbeiten sind in den Einstellungen unter „Techniken und ihre Evidenz“ zitiert. Das Verdienst gehört vor allem ihnen.',
      'Wenn dir Remanso geholfen hat oder du mich aus irgendeinem Grund erreichen möchtest, schreib mir gern an imoriol@duck.com. Mehr über mich erfährst du auf www.oriol.im.',
    ],
  },
];
