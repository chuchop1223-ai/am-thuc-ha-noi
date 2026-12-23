import { Calendar } from 'lucide-react';
import { seasonalFoods } from '../data/presets';

export default function SeasonalCorner({ t, lang }) {
  return (
    <section id="seasons" className="seasonal-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">{t.seasonsKicker}</span>
          <h2 className="section-title">{t.seasonsTitle}</h2>
          <p className="section-desc">{t.seasonsDesc}</p>
        </div>

        <div className="seasons-grid">
          {seasonalFoods.map((season) => (
            <article key={season.id} className="season-card">
              <span className="season-badge">
                <Calendar size={13} />
                {lang === 'vi' ? season.badgeVi : season.badgeEn}
              </span>
              <h3>{lang === 'vi' ? season.titleVi : season.titleEn}</h3>
              <p>{lang === 'vi' ? season.descVi : season.descEn}</p>
              <div className="season-treats">
                {lang === 'vi' ? season.treatsVi : season.treatsEn}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
