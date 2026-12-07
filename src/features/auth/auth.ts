import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { authConfig } from "./auth.config";
import { loginSchema } from "./schema";

const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

/**
 * Auth.js (next-auth v5): email + password against the User table, JWT sessions.
 * Access is enforced three times: middleware (before render), the admin layout, and every server action.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(raw) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;
        const user = await db.user.findUnique({ where: { email: parsed.data.email } });
        // Compare against a dummy hash when the user doesn't exist, so timing doesn't reveal valid emails.
        const valid = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !valid) return null;
        return { id: user.id, email: user.email, name: user.name ?? user.email };
      },
    }),
  ],
});
