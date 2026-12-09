import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-connectors',
  slug: 'connectors',
  title: 'although / despite / however の見分け',
  summary: '意味が同じでも品詞がちがう。接続詞・前置詞・副詞はうしろの形で選ぶ。',
  rewardId: 'reward-connectors',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'although も despite も however も、全部「しかし・〜にもかかわらず」ですよね。どう選べば…。' },
          { speakerId: 'tsukino', text: '意味は似ていても、文法の役割がちがうんです。うしろに何が来るかを見れば一瞬で選べますよ。' },
          { speakerId: 'student', text: 'うしろの形…ですか？' },
          { speakerId: 'tsukino', text: 'はい。これは Part 5 で毎回のように出る、得点源の問題です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'table',
        headers: ['品詞', 'うしろに来るもの', '逆接', '理由', '時'],
        rows: [
          ['接続詞', 'S + V（文）', 'although / though / even though', 'because / since', 'while / when'],
          ['前置詞', '名詞・-ing', 'despite / in spite of', 'because of / due to', 'during'],
          ['接続副詞', '（文と文をつなぐ。前に「.」や「;」）', 'however / nevertheless', 'therefore', 'meanwhile'],
        ],
      },
      {
        type: 'term',
        term: 'カンマのワナ',
        description: 'however は接続詞ではないので、「文, however 文.」のように2つの文をカンマだけでつなぐことはできない。「文. However, 文.」の形になる。',
      },
      { type: 'heading', text: '解き方', level: 2 },
      {
        type: 'list',
        items: [
          '① 選択肢に接続詞・前置詞・副詞がまざっていたら、空所のうしろを見る。',
          '② うしろに S + V があれば接続詞、名詞だけなら前置詞。',
          '③ 2つの文の間でピリオドやセミコロンのあとなら接続副詞。',
          '④ 最後に意味（逆接・理由・時）で選ぶ。',
        ],
      },
    ],
    examples: [
      { type: 'text', text: 'うしろの形に注目しましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Although the price was high, the product sold well.', ja: '値段は高かったが、その商品はよく売れた。（接続詞 + 文）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Despite the high price, the product sold well.', ja: '値段が高いにもかかわらず、その商品はよく売れた。（前置詞 + 名詞）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The price was high. However, the product sold well.', ja: '値段は高かった。しかし、その商品はよく売れた。（接続副詞）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The event was canceled due to the storm.', ja: '嵐のため、イベントは中止になった。（前置詞 + 名詞）', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'うしろが S + V なら接続詞（although / because / while）。',
          'うしろが名詞・-ing なら前置詞（despite / because of / during）。',
          '文と文の間でピリオドのあとなら接続副詞（however / therefore）。',
          '意味より先に「品詞」で選択肢をしぼる。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '___ the delay, the shipment arrived in good condition.',
        choices: ['Although', 'Despite', 'However', 'Even though'],
        answerIndex: 1,
        explanation: 'うしろは名詞 the delay だけなので前置詞の Despite です。',
      },
      {
        id: 'q2',
        prompt: '___ the restaurant is small, it is always crowded.',
        choices: ['In spite of', 'Despite', 'Although', 'However'],
        answerIndex: 2,
        explanation: 'うしろに the restaurant is small（S + V）があるので接続詞 Although です。',
      },
      {
        id: 'q3',
        prompt: 'Sales fell in April. ___, they recovered quickly in May.',
        choices: ['Although', 'Despite', 'Because', 'However'],
        answerIndex: 3,
        explanation: 'ピリオドのあとで文と文をつなぐ接続副詞 However です。',
      },
      {
        id: 'q4',
        prompt: 'The flight was delayed ___ heavy fog.',
        choices: ['because', 'because of', 'although', 'therefore'],
        answerIndex: 1,
        explanation: 'うしろは名詞 heavy fog なので前置詞の because of です。',
      },
      {
        id: 'q5',
        prompt: 'Please remain seated ___ the plane is moving.',
        choices: ['during', 'while', 'meanwhile', 'despite'],
        answerIndex: 1,
        explanation: 'うしろに the plane is moving（S + V）があるので接続詞 while。during は前置詞です。',
      },
    ],
  },
};
