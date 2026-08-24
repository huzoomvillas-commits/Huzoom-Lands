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

const TITLE = "Qatar Villa Construction Cost per Sqm – Plot Price + Build Estimator";
const DESCRIPTION =
  "Qatar villa construction cost per sqm, combined with Huzoom Lusail plot pricing — a step-by-step land-plus-build estimate from a 400 sqm plot to a finished B+G+1+P home.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/huzoom-lusail-villa-build-cost-estimator/", languages: hreflangLanguages("/huzoom-lusail-villa-build-cost-estimator/") },
};

const faqs = [
  {
    question: "Does the estimate include Ministry of Justice registration fees?",
    answer:
      "The estimate covers indicative land and construction costs; registration, municipality and other transaction fees are typically additional and will be detailed separately by your advisor.",
  },
  {
    question: "How long does it take to get building permission after purchase?",
    answer:
      "Timelines vary by plot and current municipal review processes. Your advisor can provide a current estimate once your plot and design brief are confirmed.",
  },
  {
    question: "Can I use my own architect and contractor?",
    answer:
      "Generally yes, subject to the zoning envelope and any applicable masterplan design guidelines for your plot — confirm specific requirements before finalising your design.",
  },
  {
    question: "What's the step-by-step process for buying land and building a villa in Qatar?",
    answer:
      "Broadly: confirm eligibility and budget, reserve and purchase the plot with title transferred via the Ministry of Justice, finalise villa design within the zoning envelope, secure building permission, then construct. Your advisor can walk you through each step in detail for your specific plot.",
  },
];

export default function VillaBuildCostEstimatorPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/huzoom-lusail-villa-build-cost-estimator/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Villa Build Estimator", href: "/huzoom-lusail-villa-build-cost-estimator/" }]} />

      <PageHero
        eyebrow="Land + Construction"
        title="Land Price + Build Cost: What a Custom Villa in Huzoom Lusail Really Costs"
        subtitle="From a 400 sqm plot to a finished B+G+1+P villa — see indicative land pricing and Qatar villa construction cost per sqm side by side before you commit a single riyal."
        bullets={[
          "Land from QAR 4,700–5,200/sqm",
          "B+G+1+P zoning envelope defined upfront",
          "Costs scoped by finish level",
          "Title secured before construction begins",
        ]}
        ctaLabel="Estimate My Villa Build Cost"
        heroImage={HERO_IMAGES.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Land from QAR 4,700–5,200/sqm",
                body: "across 400–800+ sqm plots — the fixed starting point for any build budget.",
              },
              {
                lead: "B+G+1+P zoning envelope",
                body: "defines exactly how much buildable floor area your plot supports before you engage an architect.",
              },
              {
                lead: "Construction costs scoped by finish level",
                body: "so you can compare a standard build against a premium specification on the same plot.",
              },
              {
                lead: "MoJ title deed secured before construction begins",
                body: "— you never break ground on land whose ownership isn't fully yours.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="Building Also Builds Your Residency Case">
            <p>
              A completed, occupied villa can factor into a
              residency-by-investment application in the same way as the
              underlying land value — combined land and build investment
              above QAR 730,000 may support a renewable residency permit,
              and above QAR 3,650,000 may be considered for permanent
              residency, subject to eligibility review. Confirm current
              criteria with a licensed advisor; construction costs and
              residency rules are both independently variable.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Get My Free Land + Construction Cost Estimate"
        description="Personalised estimate sent instantly to your WhatsApp, broken down by plot size, zoning envelope and finish level."
        location="villa_build_estimator_below_content"
        formHeading="Get My Free Land + Construction Cost Estimate"
        valueTrigger="Personalised estimate sent instantly to your WhatsApp, broken down by plot size, zoning envelope and finish level."
        ctaLabel="Estimate My Villa Build Cost"
      />

      <ClosingCTA
        text="Land and construction pricing both move with demand. Get a same-week estimate before your target plot's price bracket shifts."
        ctaLabel="Get My Build Estimate Now"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
