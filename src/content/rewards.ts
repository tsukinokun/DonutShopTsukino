import type { RewardDef, RewardRank } from './types';

// ランク表示ラベル（金/銀/銅）。Quiz・図鑑で共有し、表記のドリフトを防ぐ。
export const RANK_LABEL: Record<RewardRank, string> = {
  gold: '金',
  silver: '銀',
  bronze: '銅',
};

// 各記事の rewardId と対応するコレクション定義。
export const rewards: RewardDef[] = [
  {
    id: 'reward-pronoun',
    name: '代名詞ドーナツ',
    description: '代名詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-be-verb',
    name: 'Be動詞ドーナツ',
    description: 'Be動詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-general-verb',
    name: '一般動詞ドーナツ',
    description: '一般動詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-imperative',
    name: '命令文ドーナツ',
    description: '命令文の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-auxiliary',
    name: '助動詞ドーナツ',
    description: '助動詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-plural-noun',
    name: '複数形ドーナツ',
    description: '名詞の複数形の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-question-word',
    name: '疑問詞ドーナツ',
    description: '疑問詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-present-progressive',
    name: '現在進行形ドーナツ',
    description: '現在進行形の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-past-tense',
    name: '過去形ドーナツ',
    description: '過去形の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-past-irregular',
    name: '不規則変化ドーナツ',
    description: '過去形(不規則変化)の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-there',
    name: 'There構文ドーナツ',
    description: 'There構文の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-past-progressive',
    name: '過去進行形ドーナツ',
    description: '過去進行形の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-future',
    name: '未来形ドーナツ',
    description: '未来形の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-auxiliary-have-to-may',
    name: '助動詞(have to/may)ドーナツ',
    description: '助動詞(have to/may)の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-infinitive',
    name: '不定詞ドーナツ',
    description: '不定詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-gerund',
    name: '動名詞ドーナツ',
    description: '動名詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-comparative-superlative',
    name: '比較級・最上級ドーナツ',
    description: '比較級・最上級の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-passive',
    name: '受け身ドーナツ',
    description: '受け身の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-conjunction',
    name: '接続詞ドーナツ',
    description: '接続詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-indirect-question',
    name: '間接疑問文ドーナツ',
    description: '間接疑問文の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-present-perfect',
    name: '現在完了ドーナツ',
    description: '現在完了の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-present-perfect-progressive',
    name: '現在完了進行形ドーナツ',
    description: '現在完了進行形の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-participle',
    name: '分詞ドーナツ',
    description: '分詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-relative-pronoun',
    name: '関係代名詞ドーナツ',
    description: '関係代名詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-subjunctive',
    name: '仮定法ドーナツ',
    description: '仮定法の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-five-patterns',
    name: '5文型ドーナツ',
    description: '5文型の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-perfect-tenses',
    name: '完了形ドーナツ',
    description: '過去完了・未来完了の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-relative-adverb',
    name: '関係副詞ドーナツ',
    description: '関係副詞・whatの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-participial-construction',
    name: '分詞構文ドーナツ',
    description: '分詞構文の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-subjunctive-past-perfect',
    name: 'I wishドーナツ',
    description: '仮定法過去完了・I wishの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-causative-perception',
    name: '使役ドーナツ',
    description: '使役動詞・知覚動詞の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-prepositions',
    name: '前置詞ドーナツ',
    description: '前置詞の使い分けの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-toeic-overview',
    name: 'TOEICはじめてドーナツ',
    description: '試験の形式と時間配分の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-part1-2',
    name: '写真と応答ドーナツ',
    description: 'Part1〜2 のコツの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-part3-4',
    name: '先読みドーナツ',
    description: 'Part3〜4 の先読みの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-part5-word-form',
    name: '品詞ドーナツ',
    description: 'Part5 品詞問題の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-part5-vocabulary',
    name: '語彙ドーナツ',
    description: 'Part5 語彙問題の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-part6',
    name: '文脈ドーナツ',
    description: 'Part6 の解き方の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-part7',
    name: '長文ドーナツ',
    description: 'Part7 の読み方の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-office-meeting',
    name: '会議ドーナツ',
    description: 'オフィス・会議の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-email-phone',
    name: 'メールドーナツ',
    description: 'メール・電話の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-business-travel',
    name: '出張ドーナツ',
    description: '出張・旅行の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-hr-recruiting',
    name: '採用ドーナツ',
    description: '人事・採用の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-finance-accounting',
    name: '経理ドーナツ',
    description: 'お金・経理の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-shopping-store',
    name: 'お店ドーナツ',
    description: '買い物・お店の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-paraphrase',
    name: '言い換えドーナツ',
    description: '頻出の言い換えの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-speed-reading',
    name: '速読のコツドーナツ',
    description: '速読のコツの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-time-management',
    name: '時間配分ドーナツ',
    description: '時間配分と捨て問の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-mini-mock-730',
    name: '730点ドーナツ',
    description: 'ミニ模試730の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-inversion-emphasis',
    name: '倒置ドーナツ',
    description: '倒置・強調構文の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-connectors',
    name: 'つなぎ言葉ドーナツ',
    description: 'つなぎ言葉の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-collocations',
    name: 'コロケーションドーナツ',
    description: 'コロケーションの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-multiple-passages',
    name: 'クロス問題ドーナツ',
    description: 'Part7 複数文書問題の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-indirect-responses',
    name: '間接応答ドーナツ',
    description: 'Part2 間接応答のワナの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-advanced-vocabulary',
    name: '上級語彙ドーナツ',
    description: '上級語彙の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-ellipsis-substitution',
    name: '省略ドーナツ',
    description: '省略・代用の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-agreement-countability',
    name: '数の一致ドーナツ',
    description: '数の一致と可算・不可算の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-phrasal-verbs',
    name: '句動詞ドーナツ',
    description: '句動詞・イディオムの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-synonym-nuance',
    name: 'ニュアンスドーナツ',
    description: '類義語のニュアンスの確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-perfect-score-strategy',
    name: '満点戦略ドーナツ',
    description: '満点の時間戦略の確認テストで手に入る、まあるいドーナツ。',
  },
  {
    id: 'reward-mini-mock-990',
    name: '990点ドーナツ',
    description: '講座の最終試験で手に入る、いちばん特別なドーナツ。',
  },
];

export function getReward(id: string): RewardDef | undefined {
  return rewards.find((r) => r.id === id);
}
