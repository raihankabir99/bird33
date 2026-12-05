import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Eye, Globe, Heart, MapPin, Package, Settings, User } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { JOURNAL_ARTICLES } from "@/data/avian-care";
import { getProductById } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Demo Account", ar: "حسابي (نموذج تجريبي)" },
      description: {
        en: "Demo customer account preview with saved guides, wishlist items, recently viewed products, configured address, and local order history.",
        ar: "معاينة حساب عميل تجريبي تتضمن الأدلة المحفوظة والمفضلة والمنتجات المشاهدة مؤخراً وسجل الطلبات المحلي.",
      },
      noIndex: true,
    }),
  }),
  component: AccountPage,
});

type AccountTab = "overview" | "orders" | "wishlist" | "guides" | "recent" | "settings";

function AccountPage() {
  const {
    locale,
    toggleLocale,
    storeConfig,
    demoOrders,
    wishlist,
    savedGuideSlugs,
    toggleSavedGuide,
    recentlyViewedIds,
    cartCount,
    formatPrice,
  } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const [activeTab, setActiveTab] = useState<AccountTab>("overview");

  const wishlistProducts = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const savedArticles = JOURNAL_ARTICLES.filter((a) => savedGuideSlugs.includes(a.slug));

  const recentProducts = recentlyViewedIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const tabs: { id: AccountTab; label: string; icon: typeof User }[] = [
    { id: "overview", label: isAr ? "ملخص الحساب" : "Overview", icon: User },
    { id: "orders", label: t.account.ordersTitle, icon: Package },
    { id: "wishlist", label: `${t.nav.wishlist} (${wishlist.length})`, icon: Heart },
    {
      id: "guides",
      label: `${isAr ? "الأدلة المحفوظة" : "Saved Guides"} (${savedArticles.length})`,
      icon: Bookmark,
    },
    {
      id: "recent",
      label: `${isAr ? "شوهد مؤخراً" : "Recently Viewed"} (${recentProducts.length})`,
      icon: Eye,
    },
    { id: "settings", label: isAr ? "الإعدادات" : "Settings", icon: Settings },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb items={[{ label: t.nav.home, to: "/" }, { label: t.account.title }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div className="flex items-start gap-3.5">
          <BrandLogo size="lg" className="mt-0.5" />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-3">
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {t.account.title}
              </h1>
              <span className="text-xs font-medium text-primary">· {t.account.demoBadge}</span>
            </div>
            <p className="text-sm text-muted-foreground">{t.account.demoNote}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="h-10 bg-card">
            <Link to="/wishlist" className="tabular-nums">
              {t.nav.wishlist} ({wishlist.length})
            </Link>
          </Button>
          <Button
            asChild
            className="h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/cart" className="tabular-nums">
              {t.nav.cart} ({cartCount})
            </Link>
          </Button>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="no-scrollbar -mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto border-b border-border px-4 pb-3 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 rounded-lg border px-3.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-surface",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Overview & Orders */}
      {(activeTab === "overview" || activeTab === "orders") && (
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          {activeTab === "overview" && (
            <div className="space-y-6 lg:col-span-4">
              <section className="space-y-3 rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2.5 text-foreground">
                  <User className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h2 className="text-base font-semibold">{t.account.profileTitle}</h2>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-medium text-foreground">{t.account.customerName}</p>
                  <p dir="ltr" className="inline-block text-muted-foreground">
                    {storeConfig.business.email}
                  </p>
                </div>
              </section>

              <section className="space-y-3 rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-2.5 text-foreground">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  <h2 className="text-base font-semibold">{t.account.addressTitle}</h2>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {storeConfig.business.address[locale]}
                </p>
                <p dir="ltr" className="inline-block text-sm text-muted-foreground">
                  {storeConfig.business.phone}
                </p>
              </section>
            </div>
          )}

          <section
            className={cn(
              "space-y-4 rounded-2xl border border-border bg-card p-6",
              activeTab === "overview" ? "lg:col-span-8" : "lg:col-span-12",
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-foreground">
              <div className="flex items-center gap-2.5">
                <Package className="h-4 w-4 text-primary" aria-hidden="true" />
                <h2 className="text-base font-semibold">{t.account.ordersTitle}</h2>
              </div>
              <Link
                to="/order-tracking"
                className="text-xs font-medium text-primary hover:underline"
              >
                {isAr ? "تتبع الطلب (معاينة)" : "Track Order"}
              </Link>
            </div>

            {demoOrders.length === 0 ? (
              <div className="rounded-xl border border-border bg-surface py-12 text-center">
                <p className="text-sm text-muted-foreground">{t.account.noOrders}</p>
                <Button
                  asChild
                  className="mt-4 h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  <Link to="/shop" search={{}}>
                    {t.cart.continueShopping}
                  </Link>
                </Button>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {demoOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-4 text-sm"
                  >
                    <div>
                      <p dir="ltr" className="inline-block font-mono font-semibold text-foreground">
                        {order.id}
                      </p>
                      <p className="tabular-nums mt-0.5 text-xs text-muted-foreground">
                        {order.date} · {order.itemCount} {t.account.itemsLabel}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-medium text-primary">
                        {order.status[locale]}
                      </span>
                      <span className="tabular-nums font-semibold text-foreground">
                        {formatPrice(order.totalSar)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Wishlist Tab */}
      {activeTab === "wishlist" && (
        <div className="mt-8">
          {wishlistProducts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface py-16 text-center">
              <p className="text-base font-semibold text-foreground">{t.wishlist.emptyTitle}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t.wishlist.emptySub}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Saved Guides Tab */}
      {activeTab === "guides" && (
        <div className="mt-8">
          {savedArticles.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface py-16 text-center">
              <p className="text-base font-semibold text-foreground">
                {isAr ? "لا توجد أدلة محفوظة بعد" : "No saved care guides yet"}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isAr
                  ? "اضغط على أيقونة الحفظ داخل أي مقال في مجلة العناية للرجوع إليه هنا."
                  : "Bookmark any guide in the Care Journal to keep quick reference links here."}
              </p>
              <Button
                asChild
                className="mt-5 h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                <Link to="/journal">{isAr ? "تصفح مجلة العناية" : "Browse Care Journal"}</Link>
              </Button>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {savedArticles.map((article) => (
                <div
                  key={article.slug}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-5"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-medium text-primary">
                      {article.categoryLabel[locale]}
                    </span>
                    <Link to="/journal/$slug" params={{ slug: article.slug }}>
                      <h3 className="text-base font-semibold text-foreground hover:text-primary">
                        {article.title[locale]}
                      </h3>
                    </Link>
                    <p className="text-xs text-muted-foreground">{article.excerpt[locale]}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <Link
                      to="/journal/$slug"
                      params={{ slug: article.slug }}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      {isAr ? "قراءة الدليل" : "Read Guide"}
                    </Link>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleSavedGuide(article.slug)}
                    >
                      {isAr ? "إزالة" : "Remove"}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Recently Viewed Tab */}
      {activeTab === "recent" && (
        <div className="mt-8">
          {recentProducts.length === 0 ? (
            <div className="rounded-2xl border border-border bg-surface py-16 text-center">
              <p className="text-base font-semibold text-foreground">
                {isAr ? "لم تتصفح أي منتجات بعد" : "No recently viewed items yet"}
              </p>
              <Button
                asChild
                className="mt-5 h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                <Link to="/shop" search={{}}>
                  {t.cart.continueShopping}
                </Link>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {recentProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === "settings" && (
        <div className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-border bg-card p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
            <div>
              <h2 className="text-base font-semibold text-foreground">
                {isAr ? "لغة العرض والاتجاه" : "Display Language & Direction"}
              </h2>
              <p className="text-xs text-muted-foreground">
                {isAr
                  ? "العربية (من اليمين لليسار) هي اللغة الافتراضية مع إمكانية التبديل للإنجليزية."
                  : "Arabic RTL is default; toggle cleanly between Arabic and English."}
              </p>
            </div>
            {storeConfig.localization.enabledLanguages.length > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={toggleLocale}
                className="h-10 bg-surface"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.languageSwitch}</span>
              </Button>
            )}
          </div>
          <div className="space-y-1 text-xs leading-relaxed text-muted-foreground">
            <p className="font-semibold text-foreground">
              {isAr ? "حالة حساب العميل والمصادقة" : "Authentication & Backend Integration Notice"}
            </p>
            <p>
              {isAr
                ? "جميع البيانات في هذه الصفحة محفوظة في متصفحك محلياً فقط. تسجيل الدخول الفعلي ومزامنة الحسابات سيتاحان عند ربط الواجهة الخلفية."
                : "All account preferences, orders, and saved guides are stored locally in your browser. Real user login and multi-device sync require backend integration."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
