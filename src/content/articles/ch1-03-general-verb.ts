import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-general-verb',
  slug: 'general-verb',
  title: '一般動詞',
  summary: '「〜する」を表す動詞。3人称単数の -s と、do / does を使う否定文・疑問文。',
  rewardId: 'reward-general-verb',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: 'Be動詞は「〜です」でしたね。今日は「食べる」「作る」のような、動作を表す言葉を学びます。' },
          { speakerId: 'student', text: '「私はドーナツを食べます」が言いたいです！' },
          { speakerId: 'tsukino', text: 'I eat donuts. です。eat のような動詞を「一般動詞（いっぱんどうし）」といいます。' },
          { speakerId: 'student', text: 'Be動詞と一緒に使っていいんですか？ I am eat …？' },
          { speakerId: 'tsukino', text: 'いいところに気づきましたね。ふつうの文では、Be動詞と一般動詞は一緒に使いません。I eat だけで OK です。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '一般動詞',
        reading: 'いっぱんどうし',
        description: 'Be動詞以外の動詞。eat（食べる）、make（作る）、like（好き）、have（持っている）など、動作や気持ちを表す。',
      },
      { type: 'heading', text: '3人称単数の -s', level: 2 },
      {
        type: 'text',
        text: '主語が he / she / it や「1人・1つ」（3人称単数）で、今のことを言うときは、動詞に -s をつけます。',
      },
      {
        type: 'table',
        headers: ['動詞の終わり', 'つけ方', '例'],
        rows: [
          ['ふつう', '-s', 'like → likes, make → makes'],
          ['-s, -sh, -ch, -x, -o', '-es', 'wash → washes, go → goes'],
          ['子音字 + y', 'y を i にかえて -es', 'study → studies'],
          ['have', '特別な形', 'have → has'],
        ],
      },
      { type: 'heading', text: '否定文と疑問文は do / does', level: 2 },
      {
        type: 'table',
        headers: ['文の種類', 'I / you / we / they', 'he / she / it'],
        rows: [
          ['否定文', 'I do not (don\'t) eat …', 'She does not (doesn\'t) eat …'],
          ['疑問文', 'Do you eat …?', 'Does she eat …?'],
        ],
      },
      {
        type: 'text',
        text: 'does を使ったら、動詞は -s のつかない原形（もとの形）にもどします。She doesn\'t eats は間違い、She doesn\'t eat が正解です。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I make donuts every morning.', ja: '私は毎朝ドーナツを作ります。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She likes chocolate donuts.', ja: '彼女はチョコレートドーナツが好きです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'My brother has a cat.', ja: '私の兄はねこを飼っています。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: "We don't sell coffee.", ja: '私たちはコーヒーを売っていません。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Does he work here? — Yes, he does.', ja: '彼はここで働いていますか。— はい、働いています。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '一般動詞は動作や気持ちを表す動詞。ふつうの文では Be動詞と一緒に使わない。',
          '主語が3人称単数（he / she / it など）なら、動詞に -s / -es をつける。have は has。',
          "否定文は don't / doesn't + 原形、疑問文は Do / Does + 主語 + 原形。",
          'does を使ったら、動詞は -s のない原形にもどす。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'He ___ tennis on Sundays.',
        choices: ['play', 'plays', 'playing', 'is play'],
        answerIndex: 1,
        explanation: '主語 He は3人称単数なので plays です。',
      },
      {
        id: 'q2',
        prompt: 'My sister ___ English every day.',
        choices: ['study', 'studys', 'studies', 'studying'],
        answerIndex: 2,
        explanation: 'study は「子音字 + y」なので y を i にかえて studies です。',
      },
      {
        id: 'q3',
        prompt: '「彼女はコーヒーを飲みません」は？',
        choices: [
          "She don't drink coffee.",
          "She doesn't drinks coffee.",
          "She doesn't drink coffee.",
          'She not drink coffee.',
        ],
        answerIndex: 2,
        explanation: '3人称単数の否定は doesn\'t + 原形。drink に -s はつけません。',
      },
      {
        id: 'q4',
        prompt: '___ you like donuts? — Yes, I do.',
        choices: ['Are', 'Do', 'Does', 'Is'],
        answerIndex: 1,
        explanation: '一般動詞 like の疑問文で、主語が you なので Do です。',
      },
      {
        id: 'q5',
        prompt: 'Tom ___ two dogs.',
        choices: ['have', 'haves', 'has', 'is have'],
        answerIndex: 2,
        explanation: 'have の3人称単数の形は has です。',
      },
    ],
  },
};
