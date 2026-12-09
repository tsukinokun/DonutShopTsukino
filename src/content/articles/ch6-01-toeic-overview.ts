import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-toeic-overview',
  slug: 'toeic-overview',
  title: '試験の形式と時間配分',
  summary: 'リスニング100問・リーディング100問。まずは試験の全体像と時間の使い方を知ろう。',
  rewardId: 'reward-toeic-overview',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'いよいよ TOEIC の勉強ですね！でも、どんな試験なのかよく知らなくて…。' },
          { speakerId: 'tsukino', text: '敵を知ることから始めましょう。形が分かると、どこで点を取ればいいかが見えてきますよ。' },
          { speakerId: 'student', text: '全部で何問あるんですか？' },
          { speakerId: 'tsukino', text: '200問を約2時間で解きます。1問あたりの時間がとても短いのが特徴です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'ここで説明するのは、一般によく受けられている「TOEIC Listening & Reading Test」の形です。点数は 10〜990点で、リスニングとリーディングがそれぞれ 5〜495点です。',
      },
      {
        type: 'table',
        headers: ['パート', '内容', '問題数'],
        rows: [
          ['Part 1', '写真を見て、合う説明を選ぶ', '6問'],
          ['Part 2', '質問や発言に合う応答を選ぶ', '25問'],
          ['Part 3', '2〜3人の会話を聞いて答える', '39問'],
          ['Part 4', '1人の話（アナウンスなど）を聞いて答える', '30問'],
          ['Part 5', '文の空所に合う語句を選ぶ', '30問'],
          ['Part 6', '文書の空所に合う語句・文を選ぶ', '16問'],
          ['Part 7', '文書を読んで答える（1つの文書・複数の文書）', '54問'],
        ],
      },
      {
        type: 'text',
        text: 'リスニング（Part 1〜4）は約45分で、音声に合わせて進みます。リーディング（Part 5〜7）は75分で、時間の使い方は自分で決めます。',
      },
      { type: 'heading', text: 'リーディング75分の目安', level: 2 },
      {
        type: 'table',
        headers: ['パート', '目安の時間', '1問あたり'],
        rows: [
          ['Part 5', '約10分', '20秒'],
          ['Part 6', '約10分', '約40秒'],
          ['Part 7', '約55分', '約1分'],
        ],
      },
      {
        type: 'term',
        term: 'マークシートの塗り忘れ対策',
        description: 'TOEIC は間違えても減点されない。時間が足りなくなっても、残りの問題は必ずどれかを塗っておく。',
      },
    ],
    examples: [
      { type: 'text', text: '試験の案内でよく聞く英語です。🔊 で発音を確かめましょう。' },
      { type: 'example', en: 'The test consists of two sections: listening and reading.', ja: '試験はリスニングとリーディングの2つのセクションからなる。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'You will have seventy-five minutes to complete the reading section.', ja: 'リーディングセクションは75分で解きます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Mark your answer on your answer sheet.', ja: '解答用紙に答えをマークしてください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please turn off your mobile phone before the test begins.', ja: '試験開始前に携帯電話の電源を切ってください。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'リスニング100問（約45分）＋リーディング100問（75分）の計200問。',
          '点数は10〜990点。リスニング・リーディングそれぞれ最高495点。',
          'リーディングは Part 5 を約10分、Part 6 を約10分、Part 7 を約55分が目安。',
          '間違えても減点はないので、全問必ずマークする。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'TOEIC L&R の満点は？',
        choices: ['495点', '800点', '990点', '1000点'],
        answerIndex: 2,
        explanation: 'リスニング495点＋リーディング495点で、満点は990点です。',
      },
      {
        id: 'q2',
        prompt: '写真を見て答えるのはどのパート？',
        choices: ['Part 1', 'Part 2', 'Part 5', 'Part 7'],
        answerIndex: 0,
        explanation: 'Part 1 は写真描写問題です（6問）。',
      },
      {
        id: 'q3',
        prompt: 'リーディングで一番時間をかけるべきパートは？',
        choices: ['Part 5', 'Part 6', 'Part 7', 'どれも同じ'],
        answerIndex: 2,
        explanation: 'Part 7 は54問と最も多く、長文を読むので約55分を残しておきます。',
      },
      {
        id: 'q4',
        prompt: '時間が足りず、最後の10問が解けそうにないときは？',
        choices: ['空欄のままにする', 'どれかを必ずマークする', '途中の問題を消して直す', '試験官に時間をもらう'],
        answerIndex: 1,
        explanation: '間違えても減点されないので、空欄を残さず必ずマークします。',
      },
    ],
  },
};
