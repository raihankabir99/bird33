import { useState, type ChangeEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bird,
  Building2,
  Check,
  FileText,
  Globe,
  Info,
  LayoutGrid,
  Leaf,
  Palette,
  PawPrint,
  RotateCcw,
  Sparkles,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND_COLOR_SWATCHES,
  OFFICIAL_BRAND_LOGO,
  STORE_PRESETS,
  type CurrencyCode,
  type StoreConfig,
} from "@/config/store-config";
import { CATEGORIES, type CategoryId } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/store-settings")({
  head: () => ({
    meta: [
      { title: "Store Customizer — Nestia" },
      {
        name: "description",
        content:
          "Customize store branding, colors, pet categories, contact details, localization, currency, and policies live in your browser.",
      },
      { property: "og:title", content: "Store Customizer — Nestia" },
      {
        property: "og:description",
        content: "Interactive white-label configuration studio for prospective pet store demos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: StoreSettingsPage,
});

type SettingsTab = "branding" | "business" | "appearance" | "localization" | "policies";

function StoreSettingsPage() {
  const { locale, setLocale, storeConfig, updateStoreConfig, applyStorePreset, resetStoreConfig } =
    useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [activeTab, setActiveTab] = useState<SettingsTab>("branding");

  const tabs: { id: SettingsTab; label: string; icon: typeof Palette }[] = [
    { id: "branding", label: isAr ? "الهوية والألوان" : "Store Branding", icon: Palette },
    { id: "business", label: isAr ? "بيانات النشاط" : "Business Info", icon: Building2 },
    {
      id: "appearance",
      label: isAr ? "المظهر والأقسام" : "Appearance & Categories",
      icon: LayoutGrid,
    },
    { id: "localization", label: isAr ? "اللغة والعملة" : "Language & Currency", icon: Globe },
    { id: "policies", label: isAr ? "السياسات" : "Policies", icon: FileText },
  ];

  const handleToggleCategory = (catId: CategoryId) => {
    const current = storeConfig.appearance.enabledCategories;
    const exists = current.includes(catId);
    if (exists && current.length <= 1) {
      toast.info(
        isAr
          ? "يجب إبقاء قسم واحد على الأقل مفعّلاً في المتجر."
          : "Keep at least one category enabled.",
      );
      return;
    }
    const next = exists ? current.filter((id) => id !== catId) : [...current, catId];
    updateStoreConfig((prev) => ({
      ...prev,
      appearance: { ...prev.appearance, enabledCategories: next },
    }));
  };

  const handleLogoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (file.size > 1_500_000) {
      toast.info(
        isAr ? "يرجى اختيار صورة أقل من 1.5 ميجابايت." : "Please select an image under 1.5 MB.",
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      if (!result) return;
      updateStoreConfig((prev) => ({
        ...prev,
        identity: { ...prev.identity, logoMode: "image", logoImageUrl: result },
      }));
      toast.success(isAr ? "تمت معاينة الشعار محلياً في المتصفح." : "Logo preview applied locally.");
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="container-store py-8 lg:py-12">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "أداة تخصيص المتجر" : "Store Customizer" },
        ]}
      />

      {/* Page Header & Reset Controls */}
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {isAr ? "قالب متجر قابل لإعادة التسمية (White-Label)" : "White-Label Storefront Studio"}
          </p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {isAr ? "تخصيص المتجر للعميل" : "Client Storefront Customizer"}
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {isAr
              ? "عدّل الاسم التجاري والألوان والأقسام المفعّلة ومعلومات التواصل والسياسات لتجهيز عرض فوري لأي نشاط حيوانات أليفة."
              : "Tailor store branding, colors, active pet categories, business info, and policies live to preview the storefront for any pet business."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button type="button" variant="outline" onClick={resetStoreConfig} className="h-10 gap-2">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{isAr ? "استعادة الافتراضي" : "Reset Default"}</span>
          </Button>
          <Button
            asChild
            className="h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/">{isAr ? "معاينة الواجهة" : "View Storefront"}</Link>
          </Button>
        </div>
      </header>

      {/* Honest Frontend-Only Persistence Banner */}
      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-primary/25 bg-surface px-4 py-3 text-xs sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-foreground">
          {isAr
            ? "تُحفظ جميع التعديلات تلقائياً داخل متصفحك فقط (localStorage) لأغراض العرض التجريبي دون إرسال بيانات لأي خادم."
            : "All edits save automatically in your local browser storage for live demonstration only — no backend database or user data transmission is connected."}
        </p>
      </div>

      {/* Quick Business Presets */}
      <section className="mt-6 space-y-3">
        <h2 className="text-sm font-semibold text-foreground">
          {isAr ? "قوالب جاهزة حسب نوع النشاط" : "Quick Client Business Presets"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_PRESETS.map((preset) => {
            const active = storeConfig.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => applyStorePreset(preset.id)}
                className={cn(
                  "flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-start transition-colors",
                  active
                    ? "border-primary bg-surface ring-1 ring-primary"
                    : "border-border bg-card hover:bg-surface/70",
                )}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-foreground">
                      {preset.label[locale]}
                    </span>
                    {active && (
                      <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    )}
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {preset.description[locale]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Preview Bar */}
      <section className="mt-6 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="lg" />
            <div>
              <p className="font-display text-lg font-semibold text-foreground">
                {storeConfig.identity.name[locale]}
              </p>
              <p className="text-xs text-muted-foreground">
                {storeConfig.identity.tagline[locale]}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <span
                className="h-4 w-4 rounded-full border border-border"
                style={{ backgroundColor: storeConfig.identity.primaryColor }}
              />
              <span dir="ltr" className="font-mono">
                {storeConfig.identity.primaryColor}
              </span>
            </div>
            <span>·</span>
            <span className="tabular-nums">
              {storeConfig.appearance.enabledCategories.length}{" "}
              {isAr ? "أقسام مفعّلة" : "active categories"}
            </span>
            <span>·</span>
            <span className="font-medium text-foreground">{storeConfig.localization.currency}</span>
          </div>
        </div>
      </section>

      {/* Tabs & Form Panels */}
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
        <nav
          aria-label={isAr ? "أقسام التخصيص" : "Customization sections"}
          className="flex flex-row gap-1.5 overflow-x-auto rounded-2xl border border-border bg-card p-2 lg:col-span-3 lg:flex-col"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-xl px-3.5 text-sm font-medium transition-colors whitespace-nowrap",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-surface hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-7 lg:col-span-9">
          {/* TAB 1: BRANDING */}
          {activeTab === "branding" && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {isAr ? "هوية المتجر والشعار والألوان" : "Store Identity, Logo & Colors"}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isAr
                    ? "يتم تحديث الترويسة والتذييل وبطاقات الهوية فوراً في كل صفحات المتجر."
                    : "Updates reflect immediately across the header, footer, hero, and buttons."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="brand-name-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "اسم المتجر (بالعربية)" : "Store Name (Arabic)"}
                  </label>
                  <Input
                    id="brand-name-ar"
                    dir="rtl"
                    value={storeConfig.identity.name.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        identity: {
                          ...prev.identity,
                          name: { ...prev.identity.name, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="brand-name-en" className="text-xs font-medium text-foreground">
                    {isAr ? "اسم المتجر (بالإنجليزية)" : "Store Name (English)"}
                  </label>
                  <Input
                    id="brand-name-en"
                    dir="ltr"
                    value={storeConfig.identity.name.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        identity: {
                          ...prev.identity,
                          name: { ...prev.identity.name, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="tagline-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "الشعار اللفظي (بالعربية)" : "Tagline (Arabic)"}
                  </label>
                  <Input
                    id="tagline-ar"
                    dir="rtl"
                    value={storeConfig.identity.tagline.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        identity: {
                          ...prev.identity,
                          tagline: { ...prev.identity.tagline, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="tagline-en" className="text-xs font-medium text-foreground">
                    {isAr ? "الشعار اللفظي (بالإنجليزية)" : "Tagline (English)"}
                  </label>
                  <Input
                    id="tagline-en"
                    dir="ltr"
                    value={storeConfig.identity.tagline.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        identity: {
                          ...prev.identity,
                          tagline: { ...prev.identity.tagline, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              {/* Logo Mark + Official & Custom Upload */}
              <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-foreground">
                    {isAr ? "شعار المتجر الرسمي أو المخصص" : "Official & Custom Brand Logo"}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground hover:bg-surface-strong">
                      <Upload className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span>{isAr ? "رفع شعار مخصص" : "Upload Custom Logo"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="sr-only"
                      />
                    </label>
                    {(storeConfig.identity.logoMode === "icon" ||
                      storeConfig.identity.logoImageUrl !== OFFICIAL_BRAND_LOGO) && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            identity: {
                              ...prev.identity,
                              logoMode: "image",
                              logoImageUrl: OFFICIAL_BRAND_LOGO,
                            },
                          }))
                        }
                      >
                        {isAr ? "استعادة الشعار الرسمي" : "Use Official Logo"}
                      </Button>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-foreground">
                    {isAr
                      ? "أو اختر أيقونة مبسطة (اختياري)"
                      : "Or Use Minimal Icon Mark (Optional)"}
                  </p>
                  <div className="grid grid-cols-4 gap-2">
                    {(
                      [
                        { id: "paw", label: isAr ? "أليف" : "Paw", Icon: PawPrint },
                        { id: "bird", label: isAr ? "طيور" : "Bird", Icon: Bird },
                        { id: "leaf", label: isAr ? "نباتي" : "Leaf", Icon: Leaf },
                        { id: "spark", label: isAr ? "فاخر" : "Spark", Icon: Sparkles },
                      ] as const
                    ).map(({ id, label, Icon }) => {
                      const activeIcon =
                        storeConfig.identity.logoMode === "icon" &&
                        storeConfig.identity.logoMark === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={activeIcon}
                          onClick={() =>
                            updateStoreConfig((prev) => ({
                              ...prev,
                              identity: { ...prev.identity, logoMode: "icon", logoMark: id },
                            }))
                          }
                          className={cn(
                            "flex h-16 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border text-xs transition-colors",
                            activeIcon
                              ? "border-primary bg-surface font-semibold text-primary"
                              : "border-border bg-background text-muted-foreground hover:bg-surface",
                          )}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Brand Color Swatches */}
              <div className="space-y-3 border-t border-border pt-6">
                <p className="text-xs font-medium text-foreground">
                  {isAr ? "اللون الرئيسي للعلامة التجارية" : "Primary Brand Color"}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {BRAND_COLOR_SWATCHES.map((swatch) => {
                    const selected =
                      storeConfig.identity.primaryColor.toLowerCase() === swatch.hex.toLowerCase();
                    return (
                      <button
                        key={swatch.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            identity: { ...prev.identity, primaryColor: swatch.hex },
                          }))
                        }
                        className={cn(
                          "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3 text-xs transition-colors",
                          selected
                            ? "border-primary bg-surface font-semibold text-foreground"
                            : "border-border bg-background text-muted-foreground hover:bg-surface",
                        )}
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-border"
                          style={{ backgroundColor: swatch.hex }}
                        />
                        <span>{swatch.name[locale]}</span>
                      </button>
                    );
                  })}

                  <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-background px-3 text-xs text-muted-foreground">
                    <span>{isAr ? "مخصص:" : "Custom:"}</span>
                    <input
                      type="color"
                      value={storeConfig.identity.primaryColor}
                      onChange={(e) =>
                        updateStoreConfig((prev) => ({
                          ...prev,
                          identity: { ...prev.identity, primaryColor: e.target.value },
                        }))
                      }
                      className="h-6 w-7 cursor-pointer border-0 bg-transparent p-0"
                      aria-label={isAr ? "اختيار لون مخصص" : "Custom primary color"}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: BUSINESS INFO */}
          {activeTab === "business" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {isAr ? "بيانات المتجر والتواصل" : "Store Business & Contact Details"}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {isAr
                      ? "تظهر هذه البيانات في التذييل وصفحة تواصل معنا وزر الواتساب."
                      : "Shown in the footer, Contact page, and WhatsApp product inquiries."}
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={storeConfig.business.showContactDetails}
                  onClick={() =>
                    updateStoreConfig((prev) => ({
                      ...prev,
                      business: {
                        ...prev.business,
                        showContactDetails: !prev.business.showContactDetails,
                      },
                    }))
                  }
                  className={cn(
                    "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors",
                    storeConfig.business.showContactDetails
                      ? "border-primary bg-surface text-foreground"
                      : "border-border bg-background text-muted-foreground",
                  )}
                >
                  <span
                    className={cn(
                      "h-2.5 w-2.5 rounded-full",
                      storeConfig.business.showContactDetails
                        ? "bg-primary"
                        : "bg-muted-foreground/40",
                    )}
                  />
                  <span>
                    {storeConfig.business.showContactDetails
                      ? isAr
                        ? "بيانات التواصل ظاهرة"
                        : "Contact Details Visible"
                      : isAr
                        ? "بيانات التواصل مخفية"
                        : "Contact Details Hidden"}
                  </span>
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label htmlFor="biz-phone" className="text-xs font-medium text-foreground">
                    {isAr ? "رقم الهاتف" : "Phone Number"}
                  </label>
                  <Input
                    id="biz-phone"
                    dir="ltr"
                    value={storeConfig.business.phone}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: { ...prev.business, phone: e.target.value },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-wa" className="text-xs font-medium text-foreground">
                    {isAr ? "رقم واتساب" : "WhatsApp Number"}
                  </label>
                  <Input
                    id="biz-wa"
                    dir="ltr"
                    value={storeConfig.business.whatsappNumber}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: { ...prev.business, whatsappNumber: e.target.value },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-email" className="text-xs font-medium text-foreground">
                    {isAr ? "البريد الإلكتروني" : "Email Address"}
                  </label>
                  <Input
                    id="biz-email"
                    dir="ltr"
                    type="email"
                    value={storeConfig.business.email}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: { ...prev.business, email: e.target.value },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="biz-city-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "المدينة (عربي)" : "City (Arabic)"}
                  </label>
                  <Input
                    id="biz-city-ar"
                    dir="rtl"
                    value={storeConfig.business.city.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          city: { ...prev.business.city, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-city-en" className="text-xs font-medium text-foreground">
                    {isAr ? "المدينة (إنجليزي)" : "City (English)"}
                  </label>
                  <Input
                    id="biz-city-en"
                    dir="ltr"
                    value={storeConfig.business.city.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          city: { ...prev.business.city, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="biz-addr-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "العنوان التفصيلي (عربي)" : "Address (Arabic)"}
                  </label>
                  <Input
                    id="biz-addr-ar"
                    dir="rtl"
                    value={storeConfig.business.address.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          address: { ...prev.business.address, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-addr-en" className="text-xs font-medium text-foreground">
                    {isAr ? "العنوان التفصيلي (إنجليزي)" : "Address (English)"}
                  </label>
                  <Input
                    id="biz-addr-en"
                    dir="ltr"
                    value={storeConfig.business.address.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          address: { ...prev.business.address, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="biz-hours-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "ساعات العمل (عربي)" : "Opening Hours (Arabic)"}
                  </label>
                  <Input
                    id="biz-hours-ar"
                    dir="rtl"
                    value={storeConfig.business.hours.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          hours: { ...prev.business.hours, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-hours-en" className="text-xs font-medium text-foreground">
                    {isAr ? "ساعات العمل (إنجليزي)" : "Opening Hours (English)"}
                  </label>
                  <Input
                    id="biz-hours-en"
                    dir="ltr"
                    value={storeConfig.business.hours.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: {
                          ...prev.business,
                          hours: { ...prev.business.hours, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label htmlFor="biz-maps" className="text-xs font-medium text-foreground">
                    {isAr ? "رابط خرائط جوجل" : "Google Maps Link"}
                  </label>
                  <Input
                    id="biz-maps"
                    type="url"
                    dir="ltr"
                    value={storeConfig.business.googleMapsUrl}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: { ...prev.business, googleMapsUrl: e.target.value },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-ig" className="text-xs font-medium text-foreground">
                    Instagram URL
                  </label>
                  <Input
                    id="biz-ig"
                    type="url"
                    dir="ltr"
                    placeholder="https://instagram.com/..."
                    value={storeConfig.business.instagramUrl}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: { ...prev.business, instagramUrl: e.target.value },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="biz-x" className="text-xs font-medium text-foreground">
                    X / Twitter URL
                  </label>
                  <Input
                    id="biz-x"
                    type="url"
                    dir="ltr"
                    placeholder="https://x.com/..."
                    value={storeConfig.business.xUrl}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        business: { ...prev.business, xUrl: e.target.value },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: APPEARANCE & CATEGORIES */}
          {activeTab === "appearance" && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {isAr
                    ? "نصوص الواجهة والأقسام المفعّلة"
                    : "Hero Copy, Categories & Payment Badges"}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isAr
                    ? "اختر الأقسام المناسبة لنشاط العميل (متجر طيور، قطط وكلاب، متجر شامل، أو عناية)."
                    : "Enable only the pet categories relevant to your prospective client storefront."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="ann-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "شريط الإعلان العلوي (عربي)" : "Announcement Bar (Arabic)"}
                  </label>
                  <Input
                    id="ann-ar"
                    dir="rtl"
                    value={storeConfig.appearance.announcement.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        appearance: {
                          ...prev.appearance,
                          announcement: { ...prev.appearance.announcement, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="ann-en" className="text-xs font-medium text-foreground">
                    {isAr ? "شريط الإعلان العلوي (إنجليزي)" : "Announcement Bar (English)"}
                  </label>
                  <Input
                    id="ann-en"
                    dir="ltr"
                    value={storeConfig.appearance.announcement.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        appearance: {
                          ...prev.appearance,
                          announcement: { ...prev.appearance.announcement, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="hero-ar" className="text-xs font-medium text-foreground">
                    {isAr ? "عنوان الهيرو الرئيسي (عربي)" : "Hero Title (Arabic)"}
                  </label>
                  <Input
                    id="hero-ar"
                    dir="rtl"
                    value={storeConfig.appearance.heroTitle.ar}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        appearance: {
                          ...prev.appearance,
                          heroTitle: { ...prev.appearance.heroTitle, ar: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="hero-en" className="text-xs font-medium text-foreground">
                    {isAr ? "عنوان الهيرو الرئيسي (إنجليزي)" : "Hero Title (English)"}
                  </label>
                  <Input
                    id="hero-en"
                    dir="ltr"
                    value={storeConfig.appearance.heroTitle.en}
                    onChange={(e) =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        appearance: {
                          ...prev.appearance,
                          heroTitle: { ...prev.appearance.heroTitle, en: e.target.value },
                        },
                      }))
                    }
                    className="h-11 bg-background"
                  />
                </div>
              </div>

              {/* Category toggles */}
              <div className="space-y-3 border-t border-border pt-6">
                <p className="text-xs font-medium text-foreground">
                  {isAr
                    ? "الأقسام الظاهرة في المتجر والقائمة والفلاتر"
                    : "Visible Storefront Categories"}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                  {CATEGORIES.map((cat) => {
                    const enabled = storeConfig.appearance.enabledCategories.includes(cat.id);
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleToggleCategory(cat.id)}
                        aria-pressed={enabled}
                        className={cn(
                          "flex min-h-12 cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-start text-xs transition-colors",
                          enabled
                            ? "border-primary bg-surface font-medium text-foreground"
                            : "border-border bg-background text-muted-foreground hover:bg-surface/60",
                        )}
                      >
                        <span className="truncate">{cat.name[locale]}</span>
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                            enabled
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background",
                          )}
                        >
                          {enabled && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Payment display toggles */}
              <div className="space-y-3 border-t border-border pt-6">
                <p className="text-xs font-medium text-foreground">
                  {isAr
                    ? "خيارات الدفع المعروضة في صفحة الطلب (معاينة)"
                    : "Checkout Payment Method Preview Options"}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {(
                    [
                      { key: "mada", label: isAr ? "مدى (Mada)" : "Mada Card" },
                      { key: "applePay", label: "Apple Pay" },
                      { key: "cod", label: isAr ? "الدفع عند الاستلام" : "Cash on Delivery" },
                    ] as const
                  ).map(({ key, label }) => {
                    const enabled = storeConfig.appearance.paymentMethods[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            appearance: {
                              ...prev.appearance,
                              paymentMethods: {
                                ...prev.appearance.paymentMethods,
                                [key]: !enabled,
                              },
                            },
                          }))
                        }
                        aria-pressed={enabled}
                        className={cn(
                          "inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-medium transition-colors",
                          enabled
                            ? "border-primary bg-surface text-foreground"
                            : "border-border bg-background text-muted-foreground",
                        )}
                      >
                        <Check
                          className={cn("h-3.5 w-3.5", enabled ? "text-primary" : "opacity-25")}
                          aria-hidden="true"
                        />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: LOCALIZATION & CURRENCY */}
          {activeTab === "localization" && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {isAr
                    ? "إعدادات اللغة والاتجاه والعملة والشحن"
                    : "Language, Currency & Delivery Rules"}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isAr
                    ? "بدّل العملة وحد التوصيل المجاني واللغة الافتراضية فوراً."
                    : "Switch currency, free shipping threshold, and active storefront language."}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs font-medium text-foreground">
                    {isAr ? "اللغة النشطة حالياً" : "Active Storefront Language"}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant={locale === "ar" ? "default" : "outline"}
                      onClick={() => {
                        setLocale("ar");
                        updateStoreConfig((prev) => ({
                          ...prev,
                          localization: { ...prev.localization, defaultLanguage: "ar" },
                        }));
                      }}
                      className={cn(
                        "flex-1",
                        locale === "ar" && "bg-primary text-primary-foreground",
                      )}
                    >
                      العربية (RTL)
                    </Button>
                    <Button
                      type="button"
                      variant={locale === "en" ? "default" : "outline"}
                      onClick={() => {
                        setLocale("en");
                        updateStoreConfig((prev) => ({
                          ...prev,
                          localization: { ...prev.localization, defaultLanguage: "en" },
                        }));
                      }}
                      className={cn(
                        "flex-1",
                        locale === "en" && "bg-primary text-primary-foreground",
                      )}
                    >
                      English (LTR)
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-foreground">
                    {isAr ? "عملة العرض" : "Display Currency"}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(["SAR", "AED", "USD"] as CurrencyCode[]).map((code) => (
                      <Button
                        key={code}
                        type="button"
                        variant={storeConfig.localization.currency === code ? "default" : "outline"}
                        onClick={() =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            localization: { ...prev.localization, currency: code },
                          }))
                        }
                        className={cn(
                          storeConfig.localization.currency === code &&
                            "bg-primary text-primary-foreground",
                        )}
                      >
                        {code}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <label htmlFor="free-threshold" className="text-xs font-medium text-foreground">
                    {isAr ? "حد التوصيل المجاني (SAR)" : "Free Delivery Threshold (Base SAR)"}
                  </label>
                  <Input
                    id="free-threshold"
                    type="number"
                    min={0}
                    max={100000}
                    value={storeConfig.localization.freeShippingThreshold}
                    onChange={(e) => {
                      const val = Math.max(0, Math.min(100000, Number(e.target.value) || 0));
                      updateStoreConfig((prev) => ({
                        ...prev,
                        localization: { ...prev.localization, freeShippingThreshold: val },
                      }));
                    }}
                    className="h-11 bg-background tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="std-fee" className="text-xs font-medium text-foreground">
                    {isAr ? "رسوم التوصيل الثابتة (SAR)" : "Standard Delivery Fee (Base SAR)"}
                  </label>
                  <Input
                    id="std-fee"
                    type="number"
                    min={0}
                    max={100000}
                    value={storeConfig.localization.standardShippingFee}
                    onChange={(e) => {
                      const val = Math.max(0, Math.min(100000, Number(e.target.value) || 0));
                      updateStoreConfig((prev) => ({
                        ...prev,
                        localization: { ...prev.localization, standardShippingFee: val },
                      }));
                    }}
                    className="h-11 bg-background tabular-nums"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="vat-pct" className="text-xs font-medium text-foreground">
                    {isAr ? "نسبة الضريبة (%)" : "VAT Estimate (%)"}
                  </label>
                  <Input
                    id="vat-pct"
                    type="number"
                    min={0}
                    max={30}
                    value={storeConfig.localization.vatPercent}
                    onChange={(e) => {
                      const val = Math.max(0, Math.min(30, Number(e.target.value) || 0));
                      updateStoreConfig((prev) => ({
                        ...prev,
                        localization: { ...prev.localization, vatPercent: val },
                      }));
                    }}
                    className="h-11 bg-background tabular-nums"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: POLICIES */}
          {activeTab === "policies" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {isAr ? "سياسات المتجر القابلة للتعديل" : "Editable Store Policies"}
                  </h2>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {isAr
                      ? "تُحدّث هذه النصوص صفحات السياسات المخصصة تلقائياً."
                      : "Changes reflect directly on the dedicated Shipping, Returns, Privacy, and Terms pages."}
                  </p>
                </div>
              </div>

              {(
                [
                  {
                    key: "shipping",
                    title: isAr ? "سياسة الشحن والتوصيل" : "Shipping Policy",
                    to: "/shipping-policy",
                  },
                  {
                    key: "returns",
                    title: isAr ? "سياسة الاسترجاع والاستبدال" : "Return & Refund Policy",
                    to: "/returns-policy",
                  },
                  {
                    key: "privacy",
                    title: isAr ? "سياسة الخصوصية" : "Privacy Policy",
                    to: "/privacy-policy",
                  },
                  {
                    key: "terms",
                    title: isAr ? "الشروط والأحكام" : "Terms & Conditions",
                    to: "/terms",
                  },
                ] as { key: keyof StoreConfig["policies"]; title: string; to: string }[]
              ).map((pol) => (
                <div
                  key={pol.key}
                  className="space-y-3 rounded-xl border border-border bg-surface/50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground">{pol.title}</h3>
                    <Link
                      to={pol.to as never}
                      className="text-xs font-medium text-primary hover:underline"
                    >
                      {isAr ? "فتح الصفحة" : "Open Page"}
                    </Link>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {isAr ? "النص بالعربية" : "Arabic Copy"}
                      </span>
                      <Textarea
                        dir="rtl"
                        rows={3}
                        value={storeConfig.policies[pol.key].ar}
                        onChange={(e) =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            policies: {
                              ...prev.policies,
                              [pol.key]: { ...prev.policies[pol.key], ar: e.target.value },
                            },
                          }))
                        }
                        className="bg-background text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {isAr ? "النص بالإنجليزية" : "English Copy"}
                      </span>
                      <Textarea
                        dir="ltr"
                        rows={3}
                        value={storeConfig.policies[pol.key].en}
                        onChange={(e) =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            policies: {
                              ...prev.policies,
                              [pol.key]: { ...prev.policies[pol.key], en: e.target.value },
                            },
                          }))
                        }
                        className="bg-background text-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
