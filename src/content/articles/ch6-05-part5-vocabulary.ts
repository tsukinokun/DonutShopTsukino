import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-part5-vocabulary',
  slug: 'part5-vocabulary',
  title: 'Part5 語彙問題',
  summary: '意味の違う単語が並ぶ語彙問題。空所の前後の「相性」で選ぶコツ。',
  rewardId: 'reward-part5-vocabulary',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '品詞問題はできるようになったのに、選択肢の意味がバラバラな問題で迷います。' },
          { speakerId: 'tsukino', text: 'それが語彙問題です。こちらは文の意味を考える必要がありますが、ヒントは空所のすぐ近くにあることが多いんです。' },
          { speakerId: 'student', text: 'すぐ近くですか？' },
          { speakerId: 'tsukino', text: 'はい。前置詞や名詞との「相性（組み合わせ）」で決まる問題が多いんですよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '解き方の手順', level: 2 },
      {
        type: 'list',
        items: [
          '① 選択肢の品詞がそろっていて意味が違う → 語彙問題と判断する。',
          '② 空所の前後の単語（前置詞・目的語）との組み合わせを確かめる。',
          '③ それでも決まらなければ、文全体の意味から選ぶ。',
          '④ 知らない単語で20秒以上かかるなら、勘でマークして次へ。',
        ],
      },
      { type: 'heading', text: 'TOEIC 頻出の組み合わせ', level: 2 },
      {
        type: 'table',
        headers: ['組み合わせ', '意味'],
        rows: [
          ['be eligible for', '〜の資格がある'],
          ['be responsible for', '〜の責任がある・担当している'],
          ['comply with', '（規則）に従う'],
          ['in accordance with', '〜にしたがって'],
          ['take advantage of', '〜を利用する'],
          ['meet the deadline', '締め切りに間に合わせる'],
          ['place an order', '注文する'],
        ],
      },
      {
        type: 'term',
        term: 'コロケーション',
        description: '単語どうしの自然な組み合わせのこと。make a decision（決断する）は自然だが、do a decision は不自然。第9章でさらにくわしく学ぶ。',
      },
    ],
    examples: [
      { type: 'text', text: '組み合わせごと覚えましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'All employees are eligible for the training program.', ja: '全社員がその研修を受ける資格がある。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Visitors must comply with the safety rules.', ja: '来訪者は安全規則に従わなければならない。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We worked overtime to meet the deadline.', ja: '締め切りに間に合わせるため、私たちは残業した。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Customers can take advantage of the discount until Friday.', ja: 'お客様は金曜まで割引を利用できる。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '選択肢の意味がバラバラなら語彙問題。空所の前後の組み合わせを見る。',
          'be eligible for / comply with / meet the deadline などは組み合わせで覚える。',
          '分からない問題は勘でマークして、時間を Part 7 に回す。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Only full-time staff are ___ for the annual bonus.',
        choices: ['capable', 'eligible', 'possible', 'available'],
        answerIndex: 1,
        explanation: 'be eligible for で「〜の資格がある」。capable は of と組みます。',
      },
      {
        id: 'q2',
        prompt: 'All factories must ___ with the new environmental regulations.',
        choices: ['follow', 'obey', 'comply', 'observe'],
        answerIndex: 2,
        explanation: 'with と組むのは comply。follow / obey / observe は with なしで目的語をとります。',
      },
      {
        id: 'q3',
        prompt: 'To ___ an order, please call our customer service line.',
        choices: ['place', 'put', 'set', 'give'],
        answerIndex: 0,
        explanation: 'place an order で「注文する」。決まった組み合わせです。',
      },
      {
        id: 'q4',
        prompt: 'Mr. Park is ___ for managing the company website.',
        choices: ['responsible', 'reliable', 'respectful', 'resistant'],
        answerIndex: 0,
        explanation: 'be responsible for で「〜を担当している」。',
      },
    ],
  },
};
