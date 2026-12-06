import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { BirdCompareView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/$locale/bird-compare")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/bird-compare",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Bird Comparison", ar: "مقارنة الطيور" },
      description: {
        en: "Compare companion bird and parrot species side by side by price, age, temperament, and cage sizing requirements.",
        ar: "قارن بين أنواع الطيور والببغاوات جنباً إلى جنب حسب السعر والعمر والطباع ومتطلبات القفص.",
      },
    }),
  component: BirdCompareView,
});
