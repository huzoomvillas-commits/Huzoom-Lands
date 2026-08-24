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

const TITLE = "تكلفة بناء الفيلا في قطر لكل متر مربع – حاسبة سعر القطعة والبناء";
const DESCRIPTION =
  "تكلفة بناء الفيلا في قطر لكل متر مربع، مع أسعار قطع Huzoom Lusail — تقدير خطوة بخطوة للأرض والبناء معاً، من قطعة 400 م² إلى فيلا منجزة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/huzoom-lusail-villa-build-cost-estimator/",
    languages: hreflangLanguages("/huzoom-lusail-villa-build-cost-estimator/"),
  },
};

const faqs = [
  {
    question: "هل يشمل التقدير رسوم التسجيل لدى وزارة العدل؟",
    answer:
      "يغطّي التقدير تكاليف الأرض والبناء الإرشادية فقط؛ عادة ما تكون رسوم التسجيل والبلدية ورسوم المعاملات الأخرى إضافية وسيوضّحها مستشارك بشكل منفصل.",
  },
  {
    question: "كم يستغرق الحصول على رخصة البناء بعد الشراء؟",
    answer:
      "تختلف المدة حسب القطعة وإجراءات المراجعة البلدية الحالية. يمكن لمستشارك تقديم تقدير حالي بمجرد تأكيد قطعتك وملخص التصميم.",
  },
  {
    question: "هل يمكنني استخدام مهندسي ومقاولي الخاصين؟",
    answer:
      "بشكل عام نعم، وفق حدود التنظيم العمراني وأي إرشادات تصميم من المخطط العام تخص قطعتك — يُرجى التأكد من المتطلبات المحدّدة قبل إنهاء التصميم.",
  },
  {
    question: "ما هي خطوات شراء أرض وبناء فيلا في قطر؟",
    answer:
      "بشكل عام: التأكد من الأهلية والميزانية، حجز وشراء القطعة مع نقل السند عبر وزارة العدل، إنهاء تصميم الفيلا ضمن حدود التنظيم العمراني، الحصول على رخصة البناء، ثم البناء. يمكن لمستشارك إرشادك خلال كل خطوة بالتفصيل الخاص بقطعتك.",
  },
];

export default function VillaBuildCostEstimatorPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/huzoom-lusail-villa-build-cost-estimator/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "حاسبة تكلفة البناء", href: "/ar/huzoom-lusail-villa-build-cost-estimator/" },
        ]}
      />

      <HeroAr
        eyebrow="الأرض + البناء"
        title="سعر الأرض + تكلفة البناء: كم تكلّف فعلياً فيلا مخصّصة في Huzoom Lusail"
        subtitle="من قطعة 400 متر مربع إلى فيلا منجزة (B+G+1+P) — تعرّف على أسعار الأرض الإرشادية وتكلفة بناء الفيلا في قطر لكل متر مربع جنباً إلى جنب قبل التزامك بأي مبلغ."
        bullets={[
          "الأرض بدءاً من 4,700–5,200 ريال قطري/م²",
          "حدود التنظيم العمراني (B+G+1+P) محدَّدة مسبقاً",
          "التكاليف مصنَّفة حسب مستوى التشطيب",
          "السند مؤمَّن قبل بدء البناء",
        ]}
        ctaLabel="قدّر تكلفة بناء فيلتي"
        heroImage={HERO_IMAGES_AR.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "الأرض بدءاً من 4,700–5,200 ريال قطري/م²",
                body: "عبر قطع من 400 إلى 800+ م² — نقطة البداية الثابتة لأي ميزانية بناء.",
              },
              {
                lead: "حدود التنظيم العمراني (B+G+1+P)",
                body: "تحدّد بدقة المساحة القابلة للبناء التي تدعمها قطعتك قبل التعاقد مع مهندس معماري.",
              },
              {
                lead: "تكاليف البناء مصنَّفة حسب مستوى التشطيب",
                body: "بحيث يمكنك مقارنة بناء قياسي بمواصفات فاخرة على القطعة نفسها.",
              },
              {
                lead: "سند وزارة العدل مؤمَّن قبل بدء البناء",
                body: "— لن تبدأ العمل أبداً على أرض لا تملكها بشكل كامل.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="البناء يعزّز أيضاً ملف طلب الإقامة">
            <p>
              يمكن أن تُحتسب فيلا منجزة ومسكونة ضمن طلب الإقامة بالاستثمار
              بنفس طريقة احتساب قيمة الأرض الأساسية — قد يدعم استثمار الأرض
              والبناء معاً الذي يتجاوز 730,000 ريال قطري إقامة قابلة
              للتجديد، وقد يُنظر في استثمار يتجاوز 3,650,000 ريال قطري
              للإقامة الدائمة، وفق مراجعة الأهلية. يُرجى التأكد من المعايير
              الحالية مع مستشار مرخّص؛ فتكاليف البناء وقواعد الإقامة كلاهما
              متغيّر بشكل مستقل.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على تقدير مجاني للأرض والبناء"
        description="تقدير شخصي يُرسل فوراً عبر واتساب، موزَّع حسب مساحة القطعة وحدود التنظيم العمراني ومستوى التشطيب."
        location="villa_build_estimator_ar_below_content"
        formHeading="احصل على تقدير مجاني للأرض والبناء"
        valueTrigger="تقدير شخصي يُرسل فوراً عبر واتساب، موزَّع حسب مساحة القطعة وحدود التنظيم العمراني ومستوى التشطيب."
        ctaLabel="قدّر تكلفة بناء فيلتي"
      />

      <ClosingCTAAr
        text="تتغيّر أسعار الأرض والبناء مع الطلب. احصل على تقدير خلال أسبوع واحد قبل تغيّر فئة سعر القطعة التي تستهدفها."
        ctaLabel="احصل على تقدير البناء الآن"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
