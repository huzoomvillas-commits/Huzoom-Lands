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

const TITLE = "قطع زاوية حصرية VIP خارج السوق العام في Huzoom Lusail";
const DESCRIPTION =
  "وصول حصري وخاص إلى قطع زاوية وملاصقة للحدائق مميّزة في Huzoom Lusail، تُطرح أولاً على دائرة مختارة من المستثمرين المغتربين وأصحاب الثروات العالية.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/ar/vip-off-market-huzoom-lusail-plots/",
    languages: hreflangLanguages("/vip-off-market-huzoom-lusail-plots/"),
  },
};

const faqs = [
  {
    question: "هل هناك تكلفة للانضمام إلى قائمة الوصول الخاصة؟",
    answer:
      "لا — الوصول إلى القائمة الخاصة مجاني للمتقدّمين المؤهّلين؛ وتساعد خطوة فحص مختصرة في الحفاظ على السرّية لكلا الطرفين، المشترين والبائعين.",
  },
  {
    question: "كيف يتم تحديد \"الأهلية\" للوصول الحصري VIP؟",
    answer:
      "يُقيَّم المتقدّمون عادة بناءً على نطاق الميزانية المُصرَّح بها ونيّة الشراء. يساعد هذا في ضمان عرض القطع الحصرية على مشترين جادّين فعلاً.",
  },
  {
    question: "هل ستتم مشاركة معلوماتي مع مشترين آخرين أو الجمهور؟",
    answer:
      "لا. تُدار قوائم القطع الحصرية وبيانات المتقدّمين بموجب اتفاقية سرّية، ولا تُنشر أو تُشارك علناً.",
  },
];

export default function VipOffMarketCornerPlotsPageAr() {
  return (
    <>
      <WebPageSchema
        name={TITLE}
        description={DESCRIPTION}
        path="/ar/vip-off-market-huzoom-lusail-plots/"
        locale="ar"
      />
      <Breadcrumbs
        items={[
          { label: "الرئيسية", href: "/ar/" },
          { label: "قطع حصرية VIP", href: "/ar/vip-off-market-huzoom-lusail-plots/" },
        ]}
      />

      <HeroAr
        eyebrow="وصول خاص · عبر التقديم"
        title="أفضل قطع الزاوية في Huzoom Lusail لا تصل أبداً إلى السوق العام"
        subtitle="مخزون خاص من قطع الزاوية والملاصقة للحدائق المميّزة، يُطرح أولاً على دائرة مختارة من المستثمرين المغتربين وأصحاب الثروات العالية، قبل الإعلان العام."
        bullets={[
          "قطع زاوية وملاصقة للحدائق مميّزة",
          "أولوية اطّلاع قبل الطرح العام",
          "تغطية كاملة للمساحات من 400 إلى 800+ م²",
          "كل قطعة موثَّقة قبل عرضها عليك",
        ]}
        ctaLabel="اطلب الوصول الخاص"
        heroImage={HERO_IMAGES_AR.map}
      />

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">أبرز مزايا العرض</h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">
          مختارة خصيصاً للاستثمار العقاري في قطر: قطع عالية العائد
          مُنتقاة حسب الموقع والندرة وقوة إعادة البيع طويلة الأمد، وليس
          المساحة فقط.
        </p>
        <div className="mt-8 max-w-3xl">
          <ValueProps
            items={[
              {
                lead: "قطع زاوية وملاصقة للحدائق",
                body: "تُسعَّر تاريخياً بعلاوة (~5,220–5,375 ريال قطري/م²) لموقعها وقوة إعادة بيعها طويلة الأمد.",
              },
              {
                lead: "أولوية اطّلاع قبل الطرح العام",
                body: "— تُعرض القطع الحصرية على القائمة الخاصة قبل أي تسويق أوسع.",
              },
              {
                lead: "تغطية كاملة للمساحات من 400 إلى 800+ م²",
                body: "من قطعة زاوية مميّزة واحدة إلى قطعة عقارية خاصة كبيرة.",
              },
              {
                lead: "كل قطعة موثَّقة بالكامل",
                body: "— تنظيم عمراني (B+G+1+P) مؤكَّد وسند نظيف قبل عرضها عليك، قبل أن تقضي وقتاً في تقييمها.",
              },
            ]}
          />
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <LegalCalloutAr title="مهيّأة للنمو الرأسمالي والإقامة معاً">
            <p>
              تحمل قطع الزاوية والمواقع المميّزة عادة أعلى الأسعار لكل متر
              مربع في Huzoom Lusail، وهو أمر مهم إذا كنت تخطط لشراء يستهدف
              حد النظر في الإقامة الدائمة البالغ 3,650,000 ريال قطري أو
              أكثر ضمن قطعة واحدة بدلاً من دمج عدة قطع. تبقى الإقامة
              الدائمة تقديرية ومحدودة بحصص وتخضع لموافقة حكومية — هذه
              القائمة مقدَّمة للتخطيط الاستثماري، وليست ضماناً للإقامة.
              يُرجى التأكد من الأهلية مع مستشار مرخّص.
            </p>
          </LegalCalloutAr>
        </div>
      </section>

      <LeadFormSectionAr
        title="قدّم طلباً للوصول الحصري لقطع الزاوية"
        description="يستلم المتقدّمون المؤهّلون قائمة القطع الحصرية الحالية عبر واتساب خلال 24 ساعة، بموجب اتفاقية سرّية."
        location="vip_off_market_ar_below_content"
        formHeading="قدّم طلباً للوصول الحصري لقطع الزاوية"
        valueTrigger="يستلم المتقدّمون المؤهّلون قائمة القطع الحصرية الحالية عبر واتساب خلال 24 ساعة، بموجب اتفاقية سرّية."
        ctaLabel="اطلب الوصول الخاص"
      />

      <ClosingCTAAr
        text="عضوية القائمة الخاصة محدودة وتُراجَع دورياً. بمجرد إسناد قطعة زاوية لأحد الأعضاء، تُحذف نهائياً من القائمة."
        ctaLabel="قدّم طلب الوصول VIP"
      />

      <FAQSection title="الأسئلة الشائعة" faqs={faqs} />
    </>
  );
}
