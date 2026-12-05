import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Expand, FileText, GitCompareArrows, Heart, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import { buildProductJsonLd, getStoreMetaTags, resolveMetaLocale } from "@/config/store-config";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { BIRD_PROFILES, getBirdByIdOrSlug, getBirdProducts } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { getCurrencyConversionNote } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";
import { BirdCard } from "@/components/BirdCard";
import { CustomerEngagementSection } from "@/components/CustomerEngagementSection";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/birds/$id")({
  loader: ({ params }) => {
    const bird = getBirdByIdOrSlug(params.id);
    return { bird: bird ?? null };
  },
  head: ({ loaderData }) => {
    const bird = loaderData?.bird;
    const metaLocale = resolveMetaLocale();
    const pageTitle = bird ? bird.name : { en: "Bird Profile", ar: "ملف الطائر" };
    const description = bird
      ? bird.shortDescription
      : {
          en: "Companion bird profile and care guidance.",
          ar: "ملف تعريفي للطائر الأليف مع إرشادات العناية والتغذية.",
        };
    const birdSchema = bird ? buildProductJsonLd(bird, metaLocale) : null;
    return {
      meta: getStoreMetaTags({ pageTitle, description, ogType: "product", locale: metaLocale }),
      ...(birdSchema
        ? {
            scripts: [
              {
                type: "application/ld+json",
                children: birdSchema,
              },
            ],
          }
        : {}),
    };
  },
  component: BirdDetailPage,
});

function BirdDetailPage() {
  const { bird } = Route.useLoaderData();
  const {
    locale,
    storeConfig,
    addToCart,
    isWishlisted,
    toggleWishlist,
    isCompared,
    toggleCompare,
    recordRecentlyViewed,
    formatPrice,
  } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setZoomOpen(false);
    if (bird?.id) {
      recordRecentlyViewed(bird.id);
    }
  }, [bird?.id, recordRecentlyViewed]);

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return <CategoryDisabledNotice sectionNameEn="Birds Catalog" sectionNameAr="قسم الطيور" />;
  }

  if (!bird) {
    return (
      <div className="container-store py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-foreground">
          {t.product.notFound}
        </h1>
        <Button asChild className="mt-6 h-11 bg-primary px-6 text-primary-foreground">
          <Link to="/birds">{isAr ? "العودة لقائمة الطيور" : "Back to Birds"}</Link>
        </Button>
      </div>
    );
  }

  const profile = BIRD_PROFILES[bird.id];
  const activeImage = bird.images[selectedImageIdx] ?? bird.images[0] ?? "";
  const wishlisted = isWishlisted(bird.id);
  const compared = isCompared(bird.id);
  const currencyNote = getCurrencyConversionNote(storeConfig.localization.currency, locale);
  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const relatedBirds = getBirdProducts()
    .filter((item) => item.id !== bird.id && !hiddenSet.has(item.id))
    .slice(0, 3);

  const handleWhatsAppEnquiry = () => {
    const num = storeConfig.business.whatsappNumber.replace(/[^\d]/g, "");
    if (!num || num === "966500000000") {
      toast.info(
        isAr
          ? "معاينة زر واتساب: رقم الواتساب التجاري غير مهيأ حالياً."
          : "WhatsApp enquiry preview: no live store WhatsApp number is configured.",
      );
      return;
    }
    const text = encodeURIComponent(
      isAr
        ? `مرحباً، أود الاستفسار عن الطائر: ${bird.name.ar}`
        : `Hello, I would like to inquire about: ${bird.name.en}`,
    );
    window.location.href = `https://wa.me/${num}?text=${text}`;
  };

  const notProvidedLabel = isAr ? "غير مرفق" : "Documentation not provided";

  const infoRows = [
    {
      label: isAr ? "الفصيلة" : "Species",
      value: profile ? `${profile.species[locale]} (${profile.scientificName})` : null,
    },
    { label: isAr ? "العمر" : "Age", value: profile?.age?.[locale] ?? null },
    { label: isAr ? "الجنس" : "Gender", value: profile?.gender?.[locale] ?? null },
    {
      label: isAr ? "اللون / الطفرة" : "Color Mutation",
      value: profile?.colorMutation?.[locale] ?? null,
    },
    { label: isAr ? "المصدر" : "Origin", value: profile?.origin?.[locale] ?? null },
    { label: isAr ? "الغذاء" : "Diet", value: profile?.diet[locale] ?? null },
    { label: isAr ? "الطباع" : "Temperament", value: profile?.temperament[locale] ?? null },
  ].filter((row) => row.value !== null);

  const docRows = [
    {
      label: isAr ? "تقرير الحمض النووي (DNA)" : "DNA Report",
      value: profile?.documentation.dnaReport?.[locale] ?? notProvidedLabel,
    },
    {
      label: isAr ? "الشهادة الصحية" : "Health Certificate",
      value: profile?.documentation.healthCertificate?.[locale] ?? notProvidedLabel,
    },
    {
      label: isAr ? "سجل التطعيمات" : "Vaccination Record",
      value: profile?.documentation.vaccination?.[locale] ?? notProvidedLabel,
    },
    {
      label: isAr ? "وثائق المصدر" : "Origin Documentation",
      value: profile?.documentation.originDoc?.[locale] ?? notProvidedLabel,
    },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: t.nav.birds, to: "/birds" },
          { label: bird.name[locale] },
        ]}
      />

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Gallery */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-6">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface">
            <StoreImage
              src={activeImage}
              priority
              alt={bird.name[locale]}
              className="aspect-[4/4.6] w-full object-cover object-[center_22%]"
            />
            {activeImage && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={t.product.zoomImage}
                className="absolute bottom-3 end-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background/90 text-foreground"
              >
                <Expand className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
          {bird.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {bird.images.map((img, idx) => (
                <button
                  key={`${bird.id}-img-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={t.product.imageThumb.replace("{index}", String(idx + 1))}
                  aria-current={idx === selectedImageIdx ? "true" : undefined}
                  className={cn(
                    "focus-ring-inset cursor-pointer overflow-hidden rounded-xl border bg-surface transition-all",
                    idx === selectedImageIdx
                      ? "border-primary ring-2 ring-primary/25"
                      : "border-border opacity-75 hover:opacity-100",
                  )}
                >
                  <StoreImage
                    src={img}
                    alt={`${bird.name[locale]} ${idx + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Bird Overview & Profile */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="space-y-3 border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm">
              {profile && (
                <span className="font-medium text-primary">{profile.species[locale]}</span>
              )}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums inline-flex items-center gap-1 text-foreground">
                <Star
                  className="h-3.5 w-3.5 fill-accent-gold text-accent-gold"
                  aria-hidden="true"
                />
                {bird.rating.toFixed(1)} ({bird.reviewCount} {t.product.reviewsLabel})
              </span>
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
              {bird.name[locale]}
            </h1>

            <div className="flex items-baseline justify-between gap-3 pt-1">
              <span className="tabular-nums text-2xl font-semibold text-foreground">
                {formatPrice(bird.priceSar)}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1.5 text-sm font-medium",
                  bird.inStock ? "text-primary" : "text-muted-foreground",
                )}
              >
                {bird.inStock && <Check className="h-4 w-4" aria-hidden="true" />}
                {bird.inStock ? t.product.inStock : t.product.outOfStock} · {t.demoTag}
              </span>
            </div>
            {currencyNote && <p className="text-xs text-muted-foreground">{currencyNote}</p>}
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">
            {bird.description[locale]}
          </p>
          <p className="text-xs text-muted-foreground">{t.product.demoNotice}</p>

          {/* Primary Actions */}
          <div className="grid gap-3 sm:grid-cols-2">
            <Button
              type="button"
              size="lg"
              className="h-12 bg-primary text-primary-foreground hover:bg-primary-hover"
              disabled={!bird.inStock}
              onClick={() => addToCart(bird.id, 1)}
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span>{bird.inStock ? t.product.addToCart : t.product.outOfStock}</span>
            </Button>

            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={handleWhatsAppEnquiry}
              className="h-12 bg-card"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
              <span>{isAr ? "استفسار عبر واتساب" : "Inquire on WhatsApp"}</span>
            </Button>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              variant={compared ? "secondary" : "outline"}
              onClick={() => toggleCompare(bird.id)}
              className={cn("h-10 flex-1", compared && "text-primary")}
            >
              <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
              <span>
                {compared
                  ? isAr
                    ? "تمت الإضافة للمقارنة"
                    : "Added to Comparison"
                  : isAr
                    ? "أضف للمقارنة"
                    : "Add to Compare"}
              </span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={() => toggleWishlist(bird.id)}
              className={cn("h-10 flex-1", wishlisted && "border-primary text-primary")}
            >
              <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} aria-hidden="true" />
              <span>{wishlisted ? t.product.savedWishlist : t.product.saveWishlist}</span>
            </Button>
          </div>

          {/* Verified Bird Information */}
          <div className="space-y-3 border-t border-border pt-6">
            <h2 className="text-sm font-semibold text-foreground">
              {isAr ? "بيانات الطائر المتوفرة" : "Bird Information"}
            </h2>
            <dl className="divide-y divide-border rounded-xl border border-border bg-card">
              {infoRows.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="text-end font-medium text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Documentation Panel (Honest unverified fallback) */}
          <div className="space-y-3 border-t border-border pt-6">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-foreground">
                {isAr ? "الوثائق والفحوصات" : "Documentation & Certificates"}
              </h2>
            </div>
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface">
              {docRows.map((doc) => (
                <div
                  key={doc.label}
                  className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm"
                >
                  <dt className="text-muted-foreground">{doc.label}</dt>
                  <dd className="text-end text-xs font-medium text-muted-foreground">
                    {doc.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Care Requirements */}
          {profile && (
            <div className="space-y-2 rounded-xl border border-border bg-card p-5 text-sm">
              <h2 className="font-semibold text-foreground">
                {isAr ? "متطلبات العناية والقفص" : "Care & Housing Requirements"}
              </h2>
              <p className="text-muted-foreground">{profile.cageRequirement[locale]}</p>
              <p className="text-muted-foreground">{profile.careOverview[locale]}</p>
              <div className="flex flex-wrap gap-3 pt-2 text-xs">
                <Link to="/cage-guide" className="font-medium text-primary hover:underline">
                  {isAr ? "حاسبة مقاس القفص ←" : "Cage Size Guide →"}
                </Link>
                <Link to="/feeding-guide" className="font-medium text-primary hover:underline">
                  {isAr ? "دليل التغذية ←" : "Feeding Guide →"}
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Customer Engagement Preview */}
      <CustomerEngagementSection
        itemTitle={bird.name[locale]}
        rating={bird.rating}
        reviewCount={bird.reviewCount}
        sampleImages={bird.images}
      />

      {/* Related Birds */}
      <section className="mt-16 border-t border-border pt-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          {isAr ? "طيور أخرى متوفرة" : "Other Available Birds"}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {relatedBirds.map((item) => (
            <BirdCard key={item.id} bird={item} />
          ))}
        </div>
      </section>

      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl overflow-hidden border-border bg-background p-2 sm:p-4">
          <DialogTitle className="sr-only">{bird.name[locale]}</DialogTitle>
          <div className="overflow-hidden rounded-xl bg-surface">
            <StoreImage
              src={activeImage}
              alt={bird.name[locale]}
              className="max-h-[80vh] w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
