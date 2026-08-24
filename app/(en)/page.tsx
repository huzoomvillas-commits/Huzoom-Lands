import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { PricingTable } from "@/components/PricingTable";
import { BuyerKeyDetails } from "@/components/BuyerKeyDetails";
import { LeadFormSection } from "@/components/LeadFormSection";
import { Reveal, STAGGER_DELAYS } from "@/components/Reveal";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES } from "@/lib/constants";

const TITLE = "Land for Sale in Huzoom Lusail, Qatar | Plots & Villa Land";
const DESCRIPTION =
  "Explore land for sale in Huzoom Lusail, Qatar. Compare residential and commercial plot sizes, pricing guidance and freehold investment details from an independent advisory portal.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/", languages: hreflangLanguages("/") },
};

const faqs = [
  {
    question: "Can foreigners buy land in Huzoom Lusail?",
    answer:
      "Yes. Land in Huzoom Lusail is offered on a 100% freehold basis, open to both Qatari nationals and non-Qatari / foreign investors. Freehold rules are set by Qatari authorities and can be updated, so always confirm current eligibility with a licensed advisor before proceeding.",
  },
  {
    question: "What plot sizes are available in Huzoom Lusail?",
    answer:
      "Available units typically range from 400 sqm up to 800+ sqm, including 400 sqm, 480 sqm, 555 sqm and 800–833 sqm plots across middle, corner, main-street and park/garden-attached locations. Submit an enquiry to receive the current plot sheet with exact sizes and pricing.",
  },
  {
    question: "Is land in Lusail freehold or leasehold?",
    answer:
      "Huzoom Lusail plots are offered as 100% freehold. Ownership terms can vary elsewhere in Lusail by zone and plot, so it's important to verify the specific freehold status of any plot before making a purchase decision.",
  },
  {
    question: "What is the price range for plots in Huzoom Lusail?",
    answer:
      "Average rates sit around QAR 4,700 – 5,200 per sqm, depending on location — middle plot vs. corner plot, main street frontage, or plots attached to parks or mosques. Total prices range from roughly QAR 1.9M for a 400 sqm middle plot up to QAR 4.1M for an 800+ sqm large villa or corner lot. Request the latest plot sheet through our enquiry form for up-to-date pricing.",
  },
  {
    question: "What are the payment terms and zoning rules?",
    answer:
      "Units are available primarily via direct cash purchase or bank mortgage, with select resale listings offering structured flexible plans such as 60:40 or post-handover options. Plots are zoned for standalone residential villas, typically Basement + Ground + First + Penthouse (B+G+F+P).",
  },
  {
    question: "Is Huzoom Lands an official developer or government platform?",
    answer:
      "No. Huzoom Lands (huzoomlands.com) is an independent real estate information and advisory portal. It is not an official platform of any master developer, government entity, or official authority in Qatar. Information is provided for buyer enquiry and educational purposes only.",
  },
];

export default function HomePage() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/" />

      <PageHero
        eyebrow="Huzoom Lusail · Lusail, Qatar"
        title="Land for Sale in Huzoom Lusail, Qatar"
        subtitle="Independent advisory portal covering available residential and commercial plots in Huzoom Lusail — plot sizes, pricing guidance and freehold investment details for qualified buyers."
        bullets={[
          "Residential plots from 400 sqm to 800+ sqm",
          "Average rates ~QAR 4,700 – 5,200 per sqm",
          "100% freehold — open to foreign investors",
          "Independent advisory — no developer affiliation",
        ]}
        heroImage={HERO_IMAGES.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          Why Buyers Are Looking at Huzoom Lusail
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Prime Lusail Location",
              body: "Huzoom Lusail sits within Qatar's flagship planned city, close to key districts, infrastructure and future amenities.",
            },
            {
              title: "100% Freehold Ownership",
              body: "Huzoom Lusail plots are freehold, open to both Qatari nationals and non-Qatari / foreign investors.",
            },
            {
              title: "Flexible Plot Sizes",
              body: "From 400 sqm standard plots to 800+ sqm large villa and corner lots, options suit a range of budgets.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} className={STAGGER_DELAYS[i] ?? ""}>
              <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                <h3 className="text-lg font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            Huzoom Lusail Plot Sizes & Indicative Pricing
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
            Available units typically range from 400 sqm to 800+ sqm, with
            average rates around QAR 4,700 – 5,200 per sqm depending on plot
            location.
          </p>
          <div className="mt-8">
            <PricingTable />
          </div>
          <div className="mt-10">
            <h3 className="text-lg font-semibold text-charcoal">
              Key Details for Buyers
            </h3>
            <div className="mt-4">
              <BuyerKeyDetails />
            </div>
          </div>
        </div>
      </section>

      <LeadFormSection
        title="Get the Latest Plot Sheet & Pricing"
        description="Share a few details and a property advisor will send you the current Huzoom Lusail plot availability, exact pricing and payment options for your preferred plot size."
        location="home_below_pricing"
        formHeading="Request Plot Sheet & Pricing"
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
              Freehold Land Investment in Lusail
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
              Huzoom Lusail land is offered on a 100% freehold basis, open to
              both Qatari nationals and non-Qatari / foreign investors.
              Huzoom Lusail land continues to attract interest from investors
              seeking long-term capital growth and end-users planning custom
              villa development.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
              Freehold rules, eligible nationalities and zoning regulations
              are set and updated by the relevant Qatari authorities. This
              page is for general guidance only — always verify current
              freehold status and legal requirements with a licensed advisor
              before purchasing.
            </p>
            <Link
              href="/lusail-land-investment/"
              className="mt-6 inline-block border-b-2 border-gold text-sm font-semibold text-charcoal hover:text-gold"
            >
              Read the full Lusail land investment guide →
            </Link>
          </div>
          <Reveal>
            <div className="rounded-xl border border-gold/30 bg-white p-8 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-lg">
              <h3 className="text-lg font-semibold text-charcoal">
                Explore by Page
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/huzoom-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    Huzoom Lusail Plots for Sale →
                  </Link>
                </li>
                <li>
                  <Link href="/land-for-sale-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    Land for Sale in Lusail, Qatar →
                  </Link>
                </li>
                <li>
                  <Link href="/plots-for-sale-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    Residential & Commercial Plots in Lusail →
                  </Link>
                </li>
                <li>
                  <Link href="/lusail-land-investment/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    Lusail Land Investment Guide →
                  </Link>
                </li>
                <li>
                  <Link href="/cheap-land-for-sale-huzoom-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    Cheap Land for Sale in Huzoom Lusail →
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </>
  );
}
