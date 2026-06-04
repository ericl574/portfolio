import { site } from "@/content/site";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <Section id="about" eyebrow="01" heading={site.about.heading}>
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:gap-16">
        <Reveal className="space-y-6">
          {site.about.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-ink-soft sm:text-xl">
              {p}
            </p>
          ))}
        </Reveal>

        {/* Reserved portrait slot — drop an <Image> in here later */}
        <Reveal delay={0.1}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-line bg-[linear-gradient(150deg,#f3f3f7,#e9e9f0)] shadow-soft">
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-display text-7xl text-[var(--ink-faint)] opacity-40">
                {site.initials}
              </span>
            </div>
            <div className="absolute bottom-4 left-4 rounded-full bg-bg-elevated/80 px-3 py-1 text-xs text-ink-faint backdrop-blur">
              Portrait — coming soon
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
