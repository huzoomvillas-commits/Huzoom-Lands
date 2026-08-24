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

const TITLE = "شراء أرض سكنية في اللوسيل كأجنبي – الدليل القانوني للمشتري";
const DESCRIPTION =
  "دليل قانوني مبسّط لشراء أرض بالتملّك الحر في اللوسيل كأجنبي — الأحياء المؤهّلة، وخطوات الشراء، وطريق الحصول على سند ملكية مسجَّل.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/buy-land-huzoom-lusail-foreigner/",
    languages: hreflangLanguages("/buy-land-huzoom-lusail-foreigner/"),
  },
};

const faqs = [
  {
    question: "هل يجب أن أكون مقيماً في قطر لشراء أرض في اللوسيل؟",
    answer:
      "الإقامة ليست عادةً شرطاً أساسياً للمواطنين الأجانب المؤهّلين للشراء في مناطق التملّك الحر المعتمدة في قطر، رغم أن المتطلبات قد تختلف — يُرجى التأكد من أهليتك المحدّدة مع مستشار مرخّص قبل المتابعة.",
  },
  {
    question: "ما هي المستندات المطلوبة كمشترٍ أجنبي؟",
    answer:
      "تشمل المتطلبات عادةً جواز سفر ساري المفعول ومستندات الشراء الكاملة اللازمة للتسجيل لدى وزارة العدل؛ وقد تختلف المتطلبات الدقيقة حسب الجنسية، ويجب التأكد منها مباشرة مع مستشارك.",
  },
  {
    question: "هل تختلف الإجراءات بالنسبة لمواطني دول مجلس التعاون الخليجي عن باقي الجنسيات؟",
    answer:
      "قد تختلف قواعد الملكية بين مواطني دول مجلس التعاون الخليجي والمشترين الأجانب الآخرين في بعض المناطق. يُرجى التأكد من القواعد المطبَّقة على جنسيتك قبل تقديم أي عرض.",
  },
];

export default function BuyLandLusailForeignerPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/buy-land-huzoom-lusail-foreigner/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "الشراء كأجنبي", href: "/ar/buy-land-huzoom-lusail-foreigner/" },
        ]}
      />

      <HeroAr
        eyebrow="دليل المشتري الأجنبي · اللوسيل"
        title="نعم، يمكنك شراء أرض في اللوسيل كأجنبي — إليك الطريقة بالتفصيل"
        subtitle="شرح مبسّط لقانون التملّك الحر في قطر، والأحياء التي يمكن لغير القطريين تملّك أراضٍ فيها بشكل كامل، والخطوات الدقيقة من الحجز إلى تسجيل سند الملكية."
        bullets={[
          "تملّك حر، وليس إيجاراً طويل الأمد",
          "مساحات من 400 إلى 800+ متر مربع",
          "تنظيم عمراني سكني (B+G+1+P) مؤكَّد كتابياً",
          "تسجيل مباشر لدى وزارة العدل",
        ]}
        ctaLabel="احصل على الدليل المجاني"
        heroImage={HERO_IMAGES_AR.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "تملّك حر، وليس إيجاراً طويل الأمد",
                body: "— اللوسيل من مناطق التملّك الحر المعتمدة من مجلس الوزراء في قطر، لذا يمتلك المشترون المؤهّلون الأرض بشكل كامل وليس بعقد إيجار طويل.",
              },
              {
                lead: "مساحات من 400 إلى 800+ متر مربع",
                body: "متاحة لتناسب كل شيء من أول قطعة فيلا إلى عقار زاوية كبير.",
              },
              {
                lead: "تنظيم عمراني سكني (B+G+1+P)",
                body: "مؤكَّد كتابياً قبل التزامك بأي مبلغ، بحيث لا تكون خطط البناء مفاجأة لاحقاً.",
              },
              {
                lead: "تسجيل مباشر لدى وزارة العدل",
                body: "— اسمك على سند الملكية، قابل للبحث في السجل العقاري الرسمي.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="ما الذي يسمح به القانون فعلياً">
            <p>
              بموجب نظام التملّك الحر وحق الانتفاع في قطر، يمكن لغير
              القطريين تملّك أراضٍ بشكل كامل في المناطق المعتمدة — ومن
              بينها اللوسيل، بما في ذلك الأحياء السكنية في Huzoom Lusail.
              يمكن أن يدعم التملّك بقيمة 730,000 ريال قطري أو أكثر إقامة
              قابلة للتجديد؛ ويمكن النظر في استثمار 3,650,000 ريال قطري أو
              أكثر للإقامة الدائمة، وفق معايير الأهلية وموافقة الجهات
              الحكومية. هذه الصفحة لأغراض تعليمية فقط — يُرجى دائماً التأكد
              من القواعد الحالية مع مستشار عقاري مرخّص أو الجهة القطرية
              المختصة قبل إتمام أي معاملة.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="حمّل الدليل القانوني للمشتري الأجنبي"
        description="يُرسل الدليل بصيغة PDF وخريطة الأحياء المؤهّلة فوراً عبر واتساب، مع مكالمة مدتها 15 دقيقة مع مستشار مستقل إذا كان لديك استفسارات."
        location="buy_land_foreigner_ar_below_content"
        formHeading="حمّل الدليل القانوني للمشتري الأجنبي لأراضي اللوسيل"
        valueTrigger="يُرسل الدليل بصيغة PDF وخريطة الأحياء المؤهّلة فوراً عبر واتساب، مع مكالمة مدتها 15 دقيقة مع مستشار مستقل إذا كان لديك استفسارات."
        ctaLabel="احصل على الدليل المجاني"
      />

      <ClosingCTAAr
        text="لا تعتمد على نصائح غير موثوقة من المنتديات ومجموعات التواصل. تأكد من قواعد الأهلية كتابياً، الخاصة بجنسيتك تحديداً، قبل تقديم أي عرض."
        ctaLabel="تأكد من أهليتي"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
