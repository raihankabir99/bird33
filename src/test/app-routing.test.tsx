import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import {
  getLocaleFromPathname,
  isNonLocalizedPath,
  isSupportedLocale,
  localizePath,
  switchLocalePathname,
} from "@/lib/i18n-routing";
import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches all localized /ar and /en storefront routes, legacy redirects, and unprefixed /admin", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const basePaths = [
      "/",
      "/shop",
      "/product/congo-african-grey-parrot",
      "/birds",
      "/birds/congo-african-grey-parrot",
      "/bird-compare",
      "/species-guide",
      "/journal",
      "/journal/transitioning-parrots-to-organic-pellets",
      "/feeding-guide",
      "/cage-guide",
      "/bird-health",
      "/veterinary-clinics",
      "/about",
      "/contact",
      "/cart",
      "/wishlist",
      "/account",
      "/faq",
      "/order-tracking",
      "/shipping-policy",
      "/returns-policy",
      "/privacy-policy",
      "/terms",
    ];

    for (const base of basePaths) {
      const legacyMatches = router.matchRoutes(base);
      expect(legacyMatches.at(-1)?.routeId).not.toBe(rootRouteId);

      for (const locale of ["ar", "en"] as const) {
        const localized = localizePath(base, locale);
        const matches = router.matchRoutes(localized);
        const leaf = matches.at(-1);
        expect(leaf?.routeId).not.toBe(rootRouteId);
        expect(leaf?.routeId.startsWith("/$locale")).toBe(true);
      }
    }

    const adminMatches = router.matchRoutes("/admin");
    expect(adminMatches.at(-1)?.routeId).toBe("/admin");

    const settingsMatches = router.matchRoutes("/store-settings");
    expect(settingsMatches.at(-1)?.routeId).toBe("/store-settings");

    const appearanceMatches = router.matchRoutes("/admin", { section: "appearance" });
    expect(appearanceMatches.at(-1)?.routeId).toBe("/admin");
    expect(appearanceMatches.at(-1)?.search).toEqual({ section: "appearance" });

    const legacyBusinessMatches = router.matchRoutes("/admin", { section: "settings" });
    expect(legacyBusinessMatches.at(-1)?.search).toEqual({ section: "business" });
  });

  it("validates supported locales and switches locale path prefixes cleanly", () => {
    expect(isSupportedLocale("ar")).toBe(true);
    expect(isSupportedLocale("en")).toBe(true);
    expect(isSupportedLocale("fr")).toBe(false);
    expect(isNonLocalizedPath("/admin")).toBe(true);
    expect(isNonLocalizedPath("/ar/shop")).toBe(false);

    expect(getLocaleFromPathname("/ar/shop")).toBe("ar");
    expect(getLocaleFromPathname("/en/birds/congo-african-grey-parrot")).toBe("en");
    expect(getLocaleFromPathname("/fr/shop")).toBeNull();

    expect(switchLocalePathname("/ar/shop", "en")).toBe("/en/shop");
    expect(switchLocalePathname("/en/product/congo-african-grey-parrot", "ar")).toBe(
      "/ar/product/congo-african-grey-parrot",
    );
    expect(switchLocalePathname("/ar", "en")).toBe("/en");
    expect(switchLocalePathname("/admin", "en")).toBe("/admin");
  });
});
