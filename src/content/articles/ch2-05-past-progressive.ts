import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-past-progressive',
  slug: 'past-progressive',
  title: '過去進行形',
  summary: '「そのときちょうどやっていた」を表す、was / were + 動詞ing の形。',
  rewardId: 'reward-past-progressive',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '昨日の夜8時に電話したんですが、出ませんでしたね。' },
          { speakerId: 'tsukino', text: 'ごめんなさい！ I was making dough then. そのとき生地を作っていたんです。' },
          { speakerId: 'student', text: 'was + making … 進行形の過去バージョンですか？' },
          { speakerId: 'tsukino', text: 'その通り。過去のある時点で「ちょうど〜している最中だった」を表すのが過去進行形です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '過去進行形',
        reading: 'かこしんこうけい',
        description: 'was / were + 動詞の -ing 形。過去のある時点で「〜しているところだった」を表す。',
      },
      {
        type: 'table',
        headers: ['主語', '形', '例'],
        rows: [
          ['I / he / she / it', 'was + -ing', 'I was sleeping.（私は寝ていた）'],
          ['you / we / they', 'were + -ing', 'They were talking.（彼らは話していた）'],
        ],
      },
      { type: 'heading', text: '過去形とのちがい', level: 2 },
      {
        type: 'table',
        headers: ['形', 'イメージ', '例'],
        rows: [
          ['過去形', '終わった出来事をまるごと', 'I made dough.（生地を作った）'],
          ['過去進行形', 'その時点で途中だった', 'I was making dough at eight.（8時に生地を作っている最中だった）'],
        ],
      },
      {
        type: 'term',
        term: 'when といっしょに',
        description: '「〜していたとき、…が起きた」は、続いていた動作を過去進行形、途中で起きた出来事を過去形にする。I was baking when the phone rang.（焼いていたら電話が鳴った）',
      },
      {
        type: 'table',
        headers: ['文の種類', '作り方', '例'],
        rows: [
          ['否定文', "wasn't / weren't + -ing", "We weren't working.（私たちは働いていなかった）"],
          ['疑問文', 'Was / Were + 主語 + -ing …?', 'Were you sleeping? — Yes, I was.'],
        ],
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I was making dough at eight last night.', ja: '昨夜8時、私は生地を作っていました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The customers were talking happily.', ja: 'お客さんたちは楽しそうに話していました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'It was raining when we opened the shop.', ja: '店を開けたとき、雨が降っていました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I was baking when the phone rang.', ja: '焼いていたら電話が鳴りました。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'What were you doing at noon?', ja: '正午にあなたは何をしていましたか。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '過去進行形は was / were + -ing で「〜しているところだった」。',
          'I / he / she / it は was、you / we / they は were。',
          '過去形は出来事をまるごと、過去進行形は「その時点で途中」。',
          '「〜していたら…が起きた」は 過去進行形 + when + 過去形。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'They ___ TV at nine last night.',
        choices: ['was watching', 'were watching', 'are watching', 'watching'],
        answerIndex: 1,
        explanation: 'They には were。were + watching で「見ているところだった」です。',
      },
      {
        id: 'q2',
        prompt: '「彼女は（そのとき）本を読んでいました」として正しいのは？',
        choices: ['She is reading a book.', 'She was reads a book.', 'She was reading a book.', 'She were reading a book.'],
        answerIndex: 2,
        explanation: 'She には was。動詞は -ing 形の reading です。',
      },
      {
        id: 'q3',
        prompt: 'I was walking home when it ___ to rain.',
        choices: ['start', 'starts', 'was starting', 'started'],
        answerIndex: 3,
        explanation: '歩いている途中に「雨が降り始めた」という出来事が起きたので、過去形 started です。',
      },
      {
        id: 'q4',
        prompt: '「あなたは何をしていたのですか」として正しいのは？',
        choices: ['What did you doing?', 'What were you doing?', 'What was you doing?', 'What you were doing?'],
        answerIndex: 1,
        explanation: '疑問詞 What のあとに were + you + doing と続けます。you には were を使います。',
      },
    ],
  },
};
