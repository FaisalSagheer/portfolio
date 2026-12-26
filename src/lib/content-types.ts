/** Shape of everything the site renders. Filled from Strapi (see lib/cms.ts) or the bundled fallback JSON. */

export type NavSection = "top" | "journey" | "work" | "services" | "case-studies" | "contact";

export type Project = {
  slug: string;
  name: string;
  tag: string;
  category: string;
  href: string;
  /** Optional second button in the project dialog (e.g. GitHub). Empty = hidden. */
  extraHref?: string;
  extraLabel?: string;
  cover: string;
  stack: string[];
  points: string[];
  /** Case study at /work/<slug> (only when `caseStudy` is true; empty text sections are hidden). */
  caseStudy: boolean;
  summary: string;
  role: string;
  period: string;
  context: string;
  approach: string;
  outcome: string;
};

export type SiteContent = {
  settings: {
    name: string; title: string; location: string; phone: string; email: string; github: string; linkedin: string;
    cvUrl: string; faviconUrl: string; metaTitle: string; metaDescription: string;
    nav: { label: string; section: NavSection }[];
  };
  home: {
    hero: { greeting: string; headingLine1: string; headingLine2: string; headingLine3: string; hireLabel: string; cvLabel: string };
    intro: { heading: string; summary: string; cards: { label: string; value: string }[] };
    journey: { heading: string; moreLabel: string; hideLabel: string };
    work: {
      heading: string; text: string; allTabLabel: string; visitLabel: string; visitLiveLabel: string; viewLabel: string;
      privateLabel: string; privateNote: string; highlightsLabel: string; builtWithLabel: string; previousLabel: string; nextLabel: string;
      caseStudyLabel: string;
    };
    services: { heading: string; text: string; ctaLabel: string; usedOnLabel: string };
    faq: { heading: string; showLabel: string; hideLabel: string };
    caseStudies: { heading: string; text: string; readLabel: string };
    contact: {
      heading: string; text: string;
      emailLabel: string; githubLabel: string; linkedinLabel: string; phoneLabel: string;
      formNamePlaceholder: string; formEmailPlaceholder: string; formPhonePlaceholder: string; formCountryLabel: string; formPhoneLockedPlaceholder: string; formMessagePlaceholder: string;
      formSubmitLabel: string; formSentMessage: string; formErrorMessage: string;
    };
  };
  projects: Project[];
  services: { title: string; description: string; projects: string[] }[];
  experience: { role: string; company: string; period: string; year: string; note: string; current: boolean; points: string[]; tags: string[] }[];
  faqs: { question: string; answer: string }[];
  certifications?: { title: string; issuer: string; year: string; fileUrl: string }[];
};
