import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";

export function SiteFooter() {
  const { locale, toggleLocale } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-store py-14 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              to="/"
              className="font-display inline-block text-xl font-semibold tracking-tight text-foreground"
            >
              {STORE_INFO.brand[locale]}
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex h-9 cursor-pointer items-center text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              {t.nav.languageSwitch}
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t.footer.shopCol}</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/birds" className="transition-colors hover:text-foreground">
                  {t.nav.birds}
                </Link>
              </li>
              <li>
                <Link to="/bird-compare" className="transition-colors hover:text-foreground">
                  {isAr ? "مقارنة الطيور" : "Bird Compare"}
                </Link>
              </li>
              {CATEGORIES.filter((c) => c.id !== "birds").map((cat) => (
                <li key={cat.id}>
                  <Link
                    to="/shop"
                    search={{ category: cat.id }}
                    className="transition-colors hover:text-foreground"
                  >
                    {cat.name[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">
              {isAr ? "العناية والمعرفة" : "Avian Care"}
            </h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/species-guide" className="transition-colors hover:text-foreground">
                  {isAr ? "دليل الأنواع" : "Species Guide"}
                </Link>
              </li>
              <li>
                <Link to="/feeding-guide" className="transition-colors hover:text-foreground">
                  {isAr ? "دليل التغذية" : "Feeding Guide"}
                </Link>
              </li>
              <li>
                <Link to="/cage-guide" className="transition-colors hover:text-foreground">
                  {isAr ? "مقاسات الأقفاص" : "Cage Size Guide"}
                </Link>
              </li>
              <li>
                <Link to="/bird-health" className="transition-colors hover:text-foreground">
                  {isAr ? "صحة الطيور" : "Bird Health"}
                </Link>
              </li>
              <li>
                <Link to="/journal" className="transition-colors hover:text-foreground">
                  {isAr ? "مجلة العناية" : "Care Journal"}
                </Link>
              </li>
              <li>
                <Link to="/veterinary-clinics" className="transition-colors hover:text-foreground">
                  {isAr ? "العيادات البيطرية" : "Veterinary Clinics"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t.footer.visitCol}</h3>
            <div className="space-y-2.5 text-sm text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{STORE_INFO.address[locale]}</span>
              </p>
              <p>{STORE_INFO.hours[locale]}</p>
              <p>
                <a
                  href={`tel:${STORE_INFO.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-medium text-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{STORE_INFO.phone}</span>
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Mail className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{STORE_INFO.email}</span>
                </a>
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs">
                <Link to="/about" className="hover:text-foreground hover:underline">
                  {isAr ? "عن المتجر" : "About"}
                </Link>
                <Link to="/contact" className="hover:text-foreground hover:underline">
                  {isAr ? "تواصل" : "Contact"}
                </Link>
                <Link to="/account" className="hover:text-foreground hover:underline">
                  {t.nav.account}
                </Link>
                <Link to="/admin" className="hover:text-foreground hover:underline">
                  {isAr ? "لوحة الإدارة" : "Admin UI"}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p className="font-medium text-foreground/80">{t.footer.demoFooterNotice}</p>
          <p className="shrink-0">© 2026 {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
