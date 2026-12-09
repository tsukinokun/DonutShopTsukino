import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-mini-mock-990',
  slug: 'mini-mock-990',
  title: 'ミニ模試990',
  summary: '講座の最終試験。990点レベルの10問で、ここまでの力をすべて出し切ろう。',
  rewardId: 'reward-mini-mock-990',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: 'とうとう最後の記事です。英語ゼロからここまで、本当によくがんばりましたね。' },
          { speakerId: 'student', text: 'つきの。先生のおかげです！' },
          { speakerId: 'tsukino', text: 'ふふ、ありがとう。最後は990点レベルのミニ模試です。全問正解で、いちばん特別な金ドーナツをどうぞ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '最終チェック', level: 2 },
      {
        type: 'list',
        items: [
          '主語と動詞の数・時制・態を最後まで確かめる（第10章 数の一致）。',
          '接続詞・前置詞・副詞は、うしろの形で選ぶ（第9章）。',
          '語彙は組み合わせ（コロケーション）と使い方で選ぶ（第9章・第10章）。',
          '倒置や省略の形に気づく（第9章・第10章）。',
        ],
      },
      {
        type: 'table',
        headers: ['正解数', '目安'],
        rows: [
          ['10問', '990点レベルの文法・語彙は完ぺき。本番で力を出し切ろう'],
          ['8〜9問', '860点は十分。間違えた問題の章を見直して満点へ'],
          ['7問以下', '第9章からもう一度。焦らず一歩ずつ'],
        ],
      },
    ],
    examples: [
      { type: 'text', text: '最後のウォーミングアップです。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Only after reviewing every answer did she submit the test.', ja: 'すべての答えを見直してから、ようやく彼女は試験を提出した。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Congratulations on completing the course!', ja: '講座の修了、おめでとうございます！', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: '最終試験です。10問すべて正解で金、5問以上正解で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '990点の問題は「品詞・数・時制・態・組み合わせ」の細かい確認で決まる。',
          '間違えた問題は、解説にある章に戻って見直す。',
          'このサイトの学びを土台に、本番と同じ条件の練習を重ねよう。',
          'ここまで本当におつかれさまでした！',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Seldom ___ such positive feedback from our clients.',
        choices: ['we receive', 'we have received', 'have we received', 'received we'],
        answerIndex: 2,
        explanation: 'Seldom が文頭なので倒置。have we received です。（第9章 倒置）',
      },
      {
        id: 'q2',
        prompt: 'A number of improvements ___ made to the website since its launch.',
        choices: ['has been', 'have been', 'was', 'is being'],
        answerIndex: 1,
        explanation: 'a number of + 複数名詞は複数扱い。have been made です。（第10章 数の一致）',
      },
      {
        id: 'q3',
        prompt: '___ its small size, the café attracts customers from all over the city.',
        choices: ['Although', 'Despite', 'Even though', 'Nevertheless'],
        answerIndex: 1,
        explanation: 'うしろは名詞句 its small size なので前置詞 Despite。（第9章 although / despite / however）',
      },
      {
        id: 'q4',
        prompt: 'The quality of our products is higher than ___ of our competitors.',
        choices: ['it', 'those', 'that', 'one'],
        answerIndex: 2,
        explanation: 'くり返しているのは単数の quality なので that of。（第10章 省略・代用）',
      },
      {
        id: 'q5',
        prompt: 'The committee will ___ the funds among the three projects.',
        choices: ['allocate', 'commend', 'acquire', 'facilitate'],
        answerIndex: 0,
        explanation: 'allocate funds（資金を割り当てる）。（第9章 上級語彙）',
      },
      {
        id: 'q6',
        prompt: 'Unemployment ___ slightly in the last quarter.',
        choices: ['raised', 'rose', 'was raised', 'raising'],
        answerIndex: 1,
        explanation: 'うしろに目的語がないので自動詞 rise の過去形 rose。（第10章 類義語）',
      },
      {
        id: 'q7',
        prompt: '___ you require any assistance, our staff will be happy to help.',
        choices: ['Should', 'Had', 'Were', 'Unless'],
        answerIndex: 0,
        explanation: 'If you should require … の倒置 Should you require。（第9章 倒置）',
      },
      {
        id: 'q8',
        prompt: 'The new manager quickly ___ several ways to reduce waste.',
        choices: ['came up with', 'ran out of', 'filled in for', 'called off'],
        answerIndex: 0,
        explanation: '無駄を減らす方法を「思いついた」。came up with です。（第10章 句動詞）',
      },
      {
        id: 'q9',
        prompt: 'The board ___ a comprehensive review of the company\'s safety procedures.',
        choices: ['took', 'raised', 'conducted', 'set'],
        answerIndex: 2,
        explanation: 'conduct a review（見直しを行う）。conduct a survey と同じ組み合わせです。（第9章 コロケーション）',
      },
      {
        id: 'q10',
        prompt: 'We were given very little ___ about the changes to the schedule.',
        choices: ['information', 'informations', 'notices', 'details'],
        answerIndex: 0,
        explanation: 'little は数えられない名詞と組む。数えられない information が正解。notices / details は複数形なので few と組みます。（第10章 可算・不可算）',
      },
    ],
  },
};
