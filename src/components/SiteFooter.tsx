import { Mail, MapPin, Phone } from "lucide-react";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { BrandLogo } from "@/components/BrandLogo";
import { LocalizedLink } from "@/components/LocalizedLink";

export function SiteFooter() {
  const { locale, toggleLocale, storeConfig, enabledCategories } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const { identity, business } = storeConfig;

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-store pt-14 pb-20 lg:py-16">
        <h2 className="sr-only">{isAr ? "روابط ومعلومات المتجر" : "Store footer navigation"}</h2>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <LocalizedLink to="/" className="inline-flex items-center gap-3">
              <BrandLogo size="lg" />
              <span className="font-display text-xl font-semibold tracking-tight text-foreground">
                {identity.name[locale]}
              </span>
            </LocalizedLink>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {identity.tagline[locale]}
            </p>
            {storeConfig.localization.enabledLanguages.length > 1 && (
              <button
                type="button"
                onClick={toggleLocale}
                className="inline-flex h-10 cursor-pointer items-center text-xs font-medium text-primary underline-offset-4 hover:underline"
              >
                {t.nav.languageSwitch}
              </button>
            )}
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t.footer.shopCol}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <LocalizedLink
                  to="/shop"
                  search={{}}
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {t.shop.allCategories}
                </LocalizedLink>
              </li>
              {enabledCategories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <LocalizedLink
                    to="/shop"
                    search={{ category: cat.id }}
                    className="inline-block py-0.5 transition-colors hover:text-foreground"
                  >
                    {cat.name[locale]}
                  </LocalizedLink>
                </li>
              ))}
              {enabledCategories.some((c) => c.id === "birds") && (
                <li>
                  <LocalizedLink
                    to="/birds"
                    className="inline-block py-0.5 transition-colors hover:text-foreground"
                  >
                    {isAr ? "قسم الطيور المتخصص" : "Birds Catalog"}
                  </LocalizedLink>
                </li>
              )}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t.footer.storeCol}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <LocalizedLink
                  to="/faq"
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {isAr ? "الأسئلة الشائعة" : "FAQ"}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  to="/order-tracking"
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {isAr ? "تتبع الطلب (معاينة)" : "Order Tracking (Demo)"}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  to="/shipping-policy"
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {isAr ? "سياسة الشحن" : "Shipping Policy"}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  to="/returns-policy"
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {isAr ? "سياسة الاسترجاع" : "Return & Refund Policy"}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  to="/privacy-policy"
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
                </LocalizedLink>
              </li>
              <li>
                <LocalizedLink
                  to="/terms"
                  className="inline-block py-0.5 transition-colors hover:text-foreground"
                >
                  {isAr ? "الشروط والأحكام" : "Terms & Conditions"}
                </LocalizedLink>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t.footer.visitCol}</h3>
            {business.showContactDetails ? (
              <div className="space-y-2.5 text-sm text-muted-foreground">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{business.address[locale]}</span>
                </p>
                <p>{business.hours[locale]}</p>
                {business.phone && (
                  <p>
                    <a
                      href={`tel:${business.phone.replace(/\s+/g, "")}`}
                      dir="ltr"
                      className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
                    >
                      <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      <span>{business.phone}</span>
                    </a>
                  </p>
                )}
                {business.email && (
                  <p>
                    <a
                      href={`mailto:${business.email}`}
                      dir="ltr"
                      className="inline-flex items-center gap-2 break-all text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span>{business.email}</span>
                    </a>
                  </p>
                )}
                {(business.instagramUrl || business.xUrl) && (
                  <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium">
                    {business.instagramUrl && (
                      <a
                        href={business.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {isAr ? "إنستغرام (Instagram)" : "Instagram"}
                      </a>
                    )}
                    {business.xUrl && (
                      <a
                        href={business.xUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:underline"
                      >
                        {isAr ? "إكس (X)" : "X"}
                      </a>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground">
                {isAr
                  ? "تفاصيل التواصل غير معروضة حالياً."
                  : "Store contact details are currently hidden."}
              </p>
            )}
            <div className="flex flex-wrap gap-4 pt-2 text-xs">
              <LocalizedLink to="/about" className="py-0.5 hover:text-foreground hover:underline">
                {isAr ? "عن المتجر" : "About"}
              </LocalizedLink>
              <LocalizedLink to="/contact" className="py-0.5 hover:text-foreground hover:underline">
                {isAr ? "تواصل" : "Contact"}
              </LocalizedLink>
              <LocalizedLink to="/journal" className="py-0.5 hover:text-foreground hover:underline">
                {isAr ? "مجلة العناية" : "Care Journal"}
              </LocalizedLink>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-medium text-foreground/80">{t.footer.demoFooterNotice}</p>
          <p className="shrink-0">
            © 2026 {identity.name[locale]}. {t.footer.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
