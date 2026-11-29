import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { getProductById } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { FREE_SHIPPING_THRESHOLD_SAR } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Shopping Cart — Bird Lovers (هواة الببغاء)" },
      {
        name: "description",
        content: "Review items, adjust quantities, and estimate SAR totals with Al Hofuf delivery.",
      },
      { property: "og:title", content: "Shopping Cart — Bird Lovers (هواة الببغاء)" },
      {
        property: "og:description",
        content:
          "Manage your Bird Lovers shopping cart with SAR pricing and local Al Hofuf delivery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const {
    locale,
    cart,
    cartSubtotal,
    shippingSar,
    cartTotal,
    setItemQuantity,
    removeFromCart,
    placeDemoOrder,
    formatPrice,
  } = useStore();
  const t = COPY[locale];
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_SAR - cartSubtotal);

  return (
    <div className="container-store py-10 lg:py-14">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {t.cart.title}
      </h1>

      {cart.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-20 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background text-muted-foreground">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <p className="mt-4 text-lg font-semibold text-foreground">{t.cart.emptyTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t.cart.emptySub}</p>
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
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            {remainingForFree > 0 && (
              <div className="rounded-xl border border-border bg-surface px-4 py-3 text-sm text-muted-foreground">
                {t.cart.freeShippingHint.replace("{amount}", formatPrice(remainingForFree))}
              </div>
            )}

            <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
              {cart.map((line) => {
                const product = getProductById(line.productId);
                if (!product) return null;
                return (
                  <li
                    key={line.productId}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-surface"
                    >
                      <img
                        src={product.images[0] ?? ""}
                        alt={product.name[locale]}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="min-w-0 flex-1 space-y-1">
                      <Link
                        to="/product/$slug"
                        params={{ slug: product.slug }}
                        className="text-base font-semibold text-foreground hover:text-primary"
                      >
                        {product.name[locale]}
                      </Link>
                      <p className="text-sm text-muted-foreground">
                        {formatPrice(product.priceSar)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="inline-flex items-center rounded-lg border border-border">
                        <button
                          type="button"
                          onClick={() => setItemQuantity(line.productId, line.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-medium">{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => setItemQuantity(line.productId, line.quantity + 1)}
                          aria-label="Increase quantity"
                          className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="min-w-24 text-end text-base font-semibold text-foreground">
                        {formatPrice(product.priceSar * line.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.productId)}
                        aria-label={t.cart.remove}
                        className="text-muted-foreground transition-colors hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.cart.subtotal}</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.cart.shipping}</span>
                  <span>{shippingSar === 0 ? t.cart.freeShipping : formatPrice(shippingSar)}</span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-lg font-semibold text-foreground">
                  <span>{t.cart.total}</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{t.cart.vatNote}</p>
              <Button
                type="button"
                size="lg"
                className="w-full bg-primary text-primary-foreground hover:bg-primary-hover"
                onClick={() => void placeDemoOrder()}
              >
                {t.cart.checkoutBtn}
              </Button>
              <p className="text-center text-xs text-muted-foreground">{t.cart.demoCheckoutNote}</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
