import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-present-perfect-progressive',
  slug: 'present-perfect-progressive',
  title: '現在完了進行形',
  summary: '「have been + 動詞ing」で、過去からずっと続けている動作。',
  rewardId: 'reward-present-perfect-progressive',
  sections: {
    intro: [
      {
        type: 'text',
        text: '現在完了進行形は「have been + 動詞の -ing 形」で、過去のあるときから今まで「ずっと動き続けている」ことを表します。ドーナツ屋で「朝からずっと焼き続けている」ときに使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '現在完了進行形は「現在完了（have been）」と「進行形（-ing）」が合わさった形です。be動詞の過去分詞 been のうしろに -ing を置きます。まずは形の一覧を見てみましょう。',
      },
      {
        type: 'table',
        headers: ['主語', '形', '例'],
        rows: [
          ['I / you / we / they', 'have been + -ing', 'I have been baking.'],
          ['he / she / it', 'has been + -ing', 'She has been selling.'],
        ],
      },
      {
        type: 'heading',
        text: '現在完了とのちがい',
        level: 2,
      },
      {
        type: 'list',
        items: [
          '現在完了：I have baked.（焼いた、という経験・結果）。',
          '現在完了進行形：I have been baking.（ずっと焼き続けている）。',
          '「動き続けている最中」を強調するときに使う。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（朝から）' },
      { type: 'example', en: 'I have been baking donuts.', ja: 'わたしはずっとドーナツを焼き続けています。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（客席で）' },
      { type: 'example', en: 'She has been selling donuts.', ja: '彼女はずっとドーナツを売り続けています。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（行列）' },
      { type: 'example', en: 'They have been waiting.', ja: '彼らはずっと待ち続けています。', speakable: true, speaker: 'tsukino' },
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
          '現在完了進行形は「have been + 動詞の -ing 形」。',
          '過去からずっと動き続けていることを表す。',
          '三人称単数は has been + -ing。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「ずっと焼き続けています」を英訳すると？',
        choices: ['I have baked donuts.', 'I have been baking donuts.', 'I baked donuts.', 'I am baking donuts.'],
        answerIndex: 1,
        explanation: '継続の動きは have been + -ing です。',
      },
      {
        id: 'q2',
        prompt: 'She ___ selling donuts. の空欄に入るのは？',
        choices: ['have been', 'has been', 'have being', 'has being'],
        answerIndex: 1,
        explanation: '三人称単数は has been です。',
      },
      {
        id: 'q3',
        prompt: '現在完了進行形の形として正しいのは？',
        choices: ['have + 過去分詞', 'have been + -ing', 'has + 過去分詞', 'have being + -ing'],
        answerIndex: 1,
        explanation: 'have been + 動詞の -ing 形 です。',
      },
      {
        id: 'q4',
        prompt: '「彼らはずっと待ち続けている」を英訳すると？',
        choices: ['They have waited.', 'They waited.', 'They have been waiting.', 'They are wait.'],
        answerIndex: 2,
        explanation: '継続の動きは have been waiting です。',
      },
    ],
  },
};
