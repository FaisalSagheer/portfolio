import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { requireAdminPage } from "@/features/auth/guard";
import { unreadMessageCount } from "@/features/messages/queries";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Every page under /admin (except /admin/login) requires a signed-in admin. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdminPage();
  const unread = await unreadMessageCount();
  return (
    <TooltipProvider>
      <AdminShell user={user} unread={unread}>{children}</AdminShell>
      <Toaster position="bottom-right" />
    </TooltipProvider>
  );
}
