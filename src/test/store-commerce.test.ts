import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/data/catalog";
import {
  calculateShippingSar,
  filterProducts,
  formatSar,
  FREE_SHIPPING_THRESHOLD_SAR,
  STANDARD_SHIPPING_SAR,
  updateCartLine,
} from "@/lib/commerce";

describe("Bird Lovers commerce rules", () => {
  it("formats SAR currency cleanly for English and Arabic locales", () => {
    expect(formatSar(3850, "en")).toBe("SAR 3,850");
    expect(formatSar(3850, "ar")).toBe("3,850 ر.س");
  });

  it("applies Al Hofuf free shipping threshold at SAR 300", () => {
    expect(calculateShippingSar(0)).toBe(0);
    expect(calculateShippingSar(FREE_SHIPPING_THRESHOLD_SAR - 1)).toBe(STANDARD_SHIPPING_SAR);
    expect(calculateShippingSar(FREE_SHIPPING_THRESHOLD_SAR)).toBe(0);
    expect(calculateShippingSar(890)).toBe(0);
  });

  it("adds, increments, and removes cart lines safely", () => {
    const added = updateCartLine([], "p-organic-pellets", 2, "add");
    expect(added).toEqual([{ productId: "p-organic-pellets", quantity: 2 }]);

    const incremented = updateCartLine(added, "p-organic-pellets", 1, "add");
    expect(incremented).toEqual([{ productId: "p-organic-pellets", quantity: 3 }]);

    const removed = updateCartLine(incremented, "p-organic-pellets", 0, "set");
    expect(removed).toEqual([]);
  });

  it("filters catalog by category, bilingual search query, max price, and sort", () => {
    const birds = filterProducts(PRODUCTS, { category: "birds" });
    expect(birds.length).toBeGreaterThan(0);
    expect(birds.every((p) => p.category === "birds")).toBe(true);

    const arabicSearch = filterProducts(PRODUCTS, { query: "كاسكو" });
    expect(arabicSearch.some((p) => p.slug === "congo-african-grey-parrot")).toBe(true);

    const capped = filterProducts(PRODUCTS, { maxPrice: 200, sort: "price-asc" });
    expect(capped.length).toBeGreaterThan(0);
    expect(capped.every((p) => p.priceSar <= 200)).toBe(true);
    for (let i = 1; i < capped.length; i += 1) {
      expect((capped[i]?.priceSar ?? 0) >= (capped[i - 1]?.priceSar ?? 0)).toBe(true);
    }
  });
});
