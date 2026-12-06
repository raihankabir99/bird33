import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { VeterinaryClinicsView } from "@/components/views/GuidesViews";

export const Route = createFileRoute("/$locale/veterinary-clinics")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/veterinary-clinics",
      locale: resolveRouteLocale(params.locale),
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
