"use client";

import { WHATSAPP_LINK_AR } from "@/lib/ar";
import { trackWhatsappClick } from "@/lib/analytics";

export function WhatsappLinkAr({
  source,
  className,
  children,
}: {
  source: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={WHATSAPP_LINK_AR}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappClick(source)}
      className={className}
    >
      {children ?? "تواصل عبر واتساب"}
    </a>
  );
}
