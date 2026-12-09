import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import logo from '../assets/images/logo.webp';
import { MenuTree } from './MenuTree';
import './Header.css';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = 'site-navigation';
  const close = () => setIsOpen(false);

  // Esc キーで閉じる。
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className="site-header">
      <Link className="site-header__logo-link" to="/" onClick={close}>
        <img className="site-header__logo" src={logo} alt="ドーナツショップ つきの。" />
      </Link>

      <nav className="site-header__nav" aria-label="主なページ">
        <NavLink className="site-header__nav-link" to="/" end>
          講座一覧
        </NavLink>
        <NavLink className="site-header__nav-link" to="/collection">
          ドーナツ図鑑
        </NavLink>
      </nav>

      <button
        type="button"
        className="site-header__toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={menuId}
        aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
      >
        <span className="site-header__toggle-icon" aria-hidden="true">
          {isOpen ? '✕' : '☰'}
        </span>
        <span className="site-header__toggle-text">メニュー</span>
      </button>

      {isOpen && (
        <nav id={menuId} className="site-header__menu" aria-label="サイトメニュー">
          <Link className="site-header__menu-primary" to="/" onClick={close}>
            ホーム（講座一覧）
          </Link>
          <Link className="site-header__menu-primary" to="/collection" onClick={close}>
            ドーナツ図鑑
          </Link>
          <div className="site-header__menu-divider" />
          <p className="site-header__menu-heading">記事一覧</p>
          <MenuTree onNavigate={close} />
          <div className="site-header__menu-divider" />
          <p className="site-header__menu-heading">作者紹介</p>
          <a
            className="site-header__menu-primary"
            href="https://tsukinokun.github.io/Tsukino-Night-Lab/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            Tsukino Night Lab ↗
          </a>
        </nav>
      )}
    </header>
  );
};
