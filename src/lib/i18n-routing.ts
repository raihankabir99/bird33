import type { Locale } from "@/data/catalog";

export const SITE_URL = "https://nestia-store.example";
export const SUPPORTED_LOCALES = ["ar", "en"] as const satisfies readonly Locale[];
export const DEFAULT_LOCALE: Locale = "ar";

const NON_LOCALIZED_PREFIXES = ["/admin", "/store-settings"] as const;

export function isSupportedLocale(value: unknown): value is Locale {
  return value === "ar" || value === "en";
}

export function resolveRouteLocale(value: unknown): Locale {
  return isSupportedLocale(value) ? value : DEFAULT_LOCALE;
}

export function isNonLocalizedPath(pathname: string): boolean {
  return NON_LOCALIZED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function getLocaleFromPathname(pathname: string): Locale | null {
  const match = /^\/(ar|en)(?=\/|$)/.exec(pathname);
  if (!match) return null;
  const captured = match[1];
  return captured === "ar" || captured === "en" ? captured : null;
}

export function stripLocalePrefix(pathname: string): string {
  const withoutLocale = pathname.replace(/^\/(ar|en)(?=\/|$)/, "");
  if (!withoutLocale || withoutLocale === "") return "/";
  return withoutLocale.startsWith("/") ? withoutLocale : `/${withoutLocale}`;
}

export function normalizeBasePath(path: string): string {
  if (!path || path === "/") return "/";
  const clean = stripLocalePrefix(path.startsWith("/") ? path : `/${path}`);
  if (clean.length > 1 && clean.endsWith("/")) {
    return clean.slice(0, -1);
  }
  return clean;
}

export function localizePath(path: string, locale: Locale): string {
  const clean = normalizeBasePath(path);
  if (isNonLocalizedPath(clean)) return clean;
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

export function switchLocalePathname(pathname: string, targetLocale: Locale): string {
  const basePath = normalizeBasePath(pathname);
  if (isNonLocalizedPath(basePath)) return basePath;
  return localizePath(basePath, targetLocale);
}

export function toAbsoluteSiteUrl(pathOrUrl: string): string {
  const value = pathOrUrl.trim();
  if (!value) return "";
  if (value.startsWith("https://") || value.startsWith("http://") || value.startsWith("data:")) {
    return value;
  }
  const normalized = value.startsWith("/") ? value : `/${value}`;
  return `${SITE_URL}${normalized}`;
}

export function buildCanonicalUrl(path: string, locale: Locale): string {
  return `${SITE_URL}${localizePath(path, locale)}`;
}

export function buildSeoLinks(path: string, locale: Locale, includeAlternates = true) {
  const canonicalHref = buildCanonicalUrl(path, locale);
  if (!includeAlternates || isNonLocalizedPath(normalizeBasePath(path))) {
    return [{ rel: "canonical", href: canonicalHref }];
  }
  return [
    { rel: "canonical", href: canonicalHref },
    { rel: "alternate", hrefLang: "ar", href: buildCanonicalUrl(path, "ar") },
    { rel: "alternate", hrefLang: "en", href: buildCanonicalUrl(path, "en") },
    { rel: "alternate", hrefLang: "x-default", href: buildCanonicalUrl(path, DEFAULT_LOCALE) },
  ];
}

export function resolvePreferredLocale(): Locale {
  if (typeof window !== "undefined") {
    const pathLocale = getLocaleFromPathname(window.location.pathname);
    if (pathLocale) return pathLocale;
    try {
      const stored = window.localStorage.getItem("birdlovers_locale_v1");
      if (isSupportedLocale(stored)) return stored;
      const rawCfg = window.localStorage.getItem("birdlovers_store_config_v1");
      if (rawCfg) {
        const parsed = JSON.parse(rawCfg) as { localization?: { defaultLanguage?: unknown } };
        if (isSupportedLocale(parsed.localization?.defaultLanguage)) {
          return parsed.localization.defaultLanguage;
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }
  return DEFAULT_LOCALE;
}

export type LocalizedRouteTarget =
  | "/"
  | "/shop"
  | "/product/$slug"
  | "/birds"
  | "/birds/$id"
  | "/bird-compare"
  | "/species-guide"
  | "/feeding-guide"
  | "/cage-guide"
  | "/bird-health"
  | "/veterinary-clinics"
  | "/journal"
  | "/journal/$slug"
  | "/about"
  | "/contact"
  | "/faq"
  | "/cart"
  | "/wishlist"
  | "/account"
  | "/order-tracking"
  | "/shipping-policy"
  | "/returns-policy"
  | "/privacy-policy"
  | "/terms"
  | "/admin"
  | "/store-settings";

export function toLocalizedRouterTarget(to: string): string {
  if (to === "/admin" || to === "/store-settings") return to;
  if (to.startsWith("/$locale")) return to;
  if (to === "/") return "/$locale";
  return `/$locale${to.startsWith("/") ? to : `/${to}`}`;
}
