import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-hr-recruiting',
  slug: 'hr-recruiting',
  title: '人事・採用',
  summary: 'applicant, qualification, promote…。求人広告と人事のことば。',
  rewardId: 'reward-hr-recruiting',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '求人広告の問題、条件がたくさん並んでいて混乱します。' },
          { speakerId: 'tsukino', text: '求人広告は形が決まっています。「仕事内容」「応募条件」「応募方法」の3つを探せば大丈夫ですよ。' },
          { speakerId: 'student', text: 'それぞれ、どんな言葉で書かれているんですか？' },
          { speakerId: 'tsukino', text: '今日はそれを覚えましょう。昇進や退職など、社内の人事の言葉もまとめて学びます。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '採用のことば', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['job opening / position', '求人・職'],
          ['applicant / candidate', '応募者 / 候補者'],
          ['apply for', '〜に応募する'],
          ['qualification', '資格・応募条件'],
          ['résumé', '履歴書'],
          ['reference', '推薦状・照会先'],
          ['hire / recruit', '雇う / 採用する'],
        ],
      },
      { type: 'heading', text: '人事のことば', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['promote / promotion', '昇進させる / 昇進'],
          ['transfer', '異動する・転勤する'],
          ['retire / retirement', '退職する / 退職'],
          ['performance review', '人事評価'],
          ['personnel', '人事（部）・職員'],
          ['benefits', '福利厚生'],
        ],
      },
      {
        type: 'term',
        term: 'be promoted to',
        description: '「〜に昇進する」。Ms. Kim was promoted to sales manager.（キムさんは営業部長に昇進した）。受け身で使うのがふつう。',
      },
    ],
    examples: [
      { type: 'text', text: '採用・人事の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'We are looking for an experienced accountant.', ja: '経験のある会計担当者を募集しています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Applicants must have a degree in marketing.', ja: '応募者はマーケティングの学位が必要です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'To apply, please send your résumé to the personnel department.', ja: '応募するには、人事部に履歴書を送ってください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Mr. Brown was promoted to regional director last month.', ja: 'ブラウンさんは先月、地域統括部長に昇進した。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '求人広告は「仕事内容」「応募条件（qualifications）」「応募方法」の3つを探す。',
          'applicant（応募者）, apply for（応募する）, résumé（履歴書）。',
          '人事：be promoted to（昇進する）, transfer（異動）, retire（退職）。',
          'benefits は「福利厚生」の意味でよく出る。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Ms. Garcia was ___ to head of the design team.',
        choices: ['applied', 'promoted', 'retired', 'hired'],
        answerIndex: 1,
        explanation: 'be promoted to で「〜に昇進する」。',
      },
      {
        id: 'q2',
        prompt: 'All ___ must submit two letters of reference.',
        choices: ['applicants', 'applications', 'applies', 'applying'],
        answerIndex: 0,
        explanation: '推薦状を出すのは人なので「応募者」applicants です。',
      },
      {
        id: 'q3',
        prompt: '求人広告の「qualifications」の部分に書いてあるのは？',
        choices: ['給料の額', '応募条件', '会社の住所', '面接の日時'],
        answerIndex: 1,
        explanation: 'qualifications は応募に必要な資格・条件です。',
      },
      {
        id: 'q4',
        prompt: '「福利厚生」を表す英語は？',
        choices: ['benefits', 'profits', 'reviews', 'transfers'],
        answerIndex: 0,
        explanation: 'benefits は健康保険や休暇などの福利厚生です。',
      },
    ],
  },
};
