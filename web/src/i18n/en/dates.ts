/**
 * Dates: names, format templates and words accepted when typing a date.
 * Templates: {wd} weekday, {wds} short weekday, {d} day, {m} month number,
 * {month} month name, {ms} short month, {y} year.
 */
export const DATES = {
  weekdays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
  weekdaysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  weekdaysInitial: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fmtLong: '{wd}, {d} {month} {y}',
  fmtShort: '{wds} {d} {ms} {y}',
  fmtCompact: '{d} {ms}',
  fmtCompactYear: '{d} {ms} {y}',
  /** Month and year, as in the calendar header. */
  fmtMonthYear: '{month} {y}',
  today: 'today',
  yesterday: 'yesterday',
  tomorrow: 'tomorrow',
  daysAgo: { one: '{n} day ago', other: '{n} days ago' },
  weeksAgo: { one: '{n} week ago', other: '{n} weeks ago' },
  monthsAgo: { one: '{n} month ago', other: '{n} months ago' },
  yearsAgo: { one: '{n} year ago', other: '{n} years ago' },
  inDays: { one: 'in {n} day', other: 'in {n} days' },
  inWeeks: { one: 'in {n} week', other: 'in {n} weeks' },
  /** Words understood when typing a date (lower case). Spanish ones are accepted too. */
  input: {
    none: ['none', 'no', 'never', '-', 'no date'],
    today: ['today', 'tod'],
    tomorrow: ['tomorrow', 'tmrw', 'tmr', 'tom'],
    dayAfter: ['day after', 'day after tomorrow', 'overmorrow'],
    nextWeek: ['week', 'next week'],
    /** Forms of each day, Monday to Sunday, besides the names above. */
    weekdays: [['mo'], ['tu', 'tues'], ['we'], ['th', 'thur', 'thurs'], ['fr'], ['sa'], ['su']],
  },
  /** Hint next to typed date fields. */
  inputHelp: 'tomorrow, mon, +3, 20, 15/12',
};
