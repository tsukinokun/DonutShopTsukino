import { Link } from 'react-router-dom';
import { LogoHero } from '../components/LogoHero';
import { ProgressBoard } from '../components/ProgressBoard';
import { Roadmap } from '../components/Roadmap';
import { ChapterList } from '../components/ChapterList';
import { CharacterAvatar } from '../components/CharacterAvatar';
import { characters } from '../content/characters';
import { allArticles } from '../lib/contentIndex';
import { useProgress } from '../lib/progress';
import './HomePage.css';

export const HomePage = () => {
  const { started, nextEntry } = useProgress();
  const first = allArticles[0]?.article;
  const resume = started ? nextEntry?.article : undefined;

  return (
    <div className="home-page">
      <section className="hero-section" aria-label="トップ">
        <LogoHero />

        <div className="welcome">
          <p className="welcome__catch">英語ゼロから TOEIC 730点まで</p>
          <div className="welcome__greeting">
            <CharacterAvatar className="welcome__avatar" character={characters.tsukino} />
            <div className="welcome__bubble">
              <p className="welcome__name">つきの。</p>
              <p>
                いらっしゃいませ！ここは英語をゼロから学べるドーナツ屋さんです。記事を読んで、最後の
                <strong>確認テスト</strong>に答えると、記事ごとに色の違う<strong>ドーナツ</strong>
                がもらえます。全部集めてみてくださいね。
              </p>
            </div>
          </div>

          <ProgressBoard />

          <div className="welcome__actions">
            {resume ? (
              <Link className="cta cta--primary" to={`/articles/${resume.slug}`}>
                続きから：{resume.title} ▶
              </Link>
            ) : (
              first && (
                <Link className="cta cta--primary" to={`/articles/${first.slug}`}>
                  第1回から始める ▶
                </Link>
              )
            )}
            <Link className="cta" to="/collection">
              ドーナツ図鑑を見る
            </Link>
          </div>
        </div>
      </section>

      <Roadmap />
      <ChapterList />
    </div>
  );
};
