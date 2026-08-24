import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyMobileCTA } from "@/components/StickyMobileCTA";
import { FloatingWhatsapp } from "@/components/FloatingWhatsapp";
import { PreFooterLeadSection } from "@/components/PreFooterLeadSection";
import { SiteSchema } from "@/components/SiteSchema";
import {
  GoogleTagManagerNoScript,
  GoogleTagManagerScript,
} from "@/components/GoogleTagManager";
import { SITE_URL, GOOGLE_SITE_VERIFICATION } from "@/lib/constants";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Land for Sale in Huzoom Lusail, Qatar | Huzoom Lands",
    template: "%s | Huzoom Lands",
  },
  description:
    "Independent advisory portal for land and plots for sale in Huzoom Lusail and Lusail, Qatar. Compare residential and commercial plot sizes, pricing and freehold investment details.",
  robots: { index: true, follow: true },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    type: "website",
    siteName: "Huzoom Lands",
    url: SITE_URL,
    title: "Land for Sale in Huzoom Lusail, Qatar | Huzoom Lands",
    description:
      "Independent advisory portal for land and plots for sale in Huzoom Lusail and Lusail, Qatar.",
    images: [
      {
        url: "/images/og/og-default.webp",
        width: 1200,
        height: 630,
        alt: "Huzoom Lands — Land for Sale in Huzoom Lusail, Qatar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Land for Sale in Huzoom Lusail, Qatar | Huzoom Lands",
    description:
      "Independent advisory portal for land and plots for sale in Huzoom Lusail and Lusail, Qatar.",
    images: ["/images/og/og-default.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1a1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <SiteSchema />
        {/* Scroll-reveal animations start elements at opacity-0 and rely on
            JS (IntersectionObserver) to reveal them. Without JS that opacity
            would never lift, so force full visibility whenever scripting is
            unavailable — content must never depend on JS to be seen. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-cream text-charcoal">
        <GoogleTagManagerScript />
        <GoogleTagManagerNoScript />

        <Header />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <PreFooterLeadSection />
        <Footer />

        <StickyMobileCTA />
        <FloatingWhatsapp />
      </body>
    </html>
  );
}
