import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, Check, Droplets, Info, Leaf } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { PRODUCTS } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/feeding-guide")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Feeding & Nutrition Guide", ar: "دليل التغذية والطعام الآمن للطيور" },
      description: {
        en: "General companion bird feeding guide covering formulated pellets, fresh produce, safe vs unsafe foods, and hydration.",
        ar: "إرشادات عامة لتغذية الطيور الأليفة تشمل الحبيبات المتوازنة والخضراوات الطازجة والأطعمة الآمنة والممنوعة.",
      },
    }),
  }),
  component: FeedingGuidePage,
});

function FeedingGuidePage() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return (
      <CategoryDisabledNotice
        sectionNameEn="Bird Feeding Guide"
        sectionNameAr="دليل تغذية الطيور"
      />
    );
  }

  const foodGroups = [
    {
      title: isAr ? "الحبيبات العضوية المتوازنة" : "Formulated Organic Pellets",
      share: isAr ? "الأساس اليومي (60% – 70%)" : "Daily Base (60% – 70%)",
      body: isAr
        ? "توفر توزيعاً متوازناً للبروتين والفيتامينات والمعادن وتمنع الانتقائية التي تحدث مع البذور وحدها."
        : "Delivers consistent protein, vitamins, and trace minerals while reducing picky eating common with all-seed bowls.",
    },
    {
      title: isAr ? "الخضراوات الورقية والطازجة" : "Fresh Vegetables & Greens",
      share: isAr ? "مكمل طازج (20% – 25%)" : "Fresh Supplement (20% – 25%)",
      body: isAr
        ? "السبانخ، الجرجير، البروكلي، الجزر المبشور، والفلفل البارد تدعم المناعة ولمعان الريش."
        : "Leafy greens, broccoli, bell peppers, and grated carrot support immune balance and natural feather color.",
    },
    {
      title: isAr ? "البذور والمكسرات الخام" : "Seeds, Sprouts & Raw Nuts",
      share: isAr ? "حصة محدودة (10% – 15%)" : "Controlled Treats (10% – 15%)",
      body: isAr
        ? "تُقدّم باعتدال أو كمكافأة تدريبية، خاصة اللوز الخام غير المملح أو حبوب الدخن النظيفة."
        : "Best offered as measured training rewards or variety, such as unsalted raw almonds or clean millet sprays.",
    },
  ];

  const safeFoods = isAr
    ? [
        "البروكلي، الجزر، الكوسة والفلفل الرومي",
        "التفاح (بدون بذور)، التوت والرمان",
        "الشوفان المطبوخ بالماء فقط والكينوا",
        "عظمة الحبار الطبيعية لمصدر الكالسيوم",
      ]
    : [
        "Broccoli, carrots, zucchini, and bell peppers",
        "Apple slices (seeds removed), berries, and pomegranate",
        "Plain water-cooked oats and quinoa",
        "Natural cuttlebone for steady calcium intake",
      ];

  const foodsToAvoid = isAr
    ? [
        "الأفوكادو (سام للطيور)",
        "الشوكولاتة، الكافيين والمشروبات الغازية",
        "البصل، الثوم والأطعمة المالحة أو المقلية",
        "بذور التفاح ونوى الفواكه الحجرية",
      ]
    : [
        "Avocado (toxic to companion birds)",
        "Chocolate, caffeine, and sweetened drinks",
        "Onion, garlic, salted snacks, and fried foods",
        "Apple seeds and stone-fruit pits",
      ];

  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const nutritionProducts = PRODUCTS.filter(
    (p) =>
      !hiddenSet.has(p.id) && (p.category === "food" || p.slug === "stoneware-ceramic-feeder-duo"),
  );

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "دليل التغذية" : "Feeding & Nutrition Guide" },
        ]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "أساسيات التغذية اليومية" : "Daily Avian Nutrition"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "دليل التغذية والطعام الآمن للطيور" : "Bird Feeding & Nutrition Guide"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "إرشادات عامة لتكوين وجبة يومية متوازنة، ترتيب حصص البذور والحبيبات، وتجنب الأطعمة المنزلية الضارة."
            : "General guidance on structuring balanced daily bowls, pacing high-fat treats, and avoiding unsafe household foods."}
        </p>
      </header>

      {/* Food Categories */}
      <section className="mt-10 grid gap-6 md:grid-cols-3">
        {foodGroups.map((group) => (
          <div key={group.title} className="space-y-3 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between gap-2">
              <Leaf className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="tabular-nums text-xs font-semibold text-primary">{group.share}</span>
            </div>
            <h2 className="font-display text-xl font-semibold text-foreground">{group.title}</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{group.body}</p>
          </div>
        ))}
      </section>

      {/* Safe vs Avoid */}
      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
          <div className="flex items-center gap-2.5 text-primary">
            <Check className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              {isAr ? "خيارات طازجة آمنة عموماً" : "Generally Safe Fresh Foods"}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-foreground">
            {safeFoods.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 rounded-2xl border border-destructive/25 bg-card p-6">
          <div className="flex items-center gap-2.5 text-destructive">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              {isAr ? "أطعمة يجب تجنبها تماماً" : "Foods to Strictly Avoid"}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-foreground">
            {foodsToAvoid.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Hydration & Routine Notice */}
      <section className="mt-10 grid gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-12">
        <div className="space-y-2 md:col-span-7">
          <div className="flex items-center gap-2 text-primary">
            <Droplets className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-xl font-semibold text-foreground">
              {isAr ? "الماء النظيف ونظافة الأوعية" : "Fresh Water & Bowl Hygiene"}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {isAr
              ? "يُغيّر ماء الشرب يومياً ويُغسل الوعاء الخزفي أو الفولاذي جيداً بالماء الدافئ لإزالة بقايا الطعام ومنع التلوث، خاصة في الأجواء الدافئة."
              : "Refresh drinking water at least once daily and wash non-porous stoneware or stainless bowls thoroughly to prevent residue buildup."}
          </p>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-xs leading-relaxed text-muted-foreground md:col-span-5">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            {isAr
              ? "ملاحظة: هذه الإرشادات عامة للتوعية، وتختلف الاحتياجات الدقيقة حسب النوع والعمر والحالة الصحية باستشارة الطبيب البيطري."
              : "Disclaimer: General nutrition guidance only. Individual species, ages, or medical needs require tailored guidance from an avian veterinarian."}
          </p>
        </div>
      </section>

      {/* Related Nutrition Products */}
      <section className="mt-14 border-t border-border pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isAr ? "منتجات التغذية والأوعية المختارة" : "Curated Nutrition & Feeder Essentials"}
          </h2>
          <Button asChild variant="outline" className="h-10 bg-card">
            <Link to="/shop" search={{ category: "food" }}>
              {isAr ? "تصفح قسم التغذية" : "Shop Nutrition"}
            </Link>
          </Button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {nutritionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
