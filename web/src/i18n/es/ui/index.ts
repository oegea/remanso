/**
 * Textos de cada pantalla o módulo que no estaban en texts.ts ni en help.ts. Un archivo por
 * área; cada uno exporta un objeto. Los demás idiomas tienen la misma forma.
 * Se leen siempre en el momento de usarlos (`L.goals.x` dentro de la función o del
 * componente), nunca copiados a una constante de módulo: el idioma puede cambiar.
 */
import { goals } from './goals';
import { tasks } from './tasks';
import { reminders } from './reminders';
import { impulses } from './impulses';
import { review } from './review';
import { today } from './today';
import { meditate } from './meditate';
import { sounds } from './sounds';
import { settings } from './settings';
import { access } from './access';
import { notes } from './notes';
import { common } from './common';
import { input } from './input';

export const L = { goals, tasks, reminders, impulses, review, today, meditate, sounds, settings, access, notes, common, input };
