import React, { useMemo, useState } from 'react';
import { Heart, Search, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';
import { CurrencyCode, GarmentCategory } from '../types/store';

const CATEGORIES: ('All' | GarmentCategory)[] = [
  'All',
  'Luxury Pret',
  'Formals',
  'Menswear',
  'Linen Essentials',
];

export const ShopPage: React.FC = () => {
  const {
    shopCollectionFilter,
    navigateTo,
    currency,
    setCurrency,
    wishlistIds,
  } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<'All' | GarmentCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [savedOnly, setSavedOnly] = useState(false);

  const activeCollection = COLLECTIONS.find((c) => c.id === shopCollectionFilter);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (
        shopCollectionFilter !== 'all' &&
        product.collectionId !== shopCollectionFilter
      ) {
        return false;
      }
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (savedOnly && !wishlistIds.includes(product.id)) {
        return false;
      }
      if (q) {
        const haystack = `${product.name} ${product.category} ${product.fabric} ${product.collectionName}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePkr - b.pricePkr);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePkr - a.pricePkr);
    }
    return list;
  }, [savedOnly, searchQuery, selectedCategory, shopCollectionFilter, sortBy, wishlistIds]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSavedOnly(false);
    setSortBy('featured');
    navigateTo('shop', { collectionId: 'all' });
  };

  return (
    <main className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E6E1D8]">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
            {activeCollection ? `${activeCollection.season} Capsule` : 'Complete Wardrobe'}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-1">
            {activeCollection ? activeCollection.name : 'Shop Urooj Awais'}
          </h1>
          {activeCollection && (
            <p className="text-sm text-[#5E5850] mt-2 max-w-xl">
              {activeCollection.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          {activeCollection && (
            <button
              type="button"
              onClick={() => navigateTo('shop', { collectionId: 'all' })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#EFECE5] text-[#171614] rounded-md hover:bg-[#E4DFD5] cursor-pointer"
            >
              <span>All Capsules</span>
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}

          <div className="inline-flex items-center p-1 bg-[#EFECE5] rounded-md gap-1">
            {(['PKR', 'USD', 'GBP'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors cursor-pointer ${
                  currency === code
                    ? 'bg-[#FAF9F6] text-[#171614] shadow-xs'
                    : 'text-[#5E5850] hover:text-[#171614]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Toolbar: Search, Category Filters, Saved, Sort */}
      <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E6E1D8]">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFECE5] rounded-lg self-start">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#FAF9F6] text-[#171614] shadow-xs'
                  : 'text-[#5E5850] hover:text-[#171614]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:flex-initial min-w-[220px]">
            <Search
              className="w-4 h-4 text-[#6B655E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search silk, velvet, kurta..."
              aria-label="Search garments"
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] placeholder:text-[#8E877D] focus:outline-none focus:border-[#1B3B33]"
            />
          </div>

          <button
            type="button"
            onClick={() => setSavedOnly((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
              savedOnly
                ? 'bg-[#1B3B33] text-[#FAF9F6] border-[#1B3B33]'
                : 'bg-[#FAF9F6] text-[#171614] border-[#DCD6CA] hover:bg-[#EFECE5]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${savedOnly ? 'fill-current' : ''}`} />
            <span>Saved ({wishlistIds.length})</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
            }
            aria-label="Sort products"
            className="px-3 py-2 text-xs font-medium bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33] cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <div className="pt-6 pb-8 flex items-center justify-between text-xs text-[#6B655E]">
        <span className="tabular-nums">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
        </span>
        {(selectedCategory !== 'All' ||
          searchQuery ||
          savedOnly ||
          shopCollectionFilter !== 'all') && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-[#1B3B33] font-medium hover:underline underline-offset-4 cursor-pointer"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Catalog Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center border border-[#E6E1D8] rounded-lg bg-[#F5F2EB]">
          <p className="font-editorial text-2xl font-semibold text-[#171614]">
            No garments match your current selection
          </p>
          <p className="text-sm text-[#5E5850] mt-2">
            Clear your search or category filter to view the complete Urooj Awais collection.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 px-5 py-2.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors cursor-pointer"
          >
            Show All Pieces
          </button>
        </div>
      )}
    </main>
  );
};
