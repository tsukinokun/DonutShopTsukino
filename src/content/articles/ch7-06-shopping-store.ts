import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-shopping-store',
  slug: 'shopping-store',
  title: '買い物・お店',
  summary: 'out of stock, warranty, exchange…。お店とお客さんのことば。',
  rewardId: 'reward-shopping-store',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '最後は、わたしたちのドーナツ屋さんにも関係する「お店」の言葉です。' },
          { speakerId: 'student', text: '「売り切れ」は sold out ですよね？' },
          { speakerId: 'tsukino', text: 'それも正解。TOEIC では out of stock（在庫切れ）もよく出ます。注文、配送、返品の流れで覚えましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '在庫・注文・配送', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['in stock / out of stock', '在庫あり / 在庫切れ'],
          ['inventory', '在庫（品）・棚卸し'],
          ['merchandise', '商品'],
          ['ship / shipment', '発送する / 発送品'],
          ['deliver / delivery', '配達する / 配達'],
          ['track an order', '注文を追跡する'],
        ],
      },
      { type: 'heading', text: '買い物・返品', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['discount / on sale', '割引 / セール中'],
          ['coupon / voucher', 'クーポン / 引換券'],
          ['exchange', '交換（する）'],
          ['return', '返品（する）'],
          ['warranty', '保証'],
          ['defective', '欠陥のある・不良品の'],
        ],
      },
      {
        type: 'term',
        term: 'out of stock',
        description: '在庫切れ。The item is currently out of stock.（その商品は現在在庫切れです）。back in stock（再入荷）もセットで覚える。',
      },
    ],
    examples: [
      { type: 'text', text: 'お店の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: "I'm sorry, that model is currently out of stock.", ja: '申し訳ありません、そのモデルは現在在庫切れです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'All winter merchandise is thirty percent off this week.', ja: '今週は冬物の商品すべてが30パーセント引きです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Your order will be shipped within two business days.', ja: 'ご注文は2営業日以内に発送されます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'You can exchange a defective item free of charge.', ja: '不良品は無料で交換できます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This printer comes with a two-year warranty.', ja: 'このプリンターには2年間の保証がつきます。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '在庫：in stock / out of stock / back in stock。',
          '配送：ship（発送する）, delivery（配達）, track（追跡する）。',
          '返品・交換：return, exchange, defective（不良品の）, warranty（保証）。',
          'merchandise は「商品」をまとめて言う数えられない名詞。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The blue sweater is ___ of stock, but it will arrive next week.',
        choices: ['in', 'out', 'off', 'on'],
        answerIndex: 1,
        explanation: '来週入荷するので今は「在庫切れ」。out of stock です。',
      },
      {
        id: 'q2',
        prompt: 'If an item is ___, customers can exchange it for a new one free of charge.',
        choices: ['defective', 'popular', 'discount', 'warranty'],
        answerIndex: 0,
        explanation: '無料で新品と交換できるのは「不良品の（defective）」とき。discount / warranty は名詞なので is のあとに置いても意味が通りません。',
      },
      {
        id: 'q3',
        prompt: '「保証」を表す英語は？',
        choices: ['voucher', 'warranty', 'inventory', 'shipment'],
        answerIndex: 1,
        explanation: 'warranty は製品の保証です。',
      },
      {
        id: 'q4',
        prompt: 'You can ___ your order online using the tracking number in this e-mail.',
        choices: ['track', 'stock', 'charge', 'exchange'],
        answerIndex: 0,
        explanation: 'メールの追跡番号を使って、オンラインで注文を「追跡する」。track です。',
      },
    ],
  },
};
