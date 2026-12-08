import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategoryId,
} from '../data/cafeData';
import { ImageWithFallback } from './ImageWithFallback';

interface MenuSectionProps {
  activeCategory: MenuCategoryId | 'all';
  onSelectCategory: (cat: MenuCategoryId | 'all') => void;
}

export function MenuSection({ activeCategory, onSelectCategory }: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const activeCategoryMeta = useMemo(() => {
    if (activeCategory === 'all') return null;
    return MENU_CATEGORIES.find((c) => c.id === activeCategory) ?? null;
  }, [activeCategory]);

  const groupedCategories = useMemo(() => {
    if (activeCategory !== 'all') {
      const cat = MENU_CATEGORIES.find((c) => c.id === activeCategory);
      return cat ? [{ category: cat, items: filteredItems }] : [];
    }
    return MENU_CATEGORIES.map((cat) => ({
      category: cat,
      items: filteredItems.filter((item) => item.category === cat.id),
    })).filter((group) => group.items.length > 0);
  }, [activeCategory, filteredItems]);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#F2EAE0] border-b border-[#231710]/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.18em] uppercase text-[#9A5526] font-semibold mb-3">
              Caffeine Menu
            </p>
            <h2
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#231710] leading-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              Our Menu
            </h2>
            <p className="text-sm sm:text-base text-[#5C493E] leading-relaxed">
              Seven thoughtfully organized café categories—every entry includes an editable
              illustrative price in Indian Rupees (₹).
            </p>
          </div>

          {/* Search Input */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6D594D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search espresso, bento cake, fries..."
                aria-label="Search menu items"
                className="w-full sm:w-72 min-h-[44px] pl-10 pr-9 py-2 rounded-lg bg-[#FAF6F0] border border-[#231710]/15 text-sm text-[#231710] placeholder:text-[#8A7467] focus:outline-none focus:border-[#B86B35] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6D594D] hover:text-[#231710]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Sample Project Prices Notice */}
        <div className="mb-8 px-4 py-3.5 rounded-xl bg-[#FAF6F0] border border-[#231710]/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#5C493E]">
          <span>
            <strong className="font-semibold text-[#231710]">
              Sample Project Prices – Not Actual Cafe Rates:
            </strong>{' '}
            All ₹ prices below are illustrative placeholders and can be edited anytime in{' '}
            <code className="font-mono text-xs text-[#9A5526]">src/data/cafeData.ts</code>.
          </span>
          <span className="text-xs text-[#9A5526] font-medium whitespace-nowrap">
            7 Categories · {MENU_ITEMS.length} Entries
          </span>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-10"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => onSelectCategory('all')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86B35] ${
              activeCategory === 'all'
                ? 'bg-[#231710] text-[#FAF6F0]'
                : 'bg-[#FAF6F0] text-[#4E3B30] border border-[#231710]/10 hover:bg-[#EAE0D2]'
            }`}
          >
            All Menu
          </button>

          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B86B35] ${
                  isSelected
                    ? 'bg-[#231710] text-[#FAF6F0]'
                    : 'bg-[#FAF6F0] text-[#4E3B30] border border-[#231710]/10 hover:bg-[#EAE0D2]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Active Single-Category Visual Highlight */}
        {activeCategoryMeta && (
          <div className="mb-10 rounded-2xl overflow-hidden bg-[#FAF6F0] border border-[#231710]/10 grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-5 aspect-[4/3] md:aspect-auto md:h-64 overflow-hidden bg-[#E6DACA]">
              <ImageWithFallback
                src={activeCategoryMeta.imageSrc}
                alt={activeCategoryMeta.imageAlt}
                fallbackTitle={`${activeCategoryMeta.label} Photo`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
              <span className="text-xs uppercase tracking-[0.16em] text-[#9A5526] font-semibold mb-2">
                Category Spotlight
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710] mb-2">
                {activeCategoryMeta.label}
              </h3>
              <p className="text-sm sm:text-base text-[#5C493E] leading-relaxed max-w-xl">
                {activeCategoryMeta.subtitle}
              </p>
            </div>
          </div>
        )}

        {/* Menu Categories Grid */}
        {groupedCategories.length === 0 ? (
          <div className="rounded-2xl bg-[#FAF6F0] border border-[#231710]/10 p-10 text-center">
            <p className="font-serif text-2xl text-[#231710] mb-2">No matching items found</p>
            <p className="text-sm text-[#6D594D] mb-5">
              Try another keyword or clear your search filter to explore the full menu.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="min-h-[42px] px-5 py-2 rounded-lg bg-[#231710] text-[#FAF6F0] text-sm font-medium hover:bg-[#3B261A] transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {groupedCategories.map(({ category, items }) => (
              <div
                key={category.id}
                className="rounded-2xl bg-[#FAF6F0] border border-[#231710]/10 p-6 sm:p-8 lg:p-10"
              >
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-6 border-b border-[#231710]/12">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231710]">
                      {category.label}
                    </h3>
                    <p className="text-sm text-[#6D594D] mt-1">{category.subtitle}</p>
                  </div>
                  <span className="text-xs font-medium text-[#6D594D] tabular-nums shrink-0">
                    Sample Project Prices · {items.length} {items.length === 1 ? 'entry' : 'entries'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start justify-between gap-4 pb-5 border-b border-[#231710]/8 last:border-b-0 md:last:border-b ${
                        item.isPlaceholderRow ? 'opacity-90' : ''
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                          <h4 className="font-sans text-base font-semibold text-[#231710]">
                            {item.name}
                          </h4>
                          {item.note && (
                            <>
                              <span aria-hidden="true" className="text-xs text-[#B86B35]">
                                ·
                              </span>
                              <span className="text-xs font-medium text-[#9A5526]">
                                {item.note}
                              </span>
                            </>
                          )}
                        </div>
                        <p className="text-sm text-[#6D594D] leading-relaxed mt-1">
                          {item.description}
                        </p>
                      </div>

                      <div className="text-right shrink-0 pl-2">
                        <span className="block text-base font-semibold text-[#231710] tabular-nums whitespace-nowrap">
                          {item.priceText}
                        </span>
                        <span className="block text-[11px] text-[#8A7467] whitespace-nowrap">
                          Sample Price
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
