import type { BilingualText, CategoryId, CategoryItem, Locale } from "@/data/catalog";
import officialBrandLogo from "@/assets/brand-logo.png";
import {
  buildCanonicalUrl,
  buildSeoLinks,
  resolvePreferredLocale,
  toAbsoluteSiteUrl,
} from "@/lib/i18n-routing";

export type CurrencyCode = "SAR" | "AED" | "USD";
export const OFFICIAL_BRAND_LOGO = officialBrandLogo;
export const OFFICIAL_FAVICON_URL =
  "/assets/aistudio/make_this_as_logo_bca0d5cb-removebg-preview_f5f20e44.png";

export type HomepageSectionKey =
  | "categories"
  | "collection"
  | "brands"
  | "careGuides"
  | "benefits"
  | "about"
  | "reviews"
  | "newsletter"
  | "contact";

export type HomepageSectionVisibility = Record<HomepageSectionKey, boolean>;

export const DEFAULT_VISIBLE_SECTIONS: HomepageSectionVisibility = {
  categories: true,
  collection: true,
  brands: true,
  careGuides: true,
  benefits: true,
  about: true,
  reviews: true,
  newsletter: true,
  contact: true,
};

export const DEFAULT_SECTION_ORDER: HomepageSectionKey[] = [
  "categories",
  "collection",
  "brands",
  "careGuides",
  "benefits",
  "about",
  "reviews",
  "newsletter",
  "contact",
];

export interface StoreConfig {
  presetId: string;
  identity: {
    name: BilingualText;
    tagline: BilingualText;
    description: BilingualText;
    logoMode: "image" | "icon";
    logoMark: "paw" | "bird" | "leaf" | "spark";
    logoImageUrl: string;
    faviconUrl: string;
    primaryColor: string;
    secondaryBgColor: string;
    accentColor: string;
    saleColor: string;
    displayFont: "editorial" | "modern";
  };
  business: {
    phone: string;
    whatsappNumber: string;
    email: string;
    city: BilingualText;
    address: BilingualText;
    googleMapsUrl: string;
    hours: BilingualText;
    instagramUrl: string;
    xUrl: string;
    showContactDetails: boolean;
  };
  localization: {
    defaultLanguage: Locale;
    availableLanguages: Locale[];
    enabledLanguages: Locale[];
    currency: CurrencyCode;
    freeShippingThreshold: number;
    standardShippingFee: number;
    vatPercent: number;
  };
  appearance: {
    announcement: BilingualText;
    heroEyebrow: BilingualText;
    heroTitle: BilingualText;
    heroSubtitle: BilingualText;
    heroPrimaryCta: BilingualText;
    heroSecondaryCta: BilingualText;
    heroImageUrl: string;
    promoTitle: BilingualText;
    promoBody: BilingualText;
    promoCta: BilingualText;
    enabledCategories: CategoryId[];
    categoryOrder: CategoryId[];
    categoryImages: Partial<Record<CategoryId, string>>;
    visibleSections: HomepageSectionVisibility;
    sectionOrder: HomepageSectionKey[];
    hiddenProductIds: string[];
    paymentMethods: {
      mada: boolean;
      applePay: boolean;
      cod: boolean;
    };
  };
  policies: {
    shipping: BilingualText;
    returns: BilingualText;
    privacy: BilingualText;
    terms: BilingualText;
  };
}

export const ALL_CATEGORY_IDS: CategoryId[] = [
  "cats",
  "dogs",
  "birds",
  "fish",
  "small-pets",
  "food",
  "toys",
  "accessories",
  "care",
  "grooming",
  "cages",
];

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  presetId: "clean-pet-store",
  identity: {
    name: { en: "NESTIA", ar: "نستيا" },
    tagline: {
      en: "Thoughtful essentials for every companion pet.",
      ar: "مستلزمات متكاملة وعناية راقية لجميع الحيوانات الأليفة.",
    },
    description: {
      en: "NESTIA pet store featuring curated essentials for cats, dogs, birds, aquatics, and small pets with Arabic RTL and English support.",
      ar: "متجر نستيا للحيوانات الأليفة يقدم مستلزمات القطط والكلاب والطيور والأسماك والحيوانات الصغيرة بدعم كامل للغة العربية والإنجليزية.",
    },
    logoMode: "image",
    logoMark: "paw",
    logoImageUrl: OFFICIAL_BRAND_LOGO,
    faviconUrl: OFFICIAL_FAVICON_URL,
    primaryColor: "#5A6F55",
    secondaryBgColor: "#F7F7F2",
    accentColor: "#D9C9A5",
    saleColor: "#C96D57",
    displayFont: "editorial",
  },
  business: {
    phone: "+966540742748",
    whatsappNumber: "+966540742748",
    email: "care@nestia-store.example",
    city: { en: "Al Hofuf, Saudi Arabia (Demo)", ar: "الهفوف، المملكة العربية السعودية (نموذج)" },
    address: {
      en: "Al Hofuf, Eastern Province (Demo Location)",
      ar: "الهفوف، المنطقة الشرقية (موقع عرض تجريبي)",
    },
    googleMapsUrl: "https://maps.google.com/?q=Al+Hofuf+Saudi+Arabia",
    hours: {
      en: "Sat – Thu: 10:00 AM – 10:30 PM · Fri: 4:00 PM – 11:00 PM (Demo)",
      ar: "السبت – الخميس: 10:00 ص – 10:30 م · الجمعة: 4:00 م – 11:00 م (نموذج)",
    },
    instagramUrl: "",
    xUrl: "",
    showContactDetails: true,
  },
  localization: {
    defaultLanguage: "ar",
    availableLanguages: ["ar", "en"],
    enabledLanguages: ["ar", "en"],
    currency: "SAR",
    freeShippingThreshold: 300,
    standardShippingFee: 25,
    vatPercent: 15,
  },
  appearance: {
    announcement: {
      en: "NESTIA Pet Store · Free local delivery over 300 SAR (Sample Rule)",
      ar: "متجر نستيا للحيوانات الأليفة · توصيل مجاني للطلبات فوق 300 ر.س (عرض تجريبي)",
    },
    heroEyebrow: {
      en: "NESTIA · Thoughtful Pet Care",
      ar: "نستيا · عناية راقية بالحيوانات الأليفة",
    },
    heroTitle: {
      en: "Calm, everyday care for every pet at home.",
      ar: "عناية متكاملة وهادئة لكل حيوان أليف في منزلك.",
    },
    heroSubtitle: {
      en: "Curated nutrition, architectural habitats, gentle grooming, and durable accessories across cats, dogs, birds, fish, and small pets.",
      ar: "تغذية متوازنة، مساكن عملية أنيقة، منتجات استحمام لطيفة، وإكسسوارات متينة للقطط والكلاب والطيور والأسماك.",
    },
    heroPrimaryCta: { en: "Shop Collection", ar: "تصفح المتجر" },
    heroSecondaryCta: { en: "Care Guides", ar: "أدلة العناية" },
    heroImageUrl: "",
    promoTitle: {
      en: "Everyday Essentials Selected With Care",
      ar: "مستلزمات يومية مختارة بعناية لراحة أليفك",
    },
    promoBody: {
      en: "Explore balanced nutrition, breathable habitats, gentle washes, and durable accessories across every companion category.",
      ar: "اكتشف التغذية المتوازنة والمساكن المريحة ومنتجات الاستحمام اللطيفة والإكسسوارات المتينة لجميع الحيوانات الأليفة.",
    },
    promoCta: { en: "Browse Catalog", ar: "تصفح المنتجات" },
    enabledCategories: [...ALL_CATEGORY_IDS],
    categoryOrder: [...ALL_CATEGORY_IDS],
    categoryImages: {},
    visibleSections: { ...DEFAULT_VISIBLE_SECTIONS },
    sectionOrder: [...DEFAULT_SECTION_ORDER],
    hiddenProductIds: [],
    paymentMethods: {
      mada: true,
      applePay: true,
      cod: true,
    },
  },
  policies: {
    shipping: {
      en: "Demo Shipping Policy: Orders above the configured threshold qualify for complimentary local delivery within the store city. Standard delivery schedules are sample store rules.",
      ar: "سياسة الشحن (نموذج): الطلبات التي تتجاوز الحد المحدد تحصل على توصيل محلي مجاني داخل المدينة، وتُحدّث تفاصيل الشحن حسب سياسة المتجر.",
    },
    returns: {
      en: "Demo Return Policy: Unopened accessories, sealed dry food, and unused habitats may be returned or exchanged within 14 days of delivery when approved by the store.",
      ar: "سياسة الاسترجاع (نموذج): يمكن استرجاع أو استبدال الإكسسوارات غير المستخدمة والعبوات المغلقة خلال 14 يوماً من الاستلام وفق شروط المتجر.",
    },
    privacy: {
      en: "Demo Privacy Notice: This frontend store keeps preview cart, wishlist, and browsing preferences locally in your browser only. No personal data is transmitted to external servers.",
      ar: "إشعار الخصوصية (نموذج): يحفظ هذا المتجر تفضيلات السلة والمفضلة والتصفح محلياً في متصفحك فقط دون إرسال بيانات لخوادم خارجية.",
    },
    terms: {
      en: "Demo Terms of Use: Product listings, pricing, sample articles, and checkout steps are demonstrative placeholders designed to preview store workflows prior to backend launch.",
      ar: "شروط الاستخدام (نموذج): المنتجات والأسعار والمقالات ونموذج إتمام الطلب هي عناصر عرض تجريبية لمعاينة تجربة المتجر قبل الربط الفعلي.",
    },
  },
};

export function resolveMetaLocale(explicitLocale?: Locale): Locale {
  if (explicitLocale === "ar" || explicitLocale === "en") return explicitLocale;
  if (typeof window !== "undefined") {
    const preferred = resolvePreferredLocale();
    if (preferred === "ar" || preferred === "en") return preferred;
    const docLang = document.documentElement?.lang;
    if (docLang === "ar" || docLang === "en") return docLang;
  }
  return DEFAULT_STORE_CONFIG.localization.defaultLanguage;
}

export function getStoreMetaTags(options: {
  pageTitle?: string | BilingualText | undefined;
  description?: string | BilingualText | undefined;
  locale?: Locale | undefined;
  ogType?: "website" | "product" | "article" | undefined;
  bilingualRoot?: boolean | undefined;
  noIndex?: boolean | undefined;
  url?: string | undefined;
  image?: string | undefined;
}) {
  const hasBilingualInputs =
    Boolean(options.bilingualRoot) ||
    typeof options.pageTitle === "object" ||
    typeof options.description === "object";
  const metaLocale: Locale = options.locale
    ? options.locale
    : hasBilingualInputs
      ? resolveMetaLocale()
      : "en";

  const brandEn = DEFAULT_STORE_CONFIG.identity.name.en;
  const brandAr = DEFAULT_STORE_CONFIG.identity.name.ar;
  const brandName = metaLocale === "ar" ? brandAr : brandEn;

  const resolvedPageTitle =
    typeof options.pageTitle === "string" ? options.pageTitle : options.pageTitle?.[metaLocale];

  const title = options.bilingualRoot
    ? metaLocale === "ar"
      ? `${brandAr} (${brandEn})`
      : `${brandEn} (${brandAr})`
    : resolvedPageTitle
      ? `${resolvedPageTitle} — ${brandName}`
      : `${brandEn} (${brandAr})`;

  const description =
    typeof options.description === "string"
      ? options.description
      : (options.description?.[metaLocale] ??
        DEFAULT_STORE_CONFIG.identity.description[metaLocale]);

  const resolvedImage = toAbsoluteSiteUrl(options.image ?? OFFICIAL_FAVICON_URL);

  return [
    { title },
    { name: "description", content: description },
    ...(options.noIndex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    { property: "og:site_name", content: brandName },
    { property: "og:locale", content: metaLocale === "ar" ? "ar_SA" : "en_US" },
    { property: "og:locale:alternate", content: metaLocale === "ar" ? "en_US" : "ar_SA" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: options.ogType ?? "website" },
    ...(options.url ? [{ property: "og:url", content: options.url }] : []),
    ...(resolvedImage
      ? [
          { property: "og:image", content: resolvedImage },
          { name: "twitter:image", content: resolvedImage },
        ]
      : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

export function getSeoHeadData(options: {
  path: string;
  locale: Locale;
  pageTitle?: string | BilingualText | undefined;
  description?: string | BilingualText | undefined;
  ogType?: "website" | "product" | "article" | undefined;
  bilingualRoot?: boolean | undefined;
  noIndex?: boolean | undefined;
  image?: string | undefined;
  scripts?: Array<{ type: string; children: string }> | undefined;
}) {
  const canonicalUrl = buildCanonicalUrl(options.path, options.locale);
  const meta = getStoreMetaTags({
    pageTitle: options.pageTitle,
    description: options.description,
    locale: options.locale,
    ogType: options.ogType,
    bilingualRoot: options.bilingualRoot,
    noIndex: options.noIndex,
    url: canonicalUrl,
    image: options.image,
  });
  const links = options.noIndex
    ? [{ rel: "canonical", href: canonicalUrl }]
    : buildSeoLinks(options.path, options.locale, true);

  return {
    meta,
    links,
    ...(options.scripts && options.scripts.length > 0 ? { scripts: options.scripts } : {}),
  };
}

export function buildStoreJsonLd(locale: Locale = resolveMetaLocale()): string {
  const isAr = locale === "ar";
  const storeUrl = buildCanonicalUrl("/", locale);
  const logoUrl = toAbsoluteSiteUrl(DEFAULT_STORE_CONFIG.identity.faviconUrl);
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "PetStore",
    "@id": `${storeUrl}#store`,
    name: isAr
      ? `${DEFAULT_STORE_CONFIG.identity.name.ar} (${DEFAULT_STORE_CONFIG.identity.name.en})`
      : `${DEFAULT_STORE_CONFIG.identity.name.en} (${DEFAULT_STORE_CONFIG.identity.name.ar})`,
    description: DEFAULT_STORE_CONFIG.identity.description[locale],
    url: storeUrl,
    ...(logoUrl ? { logo: logoUrl, image: logoUrl } : {}),
    telephone: DEFAULT_STORE_CONFIG.business.phone,
    inLanguage: locale,
    priceRange: isAr ? "65 ر.س - 4,200 ر.س" : "SAR 65 - SAR 4,200",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Al Hofuf",
      addressRegion: "Eastern Province",
      addressCountry: "SA",
    },
  });
}

export function buildProductJsonLd(
  product: {
    id?: string;
    slug?: string;
    name: BilingualText;
    shortDescription: BilingualText;
    images?: string[];
    priceSar: number;
    inStock: boolean;
  },
  locale: Locale = resolveMetaLocale(),
  canonicalPath?: string,
): string {
  const isAr = locale === "ar";
  const resolvedUrl = canonicalPath
    ? buildCanonicalUrl(canonicalPath, locale)
    : product.slug
      ? buildCanonicalUrl(`/product/${product.slug}`, locale)
      : undefined;
  const resolvedImages = (product.images ?? [])
    .map((img) => toAbsoluteSiteUrl(img))
    .filter((img) => Boolean(img));
  const sellerName = isAr
    ? DEFAULT_STORE_CONFIG.identity.name.ar
    : DEFAULT_STORE_CONFIG.identity.name.en;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    ...(product.id ? { sku: product.id } : {}),
    name: product.name[locale],
    description: product.shortDescription[locale],
    ...(resolvedImages.length > 0 ? { image: resolvedImages } : {}),
    ...(resolvedUrl ? { url: resolvedUrl } : {}),
    inLanguage: locale,
    brand: {
      "@type": "Brand",
      name: sellerName,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "SAR",
      price: product.priceSar,
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      ...(resolvedUrl ? { url: resolvedUrl } : {}),
      seller: {
        "@type": "Organization",
        name: sellerName,
      },
    },
  });
}

export function buildArticleJsonLd(
  article: {
    slug?: string;
    title: BilingualText;
    excerpt: BilingualText;
    author: BilingualText;
    date: string;
    image?: string;
  },
  locale: Locale = resolveMetaLocale(),
  canonicalPath?: string,
): string {
  const isAr = locale === "ar";
  const resolvedUrl = canonicalPath
    ? buildCanonicalUrl(canonicalPath, locale)
    : article.slug
      ? buildCanonicalUrl(`/journal/${article.slug}`, locale)
      : undefined;
  const resolvedImage = article.image ? toAbsoluteSiteUrl(article.image) : "";
  const publisherLogo = toAbsoluteSiteUrl(DEFAULT_STORE_CONFIG.identity.faviconUrl);
  const brandName = isAr
    ? DEFAULT_STORE_CONFIG.identity.name.ar
    : DEFAULT_STORE_CONFIG.identity.name.en;

  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[locale],
    description: article.excerpt[locale],
    ...(resolvedImage ? { image: [resolvedImage] } : {}),
    ...(resolvedUrl
      ? {
          url: resolvedUrl,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": resolvedUrl,
          },
        }
      : {}),
    inLanguage: locale,
    datePublished: article.date,
    author: {
      "@type": "Organization",
      name: article.author[locale],
    },
    publisher: {
      "@type": "Organization",
      name: brandName,
      ...(publisherLogo
        ? {
            logo: {
              "@type": "ImageObject",
              url: publisherLogo,
            },
          }
        : {}),
    },
  });
}

export interface StorePreset {
  id: string;
  label: BilingualText;
  description: BilingualText;
  patch: {
    identity?: Partial<StoreConfig["identity"]>;
    appearance?: Partial<StoreConfig["appearance"]>;
  };
}

export const STORE_PRESETS: StorePreset[] = [
  {
    id: "clean-pet-store",
    label: { en: "All-Pet Retail Store", ar: "متجر شامل للحيوانات الأليفة" },
    description: {
      en: "Full 11-category storefront for multi-pet shops.",
      ar: "متجر متكامل بجميع الأقسام الأحد عشر.",
    },
    patch: {
      identity: { ...DEFAULT_STORE_CONFIG.identity },
      appearance: { ...DEFAULT_STORE_CONFIG.appearance },
    },
  },
  {
    id: "bird-specialist",
    label: { en: "Bird & Avian Specialist", ar: "متجر متخصص في الطيور (هواة الببغاء)" },
    description: {
      en: "Focused on companion birds, cages, pellets, and care guides.",
      ar: "مركّز على الطيور الأليفة والأقفاص والتغذية وأدلة العناية.",
    },
    patch: {
      identity: {
        name: { en: "Bird Lovers Boutique", ar: "هواة الببغاء" },
        tagline: {
          en: "Modern avian care, hand-raised companions & refined cages.",
          ar: "رعاية متخصصة للطيور، ببغاوات أليفة وأقفاص عصرية.",
        },
        logoMark: "bird",
        primaryColor: "#3F634C",
      },
      appearance: {
        heroEyebrow: { en: "Avian Retail & Care Edition", ar: "نسخة متجر الطيور والعناية" },
        heroTitle: {
          en: "Thoughtful care for extraordinary birds.",
          ar: "عناية راقية لطيور استثنائية.",
        },
        enabledCategories: ["birds", "cages", "food", "accessories", "care", "toys"],
      },
    },
  },
  {
    id: "cat-dog-boutique",
    label: { en: "Cat & Dog Boutique", ar: "بوتيك القطط والكلاب" },
    description: {
      en: "Tailored for feline & canine nutrition, beds, collars, and toys.",
      ar: "مخصص لغذاء ومستلزمات وألعاب القطط والكلاب.",
    },
    patch: {
      identity: {
        name: { en: "Rifq Cat & Dog Shop", ar: "متجر رفق للقطط والكلاب" },
        tagline: {
          en: "Natural nutrition, cozy lounging & walk-ready essentials.",
          ar: "تغذية طبيعية، أسرّة مريحة ومستلزمات المشي اليومي.",
        },
        logoMark: "paw",
        primaryColor: "#71866C",
      },
      appearance: {
        heroEyebrow: { en: "Cat & Dog Storefront", ar: "متجر القطط والكلاب" },
        heroTitle: {
          en: "Comfort and clean nutrition for cats and dogs.",
          ar: "راحة وتغذية نظيفة لقطتك وكلبك كل يوم.",
        },
        enabledCategories: ["cats", "dogs", "food", "toys", "accessories", "grooming", "care"],
      },
    },
  },
  {
    id: "pet-grooming-care",
    label: { en: "Pet Grooming & Care Studio", ar: "مركز العناية والتجميل للحيوانات" },
    description: {
      en: "Focused on coat washes, brushes, wellness kits, and hygiene.",
      ar: "يركز على منتجات الاستحمام والفرش والعناية الصحية.",
    },
    patch: {
      identity: {
        name: { en: "Maysan Pet Care", ar: "ميسان للعناية بالحيوانات" },
        tagline: {
          en: "Gentle botanical grooming, coat health & calm home hygiene.",
          ar: "عناية نباتية لطيفة بالفراء ونظافة يومية هادئة.",
        },
        logoMark: "leaf",
        primaryColor: "#53685A",
      },
      appearance: {
        heroEyebrow: { en: "Pet Grooming & Care Edition", ar: "نسخة العناية والتجميل" },
        heroTitle: {
          en: "Botanical grooming and calm wellness routines.",
          ar: "روتين استحمام وعناية نباتية لطيفة لحيوانك الأليف.",
        },
        enabledCategories: ["grooming", "care", "accessories", "cats", "dogs"],
      },
    },
  },
];

export const BRAND_COLOR_SWATCHES = [
  { id: "sage", name: { en: "Clean Sage", ar: "أخضر سيج هادئ" }, hex: "#5A6F55" },
  {
    id: "nestia-forest",
    name: { en: "NESTIA Deep Forest", ar: "أخضر نستيا الداكن" },
    hex: "#171B18",
  },
  { id: "olive", name: { en: "Template Olive", ar: "زيتوني ناعم" }, hex: "#71866C" },
  { id: "forest", name: { en: "Forest Moss", ar: "أخضر غابات" }, hex: "#3B5E49" },
  { id: "slate", name: { en: "Nordic Slate", ar: "رمادي أزرق" }, hex: "#45586C" },
  { id: "espresso", name: { en: "Warm Walnut", ar: "بني جوزي" }, hex: "#6B5744" },
];

export function resolveCategoryOrder(savedOrder?: CategoryId[]): CategoryId[] {
  const validIds = new Set<CategoryId>(ALL_CATEGORY_IDS);
  const seen = new Set<CategoryId>();
  const ordered: CategoryId[] = [];
  if (Array.isArray(savedOrder)) {
    for (const id of savedOrder) {
      if (validIds.has(id) && !seen.has(id)) {
        seen.add(id);
        ordered.push(id);
      }
    }
  }
  for (const id of ALL_CATEGORY_IDS) {
    if (!seen.has(id)) {
      seen.add(id);
      ordered.push(id);
    }
  }
  return ordered;
}

export function resolveOrderedCategories(
  baseCategories: CategoryItem[],
  categoryOrder?: CategoryId[],
  enabledCategories?: CategoryId[],
  categoryImages?: Partial<Record<CategoryId, string>>,
  includeDisabled = false,
): CategoryItem[] {
  const byId = new Map<CategoryId, CategoryItem>();
  for (const cat of baseCategories) {
    const customImage = categoryImages?.[cat.id]?.trim();
    byId.set(cat.id, customImage ? { ...cat, image: customImage } : cat);
  }
  const order = resolveCategoryOrder(categoryOrder);
  const allowed =
    Array.isArray(enabledCategories) && enabledCategories.length > 0
      ? new Set<CategoryId>(enabledCategories)
      : null;

  const ordered = order
    .map((id) => byId.get(id))
    .filter((item): item is CategoryItem => Boolean(item));

  if (includeDisabled || !allowed) {
    return ordered;
  }
  const filtered = ordered.filter((cat) => allowed.has(cat.id));
  return filtered.length > 0 ? filtered : ordered;
}

export function resolveSectionOrder(savedOrder?: HomepageSectionKey[]): HomepageSectionKey[] {
  const validKeys = new Set<HomepageSectionKey>(DEFAULT_SECTION_ORDER);
  const seen = new Set<HomepageSectionKey>();
  const ordered: HomepageSectionKey[] = [];
  if (Array.isArray(savedOrder)) {
    for (const key of savedOrder) {
      if (validKeys.has(key) && !seen.has(key)) {
        seen.add(key);
        ordered.push(key);
      }
    }
  }
  for (const key of DEFAULT_SECTION_ORDER) {
    if (!seen.has(key)) {
      seen.add(key);
      ordered.push(key);
    }
  }
  return ordered;
}

export function isValidImageSourceUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return true;
  if (value.startsWith("/") || value.startsWith("data:image/")) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidExternalUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function isValidHexColor(raw: string): boolean {
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw.trim());
}

export interface StoreConfigValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  summary: string[];
}

export function validateStoreConfig(
  config: StoreConfig,
  locale: Locale,
): StoreConfigValidationResult {
  const isAr = locale === "ar";
  const errors: Record<string, string> = {};

  const addError = (key: string, arMsg: string, enMsg: string) => {
    errors[key] = isAr ? arMsg : enMsg;
  };

  if (!config.identity.name.ar.trim()) {
    addError(
      "identity.name.ar",
      "يرجى إدخال اسم المتجر باللغة العربية.",
      "Arabic store name is required.",
    );
  }
  if (!config.identity.name.en.trim()) {
    addError(
      "identity.name.en",
      "يرجى إدخال اسم المتجر باللغة الإنجليزية.",
      "English store name is required.",
    );
  }

  const colorFields: Array<{
    key: string;
    value: string;
    labelAr: string;
    labelEn: string;
  }> = [
    {
      key: "identity.primaryColor",
      value: config.identity.primaryColor,
      labelAr: "اللون الرئيسي",
      labelEn: "Primary brand color",
    },
    {
      key: "identity.secondaryBgColor",
      value: config.identity.secondaryBgColor,
      labelAr: "لون الخلفية الثانوية",
      labelEn: "Surface background color",
    },
    {
      key: "identity.accentColor",
      value: config.identity.accentColor,
      labelAr: "لون التمييز",
      labelEn: "Accent color",
    },
    {
      key: "identity.saleColor",
      value: config.identity.saleColor,
      labelAr: "لون العروض",
      labelEn: "Sale color",
    },
  ];
  for (const field of colorFields) {
    if (!isValidHexColor(field.value)) {
      addError(
        field.key,
        `${field.labelAr} يجب أن يكون بصيغة Hex صالحة (مثل #5A6F55).`,
        `${field.labelEn} must be a valid hex color (e.g. #5A6F55).`,
      );
    }
  }

  if (
    config.identity.logoMode === "image" &&
    !isValidImageSourceUrl(config.identity.logoImageUrl)
  ) {
    addError(
      "identity.logoImageUrl",
      "رابط الشعار غير صالح (استخدم https:// أو / أو data:image/).",
      "Logo URL must start with https://, http://, /, or data:image/.",
    );
  }
  if (!isValidImageSourceUrl(config.identity.faviconUrl)) {
    addError(
      "identity.faviconUrl",
      "رابط أيقونة التبويب (Favicon) غير صالح.",
      "Favicon URL must start with https://, http://, /, or data:image/.",
    );
  }
  if (!isValidImageSourceUrl(config.appearance.heroImageUrl)) {
    addError(
      "appearance.heroImageUrl",
      "رابط صورة الهيرو غير صالح (يجب أن يبدأ بـ https:// أو http:// أو / أو data:image/).",
      "Hero image URL must start with https://, http://, /, or data:image/.",
    );
  }
  for (const [catId, imgUrl] of Object.entries(config.appearance.categoryImages ?? {})) {
    if (imgUrl && !isValidImageSourceUrl(imgUrl)) {
      addError(
        `appearance.categoryImages.${catId}`,
        `رابط صورة قسم (${catId}) غير صالح.`,
        `Category (${catId}) image URL is invalid.`,
      );
    }
  }
  if (config.appearance.enabledCategories.length === 0) {
    addError(
      "appearance.enabledCategories",
      "يجب تفعيل قسم واحد على الأقل في المتجر.",
      "At least one store category must remain enabled.",
    );
  }

  const emailTrimmed = config.business.email.trim();
  const validEmailFormat = !emailTrimmed || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed);
  if (!validEmailFormat) {
    addError(
      "business.email",
      "صيغة البريد الإلكتروني غير صحيحة (مثال: name@domain.com).",
      "Please enter a valid email address format (e.g. name@domain.com).",
    );
  }

  if (config.business.showContactDetails) {
    if (!config.business.phone.trim()) {
      addError(
        "business.phone",
        "رقم الهاتف مطلوب عند تفعيل عرض بيانات التواصل.",
        "Phone number is required while contact details are visible.",
      );
    }
    if (!config.business.whatsappNumber.trim()) {
      addError(
        "business.whatsappNumber",
        "رقم الواتساب مطلوب عند تفعيل عرض بيانات التواصل.",
        "WhatsApp number is required while contact details are visible.",
      );
    }
    if (!emailTrimmed) {
      addError(
        "business.email",
        "البريد الإلكتروني مطلوب عند تفعيل عرض بيانات التواصل.",
        "Email address is required while contact details are visible.",
      );
    }
  }

  if (!isValidExternalUrl(config.business.googleMapsUrl)) {
    addError(
      "business.googleMapsUrl",
      "رابط خرائط جوجل يجب أن يبدأ بـ https:// أو http://.",
      "Google Maps URL must start with https:// or http://.",
    );
  }
  if (!isValidExternalUrl(config.business.instagramUrl)) {
    addError(
      "business.instagramUrl",
      "رابط إنستغرام يجب أن يبدأ بـ https:// أو http://.",
      "Instagram URL must start with https:// or http://.",
    );
  }
  if (!isValidExternalUrl(config.business.xUrl)) {
    addError(
      "business.xUrl",
      "رابط إكس (X) يجب أن يبدأ بـ https:// أو http://.",
      "X / Twitter URL must start with https:// or http://.",
    );
  }

  if (config.localization.enabledLanguages.length === 0) {
    addError(
      "localization.enabledLanguages",
      "يجب تفعيل لغة واحدة على الأقل للمتجر.",
      "At least one storefront language must remain enabled.",
    );
  }

  const freeThresh = config.localization.freeShippingThreshold;
  if (!Number.isFinite(freeThresh) || freeThresh < 0 || freeThresh > 100000) {
    addError(
      "localization.freeShippingThreshold",
      "حد التوصيل المجاني يجب أن يكون بين 0 و 100,000 ر.س.",
      "Free delivery threshold must be between 0 and 100,000 SAR.",
    );
  }

  const stdFee = config.localization.standardShippingFee;
  if (!Number.isFinite(stdFee) || stdFee < 0 || stdFee > 100000) {
    addError(
      "localization.standardShippingFee",
      "رسوم التوصيل القياسية يجب أن تكون بين 0 و 100,000 ر.س.",
      "Standard delivery fee must be between 0 and 100,000 SAR.",
    );
  }

  const vat = config.localization.vatPercent;
  if (!Number.isFinite(vat) || vat < 0 || vat > 30) {
    addError(
      "localization.vatPercent",
      "نسبة الضريبة يجب أن تكون بين 0% و 30%.",
      "VAT estimate must be between 0% and 30%.",
    );
  }

  const summary = Array.from(new Set(Object.values(errors)));
  return {
    valid: summary.length === 0,
    errors,
    summary,
  };
}
