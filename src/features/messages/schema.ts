import { z } from "zod";
// The /max data checks numbers properly. This file only runs on the server, so its size doesn't reach visitors.
import { isSupportedCountry, isValidPhoneNumber } from "libphonenumber-js/max";

/**
 * Contact form. `hp_check` is a honeypot: hidden from people, filled in by bots. Its name avoids words
 * browsers autofill (website, url, company...). A filled honeypot is only logged, never used to drop a message.
 */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(120, "Keep your name under 120 characters"),
  email: z.email("Please add a valid email").trim().max(191),
  // Both required: the number is checked against the chosen country's format below.
  country: z.string().max(2).default(""),
  phone: z.string().trim().max(40, "Keep your phone number under 40 characters").default(""),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(5000, "Keep it under 5,000 characters"),
  hp_check: z.string().max(0).optional().catch("bot"),
})
  // `when` runs these even if another field already failed, so every error shows at once.
  .refine((d) => isSupportedCountry(String(d.country ?? "")), { path: ["country"], message: "Please select your country", when: () => true })
  .refine((d) => !isSupportedCountry(String(d.country ?? "")) || Boolean(String(d.phone ?? "").trim()), {
    path: ["phone"], message: "Please add your phone number", when: () => true,
  })
  .refine((d) => {
    const country = String(d.country ?? "");
    const phone = String(d.phone ?? "").trim();
    return !isSupportedCountry(country) || !phone || isValidPhoneNumber(phone, country);
  }, { path: ["phone"], message: "That isn't a valid number for this country", when: () => true });

export type ContactInput = z.infer<typeof contactSchema>;
