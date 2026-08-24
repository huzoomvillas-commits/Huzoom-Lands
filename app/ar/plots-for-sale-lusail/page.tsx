import type { Metadata } from "next";
import { HeroAr } from "@/components/ar/HeroAr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { Reveal } from "@/components/Reveal";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "قطع سكنية وتجارية للبيع في اللوسيل";
const DESCRIPTION =
  "قارن بين قطع الفلل السكنية والأراضي التجارية المعروضة للبيع في اللوسيل، قطر. المساحات والاستخدامات وكيفية طلب الأسعار الحالية.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/plots-for-sale-lusail/",
    languages: hreflangLanguages("/plots-for-sale-lusail/"),
  },
};

const faqs = [
  {
    question: "ما الفرق بين القطع السكنية والتجارية؟",
    answer:
      "تُخصَّص القطع السكنية في اللوسيل عادة لبناء فلل خاصة أو مبانٍ سكنية منخفضة الارتفاع، بينما تسمح القطع التجارية بأنشطة تجزئة أو مكتبية أو متعددة الاستخدامات. يُحدَّد الاستخدام المسموح به وفق التنظيم العمراني الخاص بكل قطعة.",
  },
  {
    question: "أي نوع من القطع يناسب المستثمرين مقابل المستخدمين النهائيين؟",
    answer:
      "غالباً ما يهتم المستخدمون النهائيون الباحثون عن منزل عائلي بالقطع السكنية القياسية إلى المتوسطة (400–555 متراً مربعاً). أما المستثمرون الباحثون عن دخل إيجاري أو إعادة بيع، فيفضّلون أحياناً قطع الفلل الأكبر بمساحة 800+ متر مربع أو الأراضي التجارية/متعددة الاستخدامات — ويمكن للمستشار مساعدتك في اختيار النوع المناسب لأهدافك.",
  },
  {
    question: "هل يمكن تحويل قطعة تجارية في اللوسيل إلى استخدام سكني أو العكس؟",
    answer:
      "يُحدَّد التنظيم العمراني والاستخدام المسموح به من قِبل المطوّر والجهات المحلية، وهو أمر لا يمكن للمشتري تغييره بشكل مستقل عادة. يُرجى التأكد من التنظيم الحالي وإمكانية أي تحويل مع مستشار مرخّص قبل الشراء.",
  },
];

export default function PlotsForSaleLusailPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/plots-for-sale-lusail/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "قطع للبيع في اللوسيل", href: "/ar/plots-for-sale-lusail/" },
        ]}
      />

      <HeroAr
        eyebrow="سكني مقابل تجاري"
        title="قطع سكنية وتجارية للبيع في اللوسيل"
        subtitle="قارن بين قطع الفلل والأراضي التجارية في اللوسيل وHuzoom Lusail — بما يناسب هدفك، سواء كان سكناً خاصاً أو مشروعاً استثمارياً."
        bullets={[
          "قطع فلل سكنية بنطاقات مساحات متعددة",
          "خيارات تجارية ومتعددة الاستخدامات",
          "إرشاد مطابق لهدف الشراء",
          "قوائم أسعار حالية عند الطلب",
        ]}
        ctaLabel="تواصل عبر واتساب"
        heroImage={HERO_IMAGES_AR.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          اختيار نوع القطعة المناسب
        </h2>
        <Reveal className="mt-8">
          <div className="overflow-x-auto rounded-2xl border border-gold/30 shadow-sm">
            <table className="w-full min-w-[560px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-charcoal/10 bg-cream text-xs font-semibold uppercase tracking-wide text-charcoal/60">
                  <th className="py-3.5 ps-5 pe-4">نوع القطعة</th>
                  <th className="py-3.5 pe-4">المساحة المعتادة</th>
                  <th className="py-3.5 pe-5">الأنسب لـ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10 bg-white">
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 ps-5 pe-4 font-medium text-charcoal">قياسية / ملاصقة لحديقة</td>
                  <td className="py-3 pe-4 text-charcoal/70">400 – 480 م²</td>
                  <td className="py-3 pe-5 text-charcoal/70">مشترو الأراضي لأول مرة، الفلل العائلية</td>
                </tr>
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 ps-5 pe-4 font-medium text-charcoal">وسطى / زاوية</td>
                  <td className="py-3 pe-4 text-charcoal/70">555 م²</td>
                  <td className="py-3 pe-5 text-charcoal/70">فلل مخصّصة أكبر، عائلات ممتدة</td>
                </tr>
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 ps-5 pe-4 font-medium text-charcoal">فيلا كبيرة / زاوية</td>
                  <td className="py-3 pe-4 text-charcoal/70">800 – 833 م²</td>
                  <td className="py-3 pe-5 text-charcoal/70">عقارات فاخرة، مستثمرون طويلو الأمد</td>
                </tr>
                <tr className="transition-colors hover:bg-gold/[0.06]">
                  <td className="py-3 ps-5 pe-4 font-medium text-charcoal">تجارية / متعددة الاستخدامات</td>
                  <td className="py-3 pe-4 text-charcoal/70">حسب القطعة</td>
                  <td className="py-3 pe-5 text-charcoal/70">مستثمرون، تجزئة ومطوّرون متعددو الاستخدامات</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Reveal>
      </section>

      <LeadFormSectionAr
        title="احصل على قوائم القطع حسب النوع"
        description="أخبرنا إن كنت تبحث عن قطعة سكنية أو تجارية وسيرسل لك مستشار عقاري الخيارات المطابقة وأسعارها."
        location="plots_for_sale_lusail_ar_below_content"
        formHeading="اطلب قائمة القطع المتاحة والأسعار"
        valueTrigger="أخبرنا عن هدفك — سكني أو تجاري — لنرسل لك القطع المناسبة."
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
