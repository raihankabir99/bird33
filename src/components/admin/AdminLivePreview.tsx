import { useState, type CSSProperties } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";
import { CATEGORIES, PRODUCTS, STORE_MEDIA, type Locale } from "@/data/catalog";
import { useStore } from "@/context/store-context";
import { BrandLogo } from "@/components/BrandLogo";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

type PreviewViewport = "desktop" | "tablet" | "mobile";

export function AdminLivePreview() {
  const { locale, storeConfig, formatPrice } = useStore();
  const isAr = locale === "ar";

  const [viewport, setViewport] = useState<PreviewViewport>("desktop");
  const [previewLocale, setPreviewLocale] = useState<Locale>(locale);

  const previewIsAr = previewLocale === "ar";
  const defaultHeroImage =
    storeConfig.presetId === "bird-specialist" ? STORE_MEDIA.heroParrot : STORE_MEDIA.heroBoutique;
  const heroImage = storeConfig.appearance.heroImageUrl.trim() || defaultHeroImage;
  const enabledCats = CATEGORIES.filter((cat) =>
    storeConfig.appearance.enabledCategories.includes(cat.id),
  );
  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const sampleProduct =
    PRODUCTS.find(
      (p) => !hiddenSet.has(p.id) && storeConfig.appearance.enabledCategories.includes(p.category),
    ) ?? PRODUCTS[0];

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
              ? "اختبر الهوية والألوان والأقسام عبر مقاسات الشاشات واللغتين."
              : "Inspect live branding, colors, typography, and layout across devices and languages."}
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
                    "inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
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
                    "h-7 cursor-pointer rounded-md px-2.5 text-xs font-medium transition-colors whitespace-nowrap",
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

      {/* Preview Canvas */}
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
          {/* Announcement Strip (Hidden on Mobile preview to mirror live storefront) */}
          {viewport !== "mobile" && (
            <div
              className="px-3 py-1.5 text-center text-[11px] font-medium text-white"
              style={{ backgroundColor: storeConfig.identity.primaryColor }}
            >
              {storeConfig.appearance.announcement[previewLocale]}
            </div>
          )}

          {/* Simulated Store Header */}
          <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
            <div className="flex min-w-0 items-center gap-2">
              <BrandLogo size="sm" />
              <span
                className={cn(
                  "truncate text-sm font-semibold",
                  storeConfig.identity.displayFont === "editorial" ? "font-display" : "font-sans",
                )}
              >
                {storeConfig.identity.name[previewLocale]}
              </span>
            </div>
            {viewport === "desktop" && (
              <div className="flex items-center gap-4 text-[11px] font-medium text-muted-foreground">
                <span>{previewIsAr ? "الرئيسية" : "Home"}</span>
                <span>{previewIsAr ? "تسوق الكل" : "Shop All"}</span>
                <span>{previewIsAr ? "الأدلة" : "Care"}</span>
                <span>{previewIsAr ? "تواصل معنا" : "Contact"}</span>
              </div>
            )}
            <span className="tabular-nums shrink-0 rounded-md border border-border bg-surface px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
              {storeConfig.localization.currency}
            </span>
          </div>

          {/* Simulated Hero */}
          <div
            className={cn(
              "grid items-center gap-4 p-4 sm:p-5",
              viewport === "desktop" ? "grid-cols-12" : "grid-cols-1",
            )}
            style={{ backgroundColor: storeConfig.identity.secondaryBgColor }}
          >
            <div className={cn("space-y-2.5", viewport === "desktop" && "col-span-7")}>
              <p
                className="text-[11px] font-semibold"
                style={{ color: storeConfig.identity.primaryColor }}
              >
                {storeConfig.appearance.heroEyebrow[previewLocale]}
              </p>
              <h4
                className={cn(
                  "text-lg font-semibold leading-tight text-foreground sm:text-xl",
                  storeConfig.identity.displayFont === "editorial" ? "font-display" : "font-sans",
                )}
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
            <div
              className={cn(
                "aspect-[16/10] overflow-hidden rounded-lg border border-border bg-card",
                viewport === "desktop" && "col-span-5",
              )}
            >
              <StoreImage
                src={heroImage}
                alt={storeConfig.identity.name[previewLocale]}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Active Categories + Sample Product Card */}
          <div className="grid gap-4 border-t border-border p-4 sm:grid-cols-12">
            {storeConfig.appearance.visibleSections.categories && (
              <div className="space-y-2 sm:col-span-7">
                <p className="text-[11px] font-semibold text-muted-foreground">
                  {previewIsAr
                    ? `الأقسام الظاهرة (${enabledCats.length})`
                    : `Visible Categories (${enabledCats.length})`}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {enabledCats.slice(0, 6).map((cat) => (
                    <span
                      key={cat.id}
                      className="rounded-md border border-border bg-surface px-2 py-1 text-[11px] font-medium text-foreground"
                    >
                      {cat.name[previewLocale]}
                    </span>
                  ))}
                  {enabledCats.length > 6 && (
                    <span className="tabular-nums px-1.5 py-1 text-[11px] text-muted-foreground">
                      +{enabledCats.length - 6}
                    </span>
                  )}
                </div>
              </div>
            )}

            {sampleProduct && (
              <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5 sm:col-span-5">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-border bg-surface">
                  <StoreImage
                    src={sampleProduct.images[0] ?? ""}
                    alt={sampleProduct.name[previewLocale]}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="truncate text-xs font-semibold text-foreground">
                    {sampleProduct.name[previewLocale]}
                  </p>
                  <div className="flex items-center gap-2 text-[11px]">
                    <span className="tabular-nums font-semibold text-foreground">
                      {formatPrice(sampleProduct.priceSar)}
                    </span>
                    <span
                      className="font-semibold"
                      style={{ color: storeConfig.identity.saleColor }}
                    >
                      {previewIsAr ? "عرض" : "Offer"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Contact Summary Strip */}
          {storeConfig.business.showContactDetails && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface/70 px-4 py-2 text-[11px] text-muted-foreground">
              <span>{storeConfig.business.city[previewLocale]}</span>
              <span dir="ltr" className="tabular-nums font-medium text-foreground">
                {storeConfig.business.phone}
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
