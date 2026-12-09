import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-pronoun',
  slug: 'pronoun',
  title: '人称代名詞',
  summary: '「私」「あなた」「彼」…文の主役を示す、人称代名詞のはなし。',
  rewardId: 'reward-pronoun',
  sections: {
    intro: [
      {
        type: 'text',
        text: '人称代名詞は「誰について話しているか」を示す言葉です。名前を何度もくりかえさなくてすむ、小さくて便利な主役です。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'この記事では「人称代名詞」を扱います。人称代名詞は、文の中で「誰について話しているか」を示す代名詞です。',
      },
      {
        type: 'heading',
        text: '日本語と英語の対応表',
        level: 2,
      },
      {
        type: 'text',
        text: 'まずは、日本語と英語のことばの対応を表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['日本語', '英語（主格）', '意味・使い方'],
        rows: [
          ['私', 'I', '話し手自身'],
          ['あなた', 'you', '聞き手（単数・複数どちらも）'],
          ['彼', 'he', '男性を指す第三人称'],
          ['彼女', 'she', '女性を指す第三人称'],
          ['それ', 'it', '物や動物など'],
          ['私たち', 'we', '話し手を含む複数'],
          ['彼ら', 'they', '複数（人・物とも）'],
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'I（自分）' },
      { type: 'example', en: 'I am happy.', ja: '私、うれしいです。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'You（相手）' },
      { type: 'example', en: 'You are kind.', ja: 'あなた、やさしいですね。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'It（ドーナツ1個）' },
      { type: 'example', en: 'It is sweet.', ja: 'それ、甘いですよ。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'They（ドーナツたち）' },
      { type: 'example', en: 'They are good.', ja: 'それら、美味しいですよ。', speakable: true, speaker: 'tsukino' },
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
          '人称代名詞の主格は7つ：I（私）・you（あなた）・he（彼）・she（彼女）・it（それ）・we（私たち）・they（彼ら）。',
          'Be動詞と組み合わせて使う：I am happy. / You are kind. / It is sweet. / They are good.',
          'I と you は主語でも目的語でも形が変わらない（格変化しない）。',
        ],
      },
      {
        type: 'text',
        text: '主語と目的語で形が変わるルールは、次のステップでゆっくりやっていきます。',
      },
    ],
  },
  quiz: {
      questions: [
        {
          id: 'q1',
          prompt: '「私」を表す主格の人称代名詞は？',
          choices: ['me', 'I', 'my', 'mine'],
          answerIndex: 1,
          explanation: '話し手自身は I です。',
        },
        {
          id: 'q2',
          prompt: '「あなた」を表す人称代名詞はどれ？',
          choices: ['he', 'you', 'it', 'they'],
          answerIndex: 1,
          explanation: '相手は you です。単数・複数どちらも you です。',
        },
        {
          id: 'q3',
          prompt: '「彼」を表す主格の人称代名詞は？',
          choices: ['he', 'she', 'it', 'we'],
          answerIndex: 0,
          explanation: '男性を指す第三人称は he です（対応表の「彼」）。',
        },
        {
          id: 'q4',
          prompt: '「それら」を表す人称代名詞は？',
          choices: ['it', 'they', 'she', 'I'],
          answerIndex: 1,
          explanation: '複数は they です。例文の "They are good." で使われています。',
        },
      ],
    },
  };
