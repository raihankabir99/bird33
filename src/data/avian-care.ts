import { getProductById, PRODUCTS, STORE_MEDIA, type BilingualText, type Product } from "./catalog";

export interface BirdProfileMeta {
  productId: string;
  species: BilingualText;
  scientificName: string;
  age?: BilingualText;
  gender?: BilingualText;
  colorMutation?: BilingualText;
  origin?: BilingualText;
  diet: BilingualText;
  temperament: BilingualText;
  cageRequirement: BilingualText;
  careOverview: BilingualText;
  documentation: {
    dnaReport: BilingualText | null;
    healthCertificate: BilingualText | null;
    vaccination: BilingualText | null;
    originDoc: BilingualText | null;
  };
}

export const BIRD_PROFILES: Record<string, BirdProfileMeta> = {
  "p-african-grey": {
    productId: "p-african-grey",
    species: { en: "Congo African Grey", ar: "كاسكو أفريقي رمادي" },
    scientificName: "Psittacus erithacus",
    age: { en: "5 months (Demo)", ar: "5 أشهر (تجريبي)" },
    colorMutation: { en: "Classic grey with crimson tail", ar: "رمادي كلاسيكي بذيل قرمزي" },
    diet: {
      en: "Balanced organic pellets and fresh produce",
      ar: "حبيبات عضوية متوازنة وخضار طازجة",
    },
    temperament: { en: "Intelligent & observant", ar: "ذكي وهادئ الملاحظة" },
    cageRequirement: {
      en: "Spacious architectural aviary (min 76 × 52 × 132 cm)",
      ar: "قفص مطير واسع (لا يقل عن 76 × 52 × 132 سم)",
    },
    careOverview: {
      en: "Thrives on consistent daily interaction, foraging enrichment, and calm household routines.",
      ar: "يزدهر بالتفاعل اليومي الهادئ وألعاب البحث عن الطعام والروتين المنزلي المستقر.",
    },
    documentation: {
      dnaReport: null,
      healthCertificate: null,
      vaccination: null,
      originDoc: null,
    },
  },
  "p-amazon-parrot": {
    productId: "p-amazon-parrot",
    species: { en: "Yellow-Crowned Amazon", ar: "أمازوني أصفر التاج" },
    scientificName: "Amazona ochrocephala",
    age: { en: "6 months (Demo)", ar: "6 أشهر (تجريبي)" },
    colorMutation: { en: "Emerald green with golden crown", ar: "أخضر زمردي بتاج ذهبي" },
    diet: {
      en: "Organic pellets, leafy greens, and controlled raw nuts",
      ar: "حبيبات عضوية وخضار ورقية ومكسرات خام بكميات معتدلة",
    },
    temperament: { en: "Expressive, playful & social", ar: "اجتماعي، مرح ومعبّر" },
    cageRequirement: {
      en: "Large Architectural Aviary with natural wood perches",
      ar: "قفص مطير واسع مع مجاثم خشب طبيعي",
    },
    careOverview: {
      en: "Enjoys out-of-cage playstand sessions, natural wood chewing, and gentle feather misting.",
      ar: "يستمتع باللعب على الستاند المنزلي ومضغ الأخشاب الطبيعية ورذاذ ترطيب الريش.",
    },
    documentation: {
      dnaReport: null,
      healthCertificate: null,
      vaccination: null,
      originDoc: null,
    },
  },
  "p-sun-conure": {
    productId: "p-sun-conure",
    species: { en: "Sun Conure", ar: "صن كنيور ذهبي" },
    scientificName: "Aratinga solstitialis",
    age: { en: "4 months (Demo)", ar: "4 أشهر (تجريبي)" },
    colorMutation: { en: "Golden-orange & green wing tips", ar: "ذهبي برتقالي بأطراف أجنحة خضراء" },
    diet: { en: "Organic pellets & fresh fruit", ar: "حبيبات عضوية وفواكه طازجة" },
    temperament: { en: "Energetic & deeply affectionate", ar: "نشيط ومحب للتفاعل اليومي" },
    cageRequirement: {
      en: "Medium-to-large cage with 1.5–1.6 cm bar spacing",
      ar: "قفص متوسط إلى كبير بمسافة قضبان 1.5 – 1.6 سم",
    },
    careOverview: {
      en: "Bonds closely with family members and benefits from varied foraging toys and bathing mist.",
      ar: "يرتبط بعائلته سريعاً ويستفيد من ألعاب البحث المتنوعة والترطيب المنتظم.",
    },
    documentation: {
      dnaReport: null,
      healthCertificate: null,
      vaccination: null,
      originDoc: null,
    },
  },
  "p-lutino-cockatiel": {
    productId: "p-lutino-cockatiel",
    species: { en: "Lutino Cockatiel", ar: "كروان لوتينو" },
    scientificName: "Nymphicus hollandicus",
    age: { en: "3.5 months (Demo)", ar: "3.5 أشهر (تجريبي)" },
    colorMutation: { en: "Soft cream & pearl crest", ar: "كريمي ناعم بعرف أصفر" },
    diet: { en: "Fine pellets, clean seeds & greens", ar: "حبيبات ناعمة وبذور نظيفة وخضار" },
    temperament: { en: "Gentle & melodic whistler", ar: "لطيف وهادئ بصوت عذب" },
    cageRequirement: {
      en: "Compact dome or tabletop cage (min 46 × 40 × 68 cm, 1.2 cm spacing)",
      ar: "قفص قبة منزلي (لا يقل عن 46 × 40 × 68 سم، مسافة 1.2 سم)",
    },
    careOverview: {
      en: "Ideal for first-time bird keepers; enjoys soft morning whistling and calm hand step-ups.",
      ar: "مثالي للمبتدئين في تربية الطيور؛ يستمتع بالتغريد الصباحي الهادئ والتفاعل اللطيف.",
    },
    documentation: {
      dnaReport: null,
      healthCertificate: null,
      vaccination: null,
      originDoc: null,
    },
  },
  "p-peach-lovebird": {
    productId: "p-peach-lovebird",
    species: { en: "Peach-Faced Lovebird", ar: "طائر الروز الأخضر" },
    scientificName: "Agapornis roseicollis",
    age: { en: "3 months (Demo)", ar: "3 أشهر (تجريبي)" },
    colorMutation: { en: "Emerald plumage with peach cheeks", ar: "ريش أخضر مشرق ووجه وردي" },
    diet: { en: "Small-hookbill pellets & seed mix", ar: "حبيبات الببغاوات الصغيرة وخلطة بذور" },
    temperament: { en: "Curious, lively & playful", ar: "فضولي، نشيط ومحب للعب" },
    cageRequirement: {
      en: "Horizontal-bar compact cage (1.2 cm bar spacing)",
      ar: "قفص منزلي مدمج بقضبان أفقية (مسافة 1.2 سم)",
    },
    careOverview: {
      en: "Loves climbing, shredding seagrass toys, and keeping active with safe natural perches.",
      ar: "يحب التسلق وتمزيق ألعاب الأعشاب البحرية والنشاط على المجاثم الطبيعية.",
    },
    documentation: {
      dnaReport: null,
      healthCertificate: null,
      vaccination: null,
      originDoc: null,
    },
  },
};

export function getBirdProducts(): Product[] {
  return PRODUCTS.filter((p) => p.category === "birds");
}

export function getBirdByIdOrSlug(idOrSlug: string): Product | undefined {
  return PRODUCTS.find((p) => p.category === "birds" && (p.id === idOrSlug || p.slug === idOrSlug));
}

export interface SpeciesGuideEntry {
  id: string;
  name: BilingualText;
  scientificName: string;
  sizeClass: "small" | "medium" | "large";
  careLevel: BilingualText;
  habitat: BilingualText;
  temperament: BilingualText;
  diet: BilingualText;
  housing: BilingualText;
  overview: BilingualText;
  image: string;
  relatedProductSlug?: string;
}

export const SPECIES_GUIDE: SpeciesGuideEntry[] = [
  {
    id: "sp-african-grey",
    name: { en: "Congo African Grey", ar: "الببغاء الأفريقي الرمادي (كاسكو)" },
    scientificName: "Psittacus erithacus",
    sizeClass: "large",
    careLevel: { en: "Experienced Keepers", ar: "يتطلب خبرة وتفرغاً" },
    habitat: {
      en: "Equatorial forests of Central & West Africa",
      ar: "غابات وسط وغرب أفريقيا الاستوائية",
    },
    temperament: {
      en: "Sensitive, deeply intelligent, observant",
      ar: "حساس، شديد الذكاء ودقيق الملاحظة",
    },
    diet: {
      en: "Formulated pellets, dark leafy greens, limited nuts",
      ar: "حبيبات متوازنة، خضار ورقية داكنة ومكسرات محدودة",
    },
    housing: {
      en: "Large heavy-gauge aviary with varied natural perches",
      ar: "قفص مطير واسع متين مع مجاثم طبيعية متنوعة الأقطار",
    },
    overview: {
      en: "Widely appreciated for vocal mimicry and cognitive awareness. Needs calm enrichment, predictable routines, and attentive daily social engagement.",
      ar: "يشتهر بقدرته العالية على المحاكاة والوعي. يحتاج إلى بيئة هادئة وأنشطة ذهنية يومية وروتين مستقر.",
    },
    image: getProductById("p-african-grey")?.images[0] ?? STORE_MEDIA.heroParrot,
    relatedProductSlug: "congo-african-grey-parrot",
  },
  {
    id: "sp-amazon",
    name: { en: "Yellow-Crowned Amazon", ar: "الببغاء الأمازوني أصفر التاج" },
    scientificName: "Amazona ochrocephala",
    sizeClass: "large",
    careLevel: { en: "Intermediate to Experienced", ar: "متوسط إلى متقدم" },
    habitat: {
      en: "Tropical woodlands of Central & South America",
      ar: "الغابات الاستوائية في أمريكا الوسطى والجنوبية",
    },
    temperament: {
      en: "Outgoing, vocal, expressive",
      ar: "اجتماعي، نشيط ومعبّر",
    },
    diet: {
      en: "Organic pellets, vitamin-A rich vegetables, modest seeds",
      ar: "حبيبات عضوية وخضار غنية بفيتامين أ وبذور معتدلة",
    },
    housing: {
      en: "Spacious aviary plus tabletop playstand for daytime activity",
      ar: "قفص واسع مع ستاند لعب خارجي للأنشطة النهارية",
    },
    overview: {
      en: "Confident companions that enjoy family presence, chewing olive-wood perches, and clear vocal cues.",
      ar: "رفيق واثق يستمتع بالتواجد العائلي ومضغ أخشاب الزيتون الطبيعية والتفاعل الصوتي.",
    },
    image: getProductById("p-amazon-parrot")?.images[0] ?? STORE_MEDIA.heroParrot,
    relatedProductSlug: "yellow-crowned-amazon-parrot",
  },
  {
    id: "sp-sun-conure",
    name: { en: "Sun Conure", ar: "ببغاء صن كنيور" },
    scientificName: "Aratinga solstitialis",
    sizeClass: "medium",
    careLevel: { en: "Intermediate", ar: "متوسط" },
    habitat: {
      en: "Savanna woodlands of northeastern South America",
      ar: "غابات السافانا في شمال شرق أمريكا الجنوبية",
    },
    temperament: {
      en: "Affectionate, energetic, curious",
      ar: "ودود جداً، نشيط وفضولي",
    },
    diet: {
      en: "Small-to-medium pellets, seasonal fruit, vegetables",
      ar: "حبيبات متوسطة الحجم، خضار وفواكه موسمية",
    },
    housing: {
      en: "Medium flight cage with horizontal climbing bars",
      ar: "قفص طيران متوسط بقضبان تساعد على التسلق",
    },
    overview: {
      en: "Vibrant medium parrots that bond tightly with caregivers and require daily toys to prevent boredom.",
      ar: "ببغاء متوسط نابض بالألوان يرتبط بمربيه ويحتاج ألعاب مضغ وتفاعل يومي.",
    },
    image: getProductById("p-sun-conure")?.images[0] ?? STORE_MEDIA.heroParrot,
    relatedProductSlug: "sun-conure-parrot",
  },
  {
    id: "sp-cockatiel",
    name: { en: "Cockatiel", ar: "طائر الكروان (الكوكاتيل)" },
    scientificName: "Nymphicus hollandicus",
    sizeClass: "small",
    careLevel: { en: "Beginner Friendly", ar: "مناسب للمبتدئين" },
    habitat: {
      en: "Semi-arid inland regions of Australia",
      ar: "المناطق شبه الجافة في أستراليا",
    },
    temperament: {
      en: "Gentle, melodic, sociable",
      ar: "لطيف، هادئ ومحب للتغريد",
    },
    diet: {
      en: "Fine pellets, millet/seed blend, leafy greens",
      ar: "حبيبات ناعمة، خلطة بذور متوازنة وخضار ورقية",
    },
    housing: {
      en: "Wide horizontal cage with 1.2 cm bar spacing",
      ar: "قفص عريض بمسافة قضبان 1.2 سم",
    },
    overview: {
      en: "One of the gentlest companion birds for apartments and families, easily recognizable by its expressive crest.",
      ar: "من ألطف الطيور المنزلية للعائلات، يتميز بعرفه المعبر وصوته الهادئ.",
    },
    image: getProductById("p-lutino-cockatiel")?.images[0] ?? STORE_MEDIA.heroParrot,
    relatedProductSlug: "lutino-pearl-cockatiel",
  },
  {
    id: "sp-lovebird",
    name: { en: "Peach-Faced Lovebird", ar: "طائر الروز الأخضر (طيور الحب)" },
    scientificName: "Agapornis roseicollis",
    sizeClass: "small",
    careLevel: { en: "Beginner to Intermediate", ar: "مبتدئ إلى متوسط" },
    habitat: {
      en: "Arid scrublands of southwestern Africa",
      ar: "الأحراش الجافة في جنوب غرب أفريقيا",
    },
    temperament: {
      en: "Bold, playful, active",
      ar: "جريء، لعوب وكثير الحركة",
    },
    diet: {
      en: "Compact pellets, balanced seeds, mineral cuttlebone",
      ar: "حبيبات صغيرة، بذور نظيفة وعظمة حبار للمعادن",
    },
    housing: {
      en: "Secure compact cage with 1.2 cm spacing and chew enrichment",
      ar: "قفص آمن بمسافة 1.2 سم مع ألعاب مضغ طبيعية",
    },
    overview: {
      en: "Compact, energetic parrots that thrive when given safe foraging toys, shallow bath dishes, and consistent interaction.",
      ar: "ببغاء صغير مفعم بالنشاط يسعد بألعاب التمزيق الآمنة والاستحمام المنتظم.",
    },
    image: getProductById("p-peach-lovebird")?.images[0] ?? STORE_MEDIA.heroParrot,
    relatedProductSlug: "peach-faced-lovebird",
  },
];

export type JournalCategory =
  | "nutrition"
  | "daily-care"
  | "cage-setup"
  | "behavior"
  | "hygiene"
  | "enrichment"
  | "general-health"
  | "species-education";

export interface JournalArticle {
  slug: string;
  category: JournalCategory;
  categoryLabel: BilingualText;
  title: BilingualText;
  excerpt: BilingualText;
  date: string;
  readMinutes: number;
  author: BilingualText;
  image: string;
  sections: {
    id: string;
    heading: BilingualText;
    paragraphs: BilingualText[];
  }[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "transitioning-parrots-to-organic-pellets",
    category: "nutrition",
    categoryLabel: { en: "Bird Nutrition", ar: "تغذية الطيور" },
    title: {
      en: "Transitioning Companion Parrots from All-Seed Diets to Organic Pellets",
      ar: "خطوات نقل الببغاء من البذور فقط إلى الحبيبات العضوية المتوازنة",
    },
    excerpt: {
      en: "Sample guide: How gradual portion mixing supports feather sheen and steady nutrition without stressing your bird.",
      ar: "دليل إرشادي تجريبي: كيف يساعد التدرج الصحيح في تحسين صحة الريش والتغذية دون إرباك الطائر.",
    },
    date: "2026-11-12",
    readMinutes: 5,
    author: { en: "NESTIA Care Team (Sample)", ar: "فريق العناية في نستيا (نموذج)" },
    image: getProductById("p-organic-pellets")?.images[0] ?? STORE_MEDIA.heroParrot,
    sections: [
      {
        id: "why-pellets",
        heading: { en: "Why Balanced Pellets Matter", ar: "أهمية التغذية المتوازنة بالحبيبات" },
        paragraphs: [
          {
            en: "When offered seeds alone, many parrots selectively eat high-fat sunflower or safflower seeds while leaving essential vitamins behind. Cold-pressed organic pellets distribute balanced protein, trace minerals, and fiber in every bite.",
            ar: "عند تقديم البذور وحدها، يميل كثير من الببغاوات لاختيار البذور عالية الدهون وترك العناصر الغذائية الأساسية. تساعد الحبيبات العضوية المعصورة على البارد في توفير توازن غذائي في كل حصة.",
          },
        ],
      },
      {
        id: "gradual-schedule",
        heading: { en: "A Calm 3-Week Transition", ar: "خطة تدرج هادئة خلال 3 أسابيع" },
        paragraphs: [
          {
            en: "Begin by replacing 25% of the morning bowl with pellets while keeping fresh water nearby. Increase to 50% during week two and 70% by week three, always observing daily droppings and appetite.",
            ar: "ابدأ باستبدال 25% من حصة الصباح بالحبيبات مع توفر الماء النقي، ثم ارفع النسبة إلى 50% في الأسبوع الثاني و70% في الأسبوع الثالث مع مراقبة الفضلات والشهية يومياً.",
          },
        ],
      },
    ],
  },
  {
    slug: "selecting-safe-perch-diameters-and-cage-spacing",
    category: "cage-setup",
    categoryLabel: { en: "Cage Setup", ar: "تهيئة القفص" },
    title: {
      en: "Choosing Bar Spacing and Natural Wood Perch Diameters",
      ar: "اختيار المسافة الآمنة بين القضبان وأقطار المجاثم الخشبية",
    },
    excerpt: {
      en: "Sample guide: Matching bar spacing to beak size and using varied olive wood diameters to support foot comfort.",
      ar: "دليل إرشادي تجريبي: مواءمة عرض القضبان لحجم الطائر واستخدام أخشاب الزيتون بأقطار متنوعة لصحة الأقدام.",
    },
    date: "2026-11-04",
    readMinutes: 4,
    author: { en: "NESTIA Care Team (Sample)", ar: "فريق العناية في نستيا (نموذج)" },
    image: getProductById("p-olive-perch-set")?.images[0] ?? STORE_MEDIA.heroParrot,
    sections: [
      {
        id: "bar-spacing",
        heading: { en: "Safe Bar Spacing Basics", ar: "أساسيات المسافة بين القضبان" },
        paragraphs: [
          {
            en: "Bar spacing should prevent a bird's head from slipping between bars. Small species such as cockatiels and lovebirds typically need 1.0–1.2 cm spacing, while medium parrots fit comfortably around 1.5–1.6 cm.",
            ar: "يجب أن تمنع المسافة بين القضبان انحصار رأس الطائر؛ فالطيور الصغيرة كالكروان والروز تناسبها مسافة 1.0 – 1.2 سم، بينما تناسب الببغاوات المتوسطة مسافة 1.5 – 1.6 سم.",
          },
        ],
      },
      {
        id: "natural-perches",
        heading: { en: "Why Varied Wood Textures Help", ar: "فائدة تنوع أقطار المجاثم الطبيعية" },
        paragraphs: [
          {
            en: "Uniform smooth dowels place constant pressure on the exact same points of a bird's feet. Mixing natural kiln-dried olive wood branches encourages natural grip flexing and gentle beak conditioning.",
            ar: "المجاثم المتساوية تماماً تضغط على نفس النقاط في قدم الطائر باستمرار، بينما يمنح خشب الزيتون الطبيعي بأقطاره المتفاوتة تمريناً مريحاً لعضلات القدم.",
          },
        ],
      },
    ],
  },
  {
    slug: "dry-climate-feather-hydration-saudi-homes",
    category: "hygiene",
    categoryLabel: { en: "Hygiene", ar: "النظافة والعناية" },
    title: {
      en: "Supporting Feather Hydration in Air-Conditioned Saudi Homes",
      ar: "العناية بترطيب الريش في المنازل المكيّفة والمناخ الجاف",
    },
    excerpt: {
      en: "Sample guide: Gentle morning misting routines and stoneware bowl hygiene for dry indoor climates.",
      ar: "دليل إرشادي تجريبي: روتين الرذاذ الصباحي اللطيف ونظافة الأوعية الخزفية في الأجواء الجافة.",
    },
    date: "2026-10-25",
    readMinutes: 4,
    author: { en: "NESTIA Care Team (Sample)", ar: "فريق العناية في نستيا (نموذج)" },
    image: getProductById("p-care-kit")?.images[0] ?? STORE_MEDIA.heroParrot,
    sections: [
      {
        id: "indoor-humidity",
        heading: { en: "Gentle Misting vs Drafts", ar: "الترطيب اللطيف وتجنب التيارات الهوائية" },
        paragraphs: [
          {
            en: "Continuous air conditioning dries indoor air quickly. Light morning misting with purified water and pure botanical aloe supports comfortable preening—just ensure your bird dries in a warm, draft-free room.",
            ar: "يقلل التكييف المستمر رطوبة الهواء الداخلي؛ لذا يساعد الرذاذ الصباحي الخفيف بماء نقي وخلاصة الألوفيرا الطبيعية على راحة الريش بشرط إبعاد القفص عن تيارات الهواء المباشرة.",
          },
        ],
      },
    ],
  },
  {
    slug: "daily-foraging-enrichment-for-curious-parrots",
    category: "enrichment",
    categoryLabel: { en: "Enrichment", ar: "الترفيه والتحفيز" },
    title: {
      en: "Simple Daily Foraging Routines for Calm, Curious Parrots",
      ar: "أنشطة يومية بسيطة لتحفيز ذكاء الببغاء وتقليل الملل",
    },
    excerpt: {
      en: "Sample guide: Turning mealtime and seagrass toys into engaging mental exercise.",
      ar: "دليل إرشادي تجريبي: تحويل وقت الطعام والألعاب الطبيعية إلى نشاط ذهني ممتع.",
    },
    date: "2026-10-14",
    readMinutes: 3,
    author: { en: "NESTIA Care Team (Sample)", ar: "فريق العناية في نستيا (نموذج)" },
    image:
      getProductById("p-oak-playstand")?.images[0] ??
      getProductById("p-olive-perch-set")?.images[0] ??
      STORE_MEDIA.heroParrot,
    sections: [
      {
        id: "foraging-habits",
        heading: { en: "Natural Foraging Instincts", ar: "غريزة البحث عن الطعام" },
        paragraphs: [
          {
            en: "In nature, parrots spend hours exploring bark, pods, and branches. Wrapping a few pellets in untreated paper or tucking treats into woven seagrass mats satisfies natural curiosity peacefully.",
            ar: "في الطبيعة يقضي الببغاء ساعات في استكشاف الأغصان والبحث عن الغذاء؛ ويساعد إخفاء بعض الحبيبات داخل ألعاب الأعشاب البحرية على إشباع فضوله بهدوء.",
          },
        ],
      },
    ],
  },
];

export interface CageRecommendationInput {
  speciesId: string;
  birdCount: number;
}

export interface CageRecommendationResult {
  minWidthCm: number;
  minDepthCm: number;
  minHeightCm: number;
  barSpacingCm: string;
  recommendedSlugs: string[];
  note: BilingualText;
}

export function getCageReferencePreview(input: CageRecommendationInput): CageRecommendationResult {
  const extraFactor = input.birdCount > 1 ? 1.35 : 1;
  if (input.speciesId === "sp-african-grey" || input.speciesId === "sp-amazon") {
    return {
      minWidthCm: Math.round(76 * extraFactor),
      minDepthCm: Math.round(52 * extraFactor),
      minHeightCm: 132,
      barSpacingCm: "1.6 – 2.2 cm",
      recommendedSlugs: ["minimalist-oak-aviary-cage", "tabletop-oak-parrot-playstand"],
      note: {
        en: "General reference preview for large parrots; allow full wing-stretch clearance and pair with daily out-of-cage playstand time.",
        ar: "توصية مرجعية أولية للببغاوات الكبيرة؛ يُنصح بإتاحة مساحة كاملة لفرد الجناحين واستخدام ستاند لعب خارجي يومياً.",
      },
    };
  }
  if (input.speciesId === "sp-sun-conure") {
    return {
      minWidthCm: Math.round(62 * extraFactor),
      minDepthCm: Math.round(48 * extraFactor),
      minHeightCm: 95,
      barSpacingCm: "1.2 – 1.6 cm",
      recommendedSlugs: ["minimalist-oak-aviary-cage", "natural-olive-wood-perch-foraging-set"],
      note: {
        en: "General reference preview for medium conures; prioritizes horizontal climbing bars and safe foraging space.",
        ar: "توصية مرجعية أولية لطيور الكنيور المتوسطة؛ تركز على مساحة التسلق وألعاب البحث الآمنة.",
      },
    };
  }
  return {
    minWidthCm: Math.round(46 * extraFactor),
    minDepthCm: Math.round(40 * extraFactor),
    minHeightCm: 68,
    barSpacingCm: "1.0 – 1.2 cm",
    recommendedSlugs: ["matte-white-dome-cage", "stoneware-ceramic-feeder-duo"],
    note: {
      en: "General reference preview for small birds (cockatiels & lovebirds); narrow 1.2 cm bar spacing keeps small heads safe.",
      ar: "توصية مرجعية أولية للطيور الصغيرة (الكروان والروز)؛ المسافة الضيقة 1.2 سم تحافظ على أمان الطائر.",
    },
  };
}
