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

const TITLE = "Buy Residential Land in Lusail City as a Foreigner – Legal Buyer Guide";
const DESCRIPTION =
  "A plain-English legal guide to buying freehold land in Lusail as a foreigner — eligible districts, the buying process, and steps to a registered title deed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/buy-land-huzoom-lusail-foreigner/", languages: hreflangLanguages("/buy-land-huzoom-lusail-foreigner/") },
};

const faqs = [
  {
    question: "Do I need to be a resident of Qatar to buy land in Lusail?",
    answer:
      "Residency is not typically a prerequisite for eligible foreign nationals to purchase in Qatar's designated freehold zones, though requirements can vary — confirm your specific eligibility with a licensed advisor before proceeding.",
  },
  {
    question: "What documents do I need as a foreign buyer?",
    answer:
      "Requirements generally include a valid passport and completed purchase documentation for Ministry of Justice registration; exact requirements can vary by nationality and should be confirmed directly with your advisor.",
  },
  {
    question: "Is the process different for GCC nationals versus other foreign nationals?",
    answer:
      "Ownership rules can differ between GCC nationals and other foreign buyers in certain zones. Confirm the applicable rules for your nationality before making an offer.",
  },
];

export default function BuyLandLusailForeignerPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/buy-land-huzoom-lusail-foreigner/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Buying as a Foreigner", href: "/buy-land-huzoom-lusail-foreigner/" }]} />

      <PageHero
        eyebrow="Foreign Buyer Guide · Lusail"
        title="Yes, You Can Buy Land in Lusail as a Foreigner — Here's Exactly How"
        subtitle="A plain-English walkthrough of Qatar's freehold law, the districts where non-Qataris can own land outright, and the exact steps from reservation to registered title deed."
        bullets={[
          "Freehold, not leasehold, ownership",
          "Sizes from 400 to 800+ sqm",
          "B+G+1+P residential zoning confirmed in writing",
          "Registered directly at the Ministry of Justice",
        ]}
        ctaLabel="Get the Free Buyer's Guide"
        heroImage={HERO_IMAGES.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Freehold, not leasehold",
                body: "— Lusail is one of Qatar's Cabinet-designated freehold areas, so eligible buyers hold outright ownership, not a long lease.",
              },
              {
                lead: "Sizes from 400 to 800+ sqm",
                body: "available to match everything from a first villa plot to a large corner estate.",
              },
              {
                lead: "B+G+1+P residential zoning",
                body: "confirmed in writing before you commit funds, so your build plans are never a surprise.",
              },
              {
                lead: "Registered directly at the Ministry of Justice",
                body: "— your name on the title deed, searchable in the official land registry.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="What the Law Actually Allows">
            <p>
              Under Qatar&apos;s freehold and usufruct framework, non-Qatari
              nationals can own land outright in designated zones — Lusail
              among them, including Huzoom Lusail&apos;s residential
              districts. Ownership at QAR 730,000+ can support a renewable
              residency permit; QAR 3,650,000+ can be considered for
              permanent residency, subject to eligibility criteria and
              government approval. This page is educational only — always
              verify current rules with a licensed real estate advisor or
              the relevant Qatari authority before transacting.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Download the Foreign Buyer's Legal Guide"
        description="PDF guide and eligible-district map sent instantly to your WhatsApp, plus a 15-minute call with an independent advisor if you have questions."
        location="buy_land_foreigner_below_content"
        formHeading="Download the Foreign Buyer's Legal Guide to Lusail Land"
        valueTrigger="PDF guide and eligible-district map sent instantly to your WhatsApp, plus a 15-minute call with an independent advisor if you have questions."
        ctaLabel="Get the Free Buyer's Guide"
      />

      <ClosingCTA
        text="Don't rely on secondhand advice from forums and social groups. Get the eligibility rules confirmed in writing, for your specific nationality, before you make an offer."
        ctaLabel="Confirm My Eligibility"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
