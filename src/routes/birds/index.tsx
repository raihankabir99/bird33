import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChevronDown, GitCompareArrows, LayoutGrid, List, Search, X } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { BIRD_PROFILES, getBirdProducts } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { filterProducts, type SortOption } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { BirdCard } from "@/components/BirdCard";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/birds/")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Birds & Parrots Catalog", ar: "دليل ومتجر الطيور والببغاوات" },
      description: {
        en: "Explore companion parrots and ornamental birds with species profiles, temperament, age notes, availability, and side-by-side comparison.",
        ar: "استكشف عرض الطيور الأليفة والببغاوات مع بيانات الفصيلة والطباع والعمر والتوفر وإمكانية المقارنة جنباً إلى جنب.",
      },
    }),
  }),
  component: BirdsMarketplacePage,
});

function BirdsMarketplacePage() {
  const { locale, storeConfig, compareIds, formatPrice } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const allBirds = useMemo(
    () => getBirdProducts().filter((b) => !hiddenSet.has(b.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [storeConfig.appearance.hiddenProductIds],
  );

  const [query, setQuery] = useState("");
  const [speciesFilter, setSpeciesFilter] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredBirds = useMemo(() => {
    const base = filterProducts(allBirds, {
      category: "birds",
      ...(query ? { query } : {}),
      ...(maxPrice ? { maxPrice } : {}),
      ...(inStockOnly ? { inStockOnly: true } : {}),
      sort,
    });
    if (speciesFilter === "all") return base;
    return base.filter((b) => b.id === speciesFilter);
  }, [allBirds, query, maxPrice, inStockOnly, sort, speciesFilter]);

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return <CategoryDisabledNotice sectionNameEn="Birds Catalog" sectionNameAr="قسم الطيور" />;
  }

  const hasFilters = Boolean(query || speciesFilter !== "all" || maxPrice || inStockOnly);

  const resetFilters = () => {
    setQuery("");
    setSpeciesFilter("all");
    setMaxPrice(undefined);
    setInStockOnly(false);
    setSort("featured");
  };

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb items={[{ label: t.nav.home, to: "/" }, { label: t.nav.birds }]} />

      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {isAr ? "سوق الطيور والببغاوات" : "Birds Marketplace"}
          </h1>
          <p className="max-w-2xl text-sm text-muted-foreground">
            {isAr
              ? "عرض تجريبي للطيور الأليفة مع بيانات الأنواع والتربية وإمكانية المقارنة ومراجعة إرشادات العناية."
              : "Demo catalog of hand-socialized companion birds with species metadata and side-by-side comparison."}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <p aria-live="polite" className="tabular-nums text-sm font-medium text-muted-foreground">
            {filteredBirds.length} {t.shop.resultsCount}
          </p>
          <div className="inline-flex rounded-lg border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label={isAr ? "عرض شبكة" : "Grid view"}
              aria-pressed={viewMode === "grid"}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center rounded-md",
                viewMode === "grid"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label={isAr ? "عرض قائمة" : "List view"}
              aria-pressed={viewMode === "list"}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center rounded-md",
                viewMode === "list"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Species Category Pills */}
      <div className="no-scrollbar -mx-4 mt-6 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
        <button
          type="button"
          onClick={() => setSpeciesFilter("all")}
          aria-pressed={speciesFilter === "all"}
          className={cn(
            "h-10 shrink-0 cursor-pointer rounded-lg border px-4 text-sm font-medium transition-colors whitespace-nowrap",
            speciesFilter === "all"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:text-foreground",
          )}
        >
          {isAr ? "كل الأنواع" : "All Species"}
        </button>
        {allBirds.map((bird) => {
          const meta = BIRD_PROFILES[bird.id];
          const active = speciesFilter === bird.id;
          return (
            <button
              key={bird.id}
              type="button"
              onClick={() => setSpeciesFilter(bird.id)}
              aria-pressed={active}
              className={cn(
                "h-10 shrink-0 cursor-pointer rounded-lg border px-4 text-sm font-medium transition-colors whitespace-nowrap",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {meta ? meta.species[locale] : bird.name[locale]}
            </button>
          );
        })}
      </div>

      {/* Filter Toolbar */}
      <div className="mt-4 grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
        <div className="relative lg:col-span-4">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              isAr ? "ابحث باسم الطائر أو النوع..." : "Search by bird name or species..."
            }
            aria-label={t.shop.searchLabel}
            className="h-11 bg-background ps-9 pe-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t.nav.closeSearch}
              className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="relative lg:col-span-3">
          <select
            aria-label={t.shop.maxPrice}
            value={maxPrice ?? ""}
            onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : undefined)}
            className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background ps-3.5 pe-9 text-sm text-foreground"
          >
            <option value="">{t.shop.anyPrice}</option>
            <option value="500">{t.shop.underAmount.replace("{amount}", formatPrice(500))}</option>
            <option value="2000">
              {t.shop.underAmount.replace("{amount}", formatPrice(2000))}
            </option>
            <option value="4500">
              {t.shop.underAmount.replace("{amount}", formatPrice(4500))}
            </option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <div className="relative lg:col-span-3">
          <select
            aria-label={t.shop.sortLabel}
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background ps-3.5 pe-9 text-sm text-foreground"
          >
            <option value="featured">{t.shop.sortFeatured}</option>
            <option value="price-asc">{t.shop.sortPriceAsc}</option>
            <option value="price-desc">{t.shop.sortPriceDesc}</option>
            <option value="rating">{t.shop.sortRating}</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <div className="lg:col-span-2">
          <button
            type="button"
            aria-pressed={inStockOnly}
            onClick={() => setInStockOnly((prev) => !prev)}
            className={cn(
              "inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors whitespace-nowrap",
              inStockOnly
                ? "border-primary bg-secondary text-primary"
                : "border-input bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            {inStockOnly && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span>{t.shop.inStockOnly}</span>
          </button>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={resetFilters}
            className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
          >
            {t.shop.clearFilters}
          </button>
        </div>
      )}

      {compareIds.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/30 bg-secondary px-5 py-3 text-sm">
          <span className="font-medium text-foreground">
            {isAr
              ? `تم اختيار ${compareIds.length} طيور للمقارنة`
              : `${compareIds.length} bird(s) selected for comparison`}
          </span>
          <Button
            asChild
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/bird-compare">
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "فتح جدول المقارنة" : "Compare Now"}</span>
            </Link>
          </Button>
        </div>
      )}

      {filteredBirds.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-16 text-center">
          <p className="text-lg font-semibold text-foreground">{t.shop.emptyTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t.shop.emptySub}</p>
          <Button
            type="button"
            onClick={resetFilters}
            className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
          >
            {t.shop.clearFilters}
          </Button>
        </div>
      ) : (
        <div
          className={cn(
            "mt-8 gap-6",
            viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col",
          )}
        >
          {filteredBirds.map((bird) => (
            <BirdCard key={bird.id} bird={bird} layout={viewMode} />
          ))}
        </div>
      )}
    </div>
  );
}
