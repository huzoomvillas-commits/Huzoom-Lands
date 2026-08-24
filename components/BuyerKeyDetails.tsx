import { BUYER_KEY_DETAILS } from "@/lib/constants";
import { Reveal, STAGGER_DELAYS } from "./Reveal";

export function BuyerKeyDetails() {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {BUYER_KEY_DETAILS.map((item, i) => (
        <Reveal key={item.title} className={STAGGER_DELAYS[i] ?? ""}>
          <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
            <span className="text-xs font-semibold uppercase tracking-wide text-gold">
              {item.title}
            </span>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
              {item.body}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
