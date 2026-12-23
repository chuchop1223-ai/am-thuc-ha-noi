import { useEffect } from 'react';
import {
  BookOpen,
  ChefHat,
  Clock,
  Copy,
  ExternalLink,
  Heart,
  MapPin,
  Quote,
  Sparkles,
  Star,
  Utensils,
  X,
} from 'lucide-react';
import { dishPreparations } from '../data/preparations';

const MEAL_SLOTS = ['morning', 'lunch', 'afternoon', 'evening'];

export default function DishModal({
  dish,
  lang,
  t,
  isFavorite,
  tourSlot,
  reviews = [],
  onClose,
  onToggleFavorite,
  onSetTourSlot,
  onCopyToast,
}) {
  useEffect(() => {
    if (!dish) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const title = lang === 'vi' ? dish.nameVi : dish.nameEn;
  const subtitle = lang === 'vi' ? dish.nameEn : dish.nameVi;
  const story = lang === 'vi' ? dish.storyVi : dish.storyEn;
  const ingredients = lang === 'vi' ? dish.ingredientsVi : dish.ingredientsEn;
  const tip = lang === 'vi' ? dish.tipVi : dish.tipEn;
  const district = lang === 'vi' ? dish.districtVi : dish.districtEn;
  const prep = dishPreparations[dish.id] || null;
  const prepSteps = prep ? (lang === 'vi' ? prep.stepsVi : prep.stepsEn) : [];

  const handleCopyAddress = async (address) => {
    try {
      await navigator.clipboard.writeText(address);
      onCopyToast(t.copiedAddress);
    } catch {
      onCopyToast(address);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        <div className="modal-hero">
          <div className="modal-image-box">
            <img src={dish.image} alt={title} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              <span className="heritage-seal">{t.categories[dish.category]}</span>
              <span className="dish-district" style={{ fontSize: '0.84rem' }}>
                <MapPin size={14} />
                {district}
              </span>
            </div>

            <div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)',
                  lineHeight: 1.15,
                }}
              >
                {title}
              </h2>
              <p
                style={{
                  margin: '0.25rem 0 0',
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  color: 'var(--ink-muted)',
                }}
              >
                {subtitle} · {dish.priceLabel}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', alignItems: 'center' }}>
              <button
                type="button"
                className="btn-outline-sm"
                onClick={() => onToggleFavorite(dish.id)}
              >
                <Heart
                  size={15}
                  fill={isFavorite ? 'var(--accent-terracotta)' : 'none'}
                  color={isFavorite ? 'var(--accent-terracotta)' : 'currentColor'}
                />
                <span>{isFavorite ? t.savedFavorite : t.saveFavorite}</span>
              </button>
            </div>

            <div className="info-panel" style={{ padding: '0.9rem 1rem', marginTop: 'auto' }}>
              <p style={{ margin: '0 0 0.55rem', fontSize: '0.84rem', fontWeight: 700 }}>
                {t.modalScheduleTitle}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {MEAL_SLOTS.map((slot) => {
                  const active = tourSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      className={`meal-pill ${active ? 'active' : ''}`}
                      onClick={() => onSetTourSlot(dish.id, slot)}
                    >
                      {t.meals[slot]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="info-panel">
            <h4>
              <BookOpen size={17} color="var(--accent-terracotta)" />
              {t.modalStoryTitle}
            </h4>
            <p style={{ margin: 0, color: 'var(--ink-secondary)', fontFamily: 'var(--font-serif)' }}>
              {story}
            </p>
          </div>

          <div className="modal-two-col">
            <div className="info-panel">
              <h4>
                <Sparkles size={17} color="var(--accent-mustard)" />
                {t.modalFlavorTitle}
              </h4>
              <div className="flavor-bars">
                {Object.entries(dish.flavorProfile).map(([key, score]) => (
                  <div key={key} className="flavor-row">
                    <span>{t.flavorLabels[key]}</span>
                    <div className="flavor-track">
                      <div className="flavor-fill" style={{ width: `${score * 20}%` }} />
                    </div>
                    <strong style={{ textAlign: 'right' }}>{score}/5</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className="info-panel">
              <h4>
                <Utensils size={17} color="var(--accent-com)" />
                {t.modalIngredientsTitle}
              </h4>
              <div className="ingredient-list">
                {ingredients.map((item) => (
                  <span key={item} className="ingredient-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="tip-callout">
            <strong style={{ display: 'block', marginBottom: '0.25rem' }}>
              {t.modalTipTitle}
            </strong>
            <span>{tip}</span>
          </div>

          {prep && prepSteps.length > 0 && (
            <div className="info-panel prep-panel">
              <h4>
                <ChefHat size={18} color="var(--accent-terracotta)" />
                {t.modalPrepTitle}
              </h4>
              <div className="prep-meta-row">
                <span className="prep-pill">
                  <Clock size={12} />
                  {t.modalPrepTimeLabel}: {lang === 'vi' ? prep.prepTimeVi : prep.prepTimeEn}
                </span>
                <span className="prep-pill heritage">
                  <MapPin size={12} />
                  {lang === 'vi' ? prep.heritageVi : prep.heritageEn}
                </span>
              </div>
              <ol className="prep-steps-list">
                {prepSteps.map((step, index) => {
                  const sepIndex = step.indexOf(': ');
                  const heading = sepIndex > 0 ? step.slice(0, sepIndex) : '';
                  const detail = sepIndex > 0 ? step.slice(sepIndex + 2) : step;
                  return (
                    <li key={step} className="prep-step-item">
                      <span className="prep-step-num" aria-hidden="true">
                        {index + 1}
                      </span>
                      <p className="prep-step-text">
                        {heading ? (
                          <>
                            <strong>{heading}: </strong>
                            {detail}
                          </>
                        ) : (
                          step
                        )}
                      </p>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}

          <div>
            <h4
              style={{
                margin: '0 0 0.85rem',
                fontFamily: 'var(--font-display)',
                fontSize: '1.22rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <MapPin size={18} color="var(--accent-terracotta)" />
              {t.modalEateriesTitle}
            </h4>
            <div className="eateries-list">
              {dish.eateries.map((spot) => (
                <div key={spot.name} className="eatery-card">
                  <h5>{spot.name}</h5>
                  <div className="eatery-meta">
                    <MapPin size={14} style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{spot.address}</span>
                  </div>
                  <div className="eatery-meta">
                    <Clock size={14} style={{ flexShrink: 0, marginTop: 3 }} />
                    <span>{spot.hours}</span>
                  </div>
                  <p style={{ margin: '0.25rem 0', fontSize: '0.83rem', color: 'var(--ink-secondary)' }}>
                    {lang === 'vi' ? spot.noteVi : spot.noteEn}
                  </p>
                  <div className="eatery-actions">
                    <button
                      type="button"
                      className="btn-outline-sm"
                      onClick={() => handleCopyAddress(`${spot.name} - ${spot.address}`)}
                    >
                      <Copy size={13} />
                      <span>{t.copyAddress}</span>
                    </button>
                    <a
                      className="btn-outline-sm"
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${spot.name} ${spot.address}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={13} />
                      <span>{t.openMaps}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {reviews.length > 0 && (
            <div>
              <h4
                style={{
                  margin: '0 0 0.85rem',
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.22rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Quote size={18} color="var(--accent-mustard)" />
                {t.modalReviewsTitle}
              </h4>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {reviews.map((rev) => (
                  <div key={rev.id} className="modal-review-item">
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <strong style={{ fontSize: '0.9rem' }}>
                        {lang === 'vi' ? rev.titleVi : rev.titleEn}
                      </strong>
                      <span className="review-stars" aria-label={`${rev.rating}/5`}>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star key={n} size={12} fill={n <= rev.rating ? 'currentColor' : 'none'} />
                        ))}
                      </span>
                    </div>
                    <p>{lang === 'vi' ? rev.bodyVi : rev.bodyEn}</p>
                    <div style={{ marginTop: '0.45rem', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                      — <strong>{rev.author}</strong> · {lang === 'vi' ? rev.roleVi : rev.roleEn}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
