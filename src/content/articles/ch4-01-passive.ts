import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-passive',
  slug: 'passive',
  title: '受け身',
  summary: '「be + 過去分詞」で、「〜される」を表す形。',
  rewardId: 'reward-passive',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'このドーナツ、どこで作られているんですか？' },
          { speakerId: 'tsukino', text: 'These donuts are made in our kitchen. 店の奥のキッチンで作られています。' },
          { speakerId: 'student', text: 'are made で「作られる」になるんですね。' },
          { speakerId: 'tsukino', text: 'はい。「だれが作るか」より「何が作られるか」を話したいときに使う形です。TOEIC でも毎回たくさん出てきますよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '受け身（受動態）',
        reading: 'うけみ（じゅどうたい）',
        description: 'be動詞 + 過去分詞 で「〜される・〜された」を表す形。する側（動作をする人）を言うときは by … を使う。',
      },
      {
        type: 'table',
        headers: ['', '形', '例'],
        rows: [
          ['ふつうの文（能動態）', '主語 + 動詞 + 目的語', 'Mika makes these donuts.'],
          ['受け身（受動態）', '目的語だったもの + be + 過去分詞 (+ by …)', 'These donuts are made by Mika.'],
        ],
      },
      { type: 'heading', text: '過去分詞の形', level: 2 },
      {
        type: 'table',
        headers: ['種類', '原形 → 過去分詞'],
        rows: [
          ['規則動詞（過去形と同じ -ed）', 'clean → cleaned, use → used'],
          ['不規則動詞', 'make → made, write → written, eat → eaten, sell → sold, build → built'],
        ],
      },
      { type: 'heading', text: '時制・否定・疑問', level: 2 },
      {
        type: 'table',
        headers: ['形', '例'],
        rows: [
          ['過去', 'The shop was built in 2010.'],
          ['未来', 'The results will be announced tomorrow.'],
          ['助動詞', 'This form must be signed.'],
          ['否定', "English isn't spoken here."],
          ['疑問', 'Was the order delivered? — Yes, it was.'],
        ],
      },
      {
        type: 'term',
        term: 'by … を言わないことが多い',
        description: 'する人がわからない・言う必要がないときは by … を省く。English is spoken in Canada.（by people は不要）',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'These donuts are made in our kitchen.', ja: 'これらのドーナツは当店のキッチンで作られています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This shop was opened in 2015.', ja: 'この店は2015年に開店しました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The cake was eaten by my brother.', ja: 'ケーキは兄に食べられてしまいました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Your order will be delivered tomorrow.', ja: 'ご注文の品は明日配達されます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Smoking is not allowed here.', ja: 'ここでの喫煙は禁止されています。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '受け身は be動詞 + 過去分詞で「〜される」。',
          'する人を言うときは by …。わからない・不要なら省く。',
          '過去は was / were、未来は will be、助動詞のあとは be + 過去分詞。',
          '否定は be動詞 + not、疑問は be動詞を主語の前に出す。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'English ___ in many countries.',
        choices: ['speaks', 'is speaking', 'is spoken', 'spoke'],
        answerIndex: 2,
        explanation: '英語は「話される」側なので受け身 is spoken です。',
      },
      {
        id: 'q2',
        prompt: 'This bridge ___ in 1990.',
        choices: ['built', 'is built', 'was built', 'was building'],
        answerIndex: 2,
        explanation: '1990年という過去に「建てられた」ので was built です。',
      },
      {
        id: 'q3',
        prompt: 'write の過去分詞は？',
        choices: ['wrote', 'written', 'writed', 'writing'],
        answerIndex: 1,
        explanation: 'write – wrote – written。wrote は過去形です。',
      },
      {
        id: 'q4',
        prompt: 'The report must ___ by Friday.',
        choices: ['finish', 'be finished', 'finished', 'is finished'],
        answerIndex: 1,
        explanation: '報告書は「仕上げられる」側。助動詞のあとは be + 過去分詞です。',
      },
      {
        id: 'q5',
        prompt: '「この手紙はだれによって書かれましたか」として正しいのは？',
        choices: ['Who wrote by this letter?', 'Who was this letter written by?', 'Who did this letter written by?', 'Who is this letter wrote by?'],
        answerIndex: 1,
        explanation: '受け身の疑問文 Was this letter written by …? の「…」を Who にして文頭に出した形です。',
      },
    ],
  },
};
