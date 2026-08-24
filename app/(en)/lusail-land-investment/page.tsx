import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { Reveal, STAGGER_DELAYS } from "@/components/Reveal";
import { LeadFormSection } from "@/components/LeadFormSection";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Lusail Land Investment Guide – Freehold Ownership Rules";
const DESCRIPTION =
  "Understand freehold land ownership rules, eligibility and investment considerations for buying land in Lusail, Qatar, including Huzoom Lusail.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/lusail-land-investment/", languages: hreflangLanguages("/lusail-land-investment/") },
};

const faqs = [
  {
    question: "What is freehold ownership in the context of Lusail?",
    answer:
      "Freehold ownership means a buyer can own the land and any property on it outright, including the right to sell, lease or pass it on, subject to Qatari law. Huzoom Lusail plots are offered on a 100% freehold basis, open to both Qatari nationals and non-Qatari / foreign investors.",
  },
  {
    question: "Who is eligible to buy freehold land in Qatar?",
    answer:
      "Eligibility depends on current regulations set by Qatari authorities, which specify designated freehold areas and any nationality or residency conditions. Rules can change, so eligibility should always be verified directly with a licensed advisor or the relevant authority before committing funds.",
  },
  {
    question: "What should I check before investing in Huzoom Lusail land?",
    answer:
      "Key checks include confirming the plot's freehold/leasehold status, zoning and permitted use, title documentation, payment and registration process, and any developer or masterplan obligations. A licensed advisor can help verify these before you proceed.",
  },
  {
    question: "Does Huzoom Lands provide legal or investment advice?",
    answer:
      "No. Huzoom Lands is an independent information and enquiry portal only. It does not provide legal, financial or investment advice, and is not affiliated with any developer or government authority. Always consult a licensed professional for legal and financial decisions.",
  },
];

export default function LusailLandInvestmentPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/lusail-land-investment/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Lusail Land Investment Guide", href: "/lusail-land-investment/" }]} />

      <PageHero
        eyebrow="Investment Guide"
        title="Lusail Land Investment & Freehold Ownership Guide"
        subtitle="General guidance on freehold land ownership, eligibility considerations and investment factors for buyers evaluating land in Lusail and Huzoom Lusail."
        bullets={[
          "Freehold zone overview for Lusail",
          "Eligibility considerations for foreign buyers",
          "Key due-diligence checks before purchase",
          "Connect with an independent advisor",
        ]}
        heroImage={HERO_IMAGES.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          Understanding Freehold Land in Lusail
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
          Qatar has designated specific freehold and leasehold investment
          zones where property ownership rules differ from the rest of the
          country. Lusail is one of the prominent freehold destinations,
          attracting both residents and international investors interested
          in land such as the plots available in Huzoom Lusail.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Reveal className={STAGGER_DELAYS[0]}>
            <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
              <h3 className="text-lg font-semibold text-charcoal">Before You Invest</h3>
              <ul className="mt-4 space-y-2 text-sm text-charcoal/70">
                <li>• Confirm current freehold/leasehold status of the plot</li>
                <li>• Verify zoning and permitted construction use</li>
                <li>• Review title deed and registration process</li>
                <li>• Understand any developer masterplan obligations</li>
              </ul>
            </div>
          </Reveal>
          <Reveal className={STAGGER_DELAYS[1]}>
            <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
              <h3 className="text-lg font-semibold text-charcoal">Why Buyers Consider Huzoom Lusail</h3>
              <ul className="mt-4 space-y-2 text-sm text-charcoal/70">
                <li>• Location within Qatar&apos;s flagship planned city</li>
                <li>• 400 sqm – 800+ sqm plots at ~QAR 4,700–5,200/sqm</li>
                <li>• Cash, mortgage or select flexible payment plans</li>
                <li>• Zoned for standalone villas (B+G+F+P)</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-charcoal/50">
          This page is provided for general information only and does not
          constitute legal, financial or investment advice. Freehold rules
          and eligibility criteria are determined and updated by the relevant
          Qatari authorities. Always confirm current regulations with a
          licensed real estate advisor or legal professional before making an
          investment decision.
        </p>
      </section>

      <LeadFormSection
        title="Speak With an Independent Advisor"
        description="Share a few details and an independent advisor will help you evaluate freehold options and connect you with current Huzoom Lusail plot availability."
        location="lusail_investment_below_content"
        formHeading="Request Investment Guidance"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
