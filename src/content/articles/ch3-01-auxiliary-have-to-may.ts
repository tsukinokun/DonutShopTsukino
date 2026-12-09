import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-auxiliary-have-to-may',
  slug: 'auxiliary-have-to-may',
  title: '助動詞(must/have to/should/may)',
  summary: '「しなければ」「してもいい」「〜したほうがいい」を表す、義務と許可の助動詞。',
  rewardId: 'reward-auxiliary-have-to-may',
  sections: {
    intro: [
      {
        type: 'text',
        text: 'この記事では、義務や許可を表す助動詞を扱います。「must（〜しなければならない）」「have to（〜しなければならない）」「should（〜したほうがいい）」「may（〜してもいい・かもしれない）」の4つです。',
      },
    ],
    concept: [
      {
        type: 'text',
        text: 'これらは「気持ち（義務・すすめ・許可）」を動詞に添えます。must と have to は近い意味、should はやさしいすすめ、may は許可や可能性です。表でおぼえましょう。',
      },
      {
        type: 'table',
        headers: ['表現', '意味', '使い方', '例'],
        rows: [
          ['must + 原形', '〜しなければならない', '話し手の強い義務', 'I must bake.'],
          ['have to + 原形', '〜しなければならない', '外の力による義務', 'I have to open the shop.'],
          ['should + 原形', '〜したほうがいい', 'やさしいすすめ', 'You should rest.'],
          ['may + 原形', '〜してもいい（許可）', 'ゆるやかな許可', 'You may sit down.'],
          ['may + 原形', '〜かもしれない（可能性）', '不確かな予測', 'It may rain.'],
        ],
      },
      {
        type: 'heading',
        text: '形のポイント',
        level: 2,
      },
      {
        type: 'list',
        items: [
          'must / should / may は助動詞なのでうしろは原形、三人称単数でも -s はつかない。',
          'have to は「have + to」なので、主語で have / has が変わる（She has to...）。',
          'must の否定は must not（〜してはいけない）、have to の否定は don\'t have to（しなくてもいい）。',
        ],
      },
    ],
    examples: [
      {
        type: 'text',
        text: '声に出して読んでみましょう。🔊 を押すと発音が聞けます。',
      },
      { type: 'text', text: 'つきの（決意）' },
      { type: 'example', en: 'I must bake donuts.', ja: 'わたしはドーナツを焼かなければなりません。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（仕事）' },
      { type: 'example', en: 'I have to open the shop.', ja: 'わたしは店を開けなければなりません。', speakable: true, speaker: 'tsukino' },
      { type: 'text', text: 'つきの（やさしく）' },
      { type: 'example', en: 'You may sit down.', ja: 'お座りになってもいいですよ。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      {
        type: 'text',
        text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問正解で銅のドーナツがもらえます。',
      },
    ],
    summary: [
      {
        type: 'text',
        text: 'この記事でおぼえたことを、項目ごとにおさらいしましょう。',
      },
      {
        type: 'list',
        items: [
          'must / have to は「しなければならない」。',
          'should は「〜したほうがいい」。',
          'may は「〜してもいい」「〜かもしれない」。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: '「わたしは店を開けなければなりません」を英訳すると？',
        choices: ['I have to open the shop.', 'I has to open the shop.', 'I having to open the shop.', 'I must to open the shop.'],
        answerIndex: 0,
        explanation: '「しなければならない」は have to + 原形 です。',
      },
      {
        id: 'q2',
        prompt: 'She ___ bake. の空欄に入るのは？',
        choices: ['have to', 'has to', 'having to', 'has to bake'],
        answerIndex: 1,
        explanation: '三人称単数は has to です。',
      },
      {
        id: 'q3',
        prompt: '「あなたは休むほうがいい」を英訳すると？',
        choices: ['You must rest.', 'You should rest.', 'You may rest.', 'You have to rest.'],
        answerIndex: 1,
        explanation: 'やさしいすすめには should を使います。',
      },
      {
        id: 'q4',
        prompt: '「お座りになってもいいですよ」を英訳すると？',
        choices: ['You must sit down.', 'You can sit down.', 'You may sit down.', 'You have to sit down.'],
        answerIndex: 2,
        explanation: 'ゆるやかな許可は may を使います。',
      },
    ],
  },
};
