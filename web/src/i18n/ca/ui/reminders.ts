/** Textos de: reminders. */
import type { Messages } from '../..';

export const reminders: Messages['L']['reminders'] = {
  todayAt: "avui {time}",
  dateAt: "{date} {time}",
  shownTwice: "mostrat 2 vegades",
  closed: "Tancat.",
  done: "Fet",
  optionsOf: "Opcions de {title}",
  new: "Nou",
  emptyHint: "Es comproven en obrir l'aplicació i mentre és oberta. Un avís que ja s'ha mostrat dues vegades et convida a revisar-lo en lloc d'insistir.",
  next: "Següent",
  whenHelp: "demà 9:00 · dl 18:30 · 15/12 10:00 · +2h",
  repeatHelp: "Buit per no repetir-lo.",
  save: "Desar",
  menu: ["Tancar (fet)", "Posposar fins…", "Reprogramar…", "Canviar la repetició…", "Esborrar"],
  delete: "Esborrar",
  notifNote: "Sense servidor, Remanso només pot avisar mentre és oberta (o instal·lada i en segon pla fa poc). Els recordatoris es comproven en obrir-la i no es marca res com a incomplert.",
  notifAllow: "Permetre els avisos del navegador",
  notifGranted: "Avisos del navegador permesos.",
  reviewHint: "Aquest avís ja s'ha mostrat dues vegades. Encara té sentit? Pots reprogramar-lo, canviar-ne la repetició o tancar-lo.",
  notifDenied: "Els avisos del navegador estan bloquejats als permisos del lloc.",
};
