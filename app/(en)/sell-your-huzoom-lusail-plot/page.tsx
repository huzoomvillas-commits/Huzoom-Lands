import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { ValueProps } from "@/components/ValueProps";
import { LegalCallout } from "@/components/LegalCallout";
import { ClosingCTA } from "@/components/ClosingCTA";
import { LeadFormSection } from "@/components/LeadFormSection";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Sell Your Huzoom Land Plot – Free Property Valuation for Owners";
const DESCRIPTION =
  "Get a free, data-backed valuation for your Huzoom Lusail land plot based on current per-sqm market rates, before you list, price or negotiate a resale.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/sell-your-huzoom-lusail-plot/", languages: hreflangLanguages("/sell-your-huzoom-lusail-plot/") },
};

const faqs = [
  {
    question: "Is the valuation free and without obligation?",
    answer:
      "Yes — the valuation is provided free of charge and carries no obligation to list or sell through Huzoom Lands.",
  },
  {
    question: "What information do you need to value my plot?",
    answer:
      "Your plot's size, phase, and general location (e.g. corner, main street, park-attached) are typically enough for an initial valuation; supporting documents may be requested for a more precise figure.",
  },
  {
    question: "How is my plot marketed to buyers?",
    answer:
      "With your permission, matching plots can be introduced directly to our active list of vetted foreign and HNWI buyers, without a public listing, if you prefer a discreet sale.",
  },
];

export default function SellYourHuzoomPlotPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/sell-your-huzoom-lusail-plot/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Sell Your Plot", href: "/sell-your-huzoom-lusail-plot/" }]} />

      <PageHero
        eyebrow="For Plot Owners"
        title="What Is Your Huzoom Lusail Plot Worth Today?"
        subtitle="Get a current, data-backed valuation based on live per-sqm rates across Huzoom Lusail — before you list, price or negotiate a resale."
        bullets={[
          "Valued against live market comparables",
          "Location-adjusted for corner, park, main street",
          "B+G+1+P zoning status confirmed",
          "Optional direct-to-buyer introduction",
        ]}
        ctaLabel="Get My Free Valuation"
        heroImage={HERO_IMAGES.landForSale}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Live comparables, not guesswork",
                body: "— valued against current QAR 4,700–5,200/sqm market rates for your plot's exact size band.",
              },
              {
                lead: "Location-adjusted pricing",
                body: "that accounts for corner, park-attached, main-street or standard middle-plot positioning.",
              },
              {
                lead: "Confirmed B+G+1+P zoning status",
                body: "included in your valuation pack, since verified build rights affect resale price.",
              },
              {
                lead: "Direct-to-buyer marketing option",
                body: "reaching our active list of vetted foreign and HNWI buyers without a public listing.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="Your Buyer Pool Includes Residency-Motivated Investors">
            <p>
              A meaningful share of current Huzoom Lusail demand comes from
              foreign buyers purchasing specifically to meet Qatar&apos;s
              residency-by-investment thresholds — QAR 730,000 for a
              renewable permit and QAR 3,650,000+ for permanent residency
              consideration, subject to eligibility and approval. Pricing
              your plot with this buyer motivation in mind can support a
              stronger, faster sale. As with any transfer, the sale is
              finalised through Ministry of Justice title registration —
              we recommend confirming current transfer requirements with a
              licensed advisor.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Request a Free Plot Valuation"
        description="A comparable-sales valuation sent to your WhatsApp within 24 hours, based on your plot's size, phase and location."
        location="sell_your_plot_below_content"
        formHeading="Request a Free Plot Valuation"
        valueTrigger="A comparable-sales valuation sent to your WhatsApp within 24 hours, based on your plot's size, phase and location."
        ctaLabel="Get My Free Valuation"
      />

      <ClosingCTA
        text="Plot values shift with every new phase release and resale. Get a valuation that reflects this month's market, not last year's brochure price."
        ctaLabel="Get My Plot Valued Now"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
