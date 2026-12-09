import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-part7',
  slug: 'part7',
  title: 'Part7 の読み方',
  summary: '54問の長文読解。設問から読んで、答えの根拠を本文で探す読み方。',
  rewardId: 'reward-part7',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'Part 7 はいつも最後まで終わりません…。' },
          { speakerId: 'tsukino', text: '本文を最初から全部じっくり読んでいませんか？Part 7 は「設問の答えを探す」読み方に切り替えると速くなりますよ。' },
          { speakerId: 'student', text: '探す読み方…？' },
          { speakerId: 'tsukino', text: 'はい。設問を先に読んで、答えがありそうな場所を本文から見つけるんです。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '基本の読み方', level: 2 },
      {
        type: 'list',
        items: [
          '① 文書の種類（メール・広告・記事・チャット）とタイトルを確かめる。',
          '② 設問を1問読み、キーワード（人名・日付・数字）を頭に入れる。',
          '③ 本文からキーワードの近くを探し、答えの根拠を見つける。',
          '④ 選択肢は、本文の言い換えになっているものを選ぶ。',
        ],
      },
      { type: 'heading', text: '設問のタイプ', level: 2 },
      {
        type: 'table',
        headers: ['タイプ', '例', 'コツ'],
        rows: [
          ['目的・話題', 'What is the purpose of the e-mail?', '最初の数行に書いてあることが多い'],
          ['詳細', 'When will the store reopen?', 'キーワード（日付・場所）で探す'],
          ['NOT 問題', 'What is NOT mentioned?', '選択肢を1つずつ本文と照らし合わせる（時間がかかる）'],
          ['推測', 'What is suggested about Mr. Lee?', '本文に書いてあることから言える範囲で選ぶ'],
          ['意図', 'What does she mean when she writes "Sure thing"?', 'チャットの前後の流れで判断する'],
        ],
      },
      {
        type: 'term',
        term: 'NOT 問題は後回しでもよい',
        description: '「書かれていないものはどれ？」は4つすべて確かめる必要があり時間がかかる。迷ったら後回しにする。',
      },
    ],
    examples: [
      { type: 'text', text: 'Part 7 のメールでよく見る英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'I am writing to inform you of a change to your order.', ja: 'ご注文の変更についてお知らせするためにご連絡しています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The renovation is expected to be completed by the end of June.', ja: '改装は6月末までに終わる見込みです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please find the attached document for more details.', ja: '詳しくは添付の資料をご覧ください。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Applicants should have at least three years of experience.', ja: '応募者は3年以上の経験が必要です。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'Part 7 は設問を先に読み、答えの根拠を本文で探す。',
          '目的・話題は最初の数行、詳細はキーワードで探す。',
          '正解は本文の言い換えになっていることが多い。',
          'NOT 問題は時間がかかるので、迷ったら後回しにする。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「What is the purpose of the e-mail?」の答えがある場所として最も可能性が高いのは？',
        choices: ['メールの最初の数行', 'メールの署名', '添付ファイル', '最後の追伸だけ'],
        answerIndex: 0,
        explanation: 'メールの目的は I am writing to ... のように最初に書かれることが多いです。',
      },
      {
        id: 'q2',
        prompt: '本文に「The shop will reopen on March 3.」とあります。「When will the shop reopen?」の正解は？',
        choices: ['In early March', 'At the end of March', 'In February', 'Next year'],
        answerIndex: 0,
        explanation: 'March 3 を「3月の初め」と言い換えた In early March が正解です。',
      },
      {
        id: 'q3',
        prompt: '求人広告に「at least three years of experience」とあります。正しく言い換えたものは？',
        choices: [
          'Applicants must be new graduates.',
          'Applicants need some previous work experience.',
          'No experience is required.',
          'Experience will be provided by the company.',
        ],
        answerIndex: 1,
        explanation: '「3年以上の経験」＝「以前の職務経験が必要」と言い換えています。',
      },
      {
        id: 'q4',
        prompt: '時間が足りないときに後回しにしやすい設問は？',
        choices: ['目的を問う問題', '日付を問う問題', 'NOT 問題', '話題を問う問題'],
        answerIndex: 2,
        explanation: 'NOT 問題は4つの選択肢をすべて確かめるので時間がかかります。',
      },
    ],
  },
};
