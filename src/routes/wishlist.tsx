import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { getProductById, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/wishlist")({
  head: () => ({
    meta: [
      { title: "Saved Wishlist — Bird Lovers (هواة الببغاء)" },
      {
        name: "description",
        content:
          "View your saved parrots, cages, organic bird food, and accessories at Bird Lovers.",
      },
      { property: "og:title", content: "Saved Wishlist — Bird Lovers (هواة الببغاء)" },
      {
        property: "og:description",
        content: "Keep track of your favorite bird supplies and companion parrots.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WishlistPage,
});

function WishlistPage() {
  const { locale, wishlist } = useStore();
  const t = COPY[locale];
  const savedProducts = wishlist
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item));

  return (
    <div className="container-store py-10 lg:py-14">
      <div className="space-y-1.5 border-b border-border pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t.wishlist.title}
        </h1>
        <p className="text-sm text-muted-foreground">{t.wishlist.subtitle}</p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted-foreground">
            <Heart className="h-5 w-5" />
          </div>
          <p className="mt-4 text-lg font-semibold text-foreground">{t.wishlist.emptyTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t.wishlist.emptySub}</p>
          <Button
            asChild
            className="mt-6 bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/shop" search={{}}>
              {t.cart.continueShopping}
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
