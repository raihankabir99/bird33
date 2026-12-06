import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { VeterinaryClinicsView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/veterinary-clinics")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/veterinary-clinics",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/veterinary-clinics",
      locale: DEFAULT_LOCALE,
      pageTitle: {
        en: "Veterinary Clinics Directory Preview",
        ar: "العيادات البيطرية القريبة (معاينة)",
      },
      description: {
        en: "Frontend interface preview for pet veterinary clinic discovery. Real clinic records will appear after location and clinic data integration.",
        ar: "واجهة مجهزة للبحث عن العيادات البيطرية القريبة، وستظهر السجلات الفعلية بعد ربط خدمة المواقع وقاعدة بيانات العيادات.",
      },
    }),
  component: VeterinaryClinicsView,
});
