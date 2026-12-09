import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-subjunctive-past-perfect',
  slug: 'subjunctive-past-perfect',
  title: '仮定法過去完了・I wish',
  summary: '「あのとき〜していたら」と過去をふり返る形と、願いを表す I wish。',
  rewardId: 'reward-subjunctive-past-perfect',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '昨日、限定ドーナツを買いそびれました…。もっと早く行けばよかった。' },
          { speakerId: 'tsukino', text: 'その「もし早く行っていたら、買えたのに」が、今日の仮定法過去完了です。' },
          { speakerId: 'student', text: '仮定法過去（If I were …）とは違うんですか？' },
          { speakerId: 'tsukino', text: '仮定法過去は「今」の想像、仮定法過去完了は「過去」の想像です。時制をひとつ前にずらすのがポイントですよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'table',
        headers: ['種類', 'if の中', '主節', '意味'],
        rows: [
          ['仮定法過去', '過去形（were）', 'would（could / might）+ 原形', '今〜なら、…するのに'],
          ['仮定法過去完了', 'had + 過去分詞', 'would（could / might）have + 過去分詞', 'あのとき〜だったら、…したのに'],
        ],
      },
      { type: 'heading', text: 'I wish の2つの形', level: 2 },
      {
        type: 'table',
        headers: ['形', '意味', '例'],
        rows: [
          ['I wish + 過去形', '今〜ならいいのに', 'I wish I had more time.'],
          ['I wish + had + 過去分詞', 'あのとき〜だったらよかったのに', 'I wish I had gone earlier.'],
        ],
      },
      {
        type: 'term',
        term: 'if の省略（倒置）',
        description: 'If I had known → Had I known のように、if を消して had を前に出すことがある。かたい文章や TOEIC の Part 5 で出る。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'If I had left earlier, I would have caught the train.', ja: 'もっと早く出ていたら、電車に間に合ったのに。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'If we had known about the sale, we would have visited the store.', ja: 'セールのことを知っていたら、その店に行ったのに。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I wish I had bought the limited donut yesterday.', ja: '昨日、限定ドーナツを買っておけばよかった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Had I known the deadline, I would have finished sooner.', ja: '締め切りを知っていたら、もっと早く終えたのに。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '仮定法過去完了は If + had + 過去分詞, would have + 過去分詞。過去の事実と違うことを想像する。',
          'I wish + 過去形は「今」、I wish + had + 過去分詞は「過去」への願い。',
          'If を省略すると Had I known … のように had が前に出る。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'If she had studied harder, she ___ the exam.',
        choices: ['will pass', 'would pass', 'would have passed', 'had passed'],
        answerIndex: 2,
        explanation: 'if の中が had studied（仮定法過去完了）なので、主節は would have + 過去分詞です。',
      },
      {
        id: 'q2',
        prompt: '「あのとき、彼に本当のことを言っていればよかった」は？',
        choices: [
          'I wish I told him the truth.',
          'I wish I had told him the truth.',
          'I wish I tell him the truth.',
          'I wish I would tell him the truth.',
        ],
        answerIndex: 1,
        explanation: '過去への後悔なので I wish + had + 過去分詞です。',
      },
      {
        id: 'q3',
        prompt: '___ I known about the traffic, I would have taken the subway.',
        choices: ['If', 'Had', 'Have', 'Did'],
        answerIndex: 1,
        explanation: 'If I had known の if を省略した倒置の形 Had I known です。',
      },
      {
        id: 'q4',
        prompt: '「今もっと時間があればいいのに」は？',
        choices: ['I wish I have more time.', 'I wish I had more time.', 'I wish I had had more time.', 'I wish I will have more time.'],
        answerIndex: 1,
        explanation: '今の願いは I wish + 過去形。had more time です。',
      },
    ],
  },
};
