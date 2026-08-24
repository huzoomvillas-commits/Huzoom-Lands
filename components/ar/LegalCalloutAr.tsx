import { Reveal } from "../Reveal";

export function LegalCalloutAr({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <div className="rounded-xl border border-gold/30 border-e-4 border-e-gold bg-white p-6 shadow-sm sm:p-8">
        <span className="text-xs font-semibold uppercase tracking-wide text-gold">
          الجوانب القانونية والإقامة
        </span>
        <h3 className="mt-2 text-lg font-semibold text-charcoal">{title}</h3>
        <div className="mt-3 text-sm leading-relaxed text-charcoal/70">{children}</div>
      </div>
    </Reveal>
  );
}
