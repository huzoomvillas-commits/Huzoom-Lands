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

const TITLE = "بِع قطعتك في Huzoom Lusail – تقييم عقاري مجاني للملّاك";
const DESCRIPTION =
  "احصل على تقييم مجاني ومبني على البيانات لقطعتك في Huzoom Lusail وفق أسعار السوق الحالية لكل متر مربع، قبل الإعلان عنها أو تسعيرها أو التفاوض على بيعها.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/sell-your-huzoom-lusail-plot/",
    languages: hreflangLanguages("/sell-your-huzoom-lusail-plot/"),
  },
};

const faqs = [
  {
    question: "هل التقييم مجاني وبلا التزام؟",
    answer:
      "نعم — يُقدَّم التقييم مجاناً ودون أي التزام بإدراج قطعتك للبيع أو بيعها عبر هزوم لاندز.",
  },
  {
    question: "ما المعلومات التي تحتاجونها لتقييم قطعتي؟",
    answer:
      "عادة ما تكفي مساحة قطعتك ومرحلتها وموقعها العام (مثل زاوية، شارع رئيسي، ملاصقة لحديقة) لإجراء تقييم أولي؛ وقد تُطلب مستندات داعمة للحصول على رقم أكثر دقة.",
  },
  {
    question: "كيف يتم تسويق قطعتي للمشترين؟",
    answer:
      "بموافقتك، يمكن عرض القطع المطابقة مباشرة على قائمتنا النشطة من المشترين الأجانب وأصحاب الثروات العالية الموثَّقين، دون إدراج علني، إذا كنت تفضّل بيعاً سرّياً.",
  },
];

export default function SellYourHuzoomPlotPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/sell-your-huzoom-lusail-plot/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "بِع قطعتك", href: "/ar/sell-your-huzoom-lusail-plot/" },
        ]}
      />

      <HeroAr
        eyebrow="لملّاك القطع"
        title="كم تساوي قطعتك في Huzoom Lusail اليوم؟"
        subtitle="احصل على تقييم حالي ومبني على البيانات وفق أسعار السوق الحيّة لكل متر مربع في Huzoom Lusail — قبل أن تُدرج قطعتك للبيع أو تسعّرها أو تتفاوض على إعادة بيعها."
        bullets={[
          "تقييم وفق مقارنات السوق الحيّة",
          "معدَّل حسب الموقع: زاوية، حديقة، شارع رئيسي",
          "تأكيد حالة التنظيم العمراني (B+G+1+P)",
          "خيار تعريف مباشر بالمشترين (اختياري)",
        ]}
        ctaLabel="احصل على تقييمي المجاني"
        heroImage={HERO_IMAGES_AR.landForSale}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "مقارنات حيّة، وليست تخميناً",
                body: "— يتم التقييم وفق أسعار السوق الحالية 4,700–5,200 ريال قطري/م² الخاصة بنطاق مساحة قطعتك بالضبط.",
              },
              {
                lead: "تسعير معدَّل حسب الموقع",
                body: "يأخذ في الاعتبار موقع القطعة سواء كانت زاوية أو ملاصقة لحديقة أو على شارع رئيسي أو وسطى قياسية.",
              },
              {
                lead: "تأكيد حالة التنظيم العمراني (B+G+1+P)",
                body: "مضمَّن في حزمة التقييم، لأن حقوق البناء الموثَّقة تؤثّر على سعر إعادة البيع.",
              },
              {
                lead: "خيار التسويق المباشر للمشترين",
                body: "بالوصول إلى قائمتنا النشطة من المشترين الأجانب وأصحاب الثروات العالية الموثَّقين، دون إدراج علني.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="قاعدة المشترين لديك تشمل مستثمرين يسعون للإقامة">
            <p>
              يأتي جزء كبير من الطلب الحالي على أراضي Huzoom Lusail من
              مشترين أجانب يشترون تحديداً لبلوغ حدود الإقامة بالاستثمار في
              قطر — 730,000 ريال قطري لإقامة قابلة للتجديد، و3,650,000+
              ريال قطري للنظر في الإقامة الدائمة، وفق الأهلية والموافقة.
              تسعير قطعتك مع مراعاة دافع الشراء هذا يمكن أن يدعم بيعاً
              أقوى وأسرع. وكما هو الحال في أي عملية نقل، يُنجَز البيع عبر
              تسجيل السند لدى وزارة العدل — نوصي بالتأكد من متطلبات النقل
              الحالية مع مستشار مرخّص.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="اطلب تقييماً مجانياً لقطعتك"
        description="تقييم مبني على مقارنات مبيعات فعلية يُرسل عبر واتساب خلال 24 ساعة، وفق مساحة قطعتك ومرحلتها وموقعها."
        location="sell_your_plot_ar_below_content"
        formHeading="اطلب تقييماً مجانياً لقطعتك"
        valueTrigger="تقييم مبني على مقارنات مبيعات فعلية يُرسل عبر واتساب خلال 24 ساعة، وفق مساحة قطعتك ومرحلتها وموقعها."
        ctaLabel="احصل على تقييمي المجاني"
      />

      <ClosingCTAAr
        text="تتغيّر قيم القطع مع كل طرح مرحلة جديدة وعملية إعادة بيع. احصل على تقييم يعكس سوق هذا الشهر، وليس سعر كتيّب العام الماضي."
        ctaLabel="قيّم قطعتي الآن"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
