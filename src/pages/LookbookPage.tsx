import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { StudioMedia } from '../components/StudioMedia';
import { useStore } from '../context/StoreContext';
import { formatMoney, LOOKBOOK_ENTRIES, PRODUCTS } from '../data/catalog';
import { GarmentSize } from '../types/store';

export const LookbookPage: React.FC = () => {
  const { currency, navigateTo, addToCart } = useStore();
  const [selectedSizes, setSelectedSizes] = useState<Record<string, GarmentSize>>({});

  const getSize = (productId: string, sizes: GarmentSize[]): GarmentSize => {
    if (selectedSizes[productId]) return selectedSizes[productId];
    return sizes.includes('M') ? 'M' : sizes[0] || 'M';
  };

  return (
    <main className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <div className="pb-10 border-b border-[#E6E1D8] max-w-2xl">
        <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
          Editorial Campaign
        </p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[#171614] mt-1">
          Autumn / Winter Lookbook
        </h1>
        <p className="text-base text-[#5E5850] mt-3 leading-relaxed">
          Photographed in sunlit travertine courtyards and studio salons. Select any featured piece directly from a look to add it to your bag.
        </p>
      </div>

      <div className="divide-y divide-[#E6E1D8]">
        {LOOKBOOK_ENTRIES.map((entry) => {
          const lookProducts = entry.productIds
            .map((id) => PRODUCTS.find((p) => p.id === id))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          return (
            <section
              key={entry.id}
              className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            >
              <div className="lg:col-span-7">
                <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-[#E6E1D8]">
                  <StudioMedia
                    src={entry.imageUrl}
                    alt={`${entry.lookNumber} — ${entry.title}`}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
                    {entry.lookNumber} · {entry.setting}
                  </p>
                  <h2 className="font-editorial text-3xl font-semibold text-[#171614]">
                    {entry.title}
                  </h2>
                  <p className="text-sm text-[#5E5850] leading-relaxed">
                    {entry.narrative}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E6E1D8] space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5850]">
                    Shop This Look
                  </p>

                  {lookProducts.map((product) => {
                    const availableSizes = product.sizes.filter((s) => s !== 'Custom');
                    const chosenSize = getSize(product.id, availableSizes);

                    return (
                      <div
                        key={product.id}
                        className="p-4 rounded-lg border border-[#E6E1D8] bg-[#F5F2EB] space-y-3"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <button
                              type="button"
                              onClick={() =>
                                navigateTo('product', { productId: product.id })
                              }
                              className="text-left text-sm font-semibold text-[#171614] hover:text-[#1B3B33] cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <p className="text-xs text-[#6B655E] mt-0.5">
                              {product.fabric}
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-[#171614] tabular-nums whitespace-nowrap">
                            {formatMoney(product.pricePkr, currency)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <div className="flex items-center gap-1">
                            {availableSizes.map((sz) => (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setSelectedSizes((prev) => ({
                                    ...prev,
                                    [product.id]: sz,
                                  }))
                                }
                                className={`min-w-[28px] h-7 px-1.5 text-[11px] font-medium rounded cursor-pointer transition-colors ${
                                  chosenSize === sz
                                    ? 'bg-[#171614] text-[#FAF9F6]'
                                    : 'bg-[#FAF9F6] text-[#5E5850] border border-[#DCD6CA] hover:text-[#171614]'
                                }`}
                              >
                                {sz}
                              </button>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              addToCart({
                                product,
                                size: chosenSize,
                                color: product.colors[0]?.name || 'Signature',
                                quantity: 1,
                                openDrawer: true,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded hover:bg-[#142D27] transition-colors whitespace-nowrap cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Add to Bag</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
};
