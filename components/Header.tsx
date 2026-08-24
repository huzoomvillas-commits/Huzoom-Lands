"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MobileNavToggle } from "./MobileNavToggle";
import { PhoneLink } from "./PhoneLink";
import { WhatsappLink } from "./WhatsappLink";
import { PhoneIcon, WhatsAppIcon, GlobeIcon } from "./icons";
import { HEADER_NAV_LINKS } from "@/lib/constants";
import { toArabicPath } from "@/lib/hreflang";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const arabicHref = toArabicPath(pathname ?? "/");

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
          <Link href="/" className="group shrink-0">
            <span className="block text-xl leading-none font-bold tracking-tight text-charcoal sm:text-2xl">
              HUZOOM<span className="text-gold">LANDS</span>
              <span className="align-top text-[10px] font-normal text-charcoal/45">
                .COM
              </span>
            </span>
            <span className="mt-1 hidden text-[10px] font-semibold tracking-[0.2em] text-charcoal/40 uppercase sm:block">
              Qatar Freehold Land Advisory
            </span>
            <span className="mt-1 block h-px w-0 bg-gold transition-all duration-300 ease-out group-hover:w-full" />
          </Link>

          <div className="hidden shrink-0 items-center gap-6 xl:flex">
            <nav className="flex items-center gap-6">
              {HEADER_NAV_LINKS.map((link) => (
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
              source="header"
              className="flex items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-charcoal transition-colors hover:text-gold"
            >
              <PhoneIcon className="h-4 w-4" />
              Call Us
            </PhoneLink>
          </div>

          <div className="hidden shrink-0 items-center gap-3 md:flex">
            <Link
              href={arabicHref}
              lang="ar"
              hrefLang="ar"
              className="flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-charcoal/15 px-3 py-2 text-sm font-semibold text-charcoal transition-colors hover:border-gold/60 hover:text-gold"
            >
              <GlobeIcon className="h-4 w-4" />
              العربية
            </Link>
            <WhatsappLink
              source="header"
              className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-gold px-4 py-2 text-sm font-bold text-charcoal transition-all duration-200 hover:scale-[1.04] hover:opacity-90 active:scale-[0.97]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </WhatsappLink>
          </div>

          <MobileNavToggle />
        </div>
      </div>
    </header>
  );
}
