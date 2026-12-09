"use client";
import Link from "next/link";
import { useContent } from "@/components/ContentProvider";
import { SplitHeading } from "@/components/SplitHeading";
import { Reveal } from "@/components/Reveal";

/** Home section listing every project with its case study switched on; each row opens /work/<slug>. */
export function CaseStudies() {
  const { home, projects } = useContent();
  const studies = projects.filter((p) => p.caseStudy);
  if (studies.length === 0) return null;
  const copy = home.caseStudies;

  return (
    <section id="case-studies" className="scroll-mt-24 py-20">
      <div className="grid gap-12 md:grid-cols-[0.9fr_1.4fr]">
        <div>
          <SplitHeading as="h2" className="display text-4xl sm:text-5xl lg:text-6xl">{copy.heading}</SplitHeading>
          {copy.text && <p className="mt-6 max-w-sm text-mute">{copy.text}</p>}
        </div>

        <Reveal>
          <ul className="divide-y divide-line border-y border-line">
            {studies.map((p) => {
              const meta = [p.role, p.period].filter(Boolean).join(", ");
              return (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group grid grid-cols-[6.5rem_1fr] items-start gap-4 rounded-2xl px-2 py-5 transition-colors hover:bg-card2/60 sm:grid-cols-[10rem_1fr] sm:gap-6 sm:px-3"
                  >
                    <span className="block overflow-hidden rounded-xl bg-card2">
                      {p.cover
                        ? <img src={p.cover} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.04]" />
                        : <span className="block aspect-[4/3]" />}
                    </span>
                    <span className="flex min-w-0 flex-col gap-1.5">
                      <span className="text-lg font-semibold leading-snug transition-colors group-hover:text-accent">{p.name}</span>
                      {p.summary && <span className="line-clamp-2 text-sm text-mute">{p.summary}</span>}
                      <span className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
                        {meta && <span className="text-mute/80">{meta}</span>}
                        <span className="ml-auto font-semibold text-accent">
                          {copy.readLabel} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
                        </span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
