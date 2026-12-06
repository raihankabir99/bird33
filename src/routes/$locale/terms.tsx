import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { TermsView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/$locale/terms")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/terms",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Terms & Conditions", ar: "الشروط والأحكام" },
      description: {
        en: "Terms and conditions covering catalog pricing, preview checkout workflows, and store policies.",
        ar: "الشروط والأحكام المتعلقة بأسعار العرض وتجربة الطلب التوضيحية وسياسات المتجر.",
      },
    }),
  component: TermsView,
});
