import type { Messages } from '../..';

/** 声音。 */
export const sounds: Messages['L']['sounds'] = {
  title: '声音',
  tabsLabel: '类型',
  usesLabel: '用途',
  uses: {
    write: '写作',
    calm: '平静下来',
    sleep: '睡眠',
    meditate: '冥想',
  },
  families: {
    rain: '雨声',
    nature: '自然',
    noise: '持续噪声',
  },
  /** 合成的环境声，按 id。 */
  sounds: {
    rain_soft: { name: '细雨', desc: '细密的雨滴和持续的底声，就像窗外一个下雨的午后。' },
    rain_heavy: { name: '大雨', desc: '更密、更低沉；更能盖住周围的杂音。' },
    storm: { name: '远处的雷雨', desc: '大雨中不时有远处的雷声。' },
    waves: { name: '海浪', desc: '海浪涌来又退去，每一道都略有不同。' },
    wind: { name: '风', desc: '风慢慢起落，没有突然的阵风。' },
    stream: { name: '溪流', desc: '水在石间流淌，灵动而均匀。' },
    fire: { name: '壁炉火声', desc: '低沉的底声，偶尔有柴火的噼啪声。' },
    brown: { name: '棕噪声', desc: '低沉圆润，像远处的飞机。最不容易让人疲劳。' },
    pink: { name: '粉噪声', desc: '均衡，类似远处的瀑布。' },
    grey: { name: '灰噪声', desc: '经过调整，让人耳听来各个频率一样响。' },
    white: { name: '白噪声', desc: '所有频率强度相同；更尖、更有存在感。' },
  },
  /** 音乐曲目，按 id。 */
  tracks: {
    'pagina-en-blanco': { title: '空白的一页', desc: '毛毡钢琴和 Rhodes 电钢琴，铺在缓慢柔和的律动上；没有任何抢夺注意力的东西。' },
    orilla: { title: '岸边', desc: '绵长的弦乐和充满空气感的钢琴，没有节奏；安静而温暖。' },
    'bajo-la-manta': { title: '毯子底下', desc: '低沉温暖的铺底，变化非常缓慢；没有旋律，也没有节奏。' },
    'cuerdas-de-nailon': { title: '尼龙弦', desc: '以简单指法拨奏的尼龙弦吉他，配上低音提琴和远处的鼓刷；规律而亲近。' },
    'tarde-de-domingo': { title: '周日午后', desc: '毛毡钢琴独奏，缓慢的琶音，乐句之间留有大量静默；温暖而不煽情。' },
    'marea-baja': { title: '退潮', desc: '温暖的铺底配上缓慢而低沉的律动，像心跳；催眠般地持续。' },
    templo: { title: '寺庙', desc: '坦布拉琴的持续音，偶尔响起的颂钵，以及长长的静默；干净而安详。' },
    quietud: { title: '静止', desc: '一个持续的长音，泛音缓缓流动，远处一声锣响；几乎什么都没有发生。' },
  },
  /** 距离自动关闭的时间：“28 min”“1 h 05 min”“不到一分钟”。 */
  remainingLessThanMinute: '不到一分钟',
  remainingMinutes: '{m} min',
  remainingHours: '{h} h',
  remainingHoursMinutes: '{h} h {m} min',
  timerMinutes: '{m} min',
  trackPlay: '播放 {title}',
  trackPause: '暂停 {title}',
  trackDesc: '{desc} · {duration}',
  unsavedAnnounce: '已从这台设备移除。',
  savedAnnounce: '已保存到这台设备。',
  saveFailed: '无法保存。',
  miniPaused: '已暂停 · {time}',
  miniEnds: '{time} · {t} 后关闭',
  albumMusic: '音乐',
  albumSounds: '声音',
};
