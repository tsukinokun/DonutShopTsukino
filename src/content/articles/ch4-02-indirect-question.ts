import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-indirect-question',
  slug: 'indirect-question',
  title: '間接疑問文',
  summary: '「どこか知らない」を表す、疑問詞を含む名詞節。',
  rewardId: 'reward-indirect-question',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'guest', text: 'Excuse me. Do you know where the station is?' },
          { speakerId: 'tsukino', text: 'Sure. It\'s two blocks from here.' },
          { speakerId: 'student', text: 'あれ？ where is the station じゃなくて where the station is なんですね。' },
          { speakerId: 'tsukino', text: 'そうなんです。疑問文がほかの文の中に入ると、語順がふつうの文（主語 + 動詞）に戻ります。これを間接疑問文といいます。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '間接疑問文',
        reading: 'かんせつぎもんぶん',
        description: '疑問詞（where, what, who など）で始まる疑問を、別の文の一部として入れたもの。疑問詞のあとは「主語 + 動詞」の順になる。',
      },
      {
        type: 'table',
        headers: ['ふつうの疑問文', '間接疑問文'],
        rows: [
          ['Where is the station?', 'Do you know where the station is?'],
          ['What does he want?', "I don't know what he wants."],
          ['When will she come?', 'Tell me when she will come.'],
          ['Who made this donut?', 'I wonder who made this donut.'],
        ],
      },
      {
        type: 'term',
        term: 'do / does / did は消える',
        description: '一般動詞の疑問文で使っていた do / does / did は間接疑問文では使わない。そのかわり動詞の形を主語と時制に合わせる。What did he buy? → I know what he bought.',
      },
      {
        type: 'term',
        term: 'Yes / No でこたえる疑問は if / whether',
        description: '疑問詞のない疑問文を入れるときは if か whether（〜かどうか）を使う。Is he busy? → I don\'t know if he is busy.',
      },
      {
        type: 'term',
        term: 'who が主語のとき',
        description: 'Who made this? のように who 自体が主語なら、語順はそのまま。I wonder who made this.',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'Do you know where the station is?', ja: '駅がどこにあるかご存じですか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I don't know what time the shop opens.", ja: 'その店が何時に開くか知りません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Could you tell me how much this costs?', ja: 'これがいくらか教えていただけますか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I wonder why she left early.', ja: '彼女はなぜ早く帰ったのだろう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "I'm not sure if we have any left.", ja: 'まだ残っているかどうか、わかりません。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '間接疑問文は「疑問詞 + 主語 + 動詞」の順。',
          'do / does / did は使わず、動詞を主語・時制に合わせる。',
          '疑問詞のない疑問は if / whether「〜かどうか」。',
          'Could you tell me … ? はていねいにたずねる定番の形。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Do you know where ___?',
        choices: ['does she live', 'she lives', 'she does live', 'lives she'],
        answerIndex: 1,
        explanation: '間接疑問文では疑問詞のあとが「主語 + 動詞」。does は使いません。',
      },
      {
        id: 'q2',
        prompt: "I don't know what ___ yesterday.",
        choices: ['did he buy', 'he bought', 'he buy', 'bought he'],
        answerIndex: 1,
        explanation: 'did は消え、動詞を過去形 bought にします。',
      },
      {
        id: 'q3',
        prompt: 'Could you tell me ___ the meeting starts?',
        choices: ['what time', 'what time does', 'does what time', 'what does time'],
        answerIndex: 0,
        explanation: 'what time のあとに the meeting starts（主語 + 動詞）を続けます。',
      },
      {
        id: 'q4',
        prompt: "I'm not sure ___ he will come to the party.",
        choices: ['what', 'that', 'if', 'where'],
        answerIndex: 2,
        explanation: '「来るかどうか」は疑問詞のない疑問なので if（または whether）です。',
      },
      {
        id: 'q5',
        prompt: '「この写真をだれが撮ったか知っていますか」として正しいのは？',
        choices: ['Do you know who took this photo?', 'Do you know who did take this photo?', 'Do you know who this photo took?', 'Do you know did who take this photo?'],
        answerIndex: 0,
        explanation: 'who が主語なので、Who took this photo? の語順のまま入れます。',
      },
    ],
  },
};
