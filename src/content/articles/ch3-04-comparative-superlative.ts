import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-comparative-superlative',
  slug: 'comparative-superlative',
  title: '比較級・最上級',
  summary: '「より〜」「いちばん〜」を表す、er/est と more/most のルール。',
  rewardId: 'reward-comparative-superlative',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'チョコとハニー、どっちが甘いですか？' },
          { speakerId: 'tsukino', text: 'The honey donut is sweeter than the chocolate one. ハニーのほうが甘いですよ。' },
          { speakerId: 'student', text: 'じゃあ、お店でいちばん人気なのは？' },
          { speakerId: 'tsukino', text: 'The strawberry donut is the most popular. 短い語は -er / -est、長い語は more / most を使うのがルールです。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '比較級・最上級',
        reading: 'ひかくきゅう・さいじょうきゅう',
        description: '比較級は2つをくらべて「より〜」、最上級は3つ以上の中で「いちばん〜」。',
      },
      {
        type: 'table',
        headers: ['形容詞・副詞', '比較級', '最上級'],
        rows: [
          ['短い語：-er / -est', 'sweet → sweeter', 'sweetest'],
          ['e で終わる語：-r / -st', 'large → larger', 'largest'],
          ['子音字 + y：y を i にかえる', 'easy → easier', 'easiest'],
          ['短い母音（母音字1つ）+ 子音字1つ：最後の文字を重ねる', 'big → bigger', 'biggest'],
          ['長い語：more / most', 'popular → more popular', 'most popular'],
          ['不規則', 'good / well → better', 'best'],
          ['不規則', 'bad → worse', 'worst'],
        ],
      },
      { type: 'heading', text: '文の形', level: 2 },
      {
        type: 'table',
        headers: ['意味', '形', '例'],
        rows: [
          ['A は B より〜', 'A … 比較級 + than B', 'This box is bigger than that one.'],
          ['A は（範囲）でいちばん〜', 'A … the + 最上級 + in / of …', 'This is the best donut in the shop.'],
          ['A は B と同じくらい〜', 'A … as + 原級 + as B', 'Ken is as tall as Tom.'],
          ['A は B ほど〜ない', "A … not as + 原級 + as B", "Tea isn't as popular as coffee here."],
        ],
      },
      {
        type: 'term',
        term: 'in と of の使い分け',
        description: '最上級のあと、場所や集団には in（in Japan, in the class）、同じ種類の数や仲間には of（of the three, of all）を使う。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'The honey donut is sweeter than the chocolate one.', ja: 'ハニードーナツはチョコのものより甘いです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This is the most popular donut in our shop.', ja: 'これは当店でいちばん人気のドーナツです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Your English is getting better.', ja: 'あなたの英語はどんどん上手になっています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This box is as big as that one.', ja: 'この箱はあの箱と同じくらいの大きさです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Monday is the busiest day of the week.', ja: '月曜日は1週間でいちばん忙しい日です。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '短い語は -er / -est、長い語は more / most。',
          'good / well → better → best、bad → worse → worst は不規則。',
          '比較級 + than「〜より」、the + 最上級 + in / of「〜の中でいちばん」。',
          'as + 原級 + as は「同じくらい」、not as … as は「〜ほど…ない」。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'This donut is ___ than that one.',
        choices: ['sweet', 'sweeter', 'sweetest', 'more sweeter'],
        answerIndex: 1,
        explanation: 'than があるので比較級。sweet は短い語なので sweeter です。',
      },
      {
        id: 'q2',
        prompt: 'This is the ___ book of the three.',
        choices: ['interesting', 'more interesting', 'most interesting', 'interestingest'],
        answerIndex: 2,
        explanation: '3つの中でいちばんなので最上級。長い語は the most interesting です。',
      },
      {
        id: 'q3',
        prompt: 'good の比較級として正しいのは？',
        choices: ['gooder', 'more good', 'better', 'best'],
        answerIndex: 2,
        explanation: 'good は不規則変化で good → better → best です。',
      },
      {
        id: 'q4',
        prompt: '「ケンはトムと同じくらいの背の高さです」として正しいのは？',
        choices: ['Ken is as tall as Tom.', 'Ken is as taller as Tom.', 'Ken is tall than Tom.', 'Ken is the tallest as Tom.'],
        answerIndex: 0,
        explanation: '「同じくらい〜」は as + 原級（もとの形）+ as です。',
      },
      {
        id: 'q5',
        prompt: 'Mt. Fuji is the highest mountain ___ Japan.',
        choices: ['of', 'in', 'than', 'as'],
        answerIndex: 1,
        explanation: 'Japan は場所なので in を使います。',
      },
    ],
  },
};
