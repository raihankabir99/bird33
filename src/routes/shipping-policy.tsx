import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { ShippingPolicyView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/shipping-policy")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/shipping-policy",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/shipping-policy",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Shipping Policy", ar: "سياسة الشحن والتوصيل" },
      description: {
        en: "Local shipping thresholds, standard delivery fees, and climate-safe pet supply handling policy.",
        ar: "تفاصيل حد التوصيل المجاني ورسوم الشحن القياسية ومعايير التوصيل الآمن لمستلزمات الحيوانات الأليفة.",
      },
    }),
  component: ShippingPolicyView,
});
