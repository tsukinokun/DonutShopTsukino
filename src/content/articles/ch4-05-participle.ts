import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-participle',
  slug: 'participle',
  title: '分詞',
  summary: '「動詞の -ing / 過去分詞」が、うしろの名詞を修飾する。',
  rewardId: 'reward-participle',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「焼きたてのドーナツ」は英語でなんと言いますか？' },
          { speakerId: 'tsukino', text: 'freshly baked donuts です。baked は「焼かれた」という意味で、donuts を説明しています。' },
          { speakerId: 'student', text: 'じゃあ「外で待っている人たち」は？' },
          { speakerId: 'tsukino', text: 'the people waiting outside。こんどは -ing 形がうしろから people を説明しています。動詞が形容詞のように名詞を飾る、これが分詞です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '分詞',
        reading: 'ぶんし',
        description: '動詞の -ing 形（現在分詞）と過去分詞のこと。形容詞のように名詞を説明できる。',
      },
      {
        type: 'table',
        headers: ['種類', '意味', '例'],
        rows: [
          ['現在分詞（-ing）', '〜している（名詞が動作をする）', 'a sleeping cat（眠っているネコ）'],
          ['過去分詞', '〜された・〜されている（名詞が動作を受ける）', 'a broken window（割られた窓）'],
        ],
      },
      { type: 'heading', text: '置く場所', level: 2 },
      {
        type: 'table',
        headers: ['ルール', '例'],
        rows: [
          ['分詞だけ → 名詞の前', 'a running boy / fried eggs'],
          ['分詞 + 目的語・場所などの語句 → 名詞のうしろ', 'the boy running in the park / eggs fried in butter（freshly baked のように副詞 + 分詞なら前に置ける）'],
        ],
      },
      {
        type: 'term',
        term: '感情を表す分詞',
        description: '-ing は「（人を）〜させる」、過去分詞は「（人が）〜させられた＝〜している気持ち」。The movie was boring.（映画が退屈）/ I was bored.（私は退屈した）。interesting / interested、exciting / excited も同じ。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'We sell freshly baked donuts.', ja: '当店では焼きたてのドーナツを販売しています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Look at the people waiting outside.', ja: '外で待っている人たちを見てください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This is a donut made with rice flour.', ja: 'これは米粉で作られたドーナツです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The girl sitting by the window is my sister.', ja: '窓のそばに座っている女の子は私の妹です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I was surprised at the long line.', ja: '私は長い行列に驚きました。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '現在分詞（-ing）は「〜している」、過去分詞は「〜された」。',
          '分詞だけ（または副詞 + 分詞）なら名詞の前、語句がつくならうしろから説明する。',
          'boring（退屈させる）/ bored（退屈した）のように感情の分詞を使い分ける。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Who is that ___ girl?',
        choices: ['dance', 'dancing', 'danced', 'dances'],
        answerIndex: 1,
        explanation: '女の子が「踊っている」ので現在分詞 dancing です。',
      },
      {
        id: 'q2',
        prompt: 'This is a car ___ in Germany.',
        choices: ['make', 'making', 'made', 'makes'],
        answerIndex: 2,
        explanation: '車は「作られた」側なので過去分詞 made。in Germany がつくのでうしろに置きます。',
      },
      {
        id: 'q3',
        prompt: 'The man ___ a newspaper is my father.',
        choices: ['read', 'reading', 'is reading', 'reads'],
        answerIndex: 1,
        explanation: '「新聞を読んでいる男性」。reading a newspaper がうしろから The man を説明します。',
      },
      {
        id: 'q4',
        prompt: 'The game was very ___.',
        choices: ['excite', 'excited', 'exciting', 'excitement'],
        answerIndex: 2,
        explanation: '試合が人を「わくわくさせる」ので exciting。人がわくわくしたなら excited です。',
      },
      {
        id: 'q5',
        prompt: '「割れたガラス」として正しいのは？',
        choices: ['breaking glass', 'broken glass', 'break glass', 'broke glass'],
        answerIndex: 1,
        explanation: 'ガラスは「割られた」側なので過去分詞 broken を前に置きます。',
      },
    ],
  },
};
