import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Clock, Search, X } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { JOURNAL_ARTICLES, type JournalCategory } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/journal/")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Pet & Avian Care Journal", ar: "مجلة العناية بالحيوانات والطيور" },
      description: {
        en: "Read bilingual sample pet and avian care guides covering nutrition, cage sizing, hydration, and daily enrichment.",
        ar: "اقرأ أدلة العناية الإرشادية باللغتين حول التغذية السليمة وتهيئة الأقفاص وترطيب الريش والتحفيز اليومي.",
      },
    }),
  }),
  component: JournalIndexPage,
});

function JournalIndexPage() {
  const { locale, isGuideSaved, toggleSavedGuide } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [category, setCategory] = useState<"all" | JournalCategory>("all");
  const [query, setQuery] = useState("");

  const categories: { id: "all" | JournalCategory; label: string }[] = [
    { id: "all", label: isAr ? "كل المواضيع" : "All Topics" },
    { id: "nutrition", label: isAr ? "تغذية الطيور" : "Nutrition" },
    { id: "cage-setup", label: isAr ? "تهيئة القفص" : "Cage Setup" },
    { id: "hygiene", label: isAr ? "النظافة والعناية" : "Hygiene" },
    { id: "enrichment", label: isAr ? "الترفيه والتحفيز" : "Enrichment" },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNAL_ARTICLES.filter((article) => {
      if (category !== "all" && article.category !== category) return false;
      if (!q) return true;
      return [
        article.title.en,
        article.title.ar,
        article.excerpt.en,
        article.excerpt.ar,
        article.categoryLabel.en,
        article.categoryLabel.ar,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [category, query]);

  const featured = JOURNAL_ARTICLES[0];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[{ label: t.nav.home, to: "/" }, { label: isAr ? "مجلة العناية" : "Care Journal" }]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-primary">
          <span>{isAr ? "محتوى تثقيفي تجريبي" : "Sample Educational Content"}</span>
          <span aria-hidden="true">·</span>
          <span>
            {isAr
              ? "للمعلومات العامة فقط ولا يغني عن الطبيب البيطري"
              : "General care tips only — not veterinary diagnosis"}
          </span>
        </div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "مجلة العناية بالحيوانات والطيور" : "Pet & Avian Care Journal"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "مقالات إرشادية باللغتين العربية والإنجليزية — تركز نماذج العرض الحالية على تغذية الطيور، أقطار المجاثم، ترطيب الريش في المناخ الجاف، والتحفيز اليومي."
            : "Bilingual practical articles — current sample guides cover avian pellet transitions, safe perch setup, dry-climate hydration, and calm enrichment."}
        </p>
      </header>

      {/* Featured Sample Article */}
      {featured && (
        <section className="mt-8 grid items-center gap-6 overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-12">
          <Link
            to="/journal/$slug"
            params={{ slug: featured.slug }}
            className="focus-ring-inset block aspect-[16/10] overflow-hidden bg-card lg:col-span-6 lg:aspect-auto lg:h-full"
          >
            <StoreImage
              src={featured.image}
              priority
              alt={featured.title[locale]}
              className="h-full w-full object-cover"
            />
          </Link>
          <div className="space-y-4 p-6 sm:p-8 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="font-semibold text-primary">
                {isAr ? "دليل مميز · نموذج" : "Featured Sample Guide"}
              </span>
              <span>{featured.categoryLabel[locale]}</span>
              <span className="tabular-nums inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {featured.readMinutes} {isAr ? "دقائق قراءة" : "min read"}
              </span>
            </div>
            <Link to="/journal/$slug" params={{ slug: featured.slug }}>
              <h2 className="font-display text-2xl font-semibold leading-snug text-foreground hover:text-primary sm:text-3xl">
                {featured.title[locale]}
              </h2>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {featured.excerpt[locale]}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                asChild
                className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
              >
                <Link to="/journal/$slug" params={{ slug: featured.slug }}>
                  {isAr ? "قراءة الدليل" : "Read Guide"}
                </Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => toggleSavedGuide(featured.slug)}
                className="h-11 bg-card px-4"
              >
                <Bookmark
                  className={cn(
                    "h-4 w-4",
                    isGuideSaved(featured.slug) && "fill-primary text-primary",
                  )}
                  aria-hidden="true"
                />
                <span>
                  {isGuideSaved(featured.slug)
                    ? isAr
                      ? "محفوظ"
                      : "Saved"
                    : isAr
                      ? "حفظ الدليل"
                      : "Save Guide"}
                </span>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Search & Category Tabs */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0">
          {categories.map((cat) => {
            const active = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(cat.id)}
                className={cn(
                  "h-10 shrink-0 cursor-pointer rounded-lg border px-3.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm",
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:bg-surface",
                )}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isAr ? "ابحث في المقالات..." : "Search guides..."}
            aria-label={isAr ? "البحث في مجلة العناية" : "Search journal guides"}
            className="h-10 bg-card ps-9 pe-9"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={isAr ? "مسح البحث" : "Clear search"}
              className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Article Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-surface py-14 text-center">
          <p className="text-base font-semibold text-foreground">
            {isAr ? "لا توجد مقالات مطابقة" : "No matching guides found"}
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setCategory("all");
              setQuery("");
            }}
            className="mt-4 h-10 bg-card"
          >
            {isAr ? "عرض كل المقالات" : "Show all guides"}
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {filtered.map((article) => {
            const saved = isGuideSaved(article.slug);
            return (
              <article
                key={article.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-md sm:flex-row"
              >
                <Link
                  to="/journal/$slug"
                  params={{ slug: article.slug }}
                  className="focus-ring-inset aspect-[16/10] shrink-0 overflow-hidden bg-surface sm:aspect-auto sm:min-h-[12rem] sm:w-48"
                >
                  <StoreImage
                    src={article.image}
                    alt={article.title[locale]}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="font-medium text-primary">
                        {article.categoryLabel[locale]}
                      </span>
                      <span className="tabular-nums">{article.date}</span>
                    </div>
                    <Link to="/journal/$slug" params={{ slug: article.slug }}>
                      <h2 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary sm:text-lg">
                        {article.title[locale]}
                      </h2>
                    </Link>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {article.excerpt[locale]}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
                    <span className="tabular-nums text-muted-foreground">
                      {article.readMinutes} {isAr ? "دقائق" : "min read"} · {article.author[locale]}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSavedGuide(article.slug)}
                      aria-label={isAr ? "حفظ الدليل" : "Save guide"}
                      aria-pressed={saved}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-primary"
                    >
                      <Bookmark
                        className={cn("h-4 w-4", saved && "fill-primary text-primary")}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
