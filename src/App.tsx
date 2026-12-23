import { useEffect, useMemo, useState } from 'react';
import { Info, Search, X } from 'lucide-react';
import {
  DEFAULT_RESTAURANT,
  DIETARY_LABELS,
  HERO_IMAGE,
  INITIAL_MENU_ITEMS,
  MENU_CATEGORIES,
} from '@/src/data/menuData';
import type {
  CategoryId,
  DietaryTag,
  Language,
  MenuItem,
} from '@/src/types/menu';
import { formatPrice } from '@/src/utils/format';
import { DishImage } from '@/src/components/DishImage';
import { DishModal } from '@/src/components/DishModal';
import { AllergensModal } from '@/src/components/AllergensModal';

const STORAGE_KEYS = {
  lang: 'da_adolfo_lang_v1',
} as const;

const DIETARY_OPTIONS: Array<{ id: 'all' | DietaryTag; label: { it: string; en: string } }> = [
  { id: 'all', label: { it: 'Tutti', en: 'All' } },
  { id: 'vegetariano', label: DIETARY_LABELS.vegetariano },
  { id: 'vegano', label: DIETARY_LABELS.vegano },
  { id: 'piccante', label: DIETARY_LABELS.piccante },
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.lang) === 'en' ? 'en' : 'it';
    } catch {
      return 'it';
    }
  });

  const restaurant = DEFAULT_RESTAURANT;
  const categories = MENU_CATEGORIES;
  const menuItems = INITIAL_MENU_ITEMS;

  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all');
  const [dietaryFilter, setDietaryFilter] = useState<'all' | DietaryTag>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [allergensOpen, setAllergensOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
      document.documentElement.lang = lang;
    } catch {
      // Storage unavailable
    }
  }, [lang]);

  const featuredItems = useMemo(
    () => menuItems.filter((i) => i.featured && i.image).slice(0, 3),
    [menuItems]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredByCategory = useMemo(() => {
    const visibleCategories =
      activeCategory === 'all'
        ? categories
        : categories.filter((c) => c.id === activeCategory);

    return visibleCategories
      .map((cat) => {
        const items = menuItems.filter((item) => {
          if (item.categoryId !== cat.id) return false;
          if (
            dietaryFilter !== 'all' &&
            !(item.dietary ?? []).includes(dietaryFilter)
          ) {
            return false;
          }
          if (normalizedQuery) {
            const haystack = [
              item.name.it,
              item.name.en,
              item.description.it,
              item.description.en,
              item.unit ?? '',
            ]
              .join(' ')
              .toLowerCase();
            if (!haystack.includes(normalizedQuery)) return false;
          }
          return true;
        });
        return { category: cat, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeCategory, categories, dietaryFilter, menuItems, normalizedQuery]);

  const jumpToCategory = (catId: 'all' | CategoryId) => {
    setActiveCategory(catId);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setDietaryFilter('all');
    setSearchQuery('');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#131B26]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E6EC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single wordmark */}
          <a
            href="#top"
            className="font-display text-base sm:text-xl font-medium tracking-tight text-[#16263B] truncate whitespace-nowrap min-w-0"
          >
            {restaurant.name}
          </a>

          {/* Zone 2: 4 concise single-line links */}
          <nav
            aria-label={lang === 'it' ? 'Navigazione principale' : 'Main navigation'}
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#526071]"
          >
            <a
              href="#menu"
              onClick={() => setActiveCategory('all')}
              className="hover:text-[#16263B] hover:underline underline-offset-8 decoration-[#16263B] transition-colors whitespace-nowrap shrink-0"
            >
              Menu
            </a>
            <button
              type="button"
              onClick={() => jumpToCategory('pizze-rosse')}
              className="hover:text-[#16263B] hover:underline underline-offset-8 decoration-[#16263B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'it' ? 'Pizze' : 'Pizzas'}
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory('bibite')}
              className="hover:text-[#16263B] hover:underline underline-offset-8 decoration-[#16263B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {lang === 'it' ? 'Bibite' : 'Drinks'}
            </button>
            <a
              href="#info"
              className="hover:text-[#16263B] hover:underline underline-offset-8 decoration-[#16263B] transition-colors whitespace-nowrap shrink-0"
            >
              Info
            </a>
          </nav>

          {/* Zone 3: Single compact language switcher */}
          <div
            className="inline-flex items-center p-1 bg-[#EEF1F5] rounded-lg shrink-0"
            role="group"
            aria-label={lang === 'it' ? 'Lingua menu' : 'Menu language'}
          >
            <button
              type="button"
              onClick={() => setLang('it')}
              className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'it'
                  ? 'bg-[#16263B] text-white'
                  : 'text-[#526071] hover:text-[#131B26]'
              }`}
            >
              IT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[34px] px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#16263B] text-white'
                  : 'text-[#526071] hover:text-[#131B26]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="text-xs text-[#526071] mb-3">
                {restaurant.tagline[lang]}
                {restaurant.address ? ` · ${restaurant.address}` : ''}
              </div>

              <h1
                className="font-display font-medium text-[#16263B] leading-[1.08] tracking-tight"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                {restaurant.heroTitle[lang]}
              </h1>

              <p className="mt-4 text-[15px] sm:text-base text-[#526071] leading-relaxed max-w-xl">
                {restaurant.heroDescription[lang]}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href="#menu"
                  className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#16263B] hover:bg-[#0F1B2B] text-white text-sm font-medium inline-flex items-center justify-center transition-colors whitespace-nowrap shrink-0"
                >
                  {lang === 'it' ? 'Consulta il menu' : 'Browse menu'}
                </a>
                <button
                  type="button"
                  onClick={() => setAllergensOpen(true)}
                  className="min-h-[46px] px-3 py-2.5 text-sm font-medium text-[#131B26] underline underline-offset-4 decoration-[#E2E6EC] hover:decoration-[#16263B] inline-flex items-center transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {lang === 'it' ? 'Legenda allergeni' : 'Allergen guide'}
                </button>
              </div>

              <div className="mt-8 pt-5 border-t border-[#E2E6EC] flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#526071]">
                <span>
                  {lang === 'it' ? 'Coperto' : 'Cover charge'}{' '}
                  <strong className="font-mono font-medium text-[#131B26] tabular-nums">
                    {formatPrice(restaurant.copertoPrice, lang)}
                  </strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {lang === 'it' ? 'Aggiunte da' : 'Extra toppings from'}{' '}
                  <strong className="font-mono font-medium text-[#131B26] tabular-nums">
                    {formatPrice(restaurant.extrasFromPrice, lang)}
                  </strong>
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="w-full h-full aspect-[4/3] lg:aspect-auto lg:min-h-[380px] rounded-xl overflow-hidden bg-[#EEF1F5]">
                <DishImage
                  src={HERO_IMAGE}
                  alt={
                    lang === 'it'
                      ? 'Pizza Margherita appena sfornata'
                      : 'Freshly baked Margherita pizza'
                  }
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlight Strip (3 real photographed menu items) */}
        {featuredItems.length > 0 && (
          <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {featuredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedDish(item)}
                  className="group flex flex-col h-full text-left bg-white rounded-xl border border-[#E2E6EC] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-full aspect-[4/3] overflow-hidden bg-[#EEF1F5]">
                    <DishImage
                      src={item.image}
                      alt={item.name[lang]}
                      className="w-full h-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1 w-full">
                    <h2 className="text-base font-semibold text-[#131B26] group-hover:text-[#16263B]">
                      {item.name[lang]}
                    </h2>
                    <p className="mt-1 text-xs text-[#526071] leading-relaxed">
                      {item.description[lang]}
                    </p>
                    <div className="mt-auto pt-3 flex items-baseline gap-3 font-mono text-xs text-[#131B26] tabular-nums">
                      {item.priceMaxi !== undefined ? (
                        <>
                          <span>
                            {lang === 'it' ? 'Norm.' : 'Reg.'} {formatPrice(item.price, lang)}
                          </span>
                          <span className="text-[#526071]">·</span>
                          <span>Maxi {formatPrice(item.priceMaxi, lang)}</span>
                        </>
                      ) : (
                        <span>{formatPrice(item.price, lang)}</span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Full Online Menu */}
        <section
          id="menu"
          className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24"
        >
          {/* Classic Navy Header Band inspired by the paper menu */}
          <div className="bg-[#16263B] text-white rounded-t-xl px-5 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-medium tracking-wide">
                {lang === 'it' ? 'Il Menu' : 'Our Menu'}
              </h2>
              <p className="text-xs sm:text-sm text-white/75 mt-1">
                {lang === 'it'
                  ? 'Tocca una voce per leggere ingredienti e allergeni dichiarati.'
                  : 'Tap any item to view ingredients and declared allergens.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setAllergensOpen(true)}
              className="self-start sm:self-auto min-h-[40px] px-3.5 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-xs font-medium text-white inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Info className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'it' ? 'Allergeni (UE)' : 'Allergens (EU)'}</span>
            </button>
          </div>

          <div className="bg-white border-x border-b border-[#E2E6EC] rounded-b-xl px-4 sm:px-8 pb-10">
            {/* Toolbar: Categories + Search + Dietary Filters */}
            <div className="py-5 space-y-4 border-b border-[#E2E6EC]">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => setActiveCategory('all')}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === 'all'
                      ? 'bg-[#16263B] text-white'
                      : 'bg-[#EEF1F5] text-[#526071] hover:text-[#131B26]'
                  }`}
                >
                  {lang === 'it' ? 'Tutto' : 'All'}
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-[#16263B] text-white'
                        : 'bg-[#EEF1F5] text-[#526071] hover:text-[#131B26]'
                    }`}
                  >
                    {cat.label[lang]}
                  </button>
                ))}
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-[#526071] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'it'
                        ? 'Cerca un piatto, una pizza o un ingrediente...'
                        : 'Search a dish, pizza, or ingredient...'
                    }
                    className="w-full min-h-[42px] pl-10 pr-9 py-2 text-sm bg-[#F7F8FA] border border-[#E2E6EC] rounded-lg text-[#131B26] placeholder:text-[#526071]/75 focus:outline-none focus:border-[#16263B]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={lang === 'it' ? 'Cancella ricerca' : 'Clear search'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-[#526071] hover:text-[#131B26] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-1 p-1 bg-[#EEF1F5] rounded-lg overflow-x-auto no-scrollbar">
                  {DIETARY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setDietaryFilter(opt.id)}
                      className={`min-h-[34px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        dietaryFilter === opt.id
                          ? 'bg-white text-[#131B26] shadow-sm'
                          : 'text-[#526071] hover:text-[#131B26]'
                      }`}
                    >
                      {opt.label[lang]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Menu Category Sections */}
            {filteredByCategory.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-display text-xl text-[#131B26]">
                  {lang === 'it'
                    ? 'Nessuna voce corrisponde alla ricerca'
                    : 'No menu items match your filters'}
                </p>
                <p className="mt-2 text-sm text-[#526071]">
                  {lang === 'it'
                    ? 'Prova a cambiare filtro o cercare un altro ingrediente.'
                    : 'Try adjusting your filters or searching another ingredient.'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 min-h-[42px] px-5 py-2 rounded-lg border border-[#E2E6EC] bg-[#F7F8FA] hover:bg-[#EEF1F5] text-sm font-medium text-[#131B26] cursor-pointer"
                >
                  {lang === 'it' ? 'Azzera filtri' : 'Reset filters'}
                </button>
              </div>
            ) : (
              <div className="divide-y divide-[#E2E6EC]">
                {filteredByCategory.map(({ category, items }) => (
                  <div key={category.id} className="py-8 sm:py-10">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
                      <div>
                        <h3 className="font-display text-2xl font-medium text-[#16263B]">
                          {category.label[lang]}
                        </h3>
                        <p className="text-xs text-[#526071] mt-1">
                          {category.subtitle[lang]}
                        </p>
                      </div>

                      {category.hasDualPrice && (
                        <div className="hidden sm:grid grid-cols-2 gap-4 w-[160px] text-right font-mono text-[11px] font-medium text-[#526071] tracking-wide shrink-0">
                          <span>{lang === 'it' ? 'NORMALE' : 'REGULAR'}</span>
                          <span>MAXI</span>
                        </div>
                      )}
                    </div>

                    {category.hasDualPrice && (
                      <div className="sm:hidden grid grid-cols-[1fr_64px_64px] gap-2 pb-2 mb-2 border-b border-[#E2E6EC] font-mono text-[11px] font-medium text-[#526071] text-right">
                        <span className="text-left">
                          {lang === 'it' ? 'Pizza' : 'Pizza'}
                        </span>
                        <span>{lang === 'it' ? 'Norm.' : 'Reg.'}</span>
                        <span>Maxi</span>
                      </div>
                    )}

                    {category.hasDualPrice ? (
                      <div className="divide-y divide-[#E2E6EC]/75">
                        {items.map((item) => {
                          const metaParts: string[] = [];
                          if (item.signature) {
                            metaParts.push(
                              lang === 'it' ? 'Specialità' : 'House special'
                            );
                          }
                          for (const tag of item.dietary ?? []) {
                            metaParts.push(DIETARY_LABELS[tag][lang]);
                          }
                          if (item.allergens && item.allergens.length > 0) {
                            metaParts.push(
                              `${lang === 'it' ? 'Allergeni' : 'Allergens'}: ${item.allergens.join(', ')}`
                            );
                          }

                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => setSelectedDish(item)}
                              className="w-full py-3.5 text-left grid grid-cols-[1fr_64px_64px] sm:grid-cols-[1fr_160px] items-baseline gap-2 sm:gap-4 hover:bg-[#F7F8FA] rounded-md px-2 -mx-2 transition-colors cursor-pointer group"
                            >
                              <div className="min-w-0 pr-2">
                                <div className="text-[15px] font-semibold text-[#131B26] group-hover:text-[#16263B]">
                                  {item.name[lang]}
                                </div>
                                <p className="mt-0.5 text-xs sm:text-sm text-[#526071] leading-relaxed">
                                  {item.description[lang]}
                                </p>
                                {metaParts.length > 0 && (
                                  <p className="mt-1 text-[11px] text-[#526071]/90">
                                    {metaParts.join(' · ')}
                                  </p>
                                )}
                              </div>

                              {/* Mobile dual prices */}
                              <span className="sm:hidden font-mono text-sm font-medium text-[#131B26] text-right tabular-nums">
                                {formatPrice(item.price, lang)}
                              </span>
                              <span className="sm:hidden font-mono text-sm text-[#526071] text-right tabular-nums">
                                {item.priceMaxi !== undefined
                                  ? formatPrice(item.priceMaxi, lang)
                                  : '—'}
                              </span>

                              {/* Desktop dual prices */}
                              <div className="hidden sm:grid grid-cols-2 gap-4 w-[160px] text-right font-mono text-sm tabular-nums shrink-0">
                                <span className="font-medium text-[#131B26]">
                                  {formatPrice(item.price, lang)}
                                </span>
                                <span className="text-[#526071]">
                                  {item.priceMaxi !== undefined
                                    ? formatPrice(item.priceMaxi, lang)
                                    : '—'}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-1">
                        {items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedDish(item)}
                            className="w-full py-3.5 text-left flex items-baseline justify-between gap-4 border-b border-[#E2E6EC]/75 hover:bg-[#F7F8FA] rounded-md px-2 -mx-2 transition-colors cursor-pointer group"
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                                <span className="text-[15px] font-semibold text-[#131B26] group-hover:text-[#16263B]">
                                  {item.name[lang]}
                                </span>
                                {item.unit && (
                                  <span className="font-mono text-xs text-[#526071]">
                                    {item.unit}
                                  </span>
                                )}
                              </div>
                              <p className="mt-0.5 text-xs text-[#526071] leading-relaxed">
                                {item.description[lang]}
                              </p>
                            </div>
                            <span className="font-mono text-sm font-medium text-[#131B26] tabular-nums whitespace-nowrap shrink-0">
                              {formatPrice(item.price, lang)}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Service Note Strip */}
            <div className="mt-4 pt-6 border-t border-[#E2E6EC] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#526071]">
              <div>
                <span className="font-medium text-[#131B26]">
                  {lang === 'it' ? 'Coperto' : 'Cover charge'}:{' '}
                </span>
                <span className="font-mono tabular-nums">
                  {formatPrice(restaurant.copertoPrice, lang)}
                </span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-[#131B26]">
                  {lang === 'it' ? 'Aggiunte' : 'Extra toppings'}:{' '}
                </span>
                <span className="font-mono tabular-nums">
                  {lang === 'it' ? 'da ' : 'from '}
                  {formatPrice(restaurant.extrasFromPrice, lang)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setAllergensOpen(true)}
                className="self-start sm:self-auto text-[#16263B] underline underline-offset-4 cursor-pointer"
              >
                {lang === 'it'
                  ? 'Consulta la legenda allergeni UE'
                  : 'View EU allergen guide'}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Navy Footer */}
      <footer id="info" className="bg-[#121D2D] text-[#F7F8FA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/15">
            <div className="md:col-span-5">
              <div className="font-display text-2xl font-medium text-white">
                {restaurant.name}
              </div>
              <p className="mt-2 text-sm text-white/75 leading-relaxed max-w-sm">
                {restaurant.serviceNote[lang]}
              </p>
              <address className="mt-4 not-italic text-sm text-white/80 space-y-1">
                {restaurant.address && <div>{restaurant.address}</div>}
                {restaurant.city && <div>{restaurant.city}</div>}
                {restaurant.phone && (
                  <div className="pt-1.5 font-mono text-xs tabular-nums">
                    <a
                      href={`tel:${restaurant.phone.replace(/\s+/g, '')}`}
                      className="text-white hover:underline underline-offset-4 decoration-white/40 transition-colors"
                    >
                      {restaurant.phone}
                    </a>
                  </div>
                )}
              </address>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold text-white/90 mb-3">
                {lang === 'it' ? 'Informazioni' : 'Information'}
              </h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between gap-4 pb-2 border-b border-white/10">
                  <dt className="text-white/75">
                    {lang === 'it' ? 'Coperto' : 'Cover charge'}
                  </dt>
                  <dd className="font-mono text-xs text-white tabular-nums">
                    {formatPrice(restaurant.copertoPrice, lang)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/75">
                    {lang === 'it' ? 'Aggiunte pizza' : 'Pizza extras'}
                  </dt>
                  <dd className="font-mono text-xs text-white tabular-nums">
                    {lang === 'it' ? 'da ' : 'from '}
                    {formatPrice(restaurant.extrasFromPrice, lang)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="md:col-span-3 flex flex-col items-start gap-3">
              <h3 className="text-xs font-semibold text-white/90 mb-1">
                {lang === 'it' ? 'Utilità' : 'Tools'}
              </h3>
              <button
                type="button"
                onClick={() => setAllergensOpen(true)}
                className="text-sm text-white/80 hover:text-white underline underline-offset-4 decoration-white/25 hover:decoration-white transition-colors cursor-pointer"
              >
                {lang === 'it' ? 'Legenda allergeni (UE)' : 'EU Allergen guide'}
              </button>
              {(restaurant.instagramUrl || restaurant.facebookUrl) && (
                <div className="pt-2 flex flex-col items-start gap-2.5">
                  {restaurant.instagramUrl && (
                    <a
                      href={restaurant.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/80 hover:text-white inline-flex items-center gap-2 transition-colors"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 shrink-0"
                      >
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                      <span>{restaurant.instagram || 'Instagram'}</span>
                    </a>
                  )}
                  {restaurant.facebookUrl && (
                    <a
                      href={restaurant.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/80 hover:text-white inline-flex items-center gap-2 transition-colors"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="w-4 h-4 shrink-0"
                      >
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                      <span>{restaurant.facebook || 'Facebook'}</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/60">
            <span>
              © {new Date().getFullYear()} {restaurant.name}
            </span>
            <span>
              {lang === 'it' ? 'Menu digitale bilingue IT / EN' : 'Bilingual menu IT / EN'}
            </span>
          </div>
        </div>
      </footer>

      <DishModal
        item={selectedDish}
        lang={lang}
        extrasFromPrice={restaurant.extrasFromPrice}
        onClose={() => setSelectedDish(null)}
      />

      <AllergensModal
        open={allergensOpen}
        lang={lang}
        onClose={() => setAllergensOpen(false)}
      />
    </div>
  );
}
