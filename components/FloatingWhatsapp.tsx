"use client";

import { WHATSAPP_LINK } from "@/lib/constants";
import { trackWhatsappClick } from "@/lib/analytics";
import { WhatsAppIcon } from "./icons";

export function FloatingWhatsapp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappClick("floating_button")}
      aria-label="Chat with a Huzoom Lands property advisor on WhatsApp"
      className="fixed right-4 bottom-20 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform duration-200 hover:scale-110 active:scale-95 md:bottom-6"
    >
      <span
        aria-hidden
        className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full"
      />
      <WhatsAppIcon className="h-7 w-7 text-white" />
    </a>
  );
}
