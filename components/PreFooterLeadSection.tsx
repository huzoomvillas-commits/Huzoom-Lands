import { LeadForm } from "./LeadForm";
import { Reveal } from "./Reveal";

export function PreFooterLeadSection({
  title = "Get the Latest Huzoom Lusail Plot Availability",
  subtitle = "Speak with an independent property advisor about current land options, pricing and freehold eligibility in Huzoom Lusail.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-charcoal/70 sm:text-base">
          {subtitle}
        </p>
        <Reveal className="mt-8 text-left">
          <LeadForm location="pre_footer" heading="Request Available Plot Sheet & Pricing" />
        </Reveal>
      </div>
    </section>
  );
}
