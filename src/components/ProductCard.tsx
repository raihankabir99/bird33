import { Link } from "@tanstack/react-router";
import { Heart, ShoppingBag } from "lucide-react";
import { getCategoryById, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, addToCart, isWishlisted, toggleWishlist, formatPrice } = useStore();
  const t = COPY[locale];
  const category = getCategoryById(product.category);
  const wishlisted = isWishlisted(product.id);
  const primaryImage = product.images[0] ?? "";

  return (
    <article className="card-product group flex flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-surface">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-full w-full">
          <img
            src={primaryImage}
            alt={product.name[locale]}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? t.product.savedWishlist : t.product.saveWishlist}
          className={cn(
            "absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-xs transition-colors hover:bg-background",
            wishlisted ? "text-primary" : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          {category && (
            <p className="text-xs font-medium text-muted-foreground">{category.name[locale]}</p>
          )}
          <Link
            to="/product/$slug"
            params={{ slug: product.slug }}
            className="line-clamp-2 text-sm font-semibold leading-snug text-foreground transition-colors hover:text-primary sm:text-base"
          >
            {product.name[locale]}
          </Link>
        </div>

        <div className="mt-auto flex items-baseline gap-2 pt-1">
          <span className="text-base font-semibold tracking-tight text-foreground">
            {formatPrice(product.priceSar)}
          </span>
          {product.compareAtSar && (
            <span className="text-xs text-muted-foreground line-through">
              {formatPrice(product.compareAtSar)}
            </span>
          )}
        </div>

        <Button
          type="button"
          size="sm"
          className="w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary-hover"
          onClick={() => addToCart(product.id, 1)}
          disabled={!product.inStock}
        >
          <ShoppingBag className="h-4 w-4" />
          {product.inStock ? t.product.addToCart : t.product.outOfStock}
        </Button>
      </div>
    </article>
  );
}
