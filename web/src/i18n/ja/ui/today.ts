/** 文言：today。 */
import type { Messages } from '../..';

export const today: Messages['L']['today'] = {
  write: '書く',
  lastEntry: '最後の記録：{when}',
  dueToday: '今日 {time}',
  reminderClosed: 'リマインダーを閉じました。',
  done: '完了',
  andMore: 'ほか{n}件',
  actionDone: '{name}。今日は実行済み。タップで「しなかった」にします',
  actionNotDone: '{name}。「しなかった」と記録済み。タップで記録を消します',
  actionBlank: '{name}。今日はまだ記録なし。タップで実行済みにします',
  activeGoals: { one: '進行中の目標 {n}件', other: '進行中の目標 {n}件' },
  goalsDue: 'うち{n}件はふり返りができます',
  impulsesWeek: { one: '過去7日間の衝動のエピソード {n}件', other: '過去7日間の衝動のエピソード {n}件' },
  weeklyAvailable: '週のふり返りができます',
  supportNever: 'わかりました。もう表示しません。リンクは「その他」に残ります。',
  shortcuts: 'ショートカット',
  shortcutImpulses: '衝動',
  shortcutSounds: 'サウンド',
  shortcutTasks: 'タスク',
  shortcutReview: 'ふり返り',
  shortcutNotebooks: 'ノート',
  gotIt: 'わかりました',
};
