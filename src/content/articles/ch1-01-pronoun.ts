import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-pronoun',
  slug: 'pronoun',
  title: '人称代名詞',
  summary: '「私」「あなた」「彼」…文の主役を示す、人称代名詞のはなし。',
  rewardId: 'reward-pronoun',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: 'いらっしゃいませ！今日から一緒に英語を始めましょうね。' },
          { speakerId: 'student', text: 'よろしくお願いします。英語はまったくの初めてです…。' },
          { speakerId: 'tsukino', text: '大丈夫です。最初は「私」「あなた」「彼」のような、人や物を指す言葉から覚えましょう。' },
          { speakerId: 'student', text: '名前の代わりに使う言葉ですね。' },
          { speakerId: 'tsukino', text: 'その通り！これを「人称代名詞（にんしょうだいめいし）」といいます。英文のほとんどに出てくる、いちばん大切な言葉ですよ。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '人称代名詞',
        reading: 'にんしょうだいめいし',
        description: '人や物の名前の代わりに使う言葉。「私」「あなた」「彼」「それ」など。同じ名前を何度もくり返さなくてすむ。',
      },
      { type: 'heading', text: '主語になる形（〜は・〜が）', level: 2 },
      {
        type: 'table',
        headers: ['日本語', '英語', 'だれ・なに？'],
        rows: [
          ['私は', 'I', '話している自分（いつも大文字の I）'],
          ['あなたは / あなたたちは', 'you', '話している相手（1人でも2人以上でも you）'],
          ['彼は', 'he', '自分と相手以外の男性1人'],
          ['彼女は', 'she', '自分と相手以外の女性1人'],
          ['それは', 'it', '物・動物など1つ'],
          ['私たちは', 'we', '自分をふくむ2人以上'],
          ['彼らは・それらは', 'they', '自分と相手以外の2人以上・2つ以上の物'],
        ],
      },
      {
        type: 'term',
        term: '人称（にんしょう）',
        description: '話し手（I / we）を1人称、相手（you）を2人称、それ以外（he / she / it / they）を3人称という。あとで学ぶ「3人称単数の -s」で大事になる。',
      },
      { type: 'heading', text: '形が変わる！「〜を・〜に」「〜の」', level: 2 },
      {
        type: 'table',
        headers: ['〜は（主格）', '〜の（所有格）', '〜を・〜に（目的格）'],
        rows: [
          ['I', 'my', 'me'],
          ['you', 'your', 'you'],
          ['he', 'his', 'him'],
          ['she', 'her', 'her'],
          ['it', 'its', 'it'],
          ['we', 'our', 'us'],
          ['they', 'their', 'them'],
        ],
      },
      {
        type: 'text',
        text: '文の中のどこに置くかで、形が変わります。まずは「〜は」の形をしっかり覚えて、表の右の2列は少しずつなじんでいきましょう。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'I am Tsukino.', ja: '私はつきの。です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'You are my friend.', ja: 'あなたは私の友だちです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'He is a baker.', ja: '彼はパン職人です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'It is a pink donut.', ja: 'それはピンクのドーナツです。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'We like them.', ja: '私たちはそれらが好きです。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '「〜は」の形は I / you / he / she / it / we / they の7つ。',
          'I はいつも大文字。you は相手が1人でも2人以上でも同じ形。',
          '「〜の」は my / your / his …、「〜を・〜に」は me / you / him …と形が変わる。',
          '自分と相手以外の2人以上・2つ以上の物は they。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「私は」を表す英語は？',
        choices: ['me', 'I', 'my', 'we'],
        answerIndex: 1,
        explanation: '「私は」は I。me は「私を・私に」、my は「私の」です。',
      },
      {
        id: 'q2',
        prompt: '「彼女は」を表す英語は？',
        choices: ['he', 'her', 'she', 'it'],
        answerIndex: 2,
        explanation: '女性1人を指す「彼女は」は she です。',
      },
      {
        id: 'q3',
        prompt: '「ドーナツたち（2つ以上）」を1語で言いかえると？',
        choices: ['it', 'they', 'we', 'he'],
        answerIndex: 1,
        explanation: '2つ以上の物は they で表します。',
      },
      {
        id: 'q4',
        prompt: '「私たちの店」の「私たちの」は？',
        choices: ['we', 'us', 'our', 'their'],
        answerIndex: 2,
        explanation: '「私たちの」は所有格の our。our shop となります。',
      },
      {
        id: 'q5',
        prompt: 'Please help ___ .（私を手伝ってください）',
        choices: ['I', 'my', 'me', 'mine'],
        answerIndex: 2,
        explanation: '「私を」は目的格の me です。',
      },
    ],
  },
};
