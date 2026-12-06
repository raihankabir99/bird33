import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { ReturnsPolicyView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/returns-policy")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/returns-policy",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/returns-policy",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Return & Refund Policy", ar: "سياسة الاسترجاع والاستبدال" },
      description: {
        en: "Return, exchange, and hygiene guidelines for pet supplies, cages, grooming products, and accessories.",
        ar: "شروط وإرشادات الاسترجاع والاستبدال لمستلزمات الحيوانات الأليفة والأقفاص ومنتجات العناية.",
      },
    }),
  component: ReturnsPolicyView,
});
