import { LeadFormAr } from "./LeadFormAr";
import { Reveal } from "../Reveal";

export function PreFooterLeadSectionAr({
  title = "احصل على أحدث القطع المتاحة في Huzoom Lusail",
  subtitle = "تحدّث مع مستشار عقاري مستقل حول خيارات الأراضي المتاحة حالياً والأسعار وأهلية التملّك الحر في Huzoom Lusail.",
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
        <Reveal className="mt-8 text-start">
          <LeadFormAr location="pre_footer_ar" heading="اطلب قائمة القطع المتاحة والأسعار" />
        </Reveal>
      </div>
    </section>
  );
}
