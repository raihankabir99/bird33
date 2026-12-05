import type { CategoryId, Locale, Product } from "@/data/catalog";
import type { CurrencyCode } from "@/config/store-config";

export const FREE_SHIPPING_THRESHOLD_SAR = 300;
export const STANDARD_SHIPPING_SAR = 25;

export interface CartLine {
  productId: string;
  quantity: number;
}

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export interface ProductFilterOptions {
  category?: CategoryId | "all";
  enabledCategories?: CategoryId[];
  query?: string;
  sort?: SortOption;
  inStockOnly?: boolean;
  maxPrice?: number;
}

const CURRENCY_MULTIPLIER: Record<CurrencyCode, number> = {
  SAR: 1,
  AED: 0.98,
  USD: 0.27,
};

export function formatCurrencyAmount(
  amountSar: number,
  locale: Locale,
  currency: CurrencyCode = "SAR",
): string {
  const converted = Math.round(amountSar * (CURRENCY_MULTIPLIER[currency] ?? 1));
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(converted);

  if (currency === "USD") {
    return `$${formatted}`;
  }
  if (currency === "AED") {
    return locale === "ar" ? `${formatted} د.إ` : `AED ${formatted}`;
  }
  return locale === "ar" ? `${formatted} ر.س` : `SAR ${formatted}`;
}

export function formatSar(amount: number, locale: Locale): string {
  return formatCurrencyAmount(amount, locale, "SAR");
}

export function getCurrencyConversionNote(currency: CurrencyCode, locale: Locale): string | null {
  if (currency === "SAR") return null;
  if (currency === "AED") {
    return locale === "ar"
      ? "تُعرض الأسعار بالدرهم الإماراتي (د.إ) كقيمة تقديرية محوّلة من السعر الأساسي بالريال السعودي (× 0.98)."
      : "AED prices are approximate conversions from base SAR catalog pricing (× 0.98).";
  }
  return locale === "ar"
    ? "تُعرض الأسعار بالدولار الأمريكي ($) كقيمة تقديرية محوّلة من السعر الأساسي بالريال السعودي (× 0.27)."
    : "USD prices are approximate conversions from base SAR catalog pricing (× 0.27).";
}

export function calculateShippingSar(
  subtotal: number,
  freeThreshold = FREE_SHIPPING_THRESHOLD_SAR,
  standardFee = STANDARD_SHIPPING_SAR,
): number {
  if (subtotal <= 0) return 0;
  return subtotal >= freeThreshold ? 0 : standardFee;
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
  const allowedSet =
    options.enabledCategories && options.enabledCategories.length > 0
      ? new Set(options.enabledCategories)
      : null;

  let result = products.filter((product) => {
    if (allowedSet && !allowedSet.has(product.category)) {
      return false;
    }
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
