import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-indirect-responses',
  slug: 'indirect-responses',
  title: 'Part2 間接応答のワナ',
  summary: '「いつ？」に「部長に聞いて」と答える。質問に直接答えない正解を見抜く。',
  rewardId: 'reward-indirect-responses',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「When is the meeting?」の正解が「I haven\'t been told yet.」でした。時間を答えてないのに…。' },
          { speakerId: 'tsukino', text: 'それが「間接応答」です。実際の会話では、知らないことを聞かれたら「まだ聞いてない」と答えますよね。' },
          { speakerId: 'student', text: 'たしかに自然です…。' },
          { speakerId: 'tsukino', text: '860点を超えるには、この間接応答を確実に取れることが大切です。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '間接応答のパターン', level: 2 },
      {
        type: 'table',
        headers: ['パターン', '例'],
        rows: [
          ['知らない・まだ決まっていない', "I haven't heard yet. / It hasn't been decided."],
          ['ほかの人に聞いてと言う', 'You should ask Mr. Kato. / Check with HR.'],
          ['確かめる方法を言う', "It's on the website. / Let me check the schedule."],
          ['質問で返す', 'Which one do you mean?'],
          ['問題そのものが変わったと言う', 'The meeting was canceled.'],
        ],
      },
      { type: 'heading', text: '消すべき選択肢', level: 2 },
      {
        type: 'list',
        items: [
          '質問と同じ単語・似た音の単語が入っている。',
          '疑問詞の質問に Yes / No で答えている。',
          '時制や主語がずれている（未来の話を聞いたのに過去で答えている）。',
        ],
      },
      {
        type: 'term',
        term: '消去法',
        description: '間接応答は「正解らしく聞こえない」ので、明らかにおかしい選択肢を先に消し、残ったものが会話として成り立つかを確かめるとミスが減る。',
      },
    ],
    examples: [
      { type: 'text', text: '質問 → 間接応答の例です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'When will the new printer arrive? — The order hasn\'t been placed yet.', ja: '新しいプリンターはいつ届きますか。— まだ注文していません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Who is leading the training? — Check the e-mail from Ms. Park.', ja: '研修は誰が担当ですか。— パクさんからのメールを見てください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Should we take a taxi or the subway? — Which is faster?', ja: 'タクシーと地下鉄どちらにしましょう。— どちらが速いですか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Where is the budget meeting? — It\'s been postponed.', ja: '予算会議はどこですか。— 延期になりました。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '間接応答は質問に直接答えないが、会話として自然な応答。',
          '「知らない」「〜に聞いて」「確かめる」「質問で返す」「予定が変わった」が定番。',
          '同じ単語・似た音・Yes/No のずれた答えを先に消す。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「When is the client arriving?」への最も自然な応答は？',
        choices: ['Yes, he is.', 'At the client\'s office.', 'Her flight was delayed.', 'I arrived yesterday.'],
        answerIndex: 2,
        explanation: '「飛行機が遅れている」と事情を伝える間接応答。時刻を言わなくても会話が成り立ちます。',
      },
      {
        id: 'q2',
        prompt: '「Who approved this budget?」への応答として自然なのは？',
        choices: ['It was approved last week.', 'You\'ll have to ask the finance director.', 'A large budget.', 'Yes, I did approve.'],
        answerIndex: 1,
        explanation: '「財務部長に聞いて」とほかの人を示す間接応答です。',
      },
      {
        id: 'q3',
        prompt: '「Where can I find the latest sales report?」へのワナになりやすい選択肢は？',
        choices: [
          'It\'s on the shared drive.',
          'Mr. Ota has it.',
          'Sales were very good.',
          'It hasn\'t been finished yet.',
        ],
        answerIndex: 2,
        explanation: '質問と同じ sales を使っているが、場所の質問に答えていないワナです。',
      },
      {
        id: 'q4',
        prompt: '「Are you going to the conference in May?」への自然な応答は？',
        choices: [
          'It\'s been moved to June.',
          'Yes, I went there.',
          'The conference room is full.',
          'In May.',
        ],
        answerIndex: 0,
        explanation: '「6月に移った」と予定の変更を伝える間接応答。2つ目は時制、3つ目は同じ単語のワナです。',
      },
    ],
  },
};
