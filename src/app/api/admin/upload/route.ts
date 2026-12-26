import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";
import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/features/auth/auth";

// No SVG: an uploaded SVG served from a public URL could run scripts.
const TYPES: Record<string, string> = {
  "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/avif": "avif",
  "image/x-icon": "ico", "image/vnd.microsoft.icon": "ico",
  "application/pdf": "pdf", // the CV
};
const MAX_BYTES = 5 * 1024 * 1024;
// Vercel rejects request bodies over 4.5 MB before they reach this route, so a PDF gets a lower limit with a clear message.
const MAX_PDF_BYTES = 4 * 1024 * 1024;

/**
 * Admin-only upload (project covers, favicon, CV PDF). Returns the file's URL.
 * With BLOB_READ_WRITE_TOKEN set (Vercel adds it when a Blob store is connected), images go to Vercel Blob.
 * Without it (local development), they're written to public/uploads.
 */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const file = (await req.formData()).get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received" }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Use a PNG, JPG, WebP, AVIF or ICO image, or a PDF" }, { status: 415 });
  if (ext === "pdf") {
    if (file.size > MAX_PDF_BYTES) return NextResponse.json({ error: "The PDF must be 4 MB or smaller. Compress it and try again." }, { status: 413 });
  } else if (file.size > MAX_BYTES) return NextResponse.json({ error: "Images must be 5 MB or smaller" }, { status: 413 });

  const name = `${randomUUID()}.${ext}`;

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const blob = await put(`uploads/${name}`, file, { access: "public", contentType: file.type });
      return NextResponse.json({ url: blob.url });
    } catch (err) {
      console.error("[upload] Vercel Blob upload failed:", (err as Error).message);
      return NextResponse.json({ error: "The upload failed. Please try again." }, { status: 502 });
    }
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  } catch {
    return NextResponse.json({ error: "Uploads aren't set up on this server. Paste an image URL instead." }, { status: 501 });
  }
  return NextResponse.json({ url: `/uploads/${name}` });
}
