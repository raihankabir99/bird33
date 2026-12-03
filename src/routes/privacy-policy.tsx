import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Sliders } from "lucide-react";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Clean Pet Store Template" },
      {
        name: "description",
        content:
          "Frontend privacy notice detailing browser-local storage for cart, wishlist, and store customization state.",
      },
      { property: "og:title", content: "Privacy Policy — Clean Pet Store Template" },
      {
        property: "og:description",
        content: "Editable privacy policy notice for the white-label pet storefront.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "سياسة الخصوصية" : "Privacy Policy" },
        ]}
      />

      <article className="mx-auto max-w-3xl space-y-6 rounded-2xl border border-border bg-card p-6 sm:p-10">
        <header className="space-y-2 border-b border-border pb-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>{storeConfig.identity.name[locale]}</span>
          </p>
          <h1 className="font-display text-3xl font-semibold text-foreground">
            {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
          </h1>
        </header>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {storeConfig.policies.privacy[locale]}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6">
          <div className="flex flex-wrap gap-3 text-xs font-medium text-primary">
            <Link to="/terms" className="hover:underline">
              {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
            </Link>
            <Link to="/faq" className="hover:underline">
              {isAr ? "الأسئلة الشائعة" : "FAQ"}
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
