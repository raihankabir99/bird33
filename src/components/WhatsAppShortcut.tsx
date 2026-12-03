import { MessageCircle } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useStore } from "@/context/store-context";
import { STORE_INFO } from "@/data/store-copy";

export function WhatsAppShortcut() {
  const { locale } = useStore();
  const isAr = locale === "ar";
  const label = isAr
    ? `تواصل عبر الهاتف أو الواتساب: ${STORE_INFO.phone}`
    : `Contact Bird Lovers: ${STORE_INFO.phone}`;

  return (
    <Link
      to="/contact"
      aria-label={label}
      className="fixed bottom-5 end-5 z-30 inline-flex h-12 items-center gap-2 rounded-full border border-border bg-primary px-4 text-sm font-medium text-primary-foreground shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-primary-hover"
    >
      <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline">{isAr ? "تواصل معنا" : "Contact Us"}</span>
    </Link>
  );
}
