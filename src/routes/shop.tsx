import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES, PRODUCTS, type CategoryId } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { filterProducts, type SortOption } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const VALID_CATEGORIES = new Set<string>(["birds", "cages", "food", "accessories", "care"]);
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
    meta: [
      { title: "Shop Catalog — Bird Lovers (هواة الببغاء)" },
      {
        name: "description",
        content:
          "Filter and shop parrots, bird cages, organic pellets, perches, and avian care supplies in SAR at Bird Lovers Al Hofuf.",
      },
      { property: "og:title", content: "Shop Catalog — Bird Lovers (هواة الببغاء)" },
      {
        property: "og:description",
        content: "Search and filter birds, cages, nutrition, and accessories with SAR pricing.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/shop" });
  const { locale, formatPrice } = useStore();
  const t = COPY[locale];

  const updateSearch = (patch: Partial<Record<keyof ShopSearch, unknown>>) => {
    const merged: Record<string, unknown> = { ...search, ...patch };
    const next = validateShopSearch(merged);
    void navigate({ search: next, replace: true });
  };

  const filtered = filterProducts(PRODUCTS, {
    category: search.category ?? "all",
    ...(search.q ? { query: search.q } : {}),
    ...(search.sort ? { sort: search.sort } : {}),
    ...(search.inStock ? { inStockOnly: true } : {}),
    ...(search.maxPrice ? { maxPrice: search.maxPrice } : {}),
  });

  const hasFilters = Boolean(search.category || search.q || search.inStock || search.maxPrice);

  return (
    <div className="container-store py-10 lg:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div className="space-y-1.5">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.shop.title}
          </h1>
          <p className="text-sm text-muted-foreground">{t.shop.subtitle}</p>
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          {filtered.length} {t.shop.resultsCount}
        </p>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => updateSearch({ category: undefined })}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
            !search.category
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
          )}
        >
          {t.shop.allCategories}
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => updateSearch({ category: cat.id })}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              search.category === cat.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
            )}
          >
            {cat.name[locale]}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 rounded-xl border border-border bg-surface p-4 md:grid-cols-12 md:items-center">
        <div className="relative md:col-span-4">
          <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={search.q ?? ""}
            onChange={(e) => updateSearch({ q: e.target.value })}
            placeholder={t.nav.searchPlaceholder}
            aria-label={t.shop.searchLabel}
            className="bg-background ps-9"
          />
        </div>

        <div className="flex items-center gap-2 md:col-span-3">
          <SlidersHorizontal className="h-4 w-4 shrink-0 text-muted-foreground" />
          <select
            aria-label={t.shop.maxPrice}
            value={search.maxPrice ?? ""}
            onChange={(e) =>
              updateSearch({ maxPrice: e.target.value ? Number(e.target.value) : undefined })
            }
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            <option value="">{t.shop.anyPrice}</option>
            <option value="200">≤ {formatPrice(200)}</option>
            <option value="500">≤ {formatPrice(500)}</option>
            <option value="1500">≤ {formatPrice(1500)}</option>
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            aria-label={t.shop.sortLabel}
            value={search.sort ?? "featured"}
            onChange={(e) => updateSearch({ sort: e.target.value })}
            className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground"
          >
            <option value="featured">{t.shop.sortFeatured}</option>
            <option value="price-asc">{t.shop.sortPriceAsc}</option>
            <option value="price-desc">{t.shop.sortPriceDesc}</option>
            <option value="rating">{t.shop.sortRating}</option>
          </select>
        </div>

        <div className="flex items-center justify-end md:col-span-2">
          {hasFilters && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => void navigate({ search: {}, replace: true })}
              className="whitespace-nowrap text-xs text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
              {t.shop.clearFilters}
            </Button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-14 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-16 text-center">
          <p className="text-lg font-semibold text-foreground">{t.shop.emptyTitle}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t.shop.emptySub}</p>
          <Button
            type="button"
            className="mt-5 bg-primary text-primary-foreground hover:bg-primary-hover"
            onClick={() => void navigate({ search: {}, replace: true })}
          >
            {t.shop.clearFilters}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
