import Image from "next/image";

export function HeroImage({
  src,
  alt,
  caption,
  className,
  priority = true,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-gold/30 bg-white shadow-xl shadow-charcoal/10 ${className ?? ""}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="object-cover"
        priority={priority}
      />
      {caption && (
        <div className="absolute inset-x-0 bottom-0 bg-charcoal/85 px-4 py-2.5 backdrop-blur-sm">
          <span className="text-[11px] font-semibold tracking-wide text-cream/90">
            {caption}
          </span>
        </div>
      )}
    </div>
  );
}
