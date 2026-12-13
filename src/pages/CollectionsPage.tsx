import React from 'react';
import { ArrowRight } from 'lucide-react';
import { StudioMedia } from '../components/StudioMedia';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';

export const CollectionsPage: React.FC = () => {
  const { navigateTo } = useStore();

  return (
    <main className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="pb-10 border-b border-[#E6E1D8] max-w-2xl">
        <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
          Seasonal Capsules
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-1">
          The Urooj Awais Archives & Capsules
        </h1>
        <p className="text-base text-[#5E5850] mt-3 leading-relaxed">
          Each capsule is developed around a singular textile study—from handloom mulberry silk in Karachi to heavy winter micro-velvet and Belgian linen.
        </p>
      </div>

      <div className="divide-y divide-[#E6E1D8]">
        {COLLECTIONS.map((capsule, index) => {
          const capsulePieces = PRODUCTS.filter(
            (p) => p.collectionId === capsule.id
          );
          const isReversed = index % 2 === 1;

          return (
            <section
              key={capsule.id}
              className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div className={`lg:col-span-5 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-[#E6E1D8]">
                  <StudioMedia
                    src={capsule.imageUrl}
                    alt={capsule.name}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-2 text-xs text-[#6B655E] uppercase tracking-[0.12em]">
                  <span>0{index + 1}. {capsule.season}</span>
                  <span aria-hidden="true">·</span>
                  <span>{capsulePieces.length} Pieces</span>
                </div>

                <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614]">
                  {capsule.name}
                </h2>

                <p className="text-base font-medium text-[#3B3732]">
                  {capsule.subtitle}
                </p>

                <p className="text-sm sm:text-base text-[#5E5850] leading-relaxed max-w-xl">
                  {capsule.description}
                </p>

                <div className="pt-2 text-xs text-[#6B655E] border-t border-[#E6E1D8] max-w-xl">
                  <span className="font-semibold text-[#171614]">Textile Origin:</span>{' '}
                  {capsule.fabricOrigin}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      navigateTo('shop', { collectionId: capsule.id })
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors cursor-pointer"
                  >
                    <span>Shop {capsule.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {capsulePieces[0] && (
                    <button
                      type="button"
                      onClick={() =>
                        navigateTo('product', { productId: capsulePieces[0].id })
                      }
                      className="text-xs font-semibold text-[#171614] hover:text-[#1B3B33] underline underline-offset-4 cursor-pointer"
                    >
                      Inspect Lead Garment
                    </button>
                  )}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};
