import { Copy, Heart, Plus, Trash2, X } from 'lucide-react';
import { tourPresets } from '../data/presets';

const SLOTS = ['morning', 'lunch', 'afternoon', 'evening'];

function formatCurrencyVnd(amount) {
  return `${amount.toLocaleString('vi-VN')}đ`;
}

export default function FoodTourDrawer({
  isOpen,
  activeTab,
  onChangeTab,
  onClose,
  t,
  lang,
  dishes,
  favorites,
  tourItems,
  onToggleFavorite,
  onAddOrMoveTour,
  onRemoveFromTour,
  onUpdateNote,
  onApplyPreset,
  onClearTour,
  onCopyToast,
  onOpenDish,
}) {
  if (!isOpen) return null;

  const dishMap = Object.fromEntries(dishes.map((d) => [d.id, d]));
  const favoriteDishes = favorites.map((id) => dishMap[id]).filter(Boolean);

  const estimatedBudget = tourItems.reduce((sum, item) => {
    const dish = dishMap[item.dishId];
    return sum + (dish ? dish.avgPrice : 0);
  }, 0);

  const handleCopyItinerary = async () => {
    const lines = [
      lang === 'vi'
        ? '=== LỊCH TRÌNH FOOD TOUR HÀ NỘI ==='
        : '=== HANOI FOOD TOUR ITINERARY ===',
    ];

    SLOTS.forEach((slot) => {
      const slotItems = tourItems.filter((item) => item.slot === slot);
      if (slotItems.length === 0) return;
      lines.push(`\n[${t.meals[slot].toUpperCase()}]`);
      slotItems.forEach((item, index) => {
        const dish = dishMap[item.dishId];
        if (!dish) return;
        const name = lang === 'vi' ? dish.nameVi : dish.nameEn;
        const spot = dish.eateries[0];
        lines.push(`${index + 1}. ${name} (${dish.priceLabel})`);
        if (spot) lines.push(`   - ${spot.name}: ${spot.address}`);
        if (item.note) lines.push(`   - ${item.note}`);
      });
    });

    lines.push(
      `\n${t.totalStops}: ${tourItems.length} | ${t.estimatedBudget}: ~${formatCurrencyVnd(estimatedBudget)}`
    );

    const text = lines.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      onCopyToast(t.copiedItinerary);
    } catch {
      onCopyToast(t.copiedItinerary);
    }
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t.drawerTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside className="drawer-panel">
        <div className="drawer-header">
          <div>
            <h3>{t.drawerTitle}</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-on-dark-muted)' }}>
              {t.brandSubtitle}
            </span>
          </div>
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onClose}
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-tabs">
          <button
            type="button"
            className={`drawer-tab ${activeTab === 'tour' ? 'active' : ''}`}
            onClick={() => onChangeTab('tour')}
          >
            {t.drawerTabTour} ({tourItems.length})
          </button>
          <button
            type="button"
            className={`drawer-tab ${activeTab === 'favorites' ? 'active' : ''}`}
            onClick={() => onChangeTab('favorites')}
          >
            {t.drawerTabFavorites} ({favoriteDishes.length})
          </button>
        </div>

        <div className="drawer-content">
          {activeTab === 'tour' ? (
            <>
              <div className="preset-box">
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                  {t.presetsLabel}
                </span>
                <div className="preset-buttons">
                  <button
                    type="button"
                    className="btn-outline-sm"
                    onClick={() => onApplyPreset(tourPresets[0], lang)}
                  >
                    {t.presetOneDay}
                  </button>
                  <button
                    type="button"
                    className="btn-outline-sm"
                    onClick={() => onApplyPreset(tourPresets[1], lang)}
                  >
                    {t.presetAfternoon}
                  </button>
                  <button
                    type="button"
                    className="btn-outline-sm"
                    onClick={() => onApplyPreset(tourPresets[2], lang)}
                  >
                    {t.presetWinterWarmth}
                  </button>
                  <button
                    type="button"
                    className="btn-outline-sm"
                    onClick={() => onApplyPreset(tourPresets[3], lang)}
                  >
                    {t.presetBanhMiSnacks}
                  </button>
                  {tourItems.length > 0 && (
                    <button
                      type="button"
                      className="btn-outline-sm"
                      style={{ color: 'var(--accent-terracotta)' }}
                      onClick={onClearTour}
                    >
                      <Trash2 size={13} />
                      <span>{t.clearTour}</span>
                    </button>
                  )}
                </div>
              </div>

              {tourItems.length === 0 ? (
                <div className="empty-state">
                  <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t.emptyTour}</p>
                </div>
              ) : (
                SLOTS.map((slot) => {
                  const slotItems = tourItems.filter((item) => item.slot === slot);
                  if (slotItems.length === 0) return null;

                  return (
                    <div key={slot} className="tour-slot-block">
                      <div className="tour-slot-header">
                        <span>{t.meals[slot]}</span>
                        <span>{slotItems.length}</span>
                      </div>

                      {slotItems.map((item) => {
                        const dish = dishMap[item.dishId];
                        if (!dish) return null;
                        const name = lang === 'vi' ? dish.nameVi : dish.nameEn;

                        return (
                          <div key={item.dishId} className="tour-item">
                            <img
                              src={dish.image}
                              alt={name}
                              className="tour-thumb"
                              onClick={() => onOpenDish(dish)}
                              style={{ cursor: 'pointer' }}
                            />
                            <div>
                              <strong
                                style={{ fontSize: '0.94rem', cursor: 'pointer' }}
                                onClick={() => onOpenDish(dish)}
                              >
                                {name}
                              </strong>
                              <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                                {dish.eateries[0]?.name} · {dish.priceLabel}
                              </div>

                              <div style={{ marginTop: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
                                  {t.moveSlotLabel}
                                </span>
                                <select
                                  value={item.slot}
                                  onChange={(e) => onAddOrMoveTour(item.dishId, e.target.value)}
                                  style={{
                                    fontSize: '0.76rem',
                                    padding: '0.15rem 0.4rem',
                                    borderRadius: 6,
                                    border: '1px solid var(--border-vintage)',
                                    background: 'var(--bg-paper-elevated)',
                                  }}
                                >
                                  {SLOTS.map((s) => (
                                    <option key={s} value={s}>
                                      {t.meals[s]}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              <input
                                type="text"
                                className="tour-note-input"
                                value={item.note || ''}
                                onChange={(e) => onUpdateNote(item.dishId, e.target.value)}
                                placeholder={t.notePlaceholder}
                              />
                            </div>

                            <button
                              type="button"
                              className="btn-outline-sm"
                              style={{ padding: '0.35rem', color: 'var(--accent-terracotta)' }}
                              onClick={() => onRemoveFromTour(item.dishId)}
                              aria-label={t.removeItem}
                              title={t.removeItem}
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </>
          ) : favoriteDishes.length === 0 ? (
            <div className="empty-state">
              <p style={{ margin: 0, color: 'var(--ink-secondary)' }}>{t.emptyFavorites}</p>
            </div>
          ) : (
            favoriteDishes.map((dish) => {
              const name = lang === 'vi' ? dish.nameVi : dish.nameEn;
              const inTour = tourItems.some((item) => item.dishId === dish.id);

              return (
                <div
                  key={dish.id}
                  className="tour-slot-block"
                  style={{ padding: '0.85rem', display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: '0.85rem', alignItems: 'center' }}
                >
                  <img
                    src={dish.image}
                    alt={name}
                    className="tour-thumb"
                    style={{ width: 64, height: 64, cursor: 'pointer' }}
                    onClick={() => onOpenDish(dish)}
                  />
                  <div>
                    <strong style={{ cursor: 'pointer' }} onClick={() => onOpenDish(dish)}>
                      {name}
                    </strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                      {dish.priceLabel} · {lang === 'vi' ? dish.districtVi : dish.districtEn}
                    </div>
                    <div style={{ marginTop: '0.45rem', display: 'flex', gap: '0.45rem' }}>
                      <button
                        type="button"
                        className={`btn-tour-sm ${inTour ? 'in-tour' : ''}`}
                        onClick={() => onAddOrMoveTour(dish.id, dish.bestMeals[0])}
                      >
                        <Plus size={13} />
                        <span>{inTour ? t.inTour : t.addSlotBtn}</span>
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-outline-sm"
                    onClick={() => onToggleFavorite(dish.id)}
                    aria-label={t.savedFavorite}
                  >
                    <Heart size={15} fill="var(--accent-terracotta)" color="var(--accent-terracotta)" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {activeTab === 'tour' && tourItems.length > 0 && (
          <div className="drawer-footer">
            <div className="tour-summary-bar">
              <span>
                {t.totalStops}: <strong>{tourItems.length}</strong>
              </span>
              <span>
                {t.estimatedBudget}: <strong>~{formatCurrencyVnd(estimatedBudget)}</strong>
              </span>
            </div>
            <button type="button" className="btn-primary" style={{ justifyContent: 'center' }} onClick={handleCopyItinerary}>
              <Copy size={16} />
              <span>{t.copyItinerary}</span>
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
