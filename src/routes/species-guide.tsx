import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Search, Sparkles, X } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { JOURNAL_ARTICLES, SPECIES_GUIDE, type SpeciesGuideEntry } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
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
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/species-guide")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Species & Breed Guide", ar: "دليل الأنواع والسلالات" },
      description: {
        en: "Explore companion bird species profiles, temperament, habitat notes, diet basics, and housing needs in Arabic and English.",
        ar: "تعرّف على خصائص أنواع الطيور الأليفة وطباعها وبيئتها وأساسيات التغذية والمسكن باللغتين العربية والإنجليزية.",
      },
    }),
  }),
  component: SpeciesGuidePage,
});

function SpeciesGuidePage() {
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
            <Link to="/cage-guide">{isAr ? "حاسبة مقاس القفص" : "Cage Size Guide"}</Link>
          </Button>
          <Button
            asChild
            className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/birds">{isAr ? "تصفح الطيور المتاحة" : "Explore Companion Birds"}</Link>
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
        <div className="mt-10 rounded-2xl border border-border bg-surface py-16 text-center">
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
                      <Link to="/birds/$id" params={{ id: entry.relatedProductSlug }}>
                        {isAr ? "عرض الطائر" : "View Listing"}
                      </Link>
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
          <Link
            to="/journal"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            <span>{isAr ? "جميع المقالات" : "View all guides"}</span>
            <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
            <Link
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
            </Link>
          ))}
        </div>
      </section>

      {/* Detail Dialog */}
      <Dialog
        open={selectedSpecies !== null}
        onOpenChange={(open) => !open && setSelectedSpecies(null)}
      >
        <DialogContent className="max-w-xl border-border bg-background">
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
                      <Link to="/birds/$id" params={{ id: selectedSpecies.relatedProductSlug }}>
                        {isAr ? "الانتقال لصفحة الطائر" : "Open Bird Listing"}
                      </Link>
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
