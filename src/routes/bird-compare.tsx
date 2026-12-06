import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { BirdCompareView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/bird-compare")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/bird-compare",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/bird-compare",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Bird Comparison", ar: "مقارنة الطيور" },
      description: {
        en: "Compare companion bird and parrot species side by side by price, age, temperament, and cage sizing requirements.",
        ar: "قارن بين أنواع الطيور والببغاوات جنباً إلى جنب حسب السعر والعمر والطباع ومتطلبات القفص.",
      },
    }),
  component: BirdCompareView,
});
