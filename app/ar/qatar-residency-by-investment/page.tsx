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

const TITLE = "الإقامة القطرية بالاستثمار العقاري – فئتا 730 ألف و3.65 مليون ريال";
const DESCRIPTION =
  "كيف تعمل فئات الإقامة القطرية بالاستثمار: إقامة قابلة للتجديد بدءاً من 730,000 ريال قطري، وإقامة دائمة قيد النظر بدءاً من 3,650,000 ريال قطري.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/qatar-residency-by-investment/",
    languages: hreflangLanguages("/qatar-residency-by-investment/"),
  },
};

const faqs = [
  {
    question: "هل الإقامة الدائمة مضمونة عند بلوغ حد 3.65 مليون ريال؟",
    answer:
      "لا. بلوغ حد 3,650,000 ريال قطري أو أكثر يجعل الطلب مؤهّلاً للنظر فيه فقط؛ وتبقى الإقامة الدائمة تقديرية ومحدودة بحصص، وتخضع لموافقة حكومية على أساس كل حالة على حدة.",
  },
  {
    question: "هل يمكن دمج عدة قطع صغيرة للوصول إلى حد الإقامة؟",
    answer:
      "يعتمد ذلك على القواعد الحالية للبرنامج، والتي قد تتغيّر. يُرجى التأكد مما إذا كانت الملكيات العقارية المجمَّعة تُحتسب ضمن حد واحد مع مستشار مرخّص قبل الشراء بهذا الهدف.",
  },
  {
    question: "هل تشمل الإقامة أفراد عائلتي؟",
    answer:
      "تختلف قواعد شمول أفراد العائلة حسب برنامج الإقامة وتُحدَّد من قِبل الجهة القطرية المختصة. يُرجى التأكد من الأحكام الحالية الخاصة بالمُعالين مباشرة مع مستشار هجرة مرخّص.",
  },
];

export default function QatarResidencyByInvestmentPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/qatar-residency-by-investment/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "الإقامة بالاستثمار", href: "/ar/qatar-residency-by-investment/" },
        ]}
      />

      <HeroAr
        eyebrow="الإقامة بالاستثمار"
        title="امتلك أرضاً في قطر، وأهّل للإقامة — شرح فئتَي الاستثمار"
        subtitle="من إقامة قابلة للتجديد عند 730,000 ريال قطري، إلى النظر في الإقامة الدائمة عند 3,650,000 ريال قطري — كيف يرتبط الاستثمار العقاري بالإقامة القطرية فعلياً."
        bullets={[
          "حدّان واضحان: 730,000 و3,650,000+ ريال قطري",
          "أرض بالتملّك الحر، وليست صندوقاً أو سنداً",
          "قطع من 400 إلى 800+ م² لضبط حجم استثمارك",
          "تنظيم عمراني (B+G+1+P) وسند مسجَّل لدى وزارة العدل",
        ]}
        ctaLabel="اعرف الفئة الأنسب لي"
        heroImage={HERO_IMAGES_AR.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "حدّان واضحان",
                body: "— 730,000 ريال قطري لإقامة قابلة للتجديد، و3,650,000+ ريال قطري للنظر في الإقامة الدائمة.",
              },
              {
                lead: "تملّك أجنبي 100% لأرض بالتملّك الحر",
                body: "— استثمارك عبارة عن قطعة مسجَّلة يمكنك البناء عليها أو الاحتفاظ بها أو بيعها، وليست أداة ورقية أو حصة أقلية.",
              },
              {
                lead: "قطع من 400 إلى 800+ م²",
                body: "بسعر 4,700–5,200 ريال قطري للمتر المربع تتيح لك ضبط حجم استثمارك بدقة وفق الفئة التي تستهدفها.",
              },
              {
                lead: "تنظيم عمراني (B+G+1+P) وسند مسجَّل لدى وزارة العدل",
                body: "يمنحان الاستثمار مضموناً حقيقياً وقابلاً للاستخدام يدعم طلب الإقامة.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="كيف تختلف الفئتان">
            <p>
              يُفهم عموماً أن فئة 730,000 ريال قطري تدعم إقامة قابلة
              للتجديد مرتبطة باستمرار ملكية العقار. أما فئة 3,650,000
              ريال قطري أو أكثر فيمكن تقديمها للنظر في الإقامة الدائمة،
              وهي تقديرية ومحدودة بحصص، وتُقيَّم على أساس كل حالة على حدة
              من قِبل الجهة القطرية المختصة — وليست حقاً تلقائياً. قد
              تتغيّر المعايير والحصص والمستندات المطلوبة. هذه معلومات
              عامة فقط؛ يُرجى التأكد من أهليتك الشخصية مع مستشار هجرة أو
              عقارات مرخّص قبل الشراء بهدف الحصول على الإقامة.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على جدول مقارنة الإقامة بالاستثمار"
        description="تسليم فوري عبر واتساب لملف مقارنة الفئتين بصيغة PDF، مع قطع Huzoom Lusail المطابقة لكل مستوى استثمار."
        location="residency_by_investment_ar_below_content"
        formHeading="احصل على جدول مقارنة الإقامة بالاستثمار"
        valueTrigger="تسليم فوري عبر واتساب لملف مقارنة الفئتين بصيغة PDF، مع قطع Huzoom Lusail المطابقة لكل مستوى استثمار."
        ctaLabel="اعرف الفئة الأنسب لي"
      />

      <ClosingCTAAr
        text="تُراجَع قواعد الإقامة دورياً — قد تنتقل القطعة المؤهّلة اليوم إلى فئة مختلفة عند تحديث الحدود لاحقاً. احجز استشارة الأهلية الآن."
        ctaLabel="ابدأ تقييم أهليتي للإقامة"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
