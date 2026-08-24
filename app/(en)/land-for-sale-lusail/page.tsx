import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { Reveal, STAGGER_DELAYS } from "@/components/Reveal";
import { LeadFormSection } from "@/components/LeadFormSection";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Land for Sale in Lusail, Qatar – Freehold & Investment Plots";
const DESCRIPTION =
  "A broader overview of land for sale in Lusail, Qatar, including Huzoom Lusail. Compare districts, plot sizes and freehold investment considerations.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/land-for-sale-lusail/", languages: hreflangLanguages("/land-for-sale-lusail/") },
};

const faqs = [
  {
    question: "Where in Lusail can foreigners buy land?",
    answer:
      "Lusail contains designated freehold zones open to foreign ownership, including areas such as Huzoom Lusail. Eligible zones and ownership rules are set by Qatari authorities and can be updated — always confirm current status before purchasing.",
  },
  {
    question: "What districts within Lusail have land available?",
    answer:
      "Lusail's master plan is made up of multiple residential districts, including Huzoom Lusail, Al Yasmine City, Al Kharajeyah and Jabal Thuaileb, alongside waterfront zones such as Qetaifan Island North. Huzoom Lusail is currently the primary focus area for standalone villa and commercial plot sales; availability across other districts varies and should be confirmed with an advisor.",
  },
  {
    question: "How does land pricing in Lusail compare across plot sizes?",
    answer:
      "Pricing generally scales with plot size and location — from smaller standard residential plots to larger luxury villa and commercial land. Submit an enquiry for current pricing across the size ranges you're considering.",
  },
];

export default function LandForSaleLusailPage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/land-for-sale-lusail/" />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Land for Sale in Lusail", href: "/land-for-sale-lusail/" }]} />

      <PageHero
        eyebrow="Lusail, Qatar"
        title="Land for Sale in Lusail, Qatar"
        subtitle="A broader overview of land opportunities across Lusail, including the Huzoom Lusail plot zone — for buyers comparing districts, plot sizes and investment potential."
        bullets={[
          "Coverage across Lusail's key land zones",
          "Residential and commercial plot options",
          "Freehold ownership guidance for foreign buyers",
          "Independent, no-obligation enquiry",
        ]}
        heroImage={HERO_IMAGES.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          Lusail: Qatar&apos;s Planned Freehold City
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
          Lusail is one of Qatar&apos;s largest master-planned developments,
          combining residential, commercial and mixed-use districts along the
          coast north of Doha. It is recognised as a key freehold investment
          destination, with Huzoom Lusail representing one of the land zones
          available for standalone villa and commercial plot development.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { title: "Residential Land", body: "Standard, medium and large villa plots for private development." },
            { title: "Commercial Land", body: "Mixed-use and commercial plots suited to investment projects." },
            { title: "Investment Zones", body: "Freehold areas open to eligible foreign buyers, subject to regulation." },
          ].map((c, i) => (
            <Reveal key={c.title} className={STAGGER_DELAYS[i] ?? ""}>
              <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                <h3 className="text-lg font-semibold text-charcoal">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            Lusail&apos;s Master Plan Districts
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
            A quick orientation to the residential districts that make up
            Lusail&apos;s master plan residential plot sales — for buyers
            researching beyond Huzoom Lusail alone.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Huzoom Lusail",
                body: "Standalone villa and commercial freehold plots, 400–800+ sqm. Currently the primary land-sale focus area.",
              },
              {
                title: "Al Yasmine City",
                body: "A residential district within Lusail's master plan; land availability and timelines vary by phase.",
              },
              {
                title: "Al Kharajeyah",
                body: "One of Lusail's designated residential zones — confirm current plot release status with an advisor.",
              },
              {
                title: "Jabal Thuaileb",
                body: "A further Lusail residential district; plot pricing and release phasing should be verified directly.",
              },
            ].map((d, i) => (
              <Reveal key={d.title} className={STAGGER_DELAYS[i] ?? ""}>
                <div className="h-full rounded-xl border border-gold/30 bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                  <h3 className="text-base font-semibold text-charcoal">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-charcoal/50">
            District names and boundaries are set by Lusail&apos;s master
            developer and can be updated. Huzoom Lusail is the district we
            track live inventory for — for other districts, we can confirm
            current status with you directly.
          </p>
        </div>
      </section>

      <LeadFormSection
        title="Get Current Plot Availability Across Lusail"
        description="Share a few details and a property advisor will send you current land availability, pricing and freehold guidance for Huzoom Lusail and other Lusail zones."
        location="land_for_sale_lusail_below_content"
        formHeading="Request Plot Availability & Pricing"
      />

      <FAQSection faqs={faqs} />
    </>
  );
}
