import type { Messages } from '../..';

/** 今天。 */
export const today: Messages['L']['today'] = {
  write: '写日记',
  lastEntry: '最近一篇：{when}',
  dueToday: '今天 {time}',
  reminderClosed: '提醒已关闭。',
  done: '完成',
  andMore: '还有 {n} 项',
  actionDone: '{name}。今天已做；点按标记为没做',
  actionNotDone: '{name}。已标记为没做；点按清除记录',
  actionBlank: '{name}。今天未记录；点按标记为已做',
  activeGoals: { one: '{n} 个进行中的目标', other: '{n} 个进行中的目标' },
  goalsDue: '{n} 个可以回顾',
  impulsesWeek: { one: '最近 7 天有 {n} 次冲动发作', other: '最近 7 天有 {n} 次冲动发作' },
  weeklyAvailable: '可以进行每周回顾',
  supportNever: '知道了。它不会再出现；链接保留在“更多”中。',
  shortcuts: '快捷入口',
  shortcutImpulses: '冲动',
  shortcutSounds: '声音',
  shortcutTasks: '任务',
  shortcutReview: '回顾',
  shortcutNotebooks: '笔记本',
  gotIt: '知道了',
};
