/** 文言：sounds。 */
import type { Messages } from '../..';

export const sounds: Messages['L']['sounds'] = {
  title: 'サウンド',
  tabsLabel: '種類',
  usesLabel: '用途',
  uses: {
    write: '書く',
    calm: '落ち着く',
    sleep: '眠る',
    meditate: '瞑想',
  },
  families: {
    rain: '雨',
    nature: '自然',
    noise: 'ノイズ',
  },
  /** 合成した環境音（id ごと）。 */
  sounds: {
    rain_soft: { name: 'やさしい雨', desc: '細かな雨粒と一定の音。窓の外で雨が降る午後のように。' },
    rain_heavy: { name: '強い雨', desc: 'より密で低い音。まわりの物音をよく隠します。' },
    storm: { name: '遠くの雷雨', desc: '強い雨と、ときおり遠くで鳴る雷。' },
    waves: { name: '波', desc: '寄せては返す波。ひとつひとつが少しずつ違います。' },
    wind: { name: '風', desc: 'ゆっくり強まり弱まる風。急な突風はありません。' },
    stream: { name: '小川', desc: '石のあいだを流れる水。生き生きとしていながら一定です。' },
    fire: { name: '暖炉の火', desc: '低い音を背景に、ときおり薪がはぜます。' },
    brown: { name: 'ブラウンノイズ', desc: '低くまるい音。遠くの飛行機のよう。いちばん疲れにくい音です。' },
    pink: { name: 'ピンクノイズ', desc: 'バランスのとれた音。遠くの滝に似ています。' },
    grey: { name: 'グレーノイズ', desc: '耳にはどの周波数も同じ大きさに聞こえるよう調整した音。' },
    white: { name: 'ホワイトノイズ', desc: 'すべての周波数が均等。高めで存在感があります。' },
  },
  /** 音楽トラック（id ごと）。 */
  tracks: {
    'pagina-en-blanco': { title: '白紙のページ', desc: 'フェルトピアノとローズが、ゆっくりやわらかな拍の上に。注意を引くものは何もありません。' },
    orilla: { title: '岸辺', desc: '長く伸びる弦と、余白の多いピアノ。リズムはなく、静かで温かい。' },
    'bajo-la-manta': { title: '毛布の中で', desc: '低く温かい音の層が、とてもゆっくり移ろいます。メロディーもリズムもありません。' },
    'cuerdas-de-nailon': { title: 'ナイロン弦', desc: 'シンプルなパターンで爪弾くナイロン弦ギター、コントラバス、遠くのブラシ。一定で親しみのある音。' },
    'tarde-de-domingo': { title: '日曜の午後', desc: 'フェルトピアノのソロ。ゆっくりしたアルペジオと、フレーズのあいだの長い静けさ。温かく、大げさなところはありません。' },
    'marea-baja': { title: '引き潮', desc: '温かな音の層に、ゆっくりこもった拍。鼓動のように、催眠的で一定です。' },
    templo: { title: '寺', desc: 'タンプーラのドローン、ときおり鳴る鉢、長い静寂。乾いていて、穏やかです。' },
    quietud: { title: '静けさ', desc: 'ひとつだけ伸び続けるドローンに、ゆっくり動く倍音と遠くの銅鑼。ほとんど何も起こりません。' },
  },
  /** 停止までの時間：「28分」「1時間05分」「1分未満」。 */
  remainingLessThanMinute: '1分未満',
  remainingMinutes: '{m}分',
  remainingHours: '{h}時間',
  remainingHoursMinutes: '{h}時間{m}分',
  timerMinutes: '{m}分',
  trackPlay: '{title}を再生',
  trackPause: '{title}を一時停止',
  trackDesc: '{desc} · {duration}',
  unsavedAnnounce: 'この端末から削除しました。',
  savedAnnounce: 'この端末に保存しました。',
  saveFailed: '保存できませんでした。',
  miniPaused: '一時停止中 · {time}',
  miniEnds: '{time} · {t}後に停止',
  albumMusic: '音楽',
  albumSounds: 'サウンド',
};
