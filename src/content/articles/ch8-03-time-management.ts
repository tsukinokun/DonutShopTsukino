import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-time-management',
  slug: 'time-management',
  title: '時間配分と捨て問',
  summary: '全部解こうとしない勇気。解ける問題を確実に取るための時間の使い方。',
  rewardId: 'reward-time-management',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'student', text: '1問にこだわって、最後の20問を塗り絵にしてしまいました…。' },
          { speakerId: 'tsukino', text: '730点を目指すなら、全問を解く必要はありません。難しい問題を「捨てる」と決めておくのも作戦です。' },
          { speakerId: 'student', text: '捨てちゃっていいんですか？' },
          { speakerId: 'tsukino', text: 'はい。1問の重さは基本的にどれも同じと考えていいんです。解ける問題に時間を回すほうが点は伸びますよ。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '730点を目指す時間の使い方', level: 2 },
      {
        type: 'table',
        headers: ['パート', '目安', 'ルール'],
        rows: [
          ['Part 5', '10〜12分', '20秒で分からなければマークして次へ'],
          ['Part 6', '10〜12分', '文挿入で迷ったら後回し'],
          ['Part 7', '残り全部', '1つの文書（シングル）から先に解く'],
        ],
      },
      { type: 'heading', text: '捨ててよい問題の目安', level: 2 },
      {
        type: 'list',
        items: [
          '知らない単語が選択肢に並ぶ語彙問題。',
          '選択肢を4つ全部本文で確かめる NOT 問題（時間がないとき）。',
          'Part 3・4 で聞き逃した問題（引きずらず次の先読みへ）。',
          '最後の数問が解けないときは、同じ記号でまとめてマークする。',
        ],
      },
      {
        type: 'term',
        term: 'マークの記号をそろえる',
        description: '分からない問題は毎回同じ記号（たとえば B）に塗ると決めておくと、迷う時間がゼロになる。',
      },
    ],
    examples: [
      { type: 'text', text: '本番の時間管理の英文です。🔊 で発音が聞けます。' },
      { type: 'example', en: 'You have thirty minutes remaining.', ja: '残り時間は30分です。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Skip the difficult question and come back later.', ja: '難しい問題は飛ばして、あとで戻りましょう。', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Time management is the key to a higher score.', ja: '時間管理が高得点のかぎです。', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '1問の重さは基本的にどれも同じと考えてよい。解ける問題に時間を回す。',
          'Part 5 は20秒ルール。分からなければマークして次へ。',
          'Part 7 はシングル（1つの文書）から先に解く。',
          '分からない問題は同じ記号に塗ると決めておく。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'Part 5 で20秒考えても分からないときは？',
        choices: ['分かるまで考える', 'マークして次へ進む', '空欄にして最後に戻る', 'Part 7 から先に解く'],
        answerIndex: 1,
        explanation: '空欄にすると塗り忘れの原因に。マークしてから次へ進みます。',
      },
      {
        id: 'q2',
        prompt: '730点を目指すとき、Part 7 で先に解くとよいのは？',
        choices: ['複数の文書の問題', '1つの文書の問題', '一番長い文書', 'NOT 問題'],
        answerIndex: 1,
        explanation: '1つの文書（シングル）の問題のほうが短時間で正解しやすいです。',
      },
      {
        id: 'q3',
        prompt: '「捨て問」を決めておく一番の理由は？',
        choices: [
          '難しい問題は点数が高いから',
          '解ける問題に時間を回せるから',
          'マークが楽になるから',
          '問題数が減るから',
        ],
        answerIndex: 1,
        explanation: '1問の重さは基本的にどれも同じ。解ける問題を確実に取るほうが点が伸びます。',
      },
      {
        id: 'q4',
        prompt: 'Part 3 で1問聞き逃したら？',
        choices: [
          '音声が終わるまでその問題を考える',
          'すぐにマークして、次の設問の先読みへ',
          '次の問題も飛ばす',
          'リーディングで取り返すのでしばらく休む',
        ],
        answerIndex: 1,
        explanation: '引きずると次の先読みが崩れて連続で落とします。すぐ切り替えます。',
      },
    ],
  },
};
