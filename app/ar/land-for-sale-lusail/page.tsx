import type { Metadata } from "next";
import { HeroAr } from "@/components/ar/HeroAr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { Reveal, STAGGER_DELAYS } from "@/components/Reveal";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "أراضٍ للبيع في اللوسيل، قطر – قطع تملّك حر واستثمارية";
const DESCRIPTION =
  "نظرة شاملة على الأراضي المعروضة للبيع في اللوسيل، قطر، بما في ذلك Huzoom Lusail. قارن بين الأحياء والمساحات واعتبارات الاستثمار بالتملّك الحر.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/land-for-sale-lusail/",
    languages: hreflangLanguages("/land-for-sale-lusail/"),
  },
};

const faqs = [
  {
    question: "أين يمكن للأجانب شراء أرض في اللوسيل؟",
    answer:
      "تضم اللوسيل مناطق مخصّصة للتملّك الحر مفتوحة أمام الملكية الأجنبية، من بينها مناطق مثل Huzoom Lusail. تُحدَّد المناطق المؤهّلة وقواعد الملكية من قِبل الجهات القطرية المختصة وقد تُحدَّث دورياً — يُرجى دائماً التأكد من الحالة الراهنة قبل الشراء.",
  },
  {
    question: "ما هي الأحياء التي تتوفر فيها أراضٍ داخل اللوسيل؟",
    answer:
      "يتكوّن المخطط العام للوسيل من عدة أحياء سكنية، منها Huzoom Lusail، ومدينة الياسمين، والخرائج، وجبل ثعيلب، إلى جانب مناطق واجهة بحرية مثل جزيرة قطيفان الشمالية. تُعد Huzoom Lusail حالياً المنطقة الرئيسية لبيع القطع السكنية والتجارية المستقلة؛ يختلف التوفّر في الأحياء الأخرى ويُنصح بالتأكد منه مع مستشار.",
  },
  {
    question: "كيف تختلف أسعار الأراضي في اللوسيل حسب مساحة القطعة؟",
    answer:
      "تتناسب الأسعار عموماً مع مساحة القطعة وموقعها — من القطع السكنية القياسية الأصغر إلى أراضي الفلل الفاخرة والتجارية الأكبر. يمكنك تقديم طلب للحصول على الأسعار الحالية عبر مختلف نطاقات المساحات التي تهمّك.",
  },
];

export default function LandForSaleLusailPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/land-for-sale-lusail/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "أراضٍ للبيع في اللوسيل", href: "/ar/land-for-sale-lusail/" },
        ]}
      />

      <HeroAr
        eyebrow="اللوسيل، قطر"
        title="أراضٍ للبيع في اللوسيل، قطر"
        subtitle="نظرة شاملة على فرص الأراضي المتاحة في مختلف أنحاء اللوسيل، بما في ذلك منطقة قطع Huzoom Lusail — للمشترين الذين يقارنون بين الأحياء والمساحات وإمكانات الاستثمار."
        bullets={[
          "تغطية لأهم مناطق الأراضي في اللوسيل",
          "خيارات سكنية وتجارية",
          "إرشادات التملّك الحر للمشترين الأجانب",
          "استفسار مستقل بلا التزام",
        ]}
        ctaLabel="تواصل عبر واتساب"
        heroImage={HERO_IMAGES_AR.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          اللوسيل: مدينة قطر المخطَّطة للتملّك الحر
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
          تُعد اللوسيل واحدة من أكبر المدن المخطَّطة في قطر، وتجمع بين
          أحياء سكنية وتجارية ومتعددة الاستخدامات على طول الساحل شمال
          الدوحة. وتُعرف بأنها وجهة رئيسية للاستثمار بالتملّك الحر، وتمثّل
          Huzoom Lusail إحدى مناطق الأراضي المتاحة لبناء الفلل المستقلة
          والمشاريع التجارية.
        </p>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {[
            { title: "أراضٍ سكنية", body: "قطع فلل قياسية ومتوسطة وكبيرة للتطوير الخاص." },
            { title: "أراضٍ تجارية", body: "قطع متعددة الاستخدامات وتجارية تناسب المشاريع الاستثمارية." },
            { title: "مناطق استثمارية", body: "مناطق تملّك حر متاحة للمشترين الأجانب المؤهّلين، وفق الأنظمة المعمول بها." },
          ].map((c, i) => (
            <Reveal key={c.title} className={STAGGER_DELAYS[i] ?? ""}>
              <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                <h3 className="text-lg font-semibold text-charcoal">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
            أحياء المخطَّط العام للوسيل
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
            نظرة سريعة على الأحياء السكنية التي يتكوّن منها المخطط العام
            للوسيل — لمن يبحث عن خيارات إلى جانب Huzoom Lusail.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Huzoom Lusail",
                body: "قطع فلل وتجارية مستقلة بالتملّك الحر، من 400 إلى 800+ متر مربع. المنطقة الرئيسية حالياً لبيع الأراضي.",
              },
              {
                title: "مدينة الياسمين",
                body: "حي سكني ضمن المخطط العام للوسيل؛ يختلف توفّر الأراضي والجدول الزمني حسب المرحلة.",
              },
              {
                title: "الخرائج",
                body: "إحدى المناطق السكنية المخصّصة في اللوسيل — يُرجى التأكد من حالة طرح القطع الحالية مع مستشار.",
              },
              {
                title: "جبل ثعيلب",
                body: "حي سكني آخر في اللوسيل؛ يجب التحقق من أسعار القطع ومراحل الطرح مباشرة.",
              },
            ].map((d, i) => (
              <Reveal key={d.title} className={STAGGER_DELAYS[i] ?? ""}>
                <div className="h-full rounded-xl border border-gold/30 bg-cream p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
                  <h3 className="text-base font-semibold text-charcoal">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 max-w-2xl text-xs leading-relaxed text-charcoal/50">
            تُحدَّد أسماء وحدود الأحياء من قِبل المطوّر الرئيسي للوسيل وقد
            تتغيّر. Huzoom Lusail هي المنطقة التي نتابع مخزونها الحالي؛
            بالنسبة للأحياء الأخرى، يمكننا التأكد من الحالة الراهنة معك
            مباشرة.
          </p>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على أحدث القطع المتاحة في اللوسيل"
        description="شاركنا بعض التفاصيل وسيرسل لك مستشار عقاري الأراضي المتاحة الحالية، والأسعار، وإرشادات التملّك الحر في Huzoom Lusail ومناطق اللوسيل الأخرى."
        location="land_for_sale_lusail_ar_below_content"
        formHeading="اطلب قائمة القطع المتاحة والأسعار"
        valueTrigger="احصل على تفاصيل الأراضي المتاحة في اللوسيل مباشرة عبر واتساب."
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
