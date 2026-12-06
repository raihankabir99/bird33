import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { BirdHealthView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/$locale/bird-health")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/bird-health",
      locale: resolveRouteLocale(params.locale),
      pageTitle: {
        en: "Bird Health & Wellness Information",
        ar: "معلومات صحة الطيور والوقاية اليومية",
      },
      description: {
        en: "Educational overview of daily avian hygiene, safe home environments, and warning signs requiring qualified veterinary care.",
        ar: "معلومات تثقيفية عامة حول النظافة اليومية للطيور وسلامة البيئة المنزلية والمؤشرات التي تستدعي طبيباً بيطرياً.",
      },
    }),
  component: BirdHealthView,
});
