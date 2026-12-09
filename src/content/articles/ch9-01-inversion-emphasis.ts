import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-inversion-emphasis',
  slug: 'inversion-emphasis',
  title: '倒置・強調構文',
  summary: 'Not only did he … / It was … that …。語順が変わる上級文法を読みこなす。',
  rewardId: 'reward-inversion-emphasis',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「Never have I seen …」って、have が主語の前にあって変な文に見えます。' },
          { speakerId: 'tsukino', text: 'それは「倒置」です。否定の言葉を文の頭に出して強めると、うしろが疑問文の語順になるんです。' },
          { speakerId: 'student', text: 'わざと語順を変えているんですね。' },
          { speakerId: 'tsukino', text: 'はい。860点を目指すなら、倒置と強調構文はしっかり押さえておきましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '否定・制限の言葉が前に出る倒置', level: 2 },
      {
        type: 'table',
        headers: ['文頭の言葉', '形', '例'],
        rows: [
          ['Never / Rarely / Seldom', '否定語 + 助動詞 + S + V', 'Rarely does she miss a deadline.'],
          ['Not only', 'Not only + 助動詞 + S + V, but also ...', 'Not only did he finish early, but he also helped others.'],
          ['Only after / Only when', 'Only ... + 助動詞 + S + V', 'Only after the meeting did we notice the mistake.'],
          ['No sooner', 'No sooner had S + 過去分詞 than ...', 'No sooner had I arrived than it started raining.'],
        ],
      },
      { type: 'heading', text: 'ほかの倒置', level: 2 },
      {
        type: 'list',
        items: [
          'if の省略：Should you have any questions, please call us.（= If you should have …）',
          '補語が前に出る：Enclosed is a copy of the contract.（同封したのは契約書の写しです）',
          'so / neither：I like it. — So do I. / I don\'t. — Neither do I.',
        ],
      },
      {
        type: 'term',
        term: '強調構文 It is ... that ...',
        description: '強めたい部分を It is / was と that ではさむ。It was Ms. Lee that found the error.（ミスを見つけたのはリーさんだった）',
      },
    ],
    examples: [
      { type: 'text', text: '語順に注意して読みましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Never have we received so many orders in one day.', ja: '1日にこれほど多くの注文を受けたことはない。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Should you need further information, please contact our office.', ja: 'さらに情報が必要でしたら、事務所までご連絡ください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Enclosed is the revised price list.', ja: '同封しましたのは改訂価格表です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'It was the design team that suggested the new logo.', ja: '新しいロゴを提案したのはデザインチームだった。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'Never / Rarely / Not only / Only after が文頭に出ると、うしろは疑問文の語順。',
          'Should you … は If you should … の倒置。ビジネス文書の定番。',
          'Enclosed is … / Attached is … は補語が前に出た倒置。',
          '強調構文は It is / was ＋ 強めたい語 ＋ that …。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Rarely ___ the CEO visit the branch offices.',
        choices: ['do', 'does', 'is', 'has'],
        answerIndex: 1,
        explanation: 'Rarely が文頭に来ると疑問文の語順。主語 the CEO は単数で、visit は原形なので does です。',
      },
      {
        id: 'q2',
        prompt: '___ you have any questions, please do not hesitate to contact us.',
        choices: ['Should', 'Would', 'Unless', 'Had'],
        answerIndex: 0,
        explanation: 'If you should have … の if を省略した倒置 Should you have … です。',
      },
      {
        id: 'q3',
        prompt: 'Not only ___ the project on time, but she also stayed under budget.',
        choices: ['she finished', 'did she finish', 'she did finish', 'finished she'],
        answerIndex: 1,
        explanation: 'Not only が文頭なので倒置。did she finish です。',
      },
      {
        id: 'q4',
        prompt: '強調構文になっている文は？',
        choices: [
          'It is important that we finish today.',
          'It was in Paris that the two companies signed the deal.',
          'It is raining outside.',
          'It was a long meeting.',
        ],
        answerIndex: 1,
        explanation: 'in Paris を It was と that ではさんで強めています。1つ目は形式主語の文です。',
      },
    ],
  },
};
