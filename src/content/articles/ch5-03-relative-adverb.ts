import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-relative-adverb',
  slug: 'relative-adverb',
  title: '関係副詞・what',
  summary: 'where / when / why / how と、「〜すること・もの」を表す what。',
  rewardId: 'reward-relative-adverb',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '関係代名詞（who / which / that）は覚えました！' },
          { speakerId: 'tsukino', text: 'いいですね。今日はその仲間、場所や時を説明する「関係副詞」と、ちょっと特別な what を学びます。' },
          { speakerId: 'student', text: 'which と where の使い分けが、いつも迷うんです…。' },
          { speakerId: 'tsukino', text: 'うしろの文に「足りないもの」があるかどうかで決まります。今日でスッキリさせましょう。' },
        ],
      },
    ],
    concept: [
      {
        type: 'table',
        headers: ['関係副詞', '前に来る名詞', '例'],
        rows: [
          ['where', '場所（the shop, the city）', 'the shop where I work'],
          ['when', '時（the day, the year）', 'the day when we met'],
          ['why', '理由（the reason）', 'the reason why he left'],
          ['how', '方法（※the way と一緒には使わない）', 'how I made it / the way I made it'],
        ],
      },
      { type: 'heading', text: 'which と where の見分け方', level: 2 },
      {
        type: 'list',
        items: [
          'うしろの文に主語・目的語・前置詞の目的語が欠けている → 関係代名詞（which / that）。例：the shop which I went to',
          'うしろの文が完全な文（その動詞に必要な主語・目的語などがそろっている）→ 関係副詞（where / when）。',
          '例：This is the shop which I visited.（visited の目的語が欠けている）',
          '例：This is the shop where I bought this bag.（I bought this bag で完全な文）',
        ],
      },
      {
        type: 'term',
        term: '関係代名詞 what',
        description: '「〜すること・〜するもの」の意味で、先行詞（前の名詞）をふくんでいる。the thing(s) which と同じ。What I want is a donut.（私がほしいものはドーナツだ）',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'This is the office where I worked for ten years.', ja: 'ここが私が10年間働いた事務所です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Do you remember the day when the shop opened?', ja: '店が開いた日を覚えていますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'That is the reason why we changed the plan.', ja: 'それが私たちが計画を変えた理由です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'What the customer needs is a quick answer.', ja: 'お客様が必要としているのは、早い返事です。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '関係副詞は where（場所）/ when（時）/ why（理由）/ how（方法）。',
          'うしろが完全な文なら関係副詞、何かが欠けていたら関係代名詞。',
          'how と the way は一緒に使わない（the way I did it か how I did it）。',
          'what は「〜すること・もの」。先行詞なしで使う。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'This is the hotel ___ we stayed last summer.',
        choices: ['which', 'where', 'what', 'who'],
        answerIndex: 1,
        explanation: 'we stayed は完全な文（stay は目的語をとらない）。場所の the hotel を説明するので where です。',
      },
      {
        id: 'q2',
        prompt: 'This is the hotel ___ we booked last summer.',
        choices: ['which', 'where', 'when', 'why'],
        answerIndex: 0,
        explanation: 'booked の目的語が欠けているので関係代名詞 which。q1 との違いに注目しましょう。',
      },
      {
        id: 'q3',
        prompt: '___ she said at the meeting surprised everyone.',
        choices: ['That', 'Which', 'What', 'Where'],
        answerIndex: 2,
        explanation: '「彼女が会議で言ったこと」。先行詞がなく「〜すること」なので what です。',
      },
      {
        id: 'q4',
        prompt: '正しい英文はどれ？',
        choices: [
          'This is the way how I solved it.',
          'This is how I solved it.',
          'This is the way which I solved it.',
          'This is what way I solved it.',
        ],
        answerIndex: 1,
        explanation: 'the way と how は一緒に使いません。This is how I solved it. か This is the way I solved it. が正しい形です。',
      },
    ],
  },
};
