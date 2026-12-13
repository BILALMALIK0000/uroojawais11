import React, { useState } from 'react';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppCartUrl,
  formatMoney,
  FREE_DELIVERY_THRESHOLD_PKR,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/catalog';
import { StudioMedia } from './StudioMedia';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    closeCart,
    cart,
    currency,
    subtotalPkr,
    discountPkr,
    shippingPkr,
    totalPkr,
    promoCode,
    applyPromoCode,
    clearPromoCode,
    updateQuantity,
    removeFromCart,
    navigateTo,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(
    0,
    FREE_DELIVERY_THRESHOLD_PKR - Math.max(0, subtotalPkr - discountPkr)
  );
  const progressPct = Math.min(
    100,
    Math.round(
      (Math.max(0, subtotalPkr - discountPkr) / FREE_DELIVERY_THRESHOLD_PKR) * 100
    )
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handleCheckout = () => {
    closeCart();
    navigateTo('checkout');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#FAF9F6] text-[#171614] h-full flex flex-col border-l border-[#E6E1D8] shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E6E1D8] flex items-center justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-semibold">Shopping Bag</h2>
            <p className="text-xs text-[#6B655E] tabular-nums">
              {cart.reduce((sum, i) => sum + i.quantity, 0)} items selected
            </p>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="w-9 h-9 rounded-md border border-[#E2DDD4] flex items-center justify-center hover:bg-[#EFECE5] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#F4F1EA] border-b border-[#E6E1D8] space-y-2">
            <p className="text-xs text-[#3F3B36]">
              {remainingForFreeShipping === 0 ? (
                <span className="font-semibold text-[#1B3B33]">
                  Complimentary express delivery unlocked
                </span>
              ) : (
                <span>
                  Add{' '}
                  <span className="font-semibold tabular-nums">
                    {formatMoney(remainingForFreeShipping, currency)}
                  </span>{' '}
                  more for complimentary express delivery
                </span>
              )}
            </p>
            <div className="h-1.5 w-full bg-[#E2DDD4] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1B3B33] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>
        )}

        {/* Itemized List */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#EFECE5] flex items-center justify-center text-[#5E5850]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <p className="font-editorial text-2xl font-semibold">Your bag is empty</p>
                <p className="text-xs text-[#6B655E] max-w-xs">
                  Explore Urooj Awais raw silk pret, formal velvet ensembles, and handloom linen essentials.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigateTo('shop');
                }}
                className="px-5 py-2.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] cursor-pointer"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 pb-5 border-b border-[#EAE5DC] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    navigateTo('product', { productId: item.productId });
                  }}
                  className="w-20 h-26 rounded-md overflow-hidden border border-[#E6E1D8] shrink-0 cursor-pointer"
                >
                  <StudioMedia
                    src={item.imageUrl}
                    alt={item.name}
                    editorialPlate={item.editorialPlate}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                  />
                </button>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          closeCart();
                          navigateTo('product', { productId: item.productId });
                        }}
                        className="text-left text-sm font-semibold text-[#171614] hover:text-[#1B3B33] leading-snug cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#8E877D] hover:text-[#8C2D2D] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-xs text-[#6B655E] mt-1">
                      Size {item.size} · {item.color}
                    </p>

                    {item.customMeasurements && (
                      <p className="text-[11px] text-[#5E5850] mt-0.5 tabular-nums">
                        Custom: {item.customMeasurements.chest} / {item.customMeasurements.waist} /{' '}
                        {item.customMeasurements.length}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3">
                    <div className="inline-flex items-center border border-[#DCD6CA] rounded bg-[#FAF9F6]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#EFECE5] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center hover:bg-[#EFECE5] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-semibold text-[#171614] tabular-nums">
                      {formatMoney(item.pricePkr * item.quantity, currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Totals & Checkout CTA */}
        {cart.length > 0 && (
          <div className="border-t border-[#E6E1D8] bg-[#F4F1EA] px-6 py-5 space-y-4">
            {/* Promo Code Form */}
            {promoCode ? (
              <div className="flex items-center justify-between text-xs bg-[#EAE6DC] px-3 py-2 rounded">
                <span className="font-medium text-[#1B3B33]">
                  Promo applied: {promoCode} (10% off)
                </span>
                <button
                  type="button"
                  onClick={clearPromoCode}
                  className="text-[#5E5850] hover:text-[#171614] underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (e.g. UROOJ10)"
                    aria-label="Promo code"
                    className="flex-1 px-3 py-2 text-xs bg-[#FAF9F6] border border-[#DCD6CA] rounded-md text-[#171614] focus:outline-none focus:border-[#1B3B33]"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2 text-xs font-semibold border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] rounded-md hover:bg-[#EFECE5] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p
                    className={`text-[11px] ${
                      promoFeedback.ok ? 'text-[#1B3B33]' : 'text-[#8C2D2D]'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </form>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5E5850]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatMoney(subtotalPkr, currency)}</span>
              </div>
              {discountPkr > 0 && (
                <div className="flex justify-between text-[#1B3B33]">
                  <span>Privilege Discount (10%)</span>
                  <span className="tabular-nums">-{formatMoney(discountPkr, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#5E5850]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {shippingPkr === 0 ? 'Complimentary' : formatMoney(shippingPkr, currency)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#171614] pt-2 border-t border-[#DCD6CA]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatMoney(totalPkr, currency)}</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleCheckout}
                className="w-full py-3 text-sm font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>

              <a
                href={buildWhatsAppCartUrl(cart, totalPkr, currency)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 text-xs font-semibold border border-[#1B3B33] text-[#1B3B33] bg-[#FAF9F6] rounded-md hover:bg-[#EFECE5] transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quick Order on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
