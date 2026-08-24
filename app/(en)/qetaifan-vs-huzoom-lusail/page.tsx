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

const TITLE = "Qetaifan Island North vs. Huzoom Lusail – Waterfront & Villa Plots Compared";
const DESCRIPTION =
  "Compare Qetaifan Island North waterfront villa plots against Huzoom Lusail inland freehold land — pricing, plot sizes and zoning side by side.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/qetaifan-vs-huzoom-lusail/", languages: hreflangLanguages("/qetaifan-vs-huzoom-lusail/") },
};

const faqs = [
  {
    question: "Which location has better long-term appreciation potential?",
    answer:
      "Both are within Qatar's active freehold growth corridor; appreciation depends on plot-specific factors like location, phase timing and broader market conditions. The comparison report includes historical positioning for both to support your own assessment.",
  },
  {
    question: "Are the ownership rules the same on Qetaifan Island North and Huzoom Lusail?",
    answer:
      "Both sit within Qatar's freehold framework, though specific zoning, height and design rules can differ by district. Confirm current rules for your chosen location with an advisor.",
  },
  {
    question: "Can I view plots in both locations in one visit?",
    answer:
      "Yes, viewings across both locations can typically be arranged together — mention this preference when you submit your enquiry.",
  },
  {
    question: "How do Lusail villa plot prices per sqm compare to waterfront land?",
    answer:
      "Inland Huzoom Lusail villa plots currently average QAR 4,700–5,200 per sqm. Waterfront land for sale in Lusail, including Qetaifan Island North, typically commands a premium over this range due to frontage and scarcity — the comparison report includes current indicative rates for both.",
  },
];

export default function QetaifanVsHuzoomLusailPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/qetaifan-vs-huzoom-lusail/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Qetaifan vs. Huzoom Lusail", href: "/qetaifan-vs-huzoom-lusail/" }]} />

      <PageHero
        eyebrow="Location Comparison"
        title="Qetaifan Island North or Huzoom Lusail? Compare Qatar's Two Premium Villa Zones"
        subtitle="Waterfront island living versus established inland freehold value — a side-by-side comparison for buyers choosing where their villa plot should sit."
        bullets={[
          "Huzoom Lusail plots from 400–800+ sqm",
          "B+G+1+P zoning flexibility inland",
          "Established MoJ freehold registration",
          "Two distinct investment theses compared",
        ]}
        ctaLabel="Compare Both Locations"
        heroImage={HERO_IMAGES.landForSale}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Huzoom Lusail plots from 400–800+ sqm",
                body: "at QAR 4,700–5,200/sqm — significantly more buildable land per riyal than island-front alternatives.",
              },
              {
                lead: "B+G+1+P zoning available inland",
                body: "giving more design flexibility than many waterfront height and setback restrictions allow.",
              },
              {
                lead: "Established freehold registration process",
                body: "through the Ministry of Justice, with title precedent already set in Huzoom Lusail.",
              },
              {
                lead: "Two distinct investment theses",
                body: "— island scarcity and lifestyle premium versus inland space and entry-price efficiency.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="Residency Eligibility Applies to Both">
            <p>
              Both Qetaifan Island North and Huzoom Lusail sit within
              Qatar&apos;s freehold framework, so ownership at either
              location can be assessed against the same
              residency-by-investment thresholds — QAR 730,000 for a
              renewable permit, QAR 3,650,000+ for permanent residency
              consideration, subject to eligibility and approval. The
              comparison below is for planning purposes; verify current
              pricing and eligibility for each district independently.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Get the Qetaifan vs. Huzoom Comparison Report"
        description="Full comparison PDF — pricing, plot sizes and zoning for both locations — sent instantly to your WhatsApp."
        location="qetaifan_vs_huzoom_below_content"
        formHeading="Get the Qetaifan vs. Huzoom Comparison Report"
        valueTrigger="Full comparison PDF — pricing, plot sizes and zoning for both locations — sent instantly to your WhatsApp."
        ctaLabel="Compare Both Locations"
      />

      <ClosingCTA
        text="Waterfront plots on Qetaifan Island North are limited by definition — there's only so much coastline. See what's currently available on both sides before deciding."
        ctaLabel="Request Both Location Sheets"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
