import { JsonLd } from "./JsonLd";
import { LUSAIL_GEO, PHONE_TEL, SITE_NAME, SITE_URL } from "@/lib/constants";

export function SiteSchema() {
  const realEstateAgent = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/images/og/og-default.webp`,
    telephone: PHONE_TEL,
    areaServed: {
      "@type": "Place",
      name: "Lusail, Qatar",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lusail",
      addressCountry: "QA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LUSAIL_GEO.latitude,
      longitude: LUSAIL_GEO.longitude,
    },
    description:
      "Independent real estate information and advisory portal for land buyers in Huzoom Lusail and Lusail, Qatar.",
  };

  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Huzoom Lusail, Qatar",
    geo: {
      "@type": "GeoCoordinates",
      latitude: LUSAIL_GEO.latitude,
      longitude: LUSAIL_GEO.longitude,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lusail",
      addressCountry: "QA",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
  };

  return (
    <>
      <JsonLd data={realEstateAgent} />
      <JsonLd data={place} />
      <JsonLd data={website} />
    </>
  );
}
