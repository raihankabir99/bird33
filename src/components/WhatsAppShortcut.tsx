import { Link } from "@tanstack/react-router";
import { MessageCircle } from "lucide-react";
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
      className="fixed bottom-5 end-5 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-border bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:scale-[1.02] hover:bg-primary-hover"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{isAr ? "تواصل سريع" : "Quick Contact"}</span>
    </Link>
  );
}
