import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-indirect-question',
  slug: 'indirect-question',
  title: '間接疑問文',
  summary: '「どこか知らない」を表す、疑問詞を含む名詞節。',
  rewardId: 'reward-indirect-question',
  sections: {
    intro: [
      {
        type: 'text',
        text: '間接疑問文は、「どこにあるか知らない」「いつ開くか教えて」のように、疑問の内容を文の一部として組み込む形です。ドーナツ屋でも「トッピングはどこかしら？」とつぶやくときに使います。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: '間接疑問文は「know / tell me などのうしろに、疑問詞（what / where / when など）で始まる節」を置きます。ポイントは、疑問文のときの語順（do を前に出すなど）を使わず、主語＋動詞のまま並べることです。',
      },
      {
        type: 'table',
        headers: ['直接疑問', '間接疑問', 'ちがい'],
        rows: [
          ['Where is the shop?', 'I don\'t know where the shop is.', '語順が「主語＋動詞」になる。'],
          ['When do you open?', 'Tell me when you open.', 'do を使わず原形のまま。'],
          ['What do you sell?', 'I know what you sell.', '疑問詞は文の途中に置く。'],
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
          '疑問詞で始まる節を、know / tell me などのうしろに置く。',
          '節の中は「主語＋動詞」の語順（do / does は使わない）。',
          '文末の語順が動詞で終わるので、? はつかないことが多い。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（迷って）' },
      { type: 'example', en: "I don't know where the shop is.", ja: 'お店がどこにあるか知りません。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（教えて）' },
      { type: 'example', en: 'Tell me when you open.', ja: 'いつ開くか教えてください。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（わかってる）' },
      { type: 'example', en: 'I know what you sell.', ja: 'あなたが何を売っているか知っています。', speakable: true, speaker: 'tsukino' },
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
          '間接疑問文は know / tell me などのうしろに疑問詞節を置く。',
          '節の中は「主語＋動詞」の語順（do は使わない）。',
          '「どこか・いつか・何か」を文の一部にする。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「お店がどこにあるか知りません」を英訳すると？',
        choices: ["I don't know where is the shop.", "I don't know where the shop is.", "Where is the shop I don't know.", "I don't know where the shop."],
        answerIndex: 1,
        explanation: '節の中は「主語＋動詞」の語順で where the shop is です。',
      },
      {
        id: 'q2',
        prompt: '「いつ開くか教えてください」を英訳すると？',
        choices: ['Tell me when do you open.', 'Tell me when you open.', 'When do you open tell me.', 'Tell me when opens you.'],
        answerIndex: 1,
        explanation: '間接疑問では do を使わず when you open とします。',
      },
      {
        id: 'q3',
        prompt: '間接疑問文の節の語順として正しいのは？',
        choices: ['疑問詞 + do + 主語 + 動詞', '疑問詞 + 主語 + 動詞', '主語 + 疑問詞 + 動詞', 'do + 主語 + 動詞'],
        answerIndex: 1,
        explanation: '節の中は「主語＋動詞」の語順です。',
      },
      {
        id: 'q4',
        prompt: '「あなたが何を売っているか知っています」を英訳すると？',
        choices: ['I know what you sell.', 'I know what do you sell.', 'I know you sell what.', 'What you sell I know.'],
        answerIndex: 0,
        explanation: 'what で始まる節を know のうしろに置き、語順は what you sell です。',
      },
    ],
  },
};
