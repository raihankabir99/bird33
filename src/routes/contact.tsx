import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { ContactView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/contact",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/contact",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Contact Store", ar: "التواصل وزيارة المتجر" },
      description: {
        en: "View store hours, phone, WhatsApp, email, map link, and preview the customer contact inquiry form.",
        ar: "اطلع على ساعات العمل والهاتف وواتساب والبريد الإلكتروني وجرّب نموذج التواصل بالواجهة.",
      },
    }),
  component: ContactView,
});
