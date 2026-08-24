"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS_AR, PHONE_DISPLAY, PHONE_TEL } from "@/lib/ar";
import { trackPhoneClick } from "@/lib/analytics";
import { toEnglishPath } from "@/lib/hreflang";
import { GlobeIcon } from "../icons";

export function MobileNavToggleAr() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const englishHref = toEnglishPath(pathname ?? "/ar/");

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-charcoal/20 transition-colors hover:border-charcoal/40"
      >
        <span
          className={`block h-0.5 w-5 bg-charcoal transition-transform ${
            open ? "translate-y-2 rotate-45" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-5 bg-charcoal transition-opacity ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-5 bg-charcoal transition-transform ${
            open ? "-translate-y-2 -rotate-45" : ""
          }`}
        />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 border-t border-charcoal/10 bg-cream shadow-lg">
          <nav className="flex flex-col px-4 py-2">
            {NAV_LINKS_AR.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-charcoal/10 py-3 text-sm font-medium text-charcoal"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={englishHref}
              lang="en"
              hrefLang="en"
              onClick={() => setOpen(false)}
              className="flex items-center gap-1.5 border-b border-charcoal/10 py-3 text-sm font-medium text-charcoal"
            >
              <GlobeIcon className="h-4 w-4" />
              English
            </Link>
            <a
              href={`tel:${PHONE_TEL}`}
              onClick={() => trackPhoneClick("mobile_menu")}
              className="py-3 text-sm font-semibold text-gold"
            >
              اتصل بمستشار العقارات: {PHONE_DISPLAY}
            </a>
          </nav>
        </div>
      )}
    </div>
  );
}
