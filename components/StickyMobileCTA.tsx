"use client";

import { PHONE_TEL } from "@/lib/constants";
import { trackPhoneClick, trackWhatsappClick } from "@/lib/analytics";
import { WHATSAPP_LINK } from "@/lib/constants";

export function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex md:hidden border-t border-gold/40 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
      <a
        href={`tel:${PHONE_TEL}`}
        onClick={() => trackPhoneClick("sticky_mobile_bar")}
        className="flex flex-1 items-center justify-center gap-2 border-r border-charcoal/10 bg-charcoal py-3.5 text-sm font-bold text-cream transition-transform duration-150 active:scale-[0.97]"
      >
        Call Property Advisor
      </a>
      <a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsappClick("sticky_mobile_bar")}
        className="flex flex-1 items-center justify-center gap-2 bg-gold py-3.5 text-sm font-bold text-charcoal transition-transform duration-150 active:scale-[0.97]"
      >
        WhatsApp Us
      </a>
    </div>
  );
}
