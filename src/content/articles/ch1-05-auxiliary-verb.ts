import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-auxiliary',
  slug: 'auxiliary-verb',
  title: '助動詞(can)',
  summary: '「〜できる」「〜してもいい」「〜してくれる？」を表す can。',
  rewardId: 'reward-auxiliary',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「私はドーナツを作れます」はどう言いますか？' },
          { speakerId: 'tsukino', text: 'I can make donuts. です。動詞の前に can を置くと「〜できる」になります。' },
          { speakerId: 'student', text: 'She can makes …？ -s はいりますか？' },
          { speakerId: 'tsukino', text: 'いりません！can のあとはいつも原形（もとの形）。主語が何でも can の形も変わらないので、とても使いやすいんですよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '助動詞',
        reading: 'じょどうし',
        description: '動詞の前に置いて、「できる」「してもよい」などの意味をつけ足す言葉。can, will, must, may など。あとに続く動詞はいつも原形。',
      },
      { type: 'heading', text: 'can の3つの意味', level: 2 },
      {
        type: 'table',
        headers: ['意味', '例'],
        rows: [
          ['〜できる（能力）', 'I can swim.（私は泳げます）'],
          ['〜してもよい（許可）', 'You can sit here.（ここに座ってもいいですよ）'],
          ['〜してくれる？（依頼）', 'Can you help me?（手伝ってくれる？）'],
        ],
      },
      { type: 'heading', text: '否定文と疑問文', level: 2 },
      {
        type: 'table',
        headers: ['文の種類', '作り方', '例'],
        rows: [
          ['否定文', 'cannot / can\'t + 原形', "He can't drive.（彼は運転できない）"],
          ['疑問文', 'Can + 主語 + 原形 …?', 'Can she cook? — Yes, she can. / No, she can\'t.'],
        ],
      },
      {
        type: 'term',
        term: 'Can I …? と Could you …?',
        description: 'Can I …? は「〜してもいいですか」。Could you …? は Can you …? よりていねいな依頼。お店では Could you … ? がよく使われる。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I can make ten donuts in an hour.', ja: '私は1時間で10個のドーナツを作れます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'You can choose any flavor.', ja: 'どの味を選んでもいいですよ。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I can't eat any more.", ja: 'もうこれ以上食べられません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Can I have a box, please?', ja: '箱をいただけますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Could you open the door for me?', ja: 'ドアを開けていただけますか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'can は「できる」「してもよい」「してくれる？」。',
          'can のあとは主語が何でも動詞の原形（-s はつけない）。',
          "否定は cannot / can't、疑問文は Can + 主語 + 原形 …?",
          'Can I …? は許可を求める、Could you …? はていねいな依頼。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'She can ___ the piano.',
        choices: ['play', 'plays', 'playing', 'to play'],
        answerIndex: 0,
        explanation: 'can のあとは動詞の原形 play です。',
      },
      {
        id: 'q2',
        prompt: '「私は速く走れません」は？',
        choices: ["I can't run fast.", "I don't can run fast.", "I can't runs fast.", "I not can run fast."],
        answerIndex: 0,
        explanation: "否定は can't + 原形。do は使いません。",
      },
      {
        id: 'q3',
        prompt: '___ I use this pen? — Sure.',
        choices: ['Do', 'Am', 'Can', 'Does'],
        answerIndex: 2,
        explanation: '「このペンを使ってもいいですか」と許可を求める Can I …? です。',
      },
      {
        id: 'q4',
        prompt: '「Can you help me?」の意味として正しいのは？',
        choices: ['あなたは私を助けました', '手伝ってくれる？', '私は手伝えます', '手伝ってはいけません'],
        answerIndex: 1,
        explanation: 'Can you …? は「〜してくれる？」という依頼の表現です。',
      },
    ],
  },
};
