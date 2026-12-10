import type { Messages } from '../..';

/** 回顾。 */
export const review: Messages['L']['review'] = {
  noActiveGoalsState: '没有进行中的目标',
  noActiveGoals: '没有需要回顾的进行中目标。',
  noActionsState: '没有进行中的行动',
  noActions: '没有进行中的行动。',
  goalsDue: { one: '{n} 个目标可以回顾', other: '{n} 个目标可以回顾' },
  answersCount: { one: '{n} 个回答', other: '{n} 个回答' },
  whichAction: '哪个行动？',
  open: '打开',
  cancel: '取消',
  enableTitle: '开启这些问题：{kind}',
  noWhy: '（没有写下原因）',
  actionWeek: '{name}：本周 {done} / {target}；上周 {last}。',
  metricLine: '{name}：{value}',
  metricLineChange: '{name}：{value}（{change}）',
  noData: '本周没有行动或指标的数据。',
  goalPaused: '目标已暂停。历史会保留。',
  goalCloseHint: '要写明原因关闭它，请在目标详情中使用“关闭”。',
  goalAdjustHint: '在目标详情的“行动”标签页中调整频率。',
  stopHere: '到此为止',
  back: '返回',
  progress: '{n} / {total}',
  continue: '继续',
  answer: '回答',
  savedCount: { one: '已保存 {n} 个回答。', other: '已保存 {n} 个回答。' },
  stopWeekly: '不再提供每周回顾',
  save: '保存',
  saveAsTask: '存为下周的任务？',
  saveTask: '保存任务',
  taskCreated: '已为周一创建任务。',
  scaleRange: '从 {lo} 到 {hi}',
  /**
   * 每组问题，按顺序。位置用来识别问题：预置的问题以西班牙语保存，在未编辑前以当前语言显示。
   * `options`：选择题的选项。{why}、{n} 和 {accion} 在显示时替换。
   */
  questions: {
    open: [
      { text: '今天如果只做一件事就能让这一天值得，那会是什么？', options: [] },
      { text: '今天可能会有什么不顺？如果发生了，你会怎么做？', options: [] },
    ],
    close: [
      { text: '今天发生了什么你想记住的事？', options: [] },
      { text: '今天进展顺利的一件事，以及是什么让它顺利。', options: [] },
      { text: '明天还有什么要做？写得具体些（用“;”分隔可以创建多个任务）。', options: [] },
    ],
    weekly: [
      { text: '回看这一周，有什么在反复出现？', options: [] },
      { text: '这周什么做得有效？', options: [] },
      { text: '没做成的时候，是什么挡住了你？', options: [] },
      { text: '下周你想尝试哪个具体的改变？', options: [] },
      { text: '你对环境做的那些改变，还在吗？', options: ['还在', '有一些', '不在了', '我没有做过'] },
      { text: '你进行中的目标，还值得继续吗？', options: ['值得', '我不确定', '有的不值得了'] },
    ],
    goalReview: [
      { text: '你写过它对你重要，因为：“{why}”。现在还是这样吗？', options: ['仍然重要', '没以前那么重要', '不重要了'] },
      { text: '最近四周的记录：{n} 条。你想继续这样记录吗？', options: ['是', '少记一些', '多记一些', '换个方式'] },
      { text: '你现在有这件事所需要的时间和精力吗？', options: ['有', '时有时无', '没有'] },
      { text: '你的日常或环境有没有发生什么影响到它的变化？', options: [] },
      { text: '决定', options: ['保持', '调整频率', '暂停', '关闭'] },
    ],
    srbai: [
      { text: '“{accion}”是我会自动去做的事。', options: [] },
      { text: '“{accion}”是我不用刻意记着就会做的事。', options: [] },
      { text: '“{accion}”是我不假思索就会做的事。', options: [] },
      { text: '“{accion}”是我还没意识到就已经开始做的事。', options: [] },
    ],
  },
};
