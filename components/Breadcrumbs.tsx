import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { SITE_URL } from "@/lib/constants";

export function Breadcrumbs({
  items,
}: {
  items: { label: string; href: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.label,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-6xl px-4 py-3 text-xs text-charcoal/60 sm:px-6"
    >
      <JsonLd data={schema} />
      <ol className="flex flex-wrap items-center gap-1">
        {items.map((item, i) => (
          <li key={item.href} className="flex items-center gap-1">
            {i > 0 && <span className="text-charcoal/30">/</span>}
            {i === items.length - 1 ? (
              <span className="text-charcoal/80">{item.label}</span>
            ) : (
              <Link href={item.href} className="hover:text-gold">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
