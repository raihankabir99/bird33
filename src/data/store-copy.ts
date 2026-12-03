import type { Locale } from "./catalog";
import { DEFAULT_STORE_CONFIG } from "@/config/store-config";

export const STORE_INFO = {
  brand: DEFAULT_STORE_CONFIG.identity.name,
  city: DEFAULT_STORE_CONFIG.business.city,
  address: DEFAULT_STORE_CONFIG.business.address,
  hours: DEFAULT_STORE_CONFIG.business.hours,
  phone: DEFAULT_STORE_CONFIG.business.phone,
  email: DEFAULT_STORE_CONFIG.business.email,
};

export const STORE_BENEFITS = [
  {
    id: "delivery",
    title: { en: "Configurable Local Delivery", ar: "توصيل محلي قابل للتخصيص" },
    body: {
      en: "Climate-safe local delivery rules and complimentary shipping thresholds customized per client store.",
      ar: "إعدادات توصيل محلي آمنة مع حد شحن مجاني قابل للتعديل حسب سياسة كل متجر.",
    },
  },
  {
    id: "vet",
    title: { en: "Pet-Safe Curation Standards", ar: "معايير اختيار آمنة للحيوانات" },
    body: {
      en: "Showcases non-toxic materials, clean nutrition ingredients, and thoughtful everyday pet habitats.",
      ar: "عرض واضح للخامات غير السامة والمكونات الغذائية النظيفة والمساكن المريحة.",
    },
  },
  {
    id: "guidance",
    title: { en: "Arabic RTL & English Ready", ar: "دعم كامل للعربية والإنجليزية" },
    body: {
      en: "Complete bilingual storefronts with natural Arabic right-to-left layout and instant English switching.",
      ar: "واجهة ثنائية اللغة مصممة بعناية للعربية (RTL) والإنجليزية (LTR) بسلاسة تامة.",
    },
  },
  {
    id: "returns",
    title: { en: "Clear Storefront Policies", ar: "سياسات واضحة وقابلة للتعديل" },
    body: {
      en: "Editable shipping, return, privacy, and terms pages managed from one central configuration.",
      ar: "صفحات شحن واسترجاع وخصوصية وشروط قابلة للتعديل من لوحة إعدادات موحدة.",
    },
  },
];

export const DEMO_REVIEWS = [
  {
    id: "rev-1",
    author: { en: "Sample Customer 01", ar: "عميل تجريبي ٠١" },
    city: { en: "Demo City", ar: "مدينة تجريبية" },
    rating: 5,
    product: {
      en: "Bouclé Linen Cat Bed & Oak Sisal Scratcher",
      ar: "سرير قطط كتان كريمي مع عمود خدش بلوط",
    },
    quote: {
      en: "Sample preview feedback showing how clean product cards, delivery expectations, and bilingual layout appear to shoppers.",
      ar: "مثال تقييم تجريبي يوضح كيف تظهر آراء العملاء وتفاصيل المنتجات باللغة العربية والإنجليزية داخل القالب.",
    },
  },
  {
    id: "rev-2",
    author: { en: "Sample Customer 02", ar: "عميل تجريبي ٠٢" },
    city: { en: "Demo City", ar: "مدينة تجريبية" },
    rating: 5,
    product: { en: "Lutino Pearl Cockatiel", ar: "كروان لوتينو أليف" },
    quote: {
      en: "Demo review placeholder: clear species guidance and calm presentation help first-time pet owners browse with confidence.",
      ar: "نموذج تقييم توضيحي: عرض المعلومات بوضوح وتنظيم هادئ يسهل على الزائر تصفح الأقسام والوصول للمنتج المناسب.",
    },
  },
  {
    id: "rev-3",
    author: { en: "Sample Customer 03", ar: "عميل تجريبي ٠٣" },
    city: { en: "Demo City", ar: "مدينة تجريبية" },
    rating: 5,
    product: {
      en: "Sage Leather Dog Collar, Leash & Ceramic Bowl Set",
      ar: "طقم طوق ومقود جلد زيتوني مع وعاء خزفي للكلاب",
    },
    quote: {
      en: "Demo review placeholder: responsive mobile filtering and clean checkout summary make reordering quick.",
      ar: "نموذج تقييم توضيحي: الفلاتر المتجاوبة على الجوال وملخص السلة الواضح تجعل تجربة الطلب سريعة وسلسة.",
    },
  },
];

export interface DemoOrder {
  id: string;
  date: string;
  status: { en: string; ar: string };
  totalSar: number;
  itemCount: number;
}

export const INITIAL_DEMO_ORDERS: DemoOrder[] = [
  {
    id: "BL-2026-1042",
    date: "2026-11-18",
    status: { en: "Demo Sample Order", ar: "طلب تجريبي للعرض" },
    totalSar: 1025,
    itemCount: 2,
  },
  {
    id: "BL-2026-0987",
    date: "2026-10-29",
    status: { en: "Demo Sample Order", ar: "طلب تجريبي للعرض" },
    totalSar: 280,
    itemCount: 2,
  },
];

export const COPY: Record<
  Locale,
  {
    announcement: string;
    demoTag: string;
    demoBanner: string;
    nav: {
      home: string;
      shop: string;
      birds: string;
      cages: string;
      food: string;
      accessories: string;
      care: string;
      wishlist: string;
      account: string;
      cart: string;
      searchPlaceholder: string;
      languageSwitch: string;
      skipToContent: string;
      openMenu: string;
      searchToggle: string;
      closeSearch: string;
    };
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: string;
      secondaryCta: string;
      locationNote: string;
      trustItems: [string, string, string];
    };
    sections: {
      categoriesTitle: string;
      categoriesSub: string;
      categoriesLink: string;
      collectionTitle: string;
      collectionSub: string;
      bestSellersTitle: string;
      bestSellersSub: string;
      popularBirdsTitle: string;
      popularBirdsSub: string;
      accessoriesTitle: string;
      accessoriesSub: string;
      viewAll: string;
      benefitsTitle: string;
      aboutTitle: string;
      aboutBody1: string;
      aboutBody2: string;
      aboutCta: string;
      reviewsTitle: string;
      reviewsSub: string;
      contactTitle: string;
      contactSub: string;
    };
    product: {
      addToCart: string;
      addedToCart: string;
      inStock: string;
      outOfStock: string;
      quantity: string;
      saveWishlist: string;
      savedWishlist: string;
      specsTitle: string;
      relatedTitle: string;
      deliveryNote: string;
      demoNotice: string;
      backToShop: string;
      notFound: string;
      reviewsLabel: string;
      zoomImage: string;
      closeZoom: string;
      imageThumb: string;
      decreaseQty: string;
      increaseQty: string;
    };
    shop: {
      title: string;
      subtitle: string;
      allCategories: string;
      searchLabel: string;
      sortLabel: string;
      sortFeatured: string;
      sortPriceAsc: string;
      sortPriceDesc: string;
      sortRating: string;
      inStockOnly: string;
      maxPrice: string;
      anyPrice: string;
      underAmount: string;
      resultsCount: string;
      activeFilters: string;
      clearFilters: string;
      emptyTitle: string;
      emptySub: string;
    };
    cart: {
      title: string;
      emptyTitle: string;
      emptySub: string;
      continueShopping: string;
      subtotal: string;
      shipping: string;
      freeShipping: string;
      freeShippingHint: string;
      freeShippingUnlocked: string;
      total: string;
      vatNote: string;
      viewFullCart: string;
      checkoutBtn: string;
      checkoutSuccess: string;
      demoCheckoutNote: string;
      remove: string;
      decreaseQty: string;
      increaseQty: string;
      orderConfirmedTitle: string;
      orderConfirmedBody: string;
      viewOrders: string;
    };
    wishlist: {
      title: string;
      subtitle: string;
      itemCount: string;
      emptyTitle: string;
      emptySub: string;
      moveToCart: string;
    };
    account: {
      title: string;
      demoBadge: string;
      profileTitle: string;
      addressTitle: string;
      ordersTitle: string;
      demoNote: string;
      customerName: string;
      itemsLabel: string;
      noOrders: string;
    };
    contact: {
      addressLabel: string;
      hoursLabel: string;
      phoneLabel: string;
      emailLabel: string;
      formTitle: string;
      nameLabel: string;
      phoneInputLabel: string;
      messageLabel: string;
      namePlaceholder: string;
      phonePlaceholder: string;
      messagePlaceholder: string;
      sendBtn: string;
      sentToast: string;
    };
    footer: {
      tagline: string;
      shopCol: string;
      storeCol: string;
      visitCol: string;
      demoFooterNotice: string;
      copyright: string;
    };
  }
> = {
  en: {
    announcement: DEFAULT_STORE_CONFIG.appearance.announcement.en,
    demoTag: "Demo",
    demoBanner:
      "White-label frontend template — branding, categories, prices, reviews, and checkout are interactive demo data.",
    nav: {
      home: "Home",
      shop: "Shop All",
      birds: "Birds",
      cages: "Habitats",
      food: "Nutrition",
      accessories: "Accessories",
      care: "Care Hub",
      wishlist: "Wishlist",
      account: "Account",
      cart: "Cart",
      searchPlaceholder: "Search pet food, beds, cages, grooming...",
      languageSwitch: "العربية",
      skipToContent: "Skip to main content",
      openMenu: "Open navigation menu",
      searchToggle: "Search catalog",
      closeSearch: "Clear search",
    },
    hero: {
      eyebrow: DEFAULT_STORE_CONFIG.appearance.heroEyebrow.en,
      title: DEFAULT_STORE_CONFIG.appearance.heroTitle.en,
      subtitle: DEFAULT_STORE_CONFIG.appearance.heroSubtitle.en,
      primaryCta: DEFAULT_STORE_CONFIG.appearance.heroPrimaryCta.en,
      secondaryCta: DEFAULT_STORE_CONFIG.appearance.heroSecondaryCta.en,
      locationNote: "Customize business info, categories, and colors live in Store Settings.",
      trustItems: [
        "Configurable store branding",
        "Arabic RTL & English LTR",
        "Clean multi-pet catalog",
      ],
    },
    sections: {
      categoriesTitle: "Shop by Category",
      categoriesSub: "Enable or hide pet categories per client business in Store Settings.",
      categoriesLink: "View all products",
      collectionTitle: "Curated Storefront Picks",
      collectionSub: "Browse featured items, best sellers, new arrivals, and special offers.",
      bestSellersTitle: "Best Sellers",
      bestSellersSub: "Popular demo items across cats, dogs, birds, aquatics, and grooming.",
      popularBirdsTitle: "Companion Birds",
      popularBirdsSub: "Demo availability — socialized companions prepared with care guidance.",
      accessoriesTitle: "Accessories & Care",
      accessoriesSub: "Natural wood, ceramic bowls, grooming essentials, and travel carriers.",
      viewAll: "Explore full catalog",
      benefitsTitle: "Why Shop With Us",
      aboutTitle: "Designed to Adapt to Every Pet Store",
      aboutBody1:
        "This clean white-label pet store template brings calm editorial typography, neutral surfaces, and mobile-first navigation to pet boutiques, pet food shops, bird specialists, and grooming studios.",
      aboutBody2:
        "Replace store identity, brand colors, enabled categories, contact channels, and policies from one central configuration without rebuilding your storefront.",
      aboutCta: "Browse the catalog",
      reviewsTitle: "Customer Reviews (Demo Preview)",
      reviewsSub: "Clearly marked sample placeholders ready to be replaced with verified reviews.",
      contactTitle: "Visit & Contact Store",
      contactSub:
        "Business details below update live from Store Configuration. Form submission runs in frontend preview mode.",
    },
    product: {
      addToCart: "Add to Cart",
      addedToCart: "Added to your cart",
      inStock: "In Stock",
      outOfStock: "Unavailable",
      quantity: "Quantity",
      saveWishlist: "Save to Wishlist",
      savedWishlist: "Saved in Wishlist",
      specsTitle: "Details & Specifications",
      relatedTitle: "Complementary Essentials",
      deliveryNote: "Configurable local delivery threshold · Clear return policy",
      demoNotice: "Demo catalog item with illustrative studio photography and sample pricing.",
      backToShop: "Back to Shop",
      notFound: "We couldn't find that product.",
      reviewsLabel: "reviews",
      zoomImage: "Enlarge product image",
      closeZoom: "Close image preview",
      imageThumb: "View image {index}",
      decreaseQty: "Decrease quantity",
      increaseQty: "Increase quantity",
    },
    shop: {
      title: "Shop All Products",
      subtitle: "Explore the unified pet catalog filtered by enabled store categories.",
      allCategories: "All Categories",
      searchLabel: "Search catalog",
      sortLabel: "Sort by",
      sortFeatured: "Featured",
      sortPriceAsc: "Price: Low to High",
      sortPriceDesc: "Price: High to Low",
      sortRating: "Highest Rated",
      inStockOnly: "In stock only",
      maxPrice: "Max price",
      anyPrice: "Any price",
      underAmount: "Up to {amount}",
      resultsCount: "items",
      activeFilters: "Active filters",
      clearFilters: "Clear all",
      emptyTitle: "No matching items",
      emptySub: "Try adjusting your search query or clearing active filters.",
    },
    cart: {
      title: "Your Cart",
      emptyTitle: "Your cart is empty",
      emptySub: "Explore pet nutrition, cozy beds, cages, grooming care, and accessories.",
      continueShopping: "Browse Store",
      subtotal: "Subtotal",
      shipping: "Estimated Delivery",
      freeShipping: "Free",
      freeShippingHint: "Add {amount} more to reach the configured free delivery threshold",
      freeShippingUnlocked: "Free local delivery threshold reached (Demo)",
      total: "Total",
      vatNote: "Includes configured VAT estimate (demo pricing)",
      viewFullCart: "Open Cart Page",
      checkoutBtn: "Save Demo Order Preview",
      checkoutSuccess: "Demo order preview saved in local browser history only.",
      demoCheckoutNote: "Demo checkout preview — no real payment or order transmission occurs.",
      remove: "Remove item",
      decreaseQty: "Decrease quantity",
      increaseQty: "Increase quantity",
      orderConfirmedTitle: "Demo Order Preview Saved",
      orderConfirmedBody:
        "This order summary was saved locally in your browser for demonstration only. No payment was processed and no order was sent to a business.",
      viewOrders: "View Demo Orders",
    },
    wishlist: {
      title: "Saved Wishlist",
      subtitle: "Keep track of pet essentials you are considering.",
      itemCount: "saved items",
      emptyTitle: "No saved items yet",
      emptySub: "Tap the heart icon on any product to save it here.",
      moveToCart: "Add to Cart",
    },
    account: {
      title: "My Account",
      demoBadge: "Demo Account",
      profileTitle: "Customer Profile (Demo)",
      addressTitle: "Saved Address (Demo Placeholder)",
      ordersTitle: "Order History (Demo)",
      demoNote: "Demo account view stored in your browser only — no login or payment is processed.",
      customerName: "Sample Shopper (Demo)",
      itemsLabel: "items",
      noOrders: "No demo orders yet. Add items to your cart to try the demo order flow.",
    },
    contact: {
      addressLabel: "Store Address",
      hoursLabel: "Opening Hours",
      phoneLabel: "Phone & WhatsApp",
      emailLabel: "Store Email",
      formTitle: "Send an Inquiry (Frontend Preview)",
      nameLabel: "Full name",
      phoneInputLabel: "Phone number",
      messageLabel: "Message",
      namePlaceholder: "Your name",
      phonePlaceholder: "Phone number",
      messagePlaceholder: "Ask about availability, sizing, grooming, or delivery...",
      sendBtn: "Preview Inquiry",
      sentToast: "Frontend preview tested — no backend is connected to transmit messages.",
    },
    footer: {
      tagline: DEFAULT_STORE_CONFIG.identity.tagline.en,
      shopCol: "Shop",
      storeCol: "Policies & Support",
      visitCol: "Store Information",
      demoFooterNotice:
        "White-Label Demo Storefront: Business details, reviews, and checkout are frontend demo placeholders.",
      copyright: "All rights reserved.",
    },
  },
  ar: {
    announcement: DEFAULT_STORE_CONFIG.appearance.announcement.ar,
    demoTag: "تجريبي",
    demoBanner:
      "قالب متجر قابل للتخصيص — الهوية والأقسام والأسعار والتقييمات ونموذج الطلب بيانات عرض تجريبية.",
    nav: {
      home: "الرئيسية",
      shop: "كل المنتجات",
      birds: "الطيور",
      cages: "الأقفاص والمساكن",
      food: "التغذية",
      accessories: "الإكسسوارات",
      care: "مركز العناية",
      wishlist: "المفضلة",
      account: "حسابي",
      cart: "السلة",
      searchPlaceholder: "ابحث عن طعام، أسرّة، أقفاص، عناية...",
      languageSwitch: "English",
      skipToContent: "تخطي إلى المحتوى الرئيسي",
      openMenu: "فتح قائمة التنقل",
      searchToggle: "البحث في المتجر",
      closeSearch: "مسح البحث",
    },
    hero: {
      eyebrow: DEFAULT_STORE_CONFIG.appearance.heroEyebrow.ar,
      title: DEFAULT_STORE_CONFIG.appearance.heroTitle.ar,
      subtitle: DEFAULT_STORE_CONFIG.appearance.heroSubtitle.ar,
      primaryCta: DEFAULT_STORE_CONFIG.appearance.heroPrimaryCta.ar,
      secondaryCta: DEFAULT_STORE_CONFIG.appearance.heroSecondaryCta.ar,
      locationNote: "خصص الاسم التجاري والألوان والأقسام مباشرة عبر صفحة إعدادات المتجر.",
      trustItems: [
        "هوية وألوان قابلة للتخصيص",
        "دعم عربي RTL وإنجليزي LTR",
        "كتالوج شامل لجميع الحيوانات الأليفة",
      ],
    },
    sections: {
      categoriesTitle: "تسوّق حسب القسم",
      categoriesSub: "يمكنك تفعيل أو إخفاء الأقسام التي تلائم نشاط كل عميل من صفحة التخصيص.",
      categoriesLink: "عرض كل المنتجات",
      collectionTitle: "مختارات المتجر",
      collectionSub: "تصفح المنتجات المميزة، الأكثر مبيعاً، وصل حديثاً، والعروض الخاصة.",
      bestSellersTitle: "الأكثر مبيعاً",
      bestSellersSub: "مستلزمات مختارة للقطط والكلاب والطيور والأسماك والعناية.",
      popularBirdsTitle: "الطيور الأليفة",
      popularBirdsSub: "توفر تجريبي — طيور أليفة مع إرشاد متكامل للعناية والتغذية.",
      accessoriesTitle: "الإكسسوارات والعناية",
      accessoriesSub: "أوعية خزفية، مجاثم طبيعية، منتجات استحمام وحقائب تنقل.",
      viewAll: "استكشف المتجر بالكامل",
      benefitsTitle: "لماذا تتسوق معنا",
      aboutTitle: "قالب مصمم ليناسب كل متجر حيوانات أليفة",
      aboutBody1:
        "يجمع هذا القالب بين التصميم النظيف الهادئ وتجربة التصفح السريعة على الجوال ليلائم متاجر الحيوانات الأليفة، محلات الأغذية، متاجر الطيور، ومراكز العناية والتجميل.",
      aboutBody2:
        "يمكن تعديل الهوية والألوان والأقسام المفعّلة ومعلومات التواصل والسياسات من مصدر إعدادات مركزي واحد بسهولة.",
      aboutCta: "تصفح المتجر",
      reviewsTitle: "تقييمات العملاء (معاينة تجريبية)",
      reviewsSub: "نماذج توضيحية يمكن استبدالها بتقييمات موثقة عند الربط الفعلي.",
      contactTitle: "زيارة المعرض والتواصل",
      contactSub:
        "تتحدث بيانات التواصل أدناه مباشرة من إعدادات المتجر، ويعمل النموذج بوضع المعاينة الأمامية.",
    },
    product: {
      addToCart: "أضف إلى السلة",
      addedToCart: "تمت الإضافة إلى السلة",
      inStock: "متوفر",
      outOfStock: "غير متوفر",
      quantity: "الكمية",
      saveWishlist: "حفظ في المفضلة",
      savedWishlist: "محفوظ في المفضلة",
      specsTitle: "المواصفات والتفاصيل",
      relatedTitle: "مستلزمات متكاملة قد تعجبك",
      deliveryNote: "حد توصيل محلي قابل للتعديل · سياسة استرجاع واضحة",
      demoNotice: "منتج عرض تجريبي بصور استوديو توضيحية وأسعار قابلة للتخصيص.",
      backToShop: "العودة للمتجر",
      notFound: "لم نتمكن من العثور على هذا المنتج.",
      reviewsLabel: "تقييم",
      zoomImage: "تكبير صورة المنتج",
      closeZoom: "إغلاق معاينة الصورة",
      imageThumb: "عرض الصورة {index}",
      decreaseQty: "إنقاص الكمية",
      increaseQty: "زيادة الكمية",
    },
    shop: {
      title: "جميع المنتجات",
      subtitle: "استكشف كتالوج المتجر الموحد حسب الأقسام المفعّلة.",
      allCategories: "جميع الأقسام",
      searchLabel: "ابحث في المتجر",
      sortLabel: "الترتيب حسب",
      sortFeatured: "المميزة",
      sortPriceAsc: "السعر: من الأقل للأعلى",
      sortPriceDesc: "السعر: من الأعلى للأقل",
      sortRating: "الأعلى تقييماً",
      inStockOnly: "المتوفر فقط",
      maxPrice: "الحد الأقصى للسعر",
      anyPrice: "أي سعر",
      underAmount: "حتى {amount}",
      resultsCount: "منتج",
      activeFilters: "الفلاتر النشطة",
      clearFilters: "مسح الكل",
      emptyTitle: "لا توجد نتائج مطابقة",
      emptySub: "جرّب تعديل كلمة البحث أو مسح الفلاتر المحددة.",
    },
    cart: {
      title: "سلة التسوق",
      emptyTitle: "سلتك فارغة حالياً",
      emptySub: "استكشف أغذية الحيوانات الأليفة والأسرّة والأقفاص ومستلزمات العناية.",
      continueShopping: "تصفح المتجر",
      subtotal: "المجموع الفرعي",
      shipping: "تقدير التوصيل",
      freeShipping: "مجاني",
      freeShippingHint: "أضف {amount} للوصول لحد التوصيل المجاني المحدد",
      freeShippingUnlocked: "تم استيفاء حد التوصيل المجاني (معاينة)",
      total: "الإجمالي",
      vatNote: "الأسعار تشمل تقدير الضريبة المحدد (عرض تجريبي)",
      viewFullCart: "عرض صفحة السلة",
      checkoutBtn: "حفظ معاينة الطلب التجريبي",
      checkoutSuccess: "تم حفظ معاينة الطلب في سجل المتصفح المحلي فقط.",
      demoCheckoutNote: "معاينة إتمام الطلب — لا يتم خصم أي مبلغ أو إرسال طلب فعلي.",
      remove: "حذف المنتج",
      decreaseQty: "إنقاص الكمية",
      increaseQty: "زيادة الكمية",
      orderConfirmedTitle: "تم حفظ معاينة الطلب التجريبي",
      orderConfirmedBody:
        "تم تسجيل ملخص هذا الطلب محلياً في متصفحك لأغراض العرض فقط دون أي عملية دفع أو إرسال لجهة تجارية.",
      viewOrders: "عرض سجل الطلبات التجريبي",
    },
    wishlist: {
      title: "قائمة المفضلة",
      subtitle: "احتفظ بالمنتجات التي تفكر باقتنائها لحيوانك الأليف.",
      itemCount: "منتجات محفوظة",
      emptyTitle: "لا توجد منتجات محفوظة بعد",
      emptySub: "اضغط على أيقونة القلب في أي منتج لحفظه هنا.",
      moveToCart: "أضف إلى السلة",
    },
    account: {
      title: "حسابي",
      demoBadge: "حساب تجريبي",
      profileTitle: "بيانات العميل (نموذج)",
      addressTitle: "عنوان التوصيل المحفوظ (نموذج)",
      ordersTitle: "سجل الطلبات التجريبي",
      demoNote: "واجهة حساب تجريبية محفوظة في متصفحك فقط — بدون تسجيل دخول أو دفع فعلي.",
      customerName: "عميل تجريبي (نموذج)",
      itemsLabel: "منتجات",
      noOrders: "لا توجد طلبات تجريبية بعد. أضف منتجات للسلة لتجربة الطلب.",
    },
    contact: {
      addressLabel: "عنوان المتجر",
      hoursLabel: "ساعات العمل",
      phoneLabel: "الهاتف وواتساب",
      emailLabel: "البريد الإلكتروني",
      formTitle: "أرسل استفساراً (معاينة واجهة)",
      nameLabel: "الاسم الكامل",
      phoneInputLabel: "رقم الجوال",
      messageLabel: "الرسالة",
      namePlaceholder: "الاسم الكامل",
      phonePlaceholder: "رقم الجوال",
      messagePlaceholder: "اسأل عن توفر المنتجات، المقاسات، العناية، أو التوصيل...",
      sendBtn: "معاينة إرسال الرسالة",
      sentToast: "تم اختبار النموذج بالواجهة فقط — لم يتم إرسال رسالة لخادم فعلي.",
    },
    footer: {
      tagline: DEFAULT_STORE_CONFIG.identity.tagline.ar,
      shopCol: "التسوق",
      storeCol: "السياسات والدعم",
      visitCol: "بيانات المتجر",
      demoFooterNotice:
        "قالب متجر عرض تجريبي: بيانات المتجر والتقييمات ونموذج الطلب عناصر توضيحية فقط.",
      copyright: "جميع الحقوق محفوظة.",
    },
  },
};
