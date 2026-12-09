import { Link } from 'react-router-dom';
import { getReward, RANK_LABEL } from '../content/rewards';
import { useCollection } from '../lib/collectionStore';
import { chapters, articlesInChapter, allArticles } from '../lib/contentIndex';
import { donutSeed } from '../lib/donut';
import { Donut } from '../components/Donut';
import './CollectionPage.css';

export const CollectionPage = () => {
  const collection = useCollection();
  const ownedCount = allArticles.filter((e) => collection[e.article.rewardId]).length;

  return (
    <div className="collection-page">
      <header className="collection-page__header">
        <h1 className="collection-page__title">ドーナツ図鑑</h1>
        <p className="collection-page__count">
          {ownedCount} / {allArticles.length} 個 集めました
        </p>
        <p className="collection-page__hint">
          確認テストで全問正解すると<strong>金</strong>、半分以上で<strong>銀</strong>、1問以上で
          <strong>銅</strong>。一度とったランクは下がりません。
        </p>
      </header>

      {chapters.map((chapter) => {
        const items = articlesInChapter(chapter.id);
        if (items.length === 0) return null;
        const owned = items.filter((e) => collection[e.article.rewardId]).length;
        return (
          <section className="collection-chapter" key={chapter.id} aria-labelledby={`col-${chapter.id}`}>
            <h2 className="collection-chapter__title" id={`col-${chapter.id}`}>
              <span className="collection-chapter__no">第{chapter.number}章</span>
              {chapter.emoji} {chapter.title}
              <span className="collection-chapter__count">
                {owned}/{items.length}
              </span>
            </h2>
            <ul className="collection-grid">
              {items.map(({ article }) => {
                const reward = getReward(article.rewardId);
                const rank = collection[article.rewardId] ?? null;
                const name = reward?.name ?? `${article.title}ドーナツ`;
                return (
                  <li key={article.id}>
                    <Link
                      className={`collection-card ${rank ? `collection-card--${rank}` : 'collection-card--locked'}`}
                      to={`/articles/${article.slug}`}
                    >
                      <span className="collection-card__icon-wrap">
                        <Donut
                          seed={donutSeed(article.rewardId)}
                          size={84}
                          locked={!rank}
                          label={rank ? name : 'まだ持っていないドーナツ'}
                        />
                        {rank && (
                          <span className={`collection-card__medal collection-card__medal--${rank}`}>
                            {RANK_LABEL[rank]}
                          </span>
                        )}
                      </span>
                      <span className="collection-card__name">{rank ? name : '？？？'}</span>
                      <span className="collection-card__desc">
                        {rank ? reward?.description : `「${article.title}」のテストで手に入る`}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}

      <Link className="collection-page__home" to="/">
        講座一覧へ戻る
      </Link>
    </div>
  );
};
