import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-plural-noun',
  slug: 'plural-noun',
  title: '名詞の複数形',
  summary: '「1つ」と「2つ以上」で形が変わる名詞。-s / -es のつけ方と、数えられない名詞。',
  rewardId: 'reward-plural-noun',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '日本語では「ドーナツ1個」も「ドーナツ3個」も、ドーナツのままですよね。' },
          { speakerId: 'student', text: 'はい、変わりません。' },
          { speakerId: 'tsukino', text: '英語では、2つ以上になると形が変わるんです。a donut → three donuts のように。' },
          { speakerId: 'student', text: '後ろに s がつくんですね！' },
          { speakerId: 'tsukino', text: 'そうです。ただ、つけ方にいくつかルールがあるので一緒に見ていきましょう。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '単数と複数',
        reading: 'たんすうとふくすう',
        description: '1つのものを単数、2つ以上を複数という。単数の名詞には a / an をつけ、複数の名詞は -s などの形にする。',
      },
      { type: 'heading', text: '複数形の作り方', level: 2 },
      {
        type: 'table',
        headers: ['名詞の終わり', 'つけ方', '例'],
        rows: [
          ['ふつう', '-s', 'donut → donuts, cup → cups'],
          ['-s, -sh, -ch, -x', '-es', 'box → boxes, dish → dishes, peach → peaches'],
          ['子音字 + y', 'y を i にかえて -es', 'cherry → cherries, city → cities'],
          ['-f, -fe', 'f(e) を v にかえて -es', 'knife → knives, leaf → leaves（roof → roofs など例外あり）'],
          ['-o', '-es が多い', 'potato → potatoes, tomato → tomatoes（piano → pianos など例外あり）'],
          ['形が大きく変わる', '特別な形', 'child → children, man → men, foot → feet'],
        ],
      },
      { type: 'heading', text: 'a と an', level: 2 },
      {
        type: 'text',
        text: '単数の名詞には a をつけます。ただし、発音が母音（ア・イ・ウ・エ・オに近い音）で始まる名詞には an を使います。an apple, an egg, an hour（h を読まないので an）。',
      },
      {
        type: 'term',
        term: '数えられない名詞',
        description: 'water（水）、milk（牛乳）、sugar（砂糖）、money（お金）などは数えられないので、a もつけず -s もつけない。数えるときは a glass of milk（牛乳1杯）のように言う。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I want two donuts, please.', ja: 'ドーナツを2つください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'These boxes are for the cherries.', ja: 'これらの箱はさくらんぼ用です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The children love our shop.', ja: '子どもたちは私たちの店が大好きです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I eat an apple every morning.', ja: '私は毎朝りんごを1個食べます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Can I have a glass of milk?', ja: '牛乳を1杯もらえますか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '2つ以上の名詞は、ふつう -s をつける。-s / -sh / -ch / -x で終わる名詞は -es。',
          '子音字 + y は ies、-f(e) は ves、child → children などの特別な形もある。',
          '単数には a、母音の音で始まる名詞には an。',
          'water / milk / money などの数えられない名詞は a も -s もつけない。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'box の複数形は？',
        choices: ['boxs', 'boxes', 'boxies', 'box'],
        answerIndex: 1,
        explanation: '-x で終わる名詞は -es をつけて boxes です。',
      },
      {
        id: 'q2',
        prompt: 'child の複数形は？',
        choices: ['childs', 'childes', 'children', 'childrens'],
        answerIndex: 2,
        explanation: 'child の複数形は特別な形の children です。',
      },
      {
        id: 'q3',
        prompt: 'I have ___ egg.',
        choices: ['a', 'an', 'two', 'some a'],
        answerIndex: 1,
        explanation: 'egg は母音の音で始まるので an です。two なら eggs と複数形が必要です。',
      },
      {
        id: 'q4',
        prompt: 'party の複数形は？',
        choices: ['partys', 'parties', 'partyes', 'party'],
        answerIndex: 1,
        explanation: '「子音字 + y」なので y を i にかえて parties です。',
      },
      {
        id: 'q5',
        prompt: '数えられない名詞はどれ？',
        choices: ['donut', 'cup', 'water', 'box'],
        answerIndex: 2,
        explanation: 'water は数えられない名詞。a glass of water のように数えます。',
      },
    ],
  },
};
