import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email").trim().toLowerCase(),
  password: z.string().min(8, "Password is at least 8 characters").max(200),
});

export type LoginInput = z.infer<typeof loginSchema>;
