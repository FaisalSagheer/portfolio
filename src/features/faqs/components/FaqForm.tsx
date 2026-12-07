"use client";
import { useActionState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { initialActionState } from "@/features/admin/lib/action-state";
import { saveFaq } from "../actions";

type Faq = { id: string; question: string; answer: string; order: number; published: boolean };

export function FaqForm({ faq }: { faq?: Faq | null }) {
  const [state, action] = useActionState(saveFaq.bind(null, faq?.id ?? null), initialActionState);
  const e = state.errors;
  const v = state.values;
  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <FormStatus state={state} />
      <Card>
        <CardHeader><CardTitle>Question</CardTitle></CardHeader>
        <CardContent>
          <FieldGroup>
            <FormField name="question" label="Question" errors={e}>
              {(inv) => <Input id="question" name="question" defaultValue={v?.question ?? faq?.question} aria-invalid={inv} required />}
            </FormField>
            <FormField name="answer" label="Answer" errors={e}>
              {(inv) => <Textarea id="answer" name="answer" rows={5} defaultValue={v?.answer ?? faq?.answer} aria-invalid={inv} required />}
            </FormField>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="order" label="Order" description="Lower numbers come first; the first is open by default." errors={e}>
                {(inv) => <Input id="order" name="order" type="number" min={0} defaultValue={v?.order ?? faq?.order ?? 0} aria-invalid={inv} />}
              </FormField>
              <Field orientation="horizontal">
                <Switch id="published" name="published" defaultChecked={faq?.published ?? true} />
                <FieldLabel htmlFor="published">Show on the site</FieldLabel>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>
      <div className="flex justify-end"><SubmitButton>{faq ? "Save changes" : "Create FAQ"}</SubmitButton></div>
    </form>
  );
}
