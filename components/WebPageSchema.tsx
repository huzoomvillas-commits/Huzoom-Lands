import { JsonLd } from "./JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export function WebPageSchema({
  name,
  description,
  path,
  locale = "en",
}: {
  name: string;
  description: string;
  path: string;
  locale?: "en" | "ar";
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebPage",
        name,
        description,
        url: `${SITE_URL}${path}`,
        inLanguage: locale,
        isPartOf: {
          "@type": "WebSite",
          name: SITE_NAME,
          url: SITE_URL,
        },
      }}
    />
  );
}
