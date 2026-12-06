import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { FaqView } from "@/components/views/StoreInfoViews";

export const Route = createFileRoute("/faq")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/faq",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/faq",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Frequently Asked Questions", ar: "الأسئلة الشائعة والدعم" },
      description: {
        en: "Answers covering delivery thresholds, return policies, multi-pet categories, bilingual Arabic RTL support, and demo order preview.",
        ar: "إجابات حول حد التوصيل المجاني وسياسة الاسترجاع والأقسام ودعم اللغة العربية وإتمام الطلب التجريبي.",
      },
    }),
  component: FaqView,
});
