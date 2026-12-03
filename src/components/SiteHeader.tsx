import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Globe, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, isRtl, toggleLocale, cartCount, wishlist, setCartOpen } = useStore();
  const t = COPY[locale];
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);

  const searchParams = new URLSearchParams(location.searchStr);
  const activeCategory = location.pathname === "/shop" ? searchParams.get("category") : null;

  const navItems = [
    {
      label: t.nav.shop,
      category: undefined,
      isActive: location.pathname === "/shop" && !activeCategory,
    },
    { label: t.nav.birds, category: "birds" as const, isActive: activeCategory === "birds" },
    { label: t.nav.cages, category: "cages" as const, isActive: activeCategory === "cages" },
    { label: t.nav.food, category: "food" as const, isActive: activeCategory === "food" },
    {
      label: t.nav.accessories,
      category: "accessories" as const,
      isActive: activeCategory === "accessories",
    },
  ];

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileMenuOpen(false);
    setSearchBarOpen(false);
    if (trimmed) {
      void navigate({ to: "/shop", search: { q: trimmed } });
    } else {
      void navigate({ to: "/shop", search: {} });
    }
  };

  return (
    <>
      <div className="bg-primary text-primary-foreground">
        <div className="container-store flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
          <p className="truncate font-medium">{t.announcement}</p>
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 font-medium underline-offset-4 transition-colors hover:bg-white/10 hover:underline whitespace-nowrap"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.nav.languageSwitch}</span>
          </button>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="container-store flex h-16 items-center justify-between gap-4 lg:gap-8">
          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-10 w-10 shrink-0 lg:hidden"
              aria-label={t.nav.openMenu}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
            <Link
              to="/"
              className="font-display text-xl font-semibold tracking-tight text-foreground whitespace-nowrap shrink-0 sm:text-2xl"
            >
              {STORE_INFO.brand[locale]}
            </Link>
          </div>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-sm font-medium lg:flex"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                to="/shop"
                search={item.category ? { category: item.category } : {}}
                className={cn(
                  "relative py-1 whitespace-nowrap shrink-0 transition-colors",
                  item.isActive
                    ? "text-primary font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-primary"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <form onSubmit={handleSearch} className="relative hidden w-56 xl:block">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.nav.searchPlaceholder}
                aria-label={t.shop.searchLabel}
                className="h-10 rounded-lg bg-surface ps-9 text-sm"
              />
            </form>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t.nav.searchToggle}
              aria-expanded={searchBarOpen}
              className="h-10 w-10 xl:hidden"
              onClick={() => setSearchBarOpen((prev) => !prev)}
            >
              {searchBarOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Search className="h-5 w-5" aria-hidden="true" />
              )}
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={`${t.nav.wishlist} (${wishlist.length})`}
              className="relative h-10 w-10"
            >
              <Link to="/wishlist">
                <Heart
                  className={cn(
                    "h-5 w-5",
                    location.pathname === "/wishlist" && "fill-primary text-primary",
                  )}
                  aria-hidden="true"
                />
                {wishlist.length > 0 && (
                  <span className="tabular-nums absolute top-0.5 end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                    {wishlist.length}
                  </span>
                )}
              </Link>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={t.nav.account}
              className="h-10 w-10"
            >
              <Link to="/account">
                <User
                  className={cn("h-5 w-5", location.pathname === "/account" && "text-primary")}
                  aria-hidden="true"
                />
              </Link>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`${t.nav.cart} (${cartCount})`}
              className="relative h-10 w-10"
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              {cartCount > 0 && (
                <span className="tabular-nums absolute top-0.5 end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                  {cartCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {searchBarOpen && (
          <div className="border-t border-border bg-surface/95 py-3 xl:hidden">
            <div className="container-store">
              <form onSubmit={handleSearch} className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.nav.searchPlaceholder}
                  aria-label={t.shop.searchLabel}
                  className="h-11 rounded-lg bg-background ps-9 pe-20 text-sm"
                />
                <Button
                  type="submit"
                  size="sm"
                  className="absolute top-1.5 end-1.5 h-8 bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  {t.nav.shop}
                </Button>
              </form>
            </div>
          </div>
        )}

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side={isRtl ? "right" : "left"} className="flex w-80 flex-col">
            <SheetHeader className="border-b border-border pb-4 text-start">
              <SheetTitle className="font-display text-xl">{STORE_INFO.brand[locale]}</SheetTitle>
            </SheetHeader>
            <div className="mt-5 flex flex-1 flex-col gap-5 overflow-y-auto">
              <form onSubmit={handleSearch} className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.nav.searchPlaceholder}
                  aria-label={t.shop.searchLabel}
                  className="h-11 bg-surface ps-9"
                />
              </form>

              <nav
                aria-label="Mobile Navigation"
                className="flex flex-col gap-1 text-base font-medium"
              >
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 transition-colors hover:bg-surface",
                    location.pathname === "/" && "bg-secondary text-primary font-semibold",
                  )}
                >
                  {t.nav.home}
                </Link>
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    to="/shop"
                    search={item.category ? { category: item.category } : {}}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "rounded-lg px-3 py-2.5 transition-colors hover:bg-surface",
                      item.isActive && "bg-secondary text-primary font-semibold",
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                <div className="my-2 border-t border-border" />
                <Link
                  to="/wishlist"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-surface",
                    location.pathname === "/wishlist" && "bg-secondary text-primary font-semibold",
                  )}
                >
                  <span>{t.nav.wishlist}</span>
                  {wishlist.length > 0 && (
                    <span className="tabular-nums text-xs text-muted-foreground">
                      {wishlist.length}
                    </span>
                  )}
                </Link>
                <Link
                  to="/account"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "rounded-lg px-3 py-2.5 transition-colors hover:bg-surface",
                    location.pathname === "/account" && "bg-secondary text-primary font-semibold",
                  )}
                >
                  {t.nav.account}
                </Link>
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-surface",
                    location.pathname === "/cart" && "bg-secondary text-primary font-semibold",
                  )}
                >
                  <span>{t.nav.cart}</span>
                  {cartCount > 0 && (
                    <span className="tabular-nums text-xs text-muted-foreground">{cartCount}</span>
                  )}
                </Link>
              </nav>

              <div className="mt-auto border-t border-border pt-4 text-xs text-muted-foreground space-y-2">
                <p className="font-medium text-foreground">{STORE_INFO.city[locale]}</p>
                <p>{STORE_INFO.hours[locale]}</p>
                <button
                  type="button"
                  onClick={() => {
                    toggleLocale();
                    setMobileMenuOpen(false);
                  }}
                  className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-border bg-surface text-sm font-medium text-foreground hover:bg-surface-strong"
                >
                  <Globe className="h-4 w-4" aria-hidden="true" />
                  <span>{t.nav.languageSwitch}</span>
                </button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
