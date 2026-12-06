import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { PrivacyPolicyView } from "@/components/views/PolicyViews";

export const Route = createFileRoute("/$locale/privacy-policy")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/privacy-policy",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Privacy Policy", ar: "سياسة الخصوصية" },
      description: {
        en: "Frontend privacy notice detailing browser-local storage for cart, wishlist, and browsing preferences.",
        ar: "إشعار الخصوصية الخاص بواجهة المتجر وتوضيح حفظ السلة والمفضلة وتفضيلات التصفح محلياً بالمتصفح.",
      },
    }),
  component: PrivacyPolicyView,
});
