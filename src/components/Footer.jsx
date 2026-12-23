export default function Footer({ t, onSelectCategory }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand-mark" style={{ marginBottom: '0.85rem' }}>
              <div className="brand-emblem">HN</div>
              <div>
                <p className="brand-title" style={{ color: 'var(--accent-mustard-soft)' }}>
                  {t.brandTitle}
                </p>
                <span className="brand-subtitle" style={{ color: 'var(--ink-on-dark-muted)' }}>
                  {t.brandSubtitle}
                </span>
              </div>
            </div>
            <p style={{ color: 'var(--ink-on-dark-muted)', fontSize: '0.9rem', maxWidth: '46ch', margin: 0 }}>
              {t.footerTagline}
            </p>
            <p
              style={{
                margin: '0.85rem 0 0',
                fontSize: '0.88rem',
                color: 'var(--ink-on-dark)',
              }}
            >
              {t.footerAdminLabel}{' '}
              <strong style={{ color: 'var(--accent-mustard-soft)' }}>{t.footerAdminName}</strong>
            </p>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-mustard-soft)', marginTop: 0 }}>
              {t.footerQuickLinks}
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem', fontSize: '0.9rem' }}>
              <li>
                <a href="#catalog" onClick={() => onSelectCategory('noodles')}>
                  {t.categories.noodles}
                </a>
              </li>
              <li>
                <a href="#catalog" onClick={() => onSelectCategory('banhmi')}>
                  {t.categories.banhmi}
                </a>
              </li>
              <li>
                <a href="#catalog" onClick={() => onSelectCategory('xoi')}>
                  {t.categories.xoi}
                </a>
              </li>
              <li>
                <a href="#catalog" onClick={() => onSelectCategory('classics')}>
                  {t.categories.classics}
                </a>
              </li>
              <li>
                <a href="#catalog" onClick={() => onSelectCategory('snacks')}>
                  {t.categories.snacks}
                </a>
              </li>
              <li>
                <a href="#reviews">{t.navReviews}</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontFamily: 'var(--font-display)', color: 'var(--accent-mustard-soft)', marginTop: 0 }}>
              {t.footerCultureTitle}
            </h4>
            <p style={{ color: 'var(--ink-on-dark-muted)', fontSize: '0.88rem', margin: 0 }}>
              {t.footerCultureNote}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{t.footerMadeWith}</span>
          <span>© 2026 {t.footerAdminName} · Hà Nội, Việt Nam</span>
        </div>
      </div>
    </footer>
  );
}
