import { JsonLd } from "../JsonLd";
import { LUSAIL_GEO, PHONE_TEL, SITE_NAME, SITE_URL } from "@/lib/constants";

export function SiteSchemaAr() {
  const realEstateAgent = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: SITE_NAME,
    url: `${SITE_URL}/ar/`,
    image: `${SITE_URL}/images/og/og-default-ar.webp`,
    telephone: PHONE_TEL,
    inLanguage: "ar",
    areaServed: {
      "@type": "Place",
      name: "اللوسيل، قطر",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "اللوسيل",
      addressCountry: "QA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: LUSAIL_GEO.latitude,
      longitude: LUSAIL_GEO.longitude,
    },
    description:
      "بوابة معلومات واستشارات عقارية مستقلة لمشتري الأراضي في Huzoom Lusail واللوسيل، قطر.",
  };

  const place = {
    "@context": "https://schema.org",
    "@type": "Place",
    name: "Huzoom Lusail، اللوسيل، قطر",
    geo: {
      "@type": "GeoCoordinates",
      latitude: LUSAIL_GEO.latitude,
      longitude: LUSAIL_GEO.longitude,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "اللوسيل",
      addressCountry: "QA",
    },
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: `${SITE_URL}/ar/`,
    inLanguage: "ar",
  };

  return (
    <>
      <JsonLd data={realEstateAgent} />
      <JsonLd data={place} />
      <JsonLd data={website} />
    </>
  );
}
