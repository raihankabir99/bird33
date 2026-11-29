import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS, STORE_MEDIA } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { HomeShowcaseSections } from "@/components/HomeShowcaseSections";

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

  const bestSellers = PRODUCTS.filter((p) => p.tags.includes("bestseller")).slice(0, 4);
  const popularBirds = PRODUCTS.filter((p) => p.tags.includes("popular-bird")).slice(0, 4);
  const featuredAccessories = PRODUCTS.filter((p) => p.tags.includes("featured-accessory")).slice(
    0,
    4,
  );

  return (
    <div>
      {/* 3. Large Split-Layout Hero */}
      <section className="border-b border-border bg-surface">
        <div className="container-store grid items-center gap-10 py-12 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold tracking-widest text-primary uppercase">
              {t.hero.eyebrow}
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {t.hero.title}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-lg bg-primary px-7 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
              >
                <Link to="/shop" search={{}}>
                  {t.hero.primaryCta}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-lg bg-background px-7 text-sm font-medium"
              >
                <Link to="/shop" search={{ category: "birds" }}>
                  {t.hero.secondaryCta}
                </Link>
              </Button>
            </div>
            <p className="pt-2 text-xs text-muted-foreground">{t.hero.locationNote}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl bg-surface-strong">
              <img
                src={STORE_MEDIA.heroParrot}
                alt={
                  locale === "ar"
                    ? "ببغاء أمازوني أخضر على غصن بلوط طبيعي"
                    : "Emerald green Amazon parrot perched on a natural oak branch"
                }
                className="aspect-[4/4.6] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Category Navigation Cards */}
      <section className="py-16 lg:py-20">
        <div className="container-store">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t.sections.categoriesTitle}
            </h2>
            <Link
              to="/shop"
              search={{}}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t.sections.categoriesLink}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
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
                  <img
                    src={category.image}
                    alt={category.name[locale]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="space-y-0.5 p-3.5">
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

      {/* 5. Best Sellers Product Grid */}
      <section className="border-t border-border bg-surface py-16 lg:py-20">
        <div className="container-store">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.sections.bestSellersTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{t.sections.bestSellersSub}</p>
            </div>
            <Link
              to="/shop"
              search={{}}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t.sections.viewAll}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Popular Birds Section */}
      <section className="py-16 lg:py-20">
        <div className="container-store">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.sections.popularBirdsTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{t.sections.popularBirdsSub}</p>
            </div>
            <Link
              to="/shop"
              search={{ category: "birds" }}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t.sections.viewAll}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularBirds.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Featured Accessories */}
      <section className="border-t border-border py-16 lg:py-20">
        <div className="container-store">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.sections.accessoriesTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{t.sections.accessoriesSub}</p>
            </div>
            <Link
              to="/shop"
              search={{ category: "accessories" }}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              {t.sections.viewAll}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredAccessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8–11. Benefits, About, Reviews, Contact */}
      <HomeShowcaseSections />
    </div>
  );
}
