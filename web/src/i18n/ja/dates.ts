/**
 * 日付：名前、書式テンプレート、日付を入力するときに受け付ける語。
 * テンプレート：{wd} 曜日、{wds} 曜日（短）、{d} 日、{m} 月（数字）、
 * {month} 月の名前、{ms} 月の名前（短）、{y} 年。
 */
import type { Messages } from '..';

export const DATES: Messages['DATES'] = {
  weekdays: ['月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日', '日曜日'],
  weekdaysShort: ['月', '火', '水', '木', '金', '土', '日'],
  weekdaysInitial: ['月', '火', '水', '木', '金', '土', '日'],
  months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  monthsShort: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
  fmtLong: '{y}年{m}月{d}日 {wd}',
  fmtShort: '{y}年{m}月{d}日（{wds}）',
  fmtCompact: '{m}月{d}日',
  fmtCompactYear: '{y}年{m}月{d}日',
  /** 月と年（カレンダーの見出し）。 */
  fmtMonthYear: '{y}年{m}月',
  today: '今日',
  yesterday: '昨日',
  tomorrow: '明日',
  daysAgo: { one: '{n}日前', other: '{n}日前' },
  weeksAgo: { one: '{n}週間前', other: '{n}週間前' },
  monthsAgo: { one: '{n}か月前', other: '{n}か月前' },
  yearsAgo: { one: '{n}年前', other: '{n}年前' },
  inDays: { one: '{n}日後', other: '{n}日後' },
  inWeeks: { one: '{n}週間後', other: '{n}週間後' },
  /** 日付として入力できる語（小文字）。スペイン語の語も常に受け付けます。 */
  input: {
    none: ['なし', '未定', '日付なし', '-'],
    today: ['今日', 'きょう'],
    tomorrow: ['明日', 'あした', 'あす'],
    dayAfter: ['明後日', 'あさって'],
    nextWeek: ['来週', 'らいしゅう'],
    /** 各曜日（月曜から日曜）の別の書き方。上の名前に加えて。 */
    weekdays: [['月曜', 'げつ'], ['火曜', 'か'], ['水曜', 'すい'], ['木曜', 'もく'], ['金曜', 'きん'], ['土曜', 'ど'], ['日曜', 'にち']],
  },
  /** 日付入力欄の下に出るヒント。 */
  inputHelp: '明日, 月, +3, 20, 15/12',
};
