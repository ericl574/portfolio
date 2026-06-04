import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

const statusStyles: Record<string, string> = {
  Building: "bg-[var(--accent-soft)] text-[var(--accent)]",
  "In progress": "bg-[rgba(20,20,30,0.06)] text-ink-soft",
  Concept: "bg-[rgba(20,20,30,0.04)] text-ink-faint",
};

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="03"
      heading={site.projects.heading}
      subheading={site.projects.subheading}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {site.projects.items.map((project, i) => {
          const Wrapper = project.href ? "a" : "div";
          return (
            <Reveal key={project.title} delay={(i % 3) * 0.08}>
              <Wrapper
                {...(project.href
                  ? { href: project.href, target: "_blank", rel: "noreferrer" }
                  : {})}
                className="group flex h-full flex-col rounded-3xl border border-line bg-bg-elevated p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      statusStyles[project.status] ?? statusStyles.Concept
                    }`}
                  >
                    {project.status}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-ink-faint opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:text-ink" />
                </div>
                <h3 className="mt-6 font-display text-xl text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-ink-soft">
                  {project.blurb}
                </p>
              </Wrapper>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
