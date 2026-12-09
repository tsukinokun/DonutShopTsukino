import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-past-irregular',
  slug: 'past-irregular',
  title: '過去形(不規則変化)',
  summary: 'ルールを守らない過去形。go→went、eat→ate のように変わる言葉。',
  rewardId: 'reward-past-irregular',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「私は店に行きました」は I goed to the shop. ですか？' },
          { speakerId: 'tsukino', text: 'おしい！go の過去形は went です。I went to the shop.' },
          { speakerId: 'student', text: '-ed がつかない動詞もあるんですね。' },
          { speakerId: 'tsukino', text: 'はい。よく使う動詞ほど形が特別なことが多いんです。これを「不規則変化」といいます。ひとつずつ声に出して覚えましょう。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '不規則変化',
        reading: 'ふきそくへんか',
        description: '-ed をつけるルールに従わず、決まった形に変わる動詞。go → went、eat → ate など。一つひとつ覚える必要がある。',
      },
      { type: 'heading', text: 'よく使う不規則動詞', level: 2 },
      {
        type: 'table',
        headers: ['原形', '過去形', '意味'],
        rows: [
          ['go', 'went', '行く'],
          ['come', 'came', '来る'],
          ['eat', 'ate', '食べる'],
          ['have', 'had', '持っている・食べる'],
          ['make', 'made', '作る'],
          ['buy', 'bought', '買う'],
          ['see', 'saw', '見る'],
          ['get', 'got', '手に入れる'],
          ['take', 'took', '取る・持っていく'],
          ['give', 'gave', 'あたえる'],
        ],
      },
      { type: 'heading', text: '形が変わらない動詞', level: 2 },
      {
        type: 'term',
        term: 'cut / put / read',
        description: 'cut（切る）、put（置く）は過去形も同じつづり。read（読む）は過去形もつづりは read だが、発音は「レッド」に変わる。',
      },
      {
        type: 'term',
        term: '否定文・疑問文は規則動詞と同じ',
        description: "didn't / Did のあとは原形に戻す。× I didn't went. → ○ I didn't go. / Did you eat?",
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I went to the market this morning.', ja: '私は今朝市場に行きました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'He ate two donuts.', ja: '彼はドーナツを2個食べました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We made a new flavor last week.', ja: '私たちは先週新しい味を作りました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She bought a box of donuts.', ja: '彼女はドーナツを1箱買いました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I didn't see him yesterday.", ja: '私は昨日彼に会いませんでした。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '不規則動詞は -ed ではなく特別な形になる（go → went, eat → ate）。',
          'よく使う動詞ほど不規則なことが多いので、声に出して覚える。',
          'cut / put / read は過去形もつづりが同じ（read は発音が変わる）。',
          "否定文・疑問文では didn't / Did のあとを原形に戻す。",
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'go の過去形は？',
        choices: ['goed', 'went', 'gone', 'goes'],
        answerIndex: 1,
        explanation: 'go の過去形は went です。gone は過去分詞（あとの章で学びます）。',
      },
      {
        id: 'q2',
        prompt: '「私はドーナツを買いました」として正しいのは？',
        choices: ['I buyed donuts.', 'I bought donuts.', 'I buy donuts yesterday.', 'I brought donuts.'],
        answerIndex: 1,
        explanation: 'buy の過去形は bought。brought は bring（持ってくる）の過去形です。',
      },
      {
        id: 'q3',
        prompt: 'She ___ a cake for her mother last Sunday.',
        choices: ['make', 'maked', 'made', 'makes'],
        answerIndex: 2,
        explanation: 'last Sunday（この前の日曜日）は過去なので、make の過去形 made です。',
      },
      {
        id: 'q4',
        prompt: '「彼はその映画を見ませんでした」として正しいのは？',
        choices: ["He didn't saw the movie.", "He didn't see the movie.", "He don't see the movie.", "He not saw the movie."],
        answerIndex: 1,
        explanation: "didn't のあとは原形。saw ではなく see です。",
      },
      {
        id: 'q5',
        prompt: 'I put the box on the table yesterday. の put は？',
        choices: ['現在形', '過去形', '進行形', 'まちがった形'],
        answerIndex: 1,
        explanation: 'put は過去形も put。yesterday があるので過去形です。',
      },
    ],
  },
};
