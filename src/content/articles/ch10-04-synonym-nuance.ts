import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-synonym-nuance',
  slug: 'synonym-nuance',
  title: '類義語のニュアンス',
  summary: 'say / tell / speak / talk、rise / raise。意味が近い単語は「使い方」で選ぶ。',
  rewardId: 'reward-synonym-nuance',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '選択肢が say / tell / speak / talk…全部「言う」に見えます。' },
          { speakerId: 'tsukino', text: '990点の語彙問題は、意味ではなく「使い方」で決まることが多いんです。目的語をとるか、前置詞は何か、です。' },
          { speakerId: 'student', text: '意味じゃなくて、形で選ぶんですね。' },
          { speakerId: 'tsukino', text: 'はい。よく出るペアをまとめておきましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '「言う」の4兄弟', level: 2 },
      {
        type: 'table',
        headers: ['動詞', '形', '例'],
        rows: [
          ['say', 'say + 内容 / say that ...', 'She said that she was busy.'],
          ['tell', 'tell + 人 + 内容', 'Please tell me the details.'],
          ['speak', 'speak + 言語 / speak to 人', 'He speaks three languages.'],
          ['talk', 'talk to / with 人 about ...', "Let's talk about the plan."],
        ],
      },
      { type: 'heading', text: 'まぎらわしいペア', level: 2 },
      {
        type: 'table',
        headers: ['ペア', 'ちがい'],
        rows: [
          ['rise / raise', 'rise は自動詞（上がる）、raise は他動詞（〜を上げる）'],
          ['lie / lay', 'lie は自動詞（横になる）、lay は他動詞（〜を置く）'],
          ['remind / remember', 'remind は人に思い出させる（remind 人 of / to）、remember は自分が覚えている'],
          ['suggest / recommend / propose', 'すべて「提案」。suggest は人を目的語にとれない（suggest that ...）'],
          ['affect / effect', 'affect は動詞（影響する）、effect は名詞（効果）'],
          ['economic / economical', 'economic は経済の、economical は節約になる'],
        ],
      },
      {
        type: 'term',
        term: '自動詞と他動詞',
        description: '自動詞は目的語をとらない（Prices rose.）。他動詞は目的語が必要（They raised prices.）。空所のうしろに目的語があるかを確かめる。',
      },
    ],
    examples: [
      { type: 'text', text: '使い方に注目しましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'The company raised its prices by five percent.', ja: '会社は価格を5パーセント上げた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Prices rose sharply last month.', ja: '先月、価格が急に上がった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This is to remind you of tomorrow\'s deadline.', ja: '明日の締め切りをお知らせ（念押し）します。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The consultant suggested that we reduce costs.', ja: 'コンサルタントは費用を減らすよう提案した。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Hybrid cars are more economical to drive.', ja: 'ハイブリッド車は運転するのに経済的（節約になる）だ。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'say は内容、tell は「人 + 内容」、speak は言語、talk は about と組む。',
          'rise / lie は自動詞、raise / lay は他動詞。うしろの目的語を確かめる。',
          'remind 人 of / to …、suggest は人を目的語にとらない。',
          'economic（経済の）と economical（節約になる）を区別する。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Could you ___ me how to use this machine?',
        choices: ['say', 'tell', 'speak', 'talk'],
        answerIndex: 1,
        explanation: 'tell + 人 + 内容。「私に使い方を教えて」なので tell です。',
      },
      {
        id: 'q2',
        prompt: 'The government plans to ___ the minimum wage next year.',
        choices: ['rise', 'raise', 'arise', 'rose'],
        answerIndex: 1,
        explanation: 'the minimum wage という目的語があるので他動詞 raise です。',
      },
      {
        id: 'q3',
        prompt: 'This e-mail is to ___ you that the office will close early on Friday.',
        choices: ['remember', 'remind', 'suggest', 'say'],
        answerIndex: 1,
        explanation: 'remind 人 that …（人に〜を思い出させる）。remember は人を目的語にとって「思い出させる」意味にはなりません。',
      },
      {
        id: 'q4',
        prompt: 'The new tax law will ___ small businesses.',
        choices: ['effect', 'affect', 'effective', 'affection'],
        answerIndex: 1,
        explanation: '「〜に影響する」という動詞は affect。effect は名詞です。',
      },
    ],
  },
};
