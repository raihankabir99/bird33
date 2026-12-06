import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { ShippingPolicyView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/$locale/shipping-policy")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/shipping-policy",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Shipping Policy", ar: "سياسة الشحن والتوصيل" },
      description: {
        en: "Local shipping thresholds, standard delivery fees, and climate-safe pet supply handling policy.",
        ar: "تفاصيل حد التوصيل المجاني ورسوم الشحن القياسية ومعايير التوصيل الآمن لمستلزمات الحيوانات الأليفة.",
      },
    }),
  component: ShippingPolicyView,
});
