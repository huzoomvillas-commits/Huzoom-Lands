import { PLOT_PRICING_TABLE } from "@/lib/constants";
import { Reveal } from "./Reveal";

export function PricingTable() {
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-2xl border border-gold/30 shadow-sm">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-charcoal/10 bg-cream text-xs font-semibold uppercase tracking-wide text-charcoal/60">
              <th className="py-3.5 pl-5 pr-4">Plot Size</th>
              <th className="py-3.5 pr-4">Unit Type / Location</th>
              <th className="py-3.5 pr-4">Avg. Total Price Range (QAR)</th>
              <th className="py-3.5 pr-5">Avg. Rate per sqm</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10 bg-white">
            {PLOT_PRICING_TABLE.map((row) => (
              <tr key={row.value} className="transition-colors hover:bg-gold/[0.06]">
                <td className="py-3 pl-5 pr-4 font-medium whitespace-nowrap text-charcoal">
                  {row.size}
                </td>
                <td className="py-3 pr-4 text-charcoal/70">{row.unitType}</td>
                <td className="py-3 pr-4 whitespace-nowrap text-charcoal/70">
                  {row.priceRange}
                </td>
                <td className="py-3 pr-5 whitespace-nowrap font-medium text-gold">
                  {row.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-charcoal/50">
        Indicative pricing only. Rates vary by exact plot location (middle vs.
        corner plot, main street frontage, or plots attached to parks or
        mosques) and current market conditions. Submit an enquiry for
        up-to-date pricing on available units.
      </p>
    </Reveal>
  );
}
