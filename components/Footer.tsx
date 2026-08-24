import Link from "next/link";
import {
  CAMPAIGN_LINKS,
  DISCLAIMER_TEXT,
  FOOTER_LICENSE_TEXT,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-charcoal text-cream">
      <div className="mx-auto max-w-6xl px-4 pt-12 pb-28 sm:px-6 md:pb-12">
        <div className="grid gap-10 sm:grid-cols-[1fr_2fr_1fr]">
          <div>
            <span className="text-lg font-bold tracking-tight">
              HUZOOM<span className="text-gold">LANDS</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed text-cream/70">
              Independent real estate information and advisory portal for
              land buyers in Huzoom Lusail and Lusail, Qatar.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
              Explore
            </h3>
            <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {[...NAV_LINKS, ...CAMPAIGN_LINKS].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-cream/70 hover:text-cream"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">
              Contact
            </h3>
            <p className="mt-3 text-sm text-cream/70">
              <a href={`tel:${PHONE_TEL}`} className="hover:text-cream">
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="mt-1 text-sm text-cream/70">Lusail, Qatar</p>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-6 space-y-3">
          <p className="text-xs leading-relaxed text-cream/60">
            {FOOTER_LICENSE_TEXT}
          </p>
          <p className="text-xs leading-relaxed text-cream/50">
            {DISCLAIMER_TEXT}
          </p>
          <p className="text-xs text-cream/40">
            &copy; {new Date().getFullYear()} Huzoom Lands (huzoomlands.com).
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
