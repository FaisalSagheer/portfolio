"use client";
import { useActionState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { initialActionState } from "@/features/admin/lib/action-state";
import { saveExperience } from "../actions";

type Role = {
  id: string; role: string; company: string; period: string; year: string; note: string; current: boolean;
  points: string[]; tags: string[]; order: number; published: boolean;
};

export function ExperienceForm({ role }: { role?: Role | null }) {
  const [state, action] = useActionState(saveExperience.bind(null, role?.id ?? null), initialActionState);
  const e = state.errors;
  const v = state.values;
  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <FormStatus state={state} />
      <Card>
        <CardHeader>
          <CardTitle>Role</CardTitle>
          <CardDescription>The Journey row: role, company, year and first tag.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="role" label="Role" errors={e}>
                {(inv) => <Input id="role" name="role" defaultValue={v?.role ?? role?.role} aria-invalid={inv} required />}
              </FormField>
              <FormField name="company" label="Company" errors={e}>
                {(inv) => <Input id="company" name="company" defaultValue={v?.company ?? role?.company} aria-invalid={inv} required />}
              </FormField>
              <FormField name="period" label="Dates" description="e.g. “Jan 2026 to Present”" errors={e}>
                {(inv) => <Input id="period" name="period" defaultValue={v?.period ?? role?.period} aria-invalid={inv} />}
              </FormField>
              <FormField name="year" label="Year" description="Shown in the row." errors={e}>
                {(inv) => <Input id="year" name="year" defaultValue={v?.year ?? role?.year} aria-invalid={inv} />}
              </FormField>
            </div>
            <Field orientation="horizontal">
              <Switch id="current" name="current" defaultChecked={role?.current ?? false} />
              <FieldLabel htmlFor="current">Current role (adds “Now”)</FieldLabel>
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
          <CardDescription>Shown when the row is opened. One item per line.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FormField name="points" label="What you did" errors={e}>
              {(inv) => <Textarea id="points" name="points" rows={7} defaultValue={v?.points ?? role?.points.join("\n")} aria-invalid={inv} />}
            </FormField>
            <FormField name="tags" label="Tags" description="The first tag also shows in the row." errors={e}>
              {(inv) => <Textarea id="tags" name="tags" rows={4} defaultValue={v?.tags ?? role?.tags.join("\n")} aria-invalid={inv} />}
            </FormField>
            <FormField name="note" label="Short note" description="Used only when there are no bullet points." errors={e}>
              {(inv) => <Textarea id="note" name="note" rows={2} defaultValue={v?.note ?? role?.note} aria-invalid={inv} />}
            </FormField>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Visibility</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField name="order" label="Order" description="Lower numbers come first." errors={e}>
              {(inv) => <Input id="order" name="order" type="number" min={0} defaultValue={v?.order ?? role?.order ?? 0} aria-invalid={inv} />}
            </FormField>
            <Field orientation="horizontal">
              <Switch id="published" name="published" defaultChecked={role?.published ?? true} />
              <FieldLabel htmlFor="published">Show on the site</FieldLabel>
            </Field>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end"><SubmitButton>{role ? "Save changes" : "Create role"}</SubmitButton></div>
    </form>
  );
}
