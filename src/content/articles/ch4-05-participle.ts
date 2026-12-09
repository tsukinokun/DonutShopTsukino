import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-participle',
  slug: 'participle',
  title: '分詞',
  summary: '「動詞の -ing / 過去分詞」が、うしろの名詞を修飾する。',
  rewardId: 'reward-participle',
  sections: {
    intro: [
      {
        type: 'text',
        text: '分詞は、動詞の形（ing や過去分詞）が形容詞のように名詞を修飾する働きです。ドーナツ屋でも「焼いているドーナツ」「焼かれたドーナツ」と、名詞のうしろに置いて説明するときに使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '分詞には2種類あります。能動（自分で動く）を表す -ing と、受動（される）を表す過去分詞です。名詞の「うしろ」に置くのがこの記事のポイントです。表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['分詞', '意味', '例', '使い方'],
        rows: [
          ['-ing（能動）', '〜している', 'the donut baking', '自分から動いている様子。'],
          ['過去分詞（受動）', '〜された', 'the donut baked', '他から動作を受けている。'],
        ],
      },
      {
        type: 'heading',
        text: 'こんなときに使います',
        level: 2,
      },
      {
        type: 'list',
        items: [
          'the donut baking in the oven のように、うしろから名詞を修飾。',
          'the donuts sold here のように、過去分詞で「売られた」を表す。',
          'a donut made by Tsukino のように、by で「する人」を添えることも。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（オーブン）' },
      { type: 'example', en: 'the donut baking in the oven', ja: 'オーブンで焼いているドーナツ', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（棚）' },
      { type: 'example', en: 'the donuts sold here', ja: 'ここで売られているドーナツ', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（自慢）' },
      { type: 'example', en: 'a donut made by Tsukino', ja: 'つきのが作ったドーナツ', speakable: true, speaker: 'tsukino' },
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
          '分詞は動詞の形が名詞を修飾する。',
          '-ing は能動（〜している）、過去分詞は受動（〜された）。',
          '名詞のうしろに置く（後置修飾）。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「焼いているドーナツ」を英訳すると？',
        choices: ['the donut baked', 'the donut baking', 'the bake donut', 'the baked donut'],
        answerIndex: 1,
        explanation: '能動の -ing で the donut baking です。',
      },
      {
        id: 'q2',
        prompt: '「売られているドーナツ」を英訳すると？',
        choices: ['the donuts selling', 'the donuts sell', 'the donuts sold', 'the donut sells'],
        answerIndex: 2,
        explanation: '受動の過去分詞で the donuts sold です。',
      },
      {
        id: 'q3',
        prompt: '分詞が名詞を修飾するとき、置く位置は？',
        choices: ['名詞の前', '名詞のうしろ', '文の最初', '文の最後'],
        answerIndex: 1,
        explanation: '後置修飾なので名詞のうしろです。',
      },
      {
        id: 'q4',
        prompt: '「つきのが作ったドーナツ」を英訳すると？',
        choices: ['a donut making by Tsukino', 'a donut made by Tsukino', 'a donut makes by Tsukino', 'a donut make by Tsukino'],
        answerIndex: 1,
        explanation: '受動の過去分詞 made を使います。',
      },
    ],
  },
};
