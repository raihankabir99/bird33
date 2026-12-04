import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { useStore } from "@/context/store-context";

export function WhatsAppShortcut() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const displayPhone = storeConfig.business.whatsappNumber;
  const whatsappDigits = displayPhone.replace(/\D/g, "");

  if (\n    !storeConfig.business.showContactDetails ||\n    whatsappDigits.length < 8 ||\n    whatsappDigits === "966500000000"\n  ) return null;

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
      className="fixed bottom-5 end-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full border-0 bg-transparent p-0 shadow-none outline-offset-4 transition-transform duration-200 hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary active:scale-95"
    >
      <WhatsAppIcon className="h-14 w-14 shrink-0 drop-shadow-[0_3px_8px_rgba(0,0,0,0.18)]" aria-hidden="true" />
    </a>
  );
}
