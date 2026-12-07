import { z } from "zod";
import { checkbox, longText, orderField, requiredText } from "@/features/admin/lib/form-helpers";

export const serviceSchema = z.object({
  title: requiredText("Title", 120),
  description: longText(600),
  order: orderField,
  published: checkbox,
  /** Ids of projects where this service was used (multiple checkboxes named projectIds). */
  projectIds: z.array(z.string().min(1)).max(50).default([]),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
