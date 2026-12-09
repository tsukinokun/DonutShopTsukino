import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-conjunction',
  slug: 'conjunction',
  title: '接続詞',
  summary: '文と文をつなぐ、when / if / because / that のはたらき。',
  rewardId: 'reward-conjunction',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「雨が降ったら、お店はひまになりますか？」って英語でどう言いますか？' },
          { speakerId: 'tsukino', text: 'If it rains, will the shop be quiet? となります。if は「もし〜なら」と2つの文をつなぐ言葉です。' },
          { speakerId: 'student', text: 'つなぐ言葉はほかにもありますか？' },
          { speakerId: 'tsukino', text: 'たくさんあります。and / but のように対等につなぐものと、when / because のように「時」や「理由」をつけ足すものがあるんですよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '接続詞',
        reading: 'せつぞくし',
        description: '語と語、文と文をつなぐ言葉。and, but, or, so や when, if, because, that など。',
      },
      { type: 'heading', text: '対等につなぐ接続詞', level: 2 },
      {
        type: 'table',
        headers: ['接続詞', '意味', '例'],
        rows: [
          ['and', 'そして・〜と', 'I bought a donut and a coffee.'],
          ['but', 'しかし', "It's small, but it's delicious."],
          ['or', 'または', 'Coffee or tea?'],
          ['so', 'だから', 'It was raining, so I took a taxi.'],
        ],
      },
      { type: 'heading', text: '情報をつけ足す接続詞', level: 2 },
      {
        type: 'table',
        headers: ['接続詞', '意味', '例'],
        rows: [
          ['when', '〜するとき', 'When I arrived, the shop was closed.'],
          ['if', 'もし〜なら', 'If you are hungry, eat this.'],
          ['because', '〜なので（理由）', "I'm tired because I worked all day."],
          ['before / after', '〜する前に / 〜したあとで', 'Wash your hands before you eat.'],
          ['that', '〜ということ（that は省略可）', 'I think (that) he is right.'],
        ],
      },
      {
        type: 'term',
        term: '時・条件の文では未来も現在形',
        description: 'when や if のあとでは、未来のことでも現在形を使う。× If it will rain tomorrow → ○ If it rains tomorrow, I\'ll stay home.（ただし「〜かどうか」「いつ〜か」の意味で目的語になる if / when のあとは will を使う。I don\'t know if he will come.）',
      },
      {
        type: 'term',
        term: '文の順番とコンマ',
        description: 'When / If / Because の文を前に置くときはコンマで区切る。後ろに置くときはふつうコンマ不要。If you come, call me. = Call me if you come.',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'When I opened the door, it was snowing.', ja: 'ドアを開けたとき、雪が降っていました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "If it rains tomorrow, we'll close early.", ja: '明日雨が降ったら、早めに閉店します。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I like this shop because the staff are kind.', ja: '店員さんが親切なので、私はこの店が好きです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I think that this donut is the best.', ja: 'このドーナツがいちばんだと思います。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'It was late, so we went home.', ja: '遅かったので、私たちは家に帰りました。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'and / but / or / so は対等につなぐ。',
          'when（時）・if（条件）・because（理由）・that（〜ということ）で情報をつけ足す。',
          '「〜なら」「〜するとき」の when / if のあとは、未来のことでも現在形。',
          '前に置くときはコンマで区切る。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: "I didn't go out ___ it was raining.（雨が降っていたので、出かけませんでした）",
        choices: ['but', 'because', 'if', 'or'],
        answerIndex: 1,
        explanation: '「雨が降っていたので出かけなかった」。理由を表す because です。',
      },
      {
        id: 'q2',
        prompt: 'If it ___ tomorrow, I will stay home.',
        choices: ['rain', 'rains', 'will rain', 'rained'],
        answerIndex: 1,
        explanation: 'if のあとでは未来のことも現在形。主語 it なので rains です。',
      },
      {
        id: 'q3',
        prompt: 'The donut was small, ___ it was very good.',
        choices: ['so', 'because', 'but', 'when'],
        answerIndex: 2,
        explanation: '「小さかったけれど、とてもおいしかった」。逆の内容をつなぐ but です。',
      },
      {
        id: 'q4',
        prompt: '「私は彼が正しいと思います」として正しいのは？',
        choices: ['I think if he is right.', 'I think that he is right.', 'I think because he is right.', 'I think when he is right.'],
        answerIndex: 1,
        explanation: '「〜ということ」を表す that。I think のあとの that は省略することもできます。',
      },
      {
        id: 'q5',
        prompt: '___ I was a child, I lived in Osaka.',
        choices: ['When', 'If', 'So', 'But'],
        answerIndex: 0,
        explanation: '「子どもだったとき」。時を表す when です。',
      },
    ],
  },
};
