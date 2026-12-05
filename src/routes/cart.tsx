import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, CreditCard, Info, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { getProductById, type Product } from "@/data/catalog";
import { COPY, type DemoOrder } from "@/data/store-copy";
import { getCurrencyConversionNote } from "@/lib/commerce";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { StoreImage } from "@/components/StoreImage";
import { BrandLogo } from "@/components/BrandLogo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Shopping Cart & Checkout Preview", ar: "سلة التسوق ومعاينة الطلب" },
      description: {
        en: "Review cart items, adjust quantities, estimate totals, and test the frontend checkout preview.",
        ar: "مراجعة منتجات السلة وتعديل الكميات ومعاينة ملخص الطلب التجريبي في الواجهة.",
      },
      noIndex: true,
    }),
  }),
  component: CartPage,
});

function CartPage() {
  const {
    locale,
    storeConfig,
    cart,
    cartCount,
    cartSubtotal,
    shippingSar,
    cartTotal,
    setItemQuantity,
    removeFromCart,
    placeDemoOrder,
    recentlyViewedIds,
    formatPrice,
  } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const currencyNote = getCurrencyConversionNote(storeConfig.localization.currency, locale);
  const freeThreshold = storeConfig.localization.freeShippingThreshold;
  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const allowedCats = new Set(storeConfig.appearance.enabledCategories);
  const recentlyViewedProducts = recentlyViewedIds
    .map((id) => getProductById(id))
    .filter((p): p is Product => Boolean(p && !hiddenSet.has(p.id) && allowedCats.has(p.category)))
    .slice(0, 4);

  const [lastOrder, setLastOrder] = useState<DemoOrder | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");
  const [deliveryMethod, setDeliveryMethod] = useState<"delivery" | "pickup">("delivery");
  const [paymentMethod, setPaymentMethod] = useState<"mada" | "applepay" | "cod">("mada");
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [formError, setFormError] = useState("");

  const remainingForFree = Math.max(0, freeThreshold - cartSubtotal);
  const progressPct =
    freeThreshold > 0 ? Math.min(100, Math.round((cartSubtotal / freeThreshold) * 100)) : 100;

  const enabledPayments = [
    storeConfig.appearance.paymentMethods.mada && {
      id: "mada" as const,
      label: isAr ? "بطاقة مدى (معاينة)" : "Mada Card (Preview)",
    },
    storeConfig.appearance.paymentMethods.applePay && {
      id: "applepay" as const,
      label: isAr ? "Apple Pay (معاينة)" : "Apple Pay (Preview)",
    },
    storeConfig.appearance.paymentMethods.cod && {
      id: "cod" as const,
      label: isAr ? "الدفع عند الاستلام (معاينة)" : "Cash on Delivery (Preview)",
    },
  ].filter((x): x is { id: "mada" | "applepay" | "cod"; label: string } => Boolean(x));

  const activePaymentMethod = enabledPayments.some((opt) => opt.id === paymentMethod)
    ? paymentMethod
    : (enabledPayments[0]?.id ?? "mada");

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError("");
    if (
      !customerName.trim() ||
      !phone.trim() ||
      (deliveryMethod === "delivery" && (!city.trim() || !address.trim()))
    ) {
      setFormError(
        isAr
          ? "يرجى إدخال الاسم ورقم الجوال والمدينة وعنوان التوصيل."
          : "Please enter customer name, phone number, city, and delivery address.",
      );
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError(
        isAr
          ? "يرجى إدخال بريد إلكتروني صحيح أو ترك الحقل فارغاً."
          : "Please enter a valid email address or leave it blank.",
      );
      return;
    }
    if (!termsAccepted) {
      setFormError(
        isAr
          ? "يرجى تأكيد فهم أن هذه معاينة تجريبية بدون دفع حقيقي."
          : "Please confirm you understand this is a demo checkout preview.",
      );
      return;
    }
    const order = placeDemoOrder();
    if (order) {
      setLastOrder(order);
      setCheckoutOpen(false);
    }
  };

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb items={[{ label: t.nav.home, to: "/" }, { label: t.cart.title }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div className="flex items-center gap-3">
          <BrandLogo size="md" />
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {t.cart.title}
          </h1>
        </div>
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
            <span dir="ltr" className="font-mono font-semibold text-foreground">
              {lastOrder.id}
            </span>
            <span className="tabular-nums font-semibold text-primary">
              {formatPrice(lastOrder.totalSar)}
            </span>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/order-tracking">{isAr ? "معاينة تتبع الطلب" : "Track Demo Order"}</Link>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-card px-6">
              <Link to="/shop" search={{}}>
                {t.cart.continueShopping}
              </Link>
            </Button>
          </div>
        </div>
      ) : cart.length === 0 ? (
        <div className="space-y-12">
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

          {recentlyViewedProducts.length > 0 && (
            <section className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {isAr ? "شاهدته مؤخراً" : "Recently Viewed"}
                </h2>
                <Link
                  to="/shop"
                  search={{}}
                  className="text-xs font-medium text-primary hover:underline"
                >
                  {t.cart.continueShopping}
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {recentlyViewedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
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
                aria-label={isAr ? "تقدم التوصيل المجاني" : "Free shipping progress"}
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
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5"
                  >
                    <Link
                      to="/product/$slug"
                      params={{ slug: product.slug }}
                      className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-surface sm:h-24 sm:w-24"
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
                    <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end sm:gap-4">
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
                      <span className="tabular-nums text-end text-base font-semibold text-foreground sm:min-w-24">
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

            {/* Checkout Preview Form */}
            {checkoutOpen && (
              <form
                onSubmit={handleCheckoutSubmit}
                className="space-y-6 rounded-2xl border border-border bg-surface p-6"
              >
                <div className="border-b border-border pb-4">
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    {isAr ? "نموذج إتمام الطلب (معاينة واجهة)" : "Checkout Preview Form"}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    {isAr
                      ? "هذا النموذج للمعاينة فقط — لا يتم إرسال الطلب لنشاط تجاري أو تحصيل أي مبلغ."
                      : "Frontend-only checkout preview — no real payment is processed and no order is sent to a store."}
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="chk-name" className="text-xs font-medium text-foreground">
                      {isAr ? "الاسم الكامل *" : "Customer Name *"}
                    </label>
                    <Input
                      id="chk-name"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder={isAr ? "أدخل الاسم الكامل" : "Enter full name"}
                      className="h-11 bg-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="chk-phone" className="text-xs font-medium text-foreground">
                      {isAr ? "رقم الجوال *" : "Phone *"}
                    </label>
                    <Input
                      id="chk-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="+966 5..."
                      className="h-11 bg-background"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="chk-email" className="text-xs font-medium text-foreground">
                      {isAr ? "البريد الإلكتروني (اختياري)" : "Email (optional)"}
                    </label>
                    <Input
                      id="chk-email"
                      type="email"
                      dir="ltr"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder="name@example.com"
                      className="h-11 bg-background"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="chk-city" className="text-xs font-medium text-foreground">
                      {isAr ? "المدينة *" : "City *"}
                    </label>
                    <Input
                      id="chk-city"
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder={isAr ? "اسم المدينة" : "City name"}
                      className="h-11 bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <span id="delivery-option-label" className="text-xs font-medium text-foreground">
                    {isAr ? "طريقة الاستلام" : "Delivery Option"}
                  </span>
                  <div
                    role="group"
                    aria-labelledby="delivery-option-label"
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    <button
                      type="button"
                      aria-pressed={deliveryMethod === "delivery"}
                      onClick={() => setDeliveryMethod("delivery")}
                      className={cn(
                        "cursor-pointer rounded-xl border p-3.5 text-start text-xs transition-colors sm:text-sm",
                        deliveryMethod === "delivery"
                          ? "border-primary bg-card font-semibold text-primary"
                          : "border-border bg-background text-foreground",
                      )}
                    >
                      {isAr ? "توصيل محلي للعنوان" : "Local Delivery to Address"}
                    </button>
                    <button
                      type="button"
                      aria-pressed={deliveryMethod === "pickup"}
                      onClick={() => setDeliveryMethod("pickup")}
                      className={cn(
                        "cursor-pointer rounded-xl border p-3.5 text-start text-xs transition-colors sm:text-sm",
                        deliveryMethod === "pickup"
                          ? "border-primary bg-card font-semibold text-primary"
                          : "border-border bg-background text-foreground",
                      )}
                    >
                      {isAr ? "استلام من المتجر" : "In-Store Pickup"}
                    </button>
                  </div>
                </div>

                {deliveryMethod === "delivery" && (
                  <div className="space-y-1.5">
                    <label htmlFor="chk-address" className="text-xs font-medium text-foreground">
                      {isAr ? "عنوان التوصيل *" : "Delivery Address *"}
                    </label>
                    <Input
                      id="chk-address"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (formError) setFormError("");
                      }}
                      placeholder={isAr ? "الحي، الشارع، رقم المبنى" : "District, street, building"}
                      className="h-11 bg-background"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label htmlFor="chk-notes" className="text-xs font-medium text-foreground">
                    {isAr ? "ملاحظات إضافية (اختياري)" : "Additional Instructions (optional)"}
                  </label>
                  <Textarea
                    id="chk-notes"
                    rows={2}
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder={
                      isAr
                        ? "وقت التوصيل المفضل أو تعليمات إضافية..."
                        : "Preferred time window or gate instructions..."
                    }
                    className="bg-background"
                  />
                </div>

                {enabledPayments.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        id="payment-option-label"
                        className="text-xs font-medium text-foreground"
                      >
                        {isAr
                          ? "وسائل الدفع المفعّلة للعرض"
                          : "Configured Payment Options (Preview)"}
                      </span>
                      <CreditCard className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    </div>
                    <div
                      role="group"
                      aria-labelledby="payment-option-label"
                      className="grid gap-2.5 sm:grid-cols-3"
                    >
                      {enabledPayments.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          aria-pressed={activePaymentMethod === opt.id}
                          onClick={() => setPaymentMethod(opt.id)}
                          className={cn(
                            "cursor-pointer rounded-xl border px-3 py-2.5 text-xs transition-colors",
                            activePaymentMethod === opt.id
                              ? "border-primary bg-card font-semibold text-primary"
                              : "border-border bg-background text-muted-foreground",
                          )}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <label className="flex cursor-pointer items-center gap-2.5 text-xs text-muted-foreground">
                  <Checkbox
                    checked={termsAccepted}
                    onCheckedChange={(checked) => {
                      setTermsAccepted(checked === true);
                      if (formError) setFormError("");
                    }}
                  />
                  <span>
                    {isAr
                      ? "أؤكد أن هذا طلب تجريبي محفوظ بالمتصفح فقط ولن يتم خصم أي مبلغ حقيقي."
                      : "I understand this is a browser-local demo order and no real payment will occur."}
                  </span>
                </label>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap gap-3">
                  <Button
                    type="submit"
                    size="lg"
                    className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
                  >
                    {t.cart.checkoutBtn}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCheckoutOpen(false)}
                    className="h-11 bg-card"
                  >
                    {isAr ? "إغلاق النموذج" : "Hide Form"}
                  </Button>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="space-y-4 rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center gap-2.5 border-b border-border pb-3">
                <BrandLogo size="sm" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-foreground">
                    {storeConfig.identity.name[locale]}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {isAr ? "ملخص الطلب" : "Order Summary"}
                  </p>
                </div>
              </div>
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
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>
                    {isAr
                      ? `ضريبة القيمة المضافة (${storeConfig.localization.vatPercent}%)`
                      : `Configured VAT (${storeConfig.localization.vatPercent}%)`}
                  </span>
                  <span>
                    {storeConfig.localization.vatPercent > 0
                      ? isAr
                        ? "مشمولة بالسعر"
                        : "Included"
                      : isAr
                        ? "غير مضافة"
                        : "Not applied"}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-lg font-semibold text-foreground">
                  <span>{t.cart.total}</span>
                  <span className="tabular-nums">{formatPrice(cartTotal)}</span>
                </div>
              </div>
              {storeConfig.localization.vatPercent > 0 && (
                <p className="text-xs text-muted-foreground">{t.cart.vatNote}</p>
              )}
              {currencyNote && <p className="text-xs text-muted-foreground">{currencyNote}</p>}
              <p className="text-xs text-muted-foreground">
                {storeConfig.policies.shipping[locale]}
              </p>

              {!checkoutOpen ? (
                <Button
                  type="button"
                  size="lg"
                  className="h-12 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
                  onClick={() => setCheckoutOpen(true)}
                >
                  {isAr ? "متابعة لإتمام الطلب التجريبي" : "Proceed to Demo Checkout"}
                </Button>
              ) : (
                <div className="flex items-start gap-2 rounded-xl border border-border bg-card p-3 text-xs text-muted-foreground">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    {isAr
                      ? "أكمل نموذج إتمام الطلب التجريبي في القسم المقابل."
                      : "Complete the checkout preview form on the side."}
                  </span>
                </div>
              )}

              <p className="text-center text-xs text-muted-foreground">{t.cart.demoCheckoutNote}</p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
