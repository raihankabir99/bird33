import { useEffect } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { getStoreMetaTags } from "@/config/store-config";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/store-settings")({
  beforeLoad: () => {
    throw redirect({
      to: "/admin",
      search: { section: "appearance" },
      replace: true,
    });
  },
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Admin Store Appearance", ar: "تخصيص مظهر المتجر" },
      description: {
        en: "Redirecting to the store appearance workspace.",
        ar: "جارٍ التحويل إلى مساحة تخصيص مظهر المتجر.",
      },
      noIndex: true,
    }),
  }),
  component: StoreSettingsRedirectPage,
});

function StoreSettingsRedirectPage() {
  const navigate = useNavigate();
  const { locale } = useStore();
  const isAr = locale === "ar";

  useEffect(() => {
    void navigate({
      to: "/admin",
      search: { section: "appearance" },
      replace: true,
    });
  }, [navigate]);

  return (
    <div className="container-store flex min-h-[50vh] items-center justify-center py-16 text-center">
      <div className="max-w-md space-y-4 rounded-xl border border-border bg-card p-6">
        <h1 className="font-display text-xl font-semibold text-foreground">
          {isAr ? "جاري التحويل إلى إعدادات المظهر..." : "Redirecting to Admin Appearance..."}
        </h1>
        <p className="text-xs text-muted-foreground">
          {isAr
            ? "تم دمج أداة تخصيص المتجر داخل لوحة الإدارة."
            : "Store appearance customization is now part of the private Admin workspace."}
        </p>
        <Button
          asChild
          size="sm"
          className="bg-primary text-primary-foreground hover:bg-primary-hover"
        >
          <Link to="/admin" search={{ section: "appearance" }}>
            {isAr ? "الانتقال إلى مظهر المتجر" : "Open Admin Appearance"}
          </Link>
        </Button>
      </div>
    </div>
  );
}
