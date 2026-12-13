import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Heart, Minus, Plus, Ruler, ShoppingBag } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { StudioMedia } from '../components/StudioMedia';
import { useStore } from '../context/StoreContext';
import { formatMoney, PRODUCTS, SIZE_GUIDE_ROWS } from '../data/catalog';
import { CustomMeasurements, GarmentSize } from '../types/store';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProductId,
    navigateTo,
    currency,
    addToCart,
    wishlistIds,
    toggleWishlist,
  } = useStore();

  const product = PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState<GarmentSize>(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState<string>(
    product.colors[0]?.name || 'Signature'
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const [measurements, setMeasurements] = useState<CustomMeasurements>({
    chest: '38"',
    waist: '31"',
    length: '43"',
    notes: '',
  });

  useEffect(() => {
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setSelectedColor(product.colors[0]?.name || 'Signature');
    setQuantity(1);
    setShowSizeGuide(false);
  }, [product]);

  const isSaved = wishlistIds.includes(product.id);
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  const handleAddToBag = () => {
    addToCart({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
      customMeasurements: selectedSize === 'Custom' ? measurements : undefined,
      openDrawer: true,
    });
  };

  return (
    <main className="max-w-[1320px] mx-auto px-5 sm:px-8 py-8 sm:py-12 pb-24 lg:pb-16">
      <button
        type="button"
        onClick={() => navigateTo('shop')}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#5E5850] hover:text-[#171614] mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Catalog</span>
      </button>

      {/* Contiguous Purchase Module: Sticky Left Imagery + Sticky Right Purchase Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Gallery Left */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-[#E6E1D8] bg-[#EFECE5]">
            <StudioMedia
              src={product.imageUrl}
              alt={product.name}
              editorialPlate={product.editorialPlate}
              fallbackTitle={product.fabric}
              className="w-full h-full"
              imgClassName="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Purchase Module Right */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="space-y-2 pb-5 border-b border-[#E6E1D8]">
            <div className="flex items-center gap-2 text-xs text-[#6B655E] uppercase tracking-[0.12em]">
              <span>{product.collectionName}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
            </div>

            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center justify-between pt-2">
              <p className="text-xl font-semibold text-[#171614] tabular-nums">
                {formatMoney(product.pricePkr, currency)}
              </p>
              <span className="text-xs font-medium text-[#1B3B33]">
                {product.inStock ? 'Available to Order' : 'Waitlist'} · {product.deliveryEstimate}
              </span>
            </div>
          </div>

          <p className="text-sm text-[#4A453F] leading-relaxed">{product.description}</p>

          {/* Colorway Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-[0.1em] text-[#5E5850]">
                Tone
              </span>
              <span className="text-[#171614] font-medium">{selectedColor}</span>
            </div>
            <div className="flex items-center gap-2.5">
              {product.colors.map((variant) => {
                const active = selectedColor === variant.name;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedColor(variant.name)}
                    aria-label={`Select color ${variant.name}`}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1B3B33] bg-[#EFECE5] text-[#171614] font-semibold'
                        : 'border-[#DCD6CA] text-[#5E5850] hover:border-[#171614]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                      style={{ backgroundColor: variant.hex }}
                      aria-hidden="true"
                    />
                    <span>{variant.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide Toggle */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold uppercase tracking-[0.1em] text-[#5E5850]">
                Size
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-medium text-[#1B3B33] hover:underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{showSizeGuide ? 'Hide Size Guide' : 'Size Guide'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {product.sizes.map((sz) => {
                const active = selectedSize === sz;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[48px] px-3.5 py-2 text-xs font-semibold rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#171614] text-[#FAF9F6] border-[#171614]'
                        : 'bg-[#FAF9F6] text-[#171614] border-[#DCD6CA] hover:border-[#171614]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Tailoring Inputs */}
          {selectedSize === 'Custom' && (
            <div className="p-4 rounded-lg border border-[#DCD6CA] bg-[#F4F1EA] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#171614]">
                Bespoke Atelier Measurements
              </p>
              <div className="grid grid-cols-3 gap-3">
                <label className="space-y-1 text-xs text-[#5E5850]">
                  <span>Chest / Bust</span>
                  <input
                    type="text"
                    value={measurements.chest}
                    onChange={(e) =>
                      setMeasurements((m) => ({ ...m, chest: e.target.value }))
                    }
                    className="w-full px-2.5 py-1.5 rounded border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] text-xs"
                  />
                </label>
                <label className="space-y-1 text-xs text-[#5E5850]">
                  <span>Waist</span>
                  <input
                    type="text"
                    value={measurements.waist}
                    onChange={(e) =>
                      setMeasurements((m) => ({ ...m, waist: e.target.value }))
                    }
                    className="w-full px-2.5 py-1.5 rounded border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] text-xs"
                  />
                </label>
                <label className="space-y-1 text-xs text-[#5E5850]">
                  <span>Garment Length</span>
                  <input
                    type="text"
                    value={measurements.length}
                    onChange={(e) =>
                      setMeasurements((m) => ({ ...m, length: e.target.value }))
                    }
                    className="w-full px-2.5 py-1.5 rounded border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] text-xs"
                  />
                </label>
              </div>
              <label className="block space-y-1 text-xs text-[#5E5850]">
                <span>Tailoring Notes (optional)</span>
                <input
                  type="text"
                  placeholder="Sleeve length, hem preference..."
                  value={measurements.notes || ''}
                  onChange={(e) =>
                    setMeasurements((m) => ({ ...m, notes: e.target.value }))
                  }
                  className="w-full px-2.5 py-1.5 rounded border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] text-xs"
                />
              </label>
            </div>
          )}

          {/* Size Guide Table */}
          {showSizeGuide && (
            <div className="p-4 rounded-lg border border-[#DCD6CA] bg-[#F4F1EA]">
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#171614] mb-3">
                Garment Measurements (Inches)
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left tabular-nums">
                  <thead>
                    <tr className="border-b border-[#DCD6CA] text-[#6B655E]">
                      <th className="py-1.5 pr-3 font-medium">Size</th>
                      <th className="py-1.5 pr-3 font-medium">Chest</th>
                      <th className="py-1.5 pr-3 font-medium">Waist</th>
                      <th className="py-1.5 pr-3 font-medium">Hip</th>
                      <th className="py-1.5 font-medium">Length</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E6E1D8] text-[#171614]">
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.size}>
                        <td className="py-1.5 pr-3 font-semibold">{row.size}</td>
                        <td className="py-1.5 pr-3">{row.bust}</td>
                        <td className="py-1.5 pr-3">{row.waist}</td>
                        <td className="py-1.5 pr-3">{row.hip}</td>
                        <td className="py-1.5">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Quantity + Primary Add to Bag CTA */}
          <div className="flex items-center gap-3 pt-2">
            <div className="inline-flex items-center border border-[#DCD6CA] rounded-md bg-[#FAF9F6]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-10 h-11 flex items-center justify-center text-[#171614] hover:bg-[#EFECE5] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-9 text-center text-sm font-medium tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-10 h-11 flex items-center justify-center text-[#171614] hover:bg-[#EFECE5] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="flex-1 h-11 inline-flex items-center justify-center gap-2 px-6 text-sm font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors duration-150 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Add to Bag</span>
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label={isSaved ? 'Remove from saved pieces' : 'Save piece'}
              className={`w-11 h-11 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#1B3B33] text-[#FAF9F6] border-[#1B3B33]'
                  : 'border-[#DCD6CA] text-[#171614] hover:bg-[#EFECE5]'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Craft & Care Details */}
          <div className="pt-6 border-t border-[#E6E1D8] space-y-4 text-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5E5850]">
                Fabric & Craftsmanship
              </p>
              <p className="text-[#171614] font-medium mt-1">{product.fabric}</p>
              <p className="text-[#5E5850] text-xs mt-1 leading-relaxed">
                {product.craftNote}
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5E5850] mb-1.5">
                Garment Care
              </p>
              <ul className="space-y-1 text-xs text-[#5E5850]">
                {product.careInstructions.map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#1B3B33] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="mt-20 pt-14 border-t border-[#E6E1D8]">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-editorial text-3xl font-semibold text-[#171614]">
            Complete the Wardrobe
          </h2>
          <button
            type="button"
            onClick={() => navigateTo('shop')}
            className="text-xs font-semibold text-[#1B3B33] hover:underline underline-offset-4 cursor-pointer"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Bottom Buy Bar (Compact <= 56px to respect 15% mobile cap) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF9F6]/95 backdrop-blur-sm border-t border-[#E6E1D8] px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#171614] truncate">{product.name}</p>
          <p className="text-xs text-[#5E5850] tabular-nums">
            {formatMoney(product.pricePkr, currency)} · Size {selectedSize}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToBag}
          className="px-4 py-2 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md whitespace-nowrap shrink-0 cursor-pointer"
        >
          Add to Bag
        </button>
      </div>
    </main>
  );
};
