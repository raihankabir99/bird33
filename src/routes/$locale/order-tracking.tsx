import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { OrderTrackingView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/$locale/order-tracking")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/order-tracking",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Order Tracking (Demo)", ar: "تتبع الطلبات (معاينة)" },
      description: {
        en: "Frontend demo order tracking interface allowing visitors to look up browser-saved sample orders.",
        ar: "واجهة تتبع تجريبية تتيح استعراض حالة الطلبات المحفوظة محلياً في المتصفح.",
      },
    }),
  component: OrderTrackingView,
});
