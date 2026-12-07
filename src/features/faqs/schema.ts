import { z } from "zod";
import { checkbox, longText, orderField, requiredText } from "@/features/admin/lib/form-helpers";

export const faqSchema = z.object({
  question: requiredText("Question", 500),
  answer: longText(3000).min(1, "Answer is required"),
  order: orderField,
  published: checkbox,
});

export type FaqInput = z.infer<typeof faqSchema>;
