import { useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  ChevronRight,
  ExternalLink,
  FileText,
  Globe,
  LayoutDashboard,
  Menu,
  Package,
  Palette,
  Sliders,
  ShoppingCart,
  Users,
} from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { useStore } from "@/context/store-context";
import { BrandLogo } from "@/components/BrandLogo";
import { LocalizedLink } from "@/components/LocalizedLink";
import { AdminStoreCustomizer } from "@/components/admin/AdminStoreCustomizer";
import {
  ContentPanel,
  CustomersPanel,
  OrdersPanel,
  OverviewPanel,
  ProductsPanel,
  SystemPanel,
} from "@/components/admin/AdminCommercePanels";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export type AdminSection =
  | "overview"
  | "products"
  | "orders"
  | "customers"
  | "content"
  | "appearance"
  | "business"
  | "localization"
  | "policies"
  | "system";

const VALID_SECTIONS = new Set<AdminSection>([
  "overview",
  "products",
  "orders",
  "customers",
  "content",
  "appearance",
  "business",
  "localization",
  "policies",
  "system",
]);

function normalizeAdminSection(raw: unknown): AdminSection {
  if (typeof raw !== "string") return "overview";
  const value = raw.trim().toLowerCase();
  if (VALID_SECTIONS.has(value as AdminSection)) return value as AdminSection;
  if (value === "settings") return "business";
  if (value === "birds" || value === "categories" || value === "inventory") return "products";
  if (value === "reviews" || value === "qa" || value === "inquiries") return "customers";
  if (value === "articles" || value === "clinics") return "content";
  return "overview";
}

export const Route = createFileRoute("/admin")({
  validateSearch: (search: Record<string, unknown>): { section: AdminSection } => ({
    section: normalizeAdminSection(search["section"]),
  }),
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Admin Dashboard Preview", ar: "لوحة تحكم المتجر (معاينة)" },
      description: {
        en: "Private frontend admin preview for catalog visibility, demo orders, store appearance, localization, and policies.",
        ar: "لوحة تحكم خاصة للواجهة الأمامية لإدارة ظهور المنتجات والطلبات التجريبية والمظهر واللغة والسياسات.",
      },
      noIndex: true,
    }),
  }),
  component: AdminDashboardPage,
});

interface NavGroupItem {
  id: AdminSection;
  label: { en: string; ar: string };
  description: { en: string; ar: string };
  icon: typeof LayoutDashboard;
}

const ADMIN_NAV_GROUPS: { title: { en: string; ar: string }; items: NavGroupItem[] }[] = [
  {
    title: { en: "Operations", ar: "العمليات" },
    items: [
      {
        id: "overview",
        label: { en: "Overview", ar: "نظرة عامة" },
        description: {
          en: "Catalog summary, active categories, and recent local demo orders.",
          ar: "ملخص الكتالوج والأقسام المفعّلة وأحدث الطلبات التجريبية.",
        },
        icon: LayoutDashboard,
      },
      {
        id: "products",
        label: { en: "Product Management", ar: "إدارة المنتجات" },
        description: {
          en: "Control catalog visibility, categories, birds, inventory, and media.",
          ar: "التحكم في ظهور المنتجات والأقسام والطيور والمخزون والصور.",
        },
        icon: Package,
      },
      {
        id: "orders",
        label: { en: "Order Management", ar: "إدارة الطلبات" },
        description: {
          en: "Inspect local demo orders and preview status updates.",
          ar: "متابعة الطلبات التجريبية المحلية وتحديث حالتها للمعاينة.",
        },
        icon: ShoppingCart,
      },
      {
        id: "customers",
        label: { en: "Customer Management", ar: "إدارة العملاء" },
        description: {
          en: "Demo customer record, sample reviews, and pending inquiry queues.",
          ar: "حساب العميل التجريبي ونماذج التقييمات وصناديق الاستفسارات.",
        },
        icon: Users,
      },
      {
        id: "content",
        label: { en: "Content Management", ar: "إدارة المحتوى" },
        description: {
          en: "Manage care journal articles, species guides, and clinic discovery.",
          ar: "مقالات مجلة العناية والأدلة التفاعلية ودليل العيادات البيطرية.",
        },
        icon: BookOpen,
      },
    ],
  },
  {
    title: { en: "Store Customizer", ar: "تخصيص المتجر" },
    items: [
      {
        id: "appearance",
        label: { en: "Store Appearance", ar: "مظهر وهوية المتجر" },
        description: {
          en: "Live presets, logo, palette, hero copy, categories, and section toggles.",
          ar: "القوالب الجاهزة والشعار والألوان ونصوص الهيرو وإظهار الأقسام.",
        },
        icon: Palette,
      },
      {
        id: "business",
        label: { en: "Business Settings", ar: "بيانات النشاط والتواصل" },
        description: {
          en: "Contact visibility, phone, WhatsApp, email, address, hours, and social links.",
          ar: "إظهار التواصل والهاتف والواتساب والبريد والعنوان وساعات العمل والروابط.",
        },
        icon: Building2,
      },
      {
        id: "localization",
        label: { en: "Localization", ar: "اللغة والعملة والشحن" },
        description: {
          en: "Active languages, currency rates, VAT, and delivery fee thresholds.",
          ar: "اللغات المفعّلة والعملة والضريبة وقواعد التوصيل المجاني.",
        },
        icon: Globe,
      },
      {
        id: "policies",
        label: { en: "Policies", ar: "السياسات القانونية" },
        description: {
          en: "Edit bilingual shipping, returns, privacy, and terms page copy.",
          ar: "تحرير نصوص سياسات الشحن والاسترجاع والخصوصية وشروط الاستخدام.",
        },
        icon: FileText,
      },
    ],
  },
  {
    title: { en: "Workspace", ar: "النظام" },
    items: [
      {
        id: "system",
        label: { en: "System Settings", ar: "إعدادات النظام" },
        description: {
          en: "Config JSON export, local persistence, notification toggles, and reset.",
          ar: "تصدير الإعدادات وحالة التخزين المحلي والتنبيهات واستعادة الافتراضي.",
        },
        icon: Sliders,
      },
    ],
  },
];

const DEFAULT_ADMIN_ITEM: NavGroupItem = {
  id: "overview",
  label: { en: "Overview", ar: "نظرة عامة" },
  description: {
    en: "Catalog summary, active categories, and recent local demo orders.",
    ar: "ملخص الكتالوج والأقسام المفعّلة وأحدث الطلبات التجريبية.",
  },
  icon: LayoutDashboard,
};

const ALL_ADMIN_ITEMS = ADMIN_NAV_GROUPS.flatMap((g) => g.items);

function AdminDashboardPage() {
  const { section } = Route.useSearch();
  const navigate = useNavigate();
  const { locale, isRtl, toggleLocale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const canToggleLang = storeConfig.localization.enabledLanguages.length > 1;

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [simulateLoading, setSimulateLoading] = useState(false);
  const [simulateEmpty, setSimulateEmpty] = useState(false);

  const activeItem = ALL_ADMIN_ITEMS.find((i) => i.id === section) ?? DEFAULT_ADMIN_ITEM;

  const handleNavigateSection = (next: string) => {
    const normalized = normalizeAdminSection(next);
    setSidebarOpen(false);
    setSimulateLoading(false);
    setSimulateEmpty(false);
    void navigate({
      to: "/admin",
      search: { section: normalized },
    });
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col justify-between">
      <div>
        {!isMobile && (
          <div className="flex items-center gap-2.5 border-b border-border px-4 py-4">
            <BrandLogo size="sm" />
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-foreground">
                {storeConfig.identity.name[locale]}
              </p>
              <p className="text-[11px] font-medium text-muted-foreground">
                {isAr ? "معاينة لوحة الإدارة" : "Admin Workspace"}
              </p>
            </div>
          </div>
        )}

        <nav aria-label={isAr ? "أقسام لوحة الإدارة" : "Admin sections"} className="space-y-5 p-3">
          {ADMIN_NAV_GROUPS.map((group) => (
            <div key={group.title.en} className="space-y-1">
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {group.title[locale]}
              </p>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = section === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={active ? "page" : undefined}
                    onClick={() => handleNavigateSection(item.id)}
                    className={cn(
                      "flex min-h-10 w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                      active
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:bg-surface hover:text-foreground",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label[locale]}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-border p-3">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-10 w-full justify-between bg-background text-xs"
        >
          <LocalizedLink to="/">
            <span>{isAr ? "فتح واجهة المتجر" : "View Storefront"}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </LocalizedLink>
        </Button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface/40 lg:flex">
      {/* Desktop Sticky Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[260px] shrink-0 overflow-y-auto border-e border-border bg-card lg:flex lg:flex-col">
        {renderSidebarContent(false)}
      </aside>

      {/* Mobile Navigation Drawer */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent side={isRtl ? "right" : "left"} className="flex w-72 flex-col p-0">
          <SheetHeader className="border-b border-border px-4 py-3.5 text-start">
            <SheetTitle className="flex items-center gap-2.5">
              <BrandLogo size="sm" />
              <span className="truncate font-display text-base">
                {storeConfig.identity.name[locale]}
              </span>
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 overflow-y-auto">{renderSidebarContent(true)}</div>
        </SheetContent>
      </Sheet>

      {/* Main SaaS Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-xs">
          <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2.5">
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => setSidebarOpen(true)}
                aria-label={isAr ? "فتح قائمة الإدارة" : "Open admin menu"}
                className="h-9 w-9 shrink-0 lg:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </Button>

              <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
                <span className="hidden sm:inline">{isAr ? "الإدارة" : "Admin"}</span>
                <ChevronRight
                  className="hidden h-3.5 w-3.5 shrink-0 rtl:rotate-180 sm:inline"
                  aria-hidden="true"
                />
                <span className="truncate font-semibold text-foreground">
                  {activeItem.label[locale]}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <span className="hidden text-xs font-medium text-muted-foreground md:inline">
                {isAr ? "معاينة واجهة · بدون خادم متصل" : "Frontend Preview · No Auth Connected"}
              </span>

              {canToggleLang && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={toggleLocale}
                  aria-label={isAr ? "Switch to English" : "التبديل إلى العربية"}
                  className="h-9 px-3 text-xs whitespace-nowrap"
                >
                  {isAr ? "EN" : "عربي"}
                </Button>
              )}

              <Button
                asChild
                variant="outline"
                size="sm"
                className="h-9 gap-1.5 text-xs whitespace-nowrap"
              >
                <LocalizedLink to="/">
                  <span className="hidden sm:inline">
                    {isAr ? "عرض المتجر" : "View Storefront"}
                  </span>
                  <span className="sm:hidden">{isAr ? "المتجر" : "Store"}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </LocalizedLink>
              </Button>
            </div>
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 sm:p-6 lg:p-8"
        >
          {/* Workspace Section Heading & UI State Preview Controls */}
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-5 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {activeItem.label[locale]}
              </h1>
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                {activeItem.description[locale]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={simulateLoading}
                onClick={() => {
                  setSimulateEmpty(false);
                  setSimulateLoading((prev) => !prev);
                }}
                className={cn("h-9 text-xs", simulateLoading && "border-primary text-primary")}
              >
                {isAr ? "حالة التحميل" : "Skeleton State"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={simulateEmpty}
                onClick={() => {
                  setSimulateLoading(false);
                  setSimulateEmpty((prev) => !prev);
                }}
                className={cn("h-9 text-xs", simulateEmpty && "border-primary text-primary")}
              >
                {isAr ? "حالة فارغة" : "Empty State"}
              </Button>
            </div>
          </div>

          {simulateLoading ? (
            <div className="space-y-4 rounded-xl border border-border bg-card p-6">
              <Skeleton className="h-7 w-56" />
              <div className="grid gap-4 sm:grid-cols-3">
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
                <Skeleton className="h-24 w-full" />
              </div>
              <Skeleton className="h-56 w-full" />
            </div>
          ) : simulateEmpty ? (
            <div className="rounded-xl border border-border bg-card px-4 py-16 text-center">
              <p className="text-base font-semibold text-foreground">
                {isAr ? "لا توجد سجلات في هذه المعاينة" : "No records in empty-state preview"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {isAr
                  ? "اضغط على «حالة فارغة» مجدداً للعودة إلى محتوى القسم."
                  : "Toggle Empty State off above to return to the active workspace view."}
              </p>
            </div>
          ) : (
            <>
              {section === "overview" && (
                <OverviewPanel onNavigateSection={handleNavigateSection} />
              )}
              {section === "products" && <ProductsPanel />}
              {section === "orders" && <OrdersPanel onNavigateSection={handleNavigateSection} />}
              {section === "customers" && <CustomersPanel />}
              {section === "content" && <ContentPanel onNavigateSection={handleNavigateSection} />}
              {section === "appearance" && <AdminStoreCustomizer mode="appearance" />}
              {section === "business" && <AdminStoreCustomizer mode="business" />}
              {section === "localization" && <AdminStoreCustomizer mode="localization" />}
              {section === "policies" && <AdminStoreCustomizer mode="policies" />}
              {section === "system" && <SystemPanel />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
