import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Package, User } from "lucide-react";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [
      { title: "Demo Account — Bird Lovers (هواة الببغاء)" },
      {
        name: "description",
        content:
          "Demo customer profile, saved Al Hofuf address, and sample order history at Bird Lovers.",
      },
      { property: "og:title", content: "Demo Account — Bird Lovers (هواة الببغاء)" },
      {
        property: "og:description",
        content: "Review demo orders and saved Al Hofuf shipping details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AccountPage,
});

function AccountPage() {
  const { locale, demoOrders, wishlist, cartCount, formatPrice } = useStore();
  const t = COPY[locale];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb items={[{ label: t.nav.home, to: "/" }, { label: t.account.title }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-baseline gap-3">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {t.account.title}
            </h1>
            <span className="text-xs font-medium text-primary">· {t.account.demoBadge}</span>
          </div>
          <p className="text-sm text-muted-foreground">{t.account.demoNote}</p>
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

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-4">
          <section className="space-y-3 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2.5 text-foreground">
              <User className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2 className="text-base font-semibold">{t.account.profileTitle}</h2>
            </div>
            <div className="space-y-1 text-sm">
              <p className="font-medium text-foreground">{t.account.customerName}</p>
              <p dir="ltr" className="inline-block text-muted-foreground">
                {STORE_INFO.email}
              </p>
            </div>
          </section>

          <section className="space-y-3 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-2.5 text-foreground">
              <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
              <h2 className="text-base font-semibold">{t.account.addressTitle}</h2>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {STORE_INFO.address[locale]}
            </p>
            <p dir="ltr" className="inline-block text-sm text-muted-foreground">
              {STORE_INFO.phone}
            </p>
          </section>
        </div>

        <section className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-8">
          <div className="flex items-center gap-2.5 text-foreground">
            <Package className="h-4 w-4 text-primary" aria-hidden="true" />
            <h2 className="text-base font-semibold">{t.account.ordersTitle}</h2>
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
                    <p className="font-semibold text-foreground">{order.id}</p>
                    <p className="tabular-nums mt-0.5 text-xs text-muted-foreground">
                      {order.date} · {order.itemCount} {t.account.itemsLabel}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs font-medium text-primary">{order.status[locale]}</span>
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
    </div>
  );
}
