import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-be-verb',
  slug: 'be-verb',
  title: 'Be動詞',
  summary: '「〜です」「〜にいる」を受け持つ小さな主役、Be動詞のはなし。',
  rewardId: 'reward-be-verb',
  sections: {
    intro: [
      {
        type: 'text',
        text: 'Be動詞は「〜です」「〜にいる」「〜である」の気配を受け持つ、小さくて大切な主役です。文章の輪郭をやさしく整えてくれます。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'Be動詞は主語（誰について話しているか）によって形が変わります。まずは、人称代名詞との対応を表でおぼえましょう。',
      },
      {
        type: 'heading',
        text: '主語とBe動詞の対応表',
        level: 2,
      },
      {
        type: 'table',
        headers: ['主語（人称代名詞）', '現在形', '意味・使い方'],
        rows: [
          ['I（私）', 'am', '話し手自身について話す'],
          ['you（あなた）', 'are', '聞き手（単数・複数どちらも）'],
          ['he（彼） / she（彼女） / it（それ）', 'is', '三人称単数'],
          ['we（私たち）', 'are', '話し手を含む複数'],
          ['they（彼ら）', 'are', '複数（人・物とも）'],
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'I（自分）' },
      { type: 'example', en: 'I am a baker.', ja: 'わたしはパン職人です。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'She（彼女）' },
      { type: 'example', en: 'She is sweet.', ja: '彼女は甘いですよ。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'We（私たち）' },
      { type: 'example', en: 'We are in the shop.', ja: 'わたしたちは店にいます。', speakable: true, speaker: 'tsukino' },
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
          'Be動詞は主語によって形が変わる：I am / you are / he・she・it is / we・they are。',
          '名詞・形容詞・場所をつなぐ“つなぐお仕事”をする。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'I ___ a student. の空欄に入るのは？',
        choices: ['am', 'is', 'are', 'be'],
        answerIndex: 0,
        explanation: '主語が I のときは am を使います。',
      },
      {
        id: 'q2',
        prompt: 'She ___ happy. の空欄に入るのは？',
        choices: ['am', 'is', 'are', 'were'],
        answerIndex: 1,
        explanation: '主語が三人称単数（She）のときは is を使います。',
      },
      {
        id: 'q3',
        prompt: 'We ___ in the garden. の空欄に入るのは？',
        choices: ['am', 'is', 'are', 'was'],
        answerIndex: 2,
        explanation: '主語が We（複数）のときは are を使います。',
      },
    ],
  },
};
