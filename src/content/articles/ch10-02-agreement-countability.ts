import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-agreement-countability',
  slug: 'agreement-countability',
  title: '数の一致と可算・不可算',
  summary: 'each / every / a number of / information。1問の差がつく「数」のルール。',
  rewardId: 'reward-agreement-countability',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「Each of the employees ___ a laptop.」…has と have で迷いました。' },
          { speakerId: 'tsukino', text: '主語は Each なので単数、has が正解です。employees につられないことが大事なんです。' },
          { speakerId: 'student', text: '近くの名詞にだまされるんですね。' },
          { speakerId: 'tsukino', text: '990点を取る人は、こういう「数」の問題を絶対に落としません。ルールをまとめましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '主語と動詞の数の一致', level: 2 },
      {
        type: 'table',
        headers: ['主語', '動詞', '例'],
        rows: [
          ['each / every + 単数名詞', '単数', 'Every employee has a locker.'],
          ['each of the + 複数名詞', '単数', 'Each of the rooms has a view.'],
          ['a number of + 複数名詞（多くの）', '複数', 'A number of customers have complained.'],
          ['the number of + 複数名詞（〜の数）', '単数', 'The number of visitors is increasing.'],
          ['A as well as B / A with B', 'A に合わせる', 'The manager, as well as the staff, is here.'],
          ['either A or B / neither A nor B', 'B（近いほう）に合わせる', 'Neither the manager nor the assistants were there.'],
        ],
      },
      { type: 'heading', text: '数えられない名詞（TOEIC 頻出）', level: 2 },
      {
        type: 'list',
        items: [
          'information, advice, equipment, furniture, baggage / luggage, merchandise, feedback, research',
          'a / an をつけず、複数形の -s もつけない。',
          '「たくさんの」は much / a great deal of / a large amount of（many は使わない）。',
          '数えるときは a piece of information / an item of furniture。',
        ],
      },
      {
        type: 'term',
        term: 'little と few',
        description: 'little は数えられない名詞に、few は数えられる名詞の複数形に使う。a little advice / a few suggestions。',
      },
    ],
    examples: [
      { type: 'text', text: '数に注意して読みましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Each of the participants receives a certificate.', ja: '参加者一人ひとりが修了証を受け取る。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'A number of applicants have already been interviewed.', ja: '多くの応募者がすでに面接を受けた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The new equipment was delivered this morning.', ja: '新しい機器が今朝届いた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Could you give me some advice on the presentation?', ja: '発表について助言をいただけますか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'each / every は単数扱い。each of the + 複数名詞も単数。',
          'a number of は複数、the number of は単数。',
          'either / neither … or / nor は近いほうの名詞に合わせる。',
          'information / equipment / advice / furniture は数えられない。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Each of the new employees ___ required to attend the orientation.',
        choices: ['are', 'is', 'be', 'were'],
        answerIndex: 1,
        explanation: '主語は Each なので単数。is です。',
      },
      {
        id: 'q2',
        prompt: 'The number of online orders ___ doubled since last year.',
        choices: ['have', 'has', 'are', 'were'],
        answerIndex: 1,
        explanation: 'the number of は「〜の数」で単数扱い。has です。',
      },
      {
        id: 'q3',
        prompt: 'For more ___, please visit our website.',
        choices: ['information', 'informations', 'an information', 'informative'],
        answerIndex: 0,
        explanation: 'information は数えられない名詞なので -s も an もつけません。',
      },
      {
        id: 'q4',
        prompt: 'Neither the director nor the board members ___ aware of the problem.',
        choices: ['was', 'is', 'were', 'has been'],
        answerIndex: 2,
        explanation: 'neither A nor B は B に合わせる。the board members は複数なので were です。',
      },
      {
        id: 'q5',
        prompt: 'We received a large ___ of feedback from customers.',
        choices: ['number', 'amount', 'many', 'few'],
        answerIndex: 1,
        explanation: 'feedback は数えられないので a large amount of。number は数えられる名詞に使います。',
      },
    ],
  },
};
