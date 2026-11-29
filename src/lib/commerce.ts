import type { CategoryId, Locale, Product } from "@/data/catalog";

export const FREE_SHIPPING_THRESHOLD_SAR = 300;
export const STANDARD_SHIPPING_SAR = 25;

export interface CartLine {
  productId: string;
  quantity: number;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export interface ProductFilterOptions {
  category?: CategoryId | "all";
  query?: string;
  sort?: SortOption;
  inStockOnly?: boolean;
  maxPrice?: number;
}

export function formatSar(amount: number, locale: Locale): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount);
  return locale === "ar" ? `${formatted} ر.س` : `SAR ${formatted}`;
}

export function calculateShippingSar(subtotal: number): number {
  if (subtotal <= 0) return 0;
  return subtotal >= FREE_SHIPPING_THRESHOLD_SAR ? 0 : STANDARD_SHIPPING_SAR;
}

export function updateCartLine(
  lines: CartLine[],
  productId: string,
  deltaOrQty: number,
  mode: "add" | "set",
): CartLine[] {
  const existing = lines.find((l) => l.productId === productId);
  const nextQty = mode === "add" ? (existing?.quantity ?? 0) + deltaOrQty : deltaOrQty;
  if (nextQty <= 0) {
    return lines.filter((l) => l.productId !== productId);
  }
  const clamped = Math.min(99, Math.floor(nextQty));
  if (existing) {
    return lines.map((l) => (l.productId === productId ? { ...l, quantity: clamped } : l));
  }
  return [...lines, { productId, quantity: clamped }];
}

export function filterProducts(products: Product[], options: ProductFilterOptions): Product[] {
  const normalizedQuery = (options.query ?? "").trim().toLowerCase();
  let result = products.filter((product) => {
    if (options.category && options.category !== "all" && product.category !== options.category) {
      return false;
    }
    if (options.inStockOnly && !product.inStock) {
      return false;
    }
    if (
      typeof options.maxPrice === "number" &&
      options.maxPrice > 0 &&
      product.priceSar > options.maxPrice
    ) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        product.name.en,
        product.name.ar,
        product.shortDescription.en,
        product.shortDescription.ar,
        product.category,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    }
    return true;
  });

  const sort = options.sort ?? "featured";
  result = [...result];
  if (sort === "price-asc") {
    result.sort((a, b) => a.priceSar - b.priceSar);
  } else if (sort === "price-desc") {
    result.sort((a, b) => b.priceSar - a.priceSar);
  } else if (sort === "rating") {
    result.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
  }
  return result;
}
