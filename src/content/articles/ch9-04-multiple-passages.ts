import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-multiple-passages',
  slug: 'multiple-passages',
  title: 'Part7 複数文書問題',
  summary: '2つ・3つの文書を組み合わせて答える「クロス問題」の解き方。',
  rewardId: 'reward-multiple-passages',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'メールと請求書と予定表…文書が3つもあると、どこを見ればいいか分かりません。' },
          { speakerId: 'tsukino', text: '複数文書の問題には、2つの文書の情報を組み合わせないと解けない「クロス問題」が必ず入っています。' },
          { speakerId: 'student', text: 'それが難しいんですよね…。' },
          { speakerId: 'tsukino', text: 'コツは「表やリストの情報」と「本文の条件」をつなぐことです。型を知れば怖くありませんよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'Part 7 の後半は、2つの文書（ダブル）が2セット、3つの文書（トリプル）が3セット出ます。1セット5問です。',
      },
      { type: 'heading', text: 'クロス問題の典型', level: 2 },
      {
        type: 'table',
        headers: ['文書A', '文書B', '分かること'],
        rows: [
          ['メール「ブルールームを予約したい」', '料金表「ブルールーム：$200」', 'いくら払うか'],
          ['広告「10個以上で割引」', '注文書「12個注文」', '割引が使えるか'],
          ['予定表「木曜は田中さんが担当」', 'メール「木曜に来てほしい」', '誰が対応するか'],
        ],
      },
      { type: 'heading', text: '解き方', level: 2 },
      {
        type: 'list',
        items: [
          '① 設問の「According to the e-mail / the schedule」など、どの文書を見るかの指示を確かめる。',
          '② 指示がない問題や、1つの文書で答えが決まらない問題はクロス問題を疑う。',
          '③ 表・リスト・料金表は、本文の「条件」とつなげて使う。',
          '④ 人名・日付・番号など、2つの文書に共通する言葉を橋にする。',
        ],
      },
      {
        type: 'term',
        term: '共通のキーワード',
        description: '2つの文書をつなぐ「橋」になる言葉。人名、日付、商品名、部屋の名前など。これを見つけるとクロス問題が解ける。',
      },
    ],
    examples: [
      { type: 'text', text: '複数文書でよく出る英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Orders of ten or more items receive a fifteen percent discount.', ja: '10点以上のご注文は15パーセント引きになります。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I would like to book the Blue Room for Thursday afternoon.', ja: '木曜午後にブルールームを予約したいのですが。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please refer to the attached schedule for details.', ja: '詳細は添付の予定表をご参照ください。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '複数文書のセットには、2つの文書を組み合わせるクロス問題が入っている。',
          '表やリストの情報を、本文の条件とつなげて使う。',
          '人名・日付・商品名など、共通のキーワードを橋にする。',
          '設問の According to … で、どの文書を見るかを確かめる。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '広告に「Orders over $100 ship free.」、注文書の合計は「$120」。分かることは？',
        choices: ['送料が無料になる', '割引が使えない', '注文が取り消された', '配送が遅れる'],
        answerIndex: 0,
        explanation: '2つの文書を組み合わせると、$100を超えているので送料無料と分かります。',
      },
      {
        id: 'q2',
        prompt: 'クロス問題で「橋」になりやすいものは？',
        choices: ['文書の長さ', '人名・日付・商品名などの共通語', '文書の書き出しのあいさつ', '文書の種類の名前'],
        answerIndex: 1,
        explanation: '2つの文書に共通して出てくる言葉が、情報をつなぐ橋になります。',
      },
      {
        id: 'q3',
        prompt: '予定表「Room A: Mon / Room B: Wed / Room C: Fri」、メール「水曜に会議室を使います」。使う部屋は？',
        choices: ['Room A', 'Room B', 'Room C', '決められない'],
        answerIndex: 1,
        explanation: '水曜（Wed）は Room B。予定表とメールを組み合わせて答えます。',
      },
      {
        id: 'q4',
        prompt: '設問に「According to the invoice」とあるとき、まず見るのは？',
        choices: ['メール', '請求書', '広告', 'すべての文書'],
        answerIndex: 1,
        explanation: 'invoice（請求書）に答えがあるという指示です。',
      },
    ],
  },
};
