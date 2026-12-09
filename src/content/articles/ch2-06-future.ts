import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-future',
  slug: 'future',
  title: '未来形',
  summary: '「これからやる・起こる」を表す、will / be going to / 現在形の未来。',
  rewardId: 'reward-future',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '来週、新しいドーナツを出すって本当ですか？' },
          { speakerId: 'tsukino', text: '本当です！ We are going to start selling matcha donuts next week. もう決めてあるので be going to を使いました。' },
          { speakerId: 'student', text: 'will とはどう違うんですか？' },
          { speakerId: 'tsukino', text: 'will は「その場で決めたこと」や「〜だろう」という予想によく使います。たとえば「じゃあ1個とっておきますね」なら I\'ll save one for you. です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '未来の表し方',
        reading: 'みらいのあらわしかた',
        description: '英語には「未来形」という動詞の形はなく、will や be going to などを使って未来を表す。',
      },
      {
        type: 'table',
        headers: ['形', 'おもな使い方', '例'],
        rows: [
          ['will + 原形', 'その場で決めたこと・予想・約束', "I'll help you.（手伝いますよ）/ It will be sunny.（晴れるでしょう）"],
          ['be going to + 原形', '前から決めていた予定・目の前の様子からの予想', "I'm going to visit Kyoto.（京都に行く予定）/ Look! It's going to rain.（あ、雨が降りそう）"],
          ['現在進行形', '準備のできた個人の予定', "I'm meeting Ken tomorrow.（明日ケンと会う）"],
          ['現在形', '時刻表・カレンダーで決まった予定', 'The train leaves at 9.（電車は9時に出る）'],
        ],
      },
      { type: 'heading', text: '否定文と疑問文', level: 2 },
      {
        type: 'table',
        headers: ['形', '否定文', '疑問文'],
        rows: [
          ['will', "I won't (= will not) be late.", 'Will you come? — Yes, I will.'],
          ['be going to', "She isn't going to buy it.", 'Are you going to join us? — Yes, I am.'],
        ],
      },
      {
        type: 'term',
        term: 'will のあとは原形',
        description: '主語が何でも will の形は変わらず、うしろは動詞の原形。× He will comes. → ○ He will come.',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: "I'll save one for you.", ja: 'あなたの分を1個とっておきますね。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We are going to start selling matcha donuts next week.', ja: '来週、抹茶ドーナツを売り出す予定です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'It will be cold tomorrow.', ja: '明日は寒くなるでしょう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I won't forget your order.", ja: 'あなたの注文は忘れません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The shop opens at seven tomorrow.', ja: '明日、お店は7時に開きます。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'will + 原形：その場で決めたこと・予想・約束。',
          'be going to + 原形：前から決めていた予定・目の前の様子からの予想。',
          '現在進行形・現在形でも、決まった予定を表せる。',
          "will の否定は won't、will のあとは主語が何でも原形。",
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'He will ___ here tomorrow.',
        choices: ['comes', 'come', 'coming', 'came'],
        answerIndex: 1,
        explanation: 'will のあとは動詞の原形 come です。',
      },
      {
        id: 'q2',
        prompt: '電話が鳴った。その場で「私が出ます」と言うときに自然なのは？',
        choices: ["I'm going to answer it.", "I'll answer it.", 'I answered it.', 'I was answering it.'],
        answerIndex: 1,
        explanation: 'その場で決めたことには will（I\'ll）を使います。',
      },
      {
        id: 'q3',
        prompt: '「私たちは来月ハワイに行く予定です（もう決めてある）」として最も自然なのは？',
        choices: ['We go to Hawaii last month.', 'We are going to go to Hawaii next month.', 'We went to Hawaii next month.', 'We will going to Hawaii next month.'],
        answerIndex: 1,
        explanation: '前から決めている予定には be going to + 原形が自然です。',
      },
      {
        id: 'q4',
        prompt: '「私は遅れません」として正しいのは？',
        choices: ["I won't be late.", "I willn't be late.", "I don't will be late.", "I won't late."],
        answerIndex: 0,
        explanation: "will not の短い形は won't。late は形容詞なので be が必要です。",
      },
      {
        id: 'q5',
        prompt: '空を見て「あ、雨が降りそう！」と言うときに自然なのは？',
        choices: ['Look! It rains.', 'Look! It rained.', "Look! It's going to rain.", 'Look! It was raining.'],
        answerIndex: 2,
        explanation: '目の前の様子（黒い雲など）から予想するときは be going to がぴったりです。',
      },
    ],
  },
};
