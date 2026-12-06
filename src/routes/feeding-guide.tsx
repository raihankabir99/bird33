import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { FeedingGuideView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/feeding-guide")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/feeding-guide",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/feeding-guide",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Feeding & Nutrition Guide", ar: "دليل التغذية والطعام الآمن للطيور" },
      description: {
        en: "General companion bird feeding guide covering formulated pellets, fresh produce, safe vs unsafe foods, and hydration.",
        ar: "إرشادات عامة لتغذية الطيور الأليفة تشمل الحبيبات المتوازنة والخضراوات الطازجة والأطعمة الآمنة والممنوعة.",
      },
    }),
  component: FeedingGuideView,
});
