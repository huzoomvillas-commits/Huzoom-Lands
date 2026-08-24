import { PLOT_PRICING_TABLE_AR } from "@/lib/ar";
import { Reveal } from "../Reveal";

export function PricingTableAr() {
  return (
    <Reveal>
      <div className="overflow-x-auto rounded-2xl border border-gold/30 shadow-sm">
        <table className="w-full min-w-[640px] border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-charcoal/10 bg-cream text-xs font-semibold uppercase tracking-wide text-charcoal/60">
              <th className="py-3.5 ps-5 pe-4">مساحة القطعة</th>
              <th className="py-3.5 pe-4">نوع القطعة / الموقع</th>
              <th className="py-3.5 pe-4">متوسط نطاق السعر (ريال قطري)</th>
              <th className="py-3.5 pe-5">متوسط السعر للمتر المربع</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-charcoal/10 bg-white">
            {PLOT_PRICING_TABLE_AR.map((row) => (
              <tr key={row.value} className="transition-colors hover:bg-gold/[0.06]">
                <td className="py-3 ps-5 pe-4 font-medium whitespace-nowrap text-charcoal">
                  {row.size}
                </td>
                <td className="py-3 pe-4 text-charcoal/70">{row.unitType}</td>
                <td className="py-3 pe-4 whitespace-nowrap text-charcoal/70">
                  {row.priceRange}
                </td>
                <td className="py-3 pe-5 whitespace-nowrap font-medium text-gold">
                  {row.rate}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-charcoal/50">
        الأسعار المذكورة إرشادية فقط، وتختلف حسب موقع القطعة الدقيق (وسطى أو
        زاوية، على شارع رئيسي، أو ملاصقة لحديقة أو مسجد) وظروف السوق الحالية.
        يرجى تقديم طلب للحصول على آخر الأسعار المتاحة.
      </p>
    </Reveal>
  );
}
