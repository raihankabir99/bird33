import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, HeartHandshake, MapPin, ShieldCheck, Truck } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { STORE_MEDIA } from "@/data/catalog";
import { COPY, STORE_BENEFITS } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "About Store", ar: "عن المتجر" },
      description: {
        en: "Learn about our store mission, thoughtful pet care standards, values, and companion retail focus.",
        ar: "تعرّف على رسالة متجر نستيا ومعايير اختيار مستلزمات الحيوانات الأليفة والعناية اليومية.",
      },
    }),
  }),
  component: AboutPage,
});

function AboutPage() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const { identity, business } = storeConfig;

  const benefitIcons = [Truck, ShieldCheck, HeartHandshake, CheckCircle2];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[{ label: t.nav.home, to: "/" }, { label: isAr ? "عن المتجر" : "About Store" }]}
      />

      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center gap-3">
            <BrandLogo size="lg" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {identity.name[locale]}
              </p>
              <p className="text-xs text-muted-foreground">{identity.tagline[locale]}</p>
            </div>
          </div>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t.sections.aboutTitle}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {identity.description[locale]}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">{t.sections.aboutBody2}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              asChild
              className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/shop" search={{}}>
                {t.sections.aboutCta}
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-card px-6">
              <Link to="/contact">{isAr ? "تواصل معنا" : "Contact Us"}</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
            <StoreImage
              src={STORE_MEDIA.aboutStore}
              priority
              alt={identity.name[locale]}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Core Values */}
      <section className="mt-16 border-t border-border pt-14">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
            {t.sections.benefitsTitle}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isAr
              ? "مبادئ نلتزم بها في اختيار المنتجات وخدمة مربي الحيوانات الأليفة."
              : "Core standards guiding how we curate supplies and support companion pet households."}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_BENEFITS.map((benefit, idx) => {
            const Icon = benefitIcons[idx % benefitIcons.length] ?? ShieldCheck;
            return (
              <div
                key={benefit.id}
                className="space-y-3 rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{benefit.title[locale]}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.body[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visit Store Info */}
      <section className="mt-16 grid items-center gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <div className="flex items-center gap-2 text-primary">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {business.showContactDetails ? business.city[locale] : identity.name[locale]}
            </span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {t.sections.contactTitle}
          </h2>
          {business.showContactDetails ? (
            <>
              <p className="text-sm text-muted-foreground">{business.address[locale]}</p>
              <p className="text-sm text-muted-foreground">{business.hours[locale]}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{identity.tagline[locale]}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Button asChild variant="outline" className="h-11 bg-card px-5">
            <Link to="/contact">{isAr ? "تواصل معنا" : "Contact"}</Link>
          </Button>
          <Button
            asChild
            className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/shop" search={{}}>
              <span>{t.sections.aboutCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
