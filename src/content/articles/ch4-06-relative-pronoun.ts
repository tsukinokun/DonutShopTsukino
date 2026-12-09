import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-relative-pronoun',
  slug: 'relative-pronoun',
  title: '関係代名詞',
  summary: '「who / which / that」で、名詞を後ろの文で修飾する。',
  rewardId: 'reward-relative-pronoun',
  sections: {
    intro: [
      {
        type: 'text',
        text: '関係代名詞は、名詞のうしろに「その名詞についての文」をつなぐ言葉です。ドーナツ屋でも「あそこにいる客さんは、いつも笑顔の人だ」のように、人や物の説明を後ろに添えるときに使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '関係代名詞は、人なら who / that、物なら which / that を使います。うしろの文の「主語」や「目的語」のかわりになります。表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['関係代名詞', '使うもの', '例'],
        rows: [
          ['who', '人（主語）', 'the girl who smiles'],
          ['which', '物（主語・目的語）', 'the donut which I ate'],
          ['that', '人・物どちらも', 'the donut that I made'],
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
          '名詞のうしろに who / which / that を置く。',
          'うしろの文は「関係代名詞＋動詞…」と続く。',
          'that は人にも物にも使える便利な言葉。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（客さん）' },
      { type: 'example', en: 'the girl who smiles', ja: '笑顔の女の子', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（ドーナツ）' },
      { type: 'example', en: 'the donut which I ate', ja: 'わたしが食べたドーナツ', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（自慢）' },
      { type: 'example', en: 'the donut that I made', ja: 'わたしが作ったドーナツ', speakable: true, speaker: 'tsukino' },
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
          '関係代名詞は名詞のうしろに説明の文をつなぐ。',
          '人は who / that、物は which / that。',
          'うしろの文の主語・目的語のかわりになる。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「笑顔の女の子」を英訳すると？',
        choices: ['the girl which smiles', 'the girl who smiles', 'the girl that smiles', 'the girl what smiles'],
        answerIndex: 1,
        explanation: '人を表すのは who です（that も可）。',
      },
      {
        id: 'q2',
        prompt: '「わたしが食べたドーナツ」を英訳すると？',
        choices: ['the donut who I ate', 'the donut which I ate', 'the donut what I ate', 'the donut whom I ate'],
        answerIndex: 1,
        explanation: '物を表すのは which です（that も可）。',
      },
      {
        id: 'q3',
        prompt: '関係代名詞が人にも物にも使えるのは？',
        choices: ['who', 'which', 'that', 'what'],
        answerIndex: 2,
        explanation: 'that は人・物どちらにも使えます。',
      },
      {
        id: 'q4',
        prompt: '関係代名詞を置く位置として正しいのは？',
        choices: ['文の最初', '名詞のうしろ', '動詞のうしろ', '文の最後'],
        answerIndex: 1,
        explanation: '修飾する名詞のうしろに置きます。',
      },
    ],
  },
};
