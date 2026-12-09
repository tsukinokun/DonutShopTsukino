import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-part6',
  slug: 'part6',
  title: 'Part6 の解き方',
  summary: 'メールや社内文書の空所問題。文脈で決まる「時制」「つなぎ言葉」「文挿入」のコツ。',
  rewardId: 'reward-part6',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'Part 6 って、Part 5 と同じように空所を埋めるだけですよね？' },
          { speakerId: 'tsukino', text: '形は似ていますが、大きな違いがあります。前後の文を読まないと解けない問題が混ざっているんです。' },
          { speakerId: 'student', text: 'それに、文を丸ごと入れる問題もありますよね…。' },
          { speakerId: 'tsukino', text: '文挿入問題ですね。今日は、文脈で決まる問題の見抜き方を学びましょう。' },
        ],
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'Part 6 は4つの文書に4問ずつ、計16問です。各文書に1問、文を丸ごと選ぶ「文挿入問題」があります。',
      },
      {
        type: 'table',
        headers: ['問題のタイプ', '見るべきところ'],
        rows: [
          ['品詞・語彙', 'Part 5 と同じく空所の前後'],
          ['時制', '文書の日付・前後の文の時制（もう終わったこと？これからのこと？）'],
          ['つなぎ言葉', '前の文との関係（逆接 However / 追加 In addition / 結果 Therefore）'],
          ['代名詞', '何を指しているか（it / they / this）'],
          ['文挿入', '空所の前後の文と話がつながるか'],
        ],
      },
      { type: 'heading', text: 'つなぎ言葉（接続副詞）', level: 2 },
      {
        type: 'table',
        headers: ['関係', '言葉'],
        rows: [
          ['逆接（しかし）', 'However / Nevertheless'],
          ['追加（さらに）', 'In addition / Moreover / Furthermore'],
          ['結果（だから）', 'Therefore / As a result / Consequently'],
          ['例（たとえば）', 'For example / For instance'],
          ['代わり（その代わり）', 'Instead / Alternatively'],
        ],
      },
      {
        type: 'term',
        term: '文挿入のコツ',
        description: '選択肢の文にある代名詞（this, these, they）や、つなぎ言葉（also, however）が、空所の前の文と話がつながるかを確かめる。',
      },
    ],
    examples: [
      { type: 'text', text: 'お知らせメールの一部です。つなぎ言葉に注目しましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Our office will be closed on Monday for maintenance.', ja: 'メンテナンスのため、月曜は事務所を閉めます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'However, our online store will remain open.', ja: 'しかし、オンラインストアは開いています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'In addition, all orders will ship free of charge this week.', ja: 'さらに、今週の注文はすべて送料無料です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We apologize for any inconvenience this may cause.', ja: 'ご不便をおかけしますことをお詫びします。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'Part 6 は4文書×4問。前後の文を読まないと解けない問題がある。',
          '時制は文書の日付や前後の文から判断する。',
          'つなぎ言葉は前の文との関係（逆接・追加・結果）で選ぶ。',
          '文挿入は、代名詞やつなぎ言葉が前の文とつながるかで判断する。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The event was very popular. ___, we plan to hold it again next year.',
        choices: ['However', 'Therefore', 'For example', 'Instead'],
        answerIndex: 1,
        explanation: '「人気だった。だから来年も開く」という結果の関係なので Therefore です。',
      },
      {
        id: 'q2',
        prompt: 'The hotel is close to the station. ___, it offers free breakfast.',
        choices: ['In addition', 'Nevertheless', 'As a result', 'Instead'],
        answerIndex: 0,
        explanation: '「駅に近い。さらに朝食無料」と良い点を追加しているので In addition です。',
      },
      {
        id: 'q3',
        prompt: '2026年5月10日付のメール：「Thank you for attending the workshop last week. We ___ your feedback.」空所に最も合うのは？',
        choices: ['had appreciated', 'were appreciating', 'would appreciate', 'have been appreciated'],
        answerIndex: 2,
        explanation: 'これから感想を送ってほしいとお願いする丁寧な表現 We would appreciate your feedback. です。',
      },
      {
        id: 'q4',
        prompt: '文挿入問題で、まず確かめるとよいのは？',
        choices: [
          '選択肢の文の長さ',
          '選択肢の代名詞・つなぎ言葉が前の文とつながるか',
          '一番難しい単語が入っている文',
          '文書のタイトルだけ',
        ],
        answerIndex: 1,
        explanation: 'this / they / also などが前の文の内容を受けているかが決め手になります。',
      },
    ],
  },
};
