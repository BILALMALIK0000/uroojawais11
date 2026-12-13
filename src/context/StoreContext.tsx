import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  FREE_DELIVERY_THRESHOLD_PKR,
  PRODUCTS,
  STANDARD_DELIVERY_PKR,
} from '../data/catalog';
import {
  CartItem,
  CurrencyCode,
  CustomMeasurements,
  GarmentSize,
  OrderRecord,
  PageRoute,
  Product,
} from '../types/store';

interface AddToCartOptions {
  product: Product;
  size: GarmentSize;
  color: string;
  quantity?: number;
  customMeasurements?: CustomMeasurements;
  openDrawer?: boolean;
}

interface StoreContextValue {
  currentPage: PageRoute;
  selectedProductId: string;
  shopCollectionFilter: string;
  navigateTo: (page: PageRoute, options?: { productId?: string; collectionId?: string }) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  cart: CartItem[];
  bagCount: number;
  subtotalPkr: number;
  discountPkr: number;
  shippingPkr: number;
  totalPkr: number;
  promoCode: string;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  clearPromoCode: () => void;
  addToCart: (opts: AddToCartOptions) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  toastMessage: string | null;
  dismissToast: () => void;
  orders: OrderRecord[];
  lastPlacedOrder: OrderRecord | null;
  placeOrder: (details: {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: 'COD' | 'Card';
  }) => OrderRecord;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const CART_STORAGE_KEY = 'urooj_awais_cart_v1';
const WISHLIST_STORAGE_KEY = 'urooj_awais_wishlist_v1';
const ORDERS_STORAGE_KEY = 'urooj_awais_orders_v1';
const CURRENCY_STORAGE_KEY = 'urooj_awais_currency_v1';

function parseHashRoute(): { page: PageRoute; productId: string; collectionId: string } {
  if (typeof window === 'undefined') {
    return { page: 'home', productId: PRODUCTS[0].id, collectionId: 'all' };
  }
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw || raw === 'home') {
    return { page: 'home', productId: PRODUCTS[0].id, collectionId: 'all' };
  }
  const [segment, param] = raw.split('/');
  if (segment === 'product' && param) {
    const exists = PRODUCTS.some((p) => p.id === param);
    return {
      page: 'product',
      productId: exists ? param : PRODUCTS[0].id,
      collectionId: 'all',
    };
  }
  if (segment === 'shop') {
    return {
      page: 'shop',
      productId: PRODUCTS[0].id,
      collectionId: param || 'all',
    };
  }
  const validPages: PageRoute[] = [
    'home',
    'shop',
    'collections',
    'lookbook',
    'atelier',
    'checkout',
    'orders',
  ];
  if (validPages.includes(segment as PageRoute)) {
    return {
      page: segment as PageRoute,
      productId: PRODUCTS[0].id,
      collectionId: 'all',
    };
  }
  return { page: 'home', productId: PRODUCTS[0].id, collectionId: 'all' };
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialRoute = useMemo(() => parseHashRoute(), []);
  const [currentPage, setCurrentPage] = useState<PageRoute>(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState<string>(initialRoute.productId);
  const [shopCollectionFilter, setShopCollectionFilter] = useState<string>(
    initialRoute.collectionId
  );

  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    try {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved === 'PKR' || saved === 'USD' || saved === 'GBP') return saved;
    } catch {
      // ignore storage errors
    }
    return 'PKR';
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as CartItem[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as string[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) return JSON.parse(raw) as OrderRecord[];
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [lastPlacedOrder, setLastPlacedOrder] = useState<OrderRecord | null>(null);
  const [promoCode, setPromoCode] = useState<string>('');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      setSelectedProductId(parsed.productId);
      setShopCollectionFilter(parsed.collectionId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback(
    (page: PageRoute, options?: { productId?: string; collectionId?: string }) => {
      setCurrentPage(page);
      if (options?.productId) {
        setSelectedProductId(options.productId);
      }
      if (options?.collectionId !== undefined) {
        setShopCollectionFilter(options.collectionId);
      } else if (page !== 'shop') {
        setShopCollectionFilter('all');
      }

      let nextHash = `#/${page}`;
      if (page === 'product' && options?.productId) {
        nextHash = `#/product/${options.productId}`;
      } else if (page === 'shop' && options?.collectionId && options.collectionId !== 'all') {
        nextHash = `#/shop/${options.collectionId}`;
      }
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    ({
      product,
      size,
      color,
      quantity = 1,
      customMeasurements,
      openDrawer = true,
    }: AddToCartOptions) => {
      const customSig = customMeasurements
        ? `${customMeasurements.chest}-${customMeasurements.waist}-${customMeasurements.length}`
        : '';
      const key = `${product.id}__${size}__${color}__${customSig}`;

      setCart((prev) => {
        const existingIndex = prev.findIndex((item) => item.key === key);
        if (existingIndex >= 0) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            category: product.category,
            pricePkr: product.pricePkr,
            imageUrl: product.imageUrl,
            editorialPlate: product.editorialPlate,
            size,
            color,
            quantity,
            customMeasurements,
          },
        ];
      });

      setToastMessage(`Added ${product.name} (${size}) to your bag`);
      if (openDrawer) {
        setIsCartOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      setToastMessage(exists ? 'Removed from saved pieces' : 'Saved to your wishlist');
      return next;
    });
  }, []);

  const applyPromoCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: 'Enter a promo code to apply.' };
    }
    if (normalized === 'UROOJ10' || normalized === 'ATELIER10') {
      setPromoCode(normalized);
      return { ok: true, message: `${normalized} applied — 10% courtesy privilege.` };
    }
    return { ok: false, message: 'Code not recognized. Try UROOJ10 for 10% off.' };
  }, []);

  const clearPromoCode = useCallback(() => {
    setPromoCode('');
  }, []);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotalPkr = useMemo(
    () => cart.reduce((sum, item) => sum + item.pricePkr * item.quantity, 0),
    [cart]
  );

  const discountPkr = useMemo(() => {
    if (promoCode === 'UROOJ10' || promoCode === 'ATELIER10') {
      return Math.round(subtotalPkr * 0.1);
    }
    return 0;
  }, [promoCode, subtotalPkr]);

  const discountedSubtotal = Math.max(0, subtotalPkr - discountPkr);

  const shippingPkr = useMemo(() => {
    if (cart.length === 0) return 0;
    return discountedSubtotal >= FREE_DELIVERY_THRESHOLD_PKR ? 0 : STANDARD_DELIVERY_PKR;
  }, [cart.length, discountedSubtotal]);

  const totalPkr = discountedSubtotal + shippingPkr;

  const placeOrder = useCallback(
    (details: {
      customerName: string;
      phone: string;
      email: string;
      address: string;
      city: string;
      postalCode: string;
      paymentMethod: 'COD' | 'Card';
    }): OrderRecord => {
      const hasCustom = cart.some((item) => item.size === 'Custom');
      const randomNum = 1040 + orders.length + Math.floor(Math.random() * 15);
      const record: OrderRecord = {
        orderNumber: `UA-${randomNum}`,
        createdAt: new Date().toISOString(),
        ...details,
        promoCode: promoCode || undefined,
        subtotalPkr,
        discountPkr,
        shippingPkr,
        totalPkr,
        status: hasCustom ? 'Tailoring in Progress' : 'Confirmed — Preparing Shipment',
        items: [...cart],
      };
      setOrders((prev) => [record, ...prev]);
      setLastPlacedOrder(record);
      setCart([]);
      setPromoCode('');
      return record;
    },
    [cart, discountPkr, orders.length, promoCode, shippingPkr, subtotalPkr, totalPkr]
  );

  const value: StoreContextValue = {
    currentPage,
    selectedProductId,
    shopCollectionFilter,
    navigateTo,
    currency,
    setCurrency,
    cart,
    bagCount,
    subtotalPkr,
    discountPkr,
    shippingPkr,
    totalPkr,
    promoCode,
    applyPromoCode,
    clearPromoCode,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    isCartOpen,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    wishlistIds,
    toggleWishlist,
    toastMessage,
    dismissToast: () => setToastMessage(null),
    orders,
    lastPlacedOrder,
    placeOrder,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
