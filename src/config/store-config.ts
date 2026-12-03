import type { BilingualText, CategoryId, Locale } from "@/data/catalog";
import officialBrandLogo from "@/assets/brand-logo.png";

export type CurrencyCode = "SAR" | "AED" | "USD";
export const OFFICIAL_BRAND_LOGO = officialBrandLogo;
export const OFFICIAL_FAVICON_URL =
  "/assets/aistudio/make_this_as_logo_bca0d5cb-removebg-preview_f5f20e44.png";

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
    promoTitle: BilingualText;
    promoBody: BilingualText;
    promoCta: BilingualText;
    enabledCategories: CategoryId[];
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
    name: { en: "Sakan Pet Store", ar: "متجر سكن للحيوانات الأليفة" },
    tagline: {
      en: "Thoughtful essentials for every companion pet.",
      ar: "مستلزمات متكاملة وعناية راقية لجميع الحيوانات الأليفة.",
    },
    description: {
      en: "White-label pet store template featuring curated essentials for cats, dogs, birds, aquatics, and small pets with Arabic RTL and English support.",
      ar: "قالب متجر حيوانات أليفة حديث يقدم مستلزمات القطط والكلاب والطيور والأسماك والحيوانات الصغيرة بدعم كامل للغة العربية والإنجليزية.",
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
    phone: "+966 13 580 0194",
    whatsappNumber: "+966500000000",
    email: "care@petstore-demo.example",
    city: { en: "Al Hofuf, Saudi Arabia (Demo)", ar: "الهفوف، المملكة العربية السعودية (نموذج)" },
    address: {
      en: "Demo Showroom Address — Replace with Client Location",
      ar: "عنوان المعرض التجريبي — يُستبدل بعنوان العميل الفعلي",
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
    currency: "SAR",
    freeShippingThreshold: 300,
    standardShippingFee: 25,
    vatPercent: 15,
  },
  appearance: {
    announcement: {
      en: "White-Label Pet Store Demo · Free local delivery over 300 SAR (Sample Rule)",
      ar: "نموذج متجر الحيوانات الأليفة · توصيل مجاني للطلبات فوق 300 ر.س (عرض تجريبي)",
    },
    heroEyebrow: {
      en: "Clean Premium Pet Retail Template",
      ar: "قالب متجر حيوانات أليفة عصري ومتكامل",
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
    heroSecondaryCta: { en: "Customize Store", ar: "تخصيص المتجر" },
    promoTitle: {
      en: "Tailored Storefront for Your Pet Business",
      ar: "واجهة متجر قابلة للتخصيص لهوية نشاطك",
    },
    promoBody: {
      en: "Switch brand colors, toggle pet categories, update contact info, and preview Arabic & English layouts in seconds.",
      ar: "بدّل الألوان والاسم التجاري، فعّل الأقسام المناسبة لنشاطك، وعاين اللغة العربية والإنجليزية فوراً.",
    },
    promoCta: { en: "Open Store Customizer", ar: "فتح أداة التخصيص" },
    enabledCategories: [...ALL_CATEGORY_IDS],
    paymentMethods: {
      mada: true,
      applePay: true,
      cod: true,
    },
  },
  policies: {
    shipping: {
      en: "Demo Shipping Policy: Orders above the configured threshold qualify for complimentary local delivery within the store city. Standard delivery schedules are customizable per client.",
      ar: "سياسة الشحن (نموذج): الطلبات التي تتجاوز الحد المحدد تحصل على توصيل محلي مجاني داخل المدينة، وتُحدّث تفاصيل الشحن حسب سياسة كل متجر.",
    },
    returns: {
      en: "Demo Return Policy: Unopened accessories, sealed dry food, and unused habitats may be returned or exchanged within 14 days of delivery when approved by the store.",
      ar: "سياسة الاسترجاع (نموذج): يمكن استرجاع أو استبدال الإكسسوارات غير المستخدمة والعبوات المغلقة خلال ١٤ يوماً من الاستلام وفق شروط المتجر.",
    },
    privacy: {
      en: "Demo Privacy Notice: This frontend template stores preview cart, wishlist, and customization preferences locally in your browser only. No personal data is transmitted to external servers.",
      ar: "إشعار الخصوصية (نموذج): يحفظ هذا القالب الأمامي تفضيلات السلة والمفضلة والتخصيص محلياً في متصفحك فقط دون إرسال بيانات لخوادم خارجية.",
    },
    terms: {
      en: "Demo Terms of Use: Product listings, pricing, sample articles, and checkout steps are demonstrative placeholders designed to preview store workflows prior to backend launch.",
      ar: "شروط الاستخدام (نموذج): المنتجات والأسعار والمقالات ونموذج إتمام الطلب هي عناصر عرض تجريبية لمعاينة تجربة المتجر قبل الربط الفعلي.",
    },
  },
};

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
  { id: "olive", name: { en: "Template Olive", ar: "زيتوني ناعم" }, hex: "#71866C" },
  { id: "forest", name: { en: "Deep Forest", ar: "أخضر غابات" }, hex: "#3B5E49" },
  { id: "slate", name: { en: "Nordic Slate", ar: "رمادي أزرق" }, hex: "#45586C" },
  { id: "espresso", name: { en: "Warm Walnut", ar: "بني جوزي" }, hex: "#6B5744" },
];
