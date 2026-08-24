import type { Metadata } from "next";
import { HeroAr } from "@/components/ar/HeroAr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { ValueProps } from "@/components/ValueProps";
import { LegalCalloutAr } from "@/components/ar/LegalCalloutAr";
import { ClosingCTAAr } from "@/components/ar/ClosingCTAAr";
import { PricingTableAr } from "@/components/ar/PricingTableAr";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import Link from "next/link";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "أراضٍ اقتصادية للبيع في Huzoom Lusail – قطع تملّك حر بأسعار مناسبة";
const DESCRIPTION =
  "أراضٍ اقتصادية للبيع في Huzoom Lusail — أكثر قطع التملّك الحر بأسعار مناسبة، تبدأ من 1.9 مليون ريال قطري لقطعة قياسية بمساحة 400 م² بسعر ~4,700 ريال قطري/م².";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/cheap-land-for-sale-huzoom-lusail/",
    languages: hreflangLanguages("/cheap-land-for-sale-huzoom-lusail/"),
  },
};

const faqs = [
  {
    question: "هل الأراضي الاقتصادية في Huzoom Lusail أقل جودة أو أكثر خطورة للشراء؟",
    answer:
      "لا. تحمل كل قطعة، بغضّ النظر عن سعرها، نفس حالة التملّك الحر 100% ونفس التنظيم العمراني (B+G+1+P) ونفس إجراءات تسجيل السند لدى وزارة العدل. القطع الأقل سعراً هي ببساطة وحدات أصغر وفي مواقع قياسية (مثل قطع وسطى بمساحة 400 م²) وليست في مواقع زاوية أو ملاصقة لحديقة مميّزة — وليس تقليصاً في الحماية القانونية.",
  },
  {
    question: "ما هي أرخص مساحة قطعة متاحة في Huzoom Lusail؟",
    answer:
      "أكثر الخيارات الحالية اقتصاداً هي قطعة وسطى قياسية بمساحة 400 متر مربع (المرحلة 1 و2)، بسعر يتراوح بين 1,900,000 و2,100,000 ريال قطري تقريباً، أو نحو 4,750–5,250 ريال قطري للمتر المربع. وهذه عموماً أقل نقطة دخول للتملّك الحر للأراضي في Huzoom Lusail.",
  },
  {
    question: "هل توجد تكاليف خفية مع القطع الأقل سعراً؟",
    answer:
      "لا — الأسعار لكل متر مربع شفافة عبر جميع نطاقات المساحات، وتنطبق نفس إجراءات التسجيل والنقل بغضّ النظر عن سعر القطعة. تُطبَّق تكاليف المعاملة المعتادة (تسجيل وزارة العدل وأي رسوم معمول بها) بالتساوي؛ وسيؤكّد مستشارك التفاصيل الكاملة قبل التزامك.",
  },
  {
    question: "هل يمكنني الحصول على خطة دفع لقطعة أقل سعراً؟",
    answer:
      "تقدّم بعض عروض إعادة البيع عبر جميع نطاقات المساحات، بما فيها القطع ذات المستوى المبدئي، خططاً منظَّمة مثل 60:40 أو شروط الدفع بعد التسليم. يختلف التوفّر حسب العرض — يُرجى سؤال مستشارك عن الخيارات الحالية لمساحة القطعة التي تفكّر فيها.",
  },
];

export default function CheapLandForSaleHuzoomLusailPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/cheap-land-for-sale-huzoom-lusail/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "أراضٍ اقتصادية للبيع", href: "/ar/cheap-land-for-sale-huzoom-lusail/" },
        ]}
      />

      <HeroAr
        eyebrow="أكثر القطع اقتصاداً · Huzoom Lusail"
        title="أراضٍ اقتصادية للبيع في Huzoom Lusail"
        subtitle="أكثر قطع التملّك الحر بأسعار مناسبة المتاحة حالياً في Huzoom Lusail — تبدأ من 1.9 مليون ريال قطري لقطعة قياسية بمساحة 400 متر مربع، بأسعار شفافة لكل متر مربع ودون تكاليف خفية."
        bullets={[
          "قطع بمستوى دخول من 1.9 مليون ريال قطري",
          "قطع قياسية بمساحة 400 م² — الخيار الأقل تكلفة",
          "أسعار شفافة لكل متر مربع، بلا مبالغة",
          "تملّك حر 100% — نفس حقوق الملكية للقطع المميّزة",
        ]}
        ctaLabel="اطّلع على أكثر القطع اقتصاداً"
        heroImage={HERO_IMAGES_AR.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          الأرخص أولاً: قائمة الأسعار الكاملة
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          جميع مساحات القطع المُدرَجة حالياً في Huzoom Lusail، من القطعة
          القياسية الأكثر اقتصاداً بمساحة 400 متر مربع إلى أكبر قطع
          الفلل — لتعرف بالضبط أين تقع أقل نقاط الدخول. وللاطّلاع على
          الصورة الكاملة إلى جانب السعر، راجع نظرتنا الشاملة على{" "}
          <Link
            href="/ar/"
            className="font-semibold text-charcoal underline decoration-gold decoration-2 underline-offset-2 hover:text-gold"
          >
            أرض للبيع في Huzoom Lusail
          </Link>
          .
        </p>
        <div className="mt-8">
          <PricingTableAr />
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على قائمة أرخص القطع المتاحة"
        description="تُرسل فوراً عبر واتساب — أقل القطع سعراً حالياً في Huzoom Lusail، مرتّبة من الأرخص إلى الأعلى سعراً."
        location="cheap_land_ar_below_pricing"
        formHeading="احصل على قائمة أرخص القطع المتاحة"
        valueTrigger="تُرسل فوراً عبر واتساب — أقل القطع سعراً حالياً في Huzoom Lusail، مرتّبة من الأرخص إلى الأعلى سعراً."
        ctaLabel="اطّلع على أكثر القطع اقتصاداً"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
          <div className="mt-8 max-w-3xl">
            <ValueProps
              items={[
                {
                  lead: "أقل نقطة دخول في Huzoom Lusail",
                  body: "قطع وسطى قياسية بمساحة 400 متر مربع تبدأ من 1,900,000 ريال قطري — الخيار الأكثر سهولة للتملّك الحر المتاح حالياً.",
                },
                {
                  lead: "بلا أي تنازل عن حقوق الملكية",
                  body: "تحمل القطع الاقتصادية نفس سند التملّك الحر 100% ونفس التنظيم العمراني (B+G+1+P) الخاص بقطع الزاوية المميّزة.",
                },
                {
                  lead: "أسعار شفافة لكل متر مربع",
                  body: "4,700–5,200 ريال قطري عبر جميع نطاقات المساحات، بحيث تعرف دائماً بالضبط ما تدفعه.",
                },
                {
                  lead: "نفس تسجيل وزارة العدل",
                  body: "تُسجَّل القطع الاقتصادية عبر نفس إجراءات نقل السند الرسمية المطبَّقة على كل قطعة أخرى في Huzoom Lusail.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <LegalCalloutAr title="اقتصادية لا تعني غير موثَّقة">
          <p>
            حتى في الطرف الأقل من نطاق الأسعار، تخضع كل قطعة لنفس عملية
            التحقّق من التملّك الحر وتأكيد التنظيم العمراني وتسجيل وزارة
            العدل المطبَّقة على المخزون المميّز. يعكس السعر &quot;الاقتصادي&quot;
            هنا مساحات دخول فعلية ومواقع قياسية حقيقية — وليس تقليصاً في
            الحماية القانونية أو تكاليف غير مُعلنة. لا يزال بإمكان تقييم
            الاستثمار عند هذا المستوى وفق حدود الإقامة بالاستثمار في قطر
            — 730,000 ريال قطري لإقامة قابلة للتجديد، و3,650,000+ ريال
            قطري للنظر في الإقامة الدائمة، وفق الأهلية والموافقة الحكومية.
            يُرجى التأكد من السعر الحالي والأهلية مع مستشار مرخّص قبل
            الشراء.
          </p>
        </LegalCalloutAr>
      </section>

      <ClosingCTAAr
        text="القطع الاقتصادية هي أيضاً أول ما يُباع — عادة ما ينفد مخزون المستوى المبدئي بمساحة 400 متر مربع أسرع من قطع الزاوية المميّزة. احصل على قائمة اليوم لأرخص القطع قبل تحديثها."
        ctaLabel="احصل على أرخص القطع اليوم"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
