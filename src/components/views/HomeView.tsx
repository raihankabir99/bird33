import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  HelpCircle,
  Ruler,
  Stethoscope,
  Utensils,
} from "lucide-react";
import { PRODUCTS, SAMPLE_BRANDS, STORE_MEDIA } from "@/data/catalog";
import { JOURNAL_ARTICLES } from "@/data/avian-care";
import { COPY } from "@/data/store-copy";
import { resolveSectionOrder, type HomepageSectionKey } from "@/config/store-config";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import {
  AboutShowcaseSection,
  BenefitsSection,
  ContactShowcaseSection,
  NewsletterSection,
  ReviewsShowcaseSection,
} from "@/components/HomeShowcaseSections";
import { LocalizedLink } from "@/components/LocalizedLink";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

type CollectionTab = "featured" | "bestseller" | "new-arrival" | "special-offer";

export function HomeView() {
  const { locale, storeConfig, enabledCategories } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const [activeTab, setActiveTab] = useState<CollectionTab>("featured");
  const { visibleSections, sectionOrder } = storeConfig.appearance;
  const orderedSections = useMemo(() => resolveSectionOrder(sectionOrder), [sectionOrder]);

  const enabledSet = useMemo(
    () => new Set(enabledCategories.map((c) => c.id)),
    [enabledCategories],
  );
  const hiddenSet = useMemo(
    () => new Set(storeConfig.appearance.hiddenProductIds ?? []),
    [storeConfig.appearance.hiddenProductIds],
  );

  const isBirdFocused =
    storeConfig.presetId === "bird-specialist" || enabledCategories[0]?.id === "birds";

  const visibleProducts = useMemo(() => {
    const filtered = PRODUCTS.filter((p) => enabledSet.has(p.category) && !hiddenSet.has(p.id));
    if (!isBirdFocused) return filtered;
    return [...filtered].sort((a, b) => {
      const score = (cat: string) => (cat === "birds" ? 0 : cat === "cages" ? 1 : 2);
      return score(a.category) - score(b.category);
    });
  }, [enabledSet, hiddenSet, isBirdFocused]);

  const tabProducts = useMemo(() => {
    const pick = (tag: CollectionTab) => {
      const matched = visibleProducts.filter((p) => p.tags.includes(tag));
      if (matched.length >= 4) return matched.slice(0, 4);
      const rest = visibleProducts.filter((p) => !matched.some((m) => m.id === p.id));
      return [...matched, ...rest].slice(0, 4);
    };

    return {
      featured: {
        label: isAr ? "مختارة لك" : "Featured",
        subtitle: isAr
          ? "أبرز المنتجات المختارة من الأقسام المتاحة في المتجر."
          : "Highlighted picks curated across our available pet categories.",
        items: pick("featured"),
      },
      bestseller: {
        label: t.sections.bestSellersTitle,
        subtitle: t.sections.bestSellersSub,
        items: pick("bestseller"),
      },
      "new-arrival": {
        label: isAr ? "وصل حديثاً" : "New Arrivals",
        subtitle: isAr
          ? "أحدث الإضافات للقطط والكلاب والحيوانات الصغيرة والأسماك."
          : "Newest arrivals across cats, dogs, aquatics, and small pets.",
        items: pick("new-arrival"),
      },
      "special-offer": {
        label: isAr ? "عروض خاصة" : "Special Offers",
        subtitle: isAr
          ? "عروض مختارة بأسعار مخفضة وواضحة."
          : "Selected seasonal offers with clear compare-at pricing.",
        items: pick("special-offer"),
      },
    };
  }, [visibleProducts, isAr, t.sections.bestSellersSub, t.sections.bestSellersTitle]);

  const currentTab = tabProducts[activeTab];
  const heroImage =
    storeConfig.appearance.heroImageUrl ||
    (storeConfig.presetId === "bird-specialist"
      ? STORE_MEDIA.heroParrot
      : STORE_MEDIA.heroBoutique);

  const hasBirdCare = enabledCategories.some((c) => c.id === "birds" || c.id === "cages");

  const careResources = hasBirdCare
    ? [
        {
          to: "/species-guide",
          icon: Compass,
          title: isAr ? "دليل الأنواع والسلالات" : "Species & Breed Guide",
          desc: isAr
            ? "تعرف على طباع الحيوانات واحتياجاتها."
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
          title: isAr ? "دليل مقاسات المساكن" : "Habitat Size Guide",
          desc: isAr
            ? "تقديرات مرجعية للأبعاد ومسافة القضبان الآمنة."
            : "Preview minimum cage dimensions and safe spacing.",
        },
        {
          to: "/journal",
          icon: BookOpen,
          title: isAr ? "مجلة العناية" : "Pet Care Journal",
          desc: isAr
            ? "مقالات إرشادية حول التحفيز اليومي والنظافة."
            : "Sample guides on enrichment, hygiene, and setup.",
        },
      ]
    : [
        {
          to: "/journal",
          icon: BookOpen,
          title: isAr ? "مجلة العناية" : "Pet Care Journal",
          desc: isAr
            ? "مقالات إرشادية حول التحفيز اليومي والنظافة."
            : "Practical articles on nutrition, enrichment, and calm home care.",
        },
        {
          to: "/veterinary-clinics",
          icon: Stethoscope,
          title: isAr ? "العيادات البيطرية" : "Veterinary Clinics",
          desc: isAr
            ? "دليل إرشادي لمراجعة العيادات البيطرية المختصة."
            : "Guidance for routine checkups and qualified veterinary support.",
        },
        {
          to: "/faq",
          icon: HelpCircle,
          title: isAr ? "الأسئلة الشائعة" : "Store FAQ",
          desc: isAr
            ? "إجابات حول التوصيل والاسترجاع وتفاصيل المنتجات."
            : "Quick answers on delivery thresholds, returns, and care support.",
        },
        {
          to: "/about",
          icon: Compass,
          title: isAr ? "عن المتجر" : "About Store",
          desc: isAr
            ? "تعرف على معايير الجودة واختيار المستلزمات."
            : "Learn about our quality curation and pet-safe product standards.",
        },
      ];

  const renderHomepageSection = (key: HomepageSectionKey) => {
    if (!visibleSections[key]) return null;

    if (key === "categories") {
      return (
        <section key="categories" className="py-14 lg:py-20">
          <div className="container-store">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {t.sections.categoriesTitle}
                </h2>
                <p className="text-sm text-muted-foreground">{t.sections.categoriesSub}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                {enabledSet.has("birds") && (
                  <LocalizedLink
                    to="/birds"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 hover:text-primary hover:underline whitespace-nowrap"
                  >
                    <span>{isAr ? "قسم الطيور المتخصص" : "Avian Catalog"}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </LocalizedLink>
                )}
                <LocalizedLink
                  to="/shop"
                  search={{}}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
                >
                  <span>{t.sections.categoriesLink}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </LocalizedLink>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
              {enabledCategories.map((category) => (
                <LocalizedLink
                  key={category.id}
                  to="/shop"
                  search={{ category: category.id }}
                  className="card-product focus-ring-inset group overflow-hidden rounded-xl border border-border bg-card"
                >
                  <div className="aspect-[4/3.6] overflow-hidden bg-surface">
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
                  <div className="space-y-0.5 p-3 sm:p-3.5">
                    <h3 className="truncate text-sm font-semibold text-foreground">
                      {category.name[locale]}
                    </h3>
                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      {category.subtitle[locale]}
                    </p>
                  </div>
                </LocalizedLink>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (key === "collection") {
      return (
        <section key="collection" className="border-t border-border bg-surface py-14 lg:py-20">
          <div className="container-store">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {t.sections.collectionTitle}
                </h2>
                <p className="text-sm text-muted-foreground">{currentTab.subtitle}</p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div
                  role="tablist"
                  aria-label={t.sections.collectionTitle}
                  className="no-scrollbar flex w-full max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-border bg-background p-1 sm:inline-flex sm:w-auto"
                >
                  {(["featured", "bestseller", "new-arrival", "special-offer"] as const).map(
                    (tabKey) => {
                      const selected = activeTab === tabKey;
                      return (
                        <button
                          key={tabKey}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          onClick={() => setActiveTab(tabKey)}
                          className={cn(
                            "h-9 shrink-0 cursor-pointer rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap sm:px-3.5 sm:text-sm",
                            selected
                              ? "bg-primary text-primary-foreground shadow-xs"
                              : "text-muted-foreground hover:text-foreground",
                          )}
                        >
                          {tabProducts[tabKey].label}
                        </button>
                      );
                    },
                  )}
                </div>

                <LocalizedLink
                  to="/shop"
                  search={{}}
                  className="inline-flex items-center gap-1.5 self-start text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap sm:self-auto"
                >
                  <span>{t.sections.viewAll}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </LocalizedLink>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {currentTab.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (key === "brands") {
      return (
        <section key="brands" className="border-t border-border py-12 lg:py-14">
          <div className="container-store space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                {isAr ? "علامات تجارية مقترحة (نماذج عرض)" : "Sample Companion Brands (Demo)"}
              </h2>
              <span className="text-xs text-muted-foreground">
                {isAr
                  ? "أمثلة تجريبية للعرض فقط ولا تمثل شراكات فعلية"
                  : "Sample demo lines only — not active brand partnerships"}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {SAMPLE_BRANDS.map((brand) => (
                <div
                  key={brand.id}
                  className="flex flex-col justify-center rounded-xl border border-border bg-card px-4 py-4 text-center"
                >
                  <p className="font-display text-base font-semibold text-foreground">
                    {brand.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{brand.focus[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (key === "careGuides") {
      return (
        <section key="careGuides" className="border-t border-border bg-surface py-14 lg:py-20">
          <div className="container-store space-y-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-xl space-y-1.5">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {isAr ? "أدلة العناية والمعرفة" : "Pet Care Guides & Journal"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isAr
                    ? "مقالات وأدلة إرشادية عامة تدعم رعاية الحيوانات الأليفة واختيار المساكن."
                    : "Practical educational articles and sizing helpers for thoughtful pet care."}
                </p>
              </div>
              <LocalizedLink
                to="/journal"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline whitespace-nowrap"
              >
                <span>{isAr ? "تصفح المجلة" : "Browse Care Journal"}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </LocalizedLink>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {careResources.map((item) => {
                const Icon = item.icon;
                return (
                  <LocalizedLink
                    key={item.to}
                    to={item.to}
                    className="card-product flex flex-col gap-3 rounded-xl border border-border bg-card p-5"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
                  </LocalizedLink>
                );
              })}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {JOURNAL_ARTICLES.slice(0, 2).map((article) => (
                <LocalizedLink
                  key={article.slug}
                  to="/journal/$slug"
                  params={{ slug: article.slug }}
                  className="card-product focus-ring-inset group flex flex-col overflow-hidden rounded-xl border border-border bg-card sm:flex-row"
                >
                  <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-surface sm:aspect-auto sm:min-h-[11rem] sm:w-48">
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
                </LocalizedLink>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (key === "benefits") return <BenefitsSection key="benefits" />;
    if (key === "about") return <AboutShowcaseSection key="about" />;
    if (key === "reviews") return <ReviewsShowcaseSection key="reviews" />;
    if (key === "newsletter") return <NewsletterSection key="newsletter" />;
    if (key === "contact") return <ContactShowcaseSection key="contact" />;
    return null;
  };

  return (
    <div>
      {/* Hero Split Showcase with Mobile Background Image Optimization */}
      <section className="relative overflow-hidden border-b border-border bg-surface">
        {/* Mobile Background Image Layer */}
        <div
          className="absolute inset-0 bg-cover bg-center lg:hidden"
          style={{ backgroundImage: `url(${heroImage})` }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />
        </div>

        <div className="container-store relative z-10 grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:gap-14 lg:py-16">
          <div className="min-w-0 space-y-5 text-start sm:space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent-gold lg:text-primary">
              {storeConfig.appearance.heroEyebrow[locale]}
            </p>
            <h1 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.14] font-semibold tracking-tight text-white lg:text-foreground [text-wrap:balance]">
              {storeConfig.appearance.heroTitle[locale]}
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-white/90 lg:text-muted-foreground sm:text-lg">
              {storeConfig.appearance.heroSubtitle[locale]}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-lg bg-primary px-5 text-center text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary-hover sm:w-auto sm:px-7 whitespace-normal sm:whitespace-nowrap"
              >
                <LocalizedLink to="/shop" search={{}}>
                  <span>{storeConfig.appearance.heroPrimaryCta[locale]}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
                </LocalizedLink>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full rounded-lg border border-white/75 bg-background px-5 text-center text-sm font-semibold text-foreground shadow-sm hover:bg-surface sm:w-auto sm:px-7 lg:border-border lg:bg-card lg:hover:bg-surface-strong whitespace-normal sm:whitespace-nowrap"
              >
                <LocalizedLink to={visibleSections.careGuides ? "/journal" : "/about"}>
                  <BookOpen className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{storeConfig.appearance.heroSecondaryCta[locale]}</span>
                </LocalizedLink>
              </Button>
            </div>

            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2.5 border-t border-white/20 pt-5 text-xs text-white/90 sm:gap-x-5 sm:text-sm lg:border-border lg:text-muted-foreground">
              {t.hero.trustItems.map((item) => (
                <li
                  key={item}
                  className="inline-flex max-w-full items-start gap-1.5 sm:items-center"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-gold lg:mt-0 lg:text-primary"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Desktop separate image column (hidden on mobile below lg) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-strong">
              <StoreImage
                src={heroImage}
                priority
                alt={storeConfig.identity.name[locale]}
                className="aspect-[4/3.6] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {orderedSections.map((key) => renderHomepageSection(key))}
    </div>
  );
}
