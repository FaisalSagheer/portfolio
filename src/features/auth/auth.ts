import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { authConfig } from "./auth.config";
import { loginSchema } from "./schema";
import { clearLoginAttempts, takeLoginAttempt } from "./throttle";

/** Thrown when there have been too many wrong passwords; loginAction tells the user to wait. */
class Locked extends CredentialsSignin {
  code = "locked";
}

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
      // Every way of signing in ends up here, including a direct POST to /api/auth/callback/credentials.
      async authorize(raw, request) {
        const parsed = loginSchema.safeParse(raw);
        if (!parsed.success) return null;
        if (!(await takeLoginAttempt(request.headers, parsed.data.email))) throw new Locked();
        const user = await db.user.findUnique({ where: { email: parsed.data.email } });
        // Compare against a dummy hash when the user doesn't exist, so timing doesn't reveal valid emails.
        const valid = await bcrypt.compare(parsed.data.password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !valid) return null;
        await clearLoginAttempts(request.headers, parsed.data.email);
        return { id: user.id, email: user.email, name: user.name ?? user.email };
      },
    }),
  ],
});
