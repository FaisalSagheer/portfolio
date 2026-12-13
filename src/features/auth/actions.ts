"use server";
import { AuthError, CredentialsSignin } from "next-auth";
import { signIn } from "./auth";
import { loginSchema } from "./schema";
import { LOCK_MINUTES } from "./throttle";
import { invalid, submittedValues, type ActionState } from "@/features/admin/lib/action-state";

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return invalid(parsed.error, formData);
  try {
    await signIn("credentials", { ...parsed.data, redirectTo: "/admin" });
    return { ok: true };
  } catch (err) {
    // signIn throws a redirect on success; only auth failures are handled here.
    if (err instanceof AuthError) {
      const locked = err instanceof CredentialsSignin && err.code === "locked";
      const message = locked
        ? `Too many wrong tries. Wait ${LOCK_MINUTES} minutes and try again.`
        : "That email and password don't match an admin account.";
      return { ok: false, message, values: submittedValues(formData) };
    }
    throw err;
  }
}
