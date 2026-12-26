"use client";
import { useActionState, useState } from "react";
import { PlusIcon, Trash2Icon } from "lucide-react";
import type { SiteContent } from "@/lib/content-types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldLegend, FieldSet } from "@/components/ui/field";
import { ImageUploadButton } from "@/features/admin/components/ImageUploadButton";
import { Input } from "@/components/ui/input";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { FormStatus, SubmitButton } from "@/features/admin/components/form-parts";
import { initialActionState } from "@/features/admin/lib/action-state";
import { saveSite } from "../actions";
import { NAV_SECTIONS } from "../schema";
import { NavList } from "./NavList";

type Site = { settings: SiteContent["settings"]; home: SiteContent["home"] };
type Json = string | number | boolean | Json[] | { [k: string]: Json };

const TABS: { key: string; label: string; path: string[]; hint: string }[] = [
  { key: "settings", label: "Settings", path: ["settings"], hint: "Your details, links, CV, favicon, browser title and nav labels." },
  { key: "hero", label: "Hero", path: ["home", "hero"], hint: "First screen: greeting, three heading lines and the two buttons." },
  { key: "intro", label: "Intro", path: ["home", "intro"], hint: "Heading, summary paragraph and the info cards beside it." },
  { key: "journey", label: "Journey", path: ["home", "journey"], hint: "Section heading and the More/Hide labels." },
  { key: "work", label: "Work", path: ["home", "work"], hint: "Section copy plus every label on the cards and project dialog." },
  { key: "services", label: "Services", path: ["home", "services"], hint: "Section copy and the button beside the cards." },
  { key: "faq", label: "FAQ", path: ["home", "faq"], hint: "Section heading and the Show/Hide labels." },
  { key: "caseStudies", label: "Case studies", path: ["home", "caseStudies"], hint: "Heading, intro and link label for the case studies list. Turn a case study on in each project." },
  { key: "contact", label: "Contact", path: ["home", "contact"], hint: "Contact copy, link labels and contact-form text." },
];

const LONG = new Set(["summary", "text", "metaDescription", "privateNote", "formSentMessage", "formErrorMessage"]);
/** camelCase key → sentence-case label ("headingLine1" → "Heading line 1", "cvUrl" → "CV URL"). */
const human = (k: string) =>
  k
    .replace(/([A-Z])/g, " $1")
    .replace(/(\d+)/g, " $1")
    .toLowerCase()
    .replace(/^./, (c) => c.toUpperCase())
    .replace(/\burl\b/gi, "URL")
    .replace(/\bcv\b/gi, "CV")
    .replace(/\bgithub\b/gi, "GitHub")
    .replace(/\blinkedin\b/gi, "LinkedIn");

function getAt(obj: Json, path: (string | number)[]): Json {
  return path.reduce<Json>((o, k) => (o as Record<string, Json>)[k as string], obj);
}
function setAt(obj: Json, path: (string | number)[], value: Json): Json {
  if (path.length === 0) return value;
  const [k, ...rest] = path;
  if (Array.isArray(obj)) return obj.map((v, i) => (i === k ? setAt(v, rest, value) : v));
  const o = obj as Record<string, Json>;
  return { ...o, [k]: setAt(o[k as string], rest, value) };
}
const blankLike = (v: Json): Json =>
  typeof v === "number" ? 0 : typeof v === "string" ? "" : Array.isArray(v) ? [] : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "section" ? x : blankLike(x)])) : v;

export function SiteForm({ initial }: { initial: Site }) {
  const [state, action] = useActionState(saveSite, initialActionState);
  const [data, setData] = useState<Json>(initial as unknown as Json);
  const errors = state.errors ?? {};
  const update = (path: (string | number)[], value: Json) => setData((d) => setAt(d, path, value));
  const errorCount = (prefix: string) => Object.keys(errors).filter((k) => k.startsWith(prefix)).length;

  function renderValue(path: (string | number)[], value: Json): React.ReactNode {
    const key = String(path[path.length - 1]);
    const id = path.join(".");
    const err = errors[id]?.[0];

    // The nav list can be reordered, and saves that right away.
    if (key === "nav" && Array.isArray(value)) {
      return (
        <NavList
          key={id}
          items={value as unknown as SiteContent["settings"]["nav"]}
          error={err}
          onChange={(next) => update(path, next as unknown as Json)}
          renderFields={(i) => Object.entries(value[i] as Record<string, Json>).map(([k, v]) => renderValue([...path, i, k], v))}
        />
      );
    }

    if (Array.isArray(value)) {
      const template = value[0] ?? { label: "", value: "" };
      return (
        <FieldSet key={id}>
          <FieldLegend variant="label">{human(key)}</FieldLegend>
          {errors[id] && <FieldError>{errors[id]?.[0]}</FieldError>}
          <div className="flex flex-col gap-3">
            {value.map((item, i) => (
              <div key={`${id}.${i}`} className="flex items-start gap-3 rounded-xl border p-3">
                <div className="grid flex-1 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
                  {Object.entries(item as Record<string, Json>).map(([k, v]) => renderValue([...path, i, k], v))}
                </div>
                <Button type="button" variant="ghost" size="icon-sm" aria-label={`Remove ${human(key)} ${i + 1}`}
                  onClick={() => update(path, value.filter((_, j) => j !== i))}>
                  <Trash2Icon />
                </Button>
              </div>
            ))}
          </div>
          <Button type="button" variant="outline" size="sm" className="self-start" onClick={() => update(path, [...value, blankLike(template)])}>
            <PlusIcon data-icon="inline-start" />Add {human(key).replace(/s$/, "").toLowerCase()}
          </Button>
        </FieldSet>
      );
    }

    if (value && typeof value === "object") {
      return <FieldGroup key={id}>{Object.entries(value).map(([k, v]) => renderValue([...path, k], v))}</FieldGroup>;
    }

    if (key === "faviconUrl") {
      const src = String(value) || "/favicon.svg";
      return (
        <Field key={id} data-invalid={err ? true : undefined}>
          <FieldLabel htmlFor={id}>Favicon</FieldLabel>
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="Current favicon" className="size-12 shrink-0 rounded-lg border bg-muted object-contain p-1" />
            <div className="flex min-w-0 flex-1 flex-col gap-3">
              <Input id={id} value={String(value)} placeholder="Empty = the built-in star icon" aria-invalid={Boolean(err)} onChange={(e) => update(path, e.target.value)} />
              <div className="flex flex-wrap gap-2">
                <ImageUploadButton label="Upload icon" accept="image/png,image/x-icon,image/vnd.microsoft.icon,image/webp" onUploaded={(url) => update(path, url)} />
                {value ? <Button type="button" variant="ghost" onClick={() => update(path, "")}>Use built-in icon</Button> : null}
              </div>
            </div>
          </div>
          {err ? <FieldError>{err}</FieldError> : <FieldDescription>Square PNG or ICO, at least 48×48 (512×512 is best). Shows in browser tabs and bookmarks.</FieldDescription>}
        </Field>
      );
    }

    if (key === "cvUrl") {
      return (
        <Field key={id} data-invalid={err ? true : undefined}>
          <FieldLabel htmlFor={id}>CV (PDF)</FieldLabel>
          <Input id={id} value={String(value)} placeholder="/cv.pdf or https://…" aria-invalid={Boolean(err)} onChange={(e) => update(path, e.target.value)} />
          <div className="flex flex-wrap items-center gap-2">
            <ImageUploadButton file label="Upload CV" accept="application/pdf" onUploaded={(url) => update(path, url)} />
            {value ? <Button type="button" variant="ghost" nativeButton={false} render={<a href={String(value)} target="_blank" rel="noreferrer" />}>View current CV ↗</Button> : null}
          </div>
          {err ? <FieldError>{err}</FieldError> : <FieldDescription>PDF up to 4 MB. The “Download CV” button on the home page uses this. Save to apply it.</FieldDescription>}
        </Field>
      );
    }

    let control: React.ReactNode;
    if (key === "section") {
      control = (
        <NativeSelect id={id} value={String(value)} aria-invalid={Boolean(err)} onChange={(e) => update(path, e.target.value)}>
          {NAV_SECTIONS.map((s) => <NativeSelectOption key={s} value={s}>{s}</NativeSelectOption>)}
        </NativeSelect>
      );
    } else if (typeof value === "number") {
      control = <Input id={id} type="number" min={0} value={value} aria-invalid={Boolean(err)} onChange={(e) => update(path, e.target.value === "" ? 0 : Number(e.target.value))} />;
    } else if (LONG.has(key) || String(value).length > 90) {
      control = <Textarea id={id} rows={key === "summary" ? 6 : 3} value={String(value)} aria-invalid={Boolean(err)} onChange={(e) => update(path, e.target.value)} />;
    } else {
      control = <Input id={id} value={String(value)} aria-invalid={Boolean(err)} onChange={(e) => update(path, e.target.value)} />;
    }
    return (
      <Field key={id} data-invalid={err ? true : undefined}>
        <FieldLabel htmlFor={id}>{human(key)}</FieldLabel>
        {control}
        {err && <FieldError>{err}</FieldError>}
      </Field>
    );
  }

  return (
    <form action={action} noValidate className="flex flex-col gap-6">
      <input type="hidden" name="payload" value={JSON.stringify(data)} />
      <FormStatus state={state} />
      <Tabs defaultValue="settings" className="flex flex-col gap-6">
        <TabsList className="flex h-auto w-full flex-wrap justify-start">
          {TABS.map((t) => {
            const n = errorCount(t.path.join("."));
            return (
              <TabsTrigger key={t.key} value={t.key}>
                {t.label}
                {n > 0 && <Badge variant="destructive">{n}</Badge>}
              </TabsTrigger>
            );
          })}
        </TabsList>
        {TABS.map((t) => (
          <TabsContent key={t.key} value={t.key}>
            <Card>
              <CardHeader>
                <CardTitle>{t.label}</CardTitle>
                <CardDescription>{t.hint}</CardDescription>
              </CardHeader>
              <CardContent>{renderValue(t.path, getAt(data, t.path))}</CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
      <Separator />
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">All tabs save together.</p>
        <SubmitButton>Save site & copy</SubmitButton>
      </div>
    </form>
  );
}
