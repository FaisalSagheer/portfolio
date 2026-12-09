"use client";
import type { ReactNode } from "react";
import Dock from "./reactbits/Dock";
import { scrollToSection } from "@/lib/lenis";
import { useContent } from "./ContentProvider";
import { useActiveSection } from "./useActiveSection";

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{children}</svg>
);
const icons: Record<string, ReactNode> = {
  top: <I><path d="M4 11l8-7 8 7" /><path d="M6 10v9h12v-9" /></I>,
  journey: <I><rect x="3" y="7" width="18" height="12" rx="2" /><path d="M9 7V5h6v2" /></I>,
  work: <I><rect x="3" y="4" width="8" height="7" rx="1.5" /><rect x="13" y="4" width="8" height="7" rx="1.5" /><rect x="3" y="13" width="8" height="7" rx="1.5" /><rect x="13" y="13" width="8" height="7" rx="1.5" /></I>,
  services: <I><path d="M8 8l-4 4 4 4" /><path d="M16 8l4 4-4 4" /><path d="M13.5 5l-3 14" /></I>,
  "case-studies": <I><path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" /><path d="M14 3v4h4" /><path d="M9 12h6" /><path d="M9 16h6" /></I>,
  contact: <I><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></I>,
};

/** Phone navigation: the React Bits Dock pinned to the bottom edge. */
export function MobileDock() {
  const { settings } = useContent();
  const active = useActiveSection();
  const items = settings.nav.map((s) => ({
    // Only the active section's icon is accent yellow. The wrapper has no box of its own (`contents`), it just
    // sets the color the icon's currentColor strokes inherit, so it doesn't need to fight the dock's CSS.
    icon: <span className={`contents ${active === s.section ? "text-accent" : ""}`}>{icons[s.section]}</span>,
    label: s.label,
    active: active === s.section,
    // Same scroll as the desktop nav links; falls back to the browser's own scroll if the engine isn't ready.
    onClick: () => {
      if (scrollToSection(s.section)) return;
      if (s.section === "top") scrollTo({ top: 0, behavior: "smooth" });
      else document.getElementById(s.section)?.scrollIntoView({ behavior: "smooth" });
    },
  }));
  return (
    // `bg-accent!` colors the active dot. It needs `!` because the dock's own unlayered CSS
    // (`background: var(--dock-dot)`, set inline per theme) would otherwise beat Tailwind's layered utilities.
    <nav aria-label="Primary" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-24 md:hidden [&>*]:pointer-events-auto [&_.dock-dot]:bg-accent!">
      <Dock items={items} position="bottom" theme="dark" baseItemSize={46} magnification={58} panelHeight={62} showLabels={false} accentColor="#ffe14a" />
    </nav>
  );
}
