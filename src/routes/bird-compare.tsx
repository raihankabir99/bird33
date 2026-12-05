import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { GitCompareArrows, Info, Plus, Trash2 } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { BIRD_PROFILES, getBirdProducts } from "@/data/avian-care";
import { getProductById, type Product } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bird-compare")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Bird Comparison", ar: "مقارنة الطيور" },
      description: {
        en: "Compare companion bird and parrot species side by side by price, age, temperament, and cage sizing requirements.",
        ar: "قارن بين أنواع الطيور والببغاوات جنباً إلى جنب حسب السعر والعمر والطباع ومتطلبات القفص.",
      },
    }),
  }),
  component: BirdComparePage,
});

function BirdComparePage() {
  const { locale, storeConfig, compareIds, toggleCompare, clearCompare, formatPrice } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const [highlightDiffs, setHighlightDiffs] = useState(true);

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return <CategoryDisabledNotice sectionNameEn="Bird Comparison" sectionNameAr="مقارنة الطيور" />;
  }
  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const allBirds = getBirdProducts().filter((b) => !hiddenSet.has(b.id));

  const comparedBirds = compareIds
    .map((id) => getProductById(id))
    .filter((b): b is Product => Boolean(b && b.category === "birds"));

  const availableToAdd = allBirds.filter((b) => !compareIds.includes(b.id));
  const notProvided = isAr ? "غير متوفر" : "Not provided";

  const rows: {
    key: string;
    label: string;
    render: (bird: Product) => string;
  }[] = [
    {
      key: "species",
      label: isAr ? "الفصيلة" : "Species",
      render: (b) => BIRD_PROFILES[b.id]?.species[locale] ?? notProvided,
    },
    {
      key: "price",
      label: isAr ? "السعر" : "Price",
      render: (b) => formatPrice(b.priceSar),
    },
    {
      key: "age",
      label: isAr ? "العمر" : "Age",
      render: (b) => BIRD_PROFILES[b.id]?.age?.[locale] ?? notProvided,
    },
    {
      key: "gender",
      label: isAr ? "الجنس" : "Gender",
      render: (b) => BIRD_PROFILES[b.id]?.gender?.[locale] ?? notProvided,
    },
    {
      key: "availability",
      label: isAr ? "التوفر" : "Availability",
      render: (b) => (b.inStock ? t.product.inStock : t.product.outOfStock),
    },
    {
      key: "color",
      label: isAr ? "اللون" : "Color",
      render: (b) => BIRD_PROFILES[b.id]?.colorMutation?.[locale] ?? notProvided,
    },
    {
      key: "diet",
      label: isAr ? "الغذاء" : "Dietary Requirements",
      render: (b) => BIRD_PROFILES[b.id]?.diet[locale] ?? notProvided,
    },
    {
      key: "cage",
      label: isAr ? "متطلبات القفص" : "Cage Requirements",
      render: (b) => BIRD_PROFILES[b.id]?.cageRequirement[locale] ?? notProvided,
    },
    {
      key: "temperament",
      label: isAr ? "الطباع" : "Temperament",
      render: (b) => BIRD_PROFILES[b.id]?.temperament[locale] ?? notProvided,
    },
    {
      key: "docs",
      label: isAr ? "حالة الوثائق" : "Documentation Status",
      render: (b) => {
        const doc = BIRD_PROFILES[b.id]?.documentation;
        if (doc?.dnaReport || doc?.healthCertificate) {
          return isAr ? "مرفق" : "Provided";
        }
        return notProvided;
      },
    },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: t.nav.birds, to: "/birds" },
          { label: isAr ? "مقارنة الطيور" : "Bird Compare" },
        ]}
      />

      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {isAr ? "مقارنة الطيور" : "Bird Comparison"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {isAr
              ? "قارن حتى 4 طيور جنباً إلى جنب. البيانات المحفوظة محلياً في المتصفح للمعاينة."
              : "Compare up to 4 birds side by side. Selection is stored locally in your browser."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {comparedBirds.length >= 2 && (
            <Button
              type="button"
              variant="outline"
              aria-pressed={highlightDiffs}
              onClick={() => setHighlightDiffs((prev) => !prev)}
              className={cn(
                "h-10 bg-card text-xs",
                highlightDiffs && "border-primary text-primary",
              )}
            >
              {isAr ? "تمييز الفروقات" : "Highlight Differences"}
            </Button>
          )}
          {comparedBirds.length > 0 && (
            <Button type="button" variant="outline" onClick={clearCompare} className="h-10 bg-card">
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>{isAr ? "مسح المقارنة" : "Clear Comparison"}</span>
            </Button>
          )}
        </div>
      </div>

      {comparedBirds.length >= 4 && (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-primary/25 bg-surface px-4 py-3 text-xs font-medium text-foreground"
        >
          <Info className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            {isAr
              ? "تم بلوغ الحد الأقصى (4 طيور للمقارنة). أزل أحد الطيور لإضافة طائر آخر."
              : "Maximum of 4 birds selected for comparison. Remove a bird to compare another."}
          </span>
        </div>
      )}

      {/* Add Bird Picker */}
      {availableToAdd.length > 0 && comparedBirds.length < 4 && (
        <div className="mt-6 rounded-xl border border-border bg-surface p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-muted-foreground">
              {isAr ? "أضف طائراً للمقارنة:" : "Add a bird to compare:"}
            </p>
            <span className="tabular-nums text-xs text-muted-foreground">
              {comparedBirds.length} / 4
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {availableToAdd.map((bird) => (
              <button
                key={bird.id}
                type="button"
                onClick={() => toggleCompare(bird.id)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{bird.name[locale]}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {comparedBirds.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-border bg-surface py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-background text-muted-foreground">
            <GitCompareArrows className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="mt-4 text-lg font-semibold text-foreground">
            {isAr ? "لم تختر طيوراً للمقارنة بعد" : "No birds selected for comparison"}
          </p>
          <p className="mt-1 max-w-sm text-sm text-muted-foreground">
            {isAr
              ? "اختر طائراً من الأزرار أعلاه أو من صفحة الطيور لبدء المقارنة."
              : "Pick birds above or click Compare on any bird listing."}
          </p>
          <Button
            asChild
            className="mt-6 h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/birds">{isAr ? "تصفح الطيور" : "Browse Birds"}</Link>
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="mt-8 hidden overflow-x-auto rounded-2xl border border-border bg-card md:block">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th className="w-44 p-4 text-start font-semibold text-foreground">
                    {isAr ? "الخاصية" : "Attribute"}
                  </th>
                  {comparedBirds.map((bird) => (
                    <th key={bird.id} className="min-w-52 p-4 text-start align-top">
                      <div className="space-y-3">
                        <div className="aspect-[4/3] overflow-hidden rounded-xl border border-border bg-surface">
                          <StoreImage
                            src={bird.images[0] ?? ""}
                            alt={bird.name[locale]}
                            className="h-full w-full object-cover object-[center_22%]"
                          />
                        </div>
                        <div className="space-y-1">
                          <Link
                            to="/birds/$id"
                            params={{ id: bird.slug }}
                            className="block font-semibold text-foreground hover:text-primary"
                          >
                            {bird.name[locale]}
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleCompare(bird.id)}
                            className="cursor-pointer text-xs font-medium text-destructive hover:underline"
                          >
                            {isAr ? "إزالة" : "Remove"}
                          </button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {rows.map((row) => {
                  const values = comparedBirds.map((b) => row.render(b));
                  const hasDiff = comparedBirds.length >= 2 && new Set(values).size > 1;
                  const markDiff = highlightDiffs && hasDiff;
                  return (
                    <tr
                      key={row.key}
                      className={cn(
                        "transition-colors hover:bg-surface/40",
                        markDiff && "bg-surface/55",
                      )}
                    >
                      <th scope="row" className="p-4 text-start font-medium text-muted-foreground">
                        <span>{row.label}</span>
                        {markDiff && (
                          <span className="ms-2 text-[11px] font-medium text-primary">
                            · {isAr ? "مختلف" : "Differs"}
                          </span>
                        )}
                      </th>
                      {comparedBirds.map((bird, idx) => (
                        <td
                          key={`${bird.id}-${row.key}`}
                          className={cn(
                            "tabular-nums p-4 text-foreground",
                            markDiff && "font-medium",
                          )}
                        >
                          {values[idx]}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="mt-8 grid gap-6 md:hidden">
            {comparedBirds.map((bird) => (
              <article
                key={bird.id}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="flex items-center gap-4 border-b border-border bg-surface p-4">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border">
                    <StoreImage
                      src={bird.images[0] ?? ""}
                      alt={bird.name[locale]}
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <Link
                      to="/birds/$id"
                      params={{ id: bird.slug }}
                      className="line-clamp-2 text-base font-semibold text-foreground"
                    >
                      {bird.name[locale]}
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleCompare(bird.id)}
                      className="cursor-pointer text-xs font-medium text-destructive"
                    >
                      {isAr ? "إزالة من المقارنة" : "Remove"}
                    </button>
                  </div>
                </div>
                <dl className="divide-y divide-border">
                  {rows.map((row) => {
                    const hasDiff =
                      comparedBirds.length >= 2 &&
                      new Set(comparedBirds.map((b) => row.render(b))).size > 1;
                    const markDiff = highlightDiffs && hasDiff;
                    return (
                      <div
                        key={`${bird.id}-m-${row.key}`}
                        className={cn(
                          "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm",
                          markDiff && "bg-surface/55",
                        )}
                      >
                        <dt className="text-muted-foreground">
                          {row.label}
                          {markDiff && (
                            <span className="ms-1.5 text-[11px] font-medium text-primary">
                              · {isAr ? "مختلف" : "Differs"}
                            </span>
                          )}
                        </dt>
                        <dd className="tabular-nums text-end font-medium text-foreground">
                          {row.render(bird)}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
