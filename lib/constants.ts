export const SITE_URL = "https://huzoomlands.com";
export const SITE_NAME = "Huzoom Lands";

// TODO: Paste the content value of the Google Search Console HTML-tag
// verification meta tag here once you add the property (see
// https://search.google.com/search-console -> Add Property -> URL prefix
// -> HTML tag). Leave empty to omit the meta tag.
export const GOOGLE_SITE_VERIFICATION = "";

// TODO: Confirm the Call Us number — currently reusing the WhatsApp number below.
export const PHONE_DISPLAY = "+974 7089 6755";
export const PHONE_TEL = "+97470896755";
export const WHATSAPP_NUMBER = "97470896755"; // digits only, no +
export const WHATSAPP_MESSAGE =
  "Hi, I am looking for available land options in Huzoom Lusail / Lusail. Please contact me with details.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

// TODO: Replace with the operating brokerage's legal name, CR number and Aqarat license number.
export const BROKERAGE_NAME = "[Brokerage Name]";
export const BROKERAGE_CR = "[CR Number]";
export const BROKERAGE_LICENSE = "[License No. XXXX]";

export const DISCLAIMER_TEXT =
  "Disclaimer: Huzoom Lands (huzoomlands.com) is an independent real estate information and advisory portal. This website is NOT an official platform of any master developer, government entity, or official authority in Qatar. Information provided is for buyer enquiry and educational purposes only.";

export const FOOTER_LICENSE_TEXT = `Operated by ${BROKERAGE_NAME} / CR Number: ${BROKERAGE_CR} / License No. ${BROKERAGE_LICENSE} | Independent Real Estate Advisory for Huzoom Lusail & Lusail Property Buyers.`;

// Approximate public coordinates for Lusail, Qatar (for Place / LocalBusiness schema).
export const LUSAIL_GEO = {
  latitude: 25.4295,
  longitude: 51.4909,
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/huzoom-lusail/", label: "Huzoom Lusail Plots" },
  { href: "/land-for-sale-lusail/", label: "Land for Sale in Lusail" },
  { href: "/plots-for-sale-lusail/", label: "Residential & Commercial Plots" },
  { href: "/lusail-land-investment/", label: "Investment Guide" },
];

// Shorter labels for the constrained desktop header nav row.
export const HEADER_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/huzoom-lusail/", label: "Huzoom Lusail" },
  { href: "/land-for-sale-lusail/", label: "Land for Sale" },
  { href: "/plots-for-sale-lusail/", label: "Plot Types" },
  { href: "/lusail-land-investment/", label: "Investment Guide" },
];

// Targeted campaign / search-intent landing pages, linked from the footer
// "Explore" column (kept out of the constrained header nav). Each maps to
// one of the CRO copy-framework pages.
export const CAMPAIGN_LINKS = [
  { href: "/huzoom-lusail-price-list/", label: "Huzoom Lusail Price List" },
  { href: "/buy-land-huzoom-lusail-foreigner/", label: "Buying Land as a Foreigner" },
  { href: "/qatar-residency-by-investment/", label: "Residency by Investment" },
  { href: "/huzoom-lusail-villa-build-cost-estimator/", label: "Villa Build Cost Estimator" },
  { href: "/qetaifan-vs-huzoom-lusail/", label: "Qetaifan vs. Huzoom Lusail" },
  { href: "/huzoom-lusail-plot-resale-payment-plans/", label: "Resale & Payment Plans" },
  { href: "/vip-off-market-huzoom-lusail-plots/", label: "VIP Off-Market Plots" },
  { href: "/sell-your-huzoom-lusail-plot/", label: "Sell Your Plot" },
  { href: "/qatar-freehold-zones-guide/", label: "Qatar Freehold Zones Guide" },
  { href: "/pearl-qatar-vs-lusail-investment/", label: "Pearl Qatar vs. Lusail" },
  { href: "/cheap-land-for-sale-huzoom-lusail/", label: "Cheap Land for Sale" },
];

// Indicative pricing only — rates fluctuate with plot location (middle vs.
// corner, main street, park/mosque-attached) and market conditions. Always
// confirm current pricing with an advisor before making a decision.
export const PLOT_PRICING_TABLE = [
  {
    value: "400-standard-middle",
    size: "400 sqm",
    unitType: "Standard Middle Plot (Phase 1 & 2)",
    priceRange: "QAR 1,900,000 – 2,100,000",
    rate: "~QAR 4,750 – 5,250 / sqm",
  },
  {
    value: "400-prime-corner-park",
    size: "400 sqm",
    unitType: "Prime Corner / Park Attached",
    priceRange: "QAR 2,088,000 – 2,150,000",
    rate: "~QAR 5,220 – 5,375 / sqm",
  },
  {
    value: "480-garden-attached",
    size: "480 sqm",
    unitType: "Garden Attached Plot",
    priceRange: "QAR 2,250,000 – 2,400,000",
    rate: "~QAR 4,700 – 5,000 / sqm",
  },
  {
    value: "555-middle-main-street",
    size: "555 sqm",
    unitType: "Middle / Main Street Plot",
    priceRange: "QAR 2,450,000 – 2,700,000",
    rate: "~QAR 4,400 – 4,860 / sqm",
  },
  {
    value: "555-prime-corner-phase2",
    size: "555 sqm",
    unitType: "Prime Corner Plot (Phase 2)",
    priceRange: "QAR 2,750,000 – 2,800,000",
    rate: "~QAR 4,950 – 5,045 / sqm",
  },
  {
    value: "800-833-large-villa-corner",
    size: "800 – 833 sqm",
    unitType: "Large Villa / Corner Lot",
    priceRange: "QAR 3,945,000 – 4,100,000",
    rate: "~QAR 4,735 – 5,125 / sqm",
  },
] as const;

// Lead-form dropdown: one option per actual listed plot above (size + unit
// type, so buyers can self-select the exact unit they're enquiring about —
// pricing is shown in the pricing table, not repeated here), plus two
// catch-all options for cases the pricing table doesn't cover.
export const PLOT_SIZE_OPTIONS = [
  ...PLOT_PRICING_TABLE.map((row) => ({
    value: row.value,
    label: `${row.size} – ${row.unitType}`,
  })),
  { value: "commercial", label: "Commercial / Mixed-Use Plot" },
  { value: "not-sure", label: "Not Sure / Require Advisor Consultation" },
] as const;

export const BUDGET_OPTIONS = [
  { value: "under-2m", label: "Under QAR 2M" },
  { value: "2m-4m", label: "QAR 2M – 4M" },
  { value: "4m-8m", label: "QAR 4M – 8M" },
  { value: "8m-plus", label: "QAR 8M+" },
] as const;

// Hero imagery shared across page heroes. Reused across topically related
// pages rather than one unique photo per page.
export const HERO_IMAGES = {
  map: {
    src: "/images/hero/huzoom-lusail-map.webp",
    alt: "Satellite map marking the Huzoom Lusail plot boundary in Lusail, Qatar",
    caption: "Indicative location — Huzoom Lusail",
  },
  community: {
    src: "/images/hero/huzoom-lusail-community.webp",
    alt: "Aerial render of a landscaped villa community street in Huzoom Lusail",
    caption: "Illustrative community render — indicative only",
  },
  skyline: {
    src: "/images/hero/lusail-skyline.webp",
    alt: "Aerial view of the Lusail Marina waterfront and skyline, Qatar",
    caption: "Lusail waterfront, Qatar",
  },
  landForSale: {
    src: "/images/hero/land-for-sale-map.webp",
    alt: "Aerial map marking a land parcel for sale near the Lusail waterfront",
    caption: "Indicative plot location",
  },
} as const;

export const BUYER_KEY_DETAILS = [
  {
    title: "Ownership",
    body: "100% freehold, open to both Qatari nationals and non-Qatari / foreign investors.",
  },
  {
    title: "Payment Terms",
    body: "Primarily direct cash or bank mortgage. Select resale listings offer structured flexible plans (e.g. 60:40 or post-handover options).",
  },
  {
    title: "Zoning",
    body: "Designated for standalone residential villas, typically Basement + Ground + First + Penthouse (B+G+F+P).",
  },
] as const;
