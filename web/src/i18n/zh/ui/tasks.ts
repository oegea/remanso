import type { Messages } from '../..';

/** 任务、项目与重复。 */
export const tasks: Messages['L']['tasks'] = {
  /** 重复方式的描述（src/domain/recurrence.ts）。 */
  recur: {
    daily: '每天',
    workdays: '工作日',
    everyDays: { one: '每天', other: '每{n}天' },
    everyWeeks: { one: '每周', other: '每{n}周' },
    everyMonths: { one: '每月', other: '每{n}个月' },
    monthlyDay: '每月{d}日',
  },
  /** 未完成就关闭任务时，追加到备注中（按此保存）。 */
  closedNote: '已关闭：{note}',

  // ---- 列表
  newProject: '项目',
  newTask: '任务',
  nothingThatDay: '那天没有安排。',
  projectCounts: '{open} 个未完成 · {done} 个已完成',
  archivedSuffix: ' · 已归档',
  create: '创建',

  // ---- 新任务
  cancel: '取消',
  add: '添加',
  chipToday: '今天',
  chipTomorrow: '明天',
  chipNoDate: '无日期',
  chipOtherDay: '其他日期',
  whichDay: '哪一天',
  otherDayPlaceholder: '周一、+3、20、15/12',
  whenHelpDay: '将出现在 {date}。',

  // ---- 项目
  save: '保存',
  delete: '删除',
  deleteProjectTitle: '删除这个项目？',
  deleteProjectBody: '其中的任务会保留，只是不再属于任何项目。',

  // ---- 行
  weekdayDate: '{date} {wd}',
  pastDate: '{date}（{relative}）',
  plannedOn: '安排在 {when}',
  dueOn: '截止 {when}',
  postponedMeta: '已推迟 {n} 次',
  markDone: '标记为已完成',
  markPending: '标记为待办',
  open: '打开 {title}',
  highPriority: '高优先级',
  toTodayLabel: '{title}：移到今天',

  // ---- 日历
  prevMonth: '上个月',
  nextMonth: '下个月',
  calendar: '日历',
  dayWithTasks: { one: '{date}，{n} 个任务', other: '{date}，{n} 个任务' },

  // ---- 详情
  dateHelp: '今天、明天、周一、+3、20、15/12、无',
  priority: { high: '高', normal: '普通', low: '低' },
  priorityOptions: ['高', '普通', '低'],
  doneAnnounce: '已完成。',
  reopenedAnnounce: '已恢复为待办。',
  done: '完成',
  reopen: '重新打开',
  postpone: '推迟',
  reviewCalmly: '静下心来看看',
  statusDone: '已完成。{hint}',
  statusDropped: '未完成就关闭了。{hint}',
  noDay: '无日期',
  noDue: '无',
  noRepeat: '不重复',
  someProject: '项目',
  noProject: '无',
  postponed: { one: '已推迟 {n} 次', other: '已推迟 {n} 次' },
  postponedReview: { one: '已推迟 {n} 次。这个任务已经推迟了好几次。', other: '已推迟 {n} 次。这个任务已经推迟了好几次。' },
  reviewOffer: '这个任务已经推迟了好几次。',
  notes: '备注',
  saving: '正在保存…',
  saved: '已保存',
  notesHelp: '你在这里做的修改都会自动保存；“关闭”不会撤销任何内容。',
  deleteSubtask: '删除子任务',
  dropTask: '不做了，关闭',
  close: '关闭',
  withoutProject: '无项目',
  deleteTaskTitle: '删除这个任务？',

  // ---- 回顾推迟的任务
  back: '返回',
  pickDay: '选择日期',
  leaveAsIs: '保持原样',
  stillMatters: '它仍然重要。',
  unclearIfMatters: '还不确定它是否重要：之后再看一次。',
  firstStep: '第一步：{text}',
  /** 为障碍新建的任务标题（按此保存）。 */
  resolveTask: '解决：{text}',
  obstacle: '要解决的障碍：{text}',
  reviewDayHelp: '明天、周一、+3、20',
  newDay: '新日期：{date}',
  /** 追加到任务备注中（按此保存）。 */
  nextTimeNote: '下一次会有所不同：{text}',
  willDiffer: '会有所不同：{text}',
};
