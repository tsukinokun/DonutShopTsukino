import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-present-perfect-progressive',
  slug: 'present-perfect-progressive',
  title: '現在完了進行形',
  summary: '「have been + 動詞ing」で、過去からずっと続けている動作。',
  rewardId: 'reward-present-perfect-progressive',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '先生、疲れた顔をしていますね。' },
          { speakerId: 'tsukino', text: "I've been baking since five o'clock this morning. 朝5時からずっと焼き続けているんです。" },
          { speakerId: 'student', text: 'have been + baking … 現在完了と進行形が合体していますね。' },
          { speakerId: 'tsukino', text: 'その通り！「過去に始めた動作を、今までずっとやり続けている」ことを強く伝える形です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '現在完了進行形',
        reading: 'げんざいかんりょうしんこうけい',
        description: 'have / has been + 動詞の -ing 形。過去に始まった動作が今まで続いている（または、ついさっきまで続いていた）ことを表す。',
      },
      {
        type: 'table',
        headers: ['主語', '形', '例'],
        rows: [
          ['I / you / we / they', 'have been + -ing', "We've been waiting for an hour."],
          ['he / she / it', 'has been + -ing', "It's been raining all day."],
        ],
      },
      { type: 'heading', text: '現在完了（継続）とのちがい', level: 2 },
      {
        type: 'table',
        headers: ['', '使う動詞', '例'],
        rows: [
          ['現在完了（継続）', 'know, live, be など「状態」の動詞でよく使う', 'I have known her for years.'],
          ['現在完了進行形', 'wait, work, study など「動作」の動詞で、続いていることを強調', 'I have been studying for three hours.'],
        ],
      },
      {
        type: 'term',
        term: '状態動詞は進行形にしない',
        description: 'know / like / want / belong などは進行形にしないので、現在完了進行形にもしない。× I have been knowing him. → ○ I have known him.',
      },
      {
        type: 'term',
        term: 'How long …?',
        description: '「どのくらい〜し続けているの？」は How long have you been -ing? とたずねる。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: "I've been baking since five o'clock this morning.", ja: '私は今朝5時からずっと焼き続けています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "We've been waiting for thirty minutes.", ja: '私たちは30分間ずっと待っています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "It's been raining since last night.", ja: '昨夜からずっと雨が降り続いています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'How long have you been studying English?', ja: 'どのくらい英語を勉強し続けていますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She has been working here for five years.', ja: '彼女はここで5年間働き続けています。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '現在完了進行形は have / has been + -ing。',
          '過去に始めた動作が今まで続いていることを表す。',
          'for（期間）・since（起点）・How long といっしょによく使う。',
          'know / like などの状態動詞は現在完了（have known）にする。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'I have ___ for two hours.',
        choices: ['been wait', 'been waiting', 'waiting', 'be waiting'],
        answerIndex: 1,
        explanation: 'have been + -ing で「ずっと待ち続けている」です。',
      },
      {
        id: 'q2',
        prompt: 'She ___ been working here since April.',
        choices: ['have', 'has', 'is', 'was'],
        answerIndex: 1,
        explanation: '主語 She には has。has been working です。',
      },
      {
        id: 'q3',
        prompt: '「私は彼を10年前から知っています」として正しいのは？',
        choices: ['I have been knowing him for ten years.', 'I have known him for ten years.', 'I am knowing him for ten years.', 'I know him since ten years.'],
        answerIndex: 1,
        explanation: 'know は状態動詞なので進行形にせず、現在完了 have known を使います。',
      },
      {
        id: 'q4',
        prompt: 'It has been raining ___ last night.',
        choices: ['for', 'since', 'ago', 'during'],
        answerIndex: 1,
        explanation: 'last night は「始まった時点」なので since。期間（two hours など）なら for です。',
      },
      {
        id: 'q5',
        prompt: '「どのくらいテニスをし続けているの？」として正しいのは？',
        choices: ['How long are you playing tennis?', 'How long have you been playing tennis?', 'How long did you been playing tennis?', 'How long you have been playing tennis?'],
        answerIndex: 1,
        explanation: 'How long のあとに疑問文の語順 have you been playing を続けます。',
      },
    ],
  },
};
