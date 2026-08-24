// Arabic-locale constants for the /ar/ subtree. Kept separate from
// lib/constants.ts so the English site's data is never touched by
// Arabic-specific edits.
import {
  WHATSAPP_NUMBER,
  BROKERAGE_NAME,
  BROKERAGE_CR,
  BROKERAGE_LICENSE,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "./constants";

export { PHONE_DISPLAY, PHONE_TEL };

export const WHATSAPP_MESSAGE_AR =
  "مرحباً، أنا مهتم بمعرفة الأراضي المتاحة للبيع في Huzoom Lusail باللوسيل. يرجى التواصل معي بالتفاصيل.";
export const WHATSAPP_LINK_AR = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE_AR
)}`;

export const DISCLAIMER_TEXT_AR =
  "إخلاء مسؤولية: هزوم لاندز (huzoomlands.com) بوابة معلومات واستشارات عقارية مستقلة. هذا الموقع ليس منصة رسمية لأي مطور رئيسي أو جهة حكومية أو سلطة رسمية في قطر. المعلومات المقدمة لأغراض الاستفسار والتوعية لمشتري العقارات فقط.";

export const FOOTER_LICENSE_TEXT_AR = `الجهة المشغّلة: ${BROKERAGE_NAME} / السجل التجاري: ${BROKERAGE_CR} / رقم الترخيص: ${BROKERAGE_LICENSE} | استشارات عقارية مستقلة لمشتري الأراضي في Huzoom Lusail واللوسيل.`;

export const NAV_LINKS_AR = [
  { href: "/ar/", label: "الرئيسية" },
  { href: "/ar/huzoom-lusail/", label: "قطع أراضي Huzoom Lusail" },
  { href: "/ar/land-for-sale-lusail/", label: "أراضٍ للبيع في اللوسيل" },
  { href: "/ar/plots-for-sale-lusail/", label: "القطع السكنية والتجارية" },
  { href: "/ar/lusail-land-investment/", label: "دليل الاستثمار" },
];

export const HEADER_NAV_LINKS_AR = [
  { href: "/ar/", label: "الرئيسية" },
  { href: "/ar/huzoom-lusail/", label: "Huzoom Lusail" },
  { href: "/ar/land-for-sale-lusail/", label: "أراضٍ للبيع" },
  { href: "/ar/plots-for-sale-lusail/", label: "أنواع القطع" },
  { href: "/ar/lusail-land-investment/", label: "دليل الاستثمار" },
];

export const CAMPAIGN_LINKS_AR = [
  { href: "/ar/huzoom-lusail-price-list/", label: "قائمة أسعار Huzoom Lusail" },
  { href: "/ar/buy-land-huzoom-lusail-foreigner/", label: "الشراء كمستثمر أجنبي" },
  { href: "/ar/qatar-residency-by-investment/", label: "الإقامة القطرية بالاستثمار" },
  { href: "/ar/huzoom-lusail-villa-build-cost-estimator/", label: "حاسبة تكلفة بناء الفيلا" },
  { href: "/ar/qetaifan-vs-huzoom-lusail/", label: "قطيفان مقابل Huzoom Lusail" },
  { href: "/ar/huzoom-lusail-plot-resale-payment-plans/", label: "إعادة البيع وخطط الدفع" },
  { href: "/ar/vip-off-market-huzoom-lusail-plots/", label: "قطع حصرية VIP" },
  { href: "/ar/sell-your-huzoom-lusail-plot/", label: "بيع قطعتك" },
  { href: "/ar/qatar-freehold-zones-guide/", label: "دليل مناطق التملك الحر بقطر" },
  { href: "/ar/pearl-qatar-vs-lusail-investment/", label: "اللؤلؤة مقابل اللوسيل" },
  { href: "/ar/cheap-land-for-sale-huzoom-lusail/", label: "أراضٍ اقتصادية للبيع" },
];

// Same underlying inventory/pricing as lib/constants.ts, localized. Keep
// numeric values identical to the English source — only labels change.
export const PLOT_PRICING_TABLE_AR = [
  {
    value: "400-standard-middle",
    size: "400 م²",
    unitType: "قطعة وسطى قياسية (المرحلة 1 و2)",
    priceRange: "1,900,000 – 2,100,000 ريال قطري",
    rate: "~4,750 – 5,250 ريال/م²",
  },
  {
    value: "400-prime-corner-park",
    size: "400 م²",
    unitType: "زاوية مميزة / ملاصقة لحديقة",
    priceRange: "2,088,000 – 2,150,000 ريال قطري",
    rate: "~5,220 – 5,375 ريال/م²",
  },
  {
    value: "480-garden-attached",
    size: "480 م²",
    unitType: "قطعة ملاصقة لحديقة",
    priceRange: "2,250,000 – 2,400,000 ريال قطري",
    rate: "~4,700 – 5,000 ريال/م²",
  },
  {
    value: "555-middle-main-street",
    size: "555 م²",
    unitType: "قطعة وسطى / على شارع رئيسي",
    priceRange: "2,450,000 – 2,700,000 ريال قطري",
    rate: "~4,400 – 4,860 ريال/م²",
  },
  {
    value: "555-prime-corner-phase2",
    size: "555 م²",
    unitType: "قطعة زاوية مميزة (المرحلة 2)",
    priceRange: "2,750,000 – 2,800,000 ريال قطري",
    rate: "~4,950 – 5,045 ريال/م²",
  },
  {
    value: "800-833-large-villa-corner",
    size: "800 – 833 م²",
    unitType: "قطعة فيلا كبيرة / زاوية",
    priceRange: "3,945,000 – 4,100,000 ريال قطري",
    rate: "~4,735 – 5,125 ريال/م²",
  },
] as const;

export const PLOT_SIZE_OPTIONS_AR = [
  ...PLOT_PRICING_TABLE_AR.map((row) => ({
    value: row.value,
    label: `${row.size} – ${row.unitType}`,
  })),
  { value: "commercial", label: "قطعة تجارية / متعددة الاستخدامات" },
  { value: "not-sure", label: "غير متأكد / أحتاج استشارة" },
] as const;

export const BUDGET_OPTIONS_AR = [
  { value: "under-2m", label: "أقل من 2 مليون ريال قطري" },
  { value: "2m-4m", label: "2 – 4 مليون ريال قطري" },
  { value: "4m-8m", label: "4 – 8 مليون ريال قطري" },
  { value: "8m-plus", label: "أكثر من 8 مليون ريال قطري" },
] as const;

// Same image files as lib/constants.ts HERO_IMAGES — only alt text and
// caption are localized.
export const HERO_IMAGES_AR = {
  map: {
    src: "/images/hero/huzoom-lusail-map.webp",
    alt: "خريطة توضح حدود قطعة Huzoom Lusail في اللوسيل، قطر",
    caption: "الموقع التقريبي — Huzoom Lusail",
  },
  community: {
    src: "/images/hero/huzoom-lusail-community.webp",
    alt: "تصور جوي لشارع سكني ضمن مجتمع فلل Huzoom Lusail",
    caption: "تصور توضيحي للمجتمع السكني — للتوضيح فقط",
  },
  skyline: {
    src: "/images/hero/lusail-skyline.webp",
    alt: "منظر جوي لواجهة مرسى اللوسيل البحرية وأفق المدينة، قطر",
    caption: "واجهة اللوسيل البحرية، قطر",
  },
  landForSale: {
    src: "/images/hero/land-for-sale-map.webp",
    alt: "خريطة جوية توضح موقع قطعة أرض للبيع قرب واجهة اللوسيل البحرية",
    caption: "الموقع التقريبي للقطعة",
  },
} as const;

export const BUYER_KEY_DETAILS_AR = [
  {
    title: "الملكية",
    body: "تملّك حر بنسبة 100%، متاح للمواطنين القطريين والمستثمرين غير القطريين على حد سواء.",
  },
  {
    title: "شروط الدفع",
    body: "الدفع النقدي المباشر أو التمويل البنكي بشكل أساسي. بعض عروض إعادة البيع تقدّم خطط دفع مرنة مثل 60:40 أو الدفع بعد التسليم.",
  },
  {
    title: "التنظيم العمراني",
    body: "مخصّصة لفلل سكنية مستقلة، عادة بدروم + طابق أرضي + طابق أول + ملحق علوي.",
  },
] as const;
