import { WhatsappLink } from "./WhatsappLink";
import { Reveal } from "./Reveal";

export function ClosingCTA({ text, ctaLabel }: { text: string; ctaLabel: string }) {
  return (
    <section className="border-y border-gold/20 bg-charcoal text-cream">
      <Reveal className="mx-auto max-w-2xl px-4 py-14 text-center sm:px-6">
        <p className="text-base leading-relaxed text-cream/80 sm:text-lg">{text}</p>
        <div className="mt-6">
          <WhatsappLink
            source="closing_cta"
            className="inline-block rounded-lg bg-gold px-6 py-3 text-sm font-bold text-charcoal transition-all duration-200 hover:scale-[1.03] hover:opacity-90 active:scale-[0.98]"
          >
            {ctaLabel}
          </WhatsappLink>
        </div>
      </Reveal>
    </section>
  );
}
