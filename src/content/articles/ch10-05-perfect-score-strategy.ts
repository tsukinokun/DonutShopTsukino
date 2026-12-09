import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-perfect-score-strategy',
  slug: 'perfect-score-strategy',
  title: '満点の時間戦略',
  summary: '捨て問ゼロ・見直し時間あり。990点を取り切るための時間の使い方と集中力の保ち方。',
  rewardId: 'reward-perfect-score-strategy',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '第8章では「捨て問」を作る作戦でしたね。でも990点を目指すなら、作戦は逆になります。' },
          { speakerId: 'student', text: '全部解かないといけないんですね…。' },
          { speakerId: 'tsukino', text: 'はい。しかも見直しの時間まで残したいところです。そのための時間の使い方と、2時間集中し続けるコツを学びましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '990点の時間配分（リーディング75分）', level: 2 },
      {
        type: 'table',
        headers: ['パート', '目標の時間', 'ポイント'],
        rows: [
          ['Part 5', '7〜8分', '1問平均15秒。品詞問題は5秒で'],
          ['Part 6', '7〜8分', '文挿入も前後2文で即決'],
          ['Part 7', '50〜53分', 'すべての設問の根拠を本文で確かめる'],
          ['見直し', '5分前後', 'マークずれと、迷った問題の確認'],
        ],
      },
      { type: 'heading', text: 'ミスを防ぐ習慣', level: 2 },
      {
        type: 'list',
        items: [
          'Part 5 は文末まで読む。前半だけで選ぶと、うしろの条件（時制・数）で落とす。',
          'Part 7 は「なんとなく」で選ばない。必ず本文の根拠の行を見つけてからマークする。',
          'リスニングは1問ごとに頭をリセット。聞き逃しても次の先読みを優先する。',
          '10問ごとにマークの番号がずれていないか確かめる。',
        ],
      },
      {
        type: 'term',
        term: '集中力の配分',
        description: '2時間の試験の後半（Part 7 の後半）は集中力が落ちやすい。普段から200問を通しで解く練習をして、最後まで同じペースで読めるようにする。',
      },
    ],
    examples: [
      { type: 'text', text: '自分への声かけにも使える英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Always look for evidence in the passage.', ja: '必ず本文から根拠を探そう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Read the entire sentence before choosing an answer.', ja: '答えを選ぶ前に、文を最後まで読もう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Practice under real test conditions at least once a week.', ja: '少なくとも週に1回は、本番と同じ条件で練習しよう。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '990点の作戦は「捨て問ゼロ・見直し時間あり」。',
          'Part 5・6 を合わせて15分前後で終え、Part 7 に50分以上を残す。',
          'Part 5 は文末まで、Part 7 は根拠の行まで必ず確かめる。',
          '200問を通しで解く練習で、後半の集中力を保つ。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '990点を目指すとき、Part 5 にかける時間の目安は？',
        choices: ['約3分', '7〜8分', '約20分', '約30分'],
        answerIndex: 1,
        explanation: '1問平均15秒で、30問を7〜8分が目安です。',
      },
      {
        id: 'q2',
        prompt: 'Part 7 で正解を選ぶ前に必ずすることは？',
        choices: ['選択肢の長さを比べる', '本文の根拠の行を見つける', '前の問題の答えを確かめる', '一番むずかしい単語を探す'],
        answerIndex: 1,
        explanation: '「なんとなく」をなくすため、本文の根拠を見つけてからマークします。',
      },
      {
        id: 'q3',
        prompt: 'Part 5 で文の前半だけ読んで選ぶと起きやすいミスは？',
        choices: ['時間が足りなくなる', 'うしろの時制や数の条件を見落とす', 'マークが濃くなる', '問題を飛ばしてしまう'],
        answerIndex: 1,
        explanation: '時制や数のヒントが文末にあることもあるので、最後まで読みます。',
      },
      {
        id: 'q4',
        prompt: '後半の集中力を保つための練習として最も効果的なのは？',
        choices: ['Part 5 だけを毎日解く', '200問を通しで解く', '単語帳を読む', '試験前日に徹夜する'],
        answerIndex: 1,
        explanation: '本番と同じ長さで解く練習が、後半の集中力を育てます。',
      },
    ],
  },
};
