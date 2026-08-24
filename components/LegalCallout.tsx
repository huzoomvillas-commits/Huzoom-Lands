import { Reveal } from "./Reveal";

export function LegalCallout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="rounded-xl border border-gold/30 border-l-4 border-l-gold bg-white p-6 shadow-sm sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-wide text-gold">
          Legal &amp; Residency
        </span>
        <h3 className="mt-2 text-lg font-semibold text-charcoal">{title}</h3>
        <div className="mt-3 text-sm leading-relaxed text-charcoal/70">{children}</div>
      </div>
    </Reveal>
  );
}
