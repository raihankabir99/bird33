import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { AboutView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/about")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/about",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/about",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "About Store", ar: "عن المتجر" },
      description: {
        en: "Learn about our store mission, thoughtful pet care standards, values, and companion retail focus.",
        ar: "تعرّف على رسالة متجر نستيا ومعايير اختيار مستلزمات الحيوانات الأليفة والعناية اليومية.",
      },
    }),
  component: AboutView,
});
