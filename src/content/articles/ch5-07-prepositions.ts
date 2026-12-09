import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-prepositions',
  slug: 'prepositions',
  title: '前置詞の使い分け',
  summary: 'at / on / in、by / until、for / during。イメージでつかむ前置詞。',
  rewardId: 'reward-prepositions',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'at と on と in、どれを使えばいいのか毎回迷います。' },
          { speakerId: 'tsukino', text: '丸暗記より「イメージ」で覚えるのがコツです。at は点、on は面にくっつく、in は中に入っている、です。' },
          { speakerId: 'student', text: '点・面・中…！' },
          { speakerId: 'tsukino', text: '今日は TOEIC でよく出る、まぎらわしいペアもまとめて整理しましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '時と場所の at / on / in', level: 2 },
      {
        type: 'table',
        headers: ['前置詞', 'イメージ', '時', '場所'],
        rows: [
          ['at', '点', 'at 9:00 / at noon', 'at the station / at the desk'],
          ['on', '面にくっつく', 'on Monday / on May 5', 'on the wall / on the second floor'],
          ['in', '中に入っている', 'in May / in 2026 / in the morning', 'in the room / in Tokyo'],
        ],
      },
      { type: 'heading', text: 'まぎらわしいペア', level: 2 },
      {
        type: 'table',
        headers: ['ペア', '使い分け', '例'],
        rows: [
          ['by / until', 'by は「期限（までに）」、until は「継続（までずっと）」', 'Submit it by Friday. / Wait until Friday.'],
          ['for / during', 'for は「期間の長さ」、during は「特定の期間の間に」', 'for three days / during the meeting'],
          ['in / within', 'in は「〜後に」、within は「〜以内に」', 'in two days / within two days'],
          ['between / among', 'between は2つの間、among は3つ以上の中（3つ以上でも1つ1つをはっきり区別するときは between も使う）', 'between A and B / among the staff'],
        ],
      },
      {
        type: 'term',
        term: '前置詞のあとは名詞',
        description: '前置詞のうしろには名詞（または動名詞 -ing）が来る。during the meeting は OK、during we meet は NG（while を使う）。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'The conference starts at 10 a.m. on Monday.', ja: '会議は月曜の午前10時に始まる。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please send the invoice by the end of the week.', ja: '今週中に請求書を送ってください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The store will be closed until April 3.', ja: '店は4月3日まで休業します。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'No phones are allowed during the presentation.', ja: '発表の間、電話は禁止です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We will reply within 24 hours.', ja: '24時間以内にお返事します。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'at は点、on は面にくっつく、in は中。時にも場所にも使える。',
          'by は期限、until は継続。',
          'for は期間の長さ、during は特定の期間の間。',
          'in は「〜後に」、within は「〜以内に」。',
          '前置詞のうしろは名詞か -ing。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The report must be submitted ___ Friday.',
        choices: ['until', 'by', 'during', 'for'],
        answerIndex: 1,
        explanation: '「金曜までに（期限）」なので by です。',
      },
      {
        id: 'q2',
        prompt: 'The museum is closed ___ Mondays.',
        choices: ['at', 'in', 'on', 'by'],
        answerIndex: 2,
        explanation: '曜日には on を使います。',
      },
      {
        id: 'q3',
        prompt: 'Many guests fell asleep ___ the long speech.',
        choices: ['while', 'during', 'for', 'within'],
        answerIndex: 1,
        explanation: 'the long speech は名詞なので、前置詞の during。while は接続詞なのでうしろに S + V が必要です。',
      },
      {
        id: 'q4',
        prompt: 'The new manager is popular ___ the staff.',
        choices: ['between', 'among', 'at', 'until'],
        answerIndex: 1,
        explanation: 'staff（スタッフという集団）の中で、なので among です。',
      },
      {
        id: 'q5',
        prompt: 'We will contact you ___ three business days.',
        choices: ['within', 'until', 'during', 'at'],
        answerIndex: 0,
        explanation: '「3営業日以内に」なので within です。',
      },
    ],
  },
};
