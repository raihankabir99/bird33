import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { getProductById, type Locale } from "@/data/catalog";
import { COPY, INITIAL_DEMO_ORDERS, type DemoOrder } from "@/data/store-copy";
import { calculateShippingSar, formatSar, updateCartLine, type CartLine } from "@/lib/commerce";

const STORAGE_KEYS = {
  locale: "birdlovers_locale_v1",
  cart: "birdlovers_cart_v1",
  wishlist: "birdlovers_wishlist_v1",
  orders: "birdlovers_demo_orders_v1",
  compare: "birdlovers_compare_v1",
  savedGuides: "birdlovers_saved_guides_v1",
  recentlyViewed: "birdlovers_recent_v1",
};

interface StoreContextValue {
  locale: Locale;
  isRtl: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  cart: CartLine[];
  cartCount: number;
  cartSubtotal: number;
  shippingSar: number;
  cartTotal: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (productId: string, quantity?: number) => void;
  setItemQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;
  compareIds: string[];
  isCompared: (productId: string) => boolean;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  savedGuideSlugs: string[];
  isGuideSaved: (slug: string) => boolean;
  toggleSavedGuide: (slug: string) => void;
  recentlyViewedIds: string[];
  recordRecentlyViewed: (productId: string) => void;
  demoOrders: DemoOrder[];
  placeDemoOrder: () => DemoOrder | null;
  formatPrice: (sar: number) => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [savedGuideSlugs, setSavedGuideSlugs] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(INITIAL_DEMO_ORDERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const savedLocale = window.localStorage.getItem(STORAGE_KEYS.locale);
    if (savedLocale === "ar" || savedLocale === "en") {
      setLocaleState(savedLocale);
    }
    setCart(safeParseJson<CartLine[]>(window.localStorage.getItem(STORAGE_KEYS.cart), []));
    setWishlist(safeParseJson<string[]>(window.localStorage.getItem(STORAGE_KEYS.wishlist), []));
    setCompareIds(safeParseJson<string[]>(window.localStorage.getItem(STORAGE_KEYS.compare), []));
    setSavedGuideSlugs(
      safeParseJson<string[]>(window.localStorage.getItem(STORAGE_KEYS.savedGuides), []),
    );
    setRecentlyViewedIds(
      safeParseJson<string[]>(window.localStorage.getItem(STORAGE_KEYS.recentlyViewed), []),
    );
    const savedOrders = window.localStorage.getItem(STORAGE_KEYS.orders);
    if (savedOrders !== null) {
      setDemoOrders(safeParseJson<DemoOrder[]>(savedOrders, INITIAL_DEMO_ORDERS));
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEYS.locale, locale);
    }
  }, [locale, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds, hydrated]);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEYS.savedGuides, JSON.stringify(savedGuideSlugs));
    }
  }, [savedGuideSlugs, hydrated]);

  useEffect(() => {
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEYS.recentlyViewed, JSON.stringify(recentlyViewedIds));
    }
  }, [recentlyViewedIds, hydrated]);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(demoOrders));
  }, [demoOrders, hydrated]);

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.quantity, 0), [cart]);

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, line) => {
        const product = getProductById(line.productId);
        return sum + (product ? product.priceSar * line.quantity : 0);
      }, 0),
    [cart],
  );

  const shippingSar = useMemo(() => calculateShippingSar(cartSubtotal), [cartSubtotal]);
  const cartTotal = cartSubtotal + shippingSar;

  const addToCart = (productId: string, quantity = 1) => {
    const product = getProductById(productId);
    if (!product || !product.inStock) return;
    setCart((prev) => updateCartLine(prev, productId, quantity, "add"));
    toast.success(COPY[locale].product.addedToCart, {
      description: product.name[locale],
    });
  };

  const setItemQuantity = (productId: string, quantity: number) => {
    setCart((prev) => updateCartLine(prev, productId, quantity, "set"));
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((line) => line.productId !== productId));
  };

  const clearCart = () => setCart([]);

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const isCompared = (productId: string) => compareIds.includes(productId);

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        toast.info(
          locale === "ar"
            ? "يمكن مقارنة ٤ طيور كحد أقصى في نفس الوقت."
            : "You can compare up to 4 birds at once.",
        );
        return prev;
      }
      return [...prev, productId];
    });
  };

  const clearCompare = () => setCompareIds([]);

  const isGuideSaved = (slug: string) => savedGuideSlugs.includes(slug);

  const toggleSavedGuide = (slug: string) => {
    setSavedGuideSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  };

  const recordRecentlyViewed = (productId: string) => {
    setRecentlyViewedIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 6);
      if (next.length === prev.length && next.every((id, idx) => id === prev[idx])) {
        return prev;
      }
      return next;
    });
  };

  const placeDemoOrder = (): DemoOrder | null => {
    if (cart.length === 0) return null;
    const now = new Date();
    const code = `BL-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newOrder: DemoOrder = {
      id: code,
      date: now.toISOString().slice(0, 10),
      status: { en: "Confirmed (Demo)", ar: "تم التأكيد (تجريبي)" },
      totalSar: cartTotal,
      itemCount: cartCount,
    };
    setDemoOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    toast.success(COPY[locale].cart.checkoutSuccess, { description: code });
    return newOrder;
  };

  const value: StoreContextValue = {
    locale,
    isRtl: locale === "ar",
    setLocale: setLocaleState,
    toggleLocale: () => setLocaleState((prev) => (prev === "en" ? "ar" : "en")),
    cart,
    cartCount,
    cartSubtotal,
    shippingSar,
    cartTotal,
    cartOpen,
    setCartOpen,
    addToCart,
    setItemQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    isWishlisted,
    toggleWishlist,
    compareIds,
    isCompared,
    toggleCompare,
    clearCompare,
    savedGuideSlugs,
    isGuideSaved,
    toggleSavedGuide,
    recentlyViewedIds,
    recordRecentlyViewed,
    demoOrders,
    placeDemoOrder,
    formatPrice: (sar: number) => formatSar(sar, locale),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
