import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-past-irregular',
  slug: 'past-irregular',
  title: '過去形(不規則変化)',
  summary: 'ルールを守らない過去形。go→went、eat→ate のように変わる言葉。',
  rewardId: 'reward-past-irregular',
  sections: {
    intro: [
      {
        type: 'text',
        text: '過去形(不規則変化)は、-ed をつけてもできない、ルールを守らない過去形です。ドーナツ屋でも「行った go→went」「食べた eat→ate」のように、ことばごとに形が変わります。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '不規則変化に決まったルールはありません。ひとつひとつ形をおぼえるしかないのが正直なところです。よく出るものを表でおぼえましょう。',
      },
      {
        type: 'heading',
        text: 'よく出る不規則変化',
        level: 2,
      },
      {
        type: 'table',
        headers: ['原形', '過去形', '意味', '例'],
        rows: [
          ['go', 'went', '行く', 'I went to the shop.'],
          ['eat', 'ate', '食べる', 'He ate a donut.'],
          ['come', 'came', '来る', 'She came here.'],
          ['buy', 'bought', '買う', 'We bought donuts.'],
          ['make', 'made', '作る', 'They made donuts.'],
          ['see', 'saw', '見る', 'I saw you.'],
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
          'I went to the shop. のように、過去の行動を話す。',
          'He ate a donut. のように、不規則な過去形をそのまま使う。',
          'be動詞の過去形 was / were も、この仲間としておぼえる。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（昨日の出来事）' },
      { type: 'example', en: 'I went to the shop.', ja: 'わたしは店に行きました。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（お客さんの様子）' },
      { type: 'example', en: 'He ate a donut.', ja: '彼はドーナツを食べました。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（仕込み）' },
      { type: 'example', en: 'We made donuts.', ja: 'わたしたちはドーナツを作りました。', speakable: true, speaker: 'tsukino' },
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
          '不規則変化は -ed をつけず、形が変わる。',
          'go→went / eat→ate / come→came をおぼえる。',
          'be動詞の過去形 was / were も仲間。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'go の過去形は？',
        choices: ['goed', 'went', 'gone', 'goes'],
        answerIndex: 1,
        explanation: 'go の過去形は went です。',
      },
      {
        id: 'q2',
        prompt: 'eat の過去形は？',
        choices: ['eated', 'ate', 'eaten', 'eats'],
        answerIndex: 1,
        explanation: 'eat の過去形は ate です。',
      },
      {
        id: 'q3',
        prompt: '「わたしはドーナツを買いました」を英訳すると？',
        choices: ['I bought donuts.', 'I buyed donuts.', 'I buy donuts.', 'I buying donuts.'],
        answerIndex: 0,
        explanation: 'buy の過去形は bought です。',
      },
      {
        id: 'q4',
        prompt: 'make の過去形は？',
        choices: ['maked', 'made', 'maken', 'makes'],
        answerIndex: 1,
        explanation: 'make の過去形は made です。',
      },
    ],
  },
};
