import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Check, Compass, Ruler, Utensils } from "lucide-react";
import { CATEGORIES, PRODUCTS, STORE_MEDIA } from "@/data/catalog";
import { JOURNAL_ARTICLES } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { BirdCard } from "@/components/BirdCard";
import { HomeShowcaseSections } from "@/components/HomeShowcaseSections";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

type CollectionTab = "bestsellers" | "birds" | "accessories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "هواة الببغاء (Bird Lovers) — متجر الطيور ومستلزماتها في الهفوف" },
      {
        name: "description",
        content:
          "تصفح الببغاوات الأليفة والأقفاص المعمارية والتغذية العضوية وأدلة العناية بالطيور في الهفوف، المملكة العربية السعودية.",
      },
      { property: "og:title", content: "Bird Lovers (هواة الببغاء) — Al Hofuf Bird Store" },
      {
        property: "og:description",
        content:
          "Thoughtful avian care, companion parrots, architectural cages, and organic bird nutrition in Al Hofuf.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { locale } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const [activeTab, setActiveTab] = useState<CollectionTab>("bestsellers");

  const bestSellers = PRODUCTS.filter((p) => p.tags.includes("bestseller")).slice(0, 4);
  const popularBirds = PRODUCTS.filter((p) => p.tags.includes("popular-bird")).slice(0, 4);
  const featuredAccessories = PRODUCTS.filter((p) => p.tags.includes("featured-accessory")).slice(
    0,
    4,
  );

  const tabMeta: Record<
    CollectionTab,
    {
      label: string;
      subtitle: string;
      items: typeof PRODUCTS;
      viewTo: "/shop" | "/birds";
      category?: "accessories";
    }
  > = {
    bestsellers: {
      label: t.sections.bestSellersTitle,
      subtitle: t.sections.bestSellersSub,
      items: bestSellers,
      viewTo: "/shop",
    },
    birds: {
      label: t.sections.popularBirdsTitle,
      subtitle: t.sections.popularBirdsSub,
      items: popularBirds,
      viewTo: "/birds",
    },
    accessories: {
      label: t.sections.accessoriesTitle,
      subtitle: t.sections.accessoriesSub,
      items: featuredAccessories,
      viewTo: "/shop",
      category: "accessories",
    },
  };

  const currentTab = tabMeta[activeTab];

  const careResources = [
    {
      to: "/species-guide",
      icon: Compass,
      title: isAr ? "دليل الأنواع والسلالات" : "Species & Breed Guide",
      desc: isAr
        ? "تعرف على طباع الببغاوات واحتياجاتها البيئية."
        : "Compare temperaments, habitats, and care levels.",
    },
    {
      to: "/feeding-guide",
      icon: Utensils,
      title: isAr ? "دليل التغذية السليمة" : "Feeding & Nutrition",
      desc: isAr
        ? "الأغذية الآمنة والممنوعة وروتين الماء النقي."
        : "Safe produce, balanced pellets, and foods to avoid.",
    },
    {
      to: "/cage-guide",
      icon: Ruler,
      title: isAr ? "حاسبة مقاس القفص" : "Cage Size Guide",
      desc: isAr
        ? "تقديرات مرجعية للأبعاد ومسافة القضبان الآمنة."
        : "Preview minimum cage dimensions and bar spacing.",
    },
    {
      to: "/journal",
      icon: BookOpen,
      title: isAr ? "مجلة العناية بالطيور" : "Avian Care Journal",
      desc: isAr
        ? "مقالات إرشادية حول التحفيز اليومي والنظافة."
        : "Sample guides on enrichment, hygiene, and setup.",
    },
  ];

  return (
    <div>
      {/* Hero Split Showcase */}
      <section className="border-b border-border bg-surface">
        <div className="container-store grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-sm font-medium text-primary">{t.hero.eyebrow}</p>
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.1] font-semibold tracking-tight text-foreground [text-wrap:balance]">
              {t.hero.title}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary-hover whitespace-nowrap"
              >
                <Link to="/birds">
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-lg bg-background px-7 text-sm font-medium whitespace-nowrap"
              >
                <Link to="/shop" search={{}}>
                  {t.hero.primaryCta}
                </Link>
              </Button>
            </div>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border pt-5 text-xs text-muted-foreground sm:text-sm">
              {t.hero.trustItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-strong">
              <StoreImage
                src={STORE_MEDIA.heroParrot}
                priority
                alt={
                  isAr
                    ? "ببغاء أمازوني أخضر على غصن بلوط طبيعي"
                    : "Emerald green Amazon parrot perched on a natural oak branch"
                }
                className="aspect-[4/4.2] w-full object-cover object-[center_20%]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Category Discovery */}
      <section className="py-14 lg:py-20">
        <div className="container-store">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.sections.categoriesTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{t.sections.categoriesSub}</p>
            </div>
            <Link
              to="/shop"
              search={{}}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
            >
              <span>{t.sections.categoriesLink}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                to={(category.id === "birds" ? "/birds" : "/shop") as never}
                {...(category.id === "birds" ? {} : { search: { category: category.id } as never })}
                className="card-product group overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="aspect-[4/4.3] overflow-hidden bg-surface">
                  <StoreImage
                    src={category.image}
                    alt={category.name[locale]}
                    fallbackLabel={category.name[locale]}
                    className={cn(
                      "h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]",
                      category.id === "birds" ? "object-[center_20%]" : "object-center",
                    )}
                  />
                </div>
                <div className="space-y-0.5 p-3.5 sm:p-4">
                  <h3 className="text-sm font-semibold text-foreground">{category.name[locale]}</h3>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {category.subtitle[locale]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Curated Collection Showcase */}
      <section className="border-t border-border bg-surface py-14 lg:py-20">
        <div className="container-store">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.sections.collectionTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{currentTab.subtitle}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label={t.sections.collectionTitle}
                className="inline-flex rounded-xl border border-border bg-background p-1"
              >
                {(["bestsellers", "birds", "accessories"] as const).map((tabKey) => {
                  const selected = activeTab === tabKey;
                  return (
                    <button
                      key={tabKey}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(tabKey)}
                      className={cn(
                        "h-9 cursor-pointer rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap sm:px-4 sm:text-sm",
                        selected
                          ? "bg-primary text-primary-foreground shadow-xs"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      {tabMeta[tabKey].label}
                    </button>
                  );
                })}
              </div>

              <Link
                to={currentTab.viewTo as never}
                {...(currentTab.viewTo === "/shop"
                  ? {
                      search: (currentTab.category
                        ? { category: currentTab.category }
                        : {}) as never,
                    }
                  : {})}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
              >
                <span>{t.sections.viewAll}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {currentTab.items.map((product) =>
              activeTab === "birds" ? (
                <BirdCard key={product.id} bird={product} />
              ) : (
                <ProductCard key={product.id} product={product} />
              ),
            )}
          </div>
        </div>
      </section>

      {/* Avian Care & Education Hub */}
      <section className="border-t border-border py-14 lg:py-20">
        <div className="container-store space-y-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-xl space-y-1.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {isAr ? "مركز العناية والمعرفة للطيور" : "Avian Care & Education Hub"}
              </h2>
              <p className="text-sm text-muted-foreground">
                {isAr
                  ? "أدلة إرشادية عامة في التغذية واختيار القفص والصحة الوقائية."
                  : "General educational resources covering nutrition, cage sizing, species care, and wellness."}
              </p>
            </div>
            <Link
              to="/journal"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
            >
              <span>{isAr ? "تصفح المجلة" : "Browse Care Journal"}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {careResources.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to as never}
                  className="card-product flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                </Link>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
              <Link
                key={article.slug}
                to="/journal/$slug"
                params={{ slug: article.slug }}
                className="card-product group flex flex-col overflow-hidden rounded-xl border border-border bg-card sm:flex-row"
              >
                <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface sm:w-48">
                  <StoreImage
                    src={article.image}
                    alt={article.title[locale]}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-2 p-5">
                  <div className="space-y-1.5">
                    <p className="text-xs text-muted-foreground">
                      {article.categoryLabel[locale]} ·{" "}
                      <span className="tabular-nums">
                        {article.readMinutes} {isAr ? "دقائق قراءة" : "min read"}
                      </span>
                    </p>
                    <h3 className="line-clamp-2 text-base font-semibold text-foreground group-hover:text-primary">
                      {article.title[locale]}
                    </h3>
                    <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {article.excerpt[locale]}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                    <span>{isAr ? "اقرأ الدليل" : "Read guide"}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Trust, Story, Reviews & Contact */}
      <HomeShowcaseSections />
    </div>
  );
}
