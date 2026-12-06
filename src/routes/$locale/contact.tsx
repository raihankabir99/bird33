import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { ContactView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/$locale/contact")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/contact",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Contact Store", ar: "التواصل وزيارة المتجر" },
      description: {
        en: "View store hours, phone, WhatsApp, email, map link, and preview the customer contact inquiry form.",
        ar: "اطلع على ساعات العمل والهاتف وواتساب والبريد الإلكتروني وجرّب نموذج التواصل بالواجهة.",
      },
    }),
  component: ContactView,
});
