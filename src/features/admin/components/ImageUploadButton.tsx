"use client";
import { useRef, useState } from "react";
import { toast } from "sonner";
import { FileUpIcon, ImageUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

/** Uploads an image (or, with `file`, a PDF) to /api/admin/upload and hands back its URL. */
export function ImageUploadButton({
  onUploaded, accept = "image/png,image/jpeg,image/webp,image/avif", label = "Upload image", file = false,
}: { onUploaded: (url: string) => void; accept?: string; label?: string; file?: boolean }) {
  const Icon = file ? FileUpIcon : ImageUpIcon;
  const [busy, setBusy] = useState(false);
  const ref = useRef<HTMLInputElement>(null);

  async function upload(file: File) {
    setBusy(true);
    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Upload failed");
      onUploaded(json.url);
      toast.success("Uploaded. Save to apply it.");
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
      if (ref.current) ref.current.value = "";
    }
  }

  return (
    <>
      <input ref={ref} type="file" accept={accept} hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) upload(f); }} />
      <Button type="button" variant="outline" disabled={busy} onClick={() => ref.current?.click()} className="self-start">
        {busy ? <Spinner data-icon="inline-start" /> : <Icon data-icon="inline-start" />}
        {busy ? "Uploading…" : label}
      </Button>
    </>
  );
}
