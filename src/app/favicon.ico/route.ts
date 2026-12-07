import { NextResponse, type NextRequest } from "next/server";
import { getContent } from "@/features/content/queries";

/**
 * Browsers and crawlers request /favicon.ico directly, ignoring <link rel="icon">.
 * Send them to the favicon set in the admin, or the built-in star icon.
 */
export async function GET(req: NextRequest) {
  const { settings } = await getContent();
  const target = settings.faviconUrl || "/favicon.png";
  return NextResponse.redirect(new URL(target, req.url), { status: 307, headers: { "Cache-Control": "public, max-age=300" } });
}
