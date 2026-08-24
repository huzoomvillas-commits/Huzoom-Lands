import { JsonLd } from "./JsonLd";
import { Reveal } from "./Reveal";

export type FAQItem = { question: string; answer: string };

export function FAQSection({
  title = "Frequently Asked Questions",
  faqs,
}: {
  title?: string;
  faqs: FAQItem[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
      <JsonLd data={schema} />
      <h2 className="text-2xl font-bold text-charcoal sm:text-3xl">{title}</h2>
      <Reveal className="mt-6">
        <div className="divide-y divide-gold/15 rounded-2xl border border-gold/30 bg-white shadow-sm">
          {faqs.map((faq) => (
            <details key={faq.question} className="group px-5 py-4 first:rounded-t-2xl last:rounded-b-2xl open:bg-gold/[0.03]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-charcoal sm:text-base">
                {faq.question}
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cream text-gold transition-transform duration-300 group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
