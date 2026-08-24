"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileNavToggleAr } from "./MobileNavToggleAr";
import { PhoneLink } from "../PhoneLink";
import { WhatsappLinkAr } from "./WhatsappLinkAr";
import { PhoneIcon, WhatsAppIcon, GlobeIcon } from "../icons";
import { HEADER_NAV_LINKS_AR } from "@/lib/ar";
import { toEnglishPath } from "@/lib/hreflang";

export function HeaderAr() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const englishHref = toEnglishPath(pathname ?? "/ar/");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`border-b bg-cream/95 backdrop-blur transition-shadow duration-300 ${
          scrolled ? "border-gold/30 shadow-md shadow-charcoal/5" : "border-gold/15"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          <Link href="/ar/" className="group shrink-0">
            <span
              dir="ltr"
              className="block text-xl leading-none font-bold tracking-tight text-charcoal sm:text-2xl"
            >
              HUZOOM<span className="text-gold">LANDS</span>
              <span className="align-top text-[10px] font-normal text-charcoal/45">
                .COM
              </span>
            </span>
            <span className="mt-1 hidden text-[11px] font-semibold tracking-wide text-charcoal/40 sm:block">
              استشارات التملّك الحر للأراضي في قطر
            </span>
            <span className="mt-1 block h-px w-0 bg-gold transition-all duration-300 ease-out group-hover:w-full" />
          </Link>

          <div className="hidden shrink-0 items-center gap-6 xl:flex">
            <nav className="flex items-center gap-6">
              {HEADER_NAV_LINKS_AR.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="whitespace-nowrap text-sm font-medium text-charcoal/80 transition-colors hover:text-gold"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <span aria-hidden className="h-5 w-px bg-charcoal/15" />
            <PhoneLink
              source="header_ar"
              className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-charcoal transition-colors hover:text-gold"
            >
              <PhoneIcon className="h-4 w-4" />
              اتصل بنا
            </PhoneLink>
          </div>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link
              href={englishHref}
              lang="en"
              hrefLang="en"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-charcoal/15 px-3 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-gold/60 hover:text-gold"
            >
              <GlobeIcon className="h-4 w-4" />
              English
            </Link>
            <WhatsappLinkAr
              source="header_ar"
              className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-gold px-4 py-2 text-sm font-bold text-charcoal transition-all duration-200 hover:scale-[1.04] hover:opacity-90 active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              واتساب
            </WhatsappLinkAr>
          </div>

          <MobileNavToggleAr />
        </div>
      </div>
    </header>
  );
}
