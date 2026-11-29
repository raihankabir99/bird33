import { Link } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { getProductById } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { FREE_SHIPPING_THRESHOLD_SAR } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function CartDrawer() {
  const {
    locale,
    isRtl,
    cart,
    cartSubtotal,
    shippingSar,
    cartTotal,
    cartOpen,
    setCartOpen,
    setItemQuantity,
    removeFromCart,
    placeDemoOrder,
    formatPrice,
  } = useStore();
  const t = COPY[locale];
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD_SAR - cartSubtotal);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side={isRtl ? "left" : "right"}
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-5 text-start">
          <SheetTitle className="text-lg font-semibold">{t.cart.title}</SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-muted-foreground">
              <ShoppingBag className="h-5 w-5" />
            </div>
            <p className="text-base font-medium text-foreground">{t.cart.emptyTitle}</p>
            <p className="max-w-xs text-sm text-muted-foreground">{t.cart.emptySub}</p>
            <Button
              asChild
              className="mt-2 bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/shop" onClick={() => setCartOpen(false)}>
                {t.cart.continueShopping}
              </Link>
            </Button>
          </div>
        ) : (
          <>
            {remainingForFree > 0 && (
              <div className="border-b border-border bg-surface px-6 py-2.5 text-xs text-muted-foreground">
                {t.cart.freeShippingHint.replace("{amount}", formatPrice(remainingForFree))}
              </div>
            )}

            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {cart.map((line) => {
                const product = getProductById(line.productId);
                if (!product) return null;
                return (
                  <li key={line.productId} className="flex gap-4 py-4">
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      onClick={() => setCartOpen(false)}
                      className="h-20 w-16 shrink-0 overflow-hidden rounded-lg bg-surface"
                    >
                      <img
                        src={product.images[0] ?? ""}
                        alt={product.name[locale]}
                        className="h-full w-full object-cover"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to="/product/$slug"
                          params={{ slug: product.slug }}
                          onClick={() => setCartOpen(false)}
                          className="line-clamp-2 text-sm font-medium text-foreground hover:text-primary"
                        >
                          {product.name[locale]}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId)}
                          aria-label={t.cart.remove}
                          className="shrink-0 text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-border">
                          <button
                            type="button"
                            onClick={() => setItemQuantity(line.productId, line.quantity - 1)}
                            className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-7 text-center text-xs font-medium">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setItemQuantity(line.productId, line.quantity + 1)}
                            className="flex h-7 w-7 items-center justify-center text-muted-foreground hover:text-foreground"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold text-foreground">
                          {formatPrice(product.priceSar * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 border-t border-border bg-surface/60 px-6 py-5">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.cart.subtotal}</span>
                  <span>{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>{t.cart.shipping}</span>
                  <span>{shippingSar === 0 ? t.cart.freeShipping : formatPrice(shippingSar)}</span>
                </div>
                <div className="flex justify-between pt-2 text-base font-semibold text-foreground">
                  <span>{t.cart.total}</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{t.cart.demoCheckoutNote}</p>
              <div className="grid gap-2">
                <Button
                  type="button"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary-hover"
                  onClick={() => {
                    placeDemoOrder();
                    setCartOpen(false);
                  }}
                >
                  {t.cart.checkoutBtn}
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link to="/cart" onClick={() => setCartOpen(false)}>
                    {t.cart.viewFullCart}
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
