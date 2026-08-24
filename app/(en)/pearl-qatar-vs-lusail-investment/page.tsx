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

const TITLE = "The Pearl Qatar vs. Lusail Land Plots – Comparative Investment Analysis";
const DESCRIPTION =
  "Entry price, land availability and growth trajectory compared — The Pearl Qatar's built-out freehold market versus Lusail's still-maturing land plots.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pearl-qatar-vs-lusail-investment/", languages: hreflangLanguages("/pearl-qatar-vs-lusail-investment/") },
};

const faqs = [
  {
    question: "Which market has historically delivered stronger ROI, The Pearl or Lusail?",
    answer:
      "Both markets have distinct trajectories — The Pearl as an established, largely built-out market, and Lusail (including Huzoom Lusail) as an actively developing one. The full report compares available data points for both; past performance doesn't guarantee future results.",
  },
  {
    question: "Is land actually available on The Pearl, or only built units?",
    answer:
      "The Pearl's land supply is largely built out, with freehold stock concentrated in apartments and townhouses; Lusail, including Huzoom Lusail, currently has standalone land plots available.",
  },
  {
    question: "Can I invest in both markets to diversify?",
    answer:
      "Yes, there is no restriction preventing ownership across multiple freehold zones, subject to each purchase independently meeting applicable eligibility and registration requirements.",
  },
];

export default function PearlQatarVsLusailInvestmentPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/pearl-qatar-vs-lusail-investment/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Pearl vs. Lusail", href: "/pearl-qatar-vs-lusail-investment/" }]} />

      <PageHero
        eyebrow="Investment Analysis"
        title="The Pearl Qatar or Lusail? A Data-Led Look at Qatar's Two Freehold Markets"
        subtitle="Entry price, land availability and growth trajectory compared — for investors choosing between an established island market and Lusail's still-maturing land plots."
        bullets={[
          "Land still available in Lusail, not The Pearl",
          "Lower entry point per plot in Lusail",
          "B+G+1+P freehold land vs. built-unit stock",
          "Identical MoJ title registration in both markets",
        ]}
        ctaLabel="Get the Full Comparison Report"
        heroImage={HERO_IMAGES.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Land still available in Lusail",
                body: "— Huzoom Lusail plots from 400–800+ sqm at QAR 4,700–5,200/sqm, versus a largely built-out Pearl with limited land parcels remaining.",
              },
              {
                lead: "Lower entry point per plot",
                body: "with Lusail land starting near QAR 1.9M versus typically higher comparable entry costs on The Pearl.",
              },
              {
                lead: "B+G+1+P freehold land ownership",
                body: "in Lusail, compared to The Pearl's predominantly built-unit (apartment/townhouse) freehold stock.",
              },
              {
                lead: "Ministry of Justice title registration",
                body: "applies identically to both markets, so ownership security isn't a differentiator — pricing and land availability are.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="Residency Thresholds Apply Across Both Markets">
            <p>
              Both The Pearl and Lusail sit within Qatar&apos;s freehold
              framework, so investment in either can be assessed against
              the same residency-by-investment thresholds — QAR 730,000
              for a renewable permit, QAR 3,650,000+ for permanent
              residency consideration, subject to eligibility and
              government approval. Because Lusail land is priced lower per
              plot, reaching a given threshold may require a different
              plot size or unit count than an equivalent Pearl purchase —
              the comparison report breaks this down. Verify current
              figures with a licensed advisor before deciding.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Get the Pearl vs. Lusail Investment Report"
        description="Full data comparison sent instantly to your WhatsApp — entry pricing, land availability and investment positioning for both markets."
        location="pearl_vs_lusail_below_content"
        formHeading="Get the Pearl vs. Lusail Investment Report"
        valueTrigger="Full data comparison sent instantly to your WhatsApp — entry pricing, land availability and investment positioning for both markets."
        ctaLabel="Get the Full Comparison Report"
      />

      <ClosingCTA
        text="Land inventory in Lusail is finite and selling in phases — unlike The Pearl's largely built-out supply, this is a closing window, not an ongoing one. See the full numbers before allocating capital."
        ctaLabel="Get the Investment Report"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
