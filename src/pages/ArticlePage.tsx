import { Link, useParams } from 'react-router-dom';
import type { MouseEvent } from 'react';
import { getBreadcrumb, getEntry, getNeighbors } from '../lib/contentIndex';
import { donutSeed } from '../lib/donut';
import { useCollection } from '../lib/collectionStore';
import { Breadcrumb } from '../components/Breadcrumb';
import { BlockRenderer } from '../components/blocks/BlockRenderer';
import { Donut } from '../components/Donut';
import { Quiz } from '../components/Quiz';
import { SECTION_LABELS, SECTION_ORDER } from '../content/types';
import './ArticlePage.css';

// HashRouter では #id がルートとして扱われるので、ページ内リンクは自前でスクロールする。
function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
  event.preventDefault();
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export const ArticlePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const entry = slug ? getEntry(slug) : undefined;
  const collection = useCollection();

  if (!entry) {
    return (
      <div className="article-page">
        <div className="article-not-found">
          <h1>記事が見つかりませんでした</h1>
          <Link className="article-page__home" to="/">
            トップへ戻る
          </Link>
        </div>
      </div>
    );
  }

  const { article, chapter, number } = entry;
  const crumbs = getBreadcrumb(article.slug);
  const { prev, next } = getNeighbors(article.slug);
  const rank = collection[article.rewardId] ?? null;

  return (
    <div className="article-page">
      <Breadcrumb crumbs={crumbs} />

      <article className="article" aria-labelledby="article-title">
        <header className="article__header">
          <p className="article__eyebrow">
            CHAPTER {chapter.number} / LESSON {String(number).padStart(2, '0')}
            {chapter.level && <span className="article__level">{chapter.level}</span>}
          </p>
          <div className="article__title-row">
            <Donut seed={donutSeed(article.rewardId)} size={52} locked={!rank} rank={rank} />
            <h1 id="article-title" className="article__title">
              {article.title}
            </h1>
          </div>
          {article.summary && <p className="article__summary">{article.summary}</p>}

          <nav className="article__toc" aria-label="この記事の目次">
            {SECTION_ORDER.map((key, i) => (
              <a
                className="article__toc-link"
                href={`#section-${key}`}
                key={key}
                onClick={(e) => jumpTo(e, `section-${key}`)}
              >
                <span className="article__toc-no">{i + 1}</span>
                {SECTION_LABELS[key]}
              </a>
            ))}
          </nav>
        </header>

        {SECTION_ORDER.map((key) => {
          const blocks = article.sections[key];
          return (
            <section
              className="article__section"
              id={`section-${key}`}
              key={key}
              aria-label={SECTION_LABELS[key]}
            >
              <div className="article__section-label">{SECTION_LABELS[key]}</div>
              {blocks.length > 0 && <BlockRenderer blocks={blocks} />}
              {key === 'quiz' && (
                <Quiz
                  // 記事が変わったら回答状態をリセットする（同じページ部品が使い回されるため）
                  key={article.slug}
                  quiz={article.quiz}
                  rewardId={article.rewardId}
                  next={next ? { slug: next.slug, title: next.title } : undefined}
                />
              )}
            </section>
          );
        })}
      </article>

      <nav className="article-pager" aria-label="前後の記事">
        {prev ? (
          <Link className="article-pager__link" to={`/articles/${prev.slug}`}>
            <span className="article-pager__dir">◀ 前の記事</span>
            {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link className="article-pager__link article-pager__link--next" to={`/articles/${next.slug}`}>
            <span className="article-pager__dir">次の記事 ▶</span>
            {next.title}
          </Link>
        ) : (
          <Link className="article-pager__link article-pager__link--next" to="/">
            <span className="article-pager__dir">講座一覧へ ▶</span>
            全10章を修了しました。おつかれさまでした！
          </Link>
        )}
      </nav>
    </div>
  );
};
