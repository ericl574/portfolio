import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionProps = {
  id: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  children: ReactNode;
  className?: string;
};

/**
 * Reusable section shell — consistent vertical rhythm, max width,
 * and an optional eyebrow + heading + subheading block.
 */
export function Section({
  id,
  eyebrow,
  heading,
  subheading,
  children,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`mx-auto w-full max-w-[var(--maxw)] px-6 py-24 sm:px-8 sm:py-32 ${className ?? ""}`}
    >
      {(eyebrow || heading || subheading) && (
        <Reveal className="mb-12 max-w-2xl sm:mb-16">
          {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
          {heading && (
            <h2 className="font-display text-3xl text-ink sm:text-4xl md:text-5xl">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              {subheading}
            </p>
          )}
        </Reveal>
      )}
      {children}
    </section>
  );
}
