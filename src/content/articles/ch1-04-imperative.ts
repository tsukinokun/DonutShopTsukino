import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-imperative',
  slug: 'imperative',
  title: '命令文',
  summary: '「〜して」「〜しないで」「〜しよう」。動詞から始まる、いちばんシンプルな文。',
  rewardId: 'reward-imperative',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'お客さんに「どうぞ、座ってください」って英語で言いたいです。' },
          { speakerId: 'tsukino', text: 'Please sit down. です。動詞から始めるだけで「〜して」という文になるんですよ。' },
          { speakerId: 'student', text: '主語の you はいらないんですか？' },
          { speakerId: 'tsukino', text: 'はい。目の前の相手に言うので、主語は言わなくても分かるんです。これを「命令文（めいれいぶん）」といいます。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '命令文',
        reading: 'めいれいぶん',
        description: '相手に「〜して」「〜しないで」と伝える文。主語を言わず、動詞の原形（もとの形）から始める。「命令」という名前だが、お願いや案内にも使う。',
      },
      {
        type: 'table',
        headers: ['形', '意味', '例'],
        rows: [
          ['動詞の原形 …', '〜して', 'Open the door.（ドアを開けて）'],
          ['Please + 動詞の原形 …', '〜してください（ていねい）', 'Please come in.（どうぞお入りください）'],
          ["Don't + 動詞の原形 …", '〜しないで', "Don't touch it.（さわらないで）"],
          ["Let's + 動詞の原形 …", '〜しましょう', "Let's eat.（食べましょう）"],
          ['Be + 形容詞 …', '〜でいて・〜にして', 'Be careful.（気をつけて）'],
        ],
      },
      {
        type: 'text',
        text: 'Be動詞の命令文は、am / is / are ではなく原形の Be を使います。否定なら Don\'t be late.（遅れないで）です。',
      },
      {
        type: 'term',
        term: 'please の位置',
        description: '文の最初でも最後でもよい。Please sit down. / Sit down, please. 最後に置くときはカンマを入れる。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'Please take one.', ja: 'おひとつどうぞ。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Wash your hands, please.', ja: '手を洗ってください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "Don't eat too fast.", ja: 'あまり急いで食べないで。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "Let's try the new donut.", ja: '新しいドーナツを食べてみましょう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Be careful. It is hot.', ja: '気をつけて。熱いですよ。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '命令文は主語を言わず、動詞の原形から始める。',
          'ていねいにするなら Please を最初か最後（カンマのあと）に。',
          "「〜しないで」は Don't + 原形、「〜しましょう」は Let's + 原形。",
          'Be動詞の命令文は Be careful. のように原形の Be を使う。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「窓を開けて」は？',
        choices: ['You open the window.', 'Open the window.', 'Opens the window.', 'Opening the window.'],
        answerIndex: 1,
        explanation: '命令文は主語を言わず、動詞の原形 Open から始めます。',
      },
      {
        id: 'q2',
        prompt: '「ここで走らないで」は？',
        choices: ["Not run here.", "Don't run here.", "Doesn't run here.", "Don't runs here."],
        answerIndex: 1,
        explanation: '「〜しないで」は Don\'t + 原形です。Doesn\'t は使わず、run に -s もつけません。',
      },
      {
        id: 'q3',
        prompt: '「一緒に歌いましょう」は？',
        choices: ["Let's sing together.", "Let's sings together.", "Let's singing together.", "Let sing together."],
        answerIndex: 0,
        explanation: "Let's のあとは動詞の原形。Let's sing です。",
      },
      {
        id: 'q4',
        prompt: '___ quiet in the library.（図書館では静かにしてね）',
        choices: ['Are', 'Is', 'Be', 'Do'],
        answerIndex: 2,
        explanation: 'quiet（静かな）は形容詞。Be動詞の命令文は原形の Be を使います。',
      },
    ],
  },
};
