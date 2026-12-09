import { Link } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="site-footer">
      <nav className="site-footer__nav" aria-label="フッター">
        <Link to="/">講座一覧</Link>
        <Link to="/collection">ドーナツ図鑑</Link>
        <a href="https://tsukinokun.github.io/Tsukino-Night-Lab/" target="_blank" rel="noopener noreferrer">
          作者：Tsukino Night Lab ↗
        </a>
      </nav>
      <p className="site-footer__note">
        ※ 学習用の教材です。TOEIC は ETS の登録商標です。このサイトは ETS の検定・承認を受けたものではありません。
      </p>
      <p className="site-footer__copy">© ドーナツショップ つきの。</p>
    </footer>
  );
};
