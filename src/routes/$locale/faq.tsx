import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { FaqView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/$locale/faq")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/faq",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Frequently Asked Questions", ar: "الأسئلة الشائعة والدعم" },
      description: {
        en: "Answers covering delivery thresholds, return policies, multi-pet categories, bilingual Arabic RTL support, and demo order preview.",
        ar: "إجابات حول حد التوصيل المجاني وسياسة الاسترجاع والأقسام ودعم اللغة العربية وإتمام الطلب التجريبي.",
      },
    }),
  component: FaqView,
});
