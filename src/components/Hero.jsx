import { Compass, MapPin, UtensilsCrossed } from 'lucide-react';
import heroImage from '../assets/images/hero-hanoi.jpg';

export default function Hero({ t, totalDishes, totalSpots, onOpenTour }) {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-frame">
          <div className="hero-content">
            <span className="heritage-seal">{t.heroSeal}</span>
            <h1 className="hero-title">
              {t.heroTitlePrefix}
              <span>{t.heroTitleHighlight}</span>
              {t.heroTitleSuffix}
            </h1>
            <p className="hero-lead">{t.heroLead}</p>

            <div className="hero-cta-row">
              <a href="#catalog" className="btn-primary">
                <UtensilsCrossed size={17} />
                <span>{t.heroCtaExplore}</span>
              </a>
              <button type="button" className="btn-secondary" onClick={onOpenTour}>
                <Compass size={17} />
                <span>{t.heroCtaTour}</span>
              </button>
            </div>

            <div className="hero-stats">
              <div>
                <span className="hero-stat-num">{totalDishes}+</span>
                <span className="hero-stat-label">{t.heroStatDishes}</span>
              </div>
              <div>
                <span className="hero-stat-num">{totalSpots}+</span>
                <span className="hero-stat-label">{t.heroStatSpots}</span>
              </div>
              <div>
                <span className="hero-stat-num">4</span>
                <span className="hero-stat-label">{t.heroStatSeasons}</span>
              </div>
            </div>
          </div>

          <div className="hero-visual-wrap">
            <div className="hero-photo-card">
              <img src={heroImage} alt={t.heroCaptionTitle} />
              <div className="hero-photo-caption">
                <div>
                  <strong>{t.heroCaptionTitle}</strong>
                  <span>{t.heroCaptionSub}</span>
                </div>
                <MapPin size={20} color="#F3E4BF" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
