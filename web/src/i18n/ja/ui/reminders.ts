/** 文言：reminders。 */
import type { Messages } from '../..';

export const reminders: Messages['L']['reminders'] = {
  todayAt: '今日 {time}',
  dateAt: '{date} {time}',
  shownTwice: '2回表示済み',
  closed: '閉じました。',
  done: '完了',
  optionsOf: '{title}のオプション',
  new: '新規',
  emptyHint: 'アプリを開いたときと、開いている間に確認されます。2回表示された通知は、しつこく繰り返す代わりに見直しをうながします。',
  next: '次へ',
  whenHelp: '明日 9:00 · 月 18:30 · 15/12 10:00 · +2h',
  repeatHelp: '繰り返さない場合は空欄のままにします。',
  save: '保存',
  menu: ['閉じる（完了）', 'あとで通知…', '日時を変更…', '繰り返しを変更…', '削除'],
  delete: '削除',
  notifNote: 'サーバーがないため、Remansoが通知できるのは開いている間だけです（インストール済みで、少し前までバックグラウンドにあった場合も含みます）。リマインダーは開いたときに確認され、「未達成」として記録されるものはありません。',
  notifAllow: 'ブラウザーの通知を許可',
  notifGranted: 'ブラウザーの通知は許可されています。',
  reviewHint: 'この通知はすでに2回表示されています。今も意味がありますか？ 日時を変えたり、繰り返しを変えたり、閉じたりできます。',
  notifDenied: 'サイトの権限設定でブラウザーの通知がブロックされています。',
};
