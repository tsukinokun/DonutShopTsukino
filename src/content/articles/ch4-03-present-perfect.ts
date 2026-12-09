import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-present-perfect',
  slug: 'present-perfect',
  title: '現在完了',
  summary: '「have + 過去分詞」で、経験・継続・完了を表す。',
  rewardId: 'reward-present-perfect',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '先生はこのお店を何年やっているんですか？' },
          { speakerId: 'tsukino', text: 'I have run this shop for ten years. 10年前から今までずっと、です。' },
          { speakerId: 'student', text: 'I ran this shop. とは違うんですか？' },
          { speakerId: 'tsukino', text: 'I ran だと「過去にやっていた（今はやめた）」に聞こえます。have + 過去分詞は、過去から「今」へつながっていることを表すんです。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '現在完了',
        reading: 'げんざいかんりょう',
        description: 'have / has + 過去分詞。過去のことが今とつながっている（今の状態に影響している）ことを表す。he / she / it は has。',
      },
      {
        type: 'table',
        headers: ['用法', '意味', 'よくいっしょに使う語', '例'],
        rows: [
          ['経験', '〜したことがある', 'ever, never, before, once, 〜 times', 'I have been to Hawaii twice.'],
          ['継続', 'ずっと〜している', 'for（期間）, since（起点）, How long', 'She has lived here since 2020.'],
          ['完了・結果', 'ちょうど〜した・もう〜してしまった', 'just, already, yet', 'I have just finished my work.'],
        ],
      },
      {
        type: 'table',
        headers: ['文の種類', '形', '例'],
        rows: [
          ['否定', "haven't / hasn't + 過去分詞", "I haven't eaten lunch yet."],
          ['疑問', 'Have / Has + 主語 + 過去分詞 …?', 'Have you ever seen snow? — Yes, I have.'],
        ],
      },
      {
        type: 'term',
        term: '過去をはっきり表す語とは使えない',
        description: 'yesterday, last week, in 2010, ago, When …? など「過去のいつか」をはっきり言う語があるときは過去形を使う。× I have seen him yesterday. → ○ I saw him yesterday.',
      },
      {
        type: 'term',
        term: 'have been to と have gone to',
        description: 'have been to は「行ったことがある（経験）」や「行ってきたところだ」。has gone to は「行ってしまって今ここにいない」。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I have run this shop for ten years.', ja: '私はこの店を10年間営業しています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Have you ever tried a matcha donut?', ja: '抹茶ドーナツを食べたことはありますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The bread has just come out of the oven.', ja: 'パンがちょうどオーブンから出てきたところです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "We haven't decided on the new menu yet.", ja: '新しいメニューはまだ決めていません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She has gone to the bank.', ja: '彼女は銀行に行っています（今ここにいません）。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '現在完了は have / has + 過去分詞。過去と今をつなぐ。',
          '経験（ever / never）・継続（for / since）・完了（just / already / yet）。',
          'yesterday や ago など過去をはっきり言う語とは使わず、過去形にする。',
          'has been to は経験、has gone to は「行ってしまって今いない」。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'She ___ in Tokyo since 2018.',
        choices: ['lives', 'lived', 'has lived', 'is living'],
        answerIndex: 2,
        explanation: 'since 2018（2018年から今まで）なので現在完了の継続 has lived です。',
      },
      {
        id: 'q2',
        prompt: 'Have you ever ___ to Okinawa?',
        choices: ['go', 'went', 'been', 'going'],
        answerIndex: 2,
        explanation: '「〜に行ったことがある」は have been to。ever は経験をたずねる語です。',
      },
      {
        id: 'q3',
        prompt: 'I ___ him yesterday.',
        choices: ['have seen', 'saw', 'have saw', 'has seen'],
        answerIndex: 1,
        explanation: 'yesterday は過去をはっきり表す語なので、現在完了ではなく過去形 saw です。',
      },
      {
        id: 'q4',
        prompt: "I haven't finished my homework ___.",
        choices: ['already', 'yet', 'just', 'ever'],
        answerIndex: 1,
        explanation: '否定文の「まだ〜していない」は yet。already はふつう肯定文で使います。',
      },
      {
        id: 'q5',
        prompt: '「ケンは東京に行ってしまって、今ここにいません」に合うのは？',
        choices: ['Ken has been to Tokyo.', 'Ken has gone to Tokyo.', 'Ken went to Tokyo before.', 'Ken has never been to Tokyo.'],
        answerIndex: 1,
        explanation: 'has gone to は「行ってしまって今ここにいない」を表します。',
      },
    ],
  },
};
