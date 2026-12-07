import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { CMS_TAG } from "@/lib/cms";

/**
 * Strapi webhook target: refresh CMS content immediately after an edit is published.
 * POST /api/revalidate with header `Authorization: Bearer <REVALIDATE_SECRET>`.
 * Without it, content still refreshes on its own within 60 seconds.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  revalidateTag(CMS_TAG);
  revalidatePath("/");
  return NextResponse.json({ ok: true, revalidated: true });
}
