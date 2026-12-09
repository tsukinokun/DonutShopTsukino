import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-be-verb',
  slug: 'be-verb',
  title: 'Be動詞',
  summary: '「〜です」「〜にいる」を表す am / is / are。主語で形が変わる。',
  rewardId: 'reward-be-verb',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '「私はつきの。です」の「です」は英語でどう言うんですか？' },
          { speakerId: 'tsukino', text: 'I am Tsukino. の am です。am / is / are をまとめて「Be動詞（ビーどうし）」といいます。' },
          { speakerId: 'student', text: '3つもあるんですか？' },
          { speakerId: 'tsukino', text: 'はい。でも使い分けはかんたん。主語（〜は）によって決まるんです。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: 'Be動詞',
        reading: 'ビーどうし',
        description: 'am / is / are のこと。「A = B（AはBです）」や「AはBにいる・ある」を表す。',
      },
      { type: 'heading', text: '主語と Be動詞の組み合わせ', level: 2 },
      {
        type: 'table',
        headers: ['主語', 'Be動詞', '例'],
        rows: [
          ['I', 'am', 'I am hungry.（私はおなかがすいています）'],
          ['you / we / they / 2人・2つ以上', 'are', 'You are kind.（あなたはやさしいです）'],
          ['he / she / it / 1人・1つ', 'is', 'It is sweet.（それは甘いです）'],
        ],
      },
      { type: 'heading', text: '否定文と疑問文', level: 2 },
      {
        type: 'table',
        headers: ['文の種類', '作り方', '例'],
        rows: [
          ['ふつうの文', '主語 + Be動詞 + …', 'She is a student.'],
          ['否定文（〜ではない）', 'Be動詞のあとに not', 'She is not a student.'],
          ['疑問文（〜ですか）', 'Be動詞を主語の前に出す', 'Is she a student? — Yes, she is. / No, she isn\'t.'],
        ],
      },
      {
        type: 'term',
        term: '短縮形',
        reading: 'たんしゅくけい',
        description: '会話では短くまとめることが多い。I am → I\'m、you are → you\'re、it is → it\'s、is not → isn\'t、are not → aren\'t。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I am a clerk at this shop.', ja: '私はこの店の店員です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'This donut is very sweet.', ja: 'このドーナツはとても甘いです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We are in the kitchen.', ja: '私たちは台所にいます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "It isn't cold today.", ja: '今日は寒くありません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Are you hungry? — Yes, I am.', ja: 'おなかはすいていますか。— はい、すいています。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          'Be動詞は am / is / are。「〜です」「〜にいる・ある」を表す。',
          'I には am、you と複数には are、1人・1つ（he / she / it）には is。',
          '否定文は Be動詞のあとに not、疑問文は Be動詞を主語の前に出す。',
          "I'm / it's / isn't などの短縮形も会話でよく使う。",
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'I ___ happy.',
        choices: ['am', 'is', 'are', 'be'],
        answerIndex: 0,
        explanation: '主語が I のときは am です。',
      },
      {
        id: 'q2',
        prompt: 'They ___ my friends.',
        choices: ['am', 'is', 'are', 'be'],
        answerIndex: 2,
        explanation: 'they は2人以上なので are です。',
      },
      {
        id: 'q3',
        prompt: 'The shop ___ near the station.',
        choices: ['am', 'is', 'are', 'be'],
        answerIndex: 1,
        explanation: 'The shop は1つなので is。「駅の近くにある」という意味です。',
      },
      {
        id: 'q4',
        prompt: '「彼は先生ではありません」は？',
        choices: ['He not is a teacher.', 'He is not a teacher.', 'He are not a teacher.', 'Not he is a teacher.'],
        answerIndex: 1,
        explanation: '否定文は Be動詞のあとに not を置きます。',
      },
      {
        id: 'q5',
        prompt: '「あなたは学生ですか」は？',
        choices: ['Are a student you?', 'Are you a student?', 'Is you a student?', 'Do you a student?'],
        answerIndex: 1,
        explanation: '疑問文は Be動詞を主語の前に出します。you には are を使います。',
      },
    ],
  },
};
