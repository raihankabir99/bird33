import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { JournalIndexView } from "@/components/views/JournalIndexView";

export const Route = createFileRoute("/journal/")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/journal",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/journal",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Pet & Avian Care Journal", ar: "مجلة العناية بالحيوانات والطيور" },
      description: {
        en: "Read bilingual sample pet and avian care guides covering nutrition, cage sizing, hydration, and daily enrichment.",
        ar: "اقرأ أدلة العناية الإرشادية باللغتين حول التغذية السليمة وتهيئة الأقفاص وترطيب الريش والتحفيز اليومي.",
      },
    }),
  component: JournalIndexView,
});
