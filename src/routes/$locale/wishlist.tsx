import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { WishlistView } from "@/components/views/AccountCommerceViews";

export const Route = createFileRoute("/$locale/wishlist")({
  head: ({ params }) =>
    getSeoHeadData({
      path: "/wishlist",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Saved Wishlist", ar: "قائمة المفضلة" },
      description: {
        en: "View your saved pet essentials, nutrition, habitats, and accessories.",
        ar: "استعرض منتجات ومستلزمات الحيوانات الأليفة المحفوظة في قائمة المفضلة لديك.",
      },
      noIndex: true,
    }),
  component: WishlistView,
});
