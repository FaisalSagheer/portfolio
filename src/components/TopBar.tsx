"use client";
import { useContent } from "./ContentProvider";
import { useActiveSection } from "./useActiveSection";

export function TopBar() {
  const { settings } = useContent();
  const active = useActiveSection();
  return (
    <header className="fixed inset-x-0 top-0 z-40 hidden md:block">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-center px-6 py-5">
        <ul className="flex items-center gap-2 text-[13px]">
          {settings.nav.map((s) => (
            <li key={s.section}>
              <a href={`#${s.section}`} className={`rounded-full px-4 py-2 transition ${(active || "top") === s.section ? "bg-accent font-semibold text-black" : "text-white/80 hover:text-white"}`}>{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
