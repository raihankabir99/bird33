import { createFileRoute, redirect } from "@tanstack/react-router";
import { buildProductJsonLd, getSeoHeadData } from "@/config/store-config";
import { getBirdByIdOrSlug } from "@/data/avian-care";
import { DEFAULT_LOCALE, resolvePreferredLocale } from "@/lib/i18n-routing";
import { BirdDetailView } from "@/components/views/BirdDetailView";

export const Route = createFileRoute("/birds/$id")({
  beforeLoad: ({ params }) => {
    const locale = resolvePreferredLocale();
    throw redirect({
      to: "/$locale/birds/$id",
      params: { locale, id: params.id },
      replace: true,
    });
  },
  loader: ({ params }) => {
    const bird = getBirdByIdOrSlug(params.id);
    return { bird: bird ?? null };
  },
  head: ({ params, loaderData }) => {
    const bird = loaderData?.bird;
    const pageTitle = bird ? bird.name : { en: "Bird Profile", ar: "ملف الطائر" };
    const description = bird
      ? bird.shortDescription
      : {
          en: "Companion bird profile and care guidance.",
          ar: "ملف تعريفي للطائر الأليف مع إرشادات العناية والتغذية.",
        };
    const canonicalSlug = bird?.slug ?? params.id;
    const birdSchema = bird
      ? buildProductJsonLd(bird, DEFAULT_LOCALE, `/birds/${canonicalSlug}`)
      : null;

    return getSeoHeadData({
      path: `/birds/${canonicalSlug}`,
      locale: DEFAULT_LOCALE,
      pageTitle,
      description,
      ogType: "product",
      image: bird?.images[0],
      scripts: birdSchema ? [{ type: "application/ld+json", children: birdSchema }] : undefined,
    });
  },
  component: LegacyBirdDetailPage,
});

function LegacyBirdDetailPage() {
  const { bird } = Route.useLoaderData();
  return <BirdDetailView bird={bird} />;
}
