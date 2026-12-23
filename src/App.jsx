import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { dishes } from './data/dishes';
import { sampleReviews } from './data/reviews';
import { translations } from './data/translations';
import Header from './components/Header';
import Hero from './components/Hero';
import DishCard from './components/DishCard';
import DishModal from './components/DishModal';
import SeasonalCorner from './components/SeasonalCorner';
import ReviewsSection from './components/ReviewsSection';
import FoodTourDrawer from './components/FoodTourDrawer';
import Footer from './components/Footer';

const STORAGE_KEYS = {
  lang: 'hn_food_lang',
  favorites: 'hn_food_favorites',
  tour: 'hn_food_tour',
  reviews: 'hn_food_reviews',
};

const CATEGORIES = ['all', 'noodles', 'banhmi', 'xoi', 'classics', 'snacks'];
const MEAL_FILTERS = ['all', 'morning', 'lunch', 'afternoon', 'evening'];

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [lang, setLang] = useState(() => readStorage(STORAGE_KEYS.lang, 'vi'));
  const [favorites, setFavorites] = useState(() => readStorage(STORAGE_KEYS.favorites, ['pho-bo', 'ca-phe-trung']));
  const [tourItems, setTourItems] = useState(() =>
    readStorage(STORAGE_KEYS.tour, [
      { dishId: 'pho-bo', slot: 'morning', note: '' },
      { dishId: 'bun-cha', slot: 'lunch', note: '' },
    ])
  );
  const [userReviews, setUserReviews] = useState(() => readStorage(STORAGE_KEYS.reviews, []));

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMeal, setSelectedMeal] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDish, setActiveDish] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState('tour');
  const [toastMsg, setToastMsg] = useState('');

  const t = translations[lang];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(lang));
      document.documentElement.lang = lang;
    } catch {
      // Ignore storage write failure
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // Ignore storage write failure
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tour, JSON.stringify(tourItems));
    } catch {
      // Ignore storage write failure
    }
  }, [tourItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(userReviews));
    } catch {
      // Ignore storage write failure
    }
  }, [userReviews]);

  const allReviews = useMemo(() => [...userReviews, ...sampleReviews], [userReviews]);

  const handleAddReview = (newReview) => {
    setUserReviews((prev) => [newReview, ...prev]);
    showToast(t.reviewSavedToast);
  };

  const handleDeleteReview = (reviewId) => {
    setUserReviews((prev) => prev.filter((item) => item.id !== reviewId));
  };

  const showToast = (msg) => {
    setToastMsg(msg);
  };

  useEffect(() => {
    if (!toastMsg) return undefined;
    const timer = setTimeout(() => setToastMsg(''), 2500);
    return () => clearTimeout(timer);
  }, [toastMsg]);

  const categoryCounts = useMemo(() => {
    const counts = { all: dishes.length, noodles: 0, banhmi: 0, xoi: 0, classics: 0, snacks: 0 };
    dishes.forEach((d) => {
      if (counts[d.category] !== undefined) counts[d.category] += 1;
    });
    return counts;
  }, []);

  const totalSpots = useMemo(
    () => dishes.reduce((sum, dish) => sum + dish.eateries.length, 0),
    []
  );

  const filteredDishes = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery.trim());

    return dishes.filter((dish) => {
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) return false;
      if (selectedMeal !== 'all' && !dish.bestMeals.includes(selectedMeal)) return false;

      if (!normalizedQuery) return true;

      const searchable = [
        dish.nameVi,
        dish.nameEn,
        dish.districtVi,
        dish.districtEn,
        dish.summaryVi,
        dish.summaryEn,
        ...dish.ingredientsVi,
        ...dish.ingredientsEn,
        ...dish.tagsVi,
        ...dish.tagsEn,
        ...dish.eateries.map((e) => `${e.name} ${e.address}`),
      ]
        .map(normalizeText)
        .join(' ');

      return searchable.includes(normalizedQuery);
    });
  }, [selectedCategory, selectedMeal, searchQuery]);

  const handleToggleFavorite = (dishId) => {
    setFavorites((prev) =>
      prev.includes(dishId) ? prev.filter((id) => id !== dishId) : [...prev, dishId]
    );
  };

  const handleToggleTour = (dishId, defaultSlot) => {
    setTourItems((prev) => {
      const exists = prev.some((item) => item.dishId === dishId);
      if (exists) {
        return prev.filter((item) => item.dishId !== dishId);
      }
      return [...prev, { dishId, slot: defaultSlot || 'morning', note: '' }];
    });
  };

  const handleAddOrMoveTour = (dishId, slot) => {
    setTourItems((prev) => {
      const exists = prev.some((item) => item.dishId === dishId);
      if (exists) {
        return prev.map((item) => (item.dishId === dishId ? { ...item, slot } : item));
      }
      return [...prev, { dishId, slot, note: '' }];
    });
  };

  const handleRemoveFromTour = (dishId) => {
    setTourItems((prev) => prev.filter((item) => item.dishId !== dishId));
  };

  const handleUpdateNote = (dishId, note) => {
    setTourItems((prev) =>
      prev.map((item) => (item.dishId === dishId ? { ...item, note } : item))
    );
  };

  const handleApplyPreset = (preset, currentLang) => {
    setTourItems(
      preset.items.map((item) => ({
        dishId: item.dishId,
        slot: item.slot,
        note: currentLang === 'vi' ? item.noteVi : item.noteEn,
      }))
    );
  };

  const handleOpenDrawer = (tab = 'tour') => {
    setDrawerTab(tab);
    setDrawerOpen(true);
  };

  const activeDishTourSlot = activeDish
    ? tourItems.find((item) => item.dishId === activeDish.id)?.slot || null
    : null;

  return (
    <div>
      <Header
        t={t}
        lang={lang}
        onToggleLang={setLang}
        tourCount={tourItems.length}
        favoritesCount={favorites.length}
        onOpenDrawer={handleOpenDrawer}
      />

      <main>
        <Hero
          t={t}
          totalDishes={dishes.length}
          totalSpots={totalSpots}
          onOpenTour={() => handleOpenDrawer('tour')}
        />

        <section id="catalog" className="catalog-section">
          <div className="container">
            <div className="section-heading">
              <span className="section-kicker">{t.catalogKicker}</span>
              <h2 className="section-title">{t.catalogTitle}</h2>
              <div className="heritage-divider" aria-hidden="true">
                <span>❖</span>
              </div>
              <p className="section-desc">{t.catalogDesc}</p>
            </div>

            <div className="controls-panel">
              <div className="controls-top">
                <div className="search-box">
                  <Search size={17} className="search-icon" aria-hidden="true" />
                  <input
                    type="search"
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    aria-label={t.searchPlaceholder}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      className="search-clear"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.clearSearch}
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>

                <div className="mealtime-filter" role="group" aria-label="Meal time filter">
                  {MEAL_FILTERS.map((meal) => (
                    <button
                      key={meal}
                      type="button"
                      className={`meal-pill ${selectedMeal === meal ? 'active' : ''}`}
                      onClick={() => setSelectedMeal(meal)}
                    >
                      {meal === 'all' ? t.allMeals : t.meals[meal]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="category-tabs" role="tablist" aria-label="Dish categories">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    className={`category-tab ${selectedCategory === category ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category)}
                  >
                    <span>{t.categories[category]}</span>
                    <span className="tab-count">{categoryCounts[category]}</span>
                  </button>
                ))}
              </div>
            </div>

            {filteredDishes.length === 0 ? (
              <div className="empty-state">
                <h3 style={{ margin: '0 0 0.45rem', fontFamily: 'var(--font-display)' }}>
                  {t.emptyTitle}
                </h3>
                <p style={{ margin: '0 0 1rem', color: 'var(--ink-secondary)' }}>{t.emptyDesc}</p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedMeal('all');
                    setSearchQuery('');
                  }}
                >
                  {t.resetFilters}
                </button>
              </div>
            ) : (
              <div className="dish-grid">
                {filteredDishes.map((dish) => (
                  <DishCard
                    key={dish.id}
                    dish={dish}
                    lang={lang}
                    t={t}
                    isFavorite={favorites.includes(dish.id)}
                    inTour={tourItems.some((item) => item.dishId === dish.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onToggleTour={handleToggleTour}
                    onSelectDish={setActiveDish}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        <SeasonalCorner t={t} lang={lang} />

        <ReviewsSection
          t={t}
          lang={lang}
          dishes={dishes}
          reviews={allReviews}
          onAddReview={handleAddReview}
          onDeleteReview={handleDeleteReview}
          onOpenDish={setActiveDish}
        />
      </main>

      <Footer
        t={t}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
        }}
      />

      <DishModal
        dish={activeDish}
        lang={lang}
        t={t}
        isFavorite={activeDish ? favorites.includes(activeDish.id) : false}
        tourSlot={activeDishTourSlot}
        reviews={activeDish ? allReviews.filter((r) => r.dishId === activeDish.id) : []}
        onClose={() => setActiveDish(null)}
        onToggleFavorite={handleToggleFavorite}
        onSetTourSlot={handleAddOrMoveTour}
        onCopyToast={showToast}
      />

      <FoodTourDrawer
        isOpen={drawerOpen}
        activeTab={drawerTab}
        onChangeTab={setDrawerTab}
        onClose={() => setDrawerOpen(false)}
        t={t}
        lang={lang}
        dishes={dishes}
        favorites={favorites}
        tourItems={tourItems}
        onToggleFavorite={handleToggleFavorite}
        onAddOrMoveTour={handleAddOrMoveTour}
        onRemoveFromTour={handleRemoveFromTour}
        onUpdateNote={handleUpdateNote}
        onApplyPreset={handleApplyPreset}
        onClearTour={() => setTourItems([])}
        onCopyToast={showToast}
        onOpenDish={(dish) => {
          setDrawerOpen(false);
          setActiveDish(dish);
        }}
      />

      {toastMsg && (
        <div className="toast-banner" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </div>
  );
}
