"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

/** After creating an item the action redirects to the list with ?saved=1; show a toast and clean the URL. */
export function SavedToast({ message }: { message: string }) {
  const params = useSearchParams();
  const router = useRouter();
  useEffect(() => {
    if (params.get("saved")) {
      toast.success(message);
      router.replace(window.location.pathname, { scroll: false });
    }
  }, [params, router, message]);
  return null;
}
