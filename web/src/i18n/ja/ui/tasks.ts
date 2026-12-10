/** 文言：tasks（タスク、プロジェクト、繰り返し）。 */
import type { Messages } from '../..';

export const tasks: Messages['L']['tasks'] = {
  /** 繰り返しの説明（src/domain/recurrence.ts）。 */
  recur: {
    daily: '毎日',
    workdays: '平日',
    everyDays: { one: '{n}日ごと', other: '{n}日ごと' },
    everyWeeks: { one: '{n}週間ごと', other: '{n}週間ごと' },
    everyMonths: { one: '{n}か月ごと', other: '{n}か月ごと' },
    monthlyDay: '毎月{d}日',
  },
  /** やらずに閉じたタスクのメモに追加されます（このまま保存）。 */
  closedNote: '終了：{note}',

  // ---- 一覧
  newProject: 'プロジェクト',
  newTask: 'タスク',
  nothingThatDay: 'この日の予定はありません。',
  projectCounts: '未完了 {open} · 完了 {done}',
  archivedSuffix: ' · アーカイブ済み',
  create: '作成',

  // ---- 新しいタスク
  cancel: 'キャンセル',
  add: '追加',
  chipToday: '今日',
  chipTomorrow: '明日',
  chipNoDate: '日付なし',
  chipOtherDay: 'ほかの日',
  whichDay: 'いつ',
  otherDayPlaceholder: '月, +3, 20, 15/12',
  whenHelpDay: '{date}に表示されます。',

  // ---- プロジェクト
  save: '保存',
  delete: '削除',
  deleteProjectTitle: 'このプロジェクトを削除しますか？',
  deleteProjectBody: 'タスクはプロジェクトなしで残ります。',

  // ---- 行
  weekdayDate: '{date}（{wd}）',
  pastDate: '{date}（{relative}）',
  plannedOn: '予定 {when}',
  dueOn: '期限 {when}',
  postponedMeta: '延期 {n}回',
  markDone: '完了にする',
  markPending: '未完了に戻す',
  open: '{title}を開く',
  highPriority: '優先度：高',
  toTodayLabel: '{title}：今日に移動',

  // ---- カレンダー
  prevMonth: '前の月',
  nextMonth: '次の月',
  calendar: 'カレンダー',
  dayWithTasks: { one: '{date}、タスク{n}件', other: '{date}、タスク{n}件' },

  // ---- 詳細
  dateHelp: '今日, 明日, 月, +3, 20, 15/12, なし',
  priority: { high: '高', normal: '普通', low: '低' },
  priorityOptions: ['高', '普通', '低'],
  doneAnnounce: '完了しました。',
  reopenedAnnounce: '未完了に戻しました。',
  done: '完了',
  reopen: '再開',
  postpone: '延期',
  reviewCalmly: '落ち着いて見直す',
  statusDone: '完了。{hint}',
  statusDropped: 'やらずに終了。{hint}',
  noDay: '日付なし',
  noDue: 'なし',
  noRepeat: '繰り返さない',
  someProject: 'プロジェクト',
  noProject: 'なし',
  postponed: { one: '延期 {n}回', other: '延期 {n}回' },
  postponedReview: { one: '延期 {n}回。このタスクは何度か延期されています。', other: '延期 {n}回。このタスクは何度か延期されています。' },
  reviewOffer: 'このタスクは何度か延期されています。',
  notes: 'メモ',
  saving: '保存中…',
  saved: '保存しました',
  notesHelp: 'ここで変えたことは自動で保存されます。「閉じる」で元に戻ることはありません。',
  deleteSubtask: 'サブタスクを削除',
  dropTask: 'やらずに終了',
  close: '閉じる',
  withoutProject: 'プロジェクトなし',
  deleteTaskTitle: 'このタスクを削除しますか？',

  // ---- 延期されたタスクの見直し
  back: '戻る',
  pickDay: '日を選ぶ',
  leaveAsIs: 'このままにする',
  stillMatters: 'まだ大事です。',
  unclearIfMatters: 'まだ大事かどうかはっきりしません。あとでもう一度見直します。',
  firstStep: '最初の一歩：{text}',
  /** 障害を解決するために作る新しいタスクの名前（このまま保存）。 */
  resolveTask: '解決する：{text}',
  obstacle: '解決すること：{text}',
  reviewDayHelp: '明日, 月, +3, 20',
  newDay: '新しい日：{date}',
  /** タスクのメモに追加されます（このまま保存）。 */
  nextTimeNote: '次はここを変える：{text}',
  willDiffer: '次に変えること：{text}',
};
