import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { BirdHealthView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/bird-health")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/bird-health",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/bird-health",
      locale: DEFAULT_LOCALE,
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
