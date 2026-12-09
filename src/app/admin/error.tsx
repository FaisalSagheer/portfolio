"use client";
import { AdminError } from "@/features/admin/components/AdminError";

/**
 * Crashes the panel's error.tsx can't catch: the dashboard layout itself (session check, unread count)
 * and the sign-in page. Shown full screen, without the sidebar.
 */
export default function AdminRootError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <AdminError {...props} />;
}
