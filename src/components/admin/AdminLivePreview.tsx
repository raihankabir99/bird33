import { useState, type CSSProperties } from "react";
import {
  BookOpen,
  CheckCircle2,
  Mail,
  Menu,
  Monitor,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Tablet,
  Truck,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, SAMPLE_BRANDS, STORE_MEDIA, type Locale } from "@/data/catalog";
import { resolveOrderedCategories, resolveSectionOrder } from "@/config/store-config";
import { formatCurrencyAmount } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { BrandLogo } from "@/components/BrandLogo";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

type PreviewViewport = "desktop" | "tablet" | "mobile";

export function AdminLivePreview() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";

  const [viewport, setViewport] = useState<PreviewViewport>("desktop");
  const [previewLocale, setPreviewLocale] = useState<Locale>(locale);

  const previewIsAr = previewLocale === "ar";
  const defaultHeroImage =
    storeConfig.presetId === "bird-specialist" ? STORE_MEDIA.heroParrot : STORE_MEDIA.heroBoutique;
  const heroImage = storeConfig.appearance.heroImageUrl.trim() || defaultHeroImage;

  const enabledCats = resolveOrderedCategories(
    CATEGORIES,
    storeConfig.appearance.categoryOrder,
    storeConfig.appearance.enabledCategories,
    storeConfig.appearance.categoryImages,
  );
  const orderedSections = resolveSectionOrder(storeConfig.appearance.sectionOrder);
  const { visibleSections } = storeConfig.appearance;

  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const sampleProduct =
    PRODUCTS.find(
      (p) => !hiddenSet.has(p.id) && storeConfig.appearance.enabledCategories.includes(p.category),
    ) ?? PRODUCTS[0];

  const hasBirds = enabledCats.some((c) => c.id === "birds");

  const previewVars: CSSProperties = {
    ["--primary" as string]: storeConfig.identity.primaryColor,
    ["--surface" as string]: storeConfig.identity.secondaryBgColor,
    ["--accent-gold" as string]: storeConfig.identity.accentColor,
    ["--sale" as string]: storeConfig.identity.saleColor,
  };

  const viewports: { id: PreviewViewport; label: string; Icon: typeof Monitor }[] = [
    { id: "desktop", label: isAr ? "سطح المكتب" : "Desktop", Icon: Monitor },
    { id: "tablet", label: isAr ? "تابلت" : "Tablet", Icon: Tablet },
    { id: "mobile", label: isAr ? "جوال" : "Mobile", Icon: Smartphone },
  ];

  const brandName = storeConfig.identity.name[previewLocale];
  const fontClass = storeConfig.identity.displayFont === "editorial" ? "font-display" : "font-sans";
  const isDesktop = viewport === "desktop";

  return (
    <section
      aria-label={isAr ? "معاينة المتجر المباشرة" : "Live Storefront Preview"}
      className="space-y-4 rounded-xl border border-border bg-card p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            {isAr ? "معاينة فورية لواجهة المتجر" : "Live Storefront Preview"}
          </h3>
          <p className="text-xs text-muted-foreground">
            {isAr
              ? "اختبر الهوية والألوان وترتيب الأقسام والتذييل عبر مقاسات الشاشات واللغتين."
              : "Inspect live branding, palette, ordered categories & sections, and footer across devices and languages."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Viewport Switcher */}
          <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
            {viewports.map(({ id, label, Icon }) => {
              const active = viewport === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setViewport(id)}
                  className={cn(
                    "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-background text-foreground shadow-2xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              );
            })}
          </div>

          {/* Language Preview Switcher */}
          <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface p-1">
            {(["ar", "en"] as Locale[]).map((lang) => {
              const active = previewLocale === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setPreviewLocale(lang)}
                  className={cn(
                    "h-9 cursor-pointer rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {lang === "ar" ? "AR (RTL)" : "EN (LTR)"}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Preview Canvas (scoped preview DOM mirrors public routes without portal/fixed-header conflicts) */}
      <div className="overflow-x-auto rounded-xl border border-border bg-surface/60 p-3 sm:p-5">
        <div
          dir={previewIsAr ? "rtl" : "ltr"}
          style={previewVars}
          className={cn(
            "mx-auto overflow-hidden rounded-xl border border-border bg-background text-foreground shadow-xs transition-[max-width] duration-200",
            viewport === "desktop" && "w-full",
            viewport === "tablet" && "max-w-[660px]",
            viewport === "mobile" && "max-w-[360px]",
          )}
        >
          {/* Announcement Strip (Hidden below desktop to mirror SiteHeader.tsx lg:block) */}
          {isDesktop && (
            <div
              className="px-3 py-1.5 text-center text-[11px] font-medium text-white"
              style={{ backgroundColor: storeConfig.identity.primaryColor }}
            >
              {storeConfig.appearance.announcement[previewLocale]}
            </div>
          )}

          {/* Simulated Store Header */}
          <div className="flex items-center justify-between gap-2.5 border-b border-border px-3.5 py-2.5 sm:px-4">
            <div className="flex min-w-0 items-center gap-2">
              {!isDesktop && (
                <Menu className="h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
              )}
              <BrandLogo size="sm" />
              <span className={cn("truncate text-sm font-semibold", fontClass)}>{brandName}</span>
            </div>

            {isDesktop && (
              <div className="flex items-center gap-3.5 text-[11px] font-medium text-muted-foreground">
                <span>{previewIsAr ? "الرئيسية" : "Home"}</span>
                <span>{previewIsAr ? "تسوق الكل" : "Shop All"}</span>
                {hasBirds && <span>{previewIsAr ? "الطيور" : "Birds"}</span>}
                <span>{previewIsAr ? "مركز العناية" : "Care Hub"}</span>
                <span>{previewIsAr ? "تواصل" : "Contact"}</span>
              </div>
            )}

            <div className="flex shrink-0 items-center gap-2 text-muted-foreground">
              <span className="tabular-nums rounded-md border border-border bg-surface px-1.5 py-0.5 text-[10px] font-medium">
                {storeConfig.localization.currency}
              </span>
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </div>

          {/* Simulated Hero: Split on Desktop, Full-bleed dark scrim on Mobile/Tablet (mirrors index.tsx) */}
          {isDesktop ? (
            <div
              className="grid grid-cols-12 items-center gap-4 p-5"
              style={{ backgroundColor: storeConfig.identity.secondaryBgColor }}
            >
              <div className="col-span-7 space-y-2.5">
                <p
                  className="text-[11px] font-semibold"
                  style={{ color: storeConfig.identity.primaryColor }}
                >
                  {storeConfig.appearance.heroEyebrow[previewLocale]}
                </p>
                <h4
                  className={cn("text-xl font-semibold leading-tight text-foreground", fontClass)}
                >
                  {storeConfig.appearance.heroTitle[previewLocale]}
                </h4>
                <p className="line-clamp-2 text-xs text-muted-foreground">
                  {storeConfig.appearance.heroSubtitle[previewLocale]}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <span
                    className="inline-flex h-8 items-center rounded-md px-3 text-xs font-medium text-white"
                    style={{ backgroundColor: storeConfig.identity.primaryColor }}
                  >
                    {storeConfig.appearance.heroPrimaryCta[previewLocale]}
                  </span>
                  <span className="inline-flex h-8 items-center rounded-md border border-border bg-background px-3 text-xs font-medium text-foreground">
                    {storeConfig.appearance.heroSecondaryCta[previewLocale]}
                  </span>
                </div>
              </div>
              <div className="col-span-5 aspect-[4/3.4] overflow-hidden rounded-lg border border-border bg-card">
                <StoreImage
                  src={heroImage}
                  alt={brandName}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : (
            <div className="relative overflow-hidden bg-foreground">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${heroImage})` }}
                aria-hidden="true"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />
              </div>
              <div className="relative z-10 space-y-2.5 p-4 text-start sm:p-5">
                <p
                  className="text-[11px] font-semibold"
                  style={{ color: storeConfig.identity.accentColor }}
                >
                  {storeConfig.appearance.heroEyebrow[previewLocale]}
                </p>
                <h4 className={cn("text-lg font-semibold leading-tight text-white", fontClass)}>
                  {storeConfig.appearance.heroTitle[previewLocale]}
                </h4>
                <p className="line-clamp-2 text-xs text-white/90">
                  {storeConfig.appearance.heroSubtitle[previewLocale]}
                </p>
                <div className="flex flex-col gap-2 pt-1 sm:flex-row">
                  <span
                    className="inline-flex h-8 items-center justify-center rounded-md px-3 text-xs font-medium text-white"
                    style={{ backgroundColor: storeConfig.identity.primaryColor }}
                  >
                    {storeConfig.appearance.heroPrimaryCta[previewLocale]}
                  </span>
                  <span className="inline-flex h-8 items-center justify-center rounded-md border border-white/75 bg-background px-3 text-xs font-medium text-foreground">
                    {storeConfig.appearance.heroSecondaryCta[previewLocale]}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* All 9 Ordered Homepage Sections Preview */}
          <div className="divide-y divide-border border-t border-border">
            {orderedSections.map((secKey) => {
              if (!visibleSections[secKey]) return null;

              if (secKey === "categories") {
                return (
                  <div key="categories" className="space-y-2.5 p-4">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-semibold text-foreground">
                        {previewIsAr
                          ? `الأقسام الظاهرة (${enabledCats.length})`
                          : `Visible Categories (${enabledCats.length})`}
                      </span>
                      <span style={{ color: storeConfig.identity.primaryColor }}>
                        {previewIsAr ? "عرض الكل" : "View all"}
                      </span>
                    </div>
                    <div
                      className={cn(
                        "grid gap-2",
                        viewport === "mobile"
                          ? "grid-cols-3"
                          : viewport === "tablet"
                            ? "grid-cols-4"
                            : "grid-cols-6",
                      )}
                    >
                      {enabledCats.slice(0, 6).map((cat) => (
                        <div
                          key={cat.id}
                          className="overflow-hidden rounded-md border border-border bg-card"
                        >
                          <div className="aspect-[4/3] bg-surface">
                            <StoreImage
                              src={cat.image}
                              alt={cat.name[previewLocale]}
                              className="h-full w-full object-cover"
                            />
                          </div>
                          <p className="truncate px-1.5 py-1 text-[10px] font-medium text-foreground">
                            {cat.name[previewLocale]}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (secKey === "collection" && sampleProduct) {
                return (
                  <div
                    key="collection"
                    className="flex items-center justify-between gap-3 bg-surface/40 p-4"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border bg-card">
                        <StoreImage
                          src={sampleProduct.images[0] ?? ""}
                          alt={sampleProduct.name[previewLocale]}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 space-y-0.5">
                        <p className="truncate text-xs font-semibold text-foreground">
                          {sampleProduct.name[previewLocale]}
                        </p>
                        <div className="flex items-center gap-2 text-[11px]">
                          <span className="tabular-nums font-semibold text-foreground">
                            {formatCurrencyAmount(
                              sampleProduct.priceSar,
                              previewLocale,
                              storeConfig.localization.currency,
                            )}
                          </span>
                          {sampleProduct.compareAtSar && (
                            <span className="tabular-nums text-muted-foreground line-through">
                              {formatCurrencyAmount(
                                sampleProduct.compareAtSar,
                                previewLocale,
                                storeConfig.localization.currency,
                              )}
                            </span>
                          )}
                          <span
                            className="font-semibold"
                            style={{ color: storeConfig.identity.saleColor }}
                          >
                            {previewIsAr ? "عرض" : "Offer"}
                          </span>
                        </div>
                      </div>
                    </div>
                    <span className="shrink-0 rounded-md border border-border bg-background px-2 py-1 text-[10px] font-medium text-muted-foreground">
                      {previewIsAr ? "التشكيلة المختارة" : "Collection"}
                    </span>
                  </div>
                );
              }

              if (secKey === "brands") {
                return (
                  <div key="brands" className="space-y-2 p-4">
                    <p className="text-[11px] font-semibold text-foreground">
                      {previewIsAr ? "علامات مقترحة (عرض تجريبي)" : "Sample Brands (Demo Preview)"}
                    </p>
                    <div
                      className={cn(
                        "grid gap-2",
                        viewport === "mobile" ? "grid-cols-2" : "grid-cols-4",
                      )}
                    >
                      {SAMPLE_BRANDS.slice(0, 4).map((b) => (
                        <div
                          key={b.id}
                          className="truncate rounded-md border border-border bg-surface/50 px-2.5 py-1.5 text-center text-[10px] font-medium text-foreground"
                        >
                          {b.name}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              }

              if (secKey === "careGuides") {
                return (
                  <div key="careGuides" className="flex items-center justify-between gap-3 p-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-foreground">
                          {previewIsAr ? "أدلة العناية والتربية" : "Pet Care & Guides Hub"}
                        </p>
                        <p className="truncate text-[10px] text-muted-foreground">
                          {previewIsAr
                            ? "الأنواع · التغذية · المقاسات · مجلة العناية"
                            : "Species · Nutrition · Habitat Sizing · Journal"}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 text-[10px] font-medium text-primary">
                      {previewIsAr ? "٤ أدلة" : "4 Guides"}
                    </span>
                  </div>
                );
              }

              if (secKey === "benefits") {
                return (
                  <div
                    key="benefits"
                    className={cn(
                      "grid gap-2 p-4 text-[10px]",
                      viewport === "mobile" ? "grid-cols-1" : "grid-cols-3",
                    )}
                  >
                    {[
                      {
                        Icon: ShieldCheck,
                        label: previewIsAr ? "جودة مختارة" : "Quality Curated",
                      },
                      {
                        Icon: Truck,
                        label: previewIsAr ? "قواعد توصيل واضحة" : "Clear Delivery Rules",
                      },
                      {
                        Icon: CheckCircle2,
                        label: previewIsAr ? "إرشاد ومساعدة" : "Care Guidance",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-1.5 rounded-md border border-border bg-surface/40 px-2.5 py-1.5 font-medium text-foreground"
                      >
                        <item.Icon
                          className="h-3.5 w-3.5 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.label}</span>
                      </div>
                    ))}
                  </div>
                );
              }

              if (secKey === "about") {
                return (
                  <div
                    key="about"
                    className="flex items-center justify-between gap-3 px-4 py-3 text-[11px]"
                    style={{ backgroundColor: storeConfig.identity.secondaryBgColor }}
                  >
                    <div className="min-w-0">
                      <p className={cn("truncate font-semibold text-foreground", fontClass)}>
                        {brandName}
                      </p>
                      <p className="truncate text-muted-foreground">
                        {storeConfig.identity.tagline[previewLocale]}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] font-medium text-muted-foreground">
                      {previewIsAr ? "نبذة المتجر" : "About"}
                    </span>
                  </div>
                );
              }

              if (secKey === "reviews") {
                return (
                  <div key="reviews" className="flex items-center justify-between gap-3 p-4">
                    <div className="flex items-center gap-2 text-[11px]">
                      <Star
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: storeConfig.identity.accentColor }}
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-foreground">
                        {previewIsAr ? "آراء العملاء" : "Customer Feedback"}
                      </span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">
                      {previewIsAr ? "قسم معاينة تجريبي" : "Sample Preview Strip"}
                    </span>
                  </div>
                );
              }

              if (secKey === "newsletter") {
                return (
                  <div key="newsletter" className="flex items-center justify-between gap-3 p-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="truncate text-[11px] font-semibold text-foreground">
                        {previewIsAr ? "النشرة البريدية للمتجر" : "Store Newsletter"}
                      </span>
                    </div>
                    <span
                      className="shrink-0 rounded-md px-2.5 py-1 text-[10px] font-medium text-white"
                      style={{ backgroundColor: storeConfig.identity.primaryColor }}
                    >
                      {previewIsAr ? "اشتراك" : "Subscribe"}
                    </span>
                  </div>
                );
              }

              if (secKey === "contact" && storeConfig.business.showContactDetails) {
                return (
                  <div
                    key="contact"
                    className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-[11px] text-muted-foreground"
                  >
                    <span>{storeConfig.business.city[previewLocale]}</span>
                    <span dir="ltr" className="tabular-nums font-medium text-foreground">
                      {storeConfig.business.phone}
                    </span>
                  </div>
                );
              }

              return null;
            })}
          </div>

          {/* Simulated 4-Column Store Footer matching SiteFooter */}
          <div
            className="border-t border-border p-4 text-[11px]"
            style={{ backgroundColor: storeConfig.identity.secondaryBgColor }}
          >
            <div
              className={cn(
                "grid gap-4",
                viewport === "desktop"
                  ? "grid-cols-4"
                  : viewport === "tablet"
                    ? "grid-cols-2"
                    : "grid-cols-1",
              )}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <BrandLogo size="sm" />
                  <span className={cn("font-semibold text-foreground", fontClass)}>
                    {brandName}
                  </span>
                </div>
                <p className="line-clamp-2 text-[10px] text-muted-foreground">
                  {storeConfig.identity.tagline[previewLocale]}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-foreground">{previewIsAr ? "التسوق" : "Shop"}</p>
                <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[10px] text-muted-foreground">
                  {enabledCats.slice(0, 3).map((cat) => (
                    <span key={cat.id}>{cat.name[previewLocale]}</span>
                  ))}
                </div>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-foreground">
                  {previewIsAr ? "السياسات" : "Policies"}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {previewIsAr ? "الشحن · الاسترجاع · الخصوصية" : "Shipping · Returns · Privacy"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-foreground">
                  {previewIsAr ? "معلومات المتجر" : "Store Info"}
                </p>
                {storeConfig.business.showContactDetails ? (
                  <div className="space-y-0.5 text-[10px] text-muted-foreground">
                    <p className="truncate">{storeConfig.business.city[previewLocale]}</p>
                    <p dir="ltr" className="tabular-nums font-medium text-foreground">
                      {storeConfig.business.phone}
                    </p>
                  </div>
                ) : (
                  <p className="text-[10px] text-muted-foreground">
                    {previewIsAr ? "التواصل مخفي من الإعدادات" : "Contact details hidden"}
                  </p>
                )}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2.5 text-[10px] text-muted-foreground">
              <span>© 2026 {brandName}</span>
              <span>{previewIsAr ? "معاينة محلية للواجهة" : "Frontend Store Preview"}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
