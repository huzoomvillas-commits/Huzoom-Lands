import type { Metadata } from "next";
import { HeroAr } from "@/components/ar/HeroAr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { PricingTableAr } from "@/components/ar/PricingTableAr";
import { BuyerKeyDetailsAr } from "@/components/ar/BuyerKeyDetailsAr";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "قطع Huzoom Lusail للبيع – المساحات والأسعار والتملّك الحر";
const DESCRIPTION =
  "قطع للبيع في Huzoom Lusail من 400 إلى 800+ متر مربع. متوسط الأسعار 4,700–5,200 ريال قطري/م². تملّك حر 100%، متاح للمستثمرين الأجانب.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ar/huzoom-lusail/", languages: hreflangLanguages("/huzoom-lusail/") },
};

const faqs = [
  {
    question: "ما هي مساحات القطع المعروضة للبيع في Huzoom Lusail؟",
    answer:
      "تتراوح المساحات المتاحة عادة بين 400 و800+ متر مربع، وتشمل قطعاً قياسية وملاصقة لحدائق بمساحة 400 و480 متراً مربعاً، وقطعاً وسطى وزاوية بمساحة 555 متراً مربعاً، وقطع فلل كبيرة وزاوية بمساحة 800–833 متراً مربعاً. يمكنك تقديم الطلب للحصول على قائمة القطع الحالية بالتفصيل.",
  },
  {
    question: "كم تبلغ تكلفة الأرض في Huzoom Lusail؟",
    answer:
      "يتراوح متوسط السعر بين 4,700 و5,200 ريال قطري للمتر المربع، ويختلف حسب موقع القطعة — وسطى، زاوية مميزة، شارع رئيسي، أو ملاصقة لحديقة. تتراوح الأسعار الإجمالية من نحو 1.9 مليون ريال لقطعة وسطى بمساحة 400 متر مربع إلى 4.1 مليون ريال لقطعة فيلا كبيرة بمساحة 800+ متر مربع. راجع جدول الأسعار أدناه للتفاصيل الكاملة.",
  },
  {
    question: "هل يمكنني شراء أرض فيلا بالتملّك الحر في Huzoom Lusail كأجنبي؟",
    answer:
      "نعم. تُطرح قطع Huzoom Lusail على أساس التملّك الحر بنسبة 100%، وهو متاح للمواطنين القطريين والمستثمرين غير القطريين على حد سواء، وفقاً للأنظمة المعمول بها من الجهات القطرية المختصة. القطع مخصّصة لبناء فلل خاصة، أي أن شراء أرض فيلا بالتملّك الحر هنا يعني امتلاكاً كاملاً للأرض وأي بناء عليها.",
  },
  {
    question: "ماذا يمكنني أن أبني على قطعة في Huzoom Lusail؟",
    answer:
      "القطع مخصّصة لفلل سكنية مستقلة، عادة حتى بدروم + طابق أرضي + طابق أول + ملحق علوي، وفقاً للمخطط العام وأنظمة البناء المعمول بها في تلك المنطقة. يُرجى التأكد من متطلبات البناء الحالية مع مستشار قبل الشراء.",
  },
  {
    question: "ما هي خطط الدفع المتاحة لقطع Huzoom Lusail؟",
    answer:
      "تتوفر القطع بشكل أساسي عبر الدفع النقدي المباشر أو التمويل البنكي. تقدّم بعض عروض إعادة البيع خطط دفع مرنة مثل 60:40 أو الدفع بعد التسليم. يُرجى التأكد من الشروط الحالية لأي قطعة محددة مع مستشار.",
  },
];

export default function HuzoomLusailPageAr() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/ar/huzoom-lusail/" locale="ar" />
      <Breadcrumbs items={[{ label: "الرئيسية", href: "/ar/" }, { label: "قطع Huzoom Lusail", href: "/ar/huzoom-lusail/" }]} />

      <HeroAr
        eyebrow="قطع Huzoom Lusail"
        title="قطع للبيع في Huzoom Lusail"
        subtitle="أراضٍ سكنية بالتملّك الحر في Huzoom Lusail، من 400 إلى 800+ متر مربع، بمتوسط أسعار يتراوح بين 4,700 و5,200 ريال قطري للمتر المربع — للمشترين والمستثمرين المؤهّلين."
        bullets={[
          "قطع فلل من 400 إلى 800+ متر مربع",
          "متوسط السعر ~4,700 – 5,200 ريال قطري/م²",
          "تملّك حر 100% — للقطريين والأجانب",
          "قوائم قطع موثّقة من مستشار عند الطلب",
        ]}
        ctaLabel="تواصل عبر واتساب"
        heroImage={HERO_IMAGES_AR.community}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          مساحات وأسعار قطع Huzoom Lusail
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          أسعار إرشادية لمختلف مساحات ومواقع القطع المتاحة في Huzoom
          Lusail، المرحلتان 1 و2.
        </p>
        <div className="mt-8">
          <PricingTableAr />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            تفاصيل أساسية للمشترين
          </h2>
          <div className="mt-8">
            <BuyerKeyDetailsAr />
          </div>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على أحدث قائمة الأسعار والقطع المتاحة"
        description="شاركنا بعض التفاصيل وسيرسل لك مستشار عقاري القطع المتاحة الحالية في Huzoom Lusail، والأسعار الدقيقة، وخيارات الدفع."
        location="huzoom_lusail_ar_below_pricing"
        formHeading="اطلب قائمة القطع المتاحة والأسعار"
        valueTrigger="احصل على مساحات وأسعار قطع Huzoom Lusail وتفاصيل التملّك الحر."
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
