import { allArticles } from './contentIndex';

// 記事ごとに違う色のドーナツにするための色の決め方。
// 黄金角（137.5°）ずつ色相をずらすと、隣り合う記事の色がかぶりにくい。
export function frostingColor(seed: number): string {
  const hue = Math.round((seed * 137.5 + 330) % 360);
  return `hsl(${hue} 78% 78%)`;
}

/** rewardId から、学習順の通し番号（色の種）を引く */
export function donutSeed(rewardId: string): number {
  const index = allArticles.findIndex((e) => e.article.rewardId === rewardId);
  return index < 0 ? 0 : index;
}
