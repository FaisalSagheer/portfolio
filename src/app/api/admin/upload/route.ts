import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@/features/auth/auth";

// No SVG: an uploaded SVG served from this domain could run scripts.
const TYPES: Record<string, string> = {
  "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/avif": "avif",
  "image/x-icon": "ico", "image/vnd.microsoft.icon": "ico",
};
const MAX_BYTES = 5 * 1024 * 1024;

/**
 * Admin-only image upload (project covers, favicon). Saves to public/uploads and returns its URL.
 * Local disk works in development; on Vercel the filesystem is read-only, so production needs
 * blob storage (e.g. Vercel Blob or R2) behind this same endpoint.
 */
export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const file = (await req.formData()).get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "No file received" }, { status: 400 });
  const ext = TYPES[file.type];
  if (!ext) return NextResponse.json({ error: "Use a PNG, JPG, WebP, AVIF or ICO image" }, { status: 415 });
  if (file.size > MAX_BYTES) return NextResponse.json({ error: "Images must be 5 MB or smaller" }, { status: 413 });

  const dir = path.join(process.cwd(), "public", "uploads");
  const name = `${randomUUID()}.${ext}`;
  try {
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  } catch {
    return NextResponse.json({ error: "Uploads aren't available on this server. Paste an image URL instead." }, { status: 501 });
  }
  return NextResponse.json({ url: `/uploads/${name}` });
}
