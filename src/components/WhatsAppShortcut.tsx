import { Link } from "@tanstack/react-router";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useStore } from "@/context/store-context";

export function WhatsAppShortcut() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const displayPhone = storeConfig.business.whatsappNumber || storeConfig.business.phone;

  if (!storeConfig.business.showContactDetails) return null;

  return (
    <Link
      to="/contact"
      aria-label={
        isAr ? `تواصل عبر صفحة المتجر (${displayPhone})` : `Quick store contact (${displayPhone})`
      }
      className="fixed bottom-5 end-5 z-30 inline-flex h-12 w-12 items-center justify-center gap-2.5 rounded-full border border-border bg-card text-sm font-medium text-foreground shadow-lg transition-transform hover:scale-[1.02] hover:bg-surface sm:w-auto sm:px-4"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{isAr ? "تواصل سريع" : "Quick Contact"}</span>
    </Link>
  );
}
