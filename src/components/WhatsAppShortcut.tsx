import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useStore } from "@/context/store-context";

export function WhatsAppShortcut() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const displayPhone = storeConfig.business.whatsappNumber || "+966540742748";
  const whatsappDigits = displayPhone.replace(/\D/g, "");

  return (
    <a
      href={`https://wa.me/${whatsappDigits}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isAr
          ? `تواصل معنا عبر واتساب على الرقم ${displayPhone}`
          : `Chat with us on WhatsApp at ${displayPhone}`
      }
      className="whatsapp-fab group fixed bottom-2.5 end-2.5 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border-0 bg-transparent p-0 shadow-none outline-offset-4 transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary active:scale-95 lg:bottom-5 lg:end-5 lg:h-14 lg:w-14"
    >
      <span
        className="whatsapp-heartbeat-ring pointer-events-none absolute h-9 w-9 rounded-full bg-[#25D366] lg:h-14 lg:w-14"
        aria-hidden="true"
      />
      <WhatsAppIcon
        className="whatsapp-heartbeat relative h-9 w-9 shrink-0 drop-shadow-[0_3px_8px_rgba(0,0,0,0.18)] lg:h-14 lg:w-14"
        aria-hidden="true"
      />
    </a>
  );
}
