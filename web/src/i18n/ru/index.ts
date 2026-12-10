import type { Messages } from '..';
import { T } from './texts';
import { HELP } from './help';
import { HEALTH_NOTICE, PRIVACY_NOTICE, WELCOME_STEPS } from './about';
import { DATES } from './dates';
import { L } from './ui';
import CATALOG from './catalog.json';

const m: Messages = { T, HELP, HEALTH_NOTICE, PRIVACY_NOTICE, WELCOME_STEPS, DATES, L, CATALOG };
export default m;
