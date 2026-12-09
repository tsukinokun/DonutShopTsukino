import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-mini-mock-730',
  slug: 'mini-mock-730',
  title: 'ミニ模試730',
  summary: 'ここまでの総まとめ。Part 5 形式の10問で、730点レベルの力を確かめよう。',
  rewardId: 'reward-mini-mock-730',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: 'ここまで本当によくがんばりました！今日は総まとめのミニ模試です。' },
          { speakerId: 'student', text: 'ドキドキします…。' },
          { speakerId: 'tsukino', text: '1問20秒を目安に、品詞・文法・語彙をまんべんなく出します。全問正解で金ドーナツですよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '解く前のチェックリスト', level: 2 },
      {
        type: 'list',
        items: [
          '選択肢を先に見て、品詞問題か・文法問題か・語彙問題かを判断する。',
          '品詞問題は空所の前後だけで解く。',
          '文法問題は主語と動詞の数・時制・態（する／される）を確かめる。',
          '語彙問題は空所の前後の組み合わせ（コロケーション）を見る。',
        ],
      },
      {
        type: 'table',
        headers: ['正解数', '目安'],
        rows: [
          ['10問', '730点レベルの Part 5 は合格。第9章へ進もう'],
          ['7〜9問', 'あと少し。間違えた問題の章を見直そう'],
          ['6問以下', '第4章〜第6章をもう一度おさらいしよう'],
        ],
      },
    ],
    examples: [
      { type: 'text', text: 'ウォーミングアップです。🔊 で発音を聞いて、頭を英語モードにしましょう。' },
      { type: 'example', en: 'The seminar was so informative that many attendees asked for the slides.', ja: 'セミナーはとても有益だったので、多くの参加者がスライドを求めた。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Neither the manager nor her assistants were available.', ja: '部長も助手たちも都合がつかなかった。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'ミニ模試です。10問すべて正解で金、5問以上正解で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '問題のタイプ（品詞・文法・語彙）を最初に見分けると速く解ける。',
          '間違えた問題は、解説にある章に戻って見直す。',
          '全問正解できたら、第9章で860点を目指そう。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The company plans to ___ its overseas operations next year.',
        choices: ['expand', 'expansion', 'expansive', 'expansively'],
        answerIndex: 0,
        explanation: 'plans to のあとは動詞の原形。expand（拡大する）。（第6章 品詞問題）',
      },
      {
        id: 'q2',
        prompt: 'All visitors must sign in at the front desk ___ entering the building.',
        choices: ['before', 'during', 'among', 'between'],
        answerIndex: 0,
        explanation: '「建物に入る前に」。before は前置詞としても使え、-ing が続きます。（第5章 前置詞）',
      },
      {
        id: 'q3',
        prompt: 'The results of the survey ___ at next week\'s meeting.',
        choices: ['discuss', 'will discuss', 'will be discussed', 'discussing'],
        answerIndex: 2,
        explanation: '結果は「話し合われる」側なので受け身。来週なので will be discussed。（第4章 受け身）',
      },
      {
        id: 'q4',
        prompt: 'Mr. Tanaka, ___ has worked here for twenty years, will retire in May.',
        choices: ['which', 'who', 'whose', 'what'],
        answerIndex: 1,
        explanation: '人を説明し、うしろに主語がないので who。（第4章 関係代名詞）',
      },
      {
        id: 'q5',
        prompt: 'Please submit the expense report ___ Friday at the latest.',
        choices: ['until', 'by', 'in', 'for'],
        answerIndex: 1,
        explanation: '「遅くとも金曜までに」は期限の by。（第5章 前置詞）',
      },
      {
        id: 'q6',
        prompt: 'The new policy has been ___ received by employees.',
        choices: ['positive', 'positively', 'positivity', 'positiveness'],
        answerIndex: 1,
        explanation: 'has been received の間に入る副詞 positively。（第6章 品詞問題）',
      },
      {
        id: 'q7',
        prompt: 'If we had ordered earlier, we ___ the parts on time last month.',
        choices: ['will receive', 'would receive', 'would have received', 'had received'],
        answerIndex: 2,
        explanation: 'if の中が had ordered なので仮定法過去完了。would have received。（第5章 仮定法過去完了）',
      },
      {
        id: 'q8',
        prompt: 'Only employees with five years of experience are ___ for the program.',
        choices: ['eligible', 'capable', 'possible', 'likely'],
        answerIndex: 0,
        explanation: 'be eligible for（〜の資格がある）。（第6章 語彙問題）',
      },
      {
        id: 'q9',
        prompt: '___ the heavy rain, the outdoor concert was held as planned.',
        choices: ['Although', 'Despite', 'Because', 'However'],
        answerIndex: 1,
        explanation: 'the heavy rain は名詞なので前置詞 Despite（〜にもかかわらず）。Although は接続詞なので S + V が必要。（第9章でも学ぶ）',
      },
      {
        id: 'q10',
        prompt: 'The manager had the technician ___ the air conditioner.',
        choices: ['repair', 'to repair', 'repaired', 'repairing'],
        answerIndex: 0,
        explanation: 'have + 人 + 原形で「人に〜してもらう」。repair。（第5章 使役動詞）',
      },
    ],
  },
};
