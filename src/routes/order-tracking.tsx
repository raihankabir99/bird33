import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { OrderTrackingView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/order-tracking")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/order-tracking",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/order-tracking",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Order Tracking (Demo)", ar: "تتبع الطلبات (معاينة)" },
      description: {
        en: "Frontend demo order tracking interface allowing visitors to look up browser-saved sample orders.",
        ar: "واجهة تتبع تجريبية تتيح استعراض حالة الطلبات المحفوظة محلياً في المتصفح.",
      },
    }),
  component: OrderTrackingView,
});
