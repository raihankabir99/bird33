import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check, ChevronDown, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { getCategoryById, PRODUCTS, type CategoryId, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { ALL_CATEGORY_IDS, getStoreMetaTags } from "@/config/store-config";
import { filterProducts, getCurrencyConversionNote, type SortOption } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/ProductCard";
import { ProductQuickViewDialog } from "@/components/ProductQuickViewDialog";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const VALID_CATEGORIES = new Set<string>(ALL_CATEGORY_IDS);
const VALID_SORTS = new Set<string>(["featured", "price-asc", "price-desc", "rating"]);

export interface ShopSearch {
  category?: CategoryId;
  q?: string;
  sort?: SortOption;
  inStock?: boolean;
  maxPrice?: number;
}

function validateShopSearch(raw: Record<string, unknown>): ShopSearch {
  const result: ShopSearch = {};
  if (typeof raw["category"] === "string" && VALID_CATEGORIES.has(raw["category"])) {
    result.category = raw["category"] as CategoryId;
  }
  if (typeof raw["q"] === "string" && raw["q"].trim().length > 0) {
    result.q = raw["q"];
  }
  if (typeof raw["sort"] === "string" && VALID_SORTS.has(raw["sort"])) {
    result.sort = raw["sort"] as SortOption;
  }
  if (raw["inStock"] === true || raw["inStock"] === "true") {
    result.inStock = true;
  }
  const parsedMax = Number(raw["maxPrice"]);
  if (Number.isFinite(parsedMax) && parsedMax > 0) {
    result.maxPrice = parsedMax;
  }
  return result;
}

export const Route = createFileRoute("/shop")({
  validateSearch: validateShopSearch,
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Shop All Products", ar: "تصفح جميع المنتجات" },
      description: {
        en: "Filter and shop pet essentials across cats, dogs, birds, aquatics, small pets, nutrition, toys, cages, and grooming.",
        ar: "تصفح وتسوق مستلزمات القطط والكلاب والطيور والأسماك والحيوانات الصغيرة والتغذية والألعاب والأقفاص والعناية.",
      },
    }),
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const { locale, isRtl, storeConfig, enabledCategories, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const currencyNote = getCurrencyConversionNote(storeConfig.localization.currency, locale);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const updateSearch = (patch: Partial<Record<keyof ShopSearch, unknown>>) => {
    const merged: Record<string, unknown> = { ...search, ...patch };
    const next = validateShopSearch(merged);
    void navigate({ search: next, replace: true });
  };

  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const enabledSet = new Set(enabledCategories.map((c) => c.id));
  const activeCategoryParam =
    search.category && enabledSet.has(search.category) ? search.category : undefined;
  const visibleCatalog = PRODUCTS.filter((p) => !hiddenSet.has(p.id));

  const filtered = filterProducts(visibleCatalog, {
    category: activeCategoryParam ?? "all",
    enabledCategories: enabledCategories.map((c) => c.id),
    ...(search.q ? { query: search.q } : {}),
    ...(search.sort ? { sort: search.sort } : {}),
    ...(search.inStock ? { inStockOnly: true } : {}),
    ...(search.maxPrice ? { maxPrice: search.maxPrice } : {}),
  });

  const activeCategoryObj = activeCategoryParam ? getCategoryById(activeCategoryParam) : undefined;
  const hasFilters = Boolean(activeCategoryParam || search.q || search.inStock || search.maxPrice);

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          ...(activeCategoryObj
            ? [
                { label: t.nav.shop, to: "/shop" as const, search: {} },
                { label: activeCategoryObj.name[locale] },
              ]
            : [{ label: t.shop.title }]),
        ]}
      />

      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {activeCategoryObj ? activeCategoryObj.name[locale] : t.shop.title}
          </h1>
          <p className="text-sm text-muted-foreground">
            {activeCategoryObj ? activeCategoryObj.subtitle[locale] : t.shop.subtitle}
          </p>
          {currencyNote && <p className="text-xs text-muted-foreground">{currencyNote}</p>}
        </div>
        <div className="flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => setMobileFiltersOpen(true)}
            className="h-10 bg-card md:hidden"
          >
            <Filter className="h-4 w-4" aria-hidden="true" />
            <span>{isAr ? "تصفية وترتيب" : "Filter & Sort"}</span>
          </Button>
          <p aria-live="polite" className="tabular-nums text-sm font-medium text-muted-foreground">
            {filtered.length} {t.shop.resultsCount}
          </p>
        </div>
      </div>

      {/* Category Segmented Tabs */}
      <div className="no-scrollbar -mx-4 mt-6 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
        <button
          type="button"
          onClick={() => updateSearch({ category: undefined })}
          aria-pressed={!activeCategoryParam}
          className={cn(
            "h-10 shrink-0 cursor-pointer rounded-lg border px-4 text-sm font-medium transition-colors whitespace-nowrap",
            !activeCategoryParam
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
          )}
        >
          {t.shop.allCategories}
        </button>
        {enabledCategories.map((cat) => {
          const active = activeCategoryParam === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateSearch({ category: cat.id })}
              aria-pressed={active}
              className={cn(
                "h-10 shrink-0 cursor-pointer rounded-lg border px-4 text-sm font-medium transition-colors whitespace-nowrap",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground",
              )}
            >
              {cat.name[locale]}
            </button>
          );
        })}
      </div>

      {/* Desktop Filter & Sort Toolbar */}
      <div className="mt-4 hidden gap-3 rounded-xl border border-border bg-surface p-4 md:grid md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-4">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={search.q ?? ""}
            onChange={(e) => updateSearch({ q: e.target.value })}
            placeholder={t.nav.searchPlaceholder}
            aria-label={t.shop.searchLabel}
            className="h-11 bg-background ps-9 pe-9"
          />
          {search.q && (
            <button
              type="button"
              onClick={() => updateSearch({ q: undefined })}
              aria-label={t.nav.closeSearch}
              className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-surface hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="relative md:col-span-3">
          <SlidersHorizontal
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <select
            aria-label={t.shop.maxPrice}
            value={search.maxPrice ?? ""}
            onChange={(e) =>
              updateSearch({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
            }
            className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background ps-9 pe-9 text-sm text-foreground"
          >
            <option value="">{t.shop.anyPrice}</option>
            <option value="200">{t.shop.underAmount.replace("{amount}", formatPrice(200))}</option>
            <option value="500">{t.shop.underAmount.replace("{amount}", formatPrice(500))}</option>
            <option value="1500">
              {t.shop.underAmount.replace("{amount}", formatPrice(1500))}
            </option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
        </div>

        <div className="relative md:col-span-3">
          <select
            aria-label={t.shop.sortLabel}
            value={search.sort ?? "featured"}
            onChange={(e) => updateSearch({ sort: e.target.value })}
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

        <div className="md:col-span-2">
          <button
            type="button"
            aria-pressed={Boolean(search.inStock)}
            onClick={() => updateSearch({ inStock: search.inStock ? undefined : true })}
            className={cn(
              "inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border px-3 text-sm font-medium transition-colors whitespace-nowrap",
              search.inStock
                ? "border-primary bg-secondary text-primary"
                : "border-input bg-background text-muted-foreground hover:text-foreground",
            )}
          >
            {search.inStock && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
            <span>{t.shop.inStockOnly}</span>
          </button>
        </div>
      </div>

      {/* Mobile Search Quick Input */}
      <div className="relative mt-4 md:hidden">
        <Search
          className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <Input
          type="search"
          value={search.q ?? ""}
          onChange={(e) => updateSearch({ q: e.target.value })}
          placeholder={t.nav.searchPlaceholder}
          aria-label={t.shop.searchLabel}
          className="h-11 bg-surface ps-9 pe-9"
        />
        {search.q && (
          <button
            type="button"
            onClick={() => updateSearch({ q: undefined })}
            aria-label={t.nav.closeSearch}
            className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:bg-background hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Mobile Filter Drawer */}
      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent side={isRtl ? "right" : "left"} className="w-80 max-w-[85vw]">
          <SheetHeader className="border-b border-border pb-3 text-start">
            <SheetTitle>{isAr ? "تصفية المنتجات" : "Filter & Sort Products"}</SheetTitle>
          </SheetHeader>
          <div className="mt-5 space-y-5">
            <div className="space-y-2">
              <label htmlFor="mobile-max-price" className="text-xs font-semibold text-foreground">
                {t.shop.maxPrice}
              </label>
              <div className="relative">
                <select
                  id="mobile-max-price"
                  value={search.maxPrice ?? ""}
                  onChange={(e) =>
                    updateSearch({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
                  }
                  className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-surface ps-3 pe-9 text-sm text-foreground"
                >
                  <option value="">{t.shop.anyPrice}</option>
                  <option value="200">
                    {t.shop.underAmount.replace("{amount}", formatPrice(200))}
                  </option>
                  <option value="500">
                    {t.shop.underAmount.replace("{amount}", formatPrice(500))}
                  </option>
                  <option value="1500">
                    {t.shop.underAmount.replace("{amount}", formatPrice(1500))}
                  </option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 end-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="mobile-sort-select" className="text-xs font-semibold text-foreground">
                {t.shop.sortLabel}
              </label>
              <div className="relative">
                <select
                  id="mobile-sort-select"
                  value={search.sort ?? "featured"}
                  onChange={(e) => updateSearch({ sort: e.target.value })}
                  className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-surface ps-3 pe-9 text-sm text-foreground"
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
            </div>

            <button
              type="button"
              aria-pressed={Boolean(search.inStock)}
              onClick={() => updateSearch({ inStock: search.inStock ? undefined : true })}
              className={cn(
                "flex h-11 w-full cursor-pointer items-center justify-between rounded-md border px-3.5 text-sm font-medium",
                search.inStock
                  ? "border-primary bg-secondary text-primary"
                  : "border-input bg-surface text-foreground",
              )}
            >
              <span>{t.shop.inStockOnly}</span>
              {search.inStock && <Check className="h-4 w-4" aria-hidden="true" />}
            </button>

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  void navigate({ search: {}, replace: true });
                  setMobileFiltersOpen(false);
                }}
                className="h-11 flex-1"
              >
                {t.shop.clearFilters}
              </Button>
              <Button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="h-11 flex-1 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {isAr ? "تطبيق" : "Done"}
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Active Filter Summary */}
      {hasFilters && (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
          <span className="font-medium text-muted-foreground">{t.shop.activeFilters}:</span>
          {activeCategoryObj && (
            <button
              type="button"
              onClick={() => updateSearch({ category: undefined })}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 font-medium text-foreground hover:bg-surface"
            >
              <span>{activeCategoryObj.name[locale]}</span>
              <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            </button>
          )}
          {search.q && (
            <button
              type="button"
              onClick={() => updateSearch({ q: undefined })}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 font-medium text-foreground hover:bg-surface"
            >
              <span>“{search.q}”</span>
              <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            </button>
          )}
          {search.maxPrice && (
            <button
              type="button"
              onClick={() => updateSearch({ maxPrice: undefined })}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 font-medium text-foreground hover:bg-surface"
            >
              <span>{t.shop.underAmount.replace("{amount}", formatPrice(search.maxPrice))}</span>
              <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            </button>
          )}
          {search.inStock && (
            <button
              type="button"
              onClick={() => updateSearch({ inStock: undefined })}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-card px-2.5 font-medium text-foreground hover:bg-surface"
            >
              <span>{t.shop.inStockOnly}</span>
              <X className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => void navigate({ search: {}, replace: true })}
            className="ms-1 h-8 cursor-pointer px-2 font-medium text-primary underline-offset-4 hover:underline"
          >
            {t.shop.clearFilters}
          </button>
        </div>
      )}

      {/* Results Grid / Empty State */}
      {filtered.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted-foreground">
            <Search className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="mt-4 text-lg font-semibold text-foreground">{t.shop.emptyTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t.shop.emptySub}</p>
          <Button
            type="button"
            className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            onClick={() => void navigate({ search: {}, replace: true })}
          >
            {t.shop.clearFilters}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          ))}
        </div>
      )}

      <ProductQuickViewDialog
        product={quickViewProduct}
        open={Boolean(quickViewProduct)}
        onOpenChange={(open) => {
          if (!open) setQuickViewProduct(null);
        }}
      />
    </div>
  );
}
