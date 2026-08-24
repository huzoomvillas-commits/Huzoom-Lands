import type { MetadataRoute } from "next";
import { CAMPAIGN_LINKS, SITE_URL } from "@/lib/constants";
import { hreflangLanguages } from "@/lib/hreflang";

export default function sitemap(): MetadataRoute.Sitemap {
  const hubPaths = [
    "/",
    "/huzoom-lusail/",
    "/land-for-sale-lusail/",
    "/plots-for-sale-lusail/",
    "/lusail-land-investment/",
  ];
  const campaignPaths = CAMPAIGN_LINKS.map((link) => link.href);

  function entriesFor(paths: string[], priorityFor: (path: string) => number) {
    const entries: MetadataRoute.Sitemap = [];
    for (const path of paths) {
      const languages = hreflangLanguages(path);
      const arPath = path === "/" ? "/ar/" : `/ar${path}`;
      const priority = priorityFor(path);

      entries.push({
        url: `${SITE_URL}${path}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority,
        alternates: { languages },
      });
      entries.push({
        url: `${SITE_URL}${arPath}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority,
        alternates: { languages },
      });
    }
    return entries;
  }

  return [
    ...entriesFor(hubPaths, (path) => (path === "/" ? 1 : 0.8)),
    ...entriesFor(campaignPaths, () => 0.6),
  ];
}
