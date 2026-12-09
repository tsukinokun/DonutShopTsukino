import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-there',
  slug: 'there-be',
  title: 'There構文',
  summary: '「〜があります・います」を表す、There is / There are の形。',
  rewardId: 'reward-there',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「ショーケースにドーナツが3つあります」はどう言いますか？' },
          { speakerId: 'tsukino', text: 'There are three donuts in the showcase. です。' },
          { speakerId: 'student', text: 'There は「そこに」じゃないんですか？' },
          { speakerId: 'tsukino', text: 'この There は「そこに」の意味はなく、「〜がある」と話を始める合図です。相手がまだ知らないものを「ある・いる」と伝えるときに使います。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: 'There 構文',
        reading: 'ゼアこうぶん',
        description: 'There + be動詞 + もの・人 + 場所 で「（場所）に〜がある・いる」を表す形。be動詞はうしろの名詞に合わせる。',
      },
      {
        type: 'table',
        headers: ['うしろの名詞', '現在', '過去', '例'],
        rows: [
          ['1つ（単数）・数えられないもの', 'There is', 'There was', 'There is a cat. / There is some milk.'],
          ['2つ以上（複数）', 'There are', 'There were', 'There are two boxes.'],
        ],
      },
      { type: 'heading', text: '否定文と疑問文', level: 2 },
      {
        type: 'table',
        headers: ['文の種類', '作り方', '例'],
        rows: [
          ['否定文', 'be動詞のあとに not', "There aren't any chairs.（いすが1つもない）"],
          ['疑問文', 'be動詞を There の前に', 'Is there a bank near here? — Yes, there is. / No, there isn\'t.'],
          ['数をたずねる', 'How many + 複数名詞 + are there …?', 'How many donuts are there?'],
        ],
      },
      {
        type: 'term',
        term: '「特定のもの」には使わない',
        description: 'my bag や the shop のように、相手がもう知っているものには There 構文を使わない。× There is my bag on the desk. → ○ My bag is on the desk.',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'There is a donut shop near the station.', ja: '駅の近くにドーナツ屋があります。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'There are three donuts in the showcase.', ja: 'ショーケースにドーナツが3つあります。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'There was a long line this morning.', ja: '今朝は長い行列がありました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "There aren't any seats now.", ja: '今は席が1つもありません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Is there any coffee left?', ja: 'コーヒーはまだ残っていますか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'There is / are で「〜がある・いる」。',
          'be動詞はうしろの名詞に合わせる（単数・数えられない → is、複数 → are）。',
          '過去は There was / were。疑問文は Is there …? / Are there …?',
          'my bag や the shop など特定のものには使わない。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「テーブルの上にドーナツが1つあります」として正しいのは？',
        choices: ['There are a donut on the table.', 'There is a donut on the table.', 'There has a donut on the table.', 'It has a donut on the table.'],
        answerIndex: 1,
        explanation: '1つ（単数）なので There is です。',
      },
      {
        id: 'q2',
        prompt: 'There ___ many people in the shop yesterday.',
        choices: ['is', 'are', 'was', 'were'],
        answerIndex: 3,
        explanation: 'people は複数、yesterday は過去なので were です。',
      },
      {
        id: 'q3',
        prompt: 'There ___ some milk in the fridge.',
        choices: ['is', 'are', 'be', 'have'],
        answerIndex: 0,
        explanation: 'milk は数えられない名詞なので、単数あつかいの is です。',
      },
      {
        id: 'q4',
        prompt: '「この近くに郵便局はありますか」として正しいのは？',
        choices: ['Is there a post office near here?', 'Are there a post office near here?', 'There is a post office near here?', 'Does there a post office near here?'],
        answerIndex: 0,
        explanation: '疑問文は be動詞を There の前に出します。a post office は単数なので Is there です。',
      },
      {
        id: 'q5',
        prompt: '「私のかばんは机の上にあります」として自然なのは？',
        choices: ['There is my bag on the desk.', 'There are my bag on the desk.', 'My bag is on the desk.', 'My bag there is on the desk.'],
        answerIndex: 2,
        explanation: 'my bag は特定のものなので There 構文を使わず、My bag is … とします。',
      },
    ],
  },
};
