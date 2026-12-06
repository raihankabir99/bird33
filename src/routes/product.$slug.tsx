import { createFileRoute, redirect } from "@tanstack/react-router";
import { buildProductJsonLd, getSeoHeadData } from "@/config/store-config";
import { getProductBySlug } from "@/data/catalog";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { ProductDetailView } from "@/components/views/ProductDetailView";

export const Route = createFileRoute("/product/$slug")({
  beforeLoad: ({ params }) => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/product/$slug",
      params: { locale, slug: params.slug },
      replace: true,
    });
  },
  loader: ({ params }) => {
    const product = getProductBySlug(params.slug);
    return { product: product ?? null };
  },
  head: ({ params, loaderData }) => {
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
      ? buildProductJsonLd(product, DEFAULT_LOCALE, `/product/${canonicalSlug}`)
      : null;

    return getSeoHeadData({
      path: `/product/${canonicalSlug}`,
      locale: DEFAULT_LOCALE,
      pageTitle,
      description,
      ogType: "product",
      image: product?.images[0],
      scripts: productSchema
        ? [{ type: "application/ld+json", children: productSchema }]
        : undefined,
    });
  },
  component: LegacyProductDetailPage,
});

function LegacyProductDetailPage() {
  const { product } = Route.useLoaderData();
  return <ProductDetailView product={product} />;
}
