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

const TITLE = "قطع فلل على الخارطة في اللوسيل – إعادة البيع وخطط الدفع";
const DESCRIPTION =
  "قطع فلل على الخارطة وأراضٍ بالتملّك الحر لإعادة البيع في اللوسيل، مباشرة من الملّاك، بالإضافة إلى خطط دفع 60:40 والدفع بعد التسليم لقطع Huzoom Lusail.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/huzoom-lusail-plot-resale-payment-plans/",
    languages: hreflangLanguages("/huzoom-lusail-plot-resale-payment-plans/"),
  },
};

const faqs = [
  {
    question: "هل قطعة إعادة البيع آمنة مثل الشراء الجديد من المطوّر؟",
    answer:
      "تحمل قطعة إعادة البيع حقوق التملّك الحر نفسها بمجرد نقل السند عبر وزارة العدل. تنطبق إجراءات العناية الواجبة المعتادة — التأكد من سلامة السند وعدم وجود التزامات معلَّقة — على أي عملية شراء لقطعة معاد بيعها.",
  },
  {
    question: "ما هي الدفعة الأولى المطلوبة عادة في خطة الدفع؟",
    answer:
      "تختلف هياكل الدفعة الأولى والأقساط حسب البائع والعرض — وسيتم تأكيد الشروط الحالية لكل قطعة محدّدة عند طلب قائمة إعادة البيع.",
  },
  {
    question: "هل تؤثّر خطط الدفع على سرعة استلامي لسند الملكية؟",
    answer:
      "يكتمل نقل السند الكامل عادة بمجرد سداد كامل قيمة القطعة أو وفق الشروط المتَّفق عليها مع البائع؛ يُرجى التأكد من الجدول الزمني المحدَّد لأي خطة قبل الالتزام.",
  },
  {
    question: "هل توجد قطع أراضٍ أرخص للبيع في اللوسيل ضمن خطة دفع؟",
    answer:
      "تُعد قطع إعادة البيع ونطاقات المساحات الأصغر عادة أسهل نقاط دخول ضمن خطة دفع، رغم أن مفهوم \"الأرخص\" نسبي — فالسعر لا يزال يعكس الموقع والطلب. يُرجى تزويدنا بميزانيتك والمساحة المفضّلة وسنرشدك لأكثر الخيارات الحالية كفاءةً من حيث التكلفة.",
  },
];

export default function LusailPlotResalePaymentPlansPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/huzoom-lusail-plot-resale-payment-plans/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "إعادة البيع وخطط الدفع", href: "/ar/huzoom-lusail-plot-resale-payment-plans/" },
        ]}
      />

      <HeroAr
        eyebrow="إعادة البيع · خطط الدفع"
        title="أرض بالتملّك الحر في اللوسيل دون دفع 100% نقداً مقدّماً"
        subtitle="قطع إعادة بيع مباشرة من الملّاك الحاليين، بالإضافة إلى خطط دفع منظَّمة 60:40 والدفع بعد التسليم — تملّك حر بشروط تناسب تدفقك النقدي."
        bullets={[
          "قطع إعادة بيع مباشرة من الملّاك",
          "خيارات 60:40 والدفع بعد التسليم",
          "نفس التنظيم العمراني وحالة التملّك الحر",
          "نقل السند عبر وزارة العدل",
        ]}
        ctaLabel="اطّلع على خطط الدفع"
        heroImage={HERO_IMAGES_AR.landForSale}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "قطع إعادة بيع مباشرة من الملّاك",
                body: "غالباً بأسعار أقل من أسعار المطوّر الحالية لنفس نطاقات المساحة من 400 إلى 800+ م².",
              },
              {
                lead: "خطط منظَّمة مثل 60:40 أو الدفع بعد التسليم",
                body: "تقلّل النقد المطلوب مقدَّماً مقارنة بمبلغ مقطوع يتراوح بين 1.9 و4.1 مليون ريال قطري.",
              },
              {
                lead: "نفس التنظيم العمراني (B+G+1+P) وحالة التملّك الحر",
                body: "كما في المخزون الجديد — تحمل قطعة إعادة البيع حقوق ملكية متطابقة.",
              },
              {
                lead: "لا يزال نقل السند يتم عبر وزارة العدل",
                body: "سواء اشتريت قطعة جديدة أو من مالك حالي.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="هيكل الدفع لا يغيّر أهليتك للإقامة">
            <p>
              سواء تم الشراء نقداً أو عبر إعادة بيع أو خطة منظَّمة، تُقيَّم
              الأرض بالتملّك الحر في اللوسيل وفق حدود الإقامة بالاستثمار
              نفسها بمجرد اكتمال التملّك الكامل — 730,000 و3,650,000+
              ريال قطري، وفق الأهلية والموافقة. يُرجى ملاحظة أن النظر في
              الإقامة الدائمة يتطلّب عادة أن يكون الاستثمار مملوكاً بالكامل؛
              يُرجى التأكد من كيفية تأثير خطة الدفع أو نظام الأقساط على
              توقيت الأهلية مع مستشار مرخّص قبل الاعتماد عليها في طلب
              الإقامة.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="احصل على قوائم إعادة البيع وخيارات خطط الدفع"
        description="مخزون إعادة البيع الحالي وهياكل الدفع المتاحة تُرسل مباشرة عبر واتساب — دون أي التزام."
        location="resale_payment_plans_ar_below_content"
        formHeading="احصل على قوائم إعادة البيع وخيارات خطط الدفع"
        valueTrigger="مخزون إعادة البيع الحالي وهياكل الدفع المتاحة تُرسل مباشرة عبر واتساب — دون أي التزام."
        ctaLabel="اطّلع على خطط الدفع"
      />

      <ClosingCTAAr
        text="نادراً ما تُعلن قطع إعادة البيع بشروط مرنة للعامة — يفضّل الملّاك بيعاً مباشراً وسرّياً. احصل على قائمة إعادة البيع الحالية قبل نفادها."
        ctaLabel="احصل على قائمة إعادة البيع اليوم"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
