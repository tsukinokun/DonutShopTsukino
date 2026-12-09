import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-part3-4',
  slug: 'part3-4',
  title: 'Part3〜4 の先読み',
  summary: '音声が流れる前に設問を読んでおく「先読み」で、聞くべきポイントを絞る。',
  rewardId: 'reward-part3-4',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'Part 3 の会話、聞き終わるころには最初のほうを忘れちゃいます。' },
          { speakerId: 'tsukino', text: '全部を覚える必要はありません。音声の前に設問を読んで、「何を聞けばいいか」を先に知っておくんです。' },
          { speakerId: 'student', text: 'それが先読みですね！' },
          { speakerId: 'tsukino', text: 'はい。先読みができると、Part 3・4 はぐっと楽になりますよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '先読みの手順', level: 2 },
      {
        type: 'list',
        items: [
          '① Directions（説明）の音声や、前のセットの設問が読み上げられている間に、次の3問の設問を読む（選択肢は余裕があれば）。',
          '② 設問のキーワード（誰が・何を・いつ）に印をつけるつもりで覚える。',
          '③ 音声を聞きながら、答えが出たらすぐマークする。',
          '④ 3問目の答えが出たら、すぐ次の3問の先読みへ。迷った問題は引きずらない。',
        ],
      },
      { type: 'heading', text: 'よく出る設問の型', level: 2 },
      {
        type: 'table',
        headers: ['設問', '答えが出やすい場所'],
        rows: [
          ['What is the conversation mainly about?（話題）', '最初のほう'],
          ['Who most likely is the man?（職業・立場）', '最初のほう・あいさつ'],
          ['What does the woman ask the man to do?（依頼）', '後半の Could you ... ? など'],
          ['What will the man probably do next?（次の行動）', '最後のほう'],
        ],
      },
      {
        type: 'term',
        term: '言い換え',
        reading: 'いいかえ',
        description: '正解の選択肢は、音声の言葉を別の言葉で言い換えていることが多い。音声の car → 選択肢の vehicle など。',
      },
    ],
    examples: [
      { type: 'text', text: 'Part 3・4 によく出る表現です。🔊 で聞きましょう。' },
      { type: 'example', en: 'Could you send me the updated price list?', ja: '新しい価格表を送っていただけますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I'll check with my manager and call you back.", ja: '上司に確認して、折り返しお電話します。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Attention, shoppers. The store will close in fifteen minutes.', ja: 'お客様にお知らせします。当店はあと15分で閉店します。（Part 4）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Thank you for calling. Please leave a message after the tone.', ja: 'お電話ありがとうございます。発信音のあとにメッセージをどうぞ。（Part 4）', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '音声の前に設問を読み、聞くポイントを決めておく（先読み）。',
          '話題・職業は最初、依頼は後半、次の行動は最後に出やすい。',
          '正解は音声の言葉の言い換えになっていることが多い。',
          '迷った問題は引きずらず、次の先読みに切り替える。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '設問「What will the woman probably do next?」の答えが出やすいのは？',
        choices: ['会話の最初', '会話の真ん中', '会話の最後', 'どこにも出ない'],
        answerIndex: 2,
        explanation: '「次に何をするか」は会話の最後に出ることがほとんどです。',
      },
      {
        id: 'q2',
        prompt: '音声で「I left my car in the parking garage.」と言いました。正解の選択肢に使われやすい言い換えは？',
        choices: ['bicycle', 'vehicle', 'train', 'garden'],
        answerIndex: 1,
        explanation: 'car を上位の言葉 vehicle（乗り物）に言い換えるのは定番です。',
      },
      {
        id: 'q3',
        prompt: '先読みで、まず読むべきものは？',
        choices: ['設問', 'すべての選択肢', '問題用紙の表紙', '前の問題の答え'],
        answerIndex: 0,
        explanation: 'まず設問を読み、聞くべきポイントを決めます。選択肢は余裕があれば読みます。',
      },
      {
        id: 'q4',
        prompt: '1問迷って答えが分からないとき、どうする？',
        choices: [
          '考え続けて正解を出す',
          'どれかをマークして、次の先読みへ切り替える',
          '次の問題を飛ばす',
          '音声をもう一度頼む',
        ],
        answerIndex: 1,
        explanation: '迷った問題を引きずると次の先読みが崩れます。すぐマークして切り替えます。',
      },
    ],
  },
};
