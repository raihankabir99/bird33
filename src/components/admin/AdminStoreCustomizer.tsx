import { type ChangeEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  Bird,
  Check,
  ExternalLink,
  Image as ImageIcon,
  Leaf,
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
  type HomepageSectionKey,
  type StoreConfig,
} from "@/config/store-config";
import { CATEGORIES, type CategoryId, type Locale } from "@/data/catalog";
import { useStore } from "@/context/store-context";
import { AdminLivePreview } from "@/components/admin/AdminLivePreview";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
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

export type CustomizerSectionMode = "appearance" | "business" | "localization" | "policies";

interface AdminStoreCustomizerProps {
  mode: CustomizerSectionMode;
}

export function AdminStoreCustomizer({ mode }: AdminStoreCustomizerProps) {
  const { locale, setLocale, storeConfig, updateStoreConfig, applyStorePreset, resetStoreConfig } =
    useStore();
  const isAr = locale === "ar";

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

  const handleToggleLanguage = (lang: Locale) => {
    const current = storeConfig.localization.enabledLanguages;
    const exists = current.includes(lang);
    if (exists && current.length <= 1) {
      toast.info(
        isAr
          ? "يجب إبقاء لغة واحدة على الأقل مفعّلة للمتجر."
          : "At least one storefront language must remain enabled.",
      );
      return;
    }
    const next = exists ? current.filter((item) => item !== lang) : [...current, lang];
    const fallbackLang: Locale = next[0] ?? "ar";
    updateStoreConfig((prev) => ({
      ...prev,
      localization: {
        ...prev.localization,
        enabledLanguages: next,
        defaultLanguage: next.includes(prev.localization.defaultLanguage)
          ? prev.localization.defaultLanguage
          : fallbackLang,
      },
    }));
    if (exists && locale === lang) {
      setLocale(fallbackLang);
    }
  };

  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>,
    onResult: (dataUrl: string) => void,
    successMessage: string,
  ) => {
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
      onResult(result);
      toast.success(successMessage);
    };
    reader.readAsDataURL(file);
  };

  const sectionToggleMeta: { key: HomepageSectionKey; label: { en: string; ar: string } }[] = [
    { key: "categories", label: { en: "Category Grid", ar: "شبكة الأقسام" } },
    { key: "collection", label: { en: "Featured Collection", ar: "التشكيلة المختارة" } },
    { key: "brands", label: { en: "Partner Brands", ar: "العلامات المختارة" } },
    { key: "careGuides", label: { en: "Care Guides Strip", ar: "شريط أدلة العناية" } },
    { key: "benefits", label: { en: "Store Benefits", ar: "مزايا المتجر" } },
    { key: "about", label: { en: "About Store Section", ar: "نبذة عن المتجر" } },
    { key: "reviews", label: { en: "Customer Reviews (Demo)", ar: "آراء العملاء (نموذج)" } },
    { key: "newsletter", label: { en: "Newsletter Sign-up", ar: "النشرة البريدية" } },
    { key: "contact", label: { en: "Contact Info Strip", ar: "شريط معلومات التواصل" } },
  ];

  if (mode === "appearance") {
    return (
      <div className="space-y-6">
        {/* Top Summary & Reset Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="lg" />
            <div>
              <h2 className="font-display text-lg font-semibold text-foreground">
                {storeConfig.identity.name[locale]}
              </h2>
              <p className="text-xs text-muted-foreground">
                {isAr
                  ? "تُحفظ تغييرات الهوية والألوان والأقسام محلياً في المتصفح (localStorage)."
                  : "Identity, theme colors, hero copy, and category visibility save locally in browser storage."}
              </p>
            </div>
          </div>

          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button type="button" variant="outline" className="h-10 gap-2 bg-background">
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "استعادة الإعدادات الافتراضية" : "Reset Default Config"}</span>
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  {isAr ? "تأكيد استعادة الإعدادات الافتراضية" : "Reset store configuration?"}
                </AlertDialogTitle>
                <AlertDialogDescription>
                  {isAr
                    ? "سيتم مسح تعديلات الألوان والهوية والنصوص والسياسات المحفوظة في المتصفح والعودة للإعدادات الافتراضية للمتجر."
                    : "This will clear your local color, identity, hero copy, category, and policy overrides and restore default store settings."}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>{isAr ? "إلغاء" : "Cancel"}</AlertDialogCancel>
                <AlertDialogAction onClick={resetStoreConfig}>
                  {isAr ? "تأكيد الاستعادة" : "Reset Config"}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        {/* Interactive Live Preview */}
        <AdminLivePreview />

        {/* Quick Presets */}
        <section className="space-y-3 rounded-xl border border-border bg-card p-5">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              {isAr ? "قوالب النشاط الجاهزة" : "Business Presets"}
            </h3>
            <p className="text-xs text-muted-foreground">
              {isAr
                ? "بدّل هوية المتجر والأقسام المفعّلة بضغطة واحدة حسب نوع المتجر."
                : "Switch brand identity, palette, and active categories in one click."}
            </p>
          </div>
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
                    "flex cursor-pointer flex-col justify-between rounded-xl border p-4 text-start transition-colors",
                    active
                      ? "border-primary bg-surface ring-1 ring-primary"
                      : "border-border bg-background hover:bg-surface/60",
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

        {/* Identity & Logo */}
        <section className="space-y-5 rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground">
            {isAr ? "هوية المتجر والشعار" : "Store Identity & Logo"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-name-ar" className="text-xs font-medium text-foreground">
                {isAr ? "اسم المتجر (عربي)" : "Store Name (Arabic)"}
              </label>
              <Input
                id="admin-name-ar"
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
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-name-en" className="text-xs font-medium text-foreground">
                {isAr ? "اسم المتجر (إنجليزي)" : "Store Name (English)"}
              </label>
              <Input
                id="admin-name-en"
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
                className="h-10 bg-background"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-tagline-ar" className="text-xs font-medium text-foreground">
                {isAr ? "الشعار اللفظي (عربي)" : "Tagline (Arabic)"}
              </label>
              <Input
                id="admin-tagline-ar"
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
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-tagline-en" className="text-xs font-medium text-foreground">
                {isAr ? "الشعار اللفظي (إنجليزي)" : "Tagline (English)"}
              </label>
              <Input
                id="admin-tagline-en"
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
                className="h-10 bg-background"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-desc-ar" className="text-xs font-medium text-foreground">
                {isAr ? "نبذة المتجر (عربي)" : "Store Description (Arabic)"}
              </label>
              <Textarea
                id="admin-desc-ar"
                dir="rtl"
                rows={2}
                value={storeConfig.identity.description.ar}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    identity: {
                      ...prev.identity,
                      description: { ...prev.identity.description, ar: e.target.value },
                    },
                  }))
                }
                className="bg-background text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-desc-en" className="text-xs font-medium text-foreground">
                {isAr ? "نبذة المتجر (إنجليزي)" : "Store Description (English)"}
              </label>
              <Textarea
                id="admin-desc-en"
                dir="ltr"
                rows={2}
                value={storeConfig.identity.description.en}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    identity: {
                      ...prev.identity,
                      description: { ...prev.identity.description, en: e.target.value },
                    },
                  }))
                }
                className="bg-background text-xs"
              />
            </div>
          </div>

          <div className="grid gap-6 border-t border-border pt-5 sm:grid-cols-2">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-foreground">
                {isAr ? "ملف الشعار" : "Brand Logo Asset"}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground hover:bg-surface-strong">
                  <Upload className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{isAr ? "رفع شعار مخصص" : "Upload Custom Logo"}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      handleImageUpload(
                        e,
                        (result) =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            identity: {
                              ...prev.identity,
                              logoMode: "image",
                              logoImageUrl: result,
                            },
                          })),
                        isAr ? "تمت معاينة الشعار محلياً." : "Logo updated locally.",
                      )
                    }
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
                {isAr ? "أيقونة بديلة (اختياري)" : "Fallback Icon Mark (Optional)"}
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
                        "flex h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border text-xs transition-colors",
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
        </section>

        {/* Colors & Typography */}
        <section className="space-y-5 rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground">
            {isAr ? "الألوان والخطوط" : "Palette & Display Typography"}
          </h3>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-foreground">
              {isAr ? "اللون الرئيسي" : "Primary Brand Color"}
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
                      "inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-3 text-xs transition-colors",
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

              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-3 text-xs text-muted-foreground">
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
                  aria-label={isAr ? "اختيار لون رئيسي مخصص" : "Custom primary color"}
                />
              </label>
            </div>
          </div>

          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
            <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-medium text-foreground">
                  {isAr ? "لون الخلفية الثانوية" : "Surface Background"}
                </p>
                <p dir="ltr" className="font-mono text-[11px] text-muted-foreground">
                  {storeConfig.identity.secondaryBgColor}
                </p>
              </div>
              <input
                type="color"
                aria-label={isAr ? "لون الخلفية الثانوية" : "Surface Background color"}
                value={storeConfig.identity.secondaryBgColor}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    identity: { ...prev.identity, secondaryBgColor: e.target.value },
                  }))
                }
                className="h-7 w-8 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>

            <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-medium text-foreground">
                  {isAr ? "لون التمييز" : "Accent Color"}
                </p>
                <p dir="ltr" className="font-mono text-[11px] text-muted-foreground">
                  {storeConfig.identity.accentColor}
                </p>
              </div>
              <input
                type="color"
                aria-label={isAr ? "لون التمييز" : "Accent color"}
                value={storeConfig.identity.accentColor}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    identity: { ...prev.identity, accentColor: e.target.value },
                  }))
                }
                className="h-7 w-8 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>

            <label className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5 text-xs">
              <div>
                <p className="font-medium text-foreground">
                  {isAr ? "لون العروض" : "Sale / Offer Color"}
                </p>
                <p dir="ltr" className="font-mono text-[11px] text-muted-foreground">
                  {storeConfig.identity.saleColor}
                </p>
              </div>
              <input
                type="color"
                aria-label={isAr ? "لون العروض" : "Sale / Offer color"}
                value={storeConfig.identity.saleColor}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    identity: { ...prev.identity, saleColor: e.target.value },
                  }))
                }
                className="h-7 w-8 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
          </div>

          <div className="space-y-2 border-t border-border pt-4">
            <p className="text-xs font-medium text-foreground">
              {isAr ? "نمط خط العناوين" : "Display Headline Typography"}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    id: "editorial",
                    title: isAr ? "تحريري كلاسيكي (Editorial Serif)" : "Editorial Serif",
                    desc: isAr
                      ? "عناوين أنيقة دافئة مناسبة لمتاجر البوتيك."
                      : "Warm refined serif headlines for curated retail.",
                  },
                  {
                    id: "modern",
                    title: isAr ? "عصري هندسي (Modern Sans)" : "Modern Geometric Sans",
                    desc: isAr
                      ? "عناوين واضحة وعصرية بتباين نظيف."
                      : "Crisp architectural sans-serif across headings and UI.",
                  },
                ] as const
              ).map((fontOpt) => {
                const active = storeConfig.identity.displayFont === fontOpt.id;
                return (
                  <button
                    key={fontOpt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      updateStoreConfig((prev) => ({
                        ...prev,
                        identity: { ...prev.identity, displayFont: fontOpt.id },
                      }))
                    }
                    className={cn(
                      "cursor-pointer rounded-lg border p-3.5 text-start transition-colors",
                      active
                        ? "border-primary bg-surface ring-1 ring-primary"
                        : "border-border bg-background hover:bg-surface/60",
                    )}
                  >
                    <p className="text-sm font-semibold text-foreground">{fontOpt.title}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{fontOpt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Hero Copy, CTAs, Announcement & Image */}
        <section className="space-y-4 rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold text-foreground">
            {isAr ? "نصوص الواجهة الرئيسية وصورة الهيرو" : "Hero Copy, Announcement & Banner Image"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-ann-ar" className="text-xs font-medium text-foreground">
                {isAr ? "شريط الإعلان العلوي (عربي)" : "Announcement Bar (Arabic)"}
              </label>
              <Input
                id="admin-ann-ar"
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
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-ann-en" className="text-xs font-medium text-foreground">
                {isAr ? "شريط الإعلان العلوي (إنجليزي)" : "Announcement Bar (English)"}
              </label>
              <Input
                id="admin-ann-en"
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
                className="h-10 bg-background"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-hero-title-ar" className="text-xs font-medium text-foreground">
                {isAr ? "عنوان الهيرو الرئيسي (عربي)" : "Hero Headline (Arabic)"}
              </label>
              <Input
                id="admin-hero-title-ar"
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
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-hero-title-en" className="text-xs font-medium text-foreground">
                {isAr ? "عنوان الهيرو الرئيسي (إنجليزي)" : "Hero Headline (English)"}
              </label>
              <Input
                id="admin-hero-title-en"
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
                className="h-10 bg-background"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-hero-sub-ar" className="text-xs font-medium text-foreground">
                {isAr ? "وصف الهيرو (عربي)" : "Hero Subtitle (Arabic)"}
              </label>
              <Textarea
                id="admin-hero-sub-ar"
                dir="rtl"
                rows={2}
                value={storeConfig.appearance.heroSubtitle.ar}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroSubtitle: { ...prev.appearance.heroSubtitle, ar: e.target.value },
                    },
                  }))
                }
                className="bg-background text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-hero-sub-en" className="text-xs font-medium text-foreground">
                {isAr ? "وصف الهيرو (إنجليزي)" : "Hero Subtitle (English)"}
              </label>
              <Textarea
                id="admin-hero-sub-en"
                dir="ltr"
                rows={2}
                value={storeConfig.appearance.heroSubtitle.en}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroSubtitle: { ...prev.appearance.heroSubtitle, en: e.target.value },
                    },
                  }))
                }
                className="bg-background text-xs"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-cta1-ar" className="text-xs font-medium text-foreground">
                {isAr ? "الزر الرئيسي (عربي)" : "Primary CTA (Arabic)"}
              </label>
              <Input
                id="admin-cta1-ar"
                dir="rtl"
                value={storeConfig.appearance.heroPrimaryCta.ar}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroPrimaryCta: { ...prev.appearance.heroPrimaryCta, ar: e.target.value },
                    },
                  }))
                }
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-cta1-en" className="text-xs font-medium text-foreground">
                {isAr ? "الزر الرئيسي (إنجليزي)" : "Primary CTA (English)"}
              </label>
              <Input
                id="admin-cta1-en"
                dir="ltr"
                value={storeConfig.appearance.heroPrimaryCta.en}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroPrimaryCta: { ...prev.appearance.heroPrimaryCta, en: e.target.value },
                    },
                  }))
                }
                className="h-10 bg-background"
              />
            </div>
          </div>

          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-hero-img" className="text-xs font-medium text-foreground">
                {isAr ? "رابط صورة الهيرو (اختياري)" : "Custom Hero Image URL (Optional)"}
              </label>
              <Input
                id="admin-hero-img"
                dir="ltr"
                value={storeConfig.appearance.heroImageUrl}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: { ...prev.appearance, heroImageUrl: e.target.value },
                  }))
                }
                placeholder="/images/..."
                className="h-10 bg-background"
              />
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground hover:bg-surface-strong">
                <ImageIcon className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{isAr ? "رفع صورة للهيرو" : "Upload Hero Image"}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    handleImageUpload(
                      e,
                      (result) =>
                        updateStoreConfig((prev) => ({
                          ...prev,
                          appearance: { ...prev.appearance, heroImageUrl: result },
                        })),
                      isAr ? "تم تحديث صورة الهيرو محلياً." : "Hero image updated locally.",
                    )
                  }
                  className="sr-only"
                />
              </label>
              {storeConfig.appearance.heroImageUrl && (
                <Button
                  type="button"
                  variant="outline"
                  className="h-10"
                  onClick={() =>
                    updateStoreConfig((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, heroImageUrl: "" },
                    }))
                  }
                >
                  {isAr ? "استعادة الافتراضي" : "Use Default"}
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Visible Categories & Homepage Section Toggles */}
        <section className="space-y-5 rounded-xl border border-border bg-card p-5">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              {isAr ? "الأقسام الظاهرة في المتجر" : "Visible Storefront Categories"}
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((cat) => {
                const enabled = storeConfig.appearance.enabledCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleToggleCategory(cat.id)}
                    aria-pressed={enabled}
                    className={cn(
                      "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-start text-xs transition-colors",
                      enabled
                        ? "border-primary bg-surface font-medium text-foreground"
                        : "border-border bg-background text-muted-foreground hover:bg-surface/60",
                    )}
                  >
                    <span className="truncate">{cat.name[locale]}</span>
                    <span
                      className={cn(
                        "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                        enabled
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background",
                      )}
                    >
                      {enabled && <Check className="h-3 w-3" aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-foreground">
              {isAr ? "أقسام الصفحة الرئيسية" : "Homepage Section Visibility"}
            </h3>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {sectionToggleMeta.map((sec) => {
                const enabled = storeConfig.appearance.visibleSections[sec.key];
                return (
                  <div
                    key={sec.key}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-3.5 py-2.5"
                  >
                    <span className="text-xs font-medium text-foreground">{sec.label[locale]}</span>
                    <Switch
                      checked={enabled}
                      onCheckedChange={(checked) =>
                        updateStoreConfig((prev) => ({
                          ...prev,
                          appearance: {
                            ...prev.appearance,
                            visibleSections: {
                              ...prev.appearance.visibleSections,
                              [sec.key]: checked,
                            },
                          },
                        }))
                      }
                      aria-label={sec.label[locale]}
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Payment display toggles */}
          <div className="space-y-3 border-t border-border pt-5">
            <h3 className="text-sm font-semibold text-foreground">
              {isAr
                ? "وسائل الدفع المعروضة في صفحة الطلب (معاينة)"
                : "Checkout Payment Method Options (Preview)"}
            </h3>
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
                      "inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors",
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
        </section>
      </div>
    );
  }

  if (mode === "business") {
    return (
      <section className="space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              {isAr ? "بيانات المتجر والتواصل" : "Business & Contact Details"}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {isAr
                ? "تُحدّث هذه البيانات مباشرة في صفحة تواصل معنا والتذييل وزر الواتساب السريع."
                : "Updates reflect directly in the footer, Contact page, and floating WhatsApp shortcut."}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-3.5 py-2">
            <span className="text-xs font-medium text-foreground">
              {storeConfig.business.showContactDetails
                ? isAr
                  ? "بيانات التواصل ظاهرة"
                  : "Contact Details Visible"
                : isAr
                  ? "بيانات التواصل مخفية"
                  : "Contact Details Hidden"}
            </span>
            <Switch
              checked={storeConfig.business.showContactDetails}
              onCheckedChange={(checked) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, showContactDetails: checked },
                }))
              }
              aria-label={isAr ? "إظهار بيانات التواصل" : "Show contact details"}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-phone" className="text-xs font-medium text-foreground">
              {isAr ? "رقم الهاتف" : "Phone Number"}
            </label>
            <Input
              id="adm-biz-phone"
              dir="ltr"
              value={storeConfig.business.phone}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, phone: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-wa" className="text-xs font-medium text-foreground">
              {isAr ? "رقم واتساب" : "WhatsApp Number"}
            </label>
            <Input
              id="adm-biz-wa"
              dir="ltr"
              value={storeConfig.business.whatsappNumber}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, whatsappNumber: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-email" className="text-xs font-medium text-foreground">
              {isAr ? "البريد الإلكتروني" : "Email Address"}
            </label>
            <Input
              id="adm-biz-email"
              dir="ltr"
              type="email"
              value={storeConfig.business.email}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, email: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-city-ar" className="text-xs font-medium text-foreground">
              {isAr ? "المدينة (عربي)" : "City (Arabic)"}
            </label>
            <Input
              id="adm-biz-city-ar"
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
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-city-en" className="text-xs font-medium text-foreground">
              {isAr ? "المدينة (إنجليزي)" : "City (English)"}
            </label>
            <Input
              id="adm-biz-city-en"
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
              className="h-10 bg-background"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-addr-ar" className="text-xs font-medium text-foreground">
              {isAr ? "العنوان التفصيلي (عربي)" : "Address (Arabic)"}
            </label>
            <Input
              id="adm-biz-addr-ar"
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
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-addr-en" className="text-xs font-medium text-foreground">
              {isAr ? "العنوان التفصيلي (إنجليزي)" : "Address (English)"}
            </label>
            <Input
              id="adm-biz-addr-en"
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
              className="h-10 bg-background"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-hours-ar" className="text-xs font-medium text-foreground">
              {isAr ? "ساعات العمل (عربي)" : "Opening Hours (Arabic)"}
            </label>
            <Input
              id="adm-biz-hours-ar"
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
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-hours-en" className="text-xs font-medium text-foreground">
              {isAr ? "ساعات العمل (إنجليزي)" : "Opening Hours (English)"}
            </label>
            <Input
              id="adm-biz-hours-en"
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
              className="h-10 bg-background"
            />
          </div>
        </div>

        <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-maps" className="text-xs font-medium text-foreground">
              {isAr ? "رابط خرائط جوجل" : "Google Maps URL"}
            </label>
            <Input
              id="adm-biz-maps"
              type="url"
              dir="ltr"
              value={storeConfig.business.googleMapsUrl}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, googleMapsUrl: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-ig" className="text-xs font-medium text-foreground">
              Instagram URL
            </label>
            <Input
              id="adm-biz-ig"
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
              className="h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-x" className="text-xs font-medium text-foreground">
              X / Twitter URL
            </label>
            <Input
              id="adm-biz-x"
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
              className="h-10 bg-background"
            />
          </div>
        </div>
      </section>
    );
  }

  if (mode === "localization") {
    return (
      <section className="space-y-6 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="border-b border-border pb-4">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {isAr ? "اللغات والعملة وقواعد التوصيل" : "Languages, Currency & Delivery Rules"}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {isAr
              ? "تحكم في اللغات المفعّلة بالمتجر، العملة، وحد التوصيل المجاني."
              : "Configure enabled storefront languages, display currency, and delivery thresholds."}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-foreground">
              {isAr ? "اللغة النشطة والافتراضية" : "Active & Default Language"}
            </p>
            <div className="flex gap-2">
              <Button
                type="button"
                variant={locale === "ar" ? "default" : "outline"}
                disabled={!storeConfig.localization.enabledLanguages.includes("ar")}
                onClick={() => {
                  setLocale("ar");
                  updateStoreConfig((prev) => ({
                    ...prev,
                    localization: { ...prev.localization, defaultLanguage: "ar" },
                  }));
                }}
                className={cn("flex-1", locale === "ar" && "bg-primary text-primary-foreground")}
              >
                العربية (RTL)
              </Button>
              <Button
                type="button"
                variant={locale === "en" ? "default" : "outline"}
                disabled={!storeConfig.localization.enabledLanguages.includes("en")}
                onClick={() => {
                  setLocale("en");
                  updateStoreConfig((prev) => ({
                    ...prev,
                    localization: { ...prev.localization, defaultLanguage: "en" },
                  }));
                }}
                className={cn("flex-1", locale === "en" && "bg-primary text-primary-foreground")}
              >
                English (LTR)
              </Button>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-foreground">
              {isAr ? "اللغات المفعّلة للعملاء" : "Enabled Storefront Languages"}
            </p>
            <div className="flex gap-2.5">
              {(
                [
                  { id: "ar", label: "العربية (RTL)" },
                  { id: "en", label: "English (LTR)" },
                ] as { id: Locale; label: string }[]
              ).map((lang) => {
                const enabled = storeConfig.localization.enabledLanguages.includes(lang.id);
                return (
                  <button
                    key={lang.id}
                    type="button"
                    aria-pressed={enabled}
                    onClick={() => handleToggleLanguage(lang.id)}
                    className={cn(
                      "flex h-10 flex-1 cursor-pointer items-center justify-between rounded-lg border px-3 text-xs font-medium transition-colors",
                      enabled
                        ? "border-primary bg-surface text-foreground"
                        : "border-border bg-background text-muted-foreground",
                    )}
                  >
                    <span>{lang.label}</span>
                    {enabled && <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-2.5 border-t border-border pt-5">
          <p className="text-xs font-medium text-foreground">
            {isAr ? "عملة العرض" : "Display Currency"}
          </p>
          <div className="grid max-w-md grid-cols-3 gap-2">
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

        <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="adm-free-threshold" className="text-xs font-medium text-foreground">
              {isAr ? "حد التوصيل المجاني (SAR)" : "Free Delivery Threshold (SAR)"}
            </label>
            <Input
              id="adm-free-threshold"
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
              className="tabular-nums h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-std-fee" className="text-xs font-medium text-foreground">
              {isAr ? "رسوم التوصيل القياسية (SAR)" : "Standard Delivery Fee (SAR)"}
            </label>
            <Input
              id="adm-std-fee"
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
              className="tabular-nums h-10 bg-background"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-vat-pct" className="text-xs font-medium text-foreground">
              {isAr ? "نسبة الضريبة (%)" : "VAT Estimate (%)"}
            </label>
            <Input
              id="adm-vat-pct"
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
              className="tabular-nums h-10 bg-background"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="border-b border-border pb-4">
        <h2 className="font-display text-lg font-semibold text-foreground">
          {isAr ? "سياسات المتجر القابلة للتعديل" : "Store Policies Editor"}
        </h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {isAr
            ? "تنعكس التعديلات فوراً على صفحات الشحن والاسترجاع والخصوصية والشروط العامة."
            : "Edits update the public Shipping, Returns, Privacy, and Terms pages immediately."}
        </p>
      </div>

      <div className="space-y-4">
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
            className="space-y-3 rounded-xl border border-border bg-surface/40 p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">{pol.title}</h3>
              <Link
                to={pol.to as never}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <span>{isAr ? "فتح الصفحة" : "Open Public Page"}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <label
                  htmlFor={`adm-policy-ar-${pol.key}`}
                  className="text-xs font-medium text-muted-foreground"
                >
                  {isAr ? "النص بالعربية" : "Arabic Copy"}
                </label>
                <Textarea
                  id={`adm-policy-ar-${pol.key}`}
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
                <label
                  htmlFor={`adm-policy-en-${pol.key}`}
                  className="text-xs font-medium text-muted-foreground"
                >
                  {isAr ? "النص بالإنجليزية" : "English Copy"}
                </label>
                <Textarea
                  id={`adm-policy-en-${pol.key}`}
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
    </section>
  );
}
