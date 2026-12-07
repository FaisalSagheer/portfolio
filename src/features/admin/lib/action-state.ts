import type { ZodError } from "zod";

/** Result of an admin form action, consumed by useActionState in the form components. */
export type ActionState = {
  ok: boolean;
  message?: string;
  /** Field name → error messages, shown next to each field. */
  errors?: Record<string, string[] | undefined>;
  /**
   * What was submitted, returned on failure. React 19 resets a form after its action runs,
   * so fields use these as defaultValue to keep the user's input instead of snapping back.
   */
  values?: Record<string, string>;
};

export const initialActionState: ActionState = { ok: false };

/** Turn a Zod error into per-field messages (nested paths joined with "."). */
export function fieldErrors(error: ZodError): Record<string, string[]> {
  const out: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_form";
    (out[key] ??= []).push(issue.message);
  }
  return out;
}

/** Submitted text values (files and passwords are never echoed back). */
export function submittedValues(formData?: FormData): Record<string, string> | undefined {
  if (!formData) return undefined;
  const out: Record<string, string> = {};
  for (const [k, v] of formData.entries()) {
    if (typeof v !== "string" || k === "password" || k.startsWith("$ACTION")) continue;
    out[k] = k in out ? `${out[k]}\n${v}` : v;
  }
  return out;
}

export const invalid = (error: ZodError, formData?: FormData): ActionState => ({
  ok: false,
  message: "Please fix the highlighted fields.",
  errors: fieldErrors(error),
  values: submittedValues(formData),
});
