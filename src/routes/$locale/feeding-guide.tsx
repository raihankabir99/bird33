import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { FeedingGuideView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/$locale/feeding-guide")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/feeding-guide",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Feeding & Nutrition Guide", ar: "دليل التغذية والطعام الآمن للطيور" },
      description: {
        en: "General companion bird feeding guide covering formulated pellets, fresh produce, safe vs unsafe foods, and hydration.",
        ar: "إرشادات عامة لتغذية الطيور الأليفة تشمل الحبيبات المتوازنة والخضراوات الطازجة والأطعمة الآمنة والممنوعة.",
      },
    }),
  component: FeedingGuideView,
});
