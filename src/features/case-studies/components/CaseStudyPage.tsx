/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Project, SiteContent } from "@/lib/content-types";
import { Reveal } from "@/components/Reveal";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SplitHeading } from "@/components/SplitHeading";

const pad = (n: number) => String(n).padStart(2, "0");
const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

/**
 * A long-form "case sheet": the project dialog's language at page scale. Display title, a row of facts,
 * the cover, then numbered sections with a sticky label. Sections without text aren't rendered.
 */
export function CaseStudyPage({ project, next, settings, work }: {
  project: Project; next: Project | null; settings: SiteContent["settings"]; work: SiteContent["home"]["work"];
}) {
  const sections = [
    { label: "The brief", body: project.context },
    { label: "How it was built", body: project.approach },
    { label: "Outcome", body: project.outcome },
  ].filter((s) => s.body.trim());
  const facts = [
    { label: "Role", value: project.role },
    { label: "When", value: project.period },
    { label: "Type", value: project.tag || project.category },
  ].filter((f) => f.value);
  let n = 0;

  return (
    <div className="relative">
      <a href="#case" className="skip-link">Skip to content</a>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-bg/80 backdrop-blur-md">
        <nav aria-label="Case study" className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-6">
          <Link href="/#work" className="text-sm text-white/80 transition hover:text-white">← All work</Link>
          <span className="hidden text-xs uppercase tracking-[0.2em] text-mute sm:block">{settings.name}</span>
          <Link href="/#contact" className="rounded-full bg-accent px-4 py-2 text-xs font-semibold text-black transition hover:brightness-110">Hire me</Link>
        </nav>
      </header>

      <main id="case" className="mx-auto max-w-7xl px-5 pb-24 pt-32 md:px-6 md:pt-40">
        <article>
          {/* Hero */}
          <header className="flex flex-col gap-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-accent">
              Case study{project.tag ? ` · ${project.tag}` : ""}{project.period ? ` · ${project.period}` : ""}
            </p>
            <SplitHeading as="h1" className="display max-w-5xl text-4xl leading-[1.02] sm:text-6xl lg:text-7xl">{project.name}</SplitHeading>
            {project.summary && (
              <Reveal><p className="max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">{project.summary}</p></Reveal>
            )}
            <Reveal delay={0.1}>
              <dl className="grid gap-6 border-y border-white/10 py-6 sm:grid-cols-2 lg:grid-cols-4">
                {facts.map((f) => (
                  <div key={f.label} className="flex flex-col gap-1">
                    <dt className="text-[11px] uppercase tracking-[0.18em] text-mute">{f.label}</dt>
                    <dd className="text-sm">{f.value}</dd>
                  </div>
                ))}
                <div className="flex flex-col gap-1 lg:items-end lg:justify-center">
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full bg-accent py-2.5 pl-5 pr-2.5 text-sm font-semibold text-black transition hover:brightness-110">
                      {work.visitLiveLabel}
                      <span aria-hidden className="grid size-7 place-items-center rounded-full bg-black text-accent transition-transform group-hover:rotate-45">↗</span>
                    </a>
                  ) : (
                    <p className="text-sm text-mute">{work.privateNote}</p>
                  )}
                </div>
              </dl>
            </Reveal>
          </header>

          {/* Cover */}
          {project.cover && (
            <Reveal delay={0.15} className="mt-12 overflow-hidden rounded-[28px] border border-white/10 bg-card2">
              <img src={project.cover} alt={`${project.name} cover`} className="aspect-[4/3] w-full object-cover object-top md:aspect-[21/9] md:object-[center_35%]" />
            </Reveal>
          )}

          {/* Sections */}
          <div className="mt-20 flex flex-col">
            {sections.map((s) => (
              <section key={s.label} aria-labelledby={`cs-${++n}`} className="grid gap-6 border-t border-white/10 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
                <div className="md:sticky md:top-28 md:self-start">
                  <p className="text-xs font-semibold tracking-wider text-accent">{pad(n)}</p>
                  <h2 id={`cs-${n}`} className="display mt-3 text-2xl md:text-3xl">{s.label}</h2>
                </div>
                <Reveal className="flex max-w-2xl flex-col gap-5 text-[17px] leading-relaxed text-white/80">
                  {paragraphs(s.body).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
                </Reveal>
              </section>
            ))}

            {project.points.length > 0 && (
              <section aria-labelledby="cs-highlights" className="grid gap-6 border-t border-white/10 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
                <div className="md:sticky md:top-28 md:self-start">
                  <p className="text-xs font-semibold tracking-wider text-accent">{pad(++n)}</p>
                  <h2 id="cs-highlights" className="display mt-3 text-2xl md:text-3xl">{work.highlightsLabel}</h2>
                </div>
                <Reveal>
                  <ol className="max-w-2xl border-b border-white/10">
                    {project.points.map((pt, k) => (
                      <li key={pt} className="grid grid-cols-[2.75rem_1fr] border-t border-white/10 py-4 text-[15px] leading-relaxed text-white/85">
                        <span className="pt-[3px] text-xs font-semibold tracking-wider text-accent">{pad(k + 1)}</span>
                        {pt}
                      </li>
                    ))}
                  </ol>
                </Reveal>
              </section>
            )}

            {project.stack.length > 0 && (
              <section aria-labelledby="cs-stack" className="grid gap-6 border-t border-white/10 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-accent">{pad(++n)}</p>
                  <h2 id="cs-stack" className="display mt-3 text-2xl md:text-3xl">{work.builtWithLabel}</h2>
                </div>
                <Reveal>
                  <ul className="flex max-w-2xl flex-wrap gap-2">
                    {project.stack.map((c) => (
                      <li key={c} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/85">{c}</li>
                    ))}
                  </ul>
                </Reveal>
              </section>
            )}
          </div>
        </article>

        {/* Next case study */}
        {next && (
          <nav aria-label="Next case study" className="mt-12 border-t border-white/10 pt-12">
            <Link href={`/work/${next.slug}`} className="group flex flex-col gap-4">
              <span className="text-[11px] uppercase tracking-[0.22em] text-mute">Next case study</span>
              <span className="display flex items-end justify-between gap-6 text-3xl leading-[1.02] transition-colors group-hover:text-accent sm:text-5xl lg:text-6xl">
                {next.name}
                <span aria-hidden className="shrink-0 text-accent transition-transform group-hover:translate-x-2">→</span>
              </span>
            </Link>
          </nav>
        )}
      </main>
      <SmoothScroll />
    </div>
  );
}
