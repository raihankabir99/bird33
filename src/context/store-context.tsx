import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";
import { CATEGORIES, getProductById, type CategoryItem, type Locale } from "@/data/catalog";
import { COPY, INITIAL_DEMO_ORDERS, type DemoOrder } from "@/data/store-copy";
import {
  DEFAULT_STORE_CONFIG,
  DEFAULT_VISIBLE_SECTIONS,
  STORE_PRESETS,
  resolveCategoryOrder,
  resolveOrderedCategories,
  resolveSectionOrder,
  type StoreConfig,
} from "@/config/store-config";
import {
  calculateShippingSar,
  formatCurrencyAmount,
  updateCartLine,
  type CartLine,
} from "@/lib/commerce";

const STORAGE_KEYS = {
  locale: "birdlovers_locale_v1",
  cart: "birdlovers_cart_v1",
  wishlist: "birdlovers_wishlist_v1",
  orders: "birdlovers_demo_orders_v1",
  compare: "birdlovers_compare_v1",
  savedGuides: "birdlovers_saved_guides_v1",
  recentlyViewed: "birdlovers_recent_v1",
  storeConfig: "birdlovers_store_config_v1",
};

interface StoreContextValue {
  locale: Locale;
  isRtl: boolean;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  storeConfig: StoreConfig;
  enabledCategories: CategoryItem[];
  lastSavedAt: string | null;
  confirmLocalSave: () => void;
  updateStoreConfig: (updater: (prev: StoreConfig) => StoreConfig) => void;
  applyStorePreset: (presetId: string) => void;
  resetStoreConfig: () => void;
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
  updateDemoOrderStatus: (orderId: string, status: { en: string; ar: string }) => void;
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

function mergeWithDefaultConfig(partial: Partial<StoreConfig> | null): StoreConfig {
  if (!partial) return DEFAULT_STORE_CONFIG;
  const mergedIdentity = {
    ...DEFAULT_STORE_CONFIG.identity,
    ...(partial.identity ?? {}),
  };
  const legacyDefaultNamesEn = new Set(["Sakan Pet Store", "Sakan", "Nestia"]);
  const legacyDefaultNamesAr = new Set(["متجر سكن للحيوانات الأليفة", "سكن"]);
  if (mergedIdentity.name?.en && legacyDefaultNamesEn.has(mergedIdentity.name.en)) {
    mergedIdentity.name = {
      ...mergedIdentity.name,
      en: DEFAULT_STORE_CONFIG.identity.name.en,
    };
  }
  if (mergedIdentity.name?.ar && legacyDefaultNamesAr.has(mergedIdentity.name.ar)) {
    mergedIdentity.name = {
      ...mergedIdentity.name,
      ar: DEFAULT_STORE_CONFIG.identity.name.ar,
    };
  }
  if (
    mergedIdentity.description?.en ===
    "Nestia pet store featuring curated essentials for cats, dogs, birds, aquatics, and small pets with Arabic RTL and English support."
  ) {
    mergedIdentity.description = {
      ...mergedIdentity.description,
      en: DEFAULT_STORE_CONFIG.identity.description.en,
    };
  }
  if (!mergedIdentity.logoImageUrl && mergedIdentity.logoMode !== "icon") {
    mergedIdentity.logoImageUrl = DEFAULT_STORE_CONFIG.identity.logoImageUrl;
  }

  const rawAppearance = partial.appearance ?? ({} as Partial<StoreConfig["appearance"]>);
  const mergedAnnouncement =
    rawAppearance.announcement?.en ===
    "Nestia Pet Store · Free local delivery over 300 SAR (Sample Rule)"
      ? {
          ...rawAppearance.announcement,
          en: DEFAULT_STORE_CONFIG.appearance.announcement.en,
        }
      : (rawAppearance.announcement ?? DEFAULT_STORE_CONFIG.appearance.announcement);

  const mergedHeroEyebrow =
    rawAppearance.heroEyebrow?.en === "Nestia · Thoughtful Pet Care"
      ? {
          ...rawAppearance.heroEyebrow,
          en: DEFAULT_STORE_CONFIG.appearance.heroEyebrow.en,
        }
      : (rawAppearance.heroEyebrow ?? DEFAULT_STORE_CONFIG.appearance.heroEyebrow);

  const mergedHeroSecondaryCta =
    rawAppearance.heroSecondaryCta?.en === "Customize Store" ||
    rawAppearance.heroSecondaryCta?.ar === "تخصيص المتجر"
      ? DEFAULT_STORE_CONFIG.appearance.heroSecondaryCta
      : (rawAppearance.heroSecondaryCta ?? DEFAULT_STORE_CONFIG.appearance.heroSecondaryCta);

  const mergedPromoCta =
    rawAppearance.promoCta?.en === "Open Store Customizer" ||
    rawAppearance.promoCta?.ar === "فتح أداة التخصيص"
      ? DEFAULT_STORE_CONFIG.appearance.promoCta
      : (rawAppearance.promoCta ?? DEFAULT_STORE_CONFIG.appearance.promoCta);

  const rawLoc = partial.localization ?? ({} as Partial<StoreConfig["localization"]>);
  const enabledLanguages: Locale[] =
    Array.isArray(rawLoc.enabledLanguages) && rawLoc.enabledLanguages.length > 0
      ? rawLoc.enabledLanguages.filter((l): l is Locale => l === "ar" || l === "en")
      : DEFAULT_STORE_CONFIG.localization.enabledLanguages;

  const mergedBusiness = {
    ...DEFAULT_STORE_CONFIG.business,
    ...(partial.business ?? {}),
  };
  if (mergedBusiness.phone === "+966 13 580 0194") {
    mergedBusiness.phone = DEFAULT_STORE_CONFIG.business.phone;
  }

  return {
    presetId: partial.presetId ?? DEFAULT_STORE_CONFIG.presetId,
    identity: mergedIdentity,
    business: mergedBusiness,
    localization: {
      ...DEFAULT_STORE_CONFIG.localization,
      ...rawLoc,
      enabledLanguages:
        enabledLanguages.length > 0
          ? enabledLanguages
          : DEFAULT_STORE_CONFIG.localization.enabledLanguages,
    },
    appearance: {
      ...DEFAULT_STORE_CONFIG.appearance,
      ...rawAppearance,
      announcement: mergedAnnouncement,
      heroEyebrow: mergedHeroEyebrow,
      heroSecondaryCta: mergedHeroSecondaryCta,
      promoCta: mergedPromoCta,
      heroImageUrl: rawAppearance.heroImageUrl ?? DEFAULT_STORE_CONFIG.appearance.heroImageUrl,
      categoryOrder: resolveCategoryOrder(rawAppearance.categoryOrder),
      categoryImages: rawAppearance.categoryImages ?? {},
      visibleSections: {
        ...DEFAULT_VISIBLE_SECTIONS,
        ...(rawAppearance.visibleSections ?? {}),
      },
      sectionOrder: resolveSectionOrder(rawAppearance.sectionOrder),
      hiddenProductIds: Array.isArray(rawAppearance.hiddenProductIds)
        ? rawAppearance.hiddenProductIds
        : [],
      paymentMethods: {
        ...DEFAULT_STORE_CONFIG.appearance.paymentMethods,
        ...(rawAppearance.paymentMethods ?? {}),
      },
    },
    policies: { ...DEFAULT_STORE_CONFIG.policies, ...(partial.policies ?? {}) },
  };
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(DEFAULT_STORE_CONFIG);
  const [locale, setLocaleState] = useState<Locale>(
    DEFAULT_STORE_CONFIG.localization.defaultLanguage,
  );
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [savedGuideSlugs, setSavedGuideSlugs] = useState<string[]>([]);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [demoOrders, setDemoOrders] = useState<DemoOrder[]>(INITIAL_DEMO_ORDERS);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  useEffect(() => {
    const savedConfig = safeParseJson<Partial<StoreConfig> | null>(
      window.localStorage.getItem(STORAGE_KEYS.storeConfig),
      null,
    );
    const mergedConfig = mergeWithDefaultConfig(savedConfig);
    setStoreConfig(mergedConfig);

    const savedLocale = window.localStorage.getItem(STORAGE_KEYS.locale);
    const allowedLangs = mergedConfig.localization.enabledLanguages;
    if ((savedLocale === "ar" || savedLocale === "en") && allowedLangs.includes(savedLocale)) {
      setLocaleState(savedLocale);
    } else if (allowedLangs.includes(mergedConfig.localization.defaultLanguage)) {
      setLocaleState(mergedConfig.localization.defaultLanguage);
    } else {
      setLocaleState(allowedLangs[0] ?? "ar");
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
    const allowedLangs = storeConfig.localization.enabledLanguages;
    const firstLang = allowedLangs[0];
    if (firstLang && !allowedLangs.includes(locale)) {
      setLocaleState(firstLang);
      return;
    }
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEYS.locale, locale);
    }
  }, [locale, hydrated, storeConfig.localization.enabledLanguages]);

  // Apply live theme overrides cleanly onto CSS custom properties & document attributes
  useEffect(() => {
    const root = document.documentElement;
    if (storeConfig.identity.primaryColor) {
      root.style.setProperty("--primary", storeConfig.identity.primaryColor);
      root.style.setProperty(
        "--primary-hover",
        `color-mix(in srgb, ${storeConfig.identity.primaryColor} 84%, black)`,
      );
      root.style.setProperty("--ring", storeConfig.identity.primaryColor);
    }
    if (storeConfig.identity.secondaryBgColor) {
      root.style.setProperty("--surface", storeConfig.identity.secondaryBgColor);
    }
    if (storeConfig.identity.accentColor) {
      root.style.setProperty("--accent-gold", storeConfig.identity.accentColor);
    }
    if (storeConfig.identity.saleColor) {
      root.style.setProperty("--sale", storeConfig.identity.saleColor);
    }
    root.dataset["font"] = storeConfig.identity.displayFont;

    const nextFavicon = storeConfig.identity.faviconUrl.trim();
    if (nextFavicon) {
      const iconEl = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (iconEl) iconEl.href = nextFavicon;
      const appleEl = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]');
      if (appleEl) appleEl.href = nextFavicon;
    }

    if (hydrated) {
      window.localStorage.setItem(STORAGE_KEYS.storeConfig, JSON.stringify(storeConfig));
      setLastSavedAt(new Date().toISOString());
    }
  }, [storeConfig, hydrated]);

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

  const enabledCategories = useMemo(
    () =>
      resolveOrderedCategories(
        CATEGORIES,
        storeConfig.appearance.categoryOrder,
        storeConfig.appearance.enabledCategories,
        storeConfig.appearance.categoryImages,
      ),
    [
      storeConfig.appearance.categoryOrder,
      storeConfig.appearance.enabledCategories,
      storeConfig.appearance.categoryImages,
    ],
  );

  const confirmLocalSave = () => {
    window.localStorage.setItem(STORAGE_KEYS.storeConfig, JSON.stringify(storeConfig));
    setLastSavedAt(new Date().toISOString());
    toast.success(
      locale === "ar"
        ? "تم تأكيد حفظ الإعدادات محلياً في المتصفح (localStorage)."
        : "Store configuration saved locally in this browser (localStorage).",
    );
  };

  const updateStoreConfig = (updater: (prev: StoreConfig) => StoreConfig) => {
    setStoreConfig((prev) => updater(prev));
  };

  const applyStorePreset = (presetId: string) => {
    const preset = STORE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setStoreConfig((prev) => ({
      ...prev,
      presetId: preset.id,
      identity: { ...prev.identity, ...(preset.patch.identity ?? {}) },
      appearance: {
        ...prev.appearance,
        ...(preset.patch.appearance ?? {}),
        categoryOrder: resolveCategoryOrder(
          preset.patch.appearance?.categoryOrder ?? preset.patch.appearance?.enabledCategories,
        ),
        sectionOrder: resolveSectionOrder(preset.patch.appearance?.sectionOrder),
      },
    }));
    toast.success(
      locale === "ar" ? `تم تطبيق قالب: ${preset.label.ar}` : `Applied preset: ${preset.label.en}`,
    );
  };

  const resetStoreConfig = () => {
    setStoreConfig(DEFAULT_STORE_CONFIG);
    toast.info(
      locale === "ar"
        ? "تمت استعادة الإعدادات الافتراضية للمتجر."
        : "Store configuration reset to default settings.",
    );
  };

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.quantity, 0), [cart]);

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, line) => {
        const product = getProductById(line.productId);
        return sum + (product ? product.priceSar * line.quantity : 0);
      }, 0),
    [cart],
  );

  const shippingSar = useMemo(
    () =>
      calculateShippingSar(
        cartSubtotal,
        storeConfig.localization.freeShippingThreshold,
        storeConfig.localization.standardShippingFee,
      ),
    [
      cartSubtotal,
      storeConfig.localization.freeShippingThreshold,
      storeConfig.localization.standardShippingFee,
    ],
  );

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
            ? "يمكن مقارنة 4 طيور كحد أقصى في نفس الوقت."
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
    const code = `NST-${now.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const newOrder: DemoOrder = {
      id: code,
      date: now.toISOString().slice(0, 10),
      status: { en: "Demo Preview Saved", ar: "محفوظ للمعاينة (تجريبي)" },
      totalSar: cartTotal,
      itemCount: cartCount,
    };
    setDemoOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    toast.success(COPY[locale].cart.checkoutSuccess, { description: code });
    return newOrder;
  };

  const updateDemoOrderStatus = (orderId: string, status: { en: string; ar: string }) => {
    setDemoOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const setLocale = (nextLocale: Locale) => {
    setLocaleState(nextLocale);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEYS.locale, nextLocale);
      document.documentElement.dir = nextLocale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = nextLocale;
    }
  };

  const toggleLocale = () => {
    const enabled = storeConfig.localization.enabledLanguages;
    if (enabled.length <= 1) return;
    setLocale(locale === "en" ? "ar" : "en");
  };

  const value: StoreContextValue = {
    locale,
    isRtl: locale === "ar",
    setLocale,
    toggleLocale,
    storeConfig,
    enabledCategories,
    lastSavedAt,
    confirmLocalSave,
    updateStoreConfig,
    applyStorePreset,
    resetStoreConfig,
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
    updateDemoOrderStatus,
    formatPrice: (sar: number) =>
      formatCurrencyAmount(sar, locale, storeConfig.localization.currency),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
