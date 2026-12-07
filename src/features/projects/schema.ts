import { z } from "zod";
import { checkbox, lines, orderField, requiredText, shortText, urlOrEmpty } from "@/features/admin/lib/form-helpers";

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
  cover: urlOrEmpty,
  stack: lines("stack"),
  points: lines("highlight", 12),
  order: orderField,
  published: checkbox,
});

export type ProjectInput = z.infer<typeof projectSchema>;
