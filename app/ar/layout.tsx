import type { Metadata, Viewport } from "next";
import { Cairo, Tajawal } from "next/font/google";
import "../globals.css";
import { HeaderAr } from "@/components/ar/HeaderAr";
import { FooterAr } from "@/components/ar/FooterAr";
import { StickyMobileCTAAr } from "@/components/ar/StickyMobileCTAAr";
import { FloatingWhatsappAr } from "@/components/ar/FloatingWhatsappAr";
import { PreFooterLeadSectionAr } from "@/components/ar/PreFooterLeadSectionAr";
import { SiteSchemaAr } from "@/components/ar/SiteSchemaAr";
import {
  GoogleTagManagerNoScript,
  GoogleTagManagerScript,
} from "@/components/GoogleTagManager";
import { SITE_URL, GOOGLE_SITE_VERIFICATION } from "@/lib/constants";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic", "latin"],
  display: "swap",
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "أرض للبيع في Huzoom Lusail، قطر | هزوم لاندز",
    template: "%s | هزوم لاندز",
  },
  description:
    "بوابة استشارية مستقلة لبيع الأراضي والقطع في Huzoom Lusail واللوسيل، قطر. قارن مساحات القطع السكنية والتجارية والأسعار وتفاصيل الاستثمار بالتملّك الحر.",
  robots: { index: true, follow: true },
  ...(GOOGLE_SITE_VERIFICATION
    ? { verification: { google: GOOGLE_SITE_VERIFICATION } }
    : {}),
  openGraph: {
    type: "website",
    siteName: "Huzoom Lands",
    url: `${SITE_URL}/ar/`,
    locale: "ar_QA",
    title: "أرض للبيع في Huzoom Lusail، قطر | هزوم لاندز",
    description:
      "بوابة استشارية مستقلة لبيع الأراضي والقطع في Huzoom Lusail واللوسيل، قطر.",
    images: [
      {
        url: "/images/og/og-default-ar.webp",
        width: 1200,
        height: 630,
        alt: "هزوم لاندز — أرض للبيع في Huzoom Lusail، قطر",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أرض للبيع في Huzoom Lusail، قطر | هزوم لاندز",
    description:
      "بوابة استشارية مستقلة لبيع الأراضي والقطع في Huzoom Lusail واللوسيل، قطر.",
    images: ["/images/og/og-default-ar.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a1a1a",
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${cairo.variable} ${tajawal.variable} h-full antialiased`}
    >
      <head>
        <SiteSchemaAr />
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body className="flex min-h-full flex-col bg-cream text-charcoal">
        <GoogleTagManagerScript />
        <GoogleTagManagerNoScript />

        <HeaderAr />
        <main className="flex-1 pb-16 md:pb-0">{children}</main>
        <PreFooterLeadSectionAr />
        <FooterAr />

        <StickyMobileCTAAr />
        <FloatingWhatsappAr />
      </body>
    </html>
  );
}
