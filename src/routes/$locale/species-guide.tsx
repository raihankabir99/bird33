import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { SpeciesGuideView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/$locale/species-guide")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/species-guide",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Species & Breed Guide", ar: "دليل الأنواع والسلالات" },
      description: {
        en: "Explore companion bird species profiles, temperament, habitat notes, diet basics, and housing needs in Arabic and English.",
        ar: "تعرّف على خصائص أنواع الطيور الأليفة وطباعها وبيئتها وأساسيات التغذية والمسكن باللغتين العربية والإنجليزية.",
      },
    }),
  component: SpeciesGuideView,
});
