import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { getProductById } from "@/data/catalog";
import { COPY, type DemoOrder } from "@/data/store-copy";
import { FREE_SHIPPING_THRESHOLD_SAR } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";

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
    cartCount,
    cartSubtotal,
    shippingSar,
    cartTotal,
    setItemQuantity,
    removeFromCart,
    placeDemoOrder,
    formatPrice,
  } = useStore();
  const t = COPY[locale];
  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null);
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_SAR - cartSubtotal);
  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD_SAR) * 100));

  const handlePlaceDemoOrder = () => {
    const order = placeDemoOrder();
    if (order) {
      setLastOrder(order);
    }
  };

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb items={[{ label: t.nav.home, to: "/" }, { label: t.cart.title }]} />

      <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-6">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t.cart.title}
        </h1>
        {cartCount > 0 && (
          <p className="tabular-nums text-sm font-medium text-muted-foreground">
            {cartCount} {t.account.itemsLabel}
          </p>
        )}
      </div>

      {lastOrder && cart.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-border bg-surface p-8 text-center sm:p-12">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-primary">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
            {t.cart.orderConfirmedTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            {t.cart.orderConfirmedBody}
          </p>
          <div className="mx-auto mt-6 flex max-w-sm items-center justify-between rounded-xl border border-border bg-card px-5 py-3.5 text-sm">
            <span className="font-semibold text-foreground">{lastOrder.id}</span>
            <span className="tabular-nums font-semibold text-primary">
              {formatPrice(lastOrder.totalSar)}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/account">{t.cart.viewOrders}</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-card px-6">
              <Link to="/shop" search={{}}>
                {t.cart.continueShopping}
              </Link>
            </Button>
          </div>
        </div>
      ) : cart.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-muted-foreground">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-lg font-semibold text-foreground">{t.cart.emptyTitle}</p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">{t.cart.emptySub}</p>
          <Button
            asChild
            className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/shop" search={{}}>
              {t.cart.continueShopping}
            </Link>
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="space-y-2 rounded-xl border border-border bg-surface px-5 py-3.5">
              <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                {remainingForFree === 0 && (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                )}
                <span>
                  {remainingForFree > 0
                    ? t.cart.freeShippingHint.replace("{amount}", formatPrice(remainingForFree))
                    : t.cart.freeShippingUnlocked}
                </span>
              </p>
              <div
                className="h-1.5 w-full overflow-hidden rounded-full bg-border"
                role="progressbar"
                aria-valuenow={progressPct}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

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
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-surface"
                    >
                      <StoreImage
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
                      <p className="tabular-nums text-sm text-muted-foreground">
                        {formatPrice(product.priceSar)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <div className="inline-flex items-center rounded-lg border border-border bg-background">
                        <button
                          type="button"
                          onClick={() => setItemQuantity(line.productId, line.quantity - 1)}
                          aria-label={`${t.cart.decreaseQty}: ${product.name[locale]}`}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Minus className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums w-8 text-center text-sm font-semibold">
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => setItemQuantity(line.productId, line.quantity + 1)}
                          aria-label={`${t.cart.increaseQty}: ${product.name[locale]}`}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="tabular-nums min-w-24 text-end text-base font-semibold text-foreground">
                        {formatPrice(product.priceSar * line.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.productId)}
                        aria-label={`${t.cart.remove}: ${product.name[locale]}`}
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.cart.subtotal}</span>
                  <span className="tabular-nums">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.cart.shipping}</span>
                  <span className="tabular-nums">
                    {shippingSar === 0 ? t.cart.freeShipping : formatPrice(shippingSar)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-lg font-semibold text-foreground">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{formatPrice(cartTotal)}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{t.cart.vatNote}</p>
              <Button
                type="button"
                size="lg"
                className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
                onClick={handlePlaceDemoOrder}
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
