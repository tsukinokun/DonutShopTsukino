import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-conjunction',
  slug: 'conjunction',
  title: '接続詞',
  summary: '文と文をつなぐ、when / if / because / that のはたらき。',
  rewardId: 'reward-conjunction',
  sections: {
    intro: [
      {
        type: 'text',
        text: '接続詞は、文と文をつなぐ「じょうぎ」のような言葉です。ドーナツ屋でも「お客さんが来たら」「雨だから」「甘いと」と、二つの文をつなぐときに使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'よく出る接続詞を4つおぼえましょう。時をつなぐ when、条件をつなぐ if、理由をつなぐ because、中身をつなぐ that です。表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['接続詞', '意味', 'つなぐ関係', '例'],
        rows: [
          ['when', '〜するとき', '時', 'When you come, ...'],
          ['if', '〜なら（ば）', '条件', 'If you like it, ...'],
          ['because', '〜なので', '理由', '... because it is sweet.'],
          ['that', '（中身をつなぐ）', '名詞節', 'I think that ...'],
        ],
      },
      {
        type: 'heading',
        text: 'こんなときに使います',
        level: 2,
      },
      {
        type: 'list',
        items: [
          'When the shop opens, I bake. のように、時をつなぐ。',
          'If you are hungry, eat one. のように、条件をつなぐ。',
          'I am happy because you came. のように、理由をつなぐ。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（時）' },
      { type: 'example', en: 'When you come, I bake.', ja: 'あなたが来るとき、わたしは焼きます。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（理由）' },
      { type: 'example', en: 'I am happy because you came.', ja: 'あなたが来てくれたのでうれしいです。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（条件）' },
      { type: 'example', en: 'If you like it, eat one.', ja: '気に入ったら一つ食べて。', speakable: true, speaker: 'tsukino' },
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
          'when は「〜するとき」（時）、if は「〜なら」（条件）。',
          'because は「〜なので」（理由）。',
          'that は文の中身をつなぐ。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「あなたが来るとき」を英訳すると？',
        choices: ['If you come', 'When you come', 'Because you come', 'That you come'],
        answerIndex: 1,
        explanation: '時をつなぐのは when です。',
      },
      {
        id: 'q2',
        prompt: '「気に入ったら」を英訳すると？',
        choices: ['When you like it', 'If you like it', 'Because you like it', 'That you like it'],
        answerIndex: 1,
        explanation: '条件をつなぐのは if です。',
      },
      {
        id: 'q3',
        prompt: '「甘いので」を英訳すると？',
        choices: ['when it is sweet', 'if it is sweet', 'because it is sweet', 'that it is sweet'],
        answerIndex: 2,
        explanation: '理由をつなぐのは because です。',
      },
      {
        id: 'q4',
        prompt: '「わたしは〜だと思います」をつなぐ接続詞は？',
        choices: ['when', 'if', 'because', 'that'],
        answerIndex: 3,
        explanation: '中身をつなぐのは that です（I think that ...）。',
      },
    ],
  },
};
