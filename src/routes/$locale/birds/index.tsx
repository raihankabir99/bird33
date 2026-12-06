import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { BirdsIndexView } from "@/components/views/BirdsIndexView";

export const Route = createFileRoute("/$locale/birds/")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/birds",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Birds & Parrots Catalog", ar: "دليل ومتجر الطيور والببغاوات" },
      description: {
        en: "Explore companion parrots and ornamental birds with species profiles, temperament, age notes, availability, and side-by-side comparison.",
        ar: "استكشف عرض الطيور الأليفة والببغاوات مع بيانات الفصيلة والطباع والعمر والتوفر وإمكانية المقارنة جنباً إلى جنب.",
      },
    }),
  component: BirdsIndexView,
});
