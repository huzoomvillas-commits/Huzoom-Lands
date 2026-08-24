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

const TITLE = "Off-Plan Villa Plots in Lusail City – Resale & Payment Plans";
const DESCRIPTION =
  "Off-plan villa plots and resale freehold land in Lusail City, direct from owners, plus structured 60:40 and post-handover payment plans for Huzoom Lusail plots.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/huzoom-lusail-plot-resale-payment-plans/", languages: hreflangLanguages("/huzoom-lusail-plot-resale-payment-plans/") },
};

const faqs = [
  {
    question: "Is a resale plot as secure as buying new from the developer?",
    answer:
      "A resale plot carries the same freehold ownership rights once title is transferred through the Ministry of Justice. Standard due diligence — confirming clean title and no outstanding obligations — applies to any resale purchase.",
  },
  {
    question: "What deposit is typically required on a payment plan?",
    answer:
      "Deposit and installment structures vary by seller and listing — current terms will be confirmed for each specific plot when you request the resale list.",
  },
  {
    question: "Do payment plans affect how quickly I receive my title deed?",
    answer:
      "Full title transfer is generally completed once the plot is paid in full or per the terms agreed with the seller; confirm the specific timeline for any plan before committing.",
  },
  {
    question: "Are there any cheaper land plots for sale in Lusail on a payment plan?",
    answer:
      "Resale plots and smaller size bands are typically the most accessible entry points on a payment plan, though \"cheap\" is relative — pricing still reflects location and demand. Submit your budget and preferred size and we'll flag the most cost-efficient current options.",
  },
];

export default function LusailPlotResalePaymentPlansPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/huzoom-lusail-plot-resale-payment-plans/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Resale & Payment Plans", href: "/huzoom-lusail-plot-resale-payment-plans/" }]} />

      <PageHero
        eyebrow="Resale · Payment Plans"
        title="Freehold Land in Lusail Without Paying 100% Cash Upfront"
        subtitle="Resale plots direct from existing owners, plus structured 60:40 and post-handover payment plans — freehold ownership on terms that fit your cash flow."
        bullets={[
          "Resale plots direct from owners",
          "60:40 and post-handover options",
          "Same B+G+1+P zoning and freehold status",
          "Title transfer via the Ministry of Justice",
        ]}
        ctaLabel="See Payment Plan Options"
        heroImage={HERO_IMAGES.landForSale}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Resale plots direct from owners",
                body: "often priced below current developer rates for the same 400–800+ sqm size bands.",
              },
              {
                lead: "Structured plans such as 60:40 or post-handover",
                body: "reduce upfront cash needed versus a straight QAR 1.9M–4.1M lump sum.",
              },
              {
                lead: "Same B+G+1+P zoning and freehold status",
                body: "as new inventory — a resale plot carries identical ownership rights.",
              },
              {
                lead: "Title transfer still processed through the Ministry of Justice",
                body: "whether you buy new or from an existing owner.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="Payment Structure Doesn't Change Your Residency Eligibility">
            <p>
              Whether purchased for cash, on a resale basis, or through a
              structured plan, freehold land in Lusail is assessed against
              the same residency-by-investment thresholds once fully owned
              — QAR 730,000 and QAR 3,650,000+, subject to eligibility and
              approval. Note that permanent residency consideration
              typically requires the investment to be held outright;
              confirm how a payment plan or installment structure affects
              eligibility timing with a licensed advisor before relying on
              it for a residency application.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Get Resale Listings & Payment Plan Options"
        description="Current resale inventory and available payment structures sent straight to your WhatsApp — no obligation."
        location="resale_payment_plans_below_content"
        formHeading="Get Resale Listings & Payment Plan Options"
        valueTrigger="Current resale inventory and available payment structures sent straight to your WhatsApp — no obligation."
        ctaLabel="See Payment Plan Options"
      />

      <ClosingCTA
        text="Resale plots with flexible terms are rarely advertised publicly — owners prefer a direct, discreet sale. Get today's off-market resale list before it's gone."
        ctaLabel="Get Today's Resale List"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
