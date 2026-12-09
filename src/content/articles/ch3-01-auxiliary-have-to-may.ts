import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-auxiliary-have-to-may',
  slug: 'auxiliary-have-to-may',
  title: '助動詞(must/have to/should/may)',
  summary: '「しなければ」「してもいい」「〜したほうがいい」を表す、義務と許可の助動詞。',
  rewardId: 'reward-auxiliary-have-to-may',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '先生、まだ帰らないんですか？' },
          { speakerId: 'tsukino', text: 'I have to clean the kitchen. キッチンを掃除しなければならないんです。' },
          { speakerId: 'student', text: '「しなければならない」は must じゃないんですか？' },
          { speakerId: 'tsukino', text: 'must も使えます。ただ、否定にすると意味が大きく変わるんです。今日は must / have to / should / may を、否定文まで含めて整理しましょう。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '助動詞',
        reading: 'じょどうし',
        description: '動詞の前に置いて意味をつけ足す言葉。あとの動詞は原形。have to は助動詞と同じはたらきをする表現。',
      },
      {
        type: 'table',
        headers: ['形', '意味', '例'],
        rows: [
          ['must + 原形', '〜しなければならない（話し手が強く思う）', 'I must finish this today.'],
          ['have to + 原形', '〜しなければならない（決まり・状況から）', 'I have to wear a cap at work.'],
          ['should + 原形', '〜したほうがいい・〜すべき（アドバイス）', 'You should try this donut.'],
          ['may + 原形', '〜してもよい（ていねいな許可）/ 〜かもしれない', 'You may sit here. / It may rain.'],
        ],
      },
      { type: 'heading', text: '否定にすると意味が変わる', level: 2 },
      {
        type: 'table',
        headers: ['否定の形', '意味', '例'],
        rows: [
          ["must not (mustn't)", '〜してはいけない（禁止）', "You mustn't touch the oven."],
          ["don't have to", '〜しなくてもよい（必要なし）', "You don't have to pay now."],
          ["shouldn't", '〜しないほうがいい', "You shouldn't eat too much."],
        ],
      },
      {
        type: 'term',
        term: 'have to の形',
        description: '主語が he / she / it なら has to、過去は had to。must には過去形がないので「〜しなければならなかった」は had to で表す。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I have to clean the kitchen.', ja: '私はキッチンを掃除しなければなりません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "You mustn't touch the hot oven.", ja: '熱いオーブンにさわってはいけません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "You don't have to pay now.", ja: '今はお支払いいただかなくても大丈夫です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'You should try the lemon donut.', ja: 'レモンドーナツを食べてみるといいですよ。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'May I use the restroom?', ja: 'お手洗いを使ってもよろしいですか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She had to work late yesterday.', ja: '彼女は昨日遅くまで働かなければなりませんでした。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'must / have to は「〜しなければならない」。he / she / it なら has to。',
          "mustn't は「してはいけない」、don't have to は「しなくてよい」。",
          'should は「〜したほうがいい」というアドバイス。',
          'may は「〜してもよい」「〜かもしれない」。May I …? はていねいに許可を求める言い方。',
          '「〜しなければならなかった」は had to。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'She ___ get up early every day.',
        choices: ['have to', 'has to', 'must to', 'haves to'],
        answerIndex: 1,
        explanation: '主語 She には has to。must のあとに to はつきません。',
      },
      {
        id: 'q2',
        prompt: '「明日は日曜日なので、早起きしなくてもいい」の空欄は？ It\'s Sunday tomorrow, so you ___ get up early.',
        choices: ["mustn't", "don't have to", "shouldn't", 'must'],
        answerIndex: 1,
        explanation: "「しなくてもよい（必要がない）」は don't have to。mustn't は「してはいけない」です。",
      },
      {
        id: 'q3',
        prompt: '友だちへのアドバイス「その映画は見たほうがいいよ」として最も自然なのは？',
        choices: ['You should see the movie.', "You mustn't see the movie.", "You don't have to see the movie.", 'You had to see the movie.'],
        answerIndex: 0,
        explanation: '「〜したほうがいい」というアドバイスは should です。',
      },
      {
        id: 'q4',
        prompt: '「昨日、私は残業しなければなりませんでした」として正しいのは？',
        choices: ['I must work late yesterday.', 'I had to work late yesterday.', 'I have to worked late yesterday.', 'I musted work late yesterday.'],
        answerIndex: 1,
        explanation: 'must には過去形がないので、過去は had to + 原形で表します。',
      },
      {
        id: 'q5',
        prompt: '館内の注意書き「ここで写真を撮ってはいけません」に合うのは？',
        choices: ["You don't have to take photos here.", "You mustn't take photos here.", 'You may take photos here.', 'You should take photos here.'],
        answerIndex: 1,
        explanation: "禁止は mustn't（must not）です。",
      },
    ],
  },
};
