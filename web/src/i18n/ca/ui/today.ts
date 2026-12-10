/** Textos de: today. */
import type { Messages } from '../..';

export const today: Messages['L']['today'] = {
  write: "Escriure",
  lastEntry: "última entrada: {when}",
  dueToday: "avui {time}",
  reminderClosed: "Recordatori tancat.",
  done: "Fet",
  andMore: "i {n} més",
  actionDone: "{name}. Feta avui; toca per marcar-la com a no feta",
  actionNotDone: "{name}. Marcada com a no feta; toca per treure el registre",
  actionBlank: "{name}. Avui sense registre; toca per marcar-la com a feta",
  activeGoals: { one: "{n} objectiu actiu", other: "{n} objectius actius" },
  goalsDue: "{n} amb revisió disponible",
  impulsesWeek: { one: "{n} episodi d'impuls en els últims 7 dies", other: "{n} episodis d'impuls en els últims 7 dies" },
  weeklyAvailable: "Revisió setmanal disponible",
  supportNever: "Entesos. No tornarà a aparèixer; l'enllaç queda a «Més».",
  shortcuts: "Dreceres",
  shortcutImpulses: "Impulsos",
  shortcutSounds: "Sons",
  shortcutTasks: "Tasques",
  shortcutReview: "Revisió",
  shortcutNotebooks: "Quaderns",
  gotIt: "Entesos",
};
