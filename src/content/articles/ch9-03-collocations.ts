import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-collocations',
  slug: 'collocations',
  title: 'コロケーション',
  summary: 'make a decision, conduct a survey…。単語の「相性」で語彙問題を一瞬で解く。',
  rewardId: 'reward-collocations',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: '日本語でも「傘をさす」とは言っても「傘をする」とは言いませんよね。英語にも、こういう決まった組み合わせがあります。' },
          { speakerId: 'student', text: '単語の相性みたいなものですか？' },
          { speakerId: 'tsukino', text: 'そうです。コロケーションといいます。860点クラスの語彙問題は、ほとんどこれで決まるんですよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '動詞 + 名詞', level: 2 },
      {
        type: 'table',
        headers: ['組み合わせ', '意味'],
        rows: [
          ['conduct a survey / research', '調査を行う'],
          ['raise funds / awareness', '資金を集める / 意識を高める'],
          ['meet requirements / demand', '条件を満たす / 需要に応える'],
          ['address a problem / concern', '問題に取り組む / 懸念に対処する'],
          ['launch a product / campaign', '製品を発売する / キャンペーンを始める'],
          ['submit a proposal', '提案書を提出する'],
        ],
      },
      { type: 'heading', text: '形容詞・副詞 + 名詞・動詞', level: 2 },
      {
        type: 'table',
        headers: ['組み合わせ', '意味'],
        rows: [
          ['a sharp increase / decline', '急な増加 / 減少'],
          ['heavy traffic', '交通渋滞'],
          ['a wide range of', '幅広い〜'],
          ['highly recommended', '強く勧められる'],
          ['strictly prohibited', '厳しく禁止されている'],
          ['closely monitor', '注意深く監視する'],
        ],
      },
      {
        type: 'term',
        term: '覚え方',
        description: '単語を1つずつではなく、組み合わせのまま覚える。例文ごと音読すると、選択肢を見た瞬間に「これだ」と分かるようになる。',
      },
    ],
    examples: [
      { type: 'text', text: '組み合わせごと音読しましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'We conducted a survey of five hundred customers.', ja: '私たちは500人の顧客に調査を行った。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The charity event raised funds for the local hospital.', ja: 'チャリティーイベントで地元の病院のための資金が集まった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Smoking is strictly prohibited inside the factory.', ja: '工場内での喫煙は厳しく禁止されている。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'There was a sharp increase in online sales.', ja: 'オンライン売上が急増した。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'コロケーションは単語どうしの自然な組み合わせ。',
          'conduct a survey / raise funds / meet requirements / address a problem は最頻出。',
          'highly recommended / strictly prohibited など副詞との組み合わせも出る。',
          '組み合わせのまま音読して覚える。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The marketing team will ___ a survey to learn about customer needs.',
        choices: ['conduct', 'attend', 'reach', 'hold'],
        answerIndex: 0,
        explanation: 'conduct a survey（調査を行う）が決まった組み合わせです。',
      },
      {
        id: 'q2',
        prompt: 'The new factory will help the company ___ the growing demand.',
        choices: ['meet', 'reach', 'touch', 'gain'],
        answerIndex: 0,
        explanation: 'meet demand（需要に応える）。',
      },
      {
        id: 'q3',
        prompt: 'Photography is ___ prohibited in the museum.',
        choices: ['strictly', 'heavily', 'highly', 'sharply'],
        answerIndex: 0,
        explanation: 'strictly prohibited（厳しく禁止されている）。highly は recommended と組みます。',
      },
      {
        id: 'q4',
        prompt: 'The city plans to ___ the problem of traffic congestion.',
        choices: ['address', 'speak', 'tell', 'answer'],
        answerIndex: 0,
        explanation: 'address a problem（問題に取り組む）。',
      },
    ],
  },
};
