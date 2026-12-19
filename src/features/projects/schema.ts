import { z } from "zod";
import { checkbox, lines, longText, orderField, requiredText, shortText, urlOrEmpty } from "@/features/admin/lib/form-helpers";

/** Empty textarea → null in the database (so the section is hidden on the page). */
const optionalText = (max: number) => longText(max).transform((v) => v || null);

export const PROJECT_CATEGORIES = ["Company", "SaaS", "Internal", "Freelance"] as const;

export const projectSchema = z.object({
  name: requiredText("Name"),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .max(100)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single dashes"),
  tag: shortText(60),
  category: z.enum(PROJECT_CATEGORIES, { error: "Pick a category" }),
  href: urlOrEmpty,
  extraHref: urlOrEmpty,
  extraLabel: shortText(40).refine((v) => !/^https?:\/\//i.test(v), "That's a link. Put it in the Extra link field and keep this for the button text."),
  cover: urlOrEmpty,
  stack: lines("stack"),
  points: lines("highlight", 12),
  order: orderField,
  published: checkbox,
  // Case study (/work/<slug>)
  caseStudy: checkbox,
  summary: optionalText(400),
  role: shortText(80),
  period: shortText(60),
  context: optionalText(3000),
  approach: optionalText(6000),
  outcome: optionalText(3000),
});

export type ProjectInput = z.infer<typeof projectSchema>;
