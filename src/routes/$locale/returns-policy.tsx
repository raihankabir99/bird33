import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { ReturnsPolicyView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/$locale/returns-policy")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/returns-policy",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Return & Refund Policy", ar: "سياسة الاسترجاع والاستبدال" },
      description: {
        en: "Return, exchange, and hygiene guidelines for pet supplies, cages, grooming products, and accessories.",
        ar: "شروط وإرشادات الاسترجاع والاستبدال لمستلزمات الحيوانات الأليفة والأقفاص ومنتجات العناية.",
      },
    }),
  component: ReturnsPolicyView,
});
