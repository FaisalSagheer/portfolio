import "server-only";
import { redirect } from "next/navigation";
import { auth } from "./auth";

/** For admin pages/layouts: the signed-in admin, or a redirect to the login page. */
export async function requireAdminPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  return session.user;
}

/** For server actions and route handlers: throws if nobody is signed in. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new Error("Unauthorized");
  return session.user;
}
