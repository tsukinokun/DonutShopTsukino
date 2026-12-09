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
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「毎朝来るお客さん」を英語で言いたいんですが…。' },
          { speakerId: 'tsukino', text: 'the customer who comes every morning です。who のうしろの文が、前の customer を説明しています。' },
          { speakerId: 'student', text: '日本語と順番が逆ですね。' },
          { speakerId: 'tsukino', text: 'そうなんです。英語はまず「お客さん」と言って、そのあとに「どんなお客さんか」をつけ足します。そのつなぎ役が関係代名詞です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '関係代名詞',
        reading: 'かんけいだいめいし',
        description: '名詞（先行詞）のうしろに置き、その名詞を説明する文をつなぐ言葉。つないだ文の中で主語や目的語の役わりもする。',
      },
      {
        type: 'term',
        term: '先行詞',
        reading: 'せんこうし',
        description: '関係代名詞のすぐ前にあって、説明される名詞。the customer who … なら the customer。',
      },
      {
        type: 'table',
        headers: ['先行詞', '主格（うしろに動詞）', '目的格（うしろに主語 + 動詞）', '所有格'],
        rows: [
          ['人', 'who / that', 'who(m) / that（省略できる）', 'whose'],
          ['もの・動物', 'which / that', 'which / that（省略できる）', 'whose'],
        ],
      },
      { type: 'heading', text: '主格と目的格の見分け方', level: 2 },
      {
        type: 'table',
        headers: ['種類', '例', 'ポイント'],
        rows: [
          ['主格', 'the man who lives next door', 'who のうしろがすぐ動詞。who が主語の役わり。'],
          ['目的格', 'the donut (that) I made', 'that のうしろに I made（主語 + 動詞）。省略してもよい。'],
          ['所有格', 'a friend whose father is a chef', '「その人の〜」。whose のうしろに名詞。'],
        ],
      },
      {
        type: 'term',
        term: '主格の動詞は先行詞に合わせる',
        description: 'the boy who lives here（boy は単数 → lives）/ the people who live here（people は複数 → live）。',
      },
      {
        type: 'term',
        term: 'うしろの文に「もとの名詞」を残さない',
        description: '関係代名詞がその名詞のかわりになるので、もう一度 it や him を入れない。× the donut that I ate it → ○ the donut that I ate',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'She is the customer who comes every morning.', ja: '彼女は毎朝来るお客さんです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This is the donut that I made yesterday.', ja: 'これは私が昨日作ったドーナツです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We need a machine which can make coffee quickly.', ja: '私たちはコーヒーを速くいれられる機械が必要です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The cake you ordered is ready.', ja: 'ご注文のケーキができあがりました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I have a friend whose father is a chef.', ja: '私にはお父さんがシェフをしている友だちがいます。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '関係代名詞は名詞（先行詞）のうしろに説明の文をつなぐ。',
          '人には who、ものには which、どちらにも that が使える。',
          '目的格（うしろに主語 + 動詞）は省略できる。',
          '「その人の〜」は whose + 名詞。',
          'うしろの文に it / him などを重ねて入れない。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'I know a girl ___ speaks four languages.',
        choices: ['which', 'who', 'whose', 'what'],
        answerIndex: 1,
        explanation: '先行詞 a girl は人で、うしろがすぐ動詞 speaks なので主格の who です。',
      },
      {
        id: 'q2',
        prompt: 'This is the book ___ I bought yesterday.',
        choices: ['who', 'whose', 'which', 'what'],
        answerIndex: 2,
        explanation: '先行詞 the book はもので、うしろが I bought（主語 + 動詞）なので目的格の which です。',
      },
      {
        id: 'q3',
        prompt: 'I have a friend ___ mother is a doctor.',
        choices: ['who', 'whose', 'which', 'that'],
        answerIndex: 1,
        explanation: '「その友だちのお母さん」なので所有格 whose です。',
      },
      {
        id: 'q4',
        prompt: '関係代名詞を省略できるのはどれ？',
        choices: ['the man who lives here', 'the cat which is sleeping', 'the movie that we saw', 'the girl who sings well'],
        answerIndex: 2,
        explanation: 'that のうしろが we saw（主語 + 動詞）なので目的格。目的格は省略できます。ほかは主格なので省略できません。',
      },
      {
        id: 'q5',
        prompt: '「これは私が昨日食べたドーナツです」として正しいのは？',
        choices: ['This is the donut that I ate it yesterday.', 'This is the donut I ate yesterday.', 'This is the donut who I ate yesterday.', 'This is the donut what I ate yesterday.'],
        answerIndex: 1,
        explanation: '目的格の that / which は省略できます。うしろに it を重ねるのはまちがい、ものに who・what は使いません。',
      },
    ],
  },
};
