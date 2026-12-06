import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { CartView } from "@/components/views/AccountCommerceViews";

export const Route = createFileRoute("/cart")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/cart",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/cart",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Shopping Cart & Checkout Preview", ar: "سلة التسوق ومعاينة الطلب" },
      description: {
        en: "Review cart items, adjust quantities, estimate totals, and test the frontend checkout preview.",
        ar: "مراجعة منتجات السلة وتعديل الكميات ومعاينة ملخص الطلب التجريبي في الواجهة.",
      },
      noIndex: true,
    }),
  component: CartView,
});
