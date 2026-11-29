import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingBag, Star, Truck } from "lucide-react";
import { getCategoryById, getProductBySlug, PRODUCTS } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return { product: product ?? null };
  },
  head: ({ loaderData }) => {
    const product = loaderData?.product;
    const title = product
      ? `${product.name.en} — Bird Lovers (هواة الببغاء)`
      : "Product Unavailable — Bird Lovers";
    const description = product
      ? `${product.shortDescription.en} SAR ${product.priceSar} at Bird Lovers Al Hofuf.`
      : "Explore birds, cages, nutrition, and accessories at Bird Lovers Al Hofuf.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "product" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { product } = Route.useLoaderData();
  const { locale, addToCart, isWishlisted, toggleWishlist, formatPrice } = useStore();
  const t = COPY[locale];
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedImageIdx(0);
    setQuantity(1);
  }, [product?.id]);

  if (!product) {
    return (
      <div className="container-store py-20 text-center">
        <h1 className="text-2xl font-semibold text-foreground">{t.product.notFound}</h1>
        <Button asChild className="mt-6 bg-primary text-primary-foreground hover:bg-primary-hover">
          <Link to="/shop" search={{}}>
            {t.product.backToShop}
          </Link>
        </Button>
      </div>
    );
  }

  const category = getCategoryById(product.category);
  const activeImage = product.images[selectedImageIdx] ?? product.images[0] ?? "";
  const wishlisted = isWishlisted(product.id);
  const related = PRODUCTS.filter(
    (item) => item.id !== product.id && item.category === product.category,
  ).slice(0, 4);
  const fallbackRelated =
    related.length >= 4
      ? related
      : [
          ...related,
          ...PRODUCTS.filter(
            (item) => item.id !== product.id && !related.some((r) => r.id === item.id),
          ),
        ].slice(0, 4);

  return (
    <div className="container-store py-8 lg:py-14">
      <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <Link
          to="/shop"
          search={category ? { category: category.id } : {}}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          <span>{category ? category.name[locale] : t.product.backToShop}</span>
        </Link>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Interactive Image Gallery */}
        <div className="space-y-4 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <img
              src={activeImage}
              alt={product.name[locale]}
              className="aspect-[4/4.6] w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  className={cn(
                    "overflow-hidden rounded-xl border bg-surface transition-all",
                    idx === selectedImageIdx
                      ? "border-primary ring-2 ring-primary/25"
                      : "border-border opacity-75 hover:opacity-100",
                  )}
                >
                  <img
                    src={img}
                    alt={`${product.name[locale]} ${idx + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info & Purchase Actions */}
        <div className="flex flex-col gap-6 lg:col-span-6">
          <div className="space-y-3 border-b border-border pb-6">
            <div className="flex items-center gap-3 text-xs font-medium text-muted-foreground">
              {category && <span>{category.name[locale]}</span>}
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-foreground">
                <Star className="h-3.5 w-3.5 fill-primary text-primary" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {product.name[locale]}
            </h1>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-2xl font-semibold text-foreground">
                {formatPrice(product.priceSar)}
              </span>
              {product.compareAtSar && (
                <span className="text-base text-muted-foreground line-through">
                  {formatPrice(product.compareAtSar)}
                </span>
              )}
            </div>

            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
              <Check className="h-4 w-4" />
              {product.inStock ? t.product.inStock : t.product.outOfStock}
            </p>
          </div>

          <p className="text-base leading-relaxed text-muted-foreground">
            {product.description[locale]}
          </p>

          {/* Quantity + Add to Cart + Wishlist */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-lg border border-border bg-background">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-11 items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-11 items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                type="button"
                size="lg"
                className="h-12 flex-1 rounded-lg bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
                disabled={!product.inStock}
                onClick={() => addToCart(product.id, quantity)}
              >
                <ShoppingBag className="h-4 w-4" />
                {t.product.addToCart} — {formatPrice(product.priceSar * quantity)}
              </Button>

              <Button
                type="button"
                size="icon"
                variant="outline"
                aria-label={wishlisted ? t.product.savedWishlist : t.product.saveWishlist}
                className={cn("h-12 w-12 rounded-lg", wishlisted && "border-primary text-primary")}
                onClick={() => toggleWishlist(product.id)}
              >
                <Heart className={cn("h-5 w-5", wishlisted && "fill-current")} />
              </Button>
            </div>

            <div className="flex items-center gap-2 rounded-xl bg-surface px-4 py-3 text-xs text-muted-foreground">
              <Truck className="h-4 w-4 shrink-0 text-primary" />
              <span>{t.product.deliveryNote}</span>
            </div>
          </div>

          {/* Specifications */}
          <div className="space-y-3 border-t border-border pt-6">
            <h2 className="text-sm font-semibold text-foreground">{t.product.specsTitle}</h2>
            <dl className="divide-y divide-border rounded-xl border border-border">
              {product.specs.map((spec, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                >
                  <dt className="text-muted-foreground">{spec.label[locale]}</dt>
                  <dd className="text-end font-medium text-foreground">{spec.value[locale]}</dd>
                </div>
              ))}
            </dl>
            <p className="text-xs text-muted-foreground">{t.product.demoNotice}</p>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-border pt-14">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          {t.product.relatedTitle}
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fallbackRelated.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
