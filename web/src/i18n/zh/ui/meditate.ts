import type { Messages } from '../..';

/** 冥想。 */
export const meditate: Messages['L']['meditate'] = {
  title: '冥想',
  // 练习过程中屏幕上显示的文字。引导语音仍是西班牙语（voice-lines.json）；
  // 对不懂西班牙语的人来说，这些文字就是字幕。每句话都对应其音频的 id。
  intentions: {
    intention_1: '想一个你希望他今天一切顺利的人。和这份祝愿待一会儿。',
    intention_2: '回想这几天里一件小小的好事：一次谈话，一段晒太阳的时光，一道你喜欢的菜。',
    intention_3: '祝愿自己在这段时间里平静一些，不对自己提任何要求。',
    intention_4: '想一件今天让你感激的事，再小也没关系，让它停留片刻。',
    intention_5: '祝愿今天会遇到的人都好好的。仅此而已。',
    intention_6: '允许自己在这几分钟里什么有用的事都不做。',
    intention_7: '想想你今天为什么坐下来。想要一段平静的时光，就已经足够了。',
    intention_8: '这几分钟里，没有什么要解决，也没有什么要达成。只需要在这里。',
  },
  reminders: {
    reminder_1: '如果发现思绪飘走了，没关系。温和地回到呼吸上。',
    reminder_2: '念头来来去去。不必推开它们，也不必跟着走；看着它们经过就好。',
    reminder_3: '不要试图让脑子一片空白。只是观察，然后回到气息上。',
    reminder_4: '如果出现某种感觉、某个声音或某个想法，让它在那里，然后回来。',
    reminder_5: '每一次回来，就是练习本身。回来不是失败。',
    reminder_6: '放松脸、肩膀和双手。然后继续留意呼吸。',
    reminder_7: '如果感到困倦或沉重，把背稍微挺直一点，让注意力清醒一些。',
    reminder_8: '如果感到急躁或不安，放松肩膀，让注意力落得更柔和一些。',
    reminder_9: '时不时地留意一下，自己是否还和支点在一起。如果没有，就回来。',
    reminder_10: '注意力是轻轻落下，而不是用力抓住。如果在用力，就松一点。',
    reminder_11: '让这一次呼吸成为第一次。',
  },
  /** 身体部分的不同版本：标题和语句（同一句录音在不同版本中显示可能不同）。 */
  bodies: {
    settle: {
      title: '安顿下来',
      lines: {
        settle: '闭上眼睛。自然地呼吸，感受坐着的身体：落在座位上的重量，踩在地上的双脚，双手放在哪里就在哪里。',
        settle_feet: '双脚踩在地上。',
        scan_2: '双腿：哪里有支撑，哪里没有。',
        scan_3: '臀部和后背，不做任何调整。',
        settle_hands: '双手，放在哪里就在哪里。',
        scan_5: '肩膀和脖子。',
        scan_6: '脸。还有整个身体，坐着，呼吸着。',
      },
    },
    scan: {
      title: '身体扫描',
      lines: {
        scan: '闭上眼睛，自然地呼吸。我们慢慢地从脚到脸走一遍身体，只是留意那里有什么。',
        scan_1: '把注意力带到双脚：它们的重量，和地面或鞋子的接触。',
        scan_2: '往上到双腿。留意哪里有支撑，哪里没有。',
        scan_3: '坐在座位上的臀部，还有后背。感受支撑，不做任何调整。',
        scan_4: '双手，放在哪里就在哪里。它们的温度，它们的重量。',
        scan_5: '肩膀和脖子。如果有紧绷，只是观察它。',
        scan_6: '脸：额头、眼睛、下颌。如果它们想放松，就让它们放松。',
      },
    },
    sounds: {
      title: '声音',
      lines: {
        sounds: '闭上眼睛。让周围的声音传过来，近的、远的，不去寻找，也不给它们命名。',
        sounds_step: '声音自己出现，又自己消失。',
      },
    },
    posture: {
      title: '一点一点调整坐姿',
      lines: {
        posture: '闭上眼睛。我们从下往上调整坐姿，尽量少动，让身体能毫不费力地保持静止。',
        posture_1: '双脚和座位。',
        posture_2: '后背：挺直，但不僵硬。',
        posture_3: '双手，放在舒服的地方。',
        posture_4: '肩膀，远离耳朵。',
        posture_5: '头和脸。',
      },
    },
    weight: {
      title: '重量与支撑',
      lines: {
        weight: '闭上眼睛。只感受身体的重量和承托它的东西，就像一座山，不需要做任何事就能稳稳地立着。',
        weight_support: '身体落在哪里。',
        weight_still: '这份重量带来的安静。',
      },
    },
    breath_body: {
      title: '全身的呼吸',
      lines: {
        breath_body: '闭上眼睛。感受整个身体随着气息轻轻起伏，幅度很小，不需要刻意深呼吸。',
        breath_body_step: '吸气时身体微微舒展，呼气时又松下来。',
      },
    },
  },
  /** 主体部分的支点，按其语句的 id。 */
  focuses: {
    breath_nose: '现在把注意力放在从鼻子进出的气息上。吸进来时清凉，呼出去时温热。这就是你的支点。',
    breath_belly: '现在把注意力放在腹部，吸气时升起，呼气时落下。不改变节奏。这就是你的支点。',
    breath_count: '现在把注意力放在呼吸上，每次呼气时数一下：一、二……数到十，再从头开始。如果数乱了，就从一开始，没关系。',
    breath_cycle: '跟随每一个完整的呼吸循环：气息进来，短暂停顿，出去，又一次停顿。不改变节奏。这就是你的支点。',
    breath_count_in: '每次开始吸气时倒着数：十、九……数到一，再回到十。如果数乱了，就从十重新开始。',
    gaze: '眼睛半睁，目光落在你前方一个静止的点上，略低于视线高度。当注意力飘走时，回到这个点上。',
    mind: '让念头出现又经过，就像不动的天空中飘过的云。不跟随，也不推开：看着它们来，看着它们走。',
  },
  phaseIntention: '开始',
  phaseDeepBreaths: '三次深呼吸',
  cueDeepBreaths: '圆圈出现后，随着它变大慢慢吸气，随着它缩小慢慢呼气。三次。',
  phaseBreath: '呼吸',
  phaseGaze: '凝视一个点',
  phaseMind: '观察心念',
  phaseOpenEyes: '结束',
  cueOpenEyes: '慢慢睁开眼睛。看看四周。准备好了，再跟着圆圈做三次呼吸。',
  phaseClosingBreaths: '三次呼吸',
  cueClosingBreaths: '圆圈变大时吸气，缩小时呼气。三次。',
  /** 结束时的感受（数据库中保存的是 2 到 -2 的数字）。 */
  feelings: {
    calmer: '更平静了',
    calmish: '稍微安定了一些',
    same: '和之前一样',
    restless: '有点不安',
    worse: '比之前更差',
  },
  feelingNone: '未填写',
  voiceFemale: '女声',
  voiceMale: '男声',
  voiceAria: '{name}，{desc}',
  backgroundNone: '无',
  totals: '{sessions} · {minutes}',
  sessionCount: { one: '{n} 次练习', other: '{n} 次练习' },
  minutesTotal: { one: '共 {n} 分钟', other: '共 {n} 分钟' },
  doneOf: '{done} / {planned}',
  doneOfSentence: '{done} / {planned}。',
  notes: '备注',
  save: '保存',
  deleteTitle: '删除这次练习？',
  deleteConfirm: '删除',
  yes: '是',
  no: '否',
  partOf: '第 {n} 部分，共 {total} 部分',
  saved: '练习已保存。',
};
