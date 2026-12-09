import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-gerund',
  slug: 'gerund',
  title: '動名詞',
  summary: '「動詞の -ing 形」が、名詞として「〜すること」にはたらく。',
  rewardId: 'reward-gerund',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: 'I enjoy baking. の baking は進行形ですか？be動詞がないけど…。' },
          { speakerId: 'tsukino', text: 'いいところに気づきました。これは進行形ではなく「焼くこと」という名詞のはたらきです。動名詞といいます。' },
          { speakerId: 'student', text: '不定詞の to bake も「焼くこと」でしたよね。' },
          { speakerId: 'tsukino', text: 'そう。ただ enjoy のように -ing しかとらない動詞もあるんです。どちらを使うかがポイントです。' },
        ],
      },
    ],
    concept: [
      {
        type: 'term',
        term: '動名詞',
        reading: 'どうめいし',
        description: '動詞の -ing 形が名詞のようにはたらき「〜すること」を表すもの。主語・目的語・前置詞のあとに置ける。',
      },
      {
        type: 'table',
        headers: ['置く場所', '例', '意味'],
        rows: [
          ['主語', 'Baking is fun.', '焼くことは楽しい。'],
          ['動詞の目的語', 'I enjoy baking.', '焼くことを楽しむ。'],
          ['前置詞のあと', 'She is good at baking.', '彼女は焼くのが得意だ。'],
        ],
      },
      { type: 'heading', text: '動名詞・不定詞の使い分け', level: 2 },
      {
        type: 'table',
        headers: ['うしろの形', '動詞'],
        rows: [
          ['-ing だけ', 'enjoy, finish, mind, give up, practice'],
          ['to + 原形だけ', 'want, hope, decide, plan, need'],
          ['どちらも OK（意味ほぼ同じ）', 'like, love, start, begin'],
          ['どちらも使えるが意味が変わる', 'stop（下の説明を参照）'],
        ],
      },
      {
        type: 'term',
        term: '前置詞のあとは -ing',
        description: 'at, in, of, for, about, without などの前置詞のあとには動詞の原形や to 不定詞は置けない。Thank you for coming. / How about having lunch?',
      },
      {
        type: 'term',
        term: 'stop -ing と stop to …',
        description: 'stop eating は「食べるのをやめる」。stop to eat は「食べるために立ち止まる」。to は「目的」の不定詞。',
      },
    ],
    examples: [
      { type: 'text', text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。' },
      { type: 'example', en: 'Making donuts is my job.', ja: 'ドーナツを作ることが私の仕事です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'I enjoy talking with customers.', ja: '私はお客さんと話すのを楽しんでいます。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Did you finish cleaning the tables?', ja: 'テーブルを拭き終わりましたか。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'She is good at decorating donuts.', ja: '彼女はドーナツのデコレーションが得意です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Thank you for coming today.', ja: '今日は来てくれてありがとう。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '動名詞は動詞の -ing 形で「〜すること」。',
          '主語・動詞の目的語・前置詞のあとに置ける。',
          'enjoy / finish / mind などのあとは -ing、want / hope / decide のあとは to + 原形。',
          'like / start などはどちらも使える。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'I enjoyed ___ with you.',
        choices: ['talk', 'to talk', 'talking', 'talked'],
        answerIndex: 2,
        explanation: 'enjoy のあとは動名詞（-ing）だけ。to talk は使えません。',
      },
      {
        id: 'q2',
        prompt: 'She decided ___ a new shop.',
        choices: ['open', 'opening', 'to open', 'opened'],
        answerIndex: 2,
        explanation: 'decide のあとは to + 原形。decide opening とは言いません。',
      },
      {
        id: 'q3',
        prompt: 'He is good ___ cooking.',
        choices: ['at', 'to', 'for', 'with'],
        answerIndex: 0,
        explanation: 'be good at -ing で「〜するのが得意だ」です。',
      },
      {
        id: 'q4',
        prompt: '「来てくれてありがとう」として正しいのは？',
        choices: ['Thank you for come.', 'Thank you for to come.', 'Thank you for coming.', 'Thank you to coming.'],
        answerIndex: 2,
        explanation: '前置詞 for のあとは動名詞 coming です。',
      },
      {
        id: 'q5',
        prompt: '「彼はたばこを吸うのをやめた」として正しいのは？',
        choices: ['He stopped smoking.', 'He stopped to smoke.', 'He stopped smoke.', 'He stopped smoked.'],
        answerIndex: 0,
        explanation: 'stop -ing は「〜するのをやめる」。stop to smoke は「たばこを吸うために立ち止まる」という別の意味です。',
      },
    ],
  },
};
