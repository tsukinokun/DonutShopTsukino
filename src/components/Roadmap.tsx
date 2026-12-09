import type { MouseEvent } from 'react';
import { chapters, articlesInChapter } from '../lib/contentIndex';
import './Roadmap.css';

// 章1〜8を、レベルの目安と一緒に1本の道として見せる。
export const Roadmap = () => {
  return (
    <section className="roadmap" aria-labelledby="roadmap-title">
      <h2 id="roadmap-title" className="section-title">
        学習ロードマップ
      </h2>
      <p className="roadmap__lead">英語ゼロから TOEIC 990点まで、10の章で一歩ずつ進みます。</p>
      <ol className="roadmap__steps">
        {chapters.map((chapter) => {
          const count = articlesInChapter(chapter.id).length;
          const open = count > 0;
          return (
            <li className={`roadmap__step${open ? '' : ' roadmap__step--soon'}`} key={chapter.id}>
              <a className="roadmap__link" href={`#chapter-${chapter.number}`} onClick={scrollToChapter}>
                <span className="roadmap__emoji" aria-hidden="true">
                  {chapter.emoji}
                </span>
                <span className="roadmap__no">第{chapter.number}章</span>
                <span className="roadmap__name">{chapter.title}</span>
                <span className="roadmap__level">{chapter.level}</span>
                <span className="roadmap__count">{open ? `${count}記事` : '準備中'}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
};

// HashRouter では #chapter-n がルートとして扱われるので、自前でスクロールする。
function scrollToChapter(event: MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  const id = event.currentTarget.getAttribute('href')?.slice(1);
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
