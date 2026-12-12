import type { z } from "zod";
// The /max data checks numbers properly. This file only runs on the server, so its size doesn't reach visitors.
import { isSupportedCountry, isValidPhoneNumber, type CountryCode } from "libphonenumber-js/max";
import { buildContactSchema } from "./contact-rules";

/** The server's copy of the contact form rules. */
export const contactSchema = buildContactSchema({
  isSupportedCountry: (country) => isSupportedCountry(country),
  isValidPhoneNumber: (phone, country) => isValidPhoneNumber(phone, country as CountryCode),
});

export type ContactInput = z.infer<typeof contactSchema>;
