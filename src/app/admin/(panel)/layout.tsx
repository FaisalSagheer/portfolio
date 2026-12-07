import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { requireAdminPage } from "@/features/auth/guard";

export const metadata: Metadata = { title: "Backstage", robots: { index: false } };
export const dynamic = "force-dynamic";

/** Every page under /admin (except /admin/login) requires a signed-in admin. */
export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdminPage();
  return (
    <TooltipProvider>
      <AdminShell user={user}>{children}</AdminShell>
      <Toaster position="bottom-right" />
    </TooltipProvider>
  );
}
