import { contentTree } from '../content/tree';
import type { ArticleNode, CategoryNode, ContentNode } from '../content/types';

export interface Crumb {
  title: string;
}

/** 記事と、それが入っている章・章の中での番号 */
export interface ArticleEntry {
  article: ArticleNode;
  chapter: CategoryNode;
  /** 章の中での番号（1始まり） */
  number: number;
}

// 学習順の全記事一覧。
const entries: ArticleEntry[] = [];
const entryBySlug = new Map<string, ArticleEntry>();
// slug -> 祖先カテゴリ列 + 記事自身のタイトル（パンくず用）
const breadcrumbBySlug = new Map<string, Crumb[]>();

function walk(nodes: ContentNode[], ancestors: CategoryNode[]): void {
  let numberInParent = 0;
  for (const node of nodes) {
    if (node.kind === 'category') {
      walk(node.children, [...ancestors, node]);
      continue;
    }
    numberInParent += 1;
    if (entryBySlug.has(node.slug)) {
      console.warn(`[contentIndex] slug が重複しています: "${node.slug}"`);
    }
    const chapter = ancestors[0];
    if (!chapter) {
      console.warn(`[contentIndex] 章に入っていない記事があります: "${node.slug}"`);
      continue;
    }
    const entry: ArticleEntry = { article: node, chapter, number: numberInParent };
    entries.push(entry);
    entryBySlug.set(node.slug, entry);
    breadcrumbBySlug.set(node.slug, [
      ...ancestors.map((c) => ({ title: c.number ? `第${c.number}章 ${c.title}` : c.title })),
      { title: node.title },
    ]);
  }
}

walk(contentTree, []);

/** 学習順の全記事 */
export const allArticles: readonly ArticleEntry[] = entries;

/** 章（トップレベルのカテゴリ）一覧 */
export const chapters: readonly CategoryNode[] = contentTree;

export function getArticleBySlug(slug: string): ArticleNode | undefined {
  return entryBySlug.get(slug)?.article;
}

export function getEntry(slug: string): ArticleEntry | undefined {
  return entryBySlug.get(slug);
}

/** 学習順で前後の記事 */
export function getNeighbors(slug: string): { prev?: ArticleNode; next?: ArticleNode } {
  const index = entries.findIndex((e) => e.article.slug === slug);
  if (index < 0) return {};
  return { prev: entries[index - 1]?.article, next: entries[index + 1]?.article };
}

/** 章に入っている記事（学習順） */
export function articlesInChapter(chapterId: string): ArticleEntry[] {
  return entries.filter((e) => e.chapter.id === chapterId);
}

// ルート（ホーム除く）から対象記事までの祖先カテゴリ列＋記事自身を返す。
export function getBreadcrumb(slug: string): Crumb[] {
  return breadcrumbBySlug.get(slug) ?? [];
}
