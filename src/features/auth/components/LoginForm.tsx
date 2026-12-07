"use client";
import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { FieldGroup } from "@/components/ui/field";
import { FormField, FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { initialActionState } from "@/features/admin/lib/action-state";
import { loginAction } from "../actions";

export function LoginForm() {
  const [state, action] = useActionState(loginAction, initialActionState);
  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <FormStatus state={state} />
      <FieldGroup>
        <FormField name="email" label="Email" errors={state.errors}>
          {(invalid) => <Input id="email" name="email" type="email" autoComplete="username" defaultValue={state.values?.email} required aria-invalid={invalid} />}
        </FormField>
        <FormField name="password" label="Password" errors={state.errors}>
          {(invalid) => <Input id="password" name="password" type="password" autoComplete="current-password" required aria-invalid={invalid} />}
        </FormField>
      </FieldGroup>
      <SubmitButton pendingLabel="Signing in…">Sign in</SubmitButton>
    </form>
  );
}
