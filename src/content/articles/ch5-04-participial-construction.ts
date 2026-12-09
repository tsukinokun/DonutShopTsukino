import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-participial-construction',
  slug: 'participial-construction',
  title: '分詞構文',
  summary: '接続詞と主語を消して、-ing / 過去分詞で文をつなぐ大人の書き方。',
  rewardId: 'reward-participial-construction',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「Walking along the street, I met …」みたいに、-ing で始まる文がよく分かりません。' },
          { speakerId: 'tsukino', text: 'それが「分詞構文」です。When I was walking … の When と I was を省いた形なんですよ。' },
          { speakerId: 'student', text: '省いているだけなんですか？' },
          { speakerId: 'tsukino', text: 'はい。作り方を知れば、TOEIC の長文やメールにもよく出てくるのがすぐ分かります。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '作り方（3ステップ）', level: 2 },
      {
        type: 'list',
        items: [
          '① 接続詞（when / because / after など）を消す。',
          '② 主節と主語が同じなら、主語を消す。',
          '③ 動詞を -ing にする（受け身なら being を省いて過去分詞から始める）。',
        ],
      },
      {
        type: 'table',
        headers: ['もとの文', '分詞構文'],
        rows: [
          ['When I opened the box, I found a note.', 'Opening the box, I found a note.'],
          ['Because she was tired, she went home early.', 'Being tired, she went home early.'],
          ['Because it was written in English, the letter was hard to read.', 'Written in English, the letter was hard to read.'],
          ['After he had finished work, he went out.', 'Having finished work, he went out.'],
        ],
      },
      {
        type: 'term',
        term: '完了分詞構文',
        description: 'Having + 過去分詞。主節より前のことを表す。Having finished work（仕事を終えたあとで）。',
      },
      {
        type: 'text',
        text: '意味（時・理由・付帯状況など）は前後の流れで判断します。TOEIC では「-ing か過去分詞か」を問う問題がよく出ます。主語が「する」側なら -ing、「される」側なら過去分詞です。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Seeing the long line, we decided to come back later.', ja: '長い列を見て、私たちはあとで来ることにした。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Located near the station, the hotel is popular with travelers.', ja: '駅の近くにあるので、そのホテルは旅行者に人気だ。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Having read the manual, he set up the machine easily.', ja: '説明書を読んでいたので、彼は機械を簡単に設置した。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She answered the phone, smiling at the customer.', ja: 'お客様にほほえみながら、彼女は電話に出た。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '分詞構文は「接続詞と主語を消して、動詞を分詞にした形」。',
          '主語が「する」側なら -ing、「される」側なら過去分詞から始める。',
          '主節より前のことは Having + 過去分詞。',
          '意味（時・理由・〜しながら）は文の流れで判断する。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '___ in 1990, the company now has offices in ten countries.',
        choices: ['Found', 'Founding', 'Founded', 'To found'],
        answerIndex: 2,
        explanation: '会社は「設立された」側なので過去分詞 Founded（＝It was founded in 1990, and …）です。',
      },
      {
        id: 'q2',
        prompt: '___ the email, she called the client right away.',
        choices: ['Reading', 'Read', 'Been read', 'To be read'],
        answerIndex: 0,
        explanation: '彼女がメールを「読む」側なので -ing の Reading です。',
      },
      {
        id: 'q3',
        prompt: '「仕事を終えてから、彼は帰宅した」を分詞構文にすると？',
        choices: [
          'Finished his work, he went home.',
          'Having finished his work, he went home.',
          'Being finished his work, he went home.',
          'To finish his work, he went home.',
        ],
        answerIndex: 1,
        explanation: '帰宅より前に終えたので完了分詞構文 Having finished です。',
      },
      {
        id: 'q4',
        prompt: '分詞構文を作るときに消すものは？',
        choices: ['主節の動詞', '接続詞と（同じなら）主語', '目的語', '主節の主語'],
        answerIndex: 1,
        explanation: '接続詞と、主節と同じ主語を消して、動詞を分詞にします。',
      },
    ],
  },
};
