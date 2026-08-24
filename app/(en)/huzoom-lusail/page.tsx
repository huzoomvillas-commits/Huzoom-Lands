import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { PricingTable } from "@/components/PricingTable";
import { BuyerKeyDetails } from "@/components/BuyerKeyDetails";
import { LeadFormSection } from "@/components/LeadFormSection";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Huzoom Lusail Plots for Sale – Sizes, Pricing & Freehold Land";
const DESCRIPTION =
  "Plots for sale in Huzoom Lusail from 400 sqm to 800+ sqm. Average rates QAR 4,700–5,200/sqm. 100% freehold, open to foreign investors.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/huzoom-lusail/", languages: hreflangLanguages("/huzoom-lusail/") },
};

const faqs = [
  {
    question: "What plot sizes are for sale in Huzoom Lusail?",
    answer:
      "Available units typically range from 400 sqm to 800+ sqm, including 400 sqm and 480 sqm standard/garden-attached plots, 555 sqm middle and corner plots, and 800–833 sqm large villa or corner lots. Submit the form for the current plot sheet with exact availability.",
  },
  {
    question: "How much does land cost in Huzoom Lusail?",
    answer:
      "Average rates sit around QAR 4,700 – 5,200 per sqm, depending on plot location — middle plot, prime corner, main street, or garden/park-attached. Total prices range from roughly QAR 1.9M for a 400 sqm middle plot to QAR 4.1M for an 800+ sqm large villa lot. See the pricing table below for a full breakdown.",
  },
  {
    question: "Can I buy freehold villa land in Huzoom Lusail as a foreigner?",
    answer:
      "Yes. Huzoom Lusail plots are offered on a 100% freehold basis, open to both Qatari nationals and non-Qatari / foreign investors, subject to current regulations set by Qatari authorities. Plots are zoned for private villa construction, so buying freehold villa land here means outright ownership of both the land and whatever you build on it.",
  },
  {
    question: "What can I build on a Huzoom Lusail plot?",
    answer:
      "Plots are zoned for standalone residential villas, typically up to Basement + Ground + First + Penthouse (B+G+F+P), subject to the applicable masterplan guidelines and building regulations for that zone. Verify current construction requirements with an advisor before purchase.",
  },
  {
    question: "What payment plans are available for Huzoom Lusail plots?",
    answer:
      "Units are available primarily via direct cash purchase or bank mortgage. Select resale listings offer structured flexible plans, such as 60:40 or post-handover payment options. Confirm current terms for any specific plot with an advisor.",
  },
];

export default function HuzoomLusailPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/huzoom-lusail/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Huzoom Lusail Plots", href: "/huzoom-lusail/" }]} />

      <PageHero
        eyebrow="Huzoom Lusail Plots"
        title="Plots for Sale in Huzoom Lusail"
        subtitle="Freehold residential land in Huzoom Lusail, from 400 sqm to 800+ sqm, at average rates of QAR 4,700 – 5,200 per sqm — for qualified buyers and investors."
        bullets={[
          "400 sqm – 800+ sqm villa plots",
          "Average rate ~QAR 4,700 – 5,200 / sqm",
          "100% freehold — Qatari & foreign buyers",
          "Advisor-verified plot sheets on request",
        ]}
        heroImage={HERO_IMAGES.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          Huzoom Lusail Plot Sizes & Pricing
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          Indicative pricing across the available plot sizes and locations in
          Huzoom Lusail, Phase 1 &amp; 2.
        </p>
        <div className="mt-8">
          <PricingTable />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            Key Details for Buyers
          </h2>
          <div className="mt-8">
            <BuyerKeyDetails />
          </div>
        </div>
      </section>

      <LeadFormSection
        title="Get the Latest Plot Sheet & Pricing"
        description="Share a few details and a property advisor will send you current Huzoom Lusail plot availability, exact pricing and payment options."
        location="huzoom_lusail_below_pricing"
        formHeading="Request Plot Sheet & Pricing"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
