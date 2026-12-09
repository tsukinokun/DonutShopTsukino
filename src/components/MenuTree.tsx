import { Link, matchPath, useLocation } from 'react-router-dom';
import { chapters, articlesInChapter, getEntry } from '../lib/contentIndex';
import './MenuTree.css';

interface MenuTreeProps {
  onNavigate?: () => void;
}

// メニュー内の記事一覧。章ごとに開閉でき、今いる記事の章は最初から開く。
export const MenuTree = ({ onNavigate }: MenuTreeProps) => {
  // ヘッダーは <Routes> の外にあるので、useParams ではなく URL から slug を取り出す。
  const { pathname } = useLocation();
  const slug = matchPath('/articles/:slug', pathname)?.params.slug;
  const currentChapterId = slug ? getEntry(slug)?.chapter.id : undefined;

  return (
    <div className="menu-tree">
      {chapters.map((chapter) => {
        const items = articlesInChapter(chapter.id);
        return (
          <details
            className="menu-tree__chapter"
            key={chapter.id}
            open={chapter.id === currentChapterId}
          >
            <summary className="menu-tree__summary">
              <span className="menu-tree__no">第{chapter.number}章</span>
              {chapter.title}
              {items.length === 0 && <span className="menu-tree__soon">準備中</span>}
            </summary>
            {items.length > 0 ? (
              <ul className="menu-tree__list">
                {items.map(({ article, number }) => (
                  <li key={article.id}>
                    <Link
                      className={`menu-tree__link${article.slug === slug ? ' menu-tree__link--current' : ''}`}
                      to={`/articles/${article.slug}`}
                      onClick={onNavigate}
                      aria-current={article.slug === slug ? 'page' : undefined}
                    >
                      <span className="menu-tree__lesson-no">{String(number).padStart(2, '0')}</span>
                      {article.title}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="menu-tree__empty">{chapter.upcomingTopics?.join('・')}</p>
            )}
          </details>
        );
      })}
    </div>
  );
};
