import type { ArticleNode } from '../types';

export const article: ArticleNode = {
  kind: 'article',
  id: 'art-part5-word-form',
  slug: 'part5-word-form',
  title: 'Part5 品詞問題',
  summary: '空所の前後だけ見れば数秒で解ける。名詞・動詞・形容詞・副詞の見分け方。',
  rewardId: 'reward-part5-word-form',
  sections: {
    intro: [
      {
        type: 'passage',
        lines: [
          { speakerId: 'tsukino', text: 'Part 5 の選択肢が「success / succeed / successful / successfully」のように、同じ形の仲間だけのことがあります。' },
          { speakerId: 'student', text: 'あります！意味は全部「成功」っぽくて迷います。' },
          { speakerId: 'tsukino', text: 'それは「品詞問題」です。意味を考えなくても、空所の前後だけで解けるんですよ。' },
          { speakerId: 'student', text: '文を全部読まなくていいんですか？' },
          { speakerId: 'tsukino', text: 'はい。時間を貯める大事な問題です。数秒で解けるようになりましょう。' },
        ],
      },
    ],
    concept: [
      { type: 'heading', text: '語尾で品詞を見分ける', level: 2 },
      {
        type: 'table',
        headers: ['品詞', 'よくある語尾', '例'],
        rows: [
          ['名詞', '-tion, -ment, -ness, -ity, -ance', 'decision, payment, kindness, ability, performance'],
          ['形容詞', '-ful, -ous, -ive, -able, -al', 'careful, various, effective, available, additional'],
          ['副詞', '形容詞 + -ly', 'carefully, effectively, recently'],
          ['動詞', '-ize, -ify, -en', 'organize, simplify, widen'],
        ],
      },
      {
        type: 'term',
        term: '語尾の例外（Part 5 のワナ）',
        description: '-al でも名詞：proposal, approval, arrival, rental。-ive でも名詞：representative, alternative, initiative。-ly でも形容詞：friendly, timely, costly, likely。',
      },
      { type: 'heading', text: '空所の位置で決まるパターン', level: 2 },
      {
        type: 'table',
        headers: ['空所の位置', '入る品詞', '例'],
        rows: [
          ['冠詞（a / the）・所有格（our）のあと', '名詞', 'the ___ of the plan → decision'],
          ['冠詞と名詞の間', '形容詞', 'an ___ meeting → important'],
          ['be動詞のあと（補語）', '形容詞', 'The room is ___ → available'],
          ['動詞の前後・文全体を説明', '副詞', 'Sales ___ increased → rapidly'],
          ['主語のあと（動詞がない）', '動詞', 'The company ___ new staff → hires'],
        ],
      },
      {
        type: 'term',
        term: '副詞は「なくても文が成り立つ」',
        description: '空所を消しても文が完成しているなら、入るのは副詞の可能性が高い。The team worked ___ on the project.（worked hard / carefully）',
      },
    ],
    examples: [
      { type: 'text', text: '空所の品詞を意識して読みましょう。🔊 で発音が聞けます。' },
      { type: 'example', en: 'The manager made a quick decision.', ja: '部長はすばやく決断した。（a + 形容詞 + 名詞）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'The new software is easy to use.', ja: '新しいソフトは使いやすい。（be + 形容詞）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Sales increased significantly last quarter.', ja: '前四半期、売上が大きく伸びた。（動詞 + 副詞）', speakable: true, speaker: 'tsukino' },
      { type: 'example', en: 'Please read the instructions carefully.', ja: '説明をよく読んでください。（文の最後に副詞）', speakable: true, speaker: 'tsukino' },
    ],
    quiz: [
      { type: 'text', text: 'それでは確認テストです。全問正解で金、半分以上で銀、1問以上正解で銅のドーナツがもらえます。' },
    ],
    summary: [
      {
        type: 'summary',
        items: [
          '選択肢が同じ形の仲間なら品詞問題。空所の前後だけで解ける。',
          '冠詞・所有格のあとは名詞、冠詞と名詞の間は形容詞。',
          'be動詞のあとは形容詞、なくても文が成り立つ位置は副詞。',
          '語尾（-tion / -ful / -ly など）で品詞を判断する。',
        ],
      },
    ],
  },
  quiz: {
    questions: [
      {
        id: 'q1',
        prompt: 'The ___ of the new branch was announced yesterday.',
        choices: ['open', 'opened', 'opening', 'openly'],
        answerIndex: 2,
        explanation: 'the と of の間は名詞。「開店」の意味の名詞 opening です。',
      },
      {
        id: 'q2',
        prompt: 'Ms. Chen gave a very ___ presentation.',
        choices: ['impress', 'impressive', 'impression', 'impressively'],
        answerIndex: 1,
        explanation: 'a very ___ presentation。名詞 presentation の前なので形容詞 impressive です。',
      },
      {
        id: 'q3',
        prompt: 'The product was ___ tested before it was released.',
        choices: ['thorough', 'thoroughly', 'thoroughness', 'more thorough'],
        answerIndex: 1,
        explanation: 'was tested（受け身）の間に入り、なくても文が成り立つので副詞 thoroughly です。',
      },
      {
        id: 'q4',
        prompt: 'Free parking is ___ for all hotel guests.',
        choices: ['avail', 'availability', 'available', 'availably'],
        answerIndex: 2,
        explanation: 'be動詞 is のあとの補語なので形容詞 available です。',
      },
      {
        id: 'q5',
        prompt: 'The committee will ___ the proposal next week.',
        choices: ['review', 'reviewer', 'reviewing', 'reviewed'],
        answerIndex: 0,
        explanation: '助動詞 will のあとは動詞の原形 review です。',
      },
    ],
  },
};
