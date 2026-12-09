import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-finance-accounting',
  slug: 'finance-accounting',
  title: 'お金・経理',
  summary: 'invoice, budget, revenue…。請求書や売上の話についていくことば。',
  rewardId: 'reward-finance-accounting',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '「invoice が届いていない」「budget を超えた」…。TOEIC ではお金の話もよく出ます。' },
          { speakerId: 'student', text: 'invoice って何ですか？' },
          { speakerId: 'tsukino', text: '「請求書」です。今日は経理や売上のことばを、ドーナツ屋の帳簿をイメージしながら覚えましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '請求・支払い', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['invoice / bill', '請求書'],
          ['payment', '支払い'],
          ['due', '支払い期限の（payment is due on ...）'],
          ['estimate / quote', '見積もり'],
          ['refund', '返金（する）'],
          ['charge', '料金・請求する'],
        ],
      },
      { type: 'heading', text: '会社のお金', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['budget', '予算'],
          ['revenue / sales', '収入・売上'],
          ['profit', '利益'],
          ['expense', '経費'],
          ['quarter', '四半期（3か月）'],
          ['figures', '数字・数値'],
        ],
      },
      {
        type: 'term',
        term: 'due',
        description: '「期限が来る」。The payment is due on May 31.（支払い期限は5月31日）。due to（〜が原因で・〜のせいで）と区別する。',
      },
    ],
    examples: [
      { type: 'text', text: 'お金の話の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Please pay the invoice within thirty days.', ja: '30日以内に請求書の支払いをお願いします。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The project went over budget by ten percent.', ja: 'その計画は予算を10パーセント超えた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Revenue rose sharply in the third quarter.', ja: '第3四半期に売上が急増した。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Could you send us an estimate for the repairs?', ja: '修理の見積もりを送っていただけますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'You will receive a full refund within a week.', ja: '1週間以内に全額返金されます。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '請求・支払い：invoice（請求書）, due（期限の）, estimate（見積もり）, refund（返金）。',
          '会社のお金：budget（予算）, revenue（売上）, profit（利益）, expense（経費）。',
          'quarter は「四半期」。the third quarter（第3四半期）。',
          'due（期限）と due to（〜が原因で）を区別する。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「請求書」を表す英語は？',
        choices: ['receipt', 'invoice', 'budget', 'estimate'],
        answerIndex: 1,
        explanation: 'invoice は請求書。receipt は領収書です。',
      },
      {
        id: 'q2',
        prompt: 'The rent payment is ___ on the first day of each month.',
        choices: ['due', 'debt', 'duty', 'dull'],
        answerIndex: 0,
        explanation: 'be due on で「〜が期限である」。',
      },
      {
        id: 'q3',
        prompt: 'Before we hire the contractor, let\'s ask for an ___.',
        choices: ['expense', 'estimate', 'invoice', 'profit'],
        answerIndex: 1,
        explanation: '依頼する前にもらうのは「見積もり」estimate です。',
      },
      {
        id: 'q4',
        prompt: '「第2四半期」は？',
        choices: ['the second quarter', 'the second half', 'the second term', 'the second period'],
        answerIndex: 0,
        explanation: '四半期は quarter。the second quarter です。',
      },
    ],
  },
};
