import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { ValueProps } from "@/components/ValueProps";
import { LegalCallout } from "@/components/LegalCallout";
import { ClosingCTA } from "@/components/ClosingCTA";
import { PricingTable } from "@/components/PricingTable";
import { LeadFormSection } from "@/components/LeadFormSection";
import Link from "next/link";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Land for Sale in Huzoom Lusail – Live Plot Inventory & Price List";
const DESCRIPTION =
  "Land for sale in Huzoom Lusail, Qatar — live freehold plot inventory from 400 to 800+ sqm at QAR 4,700–5,200/sqm, updated availability for foreign and expat buyers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/huzoom-lusail-price-list/", languages: hreflangLanguages("/huzoom-lusail-price-list/") },
};

const faqs = [
  {
    question: "Is this price list official from the developer?",
    answer:
      "No. Huzoom Lands is an independent advisory portal, not an official developer or government platform. This price list reflects independently compiled market data and is provided for buyer enquiry and educational purposes only — always confirm final pricing directly through a licensed advisor before transacting.",
  },
  {
    question: "How often is the inventory list updated?",
    answer:
      "Plot availability and pricing are reviewed regularly as market conditions change. Submit an enquiry for the current list rather than relying on a previously downloaded or cached version.",
  },
  {
    question: "Can I reserve a specific plot from this list?",
    answer:
      "Yes — once you've reviewed the list, an advisor can confirm live availability for your preferred plot and walk you through the reservation and Ministry of Justice title transfer process.",
  },
  {
    question: "How does this compare to the developer's price per sq ft?",
    answer:
      "This list is presented per square metre (sqm), the standard unit for Huzoom Lusail plots, rather than per square foot. If you're comparing against a developer price per sq ft quote, ask your advisor to convert both figures to the same unit before comparing.",
  },
];

export default function HuzoomLusailPriceListPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/huzoom-lusail-price-list/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Price List", href: "/huzoom-lusail-price-list/" }]} />

      <PageHero
        eyebrow="Land for Sale · Huzoom Lusail"
        title="Land for Sale in Huzoom Lusail — Live Plot Inventory & Official Price List"
        subtitle="Freehold land for sale in Huzoom Lusail: 400 to 800+ sqm residential plots across Phase 1 and Phase 2, priced at QAR 4,700–5,200 per sqm — updated availability, not outdated brochure figures."
        bullets={[
          "Verified plot sizes, 400–800+ sqm",
          "Transparent per-sqm rates, QAR 4,700–5,200",
          "B+G+1+P villa zoning approved",
          "Title deed transfer through the Ministry of Justice",
        ]}
        ctaLabel="View Live Plot Inventory"
        heroImage={HERO_IMAGES.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Today&apos;s Plot Inventory</h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          Looking for the lowest price point specifically? See our dedicated{" "}
          <Link href="/cheap-land-for-sale-huzoom-lusail/" className="font-semibold text-charcoal underline decoration-gold decoration-2 underline-offset-2 hover:text-gold">
            cheap land for sale in Huzoom Lusail
          </Link>{" "}
          page for the most affordable plots first.
        </p>
        <div className="mt-8">
          <PricingTable />
        </div>
      </section>

      <LeadFormSection
        title="Get the Official Huzoom Lusail Price Sheet"
        description="Sent instantly to your WhatsApp — full plot map, phase-by-phase sizes and per-sqm rates, no waiting for a callback."
        location="price_list_below_pricing"
        formHeading="Get the Official Huzoom Lusail Price Sheet"
        valueTrigger="Sent instantly to your WhatsApp — full plot map, phase-by-phase sizes and per-sqm rates, no waiting for a callback."
        ctaLabel="View Live Plot Inventory"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
          <div className="mt-8 max-w-3xl">
            <ValueProps
              items={[
                {
                  lead: "Verified plot sizes, 400–800+ sqm",
                  body: "across Standard, Corner, Garden and Main Street locations, each mapped to its own phase.",
                },
                {
                  lead: "Transparent per-sqm rates, QAR 4,700–5,200",
                  body: '— no inflated "starting from" pricing, every figure tied to an actual plot on the map.',
                },
                {
                  lead: "B+G+1+P villa zoning",
                  body: "approved for private residential construction — build to your own design within the permitted envelope.",
                },
                {
                  lead: "Title deed transfer through the Ministry of Justice",
                  body: "— ownership registered directly in your name, not held via a corporate structure.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <LegalCallout title="Freehold Ownership + Residency Potential">
          <p>
            Huzoom Lusail sits inside Qatar&apos;s designated freehold zones, open
            to 100% foreign ownership. Investment at or above QAR 730,000 can
            qualify the owner for a renewable residency permit, and QAR
            3,650,000+ can be assessed for permanent residency — both subject
            to eligibility review and approval by the relevant Qatari
            authority. Confirm current thresholds and eligibility with a
            licensed advisor before purchase.
          </p>
        </LegalCallout>
      </section>

      <ClosingCTA
        text="Prime corner and park-facing plots move first — most sell before they reach the general market. Request today's inventory before this week's allocation closes."
        ctaLabel="Request Today's Available Plots"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
