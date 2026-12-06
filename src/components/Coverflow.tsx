"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";
import { projects } from "@/lib/data";

const tabs = ["All", "Company", "SaaS", "Internal", "Freelance"] as const;
const tagOf: Record<string, string> = { "Company site": "Company", SaaS: "SaaS", "Internal app": "Internal", Freelance: "Freelance" };

/* Per distance from the center: horizontal shift (% of card width), scale, opacity. */
const SHIFT = [0, 100, 190];
const SCALE = [1, 0.88, 0.76];
const FADE = [1, 0.55, 0.25];

/** Centered card carousel: the active project is a white card in the middle, two dimmed cards on each side. */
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
            className={`rounded-full px-6 py-3 text-sm transition ${tab === t ? "bg-accent font-semibold text-black" : "bg-card2 text-mute hover:text-white"}`}>{t}</button>
        ))}
      </div>

      <div className="relative mx-auto flex h-[480px] items-center justify-center" aria-roledescription="carousel" aria-label="Projects">
        {list.map((p, k) => {
          const off = ((k - i + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          const d = Math.min(Math.abs(off), 2);
          const shown = Math.abs(off) <= 2;
          const center = off === 0;
          const chips = p.stack.slice(0, 3);
          return (
            <article
              key={p.name}
              aria-hidden={!center}
              onClick={center ? undefined : () => go(off)}
              className={`absolute w-[290px] rounded-[28px] p-3 text-left transition-all duration-500 ease-out sm:w-[320px] ${center ? "bg-white text-black shadow-2xl shadow-black/50" : "cursor-pointer bg-card2 text-white"}`}
              style={{
                transform: `translateX(${Math.sign(off) * SHIFT[d]}%) scale(${SCALE[d]})`,
                opacity: shown ? FADE[d] : 0,
                zIndex: 10 - d,
                pointerEvents: shown ? "auto" : "none",
              }}
            >
              <img src={`/projects/${p.idx + 1}.png`} alt={`${p.name} cover`} loading="lazy" className="aspect-[16/11] w-full rounded-[20px] object-cover object-top" />
              <div className="px-2 pb-1 pt-4">
                <h3 className="line-clamp-2 text-lg font-bold leading-snug">{p.name}</h3>
                <p className={`mt-1 line-clamp-2 text-sm ${center ? "text-black/60" : "text-mute"}`}>{p.points[0]}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {chips.map((c, ci) => (
                    <li key={c} className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${center ? (ci === 0 ? "bg-accent text-black" : "bg-black/5 text-black/70") : "bg-white/10 text-white/70"}`}>{c}</li>
                  ))}
                </ul>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {center && p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="rounded-full bg-accent py-2.5 text-center text-xs font-semibold text-black transition hover:brightness-110">Visit site ↗</a>
                  ) : (
                    <span className={`rounded-full py-2.5 text-center text-xs font-semibold ${p.href ? "bg-accent text-black" : center ? "bg-black/5 text-black/50" : "bg-white/10 text-white/50"}`}>{p.href ? "Visit site ↗" : "Private build"}</span>
                  )}
                  {center ? (
                    <button type="button" onClick={() => go(1)} className="rounded-full bg-[#121212] py-2.5 text-xs font-semibold text-white transition hover:bg-black">Next project →</button>
                  ) : (
                    <span className="rounded-full bg-[#121212] py-2.5 text-center text-xs font-semibold text-white">Next project →</span>
                  )}
                </div>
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
