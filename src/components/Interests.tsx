import { site } from "@/content/site";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Interests() {
  return (
    <Section
      id="focus"
      eyebrow="02"
      heading={site.interests.heading}
      subheading={site.interests.subheading}
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {site.interests.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={(i % 3) * 0.08}>
            <div className="group h-full rounded-3xl border border-line bg-bg-elevated p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span className="font-mono text-xs text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-xl text-ink">{item.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-ink-soft">
                {item.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
