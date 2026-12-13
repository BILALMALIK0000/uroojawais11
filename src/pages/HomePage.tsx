import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { StudioMedia } from '../components/StudioMedia';
import { useStore } from '../context/StoreContext';
import {
  ATELIER_CRAFT_IMAGE,
  HERO_CAMPAIGN_IMAGE,
  PRODUCTS,
} from '../data/catalog';

export const HomePage: React.FC = () => {
  const { navigateTo } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <main>
      {/* Section 1: Storefront Campaign Hero */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 pt-8 pb-16 lg:pt-12 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between py-2 lg:py-6">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
                Autumn / Winter Collection · Tariq Road, Karachi
              </p>

              <h1
                className="font-editorial text-[clamp(2.5rem,4.4vw,4rem)] font-semibold leading-[1.06] tracking-tight text-[#171614]"
                style={{ textWrap: 'balance' }}
              >
                Architectural silhouettes in raw silk and handloom linen.
              </h1>

              <p className="text-base text-[#5E5850] leading-relaxed max-w-md">
                Urooj Awais crafts small-batch pret, evening formals, and tailored menswear defined by quiet proportion and hand-worked threadwork.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => navigateTo('shop')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo('lookbook')}
                  className="inline-flex items-center px-5 py-3 text-sm font-medium text-[#171614] border border-[#D8D2C7] rounded-md hover:bg-[#EFECE5] transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  View Lookbook
                </button>
              </div>
            </div>

            <div className="pt-10 mt-10 border-t border-[#E6E1D8] grid grid-cols-3 gap-6">
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#171614] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-[#6B655E] mt-0.5">Pure Mulberry & Linen</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#171614] tabular-nums">
                  18 hrs
                </p>
                <p className="text-xs text-[#6B655E] mt-0.5">Avg. Hand Zardozi</p>
              </div>
              <div>
                <p className="font-editorial text-2xl font-semibold text-[#171614]">
                  Bespoke
                </p>
                <p className="text-xs text-[#6B655E] mt-0.5">Custom Sizing Available</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[340px] lg:min-h-[540px] rounded-lg overflow-hidden border border-[#E6E1D8]">
              <StudioMedia
                src={HERO_CAMPAIGN_IMAGE}
                alt="Urooj Awais Autumn campaign ivory raw silk ensemble"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/75 via-black/30 to-transparent flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-white/80">
                    Featured Campaign Look
                  </p>
                  <p className="font-editorial text-xl text-white mt-0.5">
                    Sadaf Travertine Three-Piece Cape Set
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    navigateTo('product', { productId: 'ua-travertine-drape-cape' })
                  }
                  className="px-4 py-2 text-xs font-semibold bg-[#FAF9F6] text-[#171614] rounded hover:bg-[#EFECE5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Shop Piece
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Featured Collection Grid */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 border-t border-[#E6E1D8]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.12em] text-[#6B655E]">
              Curated Wardrobe
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] mt-1">
              Featured Releases
            </h2>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('shop')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B33] hover:text-[#142D27] transition-colors cursor-pointer self-start sm:self-auto"
          >
            <span>View Full Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 3: Craftsmanship & Atelier Story */}
      <section className="max-w-[1320px] mx-auto px-5 sm:px-8 py-16 border-t border-[#E6E1D8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6">
            <div className="h-full min-h-[320px] rounded-lg overflow-hidden border border-[#E6E1D8]">
              <StudioMedia
                src={ATELIER_CRAFT_IMAGE}
                alt="Master artisan embroidering silk thread on wooden adda frame at Urooj Awais atelier"
                className="w-full h-full"
                imgClassName="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
            <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
              Atelier Craftsmanship
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Each garment is cut to pattern and finished by hand.
            </h2>
            <p className="text-base text-[#5E5850] leading-relaxed">
              Every Urooj Awais ensemble begins with unbleached natural yarns woven in small runs. Our master artisans work antique brass dabka, silk resham, and felled French seams on traditional wooden frames—producing garments meant to outlast seasonal trends.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#E6E1D8]">
              <div>
                <p className="text-sm font-semibold text-[#171614]">Custom Tailoring</p>
                <p className="text-xs text-[#6B655E] mt-1 leading-relaxed">
                  Submit personal chest, waist, and length measurements on any formal or pret piece.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-[#171614]">Express & COD Delivery</p>
                <p className="text-xs text-[#6B655E] mt-1 leading-relaxed">
                  Cash on Delivery nationwide and tracked worldwide dispatch from Tariq Road, Karachi.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('atelier')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B3B33] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>Read Our Atelier Story & Book a Fitting</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
