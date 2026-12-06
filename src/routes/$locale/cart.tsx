import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { CartView } from "@/components/views/AccountCommerceViews";

export const Route = createFileRoute("/$locale/cart")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/cart",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Shopping Cart & Checkout Preview", ar: "سلة التسوق ومعاينة الطلب" },
      description: {
        en: "Review cart items, adjust quantities, estimate totals, and test the frontend checkout preview.",
        ar: "مراجعة منتجات السلة وتعديل الكميات ومعاينة ملخص الطلب التجريبي في الواجهة.",
      },
      noIndex: true,
    }),
  component: CartView,
});
