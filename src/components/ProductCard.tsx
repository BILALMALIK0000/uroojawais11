import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatMoney } from '../data/catalog';
import { GarmentSize, Product } from '../types/store';
import { StudioMedia } from './StudioMedia';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currency, navigateTo, addToCart, wishlistIds, toggleWishlist } = useStore();
  const quickSizes = product.sizes.filter((s) => s !== 'Custom');
  const [selectedSize, setSelectedSize] = useState<GarmentSize>(
    quickSizes.includes('M') ? 'M' : quickSizes[0] || 'M'
  );
  const [justAdded, setJustAdded] = useState(false);

  const isSaved = wishlistIds.includes(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart({
      product,
      size: selectedSize,
      color: product.colors[0]?.name || 'Signature',
      quantity: 1,
      openDrawer: true,
    });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col bg-[#FAF9F6] transition-transform duration-200 ease-atelier hover:-translate-y-0.5">
      {/* 3:4 Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#E6E1D8] bg-[#EFECE5]">
        <button
          type="button"
          onClick={() => navigateTo('product', { productId: product.id })}
          className="w-full h-full block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B3B33]"
          aria-label={`View details for ${product.name}`}
        >
          <StudioMedia
            src={product.imageUrl}
            alt={product.name}
            editorialPlate={product.editorialPlate}
            fallbackTitle={product.fabric}
            className="w-full h-full"
            imgClassName="w-full h-full object-cover transition-transform duration-500 ease-atelier group-hover:scale-[1.03]"
          />
        </button>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer border ${
            isSaved
              ? 'bg-[#1B3B33] text-[#FAF9F6] border-[#1B3B33]'
              : 'bg-[#FAF9F6]/90 text-[#171614] border-[#E2DDD4] hover:bg-[#FAF9F6]'
          }`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Quick Size + Add to Bag Strip */}
      <div className="mt-3 flex items-center justify-between gap-2 pb-2.5 border-b border-[#EAE5DC]">
        <div className="flex items-center gap-1" role="group" aria-label={`Select size for ${product.name}`}>
          {quickSizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => setSelectedSize(sz)}
              className={`min-w-[28px] h-7 px-1.5 text-[11px] font-medium rounded transition-colors cursor-pointer whitespace-nowrap ${
                selectedSize === sz
                  ? 'bg-[#171614] text-[#FAF9F6]'
                  : 'text-[#5E5850] hover:bg-[#EFECE5] hover:text-[#171614]'
              }`}
            >
              {sz}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleQuickAdd}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#1B3B33] bg-[#EAE6DC] hover:bg-[#1B3B33] hover:text-[#FAF9F6] rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{justAdded ? 'Added' : 'Add to Bag'}</span>
        </button>
      </div>

      {/* Clean Metadata + Title + Tabular Price */}
      <div className="pt-2.5 flex flex-col gap-1">
        <div className="flex items-center gap-2 text-xs text-[#6B655E]">
          <span className="uppercase tracking-[0.08em]">{product.category}</span>
          {product.tag && (
            <>
              <span aria-hidden="true">·</span>
              <span>{product.tag}</span>
            </>
          )}
        </div>

        <div className="flex items-baseline justify-between gap-3">
          <button
            type="button"
            onClick={() => navigateTo('product', { productId: product.id })}
            className="text-left text-[15px] font-semibold text-[#171614] hover:text-[#1B3B33] transition-colors cursor-pointer leading-snug"
          >
            {product.name}
          </button>
          <span className="text-[15px] font-medium text-[#171614] tabular-nums whitespace-nowrap shrink-0">
            {formatMoney(product.pricePkr, currency)}
          </span>
        </div>
      </div>
    </article>
  );
};
