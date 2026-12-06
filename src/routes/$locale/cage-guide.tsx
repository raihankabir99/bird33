import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { CageGuideView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/$locale/cage-guide")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/cage-guide",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Cage Size Recommendation Preview", ar: "دليل ومقاس القفص المناسب" },
      description: {
        en: "Interactive frontend preview to estimate recommended cage dimensions and bar spacing by bird species and count.",
        ar: "أداة معاينة تفاعلية لتقدير الأبعاد المقترحة للقفص والمسافة الآمنة بين القضبان حسب نوع وعدد الطيور.",
      },
    }),
  component: CageGuideView,
});
