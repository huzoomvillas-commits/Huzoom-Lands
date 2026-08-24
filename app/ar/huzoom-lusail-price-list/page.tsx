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

const TITLE = "أرض للبيع في Huzoom Lusail – قائمة القطع والأسعار الحيّة";
const DESCRIPTION =
  "أرض للبيع في Huzoom Lusail، قطر — قائمة قطع حيّة بالتملّك الحر من 400 إلى 800+ متر مربع بسعر 4,700–5,200 ريال قطري/م²، بتوفّر محدَّث للمشترين الأجانب والمقيمين.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/huzoom-lusail-price-list/",
    languages: hreflangLanguages("/huzoom-lusail-price-list/"),
  },
};

const faqs = [
  {
    question: "هل قائمة الأسعار هذه رسمية من المطوّر؟",
    answer:
      "لا. هزوم لاندز بوابة استشارية مستقلة، وليست منصة رسمية لمطوّر أو جهة حكومية. تعكس هذه القائمة بيانات سوقية مجمَّعة بشكل مستقل، وهي مقدَّمة لأغراض الاستفسار والتوعية فقط — يُرجى دائماً التأكد من السعر النهائي مباشرة عبر مستشار مرخّص قبل إتمام أي صفقة.",
  },
  {
    question: "كم مرة يتم تحديث قائمة القطع المتاحة؟",
    answer:
      "تتم مراجعة توفّر القطع والأسعار بانتظام مع تغيّر ظروف السوق. يُرجى تقديم طلب للحصول على القائمة الحالية بدلاً من الاعتماد على نسخة محفوظة مسبقاً.",
  },
  {
    question: "هل يمكنني حجز قطعة محدّدة من هذه القائمة؟",
    answer:
      "نعم — بعد مراجعتك للقائمة، يمكن لمستشار تأكيد التوفّر الحالي للقطعة المفضّلة لديك وإرشادك خلال إجراءات الحجز ونقل سند الملكية عبر وزارة العدل.",
  },
  {
    question: "كيف تقارن هذه القائمة بسعر المطوّر لكل قدم مربع؟",
    answer:
      "تُعرض هذه القائمة بالمتر المربع، وهو الوحدة المعتمدة لقطع Huzoom Lusail، وليس بالقدم المربع. إذا كنت تقارن مع عرض سعر من المطوّر بالقدم المربع، فاطلب من مستشارك تحويل الرقمين إلى الوحدة نفسها قبل المقارنة.",
  },
];

export default function HuzoomLusailPriceListPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/huzoom-lusail-price-list/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "قائمة الأسعار", href: "/ar/huzoom-lusail-price-list/" },
        ]}
      />

      <HeroAr
        eyebrow="أرض للبيع · Huzoom Lusail"
        title="أرض للبيع في Huzoom Lusail — قائمة القطع والأسعار الرسمية الحيّة"
        subtitle="أرض بالتملّك الحر للبيع في Huzoom Lusail: قطع سكنية من 400 إلى 800+ متر مربع ضمن المرحلتين 1 و2، بسعر 4,700–5,200 ريال قطري للمتر المربع — توفّر محدَّث، وليس أرقاماً قديمة من كتيّب."
        bullets={[
          "مساحات قطع موثّقة، 400–800+ م²",
          "أسعار شفافة لكل متر مربع، 4,700–5,200 ريال",
          "تنظيم عمراني معتمد لفلل (B+G+1+P)",
          "نقل سند الملكية عبر وزارة العدل",
        ]}
        ctaLabel="عرض القطع المتاحة الآن"
        heroImage={HERO_IMAGES_AR.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">قائمة القطع المتاحة اليوم</h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          تبحث تحديداً عن أقل سعر؟ راجع صفحتنا المخصّصة{" "}
          <Link
            href="/ar/cheap-land-for-sale-huzoom-lusail/"
            className="font-semibold text-charcoal underline decoration-gold decoration-2 underline-offset-2 hover:text-gold"
          >
            أراضٍ اقتصادية للبيع في Huzoom Lusail
          </Link>{" "}
          لأكثر القطع بأسعار مناسبة أولاً.
        </p>
        <div className="mt-8">
          <PricingTableAr />
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على قائمة أسعار Huzoom Lusail الرسمية"
        description="تُرسل فوراً عبر واتساب — خريطة القطع الكاملة، والمساحات حسب المرحلة، وأسعار المتر المربع، دون انتظار اتصال."
        location="price_list_ar_below_pricing"
        formHeading="احصل على قائمة أسعار Huzoom Lusail الرسمية"
        valueTrigger="تُرسل فوراً عبر واتساب — خريطة القطع الكاملة، والمساحات حسب المرحلة، وأسعار المتر المربع، دون انتظار اتصال."
        ctaLabel="عرض القطع المتاحة الآن"
      />

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
          <div className="mt-8 max-w-3xl">
            <ValueProps
              items={[
                {
                  lead: "مساحات قطع موثّقة، 400–800+ م²",
                  body: "موزّعة بين القطع القياسية والزاوية والملاصقة للحدائق والواجهة الرئيسية، ومرتبطة كل منها بمرحلتها الخاصة.",
                },
                {
                  lead: "أسعار شفافة لكل متر مربع، 4,700–5,200 ريال",
                  body: "بلا أسعار مبالغ فيها تبدأ من رقم وهمي — كل رقم مرتبط بقطعة فعلية على الخريطة.",
                },
                {
                  lead: "تنظيم عمراني معتمد للفلل (B+G+1+P)",
                  body: "معتمد للبناء السكني الخاص — ابنِ وفق تصميمك الخاص ضمن المساحة المسموح بها.",
                },
                {
                  lead: "نقل سند الملكية عبر وزارة العدل",
                  body: "الملكية مسجَّلة باسمك مباشرة، وليست عبر هيكل شركة.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <LegalCalloutAr title="التملّك الحر + إمكانية الحصول على الإقامة">
          <p>
            تقع Huzoom Lusail ضمن مناطق التملّك الحر المعتمدة في قطر،
            المفتوحة أمام الملكية الأجنبية بنسبة 100%. قد يؤهّل الاستثمار
            بمبلغ 730,000 ريال قطري أو أكثر صاحبه للحصول على إقامة قابلة
            للتجديد، بينما يمكن تقييم استثمار 3,650,000 ريال قطري أو أكثر
            للإقامة الدائمة — وكلاهما يخضع لمراجعة الأهلية وموافقة الجهة
            القطرية المختصة. يُرجى التأكد من الحدود والأهلية الحالية مع
            مستشار مرخّص قبل الشراء.
          </p>
        </LegalCalloutAr>
      </section>

      <ClosingCTAAr
        text="القطع المميزة (الزاوية والمطلّة على الحدائق) تُباع أولاً — معظمها ينفد قبل وصوله للسوق العام. اطلب قائمة اليوم قبل إغلاق تخصيص هذا الأسبوع."
        ctaLabel="اطلب القطع المتاحة اليوم"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
