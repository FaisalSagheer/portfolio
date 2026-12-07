"use client";
import { useEffect, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { toast } from "sonner";
import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";
import type { ActionState } from "../lib/action-state";

/** Primary submit button with a pending state. */
export function SubmitButton({ children, pendingLabel = "Saving…" }: { children: ReactNode; pendingLabel?: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending}>
      {pending && <Spinner data-icon="inline-start" />}
      {pending ? pendingLabel : children}
    </Button>
  );
}

/** Shows a form-level error and toasts successful saves. */
export function FormStatus({ state }: { state: ActionState }) {
  useEffect(() => {
    if (state.ok && state.message) toast.success(state.message);
  }, [state]);
  if (state.ok || !state.message) return null;
  return (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertDescription>{state.message}</AlertDescription>
    </Alert>
  );
}

/** Label + control + description + error, wired for aria-invalid. `children` receives the invalid flag. */
export function FormField({
  name, label, description, errors, children,
}: { name: string; label: string; description?: ReactNode; errors?: Record<string, string[] | undefined>; children: (invalid: boolean) => ReactNode }) {
  const err = errors?.[name]?.[0];
  return (
    <Field data-invalid={err ? true : undefined}>
      <FieldLabel htmlFor={name}>{label}</FieldLabel>
      {children(Boolean(err))}
      {description && !err && <FieldDescription>{description}</FieldDescription>}
      {err && <FieldError>{err}</FieldError>}
    </Field>
  );
}
