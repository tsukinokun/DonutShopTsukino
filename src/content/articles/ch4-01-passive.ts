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
        type: 'text',
        text: '受け身は「だれかに〜される」「〜された」を表す形です。ドーナツが「焼かれる」「売られる」など、動作を受ける側を主役にするときに使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '受け身は「be動詞 + 過去分詞」で作ります。be動詞は主語や時制で am / is / are / was / were に変わり、うしろの動詞はいつも過去分詞です。まずは形の一覧を見てみましょう。',
      },
      {
        type: 'table',
        headers: ['時制', '形', '例'],
        rows: [
          ['現在', 'am / is / are + 過去分詞', 'Donuts are baked.'],
          ['過去', 'was / were + 過去分詞', 'The shop was opened.'],
          ['未来', 'will be + 過去分詞', 'Donuts will be sold.'],
        ],
      },
      {
        type: 'heading',
        text: '能動と受動のちがい',
        level: 2,
      },
      {
        type: 'list',
        items: [
          '能動：I bake donuts.（わたしが焼く）。',
          '受動：Donuts are baked (by me).（ドーナツが焼かれる）。',
          '「される側」を主語にし、by で「する人」を置くこともできる。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（出来上がり）' },
      { type: 'example', en: 'Donuts are baked.', ja: 'ドーナツは焼かれます。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（開店）' },
      { type: 'example', en: 'The shop was opened.', ja: 'お店は開けられました。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（予定）' },
      { type: 'example', en: 'Donuts will be sold.', ja: 'ドーナツは売られるでしょう。', speakable: true, speaker: 'tsukino' },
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
          '受け身は「be動詞 + 過去分詞」。',
          'be動詞は主語や時制で変わる。',
          '「される側」を主語にする。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「ドーナツは焼かれます」を英訳すると？',
        choices: ['Donuts bake.', 'Donuts are baked.', 'Donuts baked.', 'Donuts baking.'],
        answerIndex: 1,
        explanation: '受け身は are + 過去分詞 で Donuts are baked です。',
      },
      {
        id: 'q2',
        prompt: '「お店は開けられました」を英訳すると？',
        choices: ['The shop opens.', 'The shop was opened.', 'The shop is opened.', 'The shop opened.'],
        answerIndex: 1,
        explanation: '過去の受け身は was + 過去分詞 です。',
      },
      {
        id: 'q3',
        prompt: '受け身の形として正しいのは？',
        choices: ['be + 原形', 'be + 過去分詞', 'be + -ing', 'be + to do'],
        answerIndex: 1,
        explanation: '受け身は be動詞 + 過去分詞 です。',
      },
      {
        id: 'q4',
        prompt: '「ドーナツは売られるでしょう」を英訳すると？',
        choices: ['Donuts sell.', 'Donuts are sold.', 'Donuts will be sold.', 'Donuts sold.'],
        answerIndex: 2,
        explanation: '未来の受け身は will be + 過去分詞 です。',
      },
    ],
  },
};
