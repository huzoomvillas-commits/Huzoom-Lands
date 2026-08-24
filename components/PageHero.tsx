import { PhoneLink } from "./PhoneLink";
import { WhatsappLink } from "./WhatsappLink";
import { HeroImage } from "./HeroImage";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  bullets,
  ctaLabel = "WhatsApp Us",
  heroImage,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  bullets: string[];
  ctaLabel?: string;
  heroImage: { src: string; alt: string; caption?: string };
}) {
  return (
    <section className="border-b border-charcoal/5 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
        <div>
          <p
            className="animate-fade-up text-xs font-semibold uppercase tracking-[0.2em] text-gold"
            style={{ animationDelay: "0ms" }}
          >
            {eyebrow}
          </p>
          <h1
            className="animate-fade-up mt-3 text-3xl font-bold leading-tight text-charcoal sm:text-4xl lg:text-5xl"
            style={{ animationDelay: "80ms" }}
          >
            {title}
          </h1>
          <p
            className="animate-fade-up mt-4 max-w-xl text-base text-charcoal/70 sm:text-lg"
            style={{ animationDelay: "160ms" }}
          >
            {subtitle}
          </p>
          <ul className="animate-fade-up mt-6 space-y-2" style={{ animationDelay: "240ms" }}>
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-charcoal/70">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                {b}
              </li>
            ))}
          </ul>
          <div className="animate-fade-up mt-8 flex flex-wrap gap-3" style={{ animationDelay: "320ms" }}>
            <WhatsappLink
              source="hero"
              className="rounded-lg bg-gold px-6 py-3 text-sm font-bold text-charcoal transition-all duration-200 hover:scale-[1.03] hover:opacity-90 active:scale-[0.98]"
            >
              {ctaLabel}
            </WhatsappLink>
            <PhoneLink
              source="hero"
              className="rounded-lg border border-charcoal/15 px-6 py-3 text-sm font-bold text-charcoal transition-all duration-200 hover:scale-[1.03] hover:border-gold/60 active:scale-[0.98]"
            >
              Call Property Advisor
            </PhoneLink>
          </div>
        </div>

        <div className="animate-fade-up" style={{ animationDelay: "200ms" }}>
          <HeroImage
            src={heroImage.src}
            alt={heroImage.alt}
            caption={heroImage.caption}
            className="aspect-[4/3] w-full"
          />
        </div>
      </div>
    </section>
  );
}
