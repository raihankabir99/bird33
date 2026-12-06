import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { PrivacyPolicyView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/privacy-policy")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/privacy-policy",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/privacy-policy",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
      description: {
        en: "Frontend privacy notice detailing browser-local storage for cart, wishlist, and browsing preferences.",
        ar: "إشعار الخصوصية الخاص بواجهة المتجر وتوضيح حفظ السلة والمفضلة وتفضيلات التصفح محلياً بالمتصفح.",
      },
    }),
  component: PrivacyPolicyView,
});
