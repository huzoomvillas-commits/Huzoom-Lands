"use client";

import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/constants";
import { trackPhoneClick } from "@/lib/analytics";

export function PhoneLink({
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
      href={`tel:${PHONE_TEL}`}
      onClick={() => trackPhoneClick(source)}
      className={className}
    >
      {children ?? `Call: ${PHONE_DISPLAY}`}
    </a>
  );
}
