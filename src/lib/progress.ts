import { useMemo } from 'react';
import type { RewardRank } from '../content/types';
import { useCollection } from './collectionStore';
import { allArticles, type ArticleEntry } from './contentIndex';

export interface Progress {
  total: number;
  /** 1問以上正解してドーナツを持っている記事の数 */
  done: number;
  percent: number;
  byRank: Record<RewardRank, number>;
  /** まだドーナツを持っていない最初の記事（全部終わっていれば undefined） */
  nextEntry?: ArticleEntry;
  /** 一度でも受講したか */
  started: boolean;
}

// コレクション（localStorage）から学習の進み具合を計算する。
export function useProgress(): Progress {
  const collection = useCollection();
  return useMemo(() => {
    const byRank: Record<RewardRank, number> = { gold: 0, silver: 0, bronze: 0 };
    let done = 0;
    for (const { article } of allArticles) {
      const rank = collection[article.rewardId];
      if (rank) {
        done += 1;
        byRank[rank] += 1;
      }
    }
    const total = allArticles.length;
    return {
      total,
      done,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
      byRank,
      nextEntry: allArticles.find((e) => !collection[e.article.rewardId]),
      started: done > 0,
    };
  }, [collection]);
}
