/**
 * 各个页面或模块的文本。每个领域一个文件；结构与西班牙语相同。
 */
import type { Messages } from '../..';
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

export const L: Messages['L'] = { goals, tasks, reminders, impulses, review, today, meditate, sounds, settings, access, notes, common, input };
