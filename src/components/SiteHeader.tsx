import { useMemo, useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Globe, Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { PRODUCTS } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { BrandLogo } from "@/components/BrandLogo";
import { LocalizedLink } from "@/components/LocalizedLink";
import { normalizeBasePath } from "@/lib/i18n-routing";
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
  const {
    locale,
    isRtl,
    toggleLocale,
    storeConfig,
    enabledCategories,
    cartCount,
    wishlist,
    setCartOpen,
    formatPrice,
  } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchBarOpen, setSearchBarOpen] = useState(false);

  const hasBirdCare = enabledCategories.some((c) => c.id === "birds" || c.id === "cages");
  const canToggleLanguage = storeConfig.localization.enabledLanguages.length > 1;

  const quickSearchResults = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return [];
    const allowedCats = new Set(storeConfig.appearance.enabledCategories);
    const hiddenIds = new Set(storeConfig.appearance.hiddenProductIds);
    return PRODUCTS.filter(
      (p) =>
        allowedCats.has(p.category) &&
        !hiddenIds.has(p.id) &&
        `${p.name.en} ${p.name.ar} ${p.description.en} ${p.description.ar} ${p.category}`
          .toLowerCase()
          .includes(trimmed),
    );
  }, [query, storeConfig.appearance.enabledCategories, storeConfig.appearance.hiddenProductIds]);

  const careRoutes = [
    ...(hasBirdCare
      ? [
          { to: "/species-guide", label: isAr ? "دليل الأنواع والسلالات" : "Species Guide" },
          { to: "/feeding-guide", label: isAr ? "دليل التغذية" : "Feeding Guide" },
          { to: "/cage-guide", label: isAr ? "حاسبة مقاس القفص" : "Cage Size Guide" },
          { to: "/bird-health", label: isAr ? "صحة الطيور" : "Bird Health" },
        ]
      : []),
    { to: "/journal", label: isAr ? "مجلة العناية" : "Care Journal" },
    { to: "/veterinary-clinics", label: isAr ? "العيادات البيطرية" : "Veterinary Clinics" },
  ];

  const basePath = normalizeBasePath(location.pathname);
  const isCareActive = careRoutes.some((item) => basePath.startsWith(item.to));

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    setMobileMenuOpen(false);
    setSearchBarOpen(false);
    void navigate({
      to: "/$locale/shop" as never,
      params: { locale } as never,
      search: (trimmed ? { q: trimmed } : {}) as never,
    });
  };

  return (
    <>
      <div className="hidden bg-primary text-primary-foreground lg:block">
        <div className="container-store flex min-h-9 items-center justify-between gap-4 py-1.5 text-xs">
          <p className="truncate font-medium">{storeConfig.appearance.announcement[locale]}</p>
        </div>
      </div>

      <header className="sticky top-0 z-45 border-b border-border/60 bg-background/85 backdrop-blur-md">
        <div className="container-store flex h-16 items-center justify-between gap-2 sm:gap-3 lg:gap-8">
          <div className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-3 lg:flex-initial">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-9 w-9 shrink-0 sm:h-10 sm:w-10 lg:hidden"
              aria-label={t.nav.openMenu}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </Button>
            <LocalizedLink
              to="/"
              className="inline-flex min-w-0 items-center gap-1.5 font-display text-base font-semibold tracking-tight text-foreground sm:gap-2.5 sm:text-xl lg:shrink-0"
            >
              <BrandLogo size="sm" className="sm:h-10 sm:w-10" />
              <span className="truncate">{storeConfig.identity.name[locale]}</span>
            </LocalizedLink>
          </div>

          <nav
            aria-label={isAr ? "التنقل الرئيسي" : "Primary navigation"}
            className="hidden items-center gap-5 text-sm font-medium lg:flex"
          >
            <LocalizedLink
              to="/"
              aria-current={basePath === "/" ? "page" : undefined}
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                basePath === "/"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t.nav.home}
            </LocalizedLink>

            <DropdownMenu dir={isRtl ? "rtl" : "ltr"}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "group inline-flex cursor-pointer items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors data-[state=open]:text-primary",
                    basePath === "/shop"
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span>{t.nav.shop}</span>
                  <ChevronDown
                    className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuItem asChild>
                  <LocalizedLink
                    to="/shop"
                    search={{}}
                    className="w-full cursor-pointer font-medium"
                  >
                    {t.shop.allCategories}
                  </LocalizedLink>
                </DropdownMenuItem>
                {enabledCategories.map((cat) => (
                  <DropdownMenuItem key={cat.id} asChild>
                    <LocalizedLink
                      to="/shop"
                      search={{ category: cat.id }}
                      className="w-full cursor-pointer"
                    >
                      {cat.name[locale]}
                    </LocalizedLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu dir={isRtl ? "rtl" : "ltr"}>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className={cn(
                    "group inline-flex cursor-pointer items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors data-[state=open]:text-primary",
                    isCareActive
                      ? "font-semibold text-primary"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span>{t.nav.care}</span>
                  <ChevronDown
                    className="h-3.5 w-3.5 transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="w-52">
                {careRoutes.map((item) => (
                  <DropdownMenuItem key={item.to} asChild>
                    <LocalizedLink to={item.to as never} className="w-full cursor-pointer">
                      {item.label}
                    </LocalizedLink>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <LocalizedLink
              to="/about"
              aria-current={basePath === "/about" ? "page" : undefined}
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                basePath === "/about"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isAr ? "عن المتجر" : "About"}
            </LocalizedLink>

            <LocalizedLink
              to="/contact"
              aria-current={basePath === "/contact" ? "page" : undefined}
              className={cn(
                "py-1 whitespace-nowrap shrink-0 transition-colors",
                basePath === "/contact"
                  ? "font-semibold text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isAr ? "تواصل" : "Contact"}
            </LocalizedLink>
          </nav>

          <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
            {canToggleLanguage && (
              <button
                type="button"
                onClick={toggleLocale}
                aria-label={t.nav.languageSwitch}
                className="inline-flex h-9 min-w-[2.25rem] shrink-0 cursor-pointer items-center justify-center gap-1 rounded-md px-1.5 text-xs font-semibold text-foreground transition-colors hover:bg-surface whitespace-nowrap sm:h-10 sm:min-w-[2.5rem] sm:px-2"
              >
                <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
                <span className="text-[11px] font-semibold sm:hidden">{isAr ? "EN" : "ع"}</span>
                <span className="hidden sm:inline">{t.nav.languageSwitch}</span>
              </button>
            )}

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={t.nav.searchToggle}
              aria-expanded={searchBarOpen}
              className="h-9 w-9 sm:h-10 sm:w-10"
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
              className="relative h-9 w-9 sm:h-10 sm:w-10"
            >
              <LocalizedLink to="/wishlist">
                <Heart
                  className={cn("h-5 w-5", basePath === "/wishlist" && "fill-primary text-primary")}
                  aria-hidden="true"
                />
                {wishlist.length > 0 && (
                  <span className="tabular-nums absolute top-0.5 end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground">
                    {wishlist.length}
                  </span>
                )}
              </LocalizedLink>
            </Button>

            <Button
              asChild
              variant="ghost"
              size="icon"
              aria-label={t.nav.account}
              className="h-10 w-10 hidden sm:inline-flex"
            >
              <LocalizedLink to="/account">
                <User
                  className={cn("h-5 w-5", basePath === "/account" && "text-primary")}
                  aria-hidden="true"
                />
              </LocalizedLink>
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={`${t.nav.cart} (${cartCount})`}
              className="relative h-9 w-9 sm:h-10 sm:w-10"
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
          <div className="border-t border-border bg-surface/95 py-3.5">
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
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={isAr ? "مسح البحث" : "Clear search"}
                    className="absolute top-1/2 end-16 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
                <Button
                  type="submit"
                  size="sm"
                  className="absolute top-1.5 end-1.5 h-8 bg-primary px-3 text-primary-foreground hover:bg-primary-hover"
                >
                  {isAr ? "بحث" : "Search"}
                </Button>
              </form>

              <div className="mx-auto mt-3 max-w-2xl">
                {query.trim().length > 0 ? (
                  quickSearchResults.length > 0 ? (
                    <div className="divide-y divide-border rounded-lg border border-border bg-card">
                      {quickSearchResults.slice(0, 4).map((item) => (
                        <LocalizedLink
                          key={item.id}
                          to="/product/$slug"
                          params={{ slug: item.slug }}
                          onClick={() => setSearchBarOpen(false)}
                          className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs transition-colors hover:bg-surface"
                        >
                          <span className="truncate font-medium text-foreground">
                            {item.name[locale]}
                          </span>
                          <span className="tabular-nums shrink-0 font-semibold text-primary">
                            {formatPrice(item.priceSar)}
                          </span>
                        </LocalizedLink>
                      ))}
                      {quickSearchResults.length > 4 && (
                        <LocalizedLink
                          to="/shop"
                          search={{ q: query.trim() }}
                          onClick={() => setSearchBarOpen(false)}
                          className="block px-3.5 py-2 text-center text-xs font-medium text-primary hover:bg-surface"
                        >
                          {isAr
                            ? `عرض جميع النتائج (${quickSearchResults.length})`
                            : `View all ${quickSearchResults.length} results`}
                        </LocalizedLink>
                      )}
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      {isAr
                        ? `لا توجد نتائج مطابقة لـ "${query.trim()}".`
                        : `No catalog matches for "${query.trim()}".`}
                    </p>
                  )
                ) : (
                  <div className="no-scrollbar flex items-center gap-2 overflow-x-auto text-xs">
                    <span className="shrink-0 font-medium text-muted-foreground">
                      {isAr ? "الأقسام:" : "Categories:"}
                    </span>
                    {enabledCategories.slice(0, 6).map((cat) => (
                      <LocalizedLink
                        key={cat.id}
                        to="/shop"
                        search={{ category: cat.id }}
                        onClick={() => setSearchBarOpen(false)}
                        className="shrink-0 rounded-md border border-border bg-background px-2.5 py-1 text-foreground transition-colors hover:border-primary hover:text-primary"
                      >
                        {cat.name[locale]}
                      </LocalizedLink>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetContent side={isRtl ? "right" : "left"} className="flex w-80 max-w-[85vw] flex-col">
            <SheetHeader className="border-b border-border pb-4 text-start">
              <SheetTitle className="flex items-center gap-2.5 font-display text-lg">
                <BrandLogo size="sm" />
                <span className="truncate">{storeConfig.identity.name[locale]}</span>
              </SheetTitle>
            </SheetHeader>
            <div className="mt-4 flex flex-1 flex-col gap-4 overflow-y-auto pb-4">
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
                  className="h-11 bg-surface ps-9 pe-9"
                />
                {query.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={isAr ? "مسح البحث" : "Clear search"}
                    className="absolute top-1/2 end-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </form>

              <nav
                aria-label={isAr ? "قائمة الجوال" : "Mobile navigation"}
                className="flex flex-col gap-0.5 text-sm font-medium"
              >
                <LocalizedLink
                  to="/"
                  aria-current={basePath === "/" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                    basePath === "/" && "bg-surface font-semibold text-primary",
                  )}
                >
                  {t.nav.home}
                </LocalizedLink>
                <LocalizedLink
                  to="/shop"
                  search={{}}
                  aria-current={basePath === "/shop" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                    basePath === "/shop" && "bg-surface font-semibold text-primary",
                  )}
                >
                  {t.nav.shop}
                </LocalizedLink>

                <p className="mt-2.5 px-3 pb-1 text-xs font-semibold text-muted-foreground">
                  {t.sections.categoriesTitle}
                </p>
                {enabledCategories.map((cat) => (
                  <LocalizedLink
                    key={cat.id}
                    to="/shop"
                    search={{ category: cat.id }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-10 items-center rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-surface hover:text-foreground"
                  >
                    {cat.name[locale]}
                  </LocalizedLink>
                ))}

                <p className="mt-3 px-3 pb-1 text-xs font-semibold text-muted-foreground">
                  {t.nav.care}
                </p>
                {careRoutes.map((item) => (
                  <LocalizedLink
                    key={item.to}
                    to={item.to as never}
                    aria-current={basePath.startsWith(item.to) ? "page" : undefined}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                      basePath.startsWith(item.to)
                        ? "bg-surface font-semibold text-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </LocalizedLink>
                ))}

                <div className="my-2 border-t border-border" />
                <LocalizedLink
                  to="/order-tracking"
                  aria-current={basePath === "/order-tracking" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                    basePath === "/order-tracking" && "bg-surface font-semibold text-primary",
                  )}
                >
                  {isAr ? "تتبع الطلب (معاينة)" : "Order Tracking (Demo)"}
                </LocalizedLink>
                <LocalizedLink
                  to="/about"
                  aria-current={basePath === "/about" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                    basePath === "/about" && "bg-surface font-semibold text-primary",
                  )}
                >
                  {isAr ? "عن المتجر" : "About Store"}
                </LocalizedLink>
                <LocalizedLink
                  to="/contact"
                  aria-current={basePath === "/contact" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                    basePath === "/contact" && "bg-surface font-semibold text-primary",
                  )}
                >
                  {isAr ? "تواصل معنا" : "Contact"}
                </LocalizedLink>
                <LocalizedLink
                  to="/account"
                  aria-current={basePath === "/account" ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "flex min-h-10 items-center rounded-lg px-3 py-2 transition-colors hover:bg-surface",
                    basePath === "/account" && "bg-surface font-semibold text-primary",
                  )}
                >
                  {t.nav.account}
                </LocalizedLink>
              </nav>

              {canToggleLanguage && (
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
              )}
            </div>
          </SheetContent>
        </Sheet>
      </header>
    </>
  );
}
