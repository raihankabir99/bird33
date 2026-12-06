import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { getProductById } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { getCurrencyConversionNote } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { StoreImage } from "@/components/StoreImage";
import { BrandLogo } from "@/components/BrandLogo";
import { LocalizedLink } from "@/components/LocalizedLink";

export function CartDrawer() {
  const {
    locale,
    isRtl,
    storeConfig,
    cart,
    cartCount,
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
  const currencyNote = getCurrencyConversionNote(storeConfig.localization.currency, locale);
  const freeThreshold = storeConfig.localization.freeShippingThreshold;
  const remainingForFree = freeThreshold > 0 ? Math.max(0, freeThreshold - cartSubtotal) : 0;
  const progressPct =
    freeThreshold > 0 ? Math.min(100, Math.round((cartSubtotal / freeThreshold) * 100)) : 100;

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent
        side={isRtl ? "left" : "right"}
        className="flex w-full flex-col gap-0 p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-6 py-5 text-start">
          <SheetTitle className="flex items-center gap-2.5 font-display text-xl font-semibold">
            <BrandLogo size="sm" />
            <span>{t.cart.title}</span>
            {cartCount > 0 && (
              <span className="tabular-nums font-sans text-sm font-normal text-muted-foreground">
                ({cartCount})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-surface text-muted-foreground">
              <ShoppingBag className="h-6 w-6" aria-hidden="true" />
            </div>
            <p className="text-base font-semibold text-foreground">{t.cart.emptyTitle}</p>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.cart.emptySub}
            </p>
            <Button
              asChild
              className="mt-2 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              <LocalizedLink to="/shop" search={{}} onClick={() => setCartOpen(false)}>
                {t.cart.continueShopping}
              </LocalizedLink>
            </Button>
          </div>
        ) : (
          <>
            <div className="space-y-2 border-b border-border bg-surface px-6 py-3">
              <p className="flex items-center gap-2 text-xs font-medium text-foreground">
                {remainingForFree === 0 && (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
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
                aria-label={locale === "ar" ? "تقدم التوصيل المجاني" : "Free shipping progress"}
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

            <ul className="flex-1 divide-y divide-border overflow-y-auto px-6">
              {cart.map((line) => {
                const product = getProductById(line.productId);
                if (!product) return null;
                return (
                  <li key={line.productId} className="flex gap-4 py-4">
                    <LocalizedLink
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      onClick={() => setCartOpen(false)}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-border bg-surface"
                    >
                      <StoreImage
                        src={product.images[0] ?? ""}
                        alt={product.name[locale]}
                        className="h-full w-full object-cover"
                      />
                    </LocalizedLink>
                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <LocalizedLink
                          to="/product/$slug"
                          params={{ slug: product.slug }}
                          onClick={() => setCartOpen(false)}
                          className="line-clamp-2 text-sm font-medium text-foreground hover:text-primary"
                        >
                          {product.name[locale]}
                        </LocalizedLink>
                        <button
                          type="button"
                          onClick={() => removeFromCart(line.productId)}
                          aria-label={`${t.cart.remove}: ${product.name[locale]}`}
                          className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-lg border border-border bg-background">
                          <button
                            type="button"
                            onClick={() => setItemQuantity(line.productId, line.quantity - 1)}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                            aria-label={`${t.cart.decreaseQty}: ${product.name[locale]}`}
                          >
                            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <span className="tabular-nums w-8 text-center text-xs font-semibold">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setItemQuantity(line.productId, line.quantity + 1)}
                            className="flex h-9 w-9 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground"
                            aria-label={`${t.cart.increaseQty}: ${product.name[locale]}`}
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="tabular-nums text-sm font-semibold text-foreground">
                          {formatPrice(product.priceSar * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="space-y-3 border-t border-border bg-surface/70 px-6 py-5">
              <div className="space-y-1.5 text-sm">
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
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {locale === "ar"
                      ? `ضريبة القيمة المضافة (${storeConfig.localization.vatPercent}%)`
                      : `Configured VAT (${storeConfig.localization.vatPercent}%)`}
                  </span>
                  <span>
                    {storeConfig.localization.vatPercent > 0
                      ? locale === "ar"
                        ? "مشمولة بالسعر"
                        : "Included"
                      : locale === "ar"
                        ? "غير مضافة"
                        : "Not applied"}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-2.5 text-base font-semibold text-foreground">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{formatPrice(cartTotal)}</span>
                </div>
              </div>
              {storeConfig.localization.vatPercent > 0 && (
                <p className="text-xs text-muted-foreground">{t.cart.vatNote}</p>
              )}
              {currencyNote && <p className="text-xs text-muted-foreground">{currencyNote}</p>}
              <p className="text-xs text-muted-foreground">{t.cart.demoCheckoutNote}</p>
              <div className="grid gap-2">
                <Button
                  type="button"
                  className="h-11 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
                  onClick={() => {
                    placeDemoOrder();
                    setCartOpen(false);
                  }}
                >
                  {t.cart.checkoutBtn}
                </Button>
                <Button asChild variant="outline" className="h-11 w-full bg-background">
                  <LocalizedLink to="/cart" onClick={() => setCartOpen(false)}>
                    {t.cart.viewFullCart}
                  </LocalizedLink>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
