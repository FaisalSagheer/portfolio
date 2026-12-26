"use client";
import { useActionState, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { FormField, FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { ImageUploadButton } from "@/features/admin/components/ImageUploadButton";
import { initialActionState } from "@/features/admin/lib/action-state";
import { saveCertification } from "../actions";

type Certification = { id: string; title: string; issuer: string; year: string; fileUrl: string; order: number; published: boolean };

export function CertificationForm({ certification }: { certification?: Certification | null }) {
  const [state, action] = useActionState(saveCertification.bind(null, certification?.id ?? null), initialActionState);
  const e = state.errors;
  const v = state.values;
  const [fileUrl, setFileUrl] = useState(v?.fileUrl ?? certification?.fileUrl ?? "");
  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <FormStatus state={state} />
      <Card>
        <CardHeader><CardTitle>Certification</CardTitle></CardHeader>
        <CardContent>
          <FieldGroup>
            <FormField name="title" label="Title" errors={e}>
              {(inv) => <Input id="title" name="title" defaultValue={v?.title ?? certification?.title} aria-invalid={inv} required />}
            </FormField>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="issuer" label="Issuer" description="Who awarded it, for example Google." errors={e}>
                {(inv) => <Input id="issuer" name="issuer" defaultValue={v?.issuer ?? certification?.issuer} aria-invalid={inv} required />}
              </FormField>
              <FormField name="year" label="Year" errors={e}>
                {(inv) => <Input id="year" name="year" defaultValue={v?.year ?? certification?.year} aria-invalid={inv} required />}
              </FormField>
            </div>
            <FormField name="fileUrl" label="Certificate file" description="Upload the certificate as a PDF (up to 4 MB) or an image. It opens from the button on the site. Leave it empty to hide the button. Save to apply it." errors={e}>
              {(inv) => (
                <div className="flex flex-col gap-3">
                  <Input id="fileUrl" name="fileUrl" value={fileUrl} onChange={(ev) => setFileUrl(ev.target.value)} placeholder="Upload a file or paste a link" aria-invalid={inv} />
                  <div className="flex flex-wrap items-center gap-3">
                    <ImageUploadButton file label="Upload certificate" accept="application/pdf,image/png,image/jpeg,image/webp,image/avif" onUploaded={setFileUrl} />
                    {fileUrl && <a href={fileUrl} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground underline underline-offset-4">View current file ↗</a>}
                  </div>
                </div>
              )}
            </FormField>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="order" label="Order" description="Lower numbers come first." errors={e}>
                {(inv) => <Input id="order" name="order" type="number" min={0} defaultValue={v?.order ?? certification?.order ?? 0} aria-invalid={inv} />}
              </FormField>
              <Field orientation="horizontal">
                <Switch id="published" name="published" defaultChecked={certification?.published ?? true} />
                <FieldLabel htmlFor="published">Show on the site</FieldLabel>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>
      <div className="flex justify-end"><SubmitButton>{certification ? "Save changes" : "Add certification"}</SubmitButton></div>
    </form>
  );
}
