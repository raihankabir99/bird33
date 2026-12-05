import { describe, expect, it } from "vitest";
import { CATEGORIES, getProductById, PRODUCTS } from "@/data/catalog";
import { BIRD_PROFILES, JOURNAL_ARTICLES, SPECIES_GUIDE } from "@/data/avian-care";
import { INITIAL_DEMO_ORDERS } from "@/data/store-copy";
import {
  DEFAULT_SECTION_ORDER,
  DEFAULT_STORE_CONFIG,
  getStoreMetaTags,
  isValidExternalUrl,
  isValidImageSourceUrl,
  resolveOrderedCategories,
  resolveSectionOrder,
} from "@/config/store-config";
import {
  calculateShippingSar,
  filterProducts,
  formatCurrencyAmount,
  formatSar,
  FREE_SHIPPING_THRESHOLD_SAR,
  STANDARD_SHIPPING_SAR,
  updateCartLine,
} from "@/lib/commerce";

describe("White-label pet store commerce rules", () => {
  it("formats SAR, AED, and USD currency cleanly for English and Arabic locales", () => {
    expect(formatSar(3850, "en")).toBe("SAR 3,850");
    expect(formatSar(3850, "ar")).toBe("3,850 ر.س");
    expect(formatCurrencyAmount(100, "en", "AED")).toBe("AED 98");
    expect(formatCurrencyAmount(100, "en", "USD")).toBe("$27");
  });

  it("applies configurable free shipping thresholds", () => {
    expect(calculateShippingSar(0)).toBe(0);
    expect(calculateShippingSar(FREE_SHIPPING_THRESHOLD_SAR - 1)).toBe(STANDARD_SHIPPING_SAR);
    expect(calculateShippingSar(FREE_SHIPPING_THRESHOLD_SAR)).toBe(0);
    expect(calculateShippingSar(400, 500, 30)).toBe(30);
    expect(calculateShippingSar(500, 500, 30)).toBe(0);
  });

  it("adds, increments, and removes cart lines safely", () => {
    const added = updateCartLine([], "p-organic-pellets", 2, "add");
    expect(added).toEqual([{ productId: "p-organic-pellets", quantity: 2 }]);

    const incremented = updateCartLine(added, "p-organic-pellets", 1, "add");
    expect(incremented).toEqual([{ productId: "p-organic-pellets", quantity: 3 }]);

    const removed = updateCartLine(incremented, "p-organic-pellets", 0, "set");
    expect(removed).toEqual([]);
  });

  it("filters catalog by multi-pet category, enabledCategories, search query, max price, and sort", () => {
    const cats = filterProducts(PRODUCTS, { category: "cats" });
    expect(cats.length).toBeGreaterThan(0);
    expect(cats.every((p) => p.category === "cats")).toBe(true);

    const enabledOnly = filterProducts(PRODUCTS, { enabledCategories: ["cats", "dogs"] });
    expect(enabledOnly.length).toBeGreaterThan(0);
    expect(enabledOnly.every((p) => p.category === "cats" || p.category === "dogs")).toBe(true);

    const arabicSearch = filterProducts(PRODUCTS, { query: "كاسكو" });
    expect(arabicSearch.some((p) => p.slug === "congo-african-grey-parrot")).toBe(true);

    const capped = filterProducts(PRODUCTS, { maxPrice: 200, sort: "price-asc" });
    expect(capped.length).toBeGreaterThan(0);
    expect(capped.every((p) => p.priceSar <= 200)).toBe(true);
    for (let i = 1; i < capped.length; i += 1) {
      expect((capped[i]?.priceSar ?? 0) >= (capped[i - 1]?.priceSar ?? 0)).toBe(true);
    }
  });

  it("uses NESTIA default branding and resolves category order, category images, and section order cleanly", () => {
    expect(DEFAULT_STORE_CONFIG.identity.name).toEqual({ en: "NESTIA", ar: "نستيا" });
    expect(DEFAULT_STORE_CONFIG.business.whatsappNumber).toBe("+966540742748");

    const ordered = resolveOrderedCategories(CATEGORIES, ["fish", "cats"], ["fish", "cats"], {
      fish: "/custom-fish.jpg",
    });
    expect(ordered.map((c) => c.id)).toEqual(["fish", "cats"]);
    expect(ordered[0]?.image).toBe("/custom-fish.jpg");

    const sections = resolveSectionOrder(["about", "categories"]);
    expect(sections[0]).toBe("about");
    expect(sections[1]).toBe("categories");
    expect(sections.length).toBe(DEFAULT_SECTION_ORDER.length);

    expect(isValidImageSourceUrl("/assets/logo.png")).toBe(true);
    expect(isValidImageSourceUrl("https://example.com/hero.jpg")).toBe(true);
    expect(isValidImageSourceUrl("data:image/png;base64,AAA")).toBe(true);
    expect(isValidImageSourceUrl("not-a-valid-url")).toBe(false);
    expect(isValidExternalUrl("https://instagram.com/nestia")).toBe(true);
    expect(isValidExternalUrl("ftp://invalid.example")).toBe(false);
  });

  it("builds consistent OpenGraph, Twitter, and noindex metadata via getStoreMetaTags", () => {
    const publicMeta = getStoreMetaTags({ pageTitle: "Shop All", description: "Browse NESTIA" });
    expect(publicMeta).toContainEqual({ title: "Shop All — NESTIA" });
    expect(publicMeta).toContainEqual({ name: "twitter:title", content: "Shop All — NESTIA" });
    expect(publicMeta).toContainEqual({ name: "twitter:description", content: "Browse NESTIA" });
    expect(publicMeta.some((entry) => "name" in entry && entry.name === "robots")).toBe(false);

    const adminMeta = getStoreMetaTags({ pageTitle: "Admin", noIndex: true });
    expect(adminMeta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
  });

  it("maps avian care guides, species images, NST- demo orders, and all 11 categories accurately", () => {
    expect(CATEGORIES.map((c) => c.id)).toEqual([
      "cats",
      "dogs",
      "birds",
      "fish",
      "small-pets",
      "food",
      "toys",
      "accessories",
      "care",
      "grooming",
      "cages",
    ]);

    expect(SPECIES_GUIDE.find((s) => s.id === "sp-african-grey")?.image).toBe(
      getProductById("p-african-grey")?.images[0],
    );
    expect(SPECIES_GUIDE.find((s) => s.id === "sp-amazon")?.image).toBe(
      getProductById("p-amazon-parrot")?.images[0],
    );
    expect(SPECIES_GUIDE.find((s) => s.id === "sp-sun-conure")?.image).toBe(
      getProductById("p-sun-conure")?.images[0],
    );
    expect(SPECIES_GUIDE.find((s) => s.id === "sp-cockatiel")?.image).toBe(
      getProductById("p-lutino-cockatiel")?.images[0],
    );
    expect(SPECIES_GUIDE.find((s) => s.id === "sp-lovebird")?.image).toBe(
      getProductById("p-peach-lovebird")?.images[0],
    );

    expect(JOURNAL_ARTICLES[0]?.image).toBe(getProductById("p-organic-pellets")?.images[0]);
    expect(JOURNAL_ARTICLES[1]?.image).toBe(getProductById("p-olive-perch-set")?.images[0]);
    expect(JOURNAL_ARTICLES[2]?.image).toBe(getProductById("p-care-kit")?.images[0]);
    expect(JOURNAL_ARTICLES[3]?.image).toBe(getProductById("p-oak-playstand")?.images[0]);

    expect(getProductById("p-organic-pellets")?.description.en).not.toContain("coat & feather");
    expect(BIRD_PROFILES["p-peach-lovebird"]?.species.ar).toBe("طائر الروز الأخضر");
    expect(JOURNAL_ARTICLES[0]?.sections[1]?.paragraphs[0]?.ar).toContain("الفضلات");
    expect(JOURNAL_ARTICLES[2]?.sections[0]?.paragraphs[0]?.ar).toContain("الألوفيرا");

    expect(INITIAL_DEMO_ORDERS.every((order) => order.id.startsWith("NST-"))).toBe(true);
  });
});
