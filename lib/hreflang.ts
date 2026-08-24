import { SITE_URL } from "./constants";

/**
 * Given an English canonical path (e.g. "/" or "/huzoom-lusail/"), returns
 * the reciprocal hreflang map shared by both the English page and its
 * Arabic counterpart under /ar/.
 */
export function hreflangLanguages(enPath: string) {
  const enUrl = `${SITE_URL}${enPath}`;
  const arPath = toArabicPath(enPath);
  const arUrl = `${SITE_URL}${arPath}`;
  return {
    en: enUrl,
    ar: arUrl,
    "x-default": enUrl,
  };
}

/** English path (e.g. "/" or "/huzoom-lusail/") -> its /ar/ counterpart. */
export function toArabicPath(enPath: string): string {
  return enPath === "/" ? "/ar/" : `/ar${enPath}`;
}

/**
 * Current /ar/... pathname (from usePathname(), e.g. "/ar/" or
 * "/ar/huzoom-lusail/") -> its English counterpart. Used by the language
 * switcher in the Arabic header, so it always links to the same page the
 * visitor is currently on, not just the homepage.
 */
export function toEnglishPath(arPathname: string): string {
  const stripped = arPathname.replace(/^\/ar/, "");
  return stripped === "" ? "/" : stripped;
}
