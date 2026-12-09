import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-ellipsis-substitution',
  slug: 'ellipsis-substitution',
  title: '省略・代用',
  summary: 'one / that / those / do so。同じ言葉をくり返さない英語のしくみ。',
  rewardId: 'reward-ellipsis-substitution',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「Our prices are lower than those of our competitors.」の those って何ですか？' },
          { speakerId: 'tsukino', text: 'those は前に出た prices の代わりです。英語は同じ言葉のくり返しをきらうので、代わりの言葉を使ったり省略したりするんです。' },
          { speakerId: 'student', text: 'that と those の使い分けも出そうですね。' },
          { speakerId: 'tsukino', text: 'まさに990点レベルで問われるところです。細かいけれど、知っていれば確実に取れますよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '名詞の代わり', level: 2 },
      {
        type: 'table',
        headers: ['言葉', '使い方', '例'],
        rows: [
          ['one / ones', '同じ種類の別のもの（a + 名詞）', 'This bag is old. I need a new one.'],
          ['it', 'まさにその同じもの（the + 名詞）', 'I lost my pen. I can\'t find it.'],
          ['that (of)', '単数名詞のくり返し（比較でよく出る）', 'The climate here is milder than that of Tokyo.'],
          ['those (of / who)', '複数名詞のくり返し・「〜する人々」', 'Those who registered early get a discount.'],
        ],
      },
      { type: 'heading', text: '動詞・文の代わりと省略', level: 2 },
      {
        type: 'list',
        items: [
          'do so：前の動詞句の代わり。He promised to call, and he did so.',
          'so / not：前の文の代わり。I think so. / I hope not.',
          '接続詞のあとの「主語 + be動詞」の省略：When (you are) in doubt, ask. / If (it is) necessary, call me.',
          'as + 過去分詞：as requested（ご依頼どおり）, as scheduled（予定どおり）, as indicated（示したとおり）',
        ],
      },
      {
        type: 'term',
        term: 'those who',
        description: '「〜する人々」。Those who wish to attend should reply by Friday.（出席を希望する方は金曜までにお返事ください）。who のあとの動詞は複数形に合わせる。',
      },
    ],
    examples: [
      { type: 'text', text: '代わりの言葉に注目しましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Sales this year are higher than those of last year.', ja: '今年の売上は昨年のそれ（売上）より多い。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'If you have not done so already, please update your password.', ja: 'まだお済みでなければ、パスワードを更新してください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'As requested, I have attached the contract.', ja: 'ご依頼どおり、契約書を添付しました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'When asked about the delay, the manager apologized.', ja: '遅れについて聞かれると、部長は謝った。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'one は「同じ種類の別のもの」、it は「まさにそのもの」。',
          '比較のくり返しは、単数なら that of、複数なら those of。',
          'those who は「〜する人々」。',
          'do so は動詞句、so / not は文の代わり。',
          'When asked / If necessary / As requested のように主語と be動詞を省略する。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The population of this city is larger than ___ of the capital.',
        choices: ['it', 'one', 'that', 'those'],
        answerIndex: 2,
        explanation: 'くり返しているのは単数の population なので that of です。',
      },
      {
        id: 'q2',
        prompt: '___ who completed the survey will receive a gift card.',
        choices: ['They', 'Those', 'These', 'Them'],
        answerIndex: 1,
        explanation: '「〜する人々」は those who です。',
      },
      {
        id: 'q3',
        prompt: 'The shipment arrived ___ scheduled.',
        choices: ['as', 'so', 'such', 'that'],
        answerIndex: 0,
        explanation: 'as scheduled（予定どおり）。as + 過去分詞の省略表現です。',
      },
      {
        id: 'q4',
        prompt: 'My laptop is too slow. I need to buy a new ___.',
        choices: ['it', 'one', 'that', 'those'],
        answerIndex: 1,
        explanation: '同じ種類の「別の」パソコンなので one です。',
      },
      {
        id: 'q5',
        prompt: '___ necessary, the meeting can be moved online.',
        choices: ['If', 'Despite', 'So', 'Since'],
        answerIndex: 0,
        explanation: 'If (it is) necessary（必要なら）。主語と be動詞を省略した形です。',
      },
    ],
  },
};
