import { createFileRoute } from "@tanstack/react-router";
import { getSeoHeadData } from "@/config/store-config";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { ShopView, validateShopSearch } from "@/components/views/ShopView";

export const Route = createFileRoute("/$locale/shop")({
  validateSearch: validateShopSearch,
  head: ({ params }) =>
    getSeoHeadData({
      path: "/shop",
      locale: resolveRouteLocale(params.locale),
      pageTitle: { en: "Shop All Products", ar: "تصفح جميع المنتجات" },
      description: {
        en: "Filter and shop pet essentials across cats, dogs, birds, aquatics, small pets, nutrition, toys, cages, and grooming.",
        ar: "تصفح وتسوق مستلزمات القطط والكلاب والطيور والأسماك والحيوانات الصغيرة والتغذية والألعاب والأقفاص والعناية.",
      },
    }),
  component: LocalizedShopPage,
});

function LocalizedShopPage() {
  const search = Route.useSearch();
  return <ShopView search={search} />;
}
