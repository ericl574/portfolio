/**
 * Single source of truth for all site content.
 * Edit text, links, and lists here — components read from this file,
 * so you never need to touch the layout/markup to update content.
 */

export type NavLink = {
  label: string;
  href: string; // in-page anchor, e.g. "#about"
};

export type Interest = {
  title: string;
  description: string;
};

export type Project = {
  title: string;
  blurb: string;
  status: "Building" | "In progress" | "Concept";
  href?: string; // optional external/detail link, added later
};

export type Social = {
  label: string;
  href: string;
  // icon key resolved in Contact.tsx
  icon: "github" | "linkedin" | "x" | "instagram" | "xiaohongshu" | "email";
};

export const site = {
  name: "Eric Liu",
  /** Used for nav monogram + footer */
  initials: "EL",
  email: "ericliu2364@gmail.com",

  hero: {
    // Kept deliberately understated — confident, not motivational filler.
    eyebrow: "Vancouver, Canada",
    headline: ["Student.", "Builder.", "Growing into", "something bigger."],
    subline:
      "I'm Eric — an engineering student building at the intersection of software, AI, and the physical world. This is where I keep track of what I'm making and where I'm headed.",
  },

  about: {
    heading: "About",
    paragraphs: [
      "I'm studying Manufacturing Engineering at the University of British Columbia in Vancouver. I care about how things are actually built — from production lines to software systems — and how good engineering compounds into something durable.",
      "Outside of class I'm usually building side projects, reading about markets and companies, or training. I'm interested in the long game: doing real work, staying healthy, and slowly turning a set of skills into a company worth running.",
    ],
  },

  interests: {
    heading: "Focus",
    subheading: "The handful of things I'm pointing my time and attention at.",
    items: [
      {
        title: "AI & Software",
        description:
          "Building practical tools with modern AI — from voice agents to small products that solve real problems.",
      },
      {
        title: "Manufacturing & Engineering",
        description:
          "How things get made at scale: process, precision, and systems that hold up under the real world.",
      },
      {
        title: "Investing",
        description:
          "Understanding businesses and markets, and learning to allocate capital with patience and conviction.",
      },
      {
        title: "Fitness & Sports",
        description:
          "Training consistently as the foundation everything else is built on. Strength, discipline, recovery.",
      },
      {
        title: "Personal Growth",
        description:
          "Compounding small habits — reading, writing, reflection — into a person worth becoming.",
      },
    ] as Interest[],
  },

  projects: {
    heading: "Projects",
    subheading: "Early and in-progress work. More detail lands here as each ships.",
    items: [
      {
        title: "AI Voice Agent — FrontDesk",
        blurb:
          "An AI receptionist that answers calls, books appointments, and handles routine front-desk work for small businesses.",
        status: "Building",
      },
      {
        title: "Vancouver Event Map",
        blurb:
          "A live, map-first way to discover what's happening around the city — events, pop-ups, and things worth showing up for.",
        status: "In progress",
      },
      {
        title: "Personal IP & Content System",
        blurb:
          "A system for building in public — documenting the work, sharing what I learn, and compounding a body of content over time.",
        status: "Concept",
      },
    ] as Project[],
  },

  contact: {
    heading: "Get in touch",
    subheading:
      "Open to conversations about building, engineering, and interesting problems.",
    socials: [
      { label: "Email", href: "mailto:ericliu2364@gmail.com", icon: "email" },
      { label: "GitHub", href: "#", icon: "github" },
      { label: "LinkedIn", href: "#", icon: "linkedin" },
      { label: "X", href: "#", icon: "x" },
      { label: "Instagram", href: "#", icon: "instagram" },
      { label: "Xiaohongshu", href: "#", icon: "xiaohongshu" },
    ] as Social[],
  },

  nav: [
    { label: "About", href: "#about" },
    { label: "Focus", href: "#focus" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ] as NavLink[],
};

export type Site = typeof site;
