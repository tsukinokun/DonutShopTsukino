import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-present-perfect',
  slug: 'present-perfect',
  title: '現在完了',
  summary: '「have + 過去分詞」で、経験・継続・完了を表す。',
  rewardId: 'reward-present-perfect',
  sections: {
    intro: [
      {
        type: 'text',
        text: '現在完了は「have + 過去分詞」の形で、過去と今をつなぐ働きをします。ドーナツ屋でも「一度焼いたことがある」「朝から開けている」「やっと焼き終わった」のように使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '現在完了は大きく3つの使い方があります。ずっと昔からの「経験」、ずっと続いている「継続」、さっき終わった「完了・結果」です。表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['使い方', '意味', '例', '目印'],
        rows: [
          ['経験', '〜したことがある', 'I have baked donuts.', 'ever / never と一緒に'],
          ['継続', 'ずっと〜している', 'The shop has been open.', 'for / since と一緒に'],
          ['完了', 'やっと〜した', 'I have made donuts.', 'just / already と一緒に'],
        ],
      },
      {
        type: 'heading',
        text: '形のポイント',
        level: 2,
      },
      {
        type: 'list',
        items: [
          'have / has + 過去分詞（三人称単数は has）。',
          '過去形（baked）とはちがい、「今へのつながり」を表す。',
          '経験は baked、継続・完了も baked と同じ過去分詞を使う。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（経験）' },
      { type: 'example', en: 'I have baked donuts.', ja: 'わたしはドーナツを焼いたことがあります。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（継続）' },
      { type: 'example', en: 'The shop has been open.', ja: 'お店は開いたままです（ずっと開いている）。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（完了）' },
      { type: 'example', en: 'I have made donuts.', ja: 'わたしはドーナツを作り終えました。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      {
        type: 'text',
        text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問正解で銅のドーナツがもらえます。',
      },
    ],
    summary: [
      {
        type: 'text',
        text: 'この記事でおぼえたことを、項目ごとにおさらいしましょう。',
      },
      {
        type: 'list',
        items: [
          '現在完了は「have / has + 過去分詞」。',
          '経験・継続・完了の3つの使い方。',
          '過去形とはちがい、今へのつながりを表す。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「一度焼いたことがある」を英訳すると？',
        choices: ['I baked donuts.', 'I have baked donuts.', 'I bake donuts.', 'I was baking donuts.'],
        answerIndex: 1,
        explanation: '経験の現在完了は have + 過去分詞 です。',
      },
      {
        id: 'q2',
        prompt: '「お店は開いたままだ（継続）」を英訳すると？',
        choices: ['The shop opened.', 'The shop has been open.', 'The shop was open.', 'The shop opens.'],
        answerIndex: 1,
        explanation: '継続の現在完了は has been open です。',
      },
      {
        id: 'q3',
        prompt: '現在完了の形として正しいのは？',
        choices: ['have + 原形', 'have + 過去分詞', 'have + -ing', 'had + 原形'],
        answerIndex: 1,
        explanation: '現在完了は have / has + 過去分詞 です。',
      },
      {
        id: 'q4',
        prompt: '「やっと作り終えた」を表すのはどれ？',
        choices: ['I make donuts.', 'I made donuts.', 'I have made donuts.', 'I will make donuts.'],
        answerIndex: 2,
        explanation: '完了の現在完了は have made です。',
      },
    ],
  },
};
