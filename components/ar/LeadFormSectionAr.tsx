import { LeadFormAr } from "./LeadFormAr";
import { Reveal } from "../Reveal";

export function LeadFormSectionAr({
  title,
  description,
  location,
  formHeading,
  valueTrigger,
  ctaLabel,
  tone = "tint",
}: {
  title: string;
  description: string;
  location: string;
  formHeading?: string;
  valueTrigger?: string;
  ctaLabel?: string;
  tone?: "tint" | "white";
}) {
  return (
    <section className={tone === "tint" ? "bg-cream/40" : "bg-white"}>
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">{title}</h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-charcoal/70 sm:text-base">
              {description}
            </p>
          </div>
          <Reveal>
            <LeadFormAr
              location={location}
              heading={formHeading}
              valueTrigger={valueTrigger}
              ctaLabel={ctaLabel}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
