import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-phrasal-verbs',
  slug: 'phrasal-verbs',
  title: '句動詞・イディオム',
  summary: 'fill in for, look into, call off…。短い単語の組み合わせほど意味が深い。',
  rewardId: 'reward-phrasal-verbs',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'Part 3 で「Can you fill in for me tomorrow?」と言っていて、意味が分かりませんでした。' },
          { speakerId: 'tsukino', text: 'fill in for は「〜の代わりを務める」です。やさしい単語の組み合わせなのに、意味が想像しにくいですよね。' },
          { speakerId: 'student', text: 'こういうのが一番むずかしいです…。' },
          { speakerId: 'tsukino', text: '990点を目指すなら避けて通れません。会話でよく出るものから覚えましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '仕事でよく使う句動詞', level: 2 },
      {
        type: 'table',
        headers: ['句動詞', '意味', '言い換え'],
        rows: [
          ['fill in for', '〜の代わりを務める', 'substitute for'],
          ['look into', '調べる', 'investigate'],
          ['call off', '中止する', 'cancel'],
          ['put off', '延期する', 'postpone'],
          ['turn down', '断る', 'reject / decline'],
          ['come up with', '（案を）思いつく', 'think of / devise'],
          ['run out of', '〜を使い切る・切らす', 'use up'],
          ['take over', '引き継ぐ', 'assume responsibility for'],
        ],
      },
      { type: 'heading', text: '会話のイディオム', level: 2 },
      {
        type: 'table',
        headers: ['イディオム', '意味'],
        rows: [
          ['on short notice', '急な知らせで'],
          ['in charge of', '〜を担当して'],
          ['up to date', '最新の'],
          ['behind schedule / ahead of schedule', '予定より遅れて / 早く'],
          ['I\'m afraid I can\'t make it.', '残念ながら行けません'],
          ['That works for me.', 'それで大丈夫です'],
        ],
      },
      {
        type: 'term',
        term: '句動詞は言い換えで出る',
        description: 'Part 3・4・7 では、音声や本文の句動詞が選択肢で1語の動詞に言い換えられることが多い（call off → cancel）。',
      },
    ],
    examples: [
      { type: 'text', text: '会話の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'Could you fill in for me at the reception desk tomorrow?', ja: '明日、受付で私の代わりをしてもらえますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The outdoor event was called off because of the rain.', ja: '屋外イベントは雨で中止になった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "We've run out of paper for the printer.", ja: 'プリンターの紙が切れてしまった。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The project is two weeks behind schedule.', ja: 'その計画は予定より2週間遅れている。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "Thursday at three? That works for me.", ja: '木曜の3時ですか。それで大丈夫です。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'fill in for（代わりを務める）, look into（調べる）, call off（中止する）, turn down（断る）。',
          'come up with（思いつく）, run out of（切らす）, take over（引き継ぐ）。',
          'behind schedule / on short notice / That works for me. は会話の定番。',
          '句動詞は選択肢で1語の動詞に言い換えられることが多い。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The manager promised to ___ the customer\'s complaint.',
        choices: ['look into', 'run out of', 'fill in for', 'call off'],
        answerIndex: 0,
        explanation: '苦情を「調べる」。look into です。',
      },
      {
        id: 'q2',
        prompt: '音声「They decided to call off the picnic.」の言い換えとして正しいのは？',
        choices: ['The picnic was postponed.', 'The picnic was canceled.', 'The picnic was moved indoors.', 'The picnic was extended.'],
        answerIndex: 1,
        explanation: 'call off は cancel（中止する）。postpone（延期）と区別しましょう。',
      },
      {
        id: 'q3',
        prompt: 'Ms. Wu will ___ as team leader when Mr. Ross retires.',
        choices: ['take over', 'turn down', 'put off', 'come up'],
        answerIndex: 0,
        explanation: '退職する人の仕事を「引き継ぐ」。take over です。',
      },
      {
        id: 'q4',
        prompt: '「I\'m afraid I can\'t make it.」の意味は？',
        choices: ['作れないと思う', '残念ながら行けません', 'こわくてできない', '間に合わせます'],
        answerIndex: 1,
        explanation: 'make it は「（予定に）行ける・間に合う」。誘いを断る定番表現です。',
      },
    ],
  },
};
