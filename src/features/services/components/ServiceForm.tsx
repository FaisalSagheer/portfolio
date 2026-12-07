"use client";
import { useActionState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { initialActionState } from "@/features/admin/lib/action-state";
import { saveService } from "../actions";

type Service = { id: string; title: string; description: string; order: number; published: boolean; projects: { id: string }[] };

export function ServiceForm({ service, projects }: { service?: Service | null; projects: { id: string; name: string }[] }) {
  const [state, action] = useActionState(saveService.bind(null, service?.id ?? null), initialActionState);
  const e = state.errors;
  const v = state.values;
  // Checkboxes keep their own state after a failed save; defaults come from the saved service only.
  const linked = new Set(service?.projects.map((p) => p.id));
  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <FormStatus state={state} />
      <Card>
        <CardHeader>
          <CardTitle>Card</CardTitle>
          <CardDescription>Title and short description on the Services card.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FormField name="title" label="Title" errors={e}>
              {(inv) => <Input id="title" name="title" defaultValue={v?.title ?? service?.title} aria-invalid={inv} required />}
            </FormField>
            <FormField name="description" label="Description" errors={e}>
              {(inv) => <Textarea id="description" name="description" rows={3} defaultValue={v?.description ?? service?.description} aria-invalid={inv} />}
            </FormField>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Used on</CardTitle>
          <CardDescription>Projects listed when someone opens this service.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldSet>
            <FieldLegend variant="label" className="sr-only">Projects</FieldLegend>
            <FieldGroup className="gap-3">
              {projects.map((p) => (
                <Field key={p.id} orientation="horizontal">
                  <Checkbox id={`p-${p.id}`} name="projectIds" value={p.id} defaultChecked={linked.has(p.id)} />
                  <FieldLabel htmlFor={`p-${p.id}`} className="font-normal">{p.name}</FieldLabel>
                </Field>
              ))}
            </FieldGroup>
          </FieldSet>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Visibility</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-2">
            <FormField name="order" label="Order" description="Lower numbers come first. The third card is highlighted by default." errors={e}>
              {(inv) => <Input id="order" name="order" type="number" min={0} defaultValue={v?.order ?? service?.order ?? 0} aria-invalid={inv} />}
            </FormField>
            <Field orientation="horizontal">
              <Switch id="published" name="published" defaultChecked={service?.published ?? true} />
              <FieldLabel htmlFor="published">Show on the site</FieldLabel>
            </Field>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end"><SubmitButton>{service ? "Save changes" : "Create service"}</SubmitButton></div>
    </form>
  );
}
