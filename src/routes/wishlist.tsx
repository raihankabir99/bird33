import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { WishlistView } from "@/components/views/AccountCommerceViews";

export const Route = createFileRoute("/wishlist")({
  beforeLoad: () => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/wishlist",
      params: { locale },
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/wishlist",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Saved Wishlist", ar: "قائمة المفضلة" },
      description: {
        en: "View your saved pet essentials, nutrition, habitats, and accessories.",
        ar: "استعرض منتجات ومستلزمات الحيوانات الأليفة المحفوظة في قائمة المفضلة لديك.",
      },
      noIndex: true,
    }),
  component: WishlistView,
});
