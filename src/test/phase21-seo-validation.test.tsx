import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminStoreCustomizer } from "@/components/admin/AdminStoreCustomizer";
import {
  buildArticleJsonLd,
  buildProductJsonLd,
  buildStoreJsonLd,
  DEFAULT_STORE_CONFIG,
  getSeoHeadData,
  validateStoreConfig,
} from "@/config/store-config";
import { StoreProvider } from "@/context/store-context";
import { JOURNAL_ARTICLES } from "@/data/avian-care";
import { getProductById } from "@/data/catalog";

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

describe("Phase 2.1 SEO metadata, structured data, and Admin validation", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("generates canonical URLs, hreflang alternates, and noindex rules via getSeoHeadData", () => {
    const arProduct = getSeoHeadData({
      path: "/product/congo-african-grey-parrot",
      locale: "ar",
      pageTitle: { en: "Congo African Grey", ar: "ببغاء كاسكو" },
      description: { en: "EN desc", ar: "وصف المنتج" },
      ogType: "product",
      image: "/images/african-grey.jpg",
    });

    expect(arProduct.links).toContainEqual({
      rel: "canonical",
      href: "https://nestia-store.example/ar/product/congo-african-grey-parrot",
    });
    expect(arProduct.links).toContainEqual({
      rel: "alternate",
      hrefLang: "ar",
      href: "https://nestia-store.example/ar/product/congo-african-grey-parrot",
    });
    expect(arProduct.links).toContainEqual({
      rel: "alternate",
      hrefLang: "en",
      href: "https://nestia-store.example/en/product/congo-african-grey-parrot",
    });
    expect(arProduct.links).toContainEqual({
      rel: "alternate",
      hrefLang: "x-default",
      href: "https://nestia-store.example/ar/product/congo-african-grey-parrot",
    });
    expect(arProduct.meta).toContainEqual({ property: "og:type", content: "product" });
    expect(arProduct.meta).toContainEqual({
      property: "og:image",
      content: "https://nestia-store.example/images/african-grey.jpg",
    });

    const cartHead = getSeoHeadData({
      path: "/cart",
      locale: "en",
      pageTitle: { en: "Shopping Cart", ar: "سلة التسوق" },
      noIndex: true,
    });
    expect(cartHead.meta).toContainEqual({ name: "robots", content: "noindex, nofollow" });
    expect(cartHead.links).toEqual([
      { rel: "canonical", href: "https://nestia-store.example/en/cart" },
    ]);
  });

  it("includes complete schema.org fields on PetStore, Product, and Article JSON-LD", () => {
    const storeJson = JSON.parse(buildStoreJsonLd("en")) as Record<string, unknown>;
    expect(storeJson["@type"]).toBe("PetStore");
    expect(storeJson["@id"]).toBe("https://nestia-store.example/en#store");
    expect(storeJson["url"]).toBe("https://nestia-store.example/en");
    expect(storeJson["logo"]).toBeTruthy();

    const grey = getProductById("p-african-grey")!;
    const birdJson = JSON.parse(buildProductJsonLd(grey, "en", `/birds/${grey.slug}`)) as Record<
      string,
      unknown
    >;
    expect(birdJson["sku"]).toBe(grey.id);
    expect(birdJson["url"]).toBe(`https://nestia-store.example/en/birds/${grey.slug}`);
    expect(Array.isArray(birdJson["image"])).toBe(true);
    const offers = birdJson["offers"] as Record<string, unknown>;
    expect(offers["seller"]).toEqual({ "@type": "Organization", name: "NESTIA" });

    const article = JOURNAL_ARTICLES[0]!;
    const articleJson = JSON.parse(buildArticleJsonLd(article, "ar")) as Record<string, unknown>;
    expect(articleJson["url"]).toBe(`https://nestia-store.example/ar/journal/${article.slug}`);
    expect(articleJson["mainEntityOfPage"]).toEqual({
      "@type": "WebPage",
      "@id": `https://nestia-store.example/ar/journal/${article.slug}`,
    });
    const publisher = articleJson["publisher"] as Record<string, unknown>;
    expect(publisher["name"]).toBe("نستيا");
  });

  it("validates StoreConfig identity, colors, URLs, business contacts, and delivery/VAT bounds", () => {
    expect(validateStoreConfig(DEFAULT_STORE_CONFIG, "en").valid).toBe(true);

    const invalid = validateStoreConfig(
      {
        ...DEFAULT_STORE_CONFIG,
        identity: {
          ...DEFAULT_STORE_CONFIG.identity,
          name: { en: " ", ar: "" },
          primaryColor: "not-hex",
        },
        business: {
          ...DEFAULT_STORE_CONFIG.business,
          showContactDetails: true,
          phone: "",
          whatsappNumber: "",
          email: "bad-email",
          instagramUrl: "ftp://instagram.com/nestia",
        },
        localization: {
          ...DEFAULT_STORE_CONFIG.localization,
          freeShippingThreshold: -10,
          standardShippingFee: 200000,
          vatPercent: 45,
        },
      },
      "en",
    );

    expect(invalid.valid).toBe(false);
    expect(invalid.errors["identity.name.ar"]).toBeDefined();
    expect(invalid.errors["identity.name.en"]).toBeDefined();
    expect(invalid.errors["identity.primaryColor"]).toBeDefined();
    expect(invalid.errors["business.phone"]).toBeDefined();
    expect(invalid.errors["business.whatsappNumber"]).toBeDefined();
    expect(invalid.errors["business.email"]).toBeDefined();
    expect(invalid.errors["business.instagramUrl"]).toBeDefined();
    expect(invalid.errors["localization.freeShippingThreshold"]).toBeDefined();
    expect(invalid.errors["localization.standardShippingFee"]).toBeDefined();
    expect(invalid.errors["localization.vatPercent"]).toBeDefined();
  });

  it("blocks invalid StoreConfig localStorage saves in AdminStoreCustomizer until fixed", () => {
    localStorage.setItem("birdlovers_store_config_v1", JSON.stringify(DEFAULT_STORE_CONFIG));
    localStorage.setItem("birdlovers_locale_v1", "en");

    render(
      <StoreProvider>
        <AdminStoreCustomizer mode="localization" />
      </StoreProvider>,
    );

    const vatInput = screen.getByLabelText(/VAT Estimate/i);
    fireEvent.change(vatInput, { target: { value: "50" } });
    expect(vatInput).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent(/0% and 30%/i);

    fireEvent.click(screen.getByRole("button", { name: /Save Locally/i }));
    const savedWhileInvalid = JSON.parse(
      localStorage.getItem("birdlovers_store_config_v1") ?? "{}",
    ) as { localization?: { vatPercent?: number } };
    expect(savedWhileInvalid.localization?.vatPercent).toBe(15);

    fireEvent.change(vatInput, { target: { value: "10" } });
    expect(vatInput).toHaveAttribute("aria-invalid", "false");
    fireEvent.click(screen.getByRole("button", { name: /Save Locally/i }));

    const savedAfterFix = JSON.parse(
      localStorage.getItem("birdlovers_store_config_v1") ?? "{}",
    ) as { localization?: { vatPercent?: number } };
    expect(savedAfterFix.localization?.vatPercent).toBe(10);
  });
});
