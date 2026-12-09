import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-present-progressive',
  slug: 'present-progressive',
  title: '現在進行形',
  summary: '「今、ちょうどやっている最中」を表す、be + 動詞ing の形。',
  rewardId: 'reward-present-progressive',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '先生、今なにをしているんですか？' },
          { speakerId: 'tsukino', text: 'ドーナツを焼いているところです。英語だと I am baking donuts. と言います。' },
          { speakerId: 'student', text: 'I bake donuts. とは違うんですか？' },
          { speakerId: 'tsukino', text: 'I bake donuts. は「ふだんドーナツを焼く（それが仕事）」という習慣。I am baking は「まさに今やっている最中」。動きの「いま」を写真に撮るような形です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '現在進行形',
        reading: 'げんざいしんこうけい',
        description: '「今、〜しているところだ」を表す形。be動詞（am / is / are）+ 動詞の -ing 形で作る。',
      },
      {
        type: 'table',
        headers: ['主語', '形', '例'],
        rows: [
          ['I', 'am + -ing', 'I am baking.（私は焼いているところ）'],
          ['you / we / they', 'are + -ing', 'They are waiting.（彼らは待っているところ）'],
          ['he / she / it', 'is + -ing', 'She is eating.（彼女は食べているところ）'],
        ],
      },
      { type: 'heading', text: '-ing のつけ方', level: 2 },
      {
        type: 'table',
        headers: ['ルール', '例'],
        rows: [
          ['ふつうは -ing をつける', 'bake → baking, eat → eating'],
          ['e で終わる語は e をとって -ing', 'make → making, come → coming（see → seeing のように ee で終わる語はそのまま）'],
          ['「アクセントのある短い母音（母音字1つ）+ 子音字1つ」で終わる語は最後の文字を重ねる', 'run → running, sit → sitting（visit → visiting, open → opening, look → looking, fix → fixing は重ねない）'],
          ['ie で終わる語は ie を y にかえて -ing', 'lie → lying, die → dying'],
        ],
      },
      { type: 'heading', text: '否定文と疑問文', level: 2 },
      {
        type: 'table',
        headers: ['文の種類', '作り方', '例'],
        rows: [
          ['否定文', 'be動詞のあとに not', "He isn't working now.（彼は今働いていない）"],
          ['疑問文', 'be動詞を主語の前に出す', 'Are you eating? — Yes, I am. / No, I\'m not.'],
        ],
      },
      {
        type: 'term',
        term: '進行形にしない動詞',
        description: 'know（知っている）、like（好き）、want（ほしい）、have（持っている）など「状態」を表す動詞は、ふつう進行形にしない。× I am knowing him. → ○ I know him.',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I am baking donuts now.', ja: '私は今ドーナツを焼いています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She is eating a chocolate donut.', ja: '彼女はチョコドーナツを食べています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'They are waiting outside the shop.', ja: '彼らは店の外で待っています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "The oven isn't working.", ja: 'オーブンが動いていません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'What are you doing?', ja: 'あなたは何をしているのですか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '現在進行形は「be動詞 + 動詞の -ing 形」で「今〜しているところ」。',
          'be動詞は主語に合わせて am / is / are。',
          '否定は be動詞 + not、疑問文は be動詞を前に出す。',
          'know / like / want など状態を表す動詞はふつう進行形にしない。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「私は今ドーナツを焼いています」を英語にすると？',
        choices: ['I bake donuts now.', 'I am baking donuts now.', 'I baking donuts now.', 'I am bake donuts now.'],
        answerIndex: 1,
        explanation: '「今している最中」は am + baking。be動詞も -ing も両方必要です。',
      },
      {
        id: 'q2',
        prompt: 'She ___ a donut now. の空欄に入るのは？',
        choices: ['eat', 'are eating', 'is eating', 'eating'],
        answerIndex: 2,
        explanation: '主語 She には is。is + eating で現在進行形です。',
      },
      {
        id: 'q3',
        prompt: 'run の -ing 形として正しいのは？',
        choices: ['runing', 'running', 'runeing', 'runnig'],
        answerIndex: 1,
        explanation: '「アクセントのある短い母音（母音字1つ）+ 子音字1つ」で終わる run は n を重ねて running です。',
      },
      {
        id: 'q4',
        prompt: '「あなたは今テレビを見ていますか」として正しいのは？',
        choices: ['Do you watching TV now?', 'Are you watch TV now?', 'Are you watching TV now?', 'You are watching TV now?'],
        answerIndex: 2,
        explanation: '進行形の疑問文は be動詞（Are）を主語の前に出し、動詞は -ing のままです。（会話では語尾を上げて You are …? と言うこともありますが、疑問文の基本の語順は Are you …? です）',
      },
      {
        id: 'q5',
        prompt: '「私は彼女を知っています」として正しい英文は？',
        choices: ['I am knowing her.', 'I know her.', 'I am know her.', 'I knowing her.'],
        answerIndex: 1,
        explanation: 'know は「知っている」という状態を表すので、ふつう進行形にしません。I know her. が正しい形です。',
      },
    ],
  },
};
