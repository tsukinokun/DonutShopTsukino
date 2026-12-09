import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-paraphrase',
  slug: 'paraphrase',
  title: '頻出の言い換え',
  summary: '正解は「同じ単語」ではなく「同じ意味」。TOEIC の言い換えパターンを覚えよう。',
  rewardId: 'reward-paraphrase',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '本文に「laptop」と書いてあったのに、正解の選択肢は「device」でした。ずるいです…。' },
          { speakerId: 'tsukino', text: 'ふふ、それが TOEIC の基本ルールなんです。正解は本文の言葉を「言い換えて」作られていることが多いんですよ。' },
          { speakerId: 'student', text: '逆に、本文と同じ単語の選択肢は…？' },
          { speakerId: 'tsukino', text: 'ワナのことも多いです。言い換えのパターンを知っておけば、正解がすぐ見つかるようになります。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '言い換えの3つのパターン', level: 2 },
      {
        type: 'table',
        headers: ['パターン', '本文', '選択肢'],
        rows: [
          ['① 上の仲間（まとめる言葉）にする', 'laptop / printer', 'device / equipment'],
          ['② 同じ意味の別の言葉にする', 'purchase', 'buy'],
          ['③ 説明的な言い方にする', 'The store opens at 10 a.m. on Saturdays.', 'It has weekend business hours.'],
        ],
      },
      { type: 'heading', text: 'よく出るまとめる言葉', level: 2 },
      {
        type: 'table',
        headers: ['まとめる言葉', '中身の例'],
        rows: [
          ['vehicle（乗り物）', 'car, bus, truck'],
          ['equipment（機器）', 'computer, projector, printer'],
          ['merchandise（商品）', 'shirts, shoes, bags'],
          ['refreshments（軽食・飲み物）', 'coffee, cookies, sandwiches'],
          ['document（書類）', 'contract, report, form'],
          ['facility（施設）', 'gym, factory, conference center'],
        ],
      },
      {
        type: 'term',
        term: '同じ単語のワナ',
        description: '本文と同じ単語が入った選択肢は、意味がずれていることがある。単語ではなく「意味が同じか」で選ぶ。',
      },
    ],
    examples: [
      { type: 'text', text: '本文 → 正解の言い換え例です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Coffee and snacks will be served. → Refreshments will be provided.', ja: 'コーヒーと軽食が出ます → 軽い飲食が用意されます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The copier is broken. → Some equipment is not working.', ja: 'コピー機が壊れた → 機器が動かない。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Call me by Friday. → Contact the speaker by the end of the week.', ja: '金曜までに電話して → 週の終わりまでに話し手に連絡する。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We are hiring three new engineers. → The company is expanding its staff.', ja: '技術者を3人雇う → 会社は人員を増やしている。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '正解は本文の言葉の言い換えで作られていることが多い。',
          'まとめる言葉（vehicle / equipment / merchandise / refreshments）は最頻出。',
          '本文と同じ単語の選択肢はワナのこともある。意味で選ぶ。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '本文「Sandwiches and juice will be available in the lobby.」の言い換えとして正しいのは？',
        choices: [
          'Refreshments will be offered.',
          'The lobby will be closed.',
          'A sandwich shop will open.',
          'Juice will be sold online.',
        ],
        answerIndex: 0,
        explanation: 'サンドイッチとジュースを refreshments（軽食・飲み物）とまとめた言い換えです。',
      },
      {
        id: 'q2',
        prompt: '「truck」「van」「bus」をまとめる言葉は？',
        choices: ['facility', 'vehicle', 'equipment', 'document'],
        answerIndex: 1,
        explanation: '乗り物をまとめる言葉は vehicle です。',
      },
      {
        id: 'q3',
        prompt: '本文「Please sign the contract and return it to us.」の言い換えは？',
        choices: [
          'Send back a signed document.',
          'Return a damaged product.',
          'Write a new contract.',
          'Visit the office to sign up.',
        ],
        answerIndex: 0,
        explanation: 'contract を document に言い換え、「署名した書類を送り返す」と言っています。',
      },
      {
        id: 'q4',
        prompt: '本文「The projector in Room 3 is not working.」に合うのは？',
        choices: [
          'Room 3 is being cleaned.',
          'Some equipment needs to be repaired.',
          'A new room has been reserved.',
          'The projector was sold.',
        ],
        answerIndex: 1,
        explanation: 'projector を equipment（機器）に言い換えた選択肢が正解です。',
      },
    ],
  },
};
