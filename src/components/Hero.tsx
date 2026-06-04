"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { site } from "@/content/site";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.12, delayChildren: 0.1 },
    },
  };
  const line = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Signature atmosphere */}
      <div className="aurora" aria-hidden />

      <div className="relative z-10 mx-auto w-full max-w-[var(--maxw)] px-6 pt-28 pb-20 sm:px-8">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p variants={line} className="eyebrow mb-6">
            {site.hero.eyebrow}
          </motion.p>

          <h1 className="font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.98] text-ink">
            {site.hero.headline.map((word, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span variants={line} className="block">
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            variants={line}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
          >
            {site.hero.subline}
          </motion.p>

          <motion.div variants={line} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-bg transition-opacity hover:opacity-85"
            >
              Get in touch
            </a>
            <a
              href="#about"
              className="group flex items-center gap-2 rounded-full border border-[var(--line-strong)] px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Explore
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
