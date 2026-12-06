"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { projects } from "@/lib/data";

const tabs = ["All", "Company", "SaaS", "Internal", "Freelance"] as const;
const tagOf: Record<string, string> = { "Company site": "Company", SaaS: "SaaS", "Internal app": "Internal", Freelance: "Freelance" };

/** Centered card carousel: the active project sits in the middle, neighbours are dimmed. */
export function Coverflow() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [i, setI] = useState(0);
  const list = projects.map((p, idx) => ({ ...p, idx })).filter((p) => tab === "All" || tagOf[p.tag] === tab);
  const n = list.length;
  useEffect(() => setI(0), [tab]);
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const cur = list[i] ?? list[0];

  return (
    <div onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}>
      <div role="tablist" aria-label="Filter projects" className="mb-12 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2.5 text-sm transition ${tab === t ? "bg-accent font-semibold text-black" : "bg-card2 text-mute hover:text-white"}`}>{t}</button>
        ))}
      </div>

      <div className="relative mx-auto flex h-[470px] max-w-4xl items-center justify-center" aria-roledescription="carousel" aria-label="Projects">
        {list.map((p, k) => {
          const off = ((k - i + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          const shown = Math.abs(off) <= 1;
          return (
            <article
              key={p.name}
              aria-hidden={off !== 0}
              className="absolute w-[250px] overflow-hidden rounded-[28px] bg-card2 transition-all duration-500 ease-out sm:w-[290px]"
              style={{
                transform: `translateX(${off * 62}%) scale(${off === 0 ? 1 : 0.82})`,
                opacity: shown ? (off === 0 ? 1 : 0.45) : 0,
                zIndex: 10 - Math.abs(off),
                pointerEvents: off === 0 ? "auto" : "none",
                boxShadow: off === 0 ? "0 0 0 6px #f5f5f5" : "none",
              }}
            >
              <img src={`/projects/${p.idx + 1}.png`} alt={`${p.name} cover`} loading="lazy" className="aspect-[4/5] w-full object-cover" />
              <div className="p-5">
                <h3 className="text-lg font-bold">{p.name}</h3>
                <p className="mt-1 line-clamp-2 text-sm text-mute">{p.points[0]}</p>
                {p.href && <a href={p.href} target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-black">Visit site ↗</a>}
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous project" className="grid size-11 place-items-center rounded-full bg-card2 transition hover:bg-accent hover:text-black">←</button>
        <p className="min-w-40 text-center text-sm text-mute" aria-live="polite">{cur?.name} · {i + 1}/{n}</p>
        <button onClick={() => go(1)} aria-label="Next project" className="grid size-11 place-items-center rounded-full bg-card2 transition hover:bg-accent hover:text-black">→</button>
      </div>
    </div>
  );
}
