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

const TITLE = "VIP Off-Market Huzoom Corner Plot Inventory – Expat & HNWI Access";
const DESCRIPTION =
  "Private, off-market access to premium Huzoom Lusail corner and park-attached plots, released first to a vetted circle of expat and HNWI investors.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/vip-off-market-huzoom-lusail-plots/", languages: hreflangLanguages("/vip-off-market-huzoom-lusail-plots/") },
};

const faqs = [
  {
    question: "Is there a cost to join the private access list?",
    answer:
      "No — access to the off-market list is free to qualified applicants; a brief screening step helps keep the circle discreet for both buyers and sellers.",
  },
  {
    question: "How is \"qualified\" determined for VIP access?",
    answer:
      "Applicants are typically assessed on stated budget range and purchase intent. This helps ensure off-market plots are shown to genuinely ready buyers.",
  },
  {
    question: "Will my information be shared with other buyers or the public?",
    answer:
      "No. Off-market inventory and applicant details are handled under a discretion agreement and are not published or shared publicly.",
  },
];

export default function VipOffMarketCornerPlotsPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/vip-off-market-huzoom-lusail-plots/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "VIP Off-Market Plots", href: "/vip-off-market-huzoom-lusail-plots/" }]} />

      <PageHero
        eyebrow="Private Access · By Application"
        title="Huzoom Lusail's Best Corner Plots Never Reach the Open Market"
        subtitle="A private inventory of premium corner and park-attached plots, released first to a vetted circle of expat and HNWI investors, before public listing."
        bullets={[
          "Premium corner and park-attached plots",
          "First-look access before public release",
          "Full 400–800+ sqm range represented",
          "Every plot verified before introduction",
        ]}
        ctaLabel="Request Private Access"
        heroImage={HERO_IMAGES.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">Core Value Propositions</h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          Curated for Qatar real estate investment: high-yield plots selected for
          position, scarcity and long-term resale strength, not just size.
        </p>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "Corner and park-attached plots",
                body: "historically priced at a premium (~QAR 5,220–5,375/sqm) for their position and long-term resale strength.",
              },
              {
                lead: "First-look access before public release",
                body: "— off-market inventory is shown to the private list before any wider marketing.",
              },
              {
                lead: "Full 400–800+ sqm range represented",
                body: "from a single premium corner plot to a large private estate lot.",
              },
              {
                lead: "Every plot fully verified",
                body: "— B+G+1+P zoning confirmed and title held clean ahead of introduction, before you spend time evaluating it.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCallout title="Positioned for Both Capital Growth and Residency">
            <p>
              Corner and premium-location plots typically carry the
              highest per-sqm rates in Huzoom Lusail, which can be
              relevant if you&apos;re structuring a purchase toward the
              QAR 3,650,000+ permanent residency consideration threshold
              in a single plot rather than combining several. Permanent
              residency remains discretionary, quota-limited and subject
              to government approval — this list is provided for
              investment planning, not as a residency guarantee. Confirm
              eligibility with a licensed advisor.
            </p>
          </LegalCallout>
        </div>
      </section>

      <LeadFormSection
        title="Apply for Off-Market Corner Plot Access"
        description="Qualified applicants receive the current off-market plot list by WhatsApp within 24 hours, under a discretion agreement."
        location="vip_off_market_below_content"
        formHeading="Apply for Off-Market Corner Plot Access"
        valueTrigger="Qualified applicants receive the current off-market plot list by WhatsApp within 24 hours, under a discretion agreement."
        ctaLabel="Request Private Access"
      />

      <ClosingCTA
        text="Membership to the private list is limited and reviewed periodically. Once a corner plot is placed with a member, it's off the list for good."
        ctaLabel="Apply for VIP Access"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
