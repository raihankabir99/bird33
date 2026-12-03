import { createFileRoute, Link } from "@tanstack/react-router";
import { Sliders, Truck } from "lucide-react";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/shipping-policy")({
  head: () => ({
    meta: [
      { title: "Shipping Policy — Clean Pet Store Template" },
      {
        name: "description",
        content:
          "Configurable local shipping thresholds, standard delivery fees, and climate-safe pet supply handling policy.",
      },
      { property: "og:title", content: "Shipping Policy — Clean Pet Store Template" },
      {
        property: "og:description",
        content: "Editable storefront shipping policy and delivery rules.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShippingPolicyPage,
});

function ShippingPolicyPage() {
  const { locale, storeConfig, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "سياسة الشحن" : "Shipping Policy" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <header className="space-y-2 border-b border-border pb-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <Truck className="h-4 w-4" aria-hidden="true" />
            <span>{storeConfig.identity.name[locale]}</span>
          </p>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            {isAr ? "سياسة الشحن والتوصيل" : "Shipping & Delivery Policy"}
          </h1>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {storeConfig.policies.shipping[locale]}
        </p>

        <dl className="grid gap-4 rounded-xl border border-border bg-surface p-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs text-muted-foreground">
              {isAr ? "حد التوصيل المجاني" : "Free Delivery Threshold"}
            </dt>
            <dd className="tabular-nums mt-1 font-display text-xl font-semibold text-foreground">
              {formatPrice(storeConfig.localization.freeShippingThreshold)}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">
              {isAr ? "رسوم التوصيل القياسية" : "Standard Delivery Fee"}
            </dt>
            <dd className="tabular-nums mt-1 font-display text-xl font-semibold text-foreground">
              {formatPrice(storeConfig.localization.standardShippingFee)}
            </dd>
          </div>
        </dl>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <div className="flex flex-wrap gap-3 text-xs font-medium text-primary">
            <Link to="/returns-policy" className="hover:underline">
              {isAr ? "سياسة الاسترجاع" : "Return Policy"}
            </Link>
            <Link to="/faq" className="hover:underline">
              {isAr ? "الأسئلة الشائعة" : "FAQ"}
            </Link>
            <Link to="/order-tracking" className="hover:underline">
              {isAr ? "تتبع الطلب" : "Order Tracking"}
            </Link>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/store-settings" className="gap-2">
              <Sliders className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{isAr ? "تعديل السياسة" : "Edit Policy"}</span>
            </Link>
          </Button>
        </div>
      </article>
    </div>
  );
}
