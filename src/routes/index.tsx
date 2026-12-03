import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { CATEGORIES, PRODUCTS, STORE_MEDIA } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { HomeShowcaseSections } from "@/components/HomeShowcaseSections";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

type CollectionTab = "bestsellers" | "birds" | "accessories";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bird Lovers (هواة الببغاء) — Modern Bird & Pet Supplies in Al Hofuf" },
      {
        name: "description",
        content:
          "Shop hand-raised parrots, minimalist cages, organic nutrition, and bird accessories in Al Hofuf, Saudi Arabia. English & Arabic storefront with SAR pricing.",
      },
      { property: "og:title", content: "Bird Lovers (هواة الببغاء) — Al Hofuf Bird Supplies" },
      {
        property: "og:description",
        content:
          "Thoughtful avian care, companion parrots, architectural cages, and organic bird food in Al Hofuf.",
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
  const [activeTab, setActiveTab] = useState<CollectionTab>("bestsellers");

  const bestSellers = PRODUCTS.filter((p) => p.tags.includes("bestseller")).slice(0, 4);
  const popularBirds = PRODUCTS.filter((p) => p.tags.includes("popular-bird")).slice(0, 4);
  const featuredAccessories = PRODUCTS.filter((p) => p.tags.includes("featured-accessory")).slice(
    0,
    4,
  );

  const tabMeta: Record<
    CollectionTab,
    { label: string; subtitle: string; items: typeof PRODUCTS; category?: "birds" | "accessories" }
  > = {
    bestsellers: {
      label: t.sections.bestSellersTitle,
      subtitle: t.sections.bestSellersSub,
      items: bestSellers,
    },
    birds: {
      label: t.sections.popularBirdsTitle,
      subtitle: t.sections.popularBirdsSub,
      items: popularBirds,
      category: "birds",
    },
    accessories: {
      label: t.sections.accessoriesTitle,
      subtitle: t.sections.accessoriesSub,
      items: featuredAccessories,
      category: "accessories",
    },
  };

  const currentTab = tabMeta[activeTab];

  return (
    <div>
      {/* Hero Split Showcase */}
      <section className="border-b border-border bg-surface">
        <div className="container-store grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-sm font-medium text-primary">{t.hero.eyebrow}</p>
            <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.65rem)] leading-[1.08] font-semibold tracking-tight text-foreground [text-wrap:balance]">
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
                <Link to="/shop" search={{}}>
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-lg bg-background px-7 text-sm font-medium whitespace-nowrap"
              >
                <Link to="/shop" search={{ category: "birds" }}>
                  {t.hero.secondaryCta}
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
                  locale === "ar"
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
                to="/shop"
                search={{ category: category.id }}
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
                to="/shop"
                search={currentTab.category ? { category: currentTab.category } : {}}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
              >
                <span>{t.sections.viewAll}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {currentTab.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Trust, Story, Reviews & Contact */}
      <HomeShowcaseSections />
    </div>
  );
}
