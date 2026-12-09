import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-infinitive',
  slug: 'infinitive',
  title: '不定詞',
  summary: '「to + 動詞の原形」が、名詞・形容詞・副詞のはたらきをする。',
  rewardId: 'reward-infinitive',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'I want to eat a donut. の to はなんですか？' },
          { speakerId: 'tsukino', text: 'to + 動詞の原形で「〜すること」。want to eat で「食べることを望む」＝「食べたい」です。' },
          { speakerId: 'student', text: 'I came here to buy donuts. の to も同じですか？' },
          { speakerId: 'tsukino', text: '形は同じですが、こちらは「買うために」と目的を表しています。to + 原形は文の中で3つの役割をするので、順番に見ていきましょう。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '不定詞',
        reading: 'ふていし',
        description: 'to + 動詞の原形。主語や時制によって形が変わらない（定まらない）ので「不定詞」という。',
      },
      {
        type: 'table',
        headers: ['用法', '意味', '例'],
        rows: [
          ['名詞的用法', '〜すること', 'I want to eat. / My dream is to open a shop.'],
          ['形容詞的用法', '〜するための・〜すべき（前の名詞を説明）', 'I have something to tell you. / time to go'],
          ['副詞的用法（目的）', '〜するために', 'I came here to buy donuts.'],
          ['副詞的用法（感情の原因）', '〜して（うれしい・悲しい）', "I'm glad to see you."],
        ],
      },
      { type: 'heading', text: 'よく使う形', level: 2 },
      {
        type: 'table',
        headers: ['形', '意味', '例'],
        rows: [
          ['want to + 原形', '〜したい', 'I want to try it.'],
          ['want + 人 + to + 原形', '人に〜してほしい', 'I want you to help me.'],
          ['It is … to + 原形', '〜するのは…だ', 'It is easy to make donuts.'],
          ['how to + 原形', '〜のしかた', 'I know how to bake bread.'],
        ],
      },
      {
        type: 'term',
        term: 'to のあとは必ず原形',
        description: '主語が he でも過去の話でも、to のあとは原形。× He wanted to ate. → ○ He wanted to eat.',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I want to eat a strawberry donut.', ja: '私はいちごドーナツが食べたいです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'My dream is to open a shop in Paris.', ja: '私の夢はパリにお店を開くことです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I have a lot of work to do today.', ja: '今日はやるべき仕事がたくさんあります。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She came here to buy a gift.', ja: '彼女はプレゼントを買うためにここに来ました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I'm happy to hear that.", ja: 'それを聞いてうれしいです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'It is easy to make this donut.', ja: 'このドーナツを作るのはかんたんです。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '不定詞は to + 動詞の原形。',
          '名詞的用法「〜すること」、形容詞的用法「〜するための」、副詞的用法「〜するために／〜して」。',
          'It is … to ～ で「～するのは…だ」。',
          'want + 人 + to ～ で「人に～してほしい」。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'He wanted ___ the new donut.',
        choices: ['try', 'to try', 'to tried', 'trying to'],
        answerIndex: 1,
        explanation: 'want のあとは to + 原形。過去の文でも to のあとは原形です。',
      },
      {
        id: 'q2',
        prompt: 'I have nothing to do today. の to do の用法は？',
        choices: ['名詞的用法（〜すること）', '形容詞的用法（〜すべき）', '副詞的用法（〜するために）', '副詞的用法（〜して）'],
        answerIndex: 1,
        explanation: 'to do が前の nothing を説明して「するべきこと（が何もない）」。形容詞的用法です。',
      },
      {
        id: 'q3',
        prompt: '「私は本を借りるために図書館へ行きました」として正しいのは？',
        choices: ['I went to the library for borrow a book.', 'I went to the library to borrow a book.', 'I went to the library borrow a book.', 'I went to the library to borrowed a book.'],
        answerIndex: 1,
        explanation: '目的「〜するために」は to + 原形（副詞的用法）です。',
      },
      {
        id: 'q4',
        prompt: '「私はあなたに手伝ってほしい」として正しいのは？',
        choices: ['I want you help me.', 'I want you to help me.', 'I want to you help me.', 'I want that you help me.'],
        answerIndex: 1,
        explanation: '「人に〜してほしい」は want + 人 + to + 原形です。',
      },
      {
        id: 'q5',
        prompt: 'It is important ___ breakfast every day.',
        choices: ['eat', 'to eat', 'eats', 'ate'],
        answerIndex: 1,
        explanation: 'It is … to + 原形で「〜するのは…だ」。to eat が入ります。',
      },
    ],
  },
};
