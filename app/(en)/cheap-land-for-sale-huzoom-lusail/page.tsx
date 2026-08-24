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

const TITLE = "Cheap Land for Sale in Huzoom Lusail – Affordable Freehold Plots";
const DESCRIPTION =
  "Cheap land for sale in Huzoom Lusail — the most affordable freehold plots, starting from QAR 1.9M for a 400 sqm standard plot at ~QAR 4,700/sqm.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/cheap-land-for-sale-huzoom-lusail/", languages: hreflangLanguages("/cheap-land-for-sale-huzoom-lusail/") },
};

const faqs = [
  {
    question: "Is cheap land in Huzoom Lusail lower quality or riskier to buy?",
    answer:
      "No. Every plot, regardless of price, carries the same 100% freehold status, B+G+1+P zoning and Ministry of Justice title registration. Lower-priced plots are simply smaller, standard-location units (e.g. 400 sqm middle plots) rather than premium corner or park-attached positions — not a reduction in legal protection.",
  },
  {
    question: "What is the cheapest plot size available in Huzoom Lusail?",
    answer:
      "The most affordable current option is a 400 sqm Standard Middle Plot (Phase 1 & 2), priced at roughly QAR 1,900,000 – 2,100,000, or around QAR 4,750 – 5,250 per sqm. This is generally the lowest entry point into freehold land ownership in Huzoom Lusail.",
  },
  {
    question: "Are there hidden costs with lower-priced plots?",
    answer:
      "No — per-sqm pricing is transparent across all size bands, and the same registration and transfer process applies regardless of plot price. Standard transaction costs (Ministry of Justice registration, any applicable fees) apply equally; your advisor will confirm the full breakdown before you commit.",
  },
  {
    question: "Can I get a payment plan on a cheaper plot?",
    answer:
      "Some resale listings across all size bands, including entry-level plots, offer structured plans such as 60:40 or post-handover terms. Availability varies by listing — ask your advisor for current options on the plot size you're considering.",
  },
];

export default function CheapLandForSaleHuzoomLusailPage() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/cheap-land-for-sale-huzoom-lusail/"
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Cheap Land for Sale", href: "/cheap-land-for-sale-huzoom-lusail/" },
        ]}
      />

      <PageHero
        eyebrow="Most Affordable Plots · Huzoom Lusail"
        title="Cheap Land for Sale in Huzoom Lusail"
        subtitle="The most affordable freehold plots currently available in Huzoom Lusail — starting from QAR 1.9M for a 400 sqm standard plot, with transparent per-sqm pricing and no hidden costs."
        bullets={[
          "Entry-level plots from QAR 1.9M",
          "400 sqm standard plots — the lowest-cost option",
          "Transparent per-sqm rates, no inflated pricing",
          "100% freehold — same ownership rights as premium plots",
        ]}
        ctaLabel="See the Most Affordable Plots"
        heroImage={HERO_IMAGES.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          Cheapest Plots First: Full Price List
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          Every currently listed plot size in Huzoom Lusail, from the most
          affordable 400 sqm standard plot up to the largest villa lots — so
          you can see exactly where the lowest entry points sit. For the
          full picture beyond price, see our complete overview of{" "}
          <Link href="/" className="font-semibold text-charcoal underline decoration-gold decoration-2 underline-offset-2 hover:text-gold">
            land for sale in Huzoom Lusail
          </Link>
          .
        </p>
        <div className="mt-8">
          <PricingTable />
        </div>
      </section>

      <LeadFormSection
        title="Get the Cheapest Available Plots List"
        description="Sent instantly to your WhatsApp — the current lowest-priced plots in Huzoom Lusail, ranked from cheapest to most expensive."
        location="cheap_land_below_pricing"
        formHeading="Get the Cheapest Available Plots List"
        valueTrigger="Sent instantly to your WhatsApp — the current lowest-priced plots in Huzoom Lusail, ranked from cheapest to most expensive."
        ctaLabel="See the Most Affordable Plots"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            Core Value Propositions
          </h2>
          <div className="mt-8 max-w-3xl">
            <ValueProps
              items={[
                {
                  lead: "Lowest entry point in Huzoom Lusail",
                  body: "400 sqm standard middle plots from QAR 1,900,000 — the most accessible freehold option currently available.",
                },
                {
                  lead: "No compromise on ownership rights",
                  body: "affordable plots carry the same 100% freehold title and B+G+1+P zoning as premium corner plots.",
                },
                {
                  lead: "Transparent per-sqm pricing",
                  body: "QAR 4,700–5,200/sqm across all size bands, so you always know exactly what you're paying for.",
                },
                {
                  lead: "Same Ministry of Justice registration",
                  body: "budget-friendly plots are registered through the same official title transfer process as every other plot in Huzoom Lusail.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <LegalCallout title="Affordable Doesn't Mean Unverified">
          <p>
            Even at the lower end of the price range, every plot is subject
            to the same freehold verification, zoning confirmation and
            Ministry of Justice registration process as premium inventory.
            &quot;Cheap&quot; pricing here reflects genuine entry-level plot
            sizes and standard locations — not reduced legal protection or
            undisclosed costs. Investment at this level can still be
            assessed against Qatar&apos;s residency-by-investment
            thresholds — QAR 730,000 for a renewable residency permit, QAR
            3,650,000+ for permanent residency consideration, subject to
            eligibility and government approval. Confirm current pricing
            and eligibility with a licensed advisor before purchasing.
          </p>
        </LegalCallout>
      </section>

      <ClosingCTA
        text="Affordable plots are also the first to sell — entry-level 400 sqm inventory typically moves faster than premium corner lots. Get today's cheapest available list before it updates."
        ctaLabel="Get Today's Cheapest Plots"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
