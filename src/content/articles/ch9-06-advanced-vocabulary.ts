import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-advanced-vocabulary',
  slug: 'advanced-vocabulary',
  title: '上級語彙',
  summary: 'implement, tentative, preliminary…。860点の壁を越えるビジネス上級語彙。',
  rewardId: 'reward-advanced-vocabulary',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '最近、選択肢の単語が全部むずかしく見えます。' },
          { speakerId: 'tsukino', text: '860点を目指す段階では、少しかたいビジネス語彙が増えてきます。でも、出る単語はある程度決まっているんですよ。' },
          { speakerId: 'student', text: '決まっているなら、覚えられそうです！' },
          { speakerId: 'tsukino', text: '動詞・形容詞・副詞に分けて、よく出るものをまとめて覚えましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '動詞', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味', '例'],
        rows: [
          ['implement', '実行する・導入する', 'implement a new system'],
          ['allocate', '割り当てる', 'allocate funds to the project'],
          ['facilitate', '容易にする・進行役をする', 'facilitate communication'],
          ['streamline', '効率化する', 'streamline the process'],
          ['acquire', '買収する・獲得する', 'acquire a competitor'],
          ['commend', 'ほめる', 'commend the staff for their effort'],
        ],
      },
      { type: 'heading', text: '形容詞・副詞', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['tentative', '仮の・暫定的な'],
          ['preliminary', '予備の・準備段階の'],
          ['comprehensive', '包括的な・全体にわたる'],
          ['subsequent', 'その後の'],
          ['mandatory', '義務の・必須の'],
          ['promptly', 'すぐに・時間どおりに'],
        ],
      },
      {
        type: 'term',
        term: 'promptly',
        description: '「すぐに」のほか「時間ちょうどに」の意味もある。The meeting will start promptly at 9.（会議は9時きっかりに始まる）',
      },
    ],
    examples: [
      { type: 'text', text: '上級語彙の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'The company will implement the new policy next month.', ja: '会社は来月、新しい方針を導入する。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Attendance at the safety training is mandatory.', ja: '安全研修への出席は必須です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Here is a tentative schedule for the conference.', ja: 'これが会議の仮の日程です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The new software has streamlined our ordering process.', ja: '新しいソフトで注文の流れが効率化した。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '動詞：implement（導入する）, allocate（割り当てる）, streamline（効率化する）, acquire（買収する）。',
          '形容詞：tentative（仮の）, preliminary（予備の）, comprehensive（包括的な）, mandatory（必須の）。',
          'promptly は「すぐに」と「時間きっかりに」。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'A larger budget has been ___ to the research department this year.',
        choices: ['allocated', 'acquired', 'commended', 'streamlined'],
        answerIndex: 0,
        explanation: '予算を部署に「割り当てる」。allocate A to B の形です。',
      },
      {
        id: 'q2',
        prompt: 'The dates are only ___ and may change later.',
        choices: ['mandatory', 'tentative', 'comprehensive', 'subsequent'],
        answerIndex: 1,
        explanation: 'あとで変わるかもしれないのは「仮の」日程。tentative です。',
      },
      {
        id: 'q3',
        prompt: 'Wearing a helmet is ___ for all workers at the site.',
        choices: ['mandatory', 'preliminary', 'tentative', 'prompt'],
        answerIndex: 0,
        explanation: 'ヘルメットの着用は「必須」。mandatory です。',
      },
      {
        id: 'q4',
        prompt: 'The manager ___ the team for completing the project early.',
        choices: ['commended', 'implemented', 'allocated', 'facilitated'],
        answerIndex: 0,
        explanation: 'commend A for B で「B のことで A をほめる」。',
      },
    ],
  },
};
