import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Eye, Heart, ShoppingBag, Star } from "lucide-react";
import { getCategoryById, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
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
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="block h-full w-full"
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
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? t.product.savedWishlist : t.product.saveWishlist}
          aria-pressed={wishlisted}
          className={cn(
            "absolute top-3 end-3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-xs transition-colors hover:bg-background",
            wishlisted ? "text-primary" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
            <div className="flex min-w-0 items-center gap-1.5">
              {category && <span className="truncate font-medium">{category.name[locale]}</span>}
              <span aria-hidden="true">·</span>
              <span className="tabular-nums inline-flex shrink-0 items-center gap-1 text-foreground/80">
                <Star className="h-3 w-3 fill-accent-gold text-accent-gold" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </span>
            </div>
            {isSale && (
              <span className="shrink-0 text-xs font-semibold text-sale">
                {isAr ? "عرض خاص" : "Offer"}
              </span>
            )}
          </div>

          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="line-clamp-2 min-h-[2.625rem] text-sm font-semibold leading-snug text-foreground transition-colors hover:text-primary sm:text-base"
          >
            {product.name[locale]}
          </Link>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-1">
          <div className="flex items-baseline gap-2">
            <span
              className={cn(
                "tabular-nums text-base font-semibold tracking-tight",
                isSale ? "text-sale" : "text-foreground",
              )}
            >
              {formatPrice(product.priceSar)}
            </span>
            {product.compareAtSar && (
              <span className="tabular-nums text-xs text-muted-foreground line-through">
                {formatPrice(product.compareAtSar)}
              </span>
            )}
          </div>
          {!product.inStock && (
            <span className="text-xs font-medium text-muted-foreground">
              {t.product.outOfStock}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            className="h-10 min-w-0 flex-1 rounded-lg bg-primary text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            onClick={() => addToCart(product.id, 1)}
            disabled={!product.inStock}
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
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
