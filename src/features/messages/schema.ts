import { z } from "zod";

/**
 * Contact form. `hp_check` is a honeypot: hidden from people, filled in by bots. Its name avoids words
 * browsers autofill (website, url, company...), or a real visitor's autofill would silently drop their message.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(120, "Keep your name under 120 characters"),
  email: z.email("Please add a valid email").trim().max(191),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(5000, "Keep it under 5,000 characters"),
  hp_check: z.string().max(0).optional().catch("bot"),
});

export type ContactInput = z.infer<typeof contactSchema>;
