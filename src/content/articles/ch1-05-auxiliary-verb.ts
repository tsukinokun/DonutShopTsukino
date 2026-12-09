import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-auxiliary',
  slug: 'auxiliary-verb',
  title: '助動詞(can)',
  summary: '「できる」「してもいい」「〜してくれる？」を表す、一番身近な助動詞。',
  rewardId: 'reward-auxiliary',
  sections: {
    intro: [
      {
        type: 'text',
        text: 'can は「できる」「してもいい」「〜してくれる？」を表す、一番身近な助動詞です。ドーナツ屋でも「焼けますよ」「どうぞ召し上がって」「ここに座ってもいいですか？」とよく出てきます。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'can のルールはシンプルです。主語の形にかかわらず can はそのまま、うしろの動詞はいつも原形です。どんな意味で使うかを表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['意味', '使い方', '例'],
        rows: [
          ['できる（能力）', '何ができるか', 'I can bake.'],
          ['してもいい（許可）', 'ゆるやかな許可を与える', 'You can sit down.'],
          ['〜してくれる？（依頼）', 'ていねいに頼む', 'Can you help me?'],
        ],
      },
      {
        type: 'heading',
        text: '形のポイント',
        level: 2,
      },
      {
        type: 'list',
        items: [
          'can のうしろはいつも原形（bake / sit / help など）。',
          '三人称単数でも -s はつかない：He can bake.',
          '否定は cannot / can\'t、疑問は Can you...? のように can を文頭へ。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（自分）' },
      { type: 'example', en: 'I can bake donuts.', ja: 'わたしはドーナツを焼けます。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（お客さんへ）' },
      { type: 'example', en: 'You can sit down.', ja: 'どうぞお座りください。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（同僚へ）' },
      { type: 'example', en: 'Can you help me?', ja: '手伝ってくれますか？', speakable: true, speaker: 'tsukino' },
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
          'can は「できる」「してもいい」「〜してくれる？」を表す。',
          'うしろの動詞はいつも原形。',
          '否定は can\'t、疑問は Can you...? のように can を前に出す。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「わたしは焼けます」を英訳すると？',
        choices: ['I can bakes.', 'I can bake.', 'I cans bake.', 'I baking.'],
        answerIndex: 1,
        explanation: '助動詞 can のうしろは原形 bake です。',
      },
      {
        id: 'q2',
        prompt: 'He ___ swim. の空欄に入るのは？',
        choices: ['can', 'cans', 'canning', 'is can'],
        answerIndex: 0,
        explanation: '三人称単数でも助動詞は can のまま、-s はつきません。',
      },
      {
        id: 'q3',
        prompt: '「どうぞお座りください」を can で英訳すると？',
        choices: ['You can sit down.', 'You can sits down.', 'Can you sit down?', 'You cans sit down.'],
        answerIndex: 0,
        explanation: '許可は You can + 原形 です。',
      },
      {
        id: 'q4',
        prompt: '「手伝ってくれますか？」を英訳すると？',
        choices: ['You can help me.', 'Can you help me?', 'You help me can.', 'Can help you me?'],
        answerIndex: 1,
        explanation: '依頼は Can you...? のように can を文頭に出します。',
      },
    ],
  },
};
