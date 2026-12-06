import { createFileRoute } from "@tanstack/react-router";
import { buildProductJsonLd, getSeoHeadData } from "@/config/store-config";
import { getProductBySlug } from "@/data/catalog";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { ProductDetailView } from "@/components/views/ProductDetailView";

export const Route = createFileRoute("/$locale/product/$slug")({
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return { product: product ?? null };
  },
  head: ({ params, loaderData }) => {
    const locale = resolveRouteLocale(params.locale);
    const product = loaderData?.product;
    const pageTitle = product
      ? product.name
      : { en: "Product Unavailable", ar: "المنتج غير متوفر" };
    const description = product
      ? product.shortDescription
      : {
          en: "Explore curated pet food, beds, cages, grooming, and accessories.",
          ar: "تصفح أغذية الحيوانات الأليفة والأسرّة والأقفاص ومستلزمات العناية والإكسسوارات.",
        };
    const canonicalSlug = product?.slug ?? params.slug;
    const productSchema = product
      ? buildProductJsonLd(product, locale, `/product/${canonicalSlug}`)
      : null;

    return getSeoHeadData({
      path: `/product/${canonicalSlug}`,
      locale,
      pageTitle,
      description,
      ogType: "product",
      image: product?.images[0],
      scripts: productSchema
        ? [{ type: "application/ld+json", children: productSchema }]
        : undefined,
    });
  },
  component: LocalizedProductDetailPage,
});

function LocalizedProductDetailPage() {
  const { product } = Route.useLoaderData();
  return <ProductDetailView product={product} />;
}
