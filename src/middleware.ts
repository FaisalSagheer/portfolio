import NextAuth from "next-auth";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";
import { authConfig } from "@/features/auth/auth.config";

const authMiddleware = NextAuth(authConfig).auth as unknown as (req: NextRequest, ev: NextFetchEvent) => Promise<Response | undefined>;

/**
 * Blocks /admin (except /admin/login) and /api/admin for signed-out visitors before anything renders.
 * If the auth check itself throws, the visitor would get Vercel's MIDDLEWARE_INVOCATION_FAILED page,
 * so failures are caught and fail closed: the admin API answers 503, admin pages go to sign-in.
 */
export default async function middleware(req: NextRequest, ev: NextFetchEvent) {
  try {
    return await authMiddleware(req, ev);
  } catch (err) {
    const { pathname } = req.nextUrl;
    console.error("[middleware] auth check failed:", pathname, (err as Error).message);
    if (pathname.startsWith("/api/admin")) {
      return NextResponse.json({ error: "Sign-in check failed. Please try again." }, { status: 503 });
    }
    // The sign-in page checks the session itself; redirecting it to itself would loop.
    if (pathname.startsWith("/admin/login")) return NextResponse.next();
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
