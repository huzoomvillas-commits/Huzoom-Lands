import type { Metadata } from "next";
import { HeroAr } from "@/components/ar/HeroAr";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { WebPageSchema } from "@/components/WebPageSchema";
import { Reveal, STAGGER_DELAYS } from "@/components/Reveal";
import { LeadFormSectionAr } from "@/components/ar/LeadFormSectionAr";
import { hreflangLanguages } from "@/lib/hreflang";
import { HERO_IMAGES_AR } from "@/lib/ar";

const TITLE = "دليل الاستثمار في أراضي اللوسيل – قواعد التملّك الحر";
const DESCRIPTION =
  "تعرّف على قواعد التملّك الحر للأراضي، والأهلية، واعتبارات الاستثمار عند شراء أرض في اللوسيل، قطر، بما في ذلك Huzoom Lusail.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/lusail-land-investment/",
    languages: hreflangLanguages("/lusail-land-investment/"),
  },
};

const faqs = [
  {
    question: "ما المقصود بالتملّك الحر في سياق اللوسيل؟",
    answer:
      "يعني التملّك الحر أن بإمكان المشتري امتلاك الأرض وأي عقار عليها بشكل كامل، بما في ذلك حق البيع أو التأجير أو التوريث، وفقاً للقانون القطري. تُطرح قطع Huzoom Lusail على أساس التملّك الحر بنسبة 100%، وهو متاح للمواطنين القطريين والمستثمرين غير القطريين على حد سواء.",
  },
  {
    question: "من يحق له شراء أرض بالتملّك الحر في قطر؟",
    answer:
      "تعتمد الأهلية على الأنظمة الحالية الصادرة عن الجهات القطرية المختصة، والتي تحدّد مناطق التملّك الحر المعتمدة وأي شروط تتعلّق بالجنسية أو الإقامة. قد تتغيّر هذه الأنظمة، لذا يجب دائماً التأكد من الأهلية مباشرة مع مستشار مرخّص أو الجهة المختصة قبل الالتزام بأي مبلغ.",
  },
  {
    question: "ما الذي يجب التحقق منه قبل الاستثمار في أرض Huzoom Lusail؟",
    answer:
      "تشمل النقاط الأساسية: التأكد من حالة التملّك الحر/الإيجاري للقطعة، والتنظيم العمراني والاستخدام المسموح به، ووثائق الملكية، وإجراءات الدفع والتسجيل، وأي التزامات تجاه المطوّر أو المخطط العام. يمكن لمستشار مرخّص مساعدتك في التحقق من هذه الجوانب قبل المتابعة.",
  },
  {
    question: "هل تقدّم هزوم لاندز استشارات قانونية أو استثمارية؟",
    answer:
      "لا. هزوم لاندز بوابة معلومات واستفسار مستقلة فقط. لا تقدّم استشارات قانونية أو مالية أو استثمارية، وهي غير تابعة لأي مطوّر أو جهة حكومية. يُرجى دائماً استشارة متخصص مرخّص لاتخاذ القرارات القانونية والمالية.",
  },
];

export default function LusailLandInvestmentPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/lusail-land-investment/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "دليل الاستثمار في أراضي اللوسيل", href: "/ar/lusail-land-investment/" },
        ]}
      />

      <HeroAr
        eyebrow="دليل الاستثمار"
        title="دليل الاستثمار والتملّك الحر لأراضي اللوسيل"
        subtitle="إرشادات عامة حول التملّك الحر للأراضي، واعتبارات الأهلية، وعوامل الاستثمار للمشترين الذين يقيّمون أراضي اللوسيل وHuzoom Lusail."
        bullets={[
          "نظرة عامة على مناطق التملّك الحر في اللوسيل",
          "اعتبارات الأهلية للمشترين الأجانب",
          "أهم فحوصات العناية الواجبة قبل الشراء",
          "تواصل مع مستشار مستقل",
        ]}
        ctaLabel="تواصل عبر واتساب"
        heroImage={HERO_IMAGES_AR.skyline}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">
          فهم التملّك الحر للأراضي في اللوسيل
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-charcoal/70 sm:text-base">
          حدَّدت قطر مناطق معيّنة للتملّك الحر والإيجار الطويل، حيث تختلف
          قواعد ملكية العقارات عن باقي البلاد. وتُعد اللوسيل من أبرز وجهات
          التملّك الحر، وتجذب المقيمين والمستثمرين الدوليين المهتمين
          بأراضٍ مثل القطع المتاحة في Huzoom Lusail.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <Reveal className={STAGGER_DELAYS[0]}>
            <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
              <h3 className="text-lg font-semibold text-charcoal">قبل أن تستثمر</h3>
              <ul className="mt-4 space-y-2 text-sm text-charcoal/70">
                <li>• تأكد من حالة التملّك الحر/الإيجاري الحالية للقطعة</li>
                <li>• تحقق من التنظيم العمراني والاستخدام المسموح به للبناء</li>
                <li>• راجع سند الملكية وإجراءات التسجيل</li>
                <li>• افهم أي التزامات تجاه المطوّر أو المخطط العام</li>
              </ul>
            </div>
          </Reveal>
          <Reveal className={STAGGER_DELAYS[1]}>
            <div className="h-full rounded-xl border border-gold/30 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg">
              <h3 className="text-lg font-semibold text-charcoal">لماذا يفضّل المشترون Huzoom Lusail</h3>
              <ul className="mt-4 space-y-2 text-sm text-charcoal/70">
                <li>• موقع ضمن المدينة المخطَّطة الرائدة في قطر</li>
                <li>• قطع من 400 إلى 800+ م² بسعر ~4,700–5,200 ريال/م²</li>
                <li>• دفع نقدي أو تمويل بنكي أو خطط دفع مرنة مختارة</li>
                <li>• مخصّصة لفلل مستقلة (بدروم + أرضي + أول + ملحق علوي)</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-charcoal/50">
          هذه الصفحة مقدَّمة لأغراض المعلومات العامة فقط ولا تُشكّل
          استشارة قانونية أو مالية أو استثمارية. تُحدَّد قواعد التملّك
          الحر ومعايير الأهلية وتُحدَّث من قِبل الجهات القطرية المختصة.
          يُرجى دائماً التأكد من الأنظمة الحالية مع مستشار عقاري مرخّص أو
          مختص قانوني قبل اتخاذ قرار الاستثمار.
        </p>
      </section>

      <LeadFormSectionAr
        title="تحدّث مع مستشار مستقل"
        description="شاركنا بعض التفاصيل وسيساعدك مستشار مستقل في تقييم خيارات التملّك الحر ويطلعك على القطع المتاحة حالياً في Huzoom Lusail."
        location="lusail_investment_ar_below_content"
        formHeading="اطلب استشارة استثمارية"
        valueTrigger="تحدّث مع مستشار مستقل حول أهلية التملّك الحر وخيارات الأراضي المتاحة."
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
