import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-office-meeting',
  slug: 'office-meeting',
  title: 'オフィス・会議',
  summary: 'agenda, postpone, attend…。TOEIC の舞台「オフィス」と「会議」のことば。',
  rewardId: 'reward-office-meeting',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'TOEIC の英文って、会社の話ばかりですね。' },
          { speakerId: 'tsukino', text: 'そうなんです。だから、オフィスや会議でよく使う言葉を知っているだけで、ぐっと読みやすく、聞きやすくなります。' },
          { speakerId: 'student', text: '働いたことがなくても大丈夫ですか？' },
          { speakerId: 'tsukino', text: 'もちろん。場面ごとにまとめて覚えると、ストーリーで頭に入りますよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '会議のことば', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味', 'ひとこと'],
        rows: [
          ['agenda', '議題・議事日程', 'the first item on the agenda（最初の議題）'],
          ['attend', '〜に出席する', 'attend the meeting（to は不要）'],
          ['postpone', '延期する', '= put off'],
          ['reschedule', '日程を変更する', 'reschedule the meeting for Friday'],
          ['minutes', '議事録', '「分」ではない意味に注意'],
          ['handout', '配布資料', ''],
          ['conference room', '会議室', ''],
        ],
      },
      { type: 'heading', text: 'オフィスのことば', level: 2 },
      {
        type: 'table',
        headers: ['英語', '意味'],
        rows: [
          ['colleague / coworker', '同僚'],
          ['supervisor', '上司・監督者'],
          ['department', '部署'],
          ['headquarters', '本社'],
          ['branch', '支店'],
          ['supplies', '備品（office supplies）'],
          ['deadline', '締め切り'],
        ],
      },
      {
        type: 'term',
        term: 'minutes',
        description: '会議の「議事録」。take the minutes（議事録をとる）。TOEIC では時間の「分」と区別して読む必要がある。',
      },
    ],
    examples: [
      { type: 'text', text: '会議の場面の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: "Let's move on to the next item on the agenda.", ja: '次の議題に移りましょう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The meeting has been postponed until next Tuesday.', ja: '会議は来週の火曜に延期されました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Could you take the minutes today?', ja: '今日の議事録をとってもらえますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'All department heads are required to attend.', ja: '全部署の部長は出席が必要です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We are running low on office supplies.', ja: '事務用品が少なくなってきています。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '会議：agenda（議題）, attend（出席する）, postpone（延期する）, minutes（議事録）。',
          'オフィス：colleague（同僚）, supervisor（上司）, headquarters（本社）, branch（支店）。',
          'attend は前置詞なしで attend the meeting。',
          'minutes は「議事録」の意味もある。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The board meeting has been ___ because the CEO is traveling.',
        choices: ['attended', 'postponed', 'located', 'hired'],
        answerIndex: 1,
        explanation: '社長が出張中なので会議は「延期された」。postponed です。',
      },
      {
        id: 'q2',
        prompt: '「議事録」を表す英語は？',
        choices: ['agenda', 'handout', 'minutes', 'branch'],
        answerIndex: 2,
        explanation: 'minutes は「議事録」。agenda は議題、handout は配布資料です。',
      },
      {
        id: 'q3',
        prompt: '「会議に出席します」として正しい英文はどれ？',
        choices: [
          'I will attend to the meeting.',
          'I will attend the meeting.',
          'I will attend at the meeting.',
          'I will attend in the meeting.',
        ],
        answerIndex: 1,
        explanation: '「出席する」の attend は前置詞なしで目的語をとります。',
      },
      {
        id: 'q4',
        prompt: 'Ms. Ito works at the company\'s ___ in Osaka, not at the main office.',
        choices: ['headquarters', 'branch', 'agenda', 'supply'],
        answerIndex: 1,
        explanation: '本社（main office）ではないので branch（支店）です。',
      },
    ],
  },
};
