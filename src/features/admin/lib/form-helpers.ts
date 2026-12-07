import { z } from "zod";

/** Shared Zod building blocks for admin forms (FormData values arrive as strings). */

export const shortText = (max = 191) => z.string().trim().max(max, `Keep it under ${max} characters`);
export const requiredText = (label: string, max = 191) =>
  z.string().trim().min(1, `${label} is required`).max(max, `Keep it under ${max} characters`);
export const longText = (max = 5000) => z.string().trim().max(max, `Keep it under ${max} characters`);

/** Empty, a site path (/uploads/…), or a full http(s) URL. */
export const urlOrEmpty = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || v.startsWith("/") || /^https?:\/\/\S+$/.test(v), "Enter a full URL (https://…) or leave it empty");

/** Checkbox / Switch value from FormData ("on") or a real boolean. */
export const checkbox = z.preprocess((v) => v === "on" || v === "true" || v === true, z.boolean());

/** Integer from a number input. */
export const orderField = z.coerce.number().int("Use a whole number").min(0).max(9999).default(0);

/** Textarea with one item per line → string[]. */
export const lines = (label: string, maxItems = 30) =>
  z
    .string()
    .transform((s) => s.split(/\r?\n/).map((x) => x.trim()).filter(Boolean))
    .pipe(z.array(z.string().max(500, `Each ${label} line must be under 500 characters`)).max(maxItems, `Up to ${maxItems} ${label} lines`));

/** Read a JSON column that should hold string[]. */
export const asStringArray = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
