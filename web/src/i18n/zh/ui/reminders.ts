import type { Messages } from '../..';

/** 提醒。 */
export const reminders: Messages['L']['reminders'] = {
  todayAt: '今天 {time}',
  dateAt: '{date} {time}',
  shownTwice: '已显示 2 次',
  closed: '已关闭。',
  done: '完成',
  optionsOf: '{title} 的选项',
  new: '新建',
  emptyHint: '提醒会在打开应用时以及应用开着时检查。一条已经显示过两次的提醒，会请你重新看看它，而不是一再催促。',
  next: '下一步',
  whenHelp: '明天 9:00 · 周一 18:30 · 15/12 10:00 · +2h',
  repeatHelp: '留空表示不重复。',
  save: '保存',
  menu: ['关闭（已完成）', '稍后提醒…', '重新安排…', '更改重复…', '删除'],
  delete: '删除',
  notifNote: '没有服务器，Remanso 只能在打开时（或已安装且最近在后台运行时）发出通知。提醒会在打开应用时检查，没有任何事会被标记为未完成。',
  notifAllow: '允许浏览器通知',
  notifGranted: '已允许浏览器通知。',
  reviewHint: '这条提醒已经显示过两次了。它还有意义吗？你可以重新安排时间、更改重复方式或关闭它。',
  notifDenied: '浏览器通知已在网站权限中被屏蔽。',
};
