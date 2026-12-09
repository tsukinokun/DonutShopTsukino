import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-subjunctive',
  slug: 'subjunctive',
  title: '仮定法',
  summary: '「もし〜だったら」を表す、If I were 〜 の世界。',
  rewardId: 'reward-subjunctive',
  sections: {
    intro: [
      {
        type: 'text',
        text: '仮定法は「もし〜だったら（でも現実はちがう）」という、想像の世界を表す形です。ドーナツ屋でも「もしわたしが客さんだったら、このドーナツを買うのに」のような願いや想像に使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '仮定法では、be動詞は主語にかかわらず were を使います。よく出るのが「If I were 〜」です。また、動詞は過去形に見えますが、意味は「今の反事実」を表します。表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['形', '意味', '例'],
        rows: [
          ['If I were ...', 'もしわたしが〜なら（現実はちがう）', 'If I were you, ...'],
          ['If he were ...', 'もし彼が〜なら', 'If he were here, ...'],
          ['I would ...', '〜するだろう（仮の話）', 'I would buy it.'],
        ],
      },
      {
        type: 'heading',
        text: '形のポイント',
        level: 2,
      },
      {
        type: 'list',
        items: [
          'be動詞は were を使う（I were / he were など）。',
          'would / could を使って「仮の結果」を言う。',
          '「現実ではない」ことを表すのが仮定法。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（想像）' },
      { type: 'example', en: 'If I were you, I would eat it.', ja: 'もしわたしがあなたなら、食べますね。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（願い）' },
      { type: 'example', en: 'If he were here, he would smile.', ja: 'もし彼がここにいたら、笑うでしょうに。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（夢）' },
      { type: 'example', en: 'I would buy this donut.', ja: 'わたしはこのドーナツを買うでしょう。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      {
        type: 'text',
        text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問正解で銅のドーナツがもらえます。',
      },
    ],
    summary: [
      {
        type: 'text',
        text: 'この記事でおぼえたことを、項目ごとにおさらいしましょう。',
      },
      {
        type: 'list',
        items: [
          '仮定法は「もし〜なら（現実はちがう）」を表す。',
          'be動詞は were を使う（If I were 〜）。',
          '結果は would / could を使う。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「もしわたしがあなたなら」を英訳すると？',
        choices: ['If I was you,', 'If I were you,', 'If I am you,', 'If I be you,'],
        answerIndex: 1,
        explanation: '仮定法の be動詞は were です。',
      },
      {
        id: 'q2',
        prompt: '「もし彼がここにいたら」を英訳すると？',
        choices: ['If he was here,', 'If he is here,', 'If he were here,', 'If he be here,'],
        answerIndex: 2,
        explanation: '三人称でも仮定法は were を使います。',
      },
      {
        id: 'q3',
        prompt: '仮定法の結果を表すのに使うのは？',
        choices: ['will', 'would', 'do', 'does'],
        answerIndex: 1,
        explanation: '仮の結果は would を使います。',
      },
      {
        id: 'q4',
        prompt: '仮定法が表すのはどれ？',
        choices: ['現実のこと', '過去の事実', '現実ではない想像', '未来の予定'],
        answerIndex: 2,
        explanation: '仮定法は「現実ではない」ことを表します。',
      },
    ],
  },
};
