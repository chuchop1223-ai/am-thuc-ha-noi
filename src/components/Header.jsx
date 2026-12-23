import { Compass, Globe } from 'lucide-react';

export default function Header({
  t,
  lang,
  onToggleLang,
  tourCount,
  favoritesCount,
  onOpenDrawer,
}) {
  const totalSaved = tourCount + favoritesCount;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark">
          <div className="brand-emblem" aria-hidden="true">
            HN
          </div>
          <div>
            <p className="brand-title">{t.brandTitle}</p>
            <span className="brand-subtitle">{t.brandSubtitle}</span>
          </div>
        </a>

        <nav className="header-nav" aria-label="Main navigation">
          <a href="#catalog" className="nav-link">
            {t.navCatalog}
          </a>
          <a href="#seasons" className="nav-link">
            {t.navSeasons}
          </a>
          <a href="#reviews" className="nav-link">
            {t.navReviews}
          </a>
          <button
            type="button"
            className="nav-link"
            style={{ background: 'none', border: 'none', padding: 0 }}
            onClick={() => onOpenDrawer('tour')}
          >
            {t.navTour}
          </button>
        </nav>

        <div className="header-actions">
          <div className="lang-toggle" role="group" aria-label="Language switcher">
            <Globe size={14} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} aria-hidden="true" />
            <button
              type="button"
              className={`lang-btn ${lang === 'vi' ? 'active' : ''}`}
              onClick={() => onToggleLang('vi')}
            >
              VI
            </button>
            <button
              type="button"
              className={`lang-btn ${lang === 'en' ? 'active' : ''}`}
              onClick={() => onToggleLang('en')}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="tour-trigger-btn"
            onClick={() => onOpenDrawer('tour')}
          >
            <Compass size={17} />
            <span>{t.navTour}</span>
            {totalSaved > 0 && <span className="count-pill">{tourCount || favoritesCount}</span>}
          </button>
        </div>
      </div>
    </header>
  );
}
