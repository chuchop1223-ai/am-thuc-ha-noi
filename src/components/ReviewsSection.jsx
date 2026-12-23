import { useMemo, useState } from 'react';
import { MessageSquarePlus, Quote, Star, Trash2, UtensilsCrossed } from 'lucide-react';

const REVIEW_FILTERS = ['all', 'noodles', 'xoi', 'banhmi', 'classics', 'snacks', 'mine'];

function getInitials(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'HN';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function ReviewsSection({
  t,
  lang,
  dishes,
  reviews,
  onAddReview,
  onDeleteReview,
  onOpenDish,
}) {
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);

  const [dishId, setDishId] = useState(dishes[0]?.id || 'pho-bo');
  const [author, setAuthor] = useState('');
  const [role, setRole] = useState('');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [rating, setRating] = useState(5);

  const dishMap = useMemo(
    () => Object.fromEntries(dishes.map((d) => [d.id, d])),
    [dishes]
  );

  const filteredReviews = useMemo(() => {
    if (filter === 'all') return reviews;
    if (filter === 'mine') return reviews.filter((r) => !r.isSample);
    return reviews.filter((r) => r.category === filter);
  }, [reviews, filter]);

  const userReviewCount = useMemo(
    () => reviews.filter((r) => !r.isSample).length,
    [reviews]
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanAuthor = author.trim();
    const cleanTitle = title.trim();
    const cleanBody = body.trim();
    if (!cleanAuthor || !cleanBody) return;

    const dish = dishMap[dishId];
    onAddReview({
      id: `user-${Date.now()}`,
      dishId,
      category: dish?.category || 'classics',
      rating,
      author: cleanAuthor,
      roleVi: role.trim() || 'Thực khách ghé thăm',
      roleEn: role.trim() || 'Visiting food lover',
      seasonVi: 'Chia sẻ mới · Trình duyệt của bạn',
      seasonEn: 'New note · Saved locally',
      titleVi: cleanTitle || (dish ? `Cảm nhận về ${dish.nameVi}` : 'Trải nghiệm ẩm thực Hà Nội'),
      titleEn: cleanTitle || (dish ? `Thoughts on ${dish.nameEn}` : 'Hanoi tasting note'),
      bodyVi: cleanBody,
      bodyEn: cleanBody,
      isSample: false,
    });

    setAuthor('');
    setRole('');
    setTitle('');
    setBody('');
    setRating(5);
    setFilter('all');
    setShowForm(false);
  };

  return (
    <section id="reviews" className="reviews-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-kicker">{t.reviewsKicker}</span>
          <h2 className="section-title">{t.reviewsTitle}</h2>
          <div className="heritage-divider" aria-hidden="true">
            <span>❖</span>
          </div>
          <p className="section-desc">{t.reviewsDesc}</p>
          <p className="reviews-disclaimer">{t.reviewsDisclaimer}</p>
        </div>

        <div className="reviews-toolbar">
          <div className="reviews-filter-row" role="tablist" aria-label={t.reviewsTitle}>
            {REVIEW_FILTERS.map((key) => {
              const label =
                key === 'all'
                  ? t.reviewsFilterAll
                  : key === 'mine'
                    ? `${t.reviewsFilterMine} (${userReviewCount})`
                    : t.categories[key];
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={filter === key}
                  className={`meal-pill ${filter === key ? 'active' : ''}`}
                  onClick={() => setFilter(key)}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="btn-primary"
            style={{ padding: '0.62rem 1.2rem', fontSize: '0.88rem' }}
            onClick={() => setShowForm((prev) => !prev)}
          >
            <MessageSquarePlus size={16} />
            <span>{showForm ? t.reviewCancelBtn : t.reviewWriteBtn}</span>
          </button>
        </div>

        {showForm && (
          <form className="review-form-card" onSubmit={handleSubmit}>
            <h3 className="review-form-title">{t.reviewFormHeading}</h3>
            <div className="review-form-grid">
              <label className="form-field">
                <span>{t.reviewDishLabel}</span>
                <select
                  value={dishId}
                  onChange={(e) => setDishId(e.target.value)}
                  className="form-control"
                >
                  {dishes.map((d) => (
                    <option key={d.id} value={d.id}>
                      {lang === 'vi' ? d.nameVi : d.nameEn}
                    </option>
                  ))}
                </select>
              </label>

              <label className="form-field">
                <span>{t.reviewAuthorLabel}</span>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={t.reviewAuthorPlaceholder}
                  className="form-control"
                  maxLength={60}
                />
              </label>

              <label className="form-field">
                <span>{t.reviewRoleLabel}</span>
                <input
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder={t.reviewRolePlaceholder}
                  className="form-control"
                  maxLength={60}
                />
              </label>

              <div className="form-field">
                <span>{t.reviewRatingLabel}</span>
                <div className="star-picker" role="group" aria-label={t.reviewRatingLabel}>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`star-btn ${num <= rating ? 'active' : ''}`}
                      onClick={() => setRating(num)}
                      aria-label={`${num}/5`}
                    >
                      <Star
                        size={18}
                        fill={num <= rating ? 'currentColor' : 'none'}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <label className="form-field" style={{ marginTop: '0.85rem' }}>
              <span>{t.reviewTitleLabel}</span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t.reviewTitlePlaceholder}
                className="form-control"
                maxLength={100}
              />
            </label>

            <label className="form-field" style={{ marginTop: '0.85rem' }}>
              <span>{t.reviewBodyLabel}</span>
              <textarea
                required
                rows={3}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder={t.reviewBodyPlaceholder}
                className="form-control"
                maxLength={600}
              />
            </label>

            <div className="review-form-actions">
              <button
                type="button"
                className="btn-outline-sm"
                onClick={() => setShowForm(false)}
              >
                {t.reviewCancelBtn}
              </button>
              <button type="submit" className="btn-primary" style={{ padding: '0.62rem 1.35rem', fontSize: '0.9rem' }}>
                {t.reviewSubmitBtn}
              </button>
            </div>
          </form>
        )}

        {filteredReviews.length === 0 ? (
          <div className="empty-state">
            <p style={{ margin: '0 0 0.85rem', color: 'var(--ink-secondary)' }}>
              {t.reviewsEmpty}
            </p>
            <button
              type="button"
              className="btn-outline-sm"
              onClick={() => setFilter('all')}
            >
              {t.reviewsFilterAll}
            </button>
          </div>
        ) : (
          <div className="reviews-grid">
            {filteredReviews.map((review) => {
              const dish = dishMap[review.dishId];
              const reviewTitle = lang === 'vi' ? review.titleVi : review.titleEn;
              const reviewBody = lang === 'vi' ? review.bodyVi : review.bodyEn;
              const reviewRole = lang === 'vi' ? review.roleVi : review.roleEn;
              const reviewSeason = lang === 'vi' ? review.seasonVi : review.seasonEn;

              return (
                <article key={review.id} className={`review-card ${!review.isSample ? 'user-entry' : ''}`}>
                  <div className="review-card-top">
                    <div className="review-stars" aria-label={`${review.rating}/5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          fill={n <= review.rating ? 'currentColor' : 'none'}
                        />
                      ))}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                      <span className={`review-badge ${review.isSample ? 'sample' : 'user'}`}>
                        {review.isSample ? t.reviewSampleBadge : t.reviewUserBadge}
                      </span>
                      {!review.isSample && (
                        <button
                          type="button"
                          className="review-delete-btn"
                          onClick={() => onDeleteReview(review.id)}
                          aria-label={t.reviewDeleteBtn}
                          title={t.reviewDeleteBtn}
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="review-quote-mark" aria-hidden="true">
                    <Quote size={20} />
                  </div>

                  <h3 className="review-title">{reviewTitle}</h3>
                  <p className="review-body">{reviewBody}</p>

                  {dish && (
                    <button
                      type="button"
                      className="review-dish-link"
                      onClick={() => onOpenDish(dish)}
                    >
                      <img src={dish.image} alt="" className="review-dish-thumb" />
                      <span>{lang === 'vi' ? dish.nameVi : dish.nameEn}</span>
                      <UtensilsCrossed size={12} style={{ marginLeft: 'auto', opacity: 0.7 }} />
                    </button>
                  )}

                  <div className="review-author-row">
                    <div className="review-avatar" aria-hidden="true">
                      {getInitials(review.author)}
                    </div>
                    <div>
                      <strong className="review-author-name">{review.author}</strong>
                      <span className="review-author-meta">
                        {reviewRole} · {reviewSeason}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
