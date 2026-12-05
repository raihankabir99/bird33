import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useLocation,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { StoreProvider, useStore } from "@/context/store-context";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppShortcut } from "@/components/WhatsAppShortcut";
import { Toaster } from "@/components/ui/sonner";
import { DEFAULT_STORE_CONFIG, getStoreMetaTags, resolveMetaLocale } from "@/config/store-config";
import { COPY } from "@/data/store-copy";

function NotFoundComponent() {
  const { locale } = useStore();
  const isAr = locale === "ar";

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <p className="font-display text-7xl font-semibold text-primary">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-foreground">
          {isAr ? "الصفحة غير موجودة" : "Page not found"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {isAr
            ? "الصفحة التي تبحث عنها غير متوفرة أو تم نقلها إلى رابط آخر."
            : "The page you're looking for doesn't exist or has been moved."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {isAr ? "العودة للرئيسية" : "Go home"}
          </Link>
          <Link
            to="/shop"
            search={{}}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            {isAr ? "تصفح المتجر" : "Browse catalog"}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const [isAr, setIsAr] = useState(DEFAULT_STORE_CONFIG.localization.defaultLanguage === "ar");

  useEffect(() => {
    setIsAr(document.documentElement.lang === "ar");
  }, []);

  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16">
      <div className="max-w-md text-center">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
          {isAr ? "تعذر تحميل هذه الصفحة" : "This page didn't load"}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {isAr
            ? "حدث خطأ غير متوقع أثناء عرض الصفحة. يمكنك إعادة المحاولة أو العودة للرئيسية."
            : "Something went wrong on our end. You can try refreshing or head back home."}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex h-11 cursor-pointer items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            {isAr ? "إعادة المحاولة" : "Try again"}
          </button>
          <a
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            {isAr ? "العودة للرئيسية" : "Go home"}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const metaLocale = resolveMetaLocale();
    const isArMeta = metaLocale === "ar";
    const storeJsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "PetStore",
      name: isArMeta
        ? `${DEFAULT_STORE_CONFIG.identity.name.ar} (${DEFAULT_STORE_CONFIG.identity.name.en})`
        : `${DEFAULT_STORE_CONFIG.identity.name.en} (${DEFAULT_STORE_CONFIG.identity.name.ar})`,
      description: DEFAULT_STORE_CONFIG.identity.description[metaLocale],
      inLanguage: metaLocale,
      priceRange: isArMeta ? "65 ر.س - 4,200 ر.س" : "SAR 65 - SAR 4,200",
    });

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
        ...getStoreMetaTags({ bilingualRoot: true, locale: metaLocale }),
      ],
      links: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Fraunces:opsz,wght@9..144,500;9..144,600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap",
        },
        {
          rel: "stylesheet",
          href: appCss,
        },
        {
          rel: "icon",
          href: DEFAULT_STORE_CONFIG.identity.faviconUrl,
          type: "image/png",
        },
        {
          rel: "apple-touch-icon",
          href: DEFAULT_STORE_CONFIG.identity.faviconUrl,
        },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: storeJsonLd,
        },
      ],
    };
  },
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootDocument({ children }: { children: ReactNode }) {
  const { locale, isRtl } = useStore();
  return (
    <html lang={locale} dir={isRtl ? "rtl" : "ltr"} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function AppLayout() {
  const { locale } = useStore();
  const router = useRouter();
  const prevLocaleRef = useRef(locale);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const skipText = COPY[locale].nav.skipToContent;

  useEffect(() => {
    if (prevLocaleRef.current !== locale) {
      prevLocaleRef.current = locale;
      void router.invalidate();
    }
  }, [locale, router]);

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-surface text-foreground" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
        >
          {skipText}
        </a>
        <Outlet />
      </div>
    );
  }

  return (
    <div
      className="flex min-h-screen flex-col bg-background text-foreground"
      suppressHydrationWarning
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:start-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg"
      >
        {skipText}
      </a>
      <SiteHeader />
      <main id="main-content" className="flex-1" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
      <CartDrawer />
      <WhatsAppShortcut />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        <RootDocument>
          <AppLayout />
          <Toaster position="bottom-center" />
        </RootDocument>
      </StoreProvider>
    </QueryClientProvider>
  );
}
