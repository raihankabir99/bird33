import { useMemo, useState } from "react";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  Clock,
  Droplets,
  GitCompareArrows,
  HeartPulse,
  Info,
  Leaf,
  MapPin,
  Phone,
  Plus,
  Ruler,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Trash2,
  Wind,
  X,
} from "lucide-react";
import {
  BIRD_PROFILES,
  getBirdProducts,
  getCageReferencePreview,
  JOURNAL_ARTICLES,
  SPECIES_GUIDE,
  type SpeciesGuideEntry,
} from "@/data/avian-care";
import { getProductById, PRODUCTS, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { LocalizedLink } from "@/components/LocalizedLink";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { StoreImage } from "@/components/StoreImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export function SpeciesGuideView() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [query, setQuery] = useState("");
  const [sizeFilter, setSizeFilter] = useState<"all" | "small" | "medium" | "large">("all");
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesGuideEntry | null>(null);

  const sizeOptions: { id: "all" | "small" | "medium" | "large"; label: string }[] = [
    { id: "all", label: isAr ? "جميع الأحجام" : "All Sizes" },
    { id: "small", label: isAr ? "طيور صغيرة" : "Small Birds" },
    { id: "medium", label: isAr ? "متوسطة الحجم" : "Medium Parrots" },
    { id: "large", label: isAr ? "ببغاوات كبيرة" : "Large Parrots" },
  ];

  const filteredSpecies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SPECIES_GUIDE.filter((entry) => {
      if (sizeFilter !== "all" && entry.sizeClass !== sizeFilter) return false;
      if (!q) return true;
      const haystack = [
        entry.name.en,
        entry.name.ar,
        entry.scientificName,
        entry.temperament.en,
        entry.temperament.ar,
        entry.careLevel.en,
        entry.careLevel.ar,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, sizeFilter]);

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return (
      <CategoryDisabledNotice
        sectionNameEn="Bird Species Guide"
        sectionNameAr="دليل أنواع الطيور"
      />
    );
  }

  const sizeLabel = (size: SpeciesGuideEntry["sizeClass"]) => {
    if (size === "small") return isAr ? "صغير" : "Small";
    if (size === "medium") return isAr ? "متوسط" : "Medium";
    return isAr ? "كبير" : "Large";
  };

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "دليل الأنواع والسلالات" : "Species & Breed Guide" },
        ]}
      />

      <header className="flex flex-col justify-between gap-6 border-b border-border pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl space-y-2.5">
          <p className="text-xs font-semibold tracking-wider text-primary uppercase">
            {isAr ? "المعرفة قبل الاقتناء" : "Avian Knowledge Base"}
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {isAr ? "دليل الأنواع والسلالات" : "Bird Species & Breed Guide"}
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {isAr
              ? "مرجع تمهيدي للتعرف على طباع كل نوع، مستوى الخبرة المطلوب، أساسيات التغذية، ومتطلبات المساحة المنزلية."
              : "A calm introductory guide to companion bird temperament, caregiver experience level, nutrition basics, and home habitat needs."}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild variant="outline" className="h-11 bg-card px-5">
            <LocalizedLink to="/cage-guide">
              {isAr ? "حاسبة مقاس القفص" : "Cage Size Guide"}
            </LocalizedLink>
          </Button>
          <Button
            asChild
            className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary-hover"
          >
            <LocalizedLink to="/birds">
              {isAr ? "تصفح الطيور المتاحة" : "Explore Companion Birds"}
            </LocalizedLink>
          </Button>
        </div>
      </header>

      {/* Search & Size Filters */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr ? "ابحث باسم النوع أو الطبع..." : "Search by species, name, or temperament..."
            }
            aria-label={isAr ? "البحث في دليل الأنواع" : "Search species guide"}
            className="h-11 bg-background ps-9 pe-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={isAr ? "مسح البحث" : "Clear search"}
              className="absolute top-1/2 end-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0"
          role="group"
          aria-label={isAr ? "تصفية بالحجم" : "Filter by size"}
        >
          {sizeOptions.map((opt) => {
            const active = sizeFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSizeFilter(opt.id)}
                className={cn(
                  "h-10 shrink-0 cursor-pointer rounded-lg border px-4 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-background",
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      {filteredSpecies.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-surface px-4 py-16 text-center">
          <p className="text-base font-semibold text-foreground">
            {isAr ? "لا توجد أنواع مطابقة لبحثك" : "No matching bird species found"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {isAr
              ? "جرّب البحث باسم آخر أو إزالة فلتر الحجم."
              : "Try clearing the size filter or using a broader species name."}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setQuery("");
              setSizeFilter("all");
            }}
            className="mt-5 h-10 bg-card"
          >
            {isAr ? "إعادة ضبط البحث" : "Reset filters"}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredSpecies.map((entry) => (
            <article
              key={entry.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                <StoreImage
                  src={entry.image}
                  alt={entry.name[locale]}
                  fallbackLabel={entry.name[locale]}
                  className="h-full w-full object-cover object-[center_22%] transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col gap-4 p-6">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span className="font-medium text-primary">{sizeLabel(entry.sizeClass)}</span>
                    <span>{entry.careLevel[locale]}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {entry.name[locale]}
                  </h2>
                  <p dir="ltr" className="text-xs italic text-muted-foreground">
                    {entry.scientificName}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {entry.overview[locale]}
                </p>

                <dl className="space-y-2 border-t border-border pt-4 text-xs sm:text-sm">
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{isAr ? "الطباع:" : "Temperament:"}</dt>
                    <dd className="text-end font-medium text-foreground">
                      {entry.temperament[locale]}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt className="text-muted-foreground">{isAr ? "الغذاء:" : "Diet:"}</dt>
                    <dd className="text-end font-medium text-foreground">{entry.diet[locale]}</dd>
                  </div>
                </dl>

                <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setSelectedSpecies(entry)}
                    className="h-10 flex-1 bg-background"
                  >
                    {isAr ? "تفاصيل السلالة" : "View Profile"}
                  </Button>
                  {entry.relatedProductSlug && (
                    <Button
                      asChild
                      className="h-10 flex-1 bg-primary text-primary-foreground hover:bg-primary-hover"
                    >
                      <LocalizedLink to="/birds/$id" params={{ id: entry.relatedProductSlug }}>
                        {isAr ? "عرض الطائر" : "View Listing"}
                      </LocalizedLink>
                    </Button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Related Journal Links */}
      <section className="mt-16 rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-primary">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                {isAr ? "قراءة إرشادية" : "Further Reading"}
              </span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {isAr ? "مقالات تكميلية من مجلة العناية" : "Related Care Journal Guides"}
            </h2>
          </div>
          <LocalizedLink
            to="/journal"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>{isAr ? "جميع المقالات" : "View all guides"}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </LocalizedLink>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
            <LocalizedLink
              key={article.slug}
              to="/journal/$slug"
              params={{ slug: article.slug }}
              className="flex flex-col justify-between gap-2 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-medium text-primary">
                {article.categoryLabel[locale]}
              </span>
              <h3 className="text-base font-semibold text-foreground">{article.title[locale]}</h3>
              <p className="text-xs text-muted-foreground">{article.excerpt[locale]}</p>
            </LocalizedLink>
          ))}
        </div>
      </section>

      {/* Detail Dialog */}
      <Dialog
        open={selectedSpecies !== null}
        onOpenChange={(open) => !open && setSelectedSpecies(null)}
      >
        <DialogContent className="max-h-[90vh] max-w-xl overflow-y-auto border-border bg-background">
          {selectedSpecies && (
            <>
              <DialogHeader>
                <DialogTitle className="font-display text-2xl">
                  {selectedSpecies.name[locale]}
                </DialogTitle>
                <DialogDescription dir="ltr" className="italic">
                  {selectedSpecies.scientificName}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface">
                  <StoreImage
                    src={selectedSpecies.image}
                    alt={selectedSpecies.name[locale]}
                    className="h-full w-full object-cover object-[center_22%]"
                  />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {selectedSpecies.overview[locale]}
                </p>
                <dl className="divide-y divide-border rounded-xl border border-border bg-card text-sm">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                    <dt className="text-muted-foreground">
                      {isAr ? "الموطن الأصلي" : "Native Habitat"}
                    </dt>
                    <dd className="text-end font-medium">{selectedSpecies.habitat[locale]}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                    <dt className="text-muted-foreground">
                      {isAr ? "مستوى الخبرة" : "Care Level"}
                    </dt>
                    <dd className="text-end font-medium">{selectedSpecies.careLevel[locale]}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                    <dt className="text-muted-foreground">
                      {isAr ? "المسكن المناسب" : "Housing Needs"}
                    </dt>
                    <dd className="text-end font-medium">{selectedSpecies.housing[locale]}</dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
                    <dt className="text-muted-foreground">
                      {isAr ? "النظام الغذائي" : "Daily Diet"}
                    </dt>
                    <dd className="text-end font-medium">{selectedSpecies.diet[locale]}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    {isAr
                      ? "معلومات إرشادية عامة للمساعدة قبل الاقتناء"
                      : "General educational guidance to support responsible care"}
                  </span>
                  {selectedSpecies.relatedProductSlug && (
                    <Button
                      asChild
                      className="h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
                    >
                      <LocalizedLink
                        to="/birds/$id"
                        params={{ id: selectedSpecies.relatedProductSlug }}
                      >
                        {isAr ? "الانتقال لصفحة الطائر" : "Open Bird Listing"}
                      </LocalizedLink>
                    </Button>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function FeedingGuideView() {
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
            <LocalizedLink to="/shop" search={{ category: "food" }}>
              {isAr ? "تصفح قسم التغذية" : "Shop Nutrition"}
            </LocalizedLink>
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

export function CageGuideView() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [speciesId, setSpeciesId] = useState(SPECIES_GUIDE[0]?.id ?? "sp-african-grey");
  const [birdCount, setBirdCount] = useState(1);
  const [availableWidth, setAvailableWidth] = useState("80");

  const recommendation = useMemo(
    () => getCageReferencePreview({ speciesId, birdCount }),
    [speciesId, birdCount],
  );

  const recommendedProducts = useMemo(() => {
    const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
    return PRODUCTS.filter(
      (p) => !hiddenSet.has(p.id) && recommendation.recommendedSlugs.includes(p.slug),
    ).concat(
      PRODUCTS.filter(
        (p) =>
          !hiddenSet.has(p.id) &&
          p.category === "cages" &&
          !recommendation.recommendedSlugs.includes(p.slug),
      ),
    );
  }, [recommendation.recommendedSlugs, storeConfig.appearance.hiddenProductIds]);

  const hasBirdsOrCages =
    storeConfig.appearance.enabledCategories.includes("birds") ||
    storeConfig.appearance.enabledCategories.includes("cages");
  if (!hasBirdsOrCages) {
    return (
      <CategoryDisabledNotice sectionNameEn="Cage Size Guide" sectionNameAr="دليل مقاس الأقفاص" />
    );
  }

  const unitCm = isAr ? "سم" : "cm";
  const numericWidth = Number(availableWidth);
  const widthFits = !Number.isNaN(numericWidth) && numericWidth >= recommendation.minWidthCm;

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "دليل مقاس القفص" : "Cage Size Guide" },
        ]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "أداة معاينة تفاعلية" : "Interactive Reference Preview"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "دليل ومقاس القفص المناسب" : "Cage Size Recommendation Preview"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "اختر نوع الطائر وعدد الطيور لمعاينة الأبعاد الدنيا المقترحة ومسافة القضبان الآمنة."
            : "Select a companion bird species and household bird count to preview minimum reference dimensions and safe bar spacing."}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Form Inputs */}
        <section className="space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
          <h2 className="font-display text-xl font-semibold text-foreground">
            {isAr ? "معطيات الاختيار" : "Bird & Space Details"}
          </h2>

          <div className="space-y-2">
            <label htmlFor="species-select" className="text-sm font-medium text-foreground">
              {isAr ? "نوع الطائر" : "Bird Species"}
            </label>
            <Select value={speciesId} onValueChange={setSpeciesId}>
              <SelectTrigger id="species-select" className="h-11 bg-background">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {SPECIES_GUIDE.map((entry) => (
                  <SelectItem key={entry.id} value={entry.id}>
                    {entry.name[locale]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <span id="bird-count-label" className="text-sm font-medium text-foreground">
              {isAr ? "عدد الطيور في القفص" : "Number of Birds"}
            </span>
            <div role="group" aria-labelledby="bird-count-label" className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((count) => (
                <button
                  key={count}
                  type="button"
                  aria-pressed={birdCount === count}
                  onClick={() => setBirdCount(count)}
                  className={`h-11 cursor-pointer rounded-lg border text-sm font-semibold tabular-nums transition-colors ${
                    birdCount === count
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:bg-surface"
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="space-width" className="text-sm font-medium text-foreground">
              {isAr ? "عرض المساحة المتاحة بالمنزل (سم)" : "Available Wall Width (cm, optional)"}
            </label>
            <Input
              id="space-width"
              type="number"
              min={30}
              max={300}
              value={availableWidth}
              onChange={(e) => setAvailableWidth(e.target.value)}
              className="tabular-nums h-11 bg-background"
            />
          </div>
        </section>

        {/* Result Preview */}
        <section className="space-y-6 rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-primary">
              <Ruler className="h-5 w-5" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-foreground">
                {isAr ? "الأبعاد المرجعية المقترحة" : "Reference Preview Dimensions"}
              </h2>
            </div>
            <span className="text-xs font-medium text-muted-foreground">
              {isAr ? "معاينة إرشادية أولية" : "Preliminary Frontend Preview"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">
                {isAr ? "الحد الأدنى للعرض × العمق" : "Min Width × Depth"}
              </p>
              <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-foreground">
                {recommendation.minWidthCm} × {recommendation.minDepthCm} {unitCm}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">
                {isAr ? "الارتفاع المقترح" : "Recommended Height"}
              </p>
              <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-foreground">
                {recommendation.minHeightCm} {unitCm}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">
                {isAr ? "المسافة الآمنة للقضبان" : "Safe Bar Spacing"}
              </p>
              <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-primary">
                {isAr
                  ? recommendation.barSpacingCm.replace(/\bcm\b/gi, "سم")
                  : recommendation.barSpacingCm}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-foreground">{recommendation.note[locale]}</p>

          {availableWidth.trim() !== "" && !Number.isNaN(numericWidth) && (
            <div className="rounded-xl border border-border bg-card px-4 py-3 text-xs sm:text-sm">
              {widthFits ? (
                <span className="font-medium text-primary">
                  {isAr
                    ? `المساحة المتاحة (${numericWidth} سم) تكفي لاستيعاب العرض المرجعي (${recommendation.minWidthCm} سم).`
                    : `Your ${numericWidth} cm wall width accommodates the ${recommendation.minWidthCm} cm minimum reference.`}
                </span>
              ) : (
                <span className="font-medium text-destructive">
                  {isAr
                    ? `المساحة المدخلة (${numericWidth} سم) أضيق من العرض المرجعي المقترح (${recommendation.minWidthCm} سم).`
                    : `Entered width (${numericWidth} cm) is narrower than the ${recommendation.minWidthCm} cm minimum reference.`}
                </span>
              )}
            </div>
          )}

          <div className="flex items-start gap-2.5 rounded-xl border border-border bg-background p-4 text-xs text-muted-foreground">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <p>
              {isAr
                ? "تنبيه: هذه الأبعاد تقديرية أولية للمعاينة فقط وقد تختلف حسب نشاط الطائر وزمن الخروج اليومي من القفص."
                : "Notice: Measurements are a general preview estimate only; always prioritize generous wing clearance and daily out-of-cage time."}
            </p>
          </div>
        </section>
      </div>

      {/* Matching Cages & Playstands */}
      <section className="mt-14 border-t border-border pt-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {isAr ? "أقفاص ومجثمات مناسبة للاختيار" : "Matching Cages & Out-of-Cage Stands"}
          </h2>
          <Button asChild variant="outline" className="h-10 bg-card">
            <LocalizedLink to="/shop" search={{ category: "cages" }}>
              {isAr ? "كل الأقفاص" : "All Cages"}
            </LocalizedLink>
          </Button>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {recommendedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function BirdHealthView() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return (
      <CategoryDisabledNotice sectionNameEn="Bird Health Guide" sectionNameAr="دليل صحة الطيور" />
    );
  }

  const pillars = [
    {
      icon: ShieldCheck,
      title: isAr ? "النظافة اليومية للقفص" : "Daily Habitat Hygiene",
      body: isAr
        ? "تبديل بطانة الدرج يومياً وغسل أوعية الطعام والماء يقلل من تراكم البكتيريا والرطوبة الزائدة."
        : "Daily tray liner changes and warm-water bowl washing prevent bacterial buildup and maintain crisp air quality.",
    },
    {
      icon: Wind,
      title: isAr ? "سلامة الهواء والبيئة المنزلية" : "Air Quality & Household Safety",
      body: isAr
        ? "إبعاد الطيور عن أبخرة الطبخ، العطور المركزة، البخور القريب، وتيارات التكييف المباشرة."
        : "Keep cages clear of kitchen fumes, aerosols, heavy incense smoke, and direct cold air-conditioning drafts.",
    },
    {
      icon: HeartPulse,
      title: isAr ? "الراحة وساعات النوم" : "Restful Sleep & Calm Routine",
      body: isAr
        ? "تحتاج معظم الببغاوات إلى 10 – 12 ساعة من الهدوء الليلي في غرفة هادئة بعيدة عن الإضاءة الساطعة."
        : "Most companion parrots benefit from 10–12 hours of quiet, darkened rest each night to regulate mood and immunity.",
    },
  ];

  const warningSigns = isAr
    ? [
        "خمول مستمر أو نفش للريش والجلوس في قاع القفص",
        "فقدان مفاجئ للشهية أو توقف عن شرب الماء",
        "تغير واضح ومستمر في لون أو قوام الفضلات",
        "صعوبة في التنفس، إفرازات حول الأنف أو العينين",
      ]
    : [
        "Persistent lethargy, fluffed feathers, or sitting at the cage floor",
        "Sudden loss of appetite or refusal of water",
        "Ongoing noticeable changes in dropping color or consistency",
        "Labored breathing, tail bobbing, or nasal/eye discharge",
      ];

  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const careProducts = PRODUCTS.filter((p) => p.category === "care" && !hiddenSet.has(p.id));

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "صحة الطيور" : "Bird Health Information" },
        ]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "توعية وقائية عامة" : "Preventive Educational Information"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "معلومات صحة الطيور والوقاية اليومية" : "Bird Health & Wellness Basics"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "أساسيات الملاحظة اليومية، نظافة البيئة المحيطة، والمؤشرات التي تستدعي استشارة طبيب بيطري مختص فوراً."
            : "Core daily observation habits, clean environment standards, and key signs that warrant prompt veterinary attention."}
        </p>
      </header>

      {/* Medical Disclaimer */}
      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/25 bg-surface p-5">
        <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-foreground">
            {isAr ? "إخلاء مسؤولية تثقيفي مهم" : "Important Educational Disclaimer"}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {isAr
              ? "هذه الصفحة مخصصة للتوعية العامة فقط ولا تقدم تشخيصاً طبياً أو بديلاً عن الفحص البيطري. لا تصف أي أدوية بشرية أو علاجات غير موصوفة من طبيب بيطري مختص."
              : "This page shares general wellness education only and does not diagnose conditions or replace a licensed avian veterinarian. Never administer unprescribed medications."}
          </p>
        </div>
      </div>

      {/* Pillars */}
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="space-y-3 rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground">{item.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          );
        })}
      </section>

      {/* Signs to See a Vet */}
      <section className="mt-10 grid items-center gap-6 rounded-2xl border border-border bg-surface p-6 lg:grid-cols-12 lg:p-8">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {isAr ? "مؤشرات تستدعي مراجعة الطبيب البيطري" : "Signs That Require a Veterinarian"}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-foreground">
            {warningSigns.map((sign) => (
              <li key={sign} className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                  aria-hidden="true"
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 rounded-xl border border-border bg-card p-5 lg:col-span-4">
          <h3 className="text-base font-semibold text-foreground">
            {isAr ? "البحث عن عيادة بيطرية" : "Nearby Veterinary Care"}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {isAr
              ? "استعرض صفحة دليل العيادات البيطرية للتحقق من حالة الربط المستقبلي لبيانات المواقع."
              : "Check the Veterinary Clinics directory page for the upcoming clinic & location integration."}
          </p>
          <Button
            asChild
            className="h-10 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <LocalizedLink to="/veterinary-clinics">
              {isAr ? "صفحة العيادات البيطرية" : "View Veterinary Clinics"}
            </LocalizedLink>
          </Button>
        </div>
      </section>

      {/* Care & Travel Essentials */}
      <section className="mt-14 border-t border-border pt-12">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          {isAr ? "مستلزمات العناية والتنقل الآمن" : "Hygiene & Travel Essentials"}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {careProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

export function VeterinaryClinicsView() {
  const { locale } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [searchQuery, setSearchQuery] = useState("");
  const [city, setCity] = useState("all");

  const cities = [
    { id: "all", label: isAr ? "جميع المدن" : "All Cities" },
    { id: "hofuf", label: isAr ? "الهفوف — الأحساء" : "Al Hofuf — Al-Ahsa" },
    { id: "mubarraz", label: isAr ? "المبرز" : "Al Mubarraz" },
    { id: "dammam", label: isAr ? "الدمام / الخبر" : "Dammam / Khobar" },
    { id: "riyadh", label: isAr ? "الرياض" : "Riyadh" },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "العيادات البيطرية" : "Veterinary Clinics" },
        ]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "واجهة جاهزة للربط المستقبلي" : "Prepared Integration Interface"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "العيادات البيطرية القريبة" : "Nearby Veterinary Clinics"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "واجهة البحث والخريطة مجهزة مسبقاً لعرض العيادات البيطرية الموثقة بمجرد ربط خدمة المواقع وقاعدة بيانات العيادات."
            : "Search and map interface prepared for verified veterinary clinics once location and clinic directory services are connected."}
        </p>
      </header>

      {/* Search & Location Selector */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isAr ? "ابحث باسم العيادة أو الحي..." : "Search by clinic name or district..."
            }
            aria-label={isAr ? "البحث عن عيادة بيطرية" : "Search veterinary clinics"}
            className="h-11 bg-background ps-9 pe-9"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={isAr ? "مسح البحث" : "Clear search"}
              className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="sm:col-span-5">
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="h-11 bg-background" aria-label={isAr ? "المدينة" : "City"}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Honest Empty Integration State + Map Preview Container */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
                <Info className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {isAr ? "بيانات العيادات غير مربوطة بعد" : "Clinic Directory Pending Integration"}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isAr
                    ? "سيتم تفعيل البحث عن العيادات البيطرية القريبة فور ربط بيانات المواقع والعيادات المعتمدة."
                    : "Clinic discovery will be available after location and clinic data integration."}
                </p>
                {(searchQuery.trim() || city !== "all") && (
                  <p className="text-xs text-muted-foreground">
                    {isAr
                      ? `التصفية النشطة: ${[
                          city !== "all" ? (cities.find((c) => c.id === city)?.label ?? city) : "",
                          searchQuery.trim() ? `"${searchQuery.trim()}"` : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")} — لا توجد عيادات مربوطة حالياً.`
                      : `Active filter: ${[
                          city !== "all" ? (cities.find((c) => c.id === city)?.label ?? city) : "",
                          searchQuery.trim() ? `"${searchQuery.trim()}"` : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")} — live clinic records are not connected yet.`}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {(searchQuery.trim() || city !== "all") && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setCity("all");
                  }}
                  className="h-10 bg-background"
                >
                  {isAr ? "إعادة ضبط التصفية" : "Reset Filters"}
                </Button>
              )}
              <Button asChild variant="outline" className="h-10 bg-background">
                <LocalizedLink to="/bird-health">
                  {isAr ? "إرشادات صحة الطيور" : "Read Bird Health Guide"}
                </LocalizedLink>
              </Button>
              <Button asChild variant="outline" className="h-10 bg-background">
                <LocalizedLink to="/contact">
                  {isAr ? "تواصل مع المعرض" : "Contact Store Team"}
                </LocalizedLink>
              </Button>
            </div>
          </div>

          {/* Reusable Clinic Card Structural Preview */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {isAr
                ? "نموذج تصميم بطاقة العيادة (بدون بيانات وهمية)"
                : "Clinic Card Layout Preview (No Fake Records)"}
            </p>
            <div className="rounded-2xl border border-dashed border-border bg-surface/60 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-primary">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-medium">
                      {isAr ? "حقل اسم العيادة الموثقة" : "Verified Clinic Name Slot"}
                    </span>
                  </div>
                  <p className="text-base font-semibold text-foreground">
                    {isAr
                      ? "بانتظار ربط بيانات العيادات البيطرية"
                      : "Pending clinic directory integration"}
                  </p>
                </div>
                <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground">
                  {isAr ? "نموذج واجهة" : "UI Slot"}
                </span>
              </div>
              <div className="mt-4 grid gap-3 border-t border-border pt-4 text-xs text-muted-foreground sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{isAr ? "العنوان والمسافة التقريبية" : "Address & distance"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{isAr ? "ساعات العمل المعتمدة" : "Verified opening hours"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{isAr ? "رقم الاتصال المباشر" : "Clinic contact number"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Preview Container */}
        <aside className="rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 pb-4">
            <h2 className="text-base font-semibold text-foreground">
              {isAr ? "منطقة عرض الخريطة" : "Map Container Preview"}
            </h2>
            <span className="text-xs text-muted-foreground">
              {isAr ? "غير مفعل" : "Offline preview"}
            </span>
          </div>
          <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background p-6 text-center">
            <MapPin className="h-8 w-8 text-primary/70" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-foreground">
              {isAr ? "خريطة العيادات البيطرية" : "Interactive Veterinary Map Area"}
            </p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
              {isAr
                ? "سيتم عرض المواقع الجغرافية فور تفعيل خدمة الخرائط وربط بيانات العيادات."
                : "Map markers and geolocation will appear once map & clinic APIs are integrated."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function BirdCompareView() {
  const { locale, storeConfig, compareIds, toggleCompare, clearCompare, formatPrice } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const [highlightDiffs, setHighlightDiffs] = useState(true);

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return <CategoryDisabledNotice sectionNameEn="Bird Comparison" sectionNameAr="مقارنة الطيور" />;
  }
  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const allBirds = getBirdProducts().filter((b) => !hiddenSet.has(b.id));

  const comparedBirds = compareIds
    .map((id) => getProductById(id))
    .filter((b): b is Product => Boolean(b && b.category === "birds"));

  const availableToAdd = allBirds.filter((b) => !compareIds.includes(b.id));
  const notProvided = isAr ? "غير متوفر" : "Not provided";

  const rows: {
    key: string;
    label: string;
    render: (bird: Product) => string;
  }[] = [
    {
      key: "species",
      label: isAr ? "الفصيلة" : "Species",
      render: (b) => BIRD_PROFILES[b.id]?.species[locale] ?? notProvided,
    },
    {
      key: "price",
      label: isAr ? "السعر" : "Price",
      render: (b) => formatPrice(b.priceSar),
    },
    {
      key: "age",
      label: isAr ? "العمر" : "Age",
      render: (b) => BIRD_PROFILES[b.id]?.age?.[locale] ?? notProvided,
    },
    {
      key: "gender",
      label: isAr ? "الجنس" : "Gender",
      render: (b) => BIRD_PROFILES[b.id]?.gender?.[locale] ?? notProvided,
    },
    {
      key: "availability",
      label: isAr ? "التوفر" : "Availability",
      render: (b) => (b.inStock ? t.product.inStock : t.product.outOfStock),
    },
    {
      key: "color",
      label: isAr ? "اللون" : "Color",
      render: (b) => BIRD_PROFILES[b.id]?.colorMutation?.[locale] ?? notProvided,
    },
    {
      key: "diet",
      label: isAr ? "الغذاء" : "Dietary Requirements",
      render: (b) => BIRD_PROFILES[b.id]?.diet[locale] ?? notProvided,
    },
    {
      key: "cage",
      label: isAr ? "متطلبات القفص" : "Cage Requirements",
      render: (b) => BIRD_PROFILES[b.id]?.cageRequirement[locale] ?? notProvided,
    },
    {
      key: "temperament",
      label: isAr ? "الطباع" : "Temperament",
      render: (b) => BIRD_PROFILES[b.id]?.temperament[locale] ?? notProvided,
    },
    {
      key: "docs",
      label: isAr ? "حالة الوثائق" : "Documentation Status",
      render: (b) => {
        const doc = BIRD_PROFILES[b.id]?.documentation;
        if (doc?.dnaReport || doc?.healthCertificate) {
          return isAr ? "مرفق" : "Provided";
        }
        return notProvided;
      },
    },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: t.nav.birds, to: "/birds" },
          { label: isAr ? "مقارنة الطيور" : "Bird Compare" },
        ]}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {isAr ? "مقارنة الطيور" : "Bird Comparison"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isAr
              ? "قارن حتى 4 طيور جنباً إلى جنب. البيانات المحفوظة محلياً في المتصفح للمعاينة."
              : "Compare up to 4 birds side by side. Selection is stored locally in your browser."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {comparedBirds.length >= 2 && (
            <Button
              type="button"
              variant="outline"
              aria-pressed={highlightDiffs}
              onClick={() => setHighlightDiffs((prev) => !prev)}
              className={cn(
                "h-10 bg-card text-xs",
                highlightDiffs && "border-primary text-primary",
              )}
            >
              {isAr ? "تمييز الفروقات" : "Highlight Differences"}
            </Button>
          )}
          {comparedBirds.length > 0 && (
            <Button type="button" variant="outline" onClick={clearCompare} className="h-10 bg-card">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "مسح المقارنة" : "Clear Comparison"}</span>
            </Button>
          )}
        </div>
      </div>

      {comparedBirds.length >= 4 && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-primary/25 bg-surface px-4 py-3 text-xs font-medium text-foreground"
        >
          <Info className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {isAr
              ? "تم بلوغ الحد الأقصى (4 طيور للمقارنة). أزل أحد الطيور لإضافة طائر آخر."
              : "Maximum of 4 birds selected for comparison. Remove a bird to compare another."}
          </span>
        </div>
      )}

      {/* Add Bird Picker */}
      {availableToAdd.length > 0 && comparedBirds.length < 4 && (
        <div className="mt-6 rounded-xl border border-border bg-surface p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-muted-foreground">
              {isAr ? "أضف طائراً للمقارنة:" : "Add a bird to compare:"}
            </p>
            <span className="tabular-nums text-xs text-muted-foreground">
              {comparedBirds.length} / 4
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {availableToAdd.map((bird) => (
              <button
                key={bird.id}
                type="button"
                onClick={() => toggleCompare(bird.id)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{bird.name[locale]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {comparedBirds.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface px-4 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-muted-foreground">
            <GitCompareArrows className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-lg font-semibold text-foreground">
            {isAr ? "لم تختر طيوراً للمقارنة بعد" : "No birds selected for comparison"}
          </p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {isAr
              ? "اختر طائراً من الأزرار أعلاه أو من صفحة الطيور لبدء المقارنة."
              : "Pick birds above or click Compare on any bird listing."}
          </p>
          <Button
            asChild
            className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
          >
            <LocalizedLink to="/birds">{isAr ? "تصفح الطيور" : "Browse Birds"}</LocalizedLink>
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-border bg-card md:block">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="w-44 p-4 text-start font-semibold text-foreground">
                    {isAr ? "الخاصية" : "Attribute"}
                  </th>
                  {comparedBirds.map((bird) => (
                    <th key={bird.id} className="min-w-52 p-4 text-start align-top">
                      <div className="space-y-3">
                        <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
                          <StoreImage
                            src={bird.images[0] ?? ""}
                            alt={bird.name[locale]}
                            className="h-full w-full object-cover object-[center_22%]"
                          />
                        </div>
                        <div className="space-y-1">
                          <LocalizedLink
                            to="/birds/$id"
                            params={{ id: bird.slug }}
                            className="block font-semibold text-foreground hover:text-primary"
                          >
                            {bird.name[locale]}
                          </LocalizedLink>
                          <button
                            type="button"
                            onClick={() => toggleCompare(bird.id)}
                            className="cursor-pointer text-xs font-medium text-destructive hover:underline"
                          >
                            {isAr ? "إزالة" : "Remove"}
                          </button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => {
                  const values = comparedBirds.map((b) => row.render(b));
                  const hasDiff = comparedBirds.length >= 2 && new Set(values).size > 1;
                  const markDiff = highlightDiffs && hasDiff;
                  return (
                    <tr
                      key={row.key}
                      className={cn(
                        "transition-colors hover:bg-surface/40",
                        markDiff && "bg-surface/55",
                      )}
                    >
                      <th scope="row" className="p-4 text-start font-medium text-muted-foreground">
                        <span>{row.label}</span>
                        {markDiff && (
                          <span className="ms-2 text-[11px] font-medium text-primary">
                            · {isAr ? "مختلف" : "Differs"}
                          </span>
                        )}
                      </th>
                      {comparedBirds.map((bird, idx) => (
                        <td
                          key={`${bird.id}-${row.key}`}
                          className={cn(
                            "tabular-nums p-4 text-foreground",
                            markDiff && "font-medium",
                          )}
                        >
                          {values[idx]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="mt-8 grid gap-6 md:hidden">
            {comparedBirds.map((bird) => (
              <article
                key={bird.id}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="flex items-center gap-4 border-b border-border bg-surface p-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border">
                    <StoreImage
                      src={bird.images[0] ?? ""}
                      alt={bird.name[locale]}
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <LocalizedLink
                      to="/birds/$id"
                      params={{ id: bird.slug }}
                      className="line-clamp-2 text-base font-semibold text-foreground"
                    >
                      {bird.name[locale]}
                    </LocalizedLink>
                    <button
                      type="button"
                      onClick={() => toggleCompare(bird.id)}
                      className="cursor-pointer text-xs font-medium text-destructive"
                    >
                      {isAr ? "إزالة من المقارنة" : "Remove"}
                    </button>
                  </div>
                </div>
                <dl className="divide-y divide-border">
                  {rows.map((row) => {
                    const hasDiff =
                      comparedBirds.length >= 2 &&
                      new Set(comparedBirds.map((b) => row.render(b))).size > 1;
                    const markDiff = highlightDiffs && hasDiff;
                    return (
                      <div
                        key={`${bird.id}-m-${row.key}`}
                        className={cn(
                          "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm",
                          markDiff && "bg-surface/55",
                        )}
                      >
                        <dt className="text-muted-foreground">
                          {row.label}
                          {markDiff && (
                            <span className="ms-1.5 text-[11px] font-medium text-primary">
                              · {isAr ? "مختلف" : "Differs"}
                            </span>
                          )}
                        </dt>
                        <dd className="tabular-nums text-end font-medium text-foreground">
                          {row.render(bird)}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
