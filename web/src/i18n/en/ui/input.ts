/**
 * Words understood in free-text fields (task repetition, action frequency, metric value,
 * plan situation). Lower case. Spanish words are always accepted as well.
 * What `L.tasks.recur` and `L.goals.schedule*` describe must parse back with these words.
 */
export const input = {
  /** "No repetition". */
  never: ['no', 'never', 'none', '-'],
  daily: ['daily', 'every day', 'each day', 'everyday'],
  workdays: ['weekdays', 'workdays', 'working days', 'mon-fri'],
  weekend: ['weekend', 'weekends', 'at weekends', 'on weekends'],
  weekly: ['weekly', 'every week', 'each week', 'once a week'],
  biweekly: ['fortnightly', 'biweekly', 'every two weeks', 'every other week'],
  monthly: ['monthly', 'every month', 'each month', 'once a month'],
  /** Units for "every N days/weeks/months". */
  unitDays: ['day', 'days'],
  unitWeeks: ['week', 'weeks'],
  unitMonths: ['month', 'months'],
  /** Marker for "day N of the month": "day 15", "on day 15 of every month". */
  dayOfMonth: ['day'],
  /** Marker for "N times a week" in an action's frequency. */
  perWeek: ['week', '/w', '/wk'],
  /** Yes/no answers in a metric. */
  yes: ['y', 'yes', 'yep', '1', 'done'],
  no: ['n', 'no', 'nope', '0'],
  /** Units when typing a duration: "90 min", "1h30". */
  minutes: ['min', 'm'],
  hours: ['h'],
  /** Vague phrases that take the force out of an if–then plan. */
  vague: ['when i can', 'someday', 'some day', 'when i have time', 'if i feel like it', 'when i remember', 'we\'ll see', 'at some point'],
};
