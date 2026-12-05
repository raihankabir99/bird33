import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, beforeEach } from "vitest";
import { StoreProvider, useStore } from "@/context/store-context";
import { CustomerEngagementSection } from "@/components/CustomerEngagementSection";
import { DEFAULT_STORE_CONFIG } from "@/config/store-config";
import type { DemoOrder } from "@/data/store-copy";

function EngagementHarness() {
  const {
    locale,
    setLocale,
    addToCart,
    cartSubtotal,
    shippingSar,
    cartTotal,
    placeDemoOrder,
    demoOrders,
    storeConfig,
  } = useStore();

  const handleOrder = () => {
    const order: DemoOrder | null = placeDemoOrder();
    return order;
  };

  return (
    <div>
      <button type="button" onClick={() => setLocale(locale === "en" ? "ar" : "en")}>
        toggle-locale
      </button>
      <button type="button" onClick={() => addToCart("p-organic-pellets", 1)}>
        add-item
      </button>
      <button type="button" onClick={handleOrder}>
        place-order
      </button>
      <span data-testid="totals">
        {cartSubtotal}:{shippingSar}:{cartTotal}
      </span>
      <span data-testid="vat-pct">{storeConfig.localization.vatPercent}</span>
      <span data-testid="latest-order">{demoOrders[0]?.id ?? ""}</span>
      <CustomerEngagementSection
        itemTitle="Test Parrot Pellets"
        rating={4.9}
        reviewCount={12}
        sampleImages={[]}
      />
    </div>
  );
}

describe("Phase 1 UI content bug fixes", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("reads Q&A city/threshold from storeConfig, prevents empty rating filters, and issues NST- orders", () => {
    const customConfig = {
      ...DEFAULT_STORE_CONFIG,
      business: {
        ...DEFAULT_STORE_CONFIG.business,
        city: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" },
      },
      localization: {
        ...DEFAULT_STORE_CONFIG.localization,
        defaultLanguage: "en" as const,
        freeShippingThreshold: 450,
        vatPercent: 15,
      },
    };
    localStorage.setItem("birdlovers_store_config_v1", JSON.stringify(customConfig));
    localStorage.setItem("birdlovers_locale_v1", "en");

    render(
      <StoreProvider>
        <EngagementHarness />
      </StoreProvider>,
    );

    expect(screen.getByText(/picking up in Riyadh, Saudi Arabia\?/i)).toBeInTheDocument();
    expect(screen.getByText(/free over SAR 450/i)).toBeInTheDocument();
    expect(screen.queryByText(/Al-Ahsa/i)).not.toBeInTheDocument();

    const fiveStarBtn = screen.getByRole("button", { name: /5 stars/i });
    const fourStarBtn = screen.getByRole("button", { name: /4 stars/i });
    expect(fiveStarBtn).toBeEnabled();
    expect(fiveStarBtn).toHaveTextContent("100%");
    expect(fourStarBtn).toBeDisabled();
    expect(fourStarBtn).toHaveTextContent("0%");

    fireEvent.click(screen.getByText("toggle-locale"));
    expect(
      screen.getByText(/عند الاستلام من الرياض، المملكة العربية السعودية؟/),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /التوصيل المحلي داخل الرياض، المملكة العربية السعودية، ومجاناً للطلبات فوق 450 ر\.س/,
      ),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByText("add-item"));
    expect(screen.getByTestId("totals")).toHaveTextContent("135:25:160");

    fireEvent.click(screen.getByText("place-order"));
    expect(screen.getByTestId("latest-order").textContent).toMatch(/^NST-\d{4}-\d{4}$/);
  });
});
