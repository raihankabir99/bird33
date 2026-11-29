import heroParrotImg from "@/assets/hero-parrot.jpg";
import africanGreyImg from "@/assets/bird-african-grey.jpg";
import cockatielImg from "@/assets/bird-cockatiel.jpg";
import sunConureImg from "@/assets/bird-sun-conure.jpg";
import lovebirdImg from "@/assets/bird-lovebird.jpg";
import aviaryCageImg from "@/assets/prod-aviary-cage.jpg";
import domeCageImg from "@/assets/prod-dome-cage.jpg";
import seedPelletImg from "@/assets/prod-seed-pellet.jpg";
import woodenPerchImg from "@/assets/prod-wooden-perch.jpg";
import ceramicFeederImg from "@/assets/prod-ceramic-feeder.jpg";
import travelCarrierImg from "@/assets/prod-travel-carrier.jpg";
import careKitImg from "@/assets/prod-care-kit.jpg";
import playstandImg from "@/assets/prod-playstand.jpg";
import aboutStoreImg from "@/assets/about-store.jpg";

export type Locale = "en" | "ar";
export type CategoryId = "birds" | "cages" | "food" | "accessories" | "care";

export interface BilingualText {
  en: string;
  ar: string;
}

export interface CategoryItem {
  id: CategoryId;
  name: BilingualText;
  subtitle: BilingualText;
  image: string;
}

export interface ProductSpec {
  label: BilingualText;
  value: BilingualText;
}

export interface Product {
  id: string;
  slug: string;
  category: CategoryId;
  name: BilingualText;
  shortDescription: BilingualText;
  description: BilingualText;
  priceSar: number;
  compareAtSar?: number;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  images: string[];
  specs: ProductSpec[];
  tags: ("bestseller" | "popular-bird" | "featured-accessory")[];
}

export const STORE_MEDIA = {
  heroParrot: heroParrotImg,
  aboutStore: aboutStoreImg,
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: "birds",
    name: { en: "Parrots & Birds", ar: "الببغاوات والطيور" },
    subtitle: { en: "Hand-raised companions", ar: "طيور أليفة مُربّاة بعناية" },
    image: africanGreyImg,
  },
  {
    id: "cages",
    name: { en: "Cages & Aviaries", ar: "الأقفاص والمطاير" },
    subtitle: { en: "Architectural living spaces", ar: "مساحات معيشة عصرية وآمنة" },
    image: aviaryCageImg,
  },
  {
    id: "food",
    name: { en: "Nutrition & Seeds", ar: "التغذية والبذور" },
    subtitle: { en: "Balanced organic blends", ar: "خلطات عضوية متوازنة" },
    image: seedPelletImg,
  },
  {
    id: "accessories",
    name: { en: "Perches & Accessories", ar: "المجاثم والإكسسوارات" },
    subtitle: { en: "Natural wood & ceramic", ar: "أخشاب طبيعية وخزف فاخر" },
    image: woodenPerchImg,
  },
  {
    id: "care",
    name: { en: "Health & Travel", ar: "الصحة والسفر" },
    subtitle: { en: "Grooming & carriers", ar: "العناية وحقائب التنقل" },
    image: careKitImg,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "p-african-grey",
    slug: "congo-african-grey-parrot",
    category: "birds",
    name: { en: "Congo African Grey Parrot", ar: "ببغاء كاسكو أفريقي رمادي" },
    shortDescription: {
      en: "Calm, hand-fed companion known for remarkable vocal intelligence.",
      ar: "طائر أليف هادئ يتميز بذكاء عالٍ وقدرة استثنائية على النطق.",
    },
    description: {
      en: "Demo listing. Raised in a calm social environment with a balanced pellet and fresh produce diet. Includes an avian wellness check certificate and Al Hofuf in-store handoff guidance.",
      ar: "عرض تجريبي. مُربّى في بيئة هادئة على نظام غذائي متوازن من الحبيبات والخضار الطازجة. يشمل شهادة فحص صحي وإرشاد استلام من فرعنا في الهفوف.",
    },
    priceSar: 3850,
    rating: 4.9,
    reviewCount: 28,
    inStock: true,
    images: [africanGreyImg, aviaryCageImg, woodenPerchImg],
    specs: [
      {
        label: { en: "Age (Demo)", ar: "العمر (تجريبي)" },
        value: { en: "5 months, hand-fed", ar: "٥ أشهر، غرّ يدوي" },
      },
      {
        label: { en: "Temperament", ar: "الطباع" },
        value: { en: "Intelligent & observant", ar: "ذكي وهادئ الملاحظة" },
      },
      {
        label: { en: "Pickup / Delivery", ar: "الاستلام والتوصيل" },
        value: { en: "Al Hofuf climate-safe handoff", ar: "تسليم مكيّف وآمن في الهفوف" },
      },
    ],
    tags: ["bestseller", "popular-bird"],
  },
  {
    id: "p-amazon-parrot",
    slug: "yellow-crowned-amazon-parrot",
    category: "birds",
    name: { en: "Yellow-Crowned Amazon Parrot", ar: "ببغاء أمازوني أصفر التاج" },
    shortDescription: {
      en: "Expressive emerald parrot with a playful, affectionate personality.",
      ar: "ببغاء أخضر زمردي اجتماعي ومرح يسهل تدريبه.",
    },
    description: {
      en: "Demo listing. Vibrant emerald plumage with gentle social habits suited for attentive families. Accustomed to natural wood perches and daily enrichment routines.",
      ar: "عرض تجريبي. ريش زمردي ناصع وطباع اجتماعية محببة للعائلات. معتاد على المجاثم الخشبية الطبيعية والروتين اليومي للتفاعل.",
    },
    priceSar: 4200,
    rating: 4.9,
    reviewCount: 19,
    inStock: true,
    images: [heroParrotImg, playstandImg, seedPelletImg],
    specs: [
      {
        label: { en: "Age (Demo)", ar: "العمر (تجريبي)" },
        value: { en: "6 months, socialized", ar: "٦ أشهر، أليف واجتماعي" },
      },
      {
        label: { en: "Recommended Cage", ar: "القفص المقترح" },
        value: { en: "Large Architectural Aviary", ar: "قفص مطير واسع" },
      },
      {
        label: { en: "Care Guidance", ar: "إرشاد العناية" },
        value: { en: "Included with purchase", ar: "متضمن مع الشراء" },
      },
    ],
    tags: ["popular-bird"],
  },
  {
    id: "p-sun-conure",
    slug: "sun-conure-parrot",
    category: "birds",
    name: { en: "Sun Conure Parrot", ar: "ببغاء صن كنيور الذهبي" },
    shortDescription: {
      en: "Vivid golden-orange companion that thrives on daily bonding.",
      ar: "ببغاء بألوان ذهبية زاهية يعشق اللعب والتواصل اليومي.",
    },
    description: {
      en: "Demo listing. Compact, affectionate conure weaned onto organic pellets and fresh greens. Well-suited for households looking for an energetic companion bird.",
      ar: "عرض تجريبي. ببغاء متوسط الحجم ودود ومفطوم على الحبيبات العضوية. مثالي لمن يبحث عن طائر نشيط ومحب للتفاعل.",
    },
    priceSar: 1650,
    rating: 4.8,
    reviewCount: 34,
    inStock: true,
    images: [sunConureImg, woodenPerchImg, ceramicFeederImg],
    specs: [
      {
        label: { en: "Age (Demo)", ar: "العمر (تجريبي)" },
        value: { en: "4 months, weaned", ar: "٤ أشهر، مفطوم بالكامل" },
      },
      { label: { en: "Size", ar: "الحجم" }, value: { en: "Medium (30 cm)", ar: "متوسط (٣٠ سم)" } },
      {
        label: { en: "Diet", ar: "الغذاء" },
        value: { en: "Organic pellets & fruit", ar: "حبيبات عضوية وفواكه" },
      },
    ],
    tags: ["popular-bird"],
  },
  {
    id: "p-lutino-cockatiel",
    slug: "lutino-pearl-cockatiel",
    category: "birds",
    name: { en: "Lutino Pearl Cockatiel", ar: "كروان لوتينو أليف" },
    shortDescription: {
      en: "Gentle, melodic companion ideal for first-time bird owners.",
      ar: "طائر لطيف وهادئ بصوت عذب، مثالي للمبتدئين في تربية الطيور.",
    },
    description: {
      en: "Demo listing. Soft cream plumage with a cheerful whistling temperament. Steps up gently onto fingers and adapts quickly to peaceful home environments.",
      ar: "عرض تجريبي. ريش كريمي ناعم وطباع لطيفة جداً. يصعد على اليد بهدوء ويتأقلم سريعاً مع أجواء المنزل.",
    },
    priceSar: 420,
    rating: 4.9,
    reviewCount: 47,
    inStock: true,
    images: [cockatielImg, domeCageImg, seedPelletImg],
    specs: [
      {
        label: { en: "Age (Demo)", ar: "العمر (تجريبي)" },
        value: { en: "3.5 months, hand-tamed", ar: "٣.٥ أشهر، أليف على اليد" },
      },
      {
        label: { en: "Noise Level", ar: "مستوى الصوت" },
        value: { en: "Soft whistling", ar: "تغريد ناعم وهادئ" },
      },
      {
        label: { en: "Experience Level", ar: "مناسب لـ" },
        value: { en: "Beginner friendly", ar: "مناسب للمبتدئين" },
      },
    ],
    tags: ["bestseller", "popular-bird"],
  },
  {
    id: "p-peach-lovebird",
    slug: "peach-faced-lovebird",
    category: "birds",
    name: { en: "Peach-Faced Lovebird", ar: "طائر الروز الأخضر الأليف" },
    shortDescription: {
      en: "Lively emerald lovebird with curious, playful daily habits.",
      ar: "طائر روز أخضر مفعم بالحيوية والفضول، سهل العناية.",
    },
    description: {
      en: "Demo listing. Bright green plumage with warm peach cheeks. Hand-socialized for easy handling and paired well with compact architectural cages.",
      ar: "عرض تجريبي. ريش أخضر مشرق ووجه وردي دافئ. مُربّى على الألفة لسهولة التعامل ويناسب الأقفاص المنزلية المدمجة.",
    },
    priceSar: 290,
    rating: 4.7,
    reviewCount: 31,
    inStock: true,
    images: [lovebirdImg, domeCageImg, woodenPerchImg],
    specs: [
      {
        label: { en: "Age (Demo)", ar: "العمر (تجريبي)" },
        value: { en: "3 months", ar: "٣ أشهر" },
      },
      { label: { en: "Size", ar: "الحجم" }, value: { en: "Small (15 cm)", ar: "صغير (١٥ سم)" } },
    ],
    tags: ["popular-bird"],
  },
  {
    id: "p-nordic-aviary",
    slug: "minimalist-oak-aviary-cage",
    category: "cages",
    name: { en: "Al-Ahsa Architectural Aviary Cage", ar: "قفص الأحساء المعماري بخشب البلوط" },
    shortDescription: {
      en: "Matte charcoal bird-safe steel frame with solid oak slide-out base.",
      ar: "هيكل فولاذي مطفي آمن للطيور مع قاعدة خشب بلوط سهلة التنظيف.",
    },
    description: {
      en: "Demo product. Designed for modern Saudi interiors without compromising wing-stretch space. Features non-toxic powder-coated bars, dual feeder doors, and a washable tray liner.",
      ar: "منتج تجريبي. مصمم ليلائم الديكور المنزلي العصري مع مساحة واسعة لحركة الأجنحة. مزود بطلاء غير سام وأبواب تغذية مزدوجة ودرج قابل للغسل.",
    },
    priceSar: 890,
    compareAtSar: 1020,
    rating: 4.9,
    reviewCount: 52,
    inStock: true,
    images: [aviaryCageImg, ceramicFeederImg, woodenPerchImg],
    specs: [
      {
        label: { en: "Dimensions", ar: "الأبعاد" },
        value: { en: "76 × 52 × 132 cm", ar: "٧٦ × ٥٢ × ١٣٢ سم" },
      },
      {
        label: { en: "Bar Spacing", ar: "المسافة بين القضبان" },
        value: { en: "1.6 cm (safe for medium parrots)", ar: "١.٦ سم (آمن للببغاوات المتوسطة)" },
      },
      {
        label: { en: "Materials", ar: "الخامات" },
        value: { en: "Powder-coated steel & oak", ar: "فولاذ مطلي وخشب بلوط طبيعي" },
      },
    ],
    tags: ["bestseller"],
  },
  {
    id: "p-dome-cage",
    slug: "matte-white-dome-cage",
    category: "cages",
    name: { en: "Serene Matte-White Dome Cage", ar: "قفص القبة الأبيض المطفي" },
    shortDescription: {
      en: "Compact tabletop habitat for cockatiels, lovebirds, and budgies.",
      ar: "قفص منزلي أنيق ومناسب لطائر الكروان والروز والبادجي.",
    },
    description: {
      en: "Demo product. Light, airy proportions with narrow 1.2 cm bar spacing, wide front access door, and natural beechwood dowel perch included.",
      ar: "منتج تجريبي. تصميم هادئ ومضيء بمسافة قضبان ١.٢ سم وباب أمامي واسع مع مجثم من خشب الزان الطبيعي.",
    },
    priceSar: 440,
    rating: 4.8,
    reviewCount: 29,
    inStock: true,
    images: [domeCageImg, ceramicFeederImg, cockatielImg],
    specs: [
      {
        label: { en: "Dimensions", ar: "الأبعاد" },
        value: { en: "46 × 40 × 68 cm", ar: "٤٦ × ٤٠ × ٦٨ سم" },
      },
      {
        label: { en: "Bar Spacing", ar: "المسافة بين القضبان" },
        value: { en: "1.2 cm", ar: "١.٢ سم" },
      },
    ],
    tags: ["bestseller"],
  },
  {
    id: "p-organic-pellets",
    slug: "organic-parrot-nutrition-blend",
    category: "food",
    name: {
      en: "Organic Parrot Pellets & Raw Nut Blend (2 kg)",
      ar: "حبيبات الببغاء العضوية والمكسرات الخام (٢ كجم)",
    },
    shortDescription: {
      en: "Cold-pressed daily pellets with raw almonds, berries, and zero dyes.",
      ar: "حبيبات يومية معصورة على البارد مع اللوز الخام والتوت دون ألوان صناعية.",
    },
    description: {
      en: "Demo product. Formulated to support feather sheen, steady energy, and digestive health across African Greys, Amazons, Conures, and Cockatiels. Sealed in a UV-protective resealable pouch.",
      ar: "منتج تجريبي. تركيبة متوازنة تدعم لمعان الريش وصحة الهضم لجميع الببغاوات المتوسطة والكبيرة. معبأة في كيس محكم الإغلاق يحفظ الطزاجة.",
    },
    priceSar: 135,
    rating: 4.9,
    reviewCount: 84,
    inStock: true,
    images: [seedPelletImg, ceramicFeederImg],
    specs: [
      {
        label: { en: "Net Weight", ar: "الوزن الصافي" },
        value: { en: "2 kg resealable pouch", ar: "٢ كجم كيس محكم الإغلاق" },
      },
      {
        label: { en: "Formulation", ar: "التركيبة" },
        value: { en: "No artificial colors or sugar", ar: "خالٍ من الألوان والسكر المضاف" },
      },
    ],
    tags: ["bestseller"],
  },
  {
    id: "p-olive-perch-set",
    slug: "natural-olive-wood-perch-foraging-set",
    category: "accessories",
    name: {
      en: "Olive Wood Perch & Seagrass Foraging Set",
      ar: "طقم مجاثم خشب الزيتون وألعاب البحث الطبيعي",
    },
    shortDescription: {
      en: "Ergonomic varied-diameter wood perches and safe chewing enrichment.",
      ar: "مجاثم طبيعية بأقطار متنوعة لصحة الأقدام مع ألعاب مضغ آمنة.",
    },
    description: {
      en: "Demo product. Untreated kiln-dried olive wood and woven seagrass keep feet exercised and beaks naturally conditioned. Stainless steel wing-nuts attach cleanly to any standard cage.",
      ar: "منتج تجريبي. خشب زيتون طبيعي غير معالج وأعشاب بحرية منسوجة تحفّز نشاط الطائر وتعتني بالمنقار والأقدام مع تثبيت فولاذي آمن.",
    },
    priceSar: 165,
    rating: 4.8,
    reviewCount: 41,
    inStock: true,
    images: [woodenPerchImg, aviaryCageImg],
    specs: [
      {
        label: { en: "Pieces Included", ar: "محتويات الطقم" },
        value: {
          en: "2 natural perches, 1 swing, 2 chew toys",
          ar: "مجثمان طبيعيان، أرجوحة، لعبتا مضغ",
        },
      },
      {
        label: { en: "Hardware", ar: "أدوات التثبيت" },
        value: { en: "304 Stainless steel", ar: "فولاذ مقاوم للصدأ 304" },
      },
    ],
    tags: ["bestseller", "featured-accessory"],
  },
  {
    id: "p-stoneware-feeders",
    slug: "stoneware-ceramic-feeder-duo",
    category: "accessories",
    name: { en: "Matte Stoneware Ceramic Feeder Duo", ar: "طقم أوعية طعام وماء من الخزف المطفي" },
    shortDescription: {
      en: "Heavyweight dishwasher-safe bowls with brushed steel clamp mounts.",
      ar: "أوعية خزفية ثقيلة قابلة للغسل بسهولة مع حوامل فولاذية متينة.",
    },
    description: {
      en: "Demo product. Non-porous glazed interior resists odors and discourages tipping. Fits vertical and horizontal cage bars seamlessly.",
      ar: "منتج تجريبي. سطح داخلي غير مسامي يمنع الروائح ويثبت بقوة لمنع الانسكاب، متوافق مع معظم الأقفاص.",
    },
    priceSar: 145,
    rating: 4.9,
    reviewCount: 37,
    inStock: true,
    images: [ceramicFeederImg, seedPelletImg],
    specs: [
      {
        label: { en: "Capacity", ar: "السعة" },
        value: { en: "2 × 320 ml bowls", ar: "وعاءان × ٣٢٠ مل" },
      },
      {
        label: { en: "Care", ar: "التنظيف" },
        value: { en: "Dishwasher safe", ar: "آمن لغسالة الصحون" },
      },
    ],
    tags: ["featured-accessory"],
  },
  {
    id: "p-oak-playstand",
    slug: "tabletop-oak-parrot-playstand",
    category: "accessories",
    name: { en: "Tabletop Oak & Java Wood Playstand", ar: "ستاند لعب منزلي من خشب البلوط والجاوا" },
    shortDescription: {
      en: "Out-of-cage social perch with dual stainless cups and wipe-clean tray.",
      ar: "مجثم خارجي أنيق للتفاعل اليومي مع كوبين فولاذيين وصينية سهلة المسح.",
    },
    description: {
      en: "Demo product. Lets your parrot join family time in the living room or study. Weighted base keeps the perch steady during play and training sessions.",
      ar: "منتج تجريبي. يتيح لطائرك مشاركة العائلة أوقات الجلوس والتدريب خارج القفص بقاعدة ثابتة وتصميم هادئ.",
    },
    priceSar: 360,
    rating: 4.8,
    reviewCount: 24,
    inStock: true,
    images: [playstandImg, woodenPerchImg],
    specs: [
      {
        label: { en: "Footprint", ar: "المساحة" },
        value: { en: "44 × 32 × 38 cm", ar: "٤٤ × ٣٢ × ٣٨ سم" },
      },
      {
        label: { en: "Suitable For", ar: "مناسب لـ" },
        value: { en: "Cockatiels, Conures & African Greys", ar: "الكروان، الكنيور والكاسكو" },
      },
    ],
    tags: ["featured-accessory"],
  },
  {
    id: "p-travel-carrier",
    slug: "panoramic-breathable-bird-carrier",
    category: "care",
    name: {
      en: "Panoramic Breathable Bird Travel Carrier",
      ar: "حقيبة تنقل بانورامية جيدة التهوية للطيور",
    },
    shortDescription: {
      en: "Structured light-grey backpack with mesh airflow and beechwood perch.",
      ar: "حقيبة ظهر مريحة بتهوية ممتازة ومجثم داخلي من خشب الزان.",
    },
    description: {
      en: "Demo product. Built for stress-free vet visits and road trips across Al-Ahsa. Features shaded side vents, removable washable floor pad, and seatbelt loop.",
      ar: "منتج تجريبي. مثالية لزيارات الطبيب البيطري والتنقل في الأحساء مع فتحات تهوية جانبية وحزام تثبيت للسيارة.",
    },
    priceSar: 275,
    rating: 4.9,
    reviewCount: 33,
    inStock: true,
    images: [travelCarrierImg, careKitImg],
    specs: [
      {
        label: { en: "Weight", ar: "الوزن" },
        value: { en: "1.15 kg lightweight frame", ar: "١.١٥ كجم هيكل خفيف" },
      },
      {
        label: { en: "Ventilation", ar: "التهوية" },
        value: { en: "3-sided breathable mesh", ar: "شبك تهوية من ٣ جهات" },
      },
    ],
    tags: ["featured-accessory"],
  },
  {
    id: "p-care-kit",
    slug: "avian-feather-wellness-kit",
    category: "care",
    name: {
      en: "Avian Feather Mist & Mineral Care Kit",
      ar: "مجموعة العناية بالريش والمعادن للطيور",
    },
    shortDescription: {
      en: "Aloe feather mist, natural cuttlebone block, and grooming perch.",
      ar: "بخاخ ترطيب طبيعي للريش، عظمة حبار معدنية ومجثم تقليم آمن.",
    },
    description: {
      en: "Demo product. Gentle dry-climate feather hydration ideal for Saudi summers, paired with calcium-rich natural cuttlebone and a sanded mineral perch.",
      ar: "منتج تجريبي. ترطيب لطيف للريش مناسب لمناخ المملكة الجاف مع عظمة حبار غنية بالكالسيوم ومجثم عناية بالأظافر.",
    },
    priceSar: 120,
    rating: 4.7,
    reviewCount: 22,
    inStock: true,
    images: [careKitImg, travelCarrierImg],
    specs: [
      {
        label: { en: "Bottle Volume", ar: "حجم البخاخ" },
        value: { en: "250 ml frosted glass", ar: "٢٥٠ مل زجاج مصنفر" },
      },
      {
        label: { en: "Ingredients", ar: "المكونات" },
        value: { en: "Purified water & organic aloe", ar: "ماء نقي وخلاصة الألوفيرا العضوية" },
      },
    ],
    tags: ["featured-accessory"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((item) => item.id === id);
}

export function getCategoryById(id: CategoryId): CategoryItem | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}
