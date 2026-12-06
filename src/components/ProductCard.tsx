import { useState } from "react";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { getCategoryById, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { LocalizedLink } from "@/components/LocalizedLink";
import { ProductQuickViewDialog } from "@/components/ProductQuickViewDialog";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const { locale, addToCart, isWishlisted, toggleWishlist, formatPrice } = useStore();
  const [localQuickViewOpen, setLocalQuickViewOpen] = useState(false);
  const isAr = locale === "ar";
  const t = COPY[locale];
  const category = getCategoryById(product.category);
  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0] ?? "";
  const isSale = Boolean(product.compareAtSar && product.compareAtSar > product.priceSar);

  return (
    <article className="card-product group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-[4/4.3] overflow-hidden bg-surface">
        <LocalizedLink
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="focus-ring-inset block h-full w-full"
          aria-label={product.name[locale]}
        >
          <StoreImage
            src={primaryImage}
            alt={product.name[locale]}
            fallbackLabel={product.name[locale]}
            className={cn(
              "h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]",
              product.category === "birds" ? "object-[center_22%]" : "object-center",
            )}
          />
        </LocalizedLink>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? t.product.savedWishlist : t.product.saveWishlist}
          aria-pressed={wishlisted}
          className={cn(
            "absolute top-2 end-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-xs transition-colors hover:bg-background sm:top-3 sm:end-3 sm:h-10 sm:w-10",
            wishlisted ? "text-primary" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-2.5 sm:gap-3 sm:p-4">
        <div className="space-y-1 sm:space-y-1.5">
          <div className="flex items-center justify-between gap-1 text-[11px] text-muted-foreground sm:gap-2 sm:text-xs">
            <div className="flex min-w-0 items-center gap-1 sm:gap-1.5">
              {category && <span className="truncate font-medium">{category.name[locale]}</span>}
              <span aria-hidden="true">·</span>
              <span
                aria-label={
                  isAr
                    ? `التقييم التجريبي ${product.rating.toFixed(1)} من 5`
                    : `Sample rating ${product.rating.toFixed(1)} out of 5`
                }
                className="tabular-nums inline-flex shrink-0 items-center gap-0.5 text-foreground/80 sm:gap-1"
              >
                <Star className="h-3 w-3 fill-accent-gold text-accent-gold" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </span>
            </div>
            {isSale && (
              <span className="shrink-0 text-[11px] font-semibold text-sale sm:text-xs">
                {isAr ? "عرض خاص" : "Offer"}
              </span>
            )}
          </div>

          <LocalizedLink
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="line-clamp-2 min-h-[2.375rem] text-[13px] font-semibold leading-snug text-foreground transition-colors hover:text-primary sm:min-h-[2.625rem] sm:text-base"
          >
            {product.name[locale]}
          </LocalizedLink>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-1.5 pt-1 sm:gap-2">
          <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
            <span
              className={cn(
                "tabular-nums text-sm font-semibold tracking-tight sm:text-base",
                isSale ? "text-sale" : "text-foreground",
              )}
            >
              {formatPrice(product.priceSar)}
            </span>
            {product.compareAtSar && (
              <span className="tabular-nums text-[11px] text-muted-foreground line-through sm:text-xs">
                {formatPrice(product.compareAtSar)}
              </span>
            )}
          </div>
          <span className="text-[11px] font-medium text-muted-foreground sm:text-xs">
            {product.inStock ? t.demoTag : `${t.product.outOfStock} · ${t.demoTag}`}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Button
            type="button"
            className="h-10 min-w-0 flex-1 gap-1.5 rounded-lg bg-primary px-2 text-xs font-medium text-primary-foreground hover:bg-primary-hover sm:px-3 sm:text-sm"
            onClick={() => addToCart(product.id, 1)}
            disabled={!product.inStock}
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
            <span className="truncate">
              {product.inStock ? t.product.addToCart : t.product.outOfStock}
            </span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => {
              if (onQuickView) {
                onQuickView(product);
              } else {
                setLocalQuickViewOpen(true);
              }
            }}
            aria-label={
              isAr ? `معاينة سريعة: ${product.name.ar}` : `Quick view: ${product.name.en}`
            }
            title={isAr ? "معاينة سريعة" : "Quick view"}
            className="h-10 w-10 shrink-0 rounded-lg border-border bg-card text-muted-foreground hover:bg-surface hover:text-foreground"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {!onQuickView && localQuickViewOpen && (
        <ProductQuickViewDialog
          product={product}
          open={localQuickViewOpen}
          onOpenChange={setLocalQuickViewOpen}
        />
      )}
    </article>
  );
}
