import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, Info, Package, Search, Truck, X } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/order-tracking")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Order Tracking (Demo)", ar: "تتبع الطلبات (معاينة)" },
      description: {
        en: "Frontend demo order tracking interface allowing visitors to look up browser-saved sample orders.",
        ar: "واجهة تتبع تجريبية تتيح استعراض حالة الطلبات المحفوظة محلياً في المتصفح.",
      },
    }),
  }),
  component: OrderTrackingPage,
});

function OrderTrackingPage() {
  const { locale, demoOrders, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [lookupInput, setLookupInput] = useState(demoOrders[0]?.id ?? "");
  const [selectedId, setSelectedId] = useState(demoOrders[0]?.id ?? "");

  const matchedOrder = demoOrders.find(
    (order) => order.id.toLowerCase() === selectedId.trim().toLowerCase(),
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSelectedId(lookupInput.trim());
  };

  const timelineSteps = [
    {
      label: isAr ? "حفظ الطلب في المعاينة" : "Demo Order Saved",
      detail: isAr ? "تم تسجيل المعاينة محلياً في المتصفح" : "Recorded in browser demo history",
      icon: CheckCircle2,
      done: true,
    },
    {
      label: isAr ? "تجهيز الطلب (مثال)" : "Packing Preview",
      detail: isAr ? "مراجعة المنتجات وتغليف آمن" : "Sample fulfillment preparation step",
      icon: Package,
      done: true,
    },
    {
      label: isAr ? "جدولة التوصيل المحلي" : "Local Dispatch Schedule",
      detail: isAr ? "نموذج توضيحي لحالة التوصيل" : "Illustrative courier handoff stage",
      icon: Truck,
      done: false,
    },
    {
      label: isAr ? "الاستلام" : "Delivered",
      detail: isAr ? "بانتظار الربط بنظام الشحن الفعلي" : "Awaiting live carrier integration",
      icon: Clock,
      done: false,
    },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "تتبع الطلب (معاينة)" : "Order Tracking (Demo)" },
        ]}
      />

      <header className="max-w-3xl space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "تتبع تجريبي — واجهة أمامية" : "Frontend Demo Lookup"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "تتبع الطلبات (نموذج عرض)" : "Order Tracking Preview"}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isAr
            ? "أدخل رقم الطلب التجريبي أو اختر أحد الطلبات المحفوظة في متصفحك لمعاينة خطوات حالة الطلب."
            : "Enter a sample order ID or click a locally saved demo order below to preview the order status timeline."}
        </p>
      </header>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-primary/25 bg-surface px-4 py-3 text-xs sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-foreground">
          {isAr
            ? "هذا التتبع يعرض بيانات تجريبية محفوظة في المتصفح فقط ولا يتصل بشركة شحن حقيقية في المرحلة الحالية."
            : "This tracking view uses browser-local demo orders only — live shipping carrier tracking requires backend integration."}
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <section className="space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
          <form onSubmit={handleSearch} className="space-y-3">
            <label htmlFor="track-id" className="text-xs font-medium text-foreground">
              {isAr ? "رقم الطلب التجريبي" : "Demo Order Reference"}
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="track-id"
                  dir="ltr"
                  value={lookupInput}
                  onChange={(e) => setLookupInput(e.target.value)}
                  placeholder="NST-2026-1042"
                  className="h-11 bg-background ps-9 pe-9"
                />
                {lookupInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setLookupInput("");
                      setSelectedId("");
                    }}
                    aria-label={isAr ? "مسح البحث" : "Clear search"}
                    className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <Button
                type="submit"
                className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary-hover"
              >
                {isAr ? "بحث" : "Track"}
              </Button>
            </div>
          </form>

          <div className="space-y-2 border-t border-border pt-4">
            <p className="text-xs font-medium text-muted-foreground">
              {isAr ? "الطلبات المحفوظة في المتصفح:" : "Available Browser Demo Orders:"}
            </p>
            <div className="space-y-2">
              {demoOrders.map((order) => (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => {
                    setLookupInput(order.id);
                    setSelectedId(order.id);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-start text-xs transition-colors",
                    matchedOrder?.id === order.id
                      ? "border-primary bg-surface font-medium text-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-surface/60",
                  )}
                >
                  <span dir="ltr" className="font-mono font-semibold text-foreground">
                    {order.id}
                  </span>
                  <span className="tabular-nums">{formatPrice(order.totalSar)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
          {matchedOrder ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {isAr ? "مرجع الطلب (معاينة)" : "Order Reference (Demo)"}
                  </p>
                  <h2 dir="ltr" className="font-mono text-2xl font-semibold text-foreground">
                    {matchedOrder.id}
                  </h2>
                </div>
                <div className="text-end">
                  <p className="text-xs font-medium text-primary">{matchedOrder.status[locale]}</p>
                  <p className="tabular-nums mt-1 text-sm font-semibold text-foreground">
                    {formatPrice(matchedOrder.totalSar)} · {matchedOrder.itemCount}{" "}
                    {t.account.itemsLabel}
                  </p>
                </div>
              </div>

              <ol className="space-y-4">
                {timelineSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.label} className="flex items-start gap-3.5">
                      <div
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                          step.done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-surface text-muted-foreground",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <p
                          className={cn(
                            "text-sm font-medium",
                            step.done ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {step.label}
                        </p>
                        <p className="text-xs text-muted-foreground">{step.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                <Button asChild variant="outline" size="sm">
                  <Link to="/account">{t.cart.viewOrders}</Link>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <Link to="/shop" search={{}}>
                    {t.cart.continueShopping}
                  </Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="font-display text-xl font-semibold text-foreground">
                {isAr ? "لم يتم العثور على طلب بهذا الرقم" : "No demo order matched that reference"}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {isAr
                  ? "جرّب أحد الأرقام المتوفرة في القائمة أو أنشئ طلباً تجريبياً من صفحة السلة."
                  : "Pick one of the sample order IDs on the side or place a demo order from the cart page."}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
