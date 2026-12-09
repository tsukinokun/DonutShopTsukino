import type { CategoryNode } from './types';

import { article as pronoun } from './articles/ch1-01-pronoun';
import { article as beVerb } from './articles/ch1-02-be-verb';
import { article as generalVerb } from './articles/ch1-03-general-verb';
import { article as imperative } from './articles/ch1-04-imperative';
import { article as auxiliaryVerb } from './articles/ch1-05-auxiliary-verb';
import { article as pluralNoun } from './articles/ch1-06-plural-noun';
import { article as questionWord } from './articles/ch1-07-question-word';

import { article as presentProgressive } from './articles/ch2-01-present-progressive';
import { article as pastTense } from './articles/ch2-02-past-tense';
import { article as pastIrregular } from './articles/ch2-03-past-irregular';
import { article as thereBe } from './articles/ch2-04-there-be';
import { article as pastProgressive } from './articles/ch2-05-past-progressive';
import { article as future } from './articles/ch2-06-future';

import { article as auxiliaryHaveToMay } from './articles/ch3-01-auxiliary-have-to-may';
import { article as infinitive } from './articles/ch3-02-infinitive';
import { article as gerund } from './articles/ch3-03-gerund';
import { article as comparative } from './articles/ch3-04-comparative-superlative';
import { article as conjunction } from './articles/ch3-05-conjunction';

import { article as passive } from './articles/ch4-01-passive';
import { article as indirectQuestion } from './articles/ch4-02-indirect-question';
import { article as presentPerfect } from './articles/ch4-03-present-perfect';
import { article as presentPerfectProgressive } from './articles/ch4-04-present-perfect-progressive';
import { article as participle } from './articles/ch4-05-participle';
import { article as relativePronoun } from './articles/ch4-06-relative-pronoun';
import { article as subjunctive } from './articles/ch4-07-subjunctive';

// 講座の章立て（初心者 → TOEIC 730点）。
// 章（category）の中に記事（article）を並べる。記事は1ファイル1記事で articles/ に置く。
// 記事のない章は upcomingTopics を「準備中」として表示する。
export const contentTree: CategoryNode[] = [
  {
    kind: 'category',
    id: 'ch1',
    number: 1,
    emoji: '🌱',
    title: 'はじめの一歩',
    level: '中1 / 英検5級',
    description: '「私は〜です」「〜します」から。英文の土台になる、いちばん大事なことばを覚えましょう。',
    children: [pronoun, beVerb, generalVerb, imperative, auxiliaryVerb, pluralNoun, questionWord],
  },
  {
    kind: 'category',
    id: 'ch2',
    number: 2,
    emoji: '🕰️',
    title: '時をあらわす',
    level: '中1〜2 / 英検4級',
    description: '「今している」「昨日した」「明日する」。いつの話かを英語で言い分けられるようになります。',
    children: [presentProgressive, pastTense, pastIrregular, thereBe, pastProgressive, future],
  },
  {
    kind: 'category',
    id: 'ch3',
    number: 3,
    emoji: '🧩',
    title: '文を広げる',
    level: '中2 / 英検4〜3級',
    description: '助動詞・不定詞・動名詞・比較・接続詞で、短い文をつないで長く豊かな文にしていきます。',
    children: [auxiliaryHaveToMay, infinitive, gerund, comparative, conjunction],
  },
  {
    kind: 'category',
    id: 'ch4',
    number: 4,
    emoji: '🎓',
    title: '中学英語の仕上げ',
    level: '中3 / 英検3級',
    description: '受け身・現在完了・関係代名詞・仮定法。中学英文法をここで全部そろえます。',
    children: [
      passive,
      indirectQuestion,
      presentPerfect,
      presentPerfectProgressive,
      participle,
      relativePronoun,
      subjunctive,
    ],
  },
  {
    kind: 'category',
    id: 'ch5',
    number: 5,
    emoji: '📘',
    title: '高校英文法',
    level: '英検準2〜2級 / TOEIC 500',
    description: 'TOEIC の英文を読むのに必要な、高校レベルの文法を固めます。',
    children: [],
    upcomingTopics: [
      '5文型',
      '過去完了・未来完了',
      '関係副詞・what',
      '分詞構文',
      '仮定法過去完了・I wish',
      '使役動詞・知覚動詞',
      '前置詞の使い分け',
    ],
  },
  {
    kind: 'category',
    id: 'ch6',
    number: 6,
    emoji: '📝',
    title: 'TOEICを知る',
    level: 'TOEIC 500〜600',
    description: '試験の形と、パートごとの解き方を知って、実力をそのまま点数にします。',
    children: [],
    upcomingTopics: [
      '試験の形式と時間配分',
      'Part1〜2 のコツ',
      'Part3〜4 の先読み',
      'Part5 品詞問題',
      'Part5 語彙問題',
      'Part6 の解き方',
      'Part7 の読み方',
    ],
  },
  {
    kind: 'category',
    id: 'ch7',
    number: 7,
    emoji: '💼',
    title: 'ビジネス英語の語彙',
    level: 'TOEIC 600〜700',
    description: 'TOEIC によく出る職場や生活の場面ごとに、ことばと言い回しを覚えます。',
    children: [],
    upcomingTopics: [
      'オフィス・会議',
      'メール・電話',
      '出張・旅行',
      '人事・採用',
      'お金・経理',
      '買い物・お店',
    ],
  },
  {
    kind: 'category',
    id: 'ch8',
    number: 8,
    emoji: '🏆',
    title: '730点への実戦',
    level: 'TOEIC 700〜730',
    description: '言い換え・速読・時間配分。本番で点を取り切るための仕上げです。',
    children: [],
    upcomingTopics: ['頻出の言い換え', '速読のコツ', '時間配分と捨て問', 'ミニ模試'],
  },
];
