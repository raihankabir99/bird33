import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { BirdsIndexView } from "@/components/views/BirdsIndexView";

export const Route = createFileRoute("/birds/")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/birds",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/birds",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Birds & Parrots Catalog", ar: "دليل ومتجر الطيور والببغاوات" },
      description: {
        en: "Explore companion parrots and ornamental birds with species profiles, temperament, age notes, availability, and side-by-side comparison.",
        ar: "استكشف عرض الطيور الأليفة والببغاوات مع بيانات الفصيلة والطباع والعمر والتوفر وإمكانية المقارنة جنباً إلى جنب.",
      },
    }),
  component: BirdsIndexView,
});
