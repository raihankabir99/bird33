import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { SpeciesGuideView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/species-guide")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/species-guide",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/species-guide",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Species & Breed Guide", ar: "دليل الأنواع والسلالات" },
      description: {
        en: "Explore companion bird species profiles, temperament, habitat notes, diet basics, and housing needs in Arabic and English.",
        ar: "تعرّف على خصائص أنواع الطيور الأليفة وطباعها وبيئتها وأساسيات التغذية والمسكن باللغتين العربية والإنجليزية.",
      },
    }),
  component: SpeciesGuideView,
});
