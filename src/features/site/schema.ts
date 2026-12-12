import { z } from "zod";
import { longText, requiredText, shortText, urlOrEmpty } from "@/features/admin/lib/form-helpers";

/** Settings and all page copy. Mirrors SiteContent["settings"] / ["home"] in lib/content-types.ts. */

const s = shortText(200);
const t = longText(2000);

export const NAV_SECTIONS = ["top", "journey", "work", "services", "case-studies", "contact"] as const;

export const settingsSchema = z.object({
  name: requiredText("Name", 120),
  title: s,
  location: s,
  /** Shown in the contact list; empty hides it. Default keeps rows saved before this field existed valid. */
  phone: shortText(40).default(""),
  email: z.union([z.literal(""), z.email("Enter a valid email")]),
  github: urlOrEmpty,
  linkedin: urlOrEmpty,
  cvUrl: urlOrEmpty,
  /** Empty = the built-in star favicon. Defaults to "" so rows saved before this field existed still parse. */
  faviconUrl: urlOrEmpty.default(""),
  metaTitle: s,
  metaDescription: t,
  nav: z.array(z.object({ label: requiredText("Label", 40), section: z.enum(NAV_SECTIONS) })).min(1, "Keep at least one nav link").max(10),
});

export const homeSchema = z.object({
  hero: z.object({ greeting: s, headingLine1: s, headingLine2: s, headingLine3: s, hireLabel: s, cvLabel: s }),
  intro: z.object({ heading: s, summary: t, cards: z.array(z.object({ label: requiredText("Label", 60), value: requiredText("Value", 120) })).max(6) }),
  journey: z.object({ heading: s, moreLabel: s, hideLabel: s }),
  work: z.object({
    heading: s, text: t, allTabLabel: s, visitLabel: s, visitLiveLabel: s, viewLabel: s,
    privateLabel: s, privateNote: s, highlightsLabel: s, builtWithLabel: s, previousLabel: s, nextLabel: s,
    // Default keeps rows saved before case studies existed valid.
    caseStudyLabel: s.default("Read the case study"),
  }),
  services: z.object({ heading: s, text: t, ctaLabel: s, usedOnLabel: s }),
  faq: z.object({ heading: s, showLabel: s, hideLabel: s }),
  // Default keeps rows saved before this section existed valid. Lists every project with its case study on.
  caseStudies: z.object({ heading: s, text: t, readLabel: s }).default({
    heading: "Case studies",
    text: "A closer look at how some of these projects were built: the brief, my role and the decisions along the way.",
    readLabel: "Read the case study",
  }),
  // (Saved rows may still hold an old `stats` list; Zod drops unknown keys, so it's ignored.)
  contact: z.object({
    heading: s, text: t,
    emailLabel: s, githubLabel: s, linkedinLabel: s, phoneLabel: s.default("Phone"),
    formNamePlaceholder: s, formEmailPlaceholder: s, formPhonePlaceholder: s.default("Phone number"),
    formCountryLabel: s.default("Country"), formPhoneLockedPlaceholder: s.default("Select country first"), formMessagePlaceholder: s,
    formSubmitLabel: s, formSentMessage: s, formErrorMessage: s,
  }),
});

export const siteSchema = z.object({ settings: settingsSchema, home: homeSchema });
export type SiteInput = z.infer<typeof siteSchema>;
