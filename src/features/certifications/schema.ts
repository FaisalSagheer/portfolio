import { z } from "zod";
import { checkbox, orderField, requiredText, urlOrEmpty } from "@/features/admin/lib/form-helpers";

export const certificationSchema = z.object({
  title: requiredText("Title"),
  issuer: requiredText("Issuer"),
  year: requiredText("Year", 20),
  fileUrl: urlOrEmpty,
  order: orderField,
  published: checkbox,
});

export type CertificationInput = z.infer<typeof certificationSchema>;
