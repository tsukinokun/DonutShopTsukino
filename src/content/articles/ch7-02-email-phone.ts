import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-email-phone',
  slug: 'email-phone',
  title: 'メール・電話',
  summary: 'attached, regarding, get back to…。メールと電話の決まり文句。',
  rewardId: 'reward-email-phone',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: 'Part 7 で一番多い文書は何だと思いますか？' },
          { speakerId: 'student', text: 'うーん、メールですか？' },
          { speakerId: 'tsukino', text: '正解です。それに Part 3・4 では電話の会話や留守番電話がよく出ます。決まり文句を覚えると、読むのも聞くのも速くなりますよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: 'メールの決まり文句', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['regarding / concerning', '〜について'],
          ['Please find attached ...', '〜を添付しました'],
          ['I am writing to ...', '〜のためにご連絡しています（目的）'],
          ['at your earliest convenience', 'ご都合がつきしだい早めに'],
          ['Please do not hesitate to contact me.', 'お気軽にご連絡ください'],
          ['I look forward to hearing from you.', 'お返事をお待ちしています'],
        ],
      },
      { type: 'heading', text: '電話の決まり文句', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['May I speak to ...?', '〜さんはいらっしゃいますか'],
          ['Hold on, please.', '少々お待ちください'],
          ['He is on another line.', '彼はほかの電話に出ています'],
          ['Can I take a message?', '伝言をうかがいましょうか'],
          ['I\'ll get back to you.', '折り返しご連絡します'],
          ['return a call', '折り返し電話する'],
        ],
      },
      {
        type: 'term',
        term: 'look forward to + -ing',
        description: 'to のあとは動詞の原形ではなく -ing（または名詞）。I look forward to hearing from you. Part 5 の頻出ポイント。',
      },
    ],
    examples: [
      { type: 'text', text: 'メールと電話の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'I am writing regarding your order number 4521.', ja: 'ご注文番号4521についてご連絡しています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please find attached the revised schedule.', ja: '修正した予定表を添付しました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I'm sorry, Mr. Smith is on another line. Can I take a message?", ja: 'すみません、スミスはほかの電話に出ております。伝言をうかがいましょうか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I'll get back to you by the end of the day.", ja: '今日中に折り返しご連絡します。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We look forward to working with you.', ja: 'ご一緒にお仕事できるのを楽しみにしています。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'メールの目的は I am writing to / regarding … で始まることが多い。',
          'Please find attached … は「添付しました」。',
          '電話では on another line（ほかの電話中）, take a message（伝言を受ける）, get back to（折り返す）。',
          'look forward to のあとは -ing。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'We look forward to ___ you at the conference.',
        choices: ['see', 'seeing', 'seen', 'be seen'],
        answerIndex: 1,
        explanation: 'look forward to の to は前置詞なので、うしろは -ing。seeing です。',
      },
      {
        id: 'q2',
        prompt: '「伝言をうかがいましょうか」は？',
        choices: ['Can I leave a message?', 'Can I take a message?', 'Can I send a message?', 'Can I make a message?'],
        answerIndex: 1,
        explanation: '受ける側は take a message、残す側は leave a message です。',
      },
      {
        id: 'q3',
        prompt: 'I am writing ___ the job opening posted on your website.',
        choices: ['regarding', 'regard', 'regarded', 'regards'],
        answerIndex: 0,
        explanation: 'regarding は「〜について」という前置詞の働きをします。',
      },
      {
        id: 'q4',
        prompt: 'Please reply ___ your earliest convenience.',
        choices: ['in', 'on', 'at', 'by'],
        answerIndex: 2,
        explanation: 'at your earliest convenience（ご都合がつきしだい早めに）は決まった表現です。',
      },
    ],
  },
};
