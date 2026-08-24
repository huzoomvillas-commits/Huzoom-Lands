import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { Reveal } from "@/components/Reveal";
import { LeadFormSection } from "@/components/LeadFormSection";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Residential & Commercial Plots for Sale in Lusail";
const DESCRIPTION =
  "Compare residential villa plots and commercial land for sale in Lusail, Qatar. Sizes, use cases and how to request current pricing.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/plots-for-sale-lusail/", languages: hreflangLanguages("/plots-for-sale-lusail/") },
};

const faqs = [
  {
    question: "What's the difference between residential and commercial plots?",
    answer:
      "Residential plots in Lusail are typically zoned for private villa or low-rise residential construction, while commercial plots permit retail, office or mixed-use development. Permitted use is defined by the applicable zoning for each specific plot.",
  },
  {
    question: "Which plot type suits investors versus end-users?",
    answer:
      "End-users planning a family home often look at standard-to-medium residential plots (400–555 sqm). Investors targeting rental income or resale sometimes consider larger 800+ sqm villa plots or commercial/mixed-use land — an advisor can help match plot type to your goals.",
  },
  {
    question: "Can a commercial plot in Lusail be converted to residential use, or vice versa?",
    answer:
      "Zoning and permitted use are set by the developer and local authorities and are not something a buyer can typically change independently. Confirm current zoning and any conversion possibilities with a licensed advisor before purchase.",
  },
];

export default function PlotsForSaleLusailPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/plots-for-sale-lusail/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Plots for Sale in Lusail", href: "/plots-for-sale-lusail/" }]} />

      <PageHero
        eyebrow="Residential vs Commercial"
        title="Residential & Commercial Plots for Sale in Lusail"
        subtitle="Compare villa plots and commercial land across Lusail and Huzoom Lusail — matched to your intended use, whether a private residence or an investment project."
        bullets={[
          "Residential villa plots, multiple size bands",
          "Commercial & mixed-use land options",
          "Guidance matched to buyer intent",
          "Current plot sheets on request",
        ]}
        heroImage={HERO_IMAGES.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          Choosing the Right Plot Type
        </h2>
        <Reveal className="mt-8">
          <div className="overflow-x-auto rounded-2xl border border-gold/30 shadow-sm">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal/10 bg-cream text-xs font-semibold uppercase tracking-wide text-charcoal/60">
                  <th className="py-3.5 pl-5 pr-4">Plot Type</th>
                  <th className="py-3.5 pr-4">Typical Size</th>
                  <th className="py-3.5 pr-5">Best Suited For</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10 bg-white">
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 pl-5 pr-4 font-medium text-charcoal">Standard / Garden-Attached</td>
                  <td className="py-3 pr-4 text-charcoal/70">400 – 480 sqm</td>
                  <td className="py-3 pr-5 text-charcoal/70">First-time land buyers, family villas</td>
                </tr>
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 pl-5 pr-4 font-medium text-charcoal">Middle / Corner Plot</td>
                  <td className="py-3 pr-4 text-charcoal/70">555 sqm</td>
                  <td className="py-3 pr-5 text-charcoal/70">Larger custom villas, extended families</td>
                </tr>
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 pl-5 pr-4 font-medium text-charcoal">Large Villa / Corner Lot</td>
                  <td className="py-3 pr-4 text-charcoal/70">800 – 833 sqm</td>
                  <td className="py-3 pr-5 text-charcoal/70">Premium estates, long-term investors</td>
                </tr>
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 pl-5 pr-4 font-medium text-charcoal">Commercial / Mixed-Use</td>
                  <td className="py-3 pr-4 text-charcoal/70">Varies by plot</td>
                  <td className="py-3 pr-5 text-charcoal/70">Investors, retail & mixed-use developers</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <LeadFormSection
        title="Get Current Plot Sheets by Type"
        description="Tell us whether you're after a residential or commercial plot and a property advisor will send you matching options and pricing."
        location="plots_for_sale_lusail_below_content"
        formHeading="Request Matching Plot Options"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
