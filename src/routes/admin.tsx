import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bird,
  BookOpen,
  Building2,
  ClipboardList,
  FolderTree,
  LayoutDashboard,
  Mail,
  Menu,
  MessageSquare,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingCart,
  Star,
  Trash2,
  Users,
  Warehouse,
} from "lucide-react";
import { toast } from "sonner";
import { BIRD_PROFILES, getBirdProducts, JOURNAL_ARTICLES } from "@/data/avian-care";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { COPY, DEMO_REVIEWS } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard Preview — Nestia" },
      {
        name: "description",
        content:
          "Frontend-only admin workspace preview for products, categories, orders, care journal articles, and store settings using demo data.",
      },
      { property: "og:title", content: "Admin Dashboard Preview — Nestia" },
      {
        property: "og:description",
        content: "Responsive frontend admin interface preview with demo storefront data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminDashboardPage,
});

type AdminSection =
  | "overview"
  | "products"
  | "birds"
  | "categories"
  | "inventory"
  | "orders"
  | "customers"
  | "reviews"
  | "qa"
  | "articles"
  | "clinics"
  | "inquiries"
  | "settings";

function AdminDashboardPage() {
  const { locale, isRtl, demoOrders, formatPrice, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [section, setSection] = useState<AdminSection>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [pageIndex, setPageIndex] = useState(1);
  const [simulateLoading, setSimulateLoading] = useState(false);
  const [simulateEmpty, setSimulateEmpty] = useState(false);
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState("");
  const [deleteTargetLabel, setDeleteTargetLabel] = useState<string | null>(null);

  const birdProducts = useMemo(() => getBirdProducts(), []);

  const navItems: { id: AdminSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "overview", label: isAr ? "نظرة عامة" : "Overview", icon: LayoutDashboard },
    { id: "products", label: isAr ? "المنتجات" : "Products", icon: Package },
    { id: "birds", label: isAr ? "الطيور" : "Birds", icon: Bird },
    { id: "categories", label: isAr ? "الأقسام" : "Categories", icon: FolderTree },
    { id: "inventory", label: isAr ? "المخزون" : "Inventory", icon: Warehouse },
    { id: "orders", label: isAr ? "الطلبات" : "Orders", icon: ShoppingCart },
    { id: "customers", label: isAr ? "العملاء" : "Customers", icon: Users },
    { id: "reviews", label: isAr ? "التقييمات" : "Reviews", icon: Star },
    { id: "qa", label: isAr ? "الأسئلة والأجوبة" : "Q&A", icon: MessageSquare },
    { id: "articles", label: isAr ? "المقالات" : "Journal Articles", icon: BookOpen },
    { id: "clinics", label: isAr ? "العيادات البيطرية" : "Veterinary Clinics", icon: Building2 },
    { id: "inquiries", label: isAr ? "الاستفسارات" : "Inquiries", icon: Mail },
    { id: "settings", label: isAr ? "الإعدادات" : "Settings", icon: Settings },
  ];

  const activeNav = navItems.find((i) => i.id === section) ?? navItems[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (!q) return true;
      return `${p.name.en} ${p.name.ar} ${p.category}`.toLowerCase().includes(q);
    });
  }, [searchQuery]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const pagedProducts = filteredProducts.slice((pageIndex - 1) * pageSize, pageIndex * pageSize);

  const handleSelectSection = (next: AdminSection) => {
    setSection(next);
    setSidebarOpen(false);
    setPageIndex(1);
  };

  const handlePreviewSave = () => {
    toast.info(
      isAr
        ? "وضع المعاينة فقط — التعديلات لا تُحفظ في قاعدة بيانات بعد."
        : "Frontend preview only — changes are not persisted to a backend database.",
    );
    setCreateDialogOpen(false);
    setDraftTitle("");
  };

  const handlePreviewDelete = () => {
    toast.info(
      isAr
        ? "معاينة الحذف: البيانات الحقيقية تتطلب ربط الخادم والصلاحيات."
        : "Delete preview only: real record mutations require backend auth & database.",
    );
    setDeleteTargetLabel(null);
  };

  const SidebarList = (
    <nav aria-label="Admin sections" className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = section === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectSection(item.id)}
            className={cn(
              "flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-xs font-medium transition-colors sm:text-sm",
              active
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-surface hover:text-foreground",
            )}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <div className="container-store py-6 lg:py-10">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "لوحة الإدارة (معاينة)" : "Admin UI (Preview)" },
        ]}
      />

      {/* Explicit Frontend-Only Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-primary/25 bg-surface px-4 py-3 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5">
          <ClipboardList className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="font-medium text-foreground">
            {isAr
              ? "واجهة لوحة الإدارة للمعاينة فقط — بيانات تجريبية بدون مصادقة أو قاعدة بيانات."
              : "Frontend UI Preview — Demo Data Only (No Authentication or Database Connected)."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm" className="bg-background">
            <Link to="/store-settings">
              {isAr ? "فتح أداة تخصيص المتجر" : "Open Store Customizer"}
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="bg-background">
            <Link to="/">{isAr ? "العودة للمتجر" : "Back to Storefront"}</Link>
          </Button>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden rounded-2xl border border-border bg-card p-3 lg:col-span-3 lg:block">
          <div className="mb-3 flex items-center gap-2.5 border-b border-border px-2 pb-3">
            <BrandLogo size="sm" />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-foreground">
                {storeConfig.identity.name[locale]}
              </p>
              <p className="text-xs text-muted-foreground">
                {isAr ? "مساحة عمل الإدارة (معاينة)" : "Admin Workspace Preview"}
              </p>
            </div>
          </div>
          {SidebarList}
        </aside>

        {/* Mobile Drawer */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side={isRtl ? "right" : "left"} className="w-72">
            <SheetHeader className="border-b border-border pb-3 text-start">
              <SheetTitle className="flex items-center gap-2.5">
                <BrandLogo size="sm" />
                <span className="truncate">{storeConfig.identity.name[locale]}</span>
              </SheetTitle>
            </SheetHeader>
            <div className="mt-4">{SidebarList}</div>
          </SheetContent>
        </Sheet>

        {/* Main Workspace */}
        <section
          aria-label={isAr ? "مساحة عمل الإدارة" : "Admin workspace"}
          className="space-y-6 lg:col-span-9"
        >
          {/* Toolbar */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setSidebarOpen(true)}
                aria-label={isAr ? "فتح قائمة الإدارة" : "Open admin menu"}
                className="h-10 w-10 lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>
              <div>
                <h1 className="font-display text-2xl font-semibold text-foreground">
                  {activeNav?.label}
                </h1>
                <p className="text-xs text-muted-foreground">
                  {isAr
                    ? "بيانات تجريبية للعرض فقط"
                    : "Sample catalog & order records for UI verification"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSimulateLoading((prev) => !prev)}
                className={cn(simulateLoading && "border-primary text-primary")}
              >
                {isAr ? "معاينة التحميل" : "Skeleton State"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSimulateEmpty((prev) => !prev)}
                className={cn(simulateEmpty && "border-primary text-primary")}
              >
                {isAr ? "حالة فارغة" : "Empty State"}
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => setCreateDialogOpen(true)}
                className="bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "إضافة (معاينة)" : "Add Preview"}</span>
              </Button>
            </div>
          </div>

          {simulateLoading ? (
            <div className="space-y-4 rounded-2xl border border-border bg-card p-6">
              <Skeleton className="h-8 w-56" />
              <div className="grid gap-4 sm:grid-cols-3">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
              <Skeleton className="h-48 w-full" />
            </div>
          ) : simulateEmpty ? (
            <div className="rounded-2xl border border-border bg-surface py-16 text-center">
              <p className="text-base font-semibold text-foreground">
                {isAr ? "لا توجد سجلات في هذه المعاينة" : "No records in empty-state preview"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {isAr
                  ? "اضغط على «حالة فارغة» مجدداً للعودة إلى البيانات التجريبية."
                  : "Toggle Empty State off above to return to demo records."}
              </p>
            </div>
          ) : (
            <>
              {/* Overview */}
              {section === "overview" && (
                <div className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-border bg-card p-5">
                      <p className="text-xs text-muted-foreground">
                        {isAr ? "إجمالي المنتجات" : "Catalog Products"}
                      </p>
                      <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
                        {PRODUCTS.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5">
                      <p className="text-xs text-muted-foreground">
                        {isAr ? "الطيور المدرجة" : "Bird Listings"}
                      </p>
                      <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
                        {birdProducts.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5">
                      <p className="text-xs text-muted-foreground">
                        {isAr ? "الطلبات التجريبية" : "Demo Orders"}
                      </p>
                      <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
                        {demoOrders.length}
                      </p>
                    </div>
                    <div className="rounded-2xl border border-border bg-card p-5">
                      <p className="text-xs text-muted-foreground">
                        {isAr ? "مقالات العناية" : "Journal Guides"}
                      </p>
                      <p className="tabular-nums mt-2 font-display text-3xl font-semibold text-foreground">
                        {JOURNAL_ARTICLES.length}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-border bg-card p-6">
                    <h2 className="text-base font-semibold text-foreground">
                      {isAr ? "أحدث الطلبات التجريبية" : "Recent Demo Orders"}
                    </h2>
                    <div className="mt-4 divide-y divide-border text-sm">
                      {demoOrders.map((order) => (
                        <div
                          key={order.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-3"
                        >
                          <div>
                            <p className="font-semibold text-foreground">{order.id}</p>
                            <p className="tabular-nums text-xs text-muted-foreground">
                              {order.date} · {order.itemCount} {t.account.itemsLabel}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs font-medium text-primary">
                              {order.status[locale]}
                            </span>
                            <span className="tabular-nums font-semibold text-foreground">
                              {formatPrice(order.totalSar)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Products / Inventory */}
              {(section === "products" || section === "inventory") && (
                <div className="space-y-4 rounded-2xl border border-border bg-card p-5">
                  <div className="relative max-w-sm">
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
                      placeholder={isAr ? "تصفية المنتجات..." : "Filter catalog items..."}
                      className="h-10 bg-background ps-9"
                    />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse text-start text-sm">
                      <thead>
                        <tr className="border-b border-border text-xs text-muted-foreground">
                          <th className="py-3 pe-4 text-start font-medium">
                            {isAr ? "المنتج" : "Item"}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {isAr ? "القسم" : "Category"}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {isAr ? "السعر" : "Price"}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {isAr ? "الحالة" : "Status"}
                          </th>
                          <th className="py-3 ps-4 text-end font-medium">
                            {isAr ? "إجراء" : "Action"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {pagedProducts.map((item) => (
                          <tr key={item.id}>
                            <td className="py-3 pe-4 font-medium text-foreground">
                              {item.name[locale]}
                            </td>
                            <td className="px-4 py-3 text-muted-foreground">{item.category}</td>
                            <td className="tabular-nums px-4 py-3 font-medium">
                              {formatPrice(item.priceSar)}
                            </td>
                            <td className="px-4 py-3 text-xs font-medium text-primary">
                              {item.inStock
                                ? isAr
                                  ? "متوفر"
                                  : "In Stock"
                                : isAr
                                  ? "غير متوفر"
                                  : "Out"}
                            </td>
                            <td className="py-3 ps-4 text-end">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                onClick={() => setDeleteTargetLabel(item.name[locale])}
                                aria-label={isAr ? "معاينة حذف" : "Preview delete"}
                                className="h-8 w-8 text-muted-foreground hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" aria-hidden="true" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3 text-xs text-muted-foreground">
                    <span className="tabular-nums">
                      {isAr
                        ? `صفحة ${pageIndex} من ${totalPages}`
                        : `Page ${pageIndex} of ${totalPages}`}
                    </span>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={pageIndex <= 1}
                        onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
                      >
                        {isAr ? "السابق" : "Previous"}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={pageIndex >= totalPages}
                        onClick={() => setPageIndex((p) => Math.min(totalPages, p + 1))}
                      >
                        {isAr ? "التالي" : "Next"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}

              {/* Birds */}
              {section === "birds" && (
                <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5">
                  {birdProducts.map((bird) => {
                    const meta = BIRD_PROFILES[bird.id];
                    return (
                      <div
                        key={bird.id}
                        className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
                      >
                        <div>
                          <p className="font-semibold text-foreground">{bird.name[locale]}</p>
                          <p className="text-xs text-muted-foreground">
                            {meta?.species[locale]} ·{" "}
                            {isAr ? "التوثيق الصحي: غير مرفق" : "Docs: Not provided"}
                          </p>
                        </div>
                        <span className="tabular-nums font-semibold text-primary">
                          {formatPrice(bird.priceSar)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Categories */}
              {section === "categories" && (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {CATEGORIES.map((cat) => (
                    <div key={cat.id} className="rounded-2xl border border-border bg-card p-5">
                      <p className="font-semibold text-foreground">{cat.name[locale]}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{cat.subtitle[locale]}</p>
                      <p className="tabular-nums mt-3 text-xs font-medium text-primary">
                        {PRODUCTS.filter((p) => p.category === cat.id).length}{" "}
                        {isAr ? "عناصر" : "items"}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Orders */}
              {section === "orders" && (
                <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5">
                  {demoOrders.map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-4 py-4 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-foreground">{order.id}</p>
                        <p className="tabular-nums text-xs text-muted-foreground">
                          {order.date} · {order.itemCount} {t.account.itemsLabel}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-xs font-medium text-primary">
                          {order.status[locale]}
                        </span>
                        <span className="tabular-nums font-semibold">
                          {formatPrice(order.totalSar)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Customers */}
              {section === "customers" && (
                <div className="rounded-2xl border border-border bg-card p-6 text-sm">
                  <p className="font-semibold text-foreground">{t.account.customerName}</p>
                  <p className="mt-1 text-muted-foreground">{storeConfig.business.city[locale]}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    {isAr
                      ? "سجل عميل تجريبي واحد في المتصفح — تعدد العملاء يتطلب ربط المصادقة وقاعدة البيانات."
                      : "Single local demo customer preview — live customer directory requires auth & database integration."}
                  </p>
                </div>
              )}

              {/* Reviews */}
              {section === "reviews" && (
                <div className="space-y-3">
                  {DEMO_REVIEWS.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-border bg-card p-5 text-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">{rev.author[locale]}</span>
                        <span className="text-xs text-muted-foreground">
                          {isAr ? "عرض تجريبي" : "Sample"}
                        </span>
                      </div>
                      <p className="mt-2 text-muted-foreground">{rev.quote[locale]}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Q&A / Inquiries */}
              {(section === "qa" || section === "inquiries") && (
                <div className="rounded-2xl border border-border bg-surface p-8 text-center">
                  <p className="text-base font-semibold text-foreground">
                    {isAr
                      ? "صندوق الرسائل والأسئلة بانتظار ربط الخادم"
                      : "Inbox & Moderation Queue Pending Integration"}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {isAr
                      ? "ستظهر استفسارات العملاء وأسئلة المنتجات هنا بعد ربط قاعدة البيانات."
                      : "Live customer questions and contact inquiries will populate once backend storage is connected."}
                  </p>
                </div>
              )}

              {/* Articles */}
              {section === "articles" && (
                <div className="divide-y divide-border rounded-2xl border border-border bg-card px-5">
                  {JOURNAL_ARTICLES.map((art) => (
                    <div
                      key={art.slug}
                      className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
                    >
                      <div>
                        <p className="font-semibold text-foreground">{art.title[locale]}</p>
                        <p className="text-xs text-muted-foreground">
                          {art.categoryLabel[locale]} · {art.date}
                        </p>
                      </div>
                      <Button asChild variant="outline" size="sm">
                        <Link to="/journal/$slug" params={{ slug: art.slug }}>
                          {isAr ? "عرض" : "Open"}
                        </Link>
                      </Button>
                    </div>
                  ))}
                </div>
              )}

              {/* Clinics */}
              {section === "clinics" && (
                <div className="rounded-2xl border border-border bg-surface p-8 text-center">
                  <p className="text-base font-semibold text-foreground">
                    {isAr
                      ? "سيتم عرض العيادات البيطرية بعد ربط البيانات والموقع"
                      : "Clinic discovery will be available after location and clinic data integration."}
                  </p>
                </div>
              )}

              {/* Settings */}
              {section === "settings" && (
                <div className="space-y-4 rounded-2xl border border-border bg-card p-6 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-semibold text-foreground">
                      {isAr ? "بيانات المتجر المعتمدة" : "Configured Store Details"}
                    </h2>
                    <Button asChild size="sm" className="bg-primary text-primary-foreground">
                      <Link to="/store-settings">
                        {isAr ? "تعديل في أداة التخصيص" : "Edit in Store Customizer"}
                      </Link>
                    </Button>
                  </div>
                  <dl className="divide-y divide-border">
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted-foreground">{isAr ? "العلامة" : "Brand"}</dt>
                      <dd className="font-medium">{storeConfig.identity.name[locale]}</dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted-foreground">{isAr ? "العنوان" : "Address"}</dt>
                      <dd className="font-medium">{storeConfig.business.address[locale]}</dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted-foreground">{isAr ? "الهاتف" : "Phone"}</dt>
                      <dd dir="ltr" className="font-medium">
                        {storeConfig.business.phone}
                      </dd>
                    </div>
                    <div className="flex justify-between py-2.5">
                      <dt className="text-muted-foreground">{isAr ? "العملة" : "Currency"}</dt>
                      <dd className="font-medium">{storeConfig.localization.currency}</dd>
                    </div>
                  </dl>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Add Preview Dialog */}
      <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
        <DialogContent className="max-w-md border-border bg-background">
          <DialogHeader>
            <DialogTitle>
              {isAr ? "نموذج إضافة (معاينة واجهة)" : "Create Item (UI Preview)"}
            </DialogTitle>
            <DialogDescription>
              {isAr
                ? "نموذج معاينة لإضافة سجل جديد — لا يتم الحفظ في قاعدة بيانات حالياً."
                : "Frontend preview modal — submitting will not modify persistent storage."}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <Input
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder={isAr ? "عنوان العنصر التجريبي..." : "Preview item title..."}
              className="h-11 bg-surface"
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setCreateDialogOpen(false)}>
              {isAr ? "إلغاء" : "Cancel"}
            </Button>
            <Button
              type="button"
              onClick={handlePreviewSave}
              className="bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              {isAr ? "معاينة الحفظ" : "Preview Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Preview Dialog */}
      <Dialog
        open={deleteTargetLabel !== null}
        onOpenChange={(open) => !open && setDeleteTargetLabel(null)}
      >
        <DialogContent className="max-w-md border-border bg-background">
          <DialogHeader>
            <DialogTitle>{isAr ? "تأكيد الحذف (معاينة)" : "Confirm Delete (Preview)"}</DialogTitle>
            <DialogDescription>
              {isAr
                ? `معاينة تأكيد حذف "${deleteTargetLabel ?? ""}". لن يتم حذف أي بيانات حقيقية في المرحلة الأمامية.`
                : `Preview confirmation for "${deleteTargetLabel ?? ""}". No persistent data will be deleted.`}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteTargetLabel(null)}>
              {isAr ? "تراجع" : "Cancel"}
            </Button>
            <Button type="button" variant="destructive" onClick={handlePreviewDelete}>
              {isAr ? "معاينة الحذف" : "Preview Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
