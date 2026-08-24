"use client";

import { useEffect, useRef, useState } from "react";

// Tailwind's scanner needs literal class strings in source, so stagger
// delays are picked from this fixed list rather than built dynamically.
export const STAGGER_DELAYS = [
  "motion-safe:delay-0",
  "motion-safe:delay-100",
  "motion-safe:delay-200",
  "motion-safe:delay-300",
] as const;

export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(node);

    // Safety net: content must never stay invisible indefinitely, even if
    // the observer never fires (e.g. an unusual layout edge case).
    const fallback = window.setTimeout(() => setVisible(true), 3000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal
      className={`motion-safe:transition-all motion-safe:duration-700 motion-safe:ease-out ${
        visible
          ? "motion-safe:translate-y-0 motion-safe:opacity-100"
          : "motion-safe:translate-y-3 motion-safe:opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
