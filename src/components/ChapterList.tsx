import { Link } from 'react-router-dom';
import { RANK_LABEL } from '../content/rewards';
import { useCollection } from '../lib/collectionStore';
import { chapters, articlesInChapter } from '../lib/contentIndex';
import { donutSeed } from '../lib/donut';
import { Donut } from './Donut';
import './ChapterList.css';

// 講座一覧。章ごとのパネルに記事の行を並べ、準備中の章は予定トピックを出す。
export const ChapterList = () => {
  const collection = useCollection();

  return (
    <section className="chapter-list" aria-labelledby="chapter-list-title">
      <h2 id="chapter-list-title" className="section-title">
        講座一覧
      </h2>

      {chapters.map((chapter) => {
        const items = articlesInChapter(chapter.id);
        const open = items.length > 0;
        const doneCount = items.filter((e) => collection[e.article.rewardId]).length;
        return (
          <article
            className={`chapter-panel${open ? '' : ' chapter-panel--soon'}`}
            id={`chapter-${chapter.number}`}
            key={chapter.id}
          >
            <header className="chapter-panel__head">
              <div className="chapter-panel__title-row">
                <h3 className="chapter-panel__title">
                  <span className="chapter-panel__no">第{chapter.number}章</span>
                  <span aria-hidden="true">{chapter.emoji}</span> {chapter.title}
                </h3>
                {open ? (
                  <span className="chapter-panel__badge">
                    {doneCount}/{items.length} 受講
                  </span>
                ) : (
                  <span className="chapter-panel__badge chapter-panel__badge--soon">準備中</span>
                )}
              </div>
              <p className="chapter-panel__level">{chapter.level}</p>
              {chapter.description && <p className="chapter-panel__desc">{chapter.description}</p>}
            </header>

            {open ? (
              <ul className="chapter-panel__lessons">
                {items.map(({ article, number }) => {
                  const rank = collection[article.rewardId] ?? null;
                  return (
                    <li key={article.id}>
                      <Link className="lesson-row" to={`/articles/${article.slug}`}>
                        <span className="lesson-row__no">{String(number).padStart(2, '0')}</span>
                        <Donut seed={donutSeed(article.rewardId)} size={40} locked={!rank} rank={rank} />
                        <span className="lesson-row__body">
                          <span className="lesson-row__title">{article.title}</span>
                          {article.summary && (
                            <span className="lesson-row__summary">{article.summary}</span>
                          )}
                        </span>
                        <span
                          className={`lesson-row__status${rank ? ` lesson-row__status--${rank}` : ''}`}
                        >
                          {rank ? `${RANK_LABEL[rank]}ドーナツ` : '未受講'}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="chapter-panel__topics" aria-label="予定しているトピック">
                {chapter.upcomingTopics?.map((topic) => (
                  <li className="chapter-panel__topic" key={topic}>
                    {topic}
                  </li>
                ))}
              </ul>
            )}
          </article>
        );
      })}
    </section>
  );
};
