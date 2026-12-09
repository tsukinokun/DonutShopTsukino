import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-question-word',
  slug: 'question-word',
  title: '疑問詞',
  summary: '何・誰・いつ・どこ・なぜ・どう。6つの疑問詞で質問の幅を広げよう。',
  rewardId: 'reward-question-word',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「Do you like donuts?」には Yes か No で答えられますね。' },
          { speakerId: 'tsukino', text: 'はい。でも「どのドーナツが好き？」「いつ来たの？」と聞きたいときは、Yes / No では答えられませんよね。' },
          { speakerId: 'student', text: 'たしかに…。' },
          { speakerId: 'tsukino', text: 'そんなときに文の最初に置くのが「疑問詞（ぎもんし）」です。これで質問がぐっと広がりますよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '疑問詞',
        reading: 'ぎもんし',
        description: '「何・誰・いつ・どこ・なぜ・どう」をたずねる言葉。文の最初に置き、うしろは疑問文の語順にする。',
      },
      {
        type: 'table',
        headers: ['疑問詞', '意味', '例'],
        rows: [
          ['What', '何', 'What is this?（これは何ですか）'],
          ['Who', '誰', 'Who is that man?（あの男性は誰ですか）'],
          ['When', 'いつ', 'When do you open?（いつ開店しますか）'],
          ['Where', 'どこ', 'Where is the station?（駅はどこですか）'],
          ['Why', 'なぜ', 'Why are you happy?（なぜうれしいのですか）'],
          ['How', 'どう・どうやって', 'How do you make it?（どうやって作るのですか）'],
        ],
      },
      { type: 'heading', text: '組み合わせて使う疑問詞', level: 2 },
      {
        type: 'table',
        headers: ['形', '意味', '例'],
        rows: [
          ['What + 名詞', '何の〜', 'What flavor do you like?（何味が好き？）'],
          ['Which', 'どちら・どれ', 'Which donut is yours?（どれがあなたのドーナツ？）'],
          ['How many + 複数名詞', 'いくつ', 'How many donuts do you want?'],
          ['How much', 'いくら（値段）', 'How much is this?'],
          ['How old', '何歳', 'How old are you?'],
        ],
      },
      {
        type: 'text',
        text: 'Why の質問には、Because …（なぜなら〜）で答えることが多いです。Who が主語のときは、Who makes these donuts?（誰がこれらのドーナツを作るの？）のように、うしろをふつうの文の語順にします。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'What would you like?', ja: '何になさいますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Where do you live?', ja: 'どこに住んでいますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'How many donuts do you need?', ja: 'ドーナツはいくつ必要ですか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'How much is the box of six?', ja: '6個入りの箱はいくらですか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Why do you like this shop? — Because the donuts are soft.', ja: 'なぜこの店が好きなのですか。— ドーナツがふわふわだからです。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '疑問詞は What / Who / When / Where / Why / How。文の最初に置く。',
          'うしろは疑問文の語順（Where do you live? / Where is the station?）。',
          'Which（どれ）、How many（いくつ）、How much（いくら）、How old（何歳）も便利。',
          'Why の答えは Because … が多い。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '___ does the shop open? — At nine.',
        choices: ['What', 'Where', 'When', 'Who'],
        answerIndex: 2,
        explanation: '時刻で答えているので「いつ」の When です。（What なら What time の形にします）',
      },
      {
        id: 'q2',
        prompt: '___ is the restroom? — It\'s on the second floor.',
        choices: ['Where', 'When', 'Why', 'How'],
        answerIndex: 0,
        explanation: '場所で答えているので「どこ」の Where です。',
      },
      {
        id: 'q3',
        prompt: 'How ___ apples do you have?',
        choices: ['much', 'many', 'old', 'long'],
        answerIndex: 1,
        explanation: '数をたずねるときは How many + 複数名詞です。',
      },
      {
        id: 'q4',
        prompt: '「Why are you late?」への答えとして自然なのは？',
        choices: ['At eight.', 'Because the bus was late.', 'In the shop.', 'Yes, I am.'],
        answerIndex: 1,
        explanation: 'Why（なぜ）には Because …（なぜなら）で理由を答えます。',
      },
      {
        id: 'q5',
        prompt: '「これはいくらですか」は？',
        choices: ['How many is this?', 'How much is this?', 'What much is this?', 'How price is this?'],
        answerIndex: 1,
        explanation: '値段は How much でたずねます。',
      },
    ],
  },
};
