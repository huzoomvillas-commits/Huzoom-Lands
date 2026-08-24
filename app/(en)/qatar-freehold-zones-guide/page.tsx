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

const TITLE = "Complete 2026 Guide to Qatar's Cabinet Resolution Freehold Land Zones";
const DESCRIPTION =
  "How to buy residential land in Qatar as a foreigner: every Cabinet-designated freehold zone open to foreign ownership — Lusail, Huzoom Lusail, West Bay Lagoon, Simaisma and more, in one guide.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/qatar-freehold-zones-guide/", languages: hreflangLanguages("/qatar-freehold-zones-guide/") },
};

const faqs = [
  {
    question: "How do I buy a freehold plot in Qatar, step by step?",
    answer:
      "In outline: confirm your nationality's current eligibility, choose a designated freehold zone, reserve and pay for the plot, and complete title registration through the Ministry of Justice. Requirements vary by zone and buyer nationality — this guide covers each zone, and an advisor can walk you through the specifics.",
  },
  {
    question: "Are all freehold zones in Qatar open to every foreign nationality?",
    answer:
      "Eligible nationalities and any zone-specific conditions are set by Qatari authorities and can vary. Confirm current eligibility for your nationality and preferred zone with a licensed advisor.",
  },
  {
    question: "Which freehold zone has the most available land right now?",
    answer:
      "Availability shifts by zone and phase; Huzoom Lusail currently has active residential land inventory across multiple size bands — the guide compares current status across all major zones.",
  },
  {
    question: "Do all freehold zones offer the same residency-by-investment eligibility?",
    answer:
      "Residency-by-investment thresholds are generally tied to total property investment value rather than a specific zone, but confirm this — along with any zone-specific conditions — with a licensed advisor.",
  },
  {
    question: "Do GCC nationals follow different land purchase rules than other foreign buyers?",
    answer:
      "GCC nationals are generally treated more favourably than other foreign nationals under Qatari property ownership rules, and can be eligible for property rights beyond the standard freehold zones in some cases. Specific GCC national land purchase rules can vary and are set by Qatari authorities — confirm current provisions for your nationality with a licensed advisor.",
  },
];

export default function QatarFreeholdZonesGuidePage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/qatar-freehold-zones-guide/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Freehold Zones Guide", href: "/qatar-freehold-zones-guide/" }]} />

      <PageHero
        eyebrow="Qatar-Wide Guide · 2026"
        title="The Complete 2026 Guide to Qatar's Freehold Land Zones"
        subtitle="Every Cabinet-designated freehold area open to foreign ownership — from Lusail and Huzoom to West Bay Lagoon and Simaisma — explained in one place."
        bullets={[
          "Every designated freehold zone mapped",
          "Pricing benchmarked against Huzoom Lusail",
          "B+G+1+P zoning explained plainly",
          "Ministry of Justice registration demystified",
        ]}
        ctaLabel="Download the Full 2026 Guide"
        heroImage={HERO_IMAGES.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Every designated freehold zone mapped",
                body: "including Lusail, Huzoom Lusail, West Bay Lagoon and Simaisma, with ownership status for each.",
              },
              {
                lead: "Plot sizes and pricing benchmarked",
                body: "using Huzoom Lusail's current 400–800+ sqm range at QAR 4,700–5,200/sqm as a live market reference point.",
              },
              {
                lead: "Zoning explained in plain terms",
                body: "including how B+G+1+P residential envelopes compare across different designated areas.",
              },
              {
                lead: "Registration process demystified",
                body: "— how Ministry of Justice title transfer actually works, zone by zone, for non-Qatari buyers.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="How Freehold Ownership Connects to Residency">
            <p>
              Ownership within any Cabinet-designated freehold zone can be
              assessed against Qatar&apos;s residency-by-investment
              framework: a renewable residency permit is generally
              associated with property investment from QAR 730,000, and
              permanent residency may be considered from QAR 3,650,000+,
              subject to eligibility criteria, quotas and case-by-case
              government approval. Rules, designated zones and thresholds
              are set and periodically updated by Qatari authorities and
              can change ahead of 2026 — this guide is educational only.
              Always verify current regulations with a licensed real
              estate advisor or the relevant government authority before
              purchasing.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Get the 2026 Qatar Freehold Zones Guide"
        description="Full zone-by-zone PDF guide delivered instantly to your WhatsApp, plus current land availability in each area."
        location="freehold_zones_guide_below_content"
        formHeading="Get the 2026 Qatar Freehold Zones Guide (PDF)"
        valueTrigger="Full zone-by-zone PDF guide delivered instantly to your WhatsApp, plus current land availability in each area."
        ctaLabel="Download the Full 2026 Guide"
      />

      <ClosingCTA
        text="Freehold zones and their rules are reviewed periodically — download the current guide now so you're working from this year's regulations, not an outdated summary."
        ctaLabel="Send Me the Full Guide"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
