"use client";

import { WHATSAPP_LINK } from "@/lib/constants";
import { trackWhatsappClick } from "@/lib/analytics";

export function WhatsappLink({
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
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsappClick(source)}
      className={className}
    >
      {children ?? "WhatsApp Us"}
    </a>
  );
}
