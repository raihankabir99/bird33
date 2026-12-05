import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Check,
  Expand,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Star,
  Truck,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { toast } from "sonner";
import { buildProductJsonLd, getStoreMetaTags, resolveMetaLocale } from "@/config/store-config";
import { getCategoryById, getProductBySlug, PRODUCTS } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { getCurrencyConversionNote } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ProductCard } from "@/components/ProductCard";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { CustomerEngagementSection } from "@/components/CustomerEngagementSection";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return { product: product ?? null };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    const metaLocale = resolveMetaLocale();
    const pageTitle = product
      ? product.name
      : { en: "Product Unavailable", ar: "المنتج غير متوفر" };
    const description = product
      ? product.shortDescription
      : {
          en: "Explore curated pet food, beds, cages, grooming, and accessories.",
          ar: "تصفح أغذية الحيوانات الأليفة والأسرّة والأقفاص ومستلزمات العناية والإكسسوارات.",
        };

    const productSchema = product ? buildProductJsonLd(product, metaLocale) : null;

    return {
      meta: getStoreMetaTags({ pageTitle, description, ogType: "product", locale: metaLocale }),
      ...(productSchema
        ? {
            scripts: [
              {
                type: "application/ld+json",
                children: productSchema,
              },
            ],
          }
        : {}),
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const {
    locale,
    storeConfig,
    addToCart,
    isWishlisted,
    toggleWishlist,
    recordRecentlyViewed,
    formatPrice,
  } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
    setZoomOpen(false);
    if (product?.id) {
      recordRecentlyViewed(product.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  if (!product) {
    return (
      <div className="container-store py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-foreground">
          {t.product.notFound}
        </h1>
        <Button
          asChild
          className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
        >
          <Link to="/shop" search={{}}>
            {t.product.backToShop}
          </Link>
        </Button>
      </div>
    );
  }

  const category = getCategoryById(product.category);
  const enabledSet = new Set(storeConfig.appearance.enabledCategories);
  if (!enabledSet.has(product.category)) {
    return (
      <CategoryDisabledNotice
        sectionNameEn={category?.name.en ?? "Product Category"}
        sectionNameAr={category?.name.ar ?? "قسم المنتج"}
      />
    );
  }

  const activeImage = product.images[selectedImageIdx] ?? product.images[0] ?? "";
  const wishlisted = isWishlisted(product.id);
  const isSale = Boolean(product.compareAtSar && product.compareAtSar > product.priceSar);
  const currencyNote = getCurrencyConversionNote(storeConfig.localization.currency, locale);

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
        ? `مرحباً، أود الاستفسار عن المنتج: ${product.name.ar}`
        : `Hello, I would like to enquire about: ${product.name.en}`,
    );
    window.location.href = `https://wa.me/${num}?text=${text}`;
  };

  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const visibleCatalog = PRODUCTS.filter(
    (item) => !hiddenSet.has(item.id) && enabledSet.has(item.category),
  );
  const related = visibleCatalog
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4);
  const fallbackRelated =
    related.length >= 4
      ? related
      : [
          ...related,
          ...visibleCatalog.filter(
            (item) => item.id !== product.id && !related.some((r) => r.id === item.id),
          ),
        ].slice(0, 4);

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: t.nav.shop, to: "/shop", search: {} },
          ...(category
            ? [
                {
                  label: category.name[locale],
                  to: "/shop" as const,
                  search: { category: category.id },
                },
              ]
            : []),
          { label: product.name[locale] },
        ]}
      />

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Sticky Image Gallery */}
        <div className="space-y-4 lg:sticky lg:top-24 lg:col-span-6">
          <div className="group relative overflow-hidden rounded-2xl border border-border bg-surface">
            <StoreImage
              src={activeImage}
              priority
              alt={product.name[locale]}
              fallbackLabel={product.name[locale]}
              className={cn(
                "aspect-[4/4.3] w-full object-cover",
                product.category === "birds" ? "object-[center_22%]" : "object-center",
              )}
            />
            {activeImage && (
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label={t.product.zoomImage}
                className="absolute bottom-3 end-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border bg-background/90 text-foreground backdrop-blur-xs transition-colors hover:bg-background"
              >
                <Expand className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => {
                const isSelected = idx === selectedImageIdx;
                return (
                  <button
                    key={`${product.id}-thumb-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={t.product.imageThumb.replace("{index}", String(idx + 1))}
                    aria-current={isSelected ? "true" : undefined}
                    className={cn(
                      "cursor-pointer overflow-hidden rounded-xl border bg-surface transition-all",
                      isSelected
                        ? "border-primary ring-2 ring-primary/25"
                        : "border-border opacity-75 hover:opacity-100",
                    )}
                  >
                    <StoreImage
                      src={img}
                      alt={`${product.name[locale]} ${idx + 1}`}
                      className="aspect-square w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Contiguous Purchase Module */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="space-y-3 border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-muted-foreground sm:text-sm">
              {category && <span>{category.name[locale]}</span>}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums inline-flex items-center gap-1 text-foreground">
                <Star
                  className="h-3.5 w-3.5 fill-accent-gold text-accent-gold"
                  aria-hidden="true"
                />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-muted-foreground">
                  ({product.reviewCount} {t.product.reviewsLabel})
                </span>
              </span>
              {isSale && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-sale">
                    {isAr ? "عرض خاص" : "Special Offer"}
                  </span>
                </>
              )}
            </div>

            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
              {product.name[locale]}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span
                className={cn(
                  "tabular-nums text-2xl font-semibold",
                  isSale ? "text-sale" : "text-foreground",
                )}
              >
                {formatPrice(product.priceSar)}
              </span>
              {product.compareAtSar && (
                <span className="tabular-nums text-base text-muted-foreground line-through">
                  {formatPrice(product.compareAtSar)}
                </span>
              )}
            </div>
            {currencyNote && <p className="text-xs text-muted-foreground">{currencyNote}</p>}

            <p
              className={cn(
                "inline-flex items-center gap-1.5 text-sm font-medium",
                product.inStock ? "text-primary" : "text-muted-foreground",
              )}
            >
              {product.inStock && <Check className="h-4 w-4" aria-hidden="true" />}
              <span>
                {product.inStock ? t.product.inStock : t.product.outOfStock} · {t.demoTag}
              </span>
            </p>
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">
            {product.description[locale]}
          </p>

          {/* Quantity + Cart + Wishlist + WhatsApp Enquiry */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="order-1 inline-flex h-12 items-center rounded-lg border border-border bg-card">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={t.product.decreaseQty}
                  className="flex h-full w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="tabular-nums w-10 text-center text-sm font-semibold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label={t.product.increaseQty}
                  className="flex h-full w-11 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <Button
                type="button"
                size="lg"
                className="order-3 h-12 w-full min-w-0 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary-hover sm:order-2 sm:w-auto sm:flex-1"
                disabled={!product.inStock}
                onClick={() => addToCart(product.id, quantity)}
              >
                <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums truncate">
                  {product.inStock
                    ? `${t.product.addToCart} — ${formatPrice(product.priceSar * quantity)}`
                    : t.product.outOfStock}
                </span>
              </Button>

              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label={wishlisted ? t.product.savedWishlist : t.product.saveWishlist}
                aria-pressed={wishlisted}
                className={cn(
                  "order-2 ms-auto h-12 w-12 shrink-0 rounded-lg bg-card sm:order-3 sm:ms-0",
                  wishlisted && "border-primary text-primary",
                )}
                onClick={() => toggleWishlist(product.id)}
              >
                <Heart className={cn("h-5 w-5", wishlisted && "fill-current")} aria-hidden="true" />
              </Button>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={handleWhatsAppEnquiry}
              className="h-11 w-full bg-card text-sm font-medium"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
              <span>
                {isAr ? "استفسار سريع عبر واتساب (معاينة)" : "WhatsApp Enquiry (Preview)"}
              </span>
            </Button>

            {/* Configurable Shipping & Return Policy Summary */}
            <div className="space-y-2 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{storeConfig.policies.shipping[locale]}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{storeConfig.policies.returns[locale]}</span>
              </div>
            </div>
          </div>

          {/* Specifications */}
          {product.specs.length > 0 && (
            <div className="space-y-3 border-t border-border pt-6">
              <h2 className="text-sm font-semibold text-foreground">{t.product.specsTitle}</h2>
              <dl className="divide-y divide-border rounded-xl border border-border bg-card">
                {product.specs.map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm"
                  >
                    <dt className="text-muted-foreground">{spec.label[locale]}</dt>
                    <dd className="text-end font-medium text-foreground">{spec.value[locale]}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <p className="text-xs text-muted-foreground">{t.product.demoNotice}</p>
        </div>
      </div>

      {/* Customer Engagement Preview: Reviews, Q&A & Keeper Photos */}
      <CustomerEngagementSection
        itemTitle={product.name[locale]}
        rating={product.rating}
        reviewCount={product.reviewCount}
        sampleImages={product.images}
      />

      {/* Complementary Essentials */}
      <section className="mt-16 border-t border-border pt-14">
        <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          {t.product.relatedTitle}
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {fallbackRelated.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Lightbox Preview Dialog */}
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-3xl overflow-hidden border-border bg-background p-2 sm:p-4">
          <DialogTitle className="sr-only">{product.name[locale]}</DialogTitle>
          <div className="overflow-hidden rounded-xl bg-surface">
            <StoreImage
              src={activeImage}
              alt={product.name[locale]}
              className="max-h-[80vh] w-full object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
