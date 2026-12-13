import React, { useState } from 'react';
import { ArrowLeft, Check, CheckCircle2, Copy, MessageCircle, PackageCheck, ShoppingBag } from 'lucide-react';
import { StudioMedia } from '../components/StudioMedia';
import { useStore } from '../context/StoreContext';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatMoney,
  STORE_LOCATION,
  WHATSAPP_DISPLAY_NUMBER,
} from '../data/catalog';
import { OrderRecord } from '../types/store';

export const CheckoutPage: React.FC<{ mode?: 'checkout' | 'orders' }> = ({
  mode = 'checkout',
}) => {
  const {
    cart,
    currency,
    subtotalPkr,
    discountPkr,
    shippingPkr,
    totalPkr,
    promoCode,
    placeOrder,
    orders,
    lastPlacedOrder,
    navigateTo,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Karachi');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'Card'>('COD');
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedOrderNum, setCopiedOrderNum] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    mode === 'checkout' ? null : lastPlacedOrder
  );

  const handleCopyMessage = async (order: OrderRecord) => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppOrderMessage(order, currency));
      setCopiedOrderNum(order.orderNumber);
      window.setTimeout(() => setCopiedOrderNum(null), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please fill in your full name, phone number, street address, city, and postal code.');
      return;
    }
    setFormError(null);
    const created = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
    });
    setConfirmedOrder(created);
  };

  if (mode === 'orders') {
    return (
      <main className="max-w-[1000px] mx-auto px-5 sm:px-8 py-12">
        <div className="pb-8 border-b border-[#E6E1D8] flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
              Client Records
            </p>
            <h1 className="font-editorial text-4xl font-semibold text-[#171614] mt-1">
              Order History
            </h1>
          </div>
          <button
            type="button"
            onClick={() => navigateTo('shop')}
            className="text-xs font-semibold text-[#1B3B33] hover:underline underline-offset-4 cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="py-16 text-center border border-[#E6E1D8] rounded-lg bg-[#F5F2EB] mt-8 space-y-3">
            <p className="font-editorial text-2xl font-semibold text-[#171614]">
              No completed orders yet
            </p>
            <p className="text-sm text-[#5E5850]">
              Once you place an order, your receipt and shipment status will appear here.
            </p>
            <button
              type="button"
              onClick={() => navigateTo('shop')}
              className="mt-2 px-5 py-2.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md cursor-pointer"
            >
              Explore Collection
            </button>
          </div>
        ) : (
          <div className="space-y-6 mt-8">
            {orders.map((ord) => (
              <div
                key={ord.orderNumber}
                className="p-6 rounded-lg border border-[#E6E1D8] bg-[#F5F2EB] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2DDD4]">
                  <div>
                    <p className="text-sm font-semibold text-[#171614] tabular-nums">
                      Order #{ord.orderNumber}
                    </p>
                    <p className="text-xs text-[#6B655E]">
                      {new Date(ord.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}{' '}
                      · {ord.paymentMethod === 'COD' ? 'Cash on Delivery' : 'Card Payment'}
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#1B3B33]">
                    {ord.status}
                  </span>
                </div>

                <div className="space-y-2 text-xs text-[#3F3B36]">
                  {ord.items.map((item) => (
                    <div key={item.key} className="flex justify-between">
                      <span>
                        {item.quantity} × {item.name} ({item.size}, {item.color})
                      </span>
                      <span className="tabular-nums font-medium">
                        {formatMoney(item.pricePkr * item.quantity, currency)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#E2DDD4] flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="text-[#6B655E]">
                    Deliver to: {ord.customerName}, {ord.address}, {ord.city} ({ord.postalCode})
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={buildWhatsAppOrderUrl(ord, currency)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded hover:bg-[#142D27]"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <span className="text-sm font-semibold text-[#171614] tabular-nums">
                      Total: {formatMoney(ord.totalPkr, currency)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    );
  }

  /* Confirmed Receipt State */
  if (confirmedOrder) {
    return (
      <main className="max-w-[820px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="p-8 sm:p-10 rounded-lg border border-[#DCD6CA] bg-[#F4F1EA] space-y-6">
          <div className="flex items-center gap-3 text-[#1B3B33]">
            <CheckCircle2 className="w-6 h-6 shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-[0.14em]">
              Order #{confirmedOrder.orderNumber} {confirmedOrder.status}
            </span>
          </div>

          <div>
            <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#171614]">
              Thank you, {confirmedOrder.customerName}.
            </h1>
            <p className="text-sm text-[#5E5850] mt-2 leading-relaxed">
              Your Urooj Awais order has been logged with our {STORE_LOCATION} dispatch studio. Tap below to send your complete order summary directly to our WhatsApp desk ({WHATSAPP_DISPLAY_NUMBER}).
            </p>
          </div>

          <div className="p-5 rounded-md border border-[#E2DDD4] bg-[#FAF9F6] space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5850]">
              Order Receipt Summary
            </p>
            <div className="divide-y divide-[#EAE5DC] text-sm">
              {confirmedOrder.items.map((item) => (
                <div key={item.key} className="py-2.5 flex justify-between gap-4">
                  <div>
                    <p className="font-medium text-[#171614]">
                      {item.quantity} × {item.name}
                    </p>
                    <p className="text-xs text-[#6B655E]">
                      Size {item.size} · {item.color}
                    </p>
                  </div>
                  <span className="font-medium tabular-nums">
                    {formatMoney(item.pricePkr * item.quantity, currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E2DDD4] space-y-1.5 text-xs">
              <div className="flex justify-between text-[#5E5850]">
                <span>Payment Method</span>
                <span className="font-medium text-[#171614]">
                  {confirmedOrder.paymentMethod === 'COD'
                    ? 'Cash on Delivery (COD)'
                    : 'Card Payment'}
                </span>
              </div>
              <div className="flex justify-between text-[#5E5850]">
                <span>Shipping Destination</span>
                <span className="text-[#171614]">
                  {confirmedOrder.address}, {confirmedOrder.city} {confirmedOrder.postalCode}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#171614] pt-2 border-t border-[#EAE5DC]">
                <span>Total Payable</span>
                <span className="tabular-nums">
                  {formatMoney(confirmedOrder.totalPkr, currency)}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={buildWhatsAppOrderUrl(confirmedOrder, currency)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Send Order on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopyMessage(confirmedOrder)}
              className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] rounded-md hover:bg-[#EFECE5] cursor-pointer"
            >
              {copiedOrderNum === confirmedOrder.orderNumber ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1B3B33]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Order Text</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('shop')}
              className="px-4 py-3 text-xs font-semibold border border-[#DCD6CA] bg-[#FAF9F6] text-[#171614] rounded-md hover:bg-[#EFECE5] cursor-pointer"
            >
              Continue Shopping
            </button>
            <button
              type="button"
              onClick={() => navigateTo('orders')}
              className="px-4 py-3 text-xs font-semibold text-[#5E5850] hover:text-[#171614] cursor-pointer"
            >
              View All Orders
            </button>
          </div>
        </div>
      </main>
    );
  }

  /* Empty Cart Guard */
  if (cart.length === 0) {
    return (
      <main className="max-w-[760px] mx-auto px-5 sm:px-8 py-20 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#EFECE5] mx-auto flex items-center justify-center text-[#5E5850]">
          <ShoppingBag className="w-5 h-5" />
        </div>
        <h1 className="font-editorial text-3xl font-semibold text-[#171614]">
          Your shopping bag is empty
        </h1>
        <p className="text-sm text-[#5E5850]">
          Add garments to your bag before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('shop')}
          className="px-6 py-2.5 text-xs font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] cursor-pointer"
        >
          Browse Collection
        </button>
      </main>
    );
  }

  return (
    <main className="max-w-[1320px] mx-auto px-5 sm:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => navigateTo('shop')}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#5E5850] hover:text-[#171614] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Return to Shop</span>
      </button>

      <div className="pb-8 border-b border-[#E6E1D8]">
        <p className="text-xs uppercase tracking-[0.14em] text-[#6B655E]">
          Urooj Awais Dispatch · {STORE_LOCATION}
        </p>
        <h1 className="font-editorial text-4xl font-semibold text-[#171614] mt-1">
          Checkout
        </h1>
      </div>

      <div className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Delivery & Payment Verification Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-7 space-y-6">
          {formError && (
            <div className="p-3.5 rounded-md border border-[#E5C5C1] bg-[#F9EAE8] text-xs font-medium text-[#8C2D2D]">
              {formError}
            </div>
          )}

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#171614]">
              01. Recipient & Delivery Address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                <span>Full Name *</span>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Sara Ahmed"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md focus:outline-none focus:border-[#1B3B33]"
                />
              </label>

              <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                <span>Phone Number (COD Verification) *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md focus:outline-none focus:border-[#1B3B33]"
                />
              </label>
            </div>

            <label className="block space-y-1.5 text-xs font-medium text-[#3F3B36]">
              <span>Email Address (for digital receipt)</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md focus:outline-none focus:border-[#1B3B33]"
              />
            </label>

            <label className="block space-y-1.5 text-xs font-medium text-[#3F3B36]">
              <span>Street Address *</span>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House 14, Tariq Road, PECHS Block 2"
                className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md focus:outline-none focus:border-[#1B3B33]"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                <span>City *</span>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md focus:outline-none focus:border-[#1B3B33]"
                />
              </label>

              <label className="space-y-1.5 text-xs font-medium text-[#3F3B36]">
                <span>Postal Code *</span>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="54660"
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF9F6] border border-[#DCD6CA] rounded-md focus:outline-none focus:border-[#1B3B33]"
                />
              </label>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E6E1D8] space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#171614]">
              02. Payment Method
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod('COD')}
                className={`p-4 text-left rounded-lg border transition-colors cursor-pointer ${
                  paymentMethod === 'COD'
                    ? 'border-[#1B3B33] bg-[#EFECE5]'
                    : 'border-[#DCD6CA] bg-[#FAF9F6] hover:border-[#171614]'
                }`}
              >
                <p className="text-sm font-semibold text-[#171614]">
                  Cash on Delivery (COD)
                </p>
                <p className="text-xs text-[#5E5850] mt-1">
                  Pay {formatMoney(totalPkr, currency)} upon courier arrival.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('Card')}
                className={`p-4 text-left rounded-lg border transition-colors cursor-pointer ${
                  paymentMethod === 'Card'
                    ? 'border-[#1B3B33] bg-[#EFECE5]'
                    : 'border-[#DCD6CA] bg-[#FAF9F6] hover:border-[#171614]'
                }`}
              >
                <p className="text-sm font-semibold text-[#171614]">
                  Bank Transfer / Card on Invoice
                </p>
                <p className="text-xs text-[#5E5850] mt-1">
                  Receive instant studio invoice & IBAN link upon confirmation.
                </p>
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold bg-[#1B3B33] text-[#FAF9F6] rounded-md hover:bg-[#142D27] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <PackageCheck className="w-4 h-4" />
            <span>Confirm Order · {formatMoney(totalPkr, currency)}</span>
          </button>
        </form>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5 p-6 sm:p-8 rounded-lg border border-[#E6E1D8] bg-[#F4F1EA] space-y-5 lg:sticky lg:top-24">
          <h2 className="font-editorial text-2xl font-semibold text-[#171614]">
            Order Summary
          </h2>

          <div className="divide-y divide-[#E2DDD4]">
            {cart.map((item) => (
              <div key={item.key} className="py-3.5 flex gap-3.5 items-center">
                <div className="w-14 h-18 rounded overflow-hidden border border-[#DCD6CA] shrink-0">
                  <StudioMedia
                    src={item.imageUrl}
                    alt={item.name}
                    editorialPlate={item.editorialPlate}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#171614] truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6B655E]">
                    Size {item.size} · {item.color} · Qty {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-medium text-[#171614] tabular-nums shrink-0">
                  {formatMoney(item.pricePkr * item.quantity, currency)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#DCD6CA] space-y-2 text-xs">
            <div className="flex justify-between text-[#5E5850]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatMoney(subtotalPkr, currency)}</span>
            </div>
            {discountPkr > 0 && (
              <div className="flex justify-between text-[#1B3B33]">
                <span>Promo ({promoCode})</span>
                <span className="tabular-nums">-{formatMoney(discountPkr, currency)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5E5850]">
              <span>Express Delivery</span>
              <span className="tabular-nums">
                {shippingPkr === 0 ? 'Complimentary' : formatMoney(shippingPkr, currency)}
              </span>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#171614] pt-3 border-t border-[#DCD6CA]">
              <span>Total</span>
              <span className="tabular-nums">{formatMoney(totalPkr, currency)}</span>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
