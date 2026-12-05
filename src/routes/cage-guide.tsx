import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Info, Ruler } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { getCageReferencePreview, SPECIES_GUIDE } from "@/data/avian-care";
import { PRODUCTS } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/cage-guide")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Cage Size Recommendation Preview", ar: "دليل ومقاس القفص المناسب" },
      description: {
        en: "Interactive frontend preview to estimate recommended cage dimensions and bar spacing by bird species and count.",
        ar: "أداة معاينة تفاعلية لتقدير الأبعاد المقترحة للقفص والمسافة الآمنة بين القضبان حسب نوع وعدد الطيور.",
      },
    }),
  }),
  component: CageGuidePage,
});

function CageGuidePage() {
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
                {recommendation.minWidthCm} × {recommendation.minDepthCm} cm
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">
                {isAr ? "الارتفاع المقترح" : "Recommended Height"}
              </p>
              <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-foreground">
                {recommendation.minHeightCm} cm
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-xs text-muted-foreground">
                {isAr ? "المسافة الآمنة للقضبان" : "Safe Bar Spacing"}
              </p>
              <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-primary">
                {recommendation.barSpacingCm}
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
            <Link to="/shop" search={{ category: "cages" }}>
              {isAr ? "كل الأقفاص" : "All Cages"}
            </Link>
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
