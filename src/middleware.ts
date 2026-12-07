import NextAuth from "next-auth";
import { authConfig } from "@/features/auth/auth.config";

/** Blocks /admin (except /admin/login) and /api/admin for signed-out visitors before anything renders. */
export default NextAuth(authConfig).auth;

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
