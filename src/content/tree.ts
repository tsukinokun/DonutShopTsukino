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
import { article as aFivePatterns } from './articles/ch5-01-five-patterns';
import { article as aPerfectTenses } from './articles/ch5-02-perfect-tenses';
import { article as aRelativeAdverb } from './articles/ch5-03-relative-adverb';
import { article as aParticipialConstruction } from './articles/ch5-04-participial-construction';
import { article as aSubjunctivePastPerfect } from './articles/ch5-05-subjunctive-past-perfect';
import { article as aCausativePerception } from './articles/ch5-06-causative-perception';
import { article as aPrepositions } from './articles/ch5-07-prepositions';
import { article as aToeicOverview } from './articles/ch6-01-toeic-overview';
import { article as aPart12 } from './articles/ch6-02-part1-2';
import { article as aPart34 } from './articles/ch6-03-part3-4';
import { article as aPart5WordForm } from './articles/ch6-04-part5-word-form';
import { article as aPart5Vocabulary } from './articles/ch6-05-part5-vocabulary';
import { article as aPart6 } from './articles/ch6-06-part6';
import { article as aPart7 } from './articles/ch6-07-part7';
import { article as aOfficeMeeting } from './articles/ch7-01-office-meeting';
import { article as aEmailPhone } from './articles/ch7-02-email-phone';
import { article as aBusinessTravel } from './articles/ch7-03-business-travel';
import { article as aHrRecruiting } from './articles/ch7-04-hr-recruiting';
import { article as aFinanceAccounting } from './articles/ch7-05-finance-accounting';
import { article as aShoppingStore } from './articles/ch7-06-shopping-store';
import { article as aParaphrase } from './articles/ch8-01-paraphrase';
import { article as aSpeedReading } from './articles/ch8-02-speed-reading';
import { article as aTimeManagement } from './articles/ch8-03-time-management';
import { article as aMiniMock730 } from './articles/ch8-04-mini-mock-730';
import { article as aInversionEmphasis } from './articles/ch9-01-inversion-emphasis';
import { article as aConnectors } from './articles/ch9-02-connectors';
import { article as aCollocations } from './articles/ch9-03-collocations';
import { article as aMultiplePassages } from './articles/ch9-04-multiple-passages';
import { article as aIndirectResponses } from './articles/ch9-05-indirect-responses';
import { article as aAdvancedVocabulary } from './articles/ch9-06-advanced-vocabulary';
import { article as aEllipsisSubstitution } from './articles/ch10-01-ellipsis-substitution';
import { article as aAgreementCountability } from './articles/ch10-02-agreement-countability';
import { article as aPhrasalVerbs } from './articles/ch10-03-phrasal-verbs';
import { article as aSynonymNuance } from './articles/ch10-04-synonym-nuance';
import { article as aPerfectScoreStrategy } from './articles/ch10-05-perfect-score-strategy';
import { article as aMiniMock990 } from './articles/ch10-06-mini-mock-990';

// 講座の章立て（初心者 → TOEIC 990点）。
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
    children: [
      aFivePatterns,
      aPerfectTenses,
      aRelativeAdverb,
      aParticipialConstruction,
      aSubjunctivePastPerfect,
      aCausativePerception,
      aPrepositions,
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
    children: [
      aToeicOverview,
      aPart12,
      aPart34,
      aPart5WordForm,
      aPart5Vocabulary,
      aPart6,
      aPart7,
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
    children: [
      aOfficeMeeting,
      aEmailPhone,
      aBusinessTravel,
      aHrRecruiting,
      aFinanceAccounting,
      aShoppingStore,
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
    children: [
      aParaphrase,
      aSpeedReading,
      aTimeManagement,
      aMiniMock730,
    ],
  },
  {
    kind: 'category',
    id: 'ch9',
    number: 9,
    emoji: '🚀',
    title: '860点への応用',
    level: 'TOEIC 730〜860',
    description: '上級の文法・語彙と、ワナの多い問題への対策で、860点の壁を越えます。',
    children: [
      aInversionEmphasis,
      aConnectors,
      aCollocations,
      aMultiplePassages,
      aIndirectResponses,
      aAdvancedVocabulary,
    ],
  },
  {
    kind: 'category',
    id: 'ch10',
    number: 10,
    emoji: '👑',
    title: '990点の頂へ',
    level: 'TOEIC 860〜990',
    description: '1問も落とさないための細かな文法と語感、満点を取り切る時間の使い方を身につけます。',
    children: [
      aEllipsisSubstitution,
      aAgreementCountability,
      aPhrasalVerbs,
      aSynonymNuance,
      aPerfectScoreStrategy,
      aMiniMock990,
    ],
  },
];
