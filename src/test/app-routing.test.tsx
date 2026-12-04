import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches all storefront and admin routes instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const paths = [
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
      "/admin",
      "/cart",
      "/wishlist",
      "/account",
      "/store-settings",
      "/faq",
      "/order-tracking",
      "/shipping-policy",
      "/returns-policy",
      "/privacy-policy",
      "/terms",
    ];

    for (const path of paths) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    }

    const appearanceMatches = router.matchRoutes("/admin", { section: "appearance" });
    expect(appearanceMatches.at(-1)?.routeId).toBe("/admin");
    expect(appearanceMatches.at(-1)?.search).toEqual({ section: "appearance" });

    const legacyBusinessMatches = router.matchRoutes("/admin", { section: "settings" });
    expect(legacyBusinessMatches.at(-1)?.search).toEqual({ section: "business" });
  });
});
