import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { TermsView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/terms")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/terms",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/terms",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Terms & Conditions", ar: "الشروط والأحكام" },
      description: {
        en: "Terms and conditions covering catalog pricing, preview checkout workflows, and store policies.",
        ar: "الشروط والأحكام المتعلقة بأسعار العرض وتجربة الطلب التوضيحية وسياسات المتجر.",
      },
    }),
  component: TermsView,
});
