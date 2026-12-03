import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";

export function SiteFooter() {
  const { locale, toggleLocale } = useStore();
  const t = COPY[locale];

  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-store py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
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
              {CATEGORIES.map((cat) => (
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
            <h3 className="text-sm font-semibold text-foreground">{t.footer.storeCol}</h3>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li>
                <Link to="/shop" search={{}} className="transition-colors hover:text-foreground">
                  {t.nav.shop}
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition-colors hover:text-foreground">
                  {t.nav.wishlist}
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-foreground">
                  {t.nav.cart}
                </Link>
              </li>
              <li>
                <Link to="/account" className="transition-colors hover:text-foreground">
                  {t.nav.account}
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
