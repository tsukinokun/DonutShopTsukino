import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-subjunctive',
  slug: 'subjunctive',
  title: '仮定法',
  summary: '「もし〜だったら」を表す、If I were 〜 の世界。',
  rewardId: 'reward-subjunctive',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'もっとお金があったら、毎日ドーナツを食べるのになぁ。' },
          { speakerId: 'tsukino', text: 'If I had more money, I would eat donuts every day. ですね。' },
          { speakerId: 'student', text: '今の話なのに had（過去形）なんですか？' },
          { speakerId: 'tsukino', text: 'いい質問！「実際はそうじゃないけど」という想像の話では、時制を1つ過去にずらします。これが仮定法（仮定法過去）です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '仮定法過去',
        reading: 'かていほうかこ',
        description: '今の事実とちがうこと・ありえそうにないことを想像する形。If + 主語 + 過去形, 主語 + would / could + 原形。形は過去でも、意味は「今」。',
      },
      {
        type: 'table',
        headers: ['', 'if の部分', '結果の部分'],
        rows: [
          ['形', 'If + 主語 + 動詞の過去形', '主語 + would / could / might + 原形'],
          ['例', 'If I had a car,', 'I would drive to the sea.'],
          ['意味', 'もし車を持っていたら（実際は持っていない）', '海までドライブするのに'],
        ],
      },
      {
        type: 'term',
        term: 'be動詞は were',
        description: '仮定法では主語が I / he / she でも were を使うのが基本（会話では was も使われる）。If I were you, …（もし私があなたなら）はアドバイスの定番。',
      },
      { type: 'heading', text: 'ふつうの if とのちがい', level: 2 },
      {
        type: 'table',
        headers: ['種類', '例', '気持ち'],
        rows: [
          ['ふつうの if（条件）', "If it rains tomorrow, I'll stay home.", '本当に起こるかもしれない'],
          ['仮定法', 'If I were a bird, I could fly to you.', '実際にはありえない・事実とちがう'],
        ],
      },
      {
        type: 'term',
        term: 'would と could',
        description: 'would は「〜するだろうに」、could は「〜できるだろうに」。過去のことを想像する「仮定法過去完了」や I wish は次の章で学ぶ。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'If I had more money, I would eat donuts every day.', ja: 'もっとお金があれば、毎日ドーナツを食べるのに。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'If I were you, I would try the new flavor.', ja: '私があなたなら、新しい味を試しますね。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'If the shop were bigger, we could have more seats.', ja: '店がもっと広ければ、席をもっと置けるのに。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "If I knew her number, I would call her.", ja: '彼女の電話番号を知っていたら、電話するのに。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "What would you do if you won the lottery?", ja: 'もし宝くじに当たったら、何をしますか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '仮定法過去は「今の事実とちがうこと」の想像。',
          'If + 過去形, would / could + 原形。形は過去でも意味は今。',
          'be動詞は主語に関係なく were が基本。If I were you, … はアドバイスの定番。',
          '本当に起こりうることは、ふつうの if（現在形 + will）で表す。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'If I ___ you, I would take a rest.',
        choices: ['am', 'be', 'were', 'will be'],
        answerIndex: 2,
        explanation: '「もし私があなたなら」はありえない想像なので仮定法。be動詞は were です。',
      },
      {
        id: 'q2',
        prompt: 'If I had a car, I ___ drive you home.',
        choices: ['will', 'would', 'am', 'have'],
        answerIndex: 1,
        explanation: 'if の部分が had（仮定法過去）なので、結果は would + 原形です。',
      },
      {
        id: 'q3',
        prompt: 'If she ___ time, she would help us.（実際は時間がない）',
        choices: ['has', 'had', 'will have', 'having'],
        answerIndex: 1,
        explanation: '今の事実とちがう想像なので、if の中は過去形 had です。',
      },
      {
        id: 'q4',
        prompt: '「もし私が鳥だったら、あなたのところへ飛んでいけるのに」として正しいのは？',
        choices: ['If I am a bird, I can fly to you.', 'If I were a bird, I could fly to you.', 'If I was a bird, I will fly to you.', 'If I be a bird, I could fly to you.'],
        answerIndex: 1,
        explanation: 'If + were, could + 原形。「〜できるのに」なので could を使います。',
      },
      {
        id: 'q5',
        prompt: '本当に起こるかもしれない予定を表す文はどれ？',
        choices: ["If it rains tomorrow, I'll stay home.", 'If I were rich, I would buy a house.', 'If I knew the answer, I would tell you.', 'If he were here, he would help us.'],
        answerIndex: 0,
        explanation: '明日雨が降るのは本当に起こりうることなので、ふつうの if（現在形 + will）。ほかの3つは事実とちがう想像（仮定法）です。',
      },
    ],
  },
};
