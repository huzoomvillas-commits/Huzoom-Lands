import type { Metadata } from "next";
import Link from "next/link";
import { HeroAr } from "@/components/ar/HeroAr";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { PricingTableAr } from "@/components/ar/PricingTableAr";
import { BuyerKeyDetailsAr } from "@/components/ar/BuyerKeyDetailsAr";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import { Reveal, STAGGER_DELAYS } from "@/components/Reveal";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "أرض للبيع في Huzoom Lusail، قطر | قطع سكنية وفلل";
const DESCRIPTION =
  "تعرّف على الأراضي المتاحة للبيع في Huzoom Lusail، قطر. قارن مساحات القطع السكنية والتجارية، والأسعار، وتفاصيل الاستثمار بالتملّك الحر من بوابة استشارية مستقلة.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ar/", languages: hreflangLanguages("/") },
};

const faqs = [
  {
    question: "هل يمكن للأجانب شراء أرض في Huzoom Lusail؟",
    answer:
      "نعم. تُطرح الأراضي في Huzoom Lusail على أساس التملّك الحر بنسبة 100%، وهو متاح للمواطنين القطريين والمستثمرين غير القطريين على حد سواء. تحدَّد قواعد التملّك الحر من قِبل الجهات القطرية المختصة وقد تُحدَّث دورياً، لذا يُنصح دائماً بالتأكد من الأهلية الحالية مع مستشار عقاري مرخّص قبل اتخاذ القرار.",
  },
  {
    question: "ما هي مساحات القطع المتاحة في Huzoom Lusail؟",
    answer:
      "تتراوح المساحات المتاحة عادة بين 400 و800+ متر مربع، وتشمل قطعاً بمساحة 400 و480 و555 و800–833 متراً مربعاً، موزّعة بين القطع الوسطى والزاوية والواجهة الرئيسية والملاصقة للحدائق. يمكنك تقديم طلب للحصول على قائمة القطع الحالية بالمساحات والأسعار الدقيقة.",
  },
  {
    question: "هل الأراضي في اللوسيل تملّك حر أم إيجار طويل الأمد؟",
    answer:
      "تُطرح قطع Huzoom Lusail على أساس التملّك الحر بنسبة 100%. قد تختلف شروط التملّك في مناطق أخرى من اللوسيل حسب المنطقة والقطعة، لذا من المهم التأكد من حالة التملّك الحر الخاصة بأي قطعة قبل اتخاذ قرار الشراء.",
  },
  {
    question: "ما هو نطاق أسعار القطع في Huzoom Lusail؟",
    answer:
      "يتراوح متوسط السعر بين 4,700 و5,200 ريال قطري للمتر المربع، ويختلف حسب الموقع — قطعة وسطى أو زاوية، على شارع رئيسي، أو ملاصقة لحديقة أو مسجد. تتراوح الأسعار الإجمالية من نحو 1.9 مليون ريال لقطعة وسطى بمساحة 400 متر مربع إلى 4.1 مليون ريال لقطعة كبيرة بمساحة 800+ متر مربع. يمكنك طلب أحدث قائمة أسعار من خلال نموذج التواصل.",
  },
  {
    question: "ما هي شروط الدفع والتنظيم العمراني؟",
    answer:
      "تتوفر القطع بشكل أساسي عبر الدفع النقدي المباشر أو التمويل البنكي، مع تقديم بعض عروض إعادة البيع لخطط دفع مرنة مثل 60:40 أو الدفع بعد التسليم. القطع مخصّصة لفلل سكنية مستقلة، عادة بدروم + طابق أرضي + طابق أول + ملحق علوي.",
  },
  {
    question: "هل هزوم لاندز منصة رسمية تابعة لمطور أو جهة حكومية؟",
    answer:
      "لا. هزوم لاندز (huzoomlands.com) بوابة معلومات واستشارات عقارية مستقلة. وهي ليست منصة رسمية لأي مطور رئيسي أو جهة حكومية أو سلطة رسمية في قطر. المعلومات المقدَّمة هي لأغراض الاستفسار والتوعية لمشتري العقارات فقط.",
  },
];

export default function HomePageAr() {
  return (
    <>
      <WebPageSchema name={TITLE} description={DESCRIPTION} path="/ar/" locale="ar" />

      <HeroAr
        eyebrow="Huzoom Lusail · اللوسيل، قطر"
        title="أرض للبيع في Huzoom Lusail، قطر"
        subtitle="بوابة استشارية مستقلة تغطي القطع السكنية والتجارية المتاحة في Huzoom Lusail — المساحات، والأسعار الإرشادية، وتفاصيل الاستثمار بالتملّك الحر للمشترين المؤهّلين."
        bullets={[
          "قطع سكنية من 400 إلى 800+ متر مربع",
          "متوسط الأسعار ~4,700 – 5,200 ريال قطري/م²",
          "تملّك حر 100% — متاح للمستثمرين الأجانب",
          "استشارة مستقلة — بلا تبعية لأي مطور",
        ]}
        ctaLabel="تواصل عبر واتساب"
        heroImage={HERO_IMAGES_AR.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          لماذا يهتم المشترون بـ Huzoom Lusail
        </h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "موقع متميّز في اللوسيل",
              body: "تقع Huzoom Lusail ضمن المدينة المخطَّطة الرائدة في قطر، بالقرب من الأحياء الرئيسية والبنية التحتية والمرافق المستقبلية.",
            },
            {
              title: "تملّك حر بنسبة 100%",
              body: "قطع Huzoom Lusail تُطرح بنظام التملّك الحر، وهو متاح للمواطنين القطريين والمستثمرين غير القطريين على حد سواء.",
            },
            {
              title: "مساحات مرنة تناسب الجميع",
              body: "من القطع القياسية بمساحة 400 متر مربع إلى قطع الفلل الكبيرة والزاوية بمساحة 800+ متر مربع، بما يناسب مختلف الميزانيات.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} className={STAGGER_DELAYS[i] ?? ""}>
              <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                <h3 className="text-lg font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            مساحات وأسعار قطع Huzoom Lusail الإرشادية
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
            تتراوح المساحات المتاحة عادة بين 400 و800+ متر مربع، بمتوسط
            أسعار يتراوح بين 4,700 و5,200 ريال قطري للمتر المربع حسب موقع
            القطعة.
          </p>
          <div className="mt-8">
            <PricingTableAr />
          </div>
          <div className="mt-10">
            <h3 className="text-lg font-semibold text-charcoal">
              تفاصيل أساسية للمشترين
            </h3>
            <div className="mt-4">
              <BuyerKeyDetailsAr />
            </div>
          </div>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على أحدث قائمة الأسعار والقطع المتاحة"
        description="شاركنا بعض التفاصيل وسيرسل لك مستشار عقاري القطع المتاحة الحالية في Huzoom Lusail، والأسعار الدقيقة، وخيارات الدفع لمساحة القطعة التي تفضّلها."
        location="home_ar_below_pricing"
        formHeading="اطلب قائمة القطع المتاحة والأسعار"
        valueTrigger="احصل على مساحات وأسعار قطع Huzoom Lusail وتفاصيل التملّك الحر."
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
              الاستثمار بالتملّك الحر في اللوسيل
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
              تُطرح أراضي Huzoom Lusail على أساس التملّك الحر بنسبة 100%،
              وهو متاح للمواطنين القطريين والمستثمرين غير القطريين على حد
              سواء. وتواصل هذه المنطقة جذب اهتمام المستثمرين الباحثين عن
              نمو رأسمالي طويل الأمد، إلى جانب المستخدمين النهائيين
              الراغبين في بناء فلل مخصّصة.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/70 sm:text-base">
              تُحدَّد قواعد التملّك الحر والجنسيات المؤهّلة وأنظمة التخطيط
              العمراني وتُحدَّث من قِبل الجهات القطرية المختصة. هذه الصفحة
              للاسترشاد العام فقط — يُرجى دائماً التأكد من حالة التملّك
              الحر الحالية والمتطلبات القانونية مع مستشار مرخّص قبل الشراء.
            </p>
            <Link
              href="/ar/lusail-land-investment/"
              className="mt-6 inline-block border-b-2 border-gold text-sm font-semibold text-charcoal hover:text-gold"
            >
              ← اقرأ دليل الاستثمار الكامل في أراضي اللوسيل
            </Link>
          </div>
          <Reveal>
            <div className="rounded-xl border border-gold/30 bg-white p-8 shadow-sm transition-all duration-300 hover:border-gold hover:shadow-lg">
              <h3 className="text-lg font-semibold text-charcoal">
                استكشف حسب الصفحة
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li>
                  <Link href="/ar/huzoom-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    ← قطع Huzoom Lusail للبيع
                  </Link>
                </li>
                <li>
                  <Link href="/ar/land-for-sale-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    ← أراضٍ للبيع في اللوسيل، قطر
                  </Link>
                </li>
                <li>
                  <Link href="/ar/plots-for-sale-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    ← القطع السكنية والتجارية في اللوسيل
                  </Link>
                </li>
                <li>
                  <Link href="/ar/lusail-land-investment/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    ← دليل الاستثمار في أراضي اللوسيل
                  </Link>
                </li>
                <li>
                  <Link href="/ar/cheap-land-for-sale-huzoom-lusail/" className="font-medium text-charcoal transition-colors hover:text-gold">
                    ← أراضٍ اقتصادية للبيع في Huzoom Lusail
                  </Link>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
