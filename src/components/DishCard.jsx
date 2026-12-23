import { Check, Clock, Heart, MapPin, Plus } from 'lucide-react';

export default function DishCard({
  dish,
  lang,
  t,
  isFavorite,
  inTour,
  onToggleFavorite,
  onToggleTour,
  onSelectDish,
}) {
  const title = lang === 'vi' ? dish.nameVi : dish.nameEn;
  const subtitle = lang === 'vi' ? dish.nameEn : dish.nameVi;
  const summary = lang === 'vi' ? dish.summaryVi : dish.summaryEn;
  const tags = lang === 'vi' ? dish.tagsVi : dish.tagsEn;
  const district = lang === 'vi' ? dish.districtVi : dish.districtEn;

  return (
    <article className="dish-card">
      <div className="dish-media">
        <img
          src={dish.image}
          alt={title}
          loading="lazy"
          onClick={() => onSelectDish(dish)}
          style={{ cursor: 'pointer' }}
        />
        <div className="dish-media-badges">
          <span className="dish-category-badge">{t.categories[dish.category]}</span>
          <button
            type="button"
            className={`icon-circle-btn ${isFavorite ? 'saved' : ''}`}
            onClick={() => onToggleFavorite(dish.id)}
            aria-label={isFavorite ? t.savedFavorite : t.saveFavorite}
            title={isFavorite ? t.savedFavorite : t.saveFavorite}
          >
            <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="dish-body">
        <div className="dish-meta-row">
          <span className="dish-district">
            <MapPin size={13} />
            {district}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={13} />
            {dish.bestMeals.map((m) => t.meals[m]).join(' · ')}
          </span>
        </div>

        <h3
          className="dish-title"
          onClick={() => onSelectDish(dish)}
          style={{ cursor: 'pointer' }}
        >
          {title}
        </h3>
        <p className="dish-subtitle">{subtitle}</p>
        <p className="dish-summary">{summary}</p>

        <div className="dish-tags">
          {tags.map((tag) => (
            <span key={tag} className="flavor-tag">
              {tag}
            </span>
          ))}
        </div>

        <div className="dish-footer">
          <span className="dish-price">{dish.priceLabel}</span>
          <div className="dish-actions">
            <button
              type="button"
              className="btn-outline-sm"
              onClick={() => onSelectDish(dish)}
            >
              {t.viewDetails}
            </button>
            <button
              type="button"
              className={`btn-tour-sm ${inTour ? 'in-tour' : ''}`}
              onClick={() => onToggleTour(dish.id, dish.bestMeals[0])}
            >
              {inTour ? <Check size={14} /> : <Plus size={14} />}
              <span>{inTour ? t.inTour : t.addToTour}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
