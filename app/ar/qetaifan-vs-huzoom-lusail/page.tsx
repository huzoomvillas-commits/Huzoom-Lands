import type { Metadata } from "next";
import { HeroAr } from "@/components/ar/HeroAr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { ValueProps } from "@/components/ValueProps";
import { LegalCalloutAr } from "@/components/ar/LegalCalloutAr";
import { ClosingCTAAr } from "@/components/ar/ClosingCTAAr";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "جزيرة قطيفان الشمالية مقابل Huzoom Lusail – مقارنة قطع الواجهة البحرية والفلل";
const DESCRIPTION =
  "قارن بين قطع الفلل على الواجهة البحرية في جزيرة قطيفان الشمالية وأراضي Huzoom Lusail الداخلية بالتملّك الحر — الأسعار والمساحات والتنظيم العمراني جنباً إلى جنب.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/qetaifan-vs-huzoom-lusail/",
    languages: hreflangLanguages("/qetaifan-vs-huzoom-lusail/"),
  },
};

const faqs = [
  {
    question: "أي موقع لديه إمكانات ارتفاع أسعار أفضل على المدى الطويل؟",
    answer:
      "كلا الموقعين يقعان ضمن ممر النمو النشط للتملّك الحر في قطر؛ ويعتمد ارتفاع الأسعار على عوامل خاصة بكل قطعة مثل الموقع وتوقيت المرحلة وظروف السوق العامة. يتضمّن تقرير المقارنة موقعاً تاريخياً لكلا المنطقتين لدعم تقييمك الخاص.",
  },
  {
    question: "هل قواعد التملّك متطابقة في جزيرة قطيفان الشمالية وHuzoom Lusail؟",
    answer:
      "يقع كلاهما ضمن إطار التملّك الحر في قطر، رغم أن التنظيم العمراني وقواعد الارتفاع والتصميم قد تختلف حسب المنطقة. يُرجى التأكد من القواعد الحالية للموقع الذي تختاره مع مستشار.",
  },
  {
    question: "هل يمكنني معاينة قطع في كلا الموقعين في زيارة واحدة؟",
    answer:
      "نعم، يمكن عادة ترتيب معاينات في كلا الموقعين معاً — يُرجى ذكر هذا التفضيل عند تقديم طلبك.",
  },
  {
    question: "كيف تقارن أسعار قطع الفلل في اللوسيل بأراضي الواجهة البحرية لكل متر مربع؟",
    answer:
      "يبلغ متوسط سعر قطع فلل Huzoom Lusail الداخلية حالياً 4,700–5,200 ريال قطري للمتر المربع. أما الأراضي المطلّة على الواجهة البحرية في اللوسيل، بما فيها جزيرة قطيفان الشمالية، فتحمل عادة سعراً أعلى من هذا النطاق نظراً للواجهة والندرة — ويتضمّن تقرير المقارنة الأسعار الإرشادية الحالية لكليهما.",
  },
];

export default function QetaifanVsHuzoomLusailPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/qetaifan-vs-huzoom-lusail/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "قطيفان مقابل Huzoom Lusail", href: "/ar/qetaifan-vs-huzoom-lusail/" },
        ]}
      />

      <HeroAr
        eyebrow="مقارنة المواقع"
        title="جزيرة قطيفان الشمالية أم Huzoom Lusail؟ قارن بين أفضل منطقتَي فلل في قطر"
        subtitle="حياة الجزيرة على الواجهة البحرية مقابل قيمة التملّك الحر الداخلية الراسخة — مقارنة جنباً إلى جنب للمشترين الذين يختارون موقع قطعة الفيلا المناسبة."
        bullets={[
          "قطع Huzoom Lusail من 400 إلى 800+ م²",
          "مرونة تنظيم عمراني (B+G+1+P) في الداخل",
          "تسجيل تملّك حر راسخ عبر وزارة العدل",
          "مقارنة استثمارية بين طرحين مختلفين",
        ]}
        ctaLabel="قارن بين الموقعين"
        heroImage={HERO_IMAGES_AR.landForSale}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "قطع Huzoom Lusail من 400 إلى 800+ م²",
                body: "بسعر 4,700–5,200 ريال قطري/م² — مساحة بناء أكبر بكثير مقابل كل ريال مقارنة ببدائل الواجهة البحرية.",
              },
              {
                lead: "مرونة تنظيم عمراني (B+G+1+P) في الداخل",
                body: "توفّر مرونة تصميم أكبر مقارنة بقيود الارتفاع والانحسار المفروضة غالباً على الواجهة البحرية.",
              },
              {
                lead: "إجراءات تسجيل تملّك حر راسخة",
                body: "عبر وزارة العدل، مع سابقة تسجيل ملكية مثبتة بالفعل في Huzoom Lusail.",
              },
              {
                lead: "طرحان استثماريان مختلفان",
                body: "— ندرة الجزيرة وقيمتها كأسلوب حياة مقابل المساحة الداخلية وكفاءة سعر الدخول.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="أهلية الإقامة تنطبق على كلا الموقعين">
            <p>
              تقع كل من جزيرة قطيفان الشمالية وHuzoom Lusail ضمن إطار
              التملّك الحر في قطر، لذا يمكن تقييم الملكية في أي منهما وفق
              حدود الإقامة بالاستثمار نفسها — 730,000 ريال قطري لإقامة
              قابلة للتجديد، و3,650,000+ ريال قطري للنظر في الإقامة
              الدائمة، وفق الأهلية والموافقة. المقارنة أدناه لأغراض
              التخطيط؛ يُرجى التأكد من الأسعار والأهلية الحالية لكل منطقة
              بشكل مستقل.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على تقرير مقارنة قطيفان مقابل Huzoom Lusail"
        description="تقرير مقارنة كامل — الأسعار والمساحات والتنظيم العمراني لكلا الموقعين — يُرسل فوراً عبر واتساب."
        location="qetaifan_vs_huzoom_ar_below_content"
        formHeading="احصل على تقرير مقارنة قطيفان مقابل Huzoom Lusail"
        valueTrigger="تقرير مقارنة كامل — الأسعار والمساحات والتنظيم العمراني لكلا الموقعين — يُرسل فوراً عبر واتساب."
        ctaLabel="قارن بين الموقعين"
      />

      <ClosingCTAAr
        text="قطع الواجهة البحرية في جزيرة قطيفان الشمالية محدودة بطبيعتها — فالساحل مساحته محدودة. اطّلع على المتاح حالياً في كلا الجانبين قبل اتخاذ القرار."
        ctaLabel="اطلب ملفَي الموقعين"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
