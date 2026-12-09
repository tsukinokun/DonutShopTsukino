import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-past-tense',
  slug: 'past-tense',
  title: '過去形(規則変化)',
  summary: '「前は〜だった」「した」を表す、時間をふり返る形。規則変化の -ed にしぼって。',
  rewardId: 'reward-past-tense',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '昨日、お店はどうでしたか？' },
          { speakerId: 'tsukino', text: 'とても忙しかったです！ We were very busy. We opened at seven. と言えます。' },
          { speakerId: 'student', text: 'open が opened になっていますね。' },
          { speakerId: 'tsukino', text: 'そう。終わったことを話すときは、動詞を過去の形にします。多くの動詞は -ed をつけるだけ。これを「規則変化」といいます。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '過去形',
        reading: 'かこけい',
        description: 'もう終わったこと・前の状態を表す動詞の形。yesterday（昨日）、last week（先週）、ago（〜前）などとよく使う。',
      },
      { type: 'heading', text: 'be動詞の過去形', level: 2 },
      {
        type: 'table',
        headers: ['主語', '現在', '過去'],
        rows: [
          ['I', 'am', 'was'],
          ['he / she / it', 'is', 'was'],
          ['you / we / they', 'are', 'were'],
        ],
      },
      { type: 'heading', text: '一般動詞の過去形（規則変化）', level: 2 },
      {
        type: 'table',
        headers: ['ルール', '例'],
        rows: [
          ['ふつうは -ed をつける', 'open → opened, clean → cleaned'],
          ['e で終わる語は -d だけ', 'like → liked, bake → baked'],
          ['「子音字 + y」は y を i にかえて -ed', 'study → studied, try → tried'],
          ['「アクセントのある短い母音（母音字1つ）+ 子音字1つ」で終わる語は最後の文字を重ねる', 'stop → stopped, plan → planned（open → opened, look → looked, fix → fixed は重ねない）'],
        ],
      },
      {
        type: 'term',
        term: '主語で形が変わらない',
        description: '一般動詞の過去形は、主語が I でも he でも同じ形。現在形の「3人称単数の -s」は過去形ではつかない。He opened the shop.',
      },
      { type: 'heading', text: '否定文と疑問文', level: 2 },
      {
        type: 'table',
        headers: ['文の種類', 'be動詞', '一般動詞'],
        rows: [
          ['否定文', "I wasn't busy.", "I didn't open the shop.（did not + 原形）"],
          ['疑問文', 'Were you busy?', 'Did you open the shop?（Did + 主語 + 原形）'],
        ],
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'We opened the shop at seven.', ja: '私たちは7時に店を開けました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I was very busy yesterday.', ja: '昨日はとても忙しかったです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She tried the new donut.', ja: '彼女は新しいドーナツを試しました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "He didn't like the coffee.", ja: '彼はそのコーヒーが好きではありませんでした。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Did you clean the kitchen?', ja: 'キッチンを掃除しましたか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'be動詞の過去形は was（I / he / she / it）と were（you / we / they）。',
          '規則動詞は -ed をつける（e で終わる語は -d、子音字 + y は -ied）。',
          '過去形は主語で形が変わらない。',
          "否定は didn't + 原形、疑問文は Did + 主語 + 原形 …?",
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'They ___ at home last night.',
        choices: ['are', 'was', 'were', 'be'],
        answerIndex: 2,
        explanation: 'They の be動詞の過去形は were です。',
      },
      {
        id: 'q2',
        prompt: 'study の過去形として正しいのは？',
        choices: ['studyed', 'studied', 'studed', 'studies'],
        answerIndex: 1,
        explanation: '「子音字 + y」で終わる語は y を i にかえて -ed。studied です。',
      },
      {
        id: 'q3',
        prompt: '「彼は昨日店を掃除しました」として正しいのは？',
        choices: ['He cleans the shop yesterday.', 'He cleaned the shop yesterday.', 'He cleaneds the shop yesterday.', 'He did cleaned the shop yesterday.'],
        answerIndex: 1,
        explanation: '過去のことなので cleaned。過去形に -s はつきません。',
      },
      {
        id: 'q4',
        prompt: '「私はそのドーナツが好きではありませんでした」として正しいのは？',
        choices: ["I didn't liked the donut.", "I don't liked the donut.", "I didn't like the donut.", "I wasn't like the donut."],
        answerIndex: 2,
        explanation: "否定は didn't + 動詞の原形。didn't のあとは liked ではなく like です。",
      },
      {
        id: 'q5',
        prompt: 'Did you ___ the door?',
        choices: ['open', 'opened', 'opens', 'opening'],
        answerIndex: 0,
        explanation: 'Did で始まる疑問文では、動詞は原形 open にします。',
      },
    ],
  },
};
