import { Reveal } from "./Reveal";

export type ValueProp = { lead: string; body: string };

export function ValueProps({ items }: { items: ValueProp[] }) {
  return (
    <Reveal>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.lead} className="flex gap-3 text-sm leading-relaxed text-charcoal/70 sm:text-base">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            <span>
              <strong className="font-semibold text-charcoal">{item.lead}</strong> {item.body}
            </span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
