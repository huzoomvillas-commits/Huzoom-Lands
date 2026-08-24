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

const TITLE = "Qatar Property Residency by Investment – QAR 730K & QAR 3.65M Tiers";
const DESCRIPTION =
  "How Qatar's residency-by-investment tiers work: a renewable residency permit from QAR 730,000, and permanent residency consideration from QAR 3,650,000.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/qatar-residency-by-investment/", languages: hreflangLanguages("/qatar-residency-by-investment/") },
};

const faqs = [
  {
    question: "Is permanent residency guaranteed at the QAR 3.65M threshold?",
    answer:
      "No. Reaching the QAR 3,650,000+ threshold makes an application eligible for consideration; permanent residency remains discretionary, quota-limited, and subject to case-by-case government approval.",
  },
  {
    question: "Can multiple smaller plots be combined to reach a residency threshold?",
    answer:
      "This depends on current program rules, which can change. Confirm whether combined property holdings count toward a single threshold with a licensed advisor before purchasing with this goal in mind.",
  },
  {
    question: "Does the residency permit cover my family?",
    answer:
      "Family inclusion rules vary by residency program and are set by the relevant Qatari authority. Confirm current family/dependent provisions directly with a licensed immigration advisor.",
  },
];

export default function QatarResidencyByInvestmentPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/qatar-residency-by-investment/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Residency by Investment", href: "/qatar-residency-by-investment/" }]} />

      <PageHero
        eyebrow="Residency by Investment"
        title="Own Land in Qatar, Qualify for Residency — Two Investment Tiers Explained"
        subtitle="From a renewable residency permit at QAR 730,000 to permanent residency consideration at QAR 3,650,000 — how real estate investment and Qatari residency actually connect."
        bullets={[
          "Two clear thresholds: QAR 730,000 and QAR 3,650,000+",
          "Freehold land, not a fund or bond",
          "Plots from 400–800+ sqm to size your investment",
          "B+G+1+P zoning and MoJ-registered title",
        ]}
        ctaLabel="See Which Tier Fits Me"
        heroImage={HERO_IMAGES.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Two clear thresholds",
                body: "— QAR 730,000 for a renewable residency permit, QAR 3,650,000+ assessed for permanent residency.",
              },
              {
                lead: "100% foreign ownership on freehold land",
                body: "— your investment is a titled plot you can build on, hold, or sell, not a passive paper instrument or minority shareholding.",
              },
              {
                lead: "Plots from 400–800+ sqm",
                body: "at QAR 4,700–5,200 per sqm let you size the investment precisely to the residency tier you're targeting.",
              },
              {
                lead: "B+G+1+P zoning and MoJ-registered title",
                body: "give the investment real, usable substance behind the residency application.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="How the Two Tiers Differ">
            <p>
              The QAR 730,000 tier is generally understood to support a
              renewable residency permit tied to continued property
              ownership. The QAR 3,650,000+ tier can be submitted for
              permanent residency consideration, which is discretionary,
              quota-limited, and assessed case-by-case by the relevant
              Qatari authority — it is not an automatic entitlement.
              Criteria, quotas and required documentation can change. This
              is general information only; confirm your personal
              eligibility with a licensed immigration or real estate
              advisor before purchasing on the basis of a residency
              outcome.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Get the Residency-by-Investment Comparison Sheet"
        description="Instant WhatsApp delivery of the tier comparison PDF, plus matching Huzoom Lusail plots at each investment level."
        location="residency_by_investment_below_content"
        formHeading="Get the Residency-by-Investment Comparison Sheet"
        valueTrigger="Instant WhatsApp delivery of the tier comparison PDF, plus matching Huzoom Lusail plots at each investment level."
        ctaLabel="See Which Tier Fits Me"
      />

      <ClosingCTA
        text="Residency rules are reviewed periodically — the plot that qualifies today may sit in a different bracket once thresholds are next revised. Lock in your eligibility conversation now."
        ctaLabel="Start My Residency Assessment"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
