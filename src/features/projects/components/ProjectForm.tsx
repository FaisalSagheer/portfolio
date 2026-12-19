"use client";
/* eslint-disable @next/next/no-img-element */
import { useActionState, useRef, useState } from "react";
import { toast } from "sonner";
import { ImageUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { initialActionState } from "@/features/admin/lib/action-state";
import { saveProject } from "../actions";
import { PROJECT_CATEGORIES } from "../schema";
import type { ProjectRow } from "../queries";

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);

export function ProjectForm({ project }: { project?: ProjectRow | null }) {
  const [state, action] = useActionState(saveProject.bind(null, project?.id ?? null), initialActionState);
  const e = state.errors;
  const v = state.values;
  const [cover, setCover] = useState(project?.cover ?? "");
  const [slug, setSlug] = useState(project?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(project));
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setUploading(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload failed");
      setCover(json.url);
      toast.success("Cover uploaded. Save to apply it.");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <FormStatus state={state} />

      <Card>
        <CardHeader>
          <CardTitle>Basics</CardTitle>
          <CardDescription>How the project appears on its card and in the Work tabs.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FormField name="name" label="Name" errors={e}>
              {(inv) => (
                <Input id="name" name="name" defaultValue={v?.name ?? project?.name} aria-invalid={inv} required
                  onChange={(ev) => { if (!slugTouched) setSlug(slugify(ev.target.value)); }} />
              )}
            </FormField>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="slug" label="Slug" description="Used to link services to this project." errors={e}>
                {(inv) => <Input id="slug" name="slug" value={slug} aria-invalid={inv} onChange={(ev) => { setSlugTouched(true); setSlug(ev.target.value); }} />}
              </FormField>
              <FormField name="category" label="Category" description="Each category becomes a Work tab." errors={e}>
                {(inv) => (
                  <NativeSelect id="category" name="category" defaultValue={v?.category ?? project?.category ?? PROJECT_CATEGORIES[0]} aria-invalid={inv}>
                    {PROJECT_CATEGORIES.map((c) => <NativeSelectOption key={c} value={c}>{c}</NativeSelectOption>)}
                  </NativeSelect>
                )}
              </FormField>
              <FormField name="tag" label="Type label" description="Shown on the cover, e.g. “SaaS” or “Company site”." errors={e}>
                {(inv) => <Input id="tag" name="tag" defaultValue={v?.tag ?? project?.tag} aria-invalid={inv} />}
              </FormField>
              <FormField name="href" label="Live link" description="Leave empty for a private build." errors={e}>
                {(inv) => <Input id="href" name="href" type="url" placeholder="https://" defaultValue={v?.href ?? project?.href} aria-invalid={inv} />}
              </FormField>
              <FormField name="extraLabel" label="Extra button text (optional)" description="Words on the button, e.g. “Buy on Gumroad”. Empty uses “View source code”." errors={e}>
                {(inv) => <Input id="extraLabel" name="extraLabel" maxLength={40} placeholder="View source code" defaultValue={v?.extraLabel ?? project?.extraLabel} aria-invalid={inv} />}
              </FormField>
              <FormField name="extraHref" label="Extra button link (optional)" description="Where the button goes (https://…). Empty hides the button." errors={e}>
                {(inv) => <Input id="extraHref" name="extraHref" type="url" placeholder="https://" defaultValue={v?.extraHref ?? project?.extraHref} aria-invalid={inv} />}
              </FormField>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cover</CardTitle>
          <CardDescription>Shown on the card (4:3) and in the details dialog. PNG, JPG, WebP or AVIF up to 5 MB.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
            <div className="aspect-[4/3] overflow-hidden rounded-xl border bg-muted">
              {cover ? <img src={cover} alt="Cover preview" className="size-full object-cover object-top" /> : null}
            </div>
            <FieldGroup>
              <FormField name="cover" label="Image URL" errors={e}>
                {(inv) => <Input id="cover" name="cover" value={cover} onChange={(ev) => setCover(ev.target.value)} aria-invalid={inv} />}
              </FormField>
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/avif" hidden
                onChange={(ev) => { const f = ev.target.files?.[0]; if (f) upload(f); }} />
              <Button type="button" variant="outline" disabled={uploading} onClick={() => fileRef.current?.click()} className="self-start">
                {uploading ? <Spinner data-icon="inline-start" /> : <ImageUpIcon data-icon="inline-start" />}
                {uploading ? "Uploading…" : "Upload image"}
              </Button>
            </FieldGroup>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
          <CardDescription>One item per line. The first highlight also shows on the card.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FormField name="points" label="Highlights" errors={e}>
              {(inv) => <Textarea id="points" name="points" rows={6} defaultValue={v?.points ?? project?.points.join("\n")} aria-invalid={inv} />}
            </FormField>
            <FormField name="stack" label="Built with" description="The first three show on the card; all show in the dialog." errors={e}>
              {(inv) => <Textarea id="stack" name="stack" rows={5} defaultValue={v?.stack ?? project?.stack.join("\n")} aria-invalid={inv} />}
            </FormField>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Case study</CardTitle>
          <CardDescription>
            A full page at /work/{slug || "your-slug"}, linked from the project dialog. Empty sections are hidden.
            The highlights and stack above are reused there.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field orientation="horizontal">
              <Switch id="caseStudy" name="caseStudy" defaultChecked={project?.caseStudy ?? false} />
              <FieldLabel htmlFor="caseStudy">Publish the case study page</FieldLabel>
              {project?.caseStudy && project.slug ? (
                <a href={`/work/${project.slug}`} target="_blank" rel="noreferrer" className="ml-auto text-sm text-primary underline-offset-4 hover:underline">View page ↗</a>
              ) : null}
            </Field>
            <FormField name="summary" label="Summary" description="One or two sentences under the title." errors={e}>
              {(inv) => <Textarea id="summary" name="summary" rows={2} defaultValue={v?.summary ?? project?.summary ?? ""} aria-invalid={inv} />}
            </FormField>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="role" label="Your role" description="e.g. “Front End Developer”" errors={e}>
                {(inv) => <Input id="role" name="role" defaultValue={v?.role ?? project?.role} aria-invalid={inv} />}
              </FormField>
              <FormField name="period" label="When" description="e.g. “Jan 2026 to Present”" errors={e}>
                {(inv) => <Input id="period" name="period" defaultValue={v?.period ?? project?.period} aria-invalid={inv} />}
              </FormField>
            </div>
            <FormField name="context" label="The brief" description="What was needed and why. Blank lines start new paragraphs." errors={e}>
              {(inv) => <Textarea id="context" name="context" rows={4} defaultValue={v?.context ?? project?.context ?? ""} aria-invalid={inv} />}
            </FormField>
            <FormField name="approach" label="How it was built" description="Your decisions and the build itself." errors={e}>
              {(inv) => <Textarea id="approach" name="approach" rows={8} defaultValue={v?.approach ?? project?.approach ?? ""} aria-invalid={inv} />}
            </FormField>
            <FormField name="outcome" label="Outcome" description="What changed for the client or users. Only facts you can stand behind." errors={e}>
              {(inv) => <Textarea id="outcome" name="outcome" rows={4} defaultValue={v?.outcome ?? project?.outcome ?? ""} aria-invalid={inv} />}
            </FormField>
          </FieldGroup>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Visibility</CardTitle>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <div className="grid gap-6 sm:grid-cols-2">
              <FormField name="order" label="Order" description="Lower numbers come first." errors={e}>
                {(inv) => <Input id="order" name="order" type="number" min={0} defaultValue={v?.order ?? project?.order ?? 0} aria-invalid={inv} />}
              </FormField>
              <Field orientation="horizontal">
                <Switch id="published" name="published" defaultChecked={project?.published ?? true} />
                <FieldLabel htmlFor="published">Show on the site</FieldLabel>
              </Field>
            </div>
          </FieldGroup>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <SubmitButton>{project ? "Save changes" : "Create project"}</SubmitButton>
      </div>
    </form>
  );
}
