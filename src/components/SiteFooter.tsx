import { Link } from "@tanstack/react-router";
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
            <p className="text-lg font-semibold tracking-tight text-foreground">
              {STORE_INFO.brand[locale]}
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">{t.footer.tagline}</p>
            <button
              type="button"
              onClick={toggleLocale}
              className="text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              {t.nav.languageSwitch}
            </button>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">{t.footer.shopCol}</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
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
            <ul className="space-y-2 text-sm text-muted-foreground">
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
            <div className="space-y-1.5 text-sm text-muted-foreground">
              <p>{STORE_INFO.address[locale]}</p>
              <p>{STORE_INFO.hours[locale]}</p>
              <p dir="ltr" className="inline-block font-medium text-foreground">
                {STORE_INFO.phone}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-2 border-t border-border pt-6 text-xs text-muted-foreground">
          <p className="font-medium text-foreground/80">{t.footer.demoFooterNotice}</p>
          <p>© 2026 {t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
