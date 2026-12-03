import { createFileRoute, Link } from "@tanstack/react-router";
import { RotateCcw, Sliders } from "lucide-react";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/returns-policy")({
  head: () => ({
    meta: [
      { title: "Return & Refund Policy — Clean Pet Store Template" },
      {
        name: "description",
        content:
          "Configurable return, exchange, and hygiene guidelines for pet supplies, cages, grooming products, and accessories.",
      },
      { property: "og:title", content: "Return & Refund Policy — Clean Pet Store Template" },
      {
        property: "og:description",
        content: "Editable return and exchange guidelines for the white-label pet store template.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnsPolicyPage,
});

function ReturnsPolicyPage() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "سياسة الاسترجاع" : "Return & Refund Policy" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <header className="space-y-2 border-b border-border pb-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{storeConfig.identity.name[locale]}</span>
          </p>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            {isAr ? "سياسة الاسترجاع والاستبدال" : "Return & Refund Policy"}
          </h1>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {storeConfig.policies.returns[locale]}
        </p>

        <div className="space-y-2 rounded-xl border border-border bg-surface p-5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          <p className="font-semibold text-foreground">
            {isAr ? "ملاحظة صحية لمنتجات الحيوانات الأليفة" : "Pet Hygiene & Food Safety Note"}
          </p>
          <p>
            {isAr
              ? "حرصاً على سلامة الحيوانات الأليفة، تُقبل طلبات الاسترجاع للمنتجات المغلقة غير المستخدمة فقط وفق الشروط المخصصة لكل متجر."
              : "To protect pet safety and hygiene, sealed consumables and unused habitats remain eligible according to the store client's configured terms."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <div className="flex flex-wrap gap-3 text-xs font-medium text-primary">
            <Link to="/shipping-policy" className="hover:underline">
              {isAr ? "سياسة الشحن" : "Shipping Policy"}
            </Link>
            <Link to="/contact" className="hover:underline">
              {isAr ? "تواصل معنا" : "Contact Store"}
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
