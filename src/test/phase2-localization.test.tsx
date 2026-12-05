import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BirdCard } from "@/components/BirdCard";
import { ProductCard } from "@/components/ProductCard";
import { ProductQuickViewDialog } from "@/components/ProductQuickViewDialog";
import {
  buildArticleJsonLd,
  buildProductJsonLd,
  buildStoreJsonLd,
  DEFAULT_STORE_CONFIG,
  getStoreMetaTags,
} from "@/config/store-config";
import { StoreProvider, useStore } from "@/context/store-context";
import { JOURNAL_ARTICLES, SPECIES_GUIDE } from "@/data/avian-care";
import { getProductById, PRODUCTS } from "@/data/catalog";
import { DEMO_REVIEWS } from "@/data/store-copy";
import { getCurrencyConversionNote } from "@/lib/commerce";

vi.mock("@tanstack/react-router", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@tanstack/react-router")>();
  return {
    ...actual,
    Link: ({
      to,
      children,
      className,
      "aria-label": ariaLabel,
    }: {
      to?: string;
      children: ReactNode;
      className?: string;
      "aria-label"?: string;
    }) => (
      <a href={to ?? "#"} className={className} aria-label={ariaLabel}>
        {children}
      </a>
    ),
  };
});

function LocalizationDemoHarness() {
  const { locale, setLocale } = useStore();
  const pellets = getProductById("p-organic-pellets")!;
  const grey = getProductById("p-african-grey")!;

  return (
    <div>
      <button type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")}>
        switch-lang
      </button>
      <ProductCard product={pellets} />
      <BirdCard bird={grey} />
      <ProductQuickViewDialog product={pellets} open onOpenChange={() => undefined} />
    </div>
  );
}

describe("Phase 2 bilingual SEO, demo transparency, and currency localization", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("generates localized Arabic and English SEO meta tags and OpenGraph tags", () => {
    const arRoot = getStoreMetaTags({ bilingualRoot: true, locale: "ar" });
    expect(arRoot).toContainEqual({ title: "نستيا (NESTIA)" });
    expect(arRoot).toContainEqual({ property: "og:site_name", content: "نستيا" });
    expect(arRoot).toContainEqual({ property: "og:locale", content: "ar_SA" });
    expect(arRoot).toContainEqual({
      name: "description",
      content: DEFAULT_STORE_CONFIG.identity.description.ar,
    });

    const enRoot = getStoreMetaTags({ bilingualRoot: true, locale: "en" });
    expect(enRoot).toContainEqual({ title: "NESTIA (نستيا)" });
    expect(enRoot).toContainEqual({ property: "og:site_name", content: "NESTIA" });
    expect(enRoot).toContainEqual({ property: "og:locale", content: "en_US" });
    expect(enRoot).toContainEqual({
      name: "description",
      content: DEFAULT_STORE_CONFIG.identity.description.en,
    });

    const arShop = getStoreMetaTags({
      pageTitle: { en: "Shop All Products", ar: "تصفح جميع المنتجات" },
      description: { en: "EN desc", ar: "وصف عربي" },
      locale: "ar",
    });
    expect(arShop).toContainEqual({ title: "تصفح جميع المنتجات — نستيا" });
    expect(arShop).toContainEqual({ property: "og:title", content: "تصفح جميع المنتجات — نستيا" });
    expect(arShop).toContainEqual({ name: "description", content: "وصف عربي" });
  });

  it("builds localized PetStore, Product, and Article JSON-LD structured data", () => {
    const storeAr = JSON.parse(buildStoreJsonLd("ar")) as Record<string, unknown>;
    expect(storeAr["inLanguage"]).toBe("ar");
    expect(storeAr["name"]).toBe("نستيا (NESTIA)");
    expect(storeAr["priceRange"]).toBe("65 ر.س - 4,200 ر.س");

    const storeEn = JSON.parse(buildStoreJsonLd("en")) as Record<string, unknown>;
    expect(storeEn["inLanguage"]).toBe("en");
    expect(storeEn["name"]).toBe("NESTIA (نستيا)");
    expect(storeEn["priceRange"]).toBe("SAR 65 - SAR 4,200");

    const pellets = getProductById("p-organic-pellets")!;
    const productAr = JSON.parse(buildProductJsonLd(pellets, "ar")) as Record<string, unknown>;
    expect(productAr["name"]).toBe(pellets.name.ar);
    expect(productAr["inLanguage"]).toBe("ar");

    const article = JOURNAL_ARTICLES[0]!;
    const articleAr = JSON.parse(buildArticleJsonLd(article, "ar")) as Record<string, unknown>;
    expect(articleAr["headline"]).toBe(article.title.ar);
    expect(articleAr["inLanguage"]).toBe("ar");
  });

  it("provides bilingual approximate conversion notices for AED and USD without altering SAR", () => {
    expect(getCurrencyConversionNote("SAR", "en")).toBeNull();
    expect(getCurrencyConversionNote("SAR", "ar")).toBeNull();
    expect(getCurrencyConversionNote("AED", "en")).toContain("0.98");
    expect(getCurrencyConversionNote("AED", "ar")).toContain("0.98");
    expect(getCurrencyConversionNote("USD", "en")).toContain("0.27");
    expect(getCurrencyConversionNote("USD", "ar")).toContain("0.27");
  });

  it("standardizes Arabic static catalog and policy text to Western numerals", () => {
    const easternDigits = /[٠-٩٫٪]/;
    for (const product of PRODUCTS) {
      expect(product.name.ar).not.toMatch(easternDigits);
      expect(product.shortDescription.ar).not.toMatch(easternDigits);
      expect(product.description.ar).not.toMatch(easternDigits);
      for (const spec of product.specs) {
        expect(spec.value.ar).not.toMatch(easternDigits);
      }
    }
    for (const species of SPECIES_GUIDE) {
      expect(species.housing.ar).not.toMatch(easternDigits);
    }
    for (const article of JOURNAL_ARTICLES) {
      for (const sec of article.sections) {
        expect(sec.heading.ar).not.toMatch(easternDigits);
        for (const p of sec.paragraphs) {
          expect(p.ar).not.toMatch(easternDigits);
        }
      }
    }
    for (const rev of DEMO_REVIEWS) {
      expect(rev.author.ar).not.toMatch(easternDigits);
    }
    expect(DEFAULT_STORE_CONFIG.policies.returns.ar).not.toMatch(easternDigits);
  });

  it("displays demo disclosures and currency conversion notes cleanly in Arabic and English", () => {
    const customConfig = {
      ...DEFAULT_STORE_CONFIG,
      localization: {
        ...DEFAULT_STORE_CONFIG.localization,
        defaultLanguage: "en" as const,
        currency: "USD" as const,
      },
    };
    localStorage.setItem("birdlovers_store_config_v1", JSON.stringify(customConfig));
    localStorage.setItem("birdlovers_locale_v1", "en");

    render(
      <StoreProvider>
        <LocalizationDemoHarness />
      </StoreProvider>,
    );

    expect(screen.getByText("Demo")).toBeInTheDocument();
    expect(screen.getByText("In Stock (Demo)")).toBeInTheDocument();
    expect(screen.getByText(/sample ratings/i)).toBeInTheDocument();
    expect(
      screen.getByText(/USD prices are approximate conversions from base SAR/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByText("switch-lang"));

    expect(screen.getByText("تجريبي")).toBeInTheDocument();
    expect(screen.getByText("متوفر (تجريبي)")).toBeInTheDocument();
    expect(screen.getByText(/تقييم تجريبي/)).toBeInTheDocument();
    expect(screen.getByText(/كقيمة تقديرية محوّلة من السعر الأساسي بالريال/)).toBeInTheDocument();
  });
});
