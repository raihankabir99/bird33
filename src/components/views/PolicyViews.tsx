import { FileText, Mail, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { LocalizedLink } from "@/components/LocalizedLink";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";

export function ShippingPolicyView() {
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
            <LocalizedLink to="/returns-policy" className="hover:underline">
              {isAr ? "سياسة الاسترجاع" : "Return Policy"}
            </LocalizedLink>
            <LocalizedLink to="/faq" className="hover:underline">
              {isAr ? "الأسئلة الشائعة" : "FAQ"}
            </LocalizedLink>
            <LocalizedLink to="/order-tracking" className="hover:underline">
              {isAr ? "تتبع الطلب" : "Order Tracking"}
            </LocalizedLink>
          </div>
          <Button asChild variant="outline" size="sm">
            <LocalizedLink to="/contact" className="gap-2">
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{isAr ? "تواصل معنا" : "Contact Us"}</span>
            </LocalizedLink>
          </Button>
        </div>
      </article>
    </div>
  );
}

export function ReturnsPolicyView() {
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
            <LocalizedLink to="/shipping-policy" className="hover:underline">
              {isAr ? "سياسة الشحن" : "Shipping Policy"}
            </LocalizedLink>
            <LocalizedLink to="/contact" className="hover:underline">
              {isAr ? "تواصل معنا" : "Contact Store"}
            </LocalizedLink>
          </div>
          <Button asChild variant="outline" size="sm">
            <LocalizedLink to="/contact" className="gap-2">
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{isAr ? "تواصل معنا" : "Contact Us"}</span>
            </LocalizedLink>
          </Button>
        </div>
      </article>
    </div>
  );
}

export function PrivacyPolicyView() {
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
            <LocalizedLink to="/terms" className="hover:underline">
              {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
            </LocalizedLink>
            <LocalizedLink to="/faq" className="hover:underline">
              {isAr ? "الأسئلة الشائعة" : "FAQ"}
            </LocalizedLink>
          </div>
          <Button asChild variant="outline" size="sm">
            <LocalizedLink to="/contact" className="gap-2">
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{isAr ? "تواصل معنا" : "Contact Us"}</span>
            </LocalizedLink>
          </Button>
        </div>
      </article>
    </div>
  );
}

export function TermsView() {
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
            <LocalizedLink to="/privacy-policy" className="hover:underline">
              {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
            </LocalizedLink>
            <LocalizedLink to="/shipping-policy" className="hover:underline">
              {isAr ? "سياسة الشحن" : "Shipping Policy"}
            </LocalizedLink>
          </div>
          <Button asChild variant="outline" size="sm">
            <LocalizedLink to="/contact" className="gap-2">
              <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{isAr ? "تواصل معنا" : "Contact Us"}</span>
            </LocalizedLink>
          </Button>
        </div>
      </article>
    </div>
  );
}
