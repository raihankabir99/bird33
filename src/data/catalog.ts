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

// Generated commercial multi-pet imagery
import petHeroBoutiqueImg from "@/assets/images/pet_hero_boutique_1796314719889.jpg";
import catScratcherBedImg from "@/assets/images/cat_scratcher_bed_1796314720259.jpg";
import dogCollarBowlImg from "@/assets/images/dog_collar_bowl_1796314721041.jpg";
import aquariumGlassTankImg from "@/assets/images/aquarium_glass_tank_1796314722555.jpg";
import smallPetHabitatImg from "@/assets/images/small_pet_habitat_1796314722367.jpg";
import petGroomingToysImg from "@/assets/images/pet_grooming_toys_1796314722619.jpg";

export type Locale = "en" | "ar";
export type CategoryId =
  | "cats"
  | "dogs"
  | "birds"
  | "fish"
  | "small-pets"
  | "food"
  | "toys"
  | "accessories"
  | "care"
  | "grooming"
  | "cages";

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

export type ProductTag =
  | "featured"
  | "bestseller"
  | "new-arrival"
  | "special-offer"
  | "popular-bird"
  | "featured-accessory";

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
  tags: ProductTag[];
}

export const STORE_MEDIA = {
  heroBoutique: petHeroBoutiqueImg,
  heroParrot: heroParrotImg,
  aboutStore: aboutStoreImg,
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: "cats",
    name: { en: "Cats", ar: "القطط" },
    subtitle: { en: "Beds, scratchers & nutrition", ar: "أسرّة وخداشات وتغذية" },
    image: catScratcherBedImg,
  },
  {
    id: "dogs",
    name: { en: "Dogs", ar: "الكلاب" },
    subtitle: { en: "Collars, leashes & ceramic bowls", ar: "أطواق ومقاود وأوعية خزفية" },
    image: dogCollarBowlImg,
  },
  {
    id: "birds",
    name: { en: "Birds", ar: "الطيور" },
    subtitle: { en: "Companions & avian essentials", ar: "طيور أليفة ومستلزمات متخصصة" },
    image: africanGreyImg,
  },
  {
    id: "fish",
    name: { en: "Fish & Aquatics", ar: "الأسماك والأحواض" },
    subtitle: { en: "Rimless tanks & aquatic care", ar: "أحواض زجاجية وعناية مائية" },
    image: aquariumGlassTankImg,
  },
  {
    id: "small-pets",
    name: { en: "Small Pets", ar: "الحيوانات الصغيرة" },
    subtitle: { en: "Clean wood habitats & chews", ar: "مساكن خشبية ومستلزمات قضم وعناية" },
    image: smallPetHabitatImg,
  },
  {
    id: "food",
    name: { en: "Food & Nutrition", ar: "التغذية والطعام" },
    subtitle: { en: "Balanced organic blends", ar: "خلطات عضوية متوازنة" },
    image: seedPelletImg,
  },
  {
    id: "toys",
    name: { en: "Toys & Enrichment", ar: "الألعاب والتحفيز" },
    subtitle: { en: "Natural rope & foraging toys", ar: "ألعاب حبال طبيعية وبحث" },
    image: woodenPerchImg,
  },
  {
    id: "accessories",
    name: { en: "Accessories", ar: "الإكسسوارات" },
    subtitle: { en: "Bowls, perches & playstands", ar: "أوعية ومجاثم وستاندات لعب" },
    image: ceramicFeederImg,
  },
  {
    id: "care",
    name: { en: "Health & Care", ar: "الصحة والعناية" },
    subtitle: { en: "Wellness & travel carriers", ar: "العناية اليومية وحقائب السفر" },
    image: careKitImg,
  },
  {
    id: "grooming",
    name: { en: "Grooming", ar: "الاستحمام والتجميل" },
    subtitle: { en: "Botanical coat washes & brushes", ar: "شامبو نباتي لطيف وفرش خشبية" },
    image: petGroomingToysImg,
  },
  {
    id: "cages",
    name: { en: "Cages & Habitats", ar: "الأقفاص والمساكن" },
    subtitle: { en: "Architectural living spaces", ar: "مساحات معيشة عصرية وآمنة" },
    image: aviaryCageImg,
  },
];

// Illustrative sample brand labels for demo preview only (not active supplier partnerships)
export const SAMPLE_BRANDS: { id: string; name: string; focus: BilingualText }[] = [
  { id: "br-1", name: "NESTIA Naturals", focus: { en: "Organic Nutrition", ar: "تغذية عضوية" } },
  { id: "br-2", name: "Olive & Feather", focus: { en: "Perches & Aviaries", ar: "أقفاص ومجاثم" } },
  { id: "br-3", name: "Loom & Paws", focus: { en: "Beds & Collars", ar: "أسرّة وأطواق" } },
  { id: "br-4", name: "Pure Oat Care", focus: { en: "Botanical Grooming", ar: "عناية نباتية" } },
  { id: "br-5", name: "Terra Glass", focus: { en: "Minimal Aquatics", ar: "أحواض زجاجية" } },
];

export const PRODUCTS: Product[] = [
  // Multi-Pet Featured Additions
  {
    id: "p-cat-lounge-set",
    slug: "linen-cat-lounge-and-sisal-post",
    category: "cats",
    name: {
      en: "Bouclé Linen Cat Bed & Oak Sisal Scratcher",
      ar: "سرير قطط كتان كريمي مع عمود خدش بلوط",
    },
    shortDescription: {
      en: "Washable cream bouclé lounge paired with solid oak & natural sisal post.",
      ar: "سرير مريح من الكتان قابل للغسل مع عمود خدش من خشب البلوط والسيزال.",
    },
    description: {
      en: "Demo listing. Designed for calm modern homes, combining a removable cushioned bouclé bed with an ultra-stable oak sisal scratching column.",
      ar: "منتج تجريبي. مصمم للمنازل العصرية، يجمع بين وسادة مريحة قابلة للغسل وعمود خدش متين من خشب البلوط والسيزال الطبيعي.",
    },
    priceSar: 320,
    compareAtSar: 390,
    rating: 4.9,
    reviewCount: 38,
    inStock: true,
    images: [catScratcherBedImg, petHeroBoutiqueImg],
    specs: [
      {
        label: { en: "Materials", ar: "الخامات" },
        value: { en: "Washable linen, solid oak & sisal", ar: "كتان قابل للغسل وبلوط طبيعي" },
      },
      { label: { en: "Bed Diameter", ar: "القطر" }, value: { en: "52 cm", ar: "٥٢ سم" } },
    ],
    tags: ["featured", "bestseller", "special-offer", "new-arrival"],
  },
  {
    id: "p-dog-collar-bowl",
    slug: "sage-leather-dog-collar-ceramic-bowl",
    category: "dogs",
    name: {
      en: "Sage Leather Dog Collar, Leash & Ceramic Bowl Set",
      ar: "طقم طوق ومقود جلد زيتوني مع وعاء خزفي للكلاب",
    },
    shortDescription: {
      en: "Soft vegetable-tanned sage leather collar with brushed brass & stoneware bowl.",
      ar: "طوق جلد ناعم بلون زيتوني مع مشابك نحاسية ووعاء طعام خزفي.",
    },
    description: {
      en: "Demo listing. Everyday walking and dining essentials crafted with breathable cotton-weave leash webbing, solid brass hardware, and a heavy ceramic bowl.",
      ar: "منتج تجريبي. طقم يومي عملي يجمع بين متانة القطن المنسوج والجلد الطبيعي مع وعاء خزفي ثقيل يمنع الانزلاق.",
    },
    priceSar: 245,
    compareAtSar: 295,
    rating: 4.8,
    reviewCount: 27,
    inStock: true,
    images: [dogCollarBowlImg, petHeroBoutiqueImg],
    specs: [
      {
        label: { en: "Hardware", ar: "المعدن" },
        value: { en: "Brushed brass clasps", ar: "نحاس مصقول مقاوم للصدأ" },
      },
      { label: { en: "Bowl Volume", ar: "سعة الوعاء" }, value: { en: "900 ml", ar: "٩٠٠ مل" } },
    ],
    tags: ["featured", "new-arrival", "special-offer"],
  },
  {
    id: "p-rimless-aquarium",
    slug: "rimless-tabletop-glass-aquarium",
    category: "fish",
    name: {
      en: "Rimless Crystal Tabletop Aquarium (24 L)",
      ar: "حوض سمك زجاجي شفاف بدون إطار مع قاعدة بلوط (٢٤ لتر)",
    },
    shortDescription: {
      en: "Low-iron ultra-clear glass desktop aquarium with solid pale oak plinth.",
      ar: "حوض زجاجي فائق الصفاء بقاعدة من خشب البلوط الفاتح للمكاتب والمجالس.",
    },
    description: {
      en: "Demo listing. Precision-mitred low-iron glass tank ideal for peaceful freshwater aquascaping and nano community species.",
      ar: "منتج تجريبي. حوض زجاجي مصقول بدون حواف يعرض النباتات المائية والأسماك الصغيرة بوضوح عالٍ.",
    },
    priceSar: 480,
    rating: 4.9,
    reviewCount: 18,
    inStock: true,
    images: [aquariumGlassTankImg],
    specs: [
      { label: { en: "Capacity", ar: "السعة" }, value: { en: "24 Liters", ar: "٢٤ لتر" } },
      {
        label: { en: "Dimensions", ar: "الأبعاد" },
        value: { en: "40 × 25 × 25 cm", ar: "٤٠ × ٢٥ × ٢٥ سم" },
      },
    ],
    tags: ["featured", "new-arrival"],
  },
  {
    id: "p-small-pet-enclosure",
    slug: "birchwood-small-pet-habitat",
    category: "small-pets",
    name: {
      en: "Birchwood & Clear-View Small Pet Habitat",
      ar: "مسكن خشبي بإطلالة شفافة للحيوانات الصغيرة",
    },
    shortDescription: {
      en: "Ventilated birch enclosure with hideout, ceramic dish & chew bridge.",
      ar: "مسكن مهوّى من خشب البتولا مع بيت داخلي ووعاء خزفي وجسر مضغ.",
    },
    description: {
      en: "Demo listing. Spacious low-dust enclosure crafted for hamsters, dwarf rabbits, or guinea pigs with magnetic clear access panel.",
      ar: "منتج تجريبي. مسكن هادئ وواسع للهامستر أو الأرانب الصغيرة مع فتحات تهوية جانبية وواجهة سهلة التنظيف.",
    },
    priceSar: 395,
    rating: 4.8,
    reviewCount: 15,
    inStock: true,
    images: [smallPetHabitatImg],
    specs: [
      {
        label: { en: "Dimensions", ar: "الأبعاد" },
        value: { en: "65 × 40 × 38 cm", ar: "٦٥ × ٤٠ × ٣٨ سم" },
      },
      {
        label: { en: "Material", ar: "الخامة" },
        value: { en: "Untreated birch & acrylic", ar: "خشب بتولا طبيعي وأكريليك" },
      },
    ],
    tags: ["new-arrival"],
  },
  {
    id: "p-grooming-wash-set",
    slug: "oat-botanical-coat-wash-and-brush-set",
    category: "grooming",
    name: {
      en: "Gentle Oat Coat Wash, Beech Brush & Cotton Toy",
      ar: "مجموعة الاستحمام النباتي بالشوفان وفرشاة خشبية ولعبة قطن",
    },
    shortDescription: {
      en: "Sulfate-free oat cleanser, soft beechwood bristle brush & braided cotton rope.",
      ar: "غسول لطيف بخلاصة الشوفان مع فرشاة خشب زان وحبل لعب قطني طبيعي.",
    },
    description: {
      en: "Demo listing. Sensitive-skin coat care kit packaged in amber glass with a soothing natural bristle brush and unbleached cotton tug toy.",
      ar: "منتج تجريبي. تركيبة لطيفة خالية من السلفات للبشرة الحساسة مع فرشاة ناعمة وحبل قطن آمن للمضغ.",
    },
    priceSar: 155,
    compareAtSar: 195,
    rating: 4.9,
    reviewCount: 31,
    inStock: true,
    images: [petGroomingToysImg, petHeroBoutiqueImg],
    specs: [
      {
        label: { en: "Bottle Size", ar: "حجم الغسول" },
        value: { en: "300 ml amber glass", ar: "٣٠٠ مل زجاج كهرماني" },
      },
      {
        label: { en: "Formula", ar: "التركيبة" },
        value: { en: "Fragrance-gentle colloidal oat", ar: "شوفان طبيعي خالٍ من السلفات" },
      },
    ],
    tags: ["featured", "bestseller", "special-offer"],
  },
  {
    id: "p-cotton-rope-toy",
    slug: "braided-cotton-enrichment-rope-toy",
    category: "toys",
    name: {
      en: "Natural Unbleached Cotton Knot & Leather Tug",
      ar: "لعبة حبل قطن طبيعي غير مبيّض للمضغ واللعب",
    },
    shortDescription: {
      en: "Tightly braided organic cotton rope gentle on gums and playful for active pets.",
      ar: "حبل قطن طبيعي مضفر بعناية آمن للأسنان ومناسب للعب اليومي.",
    },
    description: {
      en: "Demo listing. Durable knot toy free from synthetic dyes, ideal for interactive fetch and gentle dental cleaning.",
      ar: "منتج تجريبي. لعبة متينة خالية من الأصباغ الصناعية ومناسبة للعب التفاعلي اليومي.",
    },
    priceSar: 65,
    rating: 4.7,
    reviewCount: 22,
    inStock: true,
    images: [petHeroBoutiqueImg, petGroomingToysImg],
    specs: [
      {
        label: { en: "Material", ar: "الخامة" },
        value: { en: "100% unbleached cotton", ar: "قطن طبيعي 100%" },
      },
      { label: { en: "Length", ar: "الطول" }, value: { en: "32 cm", ar: "٣٢ سم" } },
    ],
    tags: ["new-arrival", "featured-accessory"],
  },

  // Existing Bird & Avian Essentials (preserved IDs/slugs/pricing for backward compatibility)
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
      en: "Demo listing. Raised in a calm social environment with a balanced pellet and fresh produce diet. Includes demo care guidance upon inquiry.",
      ar: "عرض تجريبي. مُربّى في بيئة هادئة على نظام غذائي متوازن من الحبيبات والخضار الطازجة.",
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
      en: "Demo listing. Vibrant emerald plumage with gentle social habits suited for attentive families. Accustomed to natural wood perches.",
      ar: "عرض تجريبي. ريش زمردي ناصع وطباع اجتماعية محببة للعائلات ومعتاد على المجاثم الخشبية الطبيعية.",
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
      en: "Demo listing. Compact, affectionate conure weaned onto organic pellets and fresh greens.",
      ar: "عرض تجريبي. ببغاء متوسط الحجم ودود ومفطوم على الحبيبات العضوية.",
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
      en: "Demo listing. Soft cream plumage with a cheerful whistling temperament. Steps up gently onto fingers.",
      ar: "عرض تجريبي. ريش كريمي ناعم وطباع لطيفة جداً ويتأقلم سريعاً مع أجواء المنزل.",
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
      en: "Demo listing. Bright green plumage with warm peach cheeks, suited for compact architectural cages.",
      ar: "عرض تجريبي. ريش أخضر مشرق ووجه وردي دافئ يناسب الأقفاص المنزلية المدمجة.",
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
    name: { en: "Architectural Oak-Base Aviary Cage", ar: "قفص مطير معماري بقاعدة خشب البلوط" },
    shortDescription: {
      en: "Matte charcoal pet-safe steel frame with solid oak slide-out base.",
      ar: "هيكل فولاذي مطفي آمن للطيور مع قاعدة خشب بلوط سهلة التنظيف.",
    },
    description: {
      en: "Demo product. Designed for modern living spaces without compromising wing-stretch clearance. Features non-toxic powder-coated bars and washable tray.",
      ar: "منتج تجريبي. مصمم ليلائم الديكور المنزلي العصري مع مساحة واسعة لحركة الأجنحة وطلاء غير سام.",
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
        value: { en: "1.6 cm", ar: "١.٦ سم" },
      },
    ],
    tags: ["bestseller", "special-offer", "featured"],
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
      en: "Demo product. Light, airy proportions with narrow 1.2 cm bar spacing, wide front access door, and natural beechwood dowel perch.",
      ar: "منتج تجريبي. تصميم هادئ ومضيء بمسافة قضبان ١.٢ سم وباب أمامي واسع مع مجثم من خشب الزان.",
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
      en: "Organic Cold-Pressed Pellets & Raw Nut Blend (2 kg)",
      ar: "حبيبات عضوية معصورة على البارد ومكسرات خام (٢ كجم)",
    },
    shortDescription: {
      en: "Cold-pressed daily pellets with raw almonds, berries, and zero dyes.",
      ar: "حبيبات يومية معصورة على البارد مع اللوز الخام والتوت دون ألوان صناعية.",
    },
    description: {
      en: "Demo product. Formulated to support feather sheen, steady energy, and digestive balance.",
      ar: "منتج تجريبي. تركيبة متوازنة تدعم صحة الهضم ولمعان الريش وخالية من الألوان الصناعية.",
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
    tags: ["bestseller", "featured"],
  },
  {
    id: "p-olive-perch-set",
    slug: "natural-olive-wood-perch-foraging-set",
    category: "toys",
    name: {
      en: "Olive Wood Perch & Seagrass Foraging Set",
      ar: "طقم مجاثم خشب الزيتون وألعاب البحث الطبيعي",
    },
    shortDescription: {
      en: "Ergonomic varied-diameter wood perches and safe chewing enrichment.",
      ar: "مجاثم طبيعية بأقطار متنوعة مع ألعاب مضغ وبحث آمنة.",
    },
    description: {
      en: "Demo product. Untreated kiln-dried olive wood and woven seagrass keep pets active with stainless steel mounting hardware.",
      ar: "منتج تجريبي. خشب زيتون طبيعي غير معالج وأعشاب بحرية منسوجة لتحفيز النشاط اليومي.",
    },
    priceSar: 165,
    rating: 4.8,
    reviewCount: 41,
    inStock: true,
    images: [woodenPerchImg, aviaryCageImg],
    specs: [
      {
        label: { en: "Pieces Included", ar: "محتويات الطقم" },
        value: { en: "2 natural perches, 1 swing, 2 chew toys", ar: "مجثمان، أرجوحة، لعبتا مضغ" },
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
      en: "Demo product. Non-porous glazed interior resists odors and discourages tipping.",
      ar: "منتج تجريبي. سطح داخلي غير مسامي يمنع الروائح ويثبت بقوة لمنع الانسكاب.",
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
      en: "Demo product. Weighted base keeps the perch steady during play and training sessions.",
      ar: "منتج تجريبي. يتيح لحيوانك مشاركة العائلة أوقات الجلوس والتدريب بقاعدة ثابتة.",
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
    ],
    tags: ["featured-accessory"],
  },
  {
    id: "p-travel-carrier",
    slug: "panoramic-breathable-bird-carrier",
    category: "care",
    name: {
      en: "Panoramic Breathable Pet Travel Carrier",
      ar: "حقيبة تنقل بانورامية جيدة التهوية للحيوانات الأليفة",
    },
    shortDescription: {
      en: "Structured light-grey backpack with 3-sided mesh airflow and washable pad.",
      ar: "حقيبة ظهر مريحة بتهوية ممتازة من ٣ جهات مع وسادة قابلة للغسل.",
    },
    description: {
      en: "Demo product. Built for stress-free vet visits and road trips with breathable mesh vents and seatbelt loop.",
      ar: "منتج تجريبي. مثالية لزيارات الطبيب البيطري والتنقل الآمن مع فتحات تهوية جانبية وحزام تثبيت للسيارة.",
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
      en: "Aloe Coat & Feather Wellness Mist Kit",
      ar: "مجموعة العناية والترطيب الطبيعي بالألوفيرا",
    },
    shortDescription: {
      en: "Purified aloe soothing mist, natural mineral block & grooming support.",
      ar: "بخاخ ترطيب لطيف بالألوفيرا العضوية مع مكمل معادن طبيعي.",
    },
    description: {
      en: "Demo product. Gentle dry-climate hydration mist in frosted glass alongside natural calcium support.",
      ar: "منتج تجريبي. ترطيب لطيف مناسب للمناخ الجاف مع مكمل معادن طبيعي.",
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
