import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { AccountView } from "@/components/views/AccountCommerceViews";

export const Route = createFileRoute("/account")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/account",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/account",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Demo Account", ar: "حسابي (نموذج تجريبي)" },
      description: {
        en: "Demo customer account preview with saved guides, wishlist items, recently viewed products, configured address, and local order history.",
        ar: "معاينة حساب عميل تجريبي تتضمن الأدلة المحفوظة والمفضلة والمنتجات المشاهدة مؤخراً وسجل الطلبات المحلي.",
      },
      noIndex: true,
    }),
  component: AccountView,
});
