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

const TITLE = "اللؤلؤة قطر مقابل أراضي اللوسيل – تحليل استثماري مقارن";
const DESCRIPTION =
  "مقارنة سعر الدخول وتوفّر الأراضي ومسار النمو — سوق اللؤلؤة قطر شبه المكتمل بالتملّك الحر مقابل قطع أراضي اللوسيل التي لا تزال في مرحلة النضج.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/pearl-qatar-vs-lusail-investment/",
    languages: hreflangLanguages("/pearl-qatar-vs-lusail-investment/"),
  },
};

const faqs = [
  {
    question: "أي سوق حقّق تاريخياً عائد استثمار أقوى، اللؤلؤة أم اللوسيل؟",
    answer:
      "لكل سوق مسار مختلف — فاللؤلؤة سوق راسخ ومكتمل البناء إلى حد كبير، بينما اللوسيل (بما فيها Huzoom Lusail) سوق قيد التطوّر النشط. يقارن التقرير الكامل نقاط البيانات المتاحة لكلا السوقين؛ والأداء السابق لا يضمن نتائج مستقبلية.",
  },
  {
    question: "هل توجد أراضٍ فعلية متاحة في اللؤلؤة، أم وحدات مبنية فقط؟",
    answer:
      "أصبح مخزون الأراضي في اللؤلؤة مبنياً إلى حد كبير، حيث يتركّز المخزون بالتملّك الحر في الشقق والمنازل المتصلة؛ أما اللوسيل، بما فيها Huzoom Lusail، فتضم حالياً قطع أراضٍ مستقلة متاحة.",
  },
  {
    question: "هل يمكنني الاستثمار في كلا السوقين لتنويع استثماراتي؟",
    answer:
      "نعم، لا يوجد ما يمنع التملّك عبر عدة مناطق تملّك حر، شريطة أن تستوفي كل عملية شراء بشكل مستقل متطلبات الأهلية والتسجيل المعمول بها.",
  },
];

export default function PearlQatarVsLusailInvestmentPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/pearl-qatar-vs-lusail-investment/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "اللؤلؤة مقابل اللوسيل", href: "/ar/pearl-qatar-vs-lusail-investment/" },
        ]}
      />

      <HeroAr
        eyebrow="تحليل استثماري"
        title="اللؤلؤة قطر أم اللوسيل؟ نظرة مبنية على البيانات لسوقَي التملّك الحر في قطر"
        subtitle="مقارنة سعر الدخول وتوفّر الأراضي ومسار النمو — للمستثمرين الذين يختارون بين سوق جزيرة راسخ وقطع أراضي اللوسيل التي لا تزال في مرحلة النضج."
        bullets={[
          "الأراضي لا تزال متاحة في اللوسيل، وليس في اللؤلؤة",
          "سعر دخول أقل لكل قطعة في اللوسيل",
          "أرض بالتملّك الحر (B+G+1+P) مقابل مخزون وحدات مبنية",
          "تسجيل سند متطابق عبر وزارة العدل في كلا السوقين",
        ]}
        ctaLabel="احصل على تقرير المقارنة الكامل"
        heroImage={HERO_IMAGES_AR.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "الأراضي لا تزال متاحة في اللوسيل",
                body: "— قطع Huzoom Lusail من 400 إلى 800+ م² بسعر 4,700–5,200 ريال قطري/م²، مقابل سوق اللؤلؤة شبه المكتمل بقطع أراضٍ محدودة متبقية.",
              },
              {
                lead: "سعر دخول أقل لكل قطعة",
                body: "حيث تبدأ أراضي اللوسيل من نحو 1.9 مليون ريال قطري مقابل تكاليف دخول مماثلة أعلى عادة في اللؤلؤة.",
              },
              {
                lead: "تملّك حر لأرض (B+G+1+P)",
                body: "في اللوسيل، مقارنة بمخزون اللؤلؤة الذي يغلب عليه الوحدات المبنية بالتملّك الحر (شقق/منازل متصلة).",
              },
              {
                lead: "تسجيل سند لدى وزارة العدل",
                body: "ينطبق بشكل متطابق على كلا السوقين، لذا فإن أمان الملكية ليس عامل تمييز — بل السعر وتوفّر الأراضي هما الفارق.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="حدود الإقامة تنطبق على كلا السوقين">
            <p>
              تقع كل من اللؤلؤة واللوسيل ضمن إطار التملّك الحر في قطر، لذا
              يمكن تقييم الاستثمار في أيٍّ منهما وفق حدود الإقامة
              بالاستثمار نفسها — 730,000 ريال قطري لإقامة قابلة للتجديد،
              و3,650,000+ ريال قطري للنظر في الإقامة الدائمة، وفق الأهلية
              والموافقة الحكومية. ولأن أراضي اللوسيل أقل سعراً لكل قطعة،
              قد يتطلّب بلوغ حد معيّن مساحة قطعة أو عدد وحدات مختلفاً عن
              شراء مماثل في اللؤلؤة — يوضّح تقرير المقارنة هذا التفصيل.
              يُرجى التأكد من الأرقام الحالية مع مستشار مرخّص قبل اتخاذ
              القرار.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على تقرير استثمار اللؤلؤة مقابل اللوسيل"
        description="مقارنة بيانات كاملة تُرسل فوراً عبر واتساب — أسعار الدخول وتوفّر الأراضي والوضعية الاستثمارية لكلا السوقين."
        location="pearl_vs_lusail_ar_below_content"
        formHeading="احصل على تقرير استثمار اللؤلؤة مقابل اللوسيل"
        valueTrigger="مقارنة بيانات كاملة تُرسل فوراً عبر واتساب — أسعار الدخول وتوفّر الأراضي والوضعية الاستثمارية لكلا السوقين."
        ctaLabel="احصل على تقرير المقارنة الكامل"
      />

      <ClosingCTAAr
        text="مخزون الأراضي في اللوسيل محدود ويُباع على مراحل — على عكس مخزون اللؤلؤة شبه المكتمل، فهذه نافذة تُغلَق تدريجياً، وليست مستمرة. اطّلع على الأرقام الكاملة قبل تخصيص رأس المال."
        ctaLabel="احصل على تقرير الاستثمار"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
