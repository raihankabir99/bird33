import { createFileRoute } from "@tanstack/react-router";
import { buildArticleJsonLd, getSeoHeadData } from "@/config/store-config";
import { JOURNAL_ARTICLES } from "@/data/avian-care";
import { resolveRouteLocale } from "@/lib/i18n-routing";
import { JournalArticleView } from "@/components/views/JournalArticleView";

export const Route = createFileRoute("/$locale/journal/$slug")({
  loader: ({ params }) => {
    const article = JOURNAL_ARTICLES.find((a) => a.slug === params.slug);
    return { article: article ?? null };
  },
  head: ({ params, loaderData }) => {
    const locale = resolveRouteLocale(params.locale);
    const article = loaderData?.article;
    const pageTitle = article
      ? {
          en: `${article.title.en} — Journal`,
          ar: `${article.title.ar} — مجلة العناية`,
        }
      : { en: "Guide Not Found", ar: "المقال غير موجود" };
    const description = article
      ? article.excerpt
      : {
          en: "Explore avian and pet care guides and educational articles.",
          ar: "استكشف أدلة ومقالات العناية التثقيفية للطيور والحيوانات الأليفة.",
        };
    const canonicalSlug = article?.slug ?? params.slug;
    const articleSchema = article
      ? buildArticleJsonLd(article, locale, `/journal/${canonicalSlug}`)
      : null;

    return getSeoHeadData({
      path: `/journal/${canonicalSlug}`,
      locale,
      pageTitle,
      description,
      ogType: "article",
      image: article?.image,
      scripts: articleSchema
        ? [{ type: "application/ld+json", children: articleSchema }]
        : undefined,
    });
  },
  component: LocalizedJournalArticlePage,
});

function LocalizedJournalArticlePage() {
  const { article } = Route.useLoaderData();
  return <JournalArticleView article={article} />;
}
