import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-five-patterns',
  slug: 'five-patterns',
  title: '5文型',
  summary: '英文の骨組みは5パターンだけ。S・V・O・C で、どんな長い文も読み解ける。',
  rewardId: 'reward-five-patterns',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '長い英文を読むと、どこが大事なのか分からなくなります…。' },
          { speakerId: 'tsukino', text: 'そんなときは「骨組み」を探しましょう。英語の文の骨組みは、実は5種類しかないんです。' },
          { speakerId: 'student', text: 'たった5つですか？' },
          { speakerId: 'tsukino', text: 'はい。これが「5文型」です。TOEIC の長い文も、骨組みが分かればスッと読めますよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'text',
        text: '文の骨組みは、4つの部品の組み合わせでできています。まずは部品の名前を覚えましょう。',
      },
      { type: 'term', term: 'S（主語）', description: '「〜は・〜が」にあたる、文の主役。' },
      { type: 'term', term: 'V（動詞）', description: '「〜する・〜である」にあたる部分。文の中心。' },
      { type: 'term', term: 'O（目的語）', description: '「〜を・〜に」にあたる、動作を受けるもの。' },
      { type: 'term', term: 'C（補語）', description: 'S や O が「何なのか・どんな状態か」を説明する言葉。S = C、O = C の関係になる。' },
      { type: 'heading', text: '5つの文型', level: 2 },
      {
        type: 'table',
        headers: ['文型', '形', '例'],
        rows: [
          ['第1文型', 'S + V', 'The shop opens.（店が開く）'],
          ['第2文型', 'S + V + C', 'The donut looks sweet.（ドーナツは甘そうだ）'],
          ['第3文型', 'S + V + O', 'I bought a donut.（ドーナツを買った）'],
          ['第4文型', 'S + V + O + O', 'She gave me a donut.（彼女は私にドーナツをくれた）'],
          ['第5文型', 'S + V + O + C', 'The news made us happy.（その知らせは私たちを幸せにした）'],
        ],
      },
      { type: 'heading', text: '見分けのコツ', level: 2 },
      {
        type: 'list',
        items: [
          '第2文型は「S = C」。The donut = sweet が成り立つ。',
          '第4文型は「人に・物を」の2つの目的語。give / send / show / tell などがこの形をとる。',
          '第5文型は「O = C」。made us happy なら us = happy が成り立つ。',
          '場所や時を表す語（at the shop, yesterday など）は骨組みに入らない「おまけ（修飾語）」。',
        ],
      },
    ],
    examples: [
      { type: 'text', text: '骨組みを意識しながら、声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'The meeting started at nine.', ja: '会議は9時に始まった。（第1文型）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The new manager seems friendly.', ja: '新しい部長は親しみやすそうだ。（第2文型）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Our team finished the report.', ja: '私たちのチームは報告書を仕上げた。（第3文型）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please send me the schedule.', ja: '私に予定表を送ってください。（第4文型）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We should keep the office clean.', ja: '事務所をきれいに保つべきだ。（第5文型）', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '文の骨組みは S・V・O・C の組み合わせで、5種類だけ。',
          '第2文型は S = C、第5文型は O = C の関係になる。',
          '第4文型は「人に・物を」と目的語が2つ並ぶ。',
          '場所や時を表す語は骨組みに入らない修飾語。まず骨組みを探すと長文が読みやすくなる。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「The coffee smells good.」は何文型？',
        choices: ['第1文型', '第2文型', '第3文型', '第5文型'],
        answerIndex: 1,
        explanation: 'The coffee = good（コーヒーがよい香り）の関係なので S + V + C の第2文型です。',
      },
      {
        id: 'q2',
        prompt: '「She showed us the new menu.」の骨組みは？',
        choices: ['S + V + O', 'S + V + C', 'S + V + O + O', 'S + V + O + C'],
        answerIndex: 2,
        explanation: 'us（私たちに）と the new menu（新しいメニューを）の2つの目的語があるので第4文型です。',
      },
      {
        id: 'q3',
        prompt: '「The customers found the service excellent.」で C（補語）はどれ？',
        choices: ['The customers', 'found', 'the service', 'excellent'],
        answerIndex: 3,
        explanation: 'the service = excellent（サービスがすばらしい）の関係。O = C の第5文型で、C は excellent です。',
      },
      {
        id: 'q4',
        prompt: '「The store closes at eight every night.」の骨組みだけを取り出すと？',
        choices: ['The store closes', 'The store closes at eight', 'closes every night', 'The store at eight'],
        answerIndex: 0,
        explanation: 'at eight と every night は時を表す修飾語。骨組みは S + V の The store closes（第1文型）です。',
      },
      {
        id: 'q5',
        prompt: '空欄に入るのは？「The long meeting made everyone ___.」',
        choices: ['tire', 'tired', 'tiredly', 'to tiring'],
        answerIndex: 1,
        explanation: 'make + O + C で「O を C の状態にする」。everyone = tired（みんなが疲れた状態）なので形容詞の tired です。',
      },
    ],
  },
};
