import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-causative-perception',
  slug: 'causative-perception',
  title: '使役動詞・知覚動詞',
  summary: 'make / let / have / get と see / hear。うしろの動詞の形がポイント。',
  rewardId: 'reward-causative-perception',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '「店長が私に掃除をさせた」は英語でどう言うと思いますか？' },
          { speakerId: 'student', text: 'The manager made me … to clean? clean?' },
          { speakerId: 'tsukino', text: '正解は made me clean。to がつかないんです。こういう「人に〜させる」動詞を使役動詞といいます。' },
          { speakerId: 'student', text: 'to がつくかつかないか、TOEIC でよく出そうですね。' },
        ],
      },
    ],
    concept: [
      {
        type: 'table',
        headers: ['動詞', '形', 'ニュアンス'],
        rows: [
          ['make', 'make + 人 + 原形', '（強制的に）〜させる'],
          ['make（受け身）', 'be made + to 原形', '〜させられる（受け身では to が復活。知覚動詞も be seen to 原形）'],
          ['let', 'let + 人 + 原形', '（許可して）〜させてあげる'],
          ['have', 'have + 人 + 原形', '（頼んで・仕事として）〜してもらう'],
          ['get', 'get + 人 + to 原形', '（説得して）〜してもらう'],
          ['help', 'help + 人 +（to）原形', '〜するのを手伝う（to はあってもなくてもよい）'],
        ],
      },
      { type: 'heading', text: '「物が〜される」ときは過去分詞', level: 2 },
      {
        type: 'text',
        text: 'have / get + 物 + 過去分詞で「物を〜してもらう・〜される」。I had my car repaired.（車を修理してもらった）',
      },
      {
        type: 'term',
        term: '知覚動詞',
        reading: 'ちかくどうし',
        description: 'see / watch / hear / feel など、見る・聞く・感じる動詞。see + 人 + 原形（〜するのを最初から最後まで見る）、see + 人 + -ing（〜しているところを見る）。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'The manager made us work late.', ja: '部長は私たちを遅くまで働かせた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please let me know your schedule.', ja: 'あなたの予定を教えてください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I will have my assistant send you the file.', ja: 'アシスタントにファイルを送らせます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We had the printer fixed yesterday.', ja: '昨日、プリンターを直してもらった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I saw him leaving the building.', ja: '彼がビルを出ていくところを見た。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'make / let / have + 人 + 原形（to なし）。',
          'get だけは get + 人 + to 原形。',
          'have / get + 物 + 過去分詞で「物を〜してもらう」。',
          '知覚動詞は see + 人 + 原形 / -ing。',
          'Let me know … はビジネスメールの定番表現。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The teacher made the students ___ the essay again.',
        choices: ['write', 'to write', 'written', 'writes'],
        answerIndex: 0,
        explanation: 'make + 人 + 原形。to はつけません。',
      },
      {
        id: 'q2',
        prompt: 'I finally got my brother ___ me with the move.',
        choices: ['help', 'to help', 'helped', 'helps'],
        answerIndex: 1,
        explanation: 'get だけは get + 人 + to 原形です。',
      },
      {
        id: 'q3',
        prompt: 'She had her hair ___ at the new salon.',
        choices: ['cut', 'cutting', 'to cut', 'cuts'],
        answerIndex: 0,
        explanation: '髪は「切られる」側なので have + 物 + 過去分詞。cut の過去分詞は cut です。',
      },
      {
        id: 'q4',
        prompt: '___ me know if you have any questions.',
        choices: ['Make', 'Let', 'Have', 'Get'],
        answerIndex: 1,
        explanation: '「質問があれば知らせてください」。許可の let を使う定番表現 Let me know です。',
      },
    ],
  },
};
