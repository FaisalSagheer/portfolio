"use client";
import { AdminError } from "@/features/admin/components/AdminError";

/** Crashes in a dashboard page. The sidebar and header stay, so other sections are still reachable. */
export default function PanelError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <AdminError {...props} inShell />;
}
