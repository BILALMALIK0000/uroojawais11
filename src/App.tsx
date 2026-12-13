import React from 'react';
import { Check, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { StoreProvider, useStore } from './context/StoreContext';
import { AtelierPage } from './pages/AtelierPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { HomePage } from './pages/HomePage';
import { LookbookPage } from './pages/LookbookPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShopPage } from './pages/ShopPage';

const StorefrontShell: React.FC = () => {
  const { currentPage, toastMessage, dismissToast, openCart } = useStore();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'shop':
        return <ShopPage />;
      case 'collections':
        return <CollectionsPage />;
      case 'lookbook':
        return <LookbookPage />;
      case 'atelier':
        return <AtelierPage />;
      case 'product':
        return <ProductDetailPage />;
      case 'checkout':
        return <CheckoutPage mode="checkout" />;
      case 'orders':
        return <CheckoutPage mode="orders" />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#171614]">
      <Navbar />

      <div className="flex-1">{renderPage()}</div>

      <Footer />
      <CartDrawer />

      {/* Subtle Add-to-Bag / Wishlist Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#171614] text-[#FAF9F6] px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 text-xs"
        >
          <Check className="w-4 h-4 text-[#8FB9A8] shrink-0" />
          <span className="flex-1">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              dismissToast();
              openCart();
            }}
            className="font-semibold underline underline-offset-2 whitespace-nowrap cursor-pointer"
          >
            View Bag
          </button>
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <StorefrontShell />
    </StoreProvider>
  );
}
