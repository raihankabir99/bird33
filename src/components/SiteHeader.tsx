import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Globe, Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

export function SiteHeader() {
  const { locale, isRtl, toggleLocale, cartCount, wishlist, setCartOpen } = useStore();
  const t = COPY[locale];
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileMenuOpen(false);
    if (trimmed) {
      void navigate({ to: "/shop", search: { q: trimmed } });
    } else {
      void navigate({ to: "/shop", search: {} });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="bg-primary text-primary-foreground">
        <div className="container-store flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
          <p className="truncate font-medium">{t.announcement}</p>
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex shrink-0 items-center gap-1.5 font-medium underline-offset-4 hover:underline"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t.nav.languageSwitch}</span>
          </button>
        </div>
      </div>

      <div className="container-store flex h-16 items-center justify-between gap-4 lg:h-18">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
          <Link to="/" className="flex items-baseline gap-2">
            <span className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              {STORE_INFO.brand[locale]}
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {locale === "en" ? STORE_INFO.brand.ar : STORE_INFO.brand.en}
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex">
          <Link to="/shop" search={{}} className="transition-colors hover:text-foreground">
            {t.nav.shop}
          </Link>
          <Link
            to="/shop"
            search={{ category: "birds" }}
            className="transition-colors hover:text-foreground"
          >
            {t.nav.birds}
          </Link>
          <Link
            to="/shop"
            search={{ category: "cages" }}
            className="transition-colors hover:text-foreground"
          >
            {t.nav.cages}
          </Link>
          <Link
            to="/shop"
            search={{ category: "food" }}
            className="transition-colors hover:text-foreground"
          >
            {t.nav.food}
          </Link>
          <Link
            to="/shop"
            search={{ category: "accessories" }}
            className="transition-colors hover:text-foreground"
          >
            {t.nav.accessories}
          </Link>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <form onSubmit={handleSearch} className="relative hidden w-56 md:block xl:w-64">
            <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.nav.searchPlaceholder}
              aria-label={t.shop.searchLabel}
              className="h-9 rounded-lg bg-surface ps-9 text-sm"
            />
          </form>

          <Button
            asChild
            variant="ghost"
            size="icon"
            aria-label={t.nav.wishlist}
            className="relative"
          >
            <Link to="/wishlist">
              <Heart className="h-5 w-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>
          </Button>

          <Button asChild variant="ghost" size="icon" aria-label={t.nav.account}>
            <Link to="/account">
              <User className="h-5 w-5" />
            </Link>
          </Button>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={t.nav.cart}
            className="relative"
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                {cartCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side={isRtl ? "right" : "left"} className="w-80">
          <SheetHeader className="border-b border-border pb-4 text-start">
            <SheetTitle>{STORE_INFO.brand[locale]}</SheetTitle>
          </SheetHeader>
          <div className="mt-5 flex flex-col gap-5">
            <form onSubmit={handleSearch} className="relative">
              <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                className="bg-surface ps-9"
              />
            </form>
            <nav className="flex flex-col gap-1 text-base font-medium">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.home}
              </Link>
              <Link
                to="/shop"
                search={{}}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.shop}
              </Link>
              <Link
                to="/shop"
                search={{ category: "birds" }}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.birds}
              </Link>
              <Link
                to="/shop"
                search={{ category: "cages" }}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.cages}
              </Link>
              <Link
                to="/shop"
                search={{ category: "food" }}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.food}
              </Link>
              <Link
                to="/shop"
                search={{ category: "accessories" }}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.accessories}
              </Link>
              <Link
                to="/wishlist"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.wishlist}
              </Link>
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.account}
              </Link>
              <Link
                to="/cart"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-surface"
              >
                {t.nav.cart}
              </Link>
            </nav>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
