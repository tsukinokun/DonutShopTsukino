import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-perfect-tenses',
  slug: 'perfect-tenses',
  title: '過去完了・未来完了',
  summary: '「その時までに〜していた」「その時までに〜しているだろう」。基準の時点をずらす完了形。',
  rewardId: 'reward-perfect-tenses',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '現在完了（have + 過去分詞）は覚えていますか？「今までに〜した」でしたね。' },
          { speakerId: 'student', text: 'はい。「今」が基準でした。' },
          { speakerId: 'tsukino', text: 'その基準を「過去のある時」にずらすと過去完了、「未来のある時」にずらすと未来完了になります。' },
          { speakerId: 'student', text: '基準をずらすだけなんですね。' },
        ],
      },
    ],
    concept: [
      {
        type: 'table',
        headers: ['形', '基準の時点', '意味'],
        rows: [
          ['have / has + 過去分詞', '今', '今までに〜した（現在完了）'],
          ['had + 過去分詞', '過去のある時', 'その時までに〜していた（過去完了）'],
          ['will have + 過去分詞', '未来のある時', 'その時までに〜しているだろう（未来完了）'],
        ],
      },
      {
        type: 'term',
        term: '大過去',
        reading: 'だいかこ',
        description: '過去の2つの出来事のうち、より前に起きたほうを過去完了で表すこと。「駅に着いたとき、電車はもう出ていた」の「出ていた」。',
      },
      { type: 'heading', text: 'よく一緒に使う言葉', level: 2 },
      {
        type: 'list',
        items: [
          '過去完了：when / before / by the time + 過去形、already、never など。',
          '未来完了：by + 未来の時（by next Friday）、by the time + 現在形。',
          'by the time のあとは、未来の話でも will を使わず現在形にする（時・条件の副詞節）。',
        ],
      },
    ],
    examples: [
      { type: 'text', text: 'どこが基準の時点か考えながら読みましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'When I arrived, the meeting had already started.', ja: '私が着いたとき、会議はもう始まっていた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She had never visited Tokyo before she joined the company.', ja: '入社するまで、彼女は東京に行ったことがなかった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We will have finished the project by next Friday.', ja: '来週の金曜までに、私たちはその計画を終えているだろう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'By the time you read this email, I will have left the office.', ja: 'このメールを読むころには、私は会社を出ているでしょう。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '過去完了は had + 過去分詞。過去のある時までの完了・経験・継続を表す。',
          '未来完了は will have + 過去分詞。未来のある時までに完了していることを表す。',
          'by next Friday / by the time などの「期限」の言葉がヒントになる。',
          'by the time や when が「時」を表すとき（〜するまでに・〜するとき）は、未来のことでも現在形を使う。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「私が店に着いたとき、ドーナツは売り切れていた」に合うのは？ When I got to the shop, the donuts ___.',
        choices: ['sell out', 'have sold out', 'had sold out', 'will have sold out'],
        answerIndex: 2,
        explanation: '着いた（過去）より前に売り切れていたので、過去完了 had sold out です。',
      },
      {
        id: 'q2',
        prompt: 'The report ___ by the end of this month.',
        choices: ['had been completed', 'will have been completed', 'has completed', 'completes'],
        answerIndex: 1,
        explanation: 'by the end of this month（今月末までに）は未来の期限。受け身の未来完了 will have been completed です。',
      },
      {
        id: 'q3',
        prompt: 'By the time the manager ___, we will have prepared everything.',
        choices: ['arrives', 'will arrive', 'arrived', 'had arrived'],
        answerIndex: 0,
        explanation: 'by the time のあとは、未来のことでも現在形。arrives が正解です。',
      },
      {
        id: 'q4',
        prompt: '過去完了の形として正しいのは？',
        choices: ['have + 過去分詞', 'had + 過去分詞', 'will have + 過去分詞', 'was + 現在分詞'],
        answerIndex: 1,
        explanation: '過去完了は had + 過去分詞。主語が何でも had を使います。',
      },
    ],
  },
};
