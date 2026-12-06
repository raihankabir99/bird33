import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Copy,
  Eye,
  EyeOff,
  ExternalLink,
  Plus,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { resolveOrderedCategories } from "@/config/store-config";
import { BIRD_PROFILES, getBirdProducts, JOURNAL_ARTICLES } from "@/data/avian-care";
import { CATEGORIES, getCategoryById, PRODUCTS, type CategoryId } from "@/data/catalog";
import { COPY, DEMO_REVIEWS, type DemoOrder } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { LocalizedLink } from "@/components/LocalizedLink";
import { StoreImage } from "@/components/StoreImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";

export function OverviewPanel({ onNavigateSection }: { onNavigateSection: (id: string) => void }) {
  const { locale, storeConfig, enabledCategories, demoOrders, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const hiddenCount = storeConfig.appearance.hiddenProductIds.length;
  const visibleCount = Math.max(0, PRODUCTS.length - hiddenCount);
  const outOfStockCount = PRODUCTS.filter((p) => !p.inStock).length;

  const categoryDistribution = useMemo(() => {
    return CATEGORIES.map((cat) => ({
      cat,
      count: PRODUCTS.filter((p) => p.category === cat.id).length,
      enabled: storeConfig.appearance.enabledCategories.includes(cat.id),
    })).sort((a, b) => b.count - a.count);
  }, [storeConfig.appearance.enabledCategories]);

  return (
    <div className="space-y-6">
      {/* KPI Grid */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">
            {isAr ? "المنتجات الظاهرة" : "Visible Products"}
          </p>
          <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
            {visibleCount}{" "}
            <span className="text-sm font-normal text-muted-foreground">/ {PRODUCTS.length}</span>
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">
            {isAr ? "الأقسام المفعّلة" : "Enabled Categories"}
          </p>
          <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
            {enabledCategories.length}{" "}
            <span className="text-sm font-normal text-muted-foreground">/ {CATEGORIES.length}</span>
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">
            {isAr ? "الطلبات التجريبية المحلية" : "Local Demo Orders"}
          </p>
          <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
            {demoOrders.length}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <p className="text-xs font-medium text-muted-foreground">
            {isAr ? "منتجات منتهية المخزون" : "Out-of-Stock Items"}
          </p>
          <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
            {outOfStockCount}
          </p>
        </div>
      </div>

      {/* Category Distribution + Recent Orders */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="space-y-4 rounded-xl border border-border bg-card p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">
              {isAr ? "توزيع المنتجات حسب القسم" : "Catalog Distribution by Category"}
            </h2>
            <button
              type="button"
              onClick={() => onNavigateSection("products")}
              className="cursor-pointer text-xs font-medium text-primary hover:underline"
            >
              {isAr ? "إدارة المنتجات" : "Manage Products"}
            </button>
          </div>
          <div className="space-y-2.5">
            {categoryDistribution.slice(0, 7).map(({ cat, count, enabled }) => {
              const pct = Math.max(8, Math.round((count / PRODUCTS.length) * 100));
              return (
                <div key={cat.id} className="space-y-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "font-medium",
                        !enabled && "text-muted-foreground line-through",
                      )}
                    >
                      {cat.name[locale]}
                    </span>
                    <span className="tabular-nums text-muted-foreground">{count}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        enabled ? "bg-primary" : "bg-muted-foreground/30",
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-4 rounded-xl border border-border bg-card p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-foreground">
              {isAr ? "أحدث الطلبات التجريبية" : "Recent Local Demo Orders"}
            </h2>
            <button
              type="button"
              onClick={() => onNavigateSection("orders")}
              className="cursor-pointer text-xs font-medium text-primary hover:underline"
            >
              {isAr ? "عرض كل الطلبات" : "View All Orders"}
            </button>
          </div>
          <div className="divide-y divide-border text-sm">
            {demoOrders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p dir="ltr" className="font-mono text-xs font-semibold text-foreground">
                    {order.id}
                  </p>
                  <p className="tabular-nums text-xs text-muted-foreground">
                    {order.date} · {order.itemCount} {t.account.itemsLabel}
                  </p>
                </div>
                <div className="text-end">
                  <p className="text-xs font-medium text-primary">{order.status[locale]}</p>
                  <p className="tabular-nums text-xs font-semibold text-foreground">
                    {formatPrice(order.totalSar)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Quick Shortcuts */}
      <section className="rounded-xl border border-border bg-card p-5">
        <h2 className="text-sm font-semibold text-foreground">
          {isAr ? "اختصارات سريعة" : "Quick Workspace Shortcuts"}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigateSection("appearance")}
          >
            {isAr ? "تعديل الهوية والمظهر" : "Customize Store Appearance"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigateSection("business")}
          >
            {isAr ? "بيانات التواصل والواتساب" : "Update Business & WhatsApp"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigateSection("localization")}
          >
            {isAr ? "اللغات والعملة والشحن" : "Languages, Currency & Shipping"}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onNavigateSection("policies")}
          >
            {isAr ? "سياسات المتجر" : "Edit Store Policies"}
          </Button>
        </div>
      </section>
    </div>
  );
}

export function ProductsPanel() {
  const { locale, storeConfig, updateStoreConfig, formatPrice } = useStore();
  const isAr = locale === "ar";

  const [tab, setTab] = useState<"products" | "birds" | "categories" | "inventory" | "media">(
    "products",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [catFilter, setCatFilter] = useState<string>("all");
  const [stockFilter, setStockFilter] = useState<"all" | "in-stock" | "out-of-stock">("all");
  const [pageIndex, setPageIndex] = useState(1);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [deleteTargetLabel, setDeleteTargetLabel] = useState<string | null>(null);

  const birdProducts = useMemo(() => getBirdProducts(), []);
  const orderedCategories = useMemo(
    () =>
      resolveOrderedCategories(
        CATEGORIES,
        storeConfig.appearance.categoryOrder,
        storeConfig.appearance.enabledCategories,
        storeConfig.appearance.categoryImages,
        true,
      ),
    [
      storeConfig.appearance.categoryOrder,
      storeConfig.appearance.enabledCategories,
      storeConfig.appearance.categoryImages,
    ],
  );
  const hiddenSet = useMemo(
    () => new Set(storeConfig.appearance.hiddenProductIds),
    [storeConfig.appearance.hiddenProductIds],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (catFilter !== "all" && p.category !== catFilter) return false;
      if (stockFilter === "in-stock" && !p.inStock) return false;
      if (stockFilter === "out-of-stock" && p.inStock) return false;
      if (!q) return true;
      return `${p.name.en} ${p.name.ar} ${p.category} ${p.slug}`.toLowerCase().includes(q);
    });
  }, [searchQuery, catFilter, stockFilter]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePageIndex = Math.min(pageIndex, totalPages);
  const pagedProducts = filteredProducts.slice(
    (safePageIndex - 1) * pageSize,
    safePageIndex * pageSize,
  );

  const toggleProductVisibility = (productId: string) => {
    updateStoreConfig((prev) => {
      const exists = prev.appearance.hiddenProductIds.includes(productId);
      const next = exists
        ? prev.appearance.hiddenProductIds.filter((id) => id !== productId)
        : [...prev.appearance.hiddenProductIds, productId];
      return {
        ...prev,
        appearance: { ...prev.appearance, hiddenProductIds: next },
      };
    });
  };

  const toggleCategory = (catId: CategoryId) => {
    const current = storeConfig.appearance.enabledCategories;
    const exists = current.includes(catId);
    if (exists && current.length <= 1) {
      toast.info(isAr ? "يجب إبقاء قسم واحد على الأقل." : "Keep at least one category active.");
      return;
    }
    const next = exists ? current.filter((id) => id !== catId) : [...current, catId];
    updateStoreConfig((prev) => ({
      ...prev,
      appearance: { ...prev.appearance, enabledCategories: next },
    }));
  };

  const subTabs = [
    { id: "products" as const, label: isAr ? "المنتجات" : "Products" },
    { id: "birds" as const, label: isAr ? "الطيور" : "Birds / Pets" },
    { id: "categories" as const, label: isAr ? "الأقسام" : "Categories" },
    { id: "inventory" as const, label: isAr ? "المخزون" : "Inventory" },
    { id: "media" as const, label: isAr ? "الصور" : "Images" },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={isAr ? "أقسام إدارة المنتجات" : "Product management views"}
          className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-border bg-card p-1"
        >
          {subTabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "h-9 shrink-0 cursor-pointer rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap",
                tab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <Button
          type="button"
          size="sm"
          onClick={() => setCreateDialogOpen(true)}
          className="h-9 bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>{isAr ? "إضافة عنصر (معاينة)" : "Add Product (Preview)"}</span>
        </Button>
      </div>

      {(tab === "products" || tab === "inventory") && (
        <div className="space-y-4 rounded-xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPageIndex(1);
                }}
                aria-label={isAr ? "بحث في الكتالوج" : "Search catalog"}
                placeholder={isAr ? "بحث في الكتالوج..." : "Search catalog..."}
                className="h-10 bg-background ps-9 pe-9"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setPageIndex(1);
                  }}
                  aria-label={isAr ? "مسح البحث" : "Clear search"}
                  className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <select
                  aria-label={isAr ? "تصفية بالمخزون" : "Filter by stock"}
                  value={stockFilter}
                  onChange={(e) => {
                    setStockFilter(e.target.value as "all" | "in-stock" | "out-of-stock");
                    setPageIndex(1);
                  }}
                  className="h-10 cursor-pointer appearance-none rounded-md border border-input bg-background ps-3 pe-8 text-xs text-foreground"
                >
                  <option value="all">{isAr ? "كل حالات المخزون" : "All Stock Status"}</option>
                  <option value="in-stock">{isAr ? "متوفر فقط" : "In Stock Only"}</option>
                  <option value="out-of-stock">{isAr ? "غير متوفر" : "Out of Stock"}</option>
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 end-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>

              <div className="relative">
                <select
                  aria-label={isAr ? "تصفية بالقسم" : "Filter by category"}
                  value={catFilter}
                  onChange={(e) => {
                    setCatFilter(e.target.value);
                    setPageIndex(1);
                  }}
                  className="h-10 cursor-pointer appearance-none rounded-md border border-input bg-background ps-3 pe-8 text-xs text-foreground"
                >
                  <option value="all">{isAr ? "جميع الأقسام" : "All Categories"}</option>
                  {orderedCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[locale]}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 end-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {tab === "inventory" && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface px-3.5 py-2.5 text-xs text-muted-foreground">
              <span>
                {isAr
                  ? "متابعة حالة التوفر والتحكم السريع بإخفاء أو إظهار المنتجات في المتجر."
                  : "Review catalog availability and toggle storefront visibility per SKU."}
              </span>
              <span className="tabular-nums font-medium text-foreground">
                {PRODUCTS.filter((p) => p.inStock).length} {isAr ? "متوفر" : "in stock"} ·{" "}
                {PRODUCTS.filter((p) => !p.inStock).length} {isAr ? "منتهي" : "out of stock"}
              </span>
            </div>
          )}

          {/* Mobile Card List (avoids wide table squeeze below md) */}
          <div className="space-y-3 md:hidden">
            {pagedProducts.length === 0 ? (
              <div className="rounded-xl border border-border bg-surface/50 px-4 py-10 text-center">
                <p className="text-sm font-semibold text-foreground">
                  {isAr ? "لا توجد منتجات مطابقة" : "No matching products found"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isAr
                    ? "جرّب تعديل كلمة البحث أو الفلاتر."
                    : "Try adjusting your search query or filters."}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchQuery("");
                    setCatFilter("all");
                    setStockFilter("all");
                    setPageIndex(1);
                  }}
                  className="mt-4 h-9 bg-background"
                >
                  {isAr ? "إعادة ضبط الفلاتر" : "Reset Filters"}
                </Button>
              </div>
            ) : (
              pagedProducts.map((item) => {
                const hidden = hiddenSet.has(item.id);
                const catLabel = getCategoryById(item.category)?.name[locale] ?? item.category;
                return (
                  <div
                    key={`${item.id}-mobile`}
                    className="space-y-3 rounded-xl border border-border bg-background p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                        <StoreImage
                          src={item.images[0] ?? ""}
                          alt={item.name[locale]}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="line-clamp-2 text-sm font-medium text-foreground">
                          {item.name[locale]}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {catLabel} ·{" "}
                          <span className={item.inStock ? "text-primary" : "text-destructive"}>
                            {item.inStock
                              ? isAr
                                ? "متوفر"
                                : "In Stock"
                              : isAr
                                ? "غير متوفر"
                                : "Out"}
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5">
                      <span className="tabular-nums text-sm font-semibold text-foreground">
                        {formatPrice(item.priceSar)}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          aria-pressed={!hidden}
                          aria-label={
                            isAr
                              ? `${hidden ? "إظهار" : "إخفاء"} ${item.name.ar}`
                              : `${hidden ? "Show" : "Hide"} ${item.name.en}`
                          }
                          onClick={() => toggleProductVisibility(item.id)}
                          className={cn(
                            "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors",
                            hidden
                              ? "border-border bg-surface text-muted-foreground"
                              : "border-primary/30 bg-card text-primary",
                          )}
                        >
                          {hidden ? (
                            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {hidden ? (isAr ? "مخفي" : "Hidden") : isAr ? "ظاهر" : "Live"}
                          </span>
                        </button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteTargetLabel(item.name[locale])}
                          aria-label={
                            isAr ? `معاينة حذف ${item.name.ar}` : `Preview delete ${item.name.en}`
                          }
                          className="h-9 w-9 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-3 pe-4 text-start font-medium">{isAr ? "المنتج" : "Item"}</th>
                  <th className="px-4 py-3 text-start font-medium">
                    {isAr ? "القسم" : "Category"}
                  </th>
                  <th className="px-4 py-3 text-start font-medium">{isAr ? "السعر" : "Price"}</th>
                  <th className="px-4 py-3 text-start font-medium">{isAr ? "المخزون" : "Stock"}</th>
                  <th className="px-4 py-3 text-start font-medium">
                    {isAr ? "الظهور بالمتجر" : "Visibility"}
                  </th>
                  <th className="py-3 ps-4 text-end font-medium">{isAr ? "إجراء" : "Action"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pagedProducts.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center">
                      <p className="text-sm font-semibold text-foreground">
                        {isAr ? "لا توجد منتجات مطابقة" : "No matching products found"}
                      </p>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {isAr
                          ? "جرّب تعديل كلمة البحث أو اختيار قسم آخر."
                          : "Try adjusting your search query or selected category."}
                      </p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSearchQuery("");
                          setCatFilter("all");
                          setStockFilter("all");
                          setPageIndex(1);
                        }}
                        className="mt-4 h-9 bg-background"
                      >
                        {isAr ? "إعادة ضبط الفلاتر" : "Reset Filters"}
                      </Button>
                    </td>
                  </tr>
                ) : (
                  pagedProducts.map((item) => {
                    const hidden = hiddenSet.has(item.id);
                    const catLabel = getCategoryById(item.category)?.name[locale] ?? item.category;
                    return (
                      <tr key={item.id} className="hover:bg-surface/40">
                        <td className="py-3 pe-4 font-medium text-foreground">
                          <div className="flex items-center gap-2.5">
                            <div className="h-9 w-9 shrink-0 overflow-hidden rounded-md border border-border bg-surface">
                              <StoreImage
                                src={item.images[0] ?? ""}
                                alt={item.name[locale]}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <span className="line-clamp-1">{item.name[locale]}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground">{catLabel}</td>
                        <td className="tabular-nums px-4 py-3 font-medium">
                          {formatPrice(item.priceSar)}
                        </td>
                        <td className="px-4 py-3 text-xs font-medium">
                          <span className={item.inStock ? "text-primary" : "text-destructive"}>
                            {item.inStock
                              ? isAr
                                ? "متوفر"
                                : "In Stock"
                              : isAr
                                ? "غير متوفر"
                                : "Out"}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button
                            type="button"
                            aria-pressed={!hidden}
                            aria-label={
                              isAr
                                ? `${hidden ? "إظهار" : "إخفاء"} ${item.name.ar}`
                                : `${hidden ? "Show" : "Hide"} ${item.name.en}`
                            }
                            onClick={() => toggleProductVisibility(item.id)}
                            className={cn(
                              "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
                              hidden
                                ? "border-border bg-surface text-muted-foreground"
                                : "border-primary/30 bg-background text-primary",
                            )}
                          >
                            {hidden ? (
                              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {hidden ? (isAr ? "مخفي" : "Hidden") : isAr ? "ظاهر" : "Live"}
                            </span>
                          </button>
                        </td>
                        <td className="py-3 ps-4 text-end">
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeleteTargetLabel(item.name[locale])}
                            aria-label={
                              isAr ? `معاينة حذف ${item.name.ar}` : `Preview delete ${item.name.en}`
                            }
                            className="h-9 w-9 text-muted-foreground hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </Button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
            <span className="tabular-nums">
              {isAr
                ? `صفحة ${safePageIndex} من ${totalPages}`
                : `Page ${safePageIndex} of ${totalPages}`}
            </span>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9"
                disabled={safePageIndex <= 1}
                onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
              >
                {isAr ? "السابق" : "Previous"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-9"
                disabled={safePageIndex >= totalPages}
                onClick={() => setPageIndex((p) => Math.min(totalPages, p + 1))}
              >
                {isAr ? "التالي" : "Next"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {tab === "birds" && (
        <div className="divide-y divide-border rounded-xl border border-border bg-card px-4 sm:px-5">
          {birdProducts.map((bird) => {
            const meta = BIRD_PROFILES[bird.id];
            const hidden = hiddenSet.has(bird.id);
            return (
              <div
                key={bird.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                    <StoreImage
                      src={bird.images[0] ?? ""}
                      alt={bird.name[locale]}
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-foreground">{bird.name[locale]}</p>
                    <p className="text-xs text-muted-foreground">
                      {meta?.species[locale]} ·{" "}
                      {isAr ? "التوثيق الصحي: غير مرفق" : "Docs: Not provided"}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="tabular-nums font-semibold text-primary">
                    {formatPrice(bird.priceSar)}
                  </span>
                  <button
                    type="button"
                    aria-pressed={!hidden}
                    onClick={() => toggleProductVisibility(bird.id)}
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
                      hidden
                        ? "border-border bg-surface text-muted-foreground"
                        : "border-primary/30 bg-background text-primary",
                    )}
                  >
                    {hidden ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>{hidden ? (isAr ? "مخفي" : "Hidden") : isAr ? "ظاهر" : "Live"}</span>
                  </button>
                  <Button asChild variant="outline" size="sm" className="h-9">
                    <LocalizedLink to="/birds/$id" params={{ id: bird.slug }} className="gap-1.5">
                      <span>{isAr ? "معاينة" : "View"}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </LocalizedLink>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "categories" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orderedCategories.map((cat, idx) => {
            const enabled = storeConfig.appearance.enabledCategories.includes(cat.id);
            return (
              <div
                key={cat.id}
                className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                      <StoreImage
                        src={cat.image}
                        alt={cat.name[locale]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">
                        <span className="tabular-nums me-1 text-xs text-muted-foreground">
                          {idx + 1}.
                        </span>
                        {cat.name[locale]}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                        {cat.subtitle[locale]}
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={enabled}
                    onCheckedChange={() => toggleCategory(cat.id)}
                    aria-label={cat.name[locale]}
                  />
                </div>
                <p className="tabular-nums text-xs font-medium text-primary">
                  {PRODUCTS.filter((p) => p.category === cat.id).length} {isAr ? "عناصر" : "items"}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {tab === "media" && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {PRODUCTS.slice(0, 12).map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl border border-border bg-card p-2.5"
            >
              <div className="aspect-square overflow-hidden rounded-lg bg-surface">
                <StoreImage
                  src={item.images[0] ?? ""}
                  alt={item.name[locale]}
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-2 truncate text-xs font-medium text-foreground">
                {item.name[locale]}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Add Preview Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-md border-border bg-background">
          <DialogHeader>
            <DialogTitle>
              {isAr ? "إضافة منتج جديد (معاينة واجهة)" : "Add Product (UI Preview)"}
            </DialogTitle>
            <DialogDescription>
              {isAr
                ? "نموذج معاينة لإضافة سجل جديد — لا يتم الحفظ في قاعدة بيانات حالياً."
                : "Frontend preview modal — live catalog creation requires a connected backend database."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-1.5">
            <label
              htmlFor="adm-draft-product-title"
              className="text-xs font-medium text-foreground"
            >
              {isAr ? "اسم المنتج التجريبي" : "Product Title"}
            </label>
            <Input
              id="adm-draft-product-title"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={isAr ? "أدخل اسم المنتج..." : "Preview product name..."}
              className="h-11 bg-surface"
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setCreateDialogOpen(false)}>
              {isAr ? "إلغاء" : "Cancel"}
            </Button>
            <Button
              type="button"
              onClick={() => {
                toast.info(
                  isAr
                    ? "وضع المعاينة فقط — الإضافة الفعلية تتطلب قاعدة بيانات."
                    : "Preview only — creating real products requires backend storage.",
                );
                setCreateDialogOpen(false);
                setDraftTitle("");
              }}
              className="bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              {isAr ? "معاينة الحفظ" : "Preview Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Preview Dialog */}
      <Dialog
        open={deleteTargetLabel !== null}
        onOpenChange={(open) => !open && setDeleteTargetLabel(null)}
      >
        <DialogContent className="max-w-md border-border bg-background">
          <DialogHeader>
            <DialogTitle>{isAr ? "تأكيد الحذف (معاينة)" : "Confirm Delete (Preview)"}</DialogTitle>
            <DialogDescription>
              {isAr
                ? `معاينة حذف "${deleteTargetLabel ?? ""}". استخدم زر الظهور لإخفاء المنتج محلياً من المتجر.`
                : `Preview confirmation for "${deleteTargetLabel ?? ""}". Use the Visibility toggle to hide items locally on the storefront.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteTargetLabel(null)}>
              {isAr ? "تراجع" : "Cancel"}
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => {
                toast.info(
                  isAr
                    ? "معاينة الحذف — لم يتم حذف بيانات دائمة."
                    : "Delete preview only — no persistent records deleted.",
                );
                setDeleteTargetLabel(null);
              }}
            >
              {isAr ? "معاينة الحذف" : "Preview Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

const ORDER_STATUS_OPTIONS = [
  { en: "Demo Preview Saved", ar: "محفوظ للمعاينة (تجريبي)" },
  { en: "Packing Preview", ar: "قيد التجهيز (معاينة)" },
  { en: "Local Dispatch Schedule", ar: "مجدول للتوصيل (معاينة)" },
  { en: "Delivered (Demo)", ar: "تم التسليم (تجريبي)" },
];

export function OrdersPanel({ onNavigateSection }: { onNavigateSection: (id: string) => void }) {
  const { locale, demoOrders, updateDemoOrderStatus, storeConfig, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [selectedOrder, setSelectedOrder] = useState<DemoOrder | null>(null);

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {isAr ? "سجل الطلبات التجريبية (LocalStorage)" : "Local Demo Orders"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isAr
                ? "تشمل الطلبات التجريبية والطلبات التي يرسلها الزوار من صفحة السلة، مع إمكانية تحديث حالتها محلياً."
                : "Includes seeded demo orders and cart-submitted preview orders with browser-local status updates."}
            </p>
          </div>
          <span className="tabular-nums text-xs font-medium text-primary">
            {demoOrders.length} {isAr ? "طلبات" : "orders"}
          </span>
        </div>

        <div className="divide-y divide-border">
          {demoOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
            >
              <div>
                <p dir="ltr" className="font-mono font-semibold text-foreground">
                  {order.id}
                </p>
                <p className="tabular-nums text-xs text-muted-foreground">
                  {order.date} · {order.itemCount} {t.account.itemsLabel}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-medium text-primary">{order.status[locale]}</span>
                <span className="tabular-nums font-semibold text-foreground">
                  {formatPrice(order.totalSar)}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOrder(order)}
                >
                  {isAr ? "التفاصيل" : "Manage"}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shipping & Returns Summary */}
      <div className="grid gap-4 rounded-xl border border-border bg-card p-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-foreground">
            {isAr ? "قواعد الشحن الحالية" : "Active Delivery Thresholds"}
          </p>
          <p className="tabular-nums text-xs text-muted-foreground">
            {isAr
              ? `توصيل مجاني فوق ${formatPrice(storeConfig.localization.freeShippingThreshold)} · رسوم الشحن: ${formatPrice(storeConfig.localization.standardShippingFee)}`
              : `Free over ${formatPrice(storeConfig.localization.freeShippingThreshold)} · Standard fee: ${formatPrice(storeConfig.localization.standardShippingFee)}`}
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection("localization")}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            <span>{isAr ? "تعديل قواعد الشحن" : "Edit delivery fees"}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-foreground">
            {isAr ? "ملخص سياسة الاسترجاع" : "Returns Policy Summary"}
          </p>
          <p className="line-clamp-2 text-xs text-muted-foreground">
            {storeConfig.policies.returns[locale]}
          </p>
          <button
            type="button"
            onClick={() => onNavigateSection("policies")}
            className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            <span>{isAr ? "تعديل نص السياسة" : "Edit return policy"}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Order Detail Dialog */}
      <Dialog
        open={selectedOrder !== null}
        onOpenChange={(open) => !open && setSelectedOrder(null)}
      >
        <DialogContent className="max-w-md border-border bg-background">
          {selectedOrder && (
            <>
              <DialogHeader>
                <DialogTitle dir="ltr" className="font-mono">
                  {selectedOrder.id}
                </DialogTitle>
                <DialogDescription>
                  {isAr
                    ? "تحديث حالة الطلب محلياً لأغراض المعاينة."
                    : "Update this demo order status locally in browser storage."}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">{isAr ? "التاريخ" : "Date"}</span>
                  <span className="tabular-nums font-medium">{selectedOrder.date}</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">{isAr ? "الإجمالي" : "Total"}</span>
                  <span className="tabular-nums font-semibold">
                    {formatPrice(selectedOrder.totalSar)}
                  </span>
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-medium text-foreground">
                    {isAr ? "تغيير الحالة (محلي):" : "Set Local Status:"}
                  </p>
                  <div className="grid gap-2">
                    {ORDER_STATUS_OPTIONS.map((opt) => {
                      const active = selectedOrder.status.en === opt.en;
                      return (
                        <button
                          key={opt.en}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            updateDemoOrderStatus(selectedOrder.id, opt);
                            setSelectedOrder({ ...selectedOrder, status: opt });
                            toast.success(
                              isAr ? "تم تحديث حالة الطلب محلياً." : "Demo order status updated.",
                            );
                          }}
                          className={cn(
                            "flex h-10 cursor-pointer items-center justify-between rounded-lg border px-3 text-xs font-medium transition-colors",
                            active
                              ? "border-primary bg-surface text-primary"
                              : "border-border bg-card text-foreground",
                          )}
                        >
                          <span>{opt[locale]}</span>
                          {active && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function CustomersPanel() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [tab, setTab] = useState<"customers" | "reviews" | "inquiries" | "qa">("customers");

  const tabs = [
    { id: "customers" as const, label: isAr ? "العملاء" : "Customers" },
    { id: "reviews" as const, label: isAr ? "التقييمات" : "Reviews" },
    { id: "inquiries" as const, label: isAr ? "الاستفسارات" : "Inquiries" },
    { id: "qa" as const, label: isAr ? "الأسئلة والأجوبة" : "Q&A" },
  ];

  return (
    <div className="space-y-5">
      <div
        role="tablist"
        aria-label={isAr ? "أقسام العملاء" : "Customer management views"}
        className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-border bg-card p-1"
      >
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              "h-9 shrink-0 cursor-pointer rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap",
              tab === item.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "customers" && (
        <div className="rounded-xl border border-border bg-card p-6 text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-semibold text-foreground">{t.account.customerName}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {storeConfig.business.city[locale]} ·{" "}
                <span dir="ltr">{storeConfig.business.email}</span>
              </p>
            </div>
            <span className="text-xs font-medium text-primary">
              {isAr ? "حساب تجريبي" : "Demo Account"}
            </span>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            {isAr
              ? "سجل عميل تجريبي واحد في المتصفح — دليل العملاء الكامل والمصادقة يتطلبان ربط الخادم وقاعدة البيانات."
              : "Single local demo customer preview — full customer directory and accounts require backend auth & database integration."}
          </p>
        </div>
      )}

      {tab === "reviews" && (
        <div className="space-y-3">
          {DEMO_REVIEWS.map((rev) => (
            <div key={rev.id} className="rounded-xl border border-border bg-card p-5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground">{rev.author[locale]}</span>
                <span className="text-xs text-muted-foreground">
                  {isAr ? "تقييم تجريبي" : "Sample"}
                </span>
              </div>
              <p className="mt-2 text-muted-foreground">{rev.quote[locale]}</p>
            </div>
          ))}
        </div>
      )}

      {(tab === "inquiries" || tab === "qa") && (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <p className="text-base font-semibold text-foreground">
            {isAr
              ? "صندوق الاستفسارات والأسئلة بانتظار ربط الخادم"
              : "Inquiries & Q&A Moderation Pending Integration"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {isAr
              ? "ستظهر استفسارات صفحة التواصل وأسئلة العملاء على المنتجات هنا بعد ربط قاعدة البيانات."
              : "Live contact form submissions and product questions will appear here once backend storage is connected."}
          </p>
        </div>
      )}
    </div>
  );
}

export function ContentPanel({ onNavigateSection }: { onNavigateSection: (id: string) => void }) {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const [tab, setTab] = useState<"journal" | "guides" | "clinics">("journal");

  const hasBirds = storeConfig.appearance.enabledCategories.includes("birds");
  const hasCages = storeConfig.appearance.enabledCategories.includes("cages");

  const careGuides = [
    {
      to: "/species-guide",
      label: isAr ? "دليل الأنواع والسلالات" : "Species & Breed Guide",
      active: hasBirds,
    },
    {
      to: "/feeding-guide",
      label: isAr ? "دليل التغذية" : "Feeding & Nutrition Guide",
      active: hasBirds,
    },
    {
      to: "/cage-guide",
      label: isAr ? "دليل مقاس القفص" : "Cage Size Guide",
      active: hasBirds || hasCages,
    },
    { to: "/bird-health", label: isAr ? "صحة الطيور" : "Bird Health Info", active: hasBirds },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label={isAr ? "أقسام المحتوى" : "Content management views"}
          className="no-scrollbar flex max-w-full items-center gap-1 overflow-x-auto rounded-lg border border-border bg-card p-1"
        >
          {[
            { id: "journal" as const, label: isAr ? "مجلة العناية" : "Care Journal" },
            { id: "guides" as const, label: isAr ? "الأدلة التفاعلية" : "Care Guides" },
            { id: "clinics" as const, label: isAr ? "العيادات البيطرية" : "Veterinary Clinics" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={cn(
                "h-9 shrink-0 cursor-pointer rounded-md px-3 text-xs font-medium transition-colors whitespace-nowrap",
                tab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onNavigateSection("appearance")}
        >
          {isAr ? "تعديل نصوص وأقسام الرئيسية" : "Edit Homepage Blocks"}
        </Button>
      </div>

      {tab === "journal" && (
        <div className="divide-y divide-border rounded-xl border border-border bg-card px-5">
          {JOURNAL_ARTICLES.map((art) => (
            <div
              key={art.slug}
              className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
            >
              <div>
                <p className="font-semibold text-foreground">{art.title[locale]}</p>
                <p className="tabular-nums text-xs text-muted-foreground">
                  {art.categoryLabel[locale]} · {art.date}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <LocalizedLink to="/journal/$slug" params={{ slug: art.slug }} className="gap-1.5">
                  <span>{isAr ? "فتح المقال" : "Open"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </LocalizedLink>
              </Button>
            </div>
          ))}
        </div>
      )}

      {tab === "guides" && (
        <div className="divide-y divide-border rounded-xl border border-border bg-card px-5">
          {careGuides.map((guide) => (
            <div
              key={guide.to}
              className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
            >
              <div>
                <p className="font-semibold text-foreground">{guide.label}</p>
                <p className="text-xs text-muted-foreground">
                  {guide.active
                    ? isAr
                      ? "مفعّل في قوائم المتجر بناءً على الأقسام النشطة"
                      : "Active in storefront navigation for current categories"
                    : isAr
                      ? "مخفي حالياً لتعطيل قسم الطيور/الأقفاص"
                      : "Hidden from public navigation while Bird/Cage categories are disabled"}
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <LocalizedLink to={guide.to}>{isAr ? "معاينة" : "Preview"}</LocalizedLink>
              </Button>
            </div>
          ))}
        </div>
      )}

      {tab === "clinics" && (
        <div className="rounded-xl border border-border bg-card p-6 text-sm">
          <p className="font-semibold text-foreground">
            {isAr
              ? "دليل العيادات البيطرية بانتظار ربط البيانات"
              : "Veterinary Clinics Directory Pending Integration"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {isAr
              ? "الواجهة العامة مجهزة مسبقاً وتعرض حالة صادقة بانتظار ربط خدمة الخرائط وبيانات العيادات الموثقة."
              : "Public directory route is live with honest empty-integration messaging until geolocation & clinic data are connected."}
          </p>
          <Button asChild variant="outline" size="sm" className="mt-4">
            <LocalizedLink to="/veterinary-clinics">
              {isAr ? "فتح الصفحة" : "Open Public Page"}
            </LocalizedLink>
          </Button>
        </div>
      )}
    </div>
  );
}

export function SystemPanel() {
  const { locale, storeConfig, resetStoreConfig } = useStore();
  const isAr = locale === "ar";
  const [notifyDemoOrders, setNotifyDemoOrders] = useState(true);
  const [notifyLowStock, setNotifyLowStock] = useState(false);

  const handleCopyConfig = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(JSON.stringify(storeConfig, null, 2));
      toast.success(
        isAr ? "تم نسخ إعدادات المتجر (JSON)." : "Store configuration JSON copied to clipboard.",
      );
    }
  };

  const roles = [
    {
      role: isAr ? "مدير المتجر (معاينة)" : "Store Owner (Preview)",
      scope: isAr
        ? "صلاحية كاملة في الواجهة الأمامية"
        : "Full frontend config & catalog visibility",
    },
    {
      role: isAr ? "محرر المحتوى" : "Content Editor",
      scope: isAr ? "المقالات والأدلة والسياسات" : "Care journal, guides, and policy copy",
    },
    {
      role: isAr ? "مشرف الطلبات" : "Fulfillment Operator",
      scope: isAr ? "متابعة الطلبات وحالات التوصيل" : "Order status updates and shipping rules",
    },
  ];

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <div>
            <h2 className="text-sm font-semibold text-foreground">
              {isAr ? "حالة التخزين المحلي والإعدادات" : "Browser Persistence & Config Snapshot"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isAr
                ? "تحفظ الإعدادات والسلة والمفضلة والطلبات محلياً في المتصفح فقط."
                : "Storefront config, cart, wishlist, and demo orders persist locally in browser storage only."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={handleCopyConfig}>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isAr ? "نسخ الإعدادات JSON" : "Copy Config JSON"}</span>
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="outline" size="sm">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isAr ? "إعادة ضبط المتجر" : "Reset Config"}</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>
                    {isAr ? "تأكيد استعادة الإعدادات الافتراضية" : "Reset store configuration?"}
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    {isAr
                      ? "سيعود المتجر إلى إعداداته الافتراضية المعتمدة."
                      : "All browser-local store customizations will reset to default settings."}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{isAr ? "إلغاء" : "Cancel"}</AlertDialogCancel>
                  <AlertDialogAction onClick={resetStoreConfig}>
                    {isAr ? "استعادة" : "Reset"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
            <div>
              <label htmlFor="sys-notify-orders" className="text-xs font-medium text-foreground">
                {isAr
                  ? "تنبيهات الطلبات التجريبية (واجهة)"
                  : "Demo Order Toast Alerts (UI Preview)"}
              </label>
              <p className="text-[11px] text-muted-foreground">
                {isAr ? "إعداد واجهة محلي فقط" : "Local UI preference only"}
              </p>
            </div>
            <Switch
              id="sys-notify-orders"
              checked={notifyDemoOrders}
              onCheckedChange={setNotifyDemoOrders}
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border border-border bg-background px-4 py-3">
            <div>
              <label htmlFor="sys-notify-stock" className="text-xs font-medium text-foreground">
                {isAr ? "تنبيهات انخفاض المخزون (معاينة)" : "Low-Stock Reminders (UI Preview)"}
              </label>
              <p className="text-[11px] text-muted-foreground">
                {isAr ? "يتطلب ربط الخادم للإرسال الفعلي" : "Requires backend webhook integration"}
              </p>
            </div>
            <Switch
              id="sys-notify-stock"
              checked={notifyLowStock}
              onCheckedChange={setNotifyLowStock}
            />
          </div>
        </div>
      </section>

      <section className="space-y-4 rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
          <h2 className="text-sm font-semibold text-foreground">
            {isAr ? "الأدوار والصلاحيات (معاينة واجهة)" : "Roles & Permissions Matrix"}
          </h2>
          <span className="text-xs font-medium text-muted-foreground">
            {isAr ? "بدون مصادقة متصلة بعد" : "Frontend Preview Only — No Auth Connected"}
          </span>
        </div>
        <div className="divide-y divide-border text-sm">
          {roles.map((r) => (
            <div key={r.role} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span className="font-medium text-foreground">{r.role}</span>
              <span className="text-xs text-muted-foreground">{r.scope}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
