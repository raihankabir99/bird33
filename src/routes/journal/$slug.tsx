import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Clock, Info, Share2 } from "lucide-react";
import { toast } from "sonner";
import { buildArticleJsonLd, getStoreMetaTags, resolveMetaLocale } from "@/config/store-config";
import { JOURNAL_ARTICLES } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/journal/$slug")({
  loader: ({ params }) => {
    const article = JOURNAL_ARTICLES.find((a) => a.slug === params.slug);
    return { article: article ?? null };
  },
  head: ({ loaderData }) => {
    const article = loaderData?.article;
    const metaLocale = resolveMetaLocale();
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
    const articleSchema = article ? buildArticleJsonLd(article, metaLocale) : null;
    return {
      meta: getStoreMetaTags({ pageTitle, description, ogType: "article", locale: metaLocale }),
      ...(articleSchema
        ? {
            scripts: [
              {
                type: "application/ld+json",
                children: articleSchema,
              },
            ],
          }
        : {}),
    };
  },
  component: JournalArticlePage,
});

function JournalArticlePage() {
  const { article } = Route.useLoaderData();
  const { locale, isGuideSaved, toggleSavedGuide } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  if (!article) {
    return (
      <div className="container-store py-20 text-center">
        <h1 className="font-display text-2xl font-semibold text-foreground">
          {isAr ? "المقال غير موجود" : "Care guide not found"}
        </h1>
        <Button
          asChild
          className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
        >
          <Link to="/journal">{isAr ? "العودة لمجلة العناية" : "Back to Journal"}</Link>
        </Button>
      </div>
    );
  }

  const saved = isGuideSaved(article.slug);
  const related = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const handleCopyShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(window.location.href);
    }
    toast.success(isAr ? "تم نسخ رابط الدليل" : "Guide link copied to clipboard");
  };

  return (
    <article className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "مجلة العناية" : "Care Journal", to: "/journal" },
          { label: article.title[locale] },
        ]}
      />

      <div className="mx-auto max-w-4xl space-y-8">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground sm:text-sm">
            <span className="font-semibold text-primary">{article.categoryLabel[locale]}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{article.date}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readMinutes} {isAr ? "دقائق قراءة" : "min read"}
            </span>
          </div>

          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
            {article.title[locale]}
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground">
            {article.excerpt[locale]}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-4">
            <p className="text-xs font-medium text-foreground sm:text-sm">
              {article.author[locale]}
            </p>
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => toggleSavedGuide(article.slug)}
                className="h-10 bg-card px-4"
              >
                <Bookmark
                  className={cn("h-4 w-4", saved && "fill-primary text-primary")}
                  aria-hidden="true"
                />
                <span>
                  {saved ? (isAr ? "محفوظ في حسابي" : "Saved") : isAr ? "حفظ الدليل" : "Save Guide"}
                </span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={handleCopyShare}
                className="h-10 bg-card px-4"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{isAr ? "نسخ الرابط" : "Share"}</span>
              </Button>
            </div>
          </div>
        </header>

        <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
          <StoreImage
            src={article.image}
            priority
            alt={article.title[locale]}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Sample & Educational Disclaimer */}
        <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p>
            {isAr
              ? "محتوى إرشادي تجريبي لأغراض التوعية العامة فقط. في حال ظهور أي أعراض مرضية أو تغير مفاجئ في سلوك الطائر، يُنصح بمراجعة طبيب بيطري مختص بالطيور."
              : "Sample educational content provided for general care reference only. Consult a qualified avian veterinarian whenever a bird shows signs of illness or sudden behavioral change."}
          </p>
        </div>

        {/* Table of Contents & Sections */}
        <div className="grid gap-8 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-3 rounded-2xl border border-border bg-surface p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {isAr ? "محتويات الدليل" : "In This Guide"}
              </p>
              <ul className="space-y-2 text-sm">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-md px-2 py-1 text-muted-foreground transition-colors hover:bg-background hover:text-primary"
                    >
                      {section.heading[locale]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="space-y-8 lg:col-span-8">
            {article.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-foreground">
                  {section.heading[locale]}
                </h2>
                {section.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-base leading-relaxed text-muted-foreground">
                    {para[locale]}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Related Articles */}
      <section className="mx-auto mt-16 max-w-4xl border-t border-border pt-12">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          {isAr ? "مقالات أخرى في مجلة العناية" : "More from the Care Journal"}
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              to="/journal/$slug"
              params={{ slug: item.slug }}
              className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
            >
              <span className="text-xs font-medium text-primary">{item.categoryLabel[locale]}</span>
              <h3 className="text-sm font-semibold leading-snug text-foreground">
                {item.title[locale]}
              </h3>
              <span className="tabular-nums mt-auto text-xs text-muted-foreground">
                {item.readMinutes} {isAr ? "دقائق" : "min read"}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
