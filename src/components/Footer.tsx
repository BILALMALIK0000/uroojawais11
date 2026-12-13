import React from 'react';
import { useStore } from '../context/StoreContext';
import { CurrencyCode } from '../types/store';

export const Footer: React.FC = () => {
  const { navigateTo, currency, setCurrency, orders } = useStore();

  return (
    <footer className="border-t border-[#E6E1D8] bg-[#F4F1EA] text-[#171614] mt-20">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <p className="font-editorial text-2xl font-semibold tracking-tight">
            Urooj Awais
          </p>
          <p className="text-sm text-[#5E5850] leading-relaxed max-w-xs">
            Contemporary South Asian luxury pret, hand-worked formals, and tailored menswear crafted in small batches.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5850]">
            Storefront
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() => navigateTo('shop')}
                className="hover:text-[#1B3B33] transition-colors cursor-pointer"
              >
                Shop All Pieces
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateTo('collections')}
                className="hover:text-[#1B3B33] transition-colors cursor-pointer"
              >
                Seasonal Collections
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateTo('lookbook')}
                className="hover:text-[#1B3B33] transition-colors cursor-pointer"
              >
                Editorial Lookbook
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateTo('atelier')}
                className="hover:text-[#1B3B33] transition-colors cursor-pointer"
              >
                Atelier & Appointments
              </button>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5850]">
            Client Services
          </h3>
          <ul className="space-y-2 text-sm text-[#3F3B36]">
            <li>
              <button
                type="button"
                onClick={() => navigateTo('orders')}
                className="hover:text-[#1B3B33] transition-colors cursor-pointer"
              >
                Order History ({orders.length})
              </button>
            </li>
            <li>Cash on Delivery across Pakistan</li>
            <li>Complimentary shipping above PKR 25,000</li>
            <li>Studio Hours: Mon–Sat, 11:00–20:00</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5E5850]">
            Currency & Studios
          </h3>
          <div className="inline-flex items-center p-1 bg-[#EAE5DC] rounded-md gap-1">
            {(['PKR', 'USD', 'GBP'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-3 py-1.5 text-xs font-medium rounded transition-colors cursor-pointer ${
                  currency === code
                    ? 'bg-[#FAF9F6] text-[#171614] shadow-xs'
                    : 'text-[#5E5850] hover:text-[#171614]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
          <div className="pt-1 space-y-1.5 text-xs text-[#5E5850] leading-relaxed">
            <p>Flagship Studio: Tariq Road, Karachi</p>
            <p>
              WhatsApp Orders:{' '}
              <a
                href="https://wa.me/923329199090"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1B3B33] hover:underline underline-offset-4 tabular-nums"
              >
                0332-9199090
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-[#E6E1D8]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B655E]">
          <span>© {new Date().getFullYear()} Urooj Awais Atelier · Tariq Road, Karachi.</span>
          <span>Promo privilege: UROOJ10 for 10% off your first order</span>
        </div>
      </div>
    </footer>
  );
};
