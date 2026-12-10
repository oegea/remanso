/** Texts for: review. */
export const review = {
  noActiveGoalsState: 'no active goals',
  noActiveGoals: 'There are no active goals to review.',
  noActionsState: 'no active actions',
  noActions: 'There are no active actions.',
  goalsDue: { one: '{n} goal review available', other: '{n} goal reviews available' },
  answersCount: { one: '{n} answer', other: '{n} answers' },
  whichAction: 'Which action?',
  open: 'Open',
  cancel: 'Cancel',
  enableTitle: 'Turn on these questions: {kind}',
  noWhy: '(no reason written)',
  actionWeek: '{name}: {done} of {target} this week; {last} the week before.',
  metricLine: '{name}: {value}',
  metricLineChange: '{name}: {value} ({change})',
  noData: 'No action or metric data this week.',
  goalPaused: 'Goal paused. Its history is kept.',
  goalCloseHint: 'To close it with its reason, use “Close” on the goal sheet.',
  goalAdjustHint: 'Adjust the frequency in the Actions tab of the goal sheet.',
  stopHere: 'Stop here',
  back: 'Back',
  progress: '{n} of {total}',
  continue: 'Continue',
  answer: 'Answer',
  savedCount: { one: '{n} answer saved.', other: '{n} answers saved.' },
  stopWeekly: 'Stop offering the weekly review',
  save: 'Save',
  saveAsTask: 'Save it as a task for next week?',
  saveTask: 'Save task',
  taskCreated: 'Task created for Monday.',
  scaleRange: 'From {lo} to {hi}',
  /**
   * Questions in each set, in order. The position identifies the question. `options`:
   * choices for multiple-choice questions. {why}, {n} and {accion} are filled in when shown.
   */
  questions: {
    open: [
      { text: 'What is the one thing that, if you do it today, will make the day worthwhile?', options: [] },
      { text: 'What could get complicated today, and what will you do if it does?', options: [] },
    ],
    close: [
      { text: 'What happened today that you’d like to remember?', options: [] },
      { text: 'One thing that went well today, and what made it go well.', options: [] },
      { text: 'What is left for tomorrow? Write it out in detail (separate with “;” to create tasks).', options: [] },
    ],
    weekly: [
      { text: 'Reading back over the week, what keeps coming up?', options: [] },
      { text: 'What worked this week?', options: [] },
      { text: 'When things didn’t work out, what got in the way?', options: [] },
      { text: 'What specific change will you try next week?', options: [] },
      { text: 'The changes to your surroundings: are they still in place?', options: ['Yes', 'Some', 'No', 'I don’t have any'] },
      { text: 'Are your active goals still worth it?', options: ['Yes', 'I’m not sure', 'Some no longer are'] },
    ],
    goalReview: [
      { text: 'You wrote that it mattered to you because: “{why}”. Is that still true?', options: ['It still matters', 'Less than before', 'Not any more'] },
      { text: 'Records in the last four weeks: {n}. Do you want to keep recording it this way?', options: ['Yes', 'Less', 'More', 'Differently'] },
      { text: 'Do you have the time and energy this needs right now?', options: ['Yes', 'At times', 'No'] },
      { text: 'Has anything changed in your routine or surroundings that affects this?', options: [] },
      { text: 'Decision', options: ['Keep going', 'Adjust frequency', 'Pause', 'Close'] },
    ],
    srbai: [
      { text: '“{accion}” is something I do automatically.', options: [] },
      { text: '“{accion}” is something I do without having to consciously remember.', options: [] },
      { text: '“{accion}” is something I do without thinking.', options: [] },
      { text: '“{accion}” is something I start doing before I realise I’m doing it.', options: [] },
    ],
  },
};
