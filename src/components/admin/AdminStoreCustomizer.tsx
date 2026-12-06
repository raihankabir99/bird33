import { type ChangeEvent } from "react";
import { LocalizedLink } from "@/components/LocalizedLink";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Bird,
  Check,
  ExternalLink,
  Image as ImageIcon,
  Leaf,
  PawPrint,
  RotateCcw,
  Save,
  Sparkles,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import {
  BRAND_COLOR_SWATCHES,
  OFFICIAL_BRAND_LOGO,
  STORE_PRESETS,
  resolveCategoryOrder,
  resolveOrderedCategories,
  resolveSectionOrder,
  validateStoreConfig,
  type CurrencyCode,
  type HomepageSectionKey,
  type StoreConfig,
} from "@/config/store-config";
import { CATEGORIES, STORE_MEDIA, type CategoryId, type Locale } from "@/data/catalog";
import { useStore } from "@/context/store-context";
import { AdminLivePreview } from "@/components/admin/AdminLivePreview";
import { BrandLogo } from "@/components/BrandLogo";
import { StoreImage } from "@/components/StoreImage";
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
  const {
    locale,
    setLocale,
    storeConfig,
    lastSavedAt,
    confirmLocalSave,
    updateStoreConfig,
    applyStorePreset,
    resetStoreConfig,
  } = useStore();
  const isAr = locale === "ar";

  const orderedCategories = resolveOrderedCategories(
    CATEGORIES,
    storeConfig.appearance.categoryOrder,
    storeConfig.appearance.enabledCategories,
    storeConfig.appearance.categoryImages,
    true,
  );
  const orderedSections = resolveSectionOrder(storeConfig.appearance.sectionOrder);

  const handleMoveCategory = (catId: CategoryId, direction: -1 | 1) => {
    updateStoreConfig((prev) => {
      const order = resolveCategoryOrder(prev.appearance.categoryOrder);
      const index = order.indexOf(catId);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= order.length) return prev;
      const nextOrder = [...order];
      const moved = nextOrder[index];
      const swapped = nextOrder[target];
      if (!moved || !swapped) return prev;
      nextOrder[index] = swapped;
      nextOrder[target] = moved;
      return {
        ...prev,
        appearance: { ...prev.appearance, categoryOrder: nextOrder },
      };
    });
  };

  const handleMoveSection = (key: HomepageSectionKey, direction: -1 | 1) => {
    updateStoreConfig((prev) => {
      const order = resolveSectionOrder(prev.appearance.sectionOrder);
      const index = order.indexOf(key);
      const target = index + direction;
      if (index < 0 || target < 0 || target >= order.length) return prev;
      const nextOrder = [...order];
      const moved = nextOrder[index];
      const swapped = nextOrder[target];
      if (!moved || !swapped) return prev;
      nextOrder[index] = swapped;
      nextOrder[target] = moved;
      return {
        ...prev,
        appearance: { ...prev.appearance, sectionOrder: nextOrder },
      };
    });
  };

  const handleUpdateCategoryImage = (catId: CategoryId, imageUrl: string) => {
    updateStoreConfig((prev) => {
      const nextImages = { ...(prev.appearance.categoryImages ?? {}) };
      if (!imageUrl.trim()) {
        delete nextImages[catId];
      } else {
        nextImages[catId] = imageUrl.trim();
      }
      return {
        ...prev,
        appearance: { ...prev.appearance, categoryImages: nextImages },
      };
    });
  };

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

  const sectionLabelByKey: Record<HomepageSectionKey, { en: string; ar: string }> = {
    categories: { en: "Category Grid", ar: "شبكة الأقسام" },
    collection: { en: "Featured Collection", ar: "التشكيلة المختارة" },
    brands: { en: "Sample Brands (Demo)", ar: "العلامات المقترحة (نماذج عرض)" },
    careGuides: { en: "Care Guides Strip", ar: "شريط أدلة العناية" },
    benefits: { en: "Store Benefits", ar: "مزايا المتجر" },
    about: { en: "About Store Section", ar: "نبذة عن المتجر" },
    reviews: { en: "Customer Reviews (Demo)", ar: "آراء العملاء (نموذج)" },
    newsletter: { en: "Newsletter Sign-up", ar: "النشرة البريدية" },
    contact: { en: "Contact Info Strip", ar: "شريط معلومات التواصل" },
  };

  const formattedSaveTime = lastSavedAt
    ? new Date(lastSavedAt).toLocaleTimeString(isAr ? "ar-SA-u-nu-latn" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    : null;

  const activeHeroPreviewSrc =
    storeConfig.appearance.heroImageUrl.trim() ||
    (storeConfig.presetId === "bird-specialist"
      ? STORE_MEDIA.heroParrot
      : STORE_MEDIA.heroBoutique);
  const validation = validateStoreConfig(storeConfig, locale);
  const heroUrlValid = !validation.errors["appearance.heroImageUrl"];

  const appearanceErrors = Object.entries(validation.errors)
    .filter(([key]) => key.startsWith("identity.") || key.startsWith("appearance."))
    .map(([, msg]) => msg);
  const businessErrors = Array.from(
    new Set(
      Object.entries(validation.errors)
        .filter(([key]) => key.startsWith("business."))
        .map(([, msg]) => msg),
    ),
  );
  const localizationErrors = Object.entries(validation.errors)
    .filter(([key]) => key.startsWith("localization."))
    .map(([, msg]) => msg);

  if (mode === "appearance") {
    return (
      <div className="space-y-6">
        {/* Top Summary, Local Persistence Status & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card p-5">
          <div className="flex items-center gap-3.5">
            <BrandLogo size="lg" />
            <div className="space-y-0.5">
              <h2 className="font-display text-lg font-semibold text-foreground">
                {storeConfig.identity.name[locale]}
              </h2>
              <p className="text-xs text-muted-foreground">
                {isAr
                  ? "تُحفظ التعديلات تلقائياً في متصفحك (localStorage) فقط ولا تُزامَن سحابياً."
                  : "Saved automatically in browser localStorage only · Not synced to a remote server."}
              </p>
              {formattedSaveTime && (
                <p className="tabular-nums text-[11px] font-medium text-primary">
                  {isAr
                    ? `آخر حفظ محلي: ${formattedSaveTime}`
                    : `Last local update: ${formattedSaveTime}`}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              size="sm"
              onClick={confirmLocalSave}
              className="h-10 gap-2 bg-primary px-4 text-primary-foreground hover:bg-primary-hover"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "تأكيد الحفظ المحلي" : "Save Locally"}</span>
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button type="button" variant="outline" className="h-10 gap-2 bg-background">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? "استعادة الافتراضي" : "Reset Default Config"}</span>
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
        </div>

        {appearanceErrors.length > 0 && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-xs text-destructive"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="space-y-0.5">
              {appearanceErrors.map((msg) => (
                <p key={msg}>{msg}</p>
              ))}
            </div>
          </div>
        )}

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
                aria-invalid={Boolean(validation.errors["identity.name.ar"])}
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
              {validation.errors["identity.name.ar"] && (
                <p className="text-[11px] font-medium text-destructive">
                  {validation.errors["identity.name.ar"]}
                </p>
              )}
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-name-en" className="text-xs font-medium text-foreground">
                {isAr ? "اسم المتجر (إنجليزي)" : "Store Name (English)"}
              </label>
              <Input
                id="admin-name-en"
                dir="ltr"
                aria-invalid={Boolean(validation.errors["identity.name.en"])}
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
              {validation.errors["identity.name.en"] && (
                <p className="text-[11px] font-medium text-destructive">
                  {validation.errors["identity.name.en"]}
                </p>
              )}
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
                <div className="flex items-center gap-2.5 rounded-lg border border-border bg-surface/60 px-2.5 py-1.5">
                  <BrandLogo size="lg" />
                  <span className="text-[11px] font-medium text-muted-foreground">
                    {storeConfig.identity.logoMode === "icon"
                      ? isAr
                        ? "أيقونة بديلة"
                        : "Icon Mark"
                      : isAr
                        ? "صورة الشعار"
                        : "Image Logo"}
                  </span>
                </div>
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
              <label htmlFor="admin-eyebrow-ar" className="text-xs font-medium text-foreground">
                {isAr ? "العنوان التمهيدي للهيرو (عربي)" : "Hero Eyebrow Label (Arabic)"}
              </label>
              <Input
                id="admin-eyebrow-ar"
                dir="rtl"
                value={storeConfig.appearance.heroEyebrow.ar}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroEyebrow: { ...prev.appearance.heroEyebrow, ar: e.target.value },
                    },
                  }))
                }
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-eyebrow-en" className="text-xs font-medium text-foreground">
                {isAr ? "العنوان التمهيدي للهيرو (إنجليزي)" : "Hero Eyebrow Label (English)"}
              </label>
              <Input
                id="admin-eyebrow-en"
                dir="ltr"
                value={storeConfig.appearance.heroEyebrow.en}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroEyebrow: { ...prev.appearance.heroEyebrow, en: e.target.value },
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="admin-cta2-ar" className="text-xs font-medium text-foreground">
                {isAr ? "الزر الثانوي (عربي)" : "Secondary CTA (Arabic)"}
              </label>
              <Input
                id="admin-cta2-ar"
                dir="rtl"
                value={storeConfig.appearance.heroSecondaryCta.ar}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroSecondaryCta: {
                        ...prev.appearance.heroSecondaryCta,
                        ar: e.target.value,
                      },
                    },
                  }))
                }
                className="h-10 bg-background"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="admin-cta2-en" className="text-xs font-medium text-foreground">
                {isAr ? "الزر الثانوي (إنجليزي)" : "Secondary CTA (English)"}
              </label>
              <Input
                id="admin-cta2-en"
                dir="ltr"
                value={storeConfig.appearance.heroSecondaryCta.en}
                onChange={(e) =>
                  updateStoreConfig((prev) => ({
                    ...prev,
                    appearance: {
                      ...prev.appearance,
                      heroSecondaryCta: {
                        ...prev.appearance.heroSecondaryCta,
                        en: e.target.value,
                      },
                    },
                  }))
                }
                className="h-10 bg-background"
              />
            </div>
          </div>

          <div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-12 sm:items-end">
            <div className="flex items-center gap-3 sm:col-span-6">
              <div className="h-14 w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                <StoreImage
                  src={activeHeroPreviewSrc}
                  alt={storeConfig.identity.name[locale]}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1.5">
                <label htmlFor="admin-hero-img" className="text-xs font-medium text-foreground">
                  {isAr ? "رابط صورة الهيرو (اختياري)" : "Custom Hero Image URL (Optional)"}
                </label>
                <Input
                  id="admin-hero-img"
                  dir="ltr"
                  value={storeConfig.appearance.heroImageUrl}
                  aria-invalid={!heroUrlValid}
                  onChange={(e) =>
                    updateStoreConfig((prev) => ({
                      ...prev,
                      appearance: { ...prev.appearance, heroImageUrl: e.target.value },
                    }))
                  }
                  placeholder={isAr ? "/images/... أو https://..." : "/images/... or https://..."}
                  className="h-10 bg-background"
                />
                {!heroUrlValid && (
                  <p className="text-[11px] font-medium text-destructive">
                    {isAr
                      ? "يجب أن يبدأ الرابط بـ https:// أو http:// أو / أو data:image/"
                      : "URL must start with https://, http://, /, or data:image/"}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 sm:col-span-6">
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

        {/* Categories: Visibility, Order & Images */}
        <section className="space-y-5 rounded-xl border border-border bg-card p-5">
          <div className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                {isAr
                  ? "ترتيب الأقسام وصورها وظهورها"
                  : "Category Visibility, Ordering & Thumbnails"}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {isAr
                  ? "رتّب ظهور الأقسام في الصفحة الرئيسية والمتجر أو استبدل صورة أي قسم محلياً."
                  : "Reorder categories across the storefront & header menus, toggle visibility, or upload custom thumbnails."}
              </p>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {orderedCategories.map((cat, idx) => {
                const enabled = storeConfig.appearance.enabledCategories.includes(cat.id);
                const hasCustomImg = Boolean(storeConfig.appearance.categoryImages?.[cat.id]);
                return (
                  <div
                    key={cat.id}
                    className={cn(
                      "flex flex-col gap-2.5 rounded-xl border p-3 transition-colors",
                      enabled
                        ? "border-primary/40 bg-surface/60"
                        : "border-border bg-background opacity-75",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
                          <StoreImage
                            src={cat.image}
                            alt={cat.name[locale]}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-foreground">
                            <span className="tabular-nums text-muted-foreground me-1.5">
                              {idx + 1}.
                            </span>
                            {cat.name[locale]}
                          </p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {cat.subtitle[locale]}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveCategory(cat.id, -1)}
                          aria-label={
                            isAr ? `تحريك ${cat.name.ar} للأعلى` : `Move ${cat.name.en} up`
                          }
                          className="inline-flex h-9 w-9 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === orderedCategories.length - 1}
                          onClick={() => handleMoveCategory(cat.id, 1)}
                          aria-label={
                            isAr ? `تحريك ${cat.name.ar} للأسفل` : `Move ${cat.name.en} down`
                          }
                          className="inline-flex h-9 w-9 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <Switch
                          checked={enabled}
                          onCheckedChange={() => handleToggleCategory(cat.id)}
                          aria-label={cat.name[locale]}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2">
                      <label className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-border bg-background px-2.5 text-[11px] font-medium text-foreground hover:bg-surface">
                        <Upload className="h-3 w-3 text-primary" aria-hidden="true" />
                        <span>{isAr ? "تغيير الصورة" : "Upload Thumbnail"}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            handleImageUpload(
                              e,
                              (result) => handleUpdateCategoryImage(cat.id, result),
                              isAr
                                ? `تم تحديث صورة قسم ${cat.name.ar}.`
                                : `Updated thumbnail for ${cat.name.en}.`,
                            )
                          }
                          className="sr-only"
                        />
                      </label>
                      {hasCustomImg && (
                        <button
                          type="button"
                          onClick={() => handleUpdateCategoryImage(cat.id, "")}
                          className="cursor-pointer text-[11px] font-medium text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                        >
                          {isAr ? "استعادة الصورة الافتراضية" : "Reset image"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-3 border-t border-border pt-5">
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                {isAr ? "ترتيب وظهور أقسام الصفحة الرئيسية" : "Homepage Section Order & Visibility"}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {isAr
                  ? "تحكم في ترتيب ظهور الأقسام أسفل البانر الرئيسي وإظهارها أو إخفائها."
                  : "Reorder homepage sections below the hero and toggle visibility dynamically."}
              </p>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {orderedSections.map((secKey, idx) => {
                const enabled = storeConfig.appearance.visibleSections[secKey];
                const label = sectionLabelByKey[secKey];
                return (
                  <div
                    key={secKey}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <span className="truncate text-xs font-medium text-foreground">
                        <span className="tabular-nums text-muted-foreground me-1.5">
                          {idx + 1}.
                        </span>
                        {label[locale]}
                      </span>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveSection(secKey, -1)}
                        aria-label={isAr ? `تحريك ${label.ar} للأعلى` : `Move ${label.en} up`}
                        className="inline-flex h-9 w-9 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === orderedSections.length - 1}
                        onClick={() => handleMoveSection(secKey, 1)}
                        aria-label={isAr ? `تحريك ${label.ar} للأسفل` : `Move ${label.en} down`}
                        className="inline-flex h-9 w-9 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-md border border-border bg-surface text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <Switch
                        checked={enabled}
                        onCheckedChange={(checked) =>
                          updateStoreConfig((prev) => ({
                            ...prev,
                            appearance: {
                              ...prev.appearance,
                              visibleSections: {
                                ...prev.appearance.visibleSections,
                                [secKey]: checked,
                              },
                            },
                          }))
                        }
                        aria-label={label[locale]}
                      />
                    </div>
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
    const invalidEmail = Boolean(validation.errors["business.email"]);
    const invalidPhone = Boolean(validation.errors["business.phone"]);
    const invalidWa = Boolean(validation.errors["business.whatsappNumber"]);
    const invalidMapsUrl = Boolean(validation.errors["business.googleMapsUrl"]);
    const invalidIgUrl = Boolean(validation.errors["business.instagramUrl"]);
    const invalidXUrl = Boolean(validation.errors["business.xUrl"]);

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
            {formattedSaveTime && (
              <p className="tabular-nums mt-1 text-[11px] font-medium text-primary">
                {isAr
                  ? `آخر حفظ محلي: ${formattedSaveTime}`
                  : `Last local update: ${formattedSaveTime}`}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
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
            <Button
              type="button"
              size="sm"
              onClick={confirmLocalSave}
              className="h-10 gap-2 bg-primary px-4 text-primary-foreground hover:bg-primary-hover"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "تأكيد الحفظ" : "Save Locally"}</span>
            </Button>
          </div>
        </div>

        {businessErrors.length > 0 && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-xs text-destructive"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="space-y-0.5">
              {businessErrors.map((msg) => (
                <p key={msg}>{msg}</p>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-phone" className="text-xs font-medium text-foreground">
              {isAr ? "رقم الهاتف" : "Phone Number"}
            </label>
            <Input
              id="adm-biz-phone"
              dir="ltr"
              aria-invalid={invalidPhone}
              value={storeConfig.business.phone}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, phone: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
            {validation.errors["business.phone"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["business.phone"]}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-wa" className="text-xs font-medium text-foreground">
              {isAr ? "رقم واتساب" : "WhatsApp Number"}
            </label>
            <Input
              id="adm-biz-wa"
              dir="ltr"
              aria-invalid={invalidWa}
              value={storeConfig.business.whatsappNumber}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, whatsappNumber: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
            {validation.errors["business.whatsappNumber"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["business.whatsappNumber"]}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-email" className="text-xs font-medium text-foreground">
              {isAr ? "البريد الإلكتروني" : "Email Address"}
            </label>
            <Input
              id="adm-biz-email"
              dir="ltr"
              type="email"
              aria-invalid={invalidEmail}
              value={storeConfig.business.email}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, email: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
            {validation.errors["business.email"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["business.email"]}
              </p>
            )}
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
              aria-invalid={invalidMapsUrl}
              value={storeConfig.business.googleMapsUrl}
              onChange={(e) =>
                updateStoreConfig((prev) => ({
                  ...prev,
                  business: { ...prev.business, googleMapsUrl: e.target.value },
                }))
              }
              className="h-10 bg-background"
            />
            {validation.errors["business.googleMapsUrl"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["business.googleMapsUrl"]}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-ig" className="text-xs font-medium text-foreground">
              {isAr ? "رابط إنستغرام (Instagram)" : "Instagram URL"}
            </label>
            <Input
              id="adm-biz-ig"
              type="url"
              dir="ltr"
              aria-invalid={invalidIgUrl}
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
            {validation.errors["business.instagramUrl"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["business.instagramUrl"]}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-biz-x" className="text-xs font-medium text-foreground">
              {isAr ? "رابط إكس (X / Twitter)" : "X / Twitter URL"}
            </label>
            <Input
              id="adm-biz-x"
              type="url"
              dir="ltr"
              aria-invalid={invalidXUrl}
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
            {validation.errors["business.xUrl"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["business.xUrl"]}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (mode === "localization") {
    return (
      <section className="space-y-6 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold text-foreground">
              {isAr ? "اللغات والعملة وقواعد التوصيل" : "Languages, Currency & Delivery Rules"}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {isAr
                ? "تحكم في اللغات المفعّلة بالمتجر، العملة، وحد التوصيل المجاني."
                : "Configure enabled storefront languages, display currency, and delivery thresholds."}
            </p>
            {formattedSaveTime && (
              <p className="tabular-nums mt-1 text-[11px] font-medium text-primary">
                {isAr
                  ? `آخر حفظ محلي: ${formattedSaveTime}`
                  : `Last local update: ${formattedSaveTime}`}
              </p>
            )}
          </div>
          <Button
            type="button"
            size="sm"
            onClick={confirmLocalSave}
            className="h-10 gap-2 bg-primary px-4 text-primary-foreground hover:bg-primary-hover"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            <span>{isAr ? "تأكيد الحفظ" : "Save Locally"}</span>
          </Button>
        </div>

        {localizationErrors.length > 0 && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-3 text-xs text-destructive"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div className="space-y-0.5">
              {localizationErrors.map((msg) => (
                <p key={msg}>{msg}</p>
              ))}
            </div>
          </div>
        )}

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
          <p className="text-xs leading-relaxed text-muted-foreground">
            {isAr
              ? "الأسعار الأساسية في الكتالوج مسعّرة بالريال السعودي (ر.س). عند اختيار الدرهم الإماراتي (AED × 0.98) أو الدولار الأمريكي (USD × 0.27) تُعرض قيم تقديرية مقرّبة."
              : "Catalog base pricing is stored in SAR. Selecting AED (× 0.98) or USD (× 0.27) displays rounded approximate conversions."}
          </p>
        </div>

        <div className="grid gap-4 border-t border-border pt-5 sm:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="adm-free-threshold" className="text-xs font-medium text-foreground">
              {isAr ? "حد التوصيل المجاني (ر.س)" : "Free Delivery Threshold (SAR)"}
            </label>
            <Input
              id="adm-free-threshold"
              type="number"
              min={0}
              max={100000}
              aria-invalid={Boolean(validation.errors["localization.freeShippingThreshold"])}
              value={
                Number.isFinite(storeConfig.localization.freeShippingThreshold)
                  ? storeConfig.localization.freeShippingThreshold
                  : ""
              }
              onChange={(e) => {
                const raw = e.target.value.trim();
                const val = raw === "" ? Number.NaN : Number(raw);
                updateStoreConfig((prev) => ({
                  ...prev,
                  localization: { ...prev.localization, freeShippingThreshold: val },
                }));
              }}
              className="tabular-nums h-10 bg-background"
            />
            {validation.errors["localization.freeShippingThreshold"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["localization.freeShippingThreshold"]}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label htmlFor="adm-std-fee" className="text-xs font-medium text-foreground">
              {isAr ? "رسوم التوصيل القياسية (ر.س)" : "Standard Delivery Fee (SAR)"}
            </label>
            <Input
              id="adm-std-fee"
              type="number"
              min={0}
              max={100000}
              aria-invalid={Boolean(validation.errors["localization.standardShippingFee"])}
              value={
                Number.isFinite(storeConfig.localization.standardShippingFee)
                  ? storeConfig.localization.standardShippingFee
                  : ""
              }
              onChange={(e) => {
                const raw = e.target.value.trim();
                const val = raw === "" ? Number.NaN : Number(raw);
                updateStoreConfig((prev) => ({
                  ...prev,
                  localization: { ...prev.localization, standardShippingFee: val },
                }));
              }}
              className="tabular-nums h-10 bg-background"
            />
            {validation.errors["localization.standardShippingFee"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["localization.standardShippingFee"]}
              </p>
            )}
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
              aria-invalid={Boolean(validation.errors["localization.vatPercent"])}
              value={
                Number.isFinite(storeConfig.localization.vatPercent)
                  ? storeConfig.localization.vatPercent
                  : ""
              }
              onChange={(e) => {
                const raw = e.target.value.trim();
                const val = raw === "" ? Number.NaN : Number(raw);
                updateStoreConfig((prev) => ({
                  ...prev,
                  localization: { ...prev.localization, vatPercent: val },
                }));
              }}
              className="tabular-nums h-10 bg-background"
            />
            {validation.errors["localization.vatPercent"] && (
              <p className="text-[11px] font-medium text-destructive">
                {validation.errors["localization.vatPercent"]}
              </p>
            )}
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground sm:col-span-3">
            {isAr
              ? "تُضبط قيمة التوصيل المجاني ورسوم الشحن بالريال السعودي الأساسي (ر.س)، وتُحوّل تلقائياً إلى العملة المختارة في واجهة المتجر."
              : "Free delivery threshold and standard delivery fee are configured in base SAR and automatically converted when the storefront currency switches to AED or USD."}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">
            {isAr ? "سياسات المتجر القابلة للتعديل" : "Store Policies Editor"}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {isAr
              ? "تنعكس التعديلات فوراً على صفحات الشحن والاسترجاع والخصوصية والشروط العامة."
              : "Edits update the public Shipping, Returns, Privacy, and Terms pages immediately."}
          </p>
          {formattedSaveTime && (
            <p className="tabular-nums mt-1 text-[11px] font-medium text-primary">
              {isAr
                ? `آخر حفظ محلي: ${formattedSaveTime}`
                : `Last local update: ${formattedSaveTime}`}
            </p>
          )}
        </div>
        <Button
          type="button"
          size="sm"
          onClick={confirmLocalSave}
          className="h-10 gap-2 bg-primary px-4 text-primary-foreground hover:bg-primary-hover"
        >
          <Save className="h-4 w-4" aria-hidden="true" />
          <span>{isAr ? "تأكيد الحفظ" : "Save Locally"}</span>
        </Button>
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
              <LocalizedLink
                to={pol.to}
                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
              >
                <span>{isAr ? "فتح الصفحة" : "Open Public Page"}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </LocalizedLink>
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
