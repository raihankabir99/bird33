import { GitCompareArrows, Heart, Star } from "lucide-react";
import type { Product } from "@/data/catalog";
import { BIRD_PROFILES } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { LocalizedLink } from "@/components/LocalizedLink";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

interface BirdCardProps {
  bird: Product;
  layout?: "grid" | "list";
}

export function BirdCard({ bird, layout = "grid" }: BirdCardProps) {
  const { locale, isWishlisted, toggleWishlist, isCompared, toggleCompare, formatPrice } =
    useStore();
  const t = COPY[locale];
  const profile = BIRD_PROFILES[bird.id];
  const wishlisted = isWishlisted(bird.id);
  const compared = isCompared(bird.id);
  const primaryImage = bird.images[0] ?? "";
  const isAr = locale === "ar";

  return (
    <article
      className={cn(
        "card-product group flex overflow-hidden rounded-xl border border-border bg-card",
        layout === "list" ? "flex-col sm:flex-row" : "h-full flex-col",
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden bg-surface",
          layout === "list"
            ? "aspect-[4/3] w-full shrink-0 sm:aspect-auto sm:min-h-[14rem] sm:w-64"
            : "aspect-[4/5]",
        )}
      >
        <LocalizedLink
          to="/birds/$id"
          params={{ id: bird.slug }}
          className="focus-ring-inset block h-full w-full"
          aria-label={bird.name[locale]}
        >
          <StoreImage
            src={primaryImage}
            alt={bird.name[locale]}
            fallbackLabel={bird.name[locale]}
            className="h-full w-full object-cover object-[center_22%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        </LocalizedLink>
        <div className="absolute top-3 end-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(bird.id)}
            aria-label={wishlisted ? t.product.savedWishlist : t.product.saveWishlist}
            aria-pressed={wishlisted}
            className={cn(
              "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-xs transition-colors hover:bg-background",
              wishlisted ? "text-primary" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Heart className={cn("h-4 w-4", wishlisted && "fill-current")} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(bird.id)}
            aria-label={
              compared
                ? isAr
                  ? "إزالة من المقارنة"
                  : "Remove from comparison"
                : isAr
                  ? "إضافة للمقارنة"
                  : "Compare bird"
            }
            aria-pressed={compared}
            className={cn(
              "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-background/90 backdrop-blur-xs transition-colors hover:bg-background",
              compared
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            {profile && <span className="font-medium">{profile.species[locale]}</span>}
            {profile?.age && (
              <>
                <span aria-hidden="true">·</span>
                <span>{profile.age[locale]}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span
              aria-label={
                isAr
                  ? `التقييم التجريبي ${bird.rating.toFixed(1)} من 5`
                  : `Sample rating ${bird.rating.toFixed(1)} out of 5`
              }
              className="tabular-nums inline-flex items-center gap-1 text-foreground/85"
            >
              <Star className="h-3 w-3 fill-accent-gold text-accent-gold" aria-hidden="true" />
              {bird.rating.toFixed(1)}
            </span>
          </div>

          <LocalizedLink
            to="/birds/$id"
            params={{ id: bird.slug }}
            className="line-clamp-2 text-base font-semibold leading-snug text-foreground transition-colors hover:text-primary"
          >
            {bird.name[locale]}
          </LocalizedLink>

          <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            {bird.shortDescription[locale]}
          </p>
        </div>

        <div className="mt-auto flex flex-wrap items-baseline justify-between gap-2 pt-2">
          <span className="tabular-nums text-lg font-semibold tracking-tight text-foreground">
            {formatPrice(bird.priceSar)}
          </span>
          <span
            className={cn(
              "text-xs font-medium",
              bird.inStock ? "text-primary" : "text-muted-foreground",
            )}
          >
            {bird.inStock
              ? `${t.product.inStock} (${t.demoTag})`
              : `${t.product.outOfStock} (${t.demoTag})`}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <Button
            asChild
            className="h-10 rounded-lg bg-primary text-xs font-medium text-primary-foreground hover:bg-primary-hover sm:text-sm"
          >
            <LocalizedLink to="/birds/$id" params={{ id: bird.slug }}>
              {isAr ? "تفاصيل الطائر" : "View Profile"}
            </LocalizedLink>
          </Button>
          <Button
            type="button"
            variant={compared ? "secondary" : "outline"}
            onClick={() => toggleCompare(bird.id)}
            className={cn(
              "h-10 rounded-lg text-xs font-medium sm:text-sm",
              compared && "text-primary",
            )}
          >
            <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{compared ? (isAr ? "مضاف" : "Added") : isAr ? "مقارنة" : "Compare"}</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
