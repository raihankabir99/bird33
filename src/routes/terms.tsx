import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Sliders } from "lucide-react";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Clean Pet Store Template" },
      {
        name: "description",
        content:
          "Configurable terms and conditions covering sample catalog pricing, preview checkout workflows, and store policies.",
      },
      { property: "og:title", content: "Terms & Conditions — Clean Pet Store Template" },
      {
        property: "og:description",
        content: "Editable storefront terms and conditions page.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "الشروط والأحكام" : "Terms & Conditions" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <header className="space-y-2 border-b border-border pb-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{storeConfig.identity.name[locale]}</span>
          </p>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
          </h1>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {storeConfig.policies.terms[locale]}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <div className="flex flex-wrap gap-3 text-xs font-medium text-primary">
            <Link to="/privacy-policy" className="hover:underline">
              {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
            </Link>
            <Link to="/shipping-policy" className="hover:underline">
              {isAr ? "سياسة الشحن" : "Shipping Policy"}
            </Link>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link to="/store-settings" className="gap-2">
              <Sliders className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{isAr ? "تعديل الشروط" : "Edit Terms"}</span>
            </Link>
          </Button>
        </div>
      </article>
    </div>
  );
}
