/** Avertissement de santé. Clôt la présentation ; toujours visible dans Réglages. */
export const HEALTH_NOTICE = [
  'Remanso est un carnet personnel de notes, d’objectifs et d’habitudes. Ce n’est pas un service de santé : il ne pose pas de diagnostic, ne soigne pas et ne remplace pas un professionnel de santé.',
  'Les techniques proviennent de la recherche sur l’auto-assistance ; leurs effets sont en général modestes et varient d’une personne à l’autre. Si ce que tu veux changer touche à ta santé, ou t’inquiète, un professionnel pourra t’accompagner mieux que cette application.',
  'Si tu es en danger, appelle le 112 ou une personne de confiance. En France, le 3114 (prévention du suicide) répond gratuitement, 24 h/24. Ailleurs : findahelpline.com.',
];

export const PRIVACY_NOTICE = 'Remanso enregistre tout sur cet appareil, chiffré avec ton mot de passe. Il n’y a pas de serveur, pas de compte, rien n’est envoyé nulle part. Si tu effaces les données du navigateur ou perds l’appareil sans sauvegarde, elles sont perdues. Si tu oublies le mot de passe, elles ne peuvent pas être récupérées.';

/**
 * Étapes de la présentation initiale. C’est une lettre de l’auteur, à la première personne.
 */
export const WELCOME_STEPS: { title: string; body: string[] }[] = [
  {
    title: 'Bonjour',
    body: [
      'Voici Remanso. Avant que tu n’écrives quoi que ce soit, j’aimerais te raconter pourquoi il existe et ce qu’il cherche à faire. Ce ne sont que quelques étapes ; tu peux les passer, mais je crois qu’elles valent la peine d’être lues une fois.',
      'Remanso est un carnet pour écrire, mettre de l’ordre dans ce que tu veux et regarder tes impulsions avec calme. Il n’est pas là pour te dire quoi faire de ta vie. Il est là pour que ce soit toi qui décides, avec un peu plus de clarté et un peu moins de bruit.',
    ],
  },
  {
    title: 'Né d’un savoir partagé',
    body: [
      'Cette application existe parce que beaucoup de personnes ont consacré leur vie à étudier avec rigueur la façon dont nous changeons : comment se forment les habitudes, ce qui se passe quand nous remettons à plus tard, ce qui aide face à une impulsion et ce qui n’aide pas. Et elle existe parce que la communauté scientifique a publié ce savoir pour le monde entier au lieu de le garder pour elle.',
      'Remanso ne fait que le recueillir et le mettre à ta portée. Chaque technique cite les études dont elle provient et dit honnêtement quel degré de confiance elle mérite. Là où les preuves sont faibles, il le reconnaît. Là où il n’y en a pas, il n’invente rien.',
    ],
  },
  {
    title: 'Rien à te vendre',
    body: [
      'Presque tout ce que nous utilisons au quotidien est conçu pour capter notre attention, nous vendre quelque chose ou nous faire revenir. Même le soin de soi est devenu un produit : des statistiques, des séries à ne pas briser et une exigence de performance qui ne s’arrête jamais.',
      'Remanso ne joue pas à ce jeu. Il n’y a rien à acheter, personne qui veuille te rendre accro à ta propre démarche d’auto-assistance, aucune série à briser, personne pour te mesurer. Changer une habitude a du sens quand cela vient de ta santé et de ta conviction, pas de quelqu’un qui te dit ce que tu dois faire. Tes actes t’appartiennent, et ton attention aussi.',
    ],
  },
  {
    title: 'Un cadeau',
    body: [
      'C’est pourquoi Remanso est offert au monde comme un cadeau : libre, gratuit et sans conditions. Je l’ai fait avec la conviction que partager avec générosité est l’une des choses les plus précieuses que nous puissions faire les uns pour les autres, et que la collaboration et l’attention mutuelle font avancer les gens plus que tout le reste.',
      'Si Remanso te sert, le mieux que tu puisses en faire est de le transmettre : offre-le à quelqu’un qui pourrait, selon toi, en avoir besoin. C’est ainsi qu’il devrait arriver jusqu’aux gens, de main en main.',
    ],
  },
  {
    title: 'À toi, et seulement à toi',
    body: [
      'Remanso n’a pas de télémétrie. Il ne conserve ni n’envoie tes données à aucun serveur : tout reste sur ton appareil, chiffré avec ton mot de passe, et personne d’autre ne peut le lire. Pas même celui qui l’a écrit.',
      'Cela a une conséquence que tu dois connaître : si tu perds l’appareil, si les données du navigateur sont effacées ou si tu oublies le mot de passe, ce que tu as écrit est perdu et personne ne peut le récupérer. C’est pourquoi il est très important de télécharger régulièrement des sauvegardes et de les garder en lieu sûr. Remanso place un espace de réflexion sûr et privé au-dessus du confort.',
    ],
  },
  {
    title: 'Code ouvert',
    body: [
      'Le code de Remanso est ouvert, sous licence AGPL-3.0, la version en vigueur de la GNU Affero General Public License. Tu peux le lire, le modifier et le redistribuer, et toute version que quelqu’un proposera à d’autres devra rester tout aussi libre.',
      'Ainsi, personne ne pourra fermer ce qui a été donné ouvert. Le code se trouve sur github.com/oegea/remanso.',
    ],
  },
  {
    title: 'Qui se cache derrière',
    body: [
      'L’idée et le développement sont d’Oriol Egea. Mais Remanso n’existerait pas si beaucoup d’autres personnes n’avaient pas étudié le comportement humain avec rigueur scientifique et publié ce qu’elles ont appris ; leurs travaux sont cités dans Réglages, sous « Techniques et leurs preuves ». Le mérite leur revient avant tout.',
      'Si Remanso t’a servi, ou si tu veux me contacter pour quelque raison que ce soit, n’hésite pas à m’écrire à imoriol@duck.com. Tu peux en savoir plus sur moi sur www.oriol.im.',
    ],
  },
];
