import { useEffect, useState } from "react";
import { ArrowRight, Check, Heart, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { toast } from "sonner";
import { getCategoryById, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { getCurrencyConversionNote } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { LocalizedLink } from "@/components/LocalizedLink";
import { StoreImage } from "@/components/StoreImage";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { cn } from "@/lib/utils";

interface ProductQuickViewDialogProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductQuickViewDialog({
  product,
  open,
  onOpenChange,
}: ProductQuickViewDialogProps) {
  const { locale, storeConfig, addToCart, isWishlisted, toggleWishlist, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
  }, [product?.id, open]);

  if (!product) {
    return null;
  }

  const category = getCategoryById(product.category);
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-3xl max-h-[90vh] gap-0 overflow-y-auto rounded-2xl border-border bg-card p-0">
        <div className="grid md:grid-cols-12">
          {/* Media Column */}
          <div className="flex flex-col gap-3 border-b border-border bg-surface p-4 sm:p-5 md:col-span-5 md:border-b-0 md:border-e">
            <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-background">
              <StoreImage
                src={activeImage}
                priority
                alt={product.name[locale]}
                fallbackLabel={product.name[locale]}
                className={cn(
                  "h-full w-full object-cover",
                  product.category === "birds" ? "object-[center_22%]" : "object-center",
                )}
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((img, idx) => {
                  const isSelected = idx === selectedImageIdx;
                  return (
                    <button
                      key={`${product.id}-qv-thumb-${idx}`}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      aria-label={t.product.imageThumb.replace("{index}", String(idx + 1))}
                      aria-current={isSelected ? "true" : undefined}
                      className={cn(
                        "cursor-pointer overflow-hidden rounded-lg border bg-background transition-all",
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

          {/* Product Details Column */}
          <div className="flex flex-col gap-4 p-5 sm:p-6 md:col-span-7">
            <div className="space-y-2 border-b border-border pb-4 pe-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground">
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

              <DialogTitle className="font-display text-start text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl [text-wrap:balance]">
                {product.name[locale]}
              </DialogTitle>

              <div className="flex flex-wrap items-baseline justify-between gap-2 pt-0.5">
                <div className="flex items-baseline gap-2.5">
                  <span
                    className={cn(
                      "tabular-nums text-xl font-semibold tracking-tight",
                      isSale ? "text-sale" : "text-foreground",
                    )}
                  >
                    {formatPrice(product.priceSar)}
                  </span>
                  {product.compareAtSar && (
                    <span className="tabular-nums text-sm text-muted-foreground line-through">
                      {formatPrice(product.compareAtSar)}
                    </span>
                  )}
                </div>

                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-medium",
                    product.inStock ? "text-primary" : "text-muted-foreground",
                  )}
                >
                  {product.inStock && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{product.inStock ? t.product.inStock : t.product.outOfStock}</span>
                </span>
              </div>
              {currencyNote && <p className="text-xs text-muted-foreground">{currencyNote}</p>}
            </div>

            <DialogDescription className="text-start text-sm leading-relaxed text-muted-foreground">
              {product.description[locale]}
            </DialogDescription>

            <p className="text-xs text-muted-foreground">{t.product.demoNotice}</p>

            {product.specs.length > 0 && (
              <dl className="divide-y divide-border rounded-xl border border-border bg-surface text-xs">
                {product.specs.slice(0, 4).map((spec, idx) => (
                  <div
                    key={idx}
                    className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-3.5 py-2.5"
                  >
                    <dt className="text-muted-foreground">{spec.label[locale]}</dt>
                    <dd className="text-end font-medium text-foreground">{spec.value[locale]}</dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Quantity, Add to Cart, Wishlist */}
            <div className="mt-auto space-y-2.5 pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="order-1 inline-flex h-11 items-center rounded-lg border border-border bg-background">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label={t.product.decreaseQty}
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="tabular-nums w-8 text-center text-sm font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label={t.product.increaseQty}
                    className="flex h-full w-10 cursor-pointer items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                <Button
                  type="button"
                  className="order-3 h-11 w-full min-w-0 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary-hover sm:order-2 sm:w-auto sm:flex-1"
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
                    "order-2 ms-auto h-11 w-11 shrink-0 rounded-lg bg-background sm:order-3 sm:ms-0",
                    wishlisted && "border-primary text-primary",
                  )}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Heart
                    className={cn("h-4 w-4", wishlisted && "fill-current")}
                    aria-hidden="true"
                  />
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleWhatsAppEnquiry}
                  className="h-10 bg-background text-xs font-medium sm:text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
                  <span>{isAr ? "استفسار واتساب" : "WhatsApp Enquiry"}</span>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-10 bg-background text-xs font-medium sm:text-sm"
                >
                  <LocalizedLink
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    onClick={() => onOpenChange(false)}
                  >
                    <span>{isAr ? "عرض صفحة المنتج" : "View Full Details"}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                  </LocalizedLink>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
