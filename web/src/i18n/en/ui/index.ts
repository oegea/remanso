/**
 * Texts for each screen or module that are not in texts.ts or help.ts. One file per area;
 * each exports an object with the same shape as the Spanish one.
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
