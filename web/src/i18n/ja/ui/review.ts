/** 文言：review。 */
import type { Messages } from '../..';

export const review: Messages['L']['review'] = {
  noActiveGoalsState: '進行中の目標なし',
  noActiveGoals: 'ふり返る進行中の目標はありません。',
  noActionsState: '進行中のアクションなし',
  noActions: '進行中のアクションはありません。',
  goalsDue: { one: '目標のふり返り {n}件', other: '目標のふり返り {n}件' },
  answersCount: { one: '回答{n}件', other: '回答{n}件' },
  whichAction: 'どのアクションですか？',
  open: '開く',
  cancel: 'キャンセル',
  enableTitle: 'この質問をオンにする：{kind}',
  noWhy: '（理由は未記入）',
  actionWeek: '{name}：今週 {target}回中{done}回、先週 {last}回。',
  metricLine: '{name}：{value}',
  metricLineChange: '{name}：{value}（{change}）',
  noData: '今週はアクションもメトリクスも記録がありません。',
  goalPaused: '目標を一時停止しました。記録は残ります。',
  goalCloseHint: '理由をつけて終了するには、目標の詳細画面の「終了」を使ってください。',
  goalAdjustHint: '頻度は詳細画面の「アクション」タブで調整できます。',
  stopHere: 'ここで終える',
  back: '戻る',
  progress: '{n} / {total}',
  continue: '続ける',
  answer: '答える',
  savedCount: { one: '回答を{n}件保存しました。', other: '回答を{n}件保存しました。' },
  stopWeekly: '週のふり返りの提案をやめる',
  save: '保存',
  saveAsTask: '来週のタスクとして保存しますか？',
  saveTask: 'タスクを保存',
  taskCreated: '月曜日のタスクを作成しました。',
  scaleRange: '{lo}から{hi}まで',
  /**
   * 各セットの質問（順番どおり、interventions.md §d の文言）。位置で質問を識別します。
   * {why}、{n}、{accion} は表示時に置き換えられます。
   */
  questions: {
    open: [
      { text: '今日これだけやれば「いい一日だった」と思えることは何ですか？', options: [] },
      { text: '今日うまくいかなくなりそうなことは何ですか？ そうなったらどうしますか？', options: [] },
    ],
    close: [
      { text: '今日あったことで、覚えておきたいことは何ですか？', options: [] },
      { text: '今日うまくいったことをひとつ。そして、何がそれをうまくいかせたか。', options: [] },
      { text: '明日に持ち越すことは何ですか？ 具体的に書いてください（「;」で区切るとタスクになります）。', options: [] },
    ],
    weekly: [
      { text: '一週間を読み返して、くり返し出てくることは何ですか？', options: [] },
      { text: '今週うまくいったことは何ですか？', options: [] },
      { text: 'うまくいかなかったとき、何がじゃまをしましたか？', options: [] },
      { text: '来週、具体的に何をひとつ変えてみますか？', options: [] },
      { text: '環境に加えた変化は、今も続いていますか？', options: ['はい', '一部は', 'いいえ', '変えたものはない'] },
      { text: '進行中の目標は、今も続ける価値がありますか？', options: ['はい', '迷っている', 'もう合わないものもある'] },
    ],
    goalReview: [
      { text: '大事な理由として「{why}」と書きました。今もそうですか？', options: ['今も大事', '前ほどではない', 'もう大事ではない'] },
      { text: '直近4週間の記録：{n}件。この記録の仕方を続けますか？', options: ['はい', '減らす', '増やす', '別のやり方で'] },
      { text: '今、これに必要な時間とエネルギーがありますか？', options: ['はい', 'ときどき', 'いいえ'] },
      { text: '生活の流れや環境で、これに影響する変化はありましたか？', options: [] },
      { text: '決めること', options: ['続ける', '頻度を調整する', '一時停止する', '終了する'] },
    ],
    srbai: [
      { text: '「{accion}」は、自動的にしていることだ。', options: [] },
      { text: '「{accion}」は、思い出さなくてもしていることだ。', options: [] },
      { text: '「{accion}」は、考えずにしていることだ。', options: [] },
      { text: '「{accion}」は、気づく前にやり始めていることだ。', options: [] },
    ],
  },
};
