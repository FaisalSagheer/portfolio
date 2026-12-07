import { z } from "zod";
import { checkbox, lines, longText, orderField, requiredText, shortText } from "@/features/admin/lib/form-helpers";

export const experienceSchema = z.object({
  role: requiredText("Role", 120),
  company: requiredText("Company", 120),
  period: shortText(60),
  year: shortText(20),
  note: longText(600),
  current: checkbox,
  points: lines("bullet", 15),
  tags: lines("tag", 15),
  order: orderField,
  published: checkbox,
});

export type ExperienceInput = z.infer<typeof experienceSchema>;
