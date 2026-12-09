import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-speed-reading',
  slug: 'speed-reading',
  title: '速読のコツ',
  summary: '返り読みをしない「意味のかたまり読み」で、英文を前から速く読む。',
  rewardId: 'reward-speed-reading',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '英文を読むとき、日本語の順番に並べかえてしまって時間がかかります。' },
          { speakerId: 'tsukino', text: 'それを「返り読み」といいます。英語は前から、意味のかたまりごとに区切って読むと速くなりますよ。' },
          { speakerId: 'student', text: 'かたまりごと…ですか？' },
          { speakerId: 'tsukino', text: 'はい。スラッシュを入れる練習から始めましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: 'スラッシュを入れる場所', level: 2 },
      {
        type: 'list',
        items: [
          '長い主語のあと（The new employee from Osaka / will join ...）',
          '前置詞の前（... / in the conference room / at 3 p.m.）',
          '接続詞・関係詞の前（... / because ... / who ...）',
          'to 不定詞の前（... / to discuss the budget）',
        ],
      },
      {
        type: 'table',
        headers: ['かたまり', '前から読む意味'],
        rows: [
          ['The manager asked us', '部長は私たちに頼んだ'],
          ['to finish the report', '報告書を仕上げるように'],
          ['by Friday', '金曜までに'],
          ['because the client wants it early', 'なぜなら顧客が早く欲しがっているから'],
        ],
      },
      {
        type: 'term',
        term: 'スキミングとスキャニング',
        description: 'スキミングは全体の話題をざっとつかむ読み方。スキャニングは数字や名前など、ほしい情報だけを探す読み方。Part 7 では両方を使い分ける。',
      },
      {
        type: 'text',
        text: '練習には、一度解いた問題の英文を、意味が分かった状態で音読するのが効果的です。返り読みをしない「英語の語順」が体にしみこみます。',
      },
    ],
    examples: [
      { type: 'text', text: 'かたまりごとに区切って、前から読んでみましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'The new branch / will open / in Kyoto / next spring.', ja: '新しい支店は / 開く / 京都に / 来年の春。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Employees who want to attend / should register / by Monday.', ja: '出席したい社員は / 登録すべき / 月曜までに。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We are pleased to announce / that our sales / increased by 20 percent.', ja: '発表できてうれしい / 売上が / 20パーセント増えたことを。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '返り読みをせず、意味のかたまりごとに前から読む。',
          '長い主語のあと・前置詞・接続詞・to 不定詞の前で区切る。',
          'スキミング（全体をつかむ）とスキャニング（情報を探す）を使い分ける。',
          '意味が分かった英文の音読で、英語の語順に慣れる。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '英文を日本語の語順に並べかえて読むことを何という？',
        choices: ['先読み', '返り読み', '音読', '速読'],
        answerIndex: 1,
        explanation: '後ろから戻って読む「返り読み」は時間がかかる原因です。',
      },
      {
        id: 'q2',
        prompt: '「The customers / who ordered online / will receive / a discount.」で、2つ目のかたまりの意味は？',
        choices: ['オンラインで注文した', '割引を受ける', 'お客様は', 'オンラインで'],
        answerIndex: 0,
        explanation: 'who ordered online は前の customers を説明する「オンラインで注文した」です。',
      },
      {
        id: 'q3',
        prompt: '広告から「セールの終わる日」だけを探す読み方は？',
        choices: ['スキミング', 'スキャニング', '精読', '返り読み'],
        answerIndex: 1,
        explanation: '特定の情報を探すのはスキャニングです。',
      },
      {
        id: 'q4',
        prompt: 'スラッシュを入れるのに適した場所は？',
        choices: ['冠詞 the の直後', '前置詞の前', '形容詞と名詞の間', '単語の途中'],
        answerIndex: 1,
        explanation: '前置詞の前で区切ると、「どこで・いつ」のかたまりが見えやすくなります。',
      },
    ],
  },
};
