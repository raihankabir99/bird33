import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  GitCompareArrows,
  Globe,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { locale, isRtl, toggleLocale, cartCount, wishlist, compareIds, setCartOpen } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);

  const careRoutes = [
    { to: "/species-guide", label: isAr ? "دليل الأنواع والسلالات" : "Species Guide" },
    { to: "/feeding-guide", label: isAr ? "دليل التغذية" : "Feeding Guide" },
    { to: "/cage-guide", label: isAr ? "حاسبة مقاس القفص" : "Cage Size Guide" },
    { to: "/bird-health", label: isAr ? "صحة الطيور" : "Bird Health" },
    { to: "/journal", label: isAr ? "مجلة العناية" : "Care Journal" },
    { to: "/veterinary-clinics", label: isAr ? "العيادات البيطرية" : "Veterinary Clinics" },
  ];

  const isCareActive = careRoutes.some((item) => location.pathname.startsWith(item.to));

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
        <div className="container-store flex h-16 items-center justify-between gap-4 lg:gap-6">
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
            className="hidden items-center gap-5 text-sm font-medium lg:flex"
          >
            <Link
              to="/"
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                location.pathname === "/"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.nav.home}
            </Link>
            <Link
              to="/birds"
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                location.pathname.startsWith("/birds")
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.nav.birds}
            </Link>
            <Link
              to="/shop"
              search={{}}
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                location.pathname === "/shop"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.nav.shop}
            </Link>

            <DropdownMenu dir={isRtl ? "rtl" : "ltr"}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors",
                    isCareActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span>{isAr ? "العناية بالطيور" : "Bird Care"}</span>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                {careRoutes.map((item) => (
                  <DropdownMenuItem key={item.to} asChild>
                    <Link to={item.to as never} className="w-full cursor-pointer">
                      {item.label}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link
              to="/bird-compare"
              className={cn(
                "inline-flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors",
                location.pathname === "/bird-compare"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span>{isAr ? "مقارنة" : "Compare"}</span>
              {compareIds.length > 0 && (
                <span className="tabular-nums rounded-md bg-secondary px-1.5 py-0.5 text-[11px] font-semibold text-primary">
                  {compareIds.length}
                </span>
              )}
            </Link>

            <Link
              to="/about"
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                location.pathname === "/about"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isAr ? "عن المتجر" : "About"}
            </Link>

            <Link
              to="/contact"
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                location.pathname === "/contact"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isAr ? "تواصل" : "Contact"}
            </Link>
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t.nav.searchToggle}
              aria-expanded={searchBarOpen}
              className="h-10 w-10"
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
              aria-label={
                isAr ? `المقارنة (${compareIds.length})` : `Compare (${compareIds.length})`
              }
              className="relative h-10 w-10 lg:hidden"
            >
              <Link to="/bird-compare">
                <GitCompareArrows className="h-5 w-5" aria-hidden="true" />
                {compareIds.length > 0 && (
                  <span className="tabular-nums absolute top-0.5 end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                    {compareIds.length}
                  </span>
                )}
              </Link>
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
          <div className="border-t border-border bg-surface/95 py-3">
            <div className="container-store">
              <form onSubmit={handleSearch} className="relative mx-auto max-w-2xl">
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
                  className="h-11 rounded-lg bg-background ps-9 pe-24 text-sm"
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
            <div className="mt-5 flex flex-1 flex-col gap-5 overflow-y-auto pb-4">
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
                className="flex flex-col gap-1 text-sm font-medium"
              >
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 hover:bg-surface"
                >
                  {t.nav.home}
                </Link>
                <Link
                  to="/birds"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 hover:bg-surface"
                >
                  {t.nav.birds}
                </Link>
                <Link
                  to="/shop"
                  search={{}}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 hover:bg-surface"
                >
                  {t.nav.shop}
                </Link>
                <Link
                  to="/bird-compare"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 hover:bg-surface"
                >
                  <span>{isAr ? "مقارنة الطيور" : "Bird Compare"}</span>
                  {compareIds.length > 0 && (
                    <span className="tabular-nums text-xs text-primary">{compareIds.length}</span>
                  )}
                </Link>

                <p className="mt-3 px-3 text-xs font-semibold text-muted-foreground">
                  {isAr ? "دليل العناية والمعرفة" : "Bird Care & Guides"}
                </p>
                {careRoutes.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to as never}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 hover:bg-surface"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="my-2 border-t border-border" />
                <Link
                  to="/about"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 hover:bg-surface"
                >
                  {isAr ? "عن المتجر" : "About Sanctuary"}
                </Link>
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 hover:bg-surface"
                >
                  {isAr ? "تواصل معنا" : "Contact"}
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
                  to="/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-muted-foreground hover:bg-surface"
                >
                  {isAr ? "لوحة الإدارة (معاينة)" : "Admin UI (Preview)"}
                </Link>
              </nav>

              <div className="mt-auto space-y-2 border-t border-border pt-4 text-xs text-muted-foreground">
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
