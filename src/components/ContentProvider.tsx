"use client";
import { createContext, useContext, type ReactNode } from "react";
import type { SiteContent } from "@/lib/content-types";

const ContentContext = createContext<SiteContent | null>(null);

/** Makes the CMS content (loaded on the server) available to every client component. */
export function ContentProvider({ content, children }: { content: SiteContent; children: ReactNode }) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent(): SiteContent {
  const c = useContext(ContentContext);
  if (!c) throw new Error("useContent must be used inside <ContentProvider>");
  return c;
}
