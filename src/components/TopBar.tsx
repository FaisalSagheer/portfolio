"use client";
import { sections } from "./nav-data";
import { useActiveSection } from "./useActiveSection";

export function TopBar() {
  const active = useActiveSection();
  return (
    <header className="fixed inset-x-0 top-0 z-40 hidden md:block">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#top" className="text-sm font-extrabold uppercase tracking-[0.2em]">faisal<span className="text-accent">.</span>dev</a>
        <ul className="flex items-center gap-2 text-[13px]">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={`rounded-full px-4 py-2 transition ${(active || "top") === s.id ? "bg-accent font-semibold text-black" : "text-white/80 hover:text-white"}`}>{s.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
