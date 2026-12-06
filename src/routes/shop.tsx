import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { ShopView, validateShopSearch } from "@/components/views/ShopView";

export const Route = createFileRoute("/shop")({
  validateSearch: validateShopSearch,
  beforeLoad: ({ search }) => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/shop",
      params: { locale },
      search,
      replace: true,
    });
  },
  head: () =>
    getSeoHeadData({
      path: "/shop",
      locale: DEFAULT_LOCALE,
      pageTitle: { en: "Shop All Products", ar: "تصفح جميع المنتجات" },
      description: {
        en: "Filter and shop pet essentials across cats, dogs, birds, aquatics, small pets, nutrition, toys, cages, and grooming.",
        ar: "تصفح وتسوق مستلزمات القطط والكلاب والطيور والأسماك والحيوانات الصغيرة والتغذية والألعاب والأقفاص والعناية.",
      },
    }),
  component: LegacyShopRedirectPage,
});

function LegacyShopRedirectPage() {
  const search = Route.useSearch();
  return <ShopView search={search} />;
}
