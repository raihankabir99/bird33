import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { AboutView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/$locale/about")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/about",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "About Store", ar: "عن المتجر" },
      description: {
        en: "Learn about our store mission, thoughtful pet care standards, values, and companion retail focus.",
        ar: "تعرّف على رسالة متجر نستيا ومعايير اختيار مستلزمات الحيوانات الأليفة والعناية اليومية.",
      },
    }),
  component: AboutView,
});
