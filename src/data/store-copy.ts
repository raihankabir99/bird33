import type { Locale } from "./catalog";

export const STORE_INFO = {
  brand: { en: "Bird Lovers", ar: "هواة الببغاء" },
  city: { en: "Al Hofuf, Al-Ahsa, Saudi Arabia", ar: "الهفوف، الأحساء، المملكة العربية السعودية" },
  address: {
    en: "King Abdullah Road, Al Hofuf 36361, Al-Ahsa",
    ar: "طريق الملك عبدالله، الهفوف 36361، الأحساء",
  },
  hours: {
    en: "Sat – Thu: 10:00 AM – 10:30 PM · Fri: 4:00 PM – 11:00 PM",
    ar: "السبت – الخميس: 10:00 ص – 10:30 م · الجمعة: 4:00 م – 11:00 م",
  },
  phone: "+966 13 580 0194",
  email: "care@birdlovers-hofuf.example",
};

export const STORE_BENEFITS = [
  {
    id: "delivery",
    title: { en: "Same-Day Al Hofuf Delivery", ar: "توصيل في نفس اليوم بالهفوف" },
    body: {
      en: "Climate-safe local delivery across Al-Ahsa. Free on orders over SAR 300.",
      ar: "توصيل محلي مكيّف وآمن داخل الأحساء، ومجاني للطلبات فوق 300 ر.س.",
    },
  },
  {
    id: "vet",
    title: { en: "Avian-First Standards", ar: "معايير رعاية متخصصة للطيور" },
    body: {
      en: "Every bird and supply item is selected for non-toxic safety and long-term wellbeing.",
      ar: "نختار كل طائر ومستلزم وفق معايير أمان غير سامة تدعم صحة الطائر.",
    },
  },
  {
    id: "guidance",
    title: { en: "Dedicated Care Guidance", ar: "إرشاد ومشورة بعد الشراء" },
    body: {
      en: "Direct Arabic and English nutrition and housing guidance from our Hofuf team.",
      ar: "دعم مستمر باللغتين العربية والإنجليزية في التغذية واختيار القفص المناسب.",
    },
  },
  {
    id: "returns",
    title: { en: "Clear 14-Day Supply Returns", ar: "استرجاع مرن للمستلزمات خلال 14 يوماً" },
    body: {
      en: "Simple, hassle-free exchange on unopened cages, feeders, and accessories.",
      ar: "استبدال واسترجاع سهل للأقفاص والأوعية والإكسسوارات بحالتها الأصلية.",
    },
  },
];

export const DEMO_REVIEWS = [
  {
    id: "rev-1",
    author: { en: "Faisal Al-Qahtani", ar: "فيصل القحطاني" },
    city: { en: "Al Hofuf", ar: "الهفوف" },
    rating: 5,
    product: { en: "Al-Ahsa Architectural Aviary Cage", ar: "قفص الأحساء المعماري" },
    quote: {
      en: "Clean design that fits our living room effortlessly. Delivered to Al Hofuf the same evening with solid packaging.",
      ar: "تصميم هادئ وعملي جداً يناسب صالة المنزل. وصلنا في الهفوف بنفس المساء بتغليف محكم وممتاز.",
    },
  },
  {
    id: "rev-2",
    author: { en: "Noura Al-Dossary", ar: "نورة الدوسري" },
    city: { en: "Al Mubarraz", ar: "المبرز" },
    rating: 5,
    product: { en: "Lutino Pearl Cockatiel", ar: "كروان لوتينو أليف" },
    quote: {
      en: "The team walked us through diet, perch size, and first-week acclimation. Calmest cockatiel we have ever welcomed.",
      ar: "فريق المتجر شرح لنا التغذية وحجم المجاثم والتأقلم بالتفصيل. أهدأ وألطف كروان اقتنيناه.",
    },
  },
  {
    id: "rev-3",
    author: { en: "Khalid Al-Subaie", ar: "خالد السبيعي" },
    city: { en: "Al Hofuf", ar: "الهفوف" },
    rating: 5,
    product: { en: "Organic Parrot Pellets & Raw Nut Blend", ar: "حبيبات الببغاء العضوية" },
    quote: {
      en: "Fresh pouch, zero artificial dyes, and my African Grey switched over within four days. Consistent quality every reorder.",
      ar: "منتج طازج بدون ألوان صناعية وتقبله الكاسكو خلال أربعة أيام فقط. جودة ثابتة في كل طلب.",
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
    status: { en: "Delivered (Demo)", ar: "تم التوصيل (تجريبي)" },
    totalSar: 1025,
    itemCount: 2,
  },
  {
    id: "BL-2026-0987",
    date: "2026-10-29",
    status: { en: "Delivered (Demo)", ar: "تم التوصيل (تجريبي)" },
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
    announcement: "Free Al Hofuf delivery on orders over SAR 300 · Demo Storefront",
    demoTag: "Demo",
    demoBanner:
      "Demo storefront — products, prices, reviews, and checkout are realistic sample data.",
    nav: {
      home: "Home",
      shop: "Shop All",
      birds: "Birds",
      cages: "Cages",
      food: "Nutrition",
      accessories: "Accessories",
      care: "Care",
      wishlist: "Wishlist",
      account: "Account",
      cart: "Cart",
      searchPlaceholder: "Search parrots, cages, organic pellets...",
      languageSwitch: "العربية",
      skipToContent: "Skip to main content",
      openMenu: "Open navigation menu",
      searchToggle: "Search catalog",
      closeSearch: "Clear search",
    },
    hero: {
      eyebrow: "Al Hofuf, Al-Ahsa",
      title: "Thoughtful care for extraordinary birds.",
      subtitle:
        "Hand-raised parrots, architectural cages, organic nutrition, and calm everyday essentials curated for Saudi homes.",
      primaryCta: "Shop Collection",
      secondaryCta: "Explore Birds",
      locationNote: "Visit our King Abdullah Road boutique or order with same-day local delivery.",
      trustItems: [
        "Same-day Al Hofuf delivery",
        "Free local delivery over SAR 300",
        "Arabic & English care guidance",
      ],
    },
    sections: {
      categoriesTitle: "Shop by Category",
      categoriesSub: "Five focused essentials from hand-fed birds to non-toxic living spaces.",
      categoriesLink: "View all products",
      collectionTitle: "Curated Collection",
      collectionSub: "Browse best sellers, socialized companion birds, and everyday accessories.",
      bestSellersTitle: "Best Sellers",
      bestSellersSub: "Trusted essentials chosen daily by bird owners across Al-Ahsa.",
      popularBirdsTitle: "Companion Birds",
      popularBirdsSub: "Demo availability — socialized companions prepared with care guidance.",
      accessoriesTitle: "Accessories & Care",
      accessoriesSub: "Natural olive wood, stoneware bowls, and travel essentials.",
      viewAll: "Explore full catalog",
      benefitsTitle: "The Bird Lovers Standard",
      aboutTitle: "Crafted for Calm Avian Living",
      aboutBody1:
        "Founded in Al Hofuf, Bird Lovers (هواة الببغاء) brings calm, modern standards to avian retail in Al-Ahsa. We pair healthy, well-socialized birds with thoughtfully designed habitats and clean nutrition.",
      aboutBody2:
        "Whether welcoming your first cockatiel or upgrading an African Grey's living space, our specialists offer clear guidance in both Arabic and English before and after every purchase.",
      aboutCta: "Browse the catalog",
      reviewsTitle: "From Our Al-Ahsa Keepers",
      reviewsSub: "Sample demo feedback from bird keepers in Al Hofuf and Al Mubarraz.",
      contactTitle: "Visit Our Al Hofuf Store",
      contactSub:
        "Stop by our showroom on King Abdullah Road or send a quick inquiry about availability and sizing.",
    },
    product: {
      addToCart: "Add to Cart",
      addedToCart: "Added to your cart",
      inStock: "In Stock",
      outOfStock: "Unavailable",
      quantity: "Quantity",
      saveWishlist: "Save to Wishlist",
      savedWishlist: "Saved in Wishlist",
      specsTitle: "Details & Care Specifications",
      relatedTitle: "Complementary Essentials",
      deliveryNote: "Same-day Al Hofuf delivery · Free over SAR 300",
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
      title: "Shop Bird Lovers",
      subtitle: "Explore our curated demo catalog of birds, cages, nutrition, and accessories.",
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
      emptySub: "Explore cages, organic pellets, perches, and companion birds.",
      continueShopping: "Browse Store",
      subtotal: "Subtotal",
      shipping: "Al Hofuf Delivery",
      freeShipping: "Free",
      freeShippingHint: "Add {amount} more for free Al Hofuf delivery",
      freeShippingUnlocked: "Free Al Hofuf local delivery unlocked",
      total: "Total",
      vatNote: "Prices include 15% VAT (demo pricing)",
      viewFullCart: "Open Cart Page",
      checkoutBtn: "Place Demo Order",
      checkoutSuccess: "Demo order recorded in your local account history.",
      demoCheckoutNote: "Demo checkout — no real payment is processed.",
      remove: "Remove item",
      decreaseQty: "Decrease quantity",
      increaseQty: "Increase quantity",
      orderConfirmedTitle: "Demo Order Recorded",
      orderConfirmedBody:
        "Your demonstration order has been saved to local browser history. No payment was charged.",
      viewOrders: "View Demo Orders",
    },
    wishlist: {
      title: "Saved Wishlist",
      subtitle: "Keep track of birds and essentials you are considering.",
      itemCount: "saved items",
      emptyTitle: "No saved items yet",
      emptySub: "Tap the heart icon on any product to save it here.",
      moveToCart: "Add to Cart",
    },
    account: {
      title: "My Account",
      demoBadge: "Demo Account",
      profileTitle: "Customer Profile",
      addressTitle: "Saved Al Hofuf Address",
      ordersTitle: "Order History",
      demoNote: "Demo account view stored in your browser only — no login or payment is processed.",
      customerName: "Abdullah Al-Ghamdi (Demo)",
      itemsLabel: "items",
      noOrders: "No demo orders yet. Add items to your cart to try the demo order flow.",
    },
    contact: {
      addressLabel: "Showroom Address",
      hoursLabel: "Opening Hours",
      phoneLabel: "Phone & WhatsApp",
      emailLabel: "Store Email",
      formTitle: "Send an Inquiry (Demo)",
      nameLabel: "Full name",
      phoneInputLabel: "Phone number",
      messageLabel: "Message",
      namePlaceholder: "Your name",
      phonePlaceholder: "Phone number (+966 5...)",
      messagePlaceholder: "Ask about bird availability, cage sizing, or delivery...",
      sendBtn: "Send Inquiry",
      sentToast: "Demo message received. Our Al Hofuf team would reply shortly.",
    },
    footer: {
      tagline:
        "Modern avian care, hand-raised birds, and refined supplies in Al Hofuf, Saudi Arabia.",
      shopCol: "Shop",
      storeCol: "Customer Care",
      visitCol: "Al Hofuf Store",
      demoFooterNotice:
        "Demo Storefront: All products, availability, customer reviews, and orders shown are realistic demonstration data.",
      copyright: "Bird Lovers (هواة الببغاء). All rights reserved.",
    },
  },
  ar: {
    announcement: "توصيل مجاني داخل الهفوف للطلبات فوق 300 ر.س · متجر تجريبي",
    demoTag: "تجريبي",
    demoBanner: "متجر عرض تجريبي — المنتجات والأسعار والتقييمات والطلبات بيانات تجريبية واقعية.",
    nav: {
      home: "الرئيسية",
      shop: "كل المنتجات",
      birds: "الطيور",
      cages: "الأقفاص",
      food: "التغذية",
      accessories: "الإكسسوارات",
      care: "العناية",
      wishlist: "المفضلة",
      account: "حسابي",
      cart: "السلة",
      searchPlaceholder: "ابحث عن ببغاء، قفص، غذاء عضوي...",
      languageSwitch: "English",
      skipToContent: "تخطي إلى المحتوى الرئيسي",
      openMenu: "فتح قائمة التنقل",
      searchToggle: "البحث في المتجر",
      closeSearch: "مسح البحث",
    },
    hero: {
      eyebrow: "الهفوف، الأحساء",
      title: "عناية راقية لطيور استثنائية.",
      subtitle:
        "ببغاوات أليفة، أقفاص بتصميم معماري هادئ، وتغذية عضوية متوازنة مختارة بعناية للمنازل العصرية.",
      primaryCta: "تسوّق المجموعة",
      secondaryCta: "تصفح الطيور",
      locationNote: "زر معرضنا على طريق الملك عبدالله أو اطلب مع التوصيل المكيّف في نفس اليوم.",
      trustItems: [
        "توصيل في نفس اليوم بالهفوف",
        "توصيل مجاني فوق 300 ر.س",
        "إرشاد عربي وإنجليزي للعناية",
      ],
    },
    sections: {
      categoriesTitle: "تسوّق حسب القسم",
      categoriesSub: "خمس فئات متكاملة من الطيور الأليفة إلى الأقفاص والتغذية النظيفة.",
      categoriesLink: "عرض كل المنتجات",
      collectionTitle: "المجموعة المختارة",
      collectionSub: "تصفح الأكثر مبيعاً، والطيور الأليفة، والإكسسوارات اليومية.",
      bestSellersTitle: "الأكثر مبيعاً",
      bestSellersSub: "مستلزمات يثق بها مربّو الطيور يومياً في الأحساء.",
      popularBirdsTitle: "الطيور الأليفة",
      popularBirdsSub: "توفر تجريبي — طيور أليفة مع إرشاد كامل للعناية والتغذية.",
      accessoriesTitle: "الإكسسوارات والعناية",
      accessoriesSub: "مجاثم خشب زيتون طبيعي، أوعية خزفية، وحقائب تنقل عملية.",
      viewAll: "استكشف المتجر بالكامل",
      benefitsTitle: "معايير هواة الببغاء",
      aboutTitle: "تصميم هادئ لرفاهية الطيور",
      aboutBody1:
        "تأسس متجر هواة الببغاء في الهفوف ليقدم تجربة عصرية وهادئة لمستلزمات الطيور في الأحساء، حيث نجمع بين الطيور الأليفة السليمة والأقفاص العملية والتغذية النظيفة.",
      aboutBody2:
        "سواء كنت تستقبل أول طائر كروان أو تطور مساحة معيشة لببغاء الكاسكو، يقدم لك فريقنا إرشاداً واضحاً بالعربية والإنجليزية قبل الشراء وبعده.",
      aboutCta: "تصفح المتجر",
      reviewsTitle: "آراء محبي الطيور في الأحساء",
      reviewsSub: "تقييمات تجريبية من محبي الطيور في الهفوف والمبرز.",
      contactTitle: "زيارة معرض الهفوف والتواصل",
      contactSub:
        "تفضل بزيارة معرضنا على طريق الملك عبدالله أو أرسل استفسارك حول التوفر والمقاسات.",
    },
    product: {
      addToCart: "أضف إلى السلة",
      addedToCart: "تمت الإضافة إلى السلة",
      inStock: "متوفر",
      outOfStock: "غير متوفر",
      quantity: "الكمية",
      saveWishlist: "حفظ في المفضلة",
      savedWishlist: "محفوظ في المفضلة",
      specsTitle: "المواصفات وتفاصيل العناية",
      relatedTitle: "مستلزمات متكاملة قد تعجبك",
      deliveryNote: "توصيل في نفس اليوم بالهفوف · مجاني فوق 300 ر.س",
      demoNotice: "منتج عرض تجريبي بصور استوديو توضيحية وأسعار تجريبية.",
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
      title: "متجر هواة الببغاء",
      subtitle: "استكشف مجموعتنا التجريبية من الببغاوات والأقفاص والتغذية والإكسسوارات.",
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
      emptySub: "استكشف الأقفاص والحبيبات العضوية والمجاثم والطيور الأليفة.",
      continueShopping: "تصفح المتجر",
      subtotal: "المجموع الفرعي",
      shipping: "التوصيل في الهفوف",
      freeShipping: "مجاني",
      freeShippingHint: "أضف {amount} للحصول على توصيل مجاني بالهفوف",
      freeShippingUnlocked: "تم تفعيل التوصيل المجاني داخل الهفوف",
      total: "الإجمالي",
      vatNote: "الأسعار شاملة ضريبة القيمة المضافة 15% (تجريبي)",
      viewFullCart: "عرض صفحة السلة",
      checkoutBtn: "إتمام طلب تجريبي",
      checkoutSuccess: "تم حفظ الطلب التجريبي في سجل حسابك المحلي.",
      demoCheckoutNote: "إتمام طلب تجريبي — لا يتم خصم أي مبلغ حقيقي.",
      remove: "حذف المنتج",
      decreaseQty: "إنقاص الكمية",
      increaseQty: "زيادة الكمية",
      orderConfirmedTitle: "تم تسجيل الطلب التجريبي",
      orderConfirmedBody: "تم حفظ الطلب في سجل المتصفح المحلي دون أي عملية دفع فعلية.",
      viewOrders: "عرض سجل الطلبات",
    },
    wishlist: {
      title: "قائمة المفضلة",
      subtitle: "احتفظ بالطيور والمستلزمات التي تفكر باقتنائها.",
      itemCount: "منتجات محفوظة",
      emptyTitle: "لا توجد منتجات محفوظة بعد",
      emptySub: "اضغط على أيقونة القلب في أي منتج لحفظه هنا.",
      moveToCart: "أضف إلى السلة",
    },
    account: {
      title: "حسابي",
      demoBadge: "حساب تجريبي",
      profileTitle: "بيانات العميل",
      addressTitle: "عنوان التوصيل المحفوظ في الهفوف",
      ordersTitle: "سجل الطلبات",
      demoNote: "واجهة حساب تجريبية محفوظة في متصفحك فقط — بدون تسجيل دخول أو دفع فعلي.",
      customerName: "عبدالله الغامدي (تجريبي)",
      itemsLabel: "منتجات",
      noOrders: "لا توجد طلبات تجريبية بعد. أضف منتجات للسلة لتجربة الطلب.",
    },
    contact: {
      addressLabel: "عنوان المعرض",
      hoursLabel: "ساعات العمل",
      phoneLabel: "الهاتف وواتساب",
      emailLabel: "البريد الإلكتروني",
      formTitle: "أرسل استفساراً (تجريبي)",
      nameLabel: "الاسم الكامل",
      phoneInputLabel: "رقم الجوال",
      messageLabel: "الرسالة",
      namePlaceholder: "الاسم الكامل",
      phonePlaceholder: "رقم الجوال (+966 5...)",
      messagePlaceholder: "اسأل عن توفر الطيور، مقاسات الأقفاص، أو التوصيل...",
      sendBtn: "إرسال الرسالة",
      sentToast: "تم استلام رسالتك التجريبية بنجاح.",
    },
    footer: {
      tagline: "رعاية عصرية للطيور، ببغاوات أليفة، ومستلزمات منتقاة بعناية في الهفوف، السعودية.",
      shopCol: "التسوق",
      storeCol: "خدمة العملاء",
      visitCol: "فرع الهفوف",
      demoFooterNotice:
        "متجر عرض تجريبي: جميع المنتجات والأسعار والتقييمات والطلبات المعروضة هي بيانات تجريبية واقعية.",
      copyright: "هواة الببغاء (Bird Lovers). جميع الحقوق محفوظة.",
    },
  },
};
